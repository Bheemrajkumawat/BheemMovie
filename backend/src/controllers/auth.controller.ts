import fs from "fs/promises";
import path from "path";
import { Request, Response } from "express";
import { validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User, UserRole, IUser } from "../models/user.model";

function signToken(userId: string, role: UserRole): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is missing");
  }
  return jwt.sign({ userId, role }, secret, { expiresIn: "7d" });
}

function formatUser(user: IUser) {
  return {
    _id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar,
    phone: user.phone,
    status: user.status,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  };
}

async function saveAvatarFile(
  file: Express.Multer.File,
  userId: string,
): Promise<string> {
  const uploadDir = path.resolve(process.cwd(), "uploads/avatars");
  await fs.mkdir(uploadDir, { recursive: true });

  const ext = path.extname(file.originalname).toLowerCase() || ".jpg";
  const fileName = `${userId}-${Date.now()}${ext}`;
  const fullPath = path.join(uploadDir, fileName);

  await fs.writeFile(fullPath, file.buffer);
  return `/uploads/avatars/${fileName}`;
}

export async function register(req: Request, res: Response): Promise<void> {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ success: false, message: errors.array()[0].msg });
    return;
  }

  const { name, email, password } = req.body as {
    name: string;
    email: string;
    password: string;
  };

  const normalizedEmail = email.toLowerCase().trim();

  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    res
      .status(409)
      .json({ success: false, message: "Email already registered" });
    return;
  }

  const existingAdmin = await User.findOne({ role: "admin" });
  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  const assignedRole: UserRole =
    !existingAdmin && adminEmail && normalizedEmail === adminEmail
      ? "admin"
      : "user";

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    role: assignedRole,
    status: "active",
  });

  const token = signToken(String(user._id), user.role);

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(201).json({
    success: true,
    message: "Registered successfully",
    data: {
      user: formatUser(user),
      token,
    },
  });
}

export async function login(req: Request, res: Response): Promise<void> {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ success: false, message: errors.array()[0].msg });
    return;
  }

  const { email, password } = req.body as { email: string; password: string };
  const normalizedEmail = email.toLowerCase().trim();

  const user = await User.findOne({ email: normalizedEmail }).select(
    "+password",
  );
  if (!user) {
    res
      .status(401)
      .json({ success: false, message: "Invalid email or password" });
    return;
  }

  if (user.status === "blocked") {
    res.status(403).json({ success: false, message: "Account is blocked" });
    return;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    res
      .status(401)
      .json({ success: false, message: "Invalid email or password" });
    return;
  }

  const token = signToken(String(user._id), user.role);

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: {
      user: formatUser(user),
      token,
    },
  });
}

export async function getProfile(req: Request, res: Response): Promise<void> {
  const userId = req.user?.userId;
  if (!userId) {
    res.status(401).json({ success: false, message: "Unauthorized" });
    return;
  }

  const user = await User.findById(userId);
  if (!user) {
    res.status(404).json({ success: false, message: "User not found" });
    return;
  }

  res.status(200).json({
    success: true,
    message: "Profile fetched successfully",
    data: {
      user: formatUser(user),
    },
  });
}

export async function updateProfile(
  req: Request,
  res: Response,
): Promise<void> {
  const userId = req.user?.userId;
  if (!userId) {
    res.status(401).json({ success: false, message: "Unauthorized" });
    return;
  }

  const { name, phone, avatar } = req.body as {
    name?: string;
    phone?: string;
    avatar?: string;
  };

  const updates: Partial<Pick<IUser, "name" | "phone" | "avatar">> = {};
  if (typeof name === "string" && name.trim()) {
    updates.name = name.trim();
  }
  if (typeof phone === "string") {
    updates.phone = phone.trim();
  }
  if (req.file) {
    updates.avatar = await saveAvatarFile(req.file, userId);
  } else if (typeof avatar === "string") {
    updates.avatar = avatar.trim();
  }

  const user = await User.findByIdAndUpdate(
    userId,
    { $set: updates },
    { new: true, runValidators: true },
  );

  if (!user) {
    res.status(404).json({ success: false, message: "User not found" });
    return;
  }

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    data: {
      user: formatUser(user),
    },
  });
}

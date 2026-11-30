import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User, UserRole } from "../models/user.model";

export interface AuthPayload {
  userId: string;
  role: UserRole;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthPayload;
    }
  }
}

export async function protect(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const token =
    req.cookies?.token ||
    (req.headers.authorization?.startsWith("Bearer ")
      ? req.headers.authorization.split(" ")[1]
      : undefined);

  if (!token) {
    res.status(401).json({ success: false, message: "Unauthorized" });
    return;
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    res.status(500).json({ success: false, message: "JWT_SECRET is missing" });
    return;
  }

  try {
    const decoded = jwt.verify(token, secret) as AuthPayload;
    const dbUser = await User.findById(decoded.userId).select("role status");

    if (!dbUser) {
      res.status(401).json({ success: false, message: "User not found" });
      return;
    }

    if (dbUser.status === "blocked") {
      res.status(403).json({ success: false, message: "Account is blocked" });
      return;
    }

    req.user = { userId: String(dbUser._id), role: dbUser.role };
    next();
  } catch {
    res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
}

export function authorizeRoles(...allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      res
        .status(403)
        .json({
          success: false,
          message: "Forbidden: insufficient role access",
        });
      return;
    }
    next();
  };
}

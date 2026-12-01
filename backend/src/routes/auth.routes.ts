// src/routes/auth.routes.ts
import { Router } from "express";
import {
  register,
  login,
  getProfile,
  updateProfile,
} from "../controllers/auth.controller";
import {
  registerValidator,
  loginValidator,
} from "../validators/auth.validator";
import { protect } from "../middlewares/auth.middleware";
import { avatarUpload } from "../middlewares/upload.middleware";

const router = Router();

router.post("/register", registerValidator, register);
router.post("/login", loginValidator, login);
router.get("/me", protect, getProfile);
router.put("/profile", protect, avatarUpload.single("avatar"), updateProfile);

export default router;

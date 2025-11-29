import express from "express";
import multer from "multer";
import {
  addProfile,
  listProfiles,
  updateProfile,
  deleteProfile,
} from "../controllers/profile_controller.js";
import { authMiddleware } from "../middle_ware/middle_ware.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, "uploads/"),
  filename: (_, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Protected routes
router.use(authMiddleware);
router.post("/add", upload.single("photo"), addProfile); // Create profile
router.get("/all", listProfiles); // List all profiles
router.put("/update/:id", upload.single("photo"), updateProfile); // Update profile
router.delete("/remove/:id", deleteProfile); // Delete profile

export default router;

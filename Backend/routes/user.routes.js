import { Router } from "express";
import {
  loginUser,
  logoutUser,
  registerUser,
  refreshAccessToken,
  changeCurrentPassword,
  getCurrentUser,
  updateAccountDetails,
  getProfile,
} from "../controllers/user.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/refresh-token", refreshAccessToken);

// Protected routes (all routes below require a valid access token)
router.use(verifyJWT);

router.post("/logout", logoutUser);
router.post("/change-password", changeCurrentPassword);
router.get("/current-user", getCurrentUser);
router.patch("/update-account", updateAccountDetails);
router.get("/profile", getProfile);

export default router;

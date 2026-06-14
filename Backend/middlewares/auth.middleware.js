

import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

export const verifyJWT = asyncHandler(async (req, res, next) => {
  const authHeader = req.header("Authorization");

  // Debug – remove once stable
  console.log(
    "verifyJWT -> Cookies:",
    req.cookies,
    "Auth:",
    authHeader || "(none)"
  );

  const token =
    req.cookies?.accessToken ||
    (authHeader && authHeader.replace(/^Bearer\s+/i, ""));

  if (!token) {
    console.warn("JWT missing. Cookies:", req.cookies, "Auth:", authHeader);
    throw new ApiError(401, "Unauthorized: token missing");
  }

  const secret = process.env.ACCESS_TOKEN_SECRET || process.env.JWT_SECRET;
  if (!secret) {
    console.error("JWT secret is not configured in env");
    throw new ApiError(500, "Server misconfiguration");
  }

  let decoded;
  try {
    decoded = jwt.verify(token, secret);
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      throw new ApiError(401, "Access token expired");
    }
    if (err.name === "JsonWebTokenError") {
      throw new ApiError(401, "Invalid access token");
    }
    console.error("Unexpected JWT verify error:", err);
    throw new ApiError(500, "Internal server error");
  }

  const userId = decoded?.id || decoded?._id || decoded?.userId;
  if (!userId) {
    throw new ApiError(401, "Invalid token payload");
  }

  const user = await User.findById(userId).select("-password -refreshToken");
  if (!user) {
    throw new ApiError(401, "Invalid Access Token: user not found");
  }

  req.user = user;
  next();
});

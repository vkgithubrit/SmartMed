import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.post(
  "/report",
  verifyJWT,                // protected ✅
  upload.single("file"),
  asyncHandler(async (req, res) => {
    const filePath = req.file?.path;

    const uploaded = await uploadToCloudinary(
      filePath,
      "smartmed/reports"
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        {
          url: uploaded.secure_url,
          publicId: uploaded.public_id,
        },
        "Report uploaded successfully"
      )
    );
  })
);

export default router;

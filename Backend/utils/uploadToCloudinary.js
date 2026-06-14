import cloudinary from "./cloudinary.js";
import fs from "fs";

export const uploadToCloudinary = async (
  localFilePath,
  folder = "smartmed/reports"
) => {
  try {
    if (!localFilePath) return null;

    const result = await cloudinary.uploader.upload(localFilePath, {
      folder,
      resource_type: "auto", // supports pdf, image, etc
    });

    // ✅ delete local file after upload
    fs.unlinkSync(localFilePath);

    return result;
  } catch (error) {
    if (localFilePath && fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }
    throw error;
  }
};

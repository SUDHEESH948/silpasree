import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import path from "path";

const isCloudinaryConfigured = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
);

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

export async function uploadMediaFile(
  buffer: Buffer,
  filename: string
): Promise<{ url: string; publicId: string; provider: "cloudinary" | "local" }> {
  if (isCloudinaryConfigured) {
    const result = await new Promise<{ secure_url: string; public_id: string }>(
      (resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "silpasree", resource_type: "auto" },
          (error, res) => {
            if (error || !res) return reject(error || new Error("Upload failed"));
            resolve({ secure_url: res.secure_url, public_id: res.public_id });
          }
        );
        stream.end(buffer);
      }
    );

    return {
      url: result.secure_url,
      publicId: result.public_id,
      provider: "cloudinary",
    };
  }

  // Local fallback in /public/uploads when Cloudinary env vars are not set
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, "_");
  const finalName = `${Date.now()}-${safeName}`;
  const fullPath = path.join(uploadsDir, finalName);
  fs.writeFileSync(fullPath, buffer);

  return {
    url: `/uploads/${finalName}`,
    publicId: finalName,
    provider: "local",
  };
}

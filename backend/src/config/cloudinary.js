const { v2: cloudinary } = require("cloudinary");
const fs = require("fs");
const path = require("path");

const isConfigured = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
);

if (isConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

async function uploadImage(buffer, filename) {
  if (isConfigured) {
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "silpasree", resource_type: "image" },
        (err, res) => {
          if (err || !res) return reject(err || new Error("Cloudinary upload failed"));
          resolve(res);
        }
      );
      stream.end(buffer);
    });
    return {
      url: result.secure_url,
      publicId: result.public_id,
      provider: "cloudinary",
    };
  }

  const uploadsDir = path.join(process.cwd(), "uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  const safeName = String(filename || "image.png").replace(/[^a-zA-Z0-9._-]/g, "_");
  const finalName = `${Date.now()}-${safeName}`;
  fs.writeFileSync(path.join(uploadsDir, finalName), buffer);
  return {
    url: `/uploads/${finalName}`,
    publicId: finalName,
    provider: "local",
  };
}

module.exports = { cloudinary, uploadImage, isConfigured };

const express = require("express");
const router = express.Router();
const multer = require("multer");
const cloudinary = require("../utils/cloudinary");
const auth = require("../middleware/auth");

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/upload", auth, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: "No file uploaded" });
    }

    const streamifier = require("streamifier");

    // upload buffer to Cloudinary
    const streamUpload = (buffer) => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: "tc_documents",
            resource_type: "auto",
          },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );
        streamifier.createReadStream(buffer).pipe(stream);
      });
    };

    const result = await streamUpload(req.file.buffer);

    res.json({
      public_id: result.public_id,
      url: result.secure_url,
      format: result.format,
      uploadedAt: new Date(),
    });
  } catch (err) {
    console.error("❌ Upload error:", err.message);
    res.status(500).json({ msg: "Server error during upload" });
  }
});

module.exports = router;
// backend/src/routes/app.routes.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const upload = require("../middleware/multer");
const Application = require("../models/Application");
const cloudinary = require("../utils/cloudinary");

// ✅ Student: create application (with file upload)
router.post("/", auth, role("student"), upload.single("file"), async (req, res) => {
  try {
    // ✅ Handle text fields from form-data
    const { course, college, reason } = req.body;
    const studentName = req.user.name;
    const studentEmail = req.user.email;

    if (!req.file) {
      return res.status(400).json({ msg: "No file uploaded" });
    }

    // ✅ Upload to Cloudinary
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "tc_documents", resource_type: "auto" },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      stream.end(req.file.buffer);
    });

    // ✅ Save to MongoDB
    const app = new Application({
      student: req.user._id,
      studentName,
      studentEmail,
      course,
      college,
      reason,
      files: [
        {
          public_id: result.public_id,
          url: result.secure_url,
          format: result.format,
        },
      ],
      status: "submitted",
    });

    await app.save();
    res.json({ msg: "Application submitted successfully ✅", app });
  } catch (err) {
    console.error("❌ Create app error:", err.message);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
});

// ✅ Student: get own applications
router.get("/mine", auth, role("student"), async (req, res) => {
  try {
    const apps = await Application.find({ student: req.user._id }).sort({ createdAt: -1 });
    res.json(apps);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ✅ Admin: get all applications
router.get("/", auth, role("admin"), async (req, res) => {
  try {
    const apps = await Application.find()
      .populate("student", "name email")
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ✅ Admin: update status
router.patch("/:id/status", auth, role("admin"), async (req, res) => {
  try {
    const { status, adminComment } = req.body;
    const validStatuses = ["submitted", "processing", "approved", "rejected"];
    if (!validStatuses.includes(status))
      return res.status(400).json({ msg: "Invalid status" });

    const updated = await Application.findByIdAndUpdate(
      req.params.id,
      { status, adminComment },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;

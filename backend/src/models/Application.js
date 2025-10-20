const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  studentName: { type: String, required: true },
  studentEmail: { type: String, required: true },
  course: { type: String, required: true },
  college: { type: String, required: true },
  reason: { type: String },
  files: [
    {
      public_id: String,
      url: String,
      format: String,
      uploadedAt: Date,
    },
  ],
  status: {
    type: String,
    enum: ["submitted", "processing", "approved", "rejected"],
    default: "submitted",
  },
  adminComment: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Application", ApplicationSchema);
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const connectDB = require("./src/config/db");
const seedAdmin = require("./src/seed/seedAdmin");

const app = express();
connectDB().then(() => seedAdmin());

app.use(helmet());
app.use(cors());

// Import routes (but register file routes first)
const fileRoutes = require("./src/routes/file.routes");
app.use("/api/files", fileRoutes);

// JSON parsers for other endpoints
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));


const authRoutes = require("./src/routes/auth.routes");
const appRoutes = require("./src/routes/app.routes");
app.use("/api/auth", authRoutes);
app.use("/api/apps", appRoutes);

app.get("/", (req, res) => res.send("TC Application Backend running"));

app.use((err, req, res, next) => {
  console.error("Server error:", err);
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({ msg: "File too large. Max size is 10MB." });
  }
  res.status(500).json({ msg: "Server error", error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on http://localhost:${PORT}`));

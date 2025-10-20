const bcrypt = require("bcryptjs");
const User = require("../models/User");

const seedAdmin = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPass = process.env.ADMIN_PASSWORD;
    if (!adminEmail || !adminPass) return;

    const existing = await User.findOne({ email: adminEmail });
    if (existing) return;

    const hashed = await bcrypt.hash(adminPass, 10);
    await new User({
      name: "Admin",
      email: adminEmail,
      password: hashed,
      role: "admin",
    }).save();

    console.log("✅ Admin user created successfully");
  } catch (err) {
    console.error("❌ Admin seeding failed:", err.message);
  }
};

module.exports = seedAdmin;
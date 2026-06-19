const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: String,
    employeeId: String,
    password: String,
    role: {
      type: String,
      enum: ["admin", "qi", "manager"],
      default: "qi",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);

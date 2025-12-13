const mongoose = require("mongoose");

const LikeSchema = new mongoose.Schema(
  {
    fromNumber: { type: Number, required: true },
    fromGender: { type: String, enum: ["M", "F"], required: true },

    toNumber: { type: Number, required: true },
    toGender: { type: String, enum: ["M", "F"], required: true },
  },
  { timestamps: true }
);

// 🔥 prevent duplicate like
LikeSchema.index(
  {
    fromNumber: 1,
    fromGender: 1,
    toNumber: 1,
    toGender: 1,
  },
  { unique: true }
);

module.exports = mongoose.model("Like", LikeSchema);

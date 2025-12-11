const mongoose = require("mongoose");

const LikeSchema = new mongoose.Schema(
  {
    fromNumber: { type: Number, required: true },
    toNumber: { type: Number, required: true },
  },
  { timestamps: true }
);

// Mencegah duplicate like
LikeSchema.index({ fromNumber: 1, toNumber: 1 }, { unique: true });

module.exports = mongoose.model("Like", LikeSchema);

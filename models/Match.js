const mongoose = require("mongoose");

const MatchSchema = new mongoose.Schema(
  {
    p1Number: { type: Number, required: true },
    p1Gender: { type: String, enum: ["M", "F"], required: true },

    p2Number: { type: Number, required: true },
    p2Gender: { type: String, enum: ["M", "F"], required: true },
  },
  { timestamps: true }
);

// 🔥 prevent duplicate match
MatchSchema.index(
  {
    p1Number: 1,
    p1Gender: 1,
    p2Number: 1,
    p2Gender: 1,
  },
  { unique: true }
);

module.exports = mongoose.model("Match", MatchSchema);

const mongoose = require("mongoose");

const MatchSchema = new mongoose.Schema(
  {
    participant1: { type: Number, required: true },
    participant2: { type: Number, required: true },
  },
  { timestamps: true }
);

// Mencegah duplicate match
MatchSchema.index({ participant1: 1, participant2: 1 }, { unique: true });

module.exports = mongoose.model("Match", MatchSchema);

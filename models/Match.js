const mongoose = require("mongoose");

const MatchSchema = new mongoose.Schema(
  {
    p1: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Participant",
      required: true,
    },
    p2: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Participant",
      required: true,
    },
  },
  { timestamps: true }
);

// 🔥 prevent duplicate match (A-B = B-A)
MatchSchema.index(
  {
    p1: 1,
    p2: 1,
  },
  { unique: true }
);

module.exports = mongoose.model("Match", MatchSchema);

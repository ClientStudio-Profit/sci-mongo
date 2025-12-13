const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema(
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

// prevent duplicate match
matchSchema.index({ p1: 1, p2: 1 }, { unique: true });

module.exports = mongoose.model("Match", matchSchema);

const mongoose = require("mongoose");

const LikeSchema = new mongoose.Schema(
  {
    picker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Participant",
      required: true,
    },
    target: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Participant",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// 1 peserta hanya boleh like target yang sama 1x
LikeSchema.index({ picker: 1, target: 1 }, { unique: true });

module.exports = mongoose.model("Like", LikeSchema);

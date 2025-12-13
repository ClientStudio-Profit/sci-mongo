const mongoose = require("mongoose");

const LikeSchema = new mongoose.Schema(
  {
    participantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Participant",
      required: true,
      unique: true, // 1 participant = 1 doc
    },

    fullName: String,
    number: Number,
    gender: { type: String, enum: ["M", "F"] },
    image: String,
    address: String,

    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Participant",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Like", LikeSchema);

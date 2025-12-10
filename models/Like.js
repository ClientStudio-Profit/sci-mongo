import mongoose from "mongoose";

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
    unique: true,
  }
);

LikeSchema.index({ picker: 1, target: 1 }, { unique: true });

export default mongoose.model("Like", LikeSchema);

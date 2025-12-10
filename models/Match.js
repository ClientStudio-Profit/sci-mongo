import mongoose from "mongoose";

const MatchSchema = new mongoose.Schema(
  {
    participant1: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Participant",
      required: true,
    },
    participant2: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Participant",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

MatchSchema.index({ participant1: 1, participant2: 1 }, { unique: true });

export default mongoose.model("Match", MatchSchema);

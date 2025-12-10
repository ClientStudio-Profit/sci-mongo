import mongoose from "mongoose";

const ParticipantSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    nomorPunggung: {
      type: Number,
      required: true,
      unique: true, // nomor punggung tidak boleh sama
    },
    address: {
      type: String,
      default: "",
    },
    gender: {
      type: String,
      enum: ["M", "F"],
      required: true,
    },
    image: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Participant", ParticipantSchema);

const mongoose = require("mongoose");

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
      unique: true,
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

module.exports = mongoose.model("Participant", ParticipantSchema);

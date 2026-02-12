const mongoose = require("mongoose");

const ParticipantSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    number: { type: Number, required: true },
    address: { type: String, default: "" },

    religion: { type: String, default: "" }, // ✅ fix tipe
    birthYear: { type: Number }, // ✅ fix tipe

    gender: { type: String, enum: ["M", "F"], required: true },
    image: { type: String, default: "" },
  },
  { timestamps: true },
);

// SAME NUMBER allowed, different gender
ParticipantSchema.index({ number: 1, gender: 1 }, { unique: true });

module.exports = mongoose.model("Participant", ParticipantSchema);

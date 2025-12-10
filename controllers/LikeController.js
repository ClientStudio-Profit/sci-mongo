const { Like, Match, Participant } = require("../models");

class LikeController {
  static async create(req, res) {
    try {
      const { fromNumber, toNumbers } = req.body; // toNumbers = array of participant numbers

      if (!Array.isArray(toNumbers) || toNumbers.length === 0) {
        return res.status(400).json({ message: "Pilih minimal 1 peserta" });
      }

      if (toNumbers.length > 3) {
        return res.status(400).json({ message: "Max pilih 3 peserta" });
      }

      // Cari participant yang pilih
      const fromParticipant = await Participant.findOne({ number: fromNumber });
      if (!fromParticipant)
        return res.status(404).json({ message: "Peserta tidak ditemukan" });

      const createdLikes = [];

      for (let toNumber of toNumbers) {
        if (fromNumber === toNumber) continue; // skip diri sendiri

        // Cari target participant
        const toParticipant = await Participant.findOne({ number: toNumber });
        if (!toParticipant) continue;

        // cek sudah like sebelumnya
        const existing = await Like.findOne({
          fromId: fromParticipant._id,
          toId: toParticipant._id,
        });
        if (existing) continue;

        // create like
        const newLike = await Like.create({
          fromId: fromParticipant._id,
          toId: toParticipant._id,
        });
        createdLikes.push(newLike);

        // cek mutual like
        const mutual = await Like.findOne({
          fromId: toParticipant._id,
          toId: fromParticipant._id,
        });
        if (mutual) {
          await Match.create({
            participantA: fromParticipant._id,
            participantB: toParticipant._id,
          });
        }
      }

      res.status(201).json({ message: "Likes created", createdLikes });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async findAll(req, res) {
    try {
      const data = await Like.find();
      res.status(200).json(data);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = LikeController;

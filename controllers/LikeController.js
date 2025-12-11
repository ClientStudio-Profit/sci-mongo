const Like = require("../models/Like");
const Match = require("../models/Match");
const Participant = require("../models/Participant");

class LikeController {
  static async create(req, res) {
    try {
      const { fromNumber, toNumbers } = req.body;

      if (!Array.isArray(toNumbers) || toNumbers.length === 0)
        return res.status(400).json({ message: "Pilih minimal 1 peserta" });
      if (toNumbers.length > 3)
        return res.status(400).json({ message: "Max pilih 3 peserta" });

      const fromParticipant = await Participant.findOne({ number: fromNumber });
      if (!fromParticipant)
        return res.status(404).json({ message: "Peserta tidak ditemukan" });

      const createdLikes = [];

      for (let toNumber of toNumbers) {
        if (fromNumber === toNumber) continue;
        const toParticipant = await Participant.findOne({ number: toNumber });
        if (!toParticipant) continue;

        // Gender check
        if (fromParticipant.gender === toParticipant.gender) continue;

        // Check existing like
        const existing = await Like.findOne({ fromNumber, toNumber });
        if (existing) continue;

        const newLike = await Like.create({ fromNumber, toNumber });
        createdLikes.push(newLike);

        // Check mutual like → create match
        const mutual = await Like.findOne({
          fromNumber: toNumber,
          toNumber: fromNumber,
        });
        if (mutual) {
          const [p1, p2] = [fromNumber, toNumber].sort((a, b) => a - b); // sort to prevent duplicate order
          await Match.create({ participant1: p1, participant2: p2 });
        }
      }

      res.status(201).json({ message: "Likes created", createdLikes });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async findAll(req, res) {
    try {
      const likes = await Like.find();
      res.status(200).json(likes);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = LikeController;

const Like = require("../models/Like");
const Match = require("../models/Match");
const Participant = require("../models/Participant");

class LikeController {
  // CREATE LIKE
  static async create(req, res) {
    try {
      const { fromNumber, toNumbers } = req.body;

      // Validation
      if (!fromNumber)
        return res.status(400).json({ message: "fromNumber wajib diisi" });

      if (!Array.isArray(toNumbers) || toNumbers.length === 0)
        return res.status(400).json({ message: "Pilih minimal 1 member" });

      if (toNumbers.length > 4)
        return res.status(400).json({ message: "Max pilih 4 member" });

      // Check if sender exists
      const fromParticipant = await Participant.findOne({ number: fromNumber });
      if (!fromParticipant)
        return res
          .status(404)
          .json({ message: "Member pengirim tidak ditemukan" });

      const createdLikes = [];

      for (let toNumber of toNumbers) {
        // Prevent liking own number
        if (fromNumber === toNumber) continue;

        // Check if target participant exists
        const toParticipant = await Participant.findOne({ number: toNumber });
        if (!toParticipant) continue;

        // Gender restriction: skip same gender
        if (fromParticipant.gender === toParticipant.gender) continue;

        // Check if like already exists
        const existing = await Like.findOne({ fromNumber, toNumber });
        if (existing) continue;

        // Create new like
        const newLike = await Like.create({ fromNumber, toNumber });
        createdLikes.push(newLike);

        // Check mutual like → create match
        const mutual = await Like.findOne({
          fromNumber: toNumber,
          toNumber: fromNumber,
        });

        if (mutual) {
          // Sort smaller number first → avoid duplicates
          const [p1, p2] = [fromNumber, toNumber].sort((a, b) => a - b);

          // Check if match already exists
          const existMatch = await Match.findOne({
            participant1: p1,
            participant2: p2,
          });
          if (!existMatch) {
            await Match.create({ participant1: p1, participant2: p2 });
          }
        }
      }

      res.status(201).json({
        message: "Likes berhasil dibuat",
        total: createdLikes.length,
        createdLikes,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // GET ALL LIKES
  static async findAll(req, res) {
    try {
      const likes = await Like.find().sort({ _id: -1 });
      res.status(200).json(likes);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = LikeController;

const { Like } = require("../models/Like");
const { Match } = require("../models/Match");

class LikeController {
  static async create(req, res) {
    try {
      const { fromId, toId } = req.body;

      if (fromId === toId) {
        return res
          .status(400)
          .json({ message: "Tidak boleh like diri sendiri!" });
      }

      // Cek sudah like sama?
      const existing = await Like.findOne({ fromId, toId });
      if (existing) {
        return res.status(400).json({ message: "Sudah like orang ini!" });
      }

      // Cek sudah 3 pilihan?
      const count = await Like.countDocuments({ fromId });
      if (count >= 3) {
        return res.status(400).json({ message: "Max like adalah 3!" });
      }

      // Save like
      const newLike = await Like.create({ fromId, toId });

      // Cek apakah mutual like?
      const mutual = await Like.findOne({ fromId: toId, toId: fromId });

      if (mutual) {
        await Match.create({
          participantA: fromId,
          participantB: toId,
        });
      }

      res.status(201).json(newLike);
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

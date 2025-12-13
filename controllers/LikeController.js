const Like = require("../models/Like");
const Match = require("../models/Match");
const Participant = require("../models/Participant");

class LikeController {
  // ===============================
  // CREATE LIKE
  // ===============================
  static async create(req, res) {
    try {
      const { fromNumber, fromGender, toParticipants } = req.body;

      if (!fromNumber || !fromGender)
        return res.status(400).json({ message: "Invalid sender" });

      if (!Array.isArray(toParticipants) || toParticipants.length === 0)
        return res
          .status(400)
          .json({ message: "Choose at least 1 participant" });

      if (toParticipants.length > 4)
        return res.status(400).json({ message: "Max 4 allowed" });

      // check sender
      const sender = await Participant.findOne({
        number: fromNumber,
        gender: fromGender,
      });

      if (!sender) return res.status(404).json({ message: "Sender not found" });

      // total like limit
      const totalLikes = await Like.countDocuments({
        fromNumber,
        fromGender,
      });

      if (totalLikes >= 4)
        return res.status(400).json({ message: "Like limit reached" });

      let created = 0;

      for (const target of toParticipants) {
        // skip same gender
        if (fromGender === target.gender) continue;

        // prevent duplicate
        const exists = await Like.findOne({
          fromNumber,
          fromGender,
          toNumber: target.number,
          toGender: target.gender,
        });
        if (exists) continue;

        // create like
        await Like.create({
          fromNumber,
          fromGender,
          toNumber: target.number,
          toGender: target.gender,
        });

        created++;

        // 🔥 MUTUAL LIKE CHECK
        const mutual = await Like.findOne({
          fromNumber: target.number,
          fromGender: target.gender,
          toNumber: fromNumber,
          toGender: fromGender,
        });

        if (mutual) {
          // normalize order (avoid duplicate match)
          const pair = [
            { n: fromNumber, g: fromGender },
            { n: target.number, g: target.gender },
          ].sort((a, b) => `${a.n}${a.g}`.localeCompare(`${b.n}${b.g}`));

          await Match.findOneAndUpdate(
            {
              p1Number: pair[0].n,
              p1Gender: pair[0].g,
              p2Number: pair[1].n,
              p2Gender: pair[1].g,
            },
            {},
            { upsert: true }
          );
        }
      }

      res.status(201).json({
        message: "Likes processed",
        created,
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // ===============================
  // GET ALL LIKES
  // ===============================
  static async findAll(req, res) {
    const likes = await Like.find().sort({ createdAt: -1 });
    res.json(likes);
  }

  // ===============================
  // DELETE SINGLE LIKE (OPTIONAL)
  // ===============================
  static async delete(req, res) {
    const { id } = req.params;
    const deleted = await Like.findByIdAndDelete(id);

    if (!deleted) return res.status(404).json({ message: "Like not found" });

    res.json({ message: "Like deleted" });
  }

  // ===============================
  // 🔥 DELETE ALL LIKES + MATCHES
  // ===============================
  static async deleteAll(req, res) {
    await Like.deleteMany({});
    await Match.deleteMany({});

    res.json({
      message: "All likes and matches deleted",
    });
  }
}

module.exports = LikeController;

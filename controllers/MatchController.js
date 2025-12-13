const Match = require("../models/Match");
const Like = require("../models/Like");

class MatchController {
  // ===============================
  // 🔥 GET ALL MATCHES
  // ===============================
  static async getMatches(req, res) {
    try {
      const matches = await Match.find()
        .populate("p1")
        .populate("p2")
        .sort({ createdAt: -1 });

      const result = matches.map((m) => ({
        matchId: m._id,
        participant1: {
          id: m.p1._id,
          fullName: m.p1.fullName,
          number: m.p1.number,
          gender: m.p1.gender,
          image: m.p1.image,
          address: m.p1.address,
        },
        participant2: {
          id: m.p2._id,
          fullName: m.p2.fullName,
          number: m.p2.number,
          gender: m.p2.gender,
          image: m.p2.image,
          address: m.p2.address,
        },
        createdAt: m.createdAt,
      }));

      res.json({
        total: result.length,
        matches: result,
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // ===============================
  // 💘 GENERATE MATCHES (MUTUAL LIKE)
  // ===============================
  static async generateMatches(req, res) {
    try {
      const likes = await Like.find();
      let created = 0;

      for (const like of likes) {
        if (!like.likes || like.likes.length === 0) continue;

        for (const targetId of like.likes) {
          if (!targetId) continue;

          // Check mutual like
          const mutual = await Like.findOne({
            participantId: targetId,
            likes: { $in: [like.participantId] },
          });
          if (!mutual) continue;

          // Sort IDs as strings to prevent duplicates
          const fromId = like.participantId.toString();
          const toId = targetId.toString();
          const [p1, p2] = fromId < toId ? [fromId, toId] : [toId, fromId];

          try {
            await Match.create({ p1, p2 });
            created++;
          } catch (err) {
            // ignore duplicate key errors
            if (err.code !== 11000) {
              console.error("Match create error:", err);
            }
          }
        }
      }

      res.json({
        message: "Matches generated successfully",
        totalCreated: created,
      });
    } catch (err) {
      console.error("Generate Matches Error:", err);
      res.status(500).json({ error: err.message });
    }
  }

  // ===============================
  // ❌ DELETE ALL MATCHES
  // ===============================
  static async deleteAll(req, res) {
    await Match.deleteMany({});
    res.json({ message: "All matches deleted" });
  }
}

module.exports = MatchController;

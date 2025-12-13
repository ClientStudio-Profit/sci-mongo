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

      // filter out invalid likes
      const validLikes = likes.filter(
        (like) => like.from && like.to && like.to.length > 0
      );

      // create a map for quick mutual like lookup
      const likeMap = new Map();
      validLikes.forEach((like) => {
        likeMap.set(
          like.from.toString(),
          like.to.map((id) => id.toString())
        );
      });

      for (const like of validLikes) {
        const fromId = like.from.toString();

        for (const targetId of like.to) {
          if (!targetId) continue;
          const targetIdStr = targetId.toString();

          // check mutual like
          const targetLikes = likeMap.get(targetIdStr) || [];
          if (!targetLikes.includes(fromId)) continue;

          // sort ids to avoid duplicates
          const [p1, p2] =
            fromId < targetIdStr
              ? [fromId, targetIdStr]
              : [targetIdStr, fromId];

          // create match if not exists
          try {
            await Match.create({ p1, p2 });
            created++;
          } catch (err) {
            if (err.code !== 11000) console.error("Match create error:", err);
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

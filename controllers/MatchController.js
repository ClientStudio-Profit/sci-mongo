const Match = require("../models/Match");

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
  // ❌ DELETE ALL MATCHES
  // ===============================
  static async deleteAll(req, res) {
    await Match.deleteMany({});
    res.json({ message: "All matches deleted" });
  }
}

module.exports = MatchController;

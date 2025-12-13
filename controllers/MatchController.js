const Match = require("../models/Match");
const Participant = require("../models/Participant");
const Like = require("../models/Like");

class MatchController {
  static async findAll(req, res) {
    const matches = await Match.find().sort({ createdAt: -1 });
    const result = [];

    for (const m of matches) {
      const p1 = await Participant.findOne({
        number: m.p1Number,
        gender: m.p1Gender,
      });
      const p2 = await Participant.findOne({
        number: m.p2Number,
        gender: m.p2Gender,
      });

      result.push({
        _id: m._id,
        participant1: p1,
        participant2: p2,
        createdAt: m.createdAt,
      });
    }

    res.json(result);
  }

  static async findByParticipant(req, res) {
    const { number, gender } = req.params;

    const matches = await Match.find({
      $or: [
        { p1Number: number, p1Gender: gender },
        { p2Number: number, p2Gender: gender },
      ],
    });

    const result = [];

    for (const m of matches) {
      const p1 = await Participant.findOne({
        number: m.p1Number,
        gender: m.p1Gender,
      });
      const p2 = await Participant.findOne({
        number: m.p2Number,
        gender: m.p2Gender,
      });

      result.push({
        participant1: p1,
        participant2: p2,
        createdAt: m.createdAt,
      });
    }

    res.json(result);
  }

  // 🔥 TAMBAHAN: GENERATE MATCHES DARI LIKE
  static async generateMatches(req, res) {
    // optional reset
    await Match.deleteMany({});

    const likes = await Like.find();
    let created = 0;

    for (const like of likes) {
      const mutual = await Like.findOne({
        fromNumber: like.toNumber,
        fromGender: like.toGender,
        toNumber: like.fromNumber,
        toGender: like.fromGender,
      });

      if (!mutual) continue;

      // normalize order
      const pair = [
        { n: like.fromNumber, g: like.fromGender },
        { n: like.toNumber, g: like.toGender },
      ].sort((a, b) => `${a.n}${a.g}`.localeCompare(`${b.n}${b.g}`));

      const exists = await Match.findOne({
        p1Number: pair[0].n,
        p1Gender: pair[0].g,
        p2Number: pair[1].n,
        p2Gender: pair[1].g,
      });

      if (exists) continue;

      await Match.create({
        p1Number: pair[0].n,
        p1Gender: pair[0].g,
        p2Number: pair[1].n,
        p2Gender: pair[1].g,
      });

      created++;
    }

    res.json({
      message: "Matches generated",
      total: created,
    });
  }

  static async delete(req, res) {
    const { id } = req.params;
    await Match.findByIdAndDelete(id);
    res.json({ message: "Match deleted" });
  }
}

module.exports = MatchController;

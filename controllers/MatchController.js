const Match = require("../models/Match");
const Like = require("../models/Like");
const Participant = require("../models/Participant");

class MatchController {
  static async generateMatches(req, res) {
    const likeDocs = await Like.find();
    let created = 0;

    for (const doc of likeDocs) {
      for (const targetId of doc.likes) {
        const targetLike = await Like.findOne({
          participantId: targetId,
          likes: doc.participantId,
        });

        if (!targetLike) continue;

        const p1 = await Participant.findById(doc.participantId);
        const p2 = await Participant.findById(targetId);

        if (!p1 || !p2) continue;

        const pair = [
          { n: p1.number, g: p1.gender },
          { n: p2.number, g: p2.gender },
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
    }

    res.json({
      message: "Matches generated",
      total: created,
    });
  }
}

module.exports = MatchController;

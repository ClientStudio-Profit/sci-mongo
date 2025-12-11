const Match = require("../models/Match");
const Participant = require("../models/Participant");

class MatchController {
  static async findAll(req, res) {
    try {
      const matches = await Match.find();
      const result = [];

      for (let match of matches) {
        const p1 = await Participant.findOne({ number: match.participant1 });
        const p2 = await Participant.findOne({ number: match.participant2 });
        result.push({
          participant1: p1
            ? { number: p1.number, fullName: p1.fullName, gender: p1.gender }
            : null,
          participant2: p2
            ? { number: p2.number, fullName: p2.fullName, gender: p2.gender }
            : null,
          createdAt: match.createdAt,
        });
      }

      res.status(200).json(matches);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async findByParticipantNumber(req, res) {
    try {
      const { number } = req.params;
      const matches = await Match.find({
        $or: [{ participant1: number }, { participant2: number }],
      });

      const result = [];
      for (let match of matches) {
        const p1 = await Participant.findOne({ number: match.participant1 });
        const p2 = await Participant.findOne({ number: match.participant2 });
        result.push({
          participant1: p1
            ? { number: p1.number, fullName: p1.fullName, gender: p1.gender }
            : null,
          participant2: p2
            ? { number: p2.number, fullName: p2.fullName, gender: p2.gender }
            : null,
          createdAt: match.createdAt,
        });
      }

      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async delete(req, res) {
    try {
      const { id } = req.params; // MongoDB _id
      const deleted = await Match.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ message: "Match not found" });
      res.status(200).json({ message: "Match deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = MatchController;

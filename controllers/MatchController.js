const { Match } = require("../models/Match");

class MatchController {
  static async findAll(req, res) {
    try {
      const matches = await Match.find()
        .populate("participantA")
        .populate("participantB");

      res.status(200).json(matches);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = MatchController;

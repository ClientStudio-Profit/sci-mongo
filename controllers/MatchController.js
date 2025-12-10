const { Match, Participant } = require("../models");

class MatchController {
  // Get all matches
  static async findAll(req, res) {
    try {
      const matches = await Match.find()
        .populate("participantA", "number fullName")
        .populate("participantB", "number fullName");

      res.status(200).json(matches);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Search matches by participant number
  static async findByParticipantNumber(req, res) {
    try {
      const { number } = req.params;
      const participant = await Participant.findOne({ number });
      if (!participant)
        return res.status(404).json({ message: "Peserta tidak ditemukan" });

      const matches = await Match.find({
        $or: [
          { participantA: participant._id },
          { participantB: participant._id },
        ],
      })
        .populate("participantA", "number fullName")
        .populate("participantB", "number fullName");

      res.status(200).json(matches);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Delete match by ID
  static async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await Match.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ message: "Match not found" });
      res.status(200).json({ message: "Match deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = MatchController;

const Participant = require("../models/Participant");

class ParticipantController {
  static async findAll(req, res) {
    try {
      const data = await Participant.find();
      res.status(200).json(data);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async findOne(req, res) {
    try {
      const { number } = req.params;
      const participant = await Participant.findOne({ number });
      if (!participant) return res.status(404).json({ message: "Not found" });
      res.status(200).json(participant);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async create(req, res) {
    try {
      const { fullName, number, address, gender, image } = req.body;
      const newParticipant = await Participant.create({
        fullName,
        number,
        address,
        gender,
        image,
      });
      res.status(201).json(newParticipant);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async update(req, res) {
    try {
      const { number } = req.params;
      const updated = await Participant.findOneAndUpdate({ number }, req.body, {
        new: true,
        runValidators: true,
      });
      if (!updated) return res.status(404).json({ message: "Not found" });
      res.status(200).json(updated);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async delete(req, res) {
    try {
      const { number } = req.params;
      const deleted = await Participant.findOneAndDelete({ number });
      if (!deleted) return res.status(404).json({ message: "Not found" });
      res.status(200).json({ message: "Deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = ParticipantController;

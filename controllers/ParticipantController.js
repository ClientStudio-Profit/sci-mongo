const { Participant } = require("../models/Participant");

class ParticipantController {
  static async create(req, res) {
    try {
      const { fullName, nomorPunggung, address, gender, image } = req.body;
      const newParticipant = await Participant.create({
        fullName,
        nomorPunggung,
        address,
        gender,
        image,
      });
      res.status(201).json(newParticipant);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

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
      const { id } = req.params;
      const participant = await Participant.findById(id);

      if (!participant) return res.status(404).json({ message: "Not found" });

      res.status(200).json(participant);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = ParticipantController;

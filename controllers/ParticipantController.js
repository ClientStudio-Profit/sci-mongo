const { Participant } = require("../models");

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
      const { id } = req.params;
      const participant = await Participant.findById(id);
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

  // PUT update seluruh data
  static async update(req, res) {
    try {
      const { id } = req.params;
      const updated = await Participant.findByIdAndUpdate(id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!updated) return res.status(404).json({ message: "Not found" });
      res.status(200).json(updated);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // PATCH update sebagian data
  static async updatePartial(req, res) {
    try {
      const { id } = req.params;
      const updated = await Participant.findByIdAndUpdate(
        id,
        { $set: req.body },
        { new: true, runValidators: true }
      );
      if (!updated) return res.status(404).json({ message: "Not found" });
      res.status(200).json(updated);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // DELETE peserta
  static async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await Participant.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ message: "Not found" });
      res.status(200).json({ message: "Deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = ParticipantController;

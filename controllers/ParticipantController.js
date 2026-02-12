const Participant = require("../models/Participant");

class ParticipantController {
  static async findAll(req, res) {
    const data = await Participant.find();
    res.json(data);
  }

  static async findOne(req, res) {
    const { number, gender } = req.params;
    const participant = await Participant.findOne({ number, gender });

    if (!participant)
      return res.status(404).json({ message: "Participant not found" });

    res.json(participant);
  }

  static async create(req, res) {
    const { fullName, number, address, gender, religion, birthYear, image } =
      req.body;
    const participant = await Participant.create({
      fullName,
      number,
      address,
      religion,
      birthYear,
      gender,
      image,
    });
    res.status(201).json(participant);
  }

  static async update(req, res) {
    const { number, gender } = req.params;
    const updated = await Participant.findOneAndUpdate(
      { number, gender },
      req.body,
      { new: true },
    );

    if (!updated)
      return res.status(404).json({ message: "Participant not found" });

    res.json(updated);
  }

  static async delete(req, res) {
    const _id = req.params.id;
    const deleted = await Participant.findOneAndDelete({ _id });

    if (!deleted)
      return res.status(404).json({ message: "Participant not found" });

    res.json({ message: "Deleted successfully" });
  }
}

module.exports = ParticipantController;

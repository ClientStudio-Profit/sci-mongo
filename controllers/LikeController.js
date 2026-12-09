const Like = require("../models/Like");
const Match = require("../models/Match");
const Participant = require("../models/Participant");

class LikeController {
  // ===============================
  // SUBMIT LIKES (APPEND, MAX 4)
  // ===============================
  static async submit(req, res) {
    try {
      const { participantId, likes } = req.body;

      if (!participantId || !Array.isArray(likes))
        return res.status(400).json({ message: "Invalid payload" });

      if (likes.length === 0)
        return res
          .status(400)
          .json({ message: "Choose at least 1 participant" });

      if (likes.length > 4)
        return res.status(400).json({ message: "Max 4 likes per submit" });

      // ===============================
      // VALIDATE SENDER
      // ===============================
      const sender = await Participant.findById(participantId);
      if (!sender)
        return res.status(404).json({ message: "Participant not found" });

      // ===============================
      // VALIDATE TARGETS
      // ===============================
      for (const targetId of likes) {
        if (targetId.toString() === participantId)
          return res.status(400).json({ message: "Cannot like yourself" });

        const target = await Participant.findById(targetId);
        if (!target)
          return res.status(404).json({ message: "Target not found" });

        if (target.gender === sender.gender)
          return res.status(400).json({ message: "Same gender not allowed" });
      }

      // ===============================
      // FIND / CREATE LIKE DOC
      // ===============================
      let likeDoc = await Like.findOne({ participantId });

      if (!likeDoc) {
        likeDoc = await Like.create({
          participantId,
          fullName: sender.fullName,
          number: sender.number,
          gender: sender.gender,
          image: sender.image,
          address: sender.address,
          likes: [],
        });
      }

      // ===============================
      // 🔥 APPEND LIKES (NO DUPLICATE)
      // ===============================
      const mergedLikes = [
        ...new Set([
          ...likeDoc.likes.map((id) => id.toString()),
          ...likes.map((id) => id.toString()),
        ]),
      ];

      if (mergedLikes.length > 4)
        return res.status(400).json({
          message: "You already reached max 4 total likes",
        });

      likeDoc.likes = mergedLikes;
      await likeDoc.save();

      // ===============================
      // 🔥 AUTO GENERATE MATCHES
      // ===============================
      let matchesCreated = 0;

      for (const targetId of likes) {
        const targetLikeDoc = await Like.findOne({
          participantId: targetId,
          likes: participantId,
        });

        if (!targetLikeDoc) continue;

        // normalize pair (avoid duplicate match)
        const pair = [participantId.toString(), targetId.toString()].sort();

        const exists = await Match.findOne({
          p1: pair[0],
          p2: pair[1],
        });

        if (exists) continue;

        await Match.create({
          p1: pair[0],
          p2: pair[1],
        });

        matchesCreated++;
      }

      res.status(201).json({
        message: "Likes saved",
        totalLikes: likeDoc.likes.length,
        matchesCreated,
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // ===============================
  // GET ALL LIKES
  // ===============================
  static async findAll(req, res) {
    const likes = await Like.find().populate("participantId").populate("likes");
    res.json(likes);
  }

  // ===============================
  // DELETE ALL
  // ===============================
  static async deleteAll(req, res) {
    await Like.deleteMany({});
    await Match.deleteMany({});
    res.json({ message: "All likes & matches deleted" });
  }

  static async deleteOne(req, res) {
    const deleted = await Like.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: "Like not found" });

    await Match.deleteMany({
      $or: [{ p1: deleted.participantId }, { p2: deleted.participantId }],
    });

    res.json({ message: "Like deleted" });
  }
}

module.exports = LikeController;

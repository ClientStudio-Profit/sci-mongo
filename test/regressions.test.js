const { test } = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const Participant = require("../models/Participant");
const Like = require("../models/Like");
const Match = require("../models/Match");
const ParticipantController = require("../controllers/ParticipantController");
const LikeController = require("../controllers/LikeController");

function response() {
  return {
    statusCode: 200,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
}

test("participant update uses the URL id and validates the updated data", async (t) => {
  const id = "507f1f77bcf86cd799439011";
  const body = { fullName: "Updated participant" };
  t.mock.method(Participant, "findOneAndUpdate", async (filter, update, options) => {
    assert.deepEqual(filter, { _id: id });
    assert.equal(update, body);
    assert.equal(options.new, true);
    assert.equal(options.runValidators, true);
    return { _id: id, ...body };
  });
  const res = response();
  await ParticipantController.update({ params: { id }, body }, res);
  assert.equal(res.body._id, id);
});

test("deleting a like removes matches using its participant id", async (t) => {
  const id = "507f1f77bcf86cd799439011";
  const participantId = "507f1f77bcf86cd799439012";
  t.mock.method(Like, "findByIdAndDelete", async (value) => {
    assert.equal(value, id);
    return { participantId };
  });
  t.mock.method(Match, "deleteMany", async (filter) => {
    assert.deepEqual(filter, { $or: [{ p1: participantId }, { p2: participantId }] });
  });
  const res = response();
  await LikeController.deleteOne({ params: { id } }, res);
  assert.equal(res.statusCode, 200);
});

test("deleting a missing like returns 404 without deleting matches", async (t) => {
  t.mock.method(Like, "findByIdAndDelete", async () => null);
  const deleteMatches = t.mock.method(Match, "deleteMany");
  const res = response();
  await LikeController.deleteOne({ params: { id: "507f1f77bcf86cd799439011" } }, res);
  assert.equal(res.statusCode, 404);
  assert.equal(deleteMatches.mock.callCount(), 0);
});

test("DELETE /likes/deleteAll reaches the bulk deletion handler", async (t) => {
  let likesDeleted = false;
  let matchesDeleted = false;
  t.mock.method(Like, "deleteMany", async () => { likesDeleted = true; });
  t.mock.method(Match, "deleteMany", async () => { matchesDeleted = true; });
  t.mock.method(Like, "findByIdAndDelete", async () => {
    throw new Error("Bulk deletion incorrectly treated as a document id");
  });
  const app = express();
  app.use("/likes", require("../routes/like"));
  const server = await new Promise((resolve) => {
    const listener = app.listen(0, "127.0.0.1", () => resolve(listener));
  });
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const res = await fetch(`http://127.0.0.1:${server.address().port}/likes/deleteAll`, { method: "DELETE" });
  assert.equal(res.status, 200);
  assert.equal(likesDeleted, true);
  assert.equal(matchesDeleted, true);
});

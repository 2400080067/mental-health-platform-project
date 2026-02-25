const router = require("express").Router();
const Session = require("../models/Session");

// Book session
router.post("/", async (req, res) => {
  const session = new Session(req.body);
  await session.save();
  res.json({ message: "Session booked" });
});

// View sessions
router.get("/", async (req, res) => {
  const sessions = await Session.find();
  res.json(sessions);
});

module.exports = router;
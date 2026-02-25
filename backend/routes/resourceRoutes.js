const router = require("express").Router();
const Resource = require("../models/Resource");

// Get all resources
router.get("/", async (req, res) => {
  const resources = await Resource.find();
  res.json(resources);
});

// Add resource (Admin)
router.post("/", async (req, res) => {
  const resource = new Resource(req.body);
  await resource.save();
  res.json({ message: "Resource added" });
});

module.exports = router;
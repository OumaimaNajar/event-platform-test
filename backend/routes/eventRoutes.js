const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  getEvents,
  getEvent,
  createEvent,
  deleteEvent,
  register,
  getClients,
} = require("../controllers/eventController"); // ✅ controllers, pas models

router.get("/events", getEvents);
router.get("/events/:id", getEvent);
router.post("/events", createEvent);
router.delete("/events/:id", deleteEvent);
router.post("/events/:id/register", protect, register);
router.get("/events/:id/clients", getClients);

module.exports = router;
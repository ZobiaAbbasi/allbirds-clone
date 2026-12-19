// backend/controllers/newsletterController.js
const Newsletter = require("../models/Newsletter");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/newsletter/subscribe
const subscribeNewsletter = async (req, res, next) => {
  try {
    const email = (req.body.email || "").trim().toLowerCase();
    const source = (req.body.source || "footer").trim();

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ message: "Please enter a valid email address" });
    }

    const existing = await Newsletter.findOne({ email });
    if (existing) {
      return res.status(200).json({
        message: "You are already subscribed to the newsletter",
        subscriber: existing
      });
    }

    const subscriber = await Newsletter.create({ email, source });
    return res.status(201).json({
      message: "Subscribed successfully",
      subscriber
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(200).json({ message: "You are already subscribed to the newsletter" });
    }
    next(error);
  }
};

// GET /api/newsletter
const getSubscribers = async (req, res, next) => {
  try {
    const subscribers = await Newsletter.find().sort({ subscribedAt: -1 });
    res.status(200).json(subscribers);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  subscribeNewsletter,
  getSubscribers
};
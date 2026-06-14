const Newsletter = require("../models/Newsletter");

// @desc    Subscribe to newsletter
// @route   POST /api/newsletter/subscribe
// @access  Public
const subscribe = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // Check if email already exists
    const existing = await Newsletter.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already subscribed" });
    }

    const subscription = new Newsletter({
      email,
      ipAddress: req.ip || req.headers["x-forwarded-for"] || "",
    });

    await subscription.save();

    res.status(201).json({
      message:
        "Successfully subscribed to newsletter! Check your email for 15% off.",
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email already subscribed" });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Unsubscribe from newsletter
// @route   PUT /api/newsletter/unsubscribe
// @access  Public
const unsubscribe = async (req, res) => {
  try {
    const { email } = req.body;

    const subscriber = await Newsletter.findOne({ email });
    if (!subscriber) {
      return res.status(404).json({ message: "Email not found" });
    }

    subscriber.isActive = false;
    await subscriber.save();

    res.json({ message: "Successfully unsubscribed from newsletter" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all subscribers (Admin)
// @route   GET /api/newsletter/admin/subscribers
// @access  Private/Admin
const getSubscribers = async (req, res) => {
  try {
    const { status } = req.query;
    let filter = {};

    if (status === "active") filter.isActive = true;
    if (status === "inactive") filter.isActive = false;

    const subscribers = await Newsletter.find(filter).sort({
      subscribedAt: -1,
    });

    const stats = {
      total: await Newsletter.countDocuments(),
      active: await Newsletter.countDocuments({ isActive: true }),
      inactive: await Newsletter.countDocuments({ isActive: false }),
    };

    res.json({ subscribers, stats });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete subscriber (Admin)
// @route   DELETE /api/newsletter/admin/:id
// @access  Private/Admin
const deleteSubscriber = async (req, res) => {
  try {
    const subscriber = await Newsletter.findById(req.params.id);

    if (!subscriber) {
      return res.status(404).json({ message: "Subscriber not found" });
    }

    await subscriber.deleteOne();
    res.json({ message: "Subscriber deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Export subscribers as CSV (Admin)
// @route   GET /api/newsletter/admin/export
// @access  Private/Admin
const exportSubscribers = async (req, res) => {
  try {
    const subscribers = await Newsletter.find({ isActive: true }).sort({
      subscribedAt: -1,
    });

    let csv = "Email,Subscribed Date,IP Address\n";

    subscribers.forEach((sub) => {
      csv += `${sub.email},${sub.subscribedAt.toISOString()},${sub.ipAddress || ""}\n`;
    });

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=newsletter-subscribers.csv",
    );
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  subscribe,
  unsubscribe,
  getSubscribers,
  deleteSubscriber,
  exportSubscribers,
};

const Press = require("../models/Press");

// @desc    Get all published press mentions
// @route   GET /api/press
// @access  Public
const getPress = async (req, res) => {
  try {
    const press = await Press.find({ isPublished: true }).sort({ date: -1 });
    res.json(press);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get featured press mentions (for logo strip)
// @route   GET /api/press/featured
// @access  Public
const getFeaturedPress = async (req, res) => {
  try {
    const featured = await Press.find({ isPublished: true, isFeatured: true })
      .sort({ date: -1 })
      .limit(8);
    res.json(featured);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all press (admin)
// @route   GET /api/press/admin/all
// @access  Private/Admin
const getAllPressAdmin = async (req, res) => {
  try {
    const press = await Press.find().sort({ date: -1 });
    res.json(press);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create press mention (admin)
// @route   POST /api/press/admin
// @access  Private/Admin
const createPress = async (req, res) => {
  try {
    const {
      title,
      outlet,
      outletLogo,
      date,
      description,
      url,
      isFeatured,
      isPublished,
    } = req.body;

    const press = await Press.create({
      title,
      outlet,
      outletLogo: outletLogo || "",
      date,
      description,
      url,
      isFeatured: isFeatured || false,
      isPublished: isPublished !== undefined ? isPublished : true,
    });

    res.status(201).json(press);
  } catch (error) {
    console.error("Create press error:", error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update press mention (admin)
// @route   PUT /api/press/admin/:id
// @access  Private/Admin
const updatePress = async (req, res) => {
  try {
    const press = await Press.findById(req.params.id);

    if (!press) {
      return res.status(404).json({ message: "Press mention not found" });
    }

    const updatedPress = await Press.findByIdAndUpdate(
      req.params.id,
      req.body,
      { returnDocument: "after", runValidators: true },
    );

    res.json(updatedPress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete press mention (admin)
// @route   DELETE /api/press/admin/:id
// @access  Private/Admin
const deletePress = async (req, res) => {
  try {
    const press = await Press.findById(req.params.id);

    if (!press) {
      return res.status(404).json({ message: "Press mention not found" });
    }

    await press.deleteOne();
    res.json({ message: "Press mention deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPress,
  getFeaturedPress,
  getAllPressAdmin,
  createPress,
  updatePress,
  deletePress,
};

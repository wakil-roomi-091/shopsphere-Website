const Collection = require("../models/Collection");
const Product = require("../models/Product");

// @desc    Get all collections
// @route   GET /api/collections
// @access  Public
const getCollections = async (req, res) => {
  try {
    const collections = await Collection.find({ isActive: true }).sort({
      createdAt: -1,
    });

    // Update product counts for each collection
    for (let collection of collections) {
      const productCount = await Product.countDocuments({
        category: collection.category,
      });
      collection.products = productCount;
      await collection.save();
    }

    res.json(collections);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single collection
// @route   GET /api/collections/:slug
// @access  Public
const getCollectionBySlug = async (req, res) => {
  try {
    const collection = await Collection.findOne({
      slug: req.params.slug,
      isActive: true,
    });
    if (!collection) {
      return res.status(404).json({ message: "Collection not found" });
    }
    res.json(collection);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all collections (admin)
// @route   GET /api/admin/collections
// @access  Private/Admin
const getAllCollections = async (req, res) => {
  try {
    const collections = await Collection.find().sort({ createdAt: -1 });
    res.json(collections);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create collection
// @route   POST /api/admin/collections
// @access  Private/Admin
const createCollection = async (req, res) => {
  try {
    const { title, slug, category, description, image, isActive } = req.body;

    const collection = await Collection.create({
      title,
      slug,
      category,
      description,
      image,
      isActive: isActive !== undefined ? isActive : true,
    });

    res.status(201).json(collection);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update collection
// @route   PUT /api/admin/collections/:id
// @access  Private/Admin
const updateCollection = async (req, res) => {
  try {
    const collection = await Collection.findById(req.params.id);
    if (!collection) {
      return res.status(404).json({ message: "Collection not found" });
    }

    const updatedCollection = await Collection.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true },
    );

    res.json(updatedCollection);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete collection
// @route   DELETE /api/admin/collections/:id
// @access  Private/Admin
const deleteCollection = async (req, res) => {
  try {
    const collection = await Collection.findById(req.params.id);
    if (!collection) {
      return res.status(404).json({ message: "Collection not found" });
    }

    await collection.deleteOne();
    res.json({ message: "Collection removed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCollections,
  getCollectionBySlug,
  getAllCollections,
  createCollection,
  updateCollection,
  deleteCollection,
};

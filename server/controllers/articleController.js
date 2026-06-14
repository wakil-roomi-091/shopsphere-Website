const Article = require("../models/Article");

// @desc    Get all published articles
// @route   GET /api/articles
// @access  Public
const getArticles = async (req, res) => {
  try {
    const { category, limit } = req.query;
    let query = { isPublished: true };

    if (category && category !== "all") {
      query.category = category;
    }

    let articlesQuery = Article.find(query).sort({ createdAt: -1 });

    if (limit) {
      articlesQuery = articlesQuery.limit(parseInt(limit));
    }

    const articles = await articlesQuery;
    res.json(articles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single article by slug
// @route   GET /api/articles/:slug
// @access  Public
const getArticleBySlug = async (req, res) => {
  try {
    const article = await Article.findOne({
      slug: req.params.slug,
      isPublished: true,
    });

    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    // Increment views
    article.views += 1;
    await article.save();

    res.json(article);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all articles (admin)
// @route   GET /api/articles/admin/all
// @access  Private/Admin
const getAllArticlesAdmin = async (req, res) => {
  try {
    const articles = await Article.find().sort({ createdAt: -1 });
    res.json(articles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create article (admin)
// @route   POST /api/articles/admin
// @access  Private/Admin
const createArticle = async (req, res) => {
  try {
    const {
      title,
      slug,
      category,
      excerpt,
      content,
      image,
      isPublished,
      author,
    } = req.body;

    const article = await Article.create({
      title,
      slug,
      category,
      excerpt,
      content,
      image,
      isPublished: isPublished !== undefined ? isPublished : true,
      author: author || "ShopSphere Team",
    });

    res.status(201).json(article);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update article (admin)
// @route   PUT /api/articles/admin/:id
// @access  Private/Admin
const updateArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    const updatedArticle = await Article.findByIdAndUpdate(
      req.params.id,
      req.body,
      { returnDocument: "after", runValidators: true },
    );

    res.json(updatedArticle);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete article (admin)
// @route   DELETE /api/articles/admin/:id
// @access  Private/Admin
const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    await article.deleteOne();
    res.json({ message: "Article deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getArticles,
  getArticleBySlug,
  getAllArticlesAdmin,
  createArticle,
  updateArticle,
  deleteArticle,
};

import Category from "../models/Catalog.js";

// Add a new category
export const addCategory = async (req, res) => {
  try {
    const category = new Category(req.body);
    await category.save();
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all categories
export const getCatalog = async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Add subcategory to category
export const addSubcategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const category = await Category.findById(categoryId);
    category.subcategories.push(req.body);
    await category.save();
    res.json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Add product to subcategory
export const addProduct = async (req, res) => {
  try {
    const { categoryId, subcategoryId } = req.params;
    const category = await Category.findById(categoryId);
    const subcategory = category.subcategories.id(subcategoryId);
    subcategory.products.push(req.body);
    await category.save();
    res.json(subcategory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


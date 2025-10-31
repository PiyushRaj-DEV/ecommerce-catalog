import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
});

const subcategorySchema = new mongoose.Schema({
  name: String,
  products: [productSchema],
});

const categorySchema = new mongoose.Schema({
  name: String,
  subcategories: [subcategorySchema],
});

export default mongoose.model("Category", categorySchema);


import express from "express";
import {
  addCategory,
  getCatalog,
  addSubcategory,
  addProduct,
} from "../controllers/catalogController.js";

const router = express.Router();

router.post("/", addCategory);
router.get("/", getCatalog);
router.post("/:categoryId/subcategory", addSubcategory);
router.post("/:categoryId/subcategory/:subcategoryId/product", addProduct);

export default router;


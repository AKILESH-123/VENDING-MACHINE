import express from "express";
import {
  getProducts,
  getPublicProducts,
  getProduct,
  createProduct,
  editProduct,
  removeProduct,
} from '../controllers/admin/product.js';

import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// Public route for users (no token)
router.get("/public", getPublicProducts);

// Admin protected routes
router.get("/all", verifyToken, getProducts);
router.get("/:id", verifyToken, getProduct);
router.post("/add", verifyToken, createProduct);
router.put("/edit/:id", verifyToken, editProduct);
router.delete("/delete/:id", verifyToken, removeProduct);

export default router;

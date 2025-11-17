import {
  getAllProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../../models/admin/product.js";

export const getProducts = async (req, res) => {
  const products = await getAllProducts();
  res.json(products);
};

export const getPublicProducts = async (req, res) => {
  const products = await getAllProducts();
  res.json(products);
};

export const getProduct = async (req, res) => {
  const product = await getProductById(req.params.id);
  if (!product) return res.status(404).json({ msg: "Product not found" });
  res.json(product);
};

export const createProduct = async (req, res) => {
  try {
    const admin_id = req.admin.id;
    const id = await addProduct({ ...req.body, admin_id });
    res.json({ msg: "Product added successfully", id });
  } catch (err) {
    res.status(500).json({ msg: "Error adding product", error: err.message });
  }
};

export const editProduct = async (req, res) => {
  try {
    await updateProduct(req.params.id, req.body);
    res.json({ msg: "Product updated successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Error updating product", error: err.message });
  }
};

export const removeProduct = async (req, res) => {
  try {
    await deleteProduct(req.params.id);
    res.json({ msg: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting product", error: err.message });
  }
};

import pool from "../../config/database.js";

export const getAllProducts = async () => {
  const [rows] = await pool.query("SELECT * FROM products ORDER BY item_id DESC");
  return rows;
};

export const getProductById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM products WHERE item_id = ?", [id]);
  return rows[0];
};

export const addProduct = async ({ item_name, date, location, admin_id }) => {
  const [result] = await pool.query(
    "INSERT INTO products (item_name, date, location, admin_id) VALUES (?, ?, ?, ?)",
    [item_name, date, location, admin_id]
  );
  return result.insertId;
};

export const updateProduct = async (id, product) => {
  const { item_name, date, location } = product;
  await pool.query(
    "UPDATE products SET item_name = ?, date = ?, location = ? WHERE item_id = ?",
    [item_name, date, location, id]
  );
};

export const deleteProduct = async (id) => {
  await pool.query("DELETE FROM products WHERE item_id = ?", [id]);
};

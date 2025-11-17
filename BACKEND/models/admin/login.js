import pool from "../../config/database.js";

export const checkExisting = async (email) => {
  const [rows] = await pool.query(
    "SELECT * FROM admins WHERE email = ?",
    [email]
  );
  return rows;   // return only rows
};

export const signup = async ({ name, email, password }) => {
  const [result] = await pool.query(
    "INSERT INTO admins (name, email, password) VALUES (?, ?, ?)",
    [name, email, password]
  );
  return result;
};

export const login = async (email) => {
  const [rows] = await pool.query(
    "SELECT * FROM admins WHERE email = ?",
    [email]
  );
  return rows;  // return only rows
};

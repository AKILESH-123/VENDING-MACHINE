import jwt from "jsonwebtoken";

export const generateToken = (id) => {
  return jwt.sign(
    { id: id }, // payload MUST be an object
    process.env.JWT_SECRET,
    { expiresIn: "30d" } // must be a string like "1h", "7d", "30d"
  );
};

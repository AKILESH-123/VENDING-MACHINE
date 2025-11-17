import bcrypt from "bcryptjs";
import { generateToken } from "../../utils/generatetoken.js";
import { login, checkExisting, signup } from "../../models/admin/login.js";
import jwt from "jsonwebtoken";


export const adminsignup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingAdmin = await checkExisting(email);

    if (existingAdmin.length > 0) {
      return res.status(400).json({ msg: "Admin already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = await signup({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({ msg: "Admin created", admin: newAdmin });

  } catch (err) {
    console.log(err);
    return res.status(500).json({ msg: "Server error" });
  }
};

export const adminlogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await login(email);

    if (admin.length === 0) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, admin[0].password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    const token = jwt.sign(
      { admin_id: admin[0].admin_id },
      "SECRET_KEY",
      { expiresIn: "1d" }
    );

    return res.status(200).json({ msg: "Login successful", token });

  } catch (err) {
    return res.status(500).json({ msg: "Server error", error: err.message });
  }
};

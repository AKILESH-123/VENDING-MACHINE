import express from "express";
import { adminlogin, adminsignup } from "../controllers/admin/login.js";

const router = express.Router();

router.post("/signup", adminsignup);
router.post("/login", adminlogin);

export default router;

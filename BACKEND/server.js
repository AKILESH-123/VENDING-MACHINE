import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import adminRoutes from "./routes/adminroutes.js";
import userRoutes from "./routes/userroutes.js";
import productRoutes from "./routes/productroutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/admin", adminRoutes);
app.use("/api/user", userRoutes);
app.use("/products", productRoutes);

app.get("/", (req, res) => {
  res.send("Vending Machine API is running 🚀");
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

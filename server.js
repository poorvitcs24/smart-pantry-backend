import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import pantryRoutes from "./routes/pantryRoutes.js";
import { scheduleExpiryCheck } from "./utils/checkExpiry.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());

connectDB();
scheduleExpiryCheck();

app.use("/api/auth", authRoutes);
app.use("/api/pantry", pantryRoutes);

app.listen(process.env.PORT, () =>
  console.log(`🚀 Backend running on port ${process.env.PORT}`)
);
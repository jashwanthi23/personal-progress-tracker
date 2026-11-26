import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import prisma from "./services/prisma";
import userRoutes from "./routes/userRoutes";
import taskRoutes from "./routes/taskRoutes";
import { authenticateFirebase } from "./middleware/authenticateFirebase";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Personal Progress Tracker API is running",
  });
});

app.get("/api/database-health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.json({
      status: "OK",
      message: "PostgreSQL connection successful",
    });
  } catch (error) {
    console.error("Database connection error:", error);

    res.status(500).json({
      status: "ERROR",
      message: "PostgreSQL connection failed",
    });
  }
});
app.get(
  "/api/auth-test",
  authenticateFirebase,
  (req, res) => {
    res.status(200).json({
      message: "Firebase token verified successfully",
      firebaseUser: res.locals.firebaseUser,
    });
  }
);
const PORT = process.env.PORT || 3000;

app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
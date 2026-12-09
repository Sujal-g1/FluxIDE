import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDb } from "./config/db.js";
import router from "./routes/ai.routes.js";

dotenv.config();

const port = process.env.PORT || 5007;
const app = express();

const localhostRegex = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const allowedOrigins = new Set([
  "https://jeevanvriksha.vercel.app",
]);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin) || localhostRegex.test(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Not allowed by CORS: ${origin}`));
    },
    credentials: true,
  })
);

app.use(express.json());

app.use((req, res, next) => {
  console.log("AI SERVICE RECEIVED:", req.method, req.url);
  next();
});

app.get("/health", (req, res) => {
  res.json("hello from services/ai");
});

app.use("/", router);

const startServer = async () => {
  try {
    await connectDb();

    app.listen(port, () => {
      console.log(`ai service running on port ${port}`);
    });
  } catch (error) {
    console.error("ai service startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
import express from "express";
import cors from "cors";
import chatRoutes from "./routes/chat.routes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

// --- CORS (Allow All) ---
app.use(cors()); // this defaults to Access-Control-Allow-Origin: *

// Parse JSON bodies
app.use(express.json());

// Routes
app.use("/api/chat", chatRoutes);

// Global error handler
app.use(errorHandler);

export default app;

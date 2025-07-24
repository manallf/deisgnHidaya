import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  handleChatStart,
  handleChatSend,
  handleChatHistory,
} from "./routes/chat";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    res.json({ message: "Hello from Express server v2!" });
  });

  app.get("/api/demo", handleDemo);

  // AI Chat API routes
  app.post("/api/chat/start", handleChatStart);
  app.post("/api/chat/send", handleChatSend);
  app.get("/api/chat/history/:sessionId", handleChatHistory);

  return app;
}

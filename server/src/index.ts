import "dotenv/config";
import express from "express";
import cors from "cors";
import { menuRouter } from "./routes/menu.js";
import { chatRouter } from "./routes/chat.js";

const app = express();
const PORT = Number(process.env.PORT ?? 3000);

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, model: process.env.GEMINI_MODEL ?? "gemini-2.0-flash" });
});

app.use("/menu", menuRouter);
app.use("/chat", chatRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(PORT, () => {
  const hasKey = !!process.env.GEMINI_API_KEY;
  // eslint-disable-next-line no-console
  console.log(
    `\n🥖 Intelligent Bistro server listening on http://localhost:${PORT}`,
  );
  // eslint-disable-next-line no-console
  console.log(
    `   Gemini key: ${hasKey ? "✓ loaded" : "✗ MISSING — chat will return 503"}`,
  );
});

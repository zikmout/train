import express from "express";
import morgan from "morgan";
import cors from "cors";
import { config } from "./config";
import eventsRouter from "./routes/events";
import registrationsRouter from "./routes/registrations";

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/api/events", eventsRouter);
app.use("/api/registrations", registrationsRouter);

// 404
app.use((_req, res) => res.status(404).json({ message: "Route not found" }));

// error handler
app.use((err: any, _req: any, res: any, _next: any) => {
  console.error(err);
  if (err?.issues) {
    return res
      .status(400)
      .json({ message: "Validation error", issues: err.issues });
  }
  res.status(500).json({ message: "Internal error" });
});

app.listen(config.port, () => {
  console.log(`API listening on http://localhost:${config.port}`);
});

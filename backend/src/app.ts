import express from "express";
import cors from "cors";
import clientRoutes from "./routes/client.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/.well-known/*splat", (_req, res) => {
  res.status(204).end();
});

app.use("/api/clients", clientRoutes);

export default app;
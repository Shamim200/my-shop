import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

// middleware
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true, limit: "100kb" }));
app.use(express.static("/server/public/temp"));
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  }),
);
export { app };

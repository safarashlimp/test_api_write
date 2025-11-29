import express from "express";
import authRoutes from "./routes/routers.js";
import profileRoutes from "./routes/profile_route.js";

const app = express();
app.use(express.json());

// auth route
app.use("/api/auth", authRoutes);

//profile route
app.use("/api/profiles", profileRoutes);

export default app;

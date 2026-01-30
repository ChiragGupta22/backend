import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import taskRoutes from "./routes/routers.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.use(taskRoutes);

app.listen(3200, () => {
  console.log("Server running on port 3200");
});
export default app;

import express from "express";
import {
  addTask,
  getTasks,
  deleteTask,
  update,
  updateTask,
} from "../controllers/controllers.js";

const router = express.Router();

router.post("/add-task", addTask);
router.get("/tasks", getTasks);
router.delete("/tasks/:id", deleteTask);
router.get("/tasks/:id", update);
router.put("/updateTask/:id", updateTask);

export default router;

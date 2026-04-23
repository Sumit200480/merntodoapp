const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/todoDB")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.error(err));

// Schema
const taskSchema = new mongoose.Schema({
  text: String,
});


const Task = mongoose.model("Task", taskSchema);

// Add Task
app.post("/add", async (req, res) => {
  const task = new Task({ text: req.body.text });
  await task.save();
  res.json({ message: "Task Added" });
});

// Get Tasks
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
const app = require("./app");

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
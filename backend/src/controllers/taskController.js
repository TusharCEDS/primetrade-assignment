const taskModel = require("../models/Task");

const getTaskbyId = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const task = await taskModel.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
    res.json({ success: true, message: "Task retrieved successfully", task });
  } catch (error) {
    res.status(400).json({ success: false, message: "Error retrieving task", error: error.message });
  }
};

const createTask = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const { title, description, status, priority } = req.body;
    const task = new taskModel({ title, description, status, priority, user: req.user.id });
    await task.save();
    res.status(201).json({ success: true, message: "Task created successfully", task });
  } catch (error) {
    res.status(400).json({ success: false, message: "Error creating task", error: error.message });
  }
};

const getTasks = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const tasks = await taskModel.find({ user: req.user.id });
    res.json({ success: true, message: "Tasks retrieved successfully", tasks });
  } catch (error) {
    res.status(400).json({ success: false, message: "Error retrieving tasks", error: error.message });
  }
};

const updateTask = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const task = await taskModel.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
    const { title, description, status, priority } = req.body;
    const updatedTask = await taskModel.findByIdAndUpdate(
      req.params.id,
      { title, description, status, priority },
      { new: true }
    );
    res.json({ success: true, message: "Task updated successfully", task: updatedTask });
  } catch (error) {
    res.status(400).json({ success: false, message: "Error updating task", error: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await taskModel.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
    await taskModel.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: "Error deleting task", error: error.message });
  }
};

module.exports = { getTaskbyId, createTask, getTasks, updateTask, deleteTask };
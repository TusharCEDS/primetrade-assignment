import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Dashboard = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "pending",
    priority: "medium",
  });
  const [editTask, setEditTask] = useState(null);

  const fetchTasks = async () => {
    try {
      const response = await API.get("/api/v1/tasks");
      setTasks(response.data.tasks);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleGetTask = async (id) => {
    try {
      const response = await API.get(`/api/v1/tasks/${id}`);
      alert(JSON.stringify(response.data.task, null, 2));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to get task");
    }
  };
  const handleEditChange = (e) => {
    setEditTask({ ...editTask, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await API.post("/api/v1/tasks", formData);
      setFormData({
        title: "",
        description: "",
        status: "pending",
        priority: "medium",
      });
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create task");
    }
  };

  const handleUpdate = async (id) => {
    try {
      await API.put(`/api/v1/tasks/${id}`, editTask);
      setEditTask(null);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update task");
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/api/v1/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete task");
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await API.put(`/api/v1/tasks/${id}`, { status });
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update task");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Dashboard</h2>
        <button
          onClick={handleLogout}
          style={{ background: "red", color: "white", padding: "8px 16px" }}
        >
          Logout
        </button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <h3>Create Task</h3>
      <form onSubmit={handleCreate}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <br />
        <br />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />
        <br />
        <br />
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          style={{ marginLeft: "10px" }}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <br />
        <br />
        <button type="submit">Create Task</button>
      </form>

      <h3>My Tasks</h3>
      {tasks.length === 0 ? (
        <p>No tasks yet!</p>
      ) : (
        tasks.map((task) => (
          <div
            key={task._id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
            }}
          >
            {editTask && editTask._id === task._id ? (
              // Edit mode
              <div>
                <input
                  type="text"
                  name="title"
                  value={editTask.title}
                  onChange={handleEditChange}
                />
                <br />
                <br />
                <input
                  type="text"
                  name="description"
                  value={editTask.description}
                  onChange={handleEditChange}
                />
                <br />
                <br />
                <select
                  name="status"
                  value={editTask.status}
                  onChange={handleEditChange}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                <select
                  name="priority"
                  value={editTask.priority}
                  onChange={handleEditChange}
                  style={{ marginLeft: "10px" }}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
                <br />
                <br />
                <button
                  onClick={() => handleUpdate(task._id)}
                  style={{ background: "green", color: "white" }}
                >
                  Save
                </button>
                <button
                  onClick={() => setEditTask(null)}
                  style={{ marginLeft: "10px" }}
                >
                  Cancel
                </button>
              </div>
            ) : (
              // View mode
              <div>
                <h4>{task.title}</h4>
                <p>{task.description}</p>
                <p>
                  Status: <strong>{task.status}</strong> | Priority:{" "}
                  <strong>{task.priority}</strong>
                </p>
                <select
                  value={task.status}
                  onChange={(e) => handleStatusUpdate(task._id, e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                <button
                  onClick={() => setEditTask(task)}
                  style={{
                    marginLeft: "10px",
                    background: "blue",
                    color: "white",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleGetTask(task._id)}
                  style={{
                    marginLeft: "10px",
                    background: "gray",
                    color: "white",
                  }}
                >
                  View
                </button>
                <button
                  onClick={() => handleDelete(task._id)}
                  style={{
                    marginLeft: "10px",
                    background: "red",
                    color: "white",
                  }}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default Dashboard;

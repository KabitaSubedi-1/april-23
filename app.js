import React, { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn React", done: false },
    { id: 2, title: "Build Java backend", done: true }
  ]);

  const [input, setInput] = useState("");

  // Add task
  const addTask = () => {
    if (!input.trim()) return;

    const newTask = {
      id: Date.now(),
      title: input,
      done: false
    };

    setTasks([...tasks, newTask]);
    setInput("");
  };

  // Toggle task
  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div style={styles.container}>
      <h1>Smart Task Dashboard</h1>

      <div style={styles.inputBox}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter task..."
          style={styles.input}
        />
        <button onClick={addTask} style={styles.button}>
          Add
        </button>
      </div>

      <div style={styles.list}>
        {tasks.map((task) => (
          <div key={task.id} style={styles.card}>
            <span
              onClick={() => toggleTask(task.id)}
              style={{
                textDecoration: task.done ? "line-through" : "none",
                cursor: "pointer"
              }}
            >
              {task.title}
            </span>

            <button
              onClick={() => deleteTask(task.id)}
              style={styles.deleteBtn}
            >
              X
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Inline styles (single file approach)
const styles = {
  container: {
    fontFamily: "Arial",
    padding: "20px",
    textAlign: "center"
  },
  inputBox: {
    marginBottom: "20px"
  },
  input: {
    padding: "10px",
    width: "200px"
  },
  button: {
    padding: "10px",
    marginLeft: "10px",
    cursor: "pointer"
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    alignItems: "center"
  },
  card: {
    display: "flex",
    justifyContent: "space-between",
    width: "300px",
    padding: "10px",
    border: "1px solid #ccc"
  },
  deleteBtn: {
    background: "red",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};
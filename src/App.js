import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:5000/todos");
    setTodos(res.data);
  };

  const addTodo = async () => {
    if (!text) return;

    // ✅ EDIT MODE
    if (editId) {
      await axios.put(`http://localhost:5000/todos/${editId}`, { text });
      setEditId(null);
    } else {
      await axios.post("http://localhost:5000/todos", { text });
    }

    setText("");
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`http://localhost:5000/todos/${id}`);
    fetchTodos();
  };

  // ✅ SET EDIT
  const startEdit = (todo) => {
    setText(todo.text);
    setEditId(todo._id);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center text-primary">Todo App</h2>

      <div className="input-group mb-3">
        <input
          className="form-control"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter task"
        />

        <button className="btn btn-success" onClick={addTodo}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <ul className="list-group">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="list-group-item d-flex justify-content-between"
          >
            {todo.text}

            <div>
              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => startEdit(todo)}
              >
                Edit
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteTodo(todo._id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
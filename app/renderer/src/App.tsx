import { useState, useEffect } from "react";

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

export default function App() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState<Todo[]>([
    // { id: '1', title: 'Sample Todo', completed: false }
  ]);
  const [hasLoaded, setHasLoaded] = useState(false);

  function addTodo() {
    if (!title.trim()) return;

    setTodos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title,
        completed: false,
      },
    ]);

    setTitle("");
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  useEffect(() => {
    window.api.loadTodos().then((data) => {
      setTodos(data);
      setHasLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (!hasLoaded) return;
    window.api.saveTodos(todos);
  }, [todos, hasLoaded]);

  useEffect(() => {
    window.api.onClearTodos(() => {
      setTodos([]);
    });
  }, []);

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "600px",
        margin: "0 auto",
        backgroundColor: "#f9f9f9",
        borderRadius: "8px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        marginTop: "50px",
      }}
    >
      <div
        style={{
          display: "flex",
          marginBottom: "20px",
          gap: "10px",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <h1>Todo List</h1>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New todo"
        />
        <button onClick={addTodo}>Add</button>
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />
              {todo.title}
              <button onClick={() => deleteTodo(todo.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

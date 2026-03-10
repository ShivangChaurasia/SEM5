import React, { useEffect, useState } from "react";

export default function TodoList({ todos = [], onDelete }) {
  const [localTodos, setLocalTodos] = useState(Array.isArray(todos) ? todos : []);

  useEffect(() => {
    setLocalTodos(Array.isArray(todos) ? todos : []);
  }, [todos]);

  function handleDelete(id) {
    if (typeof onDelete === "function") {
      onDelete(id);
      return;
    }

    setLocalTodos((prev) => prev.filter((t) => t.id !== id));
  }

  if (!Array.isArray(localTodos) || localTodos.length === 0) {
    return <div>No todos yet.</div>;
  }

  return (
    <div>
      <p style={{ textAlign: "left", fontWeight: "bolder" }}>All Tasks</p>
      <ul>
        <hr />
        {localTodos.map((t) => (
          <li key={t.id} style={{ marginBottom: 8 }}>
            {t.text}
            <button style={{ marginLeft: 10 }} onClick={() => handleDelete(t.id)}>
              Delete
            </button>
          </li>
        ))}
        <hr />
      </ul>
    </div>
  );
}



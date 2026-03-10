import React, { useState } from "react";
import TodoList from "./TodoList";

export default function TodoInput({ todos = [], onAdd, onDelete }) {
    const [text, setText] = useState("");

    function submit() {
        const trimmed = (text || "").trim();
        if (!trimmed) return;
        if (onAdd) onAdd(trimmed);
        setText("");
    }

    return (
        <div>
            <div>
                <input
                    id="todo-input"
                    placeholder="Add a new todo..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    aria-label="Add todo"
                    autoFocus
                />

                <button type="button" onClick={submit} style={{ marginLeft: 8 }}>
                    Add
                </button>
            </div>

            <div style={{ marginTop: 12 }}>
                <TodoList todos={todos} onDelete={onDelete} />
            </div>
        </div>
    );
}

import React from "react";

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="flex items-center justify-between px-4 py-3 border rounded-lg shadow-sm">
      <div className="flex items-center gap-4">
        {/* ✅ Fixed typos: onTOggle → onToggle, ontoggle → onToggle */}
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo._id, todo.completed)}
          className="w-4 h-4"
        />
        <div>
          <div className={todo.completed ? 'line-through text-slate-400' : 'text-slate-700'}>
            {todo.text}
          </div>
          <div className="text-xs text-slate-400">
            {new Date(todo.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>
      <button
        onClick={() => onDelete(todo._id)}
        className="text-sm text-red-500 hover:underline"
      >
        Delete
      </button>
    </li>
  );
}

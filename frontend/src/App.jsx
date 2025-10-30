import React from "react";
import axios from "axios";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import { useState } from "react";
import { useEffect } from "react";

const API = "/api/todos";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTodos = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setTodos(res.data);
    } catch (error) {
      console.error("Failed to load todos", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const addTodo = async (text) => {
    try {
      const res = await axios.post(API, { text });
      setTodos((prev) => [res.data, ...prev]);
    } catch (error) {
      console.error("create todo error", error);
    }
  };

  const toggleTodo = async (id, completed) => {
    try {
      const res = await axios.put(`${API}/${id}`, { completed: !completed });
      setTodos((prev) => prev.map((t) => (t._id === id ? res.data : t)));
    } catch (error) {
      console.error("update todo error", error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch (error) {
      console.error("Deleted todo error", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-slate-700 mb-2">Todo App</h1>
        <p className="text-sm text-slate-500 mb-6">
          Simple Todo App built with MongoDB, Express, React, Node
        </p>

        <AddTodo onAdd={addTodo} />

        {loading ? (
          <div className="mt-6 text-center text-slate-500">Loading...</div>
        ) : (
          <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
        )}
      </div>
    </div>
  );
}

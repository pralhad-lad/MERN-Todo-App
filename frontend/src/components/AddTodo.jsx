import React from "react";
import { useState } from "react";

export default function AddTodo({ onAdd }){
    const [text, setText] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!text.trim()) return;
        onAdd(text.trim())
        setText('')
    }

    return (
        <form onSubmit={handleSubmit} className="flex gap-2">
            <input value={text} onChange={e => setText(e.target.value)} className="flex-1 px-4 border rounded-md focus:ring-2 focus:ring-indigo-300" placeholder="Add a new todo.."/>
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md shadow-sm hover:bg-indigo-700">Add</button>
        </form>
    )
}
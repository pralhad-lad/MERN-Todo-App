import React from "react";
import TodoItem from './TodoItem'

export default function TodoList({todos, onToggle, onDelete}){
    if(!todos.length) return <div className="mt-6 text-center text-slate-500">No todos yet - Add one above</div>

    return (
        <ul className="mt-6 space-y-3">
            {todos.map(todo => (
                <TodoItem key={todo._id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
            ))}
        </ul>
    )
}
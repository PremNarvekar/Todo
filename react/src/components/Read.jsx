import React from "react";

function Read({ todos, deleteTodo }) {
  return (
    <ul className="space-y-3">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex justify-between items-center bg-gray-50 shadow-sm rounded-lg px-4 py-3"
        >
          <span className="text-gray-800 font-medium">{todo.title}</span>
          <button
            onClick={() => deleteTodo(todo.id)}
            className="text-red-500 hover:text-red-700 font-medium transition-transform transform hover:scale-110 active:scale-95"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Read;

import React, { useState } from "react";
import { nanoid } from "nanoid";
import Create from "./components/Create";
import Read from "./components/Read";

function App() {
  const [todos, setTodos] = useState([
    
  ]);

  // Add new todo
  const addTodo = (title) => {
    const newTodo = {
      id: nanoid(),
      title,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  // Delete todo
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 flex items-center justify-center">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Todo App
        </h1>

        <Create addTodo={addTodo} />
        <Read todos={todos} deleteTodo={deleteTodo} />
      </div>
    </div>
  );
}

export default App;

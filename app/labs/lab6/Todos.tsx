"use client";

import { useState } from "react";
import * as client from "./client";

type Todo = {
  _id: string;
  title: string;
  completed: boolean;
};

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [selectedTodo, setSelectedTodo] = useState(null);

  const findAll = async () => {
    setTodos(await client.findAll());
  };

  const findCompleted = async () => {
    setTodos(await client.findCompleted());
  };

  const createTodo = async () => {
    await client.create(title);
    await findAll();
  };

  const findTodoById = async (todoId: string) => {
    setSelectedTodo(await client.findById(todoId));
  };

  const updateTodo = async (todoId: string, completed: boolean) => {
    await client.update(todoId, completed);
    await findAll();
  };

  const deleteTodo = async (todoId: string) => {
    await client.deleteTodo(todoId);
    await findAll();
  };

  return (
    <div>
      <h3>Lab 6 todos (Mongoose CRUD)</h3>

      <button onClick={findAll}>Find all</button>
      <button onClick={findCompleted}>Find completed</button>
      <button onClick={createTodo}>Create</button>

      <input value={title} onChange={(e) => setTitle(e.target.value)} />

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => updateTodo(todo._id, !todo.completed)}
            />

            <span className={todo.completed ? "line-through" : ""}>
              {todo.title}
            </span>
            <button onClick={() => findTodoById(todo._id)}>By Id</button>
            <button onClick={() => deleteTodo(todo._id)}>Delete</button>
          </li>
        ))}
        {selectedTodo && <pre>{JSON.stringify(selectedTodo, null, 2)}</pre>}
      </ul>
    </div>
  );
}

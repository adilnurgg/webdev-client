"use client";
import { useEffect, useState } from "react";
import * as client from "./client";
import { FaTrash } from "react-icons/fa6";
import { FaPlusCircle } from "react-icons/fa";
type Todo = { id: number; title: string; completed: boolean };
export default function WorkingWithRemoteArraysAsync() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const fetchTodos = async () => {
    setTodos(await client.fetchTodos());
  };
  const removeTodo = async (todo: Todo) => {
    setTodos(await client.removeTodo(todo));
  };
  const createNewTodo = async () => {
    setTodos(await client.createNewTodo());
  };

  useEffect(() => {
    fetchTodos();
  }, []);
  return (
    <div>
      <h3>Working with Arrays Asynchronously</h3>
      <FaPlusCircle
        onClick={createNewTodo}
        id="wd-create-todo"
        className="cursor-pointer text-green-600"
      />
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input type="checkbox" defaultChecked={todo.completed} />
            <span className={todo.completed ? "line-through" : ""}>
              {todo.title}
              <FaTrash
                onClick={() => removeTodo(todo)}
                id="wd-remove-todo"
                className="cursor-pointer text-red-600"
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

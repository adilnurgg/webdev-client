"use client";
import { useState } from "react";
export default function WorkingWithRemoteArrays() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const API = `${HTTP_SERVER}/lab5/todos`;
  const [todo, setTodo] = useState({ id: "1", title: "tbd", completed: false, description: ""});
  return (
    <div>
        <h2><b>Working with Arrays</b></h2>
        <h4>Retrieving Arrays</h4>
      <a id="wd-retrieve-todos" className="rounded mb-8 me-4 bg-blue-600 px-3 py-1.5 text-sm text-white" href={API}>
        Get Todos
      </a>
      <h4>Retrieving an Item from an Array by ID</h4>
      <a id="wd-retrieve-todo-by-id" className="rounded mb-8 me-4 bg-blue-600 px-3 py-1.5 text-sm text-white" href={`${API}/${todo.id}`}>
        Get Todo by ID
      </a>
      <input
        id="wd-todo-id"
        value={todo.id}
        className="border m-5 border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => setTodo({ ...todo, id: e.target.value })}
      />
      <br />
      <h4>Filtering Array Items</h4>
      <a id="wd-retrieve-completed-todos" className="inline-block rounded mb-8 me-4 bg-blue-600 px-3 py-1.5 text-sm text-white" href={`${API}?completed=true`}>
        Get Completed Todos
      </a>
      <br />
      <h4>Creating new Items in an Array</h4>
      <a id="wd-create-todo" className="rounded mb-8 me-4 bg-blue-600 px-3 py-1.5 text-sm text-white" href={`${API}/create`}>
        Create Todo
      </a>
      <h4>Removing from an Array    </h4>
      <a id="wd-remove-todo" className="rounded mb-8 me-4 bg-blue-600 px-3 py-1.5 text-sm text-white" href={`${API}/${todo.id}/delete`}>
        Remove Todo with ID = {todo.id}
      </a>
      <br />
      <h4>Updating an Item in an Array</h4>
      <a
        href={`${API}/${todo.id}/title/${todo.title}`}
        id="wd-update-todo-title"
        className="rounded mb-8 me-4 bg-blue-600 px-3 py-1.5 text-sm text-white"
      >
        Update Todo
      </a>
      <input
        value={todo.id}
        className="border m-5 border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => setTodo({ ...todo, id: e.target.value })}
      />
      <input
        value={todo.title}
        className="border m-5 border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => setTodo({ ...todo, title: e.target.value })}
      />
      <br />
      <a
        href={`${API}/${todo.id}/completed/${todo.completed}`}
        id="wd-update-todo-completed"
        className="rounded mb-8 me-4 bg-blue-600 px-3 py-1.5 text-sm text-white"
      >
        Complete Todo ID = {todo.id}
      </a>
      <input
        type="checkbox"
        checked={todo.completed}
        className="border m-5 border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => setTodo({ ...todo, completed: e.target.checked })}
      />
      <br />
      <a
        href={`${API}/${todo.id}/description/${todo.description}`}
        id="wd-describe-todo"
        className="rounded mb-8 me-4 bg-blue-600 px-3 py-1.5 text-sm text-white"
      >
        Describe Todo ID = {todo.id}
      </a>
      <input
        value={todo.description}
        className="border m-5 border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => setTodo({ ...todo, description: e.target.value })}
      />
    </div>
  );
}

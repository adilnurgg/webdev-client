"use client";
import { useState, useEffect } from "react";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsync() {
  const [assignment, setAssignment] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10",
    completed: false,
    score: 0,
  });
  const fetchAssignment = async () => {
    setAssignment(await client.fetchAssignment());
  };
  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title));
  };
  useEffect(() => {
    fetchAssignment();
  }, []);
  return (
    <div>
      <h3>
        <b>Working with Objects Asynchronously</b>
      </h3>
      <input
        value={assignment.title}
        className="border mb-5 border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) =>
          setAssignment({ ...assignment, title: e.target.value })
        }
      />
      <br />
      <input
        value={assignment.description}
        className="border mb-5 border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) =>
          setAssignment({ ...assignment, description: e.target.value })
        }
      />
      <br />
      <input
        type="number"
        value={assignment.score}
        className="border mb-5 border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) =>
          setAssignment({ ...assignment, score: Number(e.target.value) })
        }
      />
      <br />
      <label>
        <input
          type="checkbox"
          checked={assignment.completed}
          onChange={(e) =>
            setAssignment({ ...assignment, completed: e.target.checked })
          }
        />
        Completed
      </label>
      <br />
      <button
        className="rounded me-2 bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
        onClick={updateTitle}
      >
        {" "}
        Update Title{" "}
      </button>{" "}
      <pre>{JSON.stringify(assignment, null, 2)}</pre> <hr />{" "}
    </div>
  );
}

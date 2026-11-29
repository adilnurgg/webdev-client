"use client";
import { useState } from "react";
export default function WorkingWithRemoteObjects() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const [assignment, setAssignment] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10",
    completed: false,
    score: 0,
  });
  const [module, setModule] = useState({
    id: 1,
    name: "HTML",
    description: "Basics of HTML",
    class: "CS5610",
  })
  const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
  return (
    <div>
      <h3>Working with Objects</h3>
      <h4>Retrieving Objects</h4>
      <a
        id="wd-retrieve-assignments"
        className="rounded mb-8 bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${HTTP_SERVER}/lab5/assignment`}
      >
        Get Assignment
      </a>
      <h4>Retrieving Properties</h4>
      <a
        id="wd-retrieve-assignment-title"
        className="rounded mb-8 bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${HTTP_SERVER}/lab5/assignment/title`}
      >
        Get Title
      </a>
      <br />
      <a
        id="wd-update-assignment-title"
        className="inline-block mt-3 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}
      >
        Update Title
      </a>
       <br />
      <input
        id="wd-assignment-title"
        value={assignment.title}
        className="border mt-5 border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) =>
          setAssignment({ ...assignment, title: e.target.value })
        }
      />
      <br />
      <h4>Module</h4>
      <a
        id="wd-get-module"
        className="rounded mb-8 me-4 bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${HTTP_SERVER}/lab5/module`}
      >
        Get Module
      </a>
      <a
        id="wd-get-module-name"
        className="rounded mb-8 bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${HTTP_SERVER}/lab5/module/name`}
      >
        Get Module Name
      </a>
      <br />
      <a
        id="wd-update-module-name"
        className="rounded mb-8 me-4 bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${HTTP_SERVER}/lab5/module/name/${module.name}`}
      >
        Update Module Name
      </a>
      <input
        id="wd-module-name"
        value={module.name}
        className="border mt-5 border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) =>
          setModule({ ...module, name: e.target.value })
        }
      />
      <br />
      <a
        id="wd-update-module-description"
        className="rounded mb-8 me-4 bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${HTTP_SERVER}/lab5/module/description/${module.description}`}
      >
        Update Module Description
      </a>
      <input
        id="wd-module-description"
        value={module.description}
        className="border mt-5 border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) =>
          setModule({ ...module, description: e.target.value })
        }
      />
    </div>
  );
}

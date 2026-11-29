"use client"
import { useState } from "react";

export default function QueryParameters() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const [a, setA] = useState("7");
  const [b, setB] = useState("7");
  return (
    <div>
      <h3>Query Parameters</h3>
      <input className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" value={a} onChange={(e) => setA(e.target.value)} />{" "}
      <input className="border m-2 border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" value={b} onChange={(e) => setB(e.target.value)} />
      <br />
      <button className="rounded me-2 bg-blue-600 px-3 py-1.5 text-sm font-medium text-white">
      <a
        id="wd-query-parameter-add"
        href={`${HTTP_SERVER}/lab5/calculator?operation=add&a=${a}&b=${b}`}
      >
        Add {a} + {b}
      </a>
      </button>
      <button className="rounded me-2 bg-red-600 px-3 py-1.5 text-sm font-medium text-white">
      <a
        id="wd-query-parameter-add"
        href={`${HTTP_SERVER}/lab5/calculator?operation=subtract&a=${a}&b=${b}`}
      >
        Subtract {a} - {b}
      </a>
      </button>
      <button className="rounded me-2 bg-green-600 px-3 py-1.5 text-sm font-medium text-white">
      <a
        id="wd-query-parameter-add"
        href={`${HTTP_SERVER}/lab5/calculator?operation=multiply&a=${a}&b=${b}`}
      >
        Multiply {a} × {b}
      </a>
      </button>
      <button className="rounded me-2 bg-purple-600 px-3 py-1.5 text-sm font-medium text-white">
      <a
        id="wd-query-parameter-add"
        href={`${HTTP_SERVER}/lab5/calculator?operation=divide&a=${a}&b=${b}`}
      >
        Divide {a} ÷ {b}
      </a>
      </button>
    </div>
  );
}

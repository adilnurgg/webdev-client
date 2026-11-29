"use client"
import {useState} from "react";
export default function PathParameters() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  return (
    <div>
      <h3>Path Parameters</h3>
      <input className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"type="text" value={a} onChange={(e) => setA(e.target.value)} />{" "}
      <input className="border m-2 border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" value={b} onChange={(e) => setB(e.target.value)} />
      <br />
      <button className="rounded me-2 bg-blue-600 px-3 py-1.5 text-sm font-medium text-white">
      <a id="wd-path-parameter-add" href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}>
        Add {a} + {b}
      </a>
      </button>
      <button className="rounded me-2 bg-red-600 px-3 py-1.5 text-sm font-medium text-white">
      <a id="wd-path-parameter-substract" href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}>
        Substract {a} - {b}
      </a>
      </button>
      <button className="rounded me-2 bg-green-600 px-3 py-1.5 text-sm font-medium text-white">
      <a id="wd-path-parameter-multiply" href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}>
        Multiply {a} × {b}
      </a>
      </button>
      <button className="rounded bg-orange-600 px-3 py-1.5 text-sm font-medium text-white">
      <a id="wd-path-parameter-divide" href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}>
        Divide {a} ÷ {b}
      </a>
      </button>
    </div>
  );
}

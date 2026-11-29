"use client";
import { useState } from "react";

const SYMBOLS: Record<string, string> = {
  add: "+",
  subtract: "-",
  multiply: "×",
  divide: "÷",
};

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("3");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const calculate = async (op: string = operation) => {
    setError("");
    setResult("");
    const params = new URLSearchParams({ a, b, operation: op });
    try {
      const response = await fetch(`/api/lab5/calculator?${params}`);
      const data = await response.json();
      if (!response.ok) {
        setError(data.error ?? "Request failed");
        return;
      }
      setResult(`${data.a} ${SYMBOLS[data.operation]} ${data.b} = ${data.result}`);
    } catch {
      setError("Request failed");
    }
  };

  return (
    <div id="wd-calculator-next-web-api">
      <h3>Next.js Calculator Web API</h3>
      <input
        id="wd-calculator-a"
        type="number"
        value={a}
        className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => setA(e.target.value)}
      />{" "}
      <select
        id="wd-calculator-operation"
        value={operation}
        className="border m-2 border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => {
          setOperation(e.target.value);
          calculate(e.target.value);
        }}
      >
        <option value="add">Add</option>
        <option value="subtract">Subtract</option>
        <option value="multiply">Multiply</option>
        <option value="divide">Divide</option>
      </select>{" "}
      <input
        id="wd-calculator-b"
        type="number"
        value={b}
        className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => setB(e.target.value)}
      />
      <br />
      <button
        id="wd-calculator-calculate"
        type="button"
        className="rounded me-2 bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
        onClick={() => calculate()}
      >
        Calculate
      </button>
      <input
        id="wd-calculator-result"
        readOnly
        value={result}
        className="border m-2 border-gray-300 rounded px-2 py-1 bg-gray-100"
      />
      {error && <p className="text-red-600">{error}</p>}
    </div>
  );
}

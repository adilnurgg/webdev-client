"use client";
import { useState } from "react";
import * as client from "./client";

export default function Connection() {
  const [status, setStatus] = useState(null);
  const [error, setError] = useState("");
  const checkStatus = async () => {
    try {
      setStatus(await client.fetchMongoStatus());
    } catch (e) {
      setStatus(null);
      setError("Request failed");
    }
  };
  return (
    <div id="wd-mongo-status">
      <h3>MongoDB connection</h3>
      <p>
        Students set <code>DATABASE_CONNECTION_STRING</code> on Express. This
        demo checks the server&apos;s database connection status.
      </p>
      <button type="button" onClick={checkStatus}>
        Check MongoDB status
      </button>
      {status !== null && (
        <pre className="mt-2">{JSON.stringify(status, null, 2)}</pre>
      )}
      {error && <p>{error}</p>}
    </div>
  );
}

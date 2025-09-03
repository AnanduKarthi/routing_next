"use client";

export default function error({ error }) {
  return (
    <div id="error">
      <h1>filter error</h1>
      <p>{error}</p>
    </div>
  );
}

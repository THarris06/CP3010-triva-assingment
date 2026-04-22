"use client";

import { useState } from "react";

export default function CheckTicket() {
  const [numbers, setNumbers] = useState(["", "", "", "", ""]);
  const [result, setResult] = useState(null);

  function handleChange(index, value) {
    const updated = [...numbers];
    updated[index] = value;
    setNumbers(updated);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const parsedNumbers = numbers.map(Number);

    const res = await fetch("/api/checkticket", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ numbers: parsedNumbers }),
    });

    const data = await res.json();
    setResult(data);
  }

  return (
    <div>
      <h1>Check Your Ticket</h1>

      <form onSubmit={handleSubmit}>
        {numbers.map((num, i) => (
          <input
            key={i}
            type="number"
            min="1"
            max="15"
            value={num}
            onChange={(e) => handleChange(i, e.target.value)}
            style={{ marginRight: "5px", width: "50px" }}
            required
          />
        ))}

        <button type="submit">Check</button>
      </form>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <p>Your Numbers: {result.yourNumbers?.join(", ")}</p>
          <p>Winning Numbers: {result.winningNumbers?.join(", ")}</p>
          <p>Matches: {result.matches?.join(", ")}</p>
          <h3>Prize: {result.prize}</h3>
        </div>
      )}
    </div>
  );
}
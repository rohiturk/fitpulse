"use client";

import { useState } from "react";
import { askAI } from "./actions";

export default function AIPage() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!prompt) return;

    setLoading(true);
    const result = await askAI(prompt);
    setReply(result);
    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0b0f1a",
        color: "white",
        padding: "40px",
      }}
    >
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>
        AI Coach 💪
      </h1>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Ask your fitness question..."
        rows={4}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "8px",
          backgroundColor: "#111",
          color: "white",
          border: "1px solid #333",
          marginBottom: "15px",
        }}
      />

      <button
        onClick={handleAsk}
        style={{
          padding: "10px 20px",
          backgroundColor: "#ff4d6d",
          border: "none",
          borderRadius: "6px",
          color: "white",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        {loading ? "Thinking..." : "Ask Coach"}
      </button>

      {reply && (
        <div
          style={{
            marginTop: "25px",
            backgroundColor: "#111",
            padding: "20px",
            borderRadius: "8px",
            whiteSpace: "pre-wrap",
            lineHeight: "1.6",
          }}
        >
          {reply}
        </div>
      )}
    </div>
  );
}

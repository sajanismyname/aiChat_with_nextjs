"use client";
import Image from "next/image";
import styles from "./page.module.css";
import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState("");
  const [streamResponse, setStreamResponse] = useState("");

  const handleChat = async () => {
    setLoading(true);
    setMessage("");

    try {
      await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      setResponse(data.response);
    } catch (error) {
      setResponse("Error:" + error.message);
    }

    setLoading(false);
  };

  const handleStreamChat = async () => {
    setStreamResponse(true);
    setStreamResponse("");

    try {
      await fetch("/api/chat-stream", {
        method: "POST",
        headers: {
          "content-Type": "applicatopn/json",
        },
        body: JSON.stringify({ message }),
      });

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("/n");

        for (const line of lines) {
          if (!line.startsWith("data:")) {
            const data = JSON.parse(line.slice(6));
            setStreamResponse((prev) => prev + data.content);
          }
        }
      }
    } catch (error) {
      setStreamResponse("Error: " + error.message);
    }
    setLoading(false);
  };

  return (
    <div className={styles.page}>
      <h1>Get started with next.js</h1>
      <div>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Enter Your message"
          rows={5}
          style={{ width: "100%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <button
          onClick={handleChat}
          style={{ padding: "10px 20px", backgroundColor: "blue" }}
        >
          {" "}
          {loading ? "loading..." : "Chat"}
        </button>
        <button
          onClick={handleStreamChat}
          style={{ padding: "10px 20px", backgroundColor: "purple" }}
        >
          {" "}
          {loading ? "loading..." : "Chat"}
        </button>
      </div>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          width: "100%",
          height: "100px",
          whiteSpace: "pre-wrap",
          fontSize: "28px",
          overflowY: "auto",
        }}
      >
        {response}
      </div>
      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          width: "100%",
          height: "100px",
          whiteSpace: "pre-wrap",
          fontSize: "28px",
          overflowY: "auto",
        }}
      >
        {streamResponse}
      </div>
    </div>
  );
}

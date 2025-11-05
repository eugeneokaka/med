"use client";

import { useState } from "react";
import { useHMSActions } from "@100mslive/react-sdk";

export default function JoinForm() {
  const hmsActions = useHMSActions();
  const [userName, setUserName] = useState("");
  const [roomCode, setRoomCode] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const authToken = await hmsActions.getAuthTokenByRoomCode({ roomCode });
      await hmsActions.join({ userName, authToken });
    } catch (err) {
      console.error("Join failed:", err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        width: "300px",
        margin: "80px auto",
        gap: "12px",
      }}
    >
      <h2>Join Room</h2>
      <input
        type="text"
        placeholder="Your Name"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Room Code"
        value={roomCode}
        onChange={(e) => setRoomCode(e.target.value)}
        required
      />
      <button type="submit">Join</button>
    </form>
  );
}

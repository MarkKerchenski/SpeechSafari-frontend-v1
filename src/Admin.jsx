import { useEffect, useState } from "react";

function Admin() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/sessions")
      .then((res) => res.json())
      .then((data) => setSessions(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Session Viewer</h2>

      {sessions.length === 0 && <p>No sessions found.</p>}

      {sessions.map((session) => (
        <div
          key={session.sessionId || session.startedAt}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px"
          }}
        >
          <p><strong>Session ID:</strong> {session.sessionId || "legacy"}</p>
          <p><strong>Child:</strong> {session.childId || "N/A"}</p>
          <p><strong>Accuracy:</strong> {session.accuracy}%</p>
          <p><strong>Duration:</strong> {session.sessionDurationMs || "N/A"} ms</p>
          <p><strong>Started:</strong> {session.startedAt}</p>
        </div>
      ))}
    </div>
  );
}

export default Admin;
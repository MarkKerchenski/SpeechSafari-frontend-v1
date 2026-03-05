import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

export default function Admin() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    fetch("https://speechsafari-backend-v1.onrender.com/api/analytics")
      .then((res) => res.json())
      .then((data) => setAnalytics(data))
      .catch((err) => console.error(err));
  }, []);

  if (!analytics) return <div style={{padding:"30px"}}>Loading analytics...</div>;

  const gameData = Object.keys(analytics.perGame).map((gameId) => ({
    game: gameId,
    sessions: analytics.perGame[gameId].sessions,
    accuracy: Math.round(analytics.perGame[gameId].averageAccuracy)
  }));

  const childData = Object.keys(analytics.perChild).map((childId) => ({
    child: childId,
    sessions: analytics.perChild[childId].sessions,
    accuracy: Math.round(analytics.perChild[childId].averageAccuracy)
  }));

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Speech Safari Admin Dashboard</h1>

      <h2>Platform Summary</h2>

      <div style={{display:"flex", gap:"40px"}}>
        <div>
          <h3>Total Sessions</h3>
          <p>{analytics.summary.totalSessions}</p>
        </div>

        <div>
          <h3>Total Questions</h3>
          <p>{analytics.summary.totalQuestions}</p>
        </div>

        <div>
          <h3>Average Accuracy</h3>
          <p>{analytics.summary.averageAccuracy.toFixed(1)}%</p>
        </div>
      </div>

      <h2 style={{marginTop:"50px"}}>Sessions by Game</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={gameData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="game" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="sessions" />
        </BarChart>
      </ResponsiveContainer>

      <h2 style={{marginTop:"50px"}}>Accuracy by Child</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={childData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="child" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="accuracy" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
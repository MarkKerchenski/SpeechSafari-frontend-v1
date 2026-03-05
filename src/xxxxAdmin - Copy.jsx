import { useEffect, useState } from "react";

function Admin() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    fetch("https://speechsafari-backend-v1.onrender.com/api/analytics")
      .then(res => res.json())
      .then(data => setAnalytics(data))
      .catch(err => console.error(err));
  }, []);

  if (!analytics) {
    return <div>Loading analytics...</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Speech Safari Admin Dashboard</h1>

      <h2>Summary</h2>
      <p>Total Sessions: {analytics.summary.totalSessions}</p>
      <p>Total Questions: {analytics.summary.totalQuestions}</p>
      <p>Total Correct: {analytics.summary.totalCorrect}</p>
      <p>Average Accuracy: {analytics.summary.averageAccuracy.toFixed(2)}%</p>
      <p>Avg Session Duration (ms): {analytics.summary.averageSessionDuration}</p>

      <h2>Per Game</h2>
      <pre>{JSON.stringify(analytics.perGame, null, 2)}</pre>

      <h2>Per Child</h2>
      <pre>{JSON.stringify(analytics.perChild, null, 2)}</pre>
    </div>
  );
}

export default Admin;
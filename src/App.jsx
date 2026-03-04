import { useState } from "react";
import Game1 from "./Game1";
import Admin from "./Admin";

function App() {
  const [view, setView] = useState("game");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <button onClick={() => setView("game")}>Game</button>
      <button onClick={() => setView("admin")} style={{ marginLeft: "10px" }}>
        Admin
      </button>

      <h1>Speech Safari</h1>

      {view === "game" ? <Game1 /> : <Admin />}
    </div>
  );
}

export default App;
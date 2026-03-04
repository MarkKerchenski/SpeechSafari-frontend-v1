import { useState } from "react";
import { MultipleChoiceEngine } from "./core/MultipleChoiceEngine";

const questions = [
  {
    prompt: "Which word starts with R?",
    options: ["Cat", "Rabbit", "Dog"],
    correct: "Rabbit"
  },
  {
    prompt: "Which word has the R sound?",
    options: ["Car", "Hat", "Sun"],
    correct: "Car"
  }
];

function Game1() {
  const [engine, setEngine] = useState(
    new MultipleChoiceEngine({ gameId: "game1", questions })
  );

  const [currentQuestion, setCurrentQuestion] = useState(
    engine.getCurrentQuestion()
  );

  const [sessionSummary, setSessionSummary] = useState(null);

  const handleAnswer = async (option) => {
    engine.submitAnswer(option);

    if (engine.isComplete()) {
      const summary = engine.endSession();

      await fetch("https://speechsafari-backend-v1.onrender.com/api/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(summary)
      });

      setSessionSummary(summary);
    } else {
      setCurrentQuestion(engine.getCurrentQuestion());
    }
  };

  const restartGame = () => {
    const newEngine = new MultipleChoiceEngine({
      gameId: "game1",
      questions
    });

    setEngine(newEngine);
    setCurrentQuestion(newEngine.getCurrentQuestion());
    setSessionSummary(null);
  };

  if (sessionSummary) {
    return (
      <div style={{ marginTop: "20px" }}>
        <h2>Session Summary</h2>
        <p><strong>Accuracy:</strong> {sessionSummary.accuracy}%</p>
        <p>
          <strong>Score:</strong>{" "}
          {sessionSummary.correctAnswers} / {sessionSummary.totalQuestions}
        </p>
        <p>
          <strong>Duration:</strong>{" "}
          {(sessionSummary.sessionDurationMs / 1000).toFixed(2)} seconds
        </p>

        <button onClick={restartGame} style={{ marginTop: "10px" }}>
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2>{currentQuestion.prompt}</h2>

      {currentQuestion.options.map((option) => (
        <button
          key={option}
          onClick={() => handleAnswer(option)}
          style={{
            display: "block",
            margin: "8px 0",
            padding: "8px"
          }}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default Game1;
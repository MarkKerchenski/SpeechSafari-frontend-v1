export class GameEngine {
  constructor({ gameId, correctAnswer }) {
    this.gameId = gameId;
    this.correctAnswer = correctAnswer;

    this.sessionId = crypto.randomUUID();
    this.startTime = new Date();

    this.attempts = 0;
    this.correct = 0;
    this.errors = 0;
  }

  submitAnswer(answer) {
    this.attempts++;

    if (answer === this.correctAnswer) {
      this.correct++;
      return true;
    } else {
      this.errors++;
      return false;
    }
  }

  endSession() {
    const endTime = new Date();
    const durationSeconds =
      Math.floor((endTime - this.startTime) / 1000);

    return {
      session_id: this.sessionId,
      game_id: this.gameId,
      session_start: this.startTime.toISOString(),
      session_end: endTime.toISOString(),
      duration_seconds: durationSeconds,
      attempt_count: this.attempts,
      correct_count: this.correct,
      error_count: this.errors,
      completion_status: "completed"
    };
  }
}
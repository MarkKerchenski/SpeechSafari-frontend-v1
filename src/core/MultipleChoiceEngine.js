export class MultipleChoiceEngine {
  constructor({ gameId, questions }) {
    this.gameId = gameId;
    this.questions = questions;
    this.currentIndex = 0;
    this.correctCount = 0;
    this.responses = [];
    this.startedAt = new Date().toISOString();
  }

  getCurrentQuestion() {
    return this.questions[this.currentIndex];
  }

  submitAnswer(answer) {
    const question = this.getCurrentQuestion();
    const isCorrect = answer === question.correct;

    if (isCorrect) {
      this.correctCount++;
    }

    this.responses.push({
      prompt: question.prompt,
      selected: answer,
      correctAnswer: question.correct,
      correct: isCorrect,
      timestamp: new Date().toISOString()
    });

    this.currentIndex++;

    return { correct: isCorrect };
  }

  isComplete() {
    return this.currentIndex >= this.questions.length;
  }

  endSession() {
  const endedAt = new Date().toISOString();

  return {
    gameId: this.gameId,
    childId: "demo-child-001", // placeholder for now
    startedAt: this.startedAt,
    endedAt,
    sessionDurationMs:
      new Date(endedAt) - new Date(this.startedAt),
    totalQuestions: this.questions.length,
    correctAnswers: this.correctCount,
    accuracy:
      this.questions.length > 0
        ? (this.correctCount / this.questions.length) * 100
        : 0,
        responses: this.responses
  };
  }
}
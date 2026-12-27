
import api from "./api";

// Fetch practice questions from the backend
export const getPracticeQuestions = async (skillId, difficulty) => {
  const params = new URLSearchParams();

  if (skillId) {
    params.append("skillId", skillId);
  }

  if (difficulty) {
    params.append("difficulty", difficulty);
  }

  const query = params.toString();

  return await api(
    `/practice-questions${query ? `?${query}` : ""}`,
    { method: "GET" }
  );
};

// Submit an answer and receive the result
export const checkPracticeAnswer = async (questionId, selectedAnswer) => {
  return await api("/practice-questions/check-answer", {
    method: "POST",
    body: JSON.stringify({
      questionId,
      selectedAnswer,
    }),
  });
};

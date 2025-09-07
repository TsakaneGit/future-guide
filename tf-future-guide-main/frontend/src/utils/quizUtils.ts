import { QuizQuestion, QuizResult } from "../types/quiz";

/**
 * Calculates quiz results based on user answers
 */
export const calculateQuizResults = (
  questions: QuizQuestion[],
  answers: Record<number, number>
): QuizResult => {
  const fieldScores: Record<string, number> = {};

  // Calculate scores for each field
  Object.entries(answers).forEach(([questionId, answerIndex]) => {
    const question = questions.find((q) => q.id === parseInt(questionId));
    if (!question) return;

    const selectedOption = question.options[answerIndex];
    Object.entries(selectedOption.score).forEach(([field, score]) => {
      fieldScores[field] = (fieldScores[field] || 0) + score;
    });
  });

  // Find the top scoring field
  const topField = Object.entries(fieldScores).reduce(
    (max, [field, score]) => (score > max.score ? { field, score } : max),
    { field: "", score: -1 }
  );

  return {
    topField: topField.field,
    fieldScores,
    answers,
  };
};

/**
 * Gets the recommended careers based on quiz results
 */
export const getRecommendedCareers = (
  quizResults: QuizResult,
  allCareers: Career[],
  resultsData: QuizResult[]
): Career[] => {
  // Get the result definition that matches the top field
  const resultDefinition = resultsData.find(
    (result) => result.field === quizResults.topField
  );

  if (!resultDefinition) return [];

  // Get the recommended careers
  return allCareers.filter((career) =>
    resultDefinition.careers.includes(career.id)
  );
};

/**
 * Gets the next unanswered question
 */
export const getNextQuestion = (
  currentQuestionId: number,
  questions: QuizQuestion[],
  answers: Record<number, number>
): QuizQuestion | null => {
  const unanswered = questions.filter(
    (q) => answers[q.id] === undefined && q.id !== currentQuestionId
  );
  return unanswered.length > 0 ? unanswered[0] : null;
};
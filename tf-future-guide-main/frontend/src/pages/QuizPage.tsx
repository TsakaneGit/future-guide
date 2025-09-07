import React, { useState } from 'react';
import '../styles/components/QuizPage.css';
import quizData from '../data/quiz.json';

interface ScoreMap {
  [field: string]: number;
}

interface Option {
  text: string;
  score: ScoreMap;
}

interface Question {
  id: number;
  question: string;
  options: Option[];
}

interface Result {
  field: string;
  description: string;
  careers: number[]; // This can remain if used elsewhere, or you may remove it from here and quiz.json
}

interface QuizData {
  questions: Question[];
  results: Result[];
}

const Quiz: React.FC = () => {
  const quiz = quizData as unknown as QuizData;
  const { questions, results } = quiz;

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<ScoreMap>({});
  const [showResult, setShowResult] = useState(false);

  const handleOptionClick = (scoreObj: ScoreMap) => {
    const updatedScores: ScoreMap = { ...scores };
    for (const [field, score] of Object.entries(scoreObj)) {
      updatedScores[field] = (updatedScores[field] || 0) + score;
    }

    setScores(updatedScores);

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  const getTopFieldResult = (): Result | undefined => {
    let topField = '';
    let highestScore = -Infinity;

    for (const [field, score] of Object.entries(scores)) {
      if (score > highestScore) {
        highestScore = score;
        topField = field;
      }
    }

    return results.find(result => result.field.includes(topField));
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScores({});
    setShowResult(false);
  };

  return (
    <div className="quiz-container">
      <h1>Career Quiz</h1>

      {!showResult ? (
        <div>
          <h2 className="quiz-question">{questions[currentQuestion].question}</h2>
          <ul className="quiz-options">
            {questions[currentQuestion].options.map((option, index) => (
              <li key={index}>
                <button onClick={() => handleOptionClick(option.score)}>
                  {option.text}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="result-section">
          <h2>Your Recommended Field:</h2>
          {getTopFieldResult() ? (
            <>
              <h3>{getTopFieldResult()?.field}</h3>
              <p>{getTopFieldResult()?.description}</p>
              {/* Removed the suggested career IDs display */}
            </>
          ) : (
            <p>Could not determine a top field from your answers.</p>
          )}
          <button onClick={resetQuiz} className="restart-button">
            Restart Quiz
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;

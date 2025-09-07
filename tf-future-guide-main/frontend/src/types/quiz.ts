export interface QuizQuestion {
    id: number;
    question: string;
    options: {
      text: string;
      score: Record<string, number>; // { "Engineering": 2, "IT": 1 }
    }[];
  }
  
  export interface QuizResult {
    topField: string;
    fieldScores: Record<string, number>;
    answers: Record<number, number>;
  }
  
  export interface QuizResultData {
    field: string;
    description: string;
    careers: number[];
  }
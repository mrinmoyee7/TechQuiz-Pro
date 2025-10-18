export interface Question {
  _id: string;
  quiz_id: string;
  course_id: string;
  course_name: string;
  question_text: string;
  correct_answer: string;
  options: string[];
  difficulty_level: number;
  createdAt: string; // Assuming this property is present in all questions
}

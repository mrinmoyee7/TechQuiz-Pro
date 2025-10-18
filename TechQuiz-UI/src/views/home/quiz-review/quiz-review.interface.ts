export interface Question {
  _id: string;
  quiz_id: string;
  user_id: string;
  question_id: string;
  chosen_answer: string;
  correct_answer: string;
  skipped_question: boolean;
  question_text: string;
  options: string[];
  started_at: string;
}


import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { CommonServiceService } from 'src/core/services/common/common-service.service';
import { HelperService } from 'src/core/services/helper/helper.service';
import { Question } from './quiz-review.interface';

@Component({
  selector: 'app-quiz-review',
  templateUrl: './quiz-review.component.html',
  styleUrls: ['./quiz-review.component.css']
})
export class QuizReviewComponent implements OnInit {

  reviewQuestions: Question[] = [];
  currentIndex: number = 0;
  currentQuestion: Question | undefined;
  courseId: string;
  quizId: string;

  constructor(
    private router: Router,
    public commonService: CommonServiceService,
    public spinner: NgxSpinnerService,
    public helperService: HelperService,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      this.courseId = params['courseID'];
      this.quizId = params['quizID'];
      this.reviewQuizDetails(this.courseId, this.quizId);
    });
  }

  reviewQuizDetails(courseId: string, quizId: string) {
    this.spinner.show();
    this.commonService.getAPICall({ url: `/reviewQuiz/${quizId}/${courseId}` }).subscribe(res => {
      this.spinner.hide();
      if (res.status == '200') {
        this.reviewQuestions = res.data;
        this.currentQuestion = this.reviewQuestions[0];
      }
    }, (err) => {
      this.spinner.hide();
      this.helperService.showError(err.error.message);
    });
  }

  saveAnswer(chosenAnswer: string) {
    if (this.currentQuestion) {
      this.currentQuestion.chosen_answer = chosenAnswer;
    }
  }

  getAnswerBorderStyle(option: string, question: Question): any {
    if (question.correct_answer === option) {
      return { 'border': '1px solid green', 'color': 'green' };
    } else if (!question.skipped_question && question.chosen_answer === option && question.correct_answer !== option) {
      return { 'border': '1px solid red', 'color': 'red' };
    } else {
      return {};
    }
  }

  getAnswerColorClass(option: string, question: Question): string {
    if (!question.skipped_question && question.correct_answer === option) {
      return 'correct-answer';
    } else if (!question.skipped_question && question.chosen_answer === option && question.correct_answer !== option) {
      return 'wrong-answer';
    } else {
      return '';
    }
  }

  goBackToScore() {
    this.router.navigate(['/score-portal', this.courseId, this.quizId])
  }
}

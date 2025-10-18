import { Component, OnInit, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonServiceService } from 'src/core/services/common/common-service.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { HelperService } from 'src/core/services/helper/helper.service';
import { Question } from './quiz-test-portal.interface';
import { interval } from 'rxjs';
import { takeWhile } from 'rxjs/operators';
import { QuizSubmitModalComponent } from '../quiz-submit-modal/quiz-submit-modal.component';

@Component({
  selector: 'app-quiz-test-portal',
  templateUrl: './quiz-test-portal.component.html',
  styleUrls: ['./quiz-test-portal.component.css']
})
export class QuizTestPortalComponent implements OnInit {

  courseId: string;
  questions: Question[] = [];
  currentQuestionIndex: number = 0;
  currentQuestion: Question | undefined;
  selectedOptionIndex: number | undefined;
  timer: string = '05:00'; // Initial timer value (5 minutes)
  modalRef: NgbModalRef;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private commonService: CommonServiceService,
    private spinner: NgxSpinnerService,
    private helperService: HelperService,
    private modalService: NgbModal
  ) { }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      this.courseId = params['id']; // Retrieve course ID from route parameter
      this.fetchQuestions(this.courseId);
    });
    this.startTimer();
  }

  fetchQuestions(courseId: string) {
    this.spinner.show();
    this.commonService.getAPICall({ url: `/questions/${courseId}` }).subscribe(res => {
      this.spinner.hide();
      if (res.status == '200') {
        this.questions = res.data;
        if (this.questions.length > 0) {
          this.currentQuestion = this.questions[0];
        }
      }
    }, (err) => {
      this.spinner.hide();
      this.helperService.showError(err.error.message);
    });
  }



  openSubmitModal() {
    this.modalRef = this.modalService.open(QuizSubmitModalComponent, { backdrop: 'static', keyboard: false, centered: true });
    this.modalRef.componentInstance.submit.subscribe(() => {
      this.submitQuiz();
    });
    this.modalRef.componentInstance.back.subscribe(() => {
      this.modalRef.dismiss('back');
    });
    this.modalRef.componentInstance.closeModalEvent.subscribe(() => {
      this.modalRef.close();
    });
  }


  nextQuestion() {

    // Submit response for the current question
    this.submitResponse();


    // Fetch response for the current question
    this.fetchResponseForNextQuestion();


    if (this.currentQuestionIndex === this.questions.length - 1) {
      this.openSubmitModal();
    } else {
      // Move to the next question
      this.moveToNextQuestion();
    }

  }

  prevQuestion() {
    // Fetch response for the previous question
    this.fetchResponseForPreviousQuestion();

    // Move to the previous question
    this.moveToPreviousQuestion();
  }

  submitResponse() {
    let chosenAnswer = this.selectedOptionIndex !== undefined ? this.currentQuestion.options[this.selectedOptionIndex] : "";
    const data = {
      quiz_id: this.currentQuestion.quiz_id,
      question_id: this.currentQuestion._id,
      chosen_answer: chosenAnswer || "",
      correct_answer: this.currentQuestion.correct_answer
    };
    // Call POST API to submit quiz response
    this.spinner.show();
    this.commonService.postAPICall({ url: '/quiz-response', data }).subscribe(res => {
      this.spinner.hide();
      console.log('Quiz response submitted successfully:', res);
    }, err => {
      this.spinner.hide();
      this.helperService.showError(err.error.message);
    });
  }


  fetchResponseForNextQuestion() {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      const nextQuestionIndex = this.currentQuestionIndex + 1;
      const quizId = this.questions[nextQuestionIndex].quiz_id;
      const questionId = this.questions[nextQuestionIndex]._id;

      // Call API to get response for the next question
      this.commonService.getAPICall({ url: `/get-response/${quizId}/${questionId}` }).subscribe(res => {
        if (res.status == '200' && res.data.length > 0) {
          const response = res.data[0];
          // You may choose to handle the response here
          const chosenAnswer = response.chosen_answer;
          const optionIndex = this.questions[nextQuestionIndex].options.findIndex(option => option === chosenAnswer);
          this.selectedOptionIndex = optionIndex;
        } else {
          // Handle the case where there is no response for the next question
          this.selectedOptionIndex = undefined;
        }
      }, err => {
        // Handle API call error
        console.error("Error fetching response for the next question:", err);
      });
    }
  }

  fetchResponseForPreviousQuestion() {
    if (this.currentQuestionIndex > 0) {
      const prevQuestionIndex = this.currentQuestionIndex - 1;
      const quizId = this.questions[prevQuestionIndex].quiz_id;
      const questionId = this.questions[prevQuestionIndex]._id;

      // Call API to get response for the previous question
      this.commonService.getAPICall({ url: `/get-response/${quizId}/${questionId}` }).subscribe(res => {
        if (res.status == '200' && res.data.length > 0) {
          const response = res.data[0];
          const chosenAnswer = response.chosen_answer;
          const optionIndex = this.questions[prevQuestionIndex].options.findIndex(option => option === chosenAnswer);
          this.selectedOptionIndex = optionIndex;
        } else {
          this.selectedOptionIndex = undefined;
        }
      }, err => {
        this.helperService.showError("Failed to fetch previous response for the question.");
        console.error("Error fetching previous response:", err);
      });
    }
  }

  moveToNextQuestion() {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
      this.currentQuestion = this.questions[this.currentQuestionIndex];
      this.selectedOptionIndex = undefined; // Reset selected option
    }
  }

  moveToPreviousQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
      this.currentQuestion = this.questions[this.currentQuestionIndex];
      // No need to reset selected option here, as it's set after fetching response
    }
  }

  selectOption(index: number) {
    this.selectedOptionIndex = index;
  }

  startTimer() {
    const countDown = interval(1000); // Timer interval of 1 second
    const endTime = Date.now() + 300000; // Set timer for 5 minutes

    countDown.pipe(
      takeWhile(() => Date.now() < endTime)
    ).subscribe(() => {
      const remainingTime = endTime - Date.now();
      const minutes = Math.floor((remainingTime % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);
      this.timer = `${this.padZero(minutes)}:${this.padZero(seconds)}`;

      // Automatically submit quiz when timer reaches 00:00
      if (this.timer == "00:00") {
        this.submitQuiz();
      }

    });
  }


  padZero(num: number): string {
    return (num < 10 ? '0' : '') + num;
  }

  submitQuiz() {
    this.router.navigate(['/score-portal', this.courseId, this.currentQuestion.quiz_id])
    // Handle quiz submission
    this.modalRef.close();
  }
}

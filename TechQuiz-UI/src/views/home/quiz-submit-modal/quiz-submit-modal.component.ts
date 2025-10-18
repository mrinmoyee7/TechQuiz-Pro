import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-quiz-submit-modal',
  templateUrl: './quiz-submit-modal.component.html',
  styleUrls: ['./quiz-submit-modal.component.css']
})
export class QuizSubmitModalComponent {



  @Output() submit = new EventEmitter<void>();
  @Output() back = new EventEmitter<void>();
  @Output() closeModalEvent = new EventEmitter<void>();

  constructor() { }

  submitQuiz() {
    this.submit.emit();
  }

  goBack() {
    this.back.emit();
  }

  closeModal() {
    this.closeModalEvent.emit();
  }
}

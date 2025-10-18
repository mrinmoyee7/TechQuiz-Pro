import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuizSubmitModalComponent } from './quiz-submit-modal.component';

describe('QuizSubmitModalComponent', () => {
  let component: QuizSubmitModalComponent;
  let fixture: ComponentFixture<QuizSubmitModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuizSubmitModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuizSubmitModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

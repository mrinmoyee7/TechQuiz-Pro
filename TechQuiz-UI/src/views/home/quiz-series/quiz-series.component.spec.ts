import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuizSeriesComponent } from './quiz-series.component';

describe('QuizSeriesComponent', () => {
  let component: QuizSeriesComponent;
  let fixture: ComponentFixture<QuizSeriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuizSeriesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuizSeriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuizTestPortalComponent } from './quiz-test-portal.component';

describe('QuizTestPortalComponent', () => {
  let component: QuizTestPortalComponent;
  let fixture: ComponentFixture<QuizTestPortalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuizTestPortalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuizTestPortalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

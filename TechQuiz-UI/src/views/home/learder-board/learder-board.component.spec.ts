import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearderBoardComponent } from './learder-board.component';

describe('LearderBoardComponent', () => {
  let component: LearderBoardComponent;
  let fixture: ComponentFixture<LearderBoardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LearderBoardComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LearderBoardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScorePortalComponent } from './score-portal.component';

describe('ScorePortalComponent', () => {
  let component: ScorePortalComponent;
  let fixture: ComponentFixture<ScorePortalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ScorePortalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ScorePortalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

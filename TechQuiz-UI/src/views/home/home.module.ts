import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { HomeRoutingModule } from './home-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from 'src/shared/material.module';
import { NgxSpinnerModule } from 'ngx-spinner';
import { PipeModule } from 'src/pipes/pipes.module';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MyAccountComponent } from './my-account/my-account.component';
// import { DailyQuizComponent } from './daily-quiz/daily-quiz.component';
import { MockTestComponent } from './mock-test/mock-test.component';
import { LearderBoardComponent } from './learder-board/learder-board.component';
import { QuizExamComponent } from './quiz-exam/quiz-exam.component';
import { ReactjsComponent } from './reactjs/reactjs.component';
import { PythonComponent } from './python/python.component';
import { JavascriptComponent } from './javascript/javascript.component';
import { JavaComponent } from './java/java.component';
import { TestPortalComponent } from './test-portal/test-portal.component';
import { QuizPortalComponent } from './quiz-portal/quiz-portal.component';
import { QuizTestPortalComponent } from './quiz-test-portal/quiz-test-portal.component';
import { QuizSeriesComponent } from './quiz-series/quiz-series.component';
import { QuizSubmitModalComponent } from './quiz-submit-modal/quiz-submit-modal.component';
import { ScorePortalComponent } from './score-portal/score-portal.component';
import { QuizReviewComponent } from './quiz-review/quiz-review.component';
import { BookContentComponent } from './book-content/book-content.component';
import { PdfViewModalComponent } from './pdf-view-modal/pdf-view-modal.component';


console.log("Home Module")


@NgModule({
  declarations: [
    DashboardComponent,
    MyAccountComponent,
    // DailyQuizComponent,
    MockTestComponent,
    LearderBoardComponent,
    QuizExamComponent,
    ReactjsComponent,
    PythonComponent,
    JavascriptComponent,
    JavaComponent,
    TestPortalComponent,
    QuizPortalComponent,
    QuizTestPortalComponent,
    QuizSeriesComponent,
    QuizSubmitModalComponent,
    ScorePortalComponent,
    QuizReviewComponent,
    BookContentComponent,
    PdfViewModalComponent,

  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HomeRoutingModule,
    MaterialModule,
    NgxSpinnerModule,
    PipeModule,
    NgbModule,
    NgbDropdownModule
  ],
  exports: [
    DashboardComponent,
    QuizTestPortalComponent
  ]
})
export class HomeModule { }

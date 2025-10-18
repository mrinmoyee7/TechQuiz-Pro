import { NgModule } from '@angular/core';
import { AuthGuardService } from 'src/core/guards/auth.guard';
import { RouterModule, Routes } from '@angular/router';
import { P404Component } from '../error/404.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LearderBoardComponent } from './learder-board/learder-board.component';
import { MyAccountComponent } from './my-account/my-account.component';
// import { DailyQuizComponent } from './daily-quiz/daily-quiz.component';
import { QuizExamComponent } from './quiz-exam/quiz-exam.component';
import { MockTestComponent } from './mock-test/mock-test.component';
import { ReactjsComponent } from './reactjs/reactjs.component';
import { PythonComponent } from './python/python.component';
import { JavascriptComponent } from './javascript/javascript.component';
import { JavaComponent } from './java/java.component';
import { TestPortalComponent } from './test-portal/test-portal.component';
import { QuizPortalComponent } from './quiz-portal/quiz-portal.component';
import { QuizTestPortalComponent } from './quiz-test-portal/quiz-test-portal.component';
import { QuizSeriesComponent } from './quiz-series/quiz-series.component';
import { ScorePortalComponent } from './score-portal/score-portal.component';
import { QuizReviewComponent } from './quiz-review/quiz-review.component';
import { BookContentComponent } from './book-content/book-content.component';
import { PdfViewModalComponent } from './pdf-view-modal/pdf-view-modal.component';



const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'learderboard',
    component: LearderBoardComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'my-account',
    component: MyAccountComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'pdf-view',
    component: PdfViewModalComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'quiz-series',
    component: QuizSeriesComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'quiz/:id',
    component: QuizExamComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'mock-test',
    component: MockTestComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'reactjs',
    component: ReactjsComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'python',
    component: PythonComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'javascript',
    component: JavascriptComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'java',
    component: JavaComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'test-portal',
    component: TestPortalComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'quiz-portal/:id',
    component: QuizPortalComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'quiz-test-portal/:id',
    component: QuizTestPortalComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'score-portal/:courseID/:quizID',
    component: ScorePortalComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'quiz-review/:quizID/:courseID',
    component: QuizReviewComponent,
    canActivate: [AuthGuardService]
  },
  {
    path: 'book-content',
    component: BookContentComponent,
    canActivate: [AuthGuardService]
  }


]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }


import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { CommonServiceService } from 'src/core/services/common/common-service.service';
import { HelperService } from 'src/core/services/helper/helper.service';

@Component({
  selector: 'app-quiz-portal',
  templateUrl: './quiz-portal.component.html',
  styleUrls: ['./quiz-portal.component.css']
})
export class QuizPortalComponent implements OnInit {

  questionData: any;
  courseId: string;
  quizData: any = {}; // Initialize quizData as an empty object

  constructor(
    private router: Router,
    public commonService: CommonServiceService,
    public spinner: NgxSpinnerService,
    public helperService: HelperService,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      this.courseId = params['id']; // Retrieve course ID from route parameter
      this.getQuestionDetails(this.courseId);
    });
  }

  getQuestionDetails(courseId: string) {
    this.spinner.show();
    this.commonService.getAPICall({ url: `/count/question/${courseId}` }).subscribe(res => {
      this.spinner.hide();
      if (res.status == '200') {
        this.questionData = res.data;
        this.quizData.totalMark = this.questionData.totalmark;

        if (this.questionData.totalmark == 0) {
          this.helperService.showinfo('Questions Not Available');
        }

      }
    }, (err) => {
      this.spinner.hide();
      this.helperService.showError(err.error.message);
    });
  }

  quizSubmit() {
    this.spinner.show();
    this.commonService.postAPICall({ url: `/quiz/${this.courseId}`, data: this.quizData }).subscribe((res: any) => {
      this.spinner.hide();
      if (res.status == '200' && this.quizData.totalMark !== 0) {
        this.router.navigate(['/quiz-test-portal', this.questionData._id])
      }
      else {
        this.helperService.showWarning('Unable To Attempt The Quiz');
      }
    }, (err) => {
      this.spinner.hide();
      this.helperService.showError(err.error.message);
    });
  }
}

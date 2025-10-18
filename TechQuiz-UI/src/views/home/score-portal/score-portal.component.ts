import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { CommonServiceService } from 'src/core/services/common/common-service.service';
import { HelperService } from 'src/core/services/helper/helper.service';

@Component({
  selector: 'app-score-portal',
  templateUrl: './score-portal.component.html',
  styleUrls: ['./score-portal.component.css']
})
export class ScorePortalComponent implements OnInit {

  performData: any = { userRating: 0 }; // Initialize with default userRating
  courseId: string;
  quizId: string;

  starsArray: number[] = new Array(5); // Array to represent 5 stars
  filledStars: number = 0; // Initialize filledStars with 0

  constructor(
    private router: Router,
    public commonService: CommonServiceService,
    public spinner: NgxSpinnerService,
    public helperService: HelperService,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      this.courseId = params['courseID'];
      this.quizId = params['quizID'];
      this.getPerformanceDetails(this.courseId, this.quizId);
    });
  }

  getPerformanceDetails(courseId: string, quizId: string) {
    this.spinner.show();
    this.commonService.postAPICall({ url: `/result/${courseId}/${quizId}` }).subscribe(res => {
      this.spinner.hide();
      if (res.status == '200') {
        this.performData = res.data;
        if (this.performData.hasOwnProperty('userRating')) {
          this.performData.userRating = parseFloat(this.performData.userRating); // Convert to number if needed
          this.filledStars = Math.round(this.performData.userRating); // Update filledStars based on user rating
        }
      }
    }, (err) => {
      this.spinner.hide();
      this.helperService.showError(err.error.message);
    });
  }

  reviewQuiz() {
    this.router.navigate(['/quiz-review', this.quizId, this.courseId])
  }
}

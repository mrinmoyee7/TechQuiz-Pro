
import { Component, OnInit, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';
import { AuthService } from 'src/core/services/auth.service';
import { HttpClient } from '@angular/common/http';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';
import { HelperService } from 'src/core/services/helper/helper.service';
import { CommonServiceService } from 'src/core/services/common/common-service.service';
import { ActivatedRoute } from '@angular/router';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-send-otp',
  templateUrl: './send-otp.component.html',
  styleUrls: ['./send-otp.component.css']
})
export class SendOtpComponent implements OnInit {

  timerStarted = false;
  timerExpired = false;
  countdownSeconds = 20; // Initial countdown value in seconds
  countdownFormatted = '00:20'; // Initial formatted countdown value
  private timerSubscription: Subscription;

  // ResetPasswordData: { email: string }; // Declare 'body' property
  ResetPasswordData: any = {
    email: '',
    otpCode: ''
  };
  constructor(private authService: AuthService,
    private route: ActivatedRoute,
    private commonService: CommonServiceService,
    private spinner: NgxSpinnerService,
    private router: Router,
    private formBuilder: FormBuilder,
    private helperService: HelperService) { }

  ngOnInit(): void {

    this.startTimer();
    this.route.queryParams.subscribe(params => {
      this.ResetPasswordData.email = params['email'] || ''; // Directly set 'type' in the body with default value
    });
  }

  ngOnDestroy() {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }
  }

  startTimer() {
    this.timerStarted = true;
    const source = interval(1000); // Fire every second

    this.timerSubscription = source.subscribe(() => {
      if (this.countdownSeconds > 0) {
        this.countdownSeconds--;
        this.countdownFormatted = this.formatTime(this.countdownSeconds);
      } else {
        this.timerExpired = true;
        this.timerSubscription.unsubscribe(); // Stop the timer
      }
    });
  }

  formatTime(totalSeconds: number): string {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const formattedMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
    const formattedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`;
    return `${formattedMinutes}:${formattedSeconds}`;
  }


  onSubmit() {
    this.spinner.show()
    this.commonService.postAPICall({ url: '/verify', data: this.ResetPasswordData })
      .subscribe((res) => {
        this.spinner.hide();
        if (res.status === 200) {
          this.helperService.showSuccess(res.message);
          this.router.navigate(['/reset-password'], {
            queryParams: {
              email: this.ResetPasswordData.email,
            }
          })
        }
      }, (err: any) => {
        this.spinner.hide();
        this.helperService.showError(err.error.message);
      });
  }







  resendCode() {

    const body = {
      email: this.ResetPasswordData.email,
    };

    this.commonService.postAPICall({ url: '/forgotPassword', data: body })
      .subscribe((res: any) => {
        this.spinner.hide();
        if (res.status === 200) {
          this.helperService.showSuccess(res.message);
        }
      }, (err: any) => {
        this.spinner.hide();
        this.helperService.showError(err.error.message);
      });

  }
}

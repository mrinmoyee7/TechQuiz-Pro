import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/core/services/auth.service';
import { HttpClient } from '@angular/common/http';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';
import { HelperService } from 'src/core/services/helper/helper.service';
import { CommonServiceService } from 'src/core/services/common/common-service.service';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {

  ResetPasswordData: any = {
    email: '',
  };


  constructor(private authService: AuthService,
    private commonService: CommonServiceService,
    private spinner: NgxSpinnerService,
    private router: Router,
    private formBuilder: FormBuilder,
    private helperService: HelperService,
    private http: HttpClient) {

    // this.loginForm = this.formBuilder.group({
    //   value: ['', Validators.required], // For Email/Mobile Number
    //   // You might want to add an 'otp' field here if needed
    // });
  }

  onSubmit() {
    this.spinner.show()
    this.commonService.postAPICall({ url: '/forgotPassword', data: this.ResetPasswordData })
      .subscribe((res) => {
        this.spinner.hide();
        if (res.status === 200) {
          this.helperService.showSuccess(res.message);
          this.router.navigate(['/otp-verification'], {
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

  ngOnInit(): void {
  }
}



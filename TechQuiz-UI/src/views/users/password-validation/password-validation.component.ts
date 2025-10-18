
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
  selector: 'app-password-validation',
  templateUrl: './password-validation.component.html',
  styleUrls: ['./password-validation.component.css']
})
export class PasswordValidationComponent implements OnInit {

  ResetPasswordData: any = {
    email: '',
    newPassword: '',
    confirmPassword: ''
  };

  constructor(private authService: AuthService,
    private route: ActivatedRoute,
    private commonService: CommonServiceService,
    private spinner: NgxSpinnerService,
    private router: Router,
    private formBuilder: FormBuilder,
    private helperService: HelperService) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.ResetPasswordData.email = params['email'] || ''; // Directly set 'type' in the body with default value
    });
  }

  onSubmit() {
    this.spinner.show()
    this.commonService.postAPICall({ url: '/resetPassword', data: this.ResetPasswordData })
      .subscribe((res) => {
        this.spinner.hide();
        if (res.status === 200) {
          this.helperService.showSuccess(res.message);
          this.router.navigate(['/login'])
        }
      }, (err: any) => {
        this.spinner.hide();
        this.helperService.showError(err.error.message);
      });
  }


}

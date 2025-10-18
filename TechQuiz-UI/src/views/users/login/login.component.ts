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
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginData: any = {
    email: '',
    password: ''
  };

  constructor(private authService: AuthService,
    private http: HttpClient,
    public commonService: CommonServiceService,
    public router: Router,
    public spinner: NgxSpinnerService,
    public helperService: HelperService,) { }



  onSubmit() {
    this.spinner.show()
    this.commonService.postAPICall({ url: '/signIn', data: this.loginData })
      .subscribe((res: any) => {
        this.spinner.hide()

        if (res.status == '200') {
          this.helperService.showSuccess(res.message)
          if (res.message === 'Login successful') {
            this.authService.login(res.data);
          }
          this.router.navigate(['/dashboard'])
        }
      }, (err) => {
        this.spinner.hide();
        this.helperService.showError(err.error.message)
      })

  }
  ngOnInit(): void {
  }

}

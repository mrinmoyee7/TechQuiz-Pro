import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonServiceService } from 'src/core/services/common/common-service.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { HelperService } from 'src/core/services/helper/helper.service';


@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {



  user: any = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  constructor(private http: HttpClient,
    public commonService: CommonServiceService,
    public router: Router,
    public spinner: NgxSpinnerService,
    public helperService: HelperService,) { }

  registerUser() {
    this.spinner.show()
    this.commonService.postAPICall({ url: '/signup', data: this.user }).subscribe((res) => {



      console.log(this.user)
      this.spinner.hide()

      if (res.status == '200') {
        this.helperService.showSuccess(res.message)
        this.router.navigate(['/login'])
      }
    }, (err) => {
      this.spinner.hide();
      this.helperService.showError(err.error.message)
    })

  }



  ngOnInit(): void {
  }

}

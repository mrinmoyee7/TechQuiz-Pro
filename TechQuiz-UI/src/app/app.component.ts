import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/core/services/auth.service';
import { CommonServiceService } from 'src/core/services/common/common-service.service';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'TechQuiz Pro';
  private tokenExpirationSubscription: Subscription;

  constructor(
    private router: Router,
    public commonService: CommonServiceService,
    private toastr: ToastrService,
    public authService: AuthService
  ) { }

  ngOnInit(): void {

    // Check if token exists and renew it on page load
    const token = localStorage.getItem('token');
    if (token) {
      this.authService.renewAuthToken();
    }

    this.tokenExpirationSubscription = this.commonService.tokenExpiresInSecond.subscribe((value: number) => {

      if (value == 0) {
        console.log('Token expired. Redirecting to login...');
        this.authService.logout(); // Implement logout method in AuthService
        this.router.navigate(['/login']); // Redirect to login page on logout when token expires
      }
    });
    this.authService.initTimer();
  }

  ngOnDestroy(): void {
    if (this.tokenExpirationSubscription) {
      this.tokenExpirationSubscription.unsubscribe();
    }
  }
}

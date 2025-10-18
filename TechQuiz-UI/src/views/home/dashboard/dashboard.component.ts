import { Component, AfterViewInit, Renderer2, ElementRef, HostListener, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { AuthService } from 'src/core/services/auth.service';
import { FormBuilder } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { CommonServiceService } from 'src/core/services/common/common-service.service';
import { HelperService } from 'src/core/services/helper/helper.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements AfterViewInit, OnInit {

  userName: string;
  profilePic: string;
  dashboardData: any;

  constructor(private renderer: Renderer2,
    private elementRef: ElementRef,
    private router: Router,
    private authService: AuthService,
    public commonService: CommonServiceService,
    public spinner: NgxSpinnerService,
    public helperService: HelperService,
    private fb: FormBuilder) { }


  ngAfterViewInit() {
    const sidebarToggle = this.elementRef.nativeElement.querySelector('#sidebarToggle');
    if (sidebarToggle) {
      sidebarToggle.addEventListener('click', () => {
        document.body.classList.toggle('sb-sidenav-toggled');
        const isToggled = document.body.classList.contains('sb-sidenav-toggled');
        localStorage.setItem('sb|sidebar-toggle', isToggled ? 'true' : 'false');
      });
    }
  }

  isDropdownOpen: boolean = false;

  toggleDropdown(event: Event): void {
    event.preventDefault();
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const targetElement = event.target as HTMLElement;
    if (!targetElement.closest('.dropdown')) {
      this.isDropdownOpen = false;
    }
  }
  onClickSignOut() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }



  ngOnInit(): void {
    this.getUserNameFromLocalStorage();
    this.getScoreDetails()
  }

  getUserNameFromLocalStorage(): void {
    const dataString = localStorage.getItem('loggedIn');
    if (dataString) {
      const userData = JSON.parse(dataString);
      this.userName = userData.name.split(' ')[0];
      this.profilePic = userData.profilePic;
    } else {
      console.log("No data found in localStorage");
    }
  }

  getScoreDetails() {
    this.spinner.show();
    this.commonService.getAPICall({ url: '/dashboard' }).subscribe(res => {
      this.spinner.hide()
      if (res.status == '200') {
        this.dashboardData = res.data
      }
    }, (err) => {
      this.spinner.hide();
      this.helperService.showError(err.error.message)
    });
  }





}

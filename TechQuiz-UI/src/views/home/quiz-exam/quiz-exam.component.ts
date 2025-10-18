
import { Component, AfterViewInit, Renderer2, ElementRef, HostListener, OnInit } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/core/services/auth.service';
import { FormBuilder } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { CommonServiceService } from 'src/core/services/common/common-service.service';
import { HelperService } from 'src/core/services/helper/helper.service';


@Component({
  selector: 'app-quiz-exam',
  templateUrl: './quiz-exam.component.html',
  styleUrls: ['./quiz-exam.component.css']
})
export class QuizExamComponent implements AfterViewInit, OnInit {

  userName: string;
  profilePic: string;
  courseSeriesData: any;
  courseId: string; // Added property to hold the course ID

  constructor(private renderer: Renderer2,
    private elementRef: ElementRef,
    private router: Router,
    private authService: AuthService,
    public commonService: CommonServiceService,
    public spinner: NgxSpinnerService,
    public helperService: HelperService,
    private fb: FormBuilder,
    private activatedRoute: ActivatedRoute) { }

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

  showMore: boolean = false;

  toggleReadMore() {
    this.showMore = !this.showMore;
  }


  ngOnInit(): void {
    this.getUserNameFromLocalStorage();

    this.activatedRoute.params.subscribe(params => {
      this.courseId = params['id']; // Retrieve course ID from route parameter
      this.getCourseDetails(this.courseId);
    });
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

  getCourseDetails(courseId: string) {
    this.spinner.show();
    this.commonService.getAPICall({ url: `/courses/${courseId}` }).subscribe(res => {
      this.spinner.hide();
      if (res.status == '200') {
        this.courseSeriesData = res.data;
      }
    }, (err) => {
      this.spinner.hide();
      this.helperService.showError(err.error.message);
    });
  }
}



import { Component, AfterViewInit, Renderer2, ElementRef, HostListener, OnInit } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/core/services/auth.service';
import { FormBuilder } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { CommonServiceService } from 'src/core/services/common/common-service.service';
import { HelperService } from 'src/core/services/helper/helper.service';



@Component({
  selector: 'app-learder-board',
  templateUrl: './learder-board.component.html',
  styleUrls: ['./learder-board.component.css']
})
export class LearderBoardComponent implements AfterViewInit, OnInit {

  leaderBoardData: any;
  coursesList: any[];
  selectedCategory: string = "";
  selectedCourse: string = "";
  filteredCourses: any = "";
  uniqueCategories: string[] = [];
  isLoading: boolean = true;
  userName: string;
  profilePic: string;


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



  ngOnInit() {

    this.getCoursesList();
    this.getUserNameFromLocalStorage();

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



  getCoursesList() {
    this.spinner.show();
    this.commonService.getAPICall({ url: `/courses-list` }).subscribe(res => {
      this.spinner.hide();
      if (res.status == '200') {
        this.coursesList = res.data;
        this.uniqueCategories = this.getUniqueCategories();
        this.isLoading = false;
      }
    }, (err) => {
      this.spinner.hide();
      this.helperService.showError(err.error.message);
    });
  }

  getUniqueCategories(): string[] {
    return Array.from(new Set(this.coursesList.map(course => course.category_name)));
  }

  onCategoryChange() {
    this.filteredCourses = this.coursesList.filter(course => course.category_name === this.selectedCategory);
    this.selectedCourse = ""; // Reset selected course
    this.getLeaderBoardDetails(this.selectedCourse);
  }

  onCourseChange() {
    this.getLeaderBoardDetails(this.selectedCourse);
  }

  getLeaderBoardDetails(courseId: string) {
    this.spinner.show();
    this.commonService.getAPICall({ url: `/leader-board/${courseId}` }).subscribe(res => {
      this.spinner.hide();
      if (res.status == '200') {
        this.leaderBoardData = res.data;
        if (this.leaderBoardData == '') {
          this.helperService.showinfo('Results Not Found !!');
        }
      }
    }, (err) => {
      this.spinner.hide();
      this.helperService.showError(err.error.message);
    });
  }
}


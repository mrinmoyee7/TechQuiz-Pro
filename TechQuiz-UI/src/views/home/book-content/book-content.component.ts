import { Component, AfterViewInit, Renderer2, ElementRef, OnInit, HostListener } from '@angular/core';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { AuthService } from 'src/core/services/auth.service';
import { PdfViewModalComponent } from '../pdf-view-modal/pdf-view-modal.component';
import { interval } from 'rxjs';
import { takeWhile } from 'rxjs/operators';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { CommonServiceService } from 'src/core/services/common/common-service.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { HelperService } from 'src/core/services/helper/helper.service';


@Component({
  selector: 'app-book-content',
  templateUrl: './book-content.component.html',
  styleUrls: ['./book-content.component.css']
})
export class BookContentComponent implements AfterViewInit, OnInit {

  userName: string;
  profilePic: string;
  modalRef: NgbModalRef;

  constructor(private renderer: Renderer2,
    private elementRef: ElementRef,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private commonService: CommonServiceService,
    private spinner: NgxSpinnerService,
    private helperService: HelperService,
    private modalService: NgbModal,
    private authService: AuthService) { }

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

  openSubmitModal() {
    this.modalRef = this.modalService.open(PdfViewModalComponent, { backdrop: 'static', keyboard: false, centered: true });
    // this.modalRef.componentInstance.submit.subscribe(() => {
    //   this.submitQuiz();
    // });
    this.modalRef.componentInstance.back.subscribe(() => {
      this.modalRef.dismiss('back');
    });
    this.modalRef.componentInstance.closeModalEvent.subscribe(() => {
      this.modalRef.close();
    });
  }

}

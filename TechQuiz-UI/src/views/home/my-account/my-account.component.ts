
import { Component, AfterViewInit, Renderer2, ElementRef, HostListener } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/core/services/auth.service';
import { CommonServiceService } from 'src/core/services/common/common-service.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { HelperService } from 'src/core/services/helper/helper.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-my-account',
  templateUrl: './my-account.component.html',
  styleUrls: ['./my-account.component.css']
})
export class MyAccountComponent implements AfterViewInit {

  profileData: any;
  profileForm: FormGroup;
  userName: string;
  profilePic: string;
  showEditOption: boolean = false;


  getFirstName(): string {
    return this.profileData.name.split(' ')[0] || '';
  }

  getLastName(): string {
    return this.profileData.name.split(' ').slice(1).join(' ') || '';
  }


  constructor(private renderer: Renderer2,
    private elementRef: ElementRef,
    private router: Router,
    public commonService: CommonServiceService,
    public spinner: NgxSpinnerService,
    public helperService: HelperService,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private formBuilder: FormBuilder) {
    this.profileForm = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern('[0-9]{10}')]],
      dob: ['', Validators.required],
      postalCode: ['', [Validators.required, Validators.pattern('[0-9]{6}')]],
      city: ['', Validators.required],
      country: ['', Validators.required],
      profilePic: [''] // Add profilePic control
    });
  }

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
    this.getProfilDetails();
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

  getProfilDetails() {
    this.spinner.show();
    this.commonService.getAPICall({ url: `/profile` }).subscribe(res => {
      this.spinner.hide();
      if (res.status == '200') {
        this.profileData = res.data;
        this.profileForm.patchValue({
          firstName: this.getFirstName(),
          lastName: this.getLastName(),
          phone: this.profileData.phone,
          dob: this.profileData.dob,
          postalCode: this.profileData.postalCode,
          city: this.profileData.city,
          country: this.profileData.country,
          profilePic: this.profileData.profilePic // Update profilePic control
        });
      }
    }, (err) => {
      this.spinner.hide();
      this.helperService.showError(err.error.message);
    });
  }

  calculateAge(birthday: string): string {
    const birthdate = new Date(birthday);
    const today = new Date();
    const age = today.getFullYear() - birthdate.getFullYear();
    const monthDiff = today.getMonth() - birthdate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthdate.getDate())) {
      return (age - 1).toString();
    }
    return age.toString();
  }

  updateProfile() {
    if (this.profileForm.valid) {
      this.spinner.show();
      this.commonService.patchAPICall({ url: `/update-profile`, data: this.profileForm.value }).subscribe(
        (res) => {
          this.spinner.hide();
          if (res.status == '200') {
            this.helperService.showSuccess("Successfully Updated");
          }
        },
        (err) => {
          this.spinner.hide();
          this.helperService.showError(err.error.message);
        }
      );
    } else {
      this.helperService.showWarning("Enter Valid Data !!");
    }
  }

  onFileSelected(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      const formData = new FormData();
      formData.append('profilePic', file);

      this.spinner.show();
      this.commonService.patchAPICall({ url: `/update-profile-pic`, data: formData }).subscribe(
        (res) => {
          this.spinner.hide();
          if (res.status == '200') {
            this.helperService.showSuccess("Updated successfully");
            // Update profile picture URL
            this.profileData.profilePic = URL.createObjectURL(file);
          }
        },
        (err) => {
          this.spinner.hide();
          this.helperService.showError("Failed to update profile picture");
        }
      );
    }
  }
}

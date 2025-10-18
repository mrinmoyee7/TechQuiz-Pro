import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';

import { UsersRoutingModule } from './users-routing.module';

// import { UserListComponent } from './org-superAdmin-pages/user-list/user-list.component'
import { NgxSpinnerModule } from 'ngx-spinner';
import { MaterialModule } from 'src/shared/material.module';
// import { AddUserComponent } from './org-superAdmin-pages/add-user/add-user.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PipeModule } from 'src/pipes/pipes.module';

// import { EditDialogComponent } from './app-superAdmin-pages/user-queries-detail/edit-dialog/edit-dialog.component';
import { PerfectScrollbarConfigInterface, PerfectScrollbarModule, PERFECT_SCROLLBAR_CONFIG } from 'ngx-perfect-scrollbar';
// import { PreviewReportComponent } from './org-admin-pages/preview-report/preview-report.component';
// import { EditUserAccessComponent } from './org-superAdmin-pages/edit-user-access/edit-user-access.component';
// import { EditCrimeReportComponent } from './org-user-pages/higher_education/edit-crime-report/edit-crime-report.component';
// import { SubmitNewReportComponent } from './org-user-pages/higher_education/submit-new-report/submit-new-report.component';
// import { SubmitNewReportK12Component } from './org-user-pages/K12/submit-new-report-k12/submit-new-report-k12.component';
// import { EditCrimeReportComponentOrgSuperAdmin } from './org-superAdmin-pages/edit-crime-report/higher-education/edit-crime-report.component';
// import { EditK12CrimeReportComponent } from './org-superAdmin-pages/edit-crime-report/k12/edit-k12-crime-report/edit-k12-crime-report.component';
// import { ReviewOrgSuperAdminReportK12Component } from './org-superAdmin-pages/review-submission-org-super-admin/k12/review-org-super-admin-report-k12/review-org-super-admin-report-k12.component';
// import { MakePaymentComponent } from './org-superAdmin-pages/payment/make-payment/make-payment.component';
// import { InvoicesComponent } from './org-superAdmin-pages/payment/invoices/invoices.component';
// import { EditReportK12Component } from './org-user-pages/K12/edit-report-k12/edit-report-k12.component';
// import { NgxPaginationModule } from 'ngx-pagination';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { AngularEditorModule } from '@kolkov/angular-editor';
import { SendOtpComponent } from './send-otp/send-otp.component';
import { PasswordValidationComponent } from './password-validation/password-validation.component';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';

console.log("User Module")

@NgModule({
  declarations: [


    SendOtpComponent,
    PasswordValidationComponent,
    LoginComponent,
    SignupComponent,
    ResetPasswordComponent
  ],
  imports: [
    CommonModule,
    PerfectScrollbarModule,
    UsersRoutingModule,
    MaterialModule,
    NgxSpinnerModule,
    FormsModule,
    ReactiveFormsModule,
    PipeModule, MatSidenavModule,
    InfiniteScrollModule,
    AngularEditorModule,
    FormsModule


  ],

})
export class UsersModule { }

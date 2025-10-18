import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { SignupComponent } from './signup/signup.component';
import { SendOtpComponent } from './send-otp/send-otp.component';
import { PasswordValidationComponent } from './password-validation/password-validation.component';
// import { AuthAdminRouteGuardService, AuthUserAdminsRouteGuardService, AuthAppAdminRouteGuardService, AuthGuardService, AuthOrgAdminRouteGuardService, AuthUserRouteGuardService } from 'src/core/guards/auth.guard';
import { AuthGuardService } from 'src/core/guards/auth.guard';
// import { DefaultHeaderComponent } from '../home/default-header/default-header.component';

import { P404Component } from '../error/404.component';


const routes: Routes = [
  {
    path: 'otp-verification',
    component: SendOtpComponent
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'forgot-password',
    component: ResetPasswordComponent
  },
  {
    path: 'signup',
    component: SignupComponent
  },
  {
    path: 'reset-password',
    component: PasswordValidationComponent
  },

  {
    path: '**',
    component: P404Component
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsersRoutingModule { }

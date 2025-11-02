import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthenticationRoutes } from './Authentication.routing';
import { AuthenticationComponent } from './authentication.component';
import { PasswordModule } from 'primeng/password';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';

@NgModule({
  imports: [
    CommonModule,
    PasswordModule,
    ReactiveFormsModule,
    AuthenticationRoutes
  ],
  declarations: [AuthenticationComponent, LoginComponent, SignupComponent,ForgotPasswordComponent],
})
export class AuthenticationModule { }

import { Component, OnInit } from '@angular/core';
import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';
import { AuthenticationComponent } from '../authentication.component';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthenticationService } from 'src/app/service/authentication.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  emailNotVerified = false
  invalidCredentials = false
  loginForm : FormGroup = new FormGroup({})

  constructor(private fb : FormBuilder, private router : Router,private authentication : AuthenticationService) { }

  ngOnInit() {
       this.loginForm = this.fb.group({
            email : new FormControl('',[Validators.required,Validators.email]),
            password : new FormControl('',[Validators.required]),
       })
  }

  login(){
     let loginPayload = this.loginForm.value 
     this.authentication.loginWithUserEmailAndPassword(loginPayload).then(loginUserInfo =>{
        loginUserInfo.subscribe((response : any) => {
            if(response?.isLogin){
              this.router.navigate(['/profile']);
            }
        })
    }).catch((error : any) => {
      if("Firebase: Error (auth/invalid-login-credentials)." == error.message){
        this.invalidCredentials = true
        setTimeout(() => {
          this.invalidCredentials = false
        }, 3000)
        console.log("INVALID CREDENTIALS")
      }
      console.log(error.message)
     })
  }

}

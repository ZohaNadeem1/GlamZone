import { Component, OnInit } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, sendEmailVerification, signInWithEmailAndPassword, updateProfile } from '@angular/fire/auth';
import { NavigationEnd, Router } from '@angular/router';
import { Signup } from '../model/signup.user.model';
import { Login } from '../model/login.model';

@Component({
  selector: 'app-authentication',
  templateUrl: './authentication.component.html',
  styleUrls: ['./authentication.component.css']
})
export class AuthenticationComponent implements OnInit {
  
  isLogin ?: boolean;

  constructor(private router : Router, private auth : Auth) { }
  
  ngOnInit() {
    this.router.events.subscribe(event => {
      if(event instanceof NavigationEnd) {
         const url = this.router.url;
         if(url == '/authentication/signup'){
          this.isLogin = false;
         }
        }
    })
  }

  routeToLogin(){
    this.router.navigate(['authentication'])
  }

  routeToSignup(){
    this.router.navigate(['authentication/signup'])
  }


}

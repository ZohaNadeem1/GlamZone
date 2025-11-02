import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AuthenticationComponent } from '../authentication.component';
import { AuthenticationService } from 'src/app/service/authentication.service';
import { ProfileFirebaseService } from 'src/app/service/profile.firebase.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
  
  firebaseErrorFlag = false
  firebaseSuccessFlag = false
  firebaseErrorMessage = ''
  confirmPasswordError = false
  signupForm : FormGroup = new FormGroup({})

  constructor(private authencationService : AuthenticationService, private profileService : ProfileFirebaseService, private router : Router) { 
  }

  ngOnInit() {

    this.signupForm = new FormGroup({
            firstName : new FormControl(),
            lastName : new FormControl(),
            email : new FormControl(),
            password : new FormControl(),
            confirmPassword : new FormControl()
    })

  }

  signup(){
    
    if(this.signupForm.get('password')?.value != this.signupForm.get('confirmPassword')?.value){
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: "Password does not match confirm password."
            });
        return 
    }

    let signupPayload = {
          firstName : this.signupForm.get('firstName')?.value,
          lastName  : this.signupForm.get('lastName')?.value,
          email     : this.signupForm.get('email')?.value,
          password  : this.signupForm.get('password')?.value
    }

     this.authencationService.signupWithUserEmailAndPassword(signupPayload).then((result) => {
       this.firebaseSuccessFlag = true

       let payload = { 
            uid: result.user.uid,
            email: result.user.email, 
            isAccountEditable : true,
            firstName : this.signupForm.value.firstName,
            lastName : this.signupForm.value.lastName,
       }
       this.profileService.addUserProfile(payload).then((response:any) => {
        Swal.fire({
          icon: "success",
          title: "Successfully Account Created!",
          text: "We have sent verification link, please check your email. Thanks"
        }).then(()=>{
          this.signupForm.reset()
          this.router.navigate(['authentication'])
        });

        this.firebaseErrorFlag = false
       })
     }).catch((error : any) => {
        if(error.message == 'Firebase: Error (auth/email-already-in-use).'){
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "This is already registered with this email, please re-register with other one"
          });
        }
        else{
          this.firebaseErrorMessage = error.message.split(':')[1]
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: `${this.firebaseErrorMessage}`
          });
        }
        setTimeout(() => {
          this.firebaseErrorFlag = false
        }, 3000)
     })
  }

}

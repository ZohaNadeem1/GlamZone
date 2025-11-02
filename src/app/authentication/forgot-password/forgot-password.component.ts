import { Component, OnInit } from '@angular/core';
// import { Auth } from '@angular/fire/auth';
import { FormControl, FormGroup, Validators } from '@angular/forms';
// import { getAuth, sendPasswordResetEmail } from "firebase/auth";
import { Auth, createUserWithEmailAndPassword, getAuth, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, updateProfile } from '@angular/fire/auth';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent implements OnInit {
  passwordForgetForm = new FormGroup({
    email: new FormControl('',[Validators.required,Validators.email])
      })
  constructor(private auth : Auth ) { }

  ngOnInit() {
  }
  
  resetPassword() {
    const auth = getAuth(); 
    let email:any = this.passwordForgetForm.get('email')?.value
    sendPasswordResetEmail(this.auth, email)
      .then(() => {
        // Password reset email sent!
        console.log("Password reset email sent.");
        this.passwordForgetForm.reset();
        Swal.fire({
          icon: "success",
          title: "Link Sent Successfully! ",
          text: "We have sent verification link, please check your email. Thanks"
        });
        // Inform the user
        // You might want to redirect them to the login page or show a message indicating the email was sent
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        // Handle errors here, such as showing a notification to the user
        console.error("Error sending password reset email:", errorMessage);
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: `Error sending password reset email:${errorMessage}`
        });
      });
  }
  
  // forgetPassword(){
  //   let payload = this.passwordForgetForm.value;
  //   this.auth.sendPasswordResetEmail
  // }


}

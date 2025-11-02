import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { FeedbackFirebaseService } from 'src/app/service/feedback.firebase.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {
  feedbackLabel = false
  feedbackForm : FormGroup = new FormGroup({})

  constructor(private feedbackService : FeedbackFirebaseService) { }

  ngOnInit() {
      this.feedbackForm = new FormGroup({
           fullName : new FormControl('', [Validators.required]),
           email : new FormControl('',  [Validators.required, Validators.email]),
           message : new FormControl('', [Validators.required])
      })
  }

  submitFeedback(){
    return this.feedbackForm.value
  }

  addFeedback(){
      let payload = this.feedbackForm.value
      this.feedbackService.addFeedback(payload).then( () => {
        this.feedbackLabel = true
        console.log('Feedback Submit Successfully')
        setTimeout(() => this.feedbackLabel = false, 5000)
        this.feedbackForm.reset()
      }).catch( error => console.log(error))
  }

}

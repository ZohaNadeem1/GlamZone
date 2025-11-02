import { AfterViewInit, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { FeedsFirebaseService } from 'src/app/service/feeds.firebase.service';
import { ParlourFirebaseService } from 'src/app/service/parlour.firebase.service';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.css']
})
export class TabsComponent implements OnInit, OnChanges {

  feedbackLabel = false
  feedbackForm : FormGroup = new FormGroup({})

  loading = false
  parlourJobs = []
  parlourServices : any

  jobDetails : any

  @Input() jobs : any
  @Input() services : any
  @Input() details : any

  constructor(private feeds: FeedsFirebaseService,private parlourService : ParlourFirebaseService) { }

  ngOnInit() {
      this.parlourJobs = this.jobs
      if(this.services){

        this.parlourServices = this.services
      }
      console.log('These are services => ',this.parlourServices)

      this.feedbackForm = new FormGroup({
        fullName : new FormControl('', [Validators.required]),
        email : new FormControl('',  [Validators.required, Validators.email]),
        message : new FormControl('', [Validators.required])
    })
  }

  ngOnChanges(changes : SimpleChanges){
    this.parlourJobs =  changes['jobs'].currentValue
    this.parlourServices = changes['services'].currentValue
    this.details = changes['details'].currentValue
  }

  submitFeedback(){
    return this.feedbackForm.value
  }

  addFeedback(){
      let payload = {... this.feedbackForm.value, parlourId : this.details.id, isFeedActive: true, feedCreatedAt: new Date()}
      this.feeds.addFeedback(payload).then( () => {
        this.feedbackLabel = true
        console.log('Feedback Submit Successfully')
        setTimeout(() => this.feedbackLabel = false, 5000)
        this.feedbackForm.reset()
      }).catch( error => console.log(error))
  }


  getCurrentJob(event : any){
      this.jobDetails = {... event, parlourInfo: this.details}
  }


}

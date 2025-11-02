import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { BehaviorSubject, Observable } from 'rxjs';
import { JobFirebaseService } from 'src/app/service/job.firebase.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-update-job',
  templateUrl: './update-job.component.html',
  styleUrls: ['./update-job.component.css']
})
export class UpdateJobComponent implements OnInit {
  
  jobId ?: string | undefined;
  updateJobForm : FormGroup = new FormGroup({});

  jobData$  = new BehaviorSubject(null)
  loading : boolean = false
  educationRequirement : any
  visible : boolean = false

  constructor(private jobFirebaseService : JobFirebaseService, private fb : FormBuilder) { }

  ngOnInit() {

    this.jobData$.subscribe((data : any) => {
      if(data != undefined){
        this.educationRequirement = data.jobQualification;
        this.updateJobForm = this.fb.group({
          jobTitle : new FormControl(data.jobTitle),
          jobSalary : new FormControl(data.jobSalary),
          jobDescription : new FormControl(data.jobDescription),
          jobValidTill : new FormControl(data.jobValidTill),  
          jobQualification : new FormControl(data.jobQualification)  
        });  
      }
    })
    
  }

  submitUpdateJob(){
    return this.updateJobForm.value
  }
  
  updateJob() {
    this.loading = true;
    console.log('education', this.updateJobForm.value)
    
    let jobTitle = this.updateJobForm?.get('jobTitle')?.value?.toUpperCase()
    this.updateJobForm.get('jobQualification')?.setValue(this.educationRequirement)
    this.jobFirebaseService.updateJob(this.updateJobForm.value, this.jobId)
     .then( () => {
         console.log("Job updated")
         this.updateJobForm.reset()
         this.visible = false
         this.loading = false
         Swal.fire({
          title: `${jobTitle}`,
          text: "You successfully updated!",
          icon: "success"
        });
        })
        .catch( (error) => { 
          console.log("Something went wrong", error)
          this.loading = false
     } )
  }

  toogleDialog(jobData : any) {
    console.log('here')
    this.visible = !this.visible
    this.jobId= jobData._id
    this.jobFirebaseService.getJobById(jobData._id).then((data : any) => {
      // data.subscribe(((response : any) => this.jobData$.next(response)))
       this.jobData$.next(data.data())
    })
  }

  hide(){
    this.visible = false
  }

}

import { AfterViewInit, Component, ElementRef, Input, OnChanges, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FileUpload } from 'primeng/fileupload';
import { JobFirebaseService } from 'src/app/service/job.firebase.service';
import Swal from 'sweetalert2';

declare var $: any; // Declare $ to use jQuery



@Component({
  selector: 'app-jobs-pop-up',
  templateUrl: './jobs-pop-up.component.html',
  styleUrls: ['./jobs-pop-up.component.css']
})
export class JobsPopUpComponent implements OnInit, OnChanges {
  
  jobParlourDetails : any

  @Input() jobDetail : any
   
  applyForm = new FormGroup({
             applicantFirstName : new FormControl('',[Validators.required]),
             applicantLastName  : new FormControl('',[Validators.required]),
             applicantContact : new FormControl('',[Validators.required]),
             applicantExperience : new FormControl('',[Validators.required]),
             applicantQualification : new FormControl('',[Validators.required]) 
  });

  applicantCV ?: File | any
  applicantCVMessage : boolean = false
  
  @ViewChild(FileUpload, { static: false }) fileUpload ?: FileUpload;

  constructor(private route : Router, private jobService : JobFirebaseService) { }

  ngOnInit() {
    this.jobParlourDetails = this.jobDetail
    console.log('Job Details ', this.jobDetail)
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.jobParlourDetails = changes['jobDetail'].currentValue
  }


  loading: boolean = false;

  load() {
    
  }

  submitJob(){
      return this.applyForm.value
  }

  addJob(jobId : string){
      let payload : any
      let jobData = this.submitJob()
      this.loading = true;
      if(this.applicantCV == undefined || this.applicantCV == null){
        // this.applicantCVMessage = true
        setTimeout(() => {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Please, add PDF formatted cv. Thanks!"
          });
          // this.applicantCVMessage = false
          this.loading = false 
        }, 3000)
        return 
      }
      this.jobService.getJobById(jobId).then(job => {
        if(job.data().userApplied != undefined){
          this.loading = true;
         this.jobService.uploadApplicantCV(this.applicantCV, jobId).then(downloadableURL => {
            payload = { ... jobData, cvURL : downloadableURL}
            let data = {userApplied: [... job?.data().userApplied, payload]}
            this.jobService.updateJob(data, jobId)
           setTimeout(() => {
            Swal.fire({
              icon: "success",
              title: "Dear Applicant!",
              text: "You have succesullfully applied, very soon we will contact you. Thanks!"
            });
            if(this.fileUpload){
              this.fileUpload.clear();
            }
            this.applyForm.reset();
                   this.loading = false
               }, 2000);
             })
        }
        else {
           this.jobService.uploadApplicantCV(this.applicantCV, jobId).then(downloadableURL => {
               payload = { ... jobData, cvURL : downloadableURL}
               let data = {userApplied: [ payload ]}
               this.jobService.updateJob(data, jobId)
               
               setTimeout(() => {
                   this.loading = false
               }, 2000);
           })
          }
        })
  }

  uploadFile(event : any){
    this.applicantCV = event.files[0]
    console.log('files', event)
  }

  clearPDF(){

  }

}

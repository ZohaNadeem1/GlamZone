import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ConfirmationComponent } from 'src/app/components/confirmation/confirmation.component';
import { DialogBoxComponent } from 'src/app/components/dialog-box/dialog-box.component';
import { JobDetailsComponent } from '../../jobs/job-details/job-details.component';
import { JobDetailsPopUpComponent } from 'src/app/components/job-details-pop-up/job-details-pop-up.component';
import { UpdateJobComponent } from 'src/app/components/update-job/update-job.component';
import { JobFirebaseService } from 'src/app/service/job.firebase.service';

@Component({
  selector: 'app-jobs',
  templateUrl: './jobs.component.html',
  styleUrls: ['./jobs.component.css']
})
export class JobsComponent implements OnInit {
   
    viewDetail ?: any;
    data = []

    @ViewChild(ConfirmationComponent) confirmationComponent ?: ConfirmationComponent;
    @ViewChild(DialogBoxComponent) dialogBoxComponent ?: DialogBoxComponent;
    @ViewChild(JobDetailsPopUpComponent) jobDetailsPopUpComponent ?: JobDetailsPopUpComponent;
    @ViewChild(UpdateJobComponent) updateJobComponent ?: UpdateJobComponent;

    constructor(private jobFirebaseService : JobFirebaseService ,private route : ActivatedRoute){}

    jobsTable = [{
           name: 'Job Title',
           style: 'width:20%'
        },
    {
        name: 'Job Creation Date',
        style: 'width:19%; text-align:center'
    }, 
    {
        name: 'Job Till Date',
        style: 'width:19%; text-align:center'
    }, 
    {
        name: 'Applicants',
        style: 'width:8%; text-align:center'
    },
    {
        name: 'Status',
        style: 'width:5%; text-align:center'
    },
    {
        name: 'Action',
        style: 'width:80%; text-align:center'
    }
];

    ngOnInit(): void {
        
    }

    viewCurrentRecord(event: any) {
        this.viewDetail = true;
        // this.dialogBoxComponent?.toogleDialog('Job Details', false,'', 'jobs');
        this.jobDetailsPopUpComponent?.toogleDialog(event)
      }
  

    deleteCurrentRecord(event: any ){
            this.confirmationComponent?.jobStatusDeactiveConfirm(event);
    }
   
    updateCurrentRecord(event: any ){
        this.viewDetail = false;
        this.updateJobComponent?.toogleDialog(event)
     }
 
}

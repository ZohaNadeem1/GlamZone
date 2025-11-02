import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { AddJobComponent } from '../add-job/add-job.component';
import { ActivatedRoute } from '@angular/router';
import { JobFirebaseService } from 'src/app/service/job.firebase.service';
import { ProfileFirebaseService } from 'src/app/service/profile.firebase.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-jobs-table',
  templateUrl: './jobs-table.component.html',
  styleUrls: ['./jobs-table.component.css']
})
export class JobsTableComponent implements OnInit {
  
  data : any = [];
  userDetails : any
  
  @Input() columns: any;
  @ViewChild(AddJobComponent) addJobComponent?: AddJobComponent;

  @Output() viewRecord = new EventEmitter();
  @Output() updateRecord = new EventEmitter();
  @Output() deleteRecord = new EventEmitter();


  first = 0;
  rows = 10;

  constructor(private profileFirebaseService : ProfileFirebaseService, private jobFirebaseService : JobFirebaseService,private route: ActivatedRoute) { 
   }



  ngOnInit() {
    // this.data = this.route.snapshot.data['parlourJobs'];
    let result = this.route.snapshot.data['parlourJobs'];
    
    if(result?.errorCode == 404){
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "We did not find any parlour so add it before working with jobs. Thanks!"
      });
    }
    else {
      this.data = result;
    }
    // this.route.snapshot.data['parlourJobs'].subscribe((result: any) => {
    //   if(result){
    //     result = {... result, isServiceActive:  result?.isJobActive === true ? 'ACTIVE': 'FALSE'};
    //     if(result?.type == 'modified'){
    //       let index = this.data.findIndex(data => data._id == result._id)
    //       this.data.splice(index, 1, result)
    //     }
    //     else if (result?.type == 'removed'){
    //       let index = this.data.findIndex(data => data._id == result._id)
    //       this.data.splice(index, 1)
    //     }
    //     else {
    //       this.data.unshift({... result})
    //     }
    //   }
    // });

    let loginUserId : string | null  = localStorage.getItem('loginUserId')
    this.profileFirebaseService.fetchUserProfile(loginUserId).then(result => {
          result.subscribe((profile : any) => {
            if(profile){
              this.userDetails = profile
            }
          })
    })
  }

  next() {
    this.first = this.first + this.rows;
  }

  prev() {
    this.first = this.first - this.rows;
  }

  reset() {
    this.first = 0;
  }

  pageChange(event: any) {
    this.first = event.first;
    this.rows = event.rows;
  }

  isLastPage(): boolean {
    return this.data ? this.first === this.data.length - this.rows : true;
  }

  isFirstPage(): boolean {
    return this.data ? this.first === 0 : true;
  }

  showJobDialog() {
    this.addJobComponent?.toogleDialog();
  }

  viewCurrentRecords(record: any) {
    this.viewRecord.emit(record);
  }

  updateCurrentRecords(record: any) {
    this.updateRecord.emit(record);
  }

  deleteCurrentRecords(record : any){
   this.deleteRecord.emit(record)
  }

}

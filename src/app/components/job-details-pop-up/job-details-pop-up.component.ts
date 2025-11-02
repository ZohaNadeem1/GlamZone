import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-job-details-pop-up',
  templateUrl: './job-details-pop-up.component.html',
  styleUrls: ['./job-details-pop-up.component.css']
})
export class JobDetailsPopUpComponent implements OnInit {

  jobData : any;
  visible = false;
  isApplicantEnable = false;
  applicantsData : any = [];

  first = 0;
  rows = 10;

  constructor() { }

  ngOnInit() {
  }

  toogleDialog(jobData : any) {
    this.visible = !this.visible;
    this.jobData = jobData
  }

  fetchApplicants(){
    this.isApplicantEnable = !this.isApplicantEnable
    if(this.isApplicantEnable){
      this.applicantsData = []
      this.applicantsData = this.jobData.userApplied
    }
  }

   hide(){
    this.isApplicantEnable = false
    this.visible = false
    // this.fetchApplicants()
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
    return this.applicantsData ? this.first === this.applicantsData.length - this.rows : true;
  }

  isFirstPage(): boolean {
    return this.applicantsData ? this.first === 0 : true;
  }
}

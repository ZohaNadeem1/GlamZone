import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-job-card',
  templateUrl: './job-card.component.html',
  styleUrls: ['./job-card.component.css']
})
export class JobCardComponent implements OnInit, OnChanges {

  jobDetails : any

  @Input() job : any

  @Output() jobInfo : any = new EventEmitter();

  constructor() { }
  
  ngOnInit() {
    this.jobDetails = this.job
    console.log('JOB DETAIL ', this.job)
  }
  
  ngOnChanges(changes: SimpleChanges): void {
    this.jobDetails = changes['job'].currentValue
    console.log('JOB DETAIL ', this.jobDetails)
  }

  sendJobData(jobData : any){
    this.jobInfo.emit(jobData)
  }


}

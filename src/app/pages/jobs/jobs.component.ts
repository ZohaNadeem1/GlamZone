import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { JobFirebaseService } from 'src/app/service/job.firebase.service';

@Component({
  selector: 'app-jobs',
  templateUrl: './jobs.component.html',
  styleUrls: ['./jobs.component.css']
})
export class JobsComponent implements OnInit {
  
  jobs ?: any
  hasMoreRecords = false
  jobDetails : any

  hasFilterResults = false
  hasMoreMessage = false
  filteredValues : any = []

  constructor(private jobService : JobFirebaseService, private activeRoute : ActivatedRoute) {   
  }

  ngOnInit() {

    this.jobs = this.activeRoute.snapshot.data['jobs']
    this.jobService.hasMoreJobs$.subscribe((result : any) => {
      if(result){
        this.hasMoreRecords = result
      }
    })

    console.log('all jobs', this.jobs)

  }

  loading: boolean = false;

  getJobDetails(event : any){
    console.log('Job details', event)
    this.jobDetails = event
  }

  filterJobs(event : { professions : string[], jobTypes : string[]}) {
    if(event.professions?.length != 0 || event.jobTypes?.length != 0){
        this.hasFilterResults = true
        this.filteredValues = event
    }
    else {
      this.hasFilterResults= false
      this.filteredValues = {professions : [], locations: []}
    }
    this.jobService.fetchJobs(0, true,event.professions, event.jobTypes).then((result : any) => {
          this.jobs = result
    });
  }

  load() {
    let lastRecord
    this.jobService.lastJobVisible$.subscribe((result) => {
      if(result){
        lastRecord = result
      }
    })

    if(lastRecord == undefined){
        this.hasMoreMessage = true
        setTimeout(() => {
          this.hasMoreMessage = false
        }, 4000)
    }

    // this.jobService.hasMoreJobs$.subscribe(console.log)
    if(this.hasFilterResults){
      // console.log('results ',this.filteredValues?.professions, this.filteredValues?.locations)
      this.jobService.fetchJobs(lastRecord, false, this.filteredValues?.professions, this.filteredValues?.jobTypes).then((result : any) => {
        this.loading = true;
        setTimeout(() => {
            this.jobs = [ ... this.jobs , ... result]
            this.loading = false
            console.log(result)
        }, 2000);
        console.log('Results by filter ', result)
      })
    }
    else {
      this.jobService.fetchJobs(lastRecord,false).then((result : any) => {
        this.loading = true;
        setTimeout(() => {
            this.jobs = [ ... this.jobs , ... result]
            this.loading = false
        }, 2000);
      })
      .catch(error => console.log('Error', error))
        
    }
  }
}
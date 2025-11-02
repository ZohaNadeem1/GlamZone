import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-job-side-filter',
  templateUrl: './job-side-filter.component.html',
  styleUrls: ['./job-side-filter.component.css']
})
export class JobSideFilterComponent implements OnInit {

  @Output() filter = new EventEmitter();
  jobTypes = [
                {id : 1, job :  'Full Time', select : false, type : 'job'},
                {id : 2, job :  'Part Time', select : false, type : 'job'}
            ]

  
 jobProfessions = [
              {id : 3, profession :  'Makeup Artist', select : false, type : 'jobProfession'},
              {id : 4, profession :  'Hair Stylist', select : false, type : 'jobProfession'},
              {id : 5, profession :  'Nail Artist', select : false, type : 'jobProfession'},
              {id : 6, profession :  'Beauty Consultant', select : false, type : 'jobProfession'},
              {id : 7, profession :  'Salon Manager', select : false, type : 'jobProfession'},
            ]
        

  constructor() { }

  ngOnInit() {
  }

  filterJob(event : any) {
      const id = event.target.value
      const isChecked = event.target.checked

      this.jobTypes = this.jobTypes.map(job => {
              if(job.id == id) {
                job.select = isChecked
                return job
              }
              return job
      })

      this.jobProfessions = this.jobProfessions.map(jobProfession => {
        if(jobProfession.id == id) {
          jobProfession.select = isChecked
          return jobProfession
        }
        return jobProfession
      })

      
    let filteredProfessions = this.jobProfessions.filter(profession => profession.select == true).map(profession => profession.profession);
    let filteredJobTypes = this.jobTypes.filter(jobType => jobType.select == true).map(jobType => jobType.job)
    let payload = {
          professions : filteredProfessions,
          jobTypes   : filteredJobTypes
    };
   
    this.filter.emit(payload);

  }

}

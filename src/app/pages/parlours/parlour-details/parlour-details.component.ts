import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot } from '@angular/router';
import { Parlour } from 'src/app/model/parlour.model';
import { Service } from 'src/app/model/service.model';
import { JobFirebaseService } from 'src/app/service/job.firebase.service';
import { OfferedService } from 'src/app/service/offered.services.firebase.service';
import { ParlourFirebaseService } from 'src/app/service/parlour.firebase.service';

@Component({
  selector: 'app-parlour-details',
  templateUrl: './parlour-details.component.html',
  styleUrls: ['./parlour-details.component.css']
})
export class ParlourDetailsComponent implements OnInit {
  parlourDetails ?: Parlour;
  // parlourOfferingServices : Service[] = [];
  parlourOfferingServices : any[] = [];
  selectedService ?: Service;

  parlourJobs : any = [];
  parlourServices : any = [];

  constructor(private jobs : JobFirebaseService, private offeredService: OfferedService ,private activeRoute : ActivatedRoute) {
  }

  getService(service : Service){
        this.selectedService = service;
        this.selectedService['parlour'] = this.parlourDetails;
  }

  ngOnInit() {
      const data = this.activeRoute.snapshot.data['parlourDetails'];
      this.parlourDetails = {... data.data(), id: data.id};

      console.log(`Parlour details => ${this.parlourDetails}`)

      // this.offeredService.getServicesByParlourId(data.id).then(result => {
      //       result.forEach((result : any) => this.parlourOfferingServices.push(result.data()));
      // });

      this.jobs.getJobByParlourId(data.id).then(result => {
        if(result){
          this.parlourJobs = result;
          console.log('job results =>', this.parlourJobs)
        }
      })

      this.offeredService.fetchServicesByParlourId(data.id).then(result => {
      
          if(result){
            this.parlourServices = result;
          }
        })

  }

}

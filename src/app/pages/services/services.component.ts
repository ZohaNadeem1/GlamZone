import { Component, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { isArray } from 'chart.js/dist/helpers/helpers.core';
import { Subscription } from 'rxjs';
import { OfferedService } from 'src/app/service/offered.services.firebase.service';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent implements OnInit {
  
  loading: boolean = false;
  hasFilterResults = false
  hasMoreRecords = false
  hasMoreMessage = false
  filteredValues ?: { professions : string[], locations : string[]} 
  
  services : any = [];
  selectedService : any;
  
  constructor(private offeredService : OfferedService, private activeRoute : ActivatedRoute) { }
  
  ngOnInit() {
    this.services = this.activeRoute.snapshot.data['services']
    this.offeredService.hasMoreServices$.subscribe((result : any) => {
      if(result){
        this.hasMoreRecords = result
      }
    })
  }


  filterServices(event : { professions : string[], locations : string[]}){
    if(event.professions?.length != 0 && event.professions?.length != 0){
        this.hasFilterResults = true
        this.filteredValues = event
    }
    else {
      this.hasFilterResults= false
      this.filteredValues = {professions : [], locations: []}
    }
      this.offeredService.fetchServices(0, true,event.professions, event.locations).then((result : any) => {
          this.services = result
       });
  }

  
  load() {
    let lastRecord
    this.offeredService.lastServiceVisible$.subscribe((result) => {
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

    this.offeredService.hasMoreServices$.subscribe(console.log)
    if(this.hasFilterResults){
      console.log(this.filteredValues?.professions, this.filteredValues?.locations)
      this.offeredService.fetchServices(lastRecord, false, this.filteredValues?.professions, this.filteredValues?.locations).then((result : any) => {
        this.loading = true;
        setTimeout(() => {
            this.services = [ ... this.services , ... result]
            this.loading = false
            console.log(result)
        }, 2000);
        console.log('Results by filter ', result)
      })
    }
    else {
      this.offeredService.fetchServices(lastRecord,false).then((result : any) => {
        this.loading = true;
        setTimeout(() => {
            this.services = [ ... this.services , ... result]
            this.loading = false
        }, 2000);
      })
      .catch(error => console.log('Error', error))
        
    }
  }

  getService(event : any){
     this.selectedService = event;
  }
}

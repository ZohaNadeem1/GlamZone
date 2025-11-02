import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { ParlourSideFilterComponent } from 'src/app/components/parlour-side-filter/parlour-side-filter.component';
import { Parlour } from 'src/app/model/parlour.model';
import { ParlourFirebaseService } from 'src/app/service/parlour.firebase.service';

@Component({
  selector: 'app-parlours',
  templateUrl: './parlours.component.html',
  styleUrls: ['./parlours.component.css']
})
export class ParloursComponent implements OnInit {

  parlours : any = [];
  totalSize$ ?: BehaviorSubject<number>;
  
  lastVisibleItem: any;
  loading: boolean = false;

  hasFilterResults = false
  hasMoreRecords = false
  hasMoreMessage = false
  filteredValues ?: { professions : string[], locations : string[]} 

  constructor(private route: ActivatedRoute, private parlourFirebaseService: ParlourFirebaseService) {

  }

  ngOnInit() {
     this.route.data.subscribe(result => {
      this.parlours = result['parlours']
      console.log(result['parlours'])
    })
  }


  load() {
    
    let lastRecord
    this.parlourFirebaseService.lastParlourVisible$.subscribe((result) => {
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
      this.parlourFirebaseService.fetchParlours(lastRecord, false, this.filteredValues?.professions, this.filteredValues?.locations).then((result : any) => {
        this.loading = true;
        setTimeout(() => {
            this.parlours = [ ... this.parlours , ... result]
            this.loading = false
            console.log(result)
        }, 2000);
        console.log('Results by filter ', result)
      })
    }
    else {
      this.parlourFirebaseService.fetchParlours(lastRecord,false).then((result : any) => {
        this.loading = true;
        setTimeout(() => {
            this.parlours = [ ... this.parlours , ... result]
            this.loading = false
        }, 2000);
      })
      .catch(error => console.log('Error', error))
        
    }
  }


  filterParlours(event : { professions : string[], locations : string[]}){
    if(event.professions?.length != 0 || event.locations?.length != 0){
        this.hasFilterResults = true
        this.filteredValues = event
    }
    else {
      this.hasFilterResults= false
      this.filteredValues = {professions : [], locations: []}
    }
      this.parlourFirebaseService.fetchParlours(0, true,event.professions, event.locations).then((result : any) => {
          this.parlours = result
       });
  }

  
  getParlourDetails(event : any){
    console.log('Job details', event)
  }

}

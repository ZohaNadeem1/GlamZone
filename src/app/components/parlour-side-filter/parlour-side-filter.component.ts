import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ParlourFirebaseService } from 'src/app/service/parlour.firebase.service';

@Component({
  selector: 'app-parlour-side-filter',
  templateUrl: './parlour-side-filter.component.html',
  styleUrls: ['./parlour-side-filter.component.css']
})
export class ParlourSideFilterComponent implements OnInit {

  @Output() filter = new EventEmitter();

  professions : any [] = [
    {id : 1, profession :  'Makeup Studio', select : false, type : 'jobProfession'},
    {id : 2, profession :  'Hair Salon', select : false, type : 'jobProfession'},
    {id : 3, profession :  'Nail Salon', select : false, type : 'jobProfession'},
    {id : 4, profession :  'Barbershop', select : false, type : 'jobProfession'},
    {id : 5, profession :  'Massage Saloon', select : false, type : 'jobProfession'}
  ]

  locations : any [] = [
    {id : 6, location: 'Mirpurkhas', select: false, type: 'location'},
    {id : 7, location: 'Hyderabad', select: false, type: 'location'},
    {id : 8, location: 'Karachi', select: false, type: 'location'},
  ]

  constructor(private parlourService : ParlourFirebaseService) { }

  ngOnInit() {
  }

  filterParlours(event: any) {
    const id = event.target.value
    const ischecked = event.target.checked

    this.professions = this.professions.map(data => {
      if (data.id == id) {
        data.select = ischecked
        return data
      }
      return data
    })

    this.locations = this.locations.map(data => {
      if (data.id == id) {
        data.select = ischecked
        return data
      }
      return data
    })
    let filteredProfessions = this.professions.filter(profession => profession.select == true).map(profession => profession.profession);
    let filteredLocations = this.locations.filter(location => location.select == true).map(location => location.location)
    let payload = {
          professions : filteredProfessions,
          locations   : filteredLocations
    };

    this.filter.emit(payload);

  }

}

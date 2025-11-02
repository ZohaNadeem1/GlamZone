import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { Service } from 'src/app/model/service.model';

@Component({
  selector: 'app-service-card',
  templateUrl: './service-card.component.html',
  styleUrls: ['./service-card.component.css']
})
export class ServiceCardComponent implements OnInit, OnChanges {

  @Input() item : any

  @Output() serviceResult = new EventEmitter();

  constructor() { }
 
  ngOnChanges(changes: SimpleChanges): void {

       this.item = changes['item'].currentValue;
  }
  
  selectedService:any;

  getService(service : Service){
    this.selectedService = service;
    // this.selectedService['parlour'] = this.parlourDetails;
  }
  ngOnInit(): void {
      // console.log(this.selectedService)
  }

  setService(service : any){
    this.serviceResult.emit(service);
  }

}

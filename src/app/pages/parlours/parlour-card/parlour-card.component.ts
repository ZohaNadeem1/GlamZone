import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { Parlour } from 'src/app/model/parlour.model';

@Component({
  selector: 'app-parlour-card',
  templateUrl: './parlour-card.component.html',
  styleUrls: ['./parlour-card.component.css']
})
export class ParlourCardComponent implements OnInit {

  parlourDetails : any

  @Input() parlourCardDetails ?: any;

  @Output() parlourInfo : any = new EventEmitter();

  ngOnChanges(changes: SimpleChanges): void {
    this.parlourDetails = changes['parlourCardDetails'].currentValue
  }

  constructor() { }

  ngOnInit() {
    this.parlourDetails = this.parlourCardDetails
  }


sendParlourData(jobData : any){
  this.parlourInfo.emit(jobData)
}

}

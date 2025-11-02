import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-slider',
  templateUrl: './slider.component.html',
  styleUrls: ['./slider.component.css']
})
export class SliderComponent implements OnInit {
  
  @Input() images ?: any[] = [];


  
  // responsiveOptions: any[] = [
  //   {
  //     breakpoint: '1024px',
  //     numVisible: 1,
  //     numScroll: 3,
  //   }
  // ];

  @Input () height : string = '';

  constructor() {}

  ngOnInit() {

  }

}

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-feeds',
  templateUrl: './feeds.component.html',
  styleUrls: ['./feeds.component.css']
})
export class FeedsComponent implements OnInit {

   feeds : any = []

  constructor(private activatedRoute : ActivatedRoute) {
  }
 
  ngOnInit(): void {
    this.feeds = this.activatedRoute.snapshot.data['feeds']
  }

}

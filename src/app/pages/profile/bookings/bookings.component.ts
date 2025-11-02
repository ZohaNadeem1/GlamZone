import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Table } from 'primeng/table';
import { BookingDeleteConfirmationComponent } from 'src/app/components/booking-delete-confirmation/booking-delete-confirmation.component';
import { BookingDialogComponent } from 'src/app/components/booking-dialog/booking-dialog.component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-bookings',
  templateUrl: './bookings.component.html',
  styleUrls: ['./bookings.component.css']
})
export class BookingsComponent implements OnInit {
  
  data : any[] = [];
  first = 0;
  rows = 10;

  @ViewChild(BookingDialogComponent) bookingDialogComponent ?: BookingDialogComponent;
  @ViewChild(BookingDeleteConfirmationComponent) bookingDeleteConfirmationComponent ?: BookingDeleteConfirmationComponent;
  @ViewChild('dataTable') dataTable ?: Table;

  constructor(private route : ActivatedRoute) { }

  ngOnInit() {
    // this.data =  this.route.snapshot.data['bookings']
    // console.log('BOOKINGS ', this.data)

    let result = this.route.snapshot.data['bookings'];
    
    if(result?.errorCode == 404){
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "We did not find any parlour so add it before working with bookings. Thanks!"
      });
    }
    else {
      this.dataTable?.reset();
      this.data = result;
    }

    // .subscribe((result : any) => {
    //   if(result){
    //     result = {... result, isBookingActive:  result?.isBookingActive === true ? 'ACTIVE': 'INACTIVE'};
    //     if(result?.type == 'modified'){
    //       let index = this.data.findIndex(data => data._id == result._id)
    //       this.data?.splice(index, 1, result)
    //     }
    //     else if (result?.type == 'removed'){
    //       let index = this.data.findIndex(data => data._id == result._id)
    //       this.data.splice(index, 1)
    //     }
    //     else {
    //       this.data.unshift({... result})
    //     }
    //   }

    // })
  }


  next() {
    this.first = this.first + this.rows;
  }

  prev() {
    this.first = this.first - this.rows;
  }

  reset() {
    this.first = 0;
  }

  pageChange(event: any) {
    this.first = event.first;
    this.rows = event.rows;
  }

  isLastPage(): boolean {
    return this.data ? this.first === this.data.length - this.rows : true;
  }

  isFirstPage(): boolean {
    return this.data ? this.first === 0 : true;
  }

  viewBooking(booking : any){
     this.bookingDialogComponent?.toogleDialog(booking);
  }

  deleteBooking(booking : any){
    this.bookingDeleteConfirmationComponent?.confirm(booking);
  }

}

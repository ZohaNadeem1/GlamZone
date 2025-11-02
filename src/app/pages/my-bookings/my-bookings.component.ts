import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { BookingFirebaseService } from 'src/app/service/booking.firebase.service';

@Component({
  selector: 'app-my-bookings',
  templateUrl: './my-bookings.component.html',
  styleUrls: ['./my-bookings.component.css']
})
export class MyBookingsComponent {

    bookingStatusPayload : any
    bookingStatusDetails : any
    bookingStatusNotFound = false
    bookingStatus = false

    bookingStatusForm : FormGroup = new FormGroup({
           contactNumber : new FormControl('', [Validators.required]),
           bookingNumber : new FormControl('', [Validators.required])
    });

    constructor(private bookingService : BookingFirebaseService){}

    submitBookingStatus(){
       this.bookingStatusPayload = this.bookingStatusForm.value
       this.bookingService.getBookingByContactNumberAndBookingCode(this.bookingStatusPayload.contactNumber, this.bookingStatusPayload.bookingNumber).then(response => {
            this.bookingStatusDetails = response
            this.bookingStatus = true 
            console.log(response)
      }).catch(error => {
           console.log(error)
           this.bookingStatusDetails = error;
           this.bookingStatusNotFound = true;
           setTimeout(() => {
            this.bookingStatus = !this.bookingStatus;
            this.bookingStatusNotFound = false;
           }, 5000)
      })
    }
}

import { ChangeDetectionStrategy } from '@angular/compiler';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { BookingFirebaseService } from 'src/app/service/booking.firebase.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-booking-dialog',
  templateUrl: './booking-dialog.component.html',
  styleUrls: ['./booking-dialog.component.css']
})
export class BookingDialogComponent implements OnInit {

  bookingDetails : any
  bookingMessage : string = ''
  bookingMessageError = false
  visible = false;
  loading: boolean = false;


  constructor(private bookingFirebaseService : BookingFirebaseService, private cdr : ChangeDetectorRef) { }

  ngOnInit() {
  }

  toogleDialog(booking:any){
    this.visible = !this.visible;
    this.bookingDetails = booking
    this.cdr.detectChanges();
  }

  bookingAcceptOrReject(status : string){
      let payload;
      if(this.bookingMessage.length > 0){
        if(status == 'accept'){
            payload = { feedbackMessage : this.bookingMessage, feedbackStatus : 'accepted' }
        }
        else{
             payload = { feedbackMessage : this.bookingMessage, feedbackStatus : 'rejected' }
        }
        this.bookingFirebaseService.bookingRejectOrAccept(payload, this.bookingDetails._id)
        .then(
          () =>{
               this.visible = false;
               this.bookingMessage = ''
               Swal.fire({
                title: `FEEDBACK ADDEDD`,
                text: "You successfully added feedback!",
                icon: "success"
              });
          } 
        )
        .catch(error => {
              this.visible = false;
              this.bookingMessage = ''
              console.log('Failed to add feedback', error)
        })
      }
      else{
        this.bookingMessageError = true
      }
  }

  bookingErrorMessageHandler(){
       if(this.bookingMessage.length > 0){
          this.bookingMessageError = false
       }
  }

}

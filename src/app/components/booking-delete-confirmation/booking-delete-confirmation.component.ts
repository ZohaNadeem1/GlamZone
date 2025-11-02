import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService, ConfirmEventType } from 'primeng/api';
import { BookingFirebaseService } from 'src/app/service/booking.firebase.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-booking-delete-confirmation',
  templateUrl: './booking-delete-confirmation.component.html',
  styleUrls: ['./booking-delete-confirmation.component.css']
})
export class BookingDeleteConfirmationComponent implements OnInit {

  constructor(private bookingFirebaseService : BookingFirebaseService ,private confirmationService: ConfirmationService, private messageService: MessageService) {}


  ngOnInit() {
  }

 public confirm(data : any) {
    this.confirmationService.confirm({
      message: 'Do you want to delete this record?',
      header: 'Delete Confirmation',
      icon: 'pi pi-info-circle',
      accept: () => {
          let payload = { isBookingActive : false }
          this.bookingFirebaseService.updateBookingStatus(payload, data._id)
          Swal.fire({
            title: `DELETED BOOKING`,
            text: "You successfully deleted booking!",
            icon: "success"
          });
          // this.messageService.add({ severity: 'info', summary: 'Confirmed', detail: 'Record deleted' });
      },
      reject: (type : ConfirmEventType) => {
        switch (type) {
            case ConfirmEventType.REJECT:
                this.messageService.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected' });
                break;
            case ConfirmEventType.CANCEL:
                this.messageService.add({ severity: 'warn', summary: 'Cancelled', detail: 'You have cancelled' });
                break;
        }
    }
    });
  }

}

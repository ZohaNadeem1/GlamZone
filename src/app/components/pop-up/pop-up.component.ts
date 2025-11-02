import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { BookingFirebaseService } from 'src/app/service/booking.firebase.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-pop-up',
  templateUrl: './pop-up.component.html',
  styleUrls: ['./pop-up.component.css']
})
export class PopUpComponent implements OnInit, OnChanges {

  @Input() modalId ?: string;
  @Input()  modalTitle?: string;
  @Input() service: any;

  reserveService: boolean = true;
  date: Date[] | undefined | any;
  contactNumber ?: string;
  phoneNumber !: string;
  userName ?: string;
  responsiveOptions : any;
  
  loading: boolean = false;

  bookingForm = new FormGroup({
    userFullName : new FormControl('',[Validators.required]),
    userPhoneNumber  : new FormControl('',[Validators.required]),
    bookingDate : new FormControl('',[Validators.required]),
    bookingSummary : new FormControl('',[Validators.required]),
    
});

  load() {
      this.loading = true;
      
      let payload = { 
                       ...this.bookingForm.value,
                          bookingCreationDate : new Date(),
                          parlourId : this.service.parlourId,
                          serviceId: this.service._id,
                          isBookingActive:true}
      if(!this.bookingForm.invalid){
        this.bookingFirebaseService.createBooking(payload).then(() => {
          this.clear() 
          Swal.fire({
            title: `Your Booking Added!`,
            text: "Successfully booking added!",
            icon: "success"
          });
          this.loading = false
        });
      }
     
  }

  
  
  constructor(private fb : FormBuilder,private bookingFirebaseService : BookingFirebaseService) { 

  }
  ngOnChanges(changes: SimpleChanges): void {
    this.service = changes['service']?.currentValue
  }

  ngOnInit() {
    this.responsiveOptions = [
      {
          breakpoint: '1024px',
          numVisible: 3,
          numScroll: 3
      },
      {
          breakpoint: '768px',
          numVisible: 2,
          numScroll: 2
      },
      {
          breakpoint: '560px',
          numVisible: 1,
          numScroll: 1
      }
  ];
  }

  
  clear() {
    this.bookingForm.reset()
    this.bookingForm.get('userFullName')?.clearValidators()
    this.bookingForm.get('userFullName')?.updateValueAndValidity()
    this.bookingForm.get('userPhoneNumber')?.clearValidators()
    this.bookingForm.get('userPhoneNumber')?.updateValueAndValidity()
    this.bookingForm.get('bookingDate')?.clearValidators()
    this.bookingForm.get('bookingDate')?.updateValueAndValidity()
    this.bookingForm.get('bookingSummary')?.clearValidators()
    this.bookingForm.get('bookingSummary')?.updateValueAndValidity()
    
    this.bookingForm = this.fb.group({
      userFullName : new FormControl('',[Validators.required]),
      userPhoneNumber  : new FormControl('',[Validators.required]),
      bookingDate : new FormControl('',[Validators.required]),
      bookingSummary : new FormControl('',[Validators.required]),
    })
  }

}

import { Injectable, OnInit } from '@angular/core';
import { Job } from '../model/job.model';
import { Firestore, collection, query, where, getDocs, onSnapshot, addDoc, updateDoc, doc, deleteDoc } from '@angular/fire/firestore';
import { BehaviorSubject, Observable } from 'rxjs';
import { OfferedService } from './offered.services.firebase.service';


@Injectable({
  providedIn: 'root'
})
export class BookingFirebaseService implements OnInit {
  
  selectedBooking$ = new BehaviorSubject<any>(null);
  bookings$ = new BehaviorSubject<any>(null)
  collectionRef?: any;

  allBookings : any = []


  constructor(private offeredFirebaseService : OfferedService, private firestore: Firestore) {
    this.collectionRef = collection(this.firestore, 'bookings');
  }

  ngOnInit(): void {
  }

  async getJobs(parlourId: string | undefined = undefined): Promise<any> {
  
  }

  async getBookingById(_id: string): Promise<any> {
    const queryRef = query(this.collectionRef, where('isBookingActive', '==', true))
    onSnapshot(queryRef, async (snapshotData) => {
     snapshotData.docChanges().forEach((result: any) => {
        if (result.doc.id == _id) {
          this.selectedBooking$.next({ ...result.doc.data(), _id: result.doc.id });
        }
      })
    })
    return this.selectedBooking$;
   }

 async getBookingsByParlourId(parlourId: string): Promise<any> {
    let result : any
    this.allBookings = []
    const queryRef = query(this.collectionRef, where('parlourId', '==', parlourId), where('isBookingActive', '==', true))
    return new Promise((resolve, reject) => {
      onSnapshot(queryRef, async (snapshotData) => {
        await snapshotData.docChanges().forEach((response: any) => {
          this.offeredFirebaseService.getServicesById(response.doc.data()?.serviceId).then(serviceData => {
            serviceData.subscribe((service : any) => {
              if(response.doc.data()?.serviceId == service?._id){
                result = {... response.doc.data(), service, _id :  response.doc.id};
                if( result){
                //   if(response?.type == 'modified'){
                //     let index = this.allBookings.findIndex((data : any) => data._id == result._id)
                //     this.allBookings?.splice(index, 1, result)
                // }
                //   else if (response?.type == 'removed'){
                //     let index = this.allBookings.findIndex((data : any) => data._id == result._id)
                //     this.allBookings.splice(index, 1)
                //   }
                //   else {
                //     this.allBookings.unshift({... result})
                //   }
                if(response?.type == 'added'){
                  this.allBookings.unshift({... result})
              }
                else if (response?.type == 'removed'){
                  let index = this.allBookings.findIndex((data : any) => data._id == result._id)
                  this.allBookings.splice(index, 1)
                }
                else if(response?.type == 'modified') {
                  let index = this.allBookings.findIndex((data : any) => data._id == result._id)
                  this.allBookings?.splice(index, 1, result)
                }
                }
              }
            })     
        })
      })
      })
      resolve(this.allBookings)
    })
   
    return this.bookings$;
   }

  async createBooking(payload: any): Promise<any> {
    return new Promise((resolve, reject) => {
      resolve(addDoc(this.collectionRef, payload))
    }) 
  }

  async bookingRejectOrAccept(payload: any, _id : string | undefined): Promise<any> {
    const docRef = doc(this.collectionRef, _id);
    return await updateDoc(docRef, payload);
  }

  async updateBookingStatus(payload: any, _id : string): Promise<any> {
    const docRef = doc(this.collectionRef, _id);
    return await updateDoc(docRef, payload);
  }

  async getBookingByContactNumberAndBookingCode(contact : string, bookingCode :string): Promise<any> {
    
    let response : any
    const queryRef = query(this.collectionRef, where('userNumber', '==', contact), where('bookingCode', '==', bookingCode),  where('isBookingActive', '==', true))
    return new Promise((resolve, reject) => {
      onSnapshot(queryRef, async (snapshotData) => {
          if(!snapshotData.empty){
            
            await snapshotData.docChanges().forEach((result: any) => {
              response = { ...result.doc.data() }
            })
            resolve(response)
          }
          else{
            
            reject({errorCode: 1, errorMessage: 'BOOKING DOES NOT EXISTS'})
          }
        })
    }); 
}

}

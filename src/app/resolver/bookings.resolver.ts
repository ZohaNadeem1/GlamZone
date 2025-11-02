import { Inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { ProfileFirebaseService } from '../service/profile.firebase.service';
import { Observable } from 'rxjs';
import { ParlourFirebaseService } from '../service/parlour.firebase.service';
import { OfferedService } from '../service/offered.services.firebase.service';
import { BookingFirebaseService } from '../service/booking.firebase.service';

@Injectable({
  providedIn: 'root'
})
export class BookingsResolver implements Resolve<any>{
 
  constructor(private parlourService : ParlourFirebaseService, private bookingFirebaseService : BookingFirebaseService){}
  
  async resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) : Promise<any> {
        // const parlourId = await this.parlourService.fetchUserParlourID(localStorage.getItem('loginUserId'))
        //  return await this.bookingFirebaseService.getBookingsByParlourId(parlourId)

         return new Promise(async (resolve, reject) => {
          await this.parlourService.fetchUserParlourID(localStorage.getItem('loginUserId')).then(async result => {
              resolve( this.bookingFirebaseService.getBookingsByParlourId(result))
          }).catch(error => {
              resolve({ errorCode : 404, errorMessage: 'BOOKING NOT FOUND'})
          })  
        }) 
  }
  
}
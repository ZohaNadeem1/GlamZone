import { Inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { ProfileFirebaseService } from '../service/profile.firebase.service';
import { Observable } from 'rxjs';
import { ParlourFirebaseService } from '../service/parlour.firebase.service';
import { OfferedService } from '../service/offered.services.firebase.service';
import { BookingFirebaseService } from '../service/booking.firebase.service';
import { FeedbackFirebaseService } from '../service/feedback.firebase.service';
import { FeedsFirebaseService } from '../service/feeds.firebase.service';

@Injectable({
  providedIn: 'root'
})
export class FeedsResolver implements Resolve<any>{
 
  constructor(private feedsFirebaseService : FeedsFirebaseService, private parlourService : ParlourFirebaseService){}
  
  async resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) : Promise<any> {
        const parlourId = await this.parlourService.fetchUserParlourID(localStorage.getItem('loginUserId'))
        return await this.feedsFirebaseService.fetchFeeds(parlourId)
  }
  
}
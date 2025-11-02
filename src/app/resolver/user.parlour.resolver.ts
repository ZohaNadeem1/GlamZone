import { Inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { ProfileFirebaseService } from '../service/profile.firebase.service';
import { Observable } from 'rxjs';
import { ParlourFirebaseService } from '../service/parlour.firebase.service';

@Injectable({
  providedIn: 'root'
})
export class UserParlourResolver implements Resolve<any>{
 
  constructor(private parlourFirebaseService : ParlourFirebaseService){}
  
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) : Promise<any> {
        const loginUserId = localStorage.getItem('loginUserId')
        return this.parlourFirebaseService.fetchUserParlour(loginUserId)
  }
  
}
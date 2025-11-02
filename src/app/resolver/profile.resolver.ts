import { Inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { ProfileFirebaseService } from '../service/profile.firebase.service';
import { AuthenticationService } from '../service/authentication.service';

@Injectable({
  providedIn: 'root'
})
export class ProfileResolver implements Resolve<any>{
 
  constructor(private authenticationService : AuthenticationService, private profileFirebaseService : ProfileFirebaseService){}
  
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) : Promise<any> {
        let loginUserId = localStorage.getItem('loginUserId')
        return this.profileFirebaseService.fetchUserProfile(loginUserId)
  }
  
}
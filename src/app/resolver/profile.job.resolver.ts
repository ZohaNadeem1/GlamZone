import { Inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { JobFirebaseService } from '../service/job.firebase.service';
import { AuthenticationService } from '../service/authentication.service';
import { ParlourFirebaseService } from '../service/parlour.firebase.service';

@Injectable({
  providedIn: 'root'
})
export class ProfileJobsResolver implements Resolve<any>{
 
  constructor(private authenicationservice : AuthenticationService,private jobsFirebaseService: JobFirebaseService, 
              private parlourService : ParlourFirebaseService){}
  
  async resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) :Promise<any> {
        // const parlourId = await this.parlourService.fetchUserParlourID(localStorage.getItem('loginUserId'))
        //  return this.jobsFirebaseService.getJobByParlourId(parlourId);
        return new Promise(async (resolve, reject) => {
          await this.parlourService.fetchUserParlourID(localStorage.getItem('loginUserId')).then(async result => {
              resolve( this.jobsFirebaseService.getJobByParlourId(result))
          }).catch(error => {
              resolve({ errorCode : 404, errorMessage: 'PARLOUR NOT FOUND'})
          })  
        }) 
  }
  
}
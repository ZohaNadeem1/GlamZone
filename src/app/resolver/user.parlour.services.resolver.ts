import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, ResolveFn, Router, RouterStateSnapshot } from '@angular/router';
import { ParlourFirebaseService } from '../service/parlour.firebase.service';
import { OfferedService } from '../service/offered.services.firebase.service';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class UserParlourServicesResolver implements Resolve<any>{

  constructor(private router : Router ,private offeredService: OfferedService, private parlourService: ParlourFirebaseService) { }

  async resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) : Promise<Promise<any> | any> {
        return new Promise(async (resolve, reject) => {
          await this.parlourService.fetchUserParlourID(localStorage.getItem('loginUserId')).then(async result => {
            resolve( this.offeredService.getServicesByParlourId(result))
          }).catch(error => {
              resolve({ errorCode : 404, errorMessage: 'PARLOUR NOT FOUND'})
          })  
        }) 
  }

}
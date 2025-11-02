import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { ParlourFirebaseService } from '../service/parlour.firebase.service';
import { OfferedService } from '../service/offered.services.firebase.service';

@Injectable({
  providedIn: 'root'
})
export class OfferedServicesResolver implements Resolve<any>{

  constructor(private offeredService: OfferedService, private parlourService: ParlourFirebaseService) { }

   resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) : any {
        return this.offeredService.fetchServices()
  }

}
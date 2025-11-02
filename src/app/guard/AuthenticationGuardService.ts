import { Injectable } from '@angular/core';
import { CanLoad, Route, Router } from '@angular/router';
import { AuthenticationService } from '../service/authentication.service';


@Injectable({
  providedIn: 'root'
})
export class AuthenticationGuardService implements CanLoad {

  constructor(private router : Router, private authenticaitonService : AuthenticationService) { }

  canLoad(route : Route) : boolean {
    let checkUserLogin = localStorage.getItem('isUserLogin')
     if(checkUserLogin == 'true'){
        return true;
     }
     this.router.navigate(['authentication'])
     return false;
  }

}

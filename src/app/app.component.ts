import { Component, OnInit } from '@angular/core';
import { ParlourFirebaseService } from './service/parlour.firebase.service';
import { Auth } from '@angular/fire/auth';
import { AuthenticationService } from './service/authentication.service';

import { NgxUiLoaderService } from 'ngx-ui-loader';
import { NavigationCancel, NavigationEnd, NavigationStart, Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit  {
    
    title = 'glamzone';
    text ?: string;
  
     constructor(private authenticationService : AuthenticationService ,private loader : NgxUiLoaderService, private router: Router) {
              this.router.events.subscribe((event) => {
                    if(event instanceof NavigationStart){
                      this.loader.start()
                    }
                    if (event instanceof NavigationEnd || event instanceof NavigationCancel) {
                      this.loader.stop()
                    }
              });
     }

    ngOnInit(): void {
    }

}


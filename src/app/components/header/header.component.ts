import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { user } from '@angular/fire/auth';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { AuthenticationService } from 'src/app/service/authentication.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  userName : string = ''
  userProfileImage : string = ''

  @Input() isLogin = false
  
  constructor(private loader : NgxUiLoaderService, private router: Router ,private authService : AuthenticationService) { 
  }
 
  
 
  ngOnInit(){
    this.authService.isLogin$.subscribe(response => {
      this.isLogin = response;
      let userLogin = localStorage.getItem('isUserLogin')
      let fullUserDetails = localStorage.getItem('fullUserDetails');
      if(response == false && userLogin){
        this.isLogin = JSON.parse(userLogin)
      }
      this.authService.loginProfilePicture$.subscribe(result => {
        this.userProfileImage = result
        if(this.userProfileImage == '' && fullUserDetails){
          let fullUserDetail = JSON.parse(fullUserDetails)
          this.userProfileImage = fullUserDetail?.profileImage != undefined || fullUserDetail?.profileImage == '' ? fullUserDetail?.profileImage : ''; 
          // console.log('HERE',fullUserDetail);
        }
      })
    })
   
  }
  
  isActive(route: string): boolean {
    return this.router.url === route;
  }
 
  logout(){
    localStorage.clear();
    this.authService.isLogin$.next(false);
    this.router.navigate(['/'])
  }
}

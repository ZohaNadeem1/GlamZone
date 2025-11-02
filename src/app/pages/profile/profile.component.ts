import { Component, OnInit } from '@angular/core';;
import { DashboardService } from 'src/app/service/dashboard.firebase.service';
import { Router } from '@angular/router';
import { ProfileFirebaseService } from 'src/app/service/profile.firebase.service';
import { AuthenticationService } from 'src/app/service/authentication.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  userProfileImage : string = ''
  userDetails : any

  constructor(private authService : AuthenticationService,private profileFirebaseService : ProfileFirebaseService, private dashboardService : DashboardService, private router : Router) {
   }


  ngOnInit() { 
        let loginUserId : string | null  = localStorage.getItem('loginUserId')
        this.profileFirebaseService.fetchUserProfile(loginUserId).then(result => {
          result.subscribe((profile : any) => {
            if(profile){
              this.userDetails = profile
            }
          })
        })
        let fullUserDetails = localStorage.getItem('fullUserDetails');

        this.authService.loginProfilePicture$.subscribe(result => {
          this.userProfileImage = result
          if(this.userProfileImage == '' && fullUserDetails){
            let fullUserDetail = JSON.parse(fullUserDetails)
            this.userProfileImage = fullUserDetail?.profileImage != undefined || fullUserDetail?.profileImage == '' ? fullUserDetail?.profileImage : ''; 
            // console.log('HERE',fullUserDetail);
          }
        })
  
        
  }

  logout(){
    localStorage.clear();
    this.authService.isLogin$.next(false);
    this.router.navigate(['/'])
  }

}

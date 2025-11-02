import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-view-profile',
  templateUrl: './view-profile.component.html',
  styleUrls: ['./view-profile.component.css']
})
export class ViewProfileComponent implements OnInit {
  profileInformation ?: any;
  profileNotExists = true
  constructor(private activateRouter : ActivatedRoute ,private route : Router) { }
  

  ngOnInit() {
      const profileInformation = this.activateRouter.snapshot.data['profileData'];
      // profileInformation.then.subscribe((profile : any) => this.profileInformation = profile, (error : any) => {
      if(profileInformation != undefined){

        profileInformation.subscribe((profile : any) => {
          this.profileInformation = profile
          console.log(this.profileInformation)
          if(profile?.isAccountEditable){
              this.profileNotExists = false
            }
        }, (error : any) => {
          console.log('result not found', error)
        })
      }
     
  }

  editProfile(isNew = false){
      this.route.navigate(['profile/edit'])
  }

}

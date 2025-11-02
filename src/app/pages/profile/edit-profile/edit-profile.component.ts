import { provideImageKitLoader } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ProfileFirebaseService } from 'src/app/service/profile.firebase.service';

import { FileUpload } from 'primeng/fileupload';
import { AuthenticationService } from 'src/app/service/authentication.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.css']
})
export class EditProfileComponent implements OnInit {
  
  profileId ?: any ;
  profileExists = false;
  profileInformation ?: any;
  editProfile : FormGroup = new FormGroup({});
  loading : boolean = false;
  loadingProfilePictureBtn : boolean = false;

  @ViewChild(FileUpload, { static: false }) fileUpload ?: FileUpload;
 

  profileImage ?: string;
  
  constructor(private profileFirebaseService : ProfileFirebaseService, private authenticationService : AuthenticationService,private route : ActivatedRoute, private fb : FormBuilder ,private messageService: MessageService) {
    
  }
  
  ngOnInit() {
    let profileInfo : any;
    const profileInformation = this.route.snapshot.data['profileData'] ;
     profileInformation.subscribe((profile : any)=> {
     localStorage.setItem('fullUserDetails', JSON.stringify(profile));
     let fullUserDetails : any = localStorage.getItem('fullUserDetails');
     if(fullUserDetails){
      let fullUserDetail = JSON.parse(fullUserDetails);
      this.authenticationService.loginProfilePicture$.next(fullUserDetail?.profileImage)
     }

      this.profileId = profile?._id
           if(profile?.isAccountEditable){
            this.editProfile = new FormGroup({
                               firstName : new FormControl('', [Validators.required]),
                               lastName : new FormControl('', [Validators.required]),
                               contactNumber : new FormControl('', [Validators.required]),
                               isAccountEditable : new FormControl(false)
                              })
           }
           else {
             profileInfo = profile
             if(profileInfo != undefined){
                this.profileImage = profileInfo.profileImage;
                this.editProfile = new FormGroup({
                                   firstName : new FormControl(profileInfo?.firstName?.toUpperCase(), [Validators.required]),
                                   lastName : new FormControl(profileInfo?.lastName?.toUpperCase(), [Validators.required]),
                                   contactNumber : new FormControl(profileInfo?.contactNumber, [Validators.required])
                                   
                                  })
            }
          }
     })

    
  
    }

    submitProfile(){
      console.log(this.editProfile.value)
      return this.profileFirebaseService.updateUserProfile(this.profileId, this.editProfile.value)
    }

  editProfileInfo() {
      this.submitProfile().then(() => {
          this.loading = true;
          console.log('successfully updated profile');
          setTimeout(() => {
            Swal.fire({
              title: `PERSONAL PROFILE`,
              text: "Successfully personal profile changes done!",
              icon: "success"
            });
            this.loading = false;
          }, 2000);
      }).catch(error => {
          this.loading = false;
          console.log('Something went wrong', error)
      });
  }

  uploadedFiles: any[] = [];

  Path ?: File;
  onFileSelect(event: any): void {
    this.Path = File = event.files[0];
    // Handle your file upload logic here
  }

  editProfilePicture(){
      const picturePath = 'profiles/' + this?.profileId;
      if(this.Path != null || this.Path != undefined) {
        this.profileFirebaseService.updateUserProfilePicture(this.profileId, this.Path, picturePath).then((() => {
          this.loadingProfilePictureBtn = true;
          console.log('Successfully updated profile picture')
          setTimeout(() => {
            this.fileUpload?.clear();
            this.loadingProfilePictureBtn = false;
            Swal.fire({
              title: `PARLOUR PROFILE`,
              text: "Successfully profile picture updated!",
              icon: "success"
            });
          }, 2000);
        })).catch(error => {
          this.fileUpload?.clear();
          this.loadingProfilePictureBtn = false
          console.error(error)
        });
      }
      else{
            console.error('PLEASE SELECT PROFILE')
      }
    
  }

}

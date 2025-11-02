import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FileSelectEvent, FileUpload } from 'primeng/fileupload';
import { Parlour } from 'src/app/model/parlour.model';
import { ParlourFirebaseService } from 'src/app/service/parlour.firebase.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-view-parlour',
  templateUrl: './view-parlour.component.html',
  styleUrls: ['./view-parlour.component.css']
})
export class ViewParlourComponent implements OnInit {

  
  isParlourNotExisting = false
  parlourInformation ?: Parlour;
  uploadedFiles: any;

  @ViewChild(FileUpload, { static: false }) fileUpload ?: FileUpload;
  
  loadingParlourPictureBtn : boolean = false


  constructor(private router : Router, private route : ActivatedRoute, private parlourFirebaseService : ParlourFirebaseService) { }

  ngOnInit() {
      const data = this.route.snapshot.data['userParlour']
      
         data.subscribe((result : any)  =>{
              console.log('result ',result)
               this.parlourInformation = result
               if(result == null){
                this.isParlourNotExisting = true
               }
               if(result?.isParlourActive){
                this.isParlourNotExisting = false
               }
         })
       
         console.log(this.parlourInformation)

      
      // console.log(data.value);
      // data.subscribe((parlour : any )=> {
      //   if(parlour != undefined){
      //       if( parlour != null){
      //         this.parlourInformation = parlour
      //       }
      //       else {
      //         this.isParlourNotExisting = true
      //       }
      //   } 
      //   console.log()
      // })
  }

  editParlour(){
    this.router.navigate(['profile/parlour/edit'])
  }

  files ?: any[] = [];
  maxSize = 1000000;

  onFileSelect(event: any): void {
    // this.files  = event.files;
    Object.keys(event.files).forEach(key => this.files?.push((event.files[key])))
    
  }

  onUpload(event: any): void {
    this.uploadedFiles = [];
    const file = event.files[0];
    console.log('file size',file.size)
    if(file.size <= this.maxSize){
      this.uploadedFiles.push(file);
    }
    else {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please, add image size should be till 1MB. Thanks!"
      });
      return 
    }

    // Handle the uploaded file as needed
   }

  editParlourCoverPicture(){

    let parlourInfo : any
    let parlour = localStorage.getItem('userParlour')

    if(parlour){
      parlourInfo = JSON.parse(parlour)
    }
    else {
      // this.loading = false
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please, add a parlour before adding any service. Thanks!"
      });
      return 
    }

        if(this.files!.length > 0) {
          this.parlourFirebaseService.updateUserParlourCoverPicture(parlourInfo?.id, this.files).then((() => {
            this.loadingParlourPictureBtn = true;
            console.log('Successfully updated profile picture')
            setTimeout(() => {
              this.uploadedFiles = []
              if(this.fileUpload){
                this.fileUpload.clear();
              }
              this.loadingParlourPictureBtn = false;
              Swal.fire({
                title: `PARLOUR PROFILE`,
                text: "Successfully parlour cover picture updated!",
                icon: "success"
              });
            }, 5000);
          })).catch((error : any) => {
            this.loadingParlourPictureBtn = false
            console.error(error)
          });
        }
        else{
              console.error('PLEASE SELECT PROFILE')
        }
  }
}

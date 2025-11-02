import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ParlourFirebaseService } from 'src/app/service/parlour.firebase.service';
import Swal from 'sweetalert2';

interface UploadEvent {
  originalEvent: Event;
  files: File[];
}

@Component({
  selector: 'app-edit-parlour',
  templateUrl: './edit-parlour.component.html',
  styleUrls: ['./edit-parlour.component.css']
})
export class EditParlourComponent implements OnInit {
  
  parlourEditFormGroup : FormGroup = new FormGroup({})
  loading : boolean = false
  parlourId ?: string
  isEditParlour = false
  parlourCategories = [{name : 'Parlour', key: 'parlour', checked:true}, {name : 'Saloon', key: 'saloon'}]
  loadingParlourPictureBtn : boolean = false
  parlourGallaryImages ?: any[] = [];

  selectedCategories  = []
  selectedProfessions : any = []
  selectProfessions : any = []
  selectCategory : any = []
  
  locations: any[] = [
    { id: 1, location: 'Mirpurkhas', select: true, type: 'location' },
    { id: 2, location: 'Hyderabad', select: false, type: 'location' },
    { id: 3, location: 'Karachi', select: false, type: 'location' },
  ]

  professions: any[] = [
    { id: 4, profession: 'Makeup Studio', select: true, type: 'jobProfession' },
    { id: 5, profession: 'Hair Salon', select: false, type: 'jobProfession' },
    { id: 6, profession: 'Nail Salon', select: false, type: 'jobProfession' },
    { id: 7, profession: 'Barbershop', select: false, type: 'jobProfession' },
    { id: 8, profession: 'Massage Saloon', select: false, type: 'jobProfession' }
  ]

  constructor(private parlourFirebaseService : ParlourFirebaseService ,private fb : FormBuilder, private route : ActivatedRoute, private messageService: MessageService) {}


  ngOnInit() {
    const data = this.route.snapshot.data['userParlour']
    data.subscribe((parlour : any )=> {
          if(parlour == null){
            let userId = localStorage.getItem('loginUserId')

            this.parlourEditFormGroup = this.fb.group({
              businessTitle : new FormControl('', [Validators.required]),
              businessSlogan : new FormControl('', [Validators.required]),
              businessContact : new FormControl('', [Validators.required]),
              businessAddress : new FormControl('', [Validators.required]),
             businessDescription : new FormControl('', [Validators.required]),
              userId : new FormControl(userId)
            })
          }
          else {
                this.parlourId = parlour._id

                if(parlour.location){
                  this.locations = this.locations.map(location => {
                    if(parlour.location.includes(location.location)) {
                      location.select = true
                      return location
                    }
                    !parlour.location.includes('Mirpurkhas') ? location.select = false : ''
                    return location
                  })
                }
                
                // this.professions = this.professions.map(profession => {
                //     if(parlour.professions != undefined && parlour.professions.includes(profession.profession)){
                //       profession.select = true
                //       return profession
                //     }
                //     return profession
                // })

                if(parlour.businessCategory){
                  this.professions = this.professions.map(profession => {
                    if(parlour.businessCategory.includes(profession.profession)){
                      profession.select = true
                      return profession
                    }
                    !parlour.businessCategory.includes('Makeup Studio') ? profession.select = false : '' 
                    return profession
                  })
                }

                this.parlourEditFormGroup = this.fb.group({
                  businessTitle : new FormControl(parlour?.businessTitle?.toUpperCase(), [Validators.required]),
                  businessSlogan : new FormControl(parlour?.businessSlogan?.toUpperCase(), [Validators.required]),
                  businessContact : new FormControl(parlour?.businessContact, [Validators.required]),
                  businessAddress : new FormControl(parlour?.businessAddress, [Validators.required]),
                  businessDescription : new FormControl(parlour?.businessDescription, [Validators.required]),
                 
                })
            this.isEditParlour = true
            this.parlourGallaryImages = parlour.gallaryPics    
            }
         })
         
         
  }

  submitParlour(){
    let payload : any;
    let currentLocation = this.locations.filter(location => location.select == true).map(currentLocations => currentLocations.location)
    let currentProfessions = this.professions.filter(profession => profession.select == true).map(profession => profession.profession)
    if(!this.isEditParlour){
      payload = { ... this.parlourEditFormGroup.value, palourCreatedDate:new Date(), isParlourActive: true, location: currentLocation, businessCategory: currentProfessions}
      return this.parlourFirebaseService.createParlour(payload).then(response => {
        console.log('HERE IS ID', response)
        let parlour = { ... payload, id: response}
        if(parlour){
          localStorage.setItem('userParlour', JSON.stringify(parlour))
        }
      })
    }
    console.log('Parlour ID ',this.parlourId)
    payload =  {... this.parlourEditFormGroup.value, location: currentLocation, businessCategory: currentProfessions}
    let parlour = { ... payload, id: this.parlourId}
    if(parlour){
      localStorage.setItem('userParlour', JSON.stringify(parlour))
    }
    return this.parlourFirebaseService.updateParlour(this.parlourId,payload)
  }

  editParlourInfo() {
    this.submitParlour().then(() => {
        this.loading = true;
    
        setTimeout(() => {
          this.loading = false;
          Swal.fire({
            title: `PARLOUR PROFILE`,
            text: "Successfully profile changes done!",
            icon: "success"
          });
        }, 2000);
    }).catch((error : any) => {
        this.loading = false;
        console.log('Something went wrong', error)
    });
}


  load() {
    this.loading = true;
    setTimeout(() => {
      this.loading = false;
    }, 2000);
  }

  uploadedFiles: any[] = [];


  onUpload(event:UploadEvent | any) {
      for(let file of event.files) {
        console.log(file)
          this.uploadedFiles.push(file);
      }
      this.messageService.add({severity: 'info', summary: 'File Uploaded', detail: ''});
  }
  
  files ?: any[] = [];
  onFileSelect(event: any): void {
    // this.files  = event.files;
    Object.keys(event.files).forEach(key => this.files?.push((event.files[key])))
    
  }

  editParlourPictures(){

    let parlourInfo : any
    let parlour = localStorage.getItem('userParlour')

    if(parlour){
      parlourInfo = JSON.parse(parlour)
    }
    else {
      this.loading = false
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please, add a parlour before adding any service. Thanks!"
      });
      return 
    }

        if(this.files!.length > 0) {
          this.parlourFirebaseService.updateUserParlourPictures(this.parlourId, this.files).then((() => {
            this.loadingParlourPictureBtn = true;
            console.log('Successfully updated profile picture')
            setTimeout(() => {
              this.loadingParlourPictureBtn = false;
              Swal.fire({
                title: `PARLOUR PROFILE`,
                text: "Successfully parlour pictures updated!",
                icon: "success"
              });
            }, 2000);
          })).catch((error : any) => {
            this.loadingParlourPictureBtn = false
            console.error(error)
          });
        }
        else{
              console.error('PLEASE SELECT PROFILE')
        }
  }

  choices(event : any) {
    const id = event.target.value
    const isChecked = event.target.checked

    this.locations = this.locations.map(location => {
            if(location.id == id) {
              location.select = isChecked
              return location
            }
            return location
    })

    this.professions = this.professions.map(profession => {
      if(profession.id == id) {
        profession.select = isChecked
        return profession
      }
      return profession
    })

    this.selectProfessions = this.professions.filter(profession => profession.select == false).map(profession => profession)
    this.selectCategory = this.locations.filter(location => location.select == false).map(location => location)
    
    // if(this.selectProfessions.length == 5){
    //   this.parlourEditFormGroup.setErrors({ selectProfession : true})
    // }
    // else if(this.selectCategory.length == 3){
    //   this.parlourEditFormGroup.setErrors({ selectProfession : true})
    // }
    // else {
    //   this.parlourEditFormGroup.setErrors(null)
    // }
    console.log(this.locations, this.professions)
  }

}

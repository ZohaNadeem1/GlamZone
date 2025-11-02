import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { FileUpload } from 'primeng/fileupload';
import { OfferedService } from 'src/app/service/offered.services.firebase.service';
import { ParlourFirebaseService } from 'src/app/service/parlour.firebase.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-service',
  templateUrl: './add-service.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./add-service.component.css']
})
export class AddServiceComponent implements OnInit {

  @ViewChild('files') files ?: FileUpload
  @Input() visible: boolean = false;

  uploadedFiles: any[] = [];
  loading: boolean = false;
  defaultParlour: boolean = true;

  selectOneCategory = false
  selectOnePicture  = false
  selectProfessions ?: any[] 
  
  addServiceForm: FormGroup = new FormGroup({});

  professions: any[] = [
    { id: 1, profession: 'Makeup Studio', select: true, type: 'serviceCategory' },
    { id: 2, profession: 'Hair Salon', select: false, type: 'serviceCategory' },
    { id: 3, profession: 'Nail Salon', select: false, type: 'serviceCategory' },
    { id: 4, profession: 'Mans Saloon', select: false, type: 'serviceCategory' },
    { id: 5, profession: 'Massage Saloon', select: false, type: 'serviceCategory' },
    { id: 6, profession: 'Mehndi Designer', select: false, type: 'serviceCategory' }
  ]

  constructor(private parlourService : ParlourFirebaseService ,private offeredServiceFirebaseService: OfferedService, private fb: FormBuilder, private messageService: MessageService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.addServiceForm = this.fb.group({
      title: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      price: new FormControl('', [Validators.required, Validators.min(0)]),
      serviceStartDate: new FormControl(new Date(), [Validators.required]),
    })
  

  }

  serviceImages: File[] = []
  onUpload(event: | any) {
    Object.keys(event.files).forEach(key => this.serviceImages.push(event.files[key]))
  }

  submitService() {
    return this.addServiceForm.value
  }

  clearPictures(){
      this.uploadedFiles = []
       this.serviceImages = []
       this.selectOnePicture = true
       setTimeout(() => {
           this.selectOnePicture = false
       }, 5000)
  }

  addService() {
    if(this.serviceImages.length == 0){
      this.serviceImages = []
       this.selectOnePicture = true
       setTimeout(() => {
           this.selectOnePicture = false
       }, 2000)
     return
    }

    if(this.selectProfessions?.length == 0){
      this.addServiceForm.setErrors({ selectProfession : true})
      this.selectOneCategory = true
      return
    }
    
    this.loading = true;
    let parlourInfo : any
    let parlour = localStorage.getItem('userParlour')

    if(parlour){
      parlourInfo = JSON.parse(parlour)
    }
    else {
      this.clear()
      this.clearPictures()
      this.files?.clear()
      this.selectOnePicture = false
      this.loading = false
      this.visible = !this.visible;

      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please, add a parlour before adding any service. Thanks!"
      });
      return 
    }
    
    let selectdCategory = this.professions.filter(profession => profession.select == true).map(profession => profession.profession)
    let payload = { ... this.addServiceForm.value, parlourId : parlourInfo?.id, parlourTitle : parlourInfo?.businessTitle, location: parlourInfo?.location  ,  serviceCategory : selectdCategory, isServiceActive : true}
    this.offeredServiceFirebaseService.addServiceByParlour(payload, this.serviceImages).then(() => {
          console.log('SUCCESSUFLLY SERVICE ADDED')
          let serviceTitle = this.addServiceForm.get('title')?.value;
          this.clear()
          this.clearPictures()
          this.files?.clear()
          this.selectOnePicture = false
          this.loading = false
          this.visible = !this.visible;
          Swal.fire({
            title: `SERVICE ${serviceTitle} Added!`,
            text: "Successfully added a new service!",
            icon: "success"
          });
    })
    
  }

  reset(){
    this.addServiceForm.reset()
  }

  toogleDialog() {
    this.visible = !this.visible;
    this.cdr.detectChanges();
  }

  clear() {
    this.uploadedFiles = []
    this.addServiceForm.reset()
    this.addServiceForm.get('title')?.clearValidators()
    this.addServiceForm.get('title')?.updateValueAndValidity()
    this.addServiceForm.get('description')?.clearValidators()
    this.addServiceForm.get('description')?.updateValueAndValidity()
    this.addServiceForm.get('price')?.clearValidators()
    this.addServiceForm.get('price')?.updateValueAndValidity()
    this.addServiceForm.get('serviceStartDate')?.clearValidators()
    this.addServiceForm.get('serviceStartDate')?.updateValueAndValidity()
    this.addServiceForm = this.fb.group({
      title: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      price: new FormControl('', [Validators.required, Validators.min(0)]),
      serviceStartDate: new FormControl(new Date(), [Validators.required]),
    })
  }

  choices(event : any) {
    const id = event.target.value
    const isChecked = event.target.checked


    this.professions = this.professions.map(profession => {
      if(profession.id == id) {
        profession.select = isChecked
        return profession
      }
      return profession
    })

    this.selectProfessions = this.professions.filter(profession => profession.select == true).map(profession => profession)
    
    if(this.selectProfessions.length == 0){
      this.addServiceForm.setErrors({ selectProfession : true})
      this.selectOneCategory = true
    }
    else {
      this.addServiceForm.setErrors(null)
      this.selectOneCategory = false
    }

  }


}

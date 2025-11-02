import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { BehaviorSubject } from 'rxjs';
import { OfferedService } from 'src/app/service/offered.services.firebase.service';
import { ParlourFirebaseService } from 'src/app/service/parlour.firebase.service';

@Component({
  selector: 'app-update-service',
  templateUrl: './update-service.component.html',
  styleUrls: ['./update-service.component.css']
})
export class UpdateServiceComponent implements OnInit {
  
  data$ = new BehaviorSubject(null)
  serviceId : string = '';
  selectedValues = [true]
  @Input() visible: boolean = false;
  

  uploadedFiles: any[] = [];
  loading: boolean = false;
  serviceImages = []

  professions: any[] = [
    { id: 1, profession: 'Makeup Studio', select: true, type: 'serviceCategory' },
    { id: 2, profession: 'Hair Salon', select: false, type: 'serviceCategory' },
    { id: 3, profession: 'Nail Salon', select: false, type: 'serviceCategory' },
    { id: 4, profession: 'Barbershop', select: false, type: 'serviceCategory' },
    { id: 5, profession: 'Massage Saloon', select: false, type: 'serviceCategory' }
  ]

  selectProfessions : any[] = []
  selectOneCategory : boolean = false


  editServiceForm: FormGroup = new FormGroup({});

  constructor(private parlourService : ParlourFirebaseService,private offeredServiceFirebaseService: OfferedService, private fb: FormBuilder, private messageService: MessageService) { }

  ngOnInit() {
    this.data$.subscribe((response : any) => {
        this.editServiceForm = this.fb.group({
        title: new FormControl(response?.title, [Validators.required]),
        description: new FormControl(response?.description, [Validators.required]),
        price: new FormControl(response?.price, [Validators.required])
      })
      this.serviceImages = response?.servicePicture
    })
    
  }

  servicePictures: File[] = []
  onUpload(event: | any) {

    Object.keys(event.files).forEach(key => this.servicePictures.push(event.files[key]))

  }

  submitService() {
    return this.editServiceForm.value
  }

  async updateService() {
    if(this.selectOneCategory){
      this.editServiceForm.setErrors({ selectProfession : true})
      this.selectOneCategory = true
      return
    }
    this.loading = true;
    const parlourId = await this.parlourService.fetchUserParlourID(localStorage.getItem('loginUserId'))
    let selectdCategory = this.professions.filter(profession => profession.select == true).map(profession => profession.profession)
    console.log(parlourId)
    let payload = {... this.editServiceForm.value, parlourId: parlourId, serviceCategory : selectdCategory }
    this.offeredServiceFirebaseService.updateService(this.serviceId, payload).then(() =>{

      console.log('Service updated successfully')
      this.loading = false
    })
  }

  reset() {
    this.editServiceForm.reset()
  }

  toogleDialog(event : any) {
    this.visible = !this.visible;
    this.serviceId = event._id
    this.offeredServiceFirebaseService.getServicesById(event._id).then((services) => {
      services.subscribe((service : any) => {
        this.data$.next(service)
      })
    })
  }

  clear() {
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
      this.editServiceForm.setErrors({ selectProfession : true})
      this.selectOneCategory = true
    }
    else {
      this.editServiceForm.setErrors(null)
      this.selectOneCategory = false
    }

  }

}

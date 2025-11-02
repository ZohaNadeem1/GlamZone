import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { JobFirebaseService } from 'src/app/service/job.firebase.service';
import { ParlourFirebaseService } from 'src/app/service/parlour.firebase.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-job',
  templateUrl: './add-job.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./add-job.component.css']
})
export class AddJobComponent implements OnInit {

  addJobForm : FormGroup = new FormGroup({})

  @Input() visible: boolean = false;
  loading: boolean = false;
  
  educationRequirement ?: string 

// professions: any[] = [
//     { id: 1, profession: 'Makeup Studio', select: true, type: 'serviceCategory' },
//     { id: 2, profession: 'Hair Salon', select: false, type: 'serviceCategory' },
//     { id: 3, profession: 'Nail Salon', select: false, type: 'serviceCategory' },
//     { id: 4, profession: 'Barbershop', select: false, type: 'serviceCategory' },
//     { id: 5, profession: 'Massage Saloon', select: false, type: 'serviceCategory' }
//   ]

  professions: any[] = [{id : 1, profession :  'Makeup Artist', select : false, type : 'jobProfession'},
              {id : 2, profession :  'Hair Stylist', select : false, type : 'jobProfession'},
              {id : 3, profession :  'Nail Artist', select : false, type : 'jobProfession'},
              {id : 4, profession :  'Beauty Consultant', select : false, type : 'jobProfession'},
              {id : 5, profession :  'Salon Manager', select : false, type : 'jobProfession'}]

  jobTypes : any[] = [
    { id: 6, jobType: 'Full Time', select: true, type: 'jobType' },
    { id: 7, jobType: 'Part Time', select: false, type: 'jobType' }
  ]


  selectProfessions : any = []
  selectOneCategory = false

  selectType : any = []
  selectOneType = false


  constructor(private jobFirebaseService : JobFirebaseService, private parlourService : ParlourFirebaseService,private fb : FormBuilder ,private messageService: MessageService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
      this.addJobForm = this.fb.group({
           jobTitle : new FormControl('', [Validators.required]),
           jobDescription : new FormControl('',  [Validators.required]),
           jobSalary : new FormControl('', [Validators.required]),
           jobQualification : new FormControl('', [Validators.required]),
           jobCreationDate : new FormControl(new Date()),
           jobValidTill : new FormControl('',[Validators.required]),
           isJobActive : new FormControl(true)
      })
  }



  async addJob() {
    this.loading = true;

    let parlourInfo : any
    let parlour = localStorage.getItem('userParlour')
    
    if(parlour){
      parlourInfo = JSON.parse(parlour)
    }
    else {
      this.visible = !this.visible;
      this.loading = false
      this.clear();
      this.addJobForm.reset();

      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please, add a parlour before adding any job. Thanks!"
      });
      return 
    }

   // const parlourId = await this.parlourService.fetchUserParlourID(localStorage.getItem('loginUserId'))
    let   professions = this.selectProfessions.map((profession : any) => profession.profession)
    let   jobTypes = this.selectType.map((type : any) => type.jobType)
  
   
    if(professions.length  == 0){
         this.selectOneCategory = true
         return
    }

    if(jobTypes.length  == 0){
      this.selectOneType = true
      return
    }

    let   payload = { ... this.addJobForm.value, jobTypes : jobTypes, jobProfessions: professions , parlourId : parlourInfo?.id, isJobActive : true}
    this.jobFirebaseService.createJob(payload).then(()  => {
      setTimeout(() => {
        this.loading = false
        this.clear();
        Swal.fire({
          title: `${this.addJobForm?.get('jobTitle')?.value.toUpperCase()}`,
          text: "You successfully added!",
          icon: "success"
        });
      }, 5000)
      console.log('successfully job added');
    })
    .catch(error => {
      this.loading = false;
    })
  }

  toogleDialog() {
    this.visible = !this.visible;
    this.cdr.detectChanges();
  }

  clear() {
    this.visible = false;

    this.addJobForm.reset()
    this.addJobForm.get('jobTitle')?.clearValidators()
    this.addJobForm.get('jobTitle')?.updateValueAndValidity()
    this.addJobForm.get('jobSalary')?.clearValidators()
    this.addJobForm.get('jobSalary')?.updateValueAndValidity()
    this.addJobForm.get('jobCreationDate')?.clearValidators()
    this.addJobForm.get('jobCreationDate')?.updateValueAndValidity()
    this.addJobForm.get('jobValidTill')?.clearValidators()
    this.addJobForm.get('jobValidTill')?.updateValueAndValidity()
    this.addJobForm.get('isJobActive')?.clearValidators()
    this.addJobForm.get('isJobActive')?.updateValueAndValidity()
   
    this.addJobForm = this.fb.group({
      jobTitle : new FormControl('', [Validators.required]),
      jobDescription : new FormControl('',  [Validators.required]),
      jobSalary : new FormControl('', [Validators.required]),
      jobQualification : new FormControl('', [Validators.required]),
      jobCreationDate : new FormControl(new Date()),
      jobValidTill : new FormControl('',[Validators.required]),
      parlourId : new FormControl('123'),
      isJobActive : new FormControl(true)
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

    this.jobTypes = this.jobTypes.map(jobType => {
      if(jobType.id == id) {
        jobType.select = isChecked
        return jobType
      }
      return jobType
    })

    this.selectProfessions = this.professions.filter(profession => profession.select == true).map(profession => profession)
    this.selectType = this.jobTypes.filter(jobType => jobType.select == true).map(jobType  => jobType)
    
    if(this.selectProfessions.length == 0 || this.selectType.length == 0){
      this.addJobForm.setErrors({ hasError : true})
      if(this.selectProfessions.length == 0){
        this.selectOneCategory = true
      }
      if(this.selectType.length == 0){
        this.selectOneType = true
      }
    }
    else {
      this.addJobForm.setErrors(null)
      // this.selectOneCategory = false
      if(this.selectProfessions.length != 0){
        this.selectOneCategory = false
      }
      if(this.selectType.length != 0){
        this.selectOneType = false
      }
    }

    // if(this.selectType.length == 0){
    //   this.addJobForm.setErrors({ selectType : true})
    //   this.selectOneType = true
    // }
    // else {
    //   this.addJobForm.setErrors(null)
    //   this.selectOneType = false
    // }

  }

}

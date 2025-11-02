import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { ConfirmationComponent } from '../confirmation/confirmation.component';
import { ActivatedRoute } from '@angular/router';
import { AddServiceComponent } from '../add-service/add-service.component';
import { AddJobComponent } from '../add-job/add-job.component';
import { ProfileFirebaseService } from 'src/app/service/profile.firebase.service';
import { Table } from 'primeng/table';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent implements OnInit{

  data: any[]  = [];
  userDetails : any
  sizes ?: { name: string; class: string; }[];

  @Input() viewType ?: string;
  @Input() columns ?: {name: string, style: string}[];

  @Output() viewRecord = new EventEmitter();
  @Output() updateRecord = new EventEmitter();
  @Output() deleteRecord = new EventEmitter();

  @ViewChild(AddServiceComponent) addServiceComponent ?: AddServiceComponent;
  @ViewChild(AddJobComponent) addJobComponent ?: AddJobComponent;
  @ViewChild('dataTable') dataTable ?: Table;


  first = 0;
  rows = 10;

  constructor(private profileFirebaseService : ProfileFirebaseService, private route : ActivatedRoute) { 
    this.data = []
  }

  ngOnInit() {
      this.sizes = [
        { name: 'Small', class: 'p-datatable-sm' },
        { name: 'Normal', class: '' },
        { name: 'Large',  class: 'p-datatable-lg' }
    ];
    
    if(this.viewType == 'jobs'){
      const results = this.route.snapshot.data['parlourJobs'];
      this.data = []
      results.subscribe((response : any) => {
        console.log('result from table', response)
        response.isJobActive = response?.isJobActive === true ? 'ACTIVE': 'FALSE';
        this.data.push({...response});
      });  
    }

    if(this.viewType == 'services'){
      
      let result = this.route.snapshot.data['profileService'];
    
      if(result?.errorCode == 404){
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "We did not find any parlour so add it before working with services. Thanks!"
        });
      }
      else {
        this.data = result;
      }

  
      // this.data = []
      // results.subscribe((result : any) => {
      // if(result){
      //   result = {... result, isServiceActive:  result?.isServiceActive === true ? 'ACTIVE': 'FALSE'};
      //   if(result?.type == 'modified'){
      //     let index = this.data.findIndex(data => data._id == result._id)
      //     this.data.splice(index, 1, result)
      //   }
      //   else if (result?.type == 'removed'){
      //     let index = this.data.findIndex(data => data._id == result._id)
      //     this.data.splice(index, 1)
      //   }
      //   else {
      //     this.data.unshift({... result})
      //   }
      // }
      // })
    }

    let loginUserId : string | null  = localStorage.getItem('loginUserId')
    this.profileFirebaseService.fetchUserProfile(loginUserId).then(result => {
          result.subscribe((profile : any) => {
            if(profile){
              this.userDetails = profile
              console.log(this.userDetails)
            }
          })
    })
  }

  next() {
      this.first = this.first + this.rows;
  }

  prev() {
      this.first = this.first - this.rows;
  }

  reset() {
      this.first = 0;
  }

  pageChange(event : any) {
      this.first = event.first;
      this.rows = event.rows;
  }

  isLastPage(): boolean {
      return this.data ? this.first === this.data.length - this.rows : true;
  }

  isFirstPage(): boolean {
      return this.data ? this.first === 0 : true;
  }


  viewCurrentRecords(record : any){
       this.viewRecord.emit(record);
  }

  updateCurrentRecords(record : any){
    this.updateRecord.emit(record);
  }
  
  deleteCurrentRecords(record : any){
    this.deleteRecord.emit(record);
  }
  

  showAddServiceDialog() {
    this.dataTable?.reset();
    this.addServiceComponent?.toogleDialog();
  }

  showJobDialog() {
    this.addJobComponent?.toogleDialog();
   }

}

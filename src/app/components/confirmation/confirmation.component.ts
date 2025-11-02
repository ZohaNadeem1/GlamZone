import { Component, OnInit } from '@angular/core';
import { ConfirmEventType, ConfirmationService, MessageService } from 'primeng/api';
import { JobFirebaseService } from 'src/app/service/job.firebase.service';
import { OfferedService } from 'src/app/service/offered.services.firebase.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.css']
})
export class ConfirmationComponent implements OnInit {
 
  constructor(private jobFirebaseService: JobFirebaseService ,private offeredService : OfferedService,private confirmationService: ConfirmationService, private messageService: MessageService) {}


  ngOnInit() {
  }

 public confirm(data : any) {

    this.confirmationService.confirm({
      message: `Do you want to delete ${data?.title?.toUpperCase()} this record?`,
      header: 'Delete Confirmation',
      icon: 'pi pi-info-circle',
      accept: () => {
        this.offeredService.updateServiceStatus({ isServiceActive : false },data._id).then( () => {
          Swal.fire({
            title: `${data?.title?.toUpperCase()}`,
            text: "You successfully deleted!",
            icon: "success"
          });
          // this.messageService.add({ severity: 'info', summary: 'Confirmed', detail: 'Record deleted' });
        })
        },
      reject: (type : ConfirmEventType) => {
        switch (type) {
          case ConfirmEventType.REJECT:
            this.messageService.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected' });
                break;
            case ConfirmEventType.CANCEL:
              this.messageService.add({ severity: 'warn', summary: 'Cancelled', detail: 'You have cancelled' });
              break;
            }
          }
        });

  }

  public jobStatusDeactiveConfirm(data : any) {
       console.log('jobs data',data)
      this.confirmationService.confirm({
        message: `Do you want to delete ${data?.jobTitle?.toUpperCase()} this record?`,
        header: 'Delete Confirmation',
        icon: 'pi pi-info-circle',
        accept: () => {
          this.jobFirebaseService.updateJobStatus({isJobActive : false},data._id).then( () => { 
            Swal.fire({
              title: `${data?.jobTitle?.toUpperCase()}`,
              text: "You successfully deleted!",
              icon: "success"
            });
            // this.messageService.add({ severity: 'info', summary: 'Confirmed', detail: 'Record deleted' });
          })
        },
        reject: (type : ConfirmEventType) => {
          switch (type) {
            case ConfirmEventType.REJECT:
              this.messageService.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected' });
                  break;
              case ConfirmEventType.CANCEL:
                this.messageService.add({ severity: 'warn', summary: 'Cancelled', detail: 'You have cancelled' });
                break;
              }
            }
          });
        
     
    }

}

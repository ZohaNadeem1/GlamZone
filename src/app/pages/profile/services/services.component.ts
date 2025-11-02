import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ConfirmationComponent } from 'src/app/components/confirmation/confirmation.component';
import { DialogBoxComponent } from 'src/app/components/dialog-box/dialog-box.component';
import { UpdateServiceComponent } from 'src/app/components/update-service/update-service.component';
import { SharedService } from 'src/app/shared/Shared.service';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent implements OnInit {

    @ViewChild(ConfirmationComponent) confirmationComponent ?: ConfirmationComponent;
    @ViewChild(DialogBoxComponent) dialogBoxComponent ?: DialogBoxComponent;
    @ViewChild(UpdateServiceComponent) updateServiceComponent ?: UpdateServiceComponent;

    viewDetail ?: boolean = false;

    jobsTable = [{
      name: 'Service Title',
      style: 'width:25%'
    },
    {
      name: 'Creation Date',
      style: 'width:18%; text-align:center'
    },
    {
      name: 'Bookings',
      style: 'width:15%; text-align:center'
    },
    {
      name: 'Status',
      style: 'width:13%; text-align:center'
    },
    {
      name: 'Action',
      style: 'width:55%;text-align:center'
    }
    ];

    constructor(private route : ActivatedRoute,private shareService : SharedService){
     }

    ngOnInit(): void {
      this.route.snapshot.data['profileService']
       
    }

    viewCurrentRecord(event: any) {
      this.viewDetail = true;
      console.log('event data',event);
      this.dialogBoxComponent?.toogleDialog('Service Details', false, event, 'service');
    }

    deleteCurrentRecord(event: any) {
      this.confirmationComponent?.confirm(event);
    }

    updateCurrentRecord(event: any) {
      this.updateServiceComponent?.toogleDialog(event);
      console.log('HERE ', event);
    }


    
}

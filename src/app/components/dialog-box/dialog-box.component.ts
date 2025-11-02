import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MenuItem, MessageService } from 'primeng/api';
import { SharedService } from 'src/app/shared/Shared.service';

@Component({
  selector: 'app-dialog-box',
  templateUrl: './dialog-box.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./dialog-box.component.css']
})
export class DialogBoxComponent implements OnInit {
reset() {
}

  data: any;
  view?: string;
  educationRequirement?: string;
  @Input() viewDetails?: boolean;

  updateServiceForm : FormGroup = new FormGroup({})


  visible = false;
  loading: boolean = false;
  title?: string;

  isJobUpdate: boolean = false;

  constructor(private fb : FormBuilder,private cdr: ChangeDetectorRef, private messageService: MessageService) {
  }

  ngOnInit() {
      
  }
  save(severity: string) {
    this.messageService.add({ severity: severity, summary: 'Success', detail: 'Data Saved' });
  }

  toogleDialog(title: string, isJobUpdate: boolean, data: any, view: string) {
    this.visible = !this.visible;
    this.title = title;
    this.isJobUpdate = isJobUpdate;
    this.data = data
    this.view = view
    this.cdr.detectChanges();
  }

  load() {
    this.loading = true;

    setTimeout(() => {
      this.loading = false
    }, 2000);
  }


}

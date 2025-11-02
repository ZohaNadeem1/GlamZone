import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileComponent } from './profile.component';
import { ProfileRoutingModule } from './profile.routing.module';
import { ProfileSideComponent } from 'src/app/components/profile-side/profile-side.component';
import { PanelMenuModule } from 'primeng/panelmenu';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { JobsComponent } from './jobs/jobs.component';
import { TableComponent } from 'src/app/components/table/table.component';
import { ServicesComponent } from './services/services.component';
import { DialogModule } from 'primeng/dialog';
import { DialogBoxComponent } from 'src/app/components/dialog-box/dialog-box.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ProfileInfoComponent } from './profile-info/profile-info.component';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { ChartModule } from 'primeng/chart';
import { DashboardPieChartComponent } from 'src/app/components/dashboard-pie-chart/dashboard-pie-chart.component';
import { DashboardMultiAxisComponent } from 'src/app/components/dashboard-multi-axis/dashboard-multi-axis.component';
import { DashboardPolarComponent } from 'src/app/components/dashboard-polar/dashboard-polar.component';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationComponent } from 'src/app/components/confirmation/confirmation.component';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ParloursModule } from '../parlours/parlours.module';
import { TagModule } from 'primeng/tag';
import { JobsResolver } from 'src/app/resolver/jobs.resolver';
import { AddServiceComponent } from 'src/app/components/add-service/add-service.component';
import { InputNumberModule } from 'primeng/inputnumber';
import { CheckboxModule } from 'primeng/checkbox';
import { FileUploadModule } from 'primeng/fileupload';
import { CalendarModule } from 'primeng/calendar';
import { AddJobComponent } from 'src/app/components/add-job/add-job.component';
import { ViewProfileComponent } from './view-profile/view-profile.component';
import { EditProfileComponent } from './edit-profile/edit-profile.component';
import { EditParlourComponent } from './edit-parlour/edit-parlour.component';
import { ViewParlourComponent } from './view-parlour/view-parlour.component';
import { ImageModule } from 'primeng/image';
import { BookingsComponent } from './bookings/bookings.component';
import { BookingDialogComponent } from 'src/app/components/booking-dialog/booking-dialog.component';
import { BookingDeleteConfirmationComponent } from 'src/app/components/booking-delete-confirmation/booking-delete-confirmation.component';
import { RadioButtonModule } from 'primeng/radiobutton';
import { ProfileResolver } from 'src/app/resolver/profile.resolver';
import { UserParlourServicesResolver } from 'src/app/resolver/user.parlour.services.resolver';
import { UpdateServiceComponent } from 'src/app/components/update-service/update-service.component';
import { ProfileJobsResolver } from 'src/app/resolver/profile.job.resolver';
import { JobsTableComponent } from 'src/app/components/jobs-table/jobs-table.component';
import { JobDetailsPopUpComponent } from 'src/app/components/job-details-pop-up/job-details-pop-up.component';
import { UpdateJobComponent } from 'src/app/components/update-job/update-job.component';
import { BookingsResolver } from 'src/app/resolver/bookings.resolver';
import { FeedsComponent } from './feeds/feeds.component';
import { NgApexchartsModule } from 'ng-apexcharts';

@NgModule({
  imports: [
    CommonModule,
    ProfileRoutingModule,
    PanelMenuModule,
    TableModule,
    ButtonModule,
    DialogModule,
    FormsModule,
    ReactiveFormsModule,
    AvatarModule,
    AvatarGroupModule,
    ChartModule,
    ToastModule,
    InputNumberModule,
    ConfirmDialogModule,
    ParloursModule,
    TagModule,
    CalendarModule,
    CheckboxModule,
    FileUploadModule,
    ImageModule,
    ReactiveFormsModule,
    RadioButtonModule,
    ReactiveFormsModule,
    FormsModule,
    NgApexchartsModule
  ],
  declarations: [ProfileComponent,ProfileInfoComponent, UpdateServiceComponent, ProfileSideComponent, ServicesComponent, ViewProfileComponent,UpdateServiceComponent, FeedsComponent,
                 UpdateJobComponent, JobDetailsPopUpComponent,JobsTableComponent,BookingDeleteConfirmationComponent,BookingsComponent,ViewParlourComponent,EditParlourComponent,EditProfileComponent,JobsComponent, TableComponent, DialogBoxComponent, DashboardPieChartComponent, DashboardMultiAxisComponent,
                 BookingDialogComponent,DashboardPolarComponent, ConfirmationComponent, AddJobComponent, AddServiceComponent],
  providers:    [ConfirmationService, MessageService, BookingsResolver , JobsResolver, ProfileResolver, ProfileJobsResolver,  UserParlourServicesResolver]
})
export class ProfileModule { }

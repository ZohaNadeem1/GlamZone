import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServicesComponent } from './services.component';
import { ServicesFilterComponent } from 'src/app/components/services-filter/services-filter.component';
import { ServiceRoutingModule } from './services-routing.module';
import { SliderModule } from 'primeng/slider';
import { ServiceCardComponent } from './service-card/service-card.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PopUpComponent } from 'src/app/components/pop-up/pop-up.component';
import { ParloursModule } from '../parlours/parlours.module';
import { ButtonModule } from 'primeng/button';

@NgModule({
  imports: [
    CommonModule,
    SliderModule,
    FormsModule,
    ServiceRoutingModule,
    ButtonModule,
    ParloursModule,
  ],
  exports : [
    // ServiceCardComponent
  ],
  declarations: [ServicesComponent, ServicesFilterComponent, ServiceCardComponent]
})
export class ServicesModule { }

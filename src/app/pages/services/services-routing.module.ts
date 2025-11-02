import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ServicesComponent } from './services.component';
import { OfferedServicesResolver } from 'src/app/resolver/offered.services.resolver';

const routes: Routes = [
                          {
                            path: '',
                            component: ServicesComponent,
                            resolve: {
                                 services : OfferedServicesResolver
                            }
                          },
                         
                       ];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ServiceRoutingModule { }

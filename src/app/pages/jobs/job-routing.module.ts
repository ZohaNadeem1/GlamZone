import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JobsComponent } from './jobs.component';
import { JobsResolver } from 'src/app/resolver/jobs.resolver';

const routes: Routes = [
      {
        path: '',
        component: JobsComponent,
        resolve : {
          jobs : JobsResolver
        }
      }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class JobRoutingModule { }

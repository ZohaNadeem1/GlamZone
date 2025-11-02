import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home/home.component';
import { ErrorComponent } from './pages/error/error.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { AuthenticationGuardService } from './guard/AuthenticationGuardService';
import { MyBookingsComponent } from './pages/my-bookings/my-bookings.component';
const routes: Routes = [
        {
          path: '',
          component: HomeComponent
        },
        {
          path: 'jobs',
          loadChildren: () => import('./pages/jobs/jobs.module').then(m => m.JobsModule)
        },
       
        {
          path: 'parlours',
          loadChildren: () => import('./pages/parlours/parlours.module').then(m => m.ParloursModule)
        },
        

        {
          path: 'authentication',
          loadChildren: () => import('./authentication/Authentication.module').then(m => m.AuthenticationModule)
        },
       
        {
          path: 'profile',
          loadChildren: () => import('./pages/profile/profile.module').then(m => m.ProfileModule),
          canLoad : [AuthenticationGuardService]
        },
        {
          path: 'services',
          loadChildren: () => import('./pages/services/services.module').then(m => m.ServicesModule)
        },
        {
          path: 'contact',
          component: ContactComponent
        },
        {
          path: 'about-us',
          component: AboutUsComponent
        },
        {
          path: 'my-bookings',
          component: MyBookingsComponent
        },
        {
          path: '**',
          component: ErrorComponent,
          pathMatch:'full'
        }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileComponent } from './profile.component';
import { RouterModule, Routes } from '@angular/router';
import { JobsComponent } from './jobs/jobs.component';
import { ServicesComponent } from './services/services.component';
import { ProfileInfoComponent } from './profile-info/profile-info.component';
import { JobsResolver } from 'src/app/resolver/jobs.resolver';
import { ViewProfileComponent } from './view-profile/view-profile.component';
import { EditProfileComponent } from './edit-profile/edit-profile.component';
import { EditParlourComponent } from './edit-parlour/edit-parlour.component';
import { ViewParlourComponent } from './view-parlour/view-parlour.component';
import { BookingsComponent } from './bookings/bookings.component';
import { ProfileResolver } from 'src/app/resolver/profile.resolver';
import { UserParlourResolver } from 'src/app/resolver/user.parlour.resolver';
import { UserParlourServicesResolver } from 'src/app/resolver/user.parlour.services.resolver';
import { ProfileJobsResolver } from 'src/app/resolver/profile.job.resolver';
import { BookingsResolver } from 'src/app/resolver/bookings.resolver';
import { FeedsComponent } from './feeds/feeds.component';
import { FeedsResolver } from 'src/app/resolver/feeds.resolver';


const routes: Routes = [
            {
              path: '',
              component: ProfileComponent,
              children: [
                      {
                        path: '',
                        component: ProfileInfoComponent
                      },
                    {
                      path: 'view',
                      component: ViewProfileComponent,
                      resolve: {
                           profileData : ProfileResolver
                      }
                    },
                    {
                      path: 'edit',
                      component: EditProfileComponent,
                      resolve : {
                           profileData : ProfileResolver
                      }
                    },
                    {
                      path: 'jobs',
                      component: JobsComponent,
                      resolve: {
                           parlourJobs : ProfileJobsResolver
                      }
                    },
                    {
                      path: 'view/parlour',
                      component: ViewParlourComponent,
                      resolve : {
                           userParlour : UserParlourResolver
                      }
                    },
                    {
                      path: 'services',
                      component: ServicesComponent,
                      resolve : {
                        profileService : UserParlourServicesResolver
                      }
                    },
                    {
                      path: 'parlour/edit',
                      component: EditParlourComponent,
                      resolve : {
                        userParlour : UserParlourResolver
                      }
                    },
                    {
                            path: 'bookings',
                            component: BookingsComponent,
                            resolve : {
                              bookings : BookingsResolver 
                            }
                    },
                    {
                      path: 'feeds',
                      component: FeedsComponent,
                      resolve : {
                        feeds : FeedsResolver 
                      }
              }
              ],
              resolve: {
                
              }
            }
];


@NgModule({
imports: [RouterModule.forChild(routes)],
exports: [RouterModule]
})
export class ProfileRoutingModule { }

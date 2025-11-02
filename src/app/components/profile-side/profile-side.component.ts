import { Component, OnInit, ViewChild } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { AddJobComponent } from '../add-job/add-job.component';
import { AddServiceComponent } from '../add-service/add-service.component';
import { Router } from '@angular/router';


@Component({
    selector: 'app-profile-side',
    templateUrl: './profile-side.component.html',
    styleUrls: ['./profile-side.component.css']
})
export class ProfileSideComponent implements OnInit {
    userDetails : any;
    items?: MenuItem[];

    @ViewChild(AddJobComponent) addJobComponent?: AddJobComponent;
    @ViewChild(AddServiceComponent) addServiceComponent?: AddServiceComponent;

    constructor(private router: Router) { }

    ngOnInit() {
        const profile: any = localStorage.getItem('userDetails');
        this.items = [
            {
                label: 'Dashboard',
                icon: 'pi pi-fw pi-box',
                routerLink: ['/profile']
            },
            {
                label: 'Profile',
                icon: 'pi pi-fw pi-user',
                items: [

                    {
                        label: 'View Profile',
                        icon: 'pi pi-fw pi-user',
                        routerLink: ['view']
                    },
                    {
                        label: 'Edit Profile',
                        icon: 'pi pi-fw pi-user-edit',
                        command: () => { this.router.navigate(['profile/edit']) }
                        //    routerLink: ['edit']
                    }
                ]
            },
            {
                label: 'Parlour',
                icon: 'pi pi-fw pi-palette',
                routerLink: [],
                items: [
                    {
                        label: 'View Parlour',
                        icon: 'pi pi-fw pi-align-right',
                        routerLink: ['view/parlour']
                    },
                    {
                        label: 'Edit Parlour',
                        icon: 'pi pi-fw pi-file-edit',
                        command : () => { this.router.navigate(['profile/parlour/edit'])}
                    }
                ]
            },
            {
                label: 'Services',
                icon: 'pi pi-fw pi-th-large',
                items: [
                    {
                        label: 'Add Service',
                        command: () => { this.addServiceComponent?.toogleDialog() },
                        icon: 'pi pi-fw pi-align-left'
                    },
                    {
                        routerLink: ['services'],
                        label: 'All Services',
                        icon: 'pi pi-fw pi-align-left',
                    }
                ]
            },
            {
                label: 'Jobs',
                icon: 'pi pi-fw pi-verified',
                items: [
                    {
                        label: 'Add Job',
                        command: () => { this.addJobComponent?.toogleDialog() },
                        icon: 'pi pi-fw pi-align-left'
                    },
                    {
                        routerLink: ['jobs'],
                        label: 'Posted Jobs',
                        icon: 'pi pi-fw pi-align-left'
                    }
                ]
            },
            {
                label: 'Bookings',
                icon: 'pi pi-fw pi-folder-open',
                items: [
                    {
                        label: 'View All Bookings',
                        icon: 'pi pi-fw pi-align-left',
                        routerLink: ['bookings']
                    }
                ]
            },
            {
                label: 'My Feeds',
                icon: 'pi pi-fw pi-folder-open',
                routerLink: ['feeds']
            }
        ];
        if(profile){
            this.userDetails = JSON.parse(profile);
        }
    }

    addJobDialog() {
        this.addJobComponent?.toogleDialog();
    }



}

import { Injectable, OnInit } from '@angular/core';
import { OfferedService } from './offered.services.firebase.service';
import { JobFirebaseService } from './job.firebase.service';
import { BehaviorSubject, Observable } from 'rxjs';
import { Firestore, collection, getDocs, query, where } from '@angular/fire/firestore';
import { AuthenticationService } from './authentication.service';
import { ParlourFirebaseService } from './parlour.firebase.service';
import { group } from '@angular/animations';

@Injectable({
  providedIn: 'root'
})
export class DashboardService  {

  allJobs : any = []
  deactiveJobs : any = []
  activeJobs : any  = []
  
  allServices : any = []
  deactiveServices : any = []
  activeServices : any  = []
  bookings : any = []


  collectionBookingRef?: any;
  collectionJobsRef?: any;
  collectionServicesRef?: any;

  constructor(private firestore: Firestore, private parlourService : ParlourFirebaseService){
    this.collectionBookingRef = collection(this.firestore, 'bookings');
    this.collectionJobsRef = collection(this.firestore, 'jobs');
    this.collectionServicesRef = collection(this.firestore, 'services');


  }

  dashboardStatics(){
      let statics = {}
      let activeJobsCount = 0
      let deactiveJobsCount = 0
      let activeServicesCount = 0
      let deactiveServicesCount = 0
      this.fetchJobsByParlourId().then((result : any) => {
          // let activeJobsCount = 0
          // let deactiveJobsCount = 0
          result.docChanges().forEach((document : any) => {
            let jobCreationYear = new Date(document.doc.data().jobCreationDate.seconds  * 1000 + document.doc.data().jobCreationDate.nanoseconds / 1e6).toLocaleString('en-US', { year : 'numeric' });
            // console.log(new Date(document.doc.data().jobCreationDate.seconds  * 1000 + document.doc.data().jobCreationDate.nanoseconds / 1e6).toLocaleString('en-US', { month: 'long' }))
            if(jobCreationYear === new Date().toLocaleDateString('en-US', { year : 'numeric'})){
              let job = { ... document.doc.data()}
              job[new Date(document.doc.data().jobCreationDate.seconds  * 1000 + document.doc.data().jobCreationDate.nanoseconds / 1e6).toLocaleString('en-US', { month : 'long' })] = document.doc.data().jobCreationDate;
              this.allJobs.push(job);
            }
            if(document.doc.data().isJobActive == true){
                activeJobsCount += 1
            }
            else {
                 deactiveJobsCount += 1;
              }
          })
          statics =  { ... statics, 
            activeAndInactiveJobs : { totalactiveJobs : activeJobsCount,  totalInactiveJobs : deactiveJobsCount}
           }
      });

      
      this.fetchBookingsByParlourId().then((result : any) => {
        result.docChanges().forEach((document : any) => {
          let bookingCreationYear = new Date(document.doc.data().bookingCreationDate.seconds  * 1000 + document.doc.data().bookingCreationDate.nanoseconds / 1e6).toLocaleString('en-US', { year : 'numeric' });
          // console.log(new Date(document.doc.data().jobCreationDate.seconds  * 1000 + document.doc.data().jobCreationDate.nanoseconds / 1e6).toLocaleString('en-US', { month: 'long' }))
          if(bookingCreationYear === new Date().toLocaleDateString('en-US', { year : 'numeric'})){
            let booking = { ... document.doc.data()}
            booking[new Date(document.doc.data().bookingCreationDate.seconds  * 1000 + document.doc.data().bookingCreationDate.nanoseconds / 1e6).toLocaleString('en-US', { month : 'long' })] = document.doc.data().bookingCreationDate;
            this.bookings.push(booking);
          }
        })
      });

    return new Promise((resolve, reject) => {
      this.fetchServicesByParlourId().then((result : any) => {
        // let activeServicesCount = 0
        // let deactiveServicesCount = 0
        result.docChanges().forEach((document : any) => {
            // this.allServices.push(document.doc.data());
            let serviceCreationYear = new Date(document.doc.data().serviceStartDate.seconds  * 1000 + document.doc.data().serviceStartDate.nanoseconds / 1e6).toLocaleString('en-US', { year : 'numeric' });
            if(serviceCreationYear === new Date().toLocaleDateString('en-US', { year : 'numeric'})){
              let service = { ... document.doc.data()}
              console.log(new Date(document.doc.data().serviceStartDate.seconds  * 1000 + document.doc.data().serviceStartDate.nanoseconds / 1e6).toLocaleString('en-US', { month : 'long' }))
              service[new Date(document.doc.data().serviceStartDate.seconds  * 1000 + document.doc.data().serviceStartDate.nanoseconds / 1e6).toLocaleString('en-US', { month : 'long' })] = document.doc.data().jobCreationDate;
              this.allServices.push(service);
            }
            if(document.doc.data().isServiceActive == true){
              activeServicesCount += 1
            }
            else {
              deactiveServicesCount += 1;
            }
        })

         statics =  { ... statics, 
          activeAndInactiveServices : { totalActiveService : activeServicesCount,  totalInactiveService : deactiveServicesCount},
          totalInactiveJobsAndServices : [deactiveJobsCount, deactiveServicesCount],
          totalJobsAndServices : [this.allJobs.length, this.allServices.length]
         }   

         let jobsYearResults = this.groupByJobs(this.allJobs);
         let servicesYearResults = this.groupByServices(this.allServices);
         let bookingsYearResults = this.groupByBooking(this.bookings); 

         let annualStatics = [
          {
                   name : "JOBS",
                   data: [
                        jobsYearResults.filter((result : any) => result.hasOwnProperty('January')).map((result : any) => result.January)[0] > 0 ? jobsYearResults.filter((result : any) => result.hasOwnProperty('January')).map((result : any) => result.January)[0] : 0,
                        jobsYearResults.filter((result : any) => result.hasOwnProperty('February')).map((result : any) => result.February)[0] > 0 ? jobsYearResults.filter((result : any) => result.hasOwnProperty('February')).map((result : any) => result.February)[0] : 0,
                        jobsYearResults.filter((result : any) => result.hasOwnProperty('March')).map((result : any) => result.March)[0] > 0 ? jobsYearResults.filter((result : any) => result.hasOwnProperty('March')).map((result : any) => result.March)[0] : 0,
                        jobsYearResults.filter((result : any) => result.hasOwnProperty('April')).map((result : any) => result.April)[0] > 0 ? jobsYearResults.filter((result : any) => result.hasOwnProperty('April')).map((result : any) => result.April)[0] : 0,
                        jobsYearResults.filter((result : any) => result.hasOwnProperty('May')).map((result : any) => result.May)[0] > 0 ? jobsYearResults.filter((result : any) => result.hasOwnProperty('May')).map((result : any) => result.May)[0] : 0,
                        jobsYearResults.filter((result : any) => result.hasOwnProperty('June')).map((result : any) => result.June)[0] > 0 ? jobsYearResults.filter((result : any) => result.hasOwnProperty('June')).map((result : any) => result.March)[0] : 0,
                        jobsYearResults.filter((result : any) => result.hasOwnProperty('July')).map((result : any) => result.July)[0] > 0 ? jobsYearResults.filter((result : any) => result.hasOwnProperty('July')).map((result : any) => result.July)[0] : 0,
                        jobsYearResults.filter((result : any) => result.hasOwnProperty('August')).map((result : any) => result.August)[0] > 0 ? jobsYearResults.filter((result : any) => result.hasOwnProperty('August')).map((result : any) => result.August)[0] : 0,
                        jobsYearResults.filter((result : any) => result.hasOwnProperty('September')).map((result : any) => result.September)[0] > 0 ? jobsYearResults.filter((result : any) => result.hasOwnProperty('September')).map((result : any) => result.September)[0] : 0,
                        jobsYearResults.filter((result : any) => result.hasOwnProperty('October')).map((result : any) => result.October)[0] > 0 ? jobsYearResults.filter((result : any) => result.hasOwnProperty('October')).map((result : any) => result.October)[0] : 0,
                        jobsYearResults.filter((result : any) => result.hasOwnProperty('November')).map((result : any) => result.November)[0] > 0 ? jobsYearResults.filter((result : any) => result.hasOwnProperty('November')).map((result : any) => result.November)[0] : 0,
                        jobsYearResults.filter((result : any) => result.hasOwnProperty('December')).map((result : any) => result.December)[0] > 0 ? jobsYearResults.filter((result : any) => result.hasOwnProperty('December')).map((result : any) => result.December)[0] : 0
                        
                   ]
          },
          {
                  name : "SERVICES",
                  data : [
                        servicesYearResults.filter((result : any) => result.hasOwnProperty('January')).map((result : any) => result.January)[0] > 0 ? servicesYearResults.filter((result : any) => result.hasOwnProperty('January')).map((result : any) => result.January)[0] : 0, 
                        servicesYearResults.filter((result : any) => result.hasOwnProperty('February')).map((result : any) => result.February)[0] > 0 ? servicesYearResults.filter((result : any) => result.hasOwnProperty('February')).map((result : any) => result.February)[0] : 0,
                        servicesYearResults.filter((result : any) => result.hasOwnProperty('March')).map((result : any) => result.March)[0] > 0 ? servicesYearResults.filter((result : any) => result.hasOwnProperty('March')).map((result : any) => result.March)[0] : 0, 
                        servicesYearResults.filter((result : any) => result.hasOwnProperty('April')).map((result : any) => result.April)[0] > 0 ? servicesYearResults.filter((result : any) => result.hasOwnProperty('April')).map((result : any) => result.April)[0] : 0,
                        servicesYearResults.filter((result : any) => result.hasOwnProperty('May')).map((result : any) => result.May)[0] > 0 ? servicesYearResults.filter((result : any) => result.hasOwnProperty('May')).map((result : any) => result.May)[0] : 0,
                        servicesYearResults.filter((result : any) => result.hasOwnProperty('June')).map((result : any) => result.June)[0] > 0 ? servicesYearResults.filter((result : any) => result.hasOwnProperty('June')).map((result : any) => result.March)[0] : 0 ,
                        servicesYearResults.filter((result : any) => result.hasOwnProperty('July')).map((result : any) => result.July)[0] > 0 ? servicesYearResults.filter((result : any) => result.hasOwnProperty('July')).map((result : any) => result.July)[0] : 0,
                        servicesYearResults.filter((result : any) => result.hasOwnProperty('August')).map((result : any) => result.August)[0] > 0 ? servicesYearResults.filter((result : any) => result.hasOwnProperty('August')).map((result : any) => result.August)[0] : 0, 
                        servicesYearResults.filter((result : any) => result.hasOwnProperty('September')).map((result : any) => result.September)[0] > 0 ? servicesYearResults.filter((result : any) => result.hasOwnProperty('September')).map((result : any) => result.September)[0] : 0, 
                        servicesYearResults.filter((result : any) => result.hasOwnProperty('October')).map((result : any) => result.October)[0] > 0 ? servicesYearResults.filter((result : any) => result.hasOwnProperty('October')).map((result : any) => result.October)[0] : 0,
                        servicesYearResults.filter((result : any) => result.hasOwnProperty('November')).map((result : any) => result.November)[0] > 0 ? servicesYearResults.filter((result : any) => result.hasOwnProperty('November')).map((result : any) => result.November)[0] : 0, 
                        servicesYearResults.filter((result : any) => result.hasOwnProperty('December')).map((result : any) => result.December)[0] > 0 ? servicesYearResults.filter((result : any) => result.hasOwnProperty('December')).map((result : any) => result.December)[0] : 0   
                  ]
          },
          {
                  name : "BOOKINGS",
                  data : [
                    bookingsYearResults.filter((result : any) => result.hasOwnProperty('January')).map((result : any) => result.January)[0] > 0 ? bookingsYearResults.filter((result : any) => result.hasOwnProperty('January')).map((result : any) => result.January)[0] : 0,
                    bookingsYearResults.filter((result : any) => result.hasOwnProperty('February')).map((result : any) => result.February)[0] > 0 ? bookingsYearResults.filter((result : any) => result.hasOwnProperty('February')).map((result : any) => result.February)[0] : 0,
                    bookingsYearResults.filter((result : any) => result.hasOwnProperty('March')).map((result : any) => result.March)[0] > 0 ? bookingsYearResults.filter((result : any) => result.hasOwnProperty('March')).map((result : any) => result.March)[0] : 0 ,
                    bookingsYearResults.filter((result : any) => result.hasOwnProperty('April')).map((result : any) => result.April)[0] > 0 ? bookingsYearResults.filter((result : any) => result.hasOwnProperty('April')).map((result : any) => result.April)[0] : 0,
                    bookingsYearResults.filter((result : any) => result.hasOwnProperty('May')).map((result : any) => result.May)[0] > 0 ? bookingsYearResults.filter((result : any) => result.hasOwnProperty('May')).map((result : any) => result.May)[0] : 0,
                    bookingsYearResults.filter((result : any) => result.hasOwnProperty('June')).map((result : any) => result.June)[0] > 0 ? bookingsYearResults.filter((result : any) => result.hasOwnProperty('June')).map((result : any) => result.June)[0] : 0,
                    bookingsYearResults.filter((result : any) => result.hasOwnProperty('July')).map((result : any) => result.July)[0] > 0 ? bookingsYearResults.filter((result : any) => result.hasOwnProperty('July')).map((result : any) => result.July)[0] : 0,
                    bookingsYearResults.filter((result : any) => result.hasOwnProperty('August')).map((result : any) => result.August)[0] > 0 ? bookingsYearResults.filter((result : any) => result.hasOwnProperty('August')).map((result : any) => result.August)[0] : 0,
                    bookingsYearResults.filter((result : any) => result.hasOwnProperty('September')).map((result : any) => result.September)[0] > 0 ? bookingsYearResults.filter((result : any) => result.hasOwnProperty('September')).map((result : any) => result.September)[0] : 0,
                    bookingsYearResults.filter((result : any) => result.hasOwnProperty('October')).map((result : any) => result.October)[0] > 0 ? bookingsYearResults.filter((result : any) => result.hasOwnProperty('October')).map((result : any) => result.October)[0] : 0,
                    bookingsYearResults.filter((result : any) => result.hasOwnProperty('November')).map((result : any) => result.November)[0] > 0 ? bookingsYearResults.filter((result : any) => result.hasOwnProperty('November')).map((result : any) => result.November)[0] : 0,
                    bookingsYearResults.filter((result : any) => result.hasOwnProperty('December')).map((result : any) => result.December)[0] > 0 ? bookingsYearResults.filter((result : any) => result.hasOwnProperty('December')).map((result : any) => result.December)[0] : 0
                  ]
          }]

          statics = {
               ... statics, annualStatics
          }
          console.log('ALL STATISTICS ',statics)
          resolve(statics)
         
        });
    })
      
      
  }

  async fetchJobsByParlourId(){
      return new Promise((resolve, reject) => {
             this.parlourService.fetchUserParlourID(localStorage.getItem('loginUserId')).then(async (parlourId) => {
             const queryRef = query(this.collectionJobsRef, where('parlourId', '==', parlourId));
             resolve(getDocs(queryRef))
        })  
        // resolve();
      })
  }

  async fetchServicesByParlourId(){
    return new Promise((resolve, reject) => {
           this.parlourService.fetchUserParlourID(localStorage.getItem('loginUserId')).then(async (parlourId) => {
           const queryRef = query(this.collectionServicesRef, where('parlourId', '==', parlourId));
           resolve(getDocs(queryRef));
    })
   })
  }

  async fetchBookingsByParlourId(){
    return new Promise((resolve, reject) => {
           this.parlourService.fetchUserParlourID(localStorage.getItem('loginUserId')).then(async (parlourId) => {
           const queryRef = query(this.collectionBookingRef, where('parlourId', '==', parlourId));
           resolve(getDocs(queryRef))
      })  
    })
}

  groupByJobs(data : any){
    let results : any = [];
    let sorted = data.sort((a : any, b : any) => a.jobCreationDate.seconds - b.jobCreationDate.seconds)
    let groupedData = sorted.reduce((groupedData:any, job:any) => {
        const key = new Date(job.jobCreationDate.seconds  * 1000 + job.jobCreationDate.nanoseconds / 1e6).toLocaleString('en-US', { month : 'long' });
        (groupedData[key] || (groupedData[key] =[])).push(job)
        return groupedData
    }, {})
    Object.keys(groupedData).forEach(month =>{
      let finalResult : any = {};
      finalResult[month] = groupedData[month].length;   
      results.push(finalResult)
    // )
   })
   return results;
  }

  groupByServices(data : any){
    let results : any = [];
    let sorted = data.sort((a : any, b : any) => a.serviceStartDate.seconds - b.serviceStartDate.seconds)
    let groupedData = sorted.reduce((groupedData:any, service:any) => {
        const key = new Date(service.serviceStartDate.seconds  * 1000 + service.serviceStartDate.nanoseconds / 1e6).toLocaleString('en-US', { month : 'long' });
        (groupedData[key] || (groupedData[key] =[])).push(service)
        return groupedData
    }, {})
    Object.keys(groupedData).forEach(month =>{
      let finalResult : any = {};
      finalResult[month] = groupedData[month].length;   
      results.push(finalResult)
    // )
   })
   return results;
  }

  groupByBooking(data : any){
    let results : any = [];
    let sorted = data.sort((a : any, b : any) => a.bookingCreationDate.seconds - b.bookingCreationDate.seconds)
    let groupedData = sorted.reduce((groupedData:any, service:any) => {
        const key = new Date(service.bookingCreationDate.seconds  * 1000 + service.bookingCreationDate.nanoseconds / 1e6).toLocaleString('en-US', { month : 'long' });
        (groupedData[key] || (groupedData[key] =[])).push(service)
        return groupedData
    }, {})
    Object.keys(groupedData).forEach(month =>{
      let finalResult : any = {};
      finalResult[month] = groupedData[month].length;   
      results.push(finalResult)
    // )
   })
   return results;
  }
}

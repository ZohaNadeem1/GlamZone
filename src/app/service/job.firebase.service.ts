import { Injectable, OnInit } from '@angular/core';
import { Job } from '../model/job.model';
import { Firestore, collection, query, where, getDocs, onSnapshot, addDoc, updateDoc, doc, deleteDoc, orderBy, limit, startAfter, getDoc } from '@angular/fire/firestore';
import { BehaviorSubject } from 'rxjs';
import { ParlourFirebaseService } from './parlour.firebase.service';
import { getDownloadURL, ref, uploadBytes, Storage } from '@angular/fire/storage';


@Injectable({
  providedIn: 'root'
})
export class JobFirebaseService implements OnInit {
  
  selectedJob$ = new BehaviorSubject(null)
  staticsOfJobs$ = new BehaviorSubject(null)
  jobsPostedByPalour$ = new BehaviorSubject<any>(null)
  collectionRef?: any;

    data : any = []
    lastJobVisible$: BehaviorSubject<any> = new BehaviorSubject<any>(false);
    hasMoreJobs$ = new BehaviorSubject<boolean>(true);
    pageSize = 2
    currentSize = 0;


  constructor(private firestore: Firestore, private storage: Storage, private parlourService : ParlourFirebaseService) {
    this.collectionRef = collection(this.firestore, 'jobs');
  }

  ngOnInit(): void {
  }

  async getJobs(parlourId: string | undefined = undefined): Promise<any> {
  
  }

  async getJobById(_id: string): Promise<any> {
    
    const docRef = doc(this.collectionRef, _id);
    return await getDoc(docRef)
    
    // const queryRef = query(this.collectionRef, where('id', '==', _id) && where('isJobActive', '==', true))
    // onSnapshot(queryRef, async (snapshotData) => {
    //  await snapshotData.docChanges().forEach((result : any) => {
    //      if(result.doc.id == _id){
    //        this.selectedJob$.next({... result.doc.data() , _id : result.doc.id})
    //      }
    //  })
    // })
    // return this.selectedJob$;
   }

   async uploadApplicantCV(cvFile : File, jobId: string){
        const path = 'applicants/cv/' + jobId + "/" + Date.now() + "/" + cvFile?.name
        const storageRef = ref(this.storage, path)
        const uploadServicePicture = await uploadBytes(storageRef, cvFile)
        const downloadUrl = await getDownloadURL(uploadServicePicture.ref)
        return downloadUrl
   }

 async getJobByParlourId(parlourId: string) : Promise<any> {
       let jobs : any = []
       const queryRef = query(this.collectionRef, where('parlourId', '==', parlourId), where('isJobActive', '==', true))
       return new Promise((resolve, reject) => {
        onSnapshot(queryRef, async (snapshotData) => {
             await snapshotData.docChanges().forEach((response: any) => {
                  // this.jobsPostedByPalour$.next({ ...result.doc.data(), _id: result.doc.id, type: result.type })
                  let result = { ... response.doc.data(), _id : response.doc.id, type: response.type }
                  if(result){
                    if(result.type == 'modified'){
                      let index = jobs.findIndex((data : any) => data._id == result._id)
                      jobs.splice(index, 1, {...result, parlourInfo : result})                        
                    }
                    else if (result.type == 'removed'){
                      let index = jobs.findIndex((data : any) => data._id == result._id)
                      jobs.splice(index, 1)
                    }
                    else {
                      jobs.unshift({... result, parlourInfo : result})
                    }
                  }
             })
          })
          console.log('all jobs ',jobs)
          resolve(jobs)
       })
   }

  async createJob(payload: Job): Promise<any> {
    return await addDoc(this.collectionRef, payload)
  }

  async deleteJobById(jobId ?: string){
    const documentRef =  '/' + jobId
    console.log(documentRef)
     deleteDoc(doc(this.collectionRef, documentRef))
  }


  async updateJob(payload: any, _id : string | undefined): Promise<any> {
    const docRef = doc(this.collectionRef, _id);
    return await updateDoc(docRef, payload);
  }

  
  async updateJobStatus(payload: any, _id : string): Promise<any> {
    const docRef = doc(this.collectionRef, _id);
    return await updateDoc(docRef, payload);
  }

  
  async staticsOfJobs(parlourId : string) : Promise<any>{
    let jobStatics : any
    const activeServiceQueryRef = query(this.collectionRef, where('parlourId', '==', parlourId)  ,where('isJobActive', '==', true))
    const inactiveServiceQueryRef = query(this.collectionRef, where('parlourId', '==', parlourId) , where('isJobActive', '==', false))
    
    await onSnapshot(activeServiceQueryRef, async (snapshotData) => {
      jobStatics = {...{activeServices: snapshotData.docChanges().length}}
      this.staticsOfJobs$.next(jobStatics)
    })
    
    await onSnapshot(inactiveServiceQueryRef, async (snapshotData) => {
      jobStatics = {...{inactiveServices: snapshotData.docChanges().length}}
        this.staticsOfJobs$.next(jobStatics)
    })
    return this.staticsOfJobs$
  }

  applyJob(payload : any){

  }

  async fetchJobs(lastRecord: any = null, isInitial = true, professions: string[] = [], types: string[] = []) {
    let queryRef: any;
    if ((professions?.length != 0 || types?.length != 0) && isInitial) {
      this.data = []
      // queryRef = query(this.collectionRef, orderBy('serviceStartDate', 'desc'), limit(this.pageSize), (where('serviceCategory', 'array-contains-any', professions) || where('location', 'array-contains-any', locations) ), where('isServiceActive', '==', true))
      queryRef = query(this.collectionRef, orderBy('jobCreationDate', 'asc'), limit(this.pageSize), ...(professions.length > 0 ? [where('jobProfessions', 'array-contains-any', professions)] : []),...(types.length > 0 ? [where('jobTypes', 'array-contains-any', types)] : []) , where('isJobActive', '==', true))
    }
    
    if ((professions?.length != 0 || types?.length != 0) && !isInitial) {
      this.data = []
      // queryRef = query(this.collectionRef,orderBy('serviceStartDate', 'desc'), limit(this.pageSize), startAfter(lastRecord), (where('serviceCategory', 'array-contains-any', professions) || where('location', 'array-contains-any', locations)), where('isServiceActive', '==', true))
      queryRef = query(this.collectionRef,orderBy('jobCreationDate', 'asc'), limit(this.pageSize), startAfter(lastRecord),  ...(professions.length > 0 ? [where('jobProfessions', 'array-contains-any', professions)] : []),...(types.length > 0 ? [where('jobTypes', 'array-contains-any', types)] : []), where('isJobActive', '==', true))
    }
    

    if(professions?.length == 0 && types?.length == 0 && !isInitial) {
      this.data = []
      queryRef = query(this.collectionRef, where('isJobActive', '==', true), orderBy('jobCreationDate', 'asc'), startAfter(lastRecord), limit(this.pageSize))
    }
    
    if(professions?.length == 0 && types?.length == 0 && isInitial) {
      this.data = []
      queryRef = query(this.collectionRef, where('isJobActive', '==', true), orderBy('jobCreationDate', 'asc'), limit(this.pageSize))
    }

    return new Promise(async (resolve, reject) => {
      await onSnapshot(queryRef, (snapShotData: any) => {
          this.currentSize = snapShotData.docs.length;
          this.lastJobVisible$.next(snapShotData.docs[snapShotData.docs.length - 1]);
          snapShotData.docChanges().forEach((response : any) => {
            let result = { ... response.doc.data(), _id : response.doc.id, type: response.type }
            console.log(result)
            if(result){
              
              if(response.type == 'modified'){
                    let index = this.data.findIndex((data : any) => data._id == result._id)
                    if(response.doc.data().parlourId){
                      this.parlourService.getParlourById(response.doc.data().parlourId).then((response : any) => {
                       this.data.splice(index, 1, {...result, parlourInfo : response.data()})
                   })
                 }
              }
              else if (response.type == 'removed'){
                    let index = this.data.findIndex((data : any) => data._id == result._id)
                      this.data.splice(index, 1)
              }
              else {
                if(response.doc.data().parlourId){
                  this.parlourService.getParlourById(response.doc.data().parlourId).then((response : any) => {
                   this.data.unshift({... result, parlourInfo : response.data()})
               })
              }
            }
          }
         })
      })
      console.log('Info ... ',this.data)
      resolve(this.data)
    }) 
}
}
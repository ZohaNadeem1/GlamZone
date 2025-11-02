import { Injectable } from '@angular/core';
import { Firestore, updateDoc, deleteDoc, doc, addDoc, getDocs, collection, query, where, onSnapshot, orderBy, startAt, limit, startAfter, arrayUnion } from '@angular/fire/firestore';
import { Storage, uploadBytes, getDownloadURL, ref } from '@angular/fire/storage';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OfferedService {

  userParlourServices$ = new BehaviorSubject<any>(null)
  serviceStatics$ = new BehaviorSubject<any>(null)
  userService$ = new BehaviorSubject<any>(null)
  collectionRef;

  services$ = new BehaviorSubject<any>(null)
  data : any = []

  lastServiceVisible$: BehaviorSubject<any> = new BehaviorSubject<any>(false);
  hasMoreServices$ = new BehaviorSubject<boolean>(true);
  pageSize = 2
  currentSize = 0;


  constructor(private fireStore: Firestore, private storage: Storage) {
    this.collectionRef = collection(this.fireStore, 'services');
  }

  async getServicesByParlourId(parlourId: string | undefined): Promise<any> {
    let services : any = []
    const queryRef = query(this.collectionRef, orderBy('serviceStartDate', 'asc'), where('parlourId', '==', parlourId), where('isServiceActive', '==', true))
    return new Promise((resolve, reject) => {
      onSnapshot(queryRef, async (snapshotData) => {

        console.log('snapshot ',snapshotData)
        await snapshotData.docChanges().forEach((response: any) => {
          // this.userParlourServices$.next({ ...result.doc.data(), _id: result.doc.id, type: result.type })
          let result = { ... response.doc.data(), _id : response.doc.id, type: response.type }
          if(result){
            if(response.type == 'modified'){
                  let index = services.findIndex((data : any) => data._id == result._id)
                  services.splice(index, 1, result)
            }
            else if (response.type == 'removed'){
                  let index = services.findIndex((data : any) => data._id == result._id)
                  services.splice(index, 1)
            }
            else {
                  services.unshift({... result})
            }
          }
        })
      })  
      resolve(services)
    })
  }

  async addServiceByParlour(payload: any, serviceImage: any) {
    let downloadUrls: any[] = [];
    let docId : any
    await addDoc(this.collectionRef, payload).then(async addedDoc => {
      docId = addedDoc.id
      // let counter = 0
      // serviceImage.forEach(async (file: File) => {
      //   ;
      //   if (counter >= 0 && counter <= 2) {
      //     const path = 'services/' + addedDoc.id + "/" + file?.name
      //     const storageRef = ref(this.storage, path)
      //     const uploadServicePicture = await uploadBytes(storageRef, file)
      //     const downloadUrl = await getDownloadURL(uploadServicePicture.ref)
      //     await this.getUrls(downloadUrl).then(url => downloadUrls.push(url))
      //     counter++
      //   }
      // })
      // const docRef = doc(this.collectionRef, addedDoc.id);
      // setTimeout(() => {
      //   return updateDoc(docRef, { servicePicture: [...downloadUrls] });
      // }, 5000)
    })   
    this.uploadServiceImages(serviceImage, docId); 

  }

  async uploadServiceImages(serviceImages : [], docId : any){
      let downloadableURLs : any = []
      let counter = 0;

      if(serviceImages){
        const docRef = doc(this.collectionRef, docId);
        serviceImages.forEach(async (file : File) => {
          if(counter != 1){
          const path = 'services/' + docId + "/" + file?.name
          const storageRef = ref(this.storage, path)
          const uploadServicePicture = await uploadBytes(storageRef, file)
          const downloadUrl = await getDownloadURL(uploadServicePicture.ref)
          // await this.getUrls(downloadUrl).then(url => downloadableURLs.push(url))
          await this.getUrls(downloadUrl).then(url => updateDoc(docRef, { servicePicture: arrayUnion(url) }))
          counter++
           }
          })
      }

      // if(downloadableURLs.length > 0){
        // if(docRef){
        // }
      // }

  }

  async deleteServiceByParlour(serviceId?: string) {
    const documentRef = '/' + serviceId
    console.log(documentRef)
    deleteDoc(doc(this.collectionRef, documentRef)).then(() => console.log('Service deleted'));
  }

  async updateServiceStatus(payload: any, _id: string): Promise<any> {
    const docRef = doc(this.collectionRef, _id);
    return await updateDoc(docRef, payload);
  }


  async getUrls(url: any): Promise<any[]> {
    return await new Promise((resolve, reject) => resolve(url))
  }

  async getServicesById(serviceId: string | undefined): Promise<any> {
    const queryRef = query(this.collectionRef, where('isServiceActive', '==', true))
    return new Promise((resolve, reject) => {
      onSnapshot(queryRef, async (snapshotData) => {
        await snapshotData.docChanges().forEach((result: any) => {
          if (result  && result.doc.id == serviceId) {
            this.userService$.next({ ...result.doc.data(), _id: result.doc.id, type: result.type })
          }
        })
      })
      resolve(this.userService$)
    });
  }

  async updateService(_id: string | undefined, payload: any) {
    const docRef = doc(this.collectionRef, _id);
    return await updateDoc(docRef, payload);
  }

   async fetchServices(lastRecord: any = null, isInitial = true, professions: string[] = [], locations: string[] = []) {
    let queryRef: any;
    if ((professions?.length != 0 || locations?.length != 0) && isInitial) {
      this.data = []
      // queryRef = query(this.collectionRef, orderBy('serviceStartDate', 'desc'), limit(this.pageSize), (where('serviceCategory', 'array-contains-any', professions) || where('location', 'array-contains-any', locations) ), where('isServiceActive', '==', true))
      queryRef = query(this.collectionRef, orderBy('serviceStartDate', 'desc'), limit(this.pageSize), ...(professions.length > 0 ? [where('serviceCategory', 'array-contains-any', professions)] : []),...(locations.length > 0 ? [where('location', 'array-contains-any', locations)] : []) , where('isServiceActive', '==', true))
    }
    
    if ((professions?.length != 0 || locations?.length != 0) && !isInitial) {
      this.data = []
      // queryRef = query(this.collectionRef,orderBy('serviceStartDate', 'desc'), limit(this.pageSize), startAfter(lastRecord), (where('serviceCategory', 'array-contains-any', professions) || where('location', 'array-contains-any', locations)), where('isServiceActive', '==', true))
      queryRef = query(this.collectionRef,orderBy('serviceStartDate', 'desc'), limit(this.pageSize), startAfter(lastRecord),  ...(professions.length > 0 ? [where('serviceCategory', 'array-contains-any', professions)] : []),...(locations.length > 0 ? [where('location', 'array-contains-any', locations)] : []), where('isServiceActive', '==', true))
    }
    

    if(professions?.length == 0 && locations?.length == 0 && !isInitial) {
      this.data = []
      queryRef = query(this.collectionRef, where('isServiceActive', '==', true), orderBy('serviceStartDate', 'desc'), startAfter(lastRecord), limit(this.pageSize))
    }
    
    if(professions?.length == 0 && locations?.length == 0 && isInitial) {
      this.data = []
      queryRef = query(this.collectionRef, where('isServiceActive', '==', true), orderBy('serviceStartDate', 'desc'), limit(this.pageSize))
    }

    return new Promise(async (resolve, reject) => {
      await onSnapshot(queryRef, (snapShotData: any) => {
        this.currentSize = snapShotData.docs.length;
        // if (snapShotData.docs.length >= pageSize) {
          this.lastServiceVisible$.next(snapShotData.docs[snapShotData.docs.length - 1]);
          // this.hasMoreServices = snapShotData.docs.length == this.pageSize;
          snapShotData.docChanges().forEach((response : any) => {
            let result = { ... response.doc.data(), _id : response.doc.id, type: response.type }
            if(result){
              if(response.type == 'modified'){
                    let index = this.data.findIndex((data : any) => data._id == result._id)
                    this.data.splice(index, 1, result)
              }
              else if (response.type == 'removed'){
                    let index = this.data.findIndex((data : any) => data._id == result._id)
                    this.data.splice(index, 1)
              }
              else {
                    this.data.unshift({... result})
              }
            }
            })
          // }
          // else {
          //   this.hasMoreServices$.next(false);
          // }
      })
      resolve(this.data)
    }) 
}

  

  async staticsOfServices(parlourId: string): Promise<any> {
    let serviceStatics
    const activeServiceQueryRef = query(this.collectionRef, where('parlourId', '==', parlourId), where('isServiceActive', '==', true))
    const inactiveServiceQueryRef = query(this.collectionRef, where('parlourId', '==', parlourId), where('isServiceActive', '==', false))

    await onSnapshot(activeServiceQueryRef, async (snapshotData) => {
      serviceStatics = { ...{ activeServices: snapshotData.docChanges().length } }
      this.serviceStatics$.next(serviceStatics)
    })

    await onSnapshot(inactiveServiceQueryRef, async (snapshotData) => {
      serviceStatics = { ...{ inactiveServices: snapshotData.docChanges().length } }
      this.serviceStatics$.next(serviceStatics)
    })
    return this.serviceStatics$
  }

  async fetchServicesByParlourId(parlourId: string | undefined): Promise<any> {
    let data  : any = []
    const queryRef = query(this.collectionRef, where('parlourId', '==', parlourId), where('isServiceActive', '==', true))
   return new Promise(async (resolve, reject) => {
    await onSnapshot(queryRef, async (snapshotData) => {
      snapshotData.docChanges().forEach((response : any) => {
        let result = { ... response.doc.data(), _id : response.doc.id, type: response.type }
        if(result){
          if(response.type == 'modified'){
                let index = this.data.findIndex((data : any) => data._id == result._id)
                data.splice(index, 1, result)
          }
          else if (response.type == 'removed'){
                let index = this.data.findIndex((data : any) => data._id == result._id)
                data.splice(index, 1)
          }
          else {
                data.unshift({... result})
          }
        }
        })
    })
    resolve(data)
   })
  }

}
import { Injectable } from '@angular/core';
import { Firestore, updateDoc, deleteDoc, doc, addDoc, getDocs, collection, query, where, onSnapshot } from '@angular/fire/firestore';
import { Storage, uploadBytes, getDownloadURL, ref } from '@angular/fire/storage';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OfferedService {
  
  userParlourServices$ = new BehaviorSubject<any>(null)
  userService$ = new BehaviorSubject<any>(null)
  collectionRef;
  
  
  constructor(private fireStore: Firestore, private storage: Storage) {
    this.collectionRef = collection(this.fireStore, 'services');
  }

  async getServicesByParlourId(parlourId: string | undefined): Promise<any> {
    const queryRef = query(this.collectionRef, where('parlourId', '==', parlourId), where('isServiceActive', '==', true))
    onSnapshot(queryRef, async (snapshotData) => {
     await snapshotData.docChanges().forEach((result : any) => {
          this.userParlourServices$.next({... result.doc.data() , _id : result.doc.id})
     })
    })
    return this.userParlourServices$;
  }

  async addServiceByParlour(payload: any, serviceImage: any) {
    let downloadUrls: any[] = [];
    console.log(payload)
    await addDoc(this.collectionRef, payload).then(async addedDoc => {
      let counter = 0
      serviceImage.forEach(async (file: File) => {
       if(counter >= 0 && counter <= 2){
         const path = 'services/' + addedDoc.id + "/" + file?.name
         const storageRef = ref(this.storage, path)
         const uploadServicePicture = await uploadBytes(storageRef, file)
         const downloadUrl = await getDownloadURL(uploadServicePicture.ref)
         await this.getUrls(downloadUrl).then(url => downloadUrls.push(url))
         counter++
        } 
      })
      const docRef = doc(this.collectionRef, addedDoc.id);
      setTimeout(() => {
        return updateDoc(docRef, { servicePicture: [...downloadUrls] });
      }, 5000)
    })

  }

  async deleteServiceByParlour(serviceId ?: string){
    const documentRef =  '/' + serviceId
    console.log(documentRef)
     deleteDoc(doc(this.collectionRef, documentRef)).then(() => console.log('Service deleted'));
  }


  async getUrls(url: any): Promise<any[]> {
    return await new Promise((resolve, reject) => resolve(url))
  }

  async getServicesById(serviceId: string | undefined): Promise<any> {
    console.log(serviceId)
    const queryRef = query(this.collectionRef, where('isServiceActive', '==', true))
    onSnapshot(queryRef, async (snapshotData) => {
     await snapshotData.docChanges().forEach((result : any) => {
         if(result.doc.id == serviceId){
           this.userService$.next({... result.doc.data() , _id : result.doc.id})
         }
     })
    })
    return this.userService$;
  }

  async updateService(_id : string | undefined, payload : any){
    console.log(_id)
    const docRef =  doc(this.collectionRef, _id);
    return await updateDoc(docRef, payload);
}

}
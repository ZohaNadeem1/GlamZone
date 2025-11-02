import { Injectable } from '@angular/core';
import { doc, addDoc, updateDoc, Firestore, collection, query, where, onSnapshot } from '@angular/fire/firestore';
import { BehaviorSubject, Observable, Subscription } from 'rxjs';
import { Storage, getDownloadURL, ref, uploadBytes } from '@angular/fire/storage';
import { OfferedService } from './offered.services.firebase.service';

@Injectable({
  providedIn: 'root'
})
export class ProfileFirebaseService {

  collectionRef: any;
  profile$ = new BehaviorSubject(null)

  constructor(private offeredService : OfferedService,private firestore: Firestore, private storage : Storage) {
    this.collectionRef = collection(this.firestore, 'users')
    this.offeredService.staticsOfServices('123').then(result => {
      
    })
  }
  
  async fetchUserProfile(uid: string | null) : Promise<any> {
    console.log('Fetching user profile', uid)
    const profileQueryRef = query(this.collectionRef, where('uid', '==', uid));
    await onSnapshot(profileQueryRef, (snapshotData: any) => {
        snapshotData.docChanges().forEach((document : any)=> {
          console.log(document.doc.data())
            this.profile$.next({... document.doc.data(), _id: document.doc.id})
        })    
    })
    ;
    return this.profile$;
  }


  async addUserProfile(payload : any){
       
        const docRef = await addDoc(this.collectionRef, payload)
  }


  updateUserProfile(_id : string = '', payload : any){
      const docRef = doc(this.collectionRef, _id);
      return updateDoc(docRef, payload);
  }

  async updateUserProfilePicture(_id?: string,  blob ?: any, path?: string){
      let strogeRef = ref(this.storage, path)
      const uploadProfilePicture = await uploadBytes(strogeRef, blob)
      const downloadUrl = await getDownloadURL(uploadProfilePicture.ref)
      this.updateUserProfile(_id, {profileImage : downloadUrl})
  }

  async dashboardStatics(){
       
  }

}



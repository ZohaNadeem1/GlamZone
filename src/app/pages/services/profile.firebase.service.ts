import { Injectable } from '@angular/core';
import { doc, updateDoc, Firestore, collection, query, where, onSnapshot } from '@angular/fire/firestore';
import { BehaviorSubject, Observable, Subscription } from 'rxjs';
import { Storage, getDownloadURL, ref, uploadBytes } from '@angular/fire/storage';

@Injectable({
  providedIn: 'root'
})
export class ProfileFirebaseService {

  collectionRef: any;
  profile$ = new BehaviorSubject(null)

  constructor(private firestore: Firestore, private storage : Storage) {
    this.collectionRef = collection(this.firestore, 'users')
    
  }
  
  async fetchUserParlour(userEmail: string) : Promise<any> {
    const profileQueryRef = query(this.collectionRef, where('email', '==', userEmail));
    await onSnapshot(profileQueryRef, (snapshotData: any) => {
     this.profile$.next({... snapshotData.docChanges()[0].doc.data(), _id: snapshotData.docChanges()[0].doc.id})
    })
    return this.profile$;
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

}



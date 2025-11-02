import { Injectable, OnInit } from '@angular/core';
import { Parlour } from '../model/parlour.model';
import { Firestore, collection, doc, getDoc, getDocs, query, where, addDoc, orderBy, limit, startAfter, DocumentData, QuerySnapshot, onSnapshot, snapToData, updateDoc, arrayUnion } from '@angular/fire/firestore';
import { BehaviorSubject, Observable } from 'rxjs';
import { getDownloadURL, ref, uploadBytes, Storage } from '@angular/fire/storage';

@Injectable({
  providedIn: 'root'
})
export class ParlourFirebaseService implements OnInit {

  parlours = new BehaviorSubject<any>(null)
  profileParlour$ = new BehaviorSubject<any>(null)
  userParlour$ = new BehaviorSubject<any>(null);

  lastParlourVisible$: BehaviorSubject<any> = new BehaviorSubject<any>(false);
  hasMoreParlours = false;
  pageSize = 2;
  totalCurrentCountOfParlours = new BehaviorSubject<number>(0);
  currentSize = 0;

  collectionRef?: any;

  data : any  = []

  constructor(private firestore: Firestore, private storage: Storage) {
    this.collectionRef = collection(this.firestore, 'parlour')
  }

  ngOnInit(): void {
  
  }

  async getParlours(filterByLocation: string[] = [], filterByProfession: string[] = []): Promise<any> {
    // this.currentSize = (await getDocs(collection(this.firestore, 'parlour'))).size;
    let queryRef;
    if (filterByLocation.length > 0 || filterByProfession.length > 0) {
      queryRef = query(collection(this.firestore, 'parlour'),
        where('businessLocation', 'in', filterByProfession),
        where('businessCategory', 'in', filterByProfession),

        orderBy('parlourCreatedAt'), limit(this.pageSize))
    }
    else {
      queryRef = query(collection(this.firestore, 'parlour'), orderBy('parlourCreatedAt'), limit(this.pageSize))
    }
    // const snapshotData =  await getDocs(queryRef);
    onSnapshot(queryRef, snapShotData => {
      this.currentSize = snapShotData.docs.length;
      this.totalCurrentCountOfParlours.next(this.currentSize - 1);
      if (snapShotData.docs.length > 0) {
        this.lastParlourVisible$.next(snapShotData.docs[snapShotData.docs.length - 1]);
        this.hasMoreParlours = snapShotData.docs.length == this.pageSize;
      }
      else {
        this.hasMoreParlours = false;
      }
      snapShotData
      let parlour = { _id: '', state: '' };
      snapShotData.docChanges().forEach(change => this.parlours.next({ ...change.doc.data(), _id: change.doc.id, state: change.type }));
      // this.parlours.next(snapShotData);
    })
    return this.parlours;
  }

  // async getParloursRealtime() {
  //   this.currentSize = (await getDocs(collection(this.firestore, 'parlour'))).docChanges().length;
  //   const queryRef =  query(collection(this.firestore, 'parlour'), orderBy('parlourCreatedAt'), limit(this.pageSize))
  //   // const snapshotData =  (await getDocs(queryRef)).docChanges();
  //   // snapshotData.forEach(result => console.log(result.doc))
  //   onSnapshot(queryRef, (snapShotData) => {
  //        snapShotData.docChanges().forEach(change => console.log(change.doc.data()))
  //   })

  // } 


  async getParloursByPagination(start: number): Promise<any> {
    const queryRef = query(collection(this.firestore, 'parlour'), orderBy('parlourCreatedAt'), startAfter(start), limit(this.pageSize))
    // const snapshotData =  await getDocs(queryRef);
    let result: [];
    onSnapshot(queryRef, snapshotData => {
      console.log(snapshotData);
      if (snapshotData.docs.length > 0) {
        this.lastParlourVisible$.next(snapshotData.docs[snapshotData.docs.length - 1]);
        this.totalCurrentCountOfParlours.next(this.currentSize += snapshotData.docs.length - 1);
        this.hasMoreParlours = snapshotData.docs.length == this.pageSize;
        snapshotData.docChanges().forEach((result: any) => {
          result.push(result.doc.data())
        });
      }
      else {
        this.hasMoreParlours = false;
      }
      return result;
    });
  }

  async getParlourById(_id: string | undefined): Promise<any> {
    const docRef = doc(collection(this.firestore, 'parlour'), _id);
    return await getDoc(docRef);
  }

  async fetchUserParlour(userId: string | any): Promise<any> {
    const queryRef = query(this.collectionRef, where('isParlourActive', '==', true), where('userId', '==', userId));
    let parlour = {}
    await onSnapshot(queryRef, (snapshotData: any) => {
      snapshotData.docChanges().forEach((document: any) => {
        if (document.doc.exists) {
          parlour = { ...document.doc.data(), _id: document.doc.id };
          this.profileParlour$.next(parlour)
        }
      })
    })
    return this.profileParlour$
  }


  async createParlour(parlour: any): Promise<any> {
    return (await addDoc(collection(this.firestore, 'parlour'), parlour)).id
  }

  async updateParlour(_id: string | undefined, payload: any) {
    const docRef = doc(this.collectionRef, _id);
    return await updateDoc(docRef, payload);
  }

  async updateUserParlourPictures(_id?: string, files?: any[]): Promise<any> {
    let counter = 0
    let downloadUrls: any[] = []
    files?.forEach(async (file: File) => {
      if (counter >= 0 && counter < 3) {
        let path = 'parlour/gallary/' + _id + '/' + Math.random() + file?.name
        let storageRef = ref(this.storage, path)

        const uploadParlourPicture = await uploadBytes(storageRef, file)
        const downloadUrl = await getDownloadURL(uploadParlourPicture.ref)
        await this.getUrls(downloadUrl).then(url => downloadUrls.push(url))
        counter++;
      }
    })
    const docRef = doc(this.collectionRef, _id);
    setTimeout(() => {
      return updateDoc(docRef, { gallaryPics: [...downloadUrls] });
    }, 5000)
  }

  async updateUserParlourCoverPicture(_id?: string, files?: any[]): Promise<any> {
    let counter = 0
    let downloadUrls: any
    files?.forEach(async (file: File) => {
      if (counter >= 0 && counter < 1) {
        let path = 'parlour/gallary/cover/' + _id + '/' + Math.random() + file?.name
        let storageRef = ref(this.storage, path)

        const uploadParlourPicture = await uploadBytes(storageRef, file)
        const downloadUrl = await getDownloadURL(uploadParlourPicture.ref)
        await this.getUrls(downloadUrl).then(url => downloadUrls = url)
        const docRef = doc(this.collectionRef, _id);
        await this.getUrls(downloadUrl).then(url => updateDoc(docRef, { businessCoverPicture: arrayUnion(url) }))
        counter++;
      }
    })

    // setTimeout(() => {
    //   return updateDoc(docRef, { businessCoverPicture: arrayUnion(downloadUrls) });
    // }, 5000)
  }

  async getUrls(url: any): Promise<any[]> {
    return await new Promise((resolve, reject) => resolve(url))
  }

  async fetchUserParlourID(userId: string | any): Promise<any> {
    return new Promise((resolve, reject) => {
    const queryRef = query(this.collectionRef, where('isParlourActive', '==', true), where('userId', '==', userId));
      onSnapshot(queryRef, (snapshotData: any) => {
        if(snapshotData.docChanges().length > 0){
        snapshotData.docChanges().forEach((document: any) => {
          if(document.type == 'added') {
            resolve(document.doc.id)
          }
        })
      }
      else {
         reject("PARLOUR NOT FOUND")
       }
      })
    })
  }

  async fetchUserParlourByID(userId: string | any): Promise<any> {
    const queryRef = query(this.collectionRef, where('isParlourActive', '==', true), where('userId', '==', userId));
    return new Promise((resolve, reject) => {
      onSnapshot(queryRef, (snapshotData: any) => {
        snapshotData.docChanges().forEach((document: any) => {
          if (document.doc.data()) {
            let result = { ... document.doc.data(), id: document.doc.id}
            resolve(result)
          }
        })
      })
    })
  }

  async fetchParlours(lastRecord: any = null, isInitial = true, professions: string[] = [], locations: string[] = []) {
    
    let queryRef: any;
    if ((professions?.length != 0 || locations?.length != 0) && isInitial) {
      this.data = []
      // queryRef = query(this.collectionRef, orderBy('serviceStartDate', 'desc'), limit(this.pageSize), (where('serviceCategory', 'array-contains-any', professions) || where('location', 'array-contains-any', locations) ), where('isServiceActive', '==', true))
      queryRef = query(this.collectionRef, orderBy('palourCreatedDate', 'desc'), limit(this.pageSize), ...(professions.length > 0 ? [where('businessCategory', 'array-contains-any', professions)] : []),...(locations.length > 0 ? [where('location', 'array-contains-any', locations)] : []) , where('isParlourActive', '==', true))
    }
    
    if ((professions?.length != 0 || locations?.length != 0) && !isInitial) {
      this.data = []
      // queryRef = query(this.collectionRef,orderBy('serviceStartDate', 'desc'), limit(this.pageSize), startAfter(lastRecord), (where('serviceCategory', 'array-contains-any', professions) || where('location', 'array-contains-any', locations)), where('isServiceActive', '==', true))
      queryRef = query(this.collectionRef,orderBy('palourCreatedDate', 'desc'), limit(this.pageSize), startAfter(lastRecord),  ...(professions.length > 0 ? [where('businessCategory', 'array-contains-any', professions)] : []),...(locations.length > 0 ? [where('location', 'array-contains-any', locations)] : []), where('isParlourActive', '==', true))
    }
    

    if(professions?.length == 0 && locations?.length == 0 && !isInitial) {
      this.data = []
      queryRef = query(this.collectionRef, where('isParlourActive', '==', true), orderBy('palourCreatedDate', 'desc'), startAfter(lastRecord), limit(this.pageSize))
    }
    
    if(professions?.length == 0 && locations?.length == 0 && isInitial) {
      this.data = []
      queryRef = query(this.collectionRef, where('isParlourActive', '==', true), orderBy('palourCreatedDate', 'desc'), limit(this.pageSize))
    }
    return new Promise(async (resolve, reject) => {
      await onSnapshot(queryRef, (snapShotData: any) => {
        this.currentSize = snapShotData.docs.length;
        // if (snapShotData.docs.length >= pageSize) {
          this.lastParlourVisible$.next(snapShotData.docs[snapShotData.docs.length - 1]);
          console.log(snapShotData.docChanges().docs)
          // this.hasMoreServices = snapShotData.docs.length == this.pageSize;
          snapShotData.docChanges().forEach((response : any) => {
            let result : any = { ... response.doc.data(), _id : response.doc.id, type: response.type }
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
      })
      resolve(this.data)
    }) 
}

async addFeedback(payload: any): Promise<any> {
  return await addDoc(collection(this.firestore, 'parlourFeedbacks'), payload)
}


}

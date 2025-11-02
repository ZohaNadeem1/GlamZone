import { Injectable, OnInit } from '@angular/core';
import { Firestore, collection, query, where, addDoc, orderBy, onSnapshot } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class FeedsFirebaseService implements OnInit {

  collectionRef?: any;

  constructor(private firestore: Firestore) {
    this.collectionRef = collection(this.firestore, 'parlourFeedbacks')
  }

  ngOnInit(): void {
  
  }

async fetchFeeds(parlourId : string){
       let feeds : any = []
       const queryRef = query(this.collectionRef, orderBy('feedCreatedAt', 'desc'), where('parlourId', '==' , parlourId) && where('isFeedActive', '==', true))
       return new Promise((resolve, reject) => {
       onSnapshot(queryRef, async (snapshotData) => {
             await snapshotData.docChanges().forEach((response: any) => {
                  let result : any = { ... response.doc.data(), _id : response.doc.id, type: response.type }
                  if(result.type == 'modified'){
                    let index = feeds.findIndex((data : any) => data._id == result._id)
                    feeds.splice(index, 1, result)
                  }
                  else if (result.type == 'removed'){
                        let index = feeds.findIndex((data : any) => data._id == result._id)
                        feeds.splice(index, 1)
                  }
                  else {
                        feeds.unshift({... result})
                  }   
             })
          })
          resolve(feeds)
       })
} 

async addFeedback(payload: any): Promise<any> {
  return await addDoc(this.collectionRef, payload)
}


}

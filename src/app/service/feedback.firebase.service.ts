import { Injectable, OnInit } from '@angular/core';
import { Firestore, collection, query, where, getDocs, onSnapshot, addDoc, updateDoc, doc, deleteDoc } from '@angular/fire/firestore';


@Injectable({
  providedIn: 'root'
})
export class FeedbackFirebaseService implements OnInit {
  
  collectionRef?: any;


  constructor(private firestore: Firestore) {
    this.collectionRef = collection(this.firestore, 'feedback');
  }

  ngOnInit(): void {
  }

  async addFeedback(payload: any): Promise<any> {
    return await addDoc(this.collectionRef, payload)
  }


}

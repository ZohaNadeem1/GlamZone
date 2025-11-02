import { Injectable } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, sendEmailVerification, signInWithEmailAndPassword, updateProfile } from '@angular/fire/auth';
import { Login } from '../model/login.model';
import { Signup } from '../model/signup.user.model';
import { BehaviorSubject, Observable } from 'rxjs';
import { LoginUser } from '../model/login.user';
import { ParlourFirebaseService } from './parlour.firebase.service';
import { ProfileFirebaseService } from './profile.firebase.service';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
        loginProfilePicture$ = new BehaviorSubject('');
        loginStatus = false;
        isLogin$ : BehaviorSubject<boolean> = new BehaviorSubject(false) 
        currentUser$ : BehaviorSubject<LoginUser | any> = new BehaviorSubject(null)

        constructor(private auth : Auth, private profileService : ProfileFirebaseService, private parlourService : ParlourFirebaseService) { }

        async signupWithUserEmailAndPassword(payload : Signup) : Promise<any>{
          const credentials = await createUserWithEmailAndPassword(this.auth, payload.email, payload.password);
          await updateProfile(credentials.user, { ... { firstName : payload.firstName, lastName : payload.lastName, displayName : payload.firstName + ' ' + payload.lastName}})
          await sendEmailVerification(credentials.user)
          return credentials
        }


        async loginWithUserEmailAndPassword(loginPayload : Login): Promise<any> {
          return await signInWithEmailAndPassword(this.auth, loginPayload.email, loginPayload.password).then((response:any) => {
                console.log(response)
                if (response != undefined && response.user.emailVerified){
                    let userDetails : LoginUser = {
                                                      uid: response.user.uid,
                                                      displayName: response.user.displayName,
                                                      email: response.user.email,
                                                      accessToken: response.user.accessToken,
                                                      exprireAt: response.user.stsTokenManager.expirationTime,
                                                      isLogin: true
                                                   }
                    localStorage.setItem('userDetails', JSON.stringify(userDetails))
                    localStorage.setItem('loginUserId', response.user.uid);
                    localStorage.setItem('isUserLogin', 'true');
                    this.currentUser$.next(userDetails)
                    this.loginStatus = true;
                    this.isLogin$.next(true)

                    this.parlourService.fetchUserParlourByID(response.user.uid).then((parlour : any) =>
                      localStorage.setItem('userParlour', JSON.stringify(parlour))
                    ) 
                                            
                    this.profileService.fetchUserProfile(response.user.uid).then(user => {
                      user.subscribe((result : any) => {
                        if(result){
                          if(result?.profileImage){
                            this.loginProfilePicture$.next(result?.profileImage)
                          }
                          console.log('Login user', result)
                          localStorage.setItem('fullUserDetails', JSON.stringify(result))
                        }
                      })
                    })
                    

                }
                return this.currentUser$;
          })
        }

        get currentUser() : LoginUser  {
            return this.currentUser$.value
        }

        get userLogin() : Observable<boolean> {
            return this.isLogin$
        }

}

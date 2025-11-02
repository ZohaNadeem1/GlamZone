// import { NgModule } from '@angular/core';
// import { BrowserModule } from '@angular/platform-browser';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// import { AppRoutingModule } from './app-routing.module';
// import { AppComponent } from './app.component';
// import { SearchJobsPipe } from './pipes/search-jobs.pipe';
// import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
// import { provideFirestore, getFirestore } from '@angular/fire/firestore';
// import { environement } from './environment';
// import { ParloursModule } from './pages/parlours/parlours.module';
// import { JobsModule } from './pages/jobs/jobs.module';
// import { AuthenticationModule } from './authentication/Authentication.module';
// import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// import { HeaderComponent } from './components/header/header.component';
// import { GoogleMapsModule } from '@angular/google-maps';
// import { ProfileModule } from './pages/profile/profile.module';
// import { AvatarModule } from 'primeng/avatar';
// import { ServicesModule } from './pages/services/services.module';

// import { provideStorage, getStorage} from '@angular/fire/storage'
// import { ContactComponent } from './pages/contact/contact.component';


// import { AboutUsComponent } from './pages/about-us/about-us.component';

// import { PasswordModule } from 'primeng/password';
// import { HomeComponent } from './pages/home/home/home.component';
// import { ImageModule } from 'primeng/image';
// import { getAuth, provideAuth } from '@angular/fire/auth';
// import { AuthenticationGuardService } from './guard/AuthenticationGuardService';

// import { FooterComponent } from './components/footer/footer.component';

// import { CarouselModule } from 'primeng/carousel';

// import { NgxUiLoaderConfig, NgxUiLoaderModule, PB_DIRECTION, POSITION, SPINNER } from 'ngx-ui-loader';
// import { ServiceCardComponent } from './pages/services/service-card/service-card.component';
// import { MyBookingsComponent } from './pages/my-bookings/my-bookings.component';
// import { NgApexchartsModule } from 'ng-apexcharts';

// export const ngxUiLoaderConfig: NgxUiLoaderConfig = {
//   bgsColor: "red",
//   bgsPosition: POSITION.bottomRight,
//   bgsSize: 40,
//   text: 'Glamzone',
//   bgsType: SPINNER.threeStrings, // background spinner type
//   fgsType: SPINNER.threeStrings, // foreground spinner type
//   pbDirection: PB_DIRECTION.leftToRight, // progress bar direction
//   pbThickness: 2, // progress bar thickness
// };

// @NgModule({
//   declarations: [
//     AppComponent,
//     ContactComponent,
//     HeaderComponent,
//     SearchJobsPipe,
//     AboutUsComponent,
//     MyBookingsComponent,
//     HomeComponent,
//     FooterComponent
//   ],
//   imports: [
//     BrowserModule,
//     BrowserAnimationsModule,
//     AppRoutingModule,
//     ParloursModule,
//     JobsModule,
//     ServicesModule,
//     ProfileModule,
//     AvatarModule,
//     ReactiveFormsModule,
//     AuthenticationModule,
//     FormsModule,
//     ImageModule,
//     GoogleMapsModule,
//     CarouselModule,
//     NgxUiLoaderModule.forRoot(ngxUiLoaderConfig),
//     PasswordModule,
//     provideFirestore(() => getFirestore()),
//     provideStorage(() => getStorage()),
//     provideAuth(() => getAuth()),
//     provideFirebaseApp(() => initializeApp(environement.firebase))
//   ],
//   providers: [AuthenticationGuardService],
//   bootstrap: [AppComponent]
// })
// export class AppModule { }

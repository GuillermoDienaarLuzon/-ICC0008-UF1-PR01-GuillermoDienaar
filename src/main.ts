import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { provideIonicAngular } from '@ionic/angular/standalone';
import { provideHttpClient } from '@angular/common/http';

// Conexiones Firebase
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { firebaseConfig } from './firebase';

// Componentes de las pantallas
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { DestinationListComponent } from './destination-list/destination-list.component';
import { DestinationDetailComponent } from './destination-detail/destination-detail.component';

// RUTAS
const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'home', component: DestinationListComponent },
  { path: 'destination-detail/:id', component: DestinationDetailComponent },
];

// COMPONENTE RAIZ
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonicModule],
  template: `<ion-app><ion-router-outlet></ion-router-outlet></ion-app>`,
})
export class App {}

// ARRANQUE
bootstrapApplication(App, {
  providers: [
    provideRouter(routes),         // Activa la navegacion entre pantallas
    provideIonicAngular({}),       // Carga el motor de Ionic
    provideHttpClient(),          // Permite traer datos de APIs externas (paises)
    
    // Conexion con la base de datos de Firebase
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideFirestore(() => getFirestore()),
  ],
});
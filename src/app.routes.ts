import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { DestinationListComponent } from './destination-list/destination-list.component';
import { DestinationDetailComponent } from './destination-detail/destination-detail.component';

/**
 * CONFIGURACION DE RUTAS (Navegacion)
 * Aquí definimos qué componente se muestra según la direccion URL.
 */
export const routes: Routes = [
  // Si la ruta esta vacia, redirige automaticamente al login
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  
  // Ruta para la pantalla de inicio de sesión
  { path: 'login', component: LoginComponent },
  
  // Ruta para la pantalla de registro de nuevos usuarios
  { path: 'register', component: RegisterComponent },
  
  // Ruta principal donde se ve la lista de paises (Home)
  { path: 'home', component: DestinationListComponent },
  
  // Ruta de detalle: el ':id' es un parametro dinámico (el codigo del pais)
  { path: 'destination-detail/:id', component: DestinationDetailComponent },
];
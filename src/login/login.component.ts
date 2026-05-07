import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'src-login',
  templateUrl: './login.component.html',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class LoginComponent {
  email: string = '';
  pass: string = '';

  constructor(private router: Router) {}

  onLogin() {
    // Acceder home
    this.router.navigate(['/home']);
  }
  
  goToRegister() {
    // Acceder pagina de registro
    this.router.navigate(['/register']);
  }
}


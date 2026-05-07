import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'src-register',
  templateUrl: './register.component.html',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class RegisterComponent {
  constructor(private router: Router) {}

  onRegister() {
    // Una vez registrados acceder al login
    this.router.navigate(['/login']);
  }
}


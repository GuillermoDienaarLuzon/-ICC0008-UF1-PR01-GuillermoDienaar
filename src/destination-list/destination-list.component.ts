import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { cameraOutline, shareSocialOutline } from 'ionicons/icons';
import { CountriesService } from '../services/countries.service';

@Component({
  selector: 'src-destination-list',
  templateUrl: './destination-list.component.html',
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class DestinationListComponent implements OnInit {
  destinos: any[] = []; // Aqui guardaremos los paises cargados

  constructor(
    private router: Router,
    private countriesService: CountriesService,
    private cdr: ChangeDetectorRef // Ayuda a que la pantalla se actualice al recibir datos
  ) {
    addIcons({ cameraOutline, shareSocialOutline });
  }

  ngOnInit() {
    // Pedimos los paises al servicio al iniciar
    this.countriesService.getCountries().subscribe({
      next: (res) => {
        this.destinos = res;
        this.cdr.detectChanges(); // Refresca la vista
      },
      error: () => {
        // En caso de error, mostramos un mensaje
        this.destinos = [{ name: { common: 'Error de Red' }, flags: { png: '' }, cca3: 'ERR' }];
        this.cdr.detectChanges();
      }
    });
  }

  // Navega a la pagina de detalle pasando el ID del país
  verDetalle(cca3: string) {
    this.router.navigate(['/destination-detail', cca3]);
  }

  openCamera(ev: any) { ev.stopPropagation(); } // Evita que al hacer clic se abra el detalle
  share(ev: any, nombre: string) { ev.stopPropagation(); }
}
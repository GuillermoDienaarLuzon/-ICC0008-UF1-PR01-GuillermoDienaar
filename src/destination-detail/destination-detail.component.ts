import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { addIcons } from 'ionicons';
import * as icons from 'ionicons/icons';
import { CountriesService } from '../services/countries.service';
import { FavoriteService } from '../services/favorite.service'; 

@Component({
  selector: 'src-destination-detail',
  templateUrl: './destination-detail.component.html',
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class DestinationDetailComponent implements OnInit {
  paisSeleccionado: any; // Datos del pais actual
  isFavorite = false;    // ¿Esta en favoritos?

  constructor(
    private route: ActivatedRoute,       // Para leer el ID de la URL
    private countriesService: CountriesService, 
    private favService: FavoriteService, // Servicio de Firebase
    private cdr: ChangeDetectorRef       // Refresca la pantalla
  ) {
    addIcons({ ...icons }); // Carga los iconos
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id'); // Extrae el ID de la URL
    if (id) {
      // Obtiene datos del pais desde la API
      this.countriesService.getCountryByCca3(id).subscribe(p => {
        this.paisSeleccionado = {
          cca3: p.cca3 || id,
          name: p.name.common,
          flag: p.flags.png,
          capital: p.capital?.[0] || 'N/A',
          region: p.region,
          population: p.population,
          languages: p.languages ? Object.values(p.languages).join(', ') : 'N/A'
        };
        this.cdr.detectChanges();
      });

      // Pregunta a Firebase si este pais ya es favorito
      this.favService.get(id).subscribe(res => {
        this.isFavorite = !!res; // Si 'res' tiene algo, es true
        this.cdr.detectChanges();
      });
    }
  }

  // Guarda o borra el pais de la base de datos
  async toggleFavorite() {
    if (!this.paisSeleccionado) return;
    
    // Si ya es favorito lo borra, si no, lo añade
    this.isFavorite ? 
      await this.favService.remove(this.paisSeleccionado.cca3) : 
      await this.favService.add(this.paisSeleccionado);
    
    this.isFavorite = !this.isFavorite; // Cambia el estado visual
    this.cdr.detectChanges();
  }
}
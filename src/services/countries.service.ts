import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CountriesService {
  private url = 'https://restcountries.com/v3.1';

  constructor(private http: HttpClient) {}

  // Trae la lista de todos los paises (solo los campos necesarios)
  getCountries(): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}/all?fields=name,capital,flags,region,cca3`);
  }

  // Trae un solo pais usando su codigo (ej: 'ESP')
  getCountryByCca3(cca3: string): Observable<any> {
    return this.http.get<any>(`${this.url}/alpha/${cca3}?fields=name,capital,flags,region,population,languages,currencies`).pipe(
      // La API a veces devuelve un array, tomamos el primer elemento [0]
      map(res => Array.isArray(res) ? res[0] : res)
    );
  }
}
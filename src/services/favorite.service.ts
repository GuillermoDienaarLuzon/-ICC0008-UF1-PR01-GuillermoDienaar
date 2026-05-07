import { Injectable } from '@angular/core';
import { Firestore, doc, setDoc, deleteDoc, docData } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class FavoriteService {
  constructor(private db: Firestore) {}

  // Crea o actualiza un documento en la coleccion 'favoritos' usando el cca3 como ID
  add(pais: any) {
    const ref = doc(this.db, `favoritos/${pais.cca3}`);
    return setDoc(ref, pais);
  }

  // Borra el documento por ID
  remove(id: string) {
    const ref = doc(this.db, `favoritos/${id}`);
    return deleteDoc(ref);
  }

  // Escucha los cambios de un documento especifico
  get(id: string) {
    const ref = doc(this.db, `favoritos/${id}`);
    return docData(ref);
  }
}
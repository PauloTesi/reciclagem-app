import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from '@angular/fire/firestore';
import { Observable, from } from 'rxjs';

export interface Material { id?: string; nome: string; precoPorKg: number; }

@Injectable({ providedIn: 'root' })
export class MateriaisService {
  private col = collection(this.firestore, 'materiais');

  constructor(private firestore: Firestore) {}

  getAll(): Observable<Material[]> {
    return from(getDocs(this.col).then(s => s.docs.map(d => ({ id: d.id, ...d.data() } as Material))));
  }

  add(m: Omit<Material, 'id'>): Observable<string> {
    return from(addDoc(this.col, m).then(ref => ref.id));
  }

  update(m: Material): Observable<void> {
    return from(updateDoc(doc(this.firestore, `materiais/${m.id}`), m));
  }

  delete(id: string): Observable<void> {
    return from(deleteDoc(doc(this.firestore, `materiais/${id}`)));
  }
}
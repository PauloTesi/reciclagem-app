import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, query, where, getDocs, orderBy } from '@angular/fire/firestore';
import { Observable, from } from 'rxjs';

export interface Transacao { id?: string; materialId: string; tipo: 'COMPRA' | 'VENDA'; pesoKg: number; valorTotal: number; dataHora: Date; usuarioId: string; }

@Injectable({ providedIn: 'root' })
export class TransacoesService {
  private col = collection(this.firestore, 'transacoes');

  constructor(private firestore: Firestore) {}

  add(t: Omit<Transacao, 'id' | 'dataHora'>): Observable<string> {
    const full = { ...t, dataHora: new Date() };
    return from(addDoc(this.col, full).then(ref => ref.id));
  }

  getByPeriodo(periodo: 'SEMANAL' | 'MENSAL' | 'ANUAL'): Observable<Transacao[]> {
    const agora = new Date();
    let inicio: Date;
    switch (periodo) {
      case 'SEMANAL': inicio = new Date(agora.getTime() - 7 * 24 * 60 * 60 * 1000); break;
      case 'MENSAL': inicio = new Date(agora.getTime() - 30 * 24 * 60 * 60 * 1000); break;
      case 'ANUAL': inicio = new Date(agora.getTime() - 365 * 24 * 60 * 60 * 1000); break;
    }
    const q = query(this.col, where('dataHora', '>=', inicio), orderBy('dataHora', 'desc'));
    return from(getDocs(q).then(s => s.docs.map(d => ({ id: d.id, ...d.data() } as Transacao))));
  }
}
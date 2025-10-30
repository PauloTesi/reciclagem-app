import { Injectable } from '@angular/core';
import { Auth, signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged } from '@angular/fire/auth';
import { Firestore, doc, getDoc, setDoc } from '@angular/fire/firestore';
import { Observable, BehaviorSubject } from 'rxjs';

export interface Usuario { id: string; email: string; nome: string; perfil: 'ADMIN' | 'OPERADOR'; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userSubject = new BehaviorSubject<Usuario | null>(null);
  user$ = this.userSubject.asObservable();

  constructor(private auth: Auth, private firestore: Firestore) {
    onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDoc = doc(this.firestore, `usuarios/${firebaseUser.uid}`);
        const snap = await getDoc(userDoc);
        if (snap.exists()) {
          this.userSubject.next({ id: firebaseUser.uid, ...snap.data() } as Usuario);
        } else {
          const novo: Usuario = { id: firebaseUser.uid, email: firebaseUser.email!, nome: firebaseUser.displayName || '', perfil: 'OPERADOR' };
          await setDoc(userDoc, novo);
          this.userSubject.next(novo);
        }
      } else {
        this.userSubject.next(null);
      }
    });
  }

  login() {
    const provider = new GoogleAuthProvider();
    return signInWithPopup(this.auth, provider);
  }

  logout() {
    return signOut(this.auth);
  }

  isAdmin() {
    return this.userSubject.value?.perfil === 'ADMIN';
  }
}
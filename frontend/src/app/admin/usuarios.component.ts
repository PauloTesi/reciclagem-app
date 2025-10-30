import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MateriaisService, Material } from '../services/materiais.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-materiais',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatTableModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatCardModule],
  template: `
    <mat-card *ngIf="auth.isAdmin()">
      <mat-card-header><mat-card-title>CRUD Materiais</mat-card-title></mat-card-header>
      <mat-card-content>
        <form [formGroup]="form" (ngSubmit)="salvar()">
          <mat-form-field><input matInput formControlName="nome" placeholder="Nome"></mat-form-field>
          <mat-form-field><input matInput type="number" formControlName="precoPorKg" placeholder="Preço/kg"></mat-form-field>
          <button mat-button type="submit">Salvar</button>
        </form>
        <table mat-table [dataSource]="materiais">
          <ng-container matColumnDef="nome"><th mat-header-cell *matHeaderCellDef>Nome</th><td mat-cell *matCellDef="let m">{{m.nome}}</td></ng-container>
          <ng-container matColumnDef="preco"><th mat-header-cell *matHeaderCellDef>Preço</th><td mat-cell *matCellDef="let m">R$ {{m.precoPorKg}}</td></ng-container>
          <ng-container matColumnDef="actions"><th mat-header-cell *matHeaderCellDef>Ações</th><td mat-cell *matCellDef="let m">
            <button mat-button (click)="editar(m)">Editar</button>
            <button mat-button color="warn" (click)="deletar(m.id!)">Deletar</button>
          </td></ng-container>
          <tr mat-header-row *matHeaderRowDef="columns"></tr>
          <tr mat-row *matRowDef="let row; columns: columns"></tr>
        </table>
      </mat-card-content>
    </mat-card>
  `
})
export class MateriaisComponent implements OnInit {
  form = this.fb.group({
    nome: ['', Validators.required],
    precoPorKg: [0, Validators.required]
  });
  materiais: Material[] = [];
  columns = ['nome', 'preco', 'actions'];

  constructor(private svc: MateriaisService, public auth: AuthService, private fb: FormBuilder) {}

  ngOnInit() {
    this.svc.getAll().subscribe(data => this.materiais = data);
  }

  salvar() {
    if (this.form.valid) {
      const m: Material = this.form.value as any;
      if (m.id) this.svc.update(m).subscribe();
      else this.svc.add(m).subscribe(() => this.ngOnInit());
    }
  }

  editar(m: Material) {
    this.form.patchValue(m);
  }

  deletar(id: string) {
    this.svc.delete(id).subscribe(() => this.ngOnInit());
  }
}
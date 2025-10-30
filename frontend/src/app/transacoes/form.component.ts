import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MateriaisService, Material } from '../services/materiais.service';
import { TransacoesService, Transacao } from '../services/transacoes.service';
import { AuthService } from '../services/auth.service';
import { BluetoothCore } from '@manekinekko/angular-web-bluetooth';

@Component({
  selector: 'app-transacao-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatRadioModule, MatButtonModule, MatCardModule],
  template: `
    <mat-card>
      <mat-card-header><mat-card-title>Registrar Pesagem</mat-card-title></mat-card-header>
      <mat-card-content>
        <form [formGroup]="form" (ngSubmit)="salvar()">
          <mat-form-field><mat-select formControlName="materialId" placeholder="Material">
            <mat-option *ngFor="let m of materiais" [value]="m.id!">{{ m.nome }} (R$ {{ m.precoPorKg }}/kg)</mat-option>
          </mat-select></mat-form-field>
          <mat-radio-group formControlName="tipo">
            <mat-radio-button value="COMPRA">Compra</mat-radio-button>
            <mat-radio-button value="VENDA">Venda</mat-radio-button>
          </mat-radio-group>
          <mat-form-field><input matInput type="number" formControlName="pesoKg" placeholder="Peso (kg)"></mat-form-field>
          <button mat-button type="button" (click)="conectarBalanca()">Conectar Balança</button>
          <button mat-raised-button color="primary" type="submit">Registrar</button>
        </form>
      </mat-card-content>
    </mat-card>
  `
})
export class TransacaoFormComponent implements OnInit {
  form = this.fb.group({
    materialId: ['', Validators.required],
    tipo: ['COMPRA', Validators.required],
    pesoKg: [0, [Validators.required, Validators.min(0.01)]]
  });
  materiais: Material[] = [];

  constructor(
    private fb: FormBuilder,
    private materiaisSvc: MateriaisService,
    private transacoesSvc: TransacoesService,
    public auth: AuthService,
    private ble: BluetoothCore
  ) {}

  ngOnInit() {
    this.materiaisSvc.getAll().subscribe(data => this.materiais = data);
  }

  salvar() {
    if (this.form.valid) {
      const t: Transacao = { ...this.form.value, usuarioId: this.auth.user$.value!.id! };
      this.transacoesSvc.add(t).subscribe(id => alert('Registrado! ID: ' + id));
    }
  }

  conectarBalanca() {
    this.ble.scan({ filters: [{ services: ['0000180f-0000-1000-8000-00805f9b34fb'] }] }).subscribe(device => {
      this.ble.connectDevice(device).then(() => {
        this.ble.streamValues$().subscribe(value => {
          const peso = parseFloat(new TextDecoder().decode(value));
          this.form.patchValue({ pesoKg: peso });
        });
      });
    });
  }
}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { TransacoesService } from '../services/transacoes.service';
import { ChartConfiguration, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatFormFieldModule, MatSelectModule, MatButtonModule, BaseChartDirective],
  template: `
    <mat-card>
      <mat-card-header><mat-card-title>Relatórios</mat-card-title></mat-card-header>
      <mat-card-content>
        <mat-form-field><mat-select [formControl]="periodoCtrl" (selectionChange)="carregar()">
          <mat-option value="SEMANAL">Semanal</mat-option>
          <mat-option value="MENSAL">Mensal</mat-option>
          <mat-option value="ANUAL">Anual</mat-option>
        </mat-select></mat-form-field>
        <div style="display: flex; gap: 20px;">
          <canvas baseChart [data]="pieData" [type]="pieType"></canvas>
          <canvas baseChart [data]="barData" [type]="barType"></canvas>
        </div>
        <p>Total Peso: {{ totalPeso }} kg | Valor: R$ {{ totalValor.toFixed(2) }} | Qtd: {{ qtd }}</p>
      </mat-card-content>
    </mat-card>
  `
})
export class DashboardComponent implements OnInit {
  periodoCtrl = new FormControl('MENSAL' as const);
  totalPeso = 0;
  totalValor = 0;
  qtd = 0;

  pieType: ChartType = 'pie';
  barType: ChartType = 'bar';
  pieData: ChartConfiguration['data'] = { labels: [], datasets: [{ data: [] }] };
  barData: ChartConfiguration['data'] = { labels: ['Peso', 'Valor'], datasets: [{ data: [] }] };

  constructor(private svc: TransacoesService) {}

  ngOnInit() { this.carregar(); }

  carregar() {
    this.svc.getByPeriodo(this.periodoCtrl.value!).subscribe(data => {
      this.totalPeso = data.reduce((s, t) => s + t.pesoKg, 0);
      this.totalValor = data.reduce((s, t) => s + t.valorTotal, 0);
      this.qtd = data.length;

      // Pie por material
      const porMat = data.reduce((acc, t) => {
        acc[t.materialId] = (acc[t.materialId] || 0) + t.pesoKg;
        return acc;
      }, {});
      this.pieData = { labels: Object.keys(porMat), datasets: [{ data: Object.values(porMat) }] };

      // Bar totais
      this.barData = { datasets: [{ data: [this.totalPeso, this.totalValor] }] };
    });
  }
}
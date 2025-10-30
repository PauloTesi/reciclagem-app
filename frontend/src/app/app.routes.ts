import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component';
import { TransacaoFormComponent } from './transacoes/form.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MateriaisComponent } from './admin/materiais.component';
import { UsuariosComponent } from './admin/usuarios.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'transacoes', component: TransacaoFormComponent, canActivate: [AuthGuard] },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'admin/materiais', component: MateriaisComponent, canActivate: [AuthGuard] },
  { path: 'admin/usuarios', component: UsuariosComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '/login' }
];
import { Routes } from '@angular/router';
import { LandingComponent } from './app/components/landing.component';
import { DashboardComponent } from './app/components/dashboard.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: '**', redirectTo: '' }
];

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="container">
    <h2>Developer Dashboard</h2>
    <p>Sample usage metrics (mock):</p>
    <div class="card">
      <div *ngIf="metrics.length">
        <div style="display:flex; gap:8px; align-items:flex-end; height:120px;">
          <div *ngFor="let m of metrics" class="bar" [style.height.%]="m*3"
               style="width:30px; background:#4f6ef7; border-radius:6px"></div>
        </div>
      </div>
      <div *ngIf="!metrics.length">Loading...</div>
    </div>
  </div>
  `
})
export class DashboardComponent implements OnInit {
  metrics: number[] = [];
  constructor(private api: ApiService) {}
  ngOnInit(): void {
    this.api.getMetrics().subscribe((m:any)=> this.metrics = m);
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatCardModule, MatIconModule],
  template: `
  <div class="container">
    <nav class="nav">
      <div><strong>Violetis® Cloud</strong></div>
      <div>
        <a href="#">Home</a>
        <a href="#">About Us</a>
        <a href="#">Services</a>
        <a href="#">Contact Us</a>
      </div>
    </nav>

    <section class="hero section">
      <div>
        <h1>Run Your AI Workloads<br>with Confidence</h1>
        <p>Cloud infrastructure made simple for startups and small teams.</p>
        <div class="cta">
          <button mat-raised-button color="primary" (click)="scrollToPricing()">Get Started</button>
          <button mat-raised-button (click)="goDashboard()">Explore Now</button>
        </div>
      </div>
      <div class="card">
        <h3>Your AI Infrastructure at a Glance</h3>
        <p>All your critical metrics and controls, centralized in one clear view.</p>
        <div class="grid-2" style="margin-top:12px">
          <div class="card"><strong>Compute</strong><br>Scale GPU / CPU</div>
          <div class="card"><strong>Storage</strong><br>Manage buckets</div>
        </div>
      </div>
    </section>

    <section class="section">
      <h2>Everything You Need to Launch AI at Scale</h2>
      <div class="grid-3" style="margin-top:12px">
        <div class="card"><strong>AI-Ready Compute</strong><br>Run text, image, speech models with optimized hardware.</div>
        <div class="card"><strong>Transparent Pricing</strong><br>Know exactly what you're paying for — no surprises.</div>
        <div class="card"><strong>Global Scaling</strong><br>Deploy worldwide with low-latency support.</div>
      </div>
    </section>

    <section class="section card">
      <div class="grid-2">
        <div>
          <h3>Test, Integrate, and Scale with AI APIs</h3>
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <label>Enter Prompt here...</label>
            <textarea rows="4" formControlName="prompt" placeholder="e.g., Summarize today's news"></textarea>
            <div style="margin-top:12px">
              <button mat-raised-button color="primary" [disabled]="form.invalid || testing">Generate</button>
            </div>
          </form>
          <div *ngIf="result" style="margin-top:12px" class="card">{{result}}</div>
        </div>
        <div>
          <h3>Full Control for Developers</h3>
          <div class="grid-2">
            <div class="card">CLI & Dev Console</div>
            <div class="card">IAC & CI/CD</div>
            <div class="card">Granular Access</div>
            <div class="card">Real-Time Monitoring</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="pricing">
      <h2>Flexible Pricing Plans!</h2>
      <div class="grid-3" style="margin-top:12px">
        <div class="card" *ngFor="let p of pricing">
          <h3>{{p.name}}</h3>
          <div style="font-size:36px; font-weight:700">{{p.price}}</div>
          <ul>
            <li *ngFor="let f of p.features">{{f}}</li>
          </ul>
          <button mat-raised-button color="primary">Choose this plan</button>
        </div>
      </div>
    </section>

    <footer class="footer">
      Ready to Power Your AI Workloads? — Get Started
    </footer>
  </div>
  `
})
export class LandingComponent {
  pricing: any[] = [];
  form = new FormGroup({ prompt: new FormControl('', [Validators.required, Validators.minLength(3)]) });
  testing = false;
  result = '';

  constructor(private api: ApiService) {
    this.api.getPricing().subscribe(p => this.pricing = p);
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.testing = true;
    this.api.testPrompt(this.form.value.prompt as string).subscribe({
      next: (res:any) => { this.result = res.result; this.testing = false; },
      error: () => { this.result = 'Error testing prompt'; this.testing = false; }
    });
  }

  scrollToPricing() {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  }

  goDashboard() {
    window.location.href = '/dashboard';
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  base = 'http://localhost:8080/api';
  constructor(private http: HttpClient){}

  login(username:string, password:string, role:string='Developer'): Observable<any> {
    return this.http.post(`${this.base}/auth/login`, {username, password, role});
  }
  getPricing(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/pricing`);
  }
  testPrompt(prompt: string): Observable<any> {
    return this.http.post(`${this.base}/prompt/test`, { prompt });
  }
  getMetrics(): Observable<any> {
    return this.http.get(`${this.base}/admin/metrics`);
  }
}

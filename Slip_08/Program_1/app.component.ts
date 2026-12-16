import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface ApiUser {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Users from API</h2>
    <p *ngIf="loading">Loading...</p>
    <p *ngIf="errorMessage">{{ errorMessage }}</p>
    <ul>
      <li *ngFor="let user of users">{{ user.name }} - {{ user.email }}</li>
    </ul>
  `
})
export class AppComponent implements OnInit {
  users: ApiUser[] = [];
  loading = true;
  errorMessage = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const users$: Observable<ApiUser[]> =
      this.http.get<ApiUser[]>('https://jsonplaceholder.typicode.com/users');

    users$.subscribe({
      next: data => {
        this.users = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to fetch data from API.';
        this.loading = false;
      }
    });
  }
}

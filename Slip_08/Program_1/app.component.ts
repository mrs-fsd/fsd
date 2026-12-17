
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, of } from 'rxjs';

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
    <h2>Friends List</h2>

    <ul>
      <li *ngFor="let user of users">
        {{ user.name }} - {{ user.email }}
      </li>
    </ul>
  `
})
export class AppComponent implements OnInit {

  users: ApiUser[] = [];

  ngOnInit(): void {

    const users$: Observable<ApiUser[]> = of([
      {
        id: 1,
        name: 'Manohar',
        email: 'manohar@gmail.com'
      },
      {
        id: 2,
        name: 'Rahul',
        email: 'rahul@gmail.com'
      },
      {
        id: 3,
        name: 'Akash',
        email: 'akash@gmail.com'
      },
      {
        id: 4,
        name: 'Sagar',
        email: 'sagar@gmail.com'
      }
    ]);

    users$.subscribe(data => {
      this.users = data;
    });
  }
}

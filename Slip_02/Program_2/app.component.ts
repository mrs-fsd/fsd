
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ApiUser {
  id: number;
  name: string;
  email: string;
  city: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Students Information</h2>

    <table border="1" cellpadding="10">
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>City</th>
      </tr>

      <tr *ngFor="let user of users">
        <td>{{ user.id }}</td>
        <td>{{ user.name }}</td>
        <td>{{ user.email }}</td>
        <td>{{ user.city }}</td>
      </tr>
    </table>
  `
})
export class AppComponent {

  users: ApiUser[] = [
    {
      id: 1,
      name: 'Rahul',
      email: 'rahul@gmail.com',
      city: 'Pune'
    },
    {
      id: 2,
      name: 'Akash',
      email: 'akash@gmail.com',
      city: 'Mumbai'
    },
    {
      id: 3,
      name: 'Rohit',
      email: 'rohit@gmail.com',
      city: 'Nashik'
    },
    {
      id: 4,
      name: 'Amit',
      email: 'amit@gmail.com',
      city: 'Nagpur'
    },
    {
      id: 5,
      name: 'Sagar',
      email: 'sagar@gmail.com',
      city: 'Pune'
    }
  ];

}

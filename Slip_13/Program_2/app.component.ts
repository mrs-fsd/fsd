

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Angular Input Example</h2>

    Enter Your Name:
    <input type="text" [(ngModel)]="name">

    <h3>Your Name is: {{name}}</h3>
  `
})
export class AppComponent {
  name: string = '';
}

import { Component } from '@angular/core';
import { StudentComponent } from './student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentComponent],
  template: `
    <h1>Parent Component</h1>
    <app-student [name]="'Rahul'" [age]="22"></app-student>
  `
})
export class AppComponent {}

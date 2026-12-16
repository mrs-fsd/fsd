import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-student',
  standalone: true,
  template: `
    <h2>Student Details</h2>
    <p>Name: {{ name }}</p>
    <p>Age: {{ age }}</p>
  `
})
export class StudentComponent {
  @Input() name = '';
  @Input() age = 0;
}

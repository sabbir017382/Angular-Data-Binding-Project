import { Component } from '@angular/core';

@Component({
  selector: 'app-twoway-binding',
  templateUrl: './twoway-binding.component.html',
  styleUrls: ['./twoway-binding.component.css'],
})
export class TwowayBindingComponent {
  // For 2-way binding
  name: string = ' ';

  // For property binding example
  display: boolean = false;

  // For event binding example
  message: string = '';

  count: number = 0;

  increment() {
    if (this.count < 10) {
      this.count++;
    }
  }

  decrement() {
    if (this.count > -10) {
      this.count--;
    }
  }

  onClick() {
    this.message = ` Welcome ${this.name}! You are ${this.count} years old.`;
  }
}

import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent {
  slogan: string = 'Welcome to our website!';
  title: string = 'My Angular Data Binding App';
  display: boolean = true;

  onClick() {
    this.display = false;
  }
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
}

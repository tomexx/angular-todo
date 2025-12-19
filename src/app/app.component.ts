import { Component } from '@angular/core';
import { TodoComponent } from '../components/todo/todo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodoComponent],
  template: `
    <app-todo></app-todo>
    <footer class="info">
      <p>Double-click to edit a todo</p>
      <p>
        Created by
        <a href="https://angular.io" target="_blank">Angular</a>
      </p>
      <p>Part of <a href="http://todomvc.com" target="_blank">TodoMVC</a></p>
    </footer>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class AppComponent {
  title = 'Angular Todo';
}


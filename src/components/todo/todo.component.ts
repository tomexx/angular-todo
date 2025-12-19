import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TodoService } from '../../services/todo.service';
import { TodoItemComponent } from '../todo-item/todo-item.component';
import { TodoFilter } from '../../models/todo.model';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule, TodoItemComponent],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css'
})
export class TodoComponent {
  private readonly todoService = inject(TodoService);

  // Expose service signals
  readonly todos = this.todoService.filteredTodos;
  readonly activeCount = this.todoService.activeCount;
  readonly completedCount = this.todoService.completedCount;
  readonly hasTodos = this.todoService.hasTodos;
  readonly allCompleted = this.todoService.allCompleted;
  readonly filter = this.todoService.filter;

  newTodoTitle = signal('');

  onAddTodo(): void {
    const title = this.newTodoTitle().trim();
    if (title) {
      this.todoService.addTodo(title);
      this.newTodoTitle.set('');
    }
  }

  onToggleTodo(id: string): void {
    this.todoService.toggleTodo(id);
  }

  onRemoveTodo(id: string): void {
    this.todoService.removeTodo(id);
  }

  onUpdateTodo(id: string, title: string): void {
    this.todoService.updateTodoTitle(id, title);
  }

  onToggleAll(): void {
    this.todoService.toggleAll();
  }

  onClearCompleted(): void {
    this.todoService.clearCompleted();
  }

  onSetFilter(filter: TodoFilter): void {
    this.todoService.setFilter(filter);
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.onAddTodo();
    }
  }
}


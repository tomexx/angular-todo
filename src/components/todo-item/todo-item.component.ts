import { Component, input, output, signal, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.css'
})
export class TodoItemComponent {
  todo = input.required<Todo>();
  
  toggle = output<string>();
  remove = output<string>();
  update = output<{ id: string; title: string }>();

  editing = signal(false);
  editTitle = signal('');

  constructor() {
    effect(() => {
      const todo = this.todo();
      this.editTitle.set(todo.title);
    });
  }

  onToggle(): void {
    this.toggle.emit(this.todo().id);
  }

  onRemove(): void {
    this.remove.emit(this.todo().id);
  }

  startEditing(): void {
    this.editing.set(true);
    this.editTitle.set(this.todo().title);
  }

  saveEdit(): void {
    const title = this.editTitle().trim();
    if (title && title !== this.todo().title) {
      this.update.emit({ id: this.todo().id, title });
    }
    this.editing.set(false);
  }

  cancelEdit(): void {
    this.editing.set(false);
    this.editTitle.set(this.todo().title);
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.saveEdit();
    } else if (event.key === 'Escape') {
      this.cancelEdit();
    }
  }
}


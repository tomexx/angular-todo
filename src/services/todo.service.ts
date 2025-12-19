import { Injectable, signal, computed, effect } from '@angular/core';
import { Todo, TodoFilter } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private readonly STORAGE_KEY = 'angular-todo-items';

  // State signals
  private readonly _todos = signal<Todo[]>([]);
  private readonly _filter = signal<TodoFilter>('all');

  // Public readonly signals
  readonly todos = this._todos.asReadonly();
  readonly filter = this._filter.asReadonly();

  // Computed signals
  readonly filteredTodos = computed(() => {
    const todos = this._todos();
    const filter = this._filter();

    switch (filter) {
      case 'active':
        return todos.filter((todo: Todo) => !todo.completed);
      case 'completed':
        return todos.filter((todo: Todo) => todo.completed);
      default:
        return todos;
    }
  });

  readonly activeCount = computed(() => 
    this._todos().filter((todo: Todo) => !todo.completed).length
  );

  readonly completedCount = computed(() => 
    this._todos().filter((todo: Todo) => todo.completed).length
  );

  readonly hasTodos = computed(() => this._todos().length > 0);

  readonly allCompleted = computed(() => 
    this._todos().length > 0 && this._todos().every((todo: Todo) => todo.completed)
  );

  constructor() {
    // Load todos from localStorage on initialization
    this.loadTodos();

    // Save todos to localStorage whenever they change
    effect(() => {
      const todos = this._todos();
      if (todos.length > 0 || localStorage.getItem(this.STORAGE_KEY)) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(todos));
      }
    });
  }

  addTodo(title: string): void {
    if (!title.trim()) {
      return;
    }

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: title.trim(),
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this._todos.update((todos: Todo[]) => [...todos, newTodo]);
  }

  removeTodo(id: string): void {
    this._todos.update((todos: Todo[]) => todos.filter((todo: Todo) => todo.id !== id));
  }

  toggleTodo(id: string): void {
    this._todos.update((todos: Todo[]) =>
      todos.map((todo: Todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
          : todo
      )
    );
  }

  updateTodoTitle(id: string, title: string): void {
    if (!title.trim()) {
      return;
    }

    this._todos.update((todos: Todo[]) =>
      todos.map((todo: Todo) =>
        todo.id === id
          ? { ...todo, title: title.trim(), updatedAt: new Date() }
          : todo
      )
    );
  }

  toggleAll(): void {
    const allCompleted = this.allCompleted();
    this._todos.update((todos: Todo[]) =>
      todos.map((todo: Todo) => ({
        ...todo,
        completed: !allCompleted,
        updatedAt: new Date()
      }))
    );
  }

  clearCompleted(): void {
    this._todos.update((todos: Todo[]) => todos.filter((todo: Todo) => !todo.completed));
  }

  setFilter(filter: TodoFilter): void {
    this._filter.set(filter);
  }

  private loadTodos(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const todos: Todo[] = JSON.parse(stored).map((todo: Partial<Todo> & { createdAt: string; updatedAt: string }) => ({
          ...todo,
          createdAt: new Date(todo.createdAt),
          updatedAt: new Date(todo.updatedAt)
        } as Todo));
        this._todos.set(todos);
      }
    } catch (error) {
      console.error('Failed to load todos from localStorage:', error);
    }
  }
}


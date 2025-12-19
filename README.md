# Angular Todo App

A modern, feature-rich Todo application built with Angular 21, following current best practices and using the latest Angular features.

## Features

- ✅ **Standalone Components** - Modern Angular architecture without NgModules
- ✅ **Signals** - Reactive state management using Angular Signals
- ✅ **New Control Flow** - Using `@if`, `@for`, and `@switch` syntax
- ✅ **TypeScript Strict Mode** - Full type safety
- ✅ **LocalStorage Persistence** - Todos are automatically saved
- ✅ **Filtering** - View all, active, or completed todos
- ✅ **Modern UI** - Clean, responsive design inspired by TodoMVC

## Tech Stack

- **Angular 21** - Latest version with all modern features
- **TypeScript 5.6** - TypeScript with strict mode
- **Signals** - For reactive state management
- **Standalone Components** - No NgModules needed
- **New Control Flow** - Modern template syntax

## Getting Started

### Prerequisites

- Node.js (v20 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:4200`

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
src/
├── app/
│   └── app.component.ts          # Root component
├── components/
│   ├── todo/
│   │   ├── todo.component.ts     # Main todo component
│   │   ├── todo.component.html
│   │   └── todo.component.css
│   └── todo-item/
│       ├── todo-item.component.ts # Individual todo item
│       ├── todo-item.component.html
│       └── todo-item.component.css
├── models/
│   └── todo.model.ts             # Todo interface and types
├── services/
│   └── todo.service.ts           # Todo service with signals
├── main.ts                        # Application bootstrap
├── index.html                     # HTML entry point
└── styles.css                     # Global styles
```

## Best Practices Implemented

### 1. Standalone Components
All components are standalone, eliminating the need for NgModules and reducing boilerplate.

### 2. Signals for State Management
The `TodoService` uses Angular Signals for reactive state management:
- `signal()` for mutable state
- `computed()` for derived state
- `effect()` for side effects (localStorage persistence)

### 3. New Control Flow Syntax
Using Angular 17+ control flow:
- `@if` instead of `*ngIf`
- `@for` instead of `*ngFor`
- `@switch` for conditional rendering

### 4. Modern Dependency Injection
Using `inject()` function instead of constructor injection:
```typescript
private readonly todoService = inject(TodoService);
```

### 5. Input/Output Signals
Using signal-based inputs and outputs for better type safety and reactivity:
```typescript
todo = input.required<Todo>();
toggle = output<string>();
```

### 6. Strict TypeScript
Full type safety with strict mode enabled in `tsconfig.json`.

### 7. Component Communication
- Parent-child communication via `@Input()` and `@Output()`
- Service-based state management with signals
- Event-driven architecture

## Features Breakdown

### Todo Management
- Add new todos
- Mark todos as complete/incomplete
- Edit todo titles (double-click)
- Delete todos
- Toggle all todos at once
- Clear all completed todos

### Filtering
- View all todos
- View only active todos
- View only completed todos

### Persistence
- Todos are automatically saved to localStorage
- Todos are restored on page reload

## Development

### Running Tests
```bash
npm test
```

### Code Style
The project uses:
- ESLint for code linting
- Prettier for code formatting (via EditorConfig)
- TypeScript strict mode

## Browser Support

This application supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.


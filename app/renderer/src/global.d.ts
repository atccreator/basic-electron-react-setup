// This file is used to declare global types and interfaces
// that can be accessed throughout the renderer process and Tell TypeScript about window.api
// This is TypeScript-only. No runtime effect.

export {}

interface Todo {
  id: string
  title: string
  completed: boolean
}

declare global {
  interface Window {
    api: {
      // ping: () => string
      loadTodos: () => Promise<Todo[]>
      saveTodos: (todos: Todo[]) => Promise<boolean>
      onClearTodos: (callback: () => void) => void
    }
  }
}

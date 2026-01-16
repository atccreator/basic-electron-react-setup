// This file is used to declare global types and interfaces
// that can be accessed throughout the renderer process and Tell TypeScript about window.api
// This is TypeScript-only. No runtime effect.

export {}

declare global {
  interface Window {
    api: {
      ping: () => string
    }
  }
}

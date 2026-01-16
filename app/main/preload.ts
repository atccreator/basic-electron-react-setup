import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('api', {
    //   ping: () => 'pong from preload'
    loadTodos: () => ipcRenderer.invoke('load-todos'),
    saveTodos: (todos: any[]) => ipcRenderer.invoke('save-todos', todos),
    onClearTodos: (callback: () => void) => {
    ipcRenderer.on('clear-todos', callback)
  }

})

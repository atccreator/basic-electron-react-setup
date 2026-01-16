import { app, BrowserWindow } from 'electron'
import path from 'path'
import { ipcMain } from 'electron'
import fs from 'fs'
import { Menu, dialog } from 'electron' // Added for native menu and dialog use


function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      // These options are recommended for security reasons
      contextIsolation: true,
      nodeIntegration: false,
    }
  })

  // Create a native application menu
  const menu = Menu.buildFromTemplate([
    {
      label: 'File',
      submenu: [
        {
          label: 'Clear Todos',
          click: () => {
            win.webContents.send('clear-todos')
          }
        },
        {
          label: 'Export Todos',
          async click() {
            const { filePath } = await dialog.showSaveDialog({
              defaultPath: 'todos.json'
            })

            if (!filePath) return

            const data = fs.readFileSync(todoFilePath, 'utf-8')
            fs.writeFileSync(filePath, data)
          }
        },
        { type: 'separator' },
        { role: 'quit' }
      ]
    }
  ])

  Menu.setApplicationMenu(menu)


  //   win.loadURL('https://example.com')
  win.loadFile(path.join(__dirname, '../renderer/index.html')) // Load the local HTML file
}

app.whenReady().then(createWindow)

const todoFilePath = path.join(app.getPath('userData'), 'todos.json')

// IPC handlers for loading and saving todos
ipcMain.handle('load-todos', async () => {
  if (!fs.existsSync(todoFilePath)) {
    return []
  }

  const data = fs.readFileSync(todoFilePath, 'utf-8')
  return JSON.parse(data)
})

ipcMain.handle('save-todos', async (_event, todos) => {
  fs.writeFileSync(todoFilePath, JSON.stringify(todos, null, 2))
  return true
})

// For debugging: print the userData path
// console.log(app.getPath('userData'))


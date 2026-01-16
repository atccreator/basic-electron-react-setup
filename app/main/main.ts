import { app, BrowserWindow } from 'electron'
import path from 'path'
import { ipcMain } from 'electron'
import fs from 'fs'
import { Menu, dialog } from 'electron' // Added for native menu and dialog use
import { Tray } from 'electron' // Added for system tray icon


let isQuitting = false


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


  win.on('close', (event) => {
    if (!isQuitting) {
      event.preventDefault()
      win.hide()
    }
  })
  // Create a system tray icon
  let tray: Tray | null = null

  function createTray(win: BrowserWindow) {
    tray = new Tray(path.join(app.getAppPath(), 'app/assets/tray.ico')) // this way fails in production use: path.join(__dirname, '../assets/tray.ico')

    const trayMenu = Menu.buildFromTemplate([
      {
        label: 'Show App',
        click: () => {
          win.show()
        }
      },
      // {
      //   label: 'Quit',
      //   click: () => {
      //     app.quit()
      //   }
      // },
      {
        label: 'Quit',
        click: () => {
          isQuitting = true
          app.quit()
        }
      }
    ])

    tray.setToolTip('Todo App')
    tray.setContextMenu(trayMenu)

    tray.on('double-click', () => {
      win.show()
    })
  }

  createTray(win) // Initialize the system tray icon

  tray = new Tray(getAssetPath('assets', 'tray.ico'))



  // Create a native application menu
  const menu = Menu.buildFromTemplate([
    {
      label: 'File',
      submenu: [
        {
          label: 'Clear Todos',
          click: () => {
            win.webContents.send('clear-todos') // In Electron.js, the Menu item uses webContents.send instead of invoke primarily because invoke is designed for a request/response pattern from the renderer to the main process, while menu actions are an unsolicited event that originates in the main process and needs to asynchronously notify the renderer process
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

  Menu.setApplicationMenu(menu) // Set the application menu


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


function getAssetPath(...paths: string[]) {
  return path.join(app.getAppPath(), ...paths)
}



// For debugging: print the userData path
// console.log(app.getPath('userData'))


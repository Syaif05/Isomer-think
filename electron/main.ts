// electron/main.ts
import { app, BrowserWindow } from 'electron'
import path from 'node:path'
import { registerHandlers } from './handlers'

// Karena "type": "module" dihapus, __dirname tersedia secara global lagi!
// Kita tidak perlu createRequire manual.
process.env.DIST = path.join(__dirname, '../dist')
process.env.VITE_PUBLIC = app.isPackaged ? process.env.DIST : path.join(process.env.DIST, '../public')

let win: BrowserWindow | null

const createWindow = () => {
  win = new BrowserWindow({
    width: 1280, // Sedikit lebih lebar untuk kesan modern
    height: 860,
    title: "Isomer think", // NAMA BARU
    // icon: path.join(process.env.VITE_PUBLIC, 'icon.ico'), // Aktifkan nanti jika icon sudah ada
    backgroundColor: '#0f172a', // Dark blue start color biar tidak flash putih
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
  })

  if (process.env.VITE_DEV_SERVER_URL) {
    win.loadURL(process.env.VITE_DEV_SERVER_URL)
  } else {
    win.loadFile(path.join(process.env.DIST, 'index.html'))
  }
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
    win = null
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})

app.whenReady().then(() => {
  registerHandlers()
  createWindow()
})
// electron/services/backupService.ts
import { dialog, app } from 'electron'
import path from 'node:path'
import fs from 'fs-extra'
import { disconnectPrisma } from './database'

const getDbPath = () => {
  const devPath = path.join(process.cwd(), 'prisma', 'dev.db')
  if (fs.existsSync(devPath)) return devPath

  const prodPath = path.join(process.resourcesPath, 'prisma', 'dev.db')
  if (fs.existsSync(prodPath)) return prodPath

  const altPath = path.join(__dirname, '../../prisma/dev.db')
  if (fs.existsSync(altPath)) return altPath

  return null
}

export const backupService = {
  createBackup: async () => {
    const dbPath = getDbPath()
    
    if (!dbPath) {
      throw new Error("File database tidak ditemukan.")
    }

    const result = await dialog.showSaveDialog({
      title: 'Backup Database Atlas',
      defaultPath: `atlas-backup-${new Date().toISOString().split('T')[0]}.db`,
      filters: [{ name: 'Database File', extensions: ['db'] }]
    })

    if (result.canceled || !result.filePath) return false

    try {
      await fs.copy(dbPath, result.filePath)
      return true
    } catch (error) {
      console.error('Error saat copy file:', error)
      throw error
    }
  },

  restoreBackup: async () => {
    const dbPath = getDbPath()
    if (!dbPath) {
      throw new Error("Lokasi database tujuan tidak ditemukan.")
    }

    const result = await dialog.showOpenDialog({
      title: 'Restore Database Atlas',
      properties: ['openFile'],
      filters: [{ name: 'Database File', extensions: ['db'] }]
    })

    if (result.canceled || result.filePaths.length === 0) return false

    const backupPath = result.filePaths[0]

    try {
      await disconnectPrisma()
      
      await new Promise(resolve => setTimeout(resolve, 1000))

      await fs.copy(backupPath, dbPath, { overwrite: true })
      
      app.relaunch()
      app.exit(0)
      
      return true
    } catch (error) {
      console.error('Restore gagal:', error)
      throw error
    }
  }
}
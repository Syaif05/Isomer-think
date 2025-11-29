// electron/services/database.ts
import { PrismaClient } from '@prisma/client'
import { app } from 'electron'
import path from 'node:path'
import fs from 'fs-extra'

// Tentukan lokasi database
// Jika Packaged (.exe): C:\Users\Nama\AppData\Roaming\Atlas\prisma\dev.db
// Jika Dev: ./prisma/dev.db
const dbName = 'dev.db'
const dbPath = app.isPackaged
  ? path.join(app.getPath('userData'), 'prisma', dbName)
  : path.join(process.cwd(), 'prisma', dbName)

// Fungsi untuk memastikan DB ada di lokasi yang benar (hanya untuk Prod)
if (app.isPackaged) {
  try {
    // 1. Pastikan folder tujuan ada
    fs.ensureDirSync(path.dirname(dbPath))

    // 2. Cek apakah database sudah ada di AppData?
    if (!fs.existsSync(dbPath)) {
      // 3. Jika belum, copy dari folder resources (file bawaan installer)
      const resourcePath = path.join(process.resourcesPath, 'prisma', dbName)
      if (fs.existsSync(resourcePath)) {
        fs.copySync(resourcePath, dbPath)
      }
    }
  } catch (err) {
    console.error("Gagal inisialisasi database:", err)
  }
}

export const prisma = new PrismaClient({
  datasources: {
    db: {
      url: `file:${dbPath}`
    }
  }
})

export const disconnectPrisma = async () => {
  await prisma.$disconnect()
}
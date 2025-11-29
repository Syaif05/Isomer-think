import { dialog } from 'electron'
import { prisma } from './database'
import path from 'node:path'

export const fileService = {
  // 1. Buka Dialog Pilih File
  selectFile: async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openFile'],
      filters: [{ name: 'Documents', extensions: ['pdf', 'docx', 'pptx', 'txt', 'png', 'jpg'] }]
    })
    
    if (result.canceled || result.filePaths.length === 0) return null
    
    const filePath = result.filePaths[0]
    const fileName = path.basename(filePath)
    
    return { path: filePath, name: fileName }
  },

  // 2. Simpan Info File ke Database
  addFileRecord: async (subjectId: string, filePath: string, fileName: string) => {
    return await prisma.fileResource.create({
      data: {
        subjectId,
        path: filePath,
        name: fileName,
        type: path.extname(fileName).replace('.', '').toUpperCase()
      }
    })
  },

  // 3. Ambil File per Subject
  getFilesBySubject: async (subjectId: string) => {
    return await prisma.fileResource.findMany({
      where: { subjectId },
      orderBy: { createdAt: 'desc' }
    })
  },
  
  // 4. Buka File (Launch)
  openFile: async (filePath: string) => {
    const { shell } = await import('electron')
    await shell.openPath(filePath)
    return true
  }
}
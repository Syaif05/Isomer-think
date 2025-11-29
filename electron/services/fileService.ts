// electron/services/fileService.ts
import { dialog } from 'electron'
import { prisma } from './database'
import path from 'node:path'

export const fileService = {
  selectFile: async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openFile'],
      filters: [{ name: 'Documents', extensions: ['pdf', 'docx', 'pptx', 'txt', 'png', 'jpg', 'jpeg'] }]
    })
    
    if (result.canceled || result.filePaths.length === 0) return null
    
    const filePath = result.filePaths[0]
    const fileName = path.basename(filePath)
    
    return { path: filePath, name: fileName }
  },

  addFileRecord: async (subjectId: string, filePath: string, fileName: string, syllabusItemId?: string, taskId?: string) => {
    return await prisma.fileResource.create({
      data: {
        subjectId,
        path: filePath,
        name: fileName,
        type: path.extname(fileName).replace('.', '').toUpperCase(),
        syllabusItemId: syllabusItemId || null,
        taskId: taskId || null
      }
    })
  },

  getFilesBySubject: async (subjectId: string) => {
    return await prisma.fileResource.findMany({
      where: { subjectId },
      include: { syllabusItem: true },
      orderBy: { createdAt: 'desc' }
    })
  },
  
  openFile: async (filePath: string) => {
    const { shell } = await import('electron')
    await shell.openPath(filePath)
    return true
  }
}
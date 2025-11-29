// electron/services/academyService.ts
import { prisma } from './database'

export const academyService = {
  // Ambil semua Container (Semester) beserta subject di dalamnya
  getContainers: async () => {
    return await prisma.container.findMany({
      include: { subjects: true },
      orderBy: { createdAt: 'desc' }
    })
  },

  // Buat Semester Baru
  createContainer: async (title: string, type: string = "SEMESTER") => {
    return await prisma.container.create({
      data: { title, type }
    })
  },

  // Buat Mata Kuliah Baru
  createSubject: async (containerId: string, title: string) => {
    return await prisma.subject.create({
      data: { 
        containerId, 
        title,
        color: "blue" // Default color
      }
    })
  }
}
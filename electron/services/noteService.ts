// electron/services/noteService.ts
import { prisma } from './database'

export const noteService = {
  // 1. Ambil Catatan per Mata Kuliah (Untuk Modal Detail)
  getNotesBySubject: async (subjectId: string) => {
    return await prisma.note.findMany({
      where: { subjectId },
      orderBy: { updatedAt: 'desc' }
    })
  },

  // 2. Ambil SEMUA Catatan (Untuk Halaman Perpustakaan/Learning) - INI YANG HILANG TADI
  getAllNotes: async () => {
    return await prisma.note.findMany({
      include: { 
        subject: {
          select: { title: true, color: true } 
        }
      },
      orderBy: { updatedAt: 'desc' }
    })
  },

  // 3. Buat Catatan Baru
  createNote: async (subjectId: string, title: string, content: string) => {
    return await prisma.note.create({
      data: { subjectId, title, content }
    })
  },

  // 4. Update Catatan
  updateNote: async (noteId: string, title: string, content: string) => {
    return await prisma.note.update({
      where: { id: noteId },
      data: { title, content }
    })
  },

  // 5. Hapus Catatan
  deleteNote: async (noteId: string) => {
    return await prisma.note.delete({
      where: { id: noteId }
    })
  }
}
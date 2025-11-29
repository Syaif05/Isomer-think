import { prisma } from './database'

export const flashcardService = {
  getFlashcardsBySubject: async (subjectId: string) => {
    return await prisma.flashcard.findMany({
      where: { subjectId },
      include: { syllabusItem: true }, // Include relasi silabus (jika ada)
      orderBy: { createdAt: 'desc' }
    })
  },

  // Update: Terima syllabusItemId opsional
  createFlashcard: async (subjectId: string, question: string, answer: string, syllabusItemId?: string) => {
    return await prisma.flashcard.create({
      data: { 
        subjectId, 
        question, 
        answer,
        syllabusItemId: syllabusItemId || null
      }
    })
  },

  // Fungsi Baru: UPDATE
  updateFlashcard: async (id: string, question: string, answer: string) => {
    return await prisma.flashcard.update({
      where: { id },
      data: { question, answer }
    })
  },

  deleteFlashcard: async (id: string) => {
    return await prisma.flashcard.delete({
      where: { id }
    })
  }
}
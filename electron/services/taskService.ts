// electron/services/taskService.ts
import { prisma } from './database'

export const taskService = {
  getTasksBySubject: async (subjectId: string) => {
    return await prisma.task.findMany({
      where: { subjectId },
      include: { 
        syllabusItem: true,
        files: true 
      },
      orderBy: { createdAt: 'desc' }
    })
  },

  createTask: async (subjectId: string, title: string, syllabusItemId?: string, description?: string, startDate?: Date, deadline?: Date) => {
    return await prisma.task.create({
      data: { 
        subjectId, 
        title, 
        status: "TODO",
        syllabusItemId: syllabusItemId || null,
        description: description || null,
        startDate: startDate || new Date(),
        deadline: deadline || null
      }
    })
  },

  updateTaskStatus: async (taskId: string, newStatus: string) => {
    return await prisma.task.update({
      where: { id: taskId },
      data: { status: newStatus }
    })
  },

  deleteTask: async (taskId: string) => {
    return await prisma.task.delete({ where: { id: taskId } })
  }
}
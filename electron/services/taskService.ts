import { prisma } from './database'

export const taskService = {
  // Ambil Tugas per Mata Kuliah
  getTasksBySubject: async (subjectId: string) => {
    return await prisma.task.findMany({
      where: { subjectId },
      orderBy: [
        { status: 'asc' },   // TODO dulu, baru DONE
        { deadline: 'asc' }  // Deadline terdekat di atas
      ]
    })
  },

  // Buat Tugas Baru
  createTask: async (subjectId: string, title: string, deadline?: Date) => {
    return await prisma.task.create({
      data: {
        subjectId,
        title,
        status: "TODO",
        deadline: deadline || null
      }
    })
  },

  // Update Status (Checklist/Selesai)
  toggleTaskStatus: async (taskId: string, currentStatus: string) => {
    const newStatus = currentStatus === "DONE" ? "TODO" : "DONE"
    return await prisma.task.update({
      where: { id: taskId },
      data: { status: newStatus }
    })
  },

  // Hapus Tugas
  deleteTask: async (taskId: string) => {
    return await prisma.task.delete({
      where: { id: taskId }
    })
  }
}
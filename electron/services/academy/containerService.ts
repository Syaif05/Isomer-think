import { prisma } from '../database'

export const containerService = {
  getContainers: async () => {
    return await prisma.container.findMany({
      include: {
        subjects: {
          include: {
            syllabus: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
  },

  createContainer: async (title: string, type: string = "SEMESTER") => {
    return await prisma.container.create({
      data: { title, type }
    })
  },

  updateContainer: async (id: string, title: string) => {
    return await prisma.container.update({
      where: { id },
      data: { title }
    })
  },

  deleteContainer: async (id: string) => {
    return await prisma.container.delete({
      where: { id }
    })
  }
}
import { prisma } from './database'

export const careerService = {
  getProjects: async () => {
    return await prisma.project.findMany({
      orderBy: { updatedAt: 'desc' }
    })
  },

  createProject: async (title: string, description: string, techStack: string, status: string) => {
    return await prisma.project.create({
      data: { title, description, techStack, status }
    })
  },

  updateProjectStatus: async (id: string, status: string) => {
    return await prisma.project.update({
      where: { id },
      data: { status }
    })
  },

  deleteProject: async (id: string) => {
    return await prisma.project.delete({
      where: { id }
    })
  }
}
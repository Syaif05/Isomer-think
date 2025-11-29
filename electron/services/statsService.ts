// electron/services/statsService.ts
import { prisma } from './database'

export const statsService = {
  logSession: async (duration: number, subjectId?: string) => {
    return await prisma.studySession.create({
      data: { duration, subjectId }
    })
  },

  getWeeklyStats: async () => {
    const today = new Date()
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(today.getDate() - 6)
    sevenDaysAgo.setHours(0, 0, 0, 0)

    const sessions = await prisma.studySession.findMany({
      where: {
        createdAt: { gte: sevenDaysAgo }
      },
      orderBy: { createdAt: 'asc' }
    })

    const chartData = []
    for (let i = 0; i < 7; i++) {
      const d = new Date(sevenDaysAgo)
      d.setDate(d.getDate() + i)
      const label = d.toLocaleDateString('id-ID', { weekday: 'short' })
      
      const daySessions = sessions.filter(s => 
        s.createdAt.getDate() === d.getDate() && 
        s.createdAt.getMonth() === d.getMonth()
      )
      
      const totalMinutes = daySessions.reduce((acc, curr) => acc + curr.duration, 0)
      chartData.push({ name: label, minutes: totalMinutes })
    }

    return chartData
  }
}
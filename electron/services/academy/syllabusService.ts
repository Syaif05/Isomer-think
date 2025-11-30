import { prisma } from '../database'

export const syllabusService = {
  getSubjectDetails: async (subjectId: string) => {
    await cleanDuplicates(subjectId)

    const count = await prisma.syllabusItem.count({ where: { subjectId } })
    
    if (count === 0) {
      await regenerateDefaults(subjectId)
    }

    return await prisma.subject.findUnique({
      where: { id: subjectId },
      include: {
        grades: true,
        syllabus: { orderBy: { week: 'asc' } }
      }
    })
  },

  updateGrade: async (id: string, score: number, weight: number) => {
    return await prisma.gradeComponent.update({
      where: { id },
      data: { score, weight }
    })
  },

  toggleSyllabus: async (id: string, isCompleted: boolean) => {
    return await prisma.syllabusItem.update({
      where: { id },
      data: { isCompleted }
    })
  },

  updateSyllabusTopic: async (id: string, topic: string) => {
    return await prisma.syllabusItem.update({
      where: { id },
      data: { topic }
    })
  },

  updateSyllabusDetail: async (id: string, topic: string, date: Date | null, room: string) => {
    return await prisma.syllabusItem.update({
      where: { id },
      data: { topic, date, room }
    })
  },

  generateSyllabusDates: async (subjectId: string, startDate: Date) => {
    const items = await prisma.syllabusItem.findMany({
      where: { subjectId },
      orderBy: { week: 'asc' }
    })

    const updates = items.map((item, index) => {
      const date = new Date(startDate)
      date.setDate(date.getDate() + (index * 7))
      
      return prisma.syllabusItem.update({
        where: { id: item.id },
        data: { date }
      })
    })

    return await prisma.$transaction(updates)
  }
}

async function cleanDuplicates(subjectId: string) {
  const all = await prisma.syllabusItem.findMany({
    where: { subjectId },
    orderBy: { week: 'asc' }
  })

  const seen = new Set()
  const dupes = []

  for (const item of all) {
    if (seen.has(item.week)) {
      dupes.push(item.id)
    } else {
      seen.add(item.week)
    }
  }

  if (dupes.length > 0) {
    await prisma.syllabusItem.deleteMany({
      where: { id: { in: dupes } }
    })
  }
}

async function regenerateDefaults(subjectId: string) {
  const data = Array.from({ length: 14 }, (_, i) => ({
    week: i + 1,
    topic: `Pertemuan ${i + 1}`,
    subjectId
  }))

  await prisma.$transaction(
    data.map(d => prisma.syllabusItem.create({ data: d }))
  )
}
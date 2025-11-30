import { prisma } from '../database'

export const subjectService = {
  createSubject: async (containerId: string, data: any) => {
    const subject = await prisma.subject.create({
      data: {
        containerId,
        title: data.title,
        lecturer: data.lecturer,
        schedule: data.schedule,
        room: data.room,
        color: data.color,
        startDate: data.startDate
      }
    })
    
    await generateDefaults(subject.id, data.startDate)
    return subject
  },

  updateSubjectTitle: async (id: string, title: string) => {
    return await prisma.subject.update({
      where: { id },
      data: { title }
    })
  },

  updateSubjectFull: async (id: string, data: any) => {
    const subject = await prisma.subject.update({
      where: { id },
      data: {
        title: data.title,
        lecturer: data.lecturer,
        schedule: data.schedule,
        room: data.room,
        color: data.color,
        startDate: data.startDate
      }
    })

    if (data.startDate) {
      const items = await prisma.syllabusItem.findMany({
        where: { subjectId: id },
        orderBy: { week: 'asc' }
      })

      const updates = items.map((item, index) => {
        const meetingDate = new Date(data.startDate)
        meetingDate.setDate(meetingDate.getDate() + (index * 7))
        
        return prisma.syllabusItem.update({
          where: { id: item.id },
          data: { date: meetingDate }
        })
      })

      await prisma.$transaction(updates)
    }

    return subject
  },

  deleteSubject: async (id: string) => {
    return await prisma.subject.delete({
      where: { id }
    })
  },

  updateSubjectInfo: async (id: string, lecturer: string, schedule: string, room: string, startDate?: Date) => {
    const subject = await prisma.subject.update({
      where: { id },
      data: { lecturer, schedule, room, startDate }
    })

    if (startDate) {
      const items = await prisma.syllabusItem.findMany({
        where: { subjectId: id },
        orderBy: { week: 'asc' }
      })

      const updates = items.map((item, index) => {
        const meetingDate = new Date(startDate)
        meetingDate.setDate(meetingDate.getDate() + (index * 7))
        
        return prisma.syllabusItem.update({
          where: { id: item.id },
          data: { date: meetingDate }
        })
      })

      await prisma.$transaction(updates)
    }

    return subject
  }
}

async function generateDefaults(subjectId: string, startDate: Date | null) {
  const syllabusData = Array.from({ length: 14 }, (_, i) => {
    let meetingDate = null
    if (startDate) {
      meetingDate = new Date(startDate)
      meetingDate.setDate(meetingDate.getDate() + (i * 7))
    }

    return {
      week: i + 1,
      topic: `Pertemuan ${i + 1}`,
      subjectId: subjectId,
      date: meetingDate
    }
  })

  await prisma.$transaction(
    syllabusData.map(data => prisma.syllabusItem.create({ data }))
  )

  const gradeData = [
    { name: "Tugas", weight: 20, score: 0, subjectId },
    { name: "UTS", weight: 30, score: 0, subjectId },
    { name: "UAS", weight: 50, score: 0, subjectId },
  ]

  await Promise.all(gradeData.map(data => prisma.gradeComponent.create({ data })))
}
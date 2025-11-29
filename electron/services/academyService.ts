// electron/services/academyService.ts
import { prisma } from './database'

export const academyService = {
  getContainers: async () => {
    return await prisma.container.findMany({
      include: { 
        subjects: {
          include: {
            syllabus: true // TAMBAHKAN INI: Agar kita bisa hitung progress
          }
        } 
      },
      orderBy: { createdAt: 'desc' }
    })
  },

  createContainer: async (title: string, type: string = "SEMESTER") => {
    return await prisma.container.create({ data: { title, type } })
  },

  createSubject: async (containerId: string, title: string) => {
    const subject = await prisma.subject.create({
      data: { containerId, title, color: "blue" }
    })
    await generateDefaults(subject.id)
    return subject
  },

  getSubjectDetails: async (subjectId: string) => {
    // 1. Cek Duplikat (FIXED: Order by WEEK, bukan createdAt)
    const allSyllabus = await prisma.syllabusItem.findMany({
      where: { subjectId },
      orderBy: { week: 'asc' } 
    });

    const seenWeeks = new Set();
    const duplicatesIds: string[] = [];

    for (const item of allSyllabus) {
      if (seenWeeks.has(item.week)) {
        duplicatesIds.push(item.id);
      } else {
        seenWeeks.add(item.week);
      }
    }

    if (duplicatesIds.length > 0) {
      await prisma.syllabusItem.deleteMany({
        where: { id: { in: duplicatesIds } }
      });
    }

    // 2. Cek Kosong & Generate
    const syllabusCount = await prisma.syllabusItem.count({ where: { subjectId } });
    const gradesCount = await prisma.gradeComponent.count({ where: { subjectId } });

    if (syllabusCount === 0) {
      const syllabusData = Array.from({ length: 14 }, (_, i) => ({
        week: i + 1,
        topic: `Pertemuan ${i + 1}`,
        subjectId: subjectId
      }))
      await prisma.$transaction(
        syllabusData.map(data => prisma.syllabusItem.create({ data }))
      )
    }

    if (gradesCount === 0) {
      const gradeData = [
        { name: "Tugas", weight: 20, score: 0, subjectId: subjectId },
        { name: "UTS", weight: 30, score: 0, subjectId: subjectId },
        { name: "UAS", weight: 50, score: 0, subjectId: subjectId },
      ]
      await Promise.all(gradeData.map(data => prisma.gradeComponent.create({ data })))
    }

    // 3. Return Data
    return await prisma.subject.findUnique({
      where: { id: subjectId },
      include: {
        grades: true,
        syllabus: { orderBy: { week: 'asc' } }
      }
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
      const meetingDate = new Date(startDate)
      meetingDate.setDate(meetingDate.getDate() + (index * 7))
      return prisma.syllabusItem.update({
        where: { id: item.id },
        data: { date: meetingDate }
      })
    })

    return await prisma.$transaction(updates)
  }
}

async function generateDefaults(subjectId: string) {
  const syllabusCount = await prisma.syllabusItem.count({ where: { subjectId } });
  const gradesCount = await prisma.gradeComponent.count({ where: { subjectId } });

  if (syllabusCount === 0) {
    const syllabusData = Array.from({ length: 14 }, (_, i) => ({
      week: i + 1,
      topic: `Pertemuan ${i + 1}`,
      subjectId: subjectId
    }));
    await prisma.$transaction(
        syllabusData.map(data => prisma.syllabusItem.create({ data }))
    );
  }

  if (gradesCount === 0) {
    const gradeData = [
      { name: "Tugas", weight: 20, score: 0, subjectId: subjectId },
      { name: "UTS", weight: 30, score: 0, subjectId: subjectId },
      { name: "UAS", weight: 50, score: 0, subjectId: subjectId },
    ];
    await Promise.all(gradeData.map(data => prisma.gradeComponent.create({ data })));
  }
}
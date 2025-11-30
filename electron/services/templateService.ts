// electron/services/templateService.ts
import { dialog } from 'electron'
import { prisma } from './database'
import { cryptoUtils } from '../utils/crypto'
import { IsomerTemplate } from '../types/templateTypes'
import fs from 'fs-extra'

export interface ExportOptions {
  includeTasks: boolean;
  includeMaterials: boolean;
  includeNotes: boolean;
  includeSyllabus: boolean;
}

export const templateService = {
  exportSemester: async (containerId: string, userName: string) => {
    const container = await prisma.container.findUnique({
      where: { id: containerId },
      include: {
        subjects: {
          include: {
            tasks: true,
            notes: true,
            resources: true,
            syllabus: true,
            grades: true,
            flashcards: true
          }
        }
      }
    })

    if (!container) throw new Error("Semester tidak ditemukan")

    const templateData: IsomerTemplate = {
      metadata: {
        version: 1,
        exportedAt: new Date().toISOString(),
        exportedBy: userName,
        type: 'SEMESTER',
        name: container.title
      },
      payload: {
        semesters: [container]
      }
    }

    return saveToFile(templateData, container.title)
  },

  exportSubject: async (subjectId: string, userName: string, options: ExportOptions) => {
    const subject = await prisma.subject.findUnique({
      where: { id: subjectId },
      include: {
        container: true,
        tasks: options.includeTasks,
        notes: options.includeNotes,
        resources: options.includeMaterials,
        syllabus: options.includeSyllabus,
        grades: false, 
        flashcards: options.includeMaterials 
      }
    })

    if (!subject) throw new Error("Mata Kuliah tidak ditemukan")

    const templateData: IsomerTemplate = {
      metadata: { 
        version: 1, 
        exportedAt: new Date().toISOString(), 
        exportedBy: userName, 
        type: 'SUBJECT', 
        name: subject.title,
        sourceContainer: subject.container.title 
      },
      payload: { 
        semesters: [{ 
          id: 'temp', 
          title: "Imported Subject", 
          type: "SUBJECT_ONLY", 
          subjects: [subject] 
        }] 
      }
    }
    
    return saveToFile(templateData, subject.title)
  },

  readTemplateFile: async () => {
    const result = await dialog.showOpenDialog({
      title: 'Pilih File Template Isomer',
      filters: [{ name: 'Isomer Template', extensions: ['istpl'] }],
      properties: ['openFile']
    })

    if (result.canceled || result.filePaths.length === 0) return null

    try {
      const fileBuffer = await fs.readFile(result.filePaths[0])
      return cryptoUtils.decryptData(fileBuffer) as IsomerTemplate
    } catch (error) {
      throw new Error("File template rusak.")
    }
  },

  executeImport: async (data: IsomerTemplate, strategy: 'DUPLICATE' | 'REPLACE') => {
    return await prisma.$transaction(async (tx) => {
      if (data.payload.semesters) {
        for (const sem of data.payload.semesters) {
          
          let titleToUse = sem.title + (strategy === 'DUPLICATE' ? " (Import)" : "")
          if (strategy === 'REPLACE') {
            const existing = await tx.container.findFirst({ where: { title: sem.title } })
            if (existing) await tx.container.delete({ where: { id: existing.id } })
            titleToUse = sem.title
          }
          
          const newContainer = await tx.container.create({ data: { title: titleToUse, type: sem.type || 'SEMESTER' } })
          
          if (sem.subjects) {
            for (const subj of sem.subjects) {
              const newSubject = await tx.subject.create({
                data: {
                  title: subj.title, description: subj.description, lecturer: subj.lecturer, room: subj.room,
                  schedule: subj.schedule, startDate: subj.startDate, color: subj.color, containerId: newContainer.id
                }
              })

              if (subj.syllabus) await Promise.all(subj.syllabus.map((x: any) => tx.syllabusItem.create({ data: { ...x, id: undefined, subjectId: newSubject.id } })))
              if (subj.tasks) await Promise.all(subj.tasks.map((x: any) => tx.task.create({ data: { ...x, id: undefined, subjectId: newSubject.id, syllabusItemId: null } })))
              if (subj.notes) await Promise.all(subj.notes.map((x: any) => tx.note.create({ data: { ...x, id: undefined, subjectId: newSubject.id } })))
              if (subj.grades) await Promise.all(subj.grades.map((x: any) => tx.gradeComponent.create({ data: { ...x, id: undefined, subjectId: newSubject.id } })))
              if (subj.flashcards) await Promise.all(subj.flashcards.map((x: any) => tx.flashcard.create({ data: { ...x, id: undefined, subjectId: newSubject.id, syllabusItemId: null } })))
            }
          }
        }
      }
      return true
    })
  }
}

async function saveToFile(data: any, name: string) {
  try {
    const encryptedBuffer = cryptoUtils.encryptData(data)
    const safeName = name.replace(/[^a-z0-9]/gi, '_').toLowerCase()
    const result = await dialog.showSaveDialog({
      title: 'Export Template',
      defaultPath: `${safeName}_template.istpl`,
      filters: [{ name: 'Isomer Template', extensions: ['istpl'] }]
    })

    if (result.canceled || !result.filePath) return false
    await fs.writeFile(result.filePath, encryptedBuffer)
    return true
  } catch (e) {
    throw e
  }
}
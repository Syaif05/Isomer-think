// electron/handlers.ts
import { ipcMain } from 'electron'
import { containerService } from './services/academy/containerService'
import { subjectService } from './services/academy/subjectService'
import { syllabusService } from './services/academy/syllabusService'
import { fileService } from './services/fileService'
import { taskService } from './services/taskService'
import { noteService } from './services/noteService'
import { statsService } from './services/statsService'
import { careerService } from './services/careerService'
import { backupService } from './services/backupService'
import { flashcardService } from './services/flashcardService'
import { templateService } from './services/templateService'

export function registerHandlers() {
  ipcMain.handle('academy:getContainers', async () => containerService.getContainers())
  ipcMain.handle('academy:createContainer', async (_, title) => containerService.createContainer(title))
  ipcMain.handle('academy:updateContainer', async (_, id, title) => containerService.updateContainer(id, title))
  ipcMain.handle('academy:deleteContainer', async (_, id) => containerService.deleteContainer(id))
  
  ipcMain.handle('academy:createSubject', async (_, id, data) => subjectService.createSubject(id, data))
  ipcMain.handle('academy:updateSubjectTitle', async (_, id, title) => subjectService.updateSubjectTitle(id, title))
  ipcMain.handle('academy:updateSubjectFull', async (_, id, data) => subjectService.updateSubjectFull(id, data))
  ipcMain.handle('academy:deleteSubject', async (_, id) => subjectService.deleteSubject(id))
  ipcMain.handle('academy:updateInfo', async (_, id, l, s, r, d) => subjectService.updateSubjectInfo(id, l, s, r, d))
  
  ipcMain.handle('academy:getDetails', async (_, id) => syllabusService.getSubjectDetails(id))
  ipcMain.handle('academy:updateGrade', async (_, id, score, weight) => syllabusService.updateGrade(id, score, weight))
  ipcMain.handle('academy:toggleSyllabus', async (_, id, val) => syllabusService.toggleSyllabus(id, val))
  ipcMain.handle('academy:updateSyllabusTopic', async (_, id, topic) => syllabusService.updateSyllabusTopic(id, topic))
  ipcMain.handle('academy:updateSyllabusDetail', async (_, id, topic, date, room) => syllabusService.updateSyllabusDetail(id, topic, date, room))
  ipcMain.handle('academy:generateDates', async (_, subjectId, date) => syllabusService.generateSyllabusDates(subjectId, date))

  ipcMain.handle('file:select', async () => fileService.selectFile())
  ipcMain.handle('file:add', async (_, subjectId, path, name, syllabusId, taskId) => fileService.addFileRecord(subjectId, path, name, syllabusId, taskId))
  ipcMain.handle('file:getBySubject', async (_, subjectId) => fileService.getFilesBySubject(subjectId))
  ipcMain.handle('file:open', async (_, path) => fileService.openFile(path))

  ipcMain.handle('task:getBySubject', async (_, subjectId) => taskService.getTasksBySubject(subjectId))
  ipcMain.handle('task:create', async (_, subjectId, title, syllabusId, desc, start, dead) => taskService.createTask(subjectId, title, syllabusId, desc, start, dead))
  ipcMain.handle('task:updateStatus', async (_, id, status) => taskService.updateTaskStatus(id, status))
  ipcMain.handle('task:delete', async (_, taskId) => taskService.deleteTask(taskId))

  ipcMain.handle('note:getBySubject', async (_, subjectId) => noteService.getNotesBySubject(subjectId))
  ipcMain.handle('note:getAll', async () => noteService.getAllNotes())
  ipcMain.handle('note:save', async (_, subjectId, title, content, id) => {
    if (id) return noteService.updateNote(id, title, content)
    return noteService.createNote(subjectId, title, content)
  })
  ipcMain.handle('note:delete', async (_, noteId) => noteService.deleteNote(noteId))

  ipcMain.handle('flashcard:getBySubject', async (_, id) => flashcardService.getFlashcardsBySubject(id))
  ipcMain.handle('flashcard:create', async (_, id, q, a, sId) => flashcardService.createFlashcard(id, q, a, sId))
  ipcMain.handle('flashcard:update', async (_, id, q, a) => flashcardService.updateFlashcard(id, q, a))
  ipcMain.handle('flashcard:delete', async (_, id) => flashcardService.deleteFlashcard(id))

  ipcMain.handle('stats:logSession', async (_, duration) => statsService.logSession(duration))
  ipcMain.handle('stats:getWeekly', async () => statsService.getWeeklyStats())

  ipcMain.handle('career:getProjects', async () => careerService.getProjects())
  ipcMain.handle('career:createProject', async (_, title, desc, tech, status) => careerService.createProject(title, desc, tech, status))
  ipcMain.handle('career:updateStatus', async (_, id, status) => careerService.updateProjectStatus(id, status))
  ipcMain.handle('career:deleteProject', async (_, id) => careerService.deleteProject(id))

  ipcMain.handle('app:backup', async () => backupService.createBackup())
  ipcMain.handle('app:restore', async () => backupService.restoreBackup())

  ipcMain.handle('template:exportSemester', async (_, id, userName) => templateService.exportSemester(id, userName))
  ipcMain.handle('template:exportSubject', async (_, id, userName, opts) => templateService.exportSubject(id, userName, opts))
  ipcMain.handle('template:read', async () => templateService.readTemplateFile())
  ipcMain.handle('template:import', async (_, data, strategy) => templateService.executeImport(data, strategy))
}
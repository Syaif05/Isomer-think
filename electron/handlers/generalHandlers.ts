import { ipcMain } from 'electron'
import { fileService } from '../services/fileService'
import { taskService } from '../services/taskService'
import { noteService } from '../services/noteService'
import { statsService } from '../services/statsService'
import { careerService } from '../services/careerService'
import { backupService } from '../services/backupService'
import { flashcardService } from '../services/flashcardService'
import { templateService } from '../services/templateService'

export function registerGeneralHandlers() {
  ipcMain.handle('file:select', () => fileService.selectFile())
  ipcMain.handle('file:add', (_, sid, p, n, sy, t) => fileService.addFileRecord(sid, p, n, sy, t))
  ipcMain.handle('file:getBySubject', (_, sid) => fileService.getFilesBySubject(sid))
  ipcMain.handle('file:open', (_, p) => fileService.openFile(p))

  ipcMain.handle('task:getBySubject', (_, sid) => taskService.getTasksBySubject(sid))
  ipcMain.handle('task:create', (_, sid, t, sy, d, s, de) => taskService.createTask(sid, t, sy, d, s, de))
  ipcMain.handle('task:updateStatus', (_, id, s) => taskService.updateTaskStatus(id, s))
  ipcMain.handle('task:delete', (_, id) => taskService.deleteTask(id))

  ipcMain.handle('note:getBySubject', (_, sid) => noteService.getNotesBySubject(sid))
  ipcMain.handle('note:getAll', () => noteService.getAllNotes())
  ipcMain.handle('note:save', (_, sid, t, c, id) => id ? noteService.updateNote(id, t, c) : noteService.createNote(sid, t, c))
  ipcMain.handle('note:delete', (_, id) => noteService.deleteNote(id))

  ipcMain.handle('flashcard:getBySubject', (_, id) => flashcardService.getFlashcardsBySubject(id))
  ipcMain.handle('flashcard:create', (_, id, q, a, sid) => flashcardService.createFlashcard(id, q, a, sid))
  ipcMain.handle('flashcard:update', (_, id, q, a) => flashcardService.updateFlashcard(id, q, a))
  ipcMain.handle('flashcard:delete', (_, id) => flashcardService.deleteFlashcard(id))

  ipcMain.handle('stats:logSession', (_, d) => statsService.logSession(d))
  ipcMain.handle('stats:getWeekly', () => statsService.getWeeklyStats())

  ipcMain.handle('career:getProjects', () => careerService.getProjects())
  ipcMain.handle('career:createProject', (_, t, d, te, s) => careerService.createProject(t, d, te, s))
  ipcMain.handle('career:updateStatus', (_, id, s) => careerService.updateProjectStatus(id, s))
  ipcMain.handle('career:deleteProject', (_, id) => careerService.deleteProject(id))

  ipcMain.handle('app:backup', () => backupService.createBackup())
  ipcMain.handle('app:restore', () => backupService.restoreBackup())

  // Template Handlers
  ipcMain.handle('template:exportSemester', (_, id, u) => templateService.exportSemester(id, u))
  ipcMain.handle('template:exportSubject', (_, id, u, o) => templateService.exportSubject(id, u, o))
  ipcMain.handle('template:read', () => templateService.readTemplateFile())
  ipcMain.handle('template:import', (_, d, s) => templateService.executeImport(d, s))
}
// electron/handlers.ts
import { ipcMain } from 'electron'
import { academyService } from './services/academyService'
import { fileService } from './services/fileService'
import { taskService } from './services/taskService'
import { noteService } from './services/noteService'
import { statsService } from './services/statsService'
import { careerService } from './services/careerService'
import { backupService } from './services/backupService'

export function registerHandlers() {
  // Academy
  ipcMain.handle('academy:getContainers', async () => academyService.getContainers())
  ipcMain.handle('academy:createContainer', async (_, title) => academyService.createContainer(title))
  ipcMain.handle('academy:createSubject', async (_, id, title) => academyService.createSubject(id, title))

  // Files
  ipcMain.handle('file:select', async () => fileService.selectFile())
  ipcMain.handle('file:add', async (_, subjectId, path, name) => fileService.addFileRecord(subjectId, path, name))
  ipcMain.handle('file:getBySubject', async (_, subjectId) => fileService.getFilesBySubject(subjectId))
  ipcMain.handle('file:open', async (_, path) => fileService.openFile(path))

  // Tasks
  ipcMain.handle('task:getBySubject', async (_, subjectId) => taskService.getTasksBySubject(subjectId))
  ipcMain.handle('task:create', async (_, subjectId, title, deadline) => taskService.createTask(subjectId, title, deadline))
  ipcMain.handle('task:toggle', async (_, taskId, status) => taskService.toggleTaskStatus(taskId, status))
  ipcMain.handle('task:delete', async (_, taskId) => taskService.deleteTask(taskId))

  // Notes
  ipcMain.handle('note:getBySubject', async (_, subjectId) => noteService.getNotesBySubject(subjectId))
  ipcMain.handle('note:save', async (_, subjectId, title, content, id) => {
    if (id) return noteService.updateNote(id, title, content)
    return noteService.createNote(subjectId, title, content)
  })
  ipcMain.handle('note:delete', async (_, noteId) => noteService.deleteNote(noteId))

  // Stats (Baru)
  ipcMain.handle('stats:logSession', async (_, duration) => statsService.logSession(duration))
  ipcMain.handle('stats:getWeekly', async () => statsService.getWeeklyStats())

  // Career / Project Handlers
  ipcMain.handle('career:getProjects', async () => careerService.getProjects())
  ipcMain.handle('career:createProject', async (_, title, desc, tech, status) => careerService.createProject(title, desc, tech, status))
  ipcMain.handle('career:updateStatus', async (_, id, status) => careerService.updateProjectStatus(id, status))
  ipcMain.handle('career:deleteProject', async (_, id) => careerService.deleteProject(id))

  // Backup & Restore Handlers (Baru)
  ipcMain.handle('app:backup', async () => backupService.createBackup())
  ipcMain.handle('app:restore', async () => backupService.restoreBackup())
  ipcMain.handle('note:getAll', async () => noteService.getAllNotes())
}
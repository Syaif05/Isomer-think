import { ipcMain } from 'electron'
import { containerService } from '../services/academy/containerService'
import { subjectService } from '../services/academy/subjectService'
import { syllabusService } from '../services/academy/syllabusService'

export function registerAcademyHandlers() {
  ipcMain.handle('academy:getContainers', async () => containerService.getContainers())
  ipcMain.handle('academy:createContainer', async (_, title) => containerService.createContainer(title))
  ipcMain.handle('academy:updateContainer', async (_, id, title) => containerService.updateContainer(id, title))
  ipcMain.handle('academy:deleteContainer', async (_, id) => containerService.deleteContainer(id))

  ipcMain.handle('academy:createSubject', async (_, id, data) => subjectService.createSubject(id, data))
  ipcMain.handle('academy:updateSubjectTitle', async (_, id, title) => subjectService.updateSubjectTitle(id, title))
  
  // FIX: Handler ini tadi hilang, sekarang didaftarkan
  ipcMain.handle('academy:updateSubjectFull', async (_, id, data) => subjectService.updateSubjectFull(id, data))
  
  ipcMain.handle('academy:deleteSubject', async (_, id) => subjectService.deleteSubject(id))
  ipcMain.handle('academy:updateInfo', async (_, id, l, s, r, d) => subjectService.updateSubjectInfo(id, l, s, r, d))

  ipcMain.handle('academy:getDetails', async (_, id) => syllabusService.getSubjectDetails(id))
  ipcMain.handle('academy:updateGrade', async (_, id, s, w) => syllabusService.updateGrade(id, s, w))
  ipcMain.handle('academy:toggleSyllabus', async (_, id, v) => syllabusService.toggleSyllabus(id, v))
  ipcMain.handle('academy:updateSyllabusDetail', async (_, id, t, d, r) => syllabusService.updateSyllabusDetail(id, t, d, r))
  ipcMain.handle('academy:generateDates', async (_, id, d) => syllabusService.generateSyllabusDates(id, d))
}
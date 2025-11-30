// electron/preload.ts
import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('api', {
  getAppVersion: () => process.versions.electron,
  
  getContainers: () => ipcRenderer.invoke('academy:getContainers'),
  createContainer: (title: string) => ipcRenderer.invoke('academy:createContainer', title),
  updateContainer: (id: string, title: string) => ipcRenderer.invoke('academy:updateContainer', id, title),
  deleteContainer: (id: string) => ipcRenderer.invoke('academy:deleteContainer', id),
  
  createSubject: (containerId: string, data: any) => ipcRenderer.invoke('academy:createSubject', containerId, data),
  updateSubjectTitle: (id: string, title: string) => ipcRenderer.invoke('academy:updateSubjectTitle', id, title),
  updateSubjectFull: (id: string, data: any) => ipcRenderer.invoke('academy:updateSubjectFull', id, data),
  deleteSubject: (id: string) => ipcRenderer.invoke('academy:deleteSubject', id),
  
  getSubjectDetails: (id: string) => ipcRenderer.invoke('academy:getDetails', id),
  updateSubjectInfo: (id: string, l: string, s: string, r: string, d?: Date) => ipcRenderer.invoke('academy:updateInfo', id, l, s, r, d),
  updateGrade: (id: string, score: number, weight: number) => ipcRenderer.invoke('academy:updateGrade', id, score, weight),
  toggleSyllabus: (id: string, isCompleted: boolean) => ipcRenderer.invoke('academy:toggleSyllabus', id, isCompleted),
  updateSyllabusTopic: (id: string, topic: string) => ipcRenderer.invoke('academy:updateSyllabusTopic', id, topic),
  updateSyllabusDetail: (id: string, topic: string, date: Date | null, room: string) => ipcRenderer.invoke('academy:updateSyllabusDetail', id, topic, date, room),
  generateSyllabusDates: (subjectId: string, startDate: Date) => ipcRenderer.invoke('academy:generateDates', subjectId, startDate),

  selectFile: () => ipcRenderer.invoke('file:select'),
  addFile: (subjectId: string, path: string, name: string, syllabusId?: string, taskId?: string) => ipcRenderer.invoke('file:add', subjectId, path, name, syllabusId, taskId),
  getFiles: (subjectId: string) => ipcRenderer.invoke('file:getBySubject', subjectId),
  openFile: (path: string) => ipcRenderer.invoke('file:open', path),

  getTasks: (subjectId: string) => ipcRenderer.invoke('task:getBySubject', subjectId),
  createTask: (subjectId: string, title: string, syllabusId?: string, desc?: string, start?: Date, dead?: Date) => ipcRenderer.invoke('task:create', subjectId, title, syllabusId, desc, start, dead),
  updateTaskStatus: (id: string, status: string) => ipcRenderer.invoke('task:updateStatus', id, status),
  deleteTask: (taskId: string) => ipcRenderer.invoke('task:delete', taskId),

  getNotes: (subjectId: string) => ipcRenderer.invoke('note:getBySubject', subjectId),
  getAllNotes: () => ipcRenderer.invoke('note:getAll'),
  saveNote: (subjectId: string, title: string, content: string, id?: string) => ipcRenderer.invoke('note:save', subjectId, title, content, id),
  deleteNote: (noteId: string) => ipcRenderer.invoke('note:delete', noteId),

  getFlashcards: (subjectId: string) => ipcRenderer.invoke('flashcard:getBySubject', subjectId),
  createFlashcard: (subjectId: string, question: string, answer: string, syllabusId?: string) => ipcRenderer.invoke('flashcard:create', subjectId, question, answer, syllabusId),
  updateFlashcard: (id: string, question: string, answer: string) => ipcRenderer.invoke('flashcard:update', id, question, answer),
  deleteFlashcard: (id: string) => ipcRenderer.invoke('flashcard:delete', id),

  logSession: (duration: number) => ipcRenderer.invoke('stats:logSession', duration),
  getWeeklyStats: () => ipcRenderer.invoke('stats:getWeekly'),

  getProjects: () => ipcRenderer.invoke('career:getProjects'),
  createProject: (title: string, desc: string, tech: string, status: string) => ipcRenderer.invoke('career:createProject', title, desc, tech, status),
  updateProjectStatus: (id: string, status: string) => ipcRenderer.invoke('career:updateStatus', id, status),
  deleteProject: (id: string) => ipcRenderer.invoke('career:deleteProject', id),

  exportSemester: (id: string, userName: string) => ipcRenderer.invoke('template:exportSemester', id, userName),
  exportSubject: (id: string, userName: string, opts: any) => ipcRenderer.invoke('template:exportSubject', id, userName, opts),
  readTemplate: () => ipcRenderer.invoke('template:read'),
  importTemplate: (data: any, strategy: string) => ipcRenderer.invoke('template:import', data, strategy),

  backupData: () => ipcRenderer.invoke('app:backup'),
  restoreData: () => ipcRenderer.invoke('app:restore'),
})
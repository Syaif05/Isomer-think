// electron/preload.ts
import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('api', {
  getAppVersion: () => process.versions.electron,
  
  // Academy
  getContainers: () => ipcRenderer.invoke('academy:getContainers'),
  createContainer: (title: string) => ipcRenderer.invoke('academy:createContainer', title),
  createSubject: (containerId: string, title: string) => ipcRenderer.invoke('academy:createSubject', containerId, title),

  // Files
  selectFile: () => ipcRenderer.invoke('file:select'),
  addFile: (subjectId: string, path: string, name: string) => ipcRenderer.invoke('file:add', subjectId, path, name),
  getFiles: (subjectId: string) => ipcRenderer.invoke('file:getBySubject', subjectId),
  openFile: (path: string) => ipcRenderer.invoke('file:open', path),

  // Tasks
  getTasks: (subjectId: string) => ipcRenderer.invoke('task:getBySubject', subjectId),
  createTask: (subjectId: string, title: string, deadline?: Date) => ipcRenderer.invoke('task:create', subjectId, title, deadline),
  toggleTask: (taskId: string, status: string) => ipcRenderer.invoke('task:toggle', taskId, status),
  deleteTask: (taskId: string) => ipcRenderer.invoke('task:delete', taskId),

  // Notes
  getNotes: (subjectId: string) => ipcRenderer.invoke('note:getBySubject', subjectId),
  saveNote: (subjectId: string, title: string, content: string, id?: string) => ipcRenderer.invoke('note:save', subjectId, title, content, id),
  deleteNote: (noteId: string) => ipcRenderer.invoke('note:delete', noteId),

  // Stats (Baru)
  logSession: (duration: number) => ipcRenderer.invoke('stats:logSession', duration),
  getWeeklyStats: () => ipcRenderer.invoke('stats:getWeekly'),

  // Career
  getProjects: () => ipcRenderer.invoke('career:getProjects'),
  createProject: (title: string, desc: string, tech: string, status: string) => ipcRenderer.invoke('career:createProject', title, desc, tech, status),
  updateProjectStatus: (id: string, status: string) => ipcRenderer.invoke('career:updateStatus', id, status),
  deleteProject: (id: string) => ipcRenderer.invoke('career:deleteProject', id),

  // System
  backupData: () => ipcRenderer.invoke('app:backup'),
  restoreData: () => ipcRenderer.invoke('app:restore'),
  getAllNotes: () => ipcRenderer.invoke('note:getAll'),
})
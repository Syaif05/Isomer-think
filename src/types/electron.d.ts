// src/types/electron.d.ts
export interface AcademyAPI {
  getContainers: () => Promise<any[]>
  createContainer: (title: string) => Promise<any>
  createSubject: (containerId: string, title: string) => Promise<any>
}

declare global {
  interface Window {
    api: {
      getAppVersion: () => string
      getContainers: () => Promise<any[]>
      createContainer: (title: string) => Promise<any>
      createSubject: (containerId: string, title: string) => Promise<any>
    }
  }
}
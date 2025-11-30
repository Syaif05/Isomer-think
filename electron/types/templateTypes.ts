// electron/types/templateTypes.ts
export interface TemplateMetadata {
  version: number
  exportedAt: string
  exportedBy: string
  type: 'SEMESTER' | 'SUBJECT'
  name: string
  sourceContainer?: string 
}

export interface TemplatePayload {
  semesters?: any[]
}

export interface IsomerTemplate {
  metadata: TemplateMetadata
  payload: TemplatePayload
}
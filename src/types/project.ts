export type ProjectTone = 'dashboard' | 'reporting' | 'library' | 'billing'

export interface Project {
  number: string
  name: string
  type: string
  year: string
  tone: ProjectTone
  description: string
  tags: string[]
}

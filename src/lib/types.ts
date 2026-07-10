export interface Student {
  id: string
  name: string
  email: string
  company: string
  initials: string
  profile: {
    completed: number
    total: number
  }
  map: {
    completed: number
    total: number
  }
  status: 'Aktuell' | 'Ausstehend' | 'Verzug'
  feedback?: string
}

export interface Course {
  id: string
  title: string
  phase: 'Vorbereitung' | 'Praxisphase' | 'Nachbereitung'
  duration: number
  learningUnits: number
  progress: number
  description: string
  image?: string
  status: 'inProgress' | 'completed' | 'pending'
}

export interface CompetencyProfile {
  name: string
  value: number
}

export interface DashboardStats {
  totalStudents: number
  completedProfiles: number
  completedMaps: number
  delayedStudents: number
}

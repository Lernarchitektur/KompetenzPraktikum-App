import { create } from 'zustand'
import type { Student, Course } from './types'

interface DashboardState {
  students: Student[]
  courses: Course[]
  setStudents: (students: Student[]) => void
  setCourses: (courses: Course[]) => void
  addStudent: (student: Student) => void
  updateStudent: (id: string, student: Partial<Student>) => void
}

export const useDashboardStore = create<DashboardState>((set) => ({
  students: [],
  courses: [],
  setStudents: (students) => set({ students }),
  setCourses: (courses) => set({ courses }),
  addStudent: (student) =>
    set((state) => ({ students: [...state.students, student] })),
  updateStudent: (id, updatedStudent) =>
    set((state) => ({
      students: state.students.map((s) =>
        s.id === id ? { ...s, ...updatedStudent } : s
      ),
    })),
}))

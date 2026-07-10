'use client'

import { Card } from '@/components/Card'
import { Header } from '@/components/Header'
import { Button } from '@/components/Button'
import { useState, useEffect } from 'react'
import type { Course } from '@/lib/types'

const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Mein Kompetenzbild verstehen',
    phase: 'Vorbereitung',
    duration: 20,
    learningUnits: 3,
    progress: 75,
    description: 'Erkenne deine Stärken und Interessen und verstehe dein Kompetenzbild.',
    status: 'inProgress',
  },
  {
    id: '2',
    title: 'Berufsfelder entdecken',
    phase: 'Vorbereitung',
    duration: 30,
    learningUnits: 3,
    progress: 60,
    description: 'Lerne verschiedene Berufsfelder kennen und finde heraus, was zu dir passt.',
    status: 'inProgress',
  },
  {
    id: '3',
    title: 'Bewerbung leicht gemacht',
    phase: 'Vorbereitung',
    duration: 45,
    learningUnits: 4,
    progress: 40,
    description: 'Erstelle einen Lebenslauf, schreibe ein Anschreiben und übe Interviews.',
    status: 'pending',
  },
  {
    id: '4',
    title: 'Sicher auftreten im Praktikum',
    phase: 'Praxisphase',
    duration: 35,
    learningUnits: 4,
    progress: 80,
    description: 'Lerne, selbstbewusst aufzutreten, klar zu kommunizieren und einen positiven Eindruck zu hinterlassen.',
    status: 'inProgress',
  },
  {
    id: '5',
    title: 'Rechte & Pflichten im Praktikum',
    phase: 'Praxisphase',
    duration: 25,
    learningUnits: 3,
    progress: 100,
    description: 'Lerne deine Rechte, Pflichten und wichtige Regeln im Arbeitsbetrieb kennen.',
    status: 'completed',
  },
  {
    id: '6',
    title: 'Meine Ziele für das Praktikum',
    phase: 'Nachbereitung',
    duration: 15,
    learningUnits: 2,
    progress: 50,
    description: 'Setze dir persönliche Ziele und bereite dich auf dein Praktikum vor.',
    status: 'pending',
  },
]

const getPhaseColor = (phase: string) => {
  switch (phase) {
    case 'Vorbereitung':
      return 'text-purple-600 bg-purple-100'
    case 'Praxisphase':
      return 'text-orange-600 bg-orange-100'
    case 'Nachbereitung':
      return 'text-blue-600 bg-blue-100'
    default:
      return 'text-gray-600 bg-gray-100'
  }
}

export default function Courses() {
  const [courses, setCourses] = useState<Course[]>([])
  const [filter, setFilter] = useState<string>('Vorbereitung')

  useEffect(() => {
    setCourses(MOCK_COURSES)
  }, [])

  const filteredCourses = courses.filter((c) => c.phase === filter)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Kurse"
        subtitle="Lerne in deinem Tempo – jederzeit mit Unterstützung durch VIA."
        actions={
          <Button size="sm">
            ⚙️ Filter
          </Button>
        }
      />

      <div className="p-8">
        {/* Phase selector */}
        <div className="mb-8">
          <div className="flex gap-4 items-center">
            <div className="flex-1 max-w-2xl">
              <div className="flex gap-2 mb-4">
                {['Vorbereitung', 'Praxisphase', 'Nachbereitung'].map((phase) => (
                  <button
                    key={phase}
                    onClick={() => setFilter(phase)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      filter === phase
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {phase}
                  </button>
                ))}
              </div>
              <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                  style={{
                    width: `${
                      filter === 'Vorbereitung'
                        ? '33.33%'
                        : filter === 'Praxisphase'
                          ? '66.66%'
                          : '100%'
                    }`,
                  }}
                ></div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex gap-4 text-sm text-gray-600">
                <span>
                  <span className="font-semibold text-gray-900">5</span> / 6 Kurse
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getPhaseColor(
                      course.phase
                    )}`}
                  >
                    {course.phase}
                  </span>
                </div>
                <button className="text-gray-400 hover:text-gray-600">📌</button>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-2">{course.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{course.description}</p>

              <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-1">
                  <span>⏱️</span>
                  <span>{course.duration} Min.</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>📋</span>
                  <span>{course.learningUnits} Lernziele</span>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Fortschritt</span>
                  <span className="text-sm font-semibold text-gray-900">{course.progress}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      course.status === 'completed'
                        ? 'bg-green-600'
                        : course.status === 'inProgress'
                          ? 'bg-indigo-600'
                          : 'bg-gray-400'
                    }`}
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <span className="text-sm font-medium">
                  {course.status === 'completed' && '✓ Berufssorientierung'}
                  {course.status === 'inProgress' && '→ Mit VIA lernen'}
                  {course.status === 'pending' && '🔄 Weiterlernen'}
                </span>
              </div>
            </Card>
          ))}
        </div>

        {/* Course Right Sidebar */}
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2"></div>
          <Card className="border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Von deiner Lehrkraft</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-700">Aufgabe von Frau Schneider</p>
                <p className="text-xs text-gray-600">Sicher auftreten im Praktikum</p>
                <p className="text-xs text-red-600 font-semibold mt-1">Abgabe: Montag, 07.07.2025</p>
              </div>
              <Button className="w-full" size="sm">
                Bearbeiten →
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

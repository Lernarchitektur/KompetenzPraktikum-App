'use client'

import { Card, StatCard } from '@/components/Card'
import { Header } from '@/components/Header'
import { Button } from '@/components/Button'
import { useState, useEffect } from 'react'
import type { Student, DashboardStats } from '@/lib/types'

const MOCK_STUDENTS: Student[] = [
  {
    id: '1',
    name: 'Emma Müller',
    email: 'emma.m@schule.de',
    company: 'TechStart GmbH',
    initials: 'EM',
    profile: { completed: 18, total: 24 },
    map: { completed: 12, total: 12 },
    status: 'Aktuell',
  },
  {
    id: '2',
    name: 'Leon Schmidt',
    email: 'leon.s@schule.de',
    company: 'MediaWorks AG',
    initials: 'LS',
    profile: { completed: 16, total: 24 },
    map: { completed: 8, total: 12 },
    status: 'Ausstehend',
  },
  {
    id: '3',
    name: 'Sophia Weber',
    email: 'sophia.w@schule.de',
    company: 'Digital Solutions',
    initials: 'SW',
    profile: { completed: 10, total: 24 },
    map: { completed: 6, total: 12 },
    status: 'Verzug',
  },
  {
    id: '4',
    name: 'Noah Fischer',
    email: 'noah.f@schule.de',
    company: 'InnoTech Lab',
    initials: 'NF',
    profile: { completed: 18, total: 24 },
    map: { completed: 12, total: 12 },
    status: 'Aktuell',
  },
  {
    id: '5',
    name: 'Mia Becker',
    email: 'mia.b@schule.de',
    company: 'Creative Hub',
    initials: 'MB',
    profile: { completed: 14, total: 24 },
    map: { completed: 8, total: 12 },
    status: 'Verzug',
  },
]

const getStats = (students: Student[]): DashboardStats => {
  return {
    totalStudents: students.length,
    completedProfiles: students.filter((s) => s.profile.completed === s.profile.total).length,
    completedMaps: students.filter((s) => s.map.completed === s.map.total).length,
    delayedStudents: students.filter((s) => s.status === 'Verzug').length,
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Aktuell':
      return 'bg-green-100 text-green-800'
    case 'Ausstehend':
      return 'bg-orange-100 text-orange-800'
    case 'Verzug':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export default function Dashboard() {
  const [students, setStudents] = useState<Student[]>([])
  const [stats, setStats] = useState<DashboardStats | null>(null)

  useEffect(() => {
    setStudents(MOCK_STUDENTS)
    setStats(getStats(MOCK_STUDENTS))
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Klassen-Dashboard"
        subtitle="Klasse 9b • Schuljahr 2025/26"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              📊 Report exportieren
            </Button>
            <Button size="sm">
              🔐 VIA öffnen
            </Button>
          </div>
        }
      />

      <div className="p-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button className="px-4 py-2 border-b-2 border-indigo-600 text-indigo-600 font-medium">
            ✓ Onboarding
          </button>
          <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
            📋 Vorbereitung
          </button>
          <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
            🔧 Praxisphase
          </button>
          <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
            📚 Nachbereitung
          </button>
        </div>

        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-4 gap-6 mb-8">
            <StatCard
              icon="👥"
              label="Schüler gesamt"
              value={stats.totalStudents}
              subtext="8 in dieser Ansicht"
              color="text-indigo-600"
            />
            <StatCard
              icon="✓"
              label="Profil abgeschlossen"
              value={stats.completedProfiles}
              subtext="75% abgeschlossen"
              color="text-green-600"
            />
            <StatCard
              icon="📍"
              label="Mappe vollständig"
              value={stats.completedMaps}
              subtext="50% abgeschlossen"
              color="text-blue-600"
            />
            <StatCard
              icon="⚠️"
              label="Handlungsbedarf"
              value={stats.delayedStudents}
              subtext="Schüler mit Verzug"
              color="text-red-600"
            />
          </div>
        )}

        {/* Students Table */}
        <Card>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">Schülerübersicht</h2>
            <p className="text-sm text-gray-500 mt-1">Letztes Update: vor 5 Minuten</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Schüler</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Unternehmen</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Profil</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Mappe</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Aktivität</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Feedback</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-sm font-semibold text-indigo-600">
                          {student.initials}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{student.name}</p>
                          <p className="text-xs text-gray-500">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">{student.company}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-indigo-600 rounded-full"
                            style={{
                              width: `${(student.profile.completed / student.profile.total) * 100}%`,
                            }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-600">
                          {student.profile.completed}/{student.profile.total}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-600 rounded-full"
                            style={{
                              width: `${(student.map.completed / student.map.total) * 100}%`,
                            }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-600">
                          {student.map.completed}/{student.map.total}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          student.status
                        )}`}
                      >
                        {student.status === 'Aktuell' && '🟢 Aktuell'}
                        {student.status === 'Ausstehend' && '🟠 Ausstehend'}
                        {student.status === 'Verzug' && '🔴 Verzug'}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-gray-400">-</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  )
}

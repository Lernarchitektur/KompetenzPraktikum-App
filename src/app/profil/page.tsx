'use client'

import { Card } from '@/components/Card'
import { Header } from '@/components/Header'
import { Button } from '@/components/Button'
import { useState } from 'react'

interface CompetencyData {
  name: string
  value: number
}

const COMPETENCY_DATA: CompetencyData[] = [
  { name: 'Selbstorganisiertes Handeln', value: 8 },
  { name: 'Ki-Kompetenz', value: 6 },
  { name: 'Eigenverantwortliches Handeln', value: 7 },
  { name: 'Konstruktives Handeln', value: 8 },
  { name: 'Kritisches Denken', value: 6 },
  { name: 'Selbstmotiviertes Lernen', value: 7 },
  { name: 'Glattes Handeln', value: 5 },
  { name: 'Zuverlässiges Handeln', value: 9 },
  { name: 'Selbstmotiviertes Lernen', value: 7 },
]

export default function CompetencyProfile() {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Kompetenzbild"
        subtitle="Dein Kompetenzbild im Vergleich zum Soll-Profil des Berufsfeldes."
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              ℹ️ Info & Tipps
            </Button>
            <Button size="sm">
              🛡️ Daten & Datenschutz
            </Button>
          </div>
        }
      />

      <div className="p-8">
        <div className="grid grid-cols-3 gap-8">
          {/* Radar Chart Area */}
          <div className="col-span-2">
            <Card className="border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Dein Kompetenz-Matching: Kfz-Betrieb
              </h2>
              
              {/* Placeholder for radar chart */}
              <div className="w-full h-96 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg flex items-center justify-center mb-8">
                <div className="text-center">
                  <div className="text-5xl font-bold text-indigo-600 mb-2">72%</div>
                  <p className="text-gray-600">Gesamte Match-Zusammenfassung</p>
                  <p className="text-xs text-gray-500 mt-2">Ihre Ausgangslage + mit Zeit zur Verbesserung</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-green-600">↑</span>
                    <span className="text-lg font-bold text-green-900">5</span>
                  </div>
                  <p className="text-xs text-green-700 mt-2">Stärken - Bereits auf gutem Niveau</p>
                </div>

                <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-orange-600">~</span>
                    <span className="text-lg font-bold text-orange-900">3</span>
                  </div>
                  <p className="text-xs text-orange-700 mt-2">Entwicklungsfelder - Hier gibt es Potential nach oben</p>
                </div>

                <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-red-600">↓</span>
                    <span className="text-lg font-bold text-red-900">2</span>
                  </div>
                  <p className="text-xs text-red-700 mt-2">Prioritäre Felder - Diese Bereiche sollst du gezielt verbessern</p>
                </div>
              </div>

              <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">💡 Empfehlung der KI</h3>
                <p className="text-sm text-blue-800">
                  Wenn du dich auf die Selbstorganisiertes Handeln und Glaubwürdiges Handeln konzentrierst, könntest du
                  die Fähigkeiten für einen noch erfolgreicheren Umgang mit deinen Selbstorganisierten Handeln und Glaubwürdiges Handeln verbessern.
                </p>
              </div>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Ki-Reflexion & Empfehlungen */}
            <Card className="border border-indigo-200 bg-indigo-50">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">✨</span>
                <h3 className="font-bold text-indigo-900">KI-Reflexion & Empfehlungen</h3>
              </div>
              <p className="text-sm text-indigo-800">
                Basierend auf deinem Profil und dem Soll-Profil für den Beruf Kfz-Mechatroniker:in siehe ich folgende Ansätze:
              </p>
              <div className="mt-4 space-y-2 text-sm text-indigo-700">
                <p>🌟 <span className="font-semibold">Starken, die du mitbringst:</span></p>
                <ul className="list-disc list-inside ml-2">
                  <li>Individuelles Handeln</li>
                  <li>Zuverlässiges Handeln</li>
                  <li>Selbstmotiviertes Handeln</li>
                </ul>
              </div>
              <Button className="w-full mt-4" size="sm">
                Zu meinem Lernpad →
              </Button>
            </Card>

            {/* Dein Entwicklungsfokus */}
            <Card className="border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">Dein Entwicklungsfokus</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Selbstorganisiertes Handeln</p>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Beratungsorientiertes Handeln</p>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Selbstmotiviertes Lernen</p>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Passende Kursemp fehlungen */}
            <Card className="border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">Passende Kursempfehlungen</h3>
              <div className="space-y-3">
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="font-medium text-green-900 text-sm">Selbstorganisation im Alltag</p>
                  <p className="text-xs text-green-700 mt-1">25 Min. • VIA-Übungen</p>
                </div>
                <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <p className="font-medium text-orange-900 text-sm">Authentisch auftreten & Vertrauen aufbauen</p>
                  <p className="text-xs text-orange-700 mt-1">20 Min. • Video + Übungen</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <p className="font-medium text-purple-900 text-sm">Probleme analysieren & lösen</p>
                  <p className="text-xs text-purple-700 mt-1">30 Min. • Kurz & Übungen</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

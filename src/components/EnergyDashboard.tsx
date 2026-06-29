import { useState } from 'react'
import { Users, Zap } from 'lucide-react'
import { Card } from './Card'
import { useSSE } from '../hooks/useSSE'
import { type EnergyReading } from '../types/energy'

export function EnergyDashboard() {
  const [reading, setReading] = useState<EnergyReading | null>(null)

  useSSE({
    energy_update: (data) => setReading(data as EnergyReading),
  })

  return (
    <div className="p-10">
      <div className="flex flex-row gap-8">
        <Card label="Active Sessions" value={reading?.sessions.toFixed(2) ?? '—'} icon={Users} />
        <Card label="kWh" value={reading ? reading.consumptions.toFixed(2) : '—'} icon={Zap} />
      </div>
    </div>
  )
}

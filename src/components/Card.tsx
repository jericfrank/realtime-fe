import { type LucideIcon } from 'lucide-react'

type Props = {
  label: string
  value: string
  icon: LucideIcon
}

export function Card({ label, value, icon: Icon }: Props) {
  return (
    <div className="flex flex-col items-center justify-between rounded-xl border border-gray-200 bg-white shadow-sm p-6 w-50 h-36">
      <div className="flex flex-col items-center gap-1">
        <Icon size={22} className="text-gray-400" />
        <p className="text-sm text-gray-400 font-medium uppercase tracking-wide">{label}</p>
      </div>
      <p className="text-3xl font-bold text-gray-900 tabular-nums">{value}</p>
    </div>
  )
}

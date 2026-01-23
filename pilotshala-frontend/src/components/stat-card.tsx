import type { ReactNode } from "react"

interface StatCardProps {
  value: string
  label: string
  icon: ReactNode
}

export default function StatCard({ value, label, icon }: StatCardProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="mb-2">{icon}</div>
      <div className="text-3xl font-bold">{value}</div>
      <div className="text-sm text-gray-500">{label}</div>
    </div>
  )
}

import type { ReactNode } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
interface FeatureCardProps {
  title: string
  description: string
  icon: ReactNode,
}

export default function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <Card className="transition-all hover:shadow-lg flex flex-col justify-between">
      <CardHeader className=" flex flex-col items-center justify-center">
        <div>
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-center text-foreground">{title}</h3>
      </CardHeader>
      <CardContent >
        <p className="text-gray-500 dark:text-gray-400">{description}</p>
      </CardContent>
    </Card>
  )
}

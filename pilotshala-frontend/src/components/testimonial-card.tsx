import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Quote } from "lucide-react"

interface TestimonialCardProps {
  quote: string
  author: string
  role: string
}

export default function TestimonialCard({ quote, author, role }: TestimonialCardProps) {
  return (
    <Card className="transition-all hover:shadow-lg">
      <CardContent className="pt-6">
        <Quote className="h-6 w-6 text-blue-600 mb-2" />
        <p className="text-gray-600 italic">{quote}</p>
      </CardContent>
      <CardFooter className="flex items-center space-x-4 border-t pt-4">
        <Avatar>
          <AvatarFallback className="bg-blue-100 text-blue-600">
            {author
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div>
          <div className="font-medium">{author}</div>
          <div className="text-sm text-gray-500">{role}</div>
        </div>
      </CardFooter>
    </Card>
  )
}

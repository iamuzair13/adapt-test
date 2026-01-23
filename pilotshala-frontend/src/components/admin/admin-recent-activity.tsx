import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const activities = [
  {
    id: 1,
    user: {
      name: "John Doe",
      email: "john@example.com",
      avatar: "/placeholder.svg?height=32&width=32",
      initials: "JD",
    },
    action: "completed an exam",
    target: "ATPL Navigation",
    time: "2 minutes ago",
  },
  {
    id: 2,
    user: {
      name: "Sarah Chen",
      email: "sarah@example.com",
      avatar: "/placeholder.svg?height=32&width=32",
      initials: "SC",
    },
    action: "registered",
    target: "new account",
    time: "15 minutes ago",
  },
  {
    id: 3,
    user: {
      name: "Michael Johnson",
      email: "michael@example.com",
      avatar: "/placeholder.svg?height=32&width=32",
      initials: "MJ",
    },
    action: "purchased",
    target: "Professional Plan",
    time: "1 hour ago",
  },
  {
    id: 4,
    user: {
      name: "Emily Wilson",
      email: "emily@example.com",
      avatar: "/placeholder.svg?height=32&width=32",
      initials: "EW",
    },
    action: "created",
    target: "support ticket",
    time: "3 hours ago",
  },
  {
    id: 5,
    user: {
      name: "David Rodriguez",
      email: "david@example.com",
      avatar: "/placeholder.svg?height=32&width=32",
      initials: "DR",
    },
    action: "updated",
    target: "profile information",
    time: "5 hours ago",
  },
];

export function AdminRecentActivity() {
  return (
    <div className="space-y-4">
      {activities.map((activity) => (
        <div key={activity.id} className="flex items-center gap-4">
          <Avatar className="h-8 w-8">
            <AvatarImage
              src={activity.user.avatar || "/placeholder.svg"}
              alt={activity.user.name}
            />
            <AvatarFallback>{activity.user.initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <p className="text-sm font-medium leading-none">
              {activity.user.name}
            </p>
            <p className="text-sm text-muted-foreground">
              {activity.action} {activity.target}
            </p>
          </div>
          <div className="text-xs text-muted-foreground">{activity.time}</div>
        </div>
      ))}
    </div>
  );
}

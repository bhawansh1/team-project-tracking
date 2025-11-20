import { motion } from "framer-motion"
import { Avatar } from "./ui/Avatar"
import { CheckCircle2, FileText, MessageSquare, UserPlus } from "lucide-react"

const ACTIVITIES = [
    {
        id: 1,
        user: "Alice",
        action: "completed task",
        target: "Design System",
        time: "2h ago",
        type: "complete",
    },
    {
        id: 2,
        user: "Bob",
        action: "commented on",
        target: "User Authentication",
        time: "4h ago",
        type: "comment",
    },
    {
        id: 3,
        user: "Charlie",
        action: "uploaded",
        target: "API Specs.pdf",
        time: "Yesterday",
        type: "upload",
    },
    {
        id: 4,
        user: "David",
        action: "joined the project",
        target: "",
        time: "2 days ago",
        type: "join",
    },
]

export function TimelineView() {
    const getIcon = (type: string) => {
        switch (type) {
            case "complete": return <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            case "comment": return <MessageSquare className="w-4 h-4 text-blue-500" />
            case "upload": return <FileText className="w-4 h-4 text-amber-500" />
            case "join": return <UserPlus className="w-4 h-4 text-purple-500" />
            default: return <div className="w-2 h-2 rounded-full bg-muted-foreground" />
        }
    }

    return (
        <div className="space-y-6 pl-4 border-l border-white/10 ml-2">
            {ACTIVITIES.map((activity, i) => (
                <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="relative"
                >
                    <div className="absolute -left-[21px] top-1 bg-background p-1 rounded-full border border-white/10">
                        {getIcon(activity.type)}
                    </div>

                    <div className="flex items-start gap-3">
                        <Avatar fallback={activity.user} size="sm" className="mt-0.5" />
                        <div>
                            <p className="text-sm">
                                <span className="font-semibold">{activity.user}</span>{" "}
                                <span className="text-muted-foreground">{activity.action}</span>{" "}
                                <span className="font-medium text-foreground">{activity.target}</span>
                            </p>
                            <span className="text-xs text-muted-foreground">{activity.time}</span>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    )
}

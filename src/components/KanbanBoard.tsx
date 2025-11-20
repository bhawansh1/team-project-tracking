import { motion } from "framer-motion"
import { Card } from "./ui/Card"
import { Badge } from "./ui/Badge"
import { Avatar } from "./ui/Avatar"
import { Plus, MoreHorizontal } from "lucide-react"

interface Task {
    id: number
    title: string
    tag: string
    assignee: string
}

const COLUMNS = [
    { id: "todo", title: "To Do", color: "bg-secondary" },
    { id: "in-progress", title: "In Progress", color: "bg-blue-500/10 text-blue-500" },
    { id: "done", title: "Done", color: "bg-emerald-500/10 text-emerald-500" },
]

const TASKS: Record<string, Task[]> = {
    "todo": [
        { id: 1, title: "Research Competitors", tag: "Research", assignee: "A" },
        { id: 2, title: "Draft Wireframes", tag: "Design", assignee: "B" },
    ],
    "in-progress": [
        { id: 3, title: "Setup Project Repo", tag: "Dev", assignee: "C" },
    ],
    "done": [
        { id: 4, title: "Client Meeting", tag: "Meeting", assignee: "A" },
    ],
}

export function KanbanBoard() {
    return (
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide snap-x">
            {COLUMNS.map((col) => (
                <div key={col.id} className="min-w-[280px] snap-center">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${col.id === 'todo' ? 'bg-secondary' : col.id === 'in-progress' ? 'bg-blue-500' : 'bg-emerald-500'}`} />
                            <h3 className="font-medium text-sm">{col.title}</h3>
                            <span className="text-xs text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">
                                {TASKS[col.id]?.length || 0}
                            </span>
                        </div>
                        <button className="text-muted-foreground hover:text-foreground">
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="space-y-3">
                        {TASKS[col.id]?.map((task, i) => (
                            <motion.div
                                key={task.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <Card className="p-3 hover:border-primary/50 cursor-grab active:cursor-grabbing">
                                    <div className="flex justify-between items-start mb-2">
                                        <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-5">
                                            {task.tag}
                                        </Badge>
                                        <button className="text-muted-foreground hover:text-foreground">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <h4 className="text-sm font-medium mb-3">{task.title}</h4>
                                    <div className="flex items-center justify-between">
                                        <Avatar fallback={task.assignee} size="sm" className="h-6 w-6 text-[10px]" />
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}

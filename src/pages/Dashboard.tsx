import { useState } from "react"
import { Layout } from "../components/Layout"
import { Card } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import { Badge } from "../components/ui/Badge"
import { Avatar } from "../components/ui/Avatar"
import { CreateProjectModal } from "../components/CreateProjectModal"
import { Plus, ArrowRight, Clock } from "lucide-react"
import { motion } from "framer-motion"

// Mock Data
const PROJECTS = [
    {
        id: 1,
        name: "Mobile App Redesign",
        status: "In Progress",
        deadline: "2024-12-01",
        team: [
            { name: "Alice", src: "https://i.pravatar.cc/150?u=a" },
            { name: "Bob", src: "https://i.pravatar.cc/150?u=b" },
            { name: "Charlie", src: "https://i.pravatar.cc/150?u=c" },
        ],
        progress: 65,
    },
    {
        id: 2,
        name: "Marketing Website",
        status: "Review",
        deadline: "2024-11-25",
        team: [
            { name: "David", src: "https://i.pravatar.cc/150?u=d" },
            { name: "Eve", src: "https://i.pravatar.cc/150?u=e" },
        ],
        progress: 90,
    },
    {
        id: 3,
        name: "Internal Dashboard",
        status: "Planning",
        deadline: "2025-01-15",
        team: [
            { name: "Frank", src: "https://i.pravatar.cc/150?u=f" },
        ],
        progress: 15,
    },
]

interface DashboardProps {
    onNavigate: (projectId: number) => void
}

export default function Dashboard({ onNavigate }: DashboardProps) {
    const [isCreateOpen, setIsCreateOpen] = useState(false)

    return (
        <Layout
            title="Projects"
            action={
                <Button size="sm" className="rounded-full" onClick={() => setIsCreateOpen(true)}>
                    <Plus className="w-4 h-4 mr-1" /> New
                </Button>
            }
        >
            <div className="grid gap-4">
                {PROJECTS.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => onNavigate(project.id)}
                    >
                        <Card className="group cursor-pointer glass-hover relative overflow-hidden">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                                        {project.name}
                                    </h3>
                                    <div className="flex items-center text-muted-foreground text-xs mt-1">
                                        <Clock className="w-3 h-3 mr-1" />
                                        <span>Due {project.deadline}</span>
                                    </div>
                                </div>
                                <Badge variant={
                                    project.status === "In Progress" ? "default" :
                                        project.status === "Review" ? "warning" : "secondary"
                                }>
                                    {project.status}
                                </Badge>
                            </div>

                            <div className="flex justify-between items-end">
                                <div className="flex -space-x-2">
                                    {project.team.map((member, i) => (
                                        <Avatar
                                            key={i}
                                            src={member.src}
                                            fallback={member.name}
                                            className="border-2 border-background w-8 h-8"
                                        />
                                    ))}
                                </div>

                                <div className="flex items-center text-xs font-medium text-muted-foreground">
                                    {project.progress}%
                                    <div className="ml-2 w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary rounded-full"
                                            style={{ width: `${project.progress}%` }}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <ArrowRight className="w-5 h-5 text-primary" />
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <CreateProjectModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />
        </Layout>
    )
}

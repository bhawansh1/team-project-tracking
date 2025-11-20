import { useState } from "react"
import { Layout } from "../components/Layout"
import { Button } from "../components/ui/Button"
import { Badge } from "../components/ui/Badge"
import { Avatar } from "../components/ui/Avatar"
import { InviteModal } from "../components/InviteModal"
import { KanbanBoard } from "../components/KanbanBoard"
import { TimelineView } from "../components/TimelineView"
import { FilesView } from "../components/FilesView"
import { AddTaskModal } from "../components/AddTaskModal"
import { ArrowLeft, Plus } from "lucide-react"

interface ProjectDetailsProps {
    onBack: () => void
}

export default function ProjectDetails({ onBack }: ProjectDetailsProps) {
    const [isInviteOpen, setIsInviteOpen] = useState(false)
    const [isAddTaskOpen, setIsAddTaskOpen] = useState(false)
    const [activeTab, setActiveTab] = useState("tasks")

    return (
        <Layout
            title="Mobile App Redesign"
            action={
                <Button variant="ghost" size="icon" onClick={() => activeTab === 'tasks' ? setIsAddTaskOpen(true) : setIsInviteOpen(true)}>
                    <Plus className="w-5 h-5" />
                </Button>
            }
        >
            <div className="mb-6">
                <Button variant="ghost" size="sm" className="-ml-2 mb-4 text-muted-foreground" onClick={onBack}>
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back
                </Button>

                <div className="flex items-center justify-between mb-6">
                    <div className="flex -space-x-2">
                        <Avatar src="https://i.pravatar.cc/150?u=a" fallback="A" />
                        <Avatar src="https://i.pravatar.cc/150?u=b" fallback="B" />
                        <Avatar src="https://i.pravatar.cc/150?u=c" fallback="C" />
                        <button
                            onClick={() => setIsInviteOpen(true)}
                            className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-xs font-medium hover:bg-secondary/80 transition-colors border-2 border-background"
                        >
                            +3
                        </button>
                    </div>
                    <Badge variant="success">On Track</Badge>
                </div>

                <div className="flex p-1 bg-secondary/50 rounded-xl mb-6">
                    {["tasks", "timeline", "files"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === tab
                                ? "bg-background shadow-sm text-foreground"
                                : "text-muted-foreground hover:text-foreground"
                                }`}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>

                <div className="mt-4">
                    {activeTab === "tasks" && <KanbanBoard />}
                    {activeTab === "timeline" && <TimelineView />}
                    {activeTab === "files" && <FilesView />}
                </div>
            </div>

            <InviteModal isOpen={isInviteOpen} onClose={() => setIsInviteOpen(false)} />
            <AddTaskModal isOpen={isAddTaskOpen} onClose={() => setIsAddTaskOpen(false)} />
        </Layout>
    )
}

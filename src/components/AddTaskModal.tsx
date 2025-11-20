import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Tag, User } from "lucide-react"
import { Button } from "./ui/Button"
import { Input } from "./ui/Input"

interface AddTaskModalProps {
    isOpen: boolean
    onClose: () => void
}

export function AddTaskModal({ isOpen, onClose }: AddTaskModalProps) {
    const [title, setTitle] = React.useState("")
    const [tag, setTag] = React.useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        onClose()
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm z-50 px-4"
                    >
                        <div className="bg-background border border-white/10 rounded-2xl p-6 shadow-2xl">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold">New Task</h2>
                                <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground">Task Title</label>
                                    <Input
                                        placeholder="What needs to be done?"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        autoFocus
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground">Tag</label>
                                    <Input
                                        placeholder="e.g. Design, Dev"
                                        value={tag}
                                        onChange={(e) => setTag(e.target.value)}
                                        icon={<Tag className="w-4 h-4" />}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground">Assignee</label>
                                    <div className="flex items-center gap-2 p-2 border border-input rounded-lg bg-secondary/20">
                                        <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center">
                                            <User className="w-4 h-4" />
                                        </div>
                                        <span className="text-sm text-muted-foreground">Unassigned</span>
                                    </div>
                                </div>

                                <div className="pt-2">
                                    <Button type="submit" className="w-full">Add Task</Button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}

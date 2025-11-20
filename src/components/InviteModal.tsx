import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Mail, Check } from "lucide-react"
import { Button } from "./ui/Button"
import { Input } from "./ui/Input"
import { Avatar } from "./ui/Avatar"

interface InviteModalProps {
    isOpen: boolean
    onClose: () => void
}

export function InviteModal({ isOpen, onClose }: InviteModalProps) {
    const [email, setEmail] = React.useState("")
    const [role, setRole] = React.useState("Viewer")
    const [invited, setInvited] = React.useState<string[]>([])

    const handleInvite = (e: React.FormEvent) => {
        e.preventDefault()
        if (email) {
            setInvited([...invited, email])
            setEmail("")
        }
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
                                <h2 className="text-xl font-bold">Invite Team</h2>
                                <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleInvite} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                                    <div className="flex gap-2">
                                        <Input
                                            placeholder="colleague@gmail.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            icon={<Mail className="w-4 h-4" />}
                                            className="flex-1"
                                        />
                                        <select
                                            className="bg-secondary text-sm rounded-lg px-3 border-none outline-none focus:ring-2 focus:ring-primary"
                                            value={role}
                                            onChange={(e) => setRole(e.target.value)}
                                        >
                                            <option>Viewer</option>
                                            <option>Editor</option>
                                            <option>Admin</option>
                                        </select>
                                    </div>
                                </div>
                                <Button type="submit" className="w-full">Send Invite</Button>
                            </form>

                            {invited.length > 0 && (
                                <div className="mt-6 space-y-3">
                                    <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Pending Invites</h3>
                                    <div className="space-y-2">
                                        {invited.map((email, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className="flex items-center justify-between bg-secondary/50 p-2 rounded-lg"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <Avatar fallback={email} size="sm" />
                                                    <span className="text-sm">{email}</span>
                                                </div>
                                                <div className="flex items-center text-emerald-500 text-xs gap-1">
                                                    <Check className="w-3 h-3" /> Sent
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}

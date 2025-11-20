import * as React from "react"
import { motion } from "framer-motion"

interface LayoutProps {
    children: React.ReactNode
    title?: string
    action?: React.ReactNode
}

export function Layout({ children, title, action }: LayoutProps) {
    return (
        <div className="min-h-screen bg-background text-foreground flex justify-center">
            <div className="w-full max-w-md md:max-w-lg lg:max-w-xl min-h-screen bg-background relative shadow-2xl shadow-black overflow-hidden flex flex-col">
                {/* Header */}
                {(title || action) && (
                    <header className="sticky top-0 z-50 glass border-b border-white/5 px-6 py-4 flex items-center justify-between">
                        {title && (
                            <motion.h1
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-xl font-bold tracking-tight"
                            >
                                {title}
                            </motion.h1>
                        )}
                        {action && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                            >
                                {action}
                            </motion.div>
                        )}
                    </header>
                )}

                {/* Main Content */}
                <main className="flex-1 p-6 overflow-y-auto scrollbar-hide">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="space-y-6"
                    >
                        {children}
                    </motion.div>
                </main>

                {/* Background Gradients */}
                <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px]" />
                </div>
            </div>
        </div>
    )
}

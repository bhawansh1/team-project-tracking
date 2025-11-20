import { motion } from "framer-motion"
import { FileText, Image, MoreVertical, Download } from "lucide-react"
import { Card } from "./ui/Card"

const FILES = [
    { id: 1, name: "Brand Guidelines.pdf", size: "2.4 MB", type: "pdf", date: "2 days ago" },
    { id: 2, name: "Homepage Mockup.png", size: "4.1 MB", type: "image", date: "Yesterday" },
    { id: 3, name: "Project Brief.docx", size: "1.2 MB", type: "doc", date: "1 week ago" },
]

export function FilesView() {
    const getIcon = (type: string) => {
        switch (type) {
            case "image": return <Image className="w-8 h-8 text-purple-500" />
            default: return <FileText className="w-8 h-8 text-blue-500" />
        }
    }

    return (
        <div className="grid grid-cols-2 gap-3">
            {FILES.map((file, i) => (
                <motion.div
                    key={file.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                >
                    <Card className="p-4 hover:bg-white/5 transition-colors group cursor-pointer relative">
                        <div className="flex items-start justify-between mb-3">
                            <div className="p-2 bg-secondary rounded-lg">
                                {getIcon(file.type)}
                            </div>
                            <button className="text-muted-foreground hover:text-foreground">
                                <MoreVertical className="w-4 h-4" />
                            </button>
                        </div>

                        <h4 className="font-medium text-sm truncate mb-1">{file.name}</h4>
                        <p className="text-xs text-muted-foreground">{file.size} • {file.date}</p>

                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                            <Download className="w-6 h-6 text-white" />
                        </div>
                    </Card>
                </motion.div>
            ))}
        </div>
    )
}

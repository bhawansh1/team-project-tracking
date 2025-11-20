import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import Dashboard from "./pages/Dashboard"
import ProjectDetails from "./pages/ProjectDetails"

function App() {
  const [currentView, setCurrentView] = useState<"dashboard" | "project">("dashboard")

  return (
    <AnimatePresence mode="wait">
      {currentView === "dashboard" ? (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <Dashboard onNavigate={() => setCurrentView("project")} />
        </motion.div>
      ) : (
        <motion.div
          key="project"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.2 }}
        >
          <ProjectDetails onBack={() => setCurrentView("dashboard")} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default App

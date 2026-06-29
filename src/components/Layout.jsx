import { motion } from 'framer-motion'

export default function Layout({ children, className = '' }) {
  return (
    <motion.div
      className={`min-h-screen w-full ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8 md:py-12">
        <div className="w-full max-w-2xl">
          {children}
        </div>
      </div>
    </motion.div>
  )
}
import { motion } from 'framer-motion'

export default function QuestionCard({
  title,
  type,
  children,
  error = null,
}) {
  return (
    <motion.div
      className="glass-effect rounded-3xl p-8 soft-shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">
        {title}
      </h2>

      <div className="space-y-4">
        {children}
      </div>

      {error && (
        <motion.div
          className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </motion.div>
      )}
    </motion.div>
  )
}
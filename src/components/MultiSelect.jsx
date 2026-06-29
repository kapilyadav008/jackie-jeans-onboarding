import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function MultiSelect({
  options,
  selected,
  onChange,
  maxColumns = 2,
}) {
  const handleToggle = (option) => {
    if (selected.includes(option)) {
      onChange(selected.filter(item => item !== option))
    } else {
      onChange([...selected, option])
    }
  }

  return (
    <div className={`grid grid-cols-1 gap-3 md:grid-cols-${maxColumns}`}>
      {options.map((option, index) => (
        <motion.button
          key={option}
          onClick={() => handleToggle(option)}
          className={`relative p-4 rounded-2xl border-2 transition-all text-left font-medium ${
            selected.includes(option)
              ? 'border-black bg-black text-white'
              : 'border-gray-200 bg-white text-black hover:border-gray-400'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <div className="flex items-center justify-between">
            <span>{option}</span>
            {selected.includes(option) && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                <Check size={20} />
              </motion.div>
            )}
          </div>
        </motion.button>
      ))}
    </div>
  )
}
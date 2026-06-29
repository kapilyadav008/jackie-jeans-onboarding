import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Layout from '../components/Layout'
import SummaryCard from '../components/SummaryCard'
import Button from '../components/Button'
import { useQuiz } from '../context/QuizContext'

export default function Summary() {
  const navigate = useNavigate()
  const { answers, resetQuiz } = useQuiz()

  const handleContinueShopping = () => {
    // Redirect to the Jackie Jeans storefront
    window.location.href = 'https://jackie-jeans.vercel.app/'
  }

  const handleStartOver = () => {
    resetQuiz()
    navigate('/')
  }

  return (
    <Layout>
      <motion.div
        className="space-y-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {/* Title */}
        <motion.div
          className="text-center space-y-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-black">
            Your Perfect Fit Profile
          </h1>
          <p className="text-gray-600">
            Ready to find your perfect pair of jeans
          </p>
        </motion.div>

        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <SummaryCard answers={answers} />
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Button
            onClick={handleContinueShopping}
            variant="primary"
            className="w-full flex items-center justify-center gap-2"
          >
            Continue Shopping
            <ArrowRight size={20} />
          </Button>
          <Button
            onClick={handleStartOver}
            variant="secondary"
            className="w-full"
          >
            Start Over
          </Button>
        </motion.div>
      </motion.div>
    </Layout>
  )
}
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MessageCircle, Mic } from 'lucide-react'
import Layout from '../components/Layout'
import Button from '../components/Button'

export default function Home() {
  const navigate = useNavigate()

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <Layout>
      <motion.div
        className="space-y-12"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Logo and Header */}
        <motion.div className="text-center space-y-4" variants={item}>
          <motion.div
            className="text-5xl md:text-6xl font-bold gradient-text"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 100 }}
          >
            Jackie Jeans
          </motion.div>
          <h2 className="text-xl md:text-2xl text-gray-600">
            Find your perfect fit in under 2 minutes.
          </h2>
        </motion.div>

        {/* Divider */}
        <motion.div className="flex items-center gap-4" variants={item}>
          <div className="flex-1 h-px bg-gray-300" />
          <span className="text-sm font-medium text-gray-400">Choose your path</span>
          <div className="flex-1 h-px bg-gray-300" />
        </motion.div>

        {/* Flow Cards */}
        <motion.div className="grid md:grid-cols-2 gap-6" variants={item}>
          {/* Manual Quiz Card */}
          <motion.button
            onClick={() => navigate('/manual-quiz')}
            className="glass-effect rounded-3xl p-8 soft-shadow-lg group relative overflow-hidden"
            whileHover={{ scale: 1.02, y: -10 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-gray-100 to-transparent opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.3 }}
            />

            <div className="relative z-10 space-y-6 text-center">
              <motion.div
                className="mx-auto w-16 h-16 bg-black rounded-full flex items-center justify-center"
                whileHover={{ rotate: 10 }}
              >
                <MessageCircle size={32} className="text-white" />
              </motion.div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-black">Manual Fit Quiz</h3>
                <p className="text-gray-600 text-sm">
                  Answer questions at your own pace
                </p>
              </div>

              <div className="space-y-2 text-sm text-gray-500">
                <p>✓ 10 simple questions</p>
                <p>✓ Detailed preferences</p>
                <p>✓ Brand selection</p>
              </div>

              <Button variant="primary" className="w-full">
                Get Started
              </Button>
            </div>
          </motion.button>

          {/* Voice Quiz Card */}
          <motion.button
            onClick={() => navigate('/voice-quiz')}
            className="glass-effect rounded-3xl p-8 soft-shadow-lg group relative overflow-hidden"
            whileHover={{ scale: 1.02, y: -10 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-blue-100 to-transparent opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.3 }}
            />

            <div className="relative z-10 space-y-6 text-center">
              <motion.div
                className="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center"
                whileHover={{ rotate: 10 }}
              >
                <Mic size={32} className="text-white" />
              </motion.div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-black">AI Voice Stylist</h3>
                <p className="text-gray-600 text-sm">
                  Talk to our AI assistant
                </p>
              </div>

              <div className="space-y-2 text-sm text-gray-500">
                <p>✓ Conversational flow</p>
                <p>✓ Voice recognition</p>
                <p>✓ Real-time feedback</p>
              </div>

              <Button variant="primary" className="w-full">
                Start Voice Chat
              </Button>
            </div>
          </motion.button>
        </motion.div>

        {/* Footer Note */}
        <motion.p
          className="text-center text-sm text-gray-500"
          variants={item}
        >
          Your data is saved locally. No account required.
        </motion.p>
      </motion.div>
    </Layout>
  )
}
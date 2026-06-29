import { motion } from 'framer-motion'
import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react'
import useSpeech from '../hooks/useSpeech'
import { useState, useEffect } from 'react'

export default function VoiceAssistant({
  question,
  onAnswer,
  isProcessing = false,
}) {
  const { isListening, transcript, isSpeaking, startListening, stopListening, speak } = useSpeech()
  const [displayTranscript, setDisplayTranscript] = useState('')

  useEffect(() => {
    setDisplayTranscript(transcript)
  }, [transcript])

  const handleStartListening = async () => {
    startListening()
  }

  const handleStopListening = async () => {
    stopListening()
    if (displayTranscript.trim()) {
      setTimeout(() => {
        onAnswer(displayTranscript)
        setDisplayTranscript('')
      }, 500)
    }
  }

  const handlePlayQuestion = async () => {
    await speak(question)
  }

  return (
    <div className="space-y-8">
      <motion.button
        onClick={handlePlayQuestion}
        disabled={isSpeaking || isProcessing}
        className="w-full flex items-center justify-center gap-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-2xl border-2 border-blue-200 disabled:opacity-50"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Volume2 size={20} className="text-blue-600" />
        <span className="font-medium text-blue-600">
          {isSpeaking ? 'Listening to question...' : 'Play question'}
        </span>
      </motion.button>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1 bg-gray-200 rounded-full" />
          <span className="text-xs font-medium text-gray-500">OR</span>
          <div className="flex-1 h-1 bg-gray-200 rounded-full" />
        </div>

        <motion.button
          onClick={isListening ? handleStopListening : handleStartListening}
          disabled={isSpeaking || isProcessing}
          className={`w-full relative h-40 rounded-3xl border-2 transition-all flex flex-col items-center justify-center gap-4 ${
            isListening
              ? 'border-red-500 bg-red-50'
              : 'border-gray-300 bg-white hover:border-gray-500'
          }`}
          whileHover={!isListening ? { scale: 1.02 } : {}}
          whileTap={!isListening ? { scale: 0.98 } : {}}
        >
          {isListening ? (
            <>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                <Mic size={40} className="text-red-500" />
              </motion.div>
              <span className="font-medium text-red-600">Listening...</span>
            </>
          ) : (
            <>
              <MicOff size={40} className="text-gray-400" />
              <span className="font-medium text-gray-600">Click to speak</span>
            </>
          )}
        </motion.button>

        {displayTranscript && (
          <motion.div
            className="p-4 bg-gray-50 rounded-2xl border border-gray-200"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-sm text-gray-600 mb-1">You said:</p>
            <p className="text-lg font-medium text-black">{displayTranscript}</p>
          </motion.div>
        )}

        {displayTranscript && (
          <motion.button
            onClick={handleStopListening}
            disabled={isProcessing}
            className="w-full py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Confirm answer
          </motion.button>
        )}
      </div>

      <motion.div
        className="p-4 bg-blue-50 rounded-xl border border-blue-200 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-sm text-blue-700">
          Speak naturally. Say things like "five foot eight" or "thirty"
        </p>
      </motion.div>
    </div>
  )
}
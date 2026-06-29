import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Layout from '../components/Layout'
import ProgressBar from '../components/ProgressBar'
import QuestionCard from '../components/QuestionCard'
import MultiSelect from '../components/MultiSelect'
import Button from '../components/Button'
import { useQuiz } from '../context/QuizContext'
import { questions } from '../data/questions'
import { brands, brandSizeOptions, frustrationOptions } from '../data/brands'

export default function ManualQuiz() {
  const navigate = useNavigate()
  const { answers, currentStep, setCurrentStep, updateAnswer, addBrand, removeBrand, updateBrandSize } = useQuiz()
  const [error, setError] = useState('')
  const [brandStep, setBrandStep] = useState('select')
  const [selectedBrands, setSelectedBrands] = useState(answers.brands || [])

  const totalSteps = 10
  const currentQuestion = currentStep < questions.length ? questions[currentStep] : null

  const handleNext = () => {
    setError('')

    if (currentStep < questions.length) {
      const question = questions[currentStep]
      if (question.required && !answers[question.id]) {
        setError(`Please answer this question`)
        return
      }
      setCurrentStep(currentStep + 1)
    } else if (currentStep === questions.length && brandStep === 'select') {
      if (selectedBrands.length === 0) {
        setError('Please select at least one brand')
        return
      }
      selectedBrands.forEach(brand => {
        if (!answers.brands.includes(brand)) {
          addBrand(brand)
        }
      })
      setBrandStep('sizes')
    } else if (currentStep === questions.length && brandStep === 'sizes') {
      const allSizesFilled = selectedBrands.every(brand => answers.brandSizes[brand])
      if (!allSizesFilled) {
        setError('Please select a size for each brand')
        return
      }
      setCurrentStep(currentStep + 1)
    } else if (currentStep === questions.length + 1) {
      if (!answers.frustration) {
        setError('Please select a frustration')
        return
      }
      navigate('/summary')
    }
  }

  const handleBack = () => {
    setError('')
    if (currentStep > 0) {
      if (currentStep === questions.length && brandStep === 'sizes') {
        setBrandStep('select')
      } else {
        setCurrentStep(currentStep - 1)
      }
    } else {
      navigate('/')
    }
  }

  const handleSkipWeight = () => {
    setCurrentStep(currentStep + 1)
    setError('')
  }

  const handleInputChange = (e) => {
    const { value } = e.target
    updateAnswer(currentQuestion.id, value)
    setError('')
  }

  const handleSelectChange = (e) => {
    const { value } = e.target
    updateAnswer(currentQuestion.id, value)
    setError('')
  }

  const handleRadioChange = (value) => {
    updateAnswer(currentQuestion.id, value)
    setError('')
  }

  const renderQuestion = () => {
    if (!currentQuestion) {
      return null
    }

    switch (currentQuestion.type) {
      case 'dropdown':
        return (
          <QuestionCard title={currentQuestion.title} error={error}>
            <select
              value={answers[currentQuestion.id]}
              onChange={handleSelectChange}
              className="w-full p-3 border-2 border-gray-300 rounded-xl focus:border-black focus:ring-0 font-medium text-gray-900"
            >
              <option value="">Select an option</option>
              {currentQuestion.options.map(option => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {currentQuestion.id === 'weight' && (
              <Button
                variant="secondary"
                size="sm"
                onClick={handleSkipWeight}
                className="w-full mt-4"
              >
                Skip this question
              </Button>
            )}
          </QuestionCard>
        )

      case 'number':
        return (
          <QuestionCard title={currentQuestion.title} error={error}>
            <input
              type="number"
              placeholder={currentQuestion.placeholder}
              value={answers[currentQuestion.id]}
              onChange={handleInputChange}
              className="w-full p-3 border-2 border-gray-300 rounded-xl focus:border-black focus:ring-0 font-medium"
            />
            {currentQuestion.id === 'weight' && (
              <Button
                variant="secondary"
                size="sm"
                onClick={handleSkipWeight}
                className="w-full mt-4"
              >
                Skip this question
              </Button>
            )}
          </QuestionCard>
        )

      case 'radio':
        return (
          <QuestionCard title={currentQuestion.title} error={error}>
            <div className="space-y-3">
              {currentQuestion.options.map(option => (
                <motion.button
                  key={option.value}
                  onClick={() => handleRadioChange(option.value)}
                  className={`w-full p-4 rounded-xl border-2 text-left font-medium transition-all ${answers[currentQuestion.id] === option.value
                      ? 'border-black bg-black text-white'
                      : 'border-gray-200 bg-white hover:border-gray-400'
                    }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {option.label}
                </motion.button>
              ))}
            </div>
          </QuestionCard>
        )

      default:
        return null
    }
  }

  const renderBrandStep = () => {
    if (brandStep === 'select') {
      return (
        <QuestionCard title="Which brands do you prefer?" error={error}>
          <div className="max-h-[420px] overflow-y-auto pr-2">
            <MultiSelect
              options={brands}
              selected={selectedBrands}
              onChange={setSelectedBrands}
              maxColumns={2}
            />
          </div>
        </QuestionCard>
      )
    }

    if (brandStep === 'sizes') {
      return (
        <QuestionCard title="What's your size in each brand?" error={error}>
          <div className="space-y-4">
            {selectedBrands.map(brand => (
              <div key={brand} className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  {brand}
                </label>
                <select
                  value={answers.brandSizes[brand] || ''}
                  onChange={(e) => updateBrandSize(brand, e.target.value)}
                  className="w-full p-3 border-2 border-gray-300 rounded-xl focus:border-black focus:ring-0 font-medium"
                >
                  <option value="">Select size</option>
                  {brandSizeOptions[brand]?.map(size => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </QuestionCard>
      )
    }
  }

  const renderFrustrationStep = () => {
    return (
      <QuestionCard title="What's your biggest frustration with jeans?" error={error}>
        <div className="space-y-3">
          {frustrationOptions.map(option => (
            <motion.button
              key={option}
              onClick={() => updateAnswer('frustration', option)}
              className={`w-full p-4 rounded-xl border-2 text-left font-medium transition-all ${answers.frustration === option
                  ? 'border-black bg-black text-white'
                  : 'border-gray-200 bg-white hover:border-gray-400'
                }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {option}
            </motion.button>
          ))}
        </div>
      </QuestionCard>
    )
  }

  return (
    <Layout>
      <motion.div
        className="space-y-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <ProgressBar current={currentStep} total={totalSteps} />

        {currentStep < questions.length && renderQuestion()}
        {currentStep === questions.length && renderBrandStep()}
        {currentStep === questions.length + 1 && renderFrustrationStep()}

        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Button
            onClick={handleBack}
            variant="secondary"
            className="flex items-center gap-2"
          >
            <ChevronLeft size={20} />
            Back
          </Button>
          <Button
            onClick={handleNext}
            variant="primary"
            className="flex-1 flex items-center justify-center gap-2"
          >
            Next
            <ChevronRight size={20} />
          </Button>
        </motion.div>
      </motion.div>
    </Layout>
  )
}
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Layout from '../components/Layout'
import ProgressBar from '../components/ProgressBar'
import QuestionCard from '../components/QuestionCard'
import VoiceAssistant from '../components/VoiceAssistant'
import MultiSelect from '../components/MultiSelect'
import Button from '../components/Button'
import { useQuiz } from '../context/QuizContext'
import useSpeech from '../hooks/useSpeech'
import {
  parseHeight,
  parseWeight,
  parseMeasurement,
  parseWaistFit,
  parseRise,
  parseThighFit,
  parseBrands,
  parseFrustration,
} from '../utils/speechHelpers'
import { brands, frustrationOptions } from '../data/brands'

export default function VoiceQuiz() {
  const navigate = useNavigate()
  const { answers, currentStep, setCurrentStep, updateAnswer, addBrand, updateBrandSize } = useQuiz()
  const { speak } = useSpeech()
  const [isProcessing, setIsProcessing] = useState(false)
  const [voiceStep, setVoiceStep] = useState('height')
  const [selectedBrands, setSelectedBrands] = useState([])
  const [currentBrandIndex, setCurrentBrandIndex] = useState(0)

  const totalSteps = 10
  const voiceQuestions = {
    height: 'What is your height? Please say something like five foot eight.',
    weight: 'What is your weight in pounds? You can skip this if you prefer.',
    waist: 'What is your waist size in inches?',
    hip: 'What is your hip size in inches?',
    waistFit: 'How do you prefer your waist fit? Options are snug, slightly relaxed, or relaxed.',
    rise: 'What is your preferred rise? Options are high, mid, or low.',
    thighFit: 'How do you like your thigh fit? Options are fitted, relaxed, or loose.',
    brands: 'Which brands do you like? You can name multiple brands.',
    brandSizes: 'What size do you wear in {brand}?',
    frustration: 'What is your biggest frustration with jeans? Options include waist gap, hip tightness, wrong length, thigh fit, rise, or other.',
  }

  useEffect(() => {
    if (currentStep === 0) {
      handleSpeakQuestion()
    }
  }, [])

  const handleSpeakQuestion = async () => {
    let question = ''
    switch (voiceStep) {
      case 'height':
        question = voiceQuestions.height
        break
      case 'weight':
        question = voiceQuestions.weight
        break
      case 'waist':
        question = voiceQuestions.waist
        break
      case 'hip':
        question = voiceQuestions.hip
        break
      case 'waistFit':
        question = voiceQuestions.waistFit
        break
      case 'rise':
        question = voiceQuestions.rise
        break
      case 'thighFit':
        question = voiceQuestions.thighFit
        break
      case 'brands':
        question = voiceQuestions.brands
        break
      case 'brandSizes':
        question = voiceQuestions.brandSizes.replace('{brand}', selectedBrands[currentBrandIndex])
        break
      case 'frustration':
        question = voiceQuestions.frustration
        break
      default:
        break
    }
    await speak(question)
  }

  const handleVoiceAnswer = async (transcript) => {
    setIsProcessing(true)

    try {
      switch (voiceStep) {
        case 'height': {
          const parsed = parseHeight(transcript)
          if (parsed) {
            updateAnswer('height', parsed)
            await speak(`Great! I heard ${parsed}. Is that correct?`)
            setVoiceStep('weight')
            setCurrentStep(1)
          } else {
            await speak('I did not understand that. Please try again.')
          }
          break
        }

        case 'weight': {
          if (transcript.toLowerCase() === 'skip' || transcript.toLowerCase() === 'pass') {
            await speak('No problem, skipping weight.')
            setVoiceStep('waist')
            setCurrentStep(2)
          } else {
            const parsed = parseWeight(transcript)
            if (parsed) {
              updateAnswer('weight', parsed)
              await speak(`Got it, ${parsed} pounds.`)
              setVoiceStep('waist')
              setCurrentStep(2)
            } else {
              await speak('Could you repeat that?')
            }
          }
          break
        }

        case 'waist': {
          const parsed = parseMeasurement(transcript)
          if (parsed) {
            updateAnswer('waist', parsed)
            await speak(`Perfect, ${parsed}.`)
            setVoiceStep('hip')
            setCurrentStep(3)
          } else {
            await speak('I did not catch that. Please try again.')
          }
          break
        }

        case 'hip': {
          const parsed = parseMeasurement(transcript)
          if (parsed) {
            updateAnswer('hip', parsed)
            await speak(`Got it, ${parsed}.`)
            setVoiceStep('waistFit')
            setCurrentStep(4)
          } else {
            await speak('Could you repeat that?')
          }
          break
        }

        case 'waistFit': {
          const parsed = parseWaistFit(transcript)
          if (parsed) {
            updateAnswer('waistFit', parsed)
            await speak(`You prefer ${parsed} waist fit.`)
            setVoiceStep('rise')
            setCurrentStep(5)
          } else {
            await speak('Please choose snug, slightly relaxed, or relaxed.')
          }
          break
        }

        case 'rise': {
          const parsed = parseRise(transcript)
          if (parsed) {
            updateAnswer('rise', parsed)
            await speak(`Great, ${parsed} rise.`)
            setVoiceStep('thighFit')
            setCurrentStep(6)
          } else {
            await speak('Please choose high, mid, or low.')
          }
          break
        }

        case 'thighFit': {
          const parsed = parseThighFit(transcript)
          if (parsed) {
            updateAnswer('thighFit', parsed)
            await speak(`Perfect, ${parsed} thigh fit.`)
            setVoiceStep('brands')
            setCurrentStep(7)
          } else {
            await speak('Please choose fitted, relaxed, or loose.')
          }
          break
        }

        case 'brands': {
          const detected = parseBrands(transcript)
          if (detected.length > 0) {
            setSelectedBrands(detected)
            detected.forEach(brand => {
              if (!answers.brands.includes(brand)) {
                addBrand(brand)
              }
            })
            await speak(`Great, I heard ${detected.join(' and ')}.`)
            setVoiceStep('brandSizes')
            setCurrentBrandIndex(0)
            setCurrentStep(8)
          } else {
            await speak('I did not recognize those brands. Please try again.')
          }
          break
        }

        case 'brandSizes': {
          const parsed = parseMeasurement(transcript)
          if (parsed) {
            updateBrandSize(selectedBrands[currentBrandIndex], parsed)
            const nextIndex = currentBrandIndex + 1
            if (nextIndex < selectedBrands.length) {
              await speak(`Got it. What size in ${selectedBrands[nextIndex]}?`)
              setCurrentBrandIndex(nextIndex)
            } else {
              await speak('Excellent. Now, what is your biggest frustration with jeans?')
              setVoiceStep('frustration')
              setCurrentStep(9)
            }
          } else {
            await speak('Could you repeat the size?')
          }
          break
        }

        case 'frustration': {
          const parsed = parseFrustration(transcript)
          updateAnswer('frustration', parsed)
          await speak(`Got it. Your profile is complete!`)
          navigate('/summary')
          break
        }

        default:
          break
      }
    } catch (error) {
      console.error('Error processing voice:', error)
      await speak('Sorry, I had trouble processing that. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleBack = async () => {
    const steps = ['height', 'weight', 'waist', 'hip', 'waistFit', 'rise', 'thighFit', 'brands', 'brandSizes', 'frustration']
    const currentIndex = steps.indexOf(voiceStep)
    if (currentIndex > 0) {
      setVoiceStep(steps[currentIndex - 1])
      setCurrentStep(currentStep - 1)
      if (voiceStep === 'brandSizes' && currentBrandIndex > 0) {
        setCurrentBrandIndex(currentBrandIndex - 1)
      }
      setTimeout(() => handleSpeakQuestion(), 300)
    } else {
      navigate('/')
    }
  }

  const handleSkip = async () => {
    if (voiceStep === 'weight') {
      updateAnswer('weight', '')
      setVoiceStep('waist')
      setCurrentStep(2)
      await speak('Okay, moving on.')
      setTimeout(() => handleSpeakQuestion(), 500)
    }
  }

  const handleBrandSelection = (brandList) => {
    setSelectedBrands(brandList)
    brandList.forEach(brand => {
      if (!answers.brands.includes(brand)) {
        addBrand(brand)
      }
    })
  }

  const handleBrandSizeSelect = (brand, size) => {
    updateBrandSize(brand, size)
  }

  return (
    <Layout>
      <motion.div
        className="space-y-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <ProgressBar current={currentStep} total={totalSteps} />

        {voiceStep === 'brands' && (
          <QuestionCard title="Which brands do you prefer?">
            <MultiSelect
              options={brands}
              selected={selectedBrands}
              onChange={handleBrandSelection}
              maxColumns={2}
            />
          </QuestionCard>
        )}

        {voiceStep === 'brandSizes' && selectedBrands.length > 0 && (
          <QuestionCard title={`What size in ${selectedBrands[currentBrandIndex]}?`}>
            <div className="space-y-4">
              {selectedBrands.map((brand, idx) => (
                <div key={brand}>
                  {idx === currentBrandIndex && (
                    <VoiceAssistant
                      question={`What size do you wear in ${brand}?`}
                      onAnswer={handleVoiceAnswer}
                      isProcessing={isProcessing}
                    />
                  )}
                </div>
              ))}
            </div>
          </QuestionCard>
        )}

        {!['brands', 'brandSizes'].includes(voiceStep) && (
          <VoiceAssistant
            question={voiceQuestions[voiceStep]}
            onAnswer={handleVoiceAnswer}
            isProcessing={isProcessing}
          />
        )}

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
          {voiceStep === 'weight' && (
            <Button
              onClick={handleSkip}
              variant="secondary"
              className="flex-1"
            >
              Skip Weight
            </Button>
          )}
        </motion.div>
      </motion.div>
    </Layout>
  )
}
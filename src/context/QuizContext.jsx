import { createContext, useContext, useState, useEffect } from 'react'

const QuizContext = createContext()

export function QuizProvider({ children }) {
  const [answers, setAnswers] = useState({
    height: '',
    weight: '',
    waist: '',
    hip: '',
    waistFit: '',
    rise: '',
    thighFit: '',
    brands: [],
    brandSizes: {},
    frustration: '',
  })

  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    const saved = localStorage.getItem('jackieJeansQuiz')
    if (saved) {
      try {
        setAnswers(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to load saved answers:', e)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('jackieJeansQuiz', JSON.stringify(answers))
  }, [answers])

  const updateAnswer = (key, value) => {
    setAnswers(prev => ({
      ...prev,
      [key]: value,
    }))
  }

  const updateBrandSize = (brand, size) => {
    setAnswers(prev => ({
      ...prev,
      brandSizes: {
        ...prev.brandSizes,
        [brand]: size,
      },
    }))
  }

  const addBrand = (brand) => {
    setAnswers(prev => ({
      ...prev,
      brands: [...prev.brands, brand],
    }))
  }

  const removeBrand = (brand) => {
    setAnswers(prev => ({
      ...prev,
      brands: prev.brands.filter(b => b !== brand),
      brandSizes: Object.fromEntries(
        Object.entries(prev.brandSizes).filter(([b]) => b !== brand)
      ),
    }))
  }

  const resetQuiz = () => {
    const emptyAnswers = {
      height: '',
      weight: '',
      waist: '',
      hip: '',
      waistFit: '',
      rise: '',
      thighFit: '',
      brands: [],
      brandSizes: {},
      frustration: '',
    }
    setAnswers(emptyAnswers)
    setCurrentStep(0)
    localStorage.removeItem('jackieJeansQuiz')
  }

  return (
    <QuizContext.Provider
      value={{
        answers,
        currentStep,
        setCurrentStep,
        updateAnswer,
        updateBrandSize,
        addBrand,
        removeBrand,
        resetQuiz,
      }}
    >
      {children}
    </QuizContext.Provider>
  )
}

export function useQuiz() {
  const context = useContext(QuizContext)
  if (!context) {
    throw new Error('useQuiz must be used within QuizProvider')
  }
  return context
}
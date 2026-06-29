import { brands } from '../data/brands.js'

export const parseHeight = (text) => {
  const normalized = text.toLowerCase().trim()

  const patterns = [
    /(\d)\s*(?:foot|ft|')\s*(\d+)\s*(?:inch|in|")?/i,
    /(\d)\s*(?:foot|ft|')\s*(\d+)/i,
    /(\d)(\d+)/,
  ]

  for (const pattern of patterns) {
    const match = normalized.match(pattern)
    if (match) {
      const feet = match[1]
      const inches = match[2]
      return `${feet}'${inches}"`
    }
  }

  return null
}

export const parseWeight = (text) => {
  const normalized = text.toLowerCase().trim()
  const match = normalized.match(/(\d+)\s*(?:lbs?|pounds?)?/)
  if (match) {
    return match[1]
  }
  return null
}

export const parseMeasurement = (text) => {
  const normalized = text.toLowerCase().trim()
  const match = normalized.match(/(\d+)/)
  if (match) {
    return match[1] + '"'
  }
  return null
}

export const parseWaistFit = (text) => {
  const normalized = text.toLowerCase().trim()

  if (normalized.includes('snug') || normalized.includes('tight')) {
    return 'snug'
  }
  if (normalized.includes('slightly') || normalized.includes('relaxed')) {
    return 'slightly-relaxed'
  }
  if (normalized.includes('relaxed') || normalized.includes('loose')) {
    return 'relaxed'
  }

  return null
}

export const parseRise = (text) => {
  const normalized = text.toLowerCase().trim()

  if (normalized.includes('high')) {
    return 'high'
  }
  if (normalized.includes('mid') || normalized.includes('middle')) {
    return 'mid'
  }
  if (normalized.includes('low')) {
    return 'low'
  }

  return null
}

export const parseThighFit = (text) => {
  const normalized = text.toLowerCase().trim()

  if (normalized.includes('fitted') || normalized.includes('tight')) {
    return 'fitted'
  }
  if (normalized.includes('relaxed')) {
    return 'relaxed'
  }
  if (normalized.includes('loose')) {
    return 'loose'
  }

  return null
}

export const parseBrands = (text) => {
  const normalized = text.toLowerCase()
  const detectedBrands = []

  for (const brand of brands) {
    if (normalized.includes(brand.toLowerCase())) {
      detectedBrands.push(brand)
    }
  }

  return detectedBrands
}

export const parseFrustration = (text) => {
  const normalized = text.toLowerCase().trim()

  if (normalized.includes('waist') && normalized.includes('gap')) {
    return 'Waist Gap'
  }
  if (normalized.includes('hip') && normalized.includes('tight')) {
    return 'Hip Tightness'
  }
  if (normalized.includes('length') || normalized.includes('long') || normalized.includes('short')) {
    return 'Wrong Length'
  }
  if (normalized.includes('thigh')) {
    return 'Thigh Fit'
  }
  if (normalized.includes('rise')) {
    return 'Rise'
  }

  return 'Other'
}

export const shouldSkip = (text) => {
  const normalized = text.toLowerCase().trim()
  return normalized === 'skip' || normalized === 'next' || normalized === 'pass'
}
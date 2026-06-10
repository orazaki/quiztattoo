export interface Question {
  id: number
  question: string
  answers: Answer[]
}

export interface Answer {
  id: string
  text: string
  nextQuestionId?: number
  result?: string
}

export interface TheoryAnalysis {
  theory: string
  analysis: string
}

export interface Profile {
  id: string
  name: string
  tagline: string
  motivation: string
  tattooStyle: string
  locations: string
  symbolicFunction: string
  extraInfo?: string
  theoryAnalysis: TheoryAnalysis[]
}

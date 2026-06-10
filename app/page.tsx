"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { questions } from "@/data/questions"
import { profiles } from "@/data/profiles"
import { ProfileResult } from "@/components/profile-result"

export default function QuizPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [showingResult, setShowingResult] = useState(false)

  const currentQuestion = questions[currentQuestionIndex]
  const progress = Math.round(((currentQuestionIndex + 1) / questions.length) * 100)
  const isLastQuestion = currentQuestionIndex === questions.length - 1

  const handleAnswer = (answerId: string) => {
    // Update answers
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: answerId,
    }))

    // Move to next question or show result
    if (isLastQuestion) {
      setShowingResult(true)
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestionIndex(0)
    setAnswers({})
    setShowingResult(false)
  }

  const calculateResult = () => {
    // Count points for each profile type based on answers
    const profileScores: Record<string, number> = {
      "arquiteto-imagem": 0,
      "sentimental-narrativo": 0,
      "guardiao-silencioso": 0,
      "performatico-estrategico": 0,
      "mistico-intuitivo": 0,
      "camaleao-identitario": 0,
      "alquimista-estetico": 0,
    }

    // Map answers to profile points
    const answerProfileMap: Record<string, string> = {
      "1a": "mistico-intuitivo",
      "1b": "sentimental-narrativo",
      "1c": "performatico-estrategico",
      "1d": "arquiteto-imagem",
      "2a": "mistico-intuitivo",
      "2b": "alquimista-estetico",
      "3a": "sentimental-narrativo",
      "3b": "camaleao-identitario",
      "4a": "performatico-estrategico",
      "4b": "arquiteto-imagem",
      "5a": "arquiteto-imagem",
      "5b": "arquiteto-imagem",
      "6a": "performatico-estrategico",
      "6b": "guardiao-silencioso",
      "6c": "arquiteto-imagem",
      "7a": "arquiteto-imagem",
      "7b": "camaleao-identitario",
      "8a": "arquiteto-imagem",
      "8b": "guardiao-silencioso",
      "9a": "camaleao-identitario",
      "9b": "guardiao-silencioso",
      "10a": "performatico-estrategico",
      "10b": "arquiteto-imagem",
      "10c": "guardiao-silencioso",
      "11a": "arquiteto-imagem",
      "11b": "alquimista-estetico",
      "11c": "guardiao-silencioso",
      "12a": "camaleao-identitario",
      "12b": "guardiao-silencioso",
      "12c": "camaleao-identitario",
      "13a": "arquiteto-imagem",
      "13b": "guardiao-silencioso",
      "13c": "alquimista-estetico",
      "14a": "arquiteto-imagem",
      "14b": "sentimental-narrativo",
      "14c": "performatico-estrategico",
      "15a": "sentimental-narrativo",
      "15b": "mistico-intuitivo",
      "15c": "guardiao-silencioso",
      "16a": "arquiteto-imagem",
      "16b": "camaleao-identitario",
      "16c": "sentimental-narrativo",
      "17a": "camaleao-identitario",
      "17b": "guardiao-silencioso",
      "17c": "mistico-intuitivo",
      "18a": "mistico-intuitivo",
      "18b": "arquiteto-imagem",
      "18c": "performatico-estrategico",
      "19a": "arquiteto-imagem",
      "19b": "performatico-estrategico",
      "19c": "alquimista-estetico",
      "20a": "arquiteto-imagem",
      "20b": "camaleao-identitario",
      "20c": "guardiao-silencioso",
      "21a": "performatico-estrategico",
      "21b": "mistico-intuitivo",
      "21c": "sentimental-narrativo",
      "22a": "sentimental-narrativo",
      "22b": "performatico-estrategico",
      "22c": "arquiteto-imagem",
      "22d": "mistico-intuitivo",
      "23a": "arquiteto-imagem",
      "23b": "guardiao-silencioso",
      "23c": "camaleao-identitario",
      "24a": "sentimental-narrativo",
      "24b": "guardiao-silencioso",
      "24c": "camaleao-identitario",
      "25a": "sentimental-narrativo",
      "25b": "guardiao-silencioso",
      "25c": "arquiteto-imagem",
      "26a": "arquiteto-imagem",
      "26b": "guardiao-silencioso",
      "27a": "performatico-estrategico",
      "27b": "alquimista-estetico",
      "28a": "alquimista-estetico",
      "28b": "mistico-intuitivo",
      "29a": "camaleao-identitario",
      "29b": "sentimental-narrativo",
      "30a": "guardiao-silencioso",
      "30b": "mistico-intuitivo",
      "31a": "sentimental-narrativo",
      "31b": "performatico-estrategico",
    }

    // Count points for each profile
    Object.entries(answers).forEach(([_, answerId]) => {
      const profileId = answerProfileMap[answerId]
      if (profileId) {
        profileScores[profileId] += 1
      }
    })

    // Find profile with highest score
    let maxScore = 0
    let resultProfileId = ""

    Object.entries(profileScores).forEach(([profileId, score]) => {
      if (score > maxScore) {
        maxScore = score
        resultProfileId = profileId
      }
    })

    return resultProfileId
  }

  if (showingResult) {
    const resultProfileId = calculateResult()
    const profile = profiles.find((p) => p.id === resultProfileId)
    return <ProfileResult profile={profile} onReset={resetQuiz} />
  }

  return (
    <div className="container max-w-3xl mx-auto py-10 px-4">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">Descubra qual é a sua Tatuagem Ideal</CardTitle>
          <CardDescription className="text-center">
            Responda todas as perguntas para descobrir seu perfil estético
          </CardDescription>
          <div className="mt-2">
            <Progress value={progress} className="h-2" />
            <p className="text-sm text-muted-foreground text-right mt-1">
              {currentQuestionIndex + 1} de {questions.length} perguntas
            </p>
          </div>
        </CardHeader>

        {currentQuestion && (
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-6">{currentQuestion.question}</h2>
            <div className="grid gap-4">
              {currentQuestion.answers.map((answer) => (
                <Button
                  key={answer.id}
                  variant="outline"
                  className="justify-start h-auto p-4 text-left"
                  onClick={() => handleAnswer(answer.id)}
                >
                  {answer.text}
                </Button>
              ))}
            </div>
          </CardContent>
        )}

        <CardFooter className="flex justify-between">
          <Button
            variant="ghost"
            onClick={resetQuiz}
            disabled={currentQuestionIndex === 0 && Object.keys(answers).length === 0}
          >
            Recomeçar
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}

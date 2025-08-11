"use client"

import { useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Circle } from "lucide-react"

const assessmentQuestions = [
  {
    id: 1,
    question: "What is your name?",
    options: ["My name is John", "I am John", "John is my name", "All are correct"],
    correct: 3,
    level: 1,
  },
  {
    id: 2,
    question: "Choose the correct sentence:",
    options: ["She don't like coffee", "She doesn't like coffee", "She not like coffee", "She no like coffee"],
    correct: 1,
    level: 1,
  },
  {
    id: 3,
    question: "I _____ to the store yesterday.",
    options: ["go", "went", "going", "goes"],
    correct: 1,
    level: 2,
  },
  {
    id: 4,
    question: "If I _____ rich, I would travel the world.",
    options: ["am", "was", "were", "be"],
    correct: 2,
    level: 3,
  },
  {
    id: 5,
    question: "The book _____ by millions of people.",
    options: ["has read", "has been read", "have read", "have been read"],
    correct: 1,
    level: 4,
  },
  {
    id: 6,
    question: "Had I known about the meeting, I _____ attended.",
    options: ["would have", "will have", "would", "will"],
    correct: 0,
    level: 5,
  },
  {
    id: 7,
    question: "The phenomenon is _____ complex to understand without proper training.",
    options: ["too", "so", "very", "quite"],
    correct: 0,
    level: 4,
  },
  {
    id: 8,
    question: "Choose the most appropriate word: The research findings were _____.",
    options: ["incredulous", "incredible", "incredibility", "incredibly"],
    correct: 1,
    level: 5,
  },
]

export default function AssessmentPage() {
  const searchParams = useSearchParams()
  const [userName, setUserName] = useState("")
  const [userLang, setUserLang] = useState("")
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [assessmentComplete, setAssessmentComplete] = useState(false)
  const [userLevel, setUserLevel] = useState(1)

  useEffect(() => {
    const name = searchParams.get("name")
    const lang = searchParams.get("lang")

    if (name) setUserName(decodeURIComponent(name))
    if (lang) setUserLang(lang)
  }, [searchParams])

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
  }

  const handleNextQuestion = () => {
    if (selectedAnswer !== null) {
      const newAnswers = [...answers, selectedAnswer]
      setAnswers(newAnswers)

      if (currentQuestion < assessmentQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
      } else {
        // Calculate user level based on answers
        let correctAnswers = 0
        newAnswers.forEach((answer, index) => {
          if (answer === assessmentQuestions[index].correct) {
            correctAnswers++
          }
        })

        // Determine level based on performance
        let level = 1
        if (correctAnswers >= 7) level = 5
        else if (correctAnswers >= 6) level = 4
        else if (correctAnswers >= 4) level = 3
        else if (correctAnswers >= 2) level = 2

        setUserLevel(level)
        setAssessmentComplete(true)
      }
    }
  }

  const handleStartLearning = () => {
    window.location.href = `/learning?lang=${userLang}&name=${encodeURIComponent(userName)}&level=${userLevel}`
  }

  const progress = ((currentQuestion + 1) / assessmentQuestions.length) * 100

  if (assessmentComplete) {
    const levelNames = ["", "Beginner", "Elementary", "Intermediate", "Upper-Intermediate", "Advanced"]

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 flex items-center justify-center p-4">
        <Card className="max-w-lg w-full">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-green-600">Assessment Complete! 🎉</CardTitle>
            <CardDescription>Your English proficiency level has been determined</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="bg-blue-100 rounded-lg p-6">
              <h3 className="text-2xl font-bold text-blue-800 mb-2">Your Level</h3>
              <div className="text-4xl font-bold text-blue-600">{levelNames[userLevel]}</div>
              <div className="text-lg text-blue-700">Level {userLevel} of 5</div>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">Your Results:</h4>
              <p className="text-gray-600">
                You answered {answers.filter((answer, index) => answer === assessmentQuestions[index].correct).length}{" "}
                out of {assessmentQuestions.length} questions correctly.
              </p>
            </div>

            <Button onClick={handleStartLearning} className="w-full" size="lg">
              Start Learning at Level {userLevel}
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const question = assessmentQuestions[currentQuestion]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-2xl font-bold">English Proficiency Assessment</h1>
            <span className="text-sm text-gray-600">
              Question {currentQuestion + 1} of {assessmentQuestions.length}
            </span>
          </div>
          <Progress value={progress} className="w-full" />
        </div>

        {/* Question Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">{question.question}</CardTitle>
            <CardDescription>Choose the best answer</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={selectedAnswer?.toString()}
              onValueChange={(value) => handleAnswerSelect(Number.parseInt(value))}
            >
              {question.options.map((option, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>

            <div className="mt-6 flex justify-between items-center">
              <div className="text-sm text-gray-500">Level {question.level} Question</div>
              <Button onClick={handleNextQuestion} disabled={selectedAnswer === null}>
                {currentQuestion === assessmentQuestions.length - 1 ? "Complete Assessment" : "Next Question"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Question Overview */}
        <div className="mt-6 flex justify-center space-x-2">
          {assessmentQuestions.map((_, index) => (
            <div key={index} className="flex items-center">
              {index < currentQuestion ? (
                <CheckCircle className="w-6 h-6 text-green-500" />
              ) : index === currentQuestion ? (
                <Circle className="w-6 h-6 text-blue-500 fill-current" />
              ) : (
                <Circle className="w-6 h-6 text-gray-300" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

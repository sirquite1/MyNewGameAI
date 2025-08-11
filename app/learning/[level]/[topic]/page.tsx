"use client"

import { useParams, useSearchParams } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { WritingTaskComponent } from "@/components/writing-task"
import { BookOpen, CheckCircle, X, Lightbulb, Award, PenTool } from "lucide-react"
import { learningContent, type Question } from "@/data/learning-content"

export default function TopicPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const level = Number.parseInt(params.level as string)
  const topic = params.topic as string
  const [currentTab, setCurrentTab] = useState("lesson")
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, string>>({})
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({})
  const [practiceResults, setPracticeResults] = useState<Record<string, boolean>>({})
  const [quizResults, setQuizResults] = useState<Record<string, boolean>>({})
  const [showPracticeResults, setShowPracticeResults] = useState(false)
  const [showQuizResults, setShowQuizResults] = useState(false)

  const levelContent = learningContent[level]
  const topicContent = levelContent?.topics[topic]

  if (!topicContent) {
    return <div>Topic not found</div>
  }

  const handleAnswerChange = (questionId: string, answer: string, isQuiz = false) => {
    if (isQuiz) {
      setQuizAnswers((prev) => ({ ...prev, [questionId]: answer }))
    } else {
      setPracticeAnswers((prev) => ({ ...prev, [questionId]: answer }))
    }
  }

  const checkAnswers = (questions: Question[], answers: Record<string, string>, isQuiz = false) => {
    const results: Record<string, boolean> = {}

    questions.forEach((question) => {
      const userAnswer = answers[question.id]
      let isCorrect = false

      if (question.type === "multiple-choice") {
        isCorrect = Number.parseInt(userAnswer) === question.correct
      } else if (question.type === "true-false") {
        isCorrect = userAnswer.toLowerCase() === question.correct.toString().toLowerCase()
      } else if (question.type === "fill-blank") {
        const correctAnswers = question.correct.toString().toLowerCase().split("/")
        isCorrect = correctAnswers.some((correct) => userAnswer.toLowerCase().trim() === correct.trim())
      }

      results[question.id] = isCorrect
    })

    if (isQuiz) {
      setQuizResults(results)
      setShowQuizResults(true)
    } else {
      setPracticeResults(results)
      setShowPracticeResults(true)
    }
  }

  const renderQuestion = (question: Question, isQuiz = false) => {
    const answers = isQuiz ? quizAnswers : practiceAnswers
    const results = isQuiz ? quizResults : practiceResults
    const showResults = isQuiz ? showQuizResults : showPracticeResults

    return (
      <Card key={question.id} className="mb-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">{question.question}</CardTitle>
            <Badge
              variant={question.difficulty <= 2 ? "default" : question.difficulty <= 4 ? "secondary" : "destructive"}
            >
              Level {question.difficulty}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {question.type === "multiple-choice" && (
            <RadioGroup
              value={answers[question.id] || ""}
              onValueChange={(value) => handleAnswerChange(question.id, value, isQuiz)}
            >
              {question.options?.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={index.toString()} id={`${question.id}-${index}`} />
                  <Label htmlFor={`${question.id}-${index}`}>{option}</Label>
                </div>
              ))}
            </RadioGroup>
          )}

          {question.type === "fill-blank" && (
            <Input
              placeholder="Type your answer here..."
              value={answers[question.id] || ""}
              onChange={(e) => handleAnswerChange(question.id, e.target.value, isQuiz)}
            />
          )}

          {question.type === "true-false" && (
            <RadioGroup
              value={answers[question.id] || ""}
              onValueChange={(value) => handleAnswerChange(question.id, value, isQuiz)}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="true" id={`${question.id}-true`} />
                <Label htmlFor={`${question.id}-true`}>True</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="false" id={`${question.id}-false`} />
                <Label htmlFor={`${question.id}-false`}>False</Label>
              </div>
            </RadioGroup>
          )}

          {question.type === "essay" && (
            <Textarea
              placeholder="Write your answer here..."
              value={answers[question.id] || ""}
              onChange={(e) => handleAnswerChange(question.id, e.target.value, isQuiz)}
              rows={4}
            />
          )}

          {showResults && (
            <div
              className={`p-3 rounded-lg ${results[question.id] ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}
            >
              <div className="flex items-center gap-2 mb-2">
                {results[question.id] ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                  <X className="w-5 h-5 text-red-600" />
                )}
                <span className={`font-semibold ${results[question.id] ? "text-green-800" : "text-red-800"}`}>
                  {results[question.id] ? "Correct!" : "Incorrect"}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-700">{question.explanation}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  const calculateScore = (results: Record<string, boolean>) => {
    const total = Object.keys(results).length
    const correct = Object.values(results).filter(Boolean).length
    return total > 0 ? Math.round((correct / total) * 100) : 0
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{topicContent.title}</h1>
              <p className="text-gray-600">
                {levelContent.name} - Level {level}
              </p>
            </div>
            <Badge className="bg-blue-100 text-blue-800">{topicContent.description}</Badge>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="lesson" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Lesson
            </TabsTrigger>
            <TabsTrigger value="practice" className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Practice
            </TabsTrigger>
            <TabsTrigger value="writing" className="flex items-center gap-2">
              <PenTool className="w-4 h-4" />
              Writing
            </TabsTrigger>
            <TabsTrigger value="quiz" className="flex items-center gap-2">
              <Award className="w-4 h-4" />
              Self-Check Quiz
            </TabsTrigger>
          </TabsList>

          <TabsContent value="lesson" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Learning Content
                </CardTitle>
                <CardDescription>{topicContent.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Rules Section */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-blue-800">Key Rules & Concepts</h3>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <ul className="space-y-2">
                      {topicContent.rules.map((rule, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-blue-800">{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Examples Section */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-green-800">Examples</h3>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <ul className="space-y-2">
                      {topicContent.examples.map((example, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-green-800 font-mono text-sm">{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex justify-center">
                  <Button onClick={() => setCurrentTab("practice")} size="lg">
                    Start Practice Exercises
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="practice" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Practice Questions
                </CardTitle>
                <CardDescription>Practice what you've learned with these exercises</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topicContent.practiceQuestions.map((question) => renderQuestion(question, false))}
                </div>

                <div className="flex gap-4 mt-6">
                  <Button
                    onClick={() => checkAnswers(topicContent.practiceQuestions, practiceAnswers, false)}
                    disabled={Object.keys(practiceAnswers).length === 0}
                  >
                    Check Answers
                  </Button>

                  {showPracticeResults && (
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">Score: {calculateScore(practiceResults)}%</Badge>
                      <Button
                        variant="outline"
                        onClick={() => setCurrentTab("quiz")}
                        disabled={calculateScore(practiceResults) < 70}
                      >
                        {calculateScore(practiceResults) >= 70 ? "Take Self-Check Quiz" : "Practice More (Need 70%+)"}
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="writing" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PenTool className="w-5 h-5" />
                  Writing Tasks
                </CardTitle>
                <CardDescription>Apply what you've learned through guided writing exercises</CardDescription>
              </CardHeader>
              <CardContent>
                {topicContent.writingTasks && topicContent.writingTasks.length > 0 ? (
                  <div className="space-y-6">
                    {topicContent.writingTasks.map((task, index) => (
                      <WritingTaskComponent key={task.id} task={task} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <PenTool className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No writing tasks available for this topic yet.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="quiz" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Self-Check Quiz
                </CardTitle>
                <CardDescription>Test your mastery of this topic</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topicContent.selfCheckQuiz.map((question) => renderQuestion(question, true))}
                </div>

                <div className="flex gap-4 mt-6">
                  <Button
                    onClick={() => checkAnswers(topicContent.selfCheckQuiz, quizAnswers, true)}
                    disabled={Object.keys(quizAnswers).length === 0}
                  >
                    Submit Quiz
                  </Button>

                  {showQuizResults && (
                    <div className="flex items-center gap-2">
                      <Badge variant={calculateScore(quizResults) >= 80 ? "default" : "destructive"}>
                        Final Score: {calculateScore(quizResults)}%
                      </Badge>
                      {calculateScore(quizResults) >= 80 ? (
                        <Badge className="bg-green-500 text-white">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Topic Mastered!
                        </Badge>
                      ) : (
                        <Button variant="outline" onClick={() => setCurrentTab("lesson")}>
                          Review Lesson (Need 80%+)
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

"use client"

import { useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Users, Award, Target, TrendingUp, Clock, PenTool } from "lucide-react"
import { learningContent } from "@/data/learning-content"

const levelContent = {
  1: {
    name: "Beginner",
    description: "Basic English fundamentals",
    topics: [
      { key: "alphabet-pronunciation", name: "Alphabet & Pronunciation" },
      { key: "basic-greetings", name: "Basic Greetings" },
      { key: "numbers-1-100", name: "Numbers 1-100" },
      { key: "simple-present", name: "Simple Present Tense" },
      { key: "common-vocabulary", name: "Common Vocabulary" },
    ],
    color: "bg-red-100 text-red-800",
  },
  2: {
    name: "Elementary",
    description: "Building essential skills",
    topics: [
      { key: "past-tense", name: "Past Tense" },
      { key: "future-tense", name: "Future Tense" },
      { key: "question-formation", name: "Question Formation" },
      { key: "prepositions", name: "Prepositions" },
      { key: "daily-routines", name: "Daily Routines" },
    ],
    color: "bg-orange-100 text-orange-800",
  },
  3: {
    name: "Intermediate",
    description: "Expanding communication abilities",
    topics: [
      { key: "present-perfect", name: "Present Perfect" },
      { key: "conditionals", name: "Conditionals" },
      { key: "modal-verbs", name: "Modal Verbs" },
      { key: "passive-voice", name: "Passive Voice" },
      { key: "complex-sentences", name: "Complex Sentences" },
    ],
    color: "bg-yellow-100 text-yellow-800",
  },
  4: {
    name: "Upper-Intermediate",
    description: "Advanced grammar and vocabulary",
    topics: [
      { key: "advanced-tenses", name: "Advanced Tenses" },
      { key: "reported-speech", name: "Reported Speech" },
      { key: "advanced-vocabulary", name: "Advanced Vocabulary" },
      { key: "idioms-phrases", name: "Idioms & Phrases" },
      { key: "business-english", name: "Business English" },
    ],
    color: "bg-green-100 text-green-800",
  },
  5: {
    name: "Advanced",
    description: "Mastery and fluency",
    topics: [
      { key: "complex-grammar", name: "Complex Grammar" },
      { key: "academic-writing", name: "Academic Writing" },
      { key: "advanced-speaking", name: "Advanced Speaking" },
      { key: "literature-analysis", name: "Literature Analysis" },
      { key: "professional-communication", name: "Professional Communication" },
    ],
    color: "bg-blue-100 text-blue-800",
  },
}

export default function LearningPage() {
  const searchParams = useSearchParams()
  const [userName, setUserName] = useState("")
  const [userLang, setUserLang] = useState("")
  const [userLevel, setUserLevel] = useState(1)
  const [progress, setProgress] = useState(0)
  const [currentTopic, setCurrentTopic] = useState(0)

  useEffect(() => {
    const name = searchParams.get("name")
    const lang = searchParams.get("lang")
    const level = searchParams.get("level")

    if (name) setUserName(decodeURIComponent(name))
    if (lang) setUserLang(lang)
    if (level) setUserLevel(Number.parseInt(level))
  }, [searchParams])

  const currentLevelContent = levelContent[userLevel as keyof typeof levelContent]

  const handleTopicClick = (topicKey: string) => {
    window.location.href = `/learning/${userLevel}/${topicKey}?name=${encodeURIComponent(userName)}&lang=${userLang}`
  }

  const handleTopicComplete = () => {
    const newProgress = ((currentTopic + 1) / currentLevelContent.topics.length) * 100
    setProgress(newProgress)

    if (currentTopic < currentLevelContent.topics.length - 1) {
      setCurrentTopic(currentTopic + 1)
    }
  }

  const handleLevelComplete = () => {
    if (userLevel < 5) {
      window.location.href = `/learning?lang=${userLang}&name=${encodeURIComponent(userName)}&level=${userLevel + 1}`
    }
  }

  const handleRepeatLevel = () => {
    setCurrentTopic(0)
    setProgress(0)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Welcome back, {userName}!</h1>
              <p className="text-gray-600">Continue your English learning journey</p>
            </div>
            <Badge className={currentLevelContent.color}>
              Level {userLevel}: {currentLevelContent.name}
            </Badge>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Learning Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Level {userLevel} Progress
                </CardTitle>
                <CardDescription>{currentLevelContent.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span>Overall Progress</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <Progress value={progress} className="w-full" />
                  <div className="text-sm text-gray-600">
                    Topic {currentTopic + 1} of {currentLevelContent.topics.length}:{" "}
                    {currentLevelContent.topics[currentTopic]?.name}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Topics Grid */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Learning Topics
                </CardTitle>
                <CardDescription>Click on any topic to start learning</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {currentLevelContent.topics.map((topic, index) => (
                    <Card
                      key={topic.key}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        index < currentTopic
                          ? "bg-green-50 border-green-200"
                          : index === currentTopic
                            ? "bg-blue-50 border-blue-200"
                            : "bg-gray-50 border-gray-200"
                      }`}
                      onClick={() => handleTopicClick(topic.key)}
                    >
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{topic.name}</CardTitle>
                          <Badge
                            variant={
                              index < currentTopic ? "default" : index === currentTopic ? "secondary" : "outline"
                            }
                          >
                            {index < currentTopic ? "Complete" : index === currentTopic ? "Current" : "Locked"}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600">
                          {learningContent[userLevel]?.topics[topic.key]?.description || "Click to start learning"}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Level Completion */}
            {progress >= 100 && (
              <Card className="border-green-200 bg-green-50">
                <CardHeader>
                  <CardTitle className="text-green-800">🎉 Level {userLevel} Complete!</CardTitle>
                  <CardDescription>Choose your next step</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Button onClick={handleRepeatLevel} variant="outline">
                      Repeat Level {userLevel}
                    </Button>
                    {userLevel < 5 && <Button onClick={handleLevelComplete}>Advance to Level {userLevel + 1}</Button>}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Level Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  All Levels
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries(levelContent).map(([level, content]) => (
                    <div
                      key={level}
                      className={`p-3 rounded flex items-center gap-3 ${
                        Number.parseInt(level) === userLevel
                          ? "bg-blue-100 text-blue-800 border border-blue-200"
                          : Number.parseInt(level) < userLevel
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          Number.parseInt(level) === userLevel
                            ? "bg-blue-500 text-white"
                            : Number.parseInt(level) < userLevel
                              ? "bg-green-500 text-white"
                              : "bg-gray-400 text-white"
                        }`}
                      >
                        {level}
                      </div>
                      <div>
                        <div className="font-semibold">{content.name}</div>
                        <div className="text-xs opacity-75">{content.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Your Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Current Level</span>
                  <span className="font-semibold">{userLevel}/5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Topics Completed</span>
                  <span className="font-semibold">
                    {currentTopic}/{currentLevelContent.topics.length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Study Time Today</span>
                  <span className="font-semibold">25 min</span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Users className="w-4 h-4 mr-2" />
                  Join Study Group
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Review Previous Topics
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Award className="w-4 h-4 mr-2" />
                  View Achievements
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => (window.location.href = "/writing-practice")}
                >
                  <PenTool className="w-4 h-4 mr-2" />
                  Writing Practice Center
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

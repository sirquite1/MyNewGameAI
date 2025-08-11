"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { PenTool, CheckCircle, AlertCircle, Lightbulb, Target } from "lucide-react"
import type { WritingTask } from "@/data/learning-content"

interface WritingTaskComponentProps {
  task: WritingTask
  onComplete?: () => void
}

export function WritingTaskComponent({ task, onComplete }: WritingTaskComponentProps) {
  const [userText, setUserText] = useState("")
  const [currentStep, setCurrentStep] = useState(0)
  const [showFeedback, setShowFeedback] = useState(false)
  const [wordCount, setWordCount] = useState(0)

  const handleTextChange = (text: string) => {
    setUserText(text)
    setWordCount(
      text
        .trim()
        .split(/\s+/)
        .filter((word) => word.length > 0).length,
    )
  }

  const getWordCountStatus = () => {
    if (wordCount < task.wordLimit.min) return "below"
    if (wordCount > task.wordLimit.max) return "above"
    return "within"
  }

  const getWordCountColor = () => {
    const status = getWordCountStatus()
    if (status === "within") return "text-green-600"
    if (status === "above") return "text-red-600"
    return "text-orange-600"
  }

  const handleSubmit = () => {
    setShowFeedback(true)
    if (onComplete) onComplete()
  }

  const renderInstructions = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="w-5 h-5" />
          Instructions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="space-y-2">
          {task.instructions.map((instruction, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-0.5">
                {index + 1}
              </span>
              <span className="text-gray-700">{instruction}</span>
            </li>
          ))}
        </ol>

        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <PenTool className="w-4 h-4 text-blue-600" />
            <span className="font-semibold text-blue-800">Word Limit</span>
          </div>
          <p className="text-blue-700">
            Write between {task.wordLimit.min} and {task.wordLimit.max} words
          </p>
        </div>
      </CardContent>
    </Card>
  )

  const renderRubric = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5" />
          Evaluation Rubric
        </CardTitle>
        <CardDescription>Your writing will be evaluated based on these criteria</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {task.rubric.map((criterion, index) => (
            <div key={index} className="border rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3">{criterion.criteria}</h4>
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-green-50 p-3 rounded">
                  <div className="font-medium text-green-800 mb-1">Excellent</div>
                  <p className="text-sm text-green-700">{criterion.excellent}</p>
                </div>
                <div className="bg-yellow-50 p-3 rounded">
                  <div className="font-medium text-yellow-800 mb-1">Good</div>
                  <p className="text-sm text-yellow-700">{criterion.good}</p>
                </div>
                <div className="bg-red-50 p-3 rounded">
                  <div className="font-medium text-red-800 mb-1">Needs Work</div>
                  <p className="text-sm text-red-700">{criterion.needsWork}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )

  const renderSample = () =>
    task.sampleResponse && (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            Sample Response
          </CardTitle>
          <CardDescription>Here's an example to guide your writing</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500">
            <p className="text-gray-700 italic">{task.sampleResponse}</p>
          </div>
          <Alert className="mt-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              This is just an example. Write your own original response based on your experiences and ideas.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )

  const renderWritingArea = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <PenTool className="w-5 h-5" />
          Your Writing
        </CardTitle>
        <CardDescription>{task.prompt}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="Start writing here..."
          value={userText}
          onChange={(e) => handleTextChange(e.target.value)}
          rows={12}
          className="resize-none"
        />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className={`text-sm font-medium ${getWordCountColor()}`}>Word count: {wordCount}</span>
            <span className="text-sm text-gray-500">
              Target: {task.wordLimit.min}-{task.wordLimit.max} words
            </span>
          </div>

          <Progress value={Math.min((wordCount / task.wordLimit.max) * 100, 100)} className="w-32" />
        </div>

        {getWordCountStatus() !== "within" && (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {getWordCountStatus() === "below"
                ? `You need ${task.wordLimit.min - wordCount} more words to reach the minimum.`
                : `You have ${wordCount - task.wordLimit.max} words over the maximum limit.`}
            </AlertDescription>
          </Alert>
        )}

        <Button
          onClick={handleSubmit}
          disabled={getWordCountStatus() !== "within" || userText.trim().length === 0}
          className="w-full"
        >
          Submit Writing Task
        </Button>
      </CardContent>
    </Card>
  )

  const renderFeedback = () =>
    showFeedback && (
      <Card className="border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="text-green-800">Task Submitted Successfully! 🎉</CardTitle>
          <CardDescription>Your writing has been submitted for review</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Self-Reflection Questions:</h4>
            <ul className="space-y-2 text-sm">
              <li>• Did you follow all the instructions?</li>
              <li>• Did you meet the word count requirements?</li>
              <li>• Did you use the target grammar structures correctly?</li>
              <li>• Is your writing clear and well-organized?</li>
              <li>• Did you proofread for spelling and grammar errors?</li>
            </ul>
          </div>

          <Alert>
            <Lightbulb className="h-4 w-4" />
            <AlertDescription>
              In a real classroom setting, your teacher would provide detailed feedback based on the rubric criteria.
              For now, use the self-reflection questions to evaluate your work.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )

  return (
    <div className="space-y-6">
      {/* Task Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">{task.title}</CardTitle>
              <CardDescription className="text-lg mt-2">{task.prompt}</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={task.difficulty <= 2 ? "default" : task.difficulty <= 4 ? "secondary" : "destructive"}>
                Level {task.difficulty}
              </Badge>
              <Badge variant="outline" className="capitalize">
                {task.type.replace("-", " ")}
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Main Content */}
      <Tabs defaultValue="instructions" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="instructions">Instructions</TabsTrigger>
          <TabsTrigger value="rubric">Rubric</TabsTrigger>
          <TabsTrigger value="sample">Sample</TabsTrigger>
          <TabsTrigger value="write">Write</TabsTrigger>
        </TabsList>

        <TabsContent value="instructions" className="space-y-4">
          {renderInstructions()}
        </TabsContent>

        <TabsContent value="rubric" className="space-y-4">
          {renderRubric()}
        </TabsContent>

        <TabsContent value="sample" className="space-y-4">
          {renderSample()}
        </TabsContent>

        <TabsContent value="write" className="space-y-4">
          {renderWritingArea()}
          {renderFeedback()}
        </TabsContent>
      </Tabs>
    </div>
  )
}

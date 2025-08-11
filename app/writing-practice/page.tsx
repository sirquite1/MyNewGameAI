"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { WritingTaskComponent } from "@/components/writing-task"
import { PenTool, Filter, BookOpen } from "lucide-react"
import { learningContent } from "@/data/learning-content"

export default function WritingPracticePage() {
  const [selectedLevel, setSelectedLevel] = useState<string>("all")
  const [selectedType, setSelectedType] = useState<string>("all")
  const [selectedTask, setSelectedTask] = useState<string | null>(null)

  // Collect all writing tasks from all levels
  const allWritingTasks = Object.entries(learningContent).flatMap(([levelNum, levelData]) =>
    Object.entries(levelData.topics).flatMap(
      ([topicKey, topicData]) =>
        topicData.writingTasks?.map((task) => ({
          ...task,
          level: Number.parseInt(levelNum),
          levelName: levelData.name,
          topic: topicData.title,
          topicKey,
        })) || [],
    ),
  )

  const filteredTasks = allWritingTasks.filter((task) => {
    const levelMatch = selectedLevel === "all" || task.level.toString() === selectedLevel
    const typeMatch = selectedType === "all" || task.type === selectedType
    return levelMatch && typeMatch
  })

  const taskTypes = [...new Set(allWritingTasks.map((task) => task.type))]

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      "sentence-building": "bg-blue-100 text-blue-800",
      paragraph: "bg-green-100 text-green-800",
      essay: "bg-purple-100 text-purple-800",
      creative: "bg-pink-100 text-pink-800",
      business: "bg-orange-100 text-orange-800",
      academic: "bg-red-100 text-red-800",
    }
    return colors[type] || "bg-gray-100 text-gray-800"
  }

  if (selectedTask) {
    const task = allWritingTasks.find((t) => t.id === selectedTask)
    if (task) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
          <header className="bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Writing Practice</h1>
                  <p className="text-gray-600">
                    {task.levelName} - {task.topic}
                  </p>
                </div>
                <Button variant="outline" onClick={() => setSelectedTask(null)}>
                  ← Back to Tasks
                </Button>
              </div>
            </div>
          </header>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <WritingTaskComponent task={task} />
          </div>
        </div>
      )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Writing Practice Center</h1>
              <p className="text-gray-600">Improve your writing skills with guided exercises</p>
            </div>
            <Badge className="bg-purple-100 text-purple-800">{filteredTasks.length} Tasks Available</Badge>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filter Writing Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Level</label>
                <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="1">Level 1 - Beginner</SelectItem>
                    <SelectItem value="2">Level 2 - Elementary</SelectItem>
                    <SelectItem value="3">Level 3 - Intermediate</SelectItem>
                    <SelectItem value="4">Level 4 - Upper-Intermediate</SelectItem>
                    <SelectItem value="5">Level 5 - Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Task Type</label>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {taskTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Writing Tasks Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.map((task) => (
            <Card key={task.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{task.title}</CardTitle>
                    <CardDescription className="text-sm">{task.topic}</CardDescription>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Badge
                      variant={task.difficulty <= 2 ? "default" : task.difficulty <= 4 ? "secondary" : "destructive"}
                    >
                      Level {task.difficulty}
                    </Badge>
                    <Badge className={getTypeColor(task.type)}>{task.type.replace("-", " ")}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">{task.prompt}</p>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <span>
                    {task.wordLimit.min}-{task.wordLimit.max} words
                  </span>
                  <span>{task.levelName}</span>
                </div>
                <Button onClick={() => setSelectedTask(task.id)} className="w-full" size="sm">
                  <PenTool className="w-4 h-4 mr-2" />
                  Start Writing
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTasks.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">No tasks found</h3>
              <p className="text-gray-500">Try adjusting your filters to see more writing tasks.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

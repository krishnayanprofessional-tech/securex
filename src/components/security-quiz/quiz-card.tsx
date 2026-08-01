"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  CheckCircle, 
  XCircle,
  RotateCcw,
  Trophy,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { getRandomQuestions, QuizQuestion } from "@/lib/quiz-questions"
import { addActivity } from "@/lib/activity-tracker"

export function QuizCard() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>([])
  const [showResults, setShowResults] = useState(false)
  const [timer, setTimer] = useState(30)
  const [isTimerRunning, setIsTimerRunning] = useState(true)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    initializeQuiz()
  }, [])

  const initializeQuiz = () => {
    const newQuestions = getRandomQuestions(10)
    setQuestions(newQuestions)
    setCurrentQuestion(0)
    setSelectedAnswers(new Array(newQuestions.length).fill(null))
    setShowResults(false)
    setTimer(30)
    setIsTimerRunning(true)
    setIsInitialized(true)
  }

  const question = questions[currentQuestion]
  const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0

  useEffect(() => {
    if (!isTimerRunning || showResults || questions.length === 0) return
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          handleNext()
          return 30
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [isTimerRunning, currentQuestion, showResults, questions])

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setTimer(30)
    } else {
      handleFinish()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setTimer(30)
    }
  }

  const handleFinish = () => {
    setIsTimerRunning(false)
    setShowResults(true)
    const correctCount = selectedAnswers.filter((a, i) => a === questions[i].correctAnswer).length
    addActivity("Quiz completed", "Security Quiz", `Score: ${correctCount}/${questions.length}`)
  }

  const handleRestart = () => {
    initializeQuiz()
  }

  const calculateScore = () => {
    let correct = 0
    selectedAnswers.forEach((answer, index) => {
      if (answer === questions[index].correctAnswer) correct++
    })
    return correct
  }

  const getScoreGrade = (score: number) => {
    const percentage = (score / questions.length) * 100
    if (percentage >= 90) return { label: "Expert!", color: "text-[#22c55e]" }
    if (percentage >= 70) return { label: "Good Job!", color: "text-blue-400" }
    if (percentage >= 50) return { label: "Not Bad!", color: "text-[#eab308]" }
    return { label: "Keep Learning!", color: "text-red-400" }
  }

  if (!isInitialized || questions.length === 0) {
    return (
      <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
        <CardContent className="py-8 text-center">
          <p className="text-[#888]">Loading questions...</p>
        </CardContent>
      </Card>
    )
  }

  if (showResults) {
    const score = calculateScore()
    const grade = getScoreGrade(score)

    return (
      <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
        <CardHeader className="text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
            <Trophy className="w-16 h-16 text-[#eab308] mx-auto mb-4" />
          </motion.div>
          <CardTitle className="text-2xl text-white">Quiz Complete!</CardTitle>
          <CardDescription>
            <span className={grade.color}>{grade.label}</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
              className="text-5xl font-bold text-white">
              {score}/{questions.length}
            </motion.div>
            <p className="text-[#888] mt-2">{Math.round((score / questions.length) * 100)}% Correct</p>
          </div>

          <Progress value={(score / questions.length) * 100} className="h-3 bg-[#111] [&>div]:bg-[#22c55e]" />

          <div className="space-y-3">
            <h3 className="font-semibold text-white">Review Answers</h3>
            {questions.map((q, index) => {
              const userAnswer = selectedAnswers[index]
              const isCorrect = userAnswer === q.correctAnswer
              return (
                <motion.div key={q.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }} className="p-3 rounded-lg bg-[#111]">
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle className="w-5 h-5 text-[#22c55e] mt-0.5 flex-shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-white">{q.question}</p>
                      <p className="text-xs text-[#888] mt-1">
                        Your answer: {userAnswer !== null ? q.options[userAnswer] : "Not answered"}
                      </p>
                      {!isCorrect && (
                        <p className="text-xs text-[#22c55e] mt-1">
                          Correct: {q.options[q.correctAnswer]}
                        </p>
                      )}
                      <p className="text-xs text-[#555] mt-1 italic">{q.explanation}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <Button onClick={handleRestart} className="w-full bg-[#22c55e] hover:bg-[#16a34a] text-black font-medium">
            <RotateCcw className="w-4 h-4 mr-2" />
            Play Again
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-[#0a0a0a] border-[#1a1a1a]">
      <CardHeader>
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary" className="bg-[#111] text-[#888]">
            Question {currentQuestion + 1} of {questions.length}
          </Badge>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-[#222] text-[#888]">{question.category}</Badge>
            <div className="flex items-center gap-1 text-[#888]">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-mono">{timer}s</span>
            </div>
          </div>
        </div>
        <Progress value={progress} className="h-2 bg-[#111] [&>div]:bg-[#22c55e]" />
      </CardHeader>
      <CardContent className="space-y-6">
        <AnimatePresence mode="wait">
          <motion.div key={currentQuestion} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>
            <h3 className="text-lg font-semibold text-white mb-4">{question.question}</h3>
            <div className="space-y-2">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswers[currentQuestion] === index
                return (
                  <motion.button key={index} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleAnswerSelect(index)}
                    className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                      isSelected
                        ? "border-[#22c55e] bg-[#22c55e]/10 text-[#22c55e]"
                        : "border-[#1a1a1a] text-[#888] hover:border-[#333] hover:text-white"
                    }`}>
                    <span className="font-medium">{String.fromCharCode(65 + index)}. {option}</span>
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between pt-4 border-t border-[#1a1a1a]">
          <Button variant="outline" onClick={handlePrevious} disabled={currentQuestion === 0}
            className="border-[#222] text-[#888] hover:bg-[#111] hover:text-white">
            <ChevronLeft className="w-4 h-4 mr-2" />Previous
          </Button>
          <span className="text-sm text-[#555]">
            {selectedAnswers[currentQuestion] !== null ? "Answered" : "Not answered"}
          </span>
          <Button onClick={handleNext} className="bg-[#22c55e] hover:bg-[#16a34a] text-black font-medium">
            {currentQuestion === questions.length - 1 ? "Finish" : "Next"}
            {currentQuestion < questions.length - 1 && <ChevronRight className="w-4 h-4 ml-2" />}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
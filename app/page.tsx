"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Globe, BookOpen, Users, Award } from "lucide-react"

const translations = {
  en: {
    title: "Master English - Adaptive Learning Platform",
    subtitle: "Personalized English learning for Arabic, French, and Spanish speakers",
    selectLanguage: "Select Your Native Language",
    enterName: "Enter Your Name",
    getStarted: "Get Started",
    features: {
      adaptive: "Adaptive Learning",
      adaptiveDesc: "AI-powered progression based on your performance",
      assessment: "Smart Assessment",
      assessmentDesc: "Intelligent placement testing to find your perfect level",
      progress: "Progress Tracking",
      progressDesc: "Monitor your improvement with detailed analytics",
    },
  },
  ar: {
    title: "إتقان اللغة الإنجليزية - منصة التعلم التكيفي",
    subtitle: "تعلم اللغة الإنجليزية المخصص للناطقين بالعربية والفرنسية والإسبانية",
    selectLanguage: "اختر لغتك الأم",
    enterName: "أدخل اسمك",
    getStarted: "ابدأ الآن",
    features: {
      adaptive: "التعلم التكيفي",
      adaptiveDesc: "تقدم مدعوم بالذكاء الاصطناعي بناءً على أدائك",
      assessment: "التقييم الذكي",
      assessmentDesc: "اختبار تحديد المستوى الذكي لإيجاد مستواك المثالي",
      progress: "تتبع التقدم",
      progressDesc: "راقب تحسنك مع التحليلات التفصيلية",
    },
  },
  fr: {
    title: "Maîtriser l'Anglais - Plateforme d'Apprentissage Adaptatif",
    subtitle: "Apprentissage personnalisé de l'anglais pour les locuteurs arabes, français et espagnols",
    selectLanguage: "Sélectionnez Votre Langue Maternelle",
    enterName: "Entrez Votre Nom",
    getStarted: "Commencer",
    features: {
      adaptive: "Apprentissage Adaptatif",
      adaptiveDesc: "Progression alimentée par l'IA basée sur vos performances",
      assessment: "Évaluation Intelligente",
      assessmentDesc: "Test de placement intelligent pour trouver votre niveau parfait",
      progress: "Suivi des Progrès",
      progressDesc: "Surveillez votre amélioration avec des analyses détaillées",
    },
  },
  es: {
    title: "Dominar el Inglés - Plataforma de Aprendizaje Adaptativo",
    subtitle: "Aprendizaje personalizado de inglés para hablantes de árabe, francés y español",
    selectLanguage: "Selecciona Tu Idioma Nativo",
    enterName: "Ingresa Tu Nombre",
    getStarted: "Comenzar",
    features: {
      adaptive: "Aprendizaje Adaptativo",
      adaptiveDesc: "Progresión impulsada por IA basada en tu rendimiento",
      assessment: "Evaluación Inteligente",
      assessmentDesc: "Prueba de ubicación inteligente para encontrar tu nivel perfecto",
      progress: "Seguimiento del Progreso",
      progressDesc: "Monitorea tu mejora con análisis detalladas",
    },
  },
}

export default function HomePage() {
  const [selectedLanguage, setSelectedLanguage] = useState("")
  const [userName, setUserName] = useState("")
  const [currentLang, setCurrentLang] = useState<"en" | "ar" | "fr" | "es">("en")
  const [userEmail, setUserEmail] = useState("")

  const handleLanguageChange = (language: string) => {
    setSelectedLanguage(language)
    setCurrentLang(language as "en" | "ar" | "fr" | "es")
  }

  const handleGetStarted = () => {
    if (selectedLanguage && userName && userEmail) {
      window.location.href = `/welcome?lang=${selectedLanguage}&name=${encodeURIComponent(userName)}&email=${encodeURIComponent(userEmail)}`
    }
  }

  const t = translations[currentLang]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Globe className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">EnglishMaster</span>
            </div>
            <div className="flex items-center space-x-4">
              <Select value={currentLang} onValueChange={(value) => setCurrentLang(value as any)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="ar">العربية</SelectItem>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">{t.title}</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">{t.subtitle}</p>
        </div>

        {/* Registration Form */}
        <Card className="max-w-md mx-auto mb-16">
          <CardHeader>
            <CardTitle className="text-center">Get Started</CardTitle>
            <CardDescription className="text-center">Begin your personalized English learning journey</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">{t.enterName}</Label>
              <Input
                id="name"
                type="text"
                placeholder="Your name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="language">{t.selectLanguage}</Label>
              <Select value={selectedLanguage} onValueChange={handleLanguageChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose your native language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ar">العربية (Arabic)</SelectItem>
                  <SelectItem value="fr">Français (French)</SelectItem>
                  <SelectItem value="es">Español (Spanish)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button
              onClick={handleGetStarted}
              className="w-full"
              disabled={!selectedLanguage || !userName || !userEmail}
            >
              {t.getStarted}
            </Button>
          </CardContent>
        </Card>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader className="text-center">
              <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <CardTitle>{t.features.adaptive}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center">{t.features.adaptiveDesc}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Users className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <CardTitle>{t.features.assessment}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center">{t.features.assessmentDesc}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Award className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <CardTitle>{t.features.progress}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center">{t.features.progressDesc}</p>
            </CardContent>
          </Card>
        </div>

        {/* Learning Levels Preview */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center mb-8">5-Level Adaptive Program</h2>
          <div className="grid md:grid-cols-5 gap-4">
            {["Beginner", "Elementary", "Intermediate", "Upper-Intermediate", "Advanced"].map((level, index) => (
              <div key={level} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl font-bold text-blue-600">{index + 1}</span>
                </div>
                <h3 className="font-semibold">{level}</h3>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

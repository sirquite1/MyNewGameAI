"use client"

import { useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Crown, Gift } from "lucide-react"

const welcomeTranslations = {
  ar: {
    welcome: "مرحباً",
    subtitle: "نحن متحمسون لمساعدتك في إتقان اللغة الإنجليزية!",
    chooseSubscription: "اختر خطة الاشتراك الخاصة بك",
    freeTrial: "تجربة مجانية",
    freeTrialDesc: "24 ساعة من الوصول الكامل",
    proUpgrade: "الترقية للمحترف",
    proUpgradeDesc: "وصول كامل غير محدود",
    startFreeTrial: "ابدأ التجربة المجانية",
    upgradeToPro: "ترقية للمحترف - $1/شهر",
    features: {
      assessment: "تقييم ذكي لتحديد المستوى",
      adaptive: "محتوى تكيفي بناءً على تقدمك",
      progress: "تتبع مفصل للتقدم",
      support: "دعم متعدد اللغات",
    },
  },
  fr: {
    welcome: "Bienvenue",
    subtitle: "Nous sommes ravis de vous aider à maîtriser l'anglais !",
    chooseSubscription: "Choisissez votre plan d'abonnement",
    freeTrial: "Essai Gratuit",
    freeTrialDesc: "24 heures d'accès complet",
    proUpgrade: "Mise à Niveau Pro",
    proUpgradeDesc: "Accès complet illimité",
    startFreeTrial: "Commencer l'Essai Gratuit",
    upgradeToPro: "Passer à Pro - 1$/mois",
    features: {
      assessment: "Évaluation intelligente du niveau",
      adaptive: "Contenu adaptatif basé sur vos progrès",
      progress: "Suivi détaillé des progrès",
      support: "Support multilingue",
    },
  },
  es: {
    welcome: "Bienvenido",
    subtitle: "¡Estamos emocionados de ayudarte a dominar el inglés!",
    chooseSubscription: "Elige tu plan de suscripción",
    freeTrial: "Prueba Gratuita",
    freeTrialDesc: "24 horas de acceso completo",
    proUpgrade: "Actualización Pro",
    proUpgradeDesc: "Acceso completo ilimitado",
    startFreeTrial: "Iniciar Prueba Gratuita",
    upgradeToPro: "Actualizar a Pro - $1/mes",
    features: {
      assessment: "Evaluación inteligente de nivel",
      adaptive: "Contenido adaptativo basado en tu progreso",
      progress: "Seguimiento detallado del progreso",
      support: "Soporte multiidioma",
    },
  },
}

export default function WelcomePage() {
  const searchParams = useSearchParams()
  const [userName, setUserName] = useState("")
  const [userLang, setUserLang] = useState<"ar" | "fr" | "es">("ar")
  const [userEmail, setUserEmail] = useState("")

  useEffect(() => {
    const name = searchParams.get("name")
    const lang = searchParams.get("lang") as "ar" | "fr" | "es"
    const email = searchParams.get("email")

    if (name) setUserName(decodeURIComponent(name))
    if (lang) setUserLang(lang)
    if (email) setUserEmail(decodeURIComponent(email))
  }, [searchParams])

  const t = welcomeTranslations[userLang]

  const handleFreeTrial = () => {
    window.location.href = `/assessment?lang=${userLang}&name=${encodeURIComponent(userName)}&plan=trial`
  }

  const handleProUpgrade = () => {
    window.location.href = `/payment?lang=${userLang}&name=${encodeURIComponent(userName)}&email=${encodeURIComponent(userEmail)}&plan=pro`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Welcome Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t.welcome} {userName}! 👋
          </h1>
          <p className="text-xl text-gray-600">{t.subtitle}</p>
        </div>

        {/* Subscription Options */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-center mb-6">{t.chooseSubscription}</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Free Trial Card */}
            <Card className="relative border-2 border-green-200 hover:border-green-300 transition-colors">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-green-500 text-white">
                  <Gift className="w-4 h-4 mr-1" />
                  FREE
                </Badge>
              </div>
              <CardHeader className="text-center pt-8">
                <Clock className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <CardTitle className="text-2xl">{t.freeTrial}</CardTitle>
                <CardDescription className="text-lg">{t.freeTrialDesc}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    {t.features.assessment}
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    {t.features.adaptive}
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    {t.features.progress}
                  </li>
                </ul>
                <Button onClick={handleFreeTrial} className="w-full bg-green-600 hover:bg-green-700">
                  {t.startFreeTrial}
                </Button>
              </CardContent>
            </Card>

            {/* Pro Upgrade Card */}
            <Card className="relative border-2 border-purple-200 hover:border-purple-300 transition-colors">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-purple-500 text-white">
                  <Crown className="w-4 h-4 mr-1" />
                  PRO
                </Badge>
              </div>
              <CardHeader className="text-center pt-8">
                <Crown className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <CardTitle className="text-2xl">{t.proUpgrade}</CardTitle>
                <CardDescription className="text-lg">{t.proUpgradeDesc}</CardDescription>
                <div className="text-3xl font-bold text-purple-600">
                  $1<span className="text-lg">/month</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                    {t.features.assessment}
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                    {t.features.adaptive}
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                    {t.features.progress}
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                    {t.features.support}
                  </li>
                </ul>
                <Button onClick={handleProUpgrade} className="w-full bg-purple-600 hover:bg-purple-700">
                  {t.upgradeToPro}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Program Overview */}
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-center">5-Level Adaptive Learning Program</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 gap-2 md:gap-4">
              {[
                { level: 1, name: "Beginner", color: "bg-red-100 text-red-800" },
                { level: 2, name: "Elementary", color: "bg-orange-100 text-orange-800" },
                { level: 3, name: "Intermediate", color: "bg-yellow-100 text-yellow-800" },
                { level: 4, name: "Upper-Int.", color: "bg-green-100 text-green-800" },
                { level: 5, name: "Advanced", color: "bg-blue-100 text-blue-800" },
              ].map((item) => (
                <div key={item.level} className="text-center">
                  <div className={`rounded-lg p-2 md:p-4 ${item.color}`}>
                    <div className="font-bold text-lg md:text-2xl">{item.level}</div>
                    <div className="text-xs md:text-sm font-medium">{item.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

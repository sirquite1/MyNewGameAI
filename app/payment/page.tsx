"use client"

import { useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { CreditCard, X, Mail, AlertTriangle } from "lucide-react"

const paymentTranslations = {
  ar: {
    title: "اشترك في النسخة المحترفة",
    subtitle: "ادفع $1 شهرياً للوصول الكامل",
    proceedToLearning: "المتابعة للتعلم",
    cancelSubscription: "إلغاء الاشتراك",
    cancelTitle: "إلغاء اشتراكك",
    cancelDescription: "إلغاء التجديد الشهري التلقائي",
    cancelWarning: "سيؤدي هذا إلى إلغاء اشتراكك وإيقاف التجديد التلقائي. ستتلقى رسالة تأكيد عبر البريد الإلكتروني.",
    confirmCancel: "تأكيد الإلغاء",
    cancelSuccess: "تم إلغاء اشتراكك بنجاح",
    cancelSuccessDesc: "تم إرسال رسالة تأكيد إلى بريدك الإلكتروني",
  },
  fr: {
    title: "S'abonner à la version Pro",
    subtitle: "Payez 1$ par mois pour un accès complet",
    proceedToLearning: "Continuer vers l'apprentissage",
    cancelSubscription: "Annuler l'abonnement",
    cancelTitle: "Annuler votre abonnement",
    cancelDescription: "Annuler le renouvellement automatique mensuel",
    cancelWarning:
      "Cela annulera votre abonnement et arrêtera le renouvellement automatique. Vous recevrez un email de confirmation.",
    confirmCancel: "Confirmer l'annulation",
    cancelSuccess: "Abonnement annulé avec succès",
    cancelSuccessDesc: "Un email de confirmation a été envoyé à votre adresse",
  },
  es: {
    title: "Suscribirse a la versión Pro",
    subtitle: "Paga $1 al mes para acceso completo",
    proceedToLearning: "Continuar al aprendizaje",
    cancelSubscription: "Cancelar suscripción",
    cancelTitle: "Cancelar tu suscripción",
    cancelDescription: "Cancelar la renovación automática mensual",
    cancelWarning:
      "Esto cancelará tu suscripción y detendrá la renovación automática. Recibirás un email de confirmación.",
    confirmCancel: "Confirmar cancelación",
    cancelSuccess: "Suscripción cancelada exitosamente",
    cancelSuccessDesc: "Se ha enviado un email de confirmación a tu dirección",
  },
}

export default function PaymentPage() {
  const searchParams = useSearchParams()
  const [userName, setUserName] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const [userLang, setUserLang] = useState<"ar" | "fr" | "es">("ar")
  const [paymentConfirmed, setPaymentConfirmed] = useState(false)
  const [showCancelSection, setShowCancelSection] = useState(false)
  const [cancellationInProgress, setCancellationInProgress] = useState(false)
  const [cancellationComplete, setCancellationComplete] = useState(false)

  useEffect(() => {
    const name = searchParams.get("name")
    const email = searchParams.get("email")
    const lang = searchParams.get("lang") as "ar" | "fr" | "es"

    if (name) setUserName(decodeURIComponent(name))
    if (email) setUserEmail(decodeURIComponent(email))
    if (lang) setUserLang(lang)
  }, [searchParams])

  const t = paymentTranslations[userLang]

  const handleProceedToLearning = () => {
    window.location.href = `/assessment?lang=${userLang}&name=${encodeURIComponent(userName)}&plan=pro`
  }

  const handleCancelSubscription = async () => {
    setCancellationInProgress(true)

    try {
      // Simulate API call to cancel PayPal subscription
      // In a real implementation, this would call PayPal's API to cancel the subscription
      const response = await fetch("/api/cancel-subscription", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userEmail,
          userName,
          userLang,
        }),
      })

      if (response.ok) {
        // Send cancellation confirmation email
        await fetch("/api/send-cancellation-email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userEmail,
            userName,
            userLang,
          }),
        })

        setCancellationComplete(true)
      } else {
        throw new Error("Failed to cancel subscription")
      }
    } catch (error) {
      console.error("Error cancelling subscription:", error)
      alert("Error cancelling subscription. Please try again or contact support.")
    } finally {
      setCancellationInProgress(false)
    }
  }

  if (cancellationComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center">
          <CardHeader>
            <CardTitle className="text-2xl text-red-600">✅ {t.cancelSuccess}</CardTitle>
            <CardDescription>{t.cancelSuccessDesc}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-red-50 p-4 rounded-lg">
              <Mail className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <p className="text-sm text-red-700">Confirmation sent to: {userEmail}</p>
            </div>
            <Button onClick={() => (window.location.href = "/")} className="w-full">
              Return to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (paymentConfirmed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center">
          <CardHeader>
            <CardTitle className="text-2xl text-green-600">✅ Payment Confirmed!</CardTitle>
            <CardDescription>Welcome to EnglishMaster Pro</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleProceedToLearning} className="w-full">
              {t.proceedToLearning}
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
          <p className="text-gray-600">{t.subtitle}</p>
        </div>

        <div className="max-w-md mx-auto">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Complete Your Pro Subscription</CardTitle>
              <CardDescription>{t.subtitle}</CardDescription>
              <div className="text-3xl font-bold text-blue-600 mt-4">
                $1<span className="text-lg">/month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <p className="text-gray-600 mb-4">
                  Click the button below to securely pay $1 via PayPal and activate your Pro subscription.
                </p>
              </div>

              <Button
                onClick={() => window.open("https://paypal.me/sirquite1/1", "_blank")}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg"
                size="lg"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                Pay $1 via PayPal
              </Button>

              <div className="text-center">
                <p className="text-sm text-gray-500 mb-4">
                  After completing payment, click the button below to continue:
                </p>
                <Button onClick={handleProceedToLearning} variant="outline" className="w-full bg-transparent">
                  I've Completed Payment - Continue Learning
                </Button>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">What you get with Pro:</h4>
                <ul className="space-y-1 text-sm text-blue-700">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    Unlimited access to all 5 levels
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    Adaptive learning technology
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    Progress tracking and analytics
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    Multi-language support
                  </li>
                </ul>
              </div>

              {/* Cancellation Section */}
              <div className="pt-4">
                <Separator className="mb-4" />

                <div className="text-center">
                  <Button
                    variant="ghost"
                    onClick={() => setShowCancelSection(!showCancelSection)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    size="sm"
                  >
                    <X className="w-4 h-4 mr-2" />
                    {t.cancelSubscription}
                  </Button>
                </div>

                {showCancelSection && (
                  <div className="mt-4 p-4 bg-red-50 rounded-lg border border-red-200">
                    <div className="text-center mb-4">
                      <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                      <h4 className="font-semibold text-red-800">{t.cancelTitle}</h4>
                      <p className="text-sm text-red-600">{t.cancelDescription}</p>
                    </div>

                    <Alert className="mb-4 border-red-200 bg-red-50">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <AlertDescription className="text-red-700">{t.cancelWarning}</AlertDescription>
                    </Alert>

                    <div className="space-y-2">
                      <Button
                        onClick={handleCancelSubscription}
                        disabled={cancellationInProgress}
                        className="w-full bg-red-600 hover:bg-red-700 text-white"
                        size="sm"
                      >
                        {cancellationInProgress ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Processing...
                          </>
                        ) : (
                          <>
                            <X className="w-4 h-4 mr-2" />
                            {t.confirmCancel}
                          </>
                        )}
                      </Button>

                      <Button
                        onClick={() => setShowCancelSection(false)}
                        variant="outline"
                        className="w-full"
                        size="sm"
                      >
                        Keep My Subscription
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

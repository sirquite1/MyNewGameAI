import { type NextRequest, NextResponse } from "next/server"

const emailTemplates = {
  ar: {
    subject: "تأكيد إلغاء الاشتراك - EnglishMaster",
    body: `
      مرحباً {userName},
      
      تم إلغاء اشتراكك في EnglishMaster Pro بنجاح.
      
      تفاصيل الإلغاء:
      - تاريخ الإلغاء: {date}
      - آخر دفعة: $1.00
      - حالة التجديد التلقائي: ملغي
      
      يمكنك الاستمرار في استخدام الخدمة حتى نهاية فترة الفوترة الحالية.
      
      شكراً لاستخدامك EnglishMaster!
      
      فريق EnglishMaster
    `,
  },
  fr: {
    subject: "Confirmation d'annulation d'abonnement - EnglishMaster",
    body: `
      Bonjour {userName},
      
      Votre abonnement EnglishMaster Pro a été annulé avec succès.
      
      Détails de l'annulation:
      - Date d'annulation: {date}
      - Dernier paiement: $1.00
      - Statut du renouvellement automatique: Annulé
      
      Vous pouvez continuer à utiliser le service jusqu'à la fin de votre période de facturation actuelle.
      
      Merci d'avoir utilisé EnglishMaster!
      
      L'équipe EnglishMaster
    `,
  },
  es: {
    subject: "Confirmación de cancelación de suscripción - EnglishMaster",
    body: `
      Hola {userName},
      
      Tu suscripción a EnglishMaster Pro ha sido cancelada exitosamente.
      
      Detalles de la cancelación:
      - Fecha de cancelación: {date}
      - Último pago: $1.00
      - Estado de renovación automática: Cancelado
      
      Puedes continuar usando el servicio hasta el final de tu período de facturación actual.
      
      ¡Gracias por usar EnglishMaster!
      
      El equipo de EnglishMaster
    `,
  },
}

export async function POST(request: NextRequest) {
  try {
    const { userEmail, userName, userLang } = await request.json()

    const template = emailTemplates[userLang as keyof typeof emailTemplates]
    const currentDate = new Date().toLocaleDateString()

    const emailBody = template.body.replace("{userName}", userName).replace("{date}", currentDate)

    // In a real implementation, you would use an email service like:
    // - SendGrid
    // - AWS SES
    // - Nodemailer with SMTP
    // - Resend
    // - etc.

    // Simulate email sending
    console.log("Sending cancellation email to:", userEmail)
    console.log("Subject:", template.subject)
    console.log("Body:", emailBody)

    // Example with a hypothetical email service:
    // await emailService.send({
    //   to: userEmail,
    //   subject: template.subject,
    //   html: emailBody.replace(/\n/g, '<br>'),
    //   from: 'noreply@englishmaster.com'
    // })

    // Simulate email sending delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return NextResponse.json({
      success: true,
      message: "Cancellation email sent successfully",
    })
  } catch (error) {
    console.error("Error sending cancellation email:", error)
    return NextResponse.json({ success: false, message: "Failed to send cancellation email" }, { status: 500 })
  }
}

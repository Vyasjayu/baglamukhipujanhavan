
import LegalPage from "@/components/LegalPage";

export default function RefundCancellationPage() {
  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      titleHi="रिफंड एवं कैंसिलेशन नीति"
      description="Understand how cancellation and refund terms should be discussed for service enquiries."
      descriptionHi="सेवा संबंधी पूछताछ के लिए कैंसिलेशन और रिफंड की शर्तों को समझें।"
      sections={[
        {
          title: "Before Booking Confirmation",
          titleHi: "बुकिंग की पुष्टि से पहले",
          content: "An enquiry is not a confirmed booking. Before making any payment, request written confirmation of the service, date, total fee, payment recipient and applicable cancellation or refund terms.",
          contentHi: "पूछताछ पक्की बुकिंग नहीं होती। भुगतान करने से पहले सेवा, तारीख, कुल शुल्क, भुगतान प्राप्तकर्ता और लागू कैंसिलेशन या रिफंड शर्तों की लिखित पुष्टि प्राप्त करें।",
        },
        {
          title: "Cancellation Requests",
          titleHi: "कैंसिलेशन अनुरोध",
          content: "Cancellation requests should be communicated through the contact channel provided during confirmation. The applicable process and any deadlines should be communicated before the booking is accepted.",
          contentHi: "कैंसिलेशन अनुरोध पुष्टि के समय दिए गए संपर्क माध्यम से भेजें। बुकिंग स्वीकार करने से पहले लागू प्रक्रिया और समय-सीमा स्पष्ट की जानी चाहिए।",
        },
        {
          title: "Refund Eligibility",
          titleHi: "रिफंड की पात्रता",
          content: "Refund eligibility depends on the agreed service terms, the status of arrangements and any costs already incurred. The applicable refund amount and timeline should be communicated clearly before payment.",
          contentHi: "रिफंड की पात्रता तय की गई सेवा शर्तों, व्यवस्था की स्थिति और पहले से हुए खर्च पर निर्भर करेगी। भुगतान से पहले लागू रिफंड राशि और समय-सीमा स्पष्ट बताई जानी चाहिए।",
        },
        {
          title: "Changes to Date or Service",
          titleHi: "तारीख या सेवा में बदलाव",
          content: "Requests to change a date or service are subject to availability and mutual agreement. Any revised fee or arrangement should be confirmed before proceeding.",
          contentHi: "तारीख या सेवा में बदलाव उपलब्धता और आपसी सहमति पर निर्भर करेगा। आगे बढ़ने से पहले संशोधित शुल्क या व्यवस्था की पुष्टि की जानी चाहिए।",
        },
        {
          title: "Contact for Requests",
          titleHi: "अनुरोध के लिए संपर्क",
          content: "Use the verified contact details provided with your booking confirmation to request cancellation, changes or refund information. Do not send payment credentials or OTPs.",
          contentHi: "कैंसिलेशन, बदलाव या रिफंड की जानकारी के लिए अपनी बुकिंग पुष्टि में दिए गए सत्यापित संपर्क विवरण का उपयोग करें। भुगतान संबंधी गोपनीय जानकारी या OTP साझा न करें।",
        },
      ]}
    />
  );
}

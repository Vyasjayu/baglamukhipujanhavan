
import LegalPage from "@/components/LegalPage";

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      titleHi="गोपनीयता नीति"
      description="Learn how information shared through this website may be handled."
      descriptionHi="जानें कि इस वेबसाइट के माध्यम से साझा की गई जानकारी को कैसे संभाला जा सकता है।"
      sections={[
        {
          title: "Information You Share",
          titleHi: "आपके द्वारा साझा की गई जानकारी",
          content: "You may choose to share information such as your name, mobile number, email address and pooja enquiry details when using enquiry or booking forms. Do not submit passwords, financial credentials or other sensitive information through these forms.",
          contentHi: "पूछताछ या बुकिंग फॉर्म का उपयोग करते समय आप अपना नाम, मोबाइल नंबर, ईमेल और पूजा से संबंधित जानकारी साझा कर सकते हैं। इन फॉर्म में पासवर्ड, वित्तीय जानकारी या अन्य संवेदनशील जानकारी न दें।",
        },
        {
          title: "How Information May Be Used",
          titleHi: "जानकारी का उपयोग",
          content: "Information voluntarily provided may be used to respond to enquiries and discuss requested services. The website forms currently shown are front-end forms and do not independently store or transmit submissions until a backend or messaging integration is configured.",
          contentHi: "आपके द्वारा दी गई जानकारी का उपयोग पूछताछ का जवाब देने और सेवाओं के बारे में चर्चा करने के लिए किया जा सकता है। वेबसाइट पर दिखाए गए फॉर्म अभी front-end फॉर्म हैं; backend या messaging integration के बिना वे जानकारी को अपने आप सेव या भेजते नहीं हैं।",
        },
        {
          title: "Third-Party Services",
          titleHi: "थर्ड-पार्टी सेवाएँ",
          content: "If external services such as WhatsApp, hosting providers or analytics tools are integrated, their own privacy policies and terms may also apply. Please review those policies before sharing information with them.",
          contentHi: "यदि WhatsApp, hosting provider या analytics जैसी बाहरी सेवाएँ जोड़ी जाती हैं, तो उनकी अपनी गोपनीयता नीतियाँ और शर्तें भी लागू हो सकती हैं।",
        },
        {
          title: "Data Security and Retention",
          titleHi: "डेटा सुरक्षा और रखरखाव",
          content: "Reasonable safeguards should be used when collecting or storing personal information. Actual retention periods, access controls and deletion procedures should be documented before collecting enquiries through a live backend.",
          contentHi: "व्यक्तिगत जानकारी एकत्र या सुरक्षित करते समय उचित सुरक्षा उपाय अपनाए जाने चाहिए। लाइव backend शुरू करने से पहले डेटा रखने की अवधि, access control और deletion प्रक्रिया स्पष्ट की जानी चाहिए।",
        },
        {
          title: "Policy Updates",
          titleHi: "नीति में बदलाव",
          content: "This policy may be updated when website features, data practices or applicable requirements change. The latest version will be published on this page.",
          contentHi: "वेबसाइट की सुविधाओं, डेटा उपयोग या लागू आवश्यकताओं में बदलाव होने पर इस नीति को अपडेट किया जा सकता है। नवीनतम संस्करण इसी पेज पर प्रकाशित होगा।",
        },
      ]}
    />
  );
}

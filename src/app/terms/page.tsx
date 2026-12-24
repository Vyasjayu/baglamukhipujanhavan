
import LegalPage from "@/components/LegalPage";

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      titleHi="नियम एवं शर्तें"
      description="Please read these general terms before using this website or making an enquiry."
      descriptionHi="इस वेबसाइट का उपयोग करने या पूछताछ करने से पहले इन सामान्य शर्तों को पढ़ें।"
      sections={[
        {
          title: "Website Information",
          titleHi: "वेबसाइट की जानकारी",
          content: "The content on this website is provided for general information about Maa Baglamukhi pooja, havan and related traditional practices. Details may be updated or corrected without prior notice.",
          contentHi: "इस वेबसाइट पर दी गई सामग्री माँ बगलामुखी पूजा, हवन और संबंधित पारंपरिक विधियों की सामान्य जानकारी के लिए है। जानकारी में बिना पूर्व सूचना बदलाव या सुधार किया जा सकता है।",
        },
        {
          title: "Enquiries and Bookings",
          titleHi: "पूछताछ एवं बुकिंग",
          content: "Submitting an enquiry does not itself confirm a booking. Any service, date, location, availability, fee and arrangements must be discussed and explicitly confirmed separately by the service provider.",
          contentHi: "पूछताछ भेजने मात्र से बुकिंग की पुष्टि नहीं होती। सेवा, तारीख, स्थान, उपलब्धता, शुल्क और व्यवस्था की अलग से चर्चा और स्पष्ट पुष्टि आवश्यक है।",
        },
        {
          title: "Fees and Payments",
          titleHi: "शुल्क एवं भुगतान",
          content: "Any applicable fee and payment terms should be communicated and agreed before a service is arranged. Do not treat general website descriptions as a confirmed quotation or payment request.",
          contentHi: "किसी भी सेवा की व्यवस्था से पहले लागू शुल्क और भुगतान की शर्तें बताई और स्वीकार की जानी चाहिए। वेबसाइट पर दी गई सामान्य जानकारी को पक्का कोटेशन या भुगतान अनुरोध न मानें।",
        },
        {
          title: "User Responsibilities",
          titleHi: "उपयोगकर्ता की जिम्मेदारियाँ",
          content: "Users should provide accurate contact details, use the website lawfully and avoid submitting misleading, abusive or unlawful content through any communication channel.",
          contentHi: "उपयोगकर्ताओं को सही संपर्क जानकारी देनी चाहिए, वेबसाइट का वैध उपयोग करना चाहिए और किसी भी माध्यम से भ्रामक, अपमानजनक या गैरकानूनी सामग्री साझा नहीं करनी चाहिए।",
        },
        {
          title: "Limitation and Changes",
          titleHi: "सीमाएँ एवं बदलाव",
          content: "Traditional and spiritual information is provided for general understanding. Individual experiences and outcomes are not guaranteed. These terms should be reviewed and adapted to the actual services and applicable laws before launch.",
          contentHi: "पारंपरिक और आध्यात्मिक जानकारी सामान्य समझ के लिए दी जाती है। किसी विशेष व्यक्तिगत परिणाम की गारंटी नहीं दी जाती। वेबसाइट शुरू करने से पहले इन शर्तों को वास्तविक सेवाओं और लागू कानूनों के अनुसार जाँचना चाहिए।",
        },
      ]}
    />
  );
}






import {
  FilePlus2,
  HeartPulse,
  MessageSquare,
  ShieldCheck,
  PackageCheck,
  Bandage,
  ArrowUpRight,
  ArrowRight,
  Phone,
  Info,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext.jsx";

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      id: 1,
      icon: FilePlus2,

      title: t(
        "Prescription Medicines",
        "प्रिस्क्रिप्शन वाली दवाइयां"
      ),

      subtitle: t(
        "Medicines prescribed by doctors",
        "डॉक्टर के पर्चे की दवाइयां"
      ),

      desc: t(
        "Branded and generic prescription medicines, subject to valid prescription requirements and stock availability.",

        "ब्रांडेड और जेनेरिक दवाइयां, जो वैध डॉक्टर के पर्चे और स्टॉक की उपलब्धता के अनुसार प्रदान की जाती हैं।"
      ),

      link: "#stock",

      button: t(
        "Check Availability",
        "उपलब्धता जांचें"
      ),
    },

    {
      id: 2,
      icon: HeartPulse,

      title: t(
        "Health & Wellness",
        "स्वास्थ्य और तंदुरुस्ती"
      ),

      subtitle: t(
        "Health and everyday care",
        "सेहत और रोजमर्रा की देखभाल"
      ),

      desc: t(
        "Explore vitamins, nutritional supplements, wellness products and everyday healthcare essentials.",

        "विटामिन, पोषण संबंधी सप्लीमेंट, स्वास्थ्य उत्पाद और रोजमर्रा की स्वास्थ्य संबंधी जरूरी वस्तुएं देखें।"
      ),

      link: "#stock",

      button: t(
        "Explore Products",
        "उत्पाद देखें"
      ),
    },

    {
      id: 3,
      icon: MessageSquare,

      title: t(
        "Pharmacist Assistance",
        "फार्मासिस्ट की सहायता"
      ),

      subtitle: t(
        "Consult a pharmacist",
        "फार्मासिस्ट से सलाह लें"
      ),

      desc: t(
        "Get professional guidance on medicine usage, storage instructions and prescription-related questions.",

        "दवाइयों के उपयोग, उन्हें सुरक्षित रखने के निर्देश और डॉक्टर के पर्चे से संबंधित सवालों पर विशेषज्ञ की सलाह प्राप्त करें।"
      ),

      link: "#pharmacist",

      button: t(
        "Meet Pharmacist",
        "फार्मासिस्ट से मिलें"
      ),
    },

    {
      id: 4,
      icon: ShieldCheck,

      title: t(
        "Licence Transparency",
        "लाइसेंस की पारदर्शिता"
      ),

      subtitle: t(
        "Drug licence information",
        "दवा लाइसेंस की जानकारी"
      ),

      desc: t(
        "Access pharmacy drug licence documents and pharmacist registration information in one place.",

        "फार्मेसी के दवा लाइसेंस दस्तावेज और फार्मासिस्ट के पंजीकरण की जानकारी एक ही जगह प्राप्त करें।"
      ),

      link: "#licence",

      button: t(
        "View Licence",
        "लाइसेंस देखें"
      ),
    },

    {
      id: 5,
      icon: PackageCheck,

      title: t(
        "Medicine Availability",
        "दवाइयों की उपलब्धता"
      ),

      subtitle: t(
        "Check medicine stock",
        "दवाइयों का स्टॉक जांचें"
      ),

      desc: t(
        "Search medicine inventory and check stock availability before planning your visit to our pharmacy.",

        "हमारी फार्मेसी पर आने से पहले दवाइयों को खोजें और उनके स्टॉक की उपलब्धता जांचें।"
      ),

      link: "#stock",

      button: t(
        "Check Stock",
        "स्टॉक जांचें"
      ),
    },

    {
      id: 6,
      icon: Bandage,

      title: t(
        "First Aid & Personal Care",
        "प्राथमिक उपचार और व्यक्तिगत देखभाल"
      ),

      subtitle: t(
        "Everyday essentials",
        "रोजमर्रा की जरूरतें"
      ),

      desc: t(
        "Explore first-aid supplies, personal hygiene products, baby care and daily healthcare essentials.",

        "प्राथमिक उपचार सामग्री, व्यक्तिगत स्वच्छता उत्पाद, शिशु देखभाल और दैनिक स्वास्थ्य संबंधी जरूरी उत्पाद देखें।"
      ),

      link: "#stock",

      button: t(
        "Explore Products",
        "उत्पाद देखें"
      ),
    },
  ];

  return (
    <section
      id="services"
      className="relative py-16 lg:py-24 bg-slate-50 overflow-hidden"
    >
      {/* Background Decoration */}

      <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-100/60 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}

        <div className="text-center max-w-3xl mx-auto mb-14">

          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider">

            <HeartPulse size={17} />

            {t(
              "Our Pharmacy Services",
              "हमारी फार्मेसी सेवाएं"
            )}

          </span>

          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">

            {t(
              "Your Health.",
              "आपका स्वास्थ्य।"
            )}{" "}

            <span className="text-emerald-600">

              {t(
                "Our Priority.",
                "हमारी प्राथमिकता।"
              )}

            </span>

          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">

            {t(
              "One place for your health and everyday healthcare needs — Riya Medical Store.",

              "आपकी सेहत और रोजमर्रा की स्वास्थ्य संबंधी सभी जरूरतों के लिए एक ही जगह — रिया मेडिकल स्टोर।"
            )}

          </p>

          <div className="w-20 h-1 bg-emerald-600 rounded-full mx-auto mt-6" />

        </div>

        {/* Services Cards */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.id}
                className="group relative flex flex-col p-6 sm:p-7 bg-white rounded-3xl border border-slate-200 shadow-sm hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/5 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
              >

                {/* Hover Decoration */}

                <div className="absolute -top-16 -right-16 w-36 h-36 rounded-full bg-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Icon and Number */}

                <div className="relative flex items-center justify-between mb-6">

                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-105 transition-all duration-300">

                    <Icon
                      size={28}
                      strokeWidth={1.8}
                    />

                  </div>

                  <span className="text-3xl font-extrabold text-slate-200 group-hover:text-emerald-200 transition-colors">

                    {String(service.id).padStart(2, "0")}

                  </span>

                </div>

                {/* Service Title */}

                <h3 className="relative text-xl font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors">

                  {service.title}

                </h3>

                {/* Service Subtitle */}

                <p className="mt-2 text-xs font-semibold text-emerald-600">

                  {service.subtitle}

                </p>

                {/* Description */}

                <p className="mt-4 mb-6 text-sm leading-relaxed text-slate-600 flex-1">

                  {service.desc}

                </p>

                {/* Service Link */}

                <div className="pt-5 border-t border-slate-100">

                  <a
                    href={service.link}
                    className="flex items-center justify-between gap-3 text-sm font-bold text-emerald-700 hover:text-emerald-900 transition-colors"
                  >

                    {service.button}

                    <div className="w-9 h-9 shrink-0 rounded-xl bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">

                      <ArrowUpRight size={19} />

                    </div>

                  </a>

                </div>

              </article>
            );
          })}

        </div>

        {/* Customer Assistance Banner */}

        <div className="relative mt-12 rounded-3xl bg-slate-900 overflow-hidden">

          {/* Background Decoration */}

          <div className="absolute -top-32 -right-20 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="absolute -bottom-40 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-7 sm:p-10">

            <div className="flex flex-col sm:flex-row sm:items-center gap-5">

              <div className="w-16 h-16 shrink-0 rounded-2xl bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center text-emerald-400">

                <Phone size={30} />

              </div>

              <div>

                <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">

                  {t(
                    "Customer Assistance",
                    "ग्राहक सहायता"
                  )}

                </span>

                <h3 className="mt-2 text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">

                  {t(
                    "Need help finding a medicine?",

                    "दवाई खोजने में सहायता चाहिए?"
                  )}

                </h3>

                <p className="mt-3 max-w-xl text-sm text-slate-400 leading-relaxed">

                  {t(
                    "Connect with Riya Medical Store for medicine availability, pharmacy services and prescription-related inquiries.",

                    "दवाइयों की उपलब्धता, फार्मेसी सेवाओं और डॉक्टर के पर्चे से संबंधित जानकारी के लिए रिया मेडिकल स्टोर से संपर्क करें।"
                  )}

                </p>

              </div>

            </div>

            {/* Action Buttons */}

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-lg shadow-emerald-600/20 transition-all"
              >

                <Phone size={18} />

                {t(
                  "Contact Us",
                  "हमसे संपर्क करें"
                )}

              </a>

              <a
                href="#stock"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-600 hover:border-emerald-400 hover:text-emerald-400 text-white text-sm font-bold transition-all"
              >

                {t(
                  "Check Stock",
                  "स्टॉक जांचें"
                )}

                <ArrowRight size={18} />

              </a>

            </div>

          </div>

        </div>

        {/* Demo Disclaimer */}

        <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200">

          <Info
            size={19}
            className="text-slate-500 shrink-0 mt-0.5"
          />

          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">

            {t(
              "Services displayed on this website are for demonstration purposes. Actual services and medicine availability must be confirmed by the pharmacy owner. This website does not provide medical diagnosis or prescribe medicines.",

              "इस वेबसाइट पर दिखाई गई सेवाएं केवल प्रदर्शन के उद्देश्य से हैं। वास्तविक सेवाओं और दवाइयों की उपलब्धता की पुष्टि फार्मेसी के मालिक से करें। यह वेबसाइट किसी बीमारी का निदान नहीं करती और न ही दवाइयां निर्धारित करती है।"
            )}

          </p>

        </div>

      </div>

    </section>
  );
}

// Original design, icons and navigation links are preserved.
// Roman Hindi subtitles are replaced with English/Hindi translations.
// Requires the existing LanguageProvider.
// Not runtime-tested.
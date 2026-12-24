



import {
  ShieldCheck,
  Search,
  MessageCircle,
  PhoneCall,
  Clock,
  Users,
  MapPin,
  ArrowUpRight,
  Pill,
  FileCheck,
  Store,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext.jsx";

export default function Hero({ phone = "" }) {

  // ================= LANGUAGE CONTEXT =================

  const { t } = useLanguage();

  // ================= WHATSAPP =================

  const whatsappNumber = phone.replace(/\D/g, "");

  const whatsappMessage = t(
    "Hello, I would like to know about medicine availability.",
    "नमस्ते, मुझे दवाइयों की उपलब्धता के बारे में जानकारी चाहिए।"
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  // ================= FEATURES =================

  const features = [
    {
      icon: Pill,

      title: t(
        "Medicine Availability",
        "दवाइयों की उपलब्धता"
      ),

      description: t(
        "Search medicines before visiting",
        "दुकान आने से पहले दवाइयां खोजें"
      ),

      href: "#stock",
    },

    {
      icon: FileCheck,

      title: t(
        "Drug Licence",
        "दवा लाइसेंस"
      ),

      description: t(
        "View pharmacy licence details",
        "फार्मेसी लाइसेंस का विवरण देखें"
      ),

      href: "#licence",
    },

    {
      icon: Users,

      title: t(
        "Pharmacist Information",
        "फार्मासिस्ट की जानकारी"
      ),

      description: t(
        "Know your pharmacy professional",
        "अपने फार्मासिस्ट के बारे में जानें"
      ),

      href: "#pharmacist",
    },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-slate-50"
    >

      {/* ================= BACKGROUND DECORATION ================= */}

      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= MAIN HERO ================= */}

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-14 lg:py-20">

          {/* ================= LEFT SECTION ================= */}

          <div className="text-center lg:text-left">

            {/* ================= SMALL LABEL ================= */}

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-emerald-200 text-emerald-700 text-xs font-semibold shadow-sm mb-6">

              <ShieldCheck size={16} />

              {t(
                "Your Neighbourhood Pharmacy",
                "आपके नजदीक की फार्मेसी"
              )}

            </div>

            {/* ================= MAIN HEADING ================= */}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-slate-900">

              {t(
                "Better Health Starts",
                "बेहतर स्वास्थ्य की शुरुआत"
              )}

              <span className="block text-emerald-600 mt-1">

                {t(
                  "Closer to Home.",
                  "आपके घर के पास।"
                )}

              </span>

            </h1>

            {/* ================= STORE NAME ================= */}

            <h2 className="mt-5 text-xl sm:text-2xl font-bold text-slate-800">

              {t(
                "Welcome to",
                "आपका स्वागत है"
              )}{" "}

              <span className="text-emerald-600">

                {t(
                  "Riya Medical Store",
                  "रिया मेडिकल स्टोर में"
                )}

              </span>

            </h2>

            {/* ================= DESCRIPTION ================= */}

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl mx-auto lg:mx-0">

              {t(
                "Check medicine availability, explore our pharmacy information and connect with us before visiting the store.",

                "दुकान पर आने से पहले दवाइयों की उपलब्धता जांचें, हमारी फार्मेसी की जानकारी प्राप्त करें और हमसे संपर्क करें।"
              )}

            </p>

            <p className="mt-3 text-sm text-slate-500 leading-relaxed">

              {t(
                "Check medicine stock online before visiting and contact us whenever you need assistance.",

                "दुकान आने से पहले दवाइयों का स्टॉक ऑनलाइन जांचें और जरूरत पड़ने पर हमसे संपर्क करें।"
              )}

            </p>

            {/* ================= ACTION BUTTONS ================= */}

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">

              {/* Check Medicine Stock */}

              <a
                href="#stock"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-lg shadow-emerald-600/20 transition-all hover:-translate-y-1"
              >

                <Search size={19} />

                {t(
                  "Check Medicine Stock",
                  "दवाइयों का स्टॉक देखें"
                )}

              </a>

              {/* WhatsApp / Contact Button */}

              {whatsappNumber ? (

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-50 font-semibold transition-all"
                >

                  <MessageCircle size={20} />

                  {t(
                    "WhatsApp Inquiry",
                    "व्हाट्सऐप पर पूछताछ करें"
                  )}

                </a>

              ) : (

                <a
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-50 font-semibold transition-all"
                >

                  <PhoneCall size={19} />

                  {t(
                    "Contact Store",
                    "दुकान से संपर्क करें"
                  )}

                </a>

              )}

            </div>

            {/* ================= QUICK LINKS ================= */}

            <div className="mt-8 flex flex-wrap justify-center lg:justify-start items-center gap-x-6 gap-y-3">

              {/* Licence Details */}

              <a
                href="#licence"
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-600"
              >

                <ShieldCheck
                  size={18}
                  className="text-emerald-600"
                />

                {t(
                  "Licence Details",
                  "लाइसेंस का विवरण"
                )}

              </a>

              {/* Store Location */}

              <a
                href="#contact"
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-600"
              >

                <MapPin
                  size={18}
                  className="text-emerald-600"
                />

                {t(
                  "Store Location",
                  "दुकान का स्थान"
                )}

              </a>

            </div>

          </div>

          {/* ================= RIGHT SECTION ================= */}

          <div className="relative">

            {/* ================= PHARMACY IMAGE ================= */}

            <div className="relative overflow-hidden rounded-3xl shadow-xl border-[6px] border-white">

              <img
                src="https://res.cloudinary.com/djjg2qphh/image/upload/v1798110890/Modern_Green_Pharmacy_Storefront.png"
                alt={t(
                  "Sample pharmacy interior",
                  "फार्मेसी की नमूना तस्वीर"
                )}
                className="w-full h-[300px] sm:h-[380px] object-cover"
                fetchPriority="high"
              />

              {/* ================= IMAGE OVERLAY ================= */}

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

              {/* ================= IMAGE TEXT ================= */}

              <div className="absolute bottom-0 left-0 p-6 text-white">

                <div className="flex items-center gap-2 text-emerald-300 text-sm font-medium mb-2">

                  <Store size={17} />

                  {t(
                    "Your Local Pharmacy",
                    "आपकी स्थानीय फार्मेसी"
                  )}

                </div>

                <h2 className="text-2xl sm:text-3xl font-bold">

                  {t(
                    "Riya Medical Store",
                    "रिया मेडिकल स्टोर"
                  )}

                </h2>

                <p className="text-sm text-slate-200 mt-1">

                  {t(
                    "Healthcare & Wellness",
                    "स्वास्थ्य एवं देखभाल"
                  )}

                </p>

              </div>

              {/* ================= SAMPLE IMAGE LABEL ================= */}

              <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-slate-700 text-[10px] px-3 py-1.5 rounded-full font-semibold">

                {t(
                  "Sample Store Image",
                  "दुकान की नमूना तस्वीर"
                )}

              </span>

            </div>

            {/* ================= STORE INFORMATION CARD ================= */}

            <div className="relative mx-3 sm:mx-6 -mt-6 z-10 bg-white border border-slate-200 rounded-2xl shadow-xl p-5">

              {/* Card Header */}

              <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">

                <div>

                  <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">

                    {t(
                      "Store Information",
                      "दुकान की जानकारी"
                    )}

                  </p>

                  <h3 className="text-lg font-bold text-slate-900 mt-1">

                    {t(
                      "Plan Your Visit",
                      "दुकान आने की योजना बनाएं"
                    )}

                  </h3>

                </div>

                <div className="w-11 h-11 shrink-0 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">

                  <Store size={23} />

                </div>

              </div>

              {/* ================= STORE TIMINGS ================= */}

              <div className="grid sm:grid-cols-2 gap-4 mt-4">

                <div className="flex items-start gap-3">

                  <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600">

                    <Clock size={20} />

                  </div>

                  <div>

                    <p className="text-sm font-bold text-slate-800">

                      {t(
                        "Opening Hours",
                        "दुकान खुलने का समय"
                      )}

                    </p>

                    <p className="text-xs text-slate-500 mt-1">

                      {t(
                        "Mon – Sat: 8 AM – 10 PM",
                        "सोमवार – शनिवार: सुबह 8 से रात 10 बजे"
                      )}

                    </p>

                    <p className="text-xs text-slate-500 mt-1">

                      {t(
                        "Sun: 9 AM – 8 PM",
                        "रविवार: सुबह 9 से रात 8 बजे"
                      )}

                    </p>

                  </div>

                </div>

                {/* ================= PHARMACIST ================= */}

                <a
                  href="#pharmacist"
                  className="flex items-start gap-3 group"
                >

                  <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600">

                    <Users size={20} />

                  </div>

                  <div>

                    <p className="text-sm font-bold text-slate-800 group-hover:text-emerald-600">

                      {t(
                        "Pharmacist",
                        "फार्मासिस्ट"
                      )}

                    </p>

                    <p className="text-xs text-slate-500 mt-1">

                      {t(
                        "View professional details",
                        "फार्मासिस्ट का विवरण देखें"
                      )}

                    </p>

                  </div>

                </a>

              </div>

              {/* ================= CALL BUTTON ================= */}

              <a
                href={phone ? `tel:${phone}` : "#contact"}
                className="mt-5 w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl text-sm font-semibold transition-colors"
              >

                <PhoneCall size={16} />

                {phone
                  ? t(
                      `Call Us: ${phone}`,
                      `हमें कॉल करें: ${phone}`
                    )
                  : t(
                      "View Contact Details",
                      "संपर्क का विवरण देखें"
                    )}

                <ArrowUpRight size={16} />

              </a>

            </div>

          </div>

        </div>

        {/* ================= BOTTOM FEATURES ================= */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-10">

          {features.map((item) => {

            const Icon = item.icon;

            return (

              <a
                key={item.href}
                href={item.href}
                className="group flex items-center gap-4 p-5 bg-white/90 border border-slate-200 rounded-2xl hover:border-emerald-300 hover:shadow-md transition-all"
              >

                <div className="w-12 h-12 shrink-0 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">

                  <Icon size={24} />

                </div>

                <div className="flex-1">

                  <h3 className="text-sm font-bold text-slate-900">

                    {item.title}

                  </h3>

                  <p className="text-xs text-slate-500 mt-1">

                    {item.description}

                  </p>

                </div>

                <ArrowUpRight
                  size={17}
                  className="text-slate-400 group-hover:text-emerald-600 shrink-0"
                />

              </a>

            );

          })}

        </div>

      </div>

    </section>
  );
}




import {
  Plus,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ChevronRight,
  ArrowUp,
  Info,
  Mail,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext.jsx";

export default function Footer({
  phone = "",
  email = "",
  address = "Main Market Road, Uttar Pradesh",
}) {
  // ================= LANGUAGE CONTEXT =================

  const { t } = useLanguage();

  const currentYear = new Date().getFullYear();

  // ================= ADDRESS TRANSLATION =================

  const displayAddress =
    address === "Main Market Road, Uttar Pradesh"
      ? t(
          "Main Market Road, Uttar Pradesh",
          "मुख्य बाजार रोड, उत्तर प्रदेश"
        )
      : address;

  // ================= WHATSAPP =================

  const whatsappNumber = phone.replace(/\D/g, "");

  const whatsappMessage = t(
    "Hello, I would like to know about medicine availability.",
    "नमस्ते, मुझे दवाइयों की उपलब्धता के बारे में जानकारी चाहिए।"
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  // ================= QUICK LINKS =================

  const quickLinks = [
    {
      name: t("Home", "होम"),
      href: "#home",
    },
    {
      name: t(
        "Medicine Stock",
        "दवाइयों का स्टॉक"
      ),
      href: "#stock",
    },
    {
      name: t(
        "Drug Licence",
        "दवा लाइसेंस"
      ),
      href: "#licence",
    },
    {
      name: t(
        "Pharmacist Details",
        "फार्मासिस्ट का विवरण"
      ),
      href: "#pharmacist",
    },
    {
      name: t(
        "Contact Us",
        "हमसे संपर्क करें"
      ),
      href: "#contact",
    },
  ];

  // ================= SCROLL TO TOP =================

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative bg-slate-900 text-slate-400 overflow-hidden">

      {/* ================= TOP GREEN BORDER ================= */}

      <div className="h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600" />

      {/* ================= BACKGROUND DECORATION ================= */}

      <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= MAIN FOOTER ================= */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14 lg:py-16">

          {/* ================= STORE BRANDING ================= */}

          <div>

            <a
              href="#home"
              className="flex items-center gap-3"
            >

              <div className="w-12 h-12 shrink-0 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-600/20">

                <Plus
                  size={28}
                  strokeWidth={2.5}
                />

              </div>

              <div>

                <h2 className="text-lg font-extrabold text-white tracking-tight">

                  {t("Riya", "रिया")}{" "}

                  <span className="text-emerald-400">

                    {t(
                      "Medical Store",
                      "मेडिकल स्टोर"
                    )}

                  </span>

                </h2>

                <p className="text-xs text-slate-400 mt-1">

                  {t(
                    "Healthcare & Wellness",
                    "स्वास्थ्य एवं देखभाल"
                  )}

                </p>

              </div>

            </a>

            <p className="mt-5 text-sm leading-relaxed text-slate-400">

              {t(
                "Your neighbourhood pharmacy. Check medicine availability and access pharmacy information before visiting our store.",

                "आपकी स्थानीय फार्मेसी। हमारी दुकान पर आने से पहले दवाइयों की उपलब्धता और फार्मेसी की जानकारी प्राप्त करें।"
              )}

            </p>

            {/* ================= CONTACT ICONS ================= */}

            <div className="flex items-center gap-3 mt-6">

              {/* WhatsApp */}

              {whatsappNumber && (

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(
                    "WhatsApp inquiry",
                    "व्हाट्सऐप पर पूछताछ करें"
                  )}
                  className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-400 hover:bg-emerald-600 hover:text-white transition-all"
                >

                  <MessageCircle size={19} />

                </a>

              )}

              {/* Phone */}

              {phone && (

                <a
                  href={`tel:${phone}`}
                  aria-label={t(
                    "Call medical store",
                    "मेडिकल स्टोर पर कॉल करें"
                  )}
                  className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-400 hover:bg-emerald-600 hover:text-white transition-all"
                >

                  <Phone size={18} />

                </a>

              )}

              {/* Location */}

              <a
                href="#contact"
                aria-label={t(
                  "Store location",
                  "दुकान का स्थान"
                )}
                className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-400 hover:bg-emerald-600 hover:text-white transition-all"
              >

                <MapPin size={19} />

              </a>

              {/* Email */}

              {email && (

                <a
                  href={`mailto:${email}`}
                  aria-label={t(
                    "Email medical store",
                    "मेडिकल स्टोर को ईमेल करें"
                  )}
                  className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-400 hover:bg-emerald-600 hover:text-white transition-all"
                >

                  <Mail size={19} />

                </a>

              )}

            </div>

          </div>

          {/* ================= QUICK LINKS ================= */}

          <div>

            <h3 className="text-base font-bold text-white mb-5">

              {t(
                "Quick Links",
                "महत्वपूर्ण लिंक"
              )}

            </h3>

            <div className="w-10 h-0.5 bg-emerald-500 rounded-full mb-5" />

            <ul className="space-y-3.5">

              {quickLinks.map((link) => (

                <li key={link.href}>

                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                  >

                    <ChevronRight
                      size={15}
                      className="text-emerald-500 group-hover:translate-x-1 transition-transform"
                    />

                    {link.name}

                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* ================= STORE INFORMATION ================= */}

          <div>

            <h3 className="text-base font-bold text-white mb-5">

              {t(
                "Store Information",
                "दुकान की जानकारी"
              )}

            </h3>

            <div className="w-10 h-0.5 bg-emerald-500 rounded-full mb-5" />

            <div className="space-y-5">

              {/* ================= ADDRESS ================= */}

              <div className="flex items-start gap-3">

                <MapPin
                  size={19}
                  className="text-emerald-400 shrink-0 mt-0.5"
                />

                <div>

                  <h4 className="text-sm font-semibold text-white">

                    {t(
                      "Store Address",
                      "दुकान का पता"
                    )}

                  </h4>

                  <p className="text-sm text-slate-400 leading-relaxed mt-1">

                    {displayAddress}

                  </p>

                </div>

              </div>

              {/* ================= OPENING HOURS ================= */}

              <div className="flex items-start gap-3">

                <Clock
                  size={19}
                  className="text-emerald-400 shrink-0 mt-0.5"
                />

                <div>

                  <h4 className="text-sm font-semibold text-white">

                    {t(
                      "Opening Hours",
                      "दुकान खुलने का समय"
                    )}

                  </h4>

                  <p className="text-sm text-slate-400 mt-1">

                    {t(
                      "Mon – Sat: 8 AM – 10 PM",
                      "सोमवार – शनिवार: सुबह 8 से रात 10 बजे"
                    )}

                  </p>

                  <p className="text-sm text-slate-400 mt-1">

                    {t(
                      "Sunday: 9 AM – 8 PM",
                      "रविवार: सुबह 9 से रात 8 बजे"
                    )}

                  </p>

                </div>

              </div>

              {/* ================= PHONE ================= */}

              {phone && (

                <div className="flex items-start gap-3">

                  <Phone
                    size={18}
                    className="text-emerald-400 shrink-0 mt-0.5"
                  />

                  <div>

                    <h4 className="text-sm font-semibold text-white">

                      {t(
                        "Contact Number",
                        "संपर्क नंबर"
                      )}

                    </h4>

                    <a
                      href={`tel:${phone}`}
                      className="block text-sm text-slate-400 hover:text-emerald-400 mt-1"
                    >

                      {phone}

                    </a>

                  </div>

                </div>

              )}

            </div>

          </div>

          {/* ================= CUSTOMER ASSISTANCE ================= */}

          <div>

            <h3 className="text-base font-bold text-white mb-5">

              {t(
                "Need Assistance?",
                "सहायता चाहिए?"
              )}

            </h3>

            <div className="w-10 h-0.5 bg-emerald-500 rounded-full mb-5" />

            <p className="text-sm leading-relaxed text-slate-400">

              {t(
                "Have questions about medicine availability or store services? Feel free to contact us.",

                "दवाइयों की उपलब्धता या हमारी सेवाओं के बारे में कोई सवाल है? बेझिझक हमसे संपर्क करें।"
              )}

            </p>

            {/* ================= WHATSAPP BUTTON ================= */}

            {whatsappNumber ? (

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-all"
              >

                <MessageCircle size={19} />

                {t(
                  "WhatsApp Inquiry",
                  "व्हाट्सऐप पर पूछताछ करें"
                )}

              </a>

            ) : (

              <a
                href="#contact"
                className="mt-5 w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-all"
              >

                <MessageCircle size={19} />

                {t(
                  "Contact Store",
                  "दुकान से संपर्क करें"
                )}

              </a>

            )}

            {/* ================= CHECK STOCK BUTTON ================= */}

            <a
              href="#stock"
              className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-700 hover:border-emerald-500 text-slate-300 hover:text-emerald-400 text-sm font-semibold transition-all"
            >

              {t(
                "Check Medicine Stock",
                "दवाइयों का स्टॉक देखें"
              )}

              <ChevronRight size={17} />

            </a>

          </div>

        </div>

        {/* ================= DEMO DISCLAIMER ================= */}

        <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-800/70 border border-slate-700/70 mb-8">

          <Info
            size={19}
            className="text-emerald-400 shrink-0 mt-0.5"
          />

          <div>

            <p className="text-xs font-semibold text-slate-200">

              {t(
                "Demonstration Website",
                "डेमो वेबसाइट"
              )}

            </p>

            <p className="text-xs leading-relaxed text-slate-400 mt-1">

              {t(
                "All pharmacy information, licence documents, store timings and medicine inventory are for demonstration purposes only. This website does not provide medical advice or process medicine purchases.",

                "फार्मेसी की सभी जानकारी, लाइसेंस दस्तावेज, दुकान का समय और दवाइयों का स्टॉक केवल प्रदर्शन के उद्देश्य से दिया गया है। यह वेबसाइट चिकित्सा सलाह नहीं देती और न ही दवाइयों की खरीदारी की सुविधा प्रदान करती है।"
              )}

            </p>

          </div>

        </div>

        {/* ================= BOTTOM FOOTER ================= */}

        <div className="border-t border-slate-800 py-6 flex flex-col md:flex-row items-center justify-between gap-5">

          {/* ================= COPYRIGHT ================= */}

          <p className="text-xs sm:text-sm text-slate-400 text-center">

            {t(
              `© ${currentYear} Riya Medical Store. All rights reserved.`,

              `© ${currentYear} रिया मेडिकल स्टोर। सर्वाधिकार सुरक्षित।`
            )}

          </p>

          {/* ================= DEVELOPER BRANDING ================= */}

          <p className="text-xs sm:text-sm text-slate-400">

            {t(
              "Powered by",
              "द्वारा संचालित"
            )}{" "}

            <span className="font-bold text-emerald-400">

              
Ai STACK

            </span>

          </p>

          {/* ================= SCROLL TO TOP ================= */}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t(
              "Scroll to top",
              "पेज के ऊपर जाएं"
            )}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white text-xs font-semibold transition-all cursor-pointer"
          >

            <ArrowUp size={17} />

            {t(
              "Back to Top",
              "ऊपर जाएं"
            )}

          </button>

        </div>

      </div>

    </footer>
  );
}
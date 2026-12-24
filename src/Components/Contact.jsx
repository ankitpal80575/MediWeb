

import {
  MapPin,
  Clock,
  Phone,
  Mail,
  MessageCircle,
  Navigation,
  Store,
  ArrowUpRight,
  Info,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext.jsx";

export default function Contact({
  storeName = "Riya Medical Store",
  storeNameHindi = "रिया मेडिकल स्टोर",
  phone = "",
  email = "",
  address = "Main Market Road, Uttar Pradesh",
  addressHindi = "",
  mapUrl = "",
  mapEmbedUrl = "",
}) {
  const { t, isHindi } = useLanguage();

  const displayName = isHindi
    ? storeNameHindi || storeName
    : storeName;

  const displayAddress = isHindi
    ? addressHindi || address
    : address;

  const whatsappNumber = phone.replace(/\D/g, "");

  const whatsappMessage = t(
    "Hello, I would like to know about medicine availability.",
    "नमस्ते, मुझे दवाइयों की उपलब्धता के बारे में जानकारी चाहिए।"
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const storeHours = [
    {
      day: t("Monday - Saturday", "सोमवार - शनिवार"),
      time: t(
        "8:00 AM - 10:00 PM",
        "सुबह 8 बजे - रात 10 बजे"
      ),
    },
    {
      day: t("Sunday", "रविवार"),
      time: t(
        "9:00 AM - 8:00 PM",
        "सुबह 9 बजे - रात 8 बजे"
      ),
    },
  ];

  const iconStyle =
    "w-12 h-12 shrink-0 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center";

  const buttonStyle =
    "flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-semibold text-sm transition-all";

  return (
    <section
      id="contact"
      className="relative py-16 lg:py-24 bg-slate-50 overflow-hidden"
    >
      {/* Background */}

      <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto mb-12">

          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider">

            <MapPin size={16} />

            {t(
              "Visit Our Pharmacy",
              "हमारी फार्मेसी पर आएं"
            )}

          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">

            {t("We're Here to", "हम आपकी")}{" "}

            <span className="text-emerald-600">

              {t(
                "Help You.",
                "सहायता के लिए तैयार हैं।"
              )}

            </span>

          </h2>

          <p className="mt-4 text-slate-600 leading-relaxed">

            {t(
              `Visit ${displayName} or connect with us for medicine availability and pharmacy inquiries.`,
              `दवाइयों की उपलब्धता और अन्य जानकारी के लिए ${displayName} पर आएं या हमसे संपर्क करें।`
            )}

          </p>

          <div className="w-20 h-1 bg-emerald-600 rounded-full mx-auto mt-5" />

        </div>

        {/* Main Layout */}

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Contact Information */}

          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6 sm:p-8">

            <div className="flex items-center gap-4 pb-6 border-b border-slate-100">

              <div className="w-14 h-14 shrink-0 rounded-2xl bg-emerald-600 text-white flex items-center justify-center">

                <Store size={28} />

              </div>

              <div>

                <h3 className="text-xl font-extrabold text-slate-900">
                  {displayName}
                </h3>

                <p className="text-sm text-slate-500 mt-1">

                  {t(
                    "Store Contact Information",
                    "दुकान की संपर्क जानकारी"
                  )}

                </p>

              </div>

            </div>

            <div className="space-y-6 mt-6">

              {/* Address */}

              <div className="flex items-start gap-4">

                <div className={iconStyle}>
                  <MapPin size={24} />
                </div>

                <div className="flex-1">

                  <h4 className="font-bold text-slate-900">
                    {t("Store Address", "दुकान का पता")}
                  </h4>

                  <p className="mt-2 text-sm text-slate-600">
                    {displayAddress}
                  </p>

                  {mapUrl && (
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-3 text-sm font-semibold text-emerald-600"
                    >

                      {t(
                        "View on Google Maps",
                        "गूगल मैप पर देखें"
                      )}

                      <ArrowUpRight size={15} />

                    </a>
                  )}

                </div>

              </div>

              <div className="border-t border-slate-100" />

              {/* Opening Hours */}

              <div className="flex items-start gap-4">

                <div className={iconStyle}>
                  <Clock size={24} />
                </div>

                <div className="flex-1">

                  <h4 className="font-bold text-slate-900 mb-3">

                    {t(
                      "Opening Hours",
                      "खुलने का समय"
                    )}

                  </h4>

                  <div className="space-y-2">

                    {storeHours.map((item, index) => (

                      <div
                        key={index}
                        className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-100 px-3 py-2.5 rounded-lg"
                      >

                        <span className="text-sm text-slate-600">
                          {item.day}
                        </span>

                        <span className="text-sm font-semibold text-slate-900">
                          {item.time}
                        </span>

                      </div>

                    ))}

                  </div>

                </div>

              </div>

              <div className="border-t border-slate-100" />

              {/* Phone */}

              <div className="flex items-start gap-4">

                <div className={iconStyle}>
                  <Phone size={23} />
                </div>

                <div>

                  <h4 className="font-bold text-slate-900">
                    {t("Contact Number", "संपर्क नंबर")}
                  </h4>

                  {phone ? (
                    <a
                      href={`tel:${phone}`}
                      className="block mt-2 text-sm font-semibold text-emerald-600"
                    >
                      {phone}
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-slate-500">

                      {t(
                        "Phone number not configured",
                        "फोन नंबर उपलब्ध नहीं है"
                      )}

                    </p>
                  )}

                  <p className="mt-1 text-xs text-slate-400">

                    {t(
                      "Medicine availability and store inquiries",
                      "दवाइयों की उपलब्धता और दुकान की जानकारी"
                    )}

                  </p>

                </div>

              </div>

              {/* Email */}

              <div className="flex items-start gap-4">

                <div className={iconStyle}>
                  <Mail size={23} />
                </div>

                <div className="min-w-0">

                  <h4 className="font-bold text-slate-900">
                    {t("Email Address", "ईमेल पता")}
                  </h4>

                  {email ? (
                    <a
                      href={`mailto:${email}`}
                      className="block mt-2 text-sm text-emerald-600 break-all"
                    >
                      {email}
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-slate-500">

                      {t(
                        "Email address not configured",
                        "ईमेल पता उपलब्ध नहीं है"
                      )}

                    </p>
                  )}

                </div>

              </div>

            </div>

            {/* Action Buttons */}

            <div className="grid sm:grid-cols-2 gap-3 mt-8">

              {whatsappNumber ? (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${buttonStyle} bg-emerald-600 hover:bg-emerald-700 text-white`}
                >

                  <MessageCircle size={19} />

                  {t(
                    "WhatsApp Inquiry",
                    "व्हाट्सऐप पर पूछें"
                  )}

                </a>
              ) : (
                <button
                  disabled
                  className={`${buttonStyle} bg-emerald-100 text-emerald-700 cursor-not-allowed`}
                >

                  <MessageCircle size={19} />

                  {t(
                    "WhatsApp Inquiry",
                    "व्हाट्सऐप पर पूछें"
                  )}

                </button>
              )}

              {phone ? (
                <a
                  href={`tel:${phone}`}
                  className={`${buttonStyle} bg-slate-900 text-white hover:bg-slate-800`}
                >

                  <Phone size={18} />

                  {t("Call Store", "कॉल करें")}

                </a>
              ) : (
                <button
                  disabled
                  className={`${buttonStyle} bg-slate-200 text-slate-500 cursor-not-allowed`}
                >

                  <Phone size={18} />

                  {t("Call Store", "कॉल करें")}

                </button>
              )}

            </div>

          </div>

          {/* Google Maps */}

          <div className="flex flex-col bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">

            <div className="flex items-center gap-3 p-5 border-b border-slate-100">

              <div className={iconStyle}>
                <MapPin size={23} />
              </div>

              <div>

                <h3 className="font-bold text-slate-900">

                  {t(
                    "Find Our Store",
                    "हमारी दुकान खोजें"
                  )}

                </h3>

                <p className="text-xs text-slate-500 mt-1">

                  {t(
                    "Store Location & Directions",
                    "दुकान का स्थान और रास्ता"
                  )}

                </p>

              </div>

            </div>

            <div className="relative flex-1 min-h-[350px] bg-slate-100">

              {mapEmbedUrl ? (
                <iframe
                  src={mapEmbedUrl}
                  title={t(
                    "Store Location",
                    "दुकान का स्थान"
                  )}
                  className="absolute inset-0 w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-emerald-50/50">

                  <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-5">

                    <MapPin size={48} strokeWidth={1.5} />

                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900">
                    {displayName}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500 max-w-xs">

                    {t(
                      "Google Maps location will be available after the actual store address is configured.",
                      "दुकान का वास्तविक पता जोड़ने के बाद गूगल मैप पर स्थान उपलब्ध होगा।"
                    )}

                  </p>

                  <span className="mt-5 px-3 py-1.5 rounded-full bg-white border border-emerald-200 text-emerald-700 text-xs font-semibold">

                    {t("Demo Location", "डेमो स्थान")}

                  </span>

                </div>
              )}

            </div>

            {/* Map Footer */}

            <div className="p-6">

              <h3 className="text-lg font-bold text-slate-900">

                {t(
                  "Plan Your Visit",
                  "अपनी यात्रा की योजना बनाएं"
                )}

              </h3>

              <p className="mt-2 text-sm text-slate-500">

                {t(
                  "Check medicine availability before visiting the store to save your time.",
                  "समय बचाने के लिए दुकान पर आने से पहले दवाइयों की उपलब्धता जांच लें।"
                )}

              </p>

              {mapUrl ? (
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${buttonStyle} mt-5 w-full bg-slate-900 text-white`}
                >

                  <Navigation size={18} />

                  {t("Get Directions", "रास्ता देखें")}

                  <ArrowUpRight size={16} />

                </a>
              ) : (
                <button
                  disabled
                  className={`${buttonStyle} mt-5 w-full bg-slate-200 text-slate-500 cursor-not-allowed`}
                >

                  <Navigation size={18} />

                  {t("Get Directions", "रास्ता देखें")}

                </button>
              )}

              <a
                href="#stock"
                className={`${buttonStyle} mt-3 w-full bg-emerald-50 border border-emerald-200 text-emerald-700`}
              >

                {t(
                  "Check Medicine Availability",
                  "दवाइयों की उपलब्धता जांचें"
                )}

                <ArrowUpRight size={16} />

              </a>

            </div>

          </div>

        </div>

        {/* Demo Notice */}

        <div className="mt-6 flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl">

          <Info
            size={19}
            className="text-amber-600 shrink-0"
          />

          <p className="text-xs sm:text-sm text-amber-800">

            {t(
              "This is a demonstration website. Store address, opening hours and contact information must be confirmed by the actual pharmacy owner.",
              "यह एक डेमो वेबसाइट है। दुकान का पता, खुलने का समय और संपर्क जानकारी वास्तविक दुकान संचालक द्वारा सुनिश्चित की जानी चाहिए।"
            )}

          </p>

        </div>

      </div>

    </section>
  );
}
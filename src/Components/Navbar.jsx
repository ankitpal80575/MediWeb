// import {
//   Lock,
//   Unlock,
//   Menu,
//   X,
//   MessageCircle,
//   Cross,
//   Globe,
//   Phone,
//   LayoutDashboard,
// } from "lucide-react";

// import { useState } from "react";

// export default function Navbar({
//   isAdmin,
//   onToggleAdmin,
//   onOpenDashboard,
//   phone = "",
// }) {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [language, setLanguage] = useState("en");

//   const isHindi = language === "hi";

//   const navLinks = [
//     {
//       name: isHindi ? "होम" : "Home",
//       href: "#home",
//     },
//     {
//       name: isHindi ? "दवा खोजें" : "Medicine Stock",
//       href: "#stock",
//     },
//     {
//       name: isHindi ? "सेवाएं" : "Services",
//       href: "#services",
//     },
//     {
//       name: isHindi ? "ड्रग लाइसेंस" : "Drug Licence",
//       href: "#licence",
//     },
//     {
//       name: isHindi ? "फार्मासिस्ट" : "Pharmacist",
//       href: "#pharmacist",
//     },
//     {
//       name: isHindi ? "संपर्क करें" : "Contact",
//       href: "#contact",
//     },
//   ];

//   // Change language

//   const toggleLanguage = () => {
//     setLanguage(language === "en" ? "hi" : "en");
//   };

//   // WhatsApp inquiry

//   const whatsappNumber = phone.replace(/\D/g, "");

//   const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
//     "Namaste, mujhe medicine availability ke baare mein jankari chahiye."
//   )}`;

//   // Open owner dashboard

//   const handleOpenDashboard = () => {
//     setMenuOpen(false);
//     onOpenDashboard();
//   };

//   return (
//     <header className="sticky top-0 z-50 w-full bg-white shadow-sm">

//       {/* Top Information Bar */}

//       <div className="bg-emerald-950 text-white">

//         <div className="max-w-[1600px] mx-auto px-4 lg:px-8 py-2 flex items-center justify-between gap-3">

//           <div className="flex items-center gap-2 text-xs">

//             <span className="w-2 h-2 rounded-full bg-emerald-400" />

//             <span>
//               {isHindi
//                 ? "आपका स्थानीय मेडिकल स्टोर"
//                 : "Your Local Pharmacy"}
//             </span>

//           </div>

//           <div className="flex items-center gap-4">

//             {phone && (
//               <a
//                 href={`tel:${phone}`}
//                 className="hidden sm:flex items-center gap-2 text-xs hover:text-emerald-300"
//               >
//                 <Phone size={13} />

//                 {phone}
//               </a>
//             )}

//             {/* Language Toggle */}

//             <button
//               type="button"
//               onClick={toggleLanguage}
//               className="flex items-center gap-1.5 text-xs font-medium cursor-pointer hover:text-emerald-300"
//             >
//               <Globe size={14} />

//               {isHindi ? "English" : "हिंदी"}
//             </button>

//           </div>

//         </div>

//       </div>

//       {/* Main Navbar */}

//       <div className="border-b border-slate-200">

//         <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">

//           <div className="flex items-center justify-between gap-3 h-[72px] lg:h-20">

//             {/* Brand Logo */}

//             <a
//               href="#home"
//               className="flex items-center gap-3 shrink-0"
//             >

//               <div className="w-11 h-11 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-600/20">

//                 <Cross
//                   size={27}
//                   strokeWidth={2.5}
//                 />

//               </div>

//               <div className="leading-tight">

//                 <h1 className="text-base sm:text-xl font-extrabold tracking-tight text-slate-900">

//                   {isHindi ? "रिया" : "Riya"}{" "}

//                   <span className="text-emerald-600">

//                     {isHindi
//                       ? "मेडिकल स्टोर"
//                       : "Medical Store"}

//                   </span>

//                 </h1>

//                 <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 mt-1">

//                   {isHindi
//                     ? "सेहत और भरोसे का साथ"
//                     : "Healthcare & Wellness"}

//                 </p>

//               </div>

//             </a>

//             {/* Desktop Navigation */}

//             <nav className="hidden 2xl:flex items-center gap-1">

//               {navLinks.map((link) => (
//                 <a
//                   key={link.href}
//                   href={link.href}
//                   className="px-3 py-2.5 text-sm font-semibold text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors whitespace-nowrap"
//                 >

//                   {link.name}

//                 </a>
//               ))}

//             </nav>

//             {/* Right Side Buttons */}

//             <div className="flex items-center gap-2">

//               {/* WhatsApp Button */}

//               {whatsappNumber && (
//                 <a
//                   href={whatsappLink}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="hidden xl:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold hover:bg-emerald-100 transition-colors whitespace-nowrap"
//                 >

//                   <MessageCircle size={17} />

//                   {isHindi
//                     ? "व्हाट्सएप"
//                     : "WhatsApp"}

//                 </a>
//               )}

//               {/* Existing Owner Demo Button */}

//               {/* <button
//                 type="button"
//                 onClick={onToggleAdmin}
//                 className={`hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
//                   isAdmin
//                     ? "bg-amber-100 text-amber-800 border border-amber-200"
//                     : "bg-slate-900 text-white hover:bg-slate-800"
//                 }`}
//               >

//                 {isAdmin ? (
//                   <Unlock size={16} />
//                 ) : (
//                   <Lock size={16} />
//                 )}

//                 {isAdmin
//                   ? isHindi
//                     ? "ओनर मोड बंद करें"
//                     : "Exit Owner Mode"
//                   : isHindi
//                     ? "ओनर डेमो"
//                     : "Owner Demo"}

//               </button> */}

//               {/* New Owner Dashboard Button */}

//               <button
//                 type="button"
//                 onClick={handleOpenDashboard}
//                 className="hidden lg:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition-all cursor-pointer whitespace-nowrap"
//               >

//                 <LayoutDashboard size={18} />

//                 {isHindi
//                   ? "ओनर डैशबोर्ड"
//                   : "Owner Dashboard"}

//               </button>

//               {/* Mobile Menu Toggle */}

//               <button
//                 type="button"
//                 onClick={() => setMenuOpen((prev) => !prev)}
//                 className="2xl:hidden p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 cursor-pointer"
//                 aria-label="Toggle navigation menu"
//                 aria-expanded={menuOpen}
//                 aria-controls="mobile-menu"
//               >

//                 {menuOpen ? (
//                   <X size={25} />
//                 ) : (
//                   <Menu size={25} />
//                 )}

//               </button>

//             </div>

//           </div>

//         </div>

//       </div>

//       {/* Mobile Navigation */}

//       {menuOpen && (
//         <div
//           id="mobile-menu"
//           className="2xl:hidden bg-white border-b border-slate-200 px-4 py-4 shadow-lg max-h-[75vh] overflow-y-auto"
//         >

//           {/* Navigation Links */}

//           <nav className="space-y-1">

//             {navLinks.map((link) => (
//               <a
//                 key={link.href}
//                 href={link.href}
//                 onClick={() => setMenuOpen(false)}
//                 className="block px-4 py-3 rounded-lg text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
//               >

//                 {link.name}

//               </a>
//             ))}

//           </nav>

//           {/* Mobile Action Buttons */}

//           <div className="border-t border-slate-200 mt-4 pt-4 space-y-3">

//             {/* Mobile WhatsApp */}

//             {whatsappNumber && (
//               <a
//                 href={whatsappLink}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 onClick={() => setMenuOpen(false)}
//                 className="flex items-center justify-center gap-2 w-full bg-emerald-50 text-emerald-700 border border-emerald-200 py-3 rounded-xl font-semibold text-sm hover:bg-emerald-100"
//               >

//                 <MessageCircle size={18} />

//                 {isHindi
//                   ? "व्हाट्सएप पर पूछें"
//                   : "WhatsApp Inquiry"}

//               </a>
//             )}

//             {/* Mobile Owner Demo */}

//             {/* <button
//               type="button"
//               onClick={() => {
//                 onToggleAdmin();
//                 setMenuOpen(false);
//               }}
//               className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm cursor-pointer transition-all ${
//                 isAdmin
//                   ? "bg-amber-100 text-amber-800"
//                   : "bg-slate-900 text-white hover:bg-slate-800"
//               }`}
//             >

//               {isAdmin ? (
//                 <Unlock size={17} />
//               ) : (
//                 <Lock size={17} />
//               )}

//               {isAdmin
//                 ? isHindi
//                   ? "ओनर मोड बंद करें"
//                   : "Exit Owner Mode"
//                 : isHindi
//                   ? "ओनर डेमो"
//                   : "Owner Demo"}

//             </button> */}

//             {/* Mobile Owner Dashboard */}

//             <button
//               type="button"
//               onClick={handleOpenDashboard}
//               className="flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold text-sm cursor-pointer transition-all shadow-md shadow-emerald-600/20"
//             >

//               <LayoutDashboard size={19} />

//               {isHindi
//                 ? "ओनर डैशबोर्ड"
//                 : "Owner Dashboard"}

//             </button>

//           </div>

//           {/* Demo Notice */}

//           <p className="mt-4 text-center text-xs text-slate-400">
//             Riya Medical Store • Demo Website
//           </p>

//         </div>
//       )}

//     </header>
//   );
// }



import { useState } from "react";

import {
  Lock,
  Unlock,
  Menu,
  X,
  MessageCircle,
  Cross,
  Globe,
  Phone,
  LayoutDashboard,
  MapPin,
  Clock,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";

export default function Navbar({
  isAdmin = false,
  onToggleAdmin,
  onOpenDashboard,
  phone = "",
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Global Language Context

  const { t, toggleLanguage } = useLanguage();

  // ================= NAVIGATION LINKS =================

  const navLinks = [
    {
      label: t("Home", "होम"),
      href: "#home",
    },
    {
      label: t("Medicine Stock", "दवाइयों का स्टॉक"),
      href: "#stock",
    },
    {
      label: t("Services", "हमारी सेवाएं"),
      href: "#services",
    },
    {
      label: t("Drug Licence", "दवा लाइसेंस"),
      href: "#licence",
    },
    {
      label: t("Pharmacist", "फार्मासिस्ट"),
      href: "#pharmacist",
    },
    {
      label: t("Contact", "संपर्क करें"),
      href: "#contact",
    },
  ];

  // ================= WHATSAPP =================

  const whatsappNumber = phone.replace(/\D/g, "");

  const whatsappMessage = t(
    "Hello, I would like to know about medicine availability.",
    "नमस्ते, मुझे दवाइयों की उपलब्धता के बारे में जानकारी चाहिए।"
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  // ================= FUNCTIONS =================

  const handleOpenDashboard = () => {
    setMenuOpen(false);
    onOpenDashboard?.();
  };

  const handleToggleAdmin = () => {
    setMenuOpen(false);
    onToggleAdmin?.();
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">

      {/* ================= TOP INFORMATION BAR ================= */}

      <div className="bg-emerald-950 text-white">

        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex items-center justify-between gap-3 min-h-[40px]">

            {/* Left Information */}

            <div className="flex items-center gap-5 text-xs">

              <div className="hidden md:flex items-center gap-2">

                <MapPin
                  size={14}
                  className="text-emerald-300"
                />

                {t(
                  "Main Market Road, Uttar Pradesh",
                  "मुख्य बाजार रोड, उत्तर प्रदेश"
                )}

              </div>

              <div className="flex items-center gap-2">

                <Clock
                  size={14}
                  className="text-emerald-300"
                />

                {t(
                  "Open: 8 AM - 10 PM",
                  "खुलने का समय: सुबह 8 से रात 10 बजे"
                )}

              </div>

            </div>

            {/* Right Information */}

            <div className="flex items-center gap-4">

              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="hidden sm:flex items-center gap-2 text-xs hover:text-emerald-300"
                >

                  <Phone size={14} />

                  {phone}

                </a>
              )}

              {/* Global Language Button */}

              <button
                onClick={toggleLanguage}
                aria-label={t(
                  "Switch to Hindi",
                  "अंग्रेजी में बदलें"
                )}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/20 hover:bg-white/10 transition-all cursor-pointer text-xs font-semibold"
              >

                <Globe size={15} />

                {t("हिंदी", "English")}

              </button>

            </div>

          </div>

        </div>

      </div>

      {/* ================= MAIN NAVBAR ================= */}

      <div className="border-b border-slate-200">

        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex items-center justify-between gap-4 h-[72px] lg:h-[80px]">

            {/* ================= LOGO ================= */}

            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 shrink-0"
            >

              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-600/20">

                <Cross
                  size={29}
                  strokeWidth={3}
                />

              </div>

              <div>

                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">

                  {t(
                    "Riya Medical",
                    "रिया मेडिकल"
                  )}

                  <span className="text-emerald-600">

                    {t(" Store", " स्टोर")}

                  </span>

                </h1>

                <p className="mt-1 text-[10px] sm:text-xs text-slate-500 font-medium">

                  {t(
                    "Healthcare & Wellness",
                    "स्वास्थ्य एवं देखभाल"
                  )}

                </p>

              </div>

            </a>

            {/* ================= DESKTOP NAVIGATION ================= */}

            <nav className="hidden 2xl:flex items-center gap-5">

              {navLinks.map((item) => (

                <a
                  key={item.href}
                  href={item.href}
                  className="relative text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors whitespace-nowrap group"
                >

                  {item.label}

                  <span className="absolute -bottom-2 left-0 w-0 h-0.5 rounded-full bg-emerald-600 group-hover:w-full transition-all duration-300" />

                </a>

              ))}

            </nav>

            {/* ================= DESKTOP ACTIONS ================= */}

            <div className="flex items-center gap-2 sm:gap-3">

              {/* WhatsApp */}

              {whatsappNumber && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden xl:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 text-sm font-semibold transition-all"
                >

                  <MessageCircle size={18} />

                  {t("WhatsApp", "व्हाट्सऐप")}

                </a>
              )}

              {/* Owner Demo Button */}

              {/* <button
                onClick={handleToggleAdmin}
                className={`hidden lg:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all cursor-pointer
                ${
                  isAdmin
                    ? "bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >

                {isAdmin ? (
                  <Unlock size={17} />
                ) : (
                  <Lock size={17} />
                )}

                {isAdmin
                  ? t(
                      "Exit Owner Demo",
                      "संचालक मोड बंद करें"
                    )
                  : t(
                      "Owner Demo",
                      "संचालक डेमो"
                    )}

              </button> */}

              {/* Owner Dashboard Button */}

              <button
                onClick={handleOpenDashboard}
                className="hidden lg:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition-all cursor-pointer"
              >

                <LayoutDashboard size={18} />

                {t(
                  "Owner Dashboard",
                  "संचालक डैशबोर्ड"
                )}

              </button>

              {/* Mobile Menu Button */}

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                aria-label={
                  menuOpen
                    ? t("Close Menu", "मेनू बंद करें")
                    : t("Open Menu", "मेनू खोलें")
                }
                className="2xl:hidden w-11 h-11 shrink-0 flex items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 transition-all cursor-pointer"
              >

                {menuOpen ? (
                  <X size={25} />
                ) : (
                  <Menu size={25} />
                )}

              </button>

            </div>

          </div>

        </div>

      </div>

      {/* ================= OWNER MODE NOTICE ================= */}

      {isAdmin && (

        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5">

          <div className="max-w-[1600px] mx-auto flex items-center justify-center gap-2">

            <Unlock
              size={15}
              className="text-amber-700 shrink-0"
            />

            <p className="text-xs sm:text-sm text-amber-800 font-medium">

              {t(
                "Owner Demo Mode is active. You can edit medicine stock and store details.",
                "संचालक डेमो मोड सक्रिय है। आप दवाइयों का स्टॉक और दुकान की जानकारी बदल सकते हैं।"
              )}

            </p>

          </div>

        </div>

      )}

      {/* ================= MOBILE NAVIGATION ================= */}

      {menuOpen && (

        <div
          id="mobile-navigation"
          className="2xl:hidden bg-white border-b border-slate-200 shadow-xl max-h-[75vh] overflow-y-auto"
        >

          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-5">

            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">

              {t("Navigation", "मेनू")}

            </p>

            {/* Mobile Links */}

            <nav className="grid sm:grid-cols-2 gap-2">

              {navLinks.map((item) => (

                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-all"
                >

                  {item.label}

                </a>

              ))}

            </nav>

            <div className="my-5 border-t border-slate-200" />

            {/* Mobile Owner Actions */}

            <div className="grid sm:grid-cols-2 gap-3">

              {/* <button
                onClick={handleToggleAdmin}
                className={`flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl border text-sm font-semibold cursor-pointer transition-all
                ${
                  isAdmin
                    ? "bg-amber-50 text-amber-700 border-amber-200"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >

                {isAdmin ? (
                  <Unlock size={18} />
                ) : (
                  <Lock size={18} />
                )}

                {isAdmin
                  ? t(
                      "Exit Owner Demo",
                      "संचालक मोड बंद करें"
                    )
                  : t(
                      "Owner Demo",
                      "संचालक डेमो"
                    )}

              </button> */}

              <button
                onClick={handleOpenDashboard}
                className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
              >

                <LayoutDashboard size={19} />

                {t(
                  "Owner Dashboard",
                  "संचालक डैशबोर्ड"
                )}

              </button>

              {/* WhatsApp */}

              {whatsappNumber && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-2 flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold"
                >

                  <MessageCircle size={19} />

                  {t(
                    "Contact on WhatsApp",
                    "व्हाट्सऐप पर संपर्क करें"
                  )}

                </a>
              )}

            </div>

            {/* Demo Notice */}

            <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-200">

              <p className="text-xs text-slate-500 text-center">

                {t(
                  "This is a pharmacy demonstration website.",
                  "यह एक फार्मेसी डेमो वेबसाइट है।"
                )}

              </p>

            </div>

          </div>

        </div>

      )}

    </header>
  );
}
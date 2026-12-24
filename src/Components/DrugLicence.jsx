





import { useState, useEffect } from "react";

import {
  ShieldCheck,
  FileText,
  User,
  Users,
  Pencil,
  Check,
  X,
  Store,
  MapPin,
  GraduationCap,
  CreditCard,
  Clock,
  Maximize2,
  Info,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext.jsx";

const STORAGE_KEY = "riya_medical_licence";

const LICENCE_IMAGE =
  "https://res.cloudinary.com/djjg2qphh/image/upload/v1798111469/Uttar_Pradesh_Retail_Drug_Licence.png";

const defaultLicence = {
  storeName: "Riya Medical Store",
  ownerName: "Demo Owner",
  form20: "DEMO-FORM-20",
  form21: "DEMO-FORM-21",
  address: "Main Market Road, Uttar Pradesh",
  pharmacistName: "Demo Pharmacist",
  registrationNumber: "DEMO-REG-001",
  qualification: "D.Pharm",
  availability: "8:00 AM - 10:00 PM",
};

const hindiLicence = {
  storeName: "रिया मेडिकल स्टोर",
  ownerName: "डेमो संचालक",
  address: "मुख्य बाजार रोड, उत्तर प्रदेश",
  pharmacistName: "डेमो फार्मासिस्ट",
  qualification: "डी. फार्मा",
  availability: "सुबह 8 बजे - रात 10 बजे",
};

export default function DrugLicence({ isAdmin }) {

  // ================= LANGUAGE CONTEXT =================

  const { t, isHindi } = useLanguage();

  // ================= STATES =================

  const [info, setInfo] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      return saved
        ? { ...defaultLicence, ...JSON.parse(saved) }
        : defaultLicence;
    } catch {
      return defaultLicence;
    }
  });

  const [draft, setDraft] = useState(info);
  const [editing, setEditing] = useState(false);
  const [preview, setPreview] = useState(false);

  const canEdit = isAdmin && editing;

  // ================= LOCAL STORAGE =================

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(info)
    );
  }, [info]);

  // ================= OWNER MODE =================

  useEffect(() => {
    if (!isAdmin) {
      setEditing(false);
    }
  }, [isAdmin]);

  // ================= ESCAPE KEY =================

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setPreview(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setDraft((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= EDIT =================

  const handleEdit = () => {
    setDraft({ ...info });
    setEditing(true);
  };

  // ================= SAVE =================

  const handleSave = (e) => {
    e.preventDefault();

    if (!isAdmin) return;

    setInfo({ ...draft });
    setEditing(false);
  };

  // ================= CANCEL =================

  const handleCancel = () => {
    setDraft({ ...info });
    setEditing(false);
  };

  // ================= TRANSLATE DEFAULT DATA =================

  const getDisplayValue = (name) => {
    const value = info[name];

    if (!value) {
      return t("Not provided", "जानकारी उपलब्ध नहीं है");
    }

    if (
      isHindi &&
      value === defaultLicence[name] &&
      hindiLicence[name]
    ) {
      return hindiLicence[name];
    }

    return value;
  };

  // ================= LICENCE FIELDS =================

  const licenceFields = [
    {
      icon: Store,
      label: t(
        "Medical Store Name",
        "मेडिकल स्टोर का नाम"
      ),
      name: "storeName",
    },
    {
      icon: User,
      label: t(
        "Licence Holder",
        "लाइसेंस धारक"
      ),
      name: "ownerName",
    },
    {
      icon: FileText,
      label: t(
        "Form 20 Licence Number",
        "फॉर्म 20 लाइसेंस नंबर"
      ),
      name: "form20",
    },
    {
      icon: FileText,
      label: t(
        "Form 21 Licence Number",
        "फॉर्म 21 लाइसेंस नंबर"
      ),
      name: "form21",
    },
    {
      icon: MapPin,
      label: t(
        "Registered Store Address",
        "दुकान का पंजीकृत पता"
      ),
      name: "address",
      fullWidth: true,
    },
  ];

  // ================= PHARMACIST FIELDS =================

  const pharmacistFields = [
    {
      icon: User,
      label: t(
        "Pharmacist Name",
        "फार्मासिस्ट का नाम"
      ),
      name: "pharmacistName",
    },
    {
      icon: CreditCard,
      label: t(
        "Registration Number",
        "पंजीकरण संख्या"
      ),
      name: "registrationNumber",
    },
    {
      icon: GraduationCap,
      label: t(
        "Qualification",
        "शैक्षणिक योग्यता"
      ),
      name: "qualification",
    },
    {
      icon: Clock,
      label: t(
        "Availability",
        "उपलब्धता का समय"
      ),
      name: "availability",
    },
  ];

  return (
    <section
      id="licence"
      className="py-16 lg:py-24 bg-slate-50"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= SECTION HEADING ================= */}

        <div className="text-center max-w-3xl mx-auto mb-12">

          <span className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider">

            <ShieldCheck size={16} />

            {t(
              "Pharmacy Information",
              "फार्मेसी की जानकारी"
            )}

          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">

            {t(
              "Drug Licence &",
              "दवा लाइसेंस और"
            )}{" "}

            <span className="text-emerald-600">

              {t(
                "Pharmacist Details",
                "फार्मासिस्ट का विवरण"
              )}

            </span>

          </h2>

          <p className="mt-4 text-slate-600 leading-relaxed">

            {t(
              `View pharmacy registration, drug licence documents and pharmacist information at ${getDisplayValue("storeName")}.`,
              `${getDisplayValue("storeName")} के फार्मेसी पंजीकरण, दवा लाइसेंस दस्तावेज और फार्मासिस्ट की जानकारी देखें।`
            )}

          </p>

          <div className="w-20 h-1 bg-emerald-600 rounded-full mx-auto mt-5" />

        </div>

        <form onSubmit={handleSave}>

          {/* ================= ADMIN CONTROLS ================= */}

          {isAdmin && (

            <div className="flex flex-wrap justify-end gap-3 mb-5">

              {canEdit ? (

                <>

                  <button
                    type="button"
                    onClick={handleCancel}
                    className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >

                    <X size={17} />

                    {t(
                      "Cancel",
                      "रद्द करें"
                    )}

                  </button>

                  <button
                    type="submit"
                    className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold cursor-pointer"
                  >

                    <Check size={17} />

                    {t(
                      "Save Details",
                      "जानकारी सेव करें"
                    )}

                  </button>

                </>

              ) : (

                <button
                  type="button"
                  onClick={handleEdit}
                  className="flex items-center gap-2 px-5 py-2.5 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-sm font-semibold hover:bg-emerald-100 cursor-pointer"
                >

                  <Pencil size={17} />

                  {t(
                    "Edit Licence Details",
                    "लाइसेंस की जानकारी बदलें"
                  )}

                </button>

              )}

            </div>

          )}

          {/* ================= MAIN LICENCE CARD ================= */}

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

            <div className="h-1.5 bg-gradient-to-r from-emerald-600 to-teal-500" />

            <div className="p-5 sm:p-8">

              <div className="grid lg:grid-cols-12 gap-8 items-start">

                {/* ================= LICENCE IMAGE ================= */}

                <div className="lg:col-span-5">

                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">

                    <div className="flex items-center justify-between gap-3 mb-4">

                      <div className="flex items-center gap-2">

                        <FileText
                          size={20}
                          className="text-emerald-600"
                        />

                        <h3 className="text-sm font-bold text-slate-800">

                          {t(
                            "Licence Document",
                            "लाइसेंस दस्तावेज"
                          )}

                        </h3>

                      </div>

                      <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 text-[10px] font-bold">

                        {t("DEMO", "डेमो")}

                      </span>

                    </div>

                    {/* ================= CLOUDINARY IMAGE ================= */}

                    <button
                      type="button"
                      onClick={() => setPreview(true)}
                      className="relative group block w-full rounded-xl overflow-hidden border border-slate-200 bg-white cursor-zoom-in"
                    >

                      <img
                        src={LICENCE_IMAGE}
                        alt={t(
                          "Demonstration retail drug licence, not a valid government document",
                          "नमूना दवा लाइसेंस, यह वैध सरकारी दस्तावेज नहीं है"
                        )}
                        className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />

                      {/* Demo Watermark */}

                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

                        <span className="-rotate-12 border-2 border-red-600 bg-white/80 px-3 py-2 text-red-700 text-xs sm:text-sm font-extrabold tracking-wider">

                          {t(
                            "DEMO – NOT A VALID LICENCE",
                            "डेमो – यह वैध लाइसेंस नहीं है"
                          )}

                        </span>

                      </div>

                      {/* Hover Overlay */}

                      <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/20 transition-all duration-300" />

                      <div className="absolute bottom-3 right-3 p-2.5 rounded-lg bg-white shadow-md text-slate-700">

                        <Maximize2 size={18} />

                      </div>

                    </button>

                    {/* View Full Licence */}

                    <button
                      type="button"
                      onClick={() => setPreview(true)}
                      className="mt-4 w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold transition-colors cursor-pointer"
                    >

                      <Maximize2 size={17} />

                      {t(
                        "View Full Licence",
                        "पूरा लाइसेंस देखें"
                      )}

                    </button>

                    <p className="text-center text-xs text-slate-500 mt-3">

                      {t(
                        "Sample document for demonstration only.",
                        "यह दस्तावेज केवल प्रदर्शन के लिए है।"
                      )}

                    </p>

                  </div>

                </div>

                {/* ================= LICENCE DETAILS ================= */}

                <div className="lg:col-span-7">

                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

                    <div className="flex items-center gap-3">

                      <div className="w-12 h-12 shrink-0 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">

                        <ShieldCheck size={26} />

                      </div>

                      <div>

                        <h3 className="text-xl font-extrabold text-slate-900">

                          {t(
                            "Retail Drug Licence",
                            "खुदरा दवा लाइसेंस"
                          )}

                        </h3>

                        <p className="text-sm text-slate-500 mt-1">

                          {t(
                            "Form 20 / Form 21",
                            "फॉर्म 20 / फॉर्म 21"
                          )}

                        </p>

                      </div>

                    </div>

                    <span className="px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-full text-xs font-semibold text-amber-700">

                      {t(
                        "Sample Record",
                        "नमूना रिकॉर्ड"
                      )}

                    </span>

                  </div>

                  {/* ================= LICENCE FIELDS ================= */}

                  <div className="grid sm:grid-cols-2 gap-4">

                    {licenceFields.map((item) => {

                      const Icon = item.icon;

                      return (

                        <div
                          key={item.name}
                          className={`p-4 rounded-2xl bg-slate-50 border border-slate-200 ${
                            item.fullWidth
                              ? "sm:col-span-2"
                              : ""
                          }`}
                        >

                          <label
                            htmlFor={item.name}
                            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2"
                          >

                            <Icon
                              size={17}
                              className="text-emerald-600 shrink-0"
                            />

                            {item.label}

                          </label>

                          {canEdit ? (

                            <input
                              id={item.name}
                              type="text"
                              name={item.name}
                              value={draft[item.name] || ""}
                              onChange={handleChange}
                              placeholder={t(
                                `Enter ${item.label}`,
                                `${item.label} दर्ज करें`
                              )}
                              className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                            />

                          ) : (

                            <p className="text-base font-bold text-slate-900 break-words">

                              {getDisplayValue(item.name)}

                            </p>

                          )}

                        </div>

                      );

                    })}

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* ================= PHARMACIST INFORMATION ================= */}

          <div
            id="pharmacist"
            className="mt-8 bg-white rounded-3xl border border-emerald-200 shadow-sm overflow-hidden"
          >

            {/* Pharmacist Header */}

            <div className="bg-emerald-50 px-5 sm:px-8 py-6 border-b border-emerald-100">

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 shrink-0 bg-emerald-600 rounded-2xl text-white flex items-center justify-center shadow-md">

                  <Users size={28} />

                </div>

                <div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">

                    {t(
                      "Pharmacist Information",
                      "फार्मासिस्ट की जानकारी"
                    )}

                  </h3>

                  <p className="mt-1 text-sm text-slate-600">

                    {t(
                      "Professional qualifications and registration details.",
                      "फार्मासिस्ट की शैक्षणिक योग्यता और पंजीकरण का विवरण।"
                    )}

                  </p>

                </div>

              </div>

            </div>

            {/* ================= PHARMACIST FIELDS ================= */}

            <div className="p-5 sm:p-8">

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">

                {pharmacistFields.map((item) => {

                  const Icon = item.icon;

                  return (

                    <div
                      key={item.name}
                      className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-300 transition-colors"
                    >

                      <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">

                        <Icon size={22} />

                      </div>

                      <label
                        htmlFor={item.name}
                        className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2"
                      >

                        {item.label}

                      </label>

                      {canEdit ? (

                        <input
                          id={item.name}
                          type="text"
                          name={item.name}
                          value={draft[item.name] || ""}
                          onChange={handleChange}
                          placeholder={t(
                            `Enter ${item.label}`,
                            `${item.label} दर्ज करें`
                          )}
                          className="w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                        />

                      ) : (

                        <p className="text-base font-bold text-slate-900 break-words">

                          {getDisplayValue(item.name)}

                        </p>

                      )}

                    </div>

                  );

                })}

              </div>

            </div>

          </div>

        </form>

        {/* ================= DEMO DISCLAIMER ================= */}

        <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200">

          <Info
            size={20}
            className="text-amber-600 shrink-0 mt-0.5"
          />

          <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">

            {t(
              "This website contains demonstration data. The displayed licence image is not a valid government-issued document. Actual licence and pharmacist information must be provided before commercial use.",
              "इस वेबसाइट में डेमो जानकारी दी गई है। दिखाया गया लाइसेंस वैध सरकारी दस्तावेज नहीं है। व्यावसायिक उपयोग से पहले वास्तविक लाइसेंस और फार्मासिस्ट की जानकारी देना आवश्यक है।"
            )}

          </p>

        </div>

      </div>

      {/* ================= FULL SCREEN IMAGE PREVIEW ================= */}

      {preview && (

        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(
            "Sample licence image preview",
            "नमूना लाइसेंस का पूर्वावलोकन"
          )}
          className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setPreview(false)}
        >

          <div
            className="relative w-full max-w-5xl bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Preview Header */}

            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-200">

              <div>

                <h3 className="text-lg font-bold text-slate-900">

                  {t(
                    "Retail Drug Licence",
                    "खुदरा दवा लाइसेंस"
                  )}

                </h3>

                <p className="text-xs text-slate-500">

                  {getDisplayValue("storeName")}{" — "}

                  {t(
                    "Demo Document",
                    "डेमो दस्तावेज"
                  )}

                </p>

              </div>

              <button
                type="button"
                autoFocus
                aria-label={t(
                  "Close preview",
                  "पूर्वावलोकन बंद करें"
                )}
                onClick={() => setPreview(false)}
                className="p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-red-50 hover:text-red-600 cursor-pointer"
              >

                <X size={22} />

              </button>

            </div>

            {/* ================= FULL IMAGE ================= */}

            <div className="relative bg-slate-100 p-3 sm:p-5">

              <img
                src={LICENCE_IMAGE}
                alt={t(
                  "Sample drug licence preview",
                  "नमूना दवा लाइसेंस"
                )}
                className="w-full max-h-[70vh] object-contain rounded-lg"
              />

              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

                <span className="-rotate-12 border-4 border-red-600 bg-white/80 px-4 py-3 text-red-700 text-sm sm:text-2xl font-extrabold tracking-wider">

                  {t(
                    "DEMO – NOT A VALID LICENCE",
                    "डेमो – यह वैध लाइसेंस नहीं है"
                  )}

                </span>

              </div>

            </div>

            {/* ================= PREVIEW FOOTER ================= */}

            <div className="px-5 py-4 text-center text-xs text-amber-800 bg-amber-50">

              {t(
                "Sample document — not valid for legal or regulatory purposes.",
                "नमूना दस्तावेज — कानूनी या नियामक उपयोग के लिए मान्य नहीं है।"
              )}

            </div>

          </div>

        </div>

      )}

    </section>
  );
}










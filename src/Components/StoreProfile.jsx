




import { useState } from "react";

import {
  Store,
  User,
  Phone,
  Mail,
  MapPin,
  Clock,
  Image,
  Save,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Plus,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext.jsx";

const defaultData = {
  name: "Riya Medical Store",
  ownerName: "Demo Owner",
  phone: "",
  email: "",
  address: "Main Market Road, Uttar Pradesh",
  openingHours: "8:00 AM - 10:00 PM",
  sundayHours: "9:00 AM - 8:00 PM",
  mapUrl: "",
  mapEmbedUrl: "",
  image: "",
  description: "",
};

export default function StoreProfile({
  store = {},
  onSave,
}) {
  const { t } = useLanguage();

  const [form, setForm] = useState({
    ...defaultData,
    ...store,
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // ================= MESSAGE TRANSLATIONS =================

  const messages = {
    success: t(
      "Store profile saved successfully.",
      "स्टोर प्रोफाइल सफलतापूर्वक सेव हो गई।"
    ),

    storeName: t(
      "Store name is required.",
      "दुकान का नाम दर्ज करना आवश्यक है।"
    ),

    ownerName: t(
      "Owner name is required.",
      "मालिक का नाम दर्ज करना आवश्यक है।"
    ),

    phone: t(
      "Enter a valid phone number.",
      "कृपया सही फोन नंबर दर्ज करें।"
    ),

    notConnected: t(
      "Save functionality is not connected.",
      "सेव करने की सुविधा कनेक्ट नहीं है।"
    ),

    saveError: t(
      "Unable to save profile.",
      "प्रोफाइल सेव नहीं हो सकी।"
    ),
  };

  // ================= STORE NAME TRANSLATION =================

  const displayStoreName = t(
    form.name,
    form.nameHindi ||
      (form.name === defaultData.name
        ? "रिया मेडिकल स्टोर"
        : form.name)
  );

  const displayOwnerName = t(
    form.ownerName,
    form.ownerNameHindi ||
      (form.ownerName === defaultData.ownerName
        ? "डेमो संचालक"
        : form.ownerName)
  );

  // ================= HANDLE CHANGE =================

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setMessage("");
    setError("");
  };

  // ================= RESET FORM =================

  const handleReset = () => {
    setForm({
      ...defaultData,
      ...store,
    });

    setMessage("");
    setError("");
  };

  // ================= SAVE PROFILE =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    setError("");
    setMessage("");

    if (!form.name.trim()) {
      setError("storeName");
      return;
    }

    if (!form.ownerName.trim()) {
      setError("ownerName");
      return;
    }

    if (
      form.phone &&
      !/^\+?[\d\s-]{10,16}$/.test(form.phone)
    ) {
      setError("phone");
      return;
    }

    if (typeof onSave !== "function") {
      setError("notConnected");
      return;
    }

    try {
      setSaving(true);

      await onSave({
        ...form,
        name: form.name.trim(),
        ownerName: form.ownerName.trim(),
        updatedAt: new Date().toISOString(),
      });

      setMessage("success");
    } catch {
      setError("saveError");
    } finally {
      setSaving(false);
    }
  };

  // ================= BASIC FIELDS =================

  const basicFields = [
    {
      label: t(
        "Store Name",
        "दुकान का नाम"
      ),

      name: "name",
      icon: Store,
      required: true,
    },

    {
      label: t(
        "Owner Name",
        "मालिक का नाम"
      ),

      name: "ownerName",
      icon: User,
      required: true,
    },

    {
      label: t(
        "Phone Number",
        "फोन नंबर"
      ),

      name: "phone",
      icon: Phone,
      type: "tel",
    },

    {
      label: t(
        "Email Address",
        "ईमेल पता"
      ),

      name: "email",
      icon: Mail,
      type: "email",
    },
  ];

  // ================= LOCATION FIELDS =================

  const locationFields = [
    {
      label: t(
        "Google Maps URL",
        "गूगल मैप्स लिंक"
      ),

      name: "mapUrl",
      icon: MapPin,
    },

    {
      label: t(
        "Google Maps Embed URL",
        "गूगल मैप्स एम्बेड लिंक"
      ),

      name: "mapEmbedUrl",
      icon: MapPin,
    },

    {
      label: t(
        "Store Image URL",
        "दुकान की तस्वीर का लिंक"
      ),

      name: "image",
      icon: Image,
    },
  ];

  // ================= COMMON STYLES =================

  const inputStyle =
    "w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 text-sm bg-white";

  const cardStyle =
    "bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm";

  return (
    <div className="space-y-6">

      {/* ================= HEADER ================= */}

      <div>

        <h1 className="text-3xl font-extrabold text-slate-900">

          {t(
            "Store Profile",
            "स्टोर प्रोफाइल"
          )}

        </h1>

        <p className="mt-2 text-sm text-slate-500">

          {t(
            "Manage your pharmacy information and branding.",

            "अपनी फार्मेसी की जानकारी और ब्रांडिंग का प्रबंधन करें।"
          )}

        </p>

      </div>

      {/* ================= STORE BANNER ================= */}

      <div className="rounded-3xl bg-gradient-to-r from-emerald-950 to-emerald-700 p-7 text-white">

        <div className="flex items-center gap-5">

          <div className="w-20 h-20 shrink-0 rounded-2xl bg-white text-emerald-600 flex items-center justify-center overflow-hidden">

            {form.image ? (

              <img
                src={form.image}
                alt={t(
                  "Store",
                  "दुकान की तस्वीर"
                )}
                className="w-full h-full object-cover"
              />

            ) : (

              <Plus
                size={45}
                strokeWidth={3}
              />

            )}

          </div>

          <div>

            <h2 className="text-2xl font-extrabold">

              {displayStoreName}

            </h2>

            <p className="mt-2 text-sm text-emerald-100">

              {t(
                `Managed by ${displayOwnerName}`,

                `संचालक: ${displayOwnerName}`
              )}

            </p>

            <p className="mt-1 text-xs text-emerald-200">

              {t(
                "Pharmacy Owner Account",
                "फार्मेसी मालिक का अकाउंट"
              )}

            </p>

          </div>

        </div>

      </div>

      {/* ================= PROFILE FORM ================= */}

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >

        {/* ================= BASIC INFORMATION ================= */}

        <div className={cardStyle}>

          <h3 className="text-lg font-bold">

            {t(
              "Basic Information",
              "बुनियादी जानकारी"
            )}

          </h3>

          <div className="grid md:grid-cols-2 gap-5 mt-6">

            {basicFields.map((field) => {
              const Icon = field.icon;

              return (
                <div key={field.name}>

                  <label
                    htmlFor={`store-${field.name}`}
                    className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2"
                  >

                    <Icon
                      size={16}
                      className="text-emerald-600"
                    />

                    {field.label}

                    {field.required && (
                      <span className="text-red-500">
                        *
                      </span>
                    )}

                  </label>

                  <input
                    id={`store-${field.name}`}
                    type={field.type || "text"}
                    name={field.name}
                    value={form[field.name] || ""}
                    onChange={handleChange}
                    required={field.required}
                    className={inputStyle}
                  />

                </div>
              );
            })}

            {/* ================= STORE ADDRESS ================= */}

            <div className="md:col-span-2">

              <label
                htmlFor="store-address"
                className="block mb-2 text-sm font-semibold"
              >

                {t(
                  "Store Address",
                  "दुकान का पता"
                )}

              </label>

              <textarea
                id="store-address"
                name="address"
                value={form.address}
                onChange={handleChange}
                rows={3}
                placeholder={t(
                  "Enter your store address",
                  "अपनी दुकान का पता दर्ज करें"
                )}
                className={inputStyle}
              />

            </div>

            {/* ================= ABOUT STORE ================= */}

            <div className="md:col-span-2">

              <label
                htmlFor="store-description"
                className="block mb-2 text-sm font-semibold"
              >

                {t(
                  "About Store",
                  "दुकान के बारे में"
                )}

              </label>

              <textarea
                id="store-description"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                placeholder={t(
                  "Write about your pharmacy...",

                  "अपनी फार्मेसी के बारे में लिखें..."
                )}
                className={inputStyle}
              />

            </div>

          </div>

        </div>

        {/* ================= BUSINESS HOURS ================= */}

        <div className={cardStyle}>

          <div className="flex items-center gap-3">

            <Clock className="text-emerald-600" />

            <h3 className="text-lg font-bold">

              {t(
                "Business Hours",
                "दुकान खुलने का समय"
              )}

            </h3>

          </div>

          <div className="grid md:grid-cols-2 gap-5 mt-6">

            {/* ================= MONDAY - SATURDAY ================= */}

            <div>

              <label
                htmlFor="store-opening-hours"
                className="block mb-2 text-sm font-semibold"
              >

                {t(
                  "Monday - Saturday",
                  "सोमवार - शनिवार"
                )}

              </label>

              <input
                id="store-opening-hours"
                name="openingHours"
                value={form.openingHours}
                onChange={handleChange}
                placeholder={t(
                  "8:00 AM - 10:00 PM",

                  "सुबह 8 बजे - रात 10 बजे"
                )}
                className={inputStyle}
              />

            </div>

            {/* ================= SUNDAY ================= */}

            <div>

              <label
                htmlFor="store-sunday-hours"
                className="block mb-2 text-sm font-semibold"
              >

                {t(
                  "Sunday",
                  "रविवार"
                )}

              </label>

              <input
                id="store-sunday-hours"
                name="sundayHours"
                value={form.sundayHours}
                onChange={handleChange}
                placeholder={t(
                  "9:00 AM - 8:00 PM",

                  "सुबह 9 बजे - रात 8 बजे"
                )}
                className={inputStyle}
              />

            </div>

          </div>

        </div>

        {/* ================= LOCATION AND BRANDING ================= */}

        <div className={cardStyle}>

          <h3 className="text-lg font-bold">

            {t(
              "Location & Branding",
              "स्थान और ब्रांडिंग"
            )}

          </h3>

          <div className="mt-6 space-y-5">

            {locationFields.map((field) => {
              const Icon = field.icon;

              return (
                <div key={field.name}>

                  <label
                    htmlFor={`store-${field.name}`}
                    className="flex items-center gap-2 mb-2 text-sm font-semibold"
                  >

                    <Icon
                      size={17}
                      className="text-emerald-600"
                    />

                    {field.label}

                  </label>

                  <input
                    id={`store-${field.name}`}
                    type="url"
                    name={field.name}
                    value={form[field.name] || ""}
                    onChange={handleChange}
                    placeholder="https://..."
                    className={inputStyle}
                  />

                </div>
              );
            })}

          </div>

        </div>

        {/* ================= SUCCESS MESSAGE ================= */}

        {message && (

          <div
            role="status"
            className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 text-emerald-700"
          >

            <CheckCircle2
              size={20}
              className="shrink-0"
            />

            {messages[message]}

          </div>

        )}

        {/* ================= ERROR MESSAGE ================= */}

        {error && (

          <div
            role="alert"
            className="flex items-center gap-3 p-4 rounded-xl bg-red-50 text-red-700"
          >

            <AlertCircle
              size={20}
              className="shrink-0"
            />

            {messages[error]}

          </div>

        )}

        {/* ================= ACTION BUTTONS ================= */}

        <div className="flex flex-wrap justify-end gap-3">

          {/* Reset Button */}

          <button
            type="button"
            onClick={handleReset}
            disabled={saving}
            className="flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 bg-white text-sm font-semibold cursor-pointer disabled:opacity-50"
          >

            <RotateCcw size={18} />

            {t(
              "Reset Changes",
              "बदलाव रीसेट करें"
            )}

          </button>

          {/* Save Button */}

          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer disabled:opacity-50"
          >

            <Save size={18} />

            {saving
              ? t(
                  "Saving...",
                  "सेव हो रहा है..."
                )
              : t(
                  "Save Profile",
                  "प्रोफाइल सेव करें"
                )}

          </button>

        </div>

      </form>

    </div>
  );
}

// Requires existing LanguageProvider.
// Original form values remain unchanged when switching languages.
// Custom store and owner names require optional Hindi fields.
// Validation messages update with the selected language.
// Original layout and save functionality are preserved.
// Not runtime-tested in the local React project.
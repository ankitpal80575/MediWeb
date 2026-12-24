
import { useState, useEffect } from "react";

import {
  X,
  Pill,
  Package,
  IndianRupee,
  CalendarDays,
  Save,
  Plus,
  AlertCircle,
  CheckCircle2,
  Building2,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext.jsx";

const initialForm = {
  name: "",
  category: "Tablet",
  manufacturer: "",
  quantity: "",
  unit: "Strips",
  price: "",
  batchNumber: "",
  expiryDate: "",
};

export default function MedicineModal({
  isOpen,
  onClose,
  onSave,
  editingItem,
}) {
  const { t, isHindi } = useLanguage();

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // ================= CATEGORY OPTIONS =================

  const categories = [
    { value: "Tablet", label: t("Tablet", "गोली") },
    { value: "Capsule", label: t("Capsule", "कैप्सूल") },
    { value: "Syrup", label: t("Syrup", "सिरप") },
    { value: "Injection", label: t("Injection", "इंजेक्शन") },
    { value: "Cream", label: t("Cream / Ointment", "क्रीम / मरहम") },
    { value: "Drops", label: t("Drops", "ड्रॉप्स") },
    { value: "Powder", label: t("Powder", "पाउडर") },
    {
      value: "Medical Equipment",
      label: t("Medical Equipment", "चिकित्सा उपकरण"),
    },
    {
      value: "First Aid",
      label: t("First Aid", "प्राथमिक उपचार"),
    },
    {
      value: "Personal Care",
      label: t("Personal Care", "व्यक्तिगत देखभाल"),
    },
    {
      value: "Baby Care",
      label: t("Baby Care", "शिशु देखभाल"),
    },
    { value: "Other", label: t("Other", "अन्य") },
  ];

  // ================= UNIT OPTIONS =================

  const units = [
    { value: "Strips", label: t("Strips", "स्ट्रिप") },
    { value: "Boxes", label: t("Boxes", "डिब्बे") },
    { value: "Bottles", label: t("Bottles", "बोतलें") },
    { value: "Pieces", label: t("Pieces", "पीस") },
    { value: "Packs", label: t("Packs", "पैक") },
    { value: "Tubes", label: t("Tubes", "ट्यूब") },
    { value: "Vials", label: t("Vials", "शीशियां") },
    { value: "Sachets", label: t("Sachets", "पाउच") },
  ];

  // ================= ERROR TRANSLATIONS =================

  const errorMessages = {
    name: t(
      "Please enter medicine name.",
      "कृपया दवाई का नाम दर्ज करें।"
    ),

    quantity: t(
      "Please enter a valid stock quantity.",
      "कृपया स्टॉक की सही मात्रा दर्ज करें।"
    ),

    price: t(
      "Please enter a valid medicine price.",
      "कृपया दवाई की सही कीमत दर्ज करें।"
    ),

    expired: t(
      "Expired medicine cannot be added as available stock.",
      "समय सीमा समाप्त दवाई को उपलब्ध स्टॉक में नहीं जोड़ सकते।"
    ),

    save: t(
      "Unable to save medicine. Please try again.",
      "दवाई की जानकारी सेव नहीं हो सकी। कृपया दोबारा प्रयास करें।"
    ),
  };

  // ================= LOAD MEDICINE DETAILS =================

  useEffect(() => {
    if (isOpen) {
      if (editingItem) {
        setForm({
          ...initialForm,
          ...editingItem,
          price: editingItem.price ?? "",
          manufacturer: editingItem.manufacturer ?? "",
          batchNumber: editingItem.batchNumber ?? "",
          expiryDate: editingItem.expiryDate ?? "",
        });
      } else {
        setForm({ ...initialForm });
      }

      setError("");
    }
  }, [editingItem, isOpen]);

  // ================= ESCAPE KEY =================

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === "Escape" && !saving) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose, saving]);

  // ================= PREVENT BACKGROUND SCROLL =================

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // ================= CURRENT DATE =================

  const date = new Date();

  const today = `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

  const quantity = Number(form.quantity);

  const isExpired =
    form.expiryDate && form.expiryDate < today;

  // ================= STOCK STATUS =================

  let status = "In stock";

  if (isExpired) {
    status = "Expired";
  } else if (quantity <= 0) {
    status = "Out of stock";
  } else if (quantity <= 10) {
    status = "Low stock";
  }

  // Keep original English values for inventory logic.

  const statusTranslations = {
    "In stock": t("In stock", "स्टॉक में उपलब्ध"),

    "Low stock": t("Low stock", "कम स्टॉक"),

    "Out of stock": t("Out of stock", "स्टॉक में नहीं"),

    Expired: t("Expired", "समय सीमा समाप्त"),
  };

  const statusStyles = {
    "In stock":
      "bg-emerald-50 text-emerald-700 border-emerald-200",

    "Low stock":
      "bg-amber-50 text-amber-700 border-amber-200",

    "Out of stock":
      "bg-rose-50 text-rose-700 border-rose-200",

    Expired:
      "bg-rose-50 text-rose-700 border-rose-200",
  };

  // ================= FORM SUBMISSION =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    if (!form.name.trim()) {
      setError("name");
      return;
    }

    if (
      form.quantity === "" ||
      !Number.isInteger(quantity) ||
      quantity < 0
    ) {
      setError("quantity");
      return;
    }

    if (
      form.price !== "" &&
      (!Number.isFinite(Number(form.price)) ||
        Number(form.price) < 0)
    ) {
      setError("price");
      return;
    }

    if (isExpired && quantity > 0) {
      setError("expired");
      return;
    }

    const medicineData = {
      ...form,

      id: editingItem?.id,

      name: form.name.trim(),

      manufacturer: form.manufacturer.trim(),

      quantity: Number(form.quantity),

      price:
        form.price === "" ? null : Number(form.price),

      batchNumber: form.batchNumber.trim(),

      status: status,

      updatedAt: new Date().toISOString(),
    };

    try {
      setSaving(true);

      await onSave(medicineData);

      onClose();
    } catch (err) {
      setError("save");
    } finally {
      setSaving(false);
    }
  };

  // ================= COMMON STYLES =================

  const inputStyle =
    "w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 outline-none focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all";

  const labelStyle =
    "block text-sm font-semibold text-slate-700 mb-2";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-3 sm:p-5"
      onClick={() => !saving && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="medicine-modal-title"
        lang={isHindi ? "hi" : "en"}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[92vh] flex flex-col bg-white rounded-3xl shadow-2xl overflow-hidden"
      >

        {/* ================= HEADER ================= */}

        <div className="shrink-0 flex items-center justify-between gap-4 p-5 sm:p-6 bg-gradient-to-r from-emerald-50 to-white border-b border-emerald-100">

          <div className="flex items-center gap-3">

            <div className="w-12 h-12 shrink-0 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-600/20">

              <Pill size={25} />

            </div>

            <div>

              <h2
                id="medicine-modal-title"
                className="text-lg sm:text-xl font-extrabold text-slate-900"
              >

                {editingItem
                  ? t(
                      "Update Medicine",
                      "दवाई की जानकारी अपडेट करें"
                    )
                  : t(
                      "Add New Medicine",
                      "नई दवाई जोड़ें"
                    )}

              </h2>

              <p className="text-xs text-slate-500 mt-1">

                {t(
                  "Riya Medical Store • Inventory Management",
                  "रिया मेडिकल स्टोर • स्टॉक प्रबंधन"
                )}

              </p>

            </div>

          </div>

          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            aria-label={t(
              "Close medicine modal",
              "दवाई का फॉर्म बंद करें"
            )}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-200 hover:text-slate-900 cursor-pointer disabled:opacity-50"
          >

            <X size={22} />

          </button>

        </div>

        {/* ================= FORM ================= */}

        <form
          onSubmit={handleSubmit}
          className="flex flex-col min-h-0"
        >

          <div className="overflow-y-auto p-5 sm:p-6 space-y-6">

            {/* ================= MEDICINE INFORMATION ================= */}

            <div>

              <div className="flex items-center gap-2 text-emerald-700 mb-5">

                <Pill size={19} />

                <h3 className="text-sm font-bold">

                  {t(
                    "Medicine Information",
                    "दवाई की जानकारी"
                  )}

                </h3>

              </div>

              <div className="grid sm:grid-cols-2 gap-4">

                {/* ================= MEDICINE NAME ================= */}

                <div className="sm:col-span-2">

                  <label
                    htmlFor="medicine-name"
                    className={labelStyle}
                  >

                    {t("Medicine Name", "दवाई का नाम")}{" "}

                    <span className="text-red-500">*</span>

                  </label>

                  <input
                    id="medicine-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder={t(
                      "e.g. Paracetamol 500mg",
                      "जैसे: पैरासिटामोल 500mg"
                    )}
                    required
                    autoFocus
                    className={inputStyle}
                  />

                </div>

                {/* ================= CATEGORY ================= */}

                <div>

                  <label
                    htmlFor="medicine-category"
                    className={labelStyle}
                  >

                    {t("Category", "श्रेणी")}

                  </label>

                  <select
                    id="medicine-category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className={inputStyle}
                  >

                    {categories.map((item) => (

                      <option
                        key={item.value}
                        value={item.value}
                      >

                        {item.label}

                      </option>

                    ))}

                  </select>

                </div>

                {/* ================= MANUFACTURER ================= */}

                <div>

                  <label
                    htmlFor="manufacturer"
                    className={labelStyle}
                  >

                    {t(
                      "Manufacturer",
                      "निर्माता कंपनी"
                    )}

                  </label>

                  <div className="relative">

                    <Building2
                      size={17}
                      className="absolute left-3 top-3.5 text-slate-400"
                    />

                    <input
                      id="manufacturer"
                      type="text"
                      name="manufacturer"
                      value={form.manufacturer}
                      onChange={handleChange}
                      placeholder={t(
                        "Company name",
                        "कंपनी का नाम"
                      )}
                      className={`${inputStyle} pl-10`}
                    />

                  </div>

                </div>

              </div>

            </div>

            <div className="border-t border-slate-100" />

            {/* ================= STOCK INFORMATION ================= */}

            <div>

              <div className="flex items-center gap-2 text-emerald-700 mb-5">

                <Package size={19} />

                <h3 className="text-sm font-bold">

                  {t(
                    "Stock & Pricing Information",
                    "स्टॉक और कीमत की जानकारी"
                  )}

                </h3>

              </div>

              <div className="grid sm:grid-cols-2 gap-4">

                {/* ================= QUANTITY ================= */}

                <div>

                  <label
                    htmlFor="medicine-quantity"
                    className={labelStyle}
                  >

                    {t(
                      "Stock Quantity",
                      "स्टॉक की मात्रा"
                    )}{" "}

                    <span className="text-red-500">*</span>

                  </label>

                  <input
                    id="medicine-quantity"
                    type="number"
                    name="quantity"
                    min="0"
                    step="1"
                    value={form.quantity}
                    onChange={handleChange}
                    placeholder={t(
                      "Enter quantity",
                      "मात्रा दर्ज करें"
                    )}
                    required
                    className={inputStyle}
                  />

                </div>

                {/* ================= STOCK UNIT ================= */}

                <div>

                  <label
                    htmlFor="medicine-unit"
                    className={labelStyle}
                  >

                    {t(
                      "Stock Unit",
                      "स्टॉक की इकाई"
                    )}

                  </label>

                  <select
                    id="medicine-unit"
                    name="unit"
                    value={form.unit}
                    onChange={handleChange}
                    className={inputStyle}
                  >

                    {units.map((item) => (

                      <option
                        key={item.value}
                        value={item.value}
                      >

                        {item.label}

                      </option>

                    ))}

                  </select>

                </div>

                {/* ================= PRICE ================= */}

                <div>

                  <label
                    htmlFor="medicine-price"
                    className={labelStyle}
                  >

                    {t(
                      "MRP per Stock Unit",
                      "प्रति इकाई अधिकतम खुदरा मूल्य (MRP)"
                    )}

                  </label>

                  <div className="relative">

                    <IndianRupee
                      size={17}
                      className="absolute left-3 top-3.5 text-slate-400"
                    />

                    <input
                      id="medicine-price"
                      type="number"
                      name="price"
                      min="0"
                      step="0.01"
                      value={form.price}
                      onChange={handleChange}
                      placeholder="0.00"
                      className={`${inputStyle} pl-10`}
                    />

                  </div>

                </div>

                {/* ================= BATCH NUMBER ================= */}

                <div>

                  <label
                    htmlFor="batch-number"
                    className={labelStyle}
                  >

                    {t(
                      "Batch Number",
                      "बैच नंबर"
                    )}

                  </label>

                  <input
                    id="batch-number"
                    type="text"
                    name="batchNumber"
                    value={form.batchNumber}
                    onChange={handleChange}
                    placeholder={t(
                      "e.g. BATCH001",
                      "जैसे: BATCH001"
                    )}
                    className={inputStyle}
                  />

                </div>

                {/* ================= EXPIRY DATE ================= */}

                <div className="sm:col-span-2">

                  <label
                    htmlFor="expiry-date"
                    className={labelStyle}
                  >

                    <span className="flex items-center gap-2">

                      <CalendarDays
                        size={16}
                        className="text-emerald-600"
                      />

                      {t(
                        "Expiry Date",
                        "समाप्ति तिथि"
                      )}

                    </span>

                  </label>

                  <input
                    id="expiry-date"
                    type="date"
                    name="expiryDate"
                    value={form.expiryDate}
                    onChange={handleChange}
                    className={inputStyle}
                  />

                  <p className="text-xs text-slate-500 mt-2">

                    {t(
                      "Enter the expiry date printed on the medicine packaging.",

                      "दवाई की पैकेजिंग पर लिखी समाप्ति तिथि दर्ज करें।"
                    )}

                  </p>

                </div>

              </div>

            </div>

            {/* ================= AUTOMATIC STOCK STATUS ================= */}

            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">

              <div>

                <h4 className="text-sm font-bold text-slate-900">

                  {t(
                    "Stock Status",
                    "स्टॉक की स्थिति"
                  )}

                </h4>

                <p className="text-xs text-slate-500 mt-1">

                  {t(
                    "Automatically calculated from stock and expiry.",

                    "स्टॉक की मात्रा और समाप्ति तिथि के आधार पर स्वतः निर्धारित।"
                  )}

                </p>

              </div>

              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold ${statusStyles[status]}`}
              >

                {status === "In stock" ? (

                  <CheckCircle2 size={15} />

                ) : (

                  <AlertCircle size={15} />

                )}

                {statusTranslations[status]}

              </span>

            </div>

            {/* ================= ERROR MESSAGE ================= */}

            {error && (

              <div
                role="alert"
                className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"
              >

                <AlertCircle
                  size={18}
                  className="shrink-0 mt-0.5"
                />

                {errorMessages[error]}

              </div>

            )}

          </div>

          {/* ================= FOOTER BUTTONS ================= */}

          <div className="shrink-0 flex items-center justify-end gap-3 p-5 sm:p-6 border-t border-slate-200 bg-white">

            <button
              type="button"
              disabled={saving}
              onClick={onClose}
              className="px-5 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer disabled:opacity-50"
            >

              {t(
                "Cancel",
                "रद्द करें"
              )}

            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 transition-all cursor-pointer disabled:opacity-50"
            >

              {editingItem ? (

                <Save size={18} />

              ) : (

                <Plus size={18} />

              )}

              {saving
                ? t(
                    "Saving...",
                    "सेव हो रहा है..."
                  )
                : editingItem
                ? t(
                    "Save Changes",
                    "बदलाव सेव करें"
                  )
                : t(
                    "Add Medicine",
                    "दवाई जोड़ें"
                  )}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

// Notes:
// Category and unit options expanded to match inventory data.
// Stored values remain in English to preserve filtering logic.
// User-entered medicine names remain unchanged.
// Native date picker and validation language depend on the browser.
// Requires existing LanguageProvider with t and isHindi.
// Not runtime-tested in the local React project.
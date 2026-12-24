


import { useState } from "react";

import {
  Search,
  X,
  Plus,
  Pencil,
  Trash2,
  Pill,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Package,
  PackageCheck,
  PackageX,
  AlertTriangle,
  ShieldCheck,
  IndianRupee,
  CalendarDays,
  SearchX,
  Info,
  ArrowUpDown,
  Phone,
} from "lucide-react";

import MedicineModal from "./MedicineModal.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

// ================= STOCK STATUS =================

function getStatus(item) {
  const date = new Date();

  const today = `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

  if (item.expiryDate && item.expiryDate < today) {
    return "Expired";
  }

  if (Number(item.quantity) <= 0) {
    return "Out of stock";
  }

  if (Number(item.quantity) <= 10) {
    return "Low stock";
  }

  return "In stock";
}

const statusStyles = {
  "In stock":
    "bg-emerald-50 text-emerald-700 border-emerald-200",

  "Low stock":
    "bg-amber-50 text-amber-700 border-amber-200",

  "Out of stock":
    "bg-rose-50 text-rose-700 border-rose-200",

  Expired:
    "bg-red-50 text-red-700 border-red-200",
};

// ================= MEDICINE STOCK COMPONENT =================

export default function MedicineStock({
  medicines = [],
  isAdmin,
  onAdd,
  onUpdate,
  onDelete,
  onResetDemo,
}) {
  const { t } = useLanguage();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // ================= CATEGORY TRANSLATIONS =================

  const categoryTranslations = {
    Tablet: t("Tablet", "गोली"),
    Capsule: t("Capsule", "कैप्सूल"),
    Syrup: t("Syrup", "सिरप"),
    Injection: t("Injection", "इंजेक्शन"),
    Cream: t("Cream", "क्रीम"),
    Drops: t("Drops", "ड्रॉप्स"),
    Powder: t("Powder", "पाउडर"),

    "Medical Equipment": t(
      "Medical Equipment",
      "चिकित्सा उपकरण"
    ),

    "First Aid": t(
      "First Aid",
      "प्राथमिक उपचार"
    ),

    "Personal Care": t(
      "Personal Care",
      "व्यक्तिगत देखभाल"
    ),

    "Baby Care": t(
      "Baby Care",
      "शिशु देखभाल"
    ),

    Other: t("Other", "अन्य"),
  };

  // ================= UNIT TRANSLATIONS =================

  const unitTranslations = {
    Strips: t("Strips", "स्ट्रिप"),
    Boxes: t("Boxes", "डिब्बे"),
    Bottles: t("Bottles", "बोतलें"),
    Pieces: t("Pieces", "पीस"),
    Packs: t("Packs", "पैक"),
    Tubes: t("Tubes", "ट्यूब"),
    Vials: t("Vials", "शीशियां"),
    Sachets: t("Sachets", "पाउच"),
    Units: t("Units", "इकाइयां"),
  };

  // ================= STATUS TRANSLATIONS =================

  const statusTranslations = {
    "In stock": t(
      "In stock",
      "स्टॉक में उपलब्ध"
    ),

    "Low stock": t(
      "Low stock",
      "कम स्टॉक"
    ),

    "Out of stock": t(
      "Out of stock",
      "स्टॉक में नहीं"
    ),

    Expired: t(
      "Expired",
      "समय सीमा समाप्त"
    ),

    Available: t(
      "Available",
      "उपलब्ध"
    ),

    "Limited stock": t(
      "Limited stock",
      "सीमित स्टॉक"
    ),
  };

  // ================= MEDICINE NAME TRANSLATIONS =================

  const medicineTranslations = {
    "Paracetamol 500mg": "पैरासिटामोल 500mg",
    "Vitamin C 500mg": "विटामिन सी 500mg",
    "Vitamin C": "विटामिन सी",
    "ORS Powder": "ओआरएस पाउडर",
    "Antiseptic Cream": "एंटीसेप्टिक क्रीम",
    "Vitamin B12": "विटामिन बी12",
    "Digital Thermometer": "डिजिटल थर्मामीटर",
    "Calcium Tablets": "कैल्शियम की गोलियां",
    "Vitamin D3": "विटामिन डी3",
    "Cough Syrup": "खांसी का सिरप",
    "Cetirizine 10mg": "सेटिरिजिन 10mg",
    "Antacid Syrup": "एंटासिड सिरप",
    "Multivitamin Capsules": "मल्टीविटामिन कैप्सूल",
    "Sterile Cotton": "स्टेराइल रुई",
    "Adhesive Bandage": "चिपकने वाली पट्टी",
    "Hand Sanitizer 100ml": "हैंड सैनिटाइजर 100ml",
    "Saline Nasal Drops": "सलाइन नेजल ड्रॉप्स",
    "Digital BP Monitor": "डिजिटल बीपी मॉनिटर",
    "Blood Glucose Test Strips": "ब्लड ग्लूकोज टेस्ट स्ट्रिप",
    "Baby Care Lotion": "बेबी केयर लोशन",
    "Pain Relief Gel": "दर्द निवारक जेल",
    "Iron and Folic Acid": "आयरन और फोलिक एसिड",
    "Antiseptic Liquid": "एंटीसेप्टिक लिक्विड",
    "Glucose Powder": "ग्लूकोज पाउडर",
    "Moisturizing Cream": "मॉइस्चराइजिंग क्रीम",
    "Vitamin E Capsules": "विटामिन ई कैप्सूल",
  };

  const manufacturerTranslations = {
    "Demo Pharma": "डेमो फार्मा",
    "Demo Healthcare": "डेमो हेल्थकेयर",
    "Demo Wellness": "डेमो वेलनेस",
    "Demo Devices": "डेमो डिवाइसेज",
  };

  const translateMedicine = (item) => {
    return t(
      item.name,
      item.nameHindi ||
        medicineTranslations[item.name] ||
        item.name
    );
  };

  const translateManufacturer = (item) => {
    if (!item.manufacturer) {
      return t(
        "Manufacturer not specified",
        "निर्माता की जानकारी उपलब्ध नहीं है"
      );
    }

    return t(
      item.manufacturer,
      item.manufacturerHindi ||
        manufacturerTranslations[item.manufacturer] ||
        item.manufacturer
    );
  };

  const translateCategory = (value) => {
    return categoryTranslations[value || "Other"] ||
      value ||
      t("Other", "अन्य");
  };

  const translateUnit = (value) => {
    return unitTranslations[value] ||
      value ||
      t("Unit not specified", "इकाई दर्ज नहीं है");
  };

  // ================= INVENTORY STATISTICS =================

  const totalMedicines = medicines.length;

  const inStock = medicines.filter(
    (item) => getStatus(item) === "In stock"
  ).length;

  const lowStock = medicines.filter(
    (item) => getStatus(item) === "Low stock"
  ).length;

  const outOfStock = medicines.filter(
    (item) => getStatus(item) === "Out of stock"
  ).length;

  const expiredStock = medicines.filter(
    (item) => getStatus(item) === "Expired"
  ).length;

  // ================= DASHBOARD CARDS =================

  const stats = [
    {
      id: "total",
      title: t("Total Medicines", "कुल दवाइयां"),
      value: totalMedicines,
      icon: Pill,
      color: "text-blue-600 bg-blue-50",
    },
    {
      id: "in",
      title: t("In Stock", "उपलब्ध स्टॉक"),
      value: inStock,
      icon: PackageCheck,
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      id: "low",
      title: t("Low Stock", "कम स्टॉक"),
      value: lowStock,
      icon: AlertTriangle,
      color: "text-amber-600 bg-amber-50",
    },
    {
      id: "out",
      title: t("Out of Stock", "स्टॉक में नहीं"),
      value: outOfStock,
      icon: PackageX,
      color: "text-rose-600 bg-rose-50",
    },
    {
      id: "expired",
      title: t("Expired", "समय सीमा समाप्त"),
      value: expiredStock,
      icon: CalendarDays,
      color: "text-red-600 bg-red-50",
    },
  ];

  // ================= UNIQUE CATEGORIES =================

  const categories = [
    ...new Set(
      medicines.map((item) => item.category || "Other")
    ),
  ];

  // ================= SEARCH AND FILTER =================

  const filtered = medicines.filter((item) => {
    const status = getStatus(item);

    const searchValue = search.trim().toLowerCase();

    const matchesSearch = [
      item.name,
      item.nameHindi,
      item.category,
      item.manufacturer,
      item.manufacturerHindi,
      medicineTranslations[item.name],
      manufacturerTranslations[item.manufacturer],
      translateMedicine(item),
      translateCategory(item.category),
      translateManufacturer(item),
    ].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(searchValue)
    );

    const matchesCategory =
      category === "all" ||
      (item.category || "Other") === category;

    const matchesFilter =
      filter === "all" ||
      (filter === "in" &&
        (status === "In stock" ||
          (!isAdmin && status === "Low stock"))) ||
      (filter === "low" && status === "Low stock") ||
      (filter === "out" && status === "Out of stock") ||
      (filter === "expired" && status === "Expired");

    const isVisible =
      isAdmin || status !== "Expired";

    return (
      matchesSearch &&
      matchesCategory &&
      matchesFilter &&
      isVisible
    );
  });

  // ================= SORTING =================

  if (sort === "name-asc") {
    filtered.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (sort === "name-desc") {
    filtered.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }

  if (sort === "quantity-low") {
    filtered.sort(
      (a, b) =>
        Number(a.quantity) - Number(b.quantity)
    );
  }

  if (sort === "quantity-high") {
    filtered.sort(
      (a, b) =>
        Number(b.quantity) - Number(a.quantity)
    );
  }

  // ================= INVENTORY ACTION =================

  const runAction = async (action) => {
    if (!isAdmin || busy) return;

    try {
      setBusy(true);
      setError("");

      await action();
    } catch (err) {
      setError("update");
    } finally {
      setBusy(false);
    }
  };

  // ================= QUICK QUANTITY UPDATE =================

  const handleQuickAdjust = (item, delta) => {
    if (!isAdmin || busy) return;

    if (getStatus(item) === "Expired" && delta > 0) {
      return;
    }

    const updatedQuantity = Math.max(
      0,
      Number(item.quantity) + delta
    );

    const updatedItem = {
      ...item,
      quantity: updatedQuantity,
      updatedAt: new Date().toISOString(),
    };

    updatedItem.status = getStatus(updatedItem);

    runAction(() => onUpdate(updatedItem));
  };

  // ================= MARK OUT OF STOCK =================

  const handleMarkOut = (item) => {
    const updatedItem = {
      ...item,
      quantity: 0,
      updatedAt: new Date().toISOString(),
    };

    updatedItem.status = getStatus(updatedItem);

    runAction(() => onUpdate(updatedItem));
  };

  // ================= DELETE MEDICINE =================

  const handleDelete = (item) => {
    if (!isAdmin || busy) return;

    const confirmDelete = window.confirm(
      t(
        `Are you sure you want to remove ${item.name}?`,

        `क्या आप वाकई ${translateMedicine(item)} को हटाना चाहते हैं?`
      )
    );

    if (confirmDelete) {
      runAction(() => onDelete(item.id));
    }
  };

  // ================= RESET DEMO =================

  const handleReset = () => {
    if (!isAdmin || busy) return;

    const confirmed = window.confirm(
      t(
        "Reset inventory to sample data? Your current changes will be lost.",

        "क्या आप स्टॉक को डेमो डेटा पर रीसेट करना चाहते हैं? आपके वर्तमान बदलाव हट जाएंगे।"
      )
    );

    if (confirmed) {
      runAction(onResetDemo);
    }
  };

  // ================= SAVE MEDICINE =================

  const handleSave = async (data) => {
    if (!isAdmin) {
      throw new Error("Unauthorized action");
    }

    if (data.id !== undefined && data.id !== null) {
      await onUpdate(data);
    } else {
      await onAdd(data);
    }
  };

  // ================= OPEN ADD MODAL =================

  const handleAdd = () => {
    if (!isAdmin || busy) return;

    setEditingItem(null);
    setModalOpen(true);
  };

  // ================= OPEN EDIT MODAL =================

  const handleEdit = (item) => {
    if (!isAdmin || busy) return;

    setEditingItem(item);
    setModalOpen(true);
  };

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {
    setSearch("");
    setFilter("all");
    setCategory("all");
    setSort("default");
  };

  // ================= FILTER OPTIONS =================

  const filters = [
    {
      key: "all",
      label: t(
        "All Medicines",
        "सभी दवाइयां"
      ),
    },
    {
      key: "in",
      label: isAdmin
        ? t("In Stock", "स्टॉक में उपलब्ध")
        : t("Available", "उपलब्ध"),
    },
    {
      key: "out",
      label: t(
        "Out of Stock",
        "स्टॉक में नहीं"
      ),
    },

    ...(isAdmin
      ? [
          {
            key: "low",
            label: t(
              "Low Stock",
              "कम स्टॉक"
            ),
          },
          {
            key: "expired",
            label: t(
              "Expired",
              "समय सीमा समाप्त"
            ),
          },
        ]
      : []),
  ];

  const inputStyle =
    "w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all";

  return (
    <section
      id="stock"
      className="relative py-16 lg:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= SECTION HEADING ================= */}

        <div className="text-center max-w-3xl mx-auto mb-12">

          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider">

            <Pill size={16} />

            {isAdmin
              ? t(
                  "Inventory Management",
                  "स्टॉक प्रबंधन"
                )
              : t(
                  "Medicine Availability",
                  "दवाइयों की उपलब्धता"
                )}

          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">

            {isAdmin
              ? t("Manage Your ", "अपने स्टॉक का ")
              : t("Find Your ", "अपनी दवाई ")}

            <span className="text-emerald-600">

              {isAdmin
                ? t("Inventory", "प्रबंधन करें")
                : t("Medicine", "खोजें")}

            </span>

          </h2>

          <p className="mt-4 text-slate-600 leading-relaxed">

            {isAdmin
              ? t(
                  "Manage medicines, update stock and monitor expiry dates at Riya Medical Store.",

                  "रिया मेडिकल स्टोर की दवाइयों का प्रबंधन करें, स्टॉक अपडेट करें और समाप्ति तिथियों की निगरानी करें।"
                )
              : t(
                  "Check medicine availability at Riya Medical Store before visiting our pharmacy.",

                  "रिया मेडिकल स्टोर पर आने से पहले दवाइयों की उपलब्धता जांचें।"
                )}

          </p>

          <div className="w-20 h-1 bg-emerald-600 rounded-full mx-auto mt-5" />

        </div>

        {/* ================= OWNER MODE BANNER ================= */}

        {isAdmin && (
          <div className="mb-8 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col md:flex-row md:items-center justify-between gap-4">

            <div className="flex items-start gap-4">

              <div className="w-12 h-12 shrink-0 rounded-xl bg-emerald-600 text-white flex items-center justify-center">

                <ShieldCheck size={26} />

              </div>

              <div>

                <h3 className="font-bold text-emerald-950">

                  {t(
                    "Pharmacy Owner Mode",
                    "फार्मेसी मालिक मोड"
                  )}

                </h3>

                <p className="mt-1 text-sm text-emerald-800">

                  {t(
                    "Add medicines, update quantities, edit details and manage your inventory.",

                    "नई दवाइयां जोड़ें, मात्रा अपडेट करें, जानकारी बदलें और अपने स्टॉक का प्रबंधन करें।"
                  )}

                </p>

                <p className="mt-1 text-xs text-emerald-700">

                  {t(
                    "Frontend demonstration — not secure authentication.",

                    "फ्रंटएंड डेमो — यह सुरक्षित लॉगिन प्रणाली नहीं है।"
                  )}

                </p>

              </div>

            </div>

            {onResetDemo && (
              <button
                type="button"
                onClick={handleReset}
                disabled={busy}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-emerald-200 rounded-xl text-sm font-semibold text-emerald-700 hover:bg-emerald-100 cursor-pointer disabled:opacity-50"
              >

                <RotateCcw size={17} />

                {t(
                  "Reset Demo",
                  "डेमो रीसेट करें"
                )}

              </button>
            )}

          </div>
        )}

        {/* ================= INVENTORY STATISTICS ================= */}

        {isAdmin && (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">

            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all"
                >

                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.color}`}
                  >

                    <Icon size={23} />

                  </div>

                  <p className="mt-4 text-xs sm:text-sm font-medium text-slate-500">

                    {item.title}

                  </p>

                  <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">

                    {item.value}

                  </h3>

                </div>
              );
            })}

          </div>
        )}

        {/* ================= ERROR MESSAGE ================= */}

        {error && (
          <div
            role="alert"
            className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm"
          >

            {t(
              "Unable to update inventory. Please try again.",

              "स्टॉक अपडेट नहीं हो सका। कृपया दोबारा प्रयास करें।"
            )}

          </div>
        )}

        {/* ================= INVENTORY CONTAINER ================= */}

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

          {/* ================= INVENTORY HEADER ================= */}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 border-b border-slate-200">

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 shrink-0 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">

                <Package size={25} />

              </div>

              <div>

                <h3 className="text-lg font-extrabold text-slate-900">

                  {isAdmin
                    ? t(
                        "Medicine Inventory",
                        "दवाइयों का स्टॉक"
                      )
                    : t(
                        "Available Medicines",
                        "दवाइयों की सूची"
                      )}

                </h3>

                <p className="mt-1 text-xs text-slate-500">

                  {t(
                    `${filtered.length} medicine records found`,

                    `${filtered.length} दवाइयों के रिकॉर्ड मिले`
                  )}

                </p>

              </div>

            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={handleAdd}
                disabled={busy}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 cursor-pointer disabled:opacity-50"
              >

                <Plus size={20} />

                {t(
                  "Add Medicine",
                  "नई दवाई जोड़ें"
                )}

              </button>
            )}

          </div>

          {/* ================= SEARCH AND FILTERS ================= */}

          <div className="p-5 sm:p-6 bg-slate-50 border-b border-slate-200">

            <div className="grid md:grid-cols-12 gap-3">

              {/* ================= SEARCH INPUT ================= */}

              <div className="relative md:col-span-6">

                <Search
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  aria-label={t(
                    "Search medicines",
                    "दवाइयां खोजें"
                  )}
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  placeholder={t(
                    "Search medicine, category or company...",

                    "दवाई, श्रेणी या कंपनी खोजें..."
                  )}
                  className={`${inputStyle} pl-12 pr-10`}
                />

                {search && (
                  <button
                    type="button"
                    aria-label={t(
                      "Clear search",
                      "खोज हटाएं"
                    )}
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
                  >

                    <X size={18} />

                  </button>
                )}

              </div>

              {/* ================= CATEGORY FILTER ================= */}

              <div className="md:col-span-3">

                <select
                  aria-label={t(
                    "Filter by category",
                    "श्रेणी के अनुसार खोजें"
                  )}
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value)
                  }
                  className={inputStyle}
                >

                  <option value="all">

                    {t(
                      "All Categories",
                      "सभी श्रेणियां"
                    )}

                  </option>

                  {categories.map((item) => (
                    <option
                      key={item}
                      value={item}
                    >

                      {translateCategory(item)}

                    </option>
                  ))}

                </select>

              </div>

              {/* ================= SORTING ================= */}

              <div className="relative md:col-span-3">

                <ArrowUpDown
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />

                <select
                  aria-label={t(
                    "Sort medicines",
                    "दवाइयों का क्रम बदलें"
                  )}
                  value={sort}
                  onChange={(e) =>
                    setSort(e.target.value)
                  }
                  className={`${inputStyle} pl-9`}
                >

                  <option value="default">

                    {t(
                      "Sort By",
                      "क्रम चुनें"
                    )}

                  </option>

                  <option value="name-asc">

                    {t(
                      "Name: A to Z",
                      "नाम: A से Z"
                    )}

                  </option>

                  <option value="name-desc">

                    {t(
                      "Name: Z to A",
                      "नाम: Z से A"
                    )}

                  </option>

                  {isAdmin && (
                    <>
                      <option value="quantity-low">

                        {t(
                          "Stock: Low to High",
                          "स्टॉक: कम से अधिक"
                        )}

                      </option>

                      <option value="quantity-high">

                        {t(
                          "Stock: High to Low",
                          "स्टॉक: अधिक से कम"
                        )}

                      </option>
                    </>
                  )}

                </select>

              </div>

            </div>

            {/* ================= STATUS FILTERS ================= */}

            <div className="flex flex-wrap items-center gap-2 mt-4">

              {filters.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={filter === item.key}
                  onClick={() => setFilter(item.key)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    filter === item.key
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-emerald-400"
                  }`}
                >

                  {item.label}

                </button>
              ))}

              {(search ||
                filter !== "all" ||
                category !== "all" ||
                sort !== "default") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-500 hover:text-red-600 cursor-pointer"
                >

                  <X size={15} />

                  {t(
                    "Clear Filters",
                    "फिल्टर हटाएं"
                  )}

                </button>
              )}

            </div>

          </div>

          {/* ================= MEDICINE TABLE ================= */}

          <div className="overflow-x-auto">

            <table className="w-full text-left whitespace-nowrap">

              <thead className="bg-slate-50 border-b border-slate-200">

                <tr className="text-xs uppercase tracking-wider font-bold text-slate-500">

                  <th className="px-5 py-4">

                    {t(
                      "Medicine",
                      "दवाई"
                    )}

                  </th>

                  <th className="px-5 py-4">

                    {t(
                      "Category",
                      "श्रेणी"
                    )}

                  </th>

                  <th className="px-5 py-4">

                    {t(
                      "MRP / Unit",
                      "मूल्य / इकाई"
                    )}

                  </th>

                  {isAdmin && (
                    <>
                      <th className="px-5 py-4">

                        {t(
                          "Quantity",
                          "मात्रा"
                        )}

                      </th>

                      <th className="px-5 py-4">

                        {t(
                          "Expiry Date",
                          "समाप्ति तिथि"
                        )}

                      </th>
                    </>
                  )}

                  <th className="px-5 py-4">

                    {t(
                      "Availability",
                      "उपलब्धता"
                    )}

                  </th>

                  {isAdmin && (
                    <th className="px-5 py-4 text-right">

                      {t(
                        "Actions",
                        "कार्रवाई"
                      )}

                    </th>
                  )}

                </tr>

              </thead>

              <tbody className="divide-y divide-slate-100">

                {filtered.map((item) => {
                  const status = getStatus(item);

                  const displayStatus =
                    !isAdmin && status === "In stock"
                      ? "Available"
                      : !isAdmin && status === "Low stock"
                      ? "Limited stock"
                      : status;

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-emerald-50/40 transition-colors"
                    >

                      {/* ================= MEDICINE NAME ================= */}

                      <td className="px-5 py-5">

                        <div className="flex items-center gap-3">

                          <div className="w-11 h-11 shrink-0 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">

                            <Pill size={22} />

                          </div>

                          <div>

                            <p className="text-sm font-bold text-slate-900">

                              {translateMedicine(item)}

                            </p>

                            <p className="mt-1 text-xs text-slate-500">

                              {translateManufacturer(item)}

                            </p>

                            {isAdmin && item.batchNumber && (
                              <p className="mt-1 text-[11px] text-slate-400">

                                {t(
                                  "Batch",
                                  "बैच"
                                )}:{" "}

                                {item.batchNumber}

                              </p>
                            )}

                          </div>

                        </div>

                      </td>

                      {/* ================= CATEGORY ================= */}

                      <td className="px-5 py-5">

                        <span className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold">

                          {translateCategory(item.category)}

                        </span>

                      </td>

                      {/* ================= MEDICINE PRICE ================= */}

                      <td className="px-5 py-5">

                        {item.price !== undefined &&
                        item.price !== null &&
                        item.price !== "" ? (
                          <div className="flex items-center gap-0.5 text-sm font-bold text-slate-900">

                            <IndianRupee size={14} />

                            {Number(item.price).toFixed(2)}

                          </div>
                        ) : (
                          <span className="text-xs text-slate-400">

                            {t(
                              "Not listed",
                              "मूल्य दर्ज नहीं है"
                            )}

                          </span>
                        )}

                        <p className="text-xs text-slate-500 mt-1">

                          {translateUnit(item.unit)}

                        </p>

                      </td>

                      {/* ================= OWNER DETAILS ================= */}

                      {isAdmin && (
                        <>
                          <td className="px-5 py-5">

                            <p className="text-base font-extrabold text-slate-900">

                              {item.quantity}

                            </p>

                            <p className="text-xs text-slate-500 mt-1">

                              {translateUnit(
                                item.unit || "Units"
                              )}

                            </p>

                          </td>

                          <td className="px-5 py-5">

                            <span
                              className={`text-sm font-medium ${
                                status === "Expired"
                                  ? "text-red-600"
                                  : "text-slate-600"
                              }`}
                            >

                              {item.expiryDate ||
                                t(
                                  "Not added",
                                  "दर्ज नहीं है"
                                )}

                            </span>

                          </td>
                        </>
                      )}

                      {/* ================= STOCK STATUS ================= */}

                      <td className="px-5 py-5">

                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold ${statusStyles[status]}`}
                        >

                          {status === "In stock" ? (
                            <CheckCircle2 size={14} />
                          ) : status === "Low stock" ? (
                            <AlertTriangle size={14} />
                          ) : (
                            <XCircle size={14} />
                          )}

                          {statusTranslations[displayStatus] ||
                            displayStatus}

                        </span>

                      </td>

                      {/* ================= OWNER ACTIONS ================= */}

                      {isAdmin && (
                        <td className="px-5 py-5">

                          <div className="flex items-center justify-end gap-2">

                            {/* Decrease Stock */}

                            <button
                              type="button"
                              disabled={
                                busy ||
                                Number(item.quantity) <= 0
                              }
                              onClick={() =>
                                handleQuickAdjust(item, -1)
                              }
                              title={t(
                                "Decrease stock by one unit",

                                "स्टॉक की एक इकाई कम करें"
                              )}
                              className="px-3 py-2 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 disabled:opacity-40 cursor-pointer"
                            >

                              -1

                            </button>

                            {/* Increase Stock */}

                            <button
                              type="button"
                              disabled={
                                busy ||
                                status === "Expired"
                              }
                              onClick={() =>
                                handleQuickAdjust(item, 10)
                              }
                              title={t(
                                "Add ten units",
                                "दस इकाइयां जोड़ें"
                              )}
                              className="px-3 py-2 rounded-lg bg-emerald-100 text-emerald-700 text-xs font-bold hover:bg-emerald-200 disabled:opacity-40 cursor-pointer"
                            >

                              +10

                            </button>

                            {/* Mark Out of Stock */}

                            {Number(item.quantity) > 0 && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() =>
                                  handleMarkOut(item)
                                }
                                title={t(
                                  "Mark as out of stock",

                                  "स्टॉक समाप्त के रूप में दर्ज करें"
                                )}
                                className="px-3 py-2 rounded-lg bg-amber-50 text-amber-700 text-xs font-bold hover:bg-amber-100 cursor-pointer disabled:opacity-40"
                              >

                                {t(
                                  "Out",
                                  "समाप्त"
                                )}

                              </button>
                            )}

                            {/* Edit Medicine */}

                            <button
                              type="button"
                              disabled={busy}
                              onClick={() =>
                                handleEdit(item)
                              }
                              title={t(
                                "Edit Medicine",
                                "दवाई की जानकारी बदलें"
                              )}
                              aria-label={t(
                                `Edit ${item.name}`,

                                `${translateMedicine(item)} की जानकारी बदलें`
                              )}
                              className="p-2.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 cursor-pointer disabled:opacity-40"
                            >

                              <Pencil size={16} />

                            </button>

                            {/* Delete Medicine */}

                            <button
                              type="button"
                              disabled={busy}
                              onClick={() =>
                                handleDelete(item)
                              }
                              title={t(
                                "Delete Medicine",
                                "दवाई हटाएं"
                              )}
                              aria-label={t(
                                `Delete ${item.name}`,

                                `${translateMedicine(item)} हटाएं`
                              )}
                              className="p-2.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer disabled:opacity-40"
                            >

                              <Trash2 size={16} />

                            </button>

                          </div>

                        </td>
                      )}

                    </tr>
                  );
                })}

              </tbody>

            </table>

            {/* ================= EMPTY STATE ================= */}

            {filtered.length === 0 && (
              <div className="py-16 px-6 text-center">

                <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mx-auto">

                  <SearchX size={36} />

                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">

                  {t(
                    "No Medicines Found",
                    "कोई दवाई नहीं मिली"
                  )}

                </h3>

                <p className="mt-2 text-sm text-slate-500">

                  {t(
                    "Try another medicine name or clear your filters.",

                    "किसी अन्य दवाई का नाम खोजें या फिल्टर हटाएं।"
                  )}

                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 px-5 py-2.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-sm font-semibold hover:bg-emerald-100 cursor-pointer"
                >

                  {t(
                    "Clear All Filters",
                    "सभी फिल्टर हटाएं"
                  )}

                </button>

              </div>
            )}

          </div>

          {/* ================= TABLE FOOTER ================= */}

          <div className="p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">

            <p className="text-sm text-slate-500">

              {t(
                "Showing",
                "दिखाए जा रहे हैं"
              )}{" "}

              <span className="font-bold text-slate-900">

                {filtered.length}

              </span>{" "}

              {t(
                "medicine records",
                "दवाइयों के रिकॉर्ड"
              )}

            </p>

            <span className="flex items-center gap-2 text-xs font-semibold text-slate-500">

              <span className="w-2 h-2 rounded-full bg-emerald-500" />

              {t(
                "Demo Inventory",
                "डेमो स्टॉक"
              )}

            </span>

          </div>

        </div>

        {/* ================= CUSTOMER ASSISTANCE ================= */}

        {!isAdmin && (
          <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-emerald-50 border border-emerald-200 flex flex-col md:flex-row md:items-center justify-between gap-5">

            <div className="flex items-start gap-4">

              <div className="w-12 h-12 shrink-0 rounded-xl bg-emerald-600 text-white flex items-center justify-center">

                <Phone size={23} />

              </div>

              <div>

                <h3 className="text-lg font-bold text-slate-900">

                  {t(
                    "Can't find your medicine?",

                    "आपकी दवाई नहीं मिल रही है?"
                  )}

                </h3>

                <p className="mt-2 text-sm text-slate-600">

                  {t(
                    "Contact Riya Medical Store to confirm medicine availability before visiting.",

                    "दुकान पर आने से पहले दवाई की उपलब्धता की पुष्टि करने के लिए रिया मेडिकल स्टोर से संपर्क करें।"
                  )}

                </p>

              </div>

            </div>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700"
            >

              <Phone size={17} />

              {t(
                "Contact Pharmacy",
                "फार्मेसी से संपर्क करें"
              )}

            </a>

          </div>
        )}

        {/* ================= DEMO DISCLAIMER ================= */}

        <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">

          <Info
            size={19}
            className="text-slate-500 shrink-0 mt-0.5"
          />

          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">

            {t(
              "This inventory contains demonstration data. Medicine prices and availability are not actual pharmacy records. Prescription medicines require a valid prescription where applicable.",

              "इस स्टॉक में केवल डेमो डेटा दिया गया है। दवाइयों की कीमत और उपलब्धता वास्तविक फार्मेसी रिकॉर्ड नहीं हैं। जिन दवाइयों के लिए डॉक्टर का पर्चा आवश्यक है, उनके लिए वैध पर्चा अनिवार्य है।"
            )}

          </p>

        </div>

      </div>

      {/* ================= ADD / EDIT MEDICINE MODAL ================= */}

      <MedicineModal
        isOpen={modalOpen && isAdmin}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        editingItem={editingItem}
      />

    </section>
  );
}

// Requires existing LanguageContext with t(english, hindi).
// Original inventory values remain unchanged.
// Hindi translations are included for known demo medicines.
// New medicines can use optional nameHindi and manufacturerHindi fields.
// Unknown custom names remain unchanged.
// Sorting uses original medicine names.
// Not runtime-tested in the local React project.
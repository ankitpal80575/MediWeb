






import { useState } from "react";

import {
  Plus,
  LayoutDashboard,
  Pill,
  CalendarClock,
  ShieldCheck,
  Store,
  LogOut,
  X,
  Menu,
  ExternalLink,
  BarChart3,
  IndianRupee,
  Users,
  Eye,
  Bell,
  Download,
  CalendarDays,
  AlertTriangle,
  PackageCheck,
  PackageX,
  ArrowRight,
  Info,
  Globe,
} from "lucide-react";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import MedicineStock from "../components/MedicineStock.jsx";
import DrugLicence from "../components/DrugLicence.jsx";
import ExpiryAlerts from "./ExpiryAlerts.jsx";
import StoreProfile from "./StoreProfile.jsx";

import { useLanguage } from "../context/LanguageContext.jsx";

// ================= DEMO GRAPH DATA =================

const monthlyData = [
  {
    month: "Jul",
    monthHindi: "जुलाई",
    revenue: 32000,
    sales: 210,
    visitors: 450,
    inquiries: 25,
  },
  {
    month: "Aug",
    monthHindi: "अगस्त",
    revenue: 42000,
    sales: 260,
    visitors: 620,
    inquiries: 38,
  },
  {
    month: "Sep",
    monthHindi: "सितंबर",
    revenue: 38000,
    sales: 240,
    visitors: 580,
    inquiries: 42,
  },
  {
    month: "Oct",
    monthHindi: "अक्टूबर",
    revenue: 51000,
    sales: 320,
    visitors: 850,
    inquiries: 58,
  },
  {
    month: "Nov",
    monthHindi: "नवंबर",
    revenue: 57000,
    sales: 380,
    visitors: 1050,
    inquiries: 75,
  },
  {
    month: "Dec",
    monthHindi: "दिसंबर",
    revenue: 65000,
    sales: 430,
    visitors: 1300,
    inquiries: 88,
  },
];

const topProducts = [
  {
    name: "Paracetamol 500mg",
    nameHindi: "पैरासिटामोल 500mg",
    sales: 92,
  },
  {
    name: "Vitamin C",
    nameHindi: "विटामिन सी",
    sales: 75,
  },
  {
    name: "ORS Powder",
    nameHindi: "ओआरएस पाउडर",
    sales: 62,
  },
  {
    name: "Calcium Tablets",
    nameHindi: "कैल्शियम की गोलियां",
    sales: 48,
  },
  {
    name: "Cough Syrup",
    nameHindi: "खांसी का सिरप",
    sales: 35,
  },
];

const colors = [
  "#059669",
  "#2563eb",
  "#f59e0b",
  "#8b5cf6",
  "#ef4444",
  "#06b6d4",
  "#ec4899",
];

// ================= MEDICINE TRANSLATIONS =================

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

const categoryTranslations = {
  Tablet: "गोली",
  Capsule: "कैप्सूल",
  Syrup: "सिरप",
  Injection: "इंजेक्शन",
  Cream: "क्रीम",
  Drops: "ड्रॉप्स",
  Powder: "पाउडर",
  "Medical Equipment": "चिकित्सा उपकरण",
  "First Aid": "प्राथमिक उपचार",
  "Personal Care": "व्यक्तिगत देखभाल",
  "Baby Care": "शिशु देखभाल",
  Other: "अन्य",
};

const unitTranslations = {
  Strips: "स्ट्रिप",
  Boxes: "डिब्बे",
  Bottles: "बोतलें",
  Pieces: "पीस",
  Packs: "पैक",
  Tubes: "ट्यूब",
  Vials: "शीशियां",
  Sachets: "पाउच",
  Units: "इकाइयां",
};

// ================= MAIN COMPONENT =================

export default function OwnerDashboard({
  medicines = [],
  onAdd,
  onUpdate,
  onDelete,
  onResetDemo,
  onLogout,
  store = {},
  onUpdateStore,
}) {
  const { t, isHindi, toggleLanguage } = useLanguage();

  const [activePage, setActivePage] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [period, setPeriod] = useState("6");

  // ================= SIDEBAR DATA =================

  const menuItems = [
    {
      id: "overview",
      label: t("Overview", "अवलोकन"),
      icon: LayoutDashboard,
    },
    {
      id: "inventory",
      label: t("Inventory", "दवाइयों का स्टॉक"),
      icon: Pill,
    },
    {
      id: "expiry",
      label: t("Expiry Alerts", "समाप्ति अलर्ट"),
      icon: CalendarClock,
    },
    {
      id: "analytics",
      label: t("Analytics & Reports", "विश्लेषण और रिपोर्ट"),
      icon: BarChart3,
    },
    {
      id: "licence",
      label: t("Drug Licence", "दवा लाइसेंस"),
      icon: ShieldCheck,
    },
    {
      id: "profile",
      label: t("Store Profile", "स्टोर प्रोफाइल"),
      icon: Store,
    },
  ];

  // ================= TRANSLATION HELPERS =================

  const translateMedicine = (item) => {
    return t(
      item.name,
      item.nameHindi ||
        medicineTranslations[item.name] ||
        item.name
    );
  };

  const translateCategory = (category) => {
    const value = category || "Other";

    return t(
      value,
      categoryTranslations[value] || value
    );
  };

  const translateUnit = (unit) => {
    const value = unit || "Units";

    return t(
      value,
      unitTranslations[value] || value
    );
  };

  const statusTranslations = {
    "In Stock": t("In Stock", "स्टॉक में उपलब्ध"),
    "Low Stock": t("Low Stock", "कम स्टॉक"),
    "Out of Stock": t("Out of Stock", "स्टॉक में नहीं"),
    Expired: t("Expired", "समय सीमा समाप्त"),
  };

  const translateStatus = (status) => {
    return statusTranslations[status] || status;
  };

  const storeName = t(
    store.name || "Riya Medical Store",

    store.nameHindi ||
      (!store.name || store.name === "Riya Medical Store"
        ? "रिया मेडिकल स्टोर"
        : store.name)
  );

  const ownerName = t(
    store.ownerName || "Owner",

    store.ownerNameHindi ||
      (!store.ownerName
        ? "मालिक"
        : store.ownerName === "Demo Owner"
        ? "डेमो संचालक"
        : store.ownerName)
  );

  // ================= PAGE NAVIGATION =================

  const changePage = (page) => {
    setActivePage(page);
    setSidebarOpen(false);
    window.scrollTo(0, 0);
  };

  const pageTitle = menuItems.find(
    (item) => item.id === activePage
  )?.label;

  // ================= DATE =================

  const today = new Date();

  const currentDate = today.toLocaleDateString(
    isHindi ? "hi-IN" : "en-IN",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  const dateString = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(
    today.getDate()
  ).padStart(2, "0")}`;

  // ================= MEDICINE STATUS =================

  const getStatus = (item) => {
    if (item.expiryDate && item.expiryDate < dateString) {
      return "Expired";
    }

    if (Number(item.quantity) <= 0) {
      return "Out of Stock";
    }

    if (Number(item.quantity) <= 10) {
      return "Low Stock";
    }

    return "In Stock";
  };

  const inStock = medicines.filter(
    (item) => getStatus(item) === "In Stock"
  ).length;

  const lowStock = medicines.filter(
    (item) => getStatus(item) === "Low Stock"
  ).length;

  const outOfStock = medicines.filter(
    (item) => getStatus(item) === "Out of Stock"
  ).length;

  const expired = medicines.filter(
    (item) => getStatus(item) === "Expired"
  ).length;

  // ================= INVENTORY GRAPH DATA =================

  const inventoryData = [
    {
      id: "in",
      name: t("In Stock", "उपलब्ध स्टॉक"),
      value: inStock,
      color: "#059669",
    },
    {
      id: "low",
      name: t("Low Stock", "कम स्टॉक"),
      value: lowStock,
      color: "#f59e0b",
    },
    {
      id: "out",
      name: t("Out of Stock", "स्टॉक में नहीं"),
      value: outOfStock,
      color: "#f43f5e",
    },
    {
      id: "expired",
      name: t("Expired", "समय सीमा समाप्त"),
      value: expired,
      color: "#991b1b",
    },
  ];

  // ================= CATEGORY GRAPH DATA =================

  const categoryCount = new Map();

  medicines.forEach((item) => {
    const category = item.category || "Other";

    categoryCount.set(
      category,
      (categoryCount.get(category) || 0) + 1
    );
  });

  const categoryData = Array.from(
    categoryCount,
    ([category, count]) => ({
      id: category,
      category: translateCategory(category),
      count,
    })
  ).sort((a, b) => b.count - a.count);

  // ================= FILTER DATA =================

  const filteredData = monthlyData
    .slice(-Number(period))
    .map((item) => ({
      ...item,
      displayMonth: t(item.month, item.monthHindi),
    }));

  const totalRevenue = filteredData.reduce(
    (sum, item) => sum + item.revenue,
    0
  );

  const totalSales = filteredData.reduce(
    (sum, item) => sum + item.sales,
    0
  );

  const totalVisitors = filteredData.reduce(
    (sum, item) => sum + item.visitors,
    0
  );

  const totalInquiries = filteredData.reduce(
    (sum, item) => sum + item.inquiries,
    0
  );

  // ================= STATISTICS CARDS =================

  const stats = [
    {
      id: "revenue",
      title: t("Demo Revenue", "डेमो राजस्व"),
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      id: "sales",
      title: t("Medicine Sales", "दवाइयों की बिक्री"),
      value: totalSales.toLocaleString("en-IN"),
      icon: Pill,
      color: "bg-blue-50 text-blue-600",
    },
    {
      id: "visitors",
      title: t("Website Visitors", "वेबसाइट विजिटर"),
      value: totalVisitors.toLocaleString("en-IN"),
      icon: Eye,
      color: "bg-purple-50 text-purple-600",
    },
    {
      id: "inquiries",
      title: t("Customer Inquiries", "ग्राहकों की पूछताछ"),
      value: totalInquiries.toLocaleString("en-IN"),
      icon: Users,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  const inventoryStats = [
    {
      id: "total",
      title: t("Total Products", "कुल उत्पाद"),
      value: medicines.length,
      icon: Pill,
      color: "bg-blue-50 text-blue-600",
    },
    {
      id: "in",
      title: t("In Stock", "उपलब्ध स्टॉक"),
      value: inStock,
      icon: PackageCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      id: "low",
      title: t("Low Stock", "कम स्टॉक"),
      value: lowStock,
      icon: AlertTriangle,
      color: "bg-amber-50 text-amber-600",
    },
    {
      id: "out",
      title: t("Out of Stock", "स्टॉक में नहीं"),
      value: outOfStock,
      icon: PackageX,
      color: "bg-rose-50 text-rose-600",
    },
    {
      id: "expired",
      title: t("Expired", "समय सीमा समाप्त"),
      value: expired,
      icon: CalendarClock,
      color: "bg-red-50 text-red-600",
    },
  ];

  // ================= STOCK ALERTS =================

  const stockAlerts = medicines.filter(
    (item) => getStatus(item) !== "In Stock"
  );

  // ================= CSV DOWNLOAD =================

  const downloadReport = () => {
    const headers = t(
      "Month,Revenue,Sales,Visitors,Inquiries",
      "महीना,राजस्व,बिक्री,विजिटर,पूछताछ"
    );

    const rows = filteredData.map((item) =>
      [
        item.displayMonth,
        item.revenue,
        item.sales,
        item.visitors,
        item.inquiries,
      ].join(",")
    );

    const csv = [headers, ...rows].join("\n");

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = t(
      "riya-medical-demo-report.csv",
      "riya-medical-hindi-report.csv"
    );

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const cardStyle =
    "bg-white border border-slate-200 rounded-2xl p-5 shadow-sm min-w-0";

  const tooltipStyle = {
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* ================= MOBILE OVERLAY ================= */}

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      {/* ================= SIDEBAR ================= */}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50
        w-64 h-screen bg-slate-900 text-white
        flex flex-col shrink-0
        transition-transform duration-300
        ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >

        {/* Logo */}

        <div className="flex items-center justify-between p-5 border-b border-slate-800">

          <div className="flex items-center gap-3">

            <div className="w-11 h-11 shrink-0 rounded-xl bg-emerald-600 flex items-center justify-center">

              <Plus size={30} strokeWidth={3} />

            </div>

            <div>

              <h2 className="font-extrabold">
                {storeName}
              </h2>

              <p className="text-xs text-slate-400 mt-1">

                {t(
                  "Pharmacy Owner Panel",
                  "फार्मेसी मालिक पैनल"
                )}

              </p>

            </div>

          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400"
            aria-label={t(
              "Close sidebar",
              "साइडबार बंद करें"
            )}
          >
            <X size={22} />
          </button>

        </div>

        {/* Navigation */}

        <div className="flex-1 overflow-y-auto p-4">

          <p className="px-3 mb-4 text-[11px] font-bold tracking-widest text-slate-500">

            {t("WORKSPACE", "कार्य क्षेत्र")}

          </p>

          <nav className="space-y-2">

            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  onClick={() => changePage(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer
                  ${
                    activePage === item.id
                      ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >

                  <Icon size={20} />

                  {item.label}

                </button>
              );
            })}

          </nav>

          {/* Website Navigation */}

          <div className="mt-8 border-t border-slate-800 pt-6">

            <p className="px-3 mb-4 text-[11px] font-bold tracking-widest text-slate-500">

              {t("WEBSITE", "वेबसाइट")}

            </p>

            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            >

              <ExternalLink size={19} />

              {t(
                "View Customer Website",
                "ग्राहक वेबसाइट देखें"
              )}

            </button>

            <button
              onClick={toggleLanguage}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            >

              <Globe size={19} />

              {t(
                "Switch to Hindi",
                "Switch to English"
              )}

            </button>

          </div>

        </div>

        {/* Owner Profile */}

        <div className="p-4 border-t border-slate-800">

          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800">

            <div className="w-10 h-10 shrink-0 rounded-full bg-emerald-600 flex items-center justify-center font-bold">

              {ownerName.charAt(0).toUpperCase()}

            </div>

            <div className="min-w-0">

              <p className="text-sm font-bold truncate">

                {ownerName}

              </p>

              <p className="text-xs text-slate-400">

                {t("Demo Account", "डेमो अकाउंट")}

              </p>

            </div>

          </div>

          <button
            onClick={onLogout}
            className="mt-3 w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-500/10 cursor-pointer"
          >

            <LogOut size={19} />

            {t(
              "Exit Dashboard",
              "डैशबोर्ड से बाहर निकलें"
            )}

          </button>

        </div>

      </aside>

      {/* ================= MAIN CONTENT ================= */}

      <main className="flex-1 min-w-0">

        {/* ================= HEADER ================= */}

        <header className="sticky top-0 z-30 bg-white border-b border-slate-200">

          <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4">

            <div className="flex items-center gap-3">

              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-slate-100"
                aria-label={t(
                  "Open sidebar",
                  "साइडबार खोलें"
                )}
              >
                <Menu size={24} />
              </button>

              <div>

                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">

                  {pageTitle}

                </h1>

                <p className="hidden sm:block text-xs text-slate-500 mt-1">

                  {t(
                    "Pharmacy Management System",
                    "फार्मेसी प्रबंधन प्रणाली"
                  )}

                </p>

              </div>

            </div>

            <div className="flex items-center gap-2 sm:gap-4">

              <div className="hidden md:flex items-center gap-2 text-sm text-slate-500">

                <CalendarDays size={18} />

                {currentDate}

              </div>

              {/* Language Button */}

              <button
                onClick={toggleLanguage}
                aria-label={t(
                  "Switch to Hindi",
                  "Switch to English"
                )}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-emerald-50 text-sm font-semibold text-slate-700 cursor-pointer"
              >

                <Globe size={18} />

                <span className="hidden sm:inline">

                  {t("हिंदी", "English")}

                </span>

              </button>

              {/* Notification Button */}

              <button
                onClick={() => changePage("inventory")}
                className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-emerald-50"
                aria-label={t(
                  "View stock alerts",
                  "स्टॉक अलर्ट देखें"
                )}
              >

                <Bell size={21} />

                {stockAlerts.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center">

                    {stockAlerts.length}

                  </span>
                )}

              </button>

              <div className="w-10 h-10 shrink-0 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">

                {storeName.charAt(0).toUpperCase()}

              </div>

            </div>

          </div>

        </header>

        <div className="p-4 sm:p-6 lg:p-8">

          {/* ================= OVERVIEW / ANALYTICS ================= */}

          {(activePage === "overview" ||
            activePage === "analytics") && (

            <div className="space-y-6">

              {/* Welcome Banner */}

              {activePage === "overview" && (

                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-950 to-emerald-700 p-6 sm:p-9 text-white">

                  <div className="absolute -right-16 -top-20 w-72 h-72 rounded-full bg-white/5" />

                  <div className="absolute right-24 -bottom-32 w-80 h-80 rounded-full bg-white/5" />

                  <div className="relative">

                    <span className="text-xs font-bold tracking-widest uppercase text-emerald-300">

                      {storeName}

                    </span>

                    <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold">

                      {t(
                        `Welcome back, ${ownerName}!`,
                        `आपका स्वागत है, ${ownerName}!`
                      )}

                    </h2>

                    <p className="mt-3 text-sm text-emerald-100">

                      {t(
                        "Manage inventory, track expiry dates and monitor your pharmacy performance.",

                        "दवाइयों के स्टॉक का प्रबंधन करें, समाप्ति तिथियों पर नजर रखें और अपनी फार्मेसी के प्रदर्शन की निगरानी करें।"
                      )}

                    </p>

                    <button
                      onClick={() => changePage("inventory")}
                      className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-emerald-800 text-sm font-bold hover:bg-emerald-50 cursor-pointer"
                    >

                      <Plus size={19} />

                      {t(
                        "Manage Inventory",
                        "स्टॉक का प्रबंधन करें"
                      )}

                    </button>

                  </div>

                </div>
              )}

              {/* ================= INVENTORY STATISTICS ================= */}

              {activePage === "overview" && (

                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">

                  {inventoryStats.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.id}
                        className={cardStyle}
                      >

                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.color}`}>

                          <Icon size={23} />

                        </div>

                        <p className="mt-4 text-sm text-slate-500">

                          {item.title}

                        </p>

                        <h3 className="mt-2 text-3xl font-extrabold text-slate-900">

                          {item.value}

                        </h3>

                      </div>
                    );
                  })}

                </div>
              )}

              {/* ================= ANALYTICS HEADER ================= */}

              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">

                <div>

                  <h2 className="text-2xl font-extrabold text-slate-900">

                    {t(
                      "Business Performance",
                      "व्यवसाय का प्रदर्शन"
                    )}

                  </h2>

                  <p className="mt-1 text-sm text-slate-500">

                    {t(
                      "Revenue, sales and website analytics",
                      "राजस्व, बिक्री और वेबसाइट का विश्लेषण"
                    )}

                  </p>

                </div>

                <div className="flex flex-wrap items-center gap-3">

                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200">

                    <CalendarDays
                      size={18}
                      className="text-slate-500"
                    />

                    <select
                      value={period}
                      onChange={(e) => setPeriod(e.target.value)}
                      aria-label={t(
                        "Select report period",
                        "रिपोर्ट की अवधि चुनें"
                      )}
                      className="bg-transparent outline-none text-sm font-medium"
                    >

                      <option value="1">

                        {t(
                          "Last Month",
                          "पिछला महीना"
                        )}

                      </option>

                      <option value="3">

                        {t(
                          "Last 3 Months",
                          "पिछले 3 महीने"
                        )}

                      </option>

                      <option value="6">

                        {t(
                          "Last 6 Months",
                          "पिछले 6 महीने"
                        )}

                      </option>

                    </select>

                  </div>

                  <button
                    onClick={downloadReport}
                    className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
                  >

                    <Download size={18} />

                    {t(
                      "Export Report",
                      "रिपोर्ट डाउनलोड करें"
                    )}

                  </button>

                </div>

              </div>

              {/* Demo Notice */}

              <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">

                <Info
                  size={20}
                  className="text-amber-600 shrink-0"
                />

                <p className="text-xs text-amber-800">

                  {t(
                    "Revenue, sales, visitors and inquiries are demo data. Inventory statistics are calculated from your current medicine records.",

                    "राजस्व, बिक्री, विजिटर और पूछताछ का डेटा केवल डेमो के लिए है। स्टॉक के आंकड़े आपकी वर्तमान दवाइयों के रिकॉर्ड से निकाले गए हैं।"
                  )}

                </p>

              </div>

              {/* ================= BUSINESS STATISTICS ================= */}

              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">

                {stats.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.id}
                      className={cardStyle}
                    >

                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>

                        <Icon size={24} />

                      </div>

                      <p className="mt-4 text-sm text-slate-500">

                        {item.title}

                      </p>

                      <h3 className="mt-2 text-xl sm:text-3xl font-extrabold text-slate-900 break-words">

                        {item.value}

                      </h3>

                      <p className="mt-3 text-xs text-slate-400">

                        {t(
                          "Selected demo period",
                          "चुनी गई डेमो अवधि"
                        )}

                      </p>

                    </div>
                  );
                })}

              </div>

              {/* ================= REVENUE AND SALES GRAPHS ================= */}

              <div className="grid xl:grid-cols-2 gap-6">

                {/* Revenue Graph */}

                <div className={cardStyle}>

                  <h3 className="text-lg font-bold text-slate-900">

                    {t(
                      "Monthly Revenue",
                      "मासिक राजस्व"
                    )}

                  </h3>

                  <p className="mt-1 text-sm text-slate-500">

                    {t(
                      "Pharmacy revenue overview",
                      "फार्मेसी की आय का विवरण"
                    )}

                  </p>

                  <div className="h-[300px] mt-6">

                    <ResponsiveContainer width="100%" height="100%">

                      <AreaChart data={filteredData}>

                        <defs>

                          <linearGradient
                            id="ownerRevenue"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >

                            <stop
                              offset="5%"
                              stopColor="#059669"
                              stopOpacity={0.35}
                            />

                            <stop
                              offset="95%"
                              stopColor="#059669"
                              stopOpacity={0}
                            />

                          </linearGradient>

                        </defs>

                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#e2e8f0"
                        />

                        <XAxis
                          dataKey="displayMonth"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12 }}
                        />

                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tickFormatter={(value) =>
                            `₹${value / 1000}${t("k", " हजार")}`
                          }
                        />

                        <Tooltip
                          contentStyle={tooltipStyle}
                          formatter={(value) => [
                            `₹${Number(value).toLocaleString("en-IN")}`,
                            t("Revenue", "राजस्व"),
                          ]}
                        />

                        <Area
                          type="monotone"
                          dataKey="revenue"
                          name={t("Revenue", "राजस्व")}
                          stroke="#059669"
                          strokeWidth={3}
                          fill="url(#ownerRevenue)"
                          dot={{ r: 4 }}
                        />

                      </AreaChart>

                    </ResponsiveContainer>

                  </div>

                </div>

                {/* Sales Graph */}

                <div className={cardStyle}>

                  <h3 className="text-lg font-bold text-slate-900">

                    {t(
                      "Medicine Sales",
                      "दवाइयों की बिक्री"
                    )}

                  </h3>

                  <p className="mt-1 text-sm text-slate-500">

                    {t(
                      "Monthly medicine sales performance",
                      "दवाइयों की मासिक बिक्री का विवरण"
                    )}

                  </p>

                  <div className="h-[300px] mt-6">

                    <ResponsiveContainer width="100%" height="100%">

                      <BarChart data={filteredData}>

                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#e2e8f0"
                        />

                        <XAxis
                          dataKey="displayMonth"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12 }}
                        />

                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          allowDecimals={false}
                        />

                        <Tooltip
                          contentStyle={tooltipStyle}
                          cursor={{ fill: "#f1f5f9" }}
                        />

                        <Bar
                          dataKey="sales"
                          name={t(
                            "Medicine Sales",
                            "दवाइयों की बिक्री"
                          )}
                          fill="#059669"
                          radius={[8, 8, 0, 0]}
                          maxBarSize={45}
                        />

                      </BarChart>

                    </ResponsiveContainer>

                  </div>

                </div>

              </div>

              {/* ================= INVENTORY AND CATEGORY GRAPHS ================= */}

              <div className="grid xl:grid-cols-2 gap-6">

                {/* Inventory Donut Graph */}

                <div className={cardStyle}>

                  <h3 className="text-lg font-bold text-slate-900">

                    {t(
                      "Inventory Distribution",
                      "स्टॉक का वितरण"
                    )}

                  </h3>

                  <p className="mt-1 text-sm text-slate-500">

                    {t(
                      "Current medicine stock status",
                      "दवाइयों के स्टॉक की वर्तमान स्थिति"
                    )}

                  </p>

                  <div className="h-[300px] mt-5 relative">

                    {medicines.length > 0 ? (

                      <>

                        <ResponsiveContainer width="100%" height="100%">

                          <PieChart>

                            <Pie
                              data={inventoryData}
                              dataKey="value"
                              nameKey="name"
                              innerRadius="45%"
                              outerRadius="75%"
                              paddingAngle={3}
                              stroke="none"
                            >

                              {inventoryData.map((item) => (

                                <Cell
                                  key={item.id}
                                  fill={item.color}
                                />

                              ))}

                            </Pie>

                            <Tooltip
                              contentStyle={tooltipStyle}
                            />

                          </PieChart>

                        </ResponsiveContainer>

                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">

                          <h3 className="text-4xl font-extrabold text-slate-900">

                            {medicines.length}

                          </h3>

                          <p className="text-xs text-slate-500">

                            {t(
                              "Total Products",
                              "कुल उत्पाद"
                            )}

                          </p>

                        </div>

                      </>

                    ) : (

                      <div className="h-full flex items-center justify-center text-slate-400">

                        {t(
                          "No inventory records",
                          "कोई स्टॉक रिकॉर्ड उपलब्ध नहीं है"
                        )}

                      </div>

                    )}

                  </div>

                  <div className="grid grid-cols-2 gap-4">

                    {inventoryData.map((item) => (

                      <div
                        key={item.id}
                        className="flex items-center gap-2"
                      >

                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{
                            backgroundColor: item.color,
                          }}
                        />

                        <span className="text-xs text-slate-600 flex-1">

                          {item.name}

                        </span>

                        <span className="text-sm font-bold">

                          {item.value}

                        </span>

                      </div>

                    ))}

                  </div>

                </div>

                {/* Category Graph */}

                <div className={cardStyle}>

                  <h3 className="text-lg font-bold text-slate-900">

                    {t(
                      "Product Categories",
                      "उत्पादों की श्रेणियां"
                    )}

                  </h3>

                  <p className="mt-1 text-sm text-slate-500">

                    {t(
                      "Category-wise medicine distribution",
                      "श्रेणी के अनुसार दवाइयों का वितरण"
                    )}

                  </p>

                  <div
                    className="mt-6"
                    style={{
                      height: Math.max(
                        300,
                        categoryData.length * 35
                      ),
                    }}
                  >

                    {categoryData.length > 0 ? (

                      <ResponsiveContainer width="100%" height="100%">

                        <BarChart
                          data={categoryData}
                          layout="vertical"
                        >

                          <CartesianGrid
                            strokeDasharray="3 3"
                            horizontal={false}
                            stroke="#e2e8f0"
                          />

                          <XAxis
                            type="number"
                            allowDecimals={false}
                            axisLine={false}
                          />

                          <YAxis
                            dataKey="category"
                            type="category"
                            width={isHindi ? 140 : 110}
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 11 }}
                          />

                          <Tooltip
                            contentStyle={tooltipStyle}
                          />

                          <Bar
                            dataKey="count"
                            name={t(
                              "Products",
                              "उत्पाद"
                            )}
                            radius={[0, 6, 6, 0]}
                            maxBarSize={25}
                          >

                            {categoryData.map((item, index) => (

                              <Cell
                                key={item.id}
                                fill={colors[index % colors.length]}
                              />

                            ))}

                          </Bar>

                        </BarChart>

                      </ResponsiveContainer>

                    ) : (

                      <div className="h-full flex items-center justify-center text-slate-400">

                        {t(
                          "No category data",
                          "श्रेणी का कोई डेटा उपलब्ध नहीं है"
                        )}

                      </div>

                    )}

                  </div>

                </div>

              </div>

              {/* ================= WEBSITE GRAPH ================= */}

              <div className="grid xl:grid-cols-3 gap-6">

                <div className={`${cardStyle} xl:col-span-2`}>

                  <h3 className="text-lg font-bold text-slate-900">

                    {t(
                      "Website Performance",
                      "वेबसाइट का प्रदर्शन"
                    )}

                  </h3>

                  <p className="mt-1 text-sm text-slate-500">

                    {t(
                      "Website visitors and customer inquiries",
                      "वेबसाइट विजिटर और ग्राहकों की पूछताछ"
                    )}

                  </p>

                  <div className="h-[320px] mt-6">

                    <ResponsiveContainer width="100%" height="100%">

                      <LineChart data={filteredData}>

                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#e2e8f0"
                        />

                        <XAxis
                          dataKey="displayMonth"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12 }}
                        />

                        <YAxis
                          yAxisId="visitors"
                          axisLine={false}
                          tickLine={false}
                        />

                        <YAxis
                          yAxisId="inquiries"
                          orientation="right"
                          axisLine={false}
                          tickLine={false}
                        />

                        <Tooltip
                          contentStyle={tooltipStyle}
                        />

                        <Legend />

                        <Line
                          yAxisId="visitors"
                          type="monotone"
                          dataKey="visitors"
                          name={t(
                            "Visitors",
                            "विजिटर"
                          )}
                          stroke="#059669"
                          strokeWidth={3}
                          dot={{ r: 4 }}
                        />

                        <Line
                          yAxisId="inquiries"
                          type="monotone"
                          dataKey="inquiries"
                          name={t(
                            "Inquiries",
                            "पूछताछ"
                          )}
                          stroke="#8b5cf6"
                          strokeWidth={3}
                          dot={{ r: 4 }}
                        />

                      </LineChart>

                    </ResponsiveContainer>

                  </div>

                </div>

                {/* Top Selling Medicines */}

                <div className={cardStyle}>

                  <h3 className="text-lg font-bold text-slate-900">

                    {t(
                      "Top Selling Products",
                      "सबसे ज्यादा बिकने वाले उत्पाद"
                    )}

                  </h3>

                  <p className="mt-1 text-xs text-slate-500">

                    {t(
                      "Fixed demo sales ranking",
                      "डेमो बिक्री की रैंकिंग"
                    )}

                  </p>

                  <div className="mt-6 space-y-6">

                    {topProducts.map((item, index) => (

                      <div key={item.name}>

                        <div className="flex items-center gap-3 mb-3">

                          <div className="w-10 h-10 shrink-0 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">

                            <Pill size={20} />

                          </div>

                          <div className="flex-1 min-w-0">

                            <h4 className="text-sm font-semibold text-slate-900 truncate">

                              {index + 1}. {translateMedicine(item)}

                            </h4>

                            <p className="text-xs text-slate-500 mt-1">

                              {t(
                                "Units sold",
                                "बेची गई इकाइयां"
                              )}

                            </p>

                          </div>

                          <span className="text-sm font-bold">

                            {item.sales}

                          </span>

                        </div>

                        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">

                          <div
                            className="h-full bg-emerald-500 rounded-full"
                            style={{
                              width: `${(item.sales / 92) * 100}%`,
                            }}
                          />

                        </div>

                      </div>

                    ))}

                  </div>

                </div>

              </div>

              {/* ================= STOCK ALERTS ================= */}

              {activePage === "overview" && (

                <div className={cardStyle}>

                  <div className="flex items-center justify-between gap-3">

                    <div>

                      <h3 className="text-lg font-bold text-slate-900">

                        {t(
                          "Stock Alerts",
                          "स्टॉक अलर्ट"
                        )}

                      </h3>

                      <p className="mt-1 text-sm text-slate-500">

                        {t(
                          "Medicines requiring attention",
                          "जिन दवाइयों पर ध्यान देने की जरूरत है"
                        )}

                      </p>

                    </div>

                    <button
                      onClick={() => changePage("inventory")}
                      className="flex items-center gap-2 text-sm font-semibold text-emerald-600 cursor-pointer"
                    >

                      {t(
                        "View Inventory",
                        "स्टॉक देखें"
                      )}

                      <ArrowRight size={17} />

                    </button>

                  </div>

                  <div className="mt-5 divide-y divide-slate-100">

                    {stockAlerts.slice(0, 6).map((item) => (

                      <div
                        key={item.id}
                        className="flex items-center gap-3 py-4"
                      >

                        <div className="w-10 h-10 shrink-0 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">

                          <AlertTriangle size={20} />

                        </div>

                        <div className="flex-1 min-w-0">

                          <h4 className="text-sm font-bold text-slate-900 truncate">

                            {translateMedicine(item)}

                          </h4>

                          <p className="mt-1 text-xs text-slate-500">

                            {item.quantity} {translateUnit(item.unit)}

                          </p>

                        </div>

                        <span
                          className={`text-xs font-bold ${
                            getStatus(item) === "Low Stock"
                              ? "text-amber-600"
                              : "text-red-600"
                          }`}
                        >

                          {translateStatus(getStatus(item))}

                        </span>

                      </div>

                    ))}

                    {stockAlerts.length === 0 && (

                      <div className="py-10 text-center">

                        <PackageCheck
                          size={40}
                          className="mx-auto text-emerald-500"
                        />

                        <p className="mt-3 text-sm text-slate-500">

                          {t(
                            "No stock alerts",
                            "कोई स्टॉक अलर्ट नहीं है"
                          )}

                        </p>

                      </div>

                    )}

                  </div>

                </div>
              )}

              {/* ================= ANALYTICS TABLE ================= */}

              {activePage === "analytics" && (

                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">

                  <div className="p-5 border-b border-slate-200">

                    <h3 className="text-lg font-bold text-slate-900">

                      {t(
                        "Monthly Performance Report",
                        "मासिक प्रदर्शन रिपोर्ट"
                      )}

                    </h3>

                  </div>

                  <div className="overflow-x-auto">

                    <table className="w-full text-left whitespace-nowrap">

                      <thead className="bg-slate-50 text-xs uppercase text-slate-500">

                        <tr>

                          <th className="p-4">

                            {t("Month", "महीना")}

                          </th>

                          <th className="p-4">

                            {t("Revenue", "राजस्व")}

                          </th>

                          <th className="p-4">

                            {t("Sales", "बिक्री")}

                          </th>

                          <th className="p-4">

                            {t("Visitors", "विजिटर")}

                          </th>

                          <th className="p-4">

                            {t("Inquiries", "पूछताछ")}

                          </th>

                        </tr>

                      </thead>

                      <tbody className="divide-y divide-slate-100">

                        {filteredData.map((item) => (

                          <tr
                            key={item.month}
                            className="hover:bg-slate-50"
                          >

                            <td className="p-4 text-sm font-bold">

                              {item.displayMonth}

                            </td>

                            <td className="p-4 text-sm font-semibold text-emerald-600">

                              ₹{item.revenue.toLocaleString("en-IN")}

                            </td>

                            <td className="p-4 text-sm">

                              {item.sales}

                            </td>

                            <td className="p-4 text-sm">

                              {item.visitors}

                            </td>

                            <td className="p-4 text-sm">

                              {item.inquiries}

                            </td>

                          </tr>

                        ))}

                      </tbody>

                      <tfoot className="bg-emerald-50 text-emerald-800 font-bold text-sm">

                        <tr>

                          <td className="p-4">

                            {t("Total", "कुल")}

                          </td>

                          <td className="p-4">

                            ₹{totalRevenue.toLocaleString("en-IN")}

                          </td>

                          <td className="p-4">

                            {totalSales}

                          </td>

                          <td className="p-4">

                            {totalVisitors}

                          </td>

                          <td className="p-4">

                            {totalInquiries}

                          </td>

                        </tr>

                      </tfoot>

                    </table>

                  </div>

                </div>

              )}

            </div>

          )}

          {/* ================= INVENTORY PAGE ================= */}

          {activePage === "inventory" && (

            <MedicineStock
              medicines={medicines}
              isAdmin={true}
              onAdd={onAdd}
              onUpdate={onUpdate}
              onDelete={onDelete}
              onResetDemo={onResetDemo}
            />

          )}

          {/* ================= EXPIRY PAGE ================= */}

          {activePage === "expiry" && (

            <ExpiryAlerts
              medicines={medicines}
            />

          )}

          {/* ================= LICENCE PAGE ================= */}

          {activePage === "licence" && (

            <DrugLicence
              isAdmin={true}
            />

          )}

          {/* ================= STORE PROFILE ================= */}

          {activePage === "profile" && (

            <StoreProfile
              store={store}
              onSave={onUpdateStore}
            />

          )}

        </div>

        {/* ================= FOOTER ================= */}

        <footer className="px-6 py-5 border-t border-slate-200 text-center text-xs text-slate-500">

          © {new Date().getFullYear()}{" "}

          {storeName}.{" "}

          {t(
            "Pharmacy Owner Dashboard — Demo Version.",
            "फार्मेसी मालिक डैशबोर्ड — डेमो संस्करण।"
          )}

        </footer>

      </main>

    </div>
  );
}

// Language switch buttons added to the header and sidebar.
// Original inventory logic and demo graph values are preserved.
// Charts, tooltips, dates, categories and CSV reports are bilingual.
// Custom medicine and store names require Hindi fields for translation.
// Child components must implement useLanguage independently.
// Existing component import paths are preserved.
// Ensure components/Components folder casing matches your project.
// Not runtime-tested in your React project.
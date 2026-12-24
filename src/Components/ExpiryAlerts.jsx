


import { useState } from "react";

import {
  CalendarClock,
  CalendarX,
  AlertTriangle,
  IndianRupee,
  Search,
  Download,
  Pill,
  CheckCircle2,
  Clock,
  Info,
  X,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

import { useLanguage } from "../context/LanguageContext.jsx";

export default function ExpiryAlerts({
  medicines = [],
}) {
  // ================= LANGUAGE =================

  const { t, isHindi } = useLanguage();

  const locale = isHindi ? "hi-IN" : "en-IN";

  // ================= STATES =================

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("nearest");

  // ================= CATEGORY TRANSLATION =================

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

  const getCategory = (item) => {
    const category = item.category || "Other";

    return t(
      category,
      item.categoryHindi ||
        categoryTranslations[category] ||
        category
    );
  };

  const getUnit = (item) => {
    const unit = item.unit || "Units";

    return t(
      unit,
      item.unitHindi ||
        unitTranslations[unit] ||
        unit
    );
  };

  const getMedicineName = (item) => {
    return t(
      item.name || "",
      item.nameHindi || item.name || ""
    );
  };

  // ================= DAYS REMAINING =================

  const getDaysRemaining = (expiryDate) => {
    if (!expiryDate) return null;

    const today = new Date();

    const currentDate = Date.UTC(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );

    const expiry = new Date(
      `${expiryDate}T00:00:00Z`
    ).getTime();

    if (Number.isNaN(expiry)) return null;

    return Math.round(
      (expiry - currentDate) /
        (1000 * 60 * 60 * 24)
    );
  };

  // ================= EXPIRY STATUS =================

  const getStatus = (days) => {
    if (days === null) return "No Expiry Date";

    if (days < 0) return "Expired";

    if (days === 0) return "Expires Today";

    if (days <= 30) return "Expiring Soon";

    if (days <= 90) return "Upcoming Expiry";

    return "Safe";
  };

  // ================= STATUS TRANSLATION =================

  const statusTranslations = {
    Expired: "समय सीमा समाप्त",

    "Expires Today": "आज समाप्त होगी",

    "Expiring Soon": "जल्द समाप्त होगी",

    "Upcoming Expiry": "आगामी समाप्ति",

    Safe: "90 दिन से अधिक शेष",

    "No Expiry Date": "समाप्ति तिथि उपलब्ध नहीं",
  };

  const getTranslatedStatus = (status) => {
    return t(
      status === "Safe"
        ? "Over 90 Days Left"
        : status,
      statusTranslations[status] || status
    );
  };

  // ================= PREPARE MEDICINE DATA =================

  const expiryData = medicines.map((item) => {
    const days = getDaysRemaining(
      item.expiryDate
    );

    return {
      ...item,
      daysRemaining: days,
      expiryStatus: getStatus(days),
    };
  });

  // ================= STATISTICS =================

  const expiredMedicines = expiryData.filter(
    (item) =>
      item.daysRemaining !== null &&
      item.daysRemaining < 0
  );

  const expiringSoon = expiryData.filter(
    (item) =>
      item.daysRemaining !== null &&
      item.daysRemaining >= 0 &&
      item.daysRemaining <= 30
  );

  const upcomingExpiry = expiryData.filter(
    (item) =>
      item.daysRemaining !== null &&
      item.daysRemaining > 30 &&
      item.daysRemaining <= 90
  );

  const safeMedicines = expiryData.filter(
    (item) =>
      item.daysRemaining !== null &&
      item.daysRemaining > 90
  );

  const missingExpiry = expiryData.filter(
    (item) => item.daysRemaining === null
  );

  const expiredValue = expiredMedicines.reduce(
    (sum, item) =>
      sum +
      (Number(item.quantity) || 0) *
        (Number(item.price) || 0),
    0
  );

  // ================= SUMMARY CARDS =================

  const stats = [
    {
      id: "expired",

      title: t(
        "Expired Medicines",
        "समय सीमा समाप्त दवाइयां"
      ),

      value: expiredMedicines.length,

      icon: CalendarX,

      color: "bg-red-50 text-red-600",

      description: t(
        "Remove from sellable stock",
        "बिक्री योग्य स्टॉक से अलग करें"
      ),
    },

    {
      id: "soon",

      title: t(
        "Expiring in 30 Days",
        "30 दिनों में समाप्त होने वाली"
      ),

      value: expiringSoon.length,

      icon: AlertTriangle,

      color: "bg-amber-50 text-amber-600",

      description: t(
        "Requires immediate attention",
        "तुरंत ध्यान देने की आवश्यकता"
      ),
    },

    {
      id: "upcoming",

      title: t(
        "Expiring in 31–90 Days",
        "31–90 दिनों में समाप्त होने वाली"
      ),

      value: upcomingExpiry.length,

      icon: CalendarClock,

      color: "bg-blue-50 text-blue-600",

      description: t(
        "Monitor upcoming expiry",
        "आगामी समाप्ति तिथि पर नजर रखें"
      ),
    },

    {
      id: "value",

      title: t(
        "Expired Stock Value",
        "समाप्त स्टॉक का मूल्य"
      ),

      value: `₹${expiredValue.toLocaleString(
        locale
      )}`,

      icon: IndianRupee,

      color: "bg-purple-50 text-purple-600",

      description: t(
        "Estimated retail stock value",
        "अनुमानित खुदरा स्टॉक मूल्य"
      ),
    },
  ];

  // ================= GRAPH DATA =================

  const chartData = [
    {
      id: "expired",

      name: t("Expired", "समाप्त"),

      count: expiredMedicines.length,

      color: "#ef4444",
    },

    {
      id: "soon",

      name: t("0–30 Days", "0–30 दिन"),

      count: expiringSoon.length,

      color: "#f59e0b",
    },

    {
      id: "upcoming",

      name: t("31–90 Days", "31–90 दिन"),

      count: upcomingExpiry.length,

      color: "#3b82f6",
    },

    {
      id: "safe",

      name: t("90+ Days", "90+ दिन"),

      count: safeMedicines.length,

      color: "#059669",
    },

    {
      id: "unknown",

      name: t("Unknown", "अज्ञात"),

      count: missingExpiry.length,

      color: "#94a3b8",
    },
  ];

  // ================= SEARCH AND FILTER =================

  const filteredData = expiryData
    .filter((item) => {
      const searchText = search
        .toLowerCase()
        .trim();

      const matchesSearch = [
        item.name,
        item.nameHindi,
        item.batchNumber,
        item.category,
        item.categoryHindi,
        getCategory(item),
        categoryTranslations[item.category],
      ].some((value) =>
        String(value || "")
          .toLowerCase()
          .includes(searchText)
      );

      const days = item.daysRemaining;

      let matchesFilter = true;

      if (filter === "expired") {
        matchesFilter =
          days !== null && days < 0;
      }

      if (filter === "soon") {
        matchesFilter =
          days !== null &&
          days >= 0 &&
          days <= 30;
      }

      if (filter === "upcoming") {
        matchesFilter =
          days !== null &&
          days > 30 &&
          days <= 90;
      }

      if (filter === "safe") {
        matchesFilter =
          days !== null && days > 90;
      }

      if (filter === "unknown") {
        matchesFilter = days === null;
      }

      return matchesSearch && matchesFilter;
    })

    .sort((a, b) => {
      if (sort === "name") {
        return getMedicineName(a).localeCompare(
          getMedicineName(b),
          locale
        );
      }

      if (
        a.daysRemaining === null &&
        b.daysRemaining === null
      ) {
        return 0;
      }

      if (a.daysRemaining === null) return 1;

      if (b.daysRemaining === null) return -1;

      if (sort === "latest") {
        return (
          b.daysRemaining - a.daysRemaining
        );
      }

      return (
        a.daysRemaining - b.daysRemaining
      );
    });

  // ================= STATUS COLORS =================

  const statusColors = {
    Expired:
      "bg-red-50 text-red-700 border-red-200",

    "Expires Today":
      "bg-red-50 text-red-700 border-red-200",

    "Expiring Soon":
      "bg-amber-50 text-amber-700 border-amber-200",

    "Upcoming Expiry":
      "bg-blue-50 text-blue-700 border-blue-200",

    Safe:
      "bg-emerald-50 text-emerald-700 border-emerald-200",

    "No Expiry Date":
      "bg-slate-100 text-slate-600 border-slate-200",
  };

  // ================= FORMAT DATE =================

  const formatDate = (date) => {
    if (
      !date ||
      getDaysRemaining(date) === null
    ) {
      return t(
        "Not Available",
        "उपलब्ध नहीं"
      );
    }

    return new Date(
      `${date}T00:00:00Z`
    ).toLocaleDateString(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  // ================= FORMAT REMAINING DAYS =================

  const formatRemainingDays = (days) => {
    if (days === null) {
      return t("N/A", "उपलब्ध नहीं");
    }

    if (days < 0) {
      return t(
        `${Math.abs(days)} ${
          Math.abs(days) === 1 ? "day" : "days"
        } ago`,

        `${Math.abs(days)} दिन पहले`
      );
    }

    if (days === 0) {
      return t("Today", "आज");
    }

    return t(
      `${days} ${days === 1 ? "day" : "days"} left`,
      `${days} दिन शेष`
    );
  };

  // ================= DOWNLOAD CSV =================

  const downloadReport = () => {
    const escapeCSV = (value) => {
      let text = String(value ?? "");

      // Prevent spreadsheet formula injection

      if (
        typeof value !== "number" &&
        /^[\s]*[=+\-@\t\r\n]/.test(text)
      ) {
        text = "'" + text;
      }

      return `"${text.replace(/"/g, '""')}"`;
    };

    const headers = [
      t("Medicine", "दवाई का नाम"),

      t("Category", "श्रेणी"),

      t("Batch Number", "बैच नंबर"),

      t("Quantity", "मात्रा"),

      t("Unit", "इकाई"),

      t("Expiry Date", "समाप्ति तिथि"),

      t("Days Remaining", "शेष दिन"),

      t("Status", "स्थिति"),
    ];

    const rows = filteredData.map((item) => [
      getMedicineName(item),

      getCategory(item),

      item.batchNumber,

      item.quantity,

      getUnit(item),

      item.expiryDate,

      item.daysRemaining,

      getTranslatedStatus(item.expiryStatus),
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map(escapeCSV).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = isHindi
      ? "medicine-expiry-report-hindi.csv"
      : "medicine-expiry-report-english.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);
  };

  // ================= TABLE HEADINGS =================

  const tableHeadings = [
    t("Medicine", "दवाई का नाम"),

    t("Batch Number", "बैच नंबर"),

    t("Quantity", "मात्रा"),

    t("Expiry Date", "समाप्ति तिथि"),

    t("Remaining Days", "शेष दिन"),

    t("Status", "स्थिति"),
  ];

  return (
    <div className="space-y-6">

      {/* ================= HEADER ================= */}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

        <div className="flex items-start gap-4">

          <div className="w-14 h-14 shrink-0 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">

            <CalendarClock size={30} />

          </div>

          <div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">

              {t(
                "Expiry Management",
                "समाप्ति तिथि प्रबंधन"
              )}

            </h1>

            <p className="mt-2 text-sm text-slate-500">

              {t(
                "Track medicine expiry dates and reduce stock wastage.",
                "दवाइयों की समाप्ति तिथि पर नजर रखें और स्टॉक की बर्बादी कम करें।"
              )}

            </p>

          </div>

        </div>

        <button
          type="button"
          onClick={downloadReport}
          disabled={filteredData.length === 0}
          className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >

          <Download size={18} />

          {t(
            "Export Report",
            "रिपोर्ट डाउनलोड करें"
          )}

        </button>

      </div>

      {/* ================= EXPIRY WARNING ================= */}

      {expiredMedicines.length > 0 && (

        <div className="flex items-start gap-4 p-5 rounded-2xl bg-red-50 border border-red-200">

          <AlertTriangle
            size={25}
            className="text-red-600 shrink-0"
          />

          <div className="flex-1">

            <h3 className="font-bold text-red-800">

              {t(
                "Expired Medicines Detected",
                "समय सीमा समाप्त दवाइयां मिलीं"
              )}

            </h3>

            <p className="mt-1 text-sm text-red-700">

              {t(
                `${expiredMedicines.length} inventory records have expired. Check and separate any remaining expired stock from sellable inventory.`,

                `${expiredMedicines.length} स्टॉक रिकॉर्ड की समय सीमा समाप्त हो चुकी है। बची हुई एक्सपायर दवाइयों को बिक्री योग्य स्टॉक से अलग करें।`
              )}

            </p>

          </div>

          <button
            type="button"
            onClick={() => {
              setFilter("expired");
              setSearch("");
            }}
            className="text-sm font-bold text-red-700 hover:underline cursor-pointer"
          >

            {t("View", "देखें")}

          </button>

        </div>

      )}

      {/* ================= STATISTICS CARDS ================= */}

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">

        {stats.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
            >

              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}
              >

                <Icon size={24} />

              </div>

              <p className="mt-4 text-sm text-slate-500">

                {item.title}

              </p>

              <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 break-words">

                {item.value}

              </h3>

              <p className="mt-3 text-xs text-slate-400">

                {item.description}

              </p>

            </div>

          );

        })}

      </div>

      {/* ================= EXPIRY GRAPH ================= */}

      <div className="grid xl:grid-cols-3 gap-6">

        <div className="xl:col-span-2 min-w-0 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">

          <h3 className="text-lg font-bold text-slate-900">

            {t(
              "Expiry Overview",
              "समाप्ति तिथि का अवलोकन"
            )}

          </h3>

          <p className="mt-1 text-sm text-slate-500">

            {t(
              "Medicine records grouped by expiry status",
              "समाप्ति स्थिति के अनुसार दवाइयों का विवरण"
            )}

          </p>

          <div className="h-[300px] mt-6">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <BarChart data={chartData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />

                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11 }}
                  interval={0}
                />

                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  cursor={{
                    fill: "#f1f5f9",
                  }}
                  contentStyle={{
                    borderRadius: "12px",
                    border:
                      "1px solid #e2e8f0",
                  }}
                />

                <Bar
                  dataKey="count"
                  name={t(
                    "Medicine Records",
                    "दवाइयों के रिकॉर्ड"
                  )}
                  radius={[8, 8, 0, 0]}
                  maxBarSize={50}
                >

                  {chartData.map((item) => (

                    <Cell
                      key={item.id}
                      fill={item.color}
                    />

                  ))}

                </Bar>

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* ================= INVENTORY HEALTH ================= */}

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">

          <h3 className="text-lg font-bold text-slate-900">

            {t(
              "Expiry Summary",
              "समाप्ति तिथि का सारांश"
            )}

          </h3>

          <p className="mt-1 text-sm text-slate-500">

            {t(
              "Current inventory expiry status",
              "वर्तमान स्टॉक की समाप्ति स्थिति"
            )}

          </p>

          <div className="mt-6 space-y-6">

            {chartData.map((item) => {

              const percentage = medicines.length
                ? Math.round(
                    (item.count /
                      medicines.length) *
                      100
                  )
                : 0;

              return (

                <div key={item.id}>

                  <div className="flex items-center justify-between mb-2">

                    <div className="flex items-center gap-2">

                      <span
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor:
                            item.color,
                        }}
                      />

                      <span className="text-sm text-slate-600">

                        {item.name}

                      </span>

                    </div>

                    <span className="text-sm font-bold">

                      {item.count} ({percentage}%)

                    </span>

                  </div>

                  <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">

                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${percentage}%`,

                        backgroundColor:
                          item.color,
                      }}
                    />

                  </div>

                </div>

              );

            })}

          </div>

        </div>

      </div>

      {/* ================= EXPIRY TABLE ================= */}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">

        <div className="p-5 border-b border-slate-200">

          <h3 className="text-lg font-bold text-slate-900">

            {t(
              "Medicine Expiry Records",
              "दवाइयों की समाप्ति का रिकॉर्ड"
            )}

          </h3>

          <p className="mt-1 text-sm text-slate-500">

            {t(
              "Search and monitor individual medicine batches.",
              "दवाइयों के अलग-अलग बैच खोजें और उनकी निगरानी करें।"
            )}

          </p>

          {/* ================= SEARCH AND FILTERS ================= */}

          <div className="mt-5 flex flex-col xl:flex-row gap-3">

            <div className="relative flex-1">

              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder={t(
                  "Search medicine, category or batch...",
                  "दवाई, श्रेणी या बैच खोजें..."
                )}
                className="w-full pl-12 pr-10 py-3 rounded-xl border border-slate-200 outline-none focus:border-emerald-500 text-sm"
              />

              {search && (

                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-label={t(
                    "Clear search",
                    "खोज हटाएं"
                  )}
                >

                  <X size={17} />

                </button>

              )}

            </div>

            {/* ================= FILTER ================= */}

            <select
              value={filter}
              onChange={(e) =>
                setFilter(e.target.value)
              }
              aria-label={t(
                "Filter medicines",
                "दवाइयां फ़िल्टर करें"
              )}
              className="px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm outline-none cursor-pointer"
            >

              <option value="all">

                {t(
                  "All Medicines",
                  "सभी दवाइयां"
                )}

              </option>

              <option value="expired">

                {t(
                  "Expired",
                  "समय सीमा समाप्त"
                )}

              </option>

              <option value="soon">

                {t(
                  "Expiring in 30 Days",
                  "30 दिनों में समाप्त होने वाली"
                )}

              </option>

              <option value="upcoming">

                {t(
                  "Expiring in 31–90 Days",
                  "31–90 दिनों में समाप्त होने वाली"
                )}

              </option>

              <option value="safe">

                {t(
                  "Over 90 Days Left",
                  "90 दिन से अधिक शेष"
                )}

              </option>

              <option value="unknown">

                {t(
                  "No Expiry Date",
                  "समाप्ति तिथि उपलब्ध नहीं"
                )}

              </option>

            </select>

            {/* ================= SORT ================= */}

            <select
              value={sort}
              onChange={(e) =>
                setSort(e.target.value)
              }
              aria-label={t(
                "Sort medicines",
                "दवाइयों का क्रम चुनें"
              )}
              className="px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm outline-none cursor-pointer"
            >

              <option value="nearest">

                {t(
                  "Earliest Expiry",
                  "सबसे नजदीकी समाप्ति तिथि"
                )}

              </option>

              <option value="latest">

                {t(
                  "Latest Expiry",
                  "सबसे बाद की समाप्ति तिथि"
                )}

              </option>

              <option value="name">

                {t(
                  "Name A-Z",
                  "नाम के अनुसार"
                )}

              </option>

            </select>

          </div>

        </div>

        {/* ================= TABLE ================= */}

        <div className="overflow-x-auto">

          <table className="w-full text-left whitespace-nowrap">

            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">

              <tr>

                {tableHeadings.map(
                  (heading, index) => (

                    <th
                      key={index}
                      className="p-4"
                    >

                      {heading}

                    </th>

                  )
                )}

              </tr>

            </thead>

            <tbody className="divide-y divide-slate-100">

              {filteredData.map((item) => (

                <tr
                  key={item.id}
                  className="hover:bg-slate-50 transition-colors"
                >

                  {/* ================= MEDICINE NAME ================= */}

                  <td className="p-4">

                    <div className="flex items-center gap-3">

                      <div className="w-10 h-10 shrink-0 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">

                        <Pill size={20} />

                      </div>

                      <div>

                        <h4 className="text-sm font-bold text-slate-900">

                          {getMedicineName(item)}

                        </h4>

                        <p className="mt-1 text-xs text-slate-500">

                          {getCategory(item)}

                        </p>

                      </div>

                    </div>

                  </td>

                  {/* ================= BATCH ================= */}

                  <td className="p-4 text-sm text-slate-600">

                    {item.batchNumber ||
                      t("N/A", "उपलब्ध नहीं")}

                  </td>

                  {/* ================= QUANTITY ================= */}

                  <td className="p-4 text-sm font-semibold text-slate-700">

                    {item.quantity}{" "}

                    {getUnit(item)}

                  </td>

                  {/* ================= EXPIRY DATE ================= */}

                  <td className="p-4 text-sm text-slate-600">

                    {formatDate(
                      item.expiryDate
                    )}

                  </td>

                  {/* ================= DAYS REMAINING ================= */}

                  <td className="p-4">

                    <div
                      className={`flex items-center gap-2 text-sm font-semibold ${
                        item.daysRemaining ===
                        null
                          ? "text-slate-400"
                          : item.daysRemaining < 0
                          ? "text-red-600"
                          : item.daysRemaining <= 30
                          ? "text-amber-600"
                          : "text-emerald-600"
                      }`}
                    >

                      <Clock size={15} />

                      {formatRemainingDays(
                        item.daysRemaining
                      )}

                    </div>

                  </td>

                  {/* ================= STATUS ================= */}

                  <td className="p-4">

                    <span
                      className={`inline-flex px-3 py-1.5 rounded-full border text-xs font-semibold ${
                        statusColors[
                          item.expiryStatus
                        ]
                      }`}
                    >

                      {getTranslatedStatus(
                        item.expiryStatus
                      )}

                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          {/* ================= EMPTY STATE ================= */}

          {filteredData.length === 0 && (

            <div className="py-16 text-center">

              <CheckCircle2
                size={45}
                className="mx-auto text-emerald-500"
              />

              <h3 className="mt-4 font-bold text-slate-900">

                {t(
                  "No Matching Records",
                  "कोई रिकॉर्ड नहीं मिला"
                )}

              </h3>

              <p className="mt-2 text-sm text-slate-500">

                {t(
                  "Try changing your search or expiry filter.",
                  "खोज या समाप्ति फ़िल्टर बदलकर देखें।"
                )}

              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setFilter("all");
                }}
                className="mt-4 text-sm font-semibold text-emerald-600 hover:underline cursor-pointer"
              >

                {t(
                  "Clear Filters",
                  "फ़िल्टर हटाएं"
                )}

              </button>

            </div>

          )}

        </div>

        {/* ================= TABLE FOOTER ================= */}

        <div className="px-5 py-4 border-t border-slate-200 bg-slate-50">

          <p className="text-sm text-slate-500">

            {t(
              `Showing ${filteredData.length} of ${medicines.length} records`,

              `${medicines.length} में से ${filteredData.length} रिकॉर्ड दिखाए जा रहे हैं`
            )}

          </p>

        </div>

      </div>

      {/* ================= INFORMATION ================= */}

      <div className="flex items-start gap-3 p-4 rounded-xl bg-blue-50 border border-blue-200">

        <Info
          size={20}
          className="text-blue-600 shrink-0"
        />

        <div>

          <h4 className="text-sm font-bold text-blue-800">

            {t(
              "Expiry Management Information",
              "समाप्ति तिथि प्रबंधन की जानकारी"
            )}

          </h4>

          <p className="mt-1 text-xs leading-relaxed text-blue-700">

            {t(
              "Expiry status is calculated using the current date and recorded batch expiry date. Verify dates against the actual medicine packaging. Expired stock value is estimated using quantity multiplied by the recorded retail price.",

              "समाप्ति स्थिति की गणना वर्तमान तिथि और दर्ज बैच की समाप्ति तिथि के आधार पर की जाती है। दवाई की वास्तविक पैकेजिंग से समाप्ति तिथि की पुष्टि करें। समाप्त स्टॉक का अनुमानित मूल्य मात्रा और दर्ज खुदरा कीमत को गुणा करके निकाला जाता है।"
            )}

          </p>

        </div>

      </div>

    </div>
  );
}
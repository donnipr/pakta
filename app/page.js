"use client";

import { useState, useEffect, useCallback, useMemo } from "react";

// ── REGION DATA (18 KAPANEWON, 144 KALURAHAN) ────────────────
const REGION_DATA = {
  "Gedangsari": ["Ngalang", "Sampang", "Mertelu", "Hargomulyo", "Watugajah", "Serut", "Tegalrejo"],
  "Girisubo": ["Songbanyu", "Tileng", "Pucung", "Balong", "Jepitu", "Jerukwudel", "Karangawen", "Nglindur"],
  "Karangmojo": ["Ngawis", "Kelor", "Bejiharjo", "Bendungan", "Wiladeg", "Gedangrejo", "Karangmojo", "Ngipak", "Jatiayu"],
  "Ngawen": ["Sambirejo", "Kampung", "Beji", "Jurangjero", "Tancep", "Watusigar"],
  "Nglipar": ["Natah", "Kedungkeris", "Nglipar", "Pengkol", "Pilangrejo", "Katongan", "Kedungpoh"],
  "Paliyan": ["Mulusan", "Pampang", "Giring", "Karangduwet", "Karangasem", "Grogol", "Sodo"],
  "Panggang": ["Giriharjo", "Girikarto", "Girimulyo", "Girisekar", "Girisuko", "Giriwungu"],
  "Patuk": ["Putat", "Salam", "Semoyo", "Beji", "Bunder", "Nglanggeran", "Nglegi", "Ngoro-oro", "Patuk", "Pengkok", "Terbah"],
  "Playen": ["Banaran", "Bandung", "Gading", "Getas", "Dengok", "Logandeng", "Banyusoco", "Bleberan", "Ngawu", "Ngleri", "Ngunut", "Playen", "Plembutan"],
  "Ponjong": ["Sawahan", "Sumbergiri", "Tambakromo", "Umbulrejo", "Ponjong", "Genjahan", "Bedoyo", "Karangasem", "Kenteng", "Sidorejo", "Gombang"],
  "Purwosari": ["Giriasih", "Giricahyo", "Giripurwo", "Giritirto", "Girijati"],
  "Rongkop": ["Semugih", "Pucanganom", "Petir", "Pringombo", "Bohol", "Botodayaan", "Karangwuni", "Melikan"],
  "Saptosari": ["Monggol", "Kepek", "Krambilsawit", "Jetis", "Kanigoro", "Ngloro", "Planjan"],
  "Semanu": ["Pacarejo", "Semanu", "Dadapayu", "Ngeposari", "Candirejo"],
  "Semin": ["Rejosari", "Semin", "Sumberejo", "Pundungsari", "Candirejo", "Bendung", "Bulurejo", "Kalitekuk", "Karangsari", "Kemejing"],
  "Tanjungsari": ["Banjarejo", "Kemadang", "Kemiri", "Hargosari", "Ngestirejo"],
  "Tepus": ["Sumberwungu", "Sidoharjo", "Tepus", "Giripanggung", "Purwodadi"],
  "Wonosari": ["Mulo", "Selang", "Baleharjo", "Duwet", "Gari", "Karangrejek", "Karangtengah", "Kepek", "Wareng", "Wonosari", "Wunung", "Piyaman", "Pulutan", "Siraman"]
};

// ── SVG Icons ──────────────────────────────────────────────
const Icons = {
  Database:  () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>,
  Filter:    () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
  Layers:    () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
  Grid:      () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
  Search:    () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  X:         () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Refresh:   () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>,
  ChevronUp: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="18 15 12 9 6 15"/></svg>,
  ChevronDn: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="6 9 12 15 18 9"/></svg>,
  ChevronsL: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="11 17 6 12 11 7"/><polyline points="18 17 13 12 18 7"/></svg>,
  ChevronsR: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="13 17 18 12 13 7"/><polyline points="6 17 11 12 6 7"/></svg>,
  ChevronL:  () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>,
  ChevronR:  () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>,
  ArrowSort: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 5 5 12"/></svg>,
  EmptyBox:  () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
  AlertCirc: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  BarChart:  () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>,
  ExternalLink: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
  WhatsApp:  () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>,
  User:      () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  MapPin:    () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  FileText:  () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  Eye:       () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  Check:     () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  Circle:    () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/></svg>,
};

// ── Helper functions ──────────────────────────────────────
const isUrl = (str) => {
  if (typeof str !== "string") return false;
  const val = str.trim();
  return val.startsWith("http://") || val.startsWith("https://");
};

const formatWaLink = (num) => {
  if (!num) return "#";
  const cleaned = String(num).replace(/\D/g, "");
  const waNum = cleaned.startsWith("0") ? "62" + cleaned.slice(1) : cleaned;
  return `https://wa.me/${waNum}`;
};

// ── Skeleton Row ─────────────────────────────────────────
function SkeletonRow({ cols = 6 }) {
  return (
    <tr className="border-b border-slate-100">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-5 py-3.5">
          <div className="h-3.5 rounded-full shimmer" style={{ width: `${60 + (i * 17) % 40}%` }} />
        </td>
      ))}
    </tr>
  );
}

// ── Stat Card ────────────────────────────────────────────
function StatCard({ label, value, icon: Icon, accent }) {
  const styles = {
    indigo: { bg: "#eef2ff", iconBg: "#6366f1", iconColor: "#fff", border: "#e0e7ff" },
    emerald:{ bg: "#ecfdf5", iconBg: "#10b981", iconColor: "#fff", border: "#d1fae5" },
    amber:  { bg: "#fffbeb", iconBg: "#f59e0b", iconColor: "#fff", border: "#fde68a" },
    sky:    { bg: "#f0f9ff", iconBg: "#0ea5e9", iconColor: "#fff", border: "#bae6fd" },
  };
  const s = styles[accent] || styles.indigo;
  return (
    <div className="fade-up rounded-2xl p-5 flex items-center gap-4 border"
      style={{ background: s.bg, borderColor: s.border, boxShadow: "var(--shadow-sm)" }}>
      <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: s.iconBg, color: s.iconColor }}>
        <Icon />
      </div>
      <div>
        <p className="text-xs font-medium uppercase tracking-widest" style={{ color: "#94a3b8" }}>{label}</p>
        <p className="text-2xl font-bold mt-0.5" style={{ color: "#0f172a" }}>{value}</p>
      </div>
    </div>
  );
}

// ── Status Badge ─────────────────────────────────────────
function Badge({ text }) {
  const t = String(text).toLowerCase();
  let style = { bg: "#f1f5f9", color: "#475569", border: "#e2e8f0" };
  if (["aktif","selesai","approved","hadir","success","ya"].some(k => t.includes(k)))
    style = { bg: "#ecfdf5", color: "#059669", border: "#a7f3d0" };
  else if (["pending","proses","review","menunggu"].some(k => t.includes(k)))
    style = { bg: "#fffbeb", color: "#d97706", border: "#fcd34d" };
  else if (["ditolak","gagal","error","tidak","batal"].some(k => t.includes(k)))
    style = { bg: "#fef2f2", color: "#dc2626", border: "#fca5a5" };
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border"
      style={{ background: style.bg, color: style.color, borderColor: style.border }}>
      {text}
    </span>
  );
}

// ── Icon Button ───────────────────────────────────────────
function IconBtn({ onClick, disabled, children, title }) {
  return (
    <button onClick={onClick} disabled={disabled} title={title}
      className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500
        hover:bg-slate-50 hover:border-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      style={{ color: "#64748b" }}>
      {children}
    </button>
  );
}

// ── Main Dashboard ────────────────────────────────────────
export default function DashboardPage() {
  const [headers, setHeaders]             = useState([]);
  const [rows, setRows]                   = useState([]);
  const [total, setTotal]                 = useState(0);
  const [fetchedAt, setFetchedAt]         = useState(null);
  const [loading, setLoading]             = useState(true);
  const [error, setError]                 = useState(null);
  const [search, setSearch]               = useState("");
  const [page, setPage]                   = useState(1);
  const [sortCol, setSortCol]             = useState(null);
  const [sortAsc, setSortAsc]             = useState(true);
  const [selectedRow, setSelectedRow]     = useState(null);
  const [activeTab, setActiveTab]         = useState("data"); // "data" | "monitoring"

  // ── Filter states ──
  const [filterKapanewon, setFilterKapanewon] = useState("");
  const [filterKalurahan, setFilterKalurahan] = useState("");

  const PER_PAGE = 10;

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res  = await fetch("/api/data");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json.error) throw new Error(json.message || json.error);
      setHeaders(json.headers ?? []);
      setRows(json.rows ?? []);
      setTotal(json.total ?? 0);
      setFetchedAt(json.fetchedAt ?? null);
      setPage(1);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData();
  }, [fetchData]);

  const handleSort = (col) => {
    if (sortCol === col) setSortAsc(v => !v);
    else { setSortCol(col); setSortAsc(true); }
    setPage(1);
  };

  // ── Filter & Sort data ──
  const filtered = useMemo(() => {
    return rows
      .filter(row => {
        // 1. Kapanewon Filter
        if (filterKapanewon) {
          const rowKap = String(row['Kapanewon'] || '').toLowerCase().trim();
          if (rowKap !== filterKapanewon.toLowerCase().trim()) return false;
        }
        // 2. Kalurahan Filter
        if (filterKalurahan) {
          const rowKal = String(row['Kalurahan'] || '').toLowerCase().trim();
          if (rowKal !== filterKalurahan.toLowerCase().trim()) return false;
        }
        // 3. Search query
        if (search !== "") {
          return Object.values(row).some(v => String(v).toLowerCase().includes(search.toLowerCase()));
        }
        return true;
      })
      .sort((a, b) => {
        if (!sortCol) return 0;
        const cmp = String(a[sortCol] ?? "").localeCompare(String(b[sortCol] ?? ""), "id", { numeric: true });
        return sortAsc ? cmp : -cmp;
      });
  }, [rows, filterKapanewon, filterKalurahan, search, sortCol, sortAsc]);

  const totalPages  = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginated   = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const statusCols = headers.filter(h =>
    ["status","kondisi","keterangan","kategori"].some(k => h.toLowerCase().includes(k))
  );

  const tableHeaders = headers.filter(
    h => h !== "SPTJM DTSEN" && h !== "Surat Menjaga Kerahasian DTSEN"
  );

  const fmtDate = iso => iso
    ? new Date(iso).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })
    : "–";

  const pageNums = Array.from({ length: totalPages }, (_, i) => i + 1)
    .filter(p => p === 1 || p === totalPages || (p >= currentPage - 1 && p <= currentPage + 1))
    .reduce((acc, p, idx, arr) => {
      if (idx > 0 && p - arr[idx - 1] > 1) acc.push("…");
      acc.push(p);
      return acc;
    }, []);

  // ── Monitoring Logic ──
  // Menghitung status pengumpulan dari 144 Kalurahan resmi
  const submissionStatus = useMemo(() => {
    let collectedCount = 0;
    const details = {};

    Object.entries(REGION_DATA).forEach(([kapanewon, kalurahans]) => {
      details[kapanewon] = kalurahans.map(kalurahan => {
        // Cari apakah kalurahan & kapanewon ini ada di data Sheets
        const submittedData = rows.filter(row => 
          String(row['Kapanewon'] || '').toLowerCase().trim() === kapanewon.toLowerCase().trim() &&
          String(row['Kalurahan'] || '').toLowerCase().trim() === kalurahan.toLowerCase().trim()
        );
        const hasSubmitted = submittedData.length > 0;
        if (hasSubmitted) collectedCount++;
        return {
          name: kalurahan,
          submitted: hasSubmitted,
          submissions: submittedData
        };
      });
    });

    return {
      collected: collectedCount,
      total: 144,
      percent: ((collectedCount / 144) * 100).toFixed(1),
      details
    };
  }, [rows]);

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-base)" }}>

      {/* ── Navbar ── */}
      <header className="sticky top-0 z-30 border-b"
        style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)", borderColor: "var(--border)", boxShadow: "var(--shadow-sm)" }}>
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "#6366f1", color: "#fff" }}>
              <Icons.BarChart />
            </div>
            <div>
              <p className="text-sm font-semibold leading-none" style={{ color: "#0f172a" }}>Dashboard Pengumpulan Pakta Integritas DTSEN</p>
              <p className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>Dinsos PPPA Kab. Gunungkidul</p>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {fetchedAt && !loading && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs"
                style={{ background: "#f0fdf4", borderColor: "#bbf7d0", color: "#15803d" }}>
                <span className="live-dot" />
                {fmtDate(fetchedAt)}
              </div>
            )}
            <button onClick={fetchData} disabled={loading}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all"
              style={{
                background: loading ? "#a5b4fc" : "#6366f1",
                color: "#fff",
                cursor: loading ? "not-allowed" : "pointer",
                boxShadow: loading ? "none" : "0 1px 3px rgba(99,102,241,0.4)"
              }}>
              <span style={{ display: "inline-block", animation: loading ? "spin 0.8s linear infinite" : "none" }}>
                <Icons.Refresh />
              </span>
              Refresh
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

        {/* ── Error ── */}
        {error && (
          <div className="fade-up flex items-start gap-3 p-4 rounded-2xl border"
            style={{ background: "#fef2f2", borderColor: "#fca5a5" }}>
            <span style={{ color: "#dc2626", marginTop: 1 }}><Icons.AlertCirc /></span>
            <div>
              <p className="text-sm font-semibold" style={{ color: "#991b1b" }}>Gagal memuat data</p>
              <p className="text-xs mt-0.5" style={{ color: "#b91c1c" }}>{error}</p>
              <button onClick={fetchData} className="mt-2 text-xs underline" style={{ color: "#dc2626" }}>
                Coba lagi
              </button>
            </div>
          </div>
        )}

        {/* ── Stat Cards ── */}
        {!error && (
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-24 rounded-2xl shimmer border" style={{ borderColor: "var(--border)" }} />
              ))
            ) : (
              <>
                <StatCard label="Total Respon"     value={total.toLocaleString("id-ID")}                       icon={Icons.Database} accent="indigo" />
                <StatCard label="Kalurahan Kirim"  value={`${submissionStatus.collected} / ${submissionStatus.total}`} icon={Icons.Check}    accent="emerald" />
                <StatCard label="Belum Mengirim"   value={submissionStatus.total - submissionStatus.collected}        icon={Icons.Circle}   accent="amber" />
                <StatCard label="Progres Wilayah"  value={`${submissionStatus.percent}%`}                             icon={Icons.Grid}     accent="sky" />
              </>
            )}
          </section>
        )}

        {/* ── Tab Switcher ── */}
        <div className="flex border-b border-slate-200 scrollbar-none overflow-x-auto">
          <button onClick={() => setActiveTab("data")}
            className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap
              ${activeTab === "data" 
                ? "border-indigo-600 text-indigo-600" 
                : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              }`}>
            <Icons.Database /> List Data Pengiriman ({filtered.length})
          </button>
          <button onClick={() => setActiveTab("monitoring")}
            className={`px-5 py-3 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap
              ${activeTab === "monitoring" 
                ? "border-indigo-600 text-indigo-600" 
                : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              }`}>
            <Icons.Grid /> Monitoring Wilayah (144 Kalurahan)
          </button>
        </div>

        {/* ── TAB 1: LIST DATA PENGIRIMAN ── */}
        {activeTab === "data" && (
          <section className="rounded-2xl border overflow-hidden fade-up"
            style={{ background: "var(--bg-card)", borderColor: "var(--border)", boxShadow: "var(--shadow-md)" }}>

            {/* Toolbar Filters */}
            <div className="px-5 py-4 flex flex-col md:flex-row md:items-center gap-3 border-b"
              style={{ borderColor: "var(--border-light)" }}>
              
              <div className="flex-1 min-w-0">
                <h2 className="text-sm font-bold text-slate-800">Daftar Pengiriman Google Sheets</h2>
                {!loading && (
                  <p className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>
                    Menampilkan {paginated.length} dari {filtered.length} respon terfilter
                  </p>
                )}
              </div>

              {/* Filters & Search */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                {/* Select Kapanewon */}
                <select
                  value={filterKapanewon}
                  onChange={e => {
                    setFilterKapanewon(e.target.value);
                    setFilterKalurahan(""); // reset Kalurahan when Kapanewon changes
                    setPage(1);
                  }}
                  className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                >
                  <option value="">Semua Kapanewon</option>
                  {Object.keys(REGION_DATA).map(k => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>

                {/* Select Kalurahan */}
                <select
                  value={filterKalurahan}
                  onChange={e => {
                    setFilterKalurahan(e.target.value);
                    setPage(1);
                  }}
                  disabled={!filterKapanewon}
                  className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all disabled:opacity-50 disabled:bg-slate-50 disabled:cursor-not-allowed"
                >
                  <option value="">Semua Kalurahan</option>
                  {filterKapanewon && REGION_DATA[filterKapanewon].map(k => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>

                {/* Search Input */}
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none" style={{ color: "#94a3b8" }}>
                    <Icons.Search />
                  </span>
                  <input
                    id="search-input"
                    type="text"
                    placeholder="Cari data..."
                    value={search}
                    onChange={e => { setSearch(e.target.value); setPage(1); }}
                    className="w-full sm:w-48 pl-9 pr-8 py-2 text-xs rounded-xl border outline-none font-semibold transition-all"
                    style={{
                      borderColor: search ? "#6366f1" : "#e2e8f0",
                      boxShadow: search ? "0 0 0 3px rgba(99,102,241,0.12)" : "none",
                      background: "#f8fafc",
                      color: "#0f172a",
                    }}
                  />
                  {search && (
                    <button onClick={() => { setSearch(""); setPage(1); }}
                      className="absolute inset-y-0 right-2 flex items-center px-1" style={{ color: "#94a3b8" }}>
                      <Icons.X />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                    <th className="px-5 py-3 text-left w-12">
                      <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#94a3b8" }}>#</span>
                    </th>
                    {loading
                      ? Array.from({ length: 5 }).map((_, i) => (
                          <th key={i} className="px-5 py-3">
                            <div className="h-3 w-20 rounded-full shimmer" />
                          </th>
                        ))
                      : tableHeaders.map(h => (
                          <th key={h} onClick={() => handleSort(h)}
                            className="px-5 py-3 text-left cursor-pointer select-none group"
                            style={{ whiteSpace: "nowrap" }}>
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider transition-colors"
                              style={{ color: sortCol === h ? "#6366f1" : "#64748b" }}>
                              {h}
                              <span className="transition-transform" style={{ color: sortCol === h ? "#6366f1" : "#cbd5e1" }}>
                                {sortCol === h
                                  ? (sortAsc ? <Icons.ChevronUp /> : <Icons.ChevronDn />)
                                  : <Icons.ArrowSort />}
                              </span>
                            </span>
                          </th>
                        ))}
                    {!loading && (
                      <th className="px-5 py-3 text-left w-24">
                        <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#94a3b8" }}>Aksi</span>
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    Array.from({ length: PER_PAGE }).map((_, i) => <SkeletonRow key={i} cols={tableHeaders.length + 2} />)
                  ) : paginated.length === 0 ? (
                    <tr>
                      <td colSpan={tableHeaders.length + 2} className="py-20 text-center">
                        <div className="flex flex-col items-center gap-3" style={{ color: "#94a3b8" }}>
                          <Icons.EmptyBox />
                          <div>
                            <p className="font-medium text-sm">Tidak ada data pengiriman</p>
                            <p className="text-xs mt-0.5">Tidak ditemukan data pengiriman untuk filter yang dipilih</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    paginated.map((row, ri) => (
                      <tr key={ri} className="table-row-hover border-b fade-up"
                        style={{ borderColor: "#f8fafc", animationDelay: `${ri * 25}ms` }}>
                        <td className="px-5 py-3.5">
                          <span className="text-xs font-medium px-2 py-0.5 rounded-md"
                            style={{ background: "#f1f5f9", color: "#64748b" }}>
                            {(currentPage - 1) * PER_PAGE + ri + 1}
                          </span>
                        </td>
                        {tableHeaders.map(h => (
                          <td key={h} className="px-5 py-3.5" style={{ color: "#334155" }}>
                            {statusCols.includes(h) && row[h] ? (
                              <Badge text={row[h]} />
                            ) : isUrl(row[h]) ? (
                              <a href={row[h]} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50 border border-indigo-100 hover:bg-indigo-100 px-2.5 py-1 rounded-lg transition-all">
                                <Icons.FileText /> Buka File <Icons.ExternalLink />
                              </a>
                            ) : (
                              <span className="block max-w-xs truncate font-medium" title={row[h]}>
                                {row[h] || <span style={{ color: "#cbd5e1" }}>—</span>}
                              </span>
                            )}
                          </td>
                        ))}
                        <td className="px-5 py-3.5">
                          <button onClick={() => setSelectedRow(row)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg shadow-sm transition-all">
                            <Icons.Eye /> Detail
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {!loading && totalPages > 1 && (
              <div className="px-5 py-3.5 flex items-center justify-between gap-4 border-t"
                style={{ borderColor: "var(--border-light)", background: "#fafafa" }}>
                <p className="text-xs" style={{ color: "#94a3b8" }}>
                  Halaman <strong style={{ color: "#475569" }}>{currentPage}</strong> dari <strong style={{ color: "#475569" }}>{totalPages}</strong>
                </p>
                <div className="flex items-center gap-1.5">
                  <IconBtn onClick={() => setPage(1)} disabled={currentPage === 1} title="Halaman pertama">
                    <Icons.ChevronsL />
                  </IconBtn>
                  <IconBtn onClick={() => setPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} title="Sebelumnya">
                    <Icons.ChevronL />
                  </IconBtn>

                  {pageNums.map((p, i) =>
                    p === "…"
                      ? <span key={`e${i}`} className="px-1 text-xs" style={{ color: "#94a3b8" }}>…</span>
                      : (
                        <button key={p} onClick={() => setPage(p)}
                          className="w-8 h-8 rounded-lg text-xs font-medium border transition-all"
                          style={{
                            background:   p === currentPage ? "#6366f1" : "#fff",
                            color:        p === currentPage ? "#fff"    : "#475569",
                            borderColor:  p === currentPage ? "#6366f1" : "#e2e8f0",
                            boxShadow:    p === currentPage ? "0 1px 3px rgba(99,102,241,0.35)" : "none",
                          }}>
                          {p}
                        </button>
                      )
                  )}

                  <IconBtn onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} title="Berikutnya">
                    <Icons.ChevronR />
                  </IconBtn>
                  <IconBtn onClick={() => setPage(totalPages)} disabled={currentPage === totalPages} title="Halaman terakhir">
                    <Icons.ChevronsR />
                  </IconBtn>
                </div>
              </div>
            )}
          </section>
        )}

        {/* ── TAB 2: MONITORING WILAYAH (144 KALURAHAN) ── */}
        {activeTab === "monitoring" && (
          <section className="space-y-6 fade-up">
            
            {/* Toolbar Filter Monitoring */}
            <div className="bg-white rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
              style={{ borderColor: "var(--border)" }}>
              <div>
                <h3 className="text-sm font-bold text-slate-800">Status Laporan per Kapanewon & Kalurahan</h3>
                <p className="text-xs text-slate-400 mt-0.5">Memantau kepatuhan pengisian dokumen dari total 144 Kalurahan resmi</p>
              </div>
              <div>
                {/* Select Kapanewon to focus */}
                <select
                  value={filterKapanewon}
                  onChange={e => setFilterKapanewon(e.target.value)}
                  className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-700 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all w-full sm:w-56"
                >
                  <option value="">Semua Kapanewon ({Object.keys(REGION_DATA).length})</option>
                  {Object.keys(REGION_DATA).map(k => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Grid Kapanewon Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(submissionStatus.details)
                .filter(([kapanewon]) => !filterKapanewon || kapanewon.toLowerCase() === filterKapanewon.toLowerCase())
                .map(([kapanewon, kalurahans]) => {
                  const submittedCount = kalurahans.filter(k => k.submitted).length;
                  const totalCount = kalurahans.length;
                  const pct = ((submittedCount / totalCount) * 100).toFixed(0);

                  return (
                    <div key={kapanewon} className="bg-white rounded-2xl border overflow-hidden flex flex-col shadow-sm transition-all hover:shadow-md"
                      style={{ borderColor: "var(--border)" }}>
                      
                      {/* Card Header */}
                      <div className="p-4 border-b bg-slate-50/50 flex items-center justify-between"
                        style={{ borderColor: "var(--border-light)" }}>
                        <div>
                          <h4 className="font-bold text-slate-800 text-sm">{kapanewon}</h4>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Kapanewon</span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-bold text-slate-700">{submittedCount} / {totalCount}</span>
                          <p className="text-[10px] font-bold text-indigo-500 mt-0.5">{pct}% Selesai</p>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full bg-slate-100 h-1">
                        <div className="bg-indigo-600 h-1 transition-all duration-500" style={{ width: `${pct}%` }} />
                      </div>

                      {/* List Kalurahan */}
                      <div className="p-4 flex-1 space-y-2.5 max-h-[300px] overflow-y-auto">
                        {kalurahans.map(kalurahan => (
                          <div key={kalurahan.name} 
                            onClick={() => {
                              if (kalurahan.submitted) {
                                // Buka detail dari entri pertama jika sudah mengumpulkan
                                setSelectedRow(kalurahan.submissions[0]);
                              }
                            }}
                            className={`flex items-center justify-between p-2 rounded-xl border text-xs transition-all
                              ${kalurahan.submitted 
                                ? "bg-emerald-50/40 border-emerald-100 hover:bg-emerald-50 cursor-pointer" 
                                : "bg-slate-50/30 border-slate-100 opacity-70"
                              }`}
                          >
                            <span className={`font-semibold ${kalurahan.submitted ? "text-emerald-800" : "text-slate-600"}`}>
                              {kalurahan.name}
                            </span>
                            
                            {kalurahan.submitted ? (
                              <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                                <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                                  ✓
                                </span>
                                Sudah
                              </div>
                            ) : (
                              <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-400">
                                <span className="w-4 h-4 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center flex-shrink-0">
                                  –
                                </span>
                                Belum
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
            </div>
          </section>
        )}

        {/* Footer */}
        <p className="text-center text-xs pb-4" style={{ color: "#cbd5e1" }}>
          web developed by donnipr
        </p>
      </main>

      {/* ── Modal Detail ── */}
      {selectedRow && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-fade-in"
             onClick={() => setSelectedRow(null)}>
          <div className="bg-white rounded-2xl w-full max-w-lg border border-slate-200 shadow-2xl overflow-hidden fade-up"
               onClick={(e) => e.stopPropagation()}>
            
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
                <Icons.User /> Detail Pengumpul Data
              </h3>
              <button onClick={() => setSelectedRow(null)}
                className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                <Icons.X />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5">
              
              {/* Nama Pengumpul */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Nama Pengumpul</span>
                <p className="text-slate-800 text-lg font-bold leading-snug">
                  {selectedRow["Nama Pengumpul"] || <span className="text-slate-300 italic">Tidak ada nama</span>}
                </p>
              </div>

              {/* Kalurahan & Kapanewon Grid */}
              <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Kalurahan</span>
                  <div className="flex items-center gap-1.5 text-slate-700 text-sm font-semibold">
                    <span className="text-indigo-500"><Icons.MapPin /></span>
                    {selectedRow["Kalurahan"] || "—"}
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Kapanewon</span>
                  <div className="flex items-center gap-1.5 text-slate-700 text-sm font-semibold">
                    <span className="text-indigo-500"><Icons.MapPin /></span>
                    {selectedRow["Kapanewon"] || "—"}
                  </div>
                </div>
              </div>

              {/* No Whatsapp */}
              <div className="space-y-2 border-t border-slate-100 pt-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">No Whatsapp</span>
                <div className="flex items-center justify-between gap-3 bg-slate-50 border border-slate-100 p-3 rounded-xl">
                  <span className="text-slate-700 font-mono text-sm font-semibold">
                    {selectedRow["No Whatsapp"] || <span className="text-slate-300 italic font-sans">—</span>}
                  </span>
                  {selectedRow["No Whatsapp"] && (
                    <a href={formatWaLink(selectedRow["No Whatsapp"])} target="_blank" rel="noopener noreferrer"
                       className="inline-flex items-center gap-1.5 text-xs text-white bg-emerald-600 hover:bg-emerald-500 px-3.5 py-1.5 rounded-xl font-bold shadow-sm shadow-emerald-200 transition-all">
                      <Icons.WhatsApp /> Kirim Pesan WA
                    </a>
                  )}
                </div>
              </div>

              {/* Dokumen / File Link */}
              <div className="space-y-3 border-t border-slate-100 pt-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Berkas Dokumen</span>
                
                <div className="grid grid-cols-1 gap-2.5">
                  
                  {/* SPTJM DTSEN */}
                  <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/50">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="text-indigo-500 flex-shrink-0"><Icons.FileText /></div>
                      <span className="text-xs font-bold text-slate-700 truncate">SPTJM DTSEN</span>
                    </div>
                    {isUrl(selectedRow["SPTJM DTSEN"]) ? (
                      <a href={selectedRow["SPTJM DTSEN"]} target="_blank" rel="noopener noreferrer"
                         className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-white bg-white hover:bg-indigo-600 border border-slate-200 hover:border-indigo-600 px-3 py-1.5 rounded-lg shadow-sm transition-all">
                        Buka File <Icons.ExternalLink />
                      </a>
                    ) : (
                      <span className="text-xs text-slate-400 italic">Tidak ada berkas</span>
                    )}
                  </div>

                  {/* Surat Menjaga Kerahasian DTSEN */}
                  <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/50">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="text-indigo-500 flex-shrink-0"><Icons.FileText /></div>
                      <span className="text-xs font-bold text-slate-700 truncate">Surat Menjaga Kerahasian DTSEN</span>
                    </div>
                    {isUrl(selectedRow["Surat Menjaga Kerahasian DTSEN"]) ? (
                      <a href={selectedRow["Surat Menjaga Kerahasian DTSEN"]} target="_blank" rel="noopener noreferrer"
                         className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-white bg-white hover:bg-indigo-600 border border-slate-200 hover:border-indigo-600 px-3 py-1.5 rounded-lg shadow-sm transition-all">
                        Buka File <Icons.ExternalLink />
                      </a>
                    ) : (
                      <span className="text-xs text-slate-400 italic">Tidak ada berkas</span>
                    )}
                  </div>

                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-100 flex justify-between items-center">
              <span className="text-[10px] text-slate-400 font-medium">Timestamp: {selectedRow["Timestamp"] || "—"}</span>
              <button onClick={() => setSelectedRow(null)}
                      className="px-4 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl shadow-sm transition-all">
                Tutup
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Styles */}
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fadeIn 0.2s ease-out forwards; }
      `}</style>
    </div>
  );
}

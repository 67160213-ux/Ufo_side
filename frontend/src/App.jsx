import React, { useEffect, useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
  ErrorBar,
} from 'recharts';
import {
  Sparkles,
  Calendar as CalendarIcon,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  Radar,
  Clock,
  Eye,
  Star,
  ChevronLeft,
  ChevronRight,
  Info,
  ArrowUpDown,
  Telescope,
  CloudMoon,
  X,
  CheckCircle2,
  Flame,
} from 'lucide-react';
import {
  FORECAST_2026_DATA,
  SHAPE_META,
  THAI_WEEKDAYS_SHORT,
} from './data/forecast2026';
import { UfoShapeIcon } from './components/UfoShapeIcon';
import { AstroCatSvg, FloatingAstroCat } from './components/AstroCatMascot';

// ป้ายกำกับสีตามระดับความคึกคักรายเดือน
const ACTIVITY_STYLES = {
  peak: {
    pillBg: 'bg-[#FFE4E6] text-[#BE123C] border-[#FDA4AF]',
    barColor: 'from-[#FB7185] via-[#F472B6] to-[#A78BFA]',
    cardTint: 'from-[#FFF5F7] to-[#FFFFFF]',
  },
  high: {
    pillBg: 'bg-[#EDE9FE] text-[#5B21B6] border-[#C4B5FD]',
    barColor: 'from-[#8B5CF6] to-[#EC4899]',
    cardTint: 'from-[#F8F6FF] to-[#FFFFFF]',
  },
  'moderate-high': {
    pillBg: 'bg-[#E0F2FE] text-[#0369A1] border-[#7DD3FC]',
    barColor: 'from-[#38BDF8] to-[#818CF8]',
    cardTint: 'from-[#F4FAFF] to-[#FFFFFF]',
  },
  moderate: {
    pillBg: 'bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]',
    barColor: 'from-[#FBBF24] to-[#FB923C]',
    cardTint: 'from-[#FFFDF4] to-[#FFFFFF]',
  },
  calm: {
    pillBg: 'bg-[#D1FAE5] text-[#047857] border-[#6EE7B7]',
    barColor: 'from-[#34D399] to-[#60A5FA]',
    cardTint: 'from-[#F3FDF9] to-[#FFFFFF]',
  },
};

// สีของระดับโอกาสพบรายวันในปฏิทิน Heatmap
const RISK_META = {
  HIGH: {
    labelThai: 'โอกาสพบสูง',
    shortThai: 'สูง',
    cellClass:
      'bg-[#FEE2E2] hover:bg-[#FFE4E6] border-[#FF6B6B] text-[#991B1B] animate-high-pulse',
    badgeClass: 'bg-[#FF6B6B] text-white',
    softBadge: 'bg-[#FFE4E6] text-[#BE123C] border border-[#FDA4AF]',
    dotColor: '#FF6B6B',
  },
  MEDIUM: {
    labelThai: 'โอกาสพบปานกลาง',
    shortThai: 'ปานกลาง',
    cellClass:
      'bg-[#FFEDD5] hover:bg-[#FED7AA]/80 border-[#FFA94D] text-[#9A3412]',
    badgeClass: 'bg-[#FFA94D] text-[#1E1B4B]',
    softBadge: 'bg-[#FFEDD5] text-[#C2410C] border border-[#FDBA74]',
    dotColor: '#FFA94D',
  },
  LOW: {
    labelThai: 'โอกาสพบต่ำ',
    shortThai: 'ต่ำ',
    cellClass:
      'bg-[#DCFCE7] hover:bg-[#D1FAE5] border-[#51CF66] text-[#166534]',
    badgeClass: 'bg-[#51CF66] text-white',
    softBadge: 'bg-[#D1FAE5] text-[#047857] border border-[#6EE7B7]',
    dotColor: '#51CF66',
  },
};

// Tooltip กำหนดเองสำหรับกราฟ Feature Importance
function CustomFactorTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;
  return (
    <div className="max-w-xs bg-white/95 backdrop-blur-md border-2 border-[#C4B5FD] rounded-2xl p-3.5 shadow-kawaii-hover text-[#1E1B4B]">
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="font-bold text-sm">{item.label}</span>
        <span
          className="text-xs font-extrabold px-2 py-0.5 rounded-full text-white"
          style={{ backgroundColor: item.color }}
        >
          {item.weight}%
        </span>
      </div>
      <p className="text-xs text-[#1E1B4B]/80 leading-relaxed">{item.tooltip}</p>
    </div>
  );
}

// Tooltip กำหนดเองสำหรับกราฟแท่งภาพรวมทั้งปี 2026
function CustomYearlyTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const data = payload[0].payload;
  const topShape = data.topShapes[0];
  return (
    <div className="bg-white/95 backdrop-blur-md border-2 border-[#C4B5FD] rounded-2xl p-3.5 shadow-kawaii-hover text-[#1E1B4B] min-w-[220px]">
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-bold text-sm">{data.nameThai} 2026</span>
        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#EDE9FE] text-[#5B21B6]">
          {data.activityLevel}
        </span>
      </div>
      <div className="space-y-1 text-xs">
        <div className="flex justify-between">
          <span className="text-[#1E1B4B]/70">จำนวนคาดการณ์:</span>
          <span className="font-extrabold text-[#6D28D9]">
            {data.predictedSightings.toLocaleString()} ครั้ง
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#1E1B4B]/70">ความคลาดเคลื่อน (95%):</span>
          <span className="font-semibold">
            ±{data.margin} ({data.ciLow}–{data.ciHigh})
          </span>
        </div>
        <div className="flex justify-between items-center pt-1 border-t border-[#EDE9FE]">
          <span className="text-[#1E1B4B]/70">รูปร่างอันดับ 1:</span>
          <span className="font-bold text-[#EC4899]">
            {topShape.nameThai} ({topShape.prob}%)
          </span>
        </div>
      </div>
      <p className="mt-2 text-[11px] text-[#6D28D9] font-medium">
        คลิกแท่งกราฟเพื่อสลับดูเดือนนี้ 🐾
      </p>
    </div>
  );
}

export default function App() {
  // ค่าเริ่มต้น: เดือนกรกฎาคม (เดือนพีคที่สุดของปี 2026) เพื่อโชว์ความสดใสทันทีที่เปิดหน้า
  const [selectedMonth, setSelectedMonth] = useState(7);
  const [selectedDay, setSelectedDay] = useState(null);
  const [dayModalOpen, setDayModalOpen] = useState(false);
  const [activeFactorKey, setActiveFactorKey] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'month', direction: 'asc' });
  const [catCustomNotice, setCatCustomNotice] = useState('');

  const monthData = useMemo(
    () => FORECAST_2026_DATA.find((m) => m.month === selectedMonth) || FORECAST_2026_DATA[6],
    [selectedMonth]
  );

  // ตั้งค่าวันที่เริ่มต้นที่ไฮไลต์ในการ์ดเล็ก (โดยไม่เด้ง Modal ทับหน้าจอตอนโหลดครั้งแรก)
  useEffect(() => {
    const firstWatch = monthData.watchlist[0] || monthData.days[0];
    setSelectedDay(firstWatch);
    setActiveFactorKey(monthData.factors[0]?.key || null);
  }, [monthData]);

  // ปิด Modal ด้วยปุ่ม Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDayModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const totalYearSightings = useMemo(
    () => FORECAST_2026_DATA.reduce((sum, m) => sum + m.predictedSightings, 0),
    []
  );

  const sortedTableData = useMemo(() => {
    const arr = [...FORECAST_2026_DATA];
    arr.sort((a, b) => {
      let valA = a[sortConfig.key];
      let valB = b[sortConfig.key];
      if (sortConfig.key === 'topShape') {
        valA = a.topShapes[0].prob;
        valB = b.topShapes[0].prob;
      }
      if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
      if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    return arr;
  }, [sortConfig]);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handleMonthChange = (newMonth, scrollTop = false) => {
    setSelectedMonth(newMonth);
    setDayModalOpen(false);
    setCatCustomNotice('');
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDayClick = (dayObj) => {
    setSelectedDay(dayObj);
    setDayModalOpen(true);
  };

  const activityStyle =
    ACTIVITY_STYLES[monthData.activityBadgeType] || ACTIVITY_STYLES.moderate;

  // คำนวณตำแหน่งแถบ Confidence Interval (เทียบสเกล 350 - 820 ครั้ง)
  const scaleMin = 350;
  const scaleMax = 820;
  const ciLeftPct = Math.max(
    4,
    Math.min(88, ((monthData.ciLow - scaleMin) / (scaleMax - scaleMin)) * 100)
  );
  const ciWidthPct = Math.max(
    8,
    Math.min(
      92 - ciLeftPct,
      ((monthData.ciHigh - monthData.ciLow) / (scaleMax - scaleMin)) * 100
    )
  );
  const pointPct = Math.max(
    6,
    Math.min(94, ((monthData.predictedSightings - scaleMin) / (scaleMax - scaleMin)) * 100)
  );

  const dailySumCheck = monthData.days.reduce((s, d) => s + d.predictedCount, 0);

  return (
    <div className="min-h-screen pb-28 text-[#1E1B4B]">
      {/* ═══════════════════════════════════════════════════════════════════
          1. HEADER & MONTHLY SELECTOR (แบนเนอร์อวกาศพาสเทล + ตัวเลือกเดือนปี 2026)
         ═══════════════════════════════════════════════════════════════════ */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#1E1B4B] via-[#2E1065] to-[#1E1B4B] text-white shadow-xl border-b-4 border-[#C4B5FD]/40">
        {/* แสงออโรราพาสเทลพื้นหลัง */}
        <div className="absolute -top-24 -left-20 w-80 h-80 rounded-full bg-[#A78BFA]/25 blur-3xl pointer-events-none" />
        <div className="absolute top-6 right-10 w-72 h-72 rounded-full bg-[#F472B6]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 left-1/3 w-96 h-60 rounded-full bg-[#6EE7B7]/15 blur-3xl pointer-events-none" />

        {/* ดวงดาวระยิบระยับ */}
        {[
          { top: '14%', left: '8%', delay: '0s', size: 'w-2 h-2' },
          { top: '26%', left: '22%', delay: '0.8s', size: 'w-1.5 h-1.5' },
          { top: '18%', left: '48%', delay: '1.5s', size: 'w-2.5 h-2.5' },
          { top: '32%', left: '72%', delay: '0.4s', size: 'w-2 h-2' },
          { top: '15%', left: '88%', delay: '1.2s', size: 'w-2.5 h-2.5' },
          { top: '65%', left: '14%', delay: '1.9s', size: 'w-1.5 h-1.5' },
          { top: '58%', left: '84%', delay: '0.6s', size: 'w-2 h-2' },
        ].map((star, idx) => (
          <span
            key={idx}
            style={{ top: star.top, left: star.left, animationDelay: star.delay }}
            className={`absolute ${star.size} rounded-full bg-[#FEF08A] animate-twinkle pointer-events-none`}
          />
        ))}

        {/* ยาน UFO จิ๋วบินผ่านแบนเนอร์ */}
        <div className="absolute top-3 left-0 pointer-events-none animate-ufo-fly z-10">
          <div className="relative flex flex-col items-center">
            <svg viewBox="0 0 64 42" className="w-12 h-8 drop-shadow-lg" fill="none">
              <path d="M20 20C20 12 25 7 32 7C39 7 44 12 44 20H20Z" fill="#A5F3FC" />
              <ellipse cx="32" cy="21" rx="24" ry="7.5" fill="#C4B5FD" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="20" cy="21" r="2.2" fill="#FEF08A" />
              <circle cx="32" cy="23" r="2.2" fill="#6EE7B7" />
              <circle cx="44" cy="21" r="2.2" fill="#F472B6" />
            </svg>
            <div className="w-6 h-5 bg-gradient-to-b from-[#6EE7B7]/45 to-transparent clip-path-beam rounded-b-full -mt-1" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-7 relative z-20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* ชื่อแดชบอร์ด */}
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-[#EDE9FE] text-xs font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#FDE047]" />
                <span>Kawaii Cosmic AI Analytics • พยากรณ์ดาราศาสตร์และสถิติ UFO ปี 2026</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight flex flex-wrap items-center gap-3">
                <span>🛸 แดชบอร์ดพยากรณ์การพบเห็น UFO ปี 2026</span>
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#EDE9FE]/90 max-w-2xl leading-relaxed">
                เจาะลึกแนวโน้มรายเดือน รูปร่างยานยอดฮิต ปัจจัยแวดล้อมของ AI และปฏิทินโอกาสพบรายวัน
                พร้อมผู้ช่วยนักส่องดาว <span className="font-bold text-[#6EE7B7]">“น้องเหมียวเอเลี่ยน”</span> 🐾
              </p>
            </div>

            {/* กล่องควบคุมเลือกเดือนแบบ Dropdown + ปุ่มเลื่อนซ้ายขวา */}
            <div className="bg-white/12 backdrop-blur-md border border-white/25 rounded-2xl p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 self-start lg:self-auto">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#EDE9FE] px-1">
                <CalendarIcon className="w-4 h-4 text-[#6EE7B7]" />
                <span>เลือกเดือนพยากรณ์:</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleMonthChange(selectedMonth === 1 ? 12 : selectedMonth - 1)}
                  title="เดือนก่อนหน้า"
                  className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <select
                  aria-label="เลือกเดือนในปี 2026"
                  value={selectedMonth}
                  onChange={(e) => handleMonthChange(Number(e.target.value))}
                  className="bg-white text-[#1E1B4B] font-bold text-sm rounded-xl px-4 py-2 pr-8 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#6EE7B7] cursor-pointer"
                >
                  {FORECAST_2026_DATA.map((m) => (
                    <option key={m.month} value={m.month}>
                      {String(m.month).padStart(2, '0')} — {m.nameThai} 2026 ({m.predictedSightings} ครั้ง)
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => handleMonthChange(selectedMonth === 12 ? 1 : selectedMonth + 1)}
                  title="เดือนถัดไป"
                  className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* แถบปุ่มเม็ดยา (Interactive Pill-Style Month Selector) ทั้ง 12 เดือน */}
          <div className="mt-6 pt-4 border-t border-white/15">
            <div className="flex items-center gap-2 overflow-x-auto pb-1.5 no-scrollbar">
              {FORECAST_2026_DATA.map((m) => {
                const isSelected = m.month === selectedMonth;
                const isPeak = m.activityBadgeType === 'peak';
                return (
                  <button
                    key={m.month}
                    type="button"
                    onClick={() => handleMonthChange(m.month)}
                    className={`group relative flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#EDE9FE] via-[#FFFFFF] to-[#D1FAE5] text-[#1E1B4B] shadow-glow scale-105'
                        : 'bg-white/10 text-[#EDE9FE] hover:bg-white/20'
                    }`}
                  >
                    <span>{m.shortThai}</span>
                    {isPeak && (
                      <span
                        title="เดือนพีคฤดูร้อน"
                        className={`w-2 h-2 rounded-full ${
                          isSelected ? 'bg-[#FB7185]' : 'bg-[#FDA4AF]'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════════════════
          เนื้อหาหลักของแดชบอร์ด
         ═══════════════════════════════════════════════════════════════════ */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-7 space-y-8">
        {/* แถบสรุปบริบทเดือนที่เลือก */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white/80 backdrop-blur-sm border border-[#EDE9FE] rounded-2xl px-5 py-3.5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#EDE9FE] text-[#5B21B6] font-extrabold text-base">
              {String(monthData.month).padStart(2, '0')}
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#1E1B4B]">
                สรุปพยากรณ์ประจำเดือน{monthData.nameThai} 2026
              </h2>
              <p className="text-xs text-[#1E1B4B]/70">
                ช่วงเวลาสังเกตการณ์ที่ดีที่สุดของเดือนนี้:{' '}
                <span className="font-bold text-[#6D28D9]">{monthData.peakHours}</span> • มีวันโอกาสพบสูง{' '}
                <span className="font-bold text-[#E11D48]">{monthData.highCount} วัน</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="px-3 py-1.5 rounded-full bg-[#D1FAE5] text-[#065F46] font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              ยอดรวมรายวันตรงกับรายเดือน ({dailySumCheck.toLocaleString()} ครั้ง)
            </span>
          </div>
        </div>

        {/* ═════════════════════════════════════════════════════════════════
            2. MONTHLY FORECAST SUMMARY (KPI 3 การ์ด)
           ═════════════════════════════════════════════════════════════════ */}
        <section aria-label="ตัวชี้วัดหลักรายเดือน" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* KPI 1: จำนวนครั้งที่คาดว่าจะพบ */}
          <div
            key={`kpi1-${monthData.month}`}
            className="bg-white rounded-2xl p-6 shadow-kawaii hover:shadow-kawaii-hover border border-[#EDE9FE] transition-all animate-pop-in relative overflow-hidden"
          >
            <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-[#EDE9FE]/60 pointer-events-none" />
            <div className="flex items-start justify-between relative z-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] mb-1">
                  จำนวนครั้งที่คาดว่าจะพบ
                </p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl sm:text-5xl font-black text-[#1E1B4B] font-display">
                    {monthData.predictedSightings.toLocaleString()}
                  </span>
                  <span className="text-base font-bold text-[#1E1B4B]/70">ครั้ง</span>
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-[#EDE9FE] text-[#5B21B6]">
                <Telescope className="w-6 h-6" />
              </div>
            </div>

            <div className="mt-4 pt-3.5 border-t border-[#F3F0FF] flex items-center justify-between gap-2 flex-wrap">
              <span
                className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                  monthData.momDiff >= 0
                    ? 'bg-[#FFE4E6] text-[#BE123C]'
                    : 'bg-[#D1FAE5] text-[#047857]'
                }`}
              >
                {monthData.momDiff >= 0 ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5" />
                )}
                {monthData.momDiff >= 0 ? '+' : ''}
                {monthData.momPct}% ({monthData.momDiff >= 0 ? '+' : ''}
                {monthData.momDiff} ครั้ง)
              </span>
              <span className="text-xs text-[#1E1B4B]/65 font-medium">
                {monthData.month === 1 ? 'เทียบ ธ.ค. ก่อนหน้า' : 'เทียบเดือนก่อนหน้า'} • เฉลี่ย{' '}
                {(monthData.predictedSightings / monthData.daysInMonth).toFixed(1)} ครั้ง/วัน
              </span>
            </div>
          </div>

          {/* KPI 2: ช่วงความคลาดเคลื่อน (95% Confidence Interval) */}
          <div
            key={`kpi2-${monthData.month}`}
            className="bg-white rounded-2xl p-6 shadow-kawaii hover:shadow-kawaii-hover border border-[#EDE9FE] transition-all animate-pop-in relative overflow-hidden"
          >
            <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-[#D1FAE5]/60 pointer-events-none" />
            <div className="flex items-start justify-between relative z-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#047857] mb-1">
                  ช่วงความคลาดเคลื่อน (95% CI)
                </p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl sm:text-4xl font-black text-[#1E1B4B] font-display">
                    ± {monthData.margin}
                  </span>
                  <span className="text-sm font-bold text-[#1E1B4B]/70">ครั้ง</span>
                </div>
                <p className="text-xs font-semibold text-[#047857] mt-1">
                  ช่วงคาดการณ์ {monthData.ciLow.toLocaleString()} – {monthData.ciHigh.toLocaleString()} ครั้ง
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-[#D1FAE5] text-[#047857]">
                <ShieldCheck className="w-6 h-6" />
              </div>
            </div>

            {/* แถบแสดงช่วงคาดการณ์ (Visual Range Bar) */}
            <div className="mt-4 pt-2">
              <div className="relative h-3.5 bg-[#F3F4F6] rounded-full overflow-hidden border border-[#E5E7EB]">
                <div
                  style={{ left: `${ciLeftPct}%`, width: `${ciWidthPct}%` }}
                  className="absolute top-0 bottom-0 bg-gradient-to-r from-[#6EE7B7] via-[#A78BFA] to-[#F472B6] rounded-full transition-all duration-500"
                />
                <div
                  style={{ left: `${pointPct}%` }}
                  title={`ค่ากลางพยากรณ์ ${monthData.predictedSightings} ครั้ง`}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#1E1B4B] border-2 border-white shadow"
                />
              </div>
              <div className="flex justify-between text-[11px] font-semibold text-[#1E1B4B]/65 mt-1.5">
                <span>ต่ำสุด: {monthData.ciLow} ครั้ง</span>
                <span className="text-[#5B21B6]">ความเชื่อมั่น 95%</span>
                <span>สูงสุด: {monthData.ciHigh} ครั้ง</span>
              </div>
            </div>
          </div>

          {/* KPI 3: ดัชนีความคึกคัก + มาสคอตจิ๋วตอบสนองข้อมูล */}
          <div
            key={`kpi3-${monthData.month}`}
            className={`bg-gradient-to-br ${activityStyle.cardTint} rounded-2xl p-6 shadow-kawaii hover:shadow-kawaii-hover border border-[#EDE9FE] transition-all animate-pop-in relative overflow-hidden`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#BE123C] mb-2">
                  ดัชนีความคึกคักประจำเดือน
                </p>
                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-extrabold px-3.5 py-1.5 rounded-full border ${activityStyle.pillBg}`}
                >
                  <Radar className="w-4 h-4" />
                  {monthData.activityLevel}
                </span>
                <div className="mt-3 flex items-center gap-2 text-xs text-[#1E1B4B]/80 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span>นาทีทอง: {monthData.peakHours}</span>
                </div>
              </div>

              {/* น้องเหมียวจิ๋วในการ์ด แสดงอารมณ์ตามความคึกคักของเดือน */}
              <div
                onClick={() =>
                  setCatCustomNotice(
                    `เมี้ยว~ เดือน${monthData.nameThai}มีคะแนนความคึกคัก ${monthData.activityScore}/100 คะแนน! เตรียมส่องฟ้าช่วง ${monthData.peakHours} กันเลย!`
                  )
                }
                title="คลิกให้น้องเหมียวสรุปความคึกคัก"
                className="cursor-pointer shrink-0 hover:scale-105 transition-transform"
              >
                <AstroCatSvg
                  mood={
                    monthData.activityBadgeType === 'peak'
                      ? 'starry'
                      : monthData.activityBadgeType === 'calm'
                      ? 'chill'
                      : 'curious'
                  }
                  isExcited={monthData.activityBadgeType === 'peak'}
                  className="w-16 h-16"
                />
              </div>
            </div>

            {/* หลอดคะแนนความคึกคัก */}
            <div className="mt-3.5">
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-[#1E1B4B]/70">ระดับพลังงานเรดาร์เหมียว</span>
                <span className="text-[#1E1B4B]">{monthData.activityScore} / 100</span>
              </div>
              <div className="h-2.5 bg-[#EDE9FE] rounded-full overflow-hidden">
                <div
                  style={{ width: `${monthData.activityScore}%` }}
                  className={`h-full rounded-full bg-gradient-to-r ${activityStyle.barColor} transition-all duration-500`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════════
            2B & 3. TOP 3 UFO SHAPES + FEATURE IMPORTANCE CHART
           ═════════════════════════════════════════════════════════════════ */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* การ์ดรูปร่าง UFO ยอดฮิต Top 3 */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 shadow-kawaii border border-[#EDE9FE] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <h3 className="text-lg font-extrabold text-[#1E1B4B] flex items-center gap-2">
                  <span className="p-2 rounded-xl bg-[#FFE4E6] text-[#E11D48]">
                    <Star className="w-5 h-5" />
                  </span>
                  รูปร่าง UFO ยอดฮิต Top 3
                </h3>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#EDE9FE] text-[#5B21B6]">
                  {monthData.nameThai} 2026
                </span>
              </div>
              <p className="text-xs text-[#1E1B4B]/70 mb-5">
                ความน่าจะเป็นของรูปทรงยานที่โมเดลจำแนกได้สูงสุด 3 อันดับแรกในเดือนนี้
              </p>

              <div className="space-y-4">
                {monthData.topShapes.map((shape, index) => (
                  <div
                    key={`${monthData.month}-${shape.id}`}
                    onClick={() =>
                      setCatCustomNotice(
                        `เมี้ยว! อันดับ #${index + 1} ของเดือน${monthData.nameThai}คือ "${shape.nameThai}" (${shape.prob}%) — ${shape.desc}`
                      )
                    }
                    className="group p-4 rounded-2xl border border-[#EDE9FE] hover:border-[#C4B5FD] bg-gradient-to-r from-[#FAF9FF] to-white transition-all cursor-pointer hover:shadow-md"
                  >
                    <div className="flex items-center gap-3.5">
                      {/* เหรียญอันดับ + ไอคอนเวกเตอร์ UFO */}
                      <div className="relative shrink-0">
                        <div
                          style={{ backgroundColor: shape.pastelBg }}
                          className="w-14 h-14 rounded-2xl flex items-center justify-center border border-[#1E1B4B]/10 group-hover:scale-105 transition-transform"
                        >
                          <UfoShapeIcon shapeId={shape.id} className="w-11 h-11" />
                        </div>
                        <span className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-[#1E1B4B] text-white text-xs font-extrabold flex items-center justify-center shadow">
                          #{index + 1}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-extrabold text-sm sm:text-base text-[#1E1B4B] truncate">
                            {shape.nameThai}
                          </h4>
                          <span className="text-base font-black text-[#5B21B6] font-display shrink-0">
                            {shape.prob.toFixed(1)}%
                          </span>
                        </div>
                        <p className="text-xs text-[#1E1B4B]/70 line-clamp-1 mt-0.5">
                          {shape.desc}
                        </p>

                        {/* หลอดความน่าจะเป็นพาสเทลแอนิเมชัน */}
                        <div className="mt-2.5 h-2.5 bg-[#EDE9FE]/80 rounded-full overflow-hidden">
                          <div
                            style={{ width: `${Math.min(100, shape.prob * 2.1)}%` }}
                            className={`h-full rounded-full bg-gradient-to-r ${shape.barGradient} transition-all duration-700 ease-out`}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#F3F0FF] flex items-center justify-between text-xs text-[#1E1B4B]/70">
              <span>รูปทรงอื่นๆ รวมกัน (Other / Unknown Shapes)</span>
              <span className="font-bold text-[#1E1B4B]">{monthData.othersProb}%</span>
            </div>
          </div>

          {/* 3. กราฟปัจจัยที่มีผลต่อการจำแนกรูปร่าง UFO (Feature Importance Chart) */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 shadow-kawaii border border-[#EDE9FE] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h3 className="text-lg font-extrabold text-[#1E1B4B] flex items-center gap-2">
                  <span className="p-2 rounded-xl bg-[#EDE9FE] text-[#6D28D9]">
                    <Eye className="w-5 h-5" />
                  </span>
                  ปัจจัยที่มีผลต่อการจำแนกรูปร่าง UFO (Feature Importance)
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6D28D9] bg-[#F5F3FF] px-3 py-1 rounded-full">
                  <Info className="w-3.5 h-3.5" />
                  ชี้ที่แท่งกราฟหรือคลิกปุ่มด้านล่างเพื่ออ่านคำอธิบาย
                </span>
              </div>
              <p className="text-xs text-[#1E1B4B]/70 mb-4">
                สัดส่วนความสำคัญของสภาพแวดล้อมและบริบทการสังเกตการณ์ที่โมเดล AI ใช้แยกแยะรูปทรง UFO ในเดือน
                {monthData.nameThai}
              </p>

              <div className="h-[270px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={monthData.factors}
                    layout="vertical"
                    margin={{ top: 4, right: 36, left: 10, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#EDE9FE" horizontal={false} />
                    <XAxis
                      type="number"
                      domain={[0, 36]}
                      tickFormatter={(v) => `${v}%`}
                      tick={{ fill: '#4C1D95', fontSize: 12, fontWeight: 600 }}
                      axisLine={{ stroke: '#DDD6FE' }}
                    />
                    <YAxis
                      type="category"
                      dataKey="shortLabel"
                      width={155}
                      tick={{ fill: '#1E1B4B', fontSize: 12, fontWeight: 600 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      content={<CustomFactorTooltip />}
                      cursor={{ fill: '#F5F3FF', radius: 12 }}
                    />
                    <Bar
                      dataKey="weight"
                      radius={[0, 12, 12, 0]}
                      barSize={22}
                      onClick={(entry) => setActiveFactorKey(entry.key)}
                      className="cursor-pointer"
                    >
                      {monthData.factors.map((entry) => (
                        <Cell
                          key={entry.key}
                          fill={entry.color}
                          fillOpacity={
                            !activeFactorKey || activeFactorKey === entry.key ? 0.92 : 0.45
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* กล่องคำอธิบายปัจจัยแบบเป็นมิตร (รองรับทั้งมือถือและเดสก์ท็อป) */}
            <div className="mt-3 bg-[#F8F6FF] border border-[#DDD6FE] rounded-2xl p-4">
              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {monthData.factors.map((f) => {
                  const isActive = activeFactorKey === f.key;
                  return (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setActiveFactorKey(f.key)}
                      className={`text-xs font-bold px-2.5 py-1 rounded-full transition-all ${
                        isActive
                          ? 'bg-[#1E1B4B] text-white shadow-sm'
                          : 'bg-white text-[#1E1B4B]/75 hover:bg-[#EDE9FE]'
                      }`}
                    >
                      {f.shortLabel} ({f.weight}%)
                    </button>
                  );
                })}
              </div>
              {(() => {
                const selectedFactor =
                  monthData.factors.find((f) => f.key === activeFactorKey) ||
                  monthData.factors[0];
                return (
                  <p className="text-xs sm:text-sm text-[#1E1B4B] leading-relaxed">
                    <span className="font-extrabold text-[#5B21B6]">
                      💡 ทำไม “{selectedFactor.label}” ถึงสำคัญ ({selectedFactor.weight}%):{' '}
                    </span>
                    {selectedFactor.tooltip}
                  </p>
                );
              })()}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════════
            4. DAILY HEATMAP CALENDAR & WATCHLIST SUMMARY BOX
           ═════════════════════════════════════════════════════════════════ */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* ปฏิทิน Heatmap รายวัน 7 คอลัมน์ (อาทิตย์ - เสาร์) */}
          <div className="lg:col-span-8 bg-white rounded-2xl p-5 sm:p-6 shadow-kawaii border border-[#EDE9FE]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#1E1B4B] flex items-center gap-2">
                  <span className="p-2 rounded-xl bg-[#D1FAE5] text-[#047857]">
                    <CalendarIcon className="w-5 h-5" />
                  </span>
                  ปฏิทิน Heatmap โอกาสพบ UFO รายวัน — {monthData.nameThai} 2026
                </h3>
                <p className="text-xs text-[#1E1B4B]/70 mt-1">
                  คลิกที่วันที่ใดก็ได้เพื่อเปิดดูรายละเอียดเวลาดูดาว รูปร่างที่คาดว่าจะพบ และคำแนะนำจากน้องเหมียว!
                </p>
              </div>

              {/* คำอธิบายสี Legend */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEE2E2] text-[#991B1B] border border-[#FF6B6B]">
                  <span className="w-2 h-2 rounded-full bg-[#FF6B6B]" />
                  สูง ({monthData.highCount})
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFEDD5] text-[#9A3412] border border-[#FFA94D]">
                  <span className="w-2 h-2 rounded-full bg-[#FFA94D]" />
                  ปานกลาง ({monthData.mediumCount})
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] border border-[#51CF66]">
                  <span className="w-2 h-2 rounded-full bg-[#51CF66]" />
                  ต่ำ ({monthData.lowCount})
                </span>
              </div>
            </div>

            {/* หัวตาราง 7 วัน (อาทิตย์ - เสาร์) */}
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5 mb-2">
              {THAI_WEEKDAYS_SHORT.map((wd, idx) => (
                <div
                  key={wd}
                  className={`text-center py-2 rounded-xl text-xs sm:text-sm font-extrabold ${
                    idx === 0 || idx === 6
                      ? 'bg-[#FFE4E6]/70 text-[#BE123C]'
                      : 'bg-[#F5F3FF] text-[#4C1D95]'
                  }`}
                >
                  {wd}
                </div>
              ))}
            </div>

            {/* ช่องวันที่ของเดือน (เว้นช่องว่างตามวันเริ่มต้นจริงของปี 2026) */}
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5">
              {Array.from({ length: monthData.startWeekday }).map((_, emptyIdx) => (
                <div
                  key={`empty-${monthData.month}-${emptyIdx}`}
                  className="min-h-[68px] sm:min-h-[84px] rounded-2xl bg-[#F9FAFB] border border-dashed border-[#E5E7EB]"
                />
              ))}

              {monthData.days.map((dayObj) => {
                const rMeta = RISK_META[dayObj.risk];
                const isSelectedDay = selectedDay?.day === dayObj.day;
                return (
                  <button
                    key={`${monthData.month}-${dayObj.day}`}
                    type="button"
                    onClick={() => handleDayClick(dayObj)}
                    className={`group relative min-h-[68px] sm:min-h-[84px] p-1.5 sm:p-2.5 rounded-2xl border-2 text-left flex flex-col justify-between transition-all duration-200 focus:outline-none ${
                      rMeta.cellClass
                    } ${
                      isSelectedDay
                        ? 'ring-4 ring-[#8B5CF6]/45 scale-[1.03] z-10'
                        : 'hover:scale-[1.03]'
                    }`}
                  >
                    <div className="flex items-start justify-between w-full">
                      <span className="text-sm sm:text-base font-black font-display leading-none">
                        {dayObj.day}
                      </span>
                      {dayObj.risk === 'HIGH' && (
                        <span className="text-[11px] sm:text-xs leading-none" title="โอกาสพบสูง!">
                          🛸
                        </span>
                      )}
                    </div>

                    <div className="mt-1">
                      <div className="text-[10px] sm:text-xs font-extrabold leading-tight">
                        {dayObj.predictedCount} ครั้ง
                      </div>
                      <span className="hidden sm:inline-block mt-0.5 text-[10px] font-bold opacity-85">
                        {rMeta.shortThai}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* กล่องสรุปวันที่ควรจับตามอง (Watchlist Summary Box) + การ์ดพรีวิววันที่เลือก */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="bg-gradient-to-b from-[#FFF5F7] via-white to-[#F8F6FF] rounded-2xl p-6 shadow-kawaii border-2 border-[#FDA4AF]/70 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-extrabold text-[#1E1B4B] flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-[#FFE4E6] text-[#E11D48]">
                      <Flame className="w-5 h-5" />
                    </span>
                    สรุปวันที่ควรจับตามอง
                  </h3>
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#FF6B6B] text-white">
                    HIGH {monthData.highCount} วัน
                  </span>
                </div>
                <p className="text-xs text-[#1E1B4B]/75 mb-4">
                  คัดเน้นๆ คืนดาวเด่นประจำเดือน{monthData.nameThai} 2026 ที่มีโอกาสพบเห็น UFO สูงที่สุด!
                </p>

                <div className="space-y-3">
                  {monthData.watchlist.map((item) => {
                    const shapeInfo = SHAPE_META[item.likelyShape];
                    const isPicked = selectedDay?.day === item.day;
                    return (
                      <button
                        key={`watch-${monthData.month}-${item.day}`}
                        type="button"
                        onClick={() => handleDayClick(item)}
                        className={`w-full text-left p-3.5 rounded-2xl border transition-all ${
                          isPicked
                            ? 'bg-[#FFE4E6]/75 border-[#FB7185] shadow-sm'
                            : 'bg-white hover:bg-[#FFF5F7] border-[#FECDD3]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-extrabold text-sm text-[#9F1239]">
                            วันที่ {item.day} {monthData.shortThai} ({item.weekdayShort})
                          </span>
                          <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-[#FFE4E6] text-[#BE123C]">
                            คาดการณ์ {item.predictedCount} ครั้ง
                          </span>
                        </div>
                        <p className="text-xs text-[#1E1B4B]/85 leading-relaxed">
                          {item.reason}
                        </p>
                        <div className="mt-2 flex items-center justify-between text-[11px] text-[#6D28D9] font-semibold">
                          <span>⏰ {item.peakWindow}</span>
                          <span>🛸 เด่น: {shapeInfo?.nameThai}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* แถบการ์ดน้องเหมียวชวนคลิกวัน HIGH */}
              <div className="mt-4 pt-3.5 border-t border-[#FECDD3]/70 flex items-center gap-3">
                <AstroCatSvg
                  mood={selectedDay?.risk === 'HIGH' ? 'starry' : 'curious'}
                  isExcited={selectedDay?.risk === 'HIGH'}
                  className="w-14 h-14 shrink-0"
                />
                <p className="text-xs text-[#1E1B4B]/85 leading-relaxed">
                  {selectedDay?.risk === 'HIGH' ? (
                    <>
                      <b className="text-[#E11D48]">เมี้ยวตาเป็นประกายดาว! 🤩</b> วันที่{' '}
                      {selectedDay.day} {monthData.shortThai} น่าตั้งกล้องรอดูสุดๆ คลิกเพื่อดูรายละเอียดเต็มๆ ได้เลย!
                    </>
                  ) : (
                    <>
                      ลองจิ้มวันสีแดง <b className="text-[#E11D48]">HIGH</b> ในปฏิทินดูสิเมี้ยว
                      ตาของน้องเหมียวจะวิบวับเป็นประกายดาวทันทีเลย! ✨
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════════
            5. 2026 FULL-YEAR OVERVIEW (กราฟแท่งทั้งปีพร้อม Error Bar + ตารางเปรียบเทียบ)
           ═════════════════════════════════════════════════════════════════ */}
        <section className="space-y-6">
          {/* กราฟเปรียบเทียบทั้ง 12 เดือน ปี 2026 */}
          <div className="bg-white rounded-2xl p-6 shadow-kawaii border border-[#EDE9FE]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#1E1B4B] flex items-center gap-2">
                  <span className="p-2 rounded-xl bg-[#EDE9FE] text-[#5B21B6]">
                    <TrendingUp className="w-5 h-5" />
                  </span>
                  ภาพรวมพยากรณ์ทั้งปี 2026 (เปรียบเทียบ 12 เดือน)
                </h3>
                <p className="text-xs text-[#1E1B4B]/70 mt-1">
                  ยอดรวมคาดการณ์ตลอดปี 2026 ทั้งสิ้น{' '}
                  <span className="font-extrabold text-[#5B21B6]">
                    {totalYearSightings.toLocaleString()} ครั้ง
                  </span>{' '}
                  • ขีดเส้นแนวตั้งแสดงช่วงความคลาดเคลื่อน (± Margin of Error 95%)
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-[#EC4899]" />
                  เดือนที่กำลังเลือก ({monthData.shortThai})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-[#FB7185]" />
                  ช่วงพีคฤดูร้อน (มิ.ย.–ส.ค.)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-[#A78BFA]" />
                  เดือนอื่นๆ
                </span>
              </div>
            </div>

            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={FORECAST_2026_DATA}
                  margin={{ top: 20, right: 20, left: 4, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#EDE9FE" vertical={false} />
                  <XAxis
                    dataKey="shortThai"
                    tick={{ fill: '#1E1B4B', fontSize: 12, fontWeight: 700 }}
                    axisLine={{ stroke: '#DDD6FE' }}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 850]}
                    tick={{ fill: '#4C1D95', fontSize: 12, fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    content={<CustomYearlyTooltip />}
                    cursor={{ fill: '#F5F3FF', radius: 12 }}
                  />
                  <Bar
                    dataKey="predictedSightings"
                    radius={[12, 12, 4, 4]}
                    maxBarSize={46}
                    onClick={(data) => handleMonthChange(data.month)}
                    className="cursor-pointer"
                  >
                    {FORECAST_2026_DATA.map((entry) => {
                      const isCurrent = entry.month === selectedMonth;
                      const isSummer = [6, 7, 8].includes(entry.month);
                      const fill = isCurrent
                        ? '#EC4899'
                        : isSummer
                        ? '#FB7185'
                        : '#A78BFA';
                      return (
                        <Cell
                          key={`bar-${entry.month}`}
                          fill={fill}
                          stroke={isCurrent ? '#1E1B4B' : 'none'}
                          strokeWidth={isCurrent ? 2.5 : 0}
                        />
                      );
                    })}
                    <ErrorBar
                      dataKey="margin"
                      width={6}
                      strokeWidth={2}
                      stroke="#1E1B4B"
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ตารางสรุปเปรียบเทียบทั้ง 12 เดือน (คลิกแถวเพื่อเปลี่ยนเดือน + เรียงลำดับได้) */}
          <div className="bg-white rounded-2xl p-6 shadow-kawaii border border-[#EDE9FE]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <div>
                <h3 className="text-lg font-extrabold text-[#1E1B4B]">
                  📋 ตารางเปรียบเทียบสถิติพยากรณ์รายเดือน ปี 2026
                </h3>
                <p className="text-xs text-[#1E1B4B]/70">
                  คลิกที่หัวตารางเพื่อเรียงลำดับข้อมูล หรือคลิกเลือกแถวเดือนที่ต้องการเพื่ออัปเดตแดชบอร์ดด้านบนทันที
                </p>
              </div>
              <span className="text-xs font-semibold text-[#6D28D9] bg-[#F5F3FF] px-3 py-1.5 rounded-full self-start sm:self-auto">
                กำลังแสดงรายละเอียด: {monthData.nameThai} 2026
              </span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#EDE9FE]">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-[#F5F3FF] text-[#1E1B4B] text-xs font-extrabold border-b border-[#DDD6FE]">
                    <th className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => handleSort('month')}
                        className="inline-flex items-center gap-1 hover:text-[#6D28D9]"
                      >
                        เดือน (ปี 2026)
                        <ArrowUpDown className="w-3.5 h-3.5" />
                      </button>
                    </th>
                    <th className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => handleSort('predictedSightings')}
                        className="inline-flex items-center gap-1 hover:text-[#6D28D9]"
                      >
                        จำนวนคาดการณ์ (ครั้ง)
                        <ArrowUpDown className="w-3.5 h-3.5" />
                      </button>
                    </th>
                    <th className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => handleSort('margin')}
                        className="inline-flex items-center gap-1 hover:text-[#6D28D9]"
                      >
                        ช่วงความคลาดเคลื่อน (95% CI)
                        <ArrowUpDown className="w-3.5 h-3.5" />
                      </button>
                    </th>
                    <th className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => handleSort('topShape')}
                        className="inline-flex items-center gap-1 hover:text-[#6D28D9]"
                      >
                        รูปร่างอันดับ 1
                        <ArrowUpDown className="w-3.5 h-3.5" />
                      </button>
                    </th>
                    <th className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => handleSort('activityScore')}
                        className="inline-flex items-center gap-1 hover:text-[#6D28D9]"
                      >
                        ระดับความน่าจับตามอง
                        <ArrowUpDown className="w-3.5 h-3.5" />
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3F0FF] text-sm">
                  {sortedTableData.map((row) => {
                    const isCurrent = row.month === selectedMonth;
                    const top1 = row.topShapes[0];
                    const rowStyle =
                      ACTIVITY_STYLES[row.activityBadgeType] || ACTIVITY_STYLES.moderate;
                    return (
                      <tr
                        key={row.month}
                        onClick={() => handleMonthChange(row.month, true)}
                        className={`cursor-pointer transition-colors ${
                          isCurrent
                            ? 'bg-[#EDE9FE]/65 font-semibold'
                            : 'hover:bg-[#FAF8FF]'
                        }`}
                      >
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`w-7 h-7 rounded-lg text-xs font-extrabold flex items-center justify-center ${
                                isCurrent
                                  ? 'bg-[#1E1B4B] text-white'
                                  : 'bg-[#EDE9FE] text-[#4C1D95]'
                              }`}
                            >
                              {String(row.month).padStart(2, '0')}
                            </span>
                            <span className="font-bold text-[#1E1B4B]">{row.nameThai}</span>
                            {isCurrent && (
                              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#EC4899] text-white">
                                กำลังดู
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span className="font-black text-base text-[#1E1B4B] font-display">
                            {row.predictedSightings.toLocaleString()}
                          </span>{' '}
                          <span className="text-xs text-[#1E1B4B]/65">ครั้ง</span>
                        </td>

                        <td className="py-3.5 px-4 whitespace-nowrap text-xs sm:text-sm text-[#1E1B4B]/85">
                          <span className="font-bold text-[#047857]">±{row.margin}</span>{' '}
                          <span className="text-[#1E1B4B]/65">
                            ({row.ciLow} – {row.ciHigh} ครั้ง)
                          </span>
                        </td>

                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <UfoShapeIcon shapeId={top1.id} className="w-7 h-7 shrink-0" />
                            <div>
                              <span className="font-bold text-xs sm:text-sm text-[#1E1B4B]">
                                {top1.nameThai}
                              </span>
                              <span className="ml-1.5 text-xs font-extrabold text-[#6D28D9]">
                                ({top1.prob}%)
                              </span>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full border ${rowStyle.pillBg}`}
                          >
                            {row.activityLevel}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* หมายเหตุท้ายหน้า */}
          <footer className="bg-white/80 border border-[#EDE9FE] rounded-2xl p-4 text-center text-xs text-[#1E1B4B]/70">
            ⚠️ <b>หมายเหตุเพื่อการเรียนรู้:</b> ข้อมูลพยากรณ์ปี 2026 นี้จำลองและสังเคราะห์จากแนวโน้มสถิติการรายงาน UFO ย้อนหลัง
            (NUFORC Dataset & Machine Learning Forecast) เพื่อการออกแบบ Data Visualization เชิงสร้างสรรค์เท่านั้น 🛸🐾
          </footer>
        </section>
      </main>

      {/* ═══════════════════════════════════════════════════════════════════
          MODAL รายละเอียดพยากรณ์รายวันเมื่อคลิกวันที่ในปฏิทิน
         ═══════════════════════════════════════════════════════════════════ */}
      {dayModalOpen && selectedDay && (
        <div
          onClick={() => setDayModalOpen(false)}
          className="fixed inset-0 z-50 bg-[#1E1B4B]/45 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border-2 border-[#C4B5FD] animate-pop-in relative"
          >
            <button
              type="button"
              onClick={() => setDayModalOpen(false)}
              aria-label="ปิดหน้าต่างรายละเอียดรายวัน"
              className="absolute top-4 right-4 p-2 rounded-full bg-[#F5F3FF] hover:bg-[#FFE4E6] text-[#1E1B4B] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {(() => {
              const rMeta = RISK_META[selectedDay.risk];
              const shapeInfo = SHAPE_META[selectedDay.likelyShape];
              return (
                <>
                  <div className="flex items-center gap-3 mb-4">
                    <AstroCatSvg
                      mood={
                        selectedDay.risk === 'HIGH'
                          ? 'starry'
                          : selectedDay.risk === 'LOW'
                          ? 'chill'
                          : 'curious'
                      }
                      isExcited={selectedDay.risk === 'HIGH'}
                      className="w-16 h-16 shrink-0"
                    />
                    <div>
                      <span
                        className={`inline-block text-xs font-extrabold px-2.5 py-0.5 rounded-full mb-1 ${rMeta.softBadge}`}
                      >
                        {rMeta.labelThai} ({selectedDay.risk})
                      </span>
                      <h4 className="text-lg font-extrabold text-[#1E1B4B]">
                        {selectedDay.weekdayFull}ที่ {selectedDay.day} {monthData.nameThai} 2026
                      </h4>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="p-3.5 rounded-2xl bg-[#F5F3FF] border border-[#DDD6FE]">
                      <span className="text-[11px] font-bold text-[#5B21B6]">
                        จำนวนคาดการณ์วันนี้
                      </span>
                      <div className="text-2xl font-black text-[#1E1B4B] font-display mt-0.5">
                        {selectedDay.predictedCount} <span className="text-xs font-bold">ครั้ง</span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0]">
                      <span className="text-[11px] font-bold text-[#047857]">
                        ช่วงเวลาแนะนำส่องฟ้า
                      </span>
                      <div className="text-sm font-extrabold text-[#1E1B4B] mt-1.5">
                        {selectedDay.peakWindow}
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#FAF8FF] border border-[#EDE9FE] flex items-center gap-3 mb-4">
                    <UfoShapeIcon shapeId={shapeInfo.id} className="w-12 h-12 shrink-0" />
                    <div>
                      <div className="text-xs text-[#1E1B4B]/65 font-semibold">
                        รูปร่างที่มีโอกาสพบสูงสุดในคืนนี้
                      </div>
                      <div className="text-sm font-extrabold text-[#1E1B4B]">
                        {shapeInfo.nameThai}
                      </div>
                      <div className="text-xs text-[#6D28D9] flex items-center gap-1 mt-0.5">
                        <CloudMoon className="w-3.5 h-3.5" />
                        สภาพท้องฟ้า: {selectedDay.skyCondition}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs sm:text-sm bg-[#FFF5F7] border border-[#FECDD3] rounded-2xl p-4">
                    <p className="text-[#1E1B4B] leading-relaxed">
                      <b className="text-[#BE123C]">🔭 วิเคราะห์สภาพการณ์:</b> {selectedDay.reason}
                    </p>
                    <p className="text-[#4C1D95] font-medium pt-1.5 border-t border-[#FECDD3]/60">
                      🐾 <b>คำแนะนำน้องเหมียว:</b> {selectedDay.catTip}
                    </p>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* มาสคอตน้องเหมียวเอเลี่ยนลอยมุมขวาล่าง (Interactive Floating Companion) */}
      <FloatingAstroCat
        activeMonthData={monthData}
        selectedDayData={selectedDay}
        customNotice={catCustomNotice}
      />
    </div>
  );
}

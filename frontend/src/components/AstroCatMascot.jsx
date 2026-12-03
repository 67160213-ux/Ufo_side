import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, MessageCircleHeart, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';
import { CAT_RANDOM_TRIVIA } from '../data/forecast2026';

// SVG น้องเหมียวเอเลี่ยน (Astro-Cat) สวมหมวกอวกาศโหลแก้วใสพร้อมเสาอากาศหูแมวเรืองแสง
export function AstroCatSvg({
  eyeOffset = { x: 0, y: 0 },
  mood = 'curious', // 'curious' | 'starry' | 'purr' | 'chill'
  isExcited = false,
  className = 'w-28 h-28',
}) {
  const clampedX = Math.max(-4.2, Math.min(4.2, eyeOffset.x));
  const clampedY = Math.max(-3.4, Math.min(3.4, eyeOffset.y));

  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      className={`${className} select-none overflow-visible`}
      aria-label="น้องเหมียวเอเลี่ยน Astro-Cat"
    >
      <defs>
        <radialGradient id="helmetGlass" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#C4B5FD" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#6EE7B7" stopOpacity="0.28" />
        </radialGradient>
        <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EDE9FE" />
          <stop offset="100%" stopColor="#C7D2FE" />
        </linearGradient>
        <linearGradient id="catFur" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="100%" stopColor="#F3E8FF" />
        </linearGradient>
      </defs>

      {/* เงาใต้น้องเหมียว */}
      <ellipse cx="70" cy="130" rx="34" ry="6" fill="#1E1B4B" opacity="0.12" />

      {/* หางแมวอวกาศขยับดุ๊กดิ๊ก */}
      <g className={isExcited || mood === 'purr' || mood === 'starry' ? 'animate-tail-fast' : 'animate-tail-slow'}>
        <path
          d="M92 108C110 106 122 92 117 78C114 70 105 72 106 80C107 88 100 96 88 99"
          stroke="#1E1B4B"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M92 108C110 106 122 92 117 78C114 70 105 72 106 80C107 88 100 96 88 99"
          stroke="#F5F3FF"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <circle cx="116" cy="76" r="5" fill="#6EE7B7" stroke="#1E1B4B" strokeWidth="2" />
      </g>

      {/* ชุดนักบินอวกาศจิ๋ว */}
      <path
        d="M44 93C44 84 55 80 70 80C85 80 96 84 96 93L100 118C100 123 95 126 89 126H51C45 126 40 123 40 118L44 93Z"
        fill="url(#suitGrad)"
        stroke="#1E1B4B"
        strokeWidth="2.6"
      />
      {/* แผงควบคุมหน้าอกรูปดาว/จานบิน */}
      <rect
        x="56"
        y="99"
        width="28"
        height="16"
        rx="8"
        fill="#1E1B4B"
      />
      <circle cx="64" cy="107" r="3" fill="#6EE7B7" />
      <circle cx="75" cy="107" r="3" fill="#FDA4AF" />

      {/* อุ้งเท้าหน้า */}
      <ellipse cx="44" cy="108" rx="7.5" ry="6" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="2.4" />
      <ellipse cx="96" cy="108" rx="7.5" ry="6" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="2.4" />

      {/* เสาอากาศหูแมวเรืองแสง (นอกหมวกโหลแก้ว) */}
      <path d="M42 29L33 14" stroke="#1E1B4B" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M98 29L107 14" stroke="#1E1B4B" strokeWidth="2.8" strokeLinecap="round" />
      <circle
        cx="32"
        cy="12"
        r="5.8"
        fill="#6EE7B7"
        stroke="#1E1B4B"
        strokeWidth="2.2"
        className="animate-antenna"
      />
      <circle
        cx="108"
        cy="12"
        r="5.8"
        fill="#F472B6"
        stroke="#1E1B4B"
        strokeWidth="2.2"
        className="animate-antenna"
      />

      {/* หูแมวในหมวกอวกาศ */}
      <path
        d="M42 48L36 27L56 36Z"
        fill="url(#catFur)"
        stroke="#1E1B4B"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M43 44L39.5 32L51 37.5Z" fill="#FDA4AF" />

      <path
        d="M98 48L104 27L84 36Z"
        fill="url(#catFur)"
        stroke="#1E1B4B"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M97 44L100.5 32L89 37.5Z" fill="#FDA4AF" />

      {/* หัวน้องเหมียว */}
      <ellipse
        cx="70"
        cy="58"
        rx="31"
        ry="27"
        fill="url(#catFur)"
        stroke="#1E1B4B"
        strokeWidth="2.5"
      />

      {/* ลายหน้าผากรูปดาวเสาร์/พระจันทร์จิ๋ว */}
      <ellipse cx="70" cy="40" rx="5.5" ry="3.2" fill="#A78BFA" />
      <path d="M62 40.5C66 42.5 74 42.5 78 40.5" stroke="#8B5CF6" strokeWidth="1.8" strokeLinecap="round" />

      {/* แก้มชมพูพาสเทล */}
      <ellipse
        cx="48"
        cy="65"
        rx={mood === 'starry' || mood === 'purr' ? '6.2' : '5'}
        ry="3.4"
        fill="#FDA4AF"
        opacity={mood === 'starry' || mood === 'purr' ? '0.85' : '0.6'}
      />
      <ellipse
        cx="92"
        cy="65"
        rx={mood === 'starry' || mood === 'purr' ? '6.2' : '5'}
        ry="3.4"
        fill="#FDA4AF"
        opacity={mood === 'starry' || mood === 'purr' ? '0.85' : '0.6'}
      />

      {/* ดวงตาเปลี่ยนตามอารมณ์ + มองตามเมาส์ */}
      {mood === 'purr' ? (
        <g>
          <path
            d="M50 58C52.5 53.5 58.5 53.5 61 58"
            stroke="#1E1B4B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M79 58C81.5 53.5 87.5 53.5 90 58"
            stroke="#1E1B4B"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <g>
          {/* เบ้าตาซ้าย-ขวา */}
          <circle cx="55.5" cy="57" r="7.5" fill="#1E1B4B" />
          <circle cx="84.5" cy="57" r="7.5" fill="#1E1B4B" />

          {/* ม่านตาขยับตามเคอร์เซอร์ */}
          <g transform={`translate(${clampedX}, ${clampedY})`}>
            {mood === 'starry' ? (
              <>
                {/* ตาประกายดาววิบวับเมื่อเจอวัน HIGH! */}
                <path
                  d="M55.5 50.5L57.2 55L61.8 56.7L57.2 58.4L55.5 63L53.8 58.4L49.2 56.7L53.8 55Z"
                  fill="#FDE047"
                />
                <path
                  d="M84.5 50.5L86.2 55L90.8 56.7L86.2 58.4L84.5 63L82.8 58.4L78.2 56.7L82.8 55Z"
                  fill="#FDE047"
                />
                <circle cx="52.5" cy="53.5" r="1.5" fill="#FFFFFF" />
                <circle cx="81.5" cy="53.5" r="1.5" fill="#FFFFFF" />
              </>
            ) : (
              <>
                <circle cx="56" cy="57.5" r="4.2" fill="#8B5CF6" />
                <circle cx="85" cy="57.5" r="4.2" fill="#8B5CF6" />
                <circle cx="56" cy="57.5" r="2.5" fill="#1E1B4B" />
                <circle cx="85" cy="57.5" r="2.5" fill="#1E1B4B" />
                <circle cx="53.8" cy="54.5" r="2.3" fill="#FFFFFF" />
                <circle cx="82.8" cy="54.5" r="2.3" fill="#FFFFFF" />
                <circle cx="57.8" cy="59.5" r="1.1" fill="#FFFFFF" />
                <circle cx="86.8" cy="59.5" r="1.1" fill="#FFFFFF" />
              </>
            )}
          </g>

          {/* เปลือกตาผ่อนคลายสำหรับโหมด chill */}
          {mood === 'chill' && (
            <>
              <path d="M47.5 54.5H63.5" stroke="#F3E8FF" strokeWidth="4" strokeLinecap="round" />
              <path d="M76.5 54.5H92.5" stroke="#F3E8FF" strokeWidth="4" strokeLinecap="round" />
            </>
          )}
        </g>
      )}

      {/* จมูกและปากแมวเหมียว */}
      <polygon points="70,62 67.5,65 72.5,65" fill="#FB7185" />
      {mood === 'starry' ? (
        <path
          d="M65 66.5C65 71 75 71 75 66.5Z"
          fill="#FB7185"
          stroke="#1E1B4B"
          strokeWidth="1.8"
        />
      ) : (
        <path
          d="M64.5 67C66.5 69.8 69.5 68.8 70 66.2C70.5 68.8 73.5 69.8 75.5 67"
          stroke="#1E1B4B"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* หนวดแมว */}
      <path d="M36 60L44 61.5M35 66L44 65.5" stroke="#1E1B4B" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M104 60L96 61.5M105 66L96 65.5" stroke="#1E1B4B" strokeWidth="1.8" strokeLinecap="round" />

      {/* ขอบวงแหวนหมวกอวกาศ + กระดิ่งดาวเคราะห์ */}
      <ellipse
        cx="70"
        cy="86"
        rx="35"
        ry="7.5"
        fill="#C4B5FD"
        stroke="#1E1B4B"
        strokeWidth="2.5"
      />
      <circle cx="70" cy="91" r="5.5" fill="#FDE047" stroke="#1E1B4B" strokeWidth="2.2" />
      <path d="M67 91H73" stroke="#1E1B4B" strokeWidth="1.6" strokeLinecap="round" />

      {/* โหลแก้วหมวกอวกาศโปร่งใส (Transparent Fishbowl Helmet) */}
      <circle
        cx="70"
        cy="54"
        r="41"
        fill="url(#helmetGlass)"
        stroke="#1E1B4B"
        strokeWidth="2.6"
      />
      {/* แสงสะท้อนความเงาบนโหลแก้ว */}
      <path
        d="M40 35C45 24 56 18 68 17.5"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.85"
      />
      <circle cx="36" cy="43" r="2.5" fill="#FFFFFF" opacity="0.85" />

      {/* เอฟเฟกต์ประกายหัวใจ/ดาวตอนคลิกหรือตื่นเต้น */}
      {(isExcited || mood === 'starry') && (
        <g className="animate-bounce">
          <path
            d="M118 34L120 39L125 41L120 43L118 48L116 43L111 41L116 39Z"
            fill="#FDE047"
            stroke="#1E1B4B"
            strokeWidth="1.3"
          />
          <circle cx="20" cy="36" r="3.5" fill="#FDA4AF" />
        </g>
      )}
    </svg>
  );
}

// มาสคอตลอยมุมขวาล่าง ตอบสนองเมาส์ คลิกสุ่มทริค และเปลี่ยนอารมณ์ตามข้อมูลที่เลือก
export function FloatingAstroCat({ activeMonthData, selectedDayData, customNotice }) {
  const catContainerRef = useRef(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPurring, setIsPurring] = useState(false);
  const [speechOpen, setSpeechOpen] = useState(true);
  const [message, setMessage] = useState(activeMonthData.catMonthQuote);
  const [triviaIndex, setTriviaIndex] = useState(0);

  // คำนวณสายตาน้องเหมียวให้มองตามเมาส์แบบนุ่มนวล
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!catContainerRef.current) return;
      const rect = catContainerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = (e.clientX - centerX) / 65;
      const dy = (e.clientY - centerY) / 65;
      setEyeOffset({
        x: Math.max(-4.2, Math.min(4.2, dx)),
        y: Math.max(-3.4, Math.min(3.4, dy)),
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // อัปเดตข้อความเมื่อเปลี่ยนเดือน
  useEffect(() => {
    setMessage(activeMonthData.catMonthQuote);
    setSpeechOpen(true);
  }, [activeMonthData]);

  // อัปเดตข้อความและอารมณ์เมื่อคลิกวันที่ในปฏิทิน
  useEffect(() => {
    if (!selectedDayData) return;
    const prefix =
      selectedDayData.risk === 'HIGH'
        ? `🚨 วันที่ ${selectedDayData.day} ${activeMonthData.shortThai} โอกาสพบสูง!`
        : selectedDayData.risk === 'MEDIUM'
        ? `✨ วันที่ ${selectedDayData.day} ${activeMonthData.shortThai} น่าลุ้นกำลังดี~`
        : `🌙 วันที่ ${selectedDayData.day} ${activeMonthData.shortThai} ฟ้าสงบชิลๆ`;
    setMessage(`${prefix} ${selectedDayData.catTip}`);
    setSpeechOpen(true);
  }, [selectedDayData, activeMonthData.shortThai]);

  useEffect(() => {
    if (customNotice) {
      setMessage(customNotice);
      setSpeechOpen(true);
    }
  }, [customNotice]);

  const triggerPurrAndTrivia = () => {
    setIsPurring(true);
    setSpeechOpen(true);
    const nextIdx = (triviaIndex + 1) % CAT_RANDOM_TRIVIA.length;
    setTriviaIndex(nextIdx);
    setMessage(CAT_RANDOM_TRIVIA[nextIdx]);
    setTimeout(() => setIsPurring(false), 950);
  };

  // กำหนดอารมณ์ของตาและใบหน้าน้องเหมียวตามสถานะข้อมูล
  let currentMood = 'curious';
  if (isPurring) {
    currentMood = 'purr';
  } else if (selectedDayData?.risk === 'HIGH' || activeMonthData.activityBadgeType === 'peak') {
    currentMood = 'starry';
  } else if (selectedDayData?.risk === 'LOW' || activeMonthData.activityBadgeType === 'calm') {
    currentMood = isHovered ? 'purr' : 'chill';
  } else if (isHovered) {
    currentMood = 'purr';
  }

  return (
    <div
      ref={catContainerRef}
      className="fixed bottom-4 right-4 z-50 flex flex-col items-end pointer-events-none max-w-[320px] sm:max-w-[350px]"
    >
      {/* กล่องข้อความพูดคุยของน้องเหมียว */}
      {speechOpen && (
        <div className="pointer-events-auto mb-2 mr-1 bg-white/95 backdrop-blur-md border-2 border-[#C4B5FD] rounded-2xl p-3.5 shadow-kawaii-hover animate-pop-in relative">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#EDE9FE] text-[#1E1B4B]">
              <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
              น้องเหมียวเอเลี่ยน (Astro-Cat)
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={triggerPurrAndTrivia}
                title="สุ่มเกร็ดความรู้ UFO"
                className="p-1 rounded-full hover:bg-[#EDE9FE] text-[#6D28D9] transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setSpeechOpen(false)}
                title="ย่อข้อความ"
                className="p-1 rounded-full hover:bg-[#FFE4E6] text-[#1E1B4B]/60 hover:text-[#1E1B4B] transition-colors"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#1E1B4B] leading-relaxed font-medium">
            {message}
          </p>

          <div className="mt-2 flex items-center justify-between text-[11px] text-[#6D28D9]/80">
            <span>คลิกตัวน้องเหมียวเพื่อฟังความลับอวกาศ!</span>
            <span className="font-semibold">เมี้ยว~ 🐾</span>
          </div>

          {/* หางบอลลูนคำพูด */}
          <div className="w-3.5 h-3.5 bg-white border-r-2 border-b-2 border-[#C4B5FD] rotate-45 absolute -bottom-2 right-10" />
        </div>
      )}

      {/* ตัวปุ่มมาสคอตน้องเหมียวเอเลี่ยน */}
      <div className="pointer-events-auto flex items-center gap-2">
        {!speechOpen && (
          <button
            type="button"
            onClick={() => setSpeechOpen(true)}
            className="flex items-center gap-1.5 bg-white border-2 border-[#C4B5FD] text-[#1E1B4B] text-xs font-semibold px-3 py-1.5 rounded-full shadow-kawaii hover:bg-[#EDE9FE] transition-all"
          >
            <MessageCircleHeart className="w-3.5 h-3.5 text-[#EC4899]" />
            คุยกะน้องเหมียว
            <ChevronUp className="w-3.5 h-3.5" />
          </button>
        )}

        <button
          type="button"
          onClick={triggerPurrAndTrivia}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label="คลิกน้องเหมียวเอเลี่ยนเพื่อดูข้อความสุ่ม"
          className={`group relative rounded-full p-1 transition-transform duration-300 focus:outline-none ${
            isPurring
              ? 'animate-cat-purr'
              : 'hover:scale-105 animate-float-gentle'
          }`}
        >
          <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-[#C4B5FD]/50 via-[#FFE4E6]/50 to-[#D1FAE5]/60 blur-md group-hover:blur-lg transition-all" />
          <AstroCatSvg
            eyeOffset={eyeOffset}
            mood={currentMood}
            isExcited={isPurring || isHovered || selectedDayData?.risk === 'HIGH'}
            className="w-24 h-24 sm:w-28 sm:h-28 relative z-10 drop-shadow-md"
          />
        </button>
      </div>
    </div>
  );
}

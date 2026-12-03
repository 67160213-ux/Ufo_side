// ข้อมูลพยากรณ์การพบเห็น UFO ปี 2026 ทั้ง 12 เดือน
// คำนวณวันเริ่มต้นสัปดาห์จริงตามปฏิทินปี 2026 (เช่น 1 ม.ค. 2026 = วันพฤหัสบดี)
// และปรับผลรวมรายวันให้ตรงกับยอดพยากรณ์รายเดือนแบบ 100%

export const THAI_WEEKDAYS_SHORT = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];
export const THAI_WEEKDAYS_FULL = [
  'วันอาทิตย์',
  'วันจันทร์',
  'วันอังคาร',
  'วันพุธ',
  'วันพฤหัสบดี',
  'วันศุกร์',
  'วันเสาร์',
];

export const SHAPE_META = {
  light: {
    id: 'light',
    nameThai: 'ทรงดวงไฟเรืองแสง',
    nameEn: 'Glowing Light',
    color: '#A78BFA',
    pastelBg: '#F3E8FF',
    barGradient: 'from-[#A78BFA] to-[#F472B6]',
    desc: 'จุดแสงสว่างลอยนิ่งหรือเคลื่อนตัวสลับสีบนท้องฟ้ายามค่ำ',
  },
  disc: {
    id: 'disc',
    nameThai: 'ทรงจานบินคลาสสิก',
    nameEn: 'Classic Disc',
    color: '#38BDF8',
    pastelBg: '#E0F2FE',
    barGradient: 'from-[#60A5FA] to-[#34D399]',
    desc: 'รูปทรงกลมแบนคล้ายจานรองแก้ว มีโดมใสและแสงไฟรอบขอบยาน',
  },
  triangle: {
    id: 'triangle',
    nameThai: 'ทรงสามเหลี่ยมลึกลับ',
    nameEn: 'Silent Triangle',
    color: '#FB7185',
    pastelBg: '#FFE4E6',
    barGradient: 'from-[#FB7185] to-[#FBBF24]',
    desc: 'ยานทรงสามเหลี่ยมขนาดใหญ่ เคลื่อนที่เงียบเชียบพร้อมไฟ 3 มุม',
  },
  fireball: {
    id: 'fireball',
    nameThai: 'ทรงลูกไฟพลาสมา',
    nameEn: 'Cosmic Fireball',
    color: '#FB923C',
    pastelBg: '#FFEDD5',
    barGradient: 'from-[#FB923C] to-[#F43F5E]',
    desc: 'ลูกไฟสว่างวาบสีส้มอมเขียว พุ่งผ่านชั้นบรรยากาศด้วยความเร็วสูง',
  },
  sphere: {
    id: 'sphere',
    nameThai: 'ทรงกลมสมบูรณ์',
    nameEn: 'Metallic Sphere',
    color: '#34D399',
    pastelBg: '#D1FAE5',
    barGradient: 'from-[#34D399] to-[#38BDF8]',
    desc: 'ลูกแก้วหรือโลหะทรงกลมสะท้อนแสง ลอยตัวต้านแรงโน้มถ่วงได้อย่างนุ่มนวล',
  },
  cigar: {
    id: 'cigar',
    nameThai: 'ทรงซิการ์ยาว',
    nameEn: ' Galactic Cigar',
    color: '#818CF8',
    pastelBg: '#E0E7FF',
    barGradient: 'from-[#818CF8] to-[#C084FC]',
    desc: 'วัตถุทรงกระบอกเรียวยาวไร้ปีก มักพบลอยนิ่งเหนือแนวเมฆสูง',
  },
};

export const FACTOR_DESCRIPTIONS = {
  nightTime: {
    label: 'ช่วงเวลาที่พบ (กลางคืน/พลบค่ำ)',
    shortLabel: 'ช่วงเวลากลางคืน/พลบค่ำ',
    color: '#8B5CF6',
    tooltip:
      'ช่วงเวลา 20:30 - 23:30 น. ท้องฟ้ามืดสนิททำให้สังเกตเห็นขอบแสงและจำแนกรูปทรงเรขาคณิต เช่น สามเหลี่ยมหรือดวงไฟได้ชัดเจนที่สุด',
  },
  cloudCover: {
    label: 'สภาพอากาศ/ความหนาแน่นเมฆ',
    shortLabel: 'สภาพอากาศ/ความหนาเมฆ',
    color: '#38BDF8',
    tooltip:
      'วันที่ท้องฟ้าโปร่งไร้เมฆชั้นต่ำ ช่วยลดการหักเหของแสงไฟพื้นดิน ทำให้ AI แยกแยะทรงจานบินและทรงกลมได้แม่นยำขึ้น',
  },
  brightness: {
    label: 'ระดับความสว่างและการกระพริบ',
    shortLabel: 'ความสว่าง/รูปแบบแสง',
    color: '#F472B6',
    tooltip:
      'จังหวะการเรืองแสงและสีของวัตถุเป็นตัวชี้วัดหลักในการแยกระหว่างทรงลูกไฟพลาสมา (Fireball) กับดวงไฟลึกลับ (Light)',
  },
  baseProximity: {
    label: 'ระยะห่างจากฐานทัพ/สนามบิน',
    shortLabel: 'ระยะห่างฐานทัพ/สนามบิน',
    color: '#FB923C',
    tooltip:
      'พื้นที่ห่างแนวเส้นทางบินพาณิชย์ช่วยตัดสัญญาณรบกวนจากเครื่องบินปกติ และมักสัมพันธ์กับการรายงานวัตถุทรงสามเหลี่ยมและซิการ์',
  },
  velocity: {
    label: 'ความเร็วการเคลื่อนที่บนท้องฟ้า',
    shortLabel: 'ความเร็วการเคลื่อนที่',
    color: '#34D399',
    tooltip:
      'พฤติกรรมการลอยนิ่งสลับพุ่งตัวฉับพลัน (Instant Acceleration) ช่วยจำแนกยานทรงจานบินออกจากดาวเทียมหรือลูกไฟดาวตก',
  },
  moonPhase: {
    label: 'ความมืดของท้องฟ้า (ข้างขึ้น-ข้างแรม)',
    shortLabel: 'ข้างขึ้น-ข้างแรม (แสงจันทร์)',
    color: '#FBBF24',
    tooltip:
      'คืนเดือนมืด (New Moon) ลดแสงรบกวนบนท้องฟ้า ทำให้ผู้สังเกตการณ์มองเห็นวัตถุที่มีแสงสลัวหรือขอบเงาทรงสามเหลี่ยมได้ดีเป็นพิเศษ',
  },
};

export const CAT_RANDOM_TRIVIA = [
  'เมี้ยว! เดือนนี้จานบินทรงสามเหลี่ยมกำลังฮิตเลยนะ ลองแหงนมองฟ้าช่วงสามทุ่มสิ! 🛸✨',
  'อย่าลืมเตรียมกล้องส่องทางไกลคืนนี้ล่ะ! เผื่อเจอน้องเอเลี่ยนโบกมือทักทาย 🐾🔭',
  'รู้ไหมเมี้ยว~ สถิติชี้ว่าคนมักเห็น UFO เยอะสุดตอนพาสัตว์เลี้ยงเดินเล่นช่วง 3-5 ทุ่มนะ!',
  'คลื่นเรดาร์หนวดแมวกระดิกติ๊ดๆ! คืนวันเสาร์มักมีรายงานพุ่งสูงกว่าวันธรรมดาถึง 28% เลยนะเมี้ยว 🌟',
  'ถ้าเห็นแสงไฟเรืองๆ ไม่กระพริบแล้วเลี้ยวหักศอกได้... รีบจดเวลาไว้บอกน้องเหมียวเลยนะ! 🛸💫',
  'เดือนกรกฎาคมเป็นแชมป์การพบ UFO ตลอดกาล เพราะฟ้าฤดูร้อนโปร่งใสและคนออกมาดูดาวกันเพียบ! 🍉🌌',
  'เมี้ยวหง่าว~ หมวกอวกาศใบนี้อัดอากาศกลิ่นปลาทูไว้เต็มเปี่ยม พร้อมส่องจานบินทั้งคืน! 🐟🪐',
  'คืนเดือนมืดไร้แสงจันทร์ คือนาทีทองของนักล่า UFO มือโปรเลยล่ะเมี้ยว! 🌑✨',
  'ทรงดวงไฟเรืองแสง (Light) กับทรงจานบิน (Disc) มักชอบโผล่มาทักทายแถวขอบเมฆตอนพลบค่ำนะ!',
  'ปิ๊บๆ! สัญญาณจากดาวเหมียวบอกว่า ถ้าคลิกที่วันสีแดงในปฏิทิน จะเห็นเวลาทองของการดูดาวด้วยนะ! 🔴🐾',
];

const RAW_MONTHS_CONFIG = [
  {
    month: 1,
    nameThai: 'มกราคม',
    shortThai: 'ม.ค.',
    predictedSightings: 521,
    prevMonthCount: 545, // ธ.ค. 2025 อ้างอิง
    margin: 26,
    activityLevel: 'ปานกลางค่อนสูง',
    activityBadgeType: 'moderate-high',
    activityScore: 68,
    peakHours: '20:30 - 22:45 น.',
    catMonthQuote:
      'มกราคมอากาศหนาวฟ้าใสกิ๊ง! ช่วงต้นปีมีฝนดาวตกควอดรานติดส์ ระวังสับสนกับจานบินทรงลูกไฟนะเมี้ยว ❄️🛸',
    shapes: [
      { id: 'light', prob: 36.4 },
      { id: 'circle_disc', shapeKey: 'disc', prob: 24.8 },
      { id: 'fireball', prob: 19.5 },
    ],
    factors: [
      { key: 'nightTime', weight: 27 },
      { key: 'cloudCover', weight: 22 },
      { key: 'brightness', weight: 19 },
      { key: 'moonPhase', weight: 14 },
      { key: 'baseProximity', weight: 10 },
      { key: 'velocity', weight: 8 },
    ],
    specialHighDays: {
      1: {
        reason: 'คืนฉลองปีใหม่ มีการสังเกตการณ์ท้องฟ้าทั่วประเทศหนาแน่นเป็นพิเศษ',
        sky: 'ฟ้าโปร่ง อากาศเย็นสบาย',
        peak: '21:30 - 00:15 น.',
        shape: 'fireball',
      },
      3: {
        reason: 'ใกล้จุดสูงสุดฝนดาวตกควอดรานติดส์ มีโอกาสพบวัตถุเรืองแสงปะปนสูง',
        sky: 'ความชื้นต่ำ ทัศนวิสัยดีเยี่ยม',
        peak: '22:00 - 01:00 น.',
        shape: 'fireball',
      },
      18: {
        reason: 'คืนเดือนมืด (New Moon) ท้องฟ้ามืดสนิทเหมาะแก่การส่องวัตถุแสงสลัว',
        sky: 'คืนเดือนมืด ไร้แสงจันทร์รบกวน',
        peak: '20:45 - 23:15 น.',
        shape: 'light',
      },
      24: {
        reason: 'คืนวันเสาร์ปลายเดือน ความกดอากาศสูงทำให้เมฆชั้นต่ำบางตา',
        sky: 'ฟ้าใส ลมสงบ',
        peak: '20:30 - 22:30 น.',
        shape: 'disc',
      },
    },
  },
  {
    month: 2,
    nameThai: 'กุมภาพันธ์',
    shortThai: 'ก.พ.',
    predictedSightings: 407,
    prevMonthCount: 521,
    margin: 21,
    activityLevel: 'สงบผ่อนคลาย',
    activityBadgeType: 'calm',
    activityScore: 52,
    peakHours: '20:00 - 22:15 น.',
    catMonthQuote:
      'กุมภาพันธ์เป็นเดือนที่จานบินขี้อายที่สุดของปี~ แต่คืนวาเลนไทน์และคืนเดือนมืดยังมีลุ้นดวงไฟคู่รักนะเมี้ยว 💕🌟',
    shapes: [
      { id: 'light', prob: 35.2 },
      { id: 'triangle', prob: 23.6 },
      { id: 'sphere', prob: 18.4 },
    ],
    factors: [
      { key: 'cloudCover', weight: 28 },
      { key: 'nightTime', weight: 24 },
      { key: 'brightness', weight: 17 },
      { key: 'baseProximity', weight: 13 },
      { key: 'velocity', weight: 10 },
      { key: 'moonPhase', weight: 8 },
    ],
    specialHighDays: {
      14: {
        reason: 'คืนวันเสาร์วาเลนไทน์ ผู้คนออกชมวิวกลางแจ้งยามค่ำเพิ่มขึ้นมาก',
        sky: 'โปร่งใส เมฆบางส่วน',
        peak: '20:00 - 22:30 น.',
        shape: 'light',
      },
      17: {
        reason: 'คืนเดือนมืดกุมภาพันธ์ สังเกตขอบยานทรงสามเหลี่ยมได้ง่ายกว่าปกติ',
        sky: 'คืนเดือนมืด ฟ้าใส',
        peak: '21:00 - 23:00 น.',
        shape: 'triangle',
      },
      28: {
        reason: 'สุดสัปดาห์ส่งท้ายฤดูหนาว ทัศนวิสัยเหนือเขตชานเมืองเปิดโล่ง',
        sky: 'ลมสงบ ไร้หมอกควัน',
        peak: '20:30 - 22:45 น.',
        shape: 'sphere',
      },
    },
  },
  {
    month: 3,
    nameThai: 'มีนาคม',
    shortThai: 'มี.ค.',
    predictedSightings: 409,
    prevMonthCount: 407,
    margin: 22,
    activityLevel: 'สงบผ่อนคลาย',
    activityBadgeType: 'calm',
    activityScore: 54,
    peakHours: '20:30 - 22:45 น.',
    catMonthQuote:
      'เข้าสู่วสันตวิษุวัต (Equinox) กลางวันยาวเท่ากลางคืน! ทรงจานบินคลาสสิกเริ่มขยับตัวออกสำรวจแล้วเมี้ยว 🌱🛸',
    shapes: [
      { id: 'light', prob: 33.8 },
      { id: 'disc', prob: 25.4 },
      { id: 'triangle', prob: 20.1 },
    ],
    factors: [
      { key: 'nightTime', weight: 26 },
      { key: 'velocity', weight: 21 },
      { key: 'cloudCover', weight: 19 },
      { key: 'brightness', weight: 15 },
      { key: 'baseProximity', weight: 11 },
      { key: 'moonPhase', weight: 8 },
    ],
    specialHighDays: {
      19: {
        reason: 'คืนเดือนมืดก่อนวันวสันตวิษุวัต ท้องฟ้ามืดลึกยาวนานเหมาะส่องกล้อง',
        sky: 'มืดสนิท ดาวชัดเจน',
        peak: '21:00 - 23:30 น.',
        shape: 'disc',
      },
      21: {
        reason: 'ช่วงวสันตวิษุวัต (Spring Equinox) ชั้นบรรยากาศนิ่งและโปร่งเป็นพิเศษ',
        sky: 'ฟ้าเปิด ทัศนวิสัยไกล',
        peak: '20:30 - 22:45 น.',
        shape: 'triangle',
      },
      28: {
        reason: 'คืนวันเสาร์ปลายเดือน อากาศเริ่มอบอุ่นทำให้นักดูดาวตั้งแคมป์มากขึ้น',
        sky: 'เมฆน้อย อากาศอบอุ่น',
        peak: '21:00 - 23:15 น.',
        shape: 'light',
      },
    },
  },
  {
    month: 4,
    nameThai: 'เมษายน',
    shortThai: 'เม.ย.',
    predictedSightings: 448,
    prevMonthCount: 409,
    margin: 24,
    activityLevel: 'ปานกลาง',
    activityBadgeType: 'moderate',
    activityScore: 61,
    peakHours: '21:00 - 23:15 น.',
    catMonthQuote:
      'เมษายนสัญญาณเริ่มคึกคักขึ้น +9.5%! ช่วงปลายเดือนมีฝนดาวตกไลริดส์ จับตาดูทรงซิการ์และลูกไฟให้ดีนะเมี้ยว 🌠🐾',
    shapes: [
      { id: 'light', prob: 34.0 },
      { id: 'fireball', prob: 23.9 },
      { id: 'cigar', prob: 18.7 },
    ],
    factors: [
      { key: 'brightness', weight: 26 },
      { key: 'nightTime', weight: 23 },
      { key: 'cloudCover', weight: 18 },
      { key: 'velocity', weight: 14 },
      { key: 'moonPhase', weight: 11 },
      { key: 'baseProximity', weight: 8 },
    ],
    specialHighDays: {
      11: {
        reason: 'คืนวันเสาร์กลางฤดูใบไม้ผลิ แนวเมฆสูงเปิดช่องให้เห็นวัตถุทรงยาว',
        sky: 'ฟ้าเปิดช่วงหัวค่ำ',
        peak: '20:45 - 22:45 น.',
        shape: 'cigar',
      },
      17: {
        reason: 'คืนเดือนมืดเมษายน ลดแสงรบกวนรอบขอบฟ้าได้มากกว่า 90%',
        sky: 'คืนเดือนมืด ฟ้าโปร่ง',
        peak: '21:15 - 23:30 น.',
        shape: 'light',
      },
      22: {
        reason: 'พีคฝนดาวตกไลริดส์ (Lyrids) มักมีรายงานลูกไฟและวัตถุบินความเร็วสูงพุ่งขึ้น',
        sky: 'โปร่งใส เหมาะดูดาวตก',
        peak: '22:00 - 00:30 น.',
        shape: 'fireball',
      },
      25: {
        reason: 'สุดสัปดาห์หลังฝนดาวตก นักดาราศาสตร์สมัครเล่นยังเฝ้าสังเกตการณ์ต่อเนื่อง',
        sky: 'ลมสงบ เมฆบาง',
        peak: '21:00 - 23:00 น.',
        shape: 'light',
      },
    },
  },
  {
    month: 5,
    nameThai: 'พฤษภาคม',
    shortThai: 'พ.ค.',
    predictedSightings: 468,
    prevMonthCount: 448,
    margin: 25,
    activityLevel: 'ปานกลาง',
    activityBadgeType: 'moderate',
    activityScore: 64,
    peakHours: '21:00 - 23:30 น.',
    catMonthQuote:
      'พฤษภาคมอุ่นเครื่องก่อนเข้าซัมเมอร์! ยานทรงสามเหลี่ยมเริ่มขยับขึ้นมาติด Top 2 แล้ว เตรียมสมุดจดไว้เลยเมี้ยว 📓🔺',
    shapes: [
      { id: 'light', prob: 34.6 },
      { id: 'triangle', prob: 26.2 },
      { id: 'sphere', prob: 19.3 },
    ],
    factors: [
      { key: 'nightTime', weight: 27 },
      { key: 'baseProximity', weight: 21 },
      { key: 'cloudCover', weight: 18 },
      { key: 'velocity', weight: 14 },
      { key: 'brightness', weight: 12 },
      { key: 'moonPhase', weight: 8 },
    ],
    specialHighDays: {
      6: {
        reason: 'ช่วงฝนดาวตกอีตาอควอริดส์ กระตุ้นการแหงนมองฟ้าช่วงค่ำถึงเช้ามืด',
        sky: 'ทัศนวิสัยดี เมฆน้อย',
        peak: '21:30 - 00:00 น.',
        shape: 'light',
      },
      16: {
        reason: 'คืนวันเสาร์ตรงกับคืนเดือนมืดพอดี! โอกาสทองระดับ 5 ดาวของเดือนนี้',
        sky: 'คืนเดือนมืดสนิท ฟ้าใสกิ๊ง',
        peak: '21:00 - 23:45 น.',
        shape: 'triangle',
      },
      24: {
        reason: 'ช่วงวันหยุดยาวปลายเดือน (Memorial Weekend) กิจกรรมแคมป์ปิ้งคึกคักมาก',
        sky: 'อากาศอบอุ่น ฟ้าโปร่ง',
        peak: '21:15 - 23:30 น.',
        shape: 'sphere',
      },
      30: {
        reason: 'คืนวันเสาร์สิ้นเดือน แนวอากาศอุ่นทำให้ผู้คนพักผ่อนกลางแจ้งดึกขึ้น',
        sky: 'ลมเบา ท้องฟ้าเปิด',
        peak: '21:00 - 23:15 น.',
        shape: 'triangle',
      },
    },
  },
  {
    month: 6,
    nameThai: 'มิถุนายน',
    shortThai: 'มิ.ย.',
    predictedSightings: 602,
    prevMonthCount: 468,
    margin: 31,
    activityLevel: 'คึกคักมาก',
    activityBadgeType: 'high',
    activityScore: 82,
    peakHours: '21:30 - 23:45 น.',
    catMonthQuote:
      'เข้าสู่ฤดูร้อนปุ๊บ กราฟพุ่งทะยาน +28.6% เลยเมี้ยว! เดือนนี้ทรงจานบินคลาสสิกและสามเหลี่ยมออกบินโชว์ตัวกันคึกคักสุดๆ ☀️🛸',
    shapes: [
      { id: 'light', prob: 35.1 },
      { id: 'disc', prob: 27.4 },
      { id: 'triangle', prob: 21.8 },
    ],
    factors: [
      { key: 'nightTime', weight: 29 },
      { key: 'cloudCover', weight: 23 },
      { key: 'brightness', weight: 17 },
      { key: 'velocity', weight: 13 },
      { key: 'moonPhase', weight: 10 },
      { key: 'baseProximity', weight: 8 },
    ],
    specialHighDays: {
      6: {
        reason: 'เสาร์แรกของฤดูร้อน ท้องฟ้าปลอดโปร่งยาวนานหลังพลบค่ำ',
        sky: 'ฟ้าใสไร้เมฆฝน',
        peak: '21:30 - 23:30 น.',
        shape: 'disc',
      },
      14: {
        reason: 'คืนเดือนมืดมิถุนายน มองเห็นทางช้างเผือกและแสงไฟแปลกปลอมได้ชัดมาก',
        sky: 'คืนเดือนมืด ทัศนวิสัยเยี่ยม',
        peak: '21:30 - 00:00 น.',
        shape: 'light',
      },
      20: {
        reason: 'คืนวันเสาร์ครีษมายัน (Summer Solstice) คึกคักด้วยเทศกาลดูดาวฤดูร้อน',
        sky: 'อบอุ่น ท้องฟ้าโปร่งโล่ง',
        peak: '21:45 - 00:15 น.',
        shape: 'disc',
      },
      24: {
        reason: 'วันครบรอบประวัติศาสตร์การรายงานจานบินยุคใหม่ (World UFO Day ดั้งเดิม)',
        sky: 'เมฆบาง ลมสงบ',
        peak: '21:15 - 23:30 น.',
        shape: 'triangle',
      },
      27: {
        reason: 'เสาร์สุดท้ายก่อนเข้าเดือนพีค กระแสการสังเกตการณ์พุ่งสูงต่อเนื่อง',
        sky: 'ฟ้าเปิด 90%',
        peak: '21:30 - 23:45 น.',
        shape: 'light',
      },
    },
  },
  {
    month: 7,
    nameThai: 'กรกฎาคม',
    shortThai: 'ก.ค.',
    predictedSightings: 751,
    prevMonthCount: 602,
    margin: 38,
    activityLevel: 'พีคสูงสุดแห่งปี 🔥',
    activityBadgeType: 'peak',
    activityScore: 98,
    peakHours: '21:15 - 23:55 น.',
    catMonthQuote:
      'ว้าวซ่าเมี้ยว!! กรกฎาคมคือแชมป์อันดับ 1 แห่งปี 2026 (คาดการณ์ 751 ครั้ง)! มีทั้ง World UFO Day 2 ก.ค. และคืนดูดาวฤดูร้อน ห้ามพลาดเด็ดขาด! 🚨😻🛸',
    shapes: [
      { id: 'fireball', prob: 34.8 },
      { id: 'triangle', prob: 28.5 },
      { id: 'light', prob: 22.9 },
    ],
    factors: [
      { key: 'nightTime', weight: 31 },
      { key: 'brightness', weight: 24 },
      { key: 'cloudCover', weight: 18 },
      { key: 'moonPhase', weight: 11 },
      { key: 'velocity', weight: 9 },
      { key: 'baseProximity', weight: 7 },
    ],
    specialHighDays: {
      2: {
        reason: 'วัน UFO โลก (World UFO Day) นักส่องฟ้าทั่วโลกตั้งกล้องพร้อมกันคึกคักที่สุด',
        sky: 'ฟ้าโปร่งใส ทัศนวิสัยไกล',
        peak: '21:00 - 23:45 น.',
        shape: 'triangle',
      },
      4: {
        reason: 'คืนเทศกาลฤดูร้อน 4 กรกฎาคม มีรายงานลูกไฟและวัตถุเรืองแสงสูงสุดแห่งปี!',
        sky: 'อบอุ่น ผู้คนชมฟ้าหนาแน่น',
        peak: '21:00 - 00:30 น.',
        shape: 'fireball',
      },
      11: {
        reason: 'คืนวันเสาร์กลางฤดูร้อน แนวความกดอากาศเปิดให้เห็นดาวชัดเจนทั่วภูมิภาค',
        sky: 'เมฆน้อย ลมอ่อน',
        peak: '21:30 - 23:45 น.',
        shape: 'triangle',
      },
      14: {
        reason: 'คืนเดือนมืดกรกฎาคม มืดสนิทไร้แสงจันทร์ เหมาะแก่การสังเกตการณ์ระดับสูงสุด',
        sky: 'คืนเดือนมืด ท้องฟ้าโปร่ง 95%',
        peak: '21:30 - 00:00 น.',
        shape: 'light',
      },
      18: {
        reason: 'สุดสัปดาห์หลังเดือนมืด ทางช้างเผือกเด่นชัด พบรูปทรงสามเหลี่ยมบ่อยเป็นพิเศษ',
        sky: 'ฟ้าใส ไร้เมฆชั้นต่ำ',
        peak: '21:15 - 23:30 น.',
        shape: 'triangle',
      },
      29: {
        reason: 'พีคฝนดาวตกเดลตาอควอริดส์ เสริมโอกาสพบเห็นทรงลูกไฟพลาสมาพุ่งสูง',
        sky: 'โปร่งโล่ง เหมาะถ่ายภาพฟ้ามืด',
        peak: '22:00 - 00:30 น.',
        shape: 'fireball',
      },
    },
  },
  {
    month: 8,
    nameThai: 'สิงหาคม',
    shortThai: 'ส.ค.',
    predictedSightings: 730,
    prevMonthCount: 751,
    margin: 36,
    activityLevel: 'คึกคักมากเป็นพิเศษ',
    activityBadgeType: 'peak',
    activityScore: 94,
    peakHours: '21:00 - 23:45 น.',
    catMonthQuote:
      'สิงหาคมร้อนแรงเป็นอันดับ 2 ของปี (730 ครั้ง)! มีทั้งฝนดาวตกเพอร์ซีอิดส์และคืนเดือนมืดวันที่ 12 ส.ค. เตรียมเก้าอี้สนามรอดูได้เลยเมี้ยว 🌠🛸',
    shapes: [
      { id: 'light', prob: 35.4 },
      { id: 'fireball', prob: 27.9 },
      { id: 'disc', prob: 21.3 },
    ],
    factors: [
      { key: 'nightTime', weight: 30 },
      { key: 'cloudCover', weight: 22 },
      { key: 'brightness', weight: 21 },
      { key: 'moonPhase', weight: 12 },
      { key: 'velocity', weight: 9 },
      { key: 'baseProximity', weight: 6 },
    ],
    specialHighDays: {
      8: {
        reason: 'คืนวันเสาร์ต้นเดือนสิงหาคม อากาศอบอุ่นเหมาะแก่การตั้งกล้องดูดาว',
        sky: 'ฟ้าเปิด ลมสงบ',
        peak: '21:00 - 23:30 น.',
        shape: 'disc',
      },
      12: {
        reason: 'คืนเดือนมืดซ้อนทับพีคฝนดาวตกเพอร์ซีอิดส์! ท้องฟ้ามืดสนิทและคึกคักสุดขีด',
        sky: 'คืนเดือนมืด ฟ้าโปร่งระดับเพชร',
        peak: '21:30 - 01:00 น.',
        shape: 'fireball',
      },
      13: {
        reason: 'ต่อเนื่องเพอร์ซีอิดส์คืนที่สอง รายงานวัตถุเรืองแสงและจานบินพุ่งสูงทั่วพื้นที่',
        sky: 'มืดลึก ไร้แสงจันทร์กวน',
        peak: '21:30 - 00:30 น.',
        shape: 'light',
      },
      22: {
        reason: 'คืนวันเสาร์ปลายฤดูร้อน ทัศนวิสัยเหนือแนวภูเขาและชายฝั่งชัดเจนมาก',
        sky: 'โปร่งใส ความชื้นปานกลาง',
        peak: '21:00 - 23:15 น.',
        shape: 'disc',
      },
      29: {
        reason: 'สุดสัปดาห์ส่งท้ายซัมเมอร์ นักดูดาวรวมตัวส่งท้ายฤดูกาลคับคั่ง',
        sky: 'เมฆบาง ฟ้าเปิดช่วงดึก',
        peak: '21:00 - 23:30 น.',
        shape: 'light',
      },
    },
  },
  {
    month: 9,
    nameThai: 'กันยายน',
    shortThai: 'ก.ย.',
    predictedSightings: 662,
    prevMonthCount: 730,
    margin: 33,
    activityLevel: 'คึกคักมาก',
    activityBadgeType: 'high',
    activityScore: 84,
    peakHours: '20:30 - 23:00 น.',
    catMonthQuote:
      'กันยายนเริ่มเข้าฤดูใบไม้ร่วง ฟ้ามืดไวขึ้นทำให้นั่งส่อง UFO ได้ตั้งแต่สองทุ่มครึ่ง! ทรงสามเหลี่ยมกลับมาแรงมากเมี้ยว 🍂🔺',
    shapes: [
      { id: 'triangle', prob: 33.7 },
      { id: 'light', prob: 29.8 },
      { id: 'sphere', prob: 19.6 },
    ],
    factors: [
      { key: 'nightTime', weight: 28 },
      { key: 'cloudCover', weight: 24 },
      { key: 'baseProximity', weight: 16 },
      { key: 'brightness', weight: 14 },
      { key: 'velocity', weight: 10 },
      { key: 'moonPhase', weight: 8 },
    ],
    specialHighDays: {
      5: {
        reason: 'เสาร์ต้นเดือนช่วงวันหยุดแรงงานสากล ผู้คนเดินทางพักผ่อนนอกเมืองสูง',
        sky: 'ฟ้าใส อากาศเย็นสบาย',
        peak: '20:30 - 23:15 น.',
        shape: 'triangle',
      },
      11: {
        reason: 'คืนเดือนมืดกันยายน มืดเร็วและไร้แสงจันทร์ เหมาะส่องวัตถุบินระดับต่ำ',
        sky: 'คืนเดือนมืด ท้องฟ้าเปิด',
        peak: '20:30 - 23:00 น.',
        shape: 'triangle',
      },
      19: {
        reason: 'คืนวันเสาร์ก่อนศารทวิษุวัต อากาศแห้งทำให้แสงดาวและวัตถุลอยฟ้าคมชัด',
        sky: 'อากาศแห้ง ทัศนวิสัยดีมาก',
        peak: '20:45 - 22:45 น.',
        shape: 'sphere',
      },
      23: {
        reason: 'วันศารทวิษุวัต (Autumn Equinox) สมดุลแสงอาทิตย์-มืดเอื้อต่อการดูฟ้าหัวค่ำ',
        sky: 'ลมสงบ เมฆน้อย',
        peak: '20:15 - 22:30 น.',
        shape: 'light',
      },
    },
  },
  {
    month: 10,
    nameThai: 'ตุลาคม',
    shortThai: 'ต.ค.',
    predictedSightings: 652,
    prevMonthCount: 662,
    margin: 32,
    activityLevel: 'คึกคักมาก',
    activityBadgeType: 'high',
    activityScore: 81,
    peakHours: '20:00 - 22:45 น.',
    catMonthQuote:
      'ตุลาคมเดือนแห่งความลึกลับและฮาโลวีน! 🎃👻 สถิติยังทรงตัวสูงถึง 652 ครั้ง แถมคืน 31 ต.ค. มีลุ้นเจอจานบินมาแจกลูกกวาดด้วยนะเมี้ยว!',
    shapes: [
      { id: 'light', prob: 34.2 },
      { id: 'triangle', prob: 27.6 },
      { id: 'fireball', prob: 20.4 },
    ],
    factors: [
      { key: 'nightTime', weight: 27 },
      { key: 'brightness', weight: 22 },
      { key: 'cloudCover', weight: 20 },
      { key: 'baseProximity', weight: 13 },
      { key: 'moonPhase', weight: 10 },
      { key: 'velocity', weight: 8 },
    ],
    specialHighDays: {
      10: {
        reason: 'คืนเดือนมืดตรงกับวันเสาร์ที่ 10 ต.ค.! ท้องฟ้ามืดสนิทระดับเพอร์เฟกต์',
        sky: 'คืนเดือนมืด ฟ้าโปร่งใส',
        peak: '20:00 - 23:00 น.',
        shape: 'triangle',
      },
      21: {
        reason: 'พีคฝนดาวตกโอไรออนิดส์ มีรายงานลูกไฟสีเขียว-ส้มควบคู่วัตถุเรืองแสงสูง',
        sky: 'อากาศเย็น ฟ้าใส',
        peak: '21:30 - 00:15 น.',
        shape: 'fireball',
      },
      24: {
        reason: 'คืนวันเสาร์ปลายตุลาคม ชั้นบรรยากาศแห้งและโปร่งหลังแนวความกดอากาศ',
        sky: 'ไร้หมอก ทัศนวิสัยไกล',
        peak: '20:15 - 22:45 น.',
        shape: 'light',
      },
      31: {
        reason: 'คืนวันเสาร์ฮาโลวีน! ผู้คนออกทำกิจกรรมกลางคืนหนาแน่น รายงานพุ่งทุกปี',
        sky: 'โปร่งสลับเมฆบาง ได้ฟีลลึกลับ',
        peak: '19:45 - 23:30 น.',
        shape: 'triangle',
      },
    },
  },
  {
    month: 11,
    nameThai: 'พฤศจิกายน',
    shortThai: 'พ.ย.',
    predictedSightings: 656,
    prevMonthCount: 652,
    margin: 33,
    activityLevel: 'คึกคักมาก',
    activityBadgeType: 'high',
    activityScore: 82,
    peakHours: '19:30 - 22:30 น.',
    catMonthQuote:
      'พฤศจิกายนฟ้ามืดตั้งแต่หัวค่ำ แหงนมองฟ้าได้เร็วขึ้นไม่ต้องนอนดึก! ทรงจานบินและทรงซิการ์โผล่มาให้เห็นบ่อยเลยเมี้ยว 🧣🛸',
    shapes: [
      { id: 'light', prob: 33.9 },
      { id: 'disc', prob: 26.1 },
      { id: 'cigar', prob: 20.2 },
    ],
    factors: [
      { key: 'cloudCover', weight: 26 },
      { key: 'nightTime', weight: 25 },
      { key: 'brightness', weight: 19 },
      { key: 'velocity', weight: 12 },
      { key: 'baseProximity', weight: 10 },
      { key: 'moonPhase', weight: 8 },
    ],
    specialHighDays: {
      9: {
        reason: 'คืนเดือนมืดพฤศจิกายน ท้องฟ้ามืดลึกตั้งแต่ 19:30 น. สังเกตการณ์ง่ายมาก',
        sky: 'คืนเดือนมืด อากาศเย็นใส',
        peak: '19:30 - 22:15 น.',
        shape: 'disc',
      },
      14: {
        reason: 'คืนวันเสาร์กลางเดือน ใกล้ช่วงฝนดาวตกลีโอนิดส์เริ่มกระจายตัว',
        sky: 'ฟ้าโปร่ง ความชื้นต่ำ',
        peak: '20:00 - 22:45 น.',
        shape: 'cigar',
      },
      17: {
        reason: 'พีคฝนดาวตกลีโอนิดส์ (Leonids) นักดูดาวตั้งกล้องส่องท้องฟ้าทั่วภูมิภาค',
        sky: 'มืดโปร่ง ดาวคมชัด',
        peak: '21:00 - 00:00 น.',
        shape: 'light',
      },
      28: {
        reason: 'สุดสัปดาห์วันหยุดขอบคุณพระเจ้า ครอบครัวรวมตัวชานเมืองและสังเกตฟ้าค่ำ',
        sky: 'อากาศหนาวใส ลมเบา',
        peak: '19:45 - 22:30 น.',
        shape: 'disc',
      },
    },
  },
  {
    month: 12,
    nameThai: 'ธันวาคม',
    shortThai: 'ธ.ค.',
    predictedSightings: 648,
    prevMonthCount: 656,
    margin: 34,
    activityLevel: 'คึกคักส่งท้ายปี 🎄',
    activityBadgeType: 'high',
    activityScore: 80,
    peakHours: '19:30 - 22:45 น.',
    catMonthQuote:
      'ธันวาคมส่งท้ายปี 2026 อย่างอบอุ่น! มีทั้งฝนดาวตกเจมินิดส์ลูกใหญ่และเทศกาลคริสต์มาส-ปีใหม่ ระวังสับสนกวางเรนเดียร์กับจานบินนะเมี้ยว 🎅🛸✨',
    shapes: [
      { id: 'fireball', prob: 33.5 },
      { id: 'light', prob: 30.2 },
      { id: 'sphere', prob: 19.8 },
    ],
    factors: [
      { key: 'brightness', weight: 27 },
      { key: 'nightTime', weight: 25 },
      { key: 'cloudCover', weight: 20 },
      { key: 'moonPhase', weight: 11 },
      { key: 'velocity', weight: 9 },
      { key: 'baseProximity', weight: 8 },
    ],
    specialHighDays: {
      9: {
        reason: 'คืนเดือนมืดธันวาคม มืดยาวนานที่สุดของปี เหมาะส่องวัตถุเรืองแสงทุกชนิด',
        sky: 'คืนเดือนมืด หนาวโปร่ง',
        peak: '19:30 - 22:30 น.',
        shape: 'light',
      },
      14: {
        reason: 'พีคฝนดาวตกเจมินิดส์ (Geminids) ลูกไฟหลากสีปะปนรายงานวัตถุลึกลับสูงมาก',
        sky: 'ฟ้าใสกิ๊ง ทัศนวิสัยดีเยี่ยม',
        peak: '20:30 - 00:30 น.',
        shape: 'fireball',
      },
      24: {
        reason: 'คืนคริสต์มาสอีฟ ผู้คนแหงนมองฟ้ายามค่ำพร้อมกิจกรรมเฉลิมฉลองทั่วพื้นที่',
        sky: 'อากาศเย็น ฟ้าโปร่งบางส่วน',
        peak: '20:00 - 23:00 น.',
        shape: 'sphere',
      },
      31: {
        reason: 'คืนส่งท้ายปีเก่า 2026 ต้อนรับปีใหม่ กิจกรรมกลางแจ้งยามดึกคึกคักสูงสุด',
        sky: 'โปร่งใส คึกคักทั่วประเทศ',
        peak: '21:00 - 00:30 น.',
        shape: 'fireball',
      },
    },
  },
];

// ฟังก์ชันสร้างข้อมูลรายวันให้ผลรวมตรงกับ predictedSightings รายเดือนแบบเป๊ะ 100%
function generateConsistentDays(config) {
  const year = 2026;
  const monthIdx = config.month - 1;
  const daysInMonth = new Date(year, config.month, 0).getDate();
  const startWeekday = new Date(year, monthIdx, 1).getDay(); // 0=อาทิตย์ ... 6=เสาร์

  const rawWeights = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const wd = (startWeekday + d - 1) % 7;
    const isWeekend = wd === 5 || wd === 6; // ศุกร์, เสาร์
    const isSunday = wd === 0;
    const special = config.specialHighDays[d];

    // Deterministic wave + weekend boost + special astro event boost
    const pseudoWave = Math.sin(d * 1.37 + config.month * 0.85) * 0.16;
    let weight = 1.0 + pseudoWave;
    if (isWeekend) weight += 0.28;
    if (isSunday) weight += 0.1;
    if (special) weight += 0.62;

    rawWeights.push({ day: d, weekday: wd, weight: Math.max(0.45, weight), special });
  }

  const weightSum = rawWeights.reduce((acc, item) => acc + item.weight, 0);
  const exactCounts = rawWeights.map((item) => (item.weight / weightSum) * config.predictedSightings);
  const intCounts = exactCounts.map((val) => Math.max(1, Math.floor(val)));

  let remainder = config.predictedSightings - intCounts.reduce((a, b) => a + b, 0);
  // แจกจ่ายเศษที่เหลือตามลำดับทศนิยมสูงสุด (Largest Remainder Method)
  const remaindersOrder = exactCounts
    .map((val, idx) => ({ idx, frac: val - intCounts[idx] }))
    .sort((a, b) => b.frac - a.frac);

  let ptr = 0;
  while (remainder > 0) {
    intCounts[remaindersOrder[ptr % remaindersOrder.length].idx] += 1;
    remainder -= 1;
    ptr += 1;
  }
  while (remainder < 0) {
    const candidateIdx = remaindersOrder[remaindersOrder.length - 1 - (ptr % remaindersOrder.length)].idx;
    if (intCounts[candidateIdx] > 1) {
      intCounts[candidateIdx] -= 1;
      remainder += 1;
    }
    ptr += 1;
  }

  // กำหนดระดับความน่าจะเป็น HIGH / MEDIUM / LOW อย่างสมดุลและสมเหตุสมผล
  const sortedVals = [...intCounts].sort((a, b) => b - a);
  const highThreshold = sortedVals[Math.min(5, Math.floor(daysInMonth * 0.2))];
  const medThreshold = sortedVals[Math.floor(daysInMonth * 0.58)];

  const topShapeKey = config.shapes[0].shapeKey || config.shapes[0].id;
  const secondShapeKey = config.shapes[1].shapeKey || config.shapes[1].id;
  const thirdShapeKey = config.shapes[2].shapeKey || config.shapes[2].id;

  return rawWeights.map((item, idx) => {
    const count = intCounts[idx];
    const isSpecial = Boolean(item.special);
    let risk = 'LOW';
    if (isSpecial || count >= highThreshold) {
      risk = 'HIGH';
    } else if (count >= medThreshold) {
      risk = 'MEDIUM';
    }

    const shapeChoice = item.special?.shape
      ? item.special.shape
      : risk === 'HIGH'
      ? topShapeKey
      : idx % 2 === 0
      ? secondShapeKey
      : thirdShapeKey;

    const defaultReasons = {
      HIGH: 'สุดสัปดาห์ท้องฟ้าเปิดและทัศนวิสัยดี มีผู้สังเกตการณ์ยามค่ำหนาแน่นกว่าวันปกติ',
      MEDIUM: 'สภาพอากาศโปร่งสลับเมฆบาง มีโอกาสพบแสงไฟลอยตัวช่วงหลังสามทุ่ม',
      LOW: 'มีแสงจันทร์หรือเมฆชั้นต่ำรบกวนบางส่วน เหมาะกับการส่องด้วยกล้องสองตา',
    };

    const defaultSkies = {
      HIGH: 'ฟ้าโปร่ง ทัศนวิสัยดีมาก',
      MEDIUM: 'เมฆบางส่วน ลมสงบ',
      LOW: 'มีเมฆปกคลุมบางช่วง',
    };

    const catTips = {
      HIGH: 'เมี้ยวตาโต!! วันนี้โอกาสพบสูงปรี๊ด เตรียมกล้องและช็อกโกแลตร้อนออกไปส่องฟ้ากันเถอะ! 🤩🛸',
      MEDIUM: 'คืนนี้มีลุ้นกำลังดีเลยเมี้ยว~ ลองมองไปทางทิศตะวันตกเฉียงเหนือช่วงหลัง 3 ทุ่มดูนะ! 🐾✨',
      LOW: 'คืนนี้จานบินอาจจะพักผ่อนเยอะหน่อย นอนดูดาวชิลๆ ริมหน้าต่างกับน้องเหมียวก็ได้นะเมี้ยว 😺🌙',
    };

    return {
      day: item.day,
      weekdayIndex: item.weekday,
      weekdayShort: THAI_WEEKDAYS_SHORT[item.weekday],
      weekdayFull: THAI_WEEKDAYS_FULL[item.weekday],
      predictedCount: count,
      risk,
      likelyShape: shapeChoice,
      peakWindow: item.special?.peak || config.peakHours,
      skyCondition: item.special?.sky || defaultSkies[risk],
      reason: item.special?.reason || defaultReasons[risk],
      isWatchlistHighlight: isSpecial,
      catTip: catTips[risk],
    };
  });
}

export const FORECAST_2026_DATA = RAW_MONTHS_CONFIG.map((cfg) => {
  const daysInMonth = new Date(2026, cfg.month, 0).getDate();
  const startWeekday = new Date(2026, cfg.month - 1, 1).getDay();
  const days = generateConsistentDays(cfg);

  const normalizedShapes = cfg.shapes.map((s) => {
    const key = s.shapeKey || s.id;
    return {
      ...SHAPE_META[key],
      prob: s.prob,
    };
  });

  const othersProb = Number(
    Math.max(0, 100 - normalizedShapes.reduce((sum, s) => sum + s.prob, 0)).toFixed(1)
  );

  const momDiff = cfg.predictedSightings - cfg.prevMonthCount;
  const momPct = Number(((momDiff / cfg.prevMonthCount) * 100).toFixed(1));

  const highDays = days.filter((d) => d.risk === 'HIGH');
  const watchlist = [
    ...highDays.filter((d) => d.isWatchlistHighlight),
    ...highDays.filter((d) => !d.isWatchlistHighlight),
  ].slice(0, 5);

  return {
    month: cfg.month,
    year: 2026,
    nameThai: cfg.nameThai,
    shortThai: cfg.shortThai,
    daysInMonth,
    startWeekday,
    predictedSightings: cfg.predictedSightings,
    prevMonthCount: cfg.prevMonthCount,
    momDiff,
    momPct,
    margin: cfg.margin,
    ciLow: cfg.predictedSightings - cfg.margin,
    ciHigh: cfg.predictedSightings + cfg.margin,
    activityLevel: cfg.activityLevel,
    activityBadgeType: cfg.activityBadgeType,
    activityScore: cfg.activityScore,
    peakHours: cfg.peakHours,
    catMonthQuote: cfg.catMonthQuote,
    topShapes: normalizedShapes,
    othersProb,
    factors: cfg.factors.map((f) => ({
      key: f.key,
      weight: f.weight,
      ...FACTOR_DESCRIPTIONS[f.key],
    })),
    days,
    highCount: highDays.length,
    mediumCount: days.filter((d) => d.risk === 'MEDIUM').length,
    lowCount: days.filter((d) => d.risk === 'LOW').length,
    watchlist,
  };
});

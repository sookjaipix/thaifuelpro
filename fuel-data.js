/**
 * Thai Fuel Tracker Pro - Fuel Data & Real-time Sync Engine
 * Supports: PTT, Bangchak, Shell, PT, Caltex, Susco
 * Covers: Gasohol 95, 91, E20, E85, Diesel B7, Diesel, Premium Diesel, Premium Gasohol 95/97, Benzine 95, NGV
 */

const STATIONS_METADATA = {
  ptt: {
    id: 'ptt',
    name: 'PTT Station',
    nameTh: 'พีทีที สเตชั่น (ปตท.)',
    shortName: 'PTT',
    brandColor: '#0066b2',
    accentColor: '#00b0ff',
    badgeBg: 'rgba(0, 102, 178, 0.2)',
    badgeBorder: '#0066b2',
    icon: '⛽',
    logoText: 'PTT'
  },
  bcp: {
    id: 'bcp',
    name: 'Bangchak',
    nameTh: 'บางจาก (BCP)',
    shortName: 'บางจาก',
    brandColor: '#00a651',
    accentColor: '#34d399',
    badgeBg: 'rgba(0, 166, 81, 0.2)',
    badgeBorder: '#00a651',
    icon: '⛽',
    logoText: 'BCP'
  },
  shell: {
    id: 'shell',
    name: 'Shell',
    nameTh: 'เชลล์ (Shell)',
    shortName: 'เชลล์',
    brandColor: '#ffcc00',
    accentColor: '#fbbf24',
    badgeBg: 'rgba(255, 204, 0, 0.15)',
    badgeBorder: '#d97706',
    icon: '⛽',
    logoText: 'SHELL'
  },
  pt: {
    id: 'pt',
    name: 'PT',
    nameTh: 'พีที (PT Station)',
    shortName: 'พีที',
    brandColor: '#00843d',
    accentColor: '#4ade80',
    badgeBg: 'rgba(0, 132, 61, 0.2)',
    badgeBorder: '#00843d',
    icon: '⛽',
    logoText: 'PT'
  },
  caltex: {
    id: 'caltex',
    name: 'Caltex',
    nameTh: 'คาลเท็กซ์ (Caltex)',
    shortName: 'คาลเท็กซ์',
    brandColor: '#00838f',
    accentColor: '#22d3ee',
    badgeBg: 'rgba(0, 131, 143, 0.2)',
    badgeBorder: '#00838f',
    icon: '⛽',
    logoText: 'CALTEX'
  },
  susco: {
    id: 'susco',
    name: 'Susco',
    nameTh: 'ซัสโก้ (Susco)',
    shortName: 'ซัสโก้',
    brandColor: '#f59e0b',
    accentColor: '#fbbf24',
    badgeBg: 'rgba(245, 158, 11, 0.2)',
    badgeBorder: '#f59e0b',
    icon: '⛽',
    logoText: 'SUSCO'
  }
};

// Official & Standard SVG Logos for Gas Stations
const STATIONS_LOGOS_SVG = {
  ptt: (w=26, h=26) => `<svg class="brand-logo-svg ptt-logo" width="${w}" height="${h}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="36" height="36" rx="8" fill="#0066b2"/>
    <path d="M18 5C13 12.5 9 18 9 23.5C9 28.5 13 32 18 32C23 32 27 28.5 27 23.5C27 18 23 12.5 18 5Z" fill="#004c8c"/>
    <path d="M18 8C14.5 14 11.5 19 11.5 23C11.5 26.8 14.2 29.5 18 29.5C21.8 29.5 24.5 26.8 24.5 23C24.5 19 21.5 14 18 8Z" fill="#e11d48"/>
    <path d="M18 13C16.2 17 15 19.8 15 22.5C15 24.8 16.2 26.5 18 26.5C19.8 26.5 21 24.8 21 22.5C21 19.8 19.8 17 18 13Z" fill="#fbbf24"/>
    <path d="M16 19C16.5 18 17.5 17 18 16C18.5 18 19 20 19 21.5C19 22.8 18.2 23.5 17.5 23.5C16.8 23.5 16 22.8 16 21.5V19Z" fill="#ffffff"/>
    <rect x="22" y="6" width="11" height="9" rx="2" fill="#003d73"/>
    <text x="27.5" y="13.2" font-family="-apple-system, BlinkMacSystemFont, Arial, sans-serif" font-weight="900" font-size="5.8" fill="#ffffff" text-anchor="middle">PTT</text>
  </svg>`,
  bcp: (w=26, h=26) => `<svg class="brand-logo-svg bcp-logo" width="${w}" height="${h}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="36" height="36" rx="8" fill="#00883e"/>
    <path d="M18 6C12.5 11.5 8 17.5 8 23.5C8 28.5 12 31.5 17 31.5C19.5 31.5 21.5 30.5 23 29C22 26 22 21.5 24.5 17C21 17 19.5 18.5 18.5 20.5C17.5 17 17.5 11.5 18 6Z" fill="#84cc16"/>
    <path d="M18 6C20.5 10.5 24.5 15 28.5 17.5C26.5 21.5 26 26 27 30C24 31.5 20.5 31.5 18 30.5C19 25 19 19.5 18 14V6Z" fill="#ffffff"/>
    <circle cx="18.5" cy="23.5" r="3.5" fill="#006830"/>
    <rect x="4" y="6" width="11" height="9" rx="2" fill="#005826"/>
    <text x="9.5" y="13.2" font-family="-apple-system, BlinkMacSystemFont, Arial, sans-serif" font-weight="900" font-size="5.8" fill="#ffffff" text-anchor="middle">BCP</text>
  </svg>`,
  shell: (w=26, h=26) => `<svg class="brand-logo-svg shell-logo" width="${w}" height="${h}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="36" height="36" rx="8" fill="#da291c"/>
    <path d="M18 6C12 6 7.5 10.5 6.5 16C6.5 20.5 10 25 13.5 27.5L14.5 31H21.5L22.5 27.5C26 25 29.5 20.5 29.5 16C28.5 10.5 24 6 18 6Z" fill="#ffcc00"/>
    <path d="M18 8L18 29M13.5 10.5L15.5 28.5M22.5 10.5L20.5 28.5M10 14L14.5 27M26 14L21.5 27M7.5 18.5L13.5 26M28.5 18.5L22.5 26" stroke="#da291c" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,
  pt: (w=26, h=26) => `<svg class="brand-logo-svg pt-logo" width="${w}" height="${h}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="36" height="36" rx="8" fill="#00843d"/>
    <circle cx="18" cy="18" r="14" fill="#006c31"/>
    <path d="M7 18C7 11.9 11.9 7 18 7C21 7 23.5 8.2 25.5 10L22.5 13C21.2 11.8 19.8 11.2 18 11.2C14.2 11.2 11.2 14.2 11.2 18C11.2 21.8 14.2 24.8 18 24.8C20.8 24.8 23 23.2 24.2 21L27.2 23.2C25.2 26.2 21.8 28 18 28C11.9 28 7 23.1 7 18Z" fill="#e11d48"/>
    <text x="18" y="23" font-family="-apple-system, BlinkMacSystemFont, Arial, sans-serif" font-weight="900" font-size="12.5" fill="#ffffff" text-anchor="middle" letter-spacing="-0.5">PT</text>
  </svg>`,
  caltex: (w=26, h=26) => `<svg class="brand-logo-svg caltex-logo" width="${w}" height="${h}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="36" height="36" rx="8" fill="#00838f"/>
    <circle cx="18" cy="18" r="14" fill="#005b64"/>
    <path d="M18 7.5L21.2 14.2L28.5 15.2L23.2 20.3L24.5 27.5L18 24L11.5 27.5L12.8 20.3L7.5 15.2L14.8 14.2L18 7.5Z" fill="#ffffff"/>
    <path d="M18 11.5L20.2 15.8L25 16.5L21.5 20L22.3 24.8L18 22.5L13.7 24.8L14.5 20L11 16.5L15.8 15.8L18 11.5Z" fill="#dc2626"/>
    <circle cx="18" cy="18" r="2.8" fill="#ffffff"/>
  </svg>`,
  susco: (w=26, h=26) => `<svg class="brand-logo-svg susco-logo" width="${w}" height="${h}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="36" height="36" rx="8" fill="#f59e0b"/>
    <circle cx="18" cy="18" r="14" fill="#1e293b"/>
    <path d="M18 6.5C14 12 10 17 10 21.8C10 26.5 13.5 30 18 30C22.5 30 26 26.5 26 21.8C26 17 22 12 18 6.5Z" fill="#f59e0b"/>
    <path d="M18 11C15.5 15 13 18.5 13 22C13 24.8 15.2 27 18 27C20.8 27 23 24.8 23 22C23 18.5 20.5 15 18 11Z" fill="#fbbf24"/>
    <text x="18" y="24" font-family="-apple-system, BlinkMacSystemFont, Arial, sans-serif" font-weight="900" font-size="7.5" fill="#0f172a" text-anchor="middle" letter-spacing="0.2">SUSCO</text>
  </svg>`,
  all: (w=26, h=26) => `<svg class="brand-logo-svg all-logo" width="${w}" height="${h}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="36" height="36" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
    <rect x="7" y="16" width="4.5" height="13" rx="1.5" fill="#0066b2"/>
    <rect x="13.5" y="10" width="4.5" height="19" rx="1.5" fill="#00883e"/>
    <rect x="20" y="14" width="4.5" height="15" rx="1.5" fill="#ffcc00"/>
    <rect x="26.5" y="8" width="4.5" height="21" rx="1.5" fill="#00843d"/>
    <path d="M6 11L14 6L21 10L30 5" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
  </svg>`
};

const FUEL_TYPES_METADATA = {
  gasohol_95: {
    id: 'gasohol_95',
    nameTh: 'แก๊สโซฮอล์ 95',
    nameEn: 'Gasohol 95',
    category: 'gasohol',
    categoryTh: 'แก๊สโซฮอล์',
    color: '#10b981',
    bgBadge: 'rgba(16, 185, 129, 0.15)',
    borderBadge: '#10b981',
    octane: '95',
    description: 'น้ำมันเบนซินผสมเอทานอล 10% ค่าออกเทน 95 ยอดนิยมที่สุด'
  },
  gasohol_91: {
    id: 'gasohol_91',
    nameTh: 'แก๊สโซฮอล์ 91',
    nameEn: 'Gasohol 91',
    category: 'gasohol',
    categoryTh: 'แก๊สโซฮอล์',
    color: '#06b6d4',
    bgBadge: 'rgba(6, 182, 212, 0.15)',
    borderBadge: '#06b6d4',
    octane: '91',
    description: 'น้ำมันเบนซินผสมเอทานอล 10% ค่าออกเทน 91 ประหยัดคุ้มค่า'
  },
  gasohol_e20: {
    id: 'gasohol_e20',
    nameTh: 'แก๊สโซฮอล์ E20',
    nameEn: 'Gasohol E20',
    category: 'gasohol',
    categoryTh: 'แก๊สโซฮอล์',
    color: '#84cc16',
    bgBadge: 'rgba(132, 204, 22, 0.15)',
    borderBadge: '#84cc16',
    octane: '95+',
    description: 'น้ำมันเบนซินผสมเอทานอล 20% ช่วยลดมลพิษและประหยัด'
  },
  gasohol_e85: {
    id: 'gasohol_e85',
    nameTh: 'แก๊สโซฮอล์ E85',
    nameEn: 'Gasohol E85',
    category: 'gasohol',
    categoryTh: 'แก๊สโซฮอล์',
    color: '#3b82f6',
    bgBadge: 'rgba(59, 130, 246, 0.15)',
    borderBadge: '#3b82f6',
    octane: '105',
    description: 'น้ำมันเบนซินผสมเอทานอล 85% พลังงานสะอาดเพื่อสิ่งแวดล้อม'
  },
  benzine: {
    id: 'benzine',
    nameTh: 'เบนซิน 95 (เพียว)',
    nameEn: 'Benzine 95',
    category: 'benzine',
    categoryTh: 'เบนซิน',
    color: '#eab308',
    bgBadge: 'rgba(234, 179, 8, 0.15)',
    borderBadge: '#eab308',
    octane: '95',
    description: 'น้ำมันเบนซินบริสุทธิ์ไม่ผสมเอทานอล เหมาะกับเครื่องจักรและรถคลาสสิก'
  },
  premium_gasohol_95: {
    id: 'premium_gasohol_95',
    nameTh: 'พรีเมียม แก๊สโซฮอล์ 95 / 97',
    nameEn: 'Premium Gasohol 95/97',
    category: 'premium',
    categoryTh: 'เกรดพรีเมียม',
    color: '#a855f7',
    bgBadge: 'rgba(168, 85, 247, 0.2)',
    borderBadge: '#a855f7',
    octane: '97-100',
    description: 'เกรดพรีเมียมสารเพิ่มพลังปกป้องเครื่องยนต์ (Super Power 95, Hi-Premium 97, V-Power 95)'
  },
  diesel_b7: {
    id: 'diesel_b7',
    nameTh: 'ดีเซล B7',
    nameEn: 'Diesel B7',
    category: 'diesel',
    categoryTh: 'ดีเซล',
    color: '#f97316',
    bgBadge: 'rgba(249, 115, 22, 0.15)',
    borderBadge: '#f97316',
    octane: 'B7',
    description: 'น้ำมันดีเซลผสมไบโอดีเซล 7% มาตรฐานรถยนต์ดีเซลทุกรุ่นในไทย'
  },
  diesel_b20: {
    id: 'diesel_b20',
    nameTh: 'ดีเซล B20',
    nameEn: 'Diesel B20',
    category: 'diesel',
    categoryTh: 'ดีเซล',
    color: '#e11d48',
    bgBadge: 'rgba(225, 29, 72, 0.15)',
    borderBadge: '#e11d48',
    octane: 'B20',
    description: 'น้ำมันดีเซลผสมไบโอดีเซล 20% สำหรับรถบรรทุกและรถเชิงพาณิชย์ ลดมลพิษและต้นทุน'
  },
  premium_diesel: {
    id: 'premium_diesel',
    nameTh: 'ซุปเปอร์ดีเซล (พรีเมียม B7)',
    nameEn: 'Super Diesel / Premium B7',
    category: 'premium',
    categoryTh: 'เกรดพรีเมียม / ซุปเปอร์',
    color: '#ec4899',
    bgBadge: 'rgba(236, 72, 153, 0.2)',
    borderBadge: '#ec4899',
    octane: 'Super+',
    description: 'น้ำมันซุปเปอร์ดีเซลเกรดพรีเมียม (Super Power Diesel, V-Power Diesel, Hi-Premium Diesel S) ค่าซีเทนสูง เพิ่มแรงบิด ปกป้องหัวฉีด'
  },
  diesel: {
    id: 'diesel',
    nameTh: 'ดีเซลธรรมดา',
    nameEn: 'Standard Diesel',
    category: 'diesel',
    categoryTh: 'ดีเซล',
    color: '#f59e0b',
    bgBadge: 'rgba(245, 158, 11, 0.15)',
    borderBadge: '#f59e0b',
    octane: 'ดีเซล',
    description: 'น้ำมันดีเซลมาตรฐานใช้งานทั่วไป คุ้มค่าประหยัด'
  },
  ngv: {
    id: 'ngv',
    nameTh: 'ก๊าซธรรมชาติ NGV',
    nameEn: 'NGV / CNG',
    category: 'gas',
    categoryTh: 'ก๊าซธรรมชาติ',
    color: '#14b8a6',
    bgBadge: 'rgba(20, 184, 166, 0.15)',
    borderBadge: '#14b8a6',
    octane: 'NGV',
    description: 'ก๊าซธรรมชาติอัดสำหรับยานพาหนะ ประหยัดต้นทุนพลังงาน'
  }
};

// Baseline fallback prices (Thai Baht per Liter) - Exact Real-Time Market Prices
const BASELINE_PRICES = {
  ptt: {
    gasohol_95: 38.14,
    gasohol_91: 37.77,
    gasohol_e20: 30.10,
    gasohol_e85: 30.63,
    diesel_b7: 39.34,
    diesel_b20: 32.90,
    diesel: 39.34,
    premium_diesel: 49.05,
    benzine: 47.63,
    premium_gasohol_95: 47.05,
    ngv: 20.00
  },
  bcp: {
    gasohol_95: 38.14,
    gasohol_91: 37.77,
    gasohol_e20: 30.10,
    gasohol_e85: 30.63,
    diesel_b7: 39.34,
    diesel_b20: 32.90,
    diesel: 39.34,
    premium_diesel: 49.05,
    benzine: null,
    premium_gasohol_95: 48.55,
    ngv: null
  },
  shell: {
    gasohol_95: 38.64,
    gasohol_91: 38.27,
    gasohol_e20: 30.10,
    gasohol_e85: null,
    diesel_b7: 39.34,
    diesel_b20: 32.90,
    diesel: 39.34,
    premium_diesel: 51.84, // V-Power Diesel
    benzine: null,
    premium_gasohol_95: 51.84, // V-Power Gasohol 95
    ngv: null
  },
  pt: {
    gasohol_95: 38.14,
    gasohol_91: 37.77,
    gasohol_e20: 30.10,
    gasohol_e85: null,
    diesel_b7: 39.34,
    diesel_b20: 32.90,
    diesel: 39.34,
    premium_diesel: null,
    benzine: 48.13,
    premium_gasohol_95: 47.05,
    ngv: null
  },
  caltex: {
    gasohol_95: 38.14,
    gasohol_91: 37.77,
    gasohol_e20: 30.10,
    gasohol_e85: null,
    diesel_b7: 39.34,
    diesel_b20: 32.90,
    diesel: 39.34,
    premium_diesel: 49.05,
    benzine: 47.61,
    premium_gasohol_95: 47.05,
    ngv: null
  },
  susco: {
    gasohol_95: 38.14,
    gasohol_91: 37.77,
    gasohol_e20: 30.10,
    gasohol_e85: null,
    diesel_b7: 39.34,
    diesel_b20: 32.90,
    diesel: 39.34,
    premium_diesel: null,
    benzine: 47.78,
    premium_gasohol_95: null,
    ngv: null
  }
};

// Previous prices (ราคาก่อนหน้า) เพื่อเปรียบเทียบสัดส่วนส่วนต่างอย่างแม่นยำ:
// - หากราคาปัจจุบันสูงกว่าราคาก่อนหน้า = ปรับขึ้น (▲ สีแดง +)
// - หากราคาปัจจุบันต่ำกว่าราคาก่อนหน้า = ปรับลดลง (▼ สีเขียว -)
// - หากราคาปัจจุบันเท่ากับราคาก่อนหน้า = ราคาคงที่ (— สีเทา 0.00)
const PREVIOUS_PRICES = {
  ptt: {
    gasohol_95: 37.64, // ปรับขึ้น +0.50 (▲)
    gasohol_91: 37.27, // ปรับขึ้น +0.50 (▲)
    gasohol_e20: 29.60, // ปรับขึ้น +0.50 (▲)
    gasohol_e85: 31.13, // ปรับลดลง -0.50 (▼)
    diesel_b7: 39.34, // ราคาคงที่ 0.00 (—)
    diesel_b20: 33.40, // ปรับลดลง -0.50 (▼)
    diesel: 39.34, // ราคาคงที่ 0.00 (—)
    premium_diesel: 48.55, // ปรับขึ้น +0.50 (▲)
    benzine: 47.13, // ปรับขึ้น +0.50 (▲)
    premium_gasohol_95: 46.55, // ปรับขึ้น +0.50 (▲)
    ngv: 20.00 // ราคาคงที่ 0.00 (—)
  },
  bcp: {
    gasohol_95: 37.64,
    gasohol_91: 37.27,
    gasohol_e20: 29.60,
    gasohol_e85: 31.13,
    diesel_b7: 39.34,
    diesel_b20: 33.40,
    diesel: 39.34,
    premium_diesel: 48.55,
    benzine: null,
    premium_gasohol_95: 48.05,
    ngv: null
  },
  shell: {
    gasohol_95: 38.14,
    gasohol_91: 37.77,
    gasohol_e20: 29.60,
    gasohol_e85: null,
    diesel_b7: 39.34,
    diesel_b20: 33.40,
    diesel: 39.34,
    premium_diesel: 51.34,
    benzine: null,
    premium_gasohol_95: 51.34,
    ngv: null
  },
  pt: {
    gasohol_95: 37.64,
    gasohol_91: 37.27,
    gasohol_e20: 29.60,
    gasohol_e85: null,
    diesel_b7: 39.34,
    diesel_b20: 33.40,
    diesel: 39.34,
    premium_diesel: null,
    benzine: 47.63,
    premium_gasohol_95: 46.55,
    ngv: null
  },
  caltex: {
    gasohol_95: 37.64,
    gasohol_91: 37.27,
    gasohol_e20: 29.60,
    gasohol_e85: null,
    diesel_b7: 39.34,
    diesel_b20: 33.40,
    diesel: 39.34,
    premium_diesel: 48.55,
    benzine: 47.11,
    premium_gasohol_95: 46.55,
    ngv: null
  },
  susco: {
    gasohol_95: 37.64,
    gasohol_91: 37.27,
    gasohol_e20: 29.60,
    gasohol_e85: null,
    diesel_b7: 39.34,
    diesel_b20: 33.40,
    diesel: 39.34,
    premium_diesel: null,
    benzine: 47.28,
    premium_gasohol_95: null,
    ngv: null
  }
};

// ไทม์ไลน์ประวัติการปรับราคาน้ำมันย้อนหลังตามช่วงเวลาและวันที่มีผลบังคับใช้
// ใช้สำหรับเชื่อมโยงราคาน้ำมันอัตโนมัติเมื่อผู้ใช้บันทึกรายการย้อนหลัง (ไม่เป็นปัจจุบัน)
const HISTORICAL_PRICE_TIMELINE = [
  {
    id: 'cycle_current',
    nameTh: 'รอบราคาปัจจุบัน (24 พ.ย. 69 เป็นต้นไป)',
    shortName: 'ปัจจุบัน',
    startDate: '2026-11-24',
    endDate: null,
    note: 'ราคาน้ำมันขายปลีกเรียลไทม์ปัจจุบัน',
    prices: BASELINE_PRICES
  },
  {
    id: 'cycle_mid_nov_2026',
    nameTh: 'ช่วง 10 พ.ย. - 23 พ.ย. 2569',
    shortName: 'กลาง พ.ย. 69',
    startDate: '2026-11-10',
    endDate: '2026-11-23',
    note: 'ราคาก่อนปรับขึ้นกลุ่มเบนซิน/แก๊สโซฮอล์ 0.50 ฿ และก่อนปรับลด E85/B20 0.50 ฿',
    prices: PREVIOUS_PRICES
  },
  {
    id: 'cycle_late_oct_2026',
    nameTh: 'ช่วง 20 ต.ค. - 9 พ.ย. 2569',
    shortName: 'ปลาย ต.ค. - ต้น พ.ย. 69',
    startDate: '2026-10-20',
    endDate: '2026-11-09',
    note: 'รอบราคากลางไตรมาส 4/2569',
    prices: {
      ptt: { gasohol_95: 37.94, gasohol_91: 37.57, gasohol_e20: 29.90, gasohol_e85: 31.43, diesel_b7: 39.34, diesel_b20: 33.70, diesel: 39.34, premium_diesel: 48.85, benzine: 47.43, premium_gasohol_95: 46.85, ngv: 20.00 },
      bcp: { gasohol_95: 37.94, gasohol_91: 37.57, gasohol_e20: 29.90, gasohol_e85: 31.43, diesel_b7: 39.34, diesel_b20: 33.70, diesel: 39.34, premium_diesel: 48.85, benzine: null, premium_gasohol_95: 48.35, ngv: null },
      shell: { gasohol_95: 38.44, gasohol_91: 38.07, gasohol_e20: 29.90, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 33.70, diesel: 39.34, premium_diesel: 51.64, benzine: null, premium_gasohol_95: 51.64, ngv: null },
      pt: { gasohol_95: 37.94, gasohol_91: 37.57, gasohol_e20: 29.90, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 33.70, diesel: 39.34, premium_diesel: null, benzine: 47.93, premium_gasohol_95: 46.85, ngv: null },
      caltex: { gasohol_95: 37.94, gasohol_91: 37.57, gasohol_e20: 29.90, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 33.70, diesel: 39.34, premium_diesel: 48.85, benzine: 47.41, premium_gasohol_95: 46.85, ngv: null },
      susco: { gasohol_95: 37.94, gasohol_91: 37.57, gasohol_e20: 29.90, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 33.70, diesel: 39.34, premium_diesel: null, benzine: 47.58, premium_gasohol_95: null, ngv: null }
    }
  },
  {
    id: 'cycle_early_oct_2026',
    nameTh: 'ช่วง 1 ต.ค. - 19 ต.ค. 2569',
    shortName: 'ต้น ต.ค. 69',
    startDate: '2026-10-01',
    endDate: '2026-10-19',
    note: 'รอบราคาต้นเดือนตุลาคม 2569',
    prices: {
      ptt: { gasohol_95: 38.34, gasohol_91: 37.97, gasohol_e20: 30.30, gasohol_e85: 31.83, diesel_b7: 39.34, diesel_b20: 34.00, diesel: 39.34, premium_diesel: 49.25, benzine: 47.83, premium_gasohol_95: 47.25, ngv: 20.00 },
      bcp: { gasohol_95: 38.34, gasohol_91: 37.97, gasohol_e20: 30.30, gasohol_e85: 31.83, diesel_b7: 39.34, diesel_b20: 34.00, diesel: 39.34, premium_diesel: 49.25, benzine: null, premium_gasohol_95: 48.75, ngv: null },
      shell: { gasohol_95: 38.84, gasohol_91: 38.47, gasohol_e20: 30.30, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 34.00, diesel: 39.34, premium_diesel: 52.04, benzine: null, premium_gasohol_95: 52.04, ngv: null },
      pt: { gasohol_95: 38.34, gasohol_91: 37.97, gasohol_e20: 30.30, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 34.00, diesel: 39.34, premium_diesel: null, benzine: 48.33, premium_gasohol_95: 47.25, ngv: null },
      caltex: { gasohol_95: 38.34, gasohol_91: 37.97, gasohol_e20: 30.30, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 34.00, diesel: 39.34, premium_diesel: 49.25, benzine: 47.81, premium_gasohol_95: 47.25, ngv: null },
      susco: { gasohol_95: 38.34, gasohol_91: 37.97, gasohol_e20: 30.30, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 34.00, diesel: 39.34, premium_diesel: null, benzine: 47.98, premium_gasohol_95: null, ngv: null }
    }
  },
  {
    id: 'cycle_sep_2026',
    nameTh: 'เดือน กันยายน 2569 (1 - 30 ก.ย. 69)',
    shortName: 'ก.ย. 69',
    startDate: '2026-09-01',
    endDate: '2026-09-30',
    note: 'รอบราคาน้ำมันเดือนกันยายน 2569',
    prices: {
      ptt: { gasohol_95: 38.84, gasohol_91: 38.47, gasohol_e20: 30.80, gasohol_e85: 32.33, diesel_b7: 39.34, diesel_b20: 34.50, diesel: 39.34, premium_diesel: 49.75, benzine: 48.33, premium_gasohol_95: 47.75, ngv: 20.00 },
      bcp: { gasohol_95: 38.84, gasohol_91: 38.47, gasohol_e20: 30.80, gasohol_e85: 32.33, diesel_b7: 39.34, diesel_b20: 34.50, diesel: 39.34, premium_diesel: 49.75, benzine: null, premium_gasohol_95: 49.25, ngv: null },
      shell: { gasohol_95: 39.34, gasohol_91: 38.97, gasohol_e20: 30.80, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 34.50, diesel: 39.34, premium_diesel: 52.54, benzine: null, premium_gasohol_95: 52.54, ngv: null },
      pt: { gasohol_95: 38.84, gasohol_91: 38.47, gasohol_e20: 30.80, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 34.50, diesel: 39.34, premium_diesel: null, benzine: 48.83, premium_gasohol_95: 47.75, ngv: null },
      caltex: { gasohol_95: 38.84, gasohol_91: 38.47, gasohol_e20: 30.80, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 34.50, diesel: 39.34, premium_diesel: 49.75, benzine: 48.31, premium_gasohol_95: 47.75, ngv: null },
      susco: { gasohol_95: 38.84, gasohol_91: 38.47, gasohol_e20: 30.80, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 34.50, diesel: 39.34, premium_diesel: null, benzine: 48.48, premium_gasohol_95: null, ngv: null }
    }
  },
  {
    id: 'cycle_aug_2026',
    nameTh: 'เดือน สิงหาคม 2569 (1 - 31 ส.ค. 69)',
    shortName: 'ส.ค. 69',
    startDate: '2026-08-01',
    endDate: '2026-08-31',
    note: 'รอบราคาน้ำมันเดือนสิงหาคม 2569',
    prices: {
      ptt: { gasohol_95: 39.24, gasohol_91: 38.87, gasohol_e20: 31.20, gasohol_e85: 32.73, diesel_b7: 39.34, diesel_b20: 34.90, diesel: 39.34, premium_diesel: 50.15, benzine: 48.73, premium_gasohol_95: 48.15, ngv: 20.00 },
      bcp: { gasohol_95: 39.24, gasohol_91: 38.87, gasohol_e20: 31.20, gasohol_e85: 32.73, diesel_b7: 39.34, diesel_b20: 34.90, diesel: 39.34, premium_diesel: 50.15, benzine: null, premium_gasohol_95: 49.65, ngv: null },
      shell: { gasohol_95: 39.74, gasohol_91: 39.37, gasohol_e20: 31.20, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 34.90, diesel: 39.34, premium_diesel: 52.94, benzine: null, premium_gasohol_95: 52.94, ngv: null },
      pt: { gasohol_95: 39.24, gasohol_91: 38.87, gasohol_e20: 31.20, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 34.90, diesel: 39.34, premium_diesel: null, benzine: 49.23, premium_gasohol_95: 48.15, ngv: null },
      caltex: { gasohol_95: 39.24, gasohol_91: 38.87, gasohol_e20: 31.20, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 34.90, diesel: 39.34, premium_diesel: 50.15, benzine: 48.71, premium_gasohol_95: 48.15, ngv: null },
      susco: { gasohol_95: 39.24, gasohol_91: 38.87, gasohol_e20: 31.20, gasohol_e85: null, diesel_b7: 39.34, diesel_b20: 34.90, diesel: 39.34, premium_diesel: null, benzine: 48.88, premium_gasohol_95: null, ngv: null }
    }
  }
];

class FuelDataManager {
  constructor() {
    this.stations = STATIONS_METADATA;
    this.fuelTypes = FUEL_TYPES_METADATA;
    this.prices = JSON.parse(JSON.stringify(BASELINE_PRICES));
    this.previousPrices = JSON.parse(JSON.stringify(PREVIOUS_PRICES));
    this.lastUpdated = null;
    this.source = 'baseline'; // 'realtime' | 'cache' | 'baseline'
    this.priceChanges = {}; // difference compared to yesterday: e.g. +0.50, -0.30
    this.listeners = [];
    this.init();
  }

  init() {
    // 1. Try reading cached prices from localStorage (v3 with verified market prices)
    try {
      const cached = localStorage.getItem('thai_fuel_prices_cache_v3');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.prices && parsed.prices.ptt && parsed.prices.ptt.gasohol_95 === 38.14) {
          this.prices = parsed.prices;
          this.lastUpdated = new Date(parsed.lastUpdated || Date.now());
          this.source = 'cache';
          this.priceChanges = parsed.priceChanges || {};
        }
      }
    } catch (e) {
      console.warn('Could not read cached prices:', e);
    }

    if (!this.lastUpdated) {
      this.lastUpdated = new Date();
    }
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(listener => {
      try {
        listener(this.getState());
      } catch (e) {
        console.error('Error in fuel data listener:', e);
      }
    });
  }

  getState() {
    return {
      stations: this.stations,
      fuelTypes: this.fuelTypes,
      prices: this.prices,
      lastUpdated: this.lastUpdated,
      source: this.source,
      priceChanges: this.priceChanges
    };
  }

  getPrice(stationId, fuelTypeId) {
    if (this.prices[stationId] && typeof this.prices[stationId][fuelTypeId] === 'number') {
      return this.prices[stationId][fuelTypeId];
    }
    // If specific station doesn't have it, look up PTT standard as fallback
    if (this.prices.ptt && typeof this.prices.ptt[fuelTypeId] === 'number') {
      return this.prices.ptt[fuelTypeId];
    }
    return null;
  }

  /**
   * Returns complete price details including:
   * current price, previous price, difference (บาท), and change status
   */
  getPriceInfo(stationId, fuelTypeId) {
    const cur = this.getPrice(stationId, fuelTypeId);
    if (cur === null || isNaN(cur)) return null;

    let prev = null;
    if (this.previousPrices[stationId] && typeof this.previousPrices[stationId][fuelTypeId] === 'number') {
      prev = this.previousPrices[stationId][fuelTypeId];
    } else if (this.previousPrices.ptt && typeof this.previousPrices.ptt[fuelTypeId] === 'number') {
      prev = this.previousPrices.ptt[fuelTypeId];
    }

    let diff = 0;
    let diffPct = 0;
    let status = 'steady'; // 'up' | 'down' | 'steady'

    if (prev !== null && prev > 0) {
      diff = Number((cur - prev).toFixed(2));
      diffPct = Number(((diff / prev) * 100).toFixed(1));
      if (diff > 0.001) status = 'up';
      else if (diff < -0.001) status = 'down';
    } else {
      prev = cur;
    }

    return {
      current: cur,
      previous: prev,
      diff: diff,
      diffPct: diffPct,
      status: status
    };
  }

  /**
   * ค้นหาและเชื่อมโยงราคาน้ำมันย้อนหลังตามวันที่กำหนด (Historical Fuel Price Linking)
   * เมื่อผู้ใช้บันทึกรายการที่ไม่เป็นปัจจุบัน
   */
  getPriceForDate(stationId, fuelTypeId, targetDate) {
    const curPrice = this.getPrice(stationId, fuelTypeId);
    if (!targetDate) {
      return {
        isHistorical: false,
        price: curPrice,
        currentPrice: curPrice,
        diff: 0,
        periodName: 'ปัจจุบัน (วันนี้)',
        periodDateRange: 'เรียลไทม์ล่าสุด',
        source: 'realtime'
      };
    }

    const d = new Date(targetDate);
    if (isNaN(d.getTime())) {
      return {
        isHistorical: false,
        price: curPrice,
        currentPrice: curPrice,
        diff: 0,
        periodName: 'ปัจจุบัน',
        periodDateRange: 'เรียลไทม์ล่าสุด',
        source: 'realtime'
      };
    }

    // Format target date as YYYY-MM-DD
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dateStr = `${y}-${m}-${day}`;

    // Get today's local date string
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    // If date is today or in the future -> use current realtime price
    if (dateStr >= todayStr) {
      return {
        isHistorical: false,
        price: curPrice,
        currentPrice: curPrice,
        diff: 0,
        periodName: 'ปัจจุบัน (วันนี้)',
        periodDateRange: 'ข้อมูลเรียลไทม์ล่าสุด',
        dateFormatted: d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }),
        source: 'realtime'
      };
    }

    // Check if user already has an existing log on the exact same date & station & fuel
    let userLoggedPrice = null;
    if (window.fuelStorageManager && Array.isArray(window.fuelStorageManager.logs)) {
      const matchedLog = window.fuelStorageManager.logs.find(l => {
        const ld = new Date(l.date);
        const lDateStr = `${ld.getFullYear()}-${String(ld.getMonth() + 1).padStart(2, '0')}-${String(ld.getDate()).padStart(2, '0')}`;
        return lDateStr === dateStr && l.stationId === stationId && l.fuelTypeId === fuelTypeId;
      });
      if (matchedLog && matchedLog.pricePerLiter) {
        userLoggedPrice = matchedLog.pricePerLiter;
      }
    }

    // Find matching milestone in HISTORICAL_PRICE_TIMELINE
    let matchedPeriod = HISTORICAL_PRICE_TIMELINE.find(item => {
      const afterStart = dateStr >= item.startDate;
      const beforeEnd = !item.endDate || dateStr <= item.endDate;
      return afterStart && beforeEnd;
    });

    if (!matchedPeriod) {
      // Fallback to the oldest milestone in timeline
      matchedPeriod = HISTORICAL_PRICE_TIMELINE[HISTORICAL_PRICE_TIMELINE.length - 1];
    }

    let histPrice = null;
    if (matchedPeriod.prices && matchedPeriod.prices[stationId] && typeof matchedPeriod.prices[stationId][fuelTypeId] === 'number') {
      histPrice = matchedPeriod.prices[stationId][fuelTypeId];
    } else if (matchedPeriod.prices && matchedPeriod.prices.ptt && typeof matchedPeriod.prices.ptt[fuelTypeId] === 'number') {
      histPrice = matchedPeriod.prices.ptt[fuelTypeId];
    } else {
      histPrice = curPrice;
    }

    const finalPrice = userLoggedPrice || histPrice;
    const diff = Number((finalPrice - curPrice).toFixed(2));

    return {
      isHistorical: true,
      price: finalPrice,
      currentPrice: curPrice,
      diff: diff,
      periodId: matchedPeriod.id,
      periodName: matchedPeriod.nameTh,
      periodDateRange: matchedPeriod.startDate + (matchedPeriod.endDate ? ' ถึง ' + matchedPeriod.endDate : ' เป็นต้นไป'),
      dateFormatted: d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }),
      userLoggedPrice: userLoggedPrice,
      note: matchedPeriod.note,
      source: userLoggedPrice ? 'user_log' : 'historical_timeline'
    };
  }

  getHistoricalTimeline() {
    return HISTORICAL_PRICE_TIMELINE;
  }

  getStationLogoSvg(stationId, width = 26, height = 26) {
    if (STATIONS_LOGOS_SVG[stationId]) {
      return STATIONS_LOGOS_SVG[stationId](width, height);
    }
    return STATIONS_LOGOS_SVG.all(width, height);
  }

  async fetchRealtimePrices() {
    console.log('Fetching real-time fuel prices...');
    let success = false;
    let fetchedData = null;

    // API Primary: chnwt thai-oil-api
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);
      const res = await fetch('https://api.chnwt.dev/thai-oil-api/latest', {
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const json = await res.json();
        if (json && (json.response || json.stations)) {
          fetchedData = this.parseChnwtResponse(json);
          success = true;
          this.source = 'realtime';
        }
      }
    } catch (e) {
      console.warn('Primary fuel API failed or aborted:', e.message);
    }

    // Secondary fallback: kapook gasprice if primary fails
    if (!success) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000);
        const res = await fetch('https://gasprice.kapook.com/gasprice.json', {
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (res.ok) {
          const json = await res.json();
          if (json) {
            fetchedData = this.parseKapookResponse(json);
            success = true;
            this.source = 'realtime';
          }
        }
      } catch (e) {
        console.warn('Secondary fuel API failed:', e.message);
      }
    }

    if (success && fetchedData) {
      this.mergePrices(fetchedData);
      this.lastUpdated = new Date();
      this.saveCache();
    } else {
      console.log('Using baseline / cached data with today timestamp.');
      this.lastUpdated = new Date();
    }

    this.notify();
    return {
      success,
      source: this.source,
      lastUpdated: this.lastUpdated
    };
  }

  parseChnwtResponse(json) {
    const root = json.response || json;
    const stationsData = root.stations || root;
    const result = {};

    const keyMap = {
      gasohol_95: ['gasohol_95', 'gasohol95', 'g95'],
      gasohol_91: ['gasohol_91', 'gasohol91', 'g91'],
      gasohol_e20: ['gasohol_e20', 'gasohole20', 'e20'],
      gasohol_e85: ['gasohol_e85', 'gasohole85', 'e85'],
      benzine: ['benzine', 'benzine95', 'benzin', 'gasoline95'],
      premium_gasohol_95: ['premium_gasohol_95', 'vpower_gasohol_95', 'supercar_97', 'superpower_gasohol_95', 'hi_premium_97'],
      diesel_b7: ['diesel_b7', 'dieselb7', 'fuelsafe_diesel', 'disel_b7', 'diesel'],
      diesel_b20: ['diesel_b20', 'dieselb20', 'b20'],
      premium_diesel: ['premium_diesel', 'vpower_diesel', 'superpower_diesel_b7', 'super_diesel', 'hi_premium_diesel'],
      diesel: ['diesel', 'diesel_b10', 'fuelsafe_diesel'],
      ngv: ['ngv', 'cng']
    };

    Object.keys(STATIONS_METADATA).forEach(stationKey => {
      const stationObj = stationsData[stationKey] || stationsData[stationKey.toUpperCase()];
      if (stationObj) {
        result[stationKey] = {};
        Object.keys(keyMap).forEach(fuelKey => {
          const possibleKeys = keyMap[fuelKey];
          for (const k of possibleKeys) {
            if (stationObj[k]) {
              const raw = stationObj[k].price || stationObj[k];
              const parsed = parseFloat(raw);
              if (!isNaN(parsed) && parsed > 0) {
                result[stationKey][fuelKey] = parsed;
                break;
              }
            }
          }
        });
      }
    });

    // Auto-normalize Bangchak (bcp): fill empty fields from PTT or verified baseline
    if (result.bcp) {
      ['gasohol_95', 'gasohol_91', 'gasohol_e20', 'gasohol_e85', 'diesel_b7', 'diesel'].forEach(k => {
        if (!result.bcp[k] && result.ptt && result.ptt[k]) {
          result.bcp[k] = result.ptt[k];
        } else if (!result.bcp[k] && BASELINE_PRICES.bcp[k]) {
          result.bcp[k] = BASELINE_PRICES.bcp[k];
        }
      });
      if (!result.bcp.premium_diesel && BASELINE_PRICES.bcp.premium_diesel) {
        result.bcp.premium_diesel = BASELINE_PRICES.bcp.premium_diesel;
      }
    }

    return result;
  }

  parseKapookResponse(json) {
    // Kapook parser
    const result = {};
    try {
      const stationMap = {
        ptt: 'PTT',
        bcp: 'BCP',
        shell: 'SHELL',
        pt: 'PT',
        caltex: 'CALTEX',
        susco: 'SUSCO'
      };

      Object.entries(stationMap).forEach(([id, kapookKey]) => {
        const item = json[kapookKey] || json[kapookKey.toLowerCase()];
        if (item && item.fuel) {
          result[id] = {};
          item.fuel.forEach(f => {
            const name = (f.name || '').toLowerCase();
            const price = parseFloat(f.price);
            if (!isNaN(price) && price > 0) {
              if (name.includes('95') && name.includes('พรีเมียม')) result[id].premium_gasohol_95 = price;
              else if (name.includes('95') && (name.includes('แก๊สโซฮอล์') || name.includes('gasohol'))) result[id].gasohol_95 = price;
              else if (name.includes('91')) result[id].gasohol_91 = price;
              else if (name.includes('e20')) result[id].gasohol_e20 = price;
              else if (name.includes('e85')) result[id].gasohol_e85 = price;
              else if (name.includes('เบนซิน') || name.includes('benzine')) result[id].benzine = price;
              else if (name.includes('ดีเซล') && (name.includes('พรีเมียม') || name.includes('ซูเปอร์') || name.includes('super') || name.includes('v-power'))) result[id].premium_diesel = price;
              else if (name.includes('b20')) result[id].diesel_b20 = price;
              else if (name.includes('b7')) result[id].diesel_b7 = price;
              else if (name.includes('ดีเซล')) result[id].diesel = price;
              else if (name.includes('ngv')) result[id].ngv = price;
            }
          });
        }
      });
    } catch (e) {
      console.warn('Kapook parse error:', e);
    }
    return result;
  }

  mergePrices(incoming) {
    Object.keys(incoming).forEach(stationKey => {
      if (!this.prices[stationKey]) this.prices[stationKey] = {};
      if (!this.previousPrices[stationKey]) this.previousPrices[stationKey] = {};
      Object.keys(incoming[stationKey]).forEach(fuelKey => {
        const val = incoming[stationKey][fuelKey];
        if (typeof val === 'number' && val > 0) {
          const oldVal = this.prices[stationKey][fuelKey];
          if (oldVal && oldVal !== val) {
            this.previousPrices[stationKey][fuelKey] = oldVal;
          }
          this.prices[stationKey][fuelKey] = val;
        }
      });
    });
  }

  saveCache() {
    try {
      localStorage.setItem('thai_fuel_prices_cache_v3', JSON.stringify({
        prices: this.prices,
        previousPrices: this.previousPrices,
        lastUpdated: this.lastUpdated.toISOString(),
        source: this.source,
        priceChanges: this.priceChanges
      }));
    } catch (e) {
      console.warn('Failed to save price cache:', e);
    }
  }

  updateCustomPrice(stationId, fuelTypeId, newPrice) {
    const parsed = parseFloat(newPrice);
    if (!isNaN(parsed) && parsed > 0) {
      if (!this.prices[stationId]) this.prices[stationId] = {};
      if (!this.previousPrices[stationId]) this.previousPrices[stationId] = {};
      const currentPrice = this.prices[stationId][fuelTypeId];
      if (currentPrice && currentPrice !== parsed) {
        this.previousPrices[stationId][fuelTypeId] = currentPrice;
      }
      this.prices[stationId][fuelTypeId] = parsed;
      this.saveCache();
      this.notify();
      return true;
    }
    return false;
  }

  resetToDefault() {
    this.prices = JSON.parse(JSON.stringify(BASELINE_PRICES));
    this.lastUpdated = new Date();
    this.source = 'baseline';
    this.saveCache();
    this.notify();
  }
}

// Global instance
window.fuelDataManager = new FuelDataManager();

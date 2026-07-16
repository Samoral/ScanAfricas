import { ProductRecord, PiracyAlert, ScanHistoryItem } from './types';

export const PITCH_STATS = [
  {
    value: "500,000",
    label: "Deaths Annually",
    description: "Sub-Saharan deaths linked directly to counterfeit and substandard drugs.",
    source: "UN Office on Drugs and Crime (UNODC), 2023"
  },
  {
    value: "$500M+",
    label: "Lost Annual Taxes",
    description: "Lost across the East African Community (EAC) due to illicit trade of fake goods.",
    source: "EAC Trade Report"
  },
  {
    value: "$370M–$617M",
    label: "Tanzania Tax Evasion",
    description: "Annual tax evasion linked purely to counterfeiting activities in Tanzania.",
    source: "Center for Anti-Counterfeiting & Product Protection"
  }
];

export const PILLARS = [
  {
    id: "barcodes",
    title: "Unique Unit-Level Barcodes",
    description: "Every single bottle, pack, or box gets its own non-duplicable, cryptographically secured barcode. No two units are identical.",
    iconName: "QrCode"
  },
  {
    id: "verification",
    title: "Instant Web Verification",
    description: "Consumers scan the code with any smartphone to confirm authenticity in 3 seconds. Zero app downloads or technical training required.",
    iconName: "Smartphone"
  },
  {
    id: "alerts",
    title: "Real-Time Security Alerts",
    description: "Manufacturers receive instant telemetry warnings of counterfeit duplicate scans and expired batch sales the moment they happen.",
    iconName: "BellRing"
  },
  {
    id: "reporting",
    title: "Enforcement Reporting",
    description: "Direct-to-regulator (NAFDAC, SON, FCCPC) automated evidence filing with geo-tagged piracy coordinates for fast legal enforcement.",
    iconName: "ShieldAlert"
  }
];

export const WORKFLOW_STEPS = [
  {
    number: "01",
    title: "Register Products",
    description: "Manufacturers securely log brand identities, manufacture details, and regulatory credentials on the ScanAfrica ledger."
  },
  {
    number: "02",
    title: "Generate Unit Barcodes",
    description: "ScanAfrica generates individual unit-level barcodes and customizable packaging wrappers for printing."
  },
  {
    number: "03",
    title: "Verify at Point of Purchase",
    description: "Consumers scan the barcode to verify authenticity, view ingredients, and trigger instant 1-click checkout."
  },
  {
    number: "04",
    title: "Alert, Map & Prosecute",
    description: "Counterfeit scans are geolocated, warning the brand and compiling formal prosecution reports for regulatory bodies."
  }
];

export const BENEFIT_CONSUMER = [
  "Scan any product in seconds before spending money.",
  "Instantly confirm that a item is genuine, safe, and not expired.",
  "Avoid severe health risks from counterfeit pharmaceuticals, food, and beverages.",
  "Report suspicious fake products and shops directly to regulatory bodies in one tap."
];

export const BENEFIT_MANUFACTURER = [
  "Protect hard-earned brand reputation, consumer trust, and market share.",
  "Get immediate telemetry alerts on counterfeit locations and unauthorized distribution.",
  "Seamlessly track product flow and shelf-life across multiple cities and regional hubs.",
  "File fully-documented, legally compliant enforcement reports to regulatory agencies instantly."
];

export const INITIAL_PRODUCTS: ProductRecord[] = [
  {
    id: 1,
    date: "2026-07-10",
    productName: "Aura Cola Pet Can",
    size: "60CL",
    category: "Beverages",
    price: 1500,
    mfd: "2026-06-01T12:00",
    expiry: "2027-06-01T12:00",
    nutrients: "Energy | 39kcal | 2%\nSugar | 8.5g | 9%\nSodium | 12mg | 1%",
    ingredients: "Carbonated water, sugar, caramel color, phosphoric acid, natural flavours, caffeine.",
    barcode: "AURA-COLA-101",
    govAgency: "NAFDAC",
    govRegNo: "A16-9297",
    packagedBy: "Aura Bottling Co Ltd, Ikeja, Lagos",
    wrapperBg: "#0B151F",
    wrapperColor: "#00E5A0"
  },
  {
    id: 2,
    date: "2026-07-12",
    productName: "Amoxiguard Amoxicillin",
    size: "500mg (10 Caps)",
    category: "Pharmaceuticals",
    price: 4200,
    mfd: "2026-05-15T08:30",
    expiry: "2028-05-15T08:30",
    nutrients: "Active Compound | Amoxicillin Trihydrate | 500mg",
    ingredients: "Amoxicillin trihydrate, magnesium stearate, colloidal silicon dioxide, gelatin shell.",
    barcode: "AMOXIGUARD-402",
    govAgency: "NAFDAC",
    govRegNo: "B4-90112",
    packagedBy: "Medix Pharmaceuticals, Yaba, Lagos",
    wrapperBg: "#1E1B4B",
    wrapperColor: "#E0E7FF"
  },
  {
    id: 3,
    date: "2026-07-14",
    productName: "SheaGold Pure Butter",
    size: "250g Jar",
    category: "Cosmetics",
    price: 3200,
    mfd: "2026-01-10T10:00",
    expiry: "2026-08-10T10:00", // Expiring soon in our current date context of July 15, 2026!
    nutrients: "Pure organic shea fats | 100% | Vitamin E active",
    ingredients: "100% Raw unrefined butyrospermum parkii (shea butter), cold-pressed essential oils.",
    barcode: "SHEAGOLD-709",
    govAgency: "SON",
    govRegNo: "SON-CS-1122",
    packagedBy: "SheaGold Organics, Tamale, Ghana",
    wrapperBg: "#1C1917",
    wrapperColor: "#F5F5F4"
  }
];

export const INITIAL_PIRACY_ALERTS: PiracyAlert[] = [
  {
    id: "alert-1",
    barcode: "AURA-COLA-101",
    location: "Kariakoo Market, Dar es Salaam, TZ",
    ip: "197.250.32.115",
    claimedCompany: "Aura Cola Ltd",
    realCompany: "Aura Cola Ltd",
    timestamp: "2026-07-15T18:32:00",
    dismissed: false
  },
  {
    id: "alert-2",
    barcode: "AMOXIGUARD-402",
    location: "Alaba Market, Lagos, NG",
    ip: "102.89.44.201",
    claimedCompany: "Aura Cola Ltd", // Mismatch of brand! Counterfeit!
    realCompany: "Medix Pharmaceuticals",
    timestamp: "2026-07-15T21:44:00",
    dismissed: false
  }
];

export const INITIAL_SCAN_HISTORY: ScanHistoryItem[] = [
  {
    id: "hist-1",
    barcode: "AURA-COLA-101",
    company: "Aura Cola Pet Can",
    status: "authentic",
    timestamp: "2026-07-15T23:10:00",
    timeAgo: "47 min ago",
    location: "Surulere, Lagos"
  },
  {
    id: "hist-2",
    barcode: "AMOXIGUARD-402",
    company: "Aura Cola Ltd",
    status: "fake",
    timestamp: "2026-07-15T23:25:00",
    timeAgo: "32 min ago",
    location: "Alaba, Lagos"
  },
  {
    id: "hist-3",
    barcode: "BOGUS-999-XYZ",
    company: "An unknown brand",
    status: "unknown",
    timestamp: "2026-07-15T23:40:00",
    timeAgo: "17 min ago",
    location: "Accra Central, Ghana"
  }
];

export const MAP_HOTSPOTS = [
  { name: "Lagos Island, NG", x: 42, y: 55, scans: 432, counterfeits: 14, active: true },
  { name: "Alaba Market, NG", x: 38, y: 58, scans: 210, counterfeits: 28, active: true },
  { name: "Kariakoo Market, TZ", x: 74, y: 72, scans: 312, counterfeits: 18, active: true },
  { name: "Nairobi Central, KE", x: 69, y: 65, scans: 280, counterfeits: 5, active: false },
  { name: "Kejetia Market, GH", x: 25, y: 48, scans: 145, counterfeits: 12, active: true },
  { name: "Johannesburg CBD, ZA", x: 58, y: 92, scans: 390, counterfeits: 8, active: false }
];

export interface CompanyData {
  nameOfCompany: string;
  regNo: string;
  dateIssued: string;
  email: string;
  country: string;
  ceo: string;
  affiliate: boolean;
  affiliateCompanyName: string;
  id: string;
}

export interface ProductRecord {
  id: number;
  date: string;
  productName: string;
  size: string;
  category: string;
  price: number;
  mfd: string;
  expiry: string;
  nutrients: string;
  ingredients: string;
  barcode: string;
  govAgency: string;
  govRegNo: string;
  packagedBy: string;
  wrapperBg: string;
  wrapperColor: string;
}

export type ScanStatus = 'authentic' | 'fake' | 'unknown';

export interface ScanHistoryItem {
  id: string;
  barcode: string;
  company: string;
  status: ScanStatus;
  timestamp: string;
  timeAgo: string;
  location?: string;
}

export interface PiracyAlert {
  id: string;
  barcode: string;
  location: string;
  ip: string;
  claimedCompany: string;
  realCompany: string;
  timestamp: string;
  dismissed: boolean;
}

export interface ReportRecord {
  ref: string;
  date: string;
  authorities: string[];
  reportText: string;
  location: string;
  description: string;
  lossEstimate?: number;
}

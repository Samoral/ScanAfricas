import React, { useState } from 'react';
import { CompanyData, ProductRecord, ScanHistoryItem, PiracyAlert, ReportRecord } from '../types';
import { INITIAL_PRODUCTS, INITIAL_PIRACY_ALERTS, INITIAL_SCAN_HISTORY } from '../data';
import ManufacturerDashboard from './ManufacturerDashboard';
import IntelligenceDashboard from './IntelligenceDashboard';
import PiracyFiler from './PiracyFiler';
import ConsumerPortal from './ConsumerPortal';
import {
  LayoutDashboard,
  LineChart,
  Database,
  ShieldAlert,
  Clock,
  Smartphone,
  Settings,
  ArrowLeft,
  Search,
  Trash2,
  FileSpreadsheet,
  LogOut,
  Sparkles
} from 'lucide-react';

interface SandboxDemoProps {
  onBackToLanding: () => void;
}

export default function SandboxDemo({ onBackToLanding }: SandboxDemoProps) {
  // Global synchronized states for the interactive sandbox session
  const [company, setCompany] = useState<CompanyData>({
    nameOfCompany: 'Aura Cola Ltd',
    regNo: 'CAC-1122345',
    dateIssued: '2026-07-15',
    email: 'admin@auracola.com',
    country: 'Nigeria',
    ceo: 'Dr. Demola Adekunle',
    affiliate: false,
    affiliateCompanyName: '',
    id: '562100'
  });

  const [products, setProducts] = useState<ProductRecord[]>(INITIAL_PRODUCTS);
  const [piracyAlerts, setPiracyAlerts] = useState<PiracyAlert[]>(INITIAL_PIRACY_ALERTS);
  const [scanHistory, setScanHistory] = useState<ScanHistoryItem[]>(INITIAL_SCAN_HISTORY);
  const [reports, setReports] = useState<ReportRecord[]>([]);
  const [sessionBarcodes, setSessionBarcodes] = useState(0);

  // Configuration preferences
  const [autoSave, setAutoSave] = useState(true);
  const [showBanners, setShowBanners] = useState(true);
  const [printTheme, setPrintTheme] = useState('CODE128');

  // Active Navigation Tab
  const [activeTab, setActiveTab] = useState<'dashboard' | 'intelligence' | 'database' | 'piracy' | 'expiry' | 'buyer' | 'settings'>('dashboard');

  // Registry Search / Filter
  const [dbSearch, setDbSearch] = useState('');
  const [dbCategoryFilter, setDbCategoryFilter] = useState('');

  // Auto-triggering piracy warning from the consumer scanning panel
  const handleTriggerPiracyAlert = (barcode: string, claimed: string, real: string, loc: string) => {
    const isBogus = !products.some(p => p.barcode === barcode);
    const textMsg = isBogus
      ? `Bogus unregistered cryptocode scan detected.`
      : `Critical manufacturer brand mismatch. Duplicate packing suspect in Alaba.`;
    
    const newAlert: PiracyAlert = {
      id: 'alert-' + Math.random().toString(),
      barcode,
      location: loc,
      ip: `197.80.${Math.floor(Math.random()*254)}.${Math.floor(Math.random()*254)}`,
      claimedCompany: claimed,
      realCompany: real,
      timestamp: new Date().toISOString(),
      dismissed: false
    };
    setPiracyAlerts(prev => [newAlert, ...prev]);
  };

  const handleAddScanHistory = (item: ScanHistoryItem) => {
    setScanHistory(prev => [item, ...prev].slice(0, 25));
  };

  const handleSaveToRegistry = (batch: ProductRecord[]) => {
    setProducts(prev => [...batch, ...prev]);
  };

  const handleDeleteProduct = (id: number) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleClearDatabase = () => {
    if (window.confirm('Are you sure you want to permanently clear the product registry? This resets all code mappings.')) {
      setProducts([]);
    }
  };

  // Filtered Registry list
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.productName.toLowerCase().includes(dbSearch.toLowerCase()) || p.barcode.toLowerCase().includes(dbSearch.toLowerCase());
    const matchesCategory = !dbCategoryFilter || p.category === dbCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Items expiring within 30 days
  const expiringProducts = products.filter(p => {
    const expDate = new Date(p.expiry).getTime();
    const currDate = new Date("2026-07-15T00:00:00").getTime(); // fixed context date
    const diffDays = (expDate - currDate) / (1000 * 3600 * 24);
    return diffDays > 0 && diffDays <= 30;
  });

  const handleDiscountProduct = (id: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, price: Math.floor(p.price * 0.8) }; // Apply 20% discount
      }
      return p;
    }));
    alert('Authorized 20% discount coupon applied successfully! Retailers briefed.');
  };

  const exportRegistryCSV = () => {
    const headers = "ID,Product Name,Unit Size,Category,Retail Price,NAFDAC / Agency Reg,Barcode,Manufacture Date,Expiry Date\n";
    const rows = products.map(p => 
      `"${p.id}","${p.productName}","${p.size}","${p.category}","₦${p.price}","${p.govRegNo}","${p.barcode}","${p.mfd}","${p.expiry}"`
    ).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ScanAfrica_Secure_Registry_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div id="sandbox-root" className="min-h-screen bg-[#050A0E] text-[#EEF2F7] font-sans flex flex-col md:flex-row select-none">
      {/* SIDEBAR NAVIGATION PANEL */}
      <aside className="w-full md:w-64 bg-[#0C1219] border-b md:border-b-0 md:border-r border-white/[0.04] flex flex-col shrink-0">
        <div className="p-6 border-b border-white/[0.04] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#00E5A0] rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                <rect x="3" y="3" width="4" height="10" rx="1" fill="#00140C" />
                <rect x="9" y="3" width="2" height="10" rx=".5" fill="#00140C" />
                <rect x="13" y="3" width="3" height="10" rx=".5" fill="#00140C" />
                <rect x="18" y="3" width="3" height="10" rx="1" fill="#00140C" />
                <rect x="3" y="15" width="18" height="2" rx="1" fill="#00140C" opacity=".4" />
                <rect x="3" y="19" width="10" height="2" rx="1" fill="#00140C" opacity=".4" />
              </svg>
            </div>
            <div>
              <span className="font-display text-base font-bold tracking-tight text-white block">ScanAfrica</span>
              <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block -mt-1">Sandbox Console</span>
            </div>
          </div>
          
          <button
            onClick={onBackToLanding}
            className="md:hidden text-gray-400 hover:text-white"
            title="Return to Landing Page"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs list */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <span className="font-mono text-[9px] text-gray-500 font-bold tracking-wider block px-3 mb-2 uppercase">Brand Workspace</span>
          
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${activeTab === 'dashboard' ? 'bg-[#00E5A0]/5 text-[#00E5A0] border-l-2 border-[#00E5A0] rounded-l-none' : 'text-gray-400 hover:bg-white/[0.02] hover:text-white'}`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Brand Console</span>
          </button>

          <button
            onClick={() => setActiveTab('intelligence')}
            className={`w-full text-left flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${activeTab === 'intelligence' ? 'bg-[#00E5A0]/5 text-[#00E5A0] border-l-2 border-[#00E5A0] rounded-l-none' : 'text-gray-400 hover:bg-white/[0.02] hover:text-white'}`}
          >
            <div className="flex items-center gap-3">
              <LineChart className="w-4 h-4" />
              <span>Supply Intel</span>
            </div>
            <span className="bg-[#00E5A0]/10 text-[#00E5A0] font-mono text-[9px] px-1.5 py-0.5 rounded font-bold">LIVE</span>
          </button>

          <button
            onClick={() => setActiveTab('database')}
            className={`w-full text-left flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${activeTab === 'database' ? 'bg-[#00E5A0]/5 text-[#00E5A0] border-l-2 border-[#00E5A0] rounded-l-none' : 'text-gray-400 hover:bg-white/[0.02] hover:text-white'}`}
          >
            <div className="flex items-center gap-3">
              <Database className="w-4 h-4" />
              <span>Registry Archive</span>
            </div>
            <span className="text-[10px] text-gray-500 font-mono font-bold">{products.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('piracy')}
            className={`w-full text-left flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${activeTab === 'piracy' ? 'bg-[#00E5A0]/5 text-[#00E5A0] border-l-2 border-[#00E5A0] rounded-l-none' : 'text-gray-400 hover:bg-white/[0.02] hover:text-white'}`}
          >
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-4 h-4" />
              <span>Piracy Alerts</span>
            </div>
            {piracyAlerts.length > 0 && (
              <span className="bg-red-500 text-white font-mono text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                {piracyAlerts.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('expiry')}
            className={`w-full text-left flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${activeTab === 'expiry' ? 'bg-[#00E5A0]/5 text-[#00E5A0] border-l-2 border-[#00E5A0] rounded-l-none' : 'text-gray-400 hover:bg-white/[0.02] hover:text-white'}`}
          >
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4" />
              <span>Expiry Watch</span>
            </div>
            {expiringProducts.length > 0 && (
              <span className="bg-yellow-500/10 text-yellow-400 font-mono text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                {expiringProducts.length}
              </span>
            )}
          </button>

          <div className="border-t border-white/[0.03] my-4 pt-4" />
          <span className="font-mono text-[9px] text-gray-500 font-bold tracking-wider block px-3 mb-2 uppercase">Consumer Workspace</span>

          <button
            onClick={() => setActiveTab('buyer')}
            className={`w-full text-left flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${activeTab === 'buyer' ? 'bg-[#00E5A0]/5 text-[#00E5A0] border-l-2 border-[#00E5A0] rounded-l-none' : 'text-gray-400 hover:bg-white/[0.02] hover:text-white'}`}
          >
            <div className="flex items-center gap-3">
              <Smartphone className="w-4 h-4" />
              <span>Verify Product</span>
            </div>
            <span className="bg-purple-500/10 text-purple-300 font-mono text-[9px] px-1.5 py-0.5 rounded font-bold">MOCK</span>
          </button>

          <div className="border-t border-white/[0.03] my-4 pt-4" />
          <span className="font-mono text-[9px] text-gray-500 font-bold tracking-wider block px-3 mb-2 uppercase">Global Setup</span>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${activeTab === 'settings' ? 'bg-[#00E5A0]/5 text-[#00E5A0] border-l-2 border-[#00E5A0] rounded-l-none' : 'text-gray-400 hover:bg-white/[0.02] hover:text-white'}`}
          >
            <Settings className="w-4 h-4" />
            <span>Preferences</span>
          </button>
        </nav>

        {/* Profile / Log Out Panel */}
        <div className="p-4 border-t border-white/[0.04]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#00E5A0] to-purple-500 flex items-center justify-center font-display text-xs font-black text-white">
                {company.nameOfCompany ? company.nameOfCompany.slice(0,2).toUpperCase() : 'CO'}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate max-w-[120px]">{company.nameOfCompany || 'Guest Client'}</div>
                <div className="text-[10px] text-gray-500 font-mono truncate max-w-[120px]">MFR-{company.id || 'N/A'}</div>
              </div>
            </div>
          </div>
          
          <button
            onClick={onBackToLanding}
            className="w-full bg-[#050A0E] hover:bg-white/[0.03] border border-white/[0.08] hover:border-white/[0.12] text-gray-400 hover:text-white text-[11px] font-bold py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Exit Sandbox</span>
          </button>
        </div>
      </aside>

      {/* MAIN VIEW AREA */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top telemetry bar */}
        <div className="px-6 py-4 border-b border-white/[0.04] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-lg font-bold text-white flex items-center gap-2">
              {activeTab === 'dashboard' && 'Manufacturer Dashboard'}
              {activeTab === 'intelligence' && 'Continental Supply Intelligence'}
              {activeTab === 'database' && 'Secure Brand Registry Archive'}
              {activeTab === 'piracy' && 'Enforcement Prosecution Panel'}
              {activeTab === 'expiry' && 'Inventory Expiry Watchlist'}
              {activeTab === 'buyer' && 'Web Scanner Simulator'}
              {activeTab === 'settings' && 'Platform Settings'}
            </h1>
            <p className="text-gray-400 text-xs">
              {activeTab === 'dashboard' && 'Register company assets and print unique unit tracking codes.'}
              {activeTab === 'intelligence' && 'Live geolocation check logs and counterfeit intrusion analytics.'}
              {activeTab === 'database' && 'Inspect and manage all cryptographically registered assets.'}
              {activeTab === 'piracy' && 'Inspect mismatch warnings and file prosecution reports.'}
              {activeTab === 'expiry' && 'Identify and discount products nearing warranty milestones.'}
              {activeTab === 'buyer' && 'Simulate scanning barcodes to check authenticity.'}
              {activeTab === 'settings' && 'Configure custom printers, auto-save states, and database resets.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 bg-[#00E5A0]/5 border border-[#00E5A0]/20 rounded-full px-3 py-1 font-mono text-[10px] text-[#00E5A0] font-semibold select-none">
              <span className="w-1.5 h-1.5 bg-[#00E5A0] rounded-full animate-ping" />
              <span>Sandbox Telemetry Connected</span>
            </div>
          </div>
        </div>

        {/* ACTIVE TABS VIEW CONTROLLER */}
        <div className="p-6">
          {activeTab === 'dashboard' && (
            <ManufacturerDashboard
              company={company}
              setCompany={setCompany}
              products={products}
              setProducts={setProducts}
              onSaveToRegistry={handleSaveToRegistry}
              incrementSessionBarcodes={(qty) => setSessionBarcodes(prev => prev + qty)}
              expiryCount={expiringProducts.length}
            />
          )}

          {activeTab === 'intelligence' && (
            <IntelligenceDashboard
              scanHistory={scanHistory}
              productsRegisteredCount={products.length}
              piracyCount={piracyAlerts.length}
              expiryCount={expiringProducts.length}
            />
          )}

          {activeTab === 'database' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-[#0C1219] border border-white/[0.06] rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-6">
                  {/* Search Bar */}
                  <div className="relative flex-1 max-w-md w-full">
                    <input
                      type="text"
                      value={dbSearch}
                      onChange={(e) => setDbSearch(e.target.value)}
                      placeholder="Search registered products by name or barcode ID..."
                      className="w-full bg-[#050A0E] border border-white/[0.1] focus:border-[#00E5A0] text-sm text-white rounded-xl pl-10 pr-4 py-3 outline-none transition-colors"
                    />
                    <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-500" />
                  </div>

                  {/* Filter and export actions */}
                  <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                    <select
                      value={dbCategoryFilter}
                      onChange={(e) => setDbCategoryFilter(e.target.value)}
                      className="bg-[#050A0E] border border-white/[0.1] text-xs text-white rounded-lg px-3 py-2 outline-none"
                    >
                      <option value="">All Categories</option>
                      <option>Beverages</option>
                      <option>Pharmaceuticals</option>
                      <option>Eatables</option>
                      <option>Cosmetics</option>
                      <option>Electronics</option>
                    </select>

                    <button
                      onClick={exportRegistryCSV}
                      className="bg-[#0C1219] hover:bg-white/[0.02] border border-white/[0.08] text-gray-300 hover:text-white font-semibold text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Export CSV</span>
                    </button>

                    <button
                      onClick={handleClearDatabase}
                      className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 font-bold text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Purge Registry</span>
                    </button>
                  </div>
                </div>

                {/* Database Table list */}
                <div className="border border-white/[0.05] rounded-xl overflow-hidden bg-[#050A0E]">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-[#0C1219] border-b border-white/[0.04] text-gray-400 uppercase text-[10px] tracking-wider font-mono">
                          <th className="py-4 px-4 font-bold">Product</th>
                          <th className="py-4 px-4 font-bold">Category</th>
                          <th className="py-4 px-4 font-bold">Unit Price</th>
                          <th className="py-4 px-4 font-bold">Expiry Date</th>
                          <th className="py-4 px-4 font-bold">NAFDAC / Reg</th>
                          <th className="py-4 px-4 font-bold">Unique Cryptocode</th>
                          <th className="py-4 px-4 font-bold text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.02]">
                        {filteredProducts.length > 0 ? (
                          filteredProducts.map((p) => (
                            <tr key={p.id} className="hover:bg-white/[0.01] transition-colors group">
                              <td className="py-4 px-4">
                                <div className="font-bold text-white text-sm">{p.productName}</div>
                                <div className="text-gray-500 text-[10px] mt-0.5">{p.size}</div>
                              </td>
                              <td className="py-4 px-4 text-gray-300 font-medium">{p.category}</td>
                              <td className="py-4 px-4 font-mono font-bold text-white">₦{p.price.toLocaleString()}</td>
                              <td className="py-4 px-4 text-yellow-400 font-mono">{p.expiry.split('T')[0]}</td>
                              <td className="py-4 px-4 text-gray-400 font-mono">{p.govRegNo}</td>
                              <td className="py-4 px-4 text-[#00E5A0] font-mono select-all truncate max-w-[180px]">{p.barcode}</td>
                              <td className="py-4 px-4 text-center">
                                <button
                                  onClick={() => handleDeleteProduct(p.id)}
                                  className="text-gray-500 hover:text-red-400 p-1.5 rounded hover:bg-red-500/10 transition-all cursor-pointer"
                                  title="Delete product"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={7} className="py-16 text-center text-gray-500 italic">
                              No certified products found matching filters. Write a new batch in Brand Console.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'piracy' && (
            <PiracyFiler
              piracyAlerts={piracyAlerts}
              setPiracyAlerts={setPiracyAlerts}
              reports={reports}
              setReports={setReports}
              companyName={company.nameOfCompany}
              mfrId={`${company.nameOfCompany}-${company.id}`}
              ceoName={company.ceo}
              regNo={company.regNo}
              country={company.country}
              email={company.email}
            />
          )}

          {activeTab === 'expiry' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-[#0C1219] border border-white/[0.06] rounded-2xl p-6">
                <div className="border-b border-white/[0.04] pb-4 mb-6">
                  <h3 className="font-display text-sm font-bold text-white">Inventory Expiry Warning List</h3>
                  <p className="text-gray-400 text-xs mt-1">Isolates registered items expiring within 30 days. Fast-track discounts to avoid lost stock value.</p>
                </div>

                <div className="border border-white/[0.05] rounded-xl overflow-hidden bg-[#050A0E]">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-[#0C1219] border-b border-white/[0.04] text-gray-400 uppercase text-[10px] tracking-wider font-mono">
                        <th className="py-4 px-4">Expired Product Item</th>
                        <th className="py-4 px-4">Cryptocode</th>
                        <th className="py-4 px-4">Expiry Date</th>
                        <th className="py-4 px-4">Days remaining</th>
                        <th className="py-4 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.02]">
                      {expiringProducts.length > 0 ? (
                        expiringProducts.map((p) => {
                          const expDate = new Date(p.expiry).getTime();
                          const currDate = new Date("2026-07-15T00:00:00").getTime();
                          const diffDays = Math.max(0, Math.floor((expDate - currDate) / (1000 * 3600 * 24)));
                          return (
                            <tr key={p.id} className="hover:bg-white/[0.01] transition-all">
                              <td className="py-4 px-4">
                                <div className="font-bold text-white text-sm">{p.productName}</div>
                                <div className="text-gray-500 text-[10px] mt-0.5">{p.category} · Price: ₦{p.price}</div>
                              </td>
                              <td className="py-4 px-4 text-gray-400 font-mono">{p.barcode}</td>
                              <td className="py-4 px-4 text-yellow-500 font-mono font-bold">{p.expiry.split('T')[0]}</td>
                              <td className="py-4 px-4 font-bold text-red-400 font-mono">{diffDays} days remaining</td>
                              <td className="py-4 px-4">
                                <button
                                  onClick={() => handleDiscountProduct(p.id)}
                                  className="bg-yellow-500/10 hover:bg-yellow-500/20 border border-yellow-500/20 text-yellow-400 font-bold text-[11px] px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                                >
                                  Apply Coupon (20%)
                                </button>
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan={5} className="py-12 text-center text-gray-500 italic">
                            All products show long-term safety dates. No items on expiry alert.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'buyer' && (
            <ConsumerPortal
              products={products}
              onTriggerPiracyAlert={handleTriggerPiracyAlert}
              onAddScanHistory={handleAddScanHistory}
            />
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-[#0C1219] border border-white/[0.06] rounded-2xl p-6 space-y-6">
                <div>
                  <h3 className="font-display text-sm font-bold text-white mb-1">Onboarding Preferences</h3>
                  <p className="text-gray-400 text-xs">Customize barcode scanner telemetry rules and backup registries.</p>
                </div>

                <div className="space-y-4 border-t border-white/[0.04] pt-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold text-white block">Auto-Save Product Batches</span>
                      <span className="text-gray-400 text-[11px]">Directly insert generated barcodes into the secure directory immediately.</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={autoSave}
                        onChange={(e) => setAutoSave(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-gray-800 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-gray-400 after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#00E5A0] peer-checked:after:bg-[#00140C]" />
                    </label>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-white/[0.03] pt-4">
                    <div>
                      <span className="text-xs font-bold text-white block">Active Warning Banners</span>
                      <span className="text-gray-400 text-[11px]">Display real-time telemetry piracy warnings directly inside console headers.</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={showBanners}
                        onChange={(e) => setShowBanners(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-gray-800 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-gray-400 after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#00E5A0] peer-checked:after:bg-[#00140C]" />
                    </label>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-white/[0.03] pt-4">
                    <div>
                      <span className="text-xs font-bold text-white block">Secure Cryptocode Format</span>
                      <span className="text-gray-400 text-[11px]">Specify the standard format utilized for cryptographic scanning.</span>
                    </div>
                    <select
                      value={printTheme}
                      onChange={(e) => setPrintTheme(e.target.value)}
                      className="bg-[#050A0E] border border-white/[0.1] text-xs text-white rounded-lg px-3 py-2 outline-none font-mono"
                    >
                      <option value="CODE128">CODE128 (Secure Standard)</option>
                      <option value="CODE39">CODE39 (Alternative)</option>
                    </select>
                  </div>
                </div>

                <div className="border-t border-white/[0.04] pt-6 flex flex-col gap-2">
                  <h4 className="text-xs font-bold text-red-400 uppercase tracking-wider mb-2">Destructive Operations</h4>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-red-500/[0.02] border border-red-500/20 rounded-xl p-4">
                    <div>
                      <span className="text-xs font-bold text-white block">Hard Reset Database Registry</span>
                      <span className="text-gray-400 text-[11px]">Deletes all registered products, clean scan logs, and clears complainant records.</span>
                    </div>
                    <button
                      onClick={() => {
                        if (window.confirm('WARNING: This resets all database registries to empty. Proceed?')) {
                          setProducts([]);
                          setPiracyAlerts([]);
                          setScanHistory([]);
                          setReports([]);
                          setCompany({
                            nameOfCompany: '',
                            regNo: '',
                            dateIssued: '',
                            email: '',
                            country: '',
                            ceo: '',
                            affiliate: false,
                            affiliateCompanyName: '',
                            id: ''
                          });
                          alert('Master database hard-reset complete.');
                        }
                      }}
                      className="bg-red-500 hover:bg-red-600 text-white font-bold text-xs px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
                    >
                      Master Reset Registry
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

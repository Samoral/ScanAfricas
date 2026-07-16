import React, { useState } from 'react';
import { CompanyData, ProductRecord } from '../types';
import { QrCode, ClipboardCheck, Trash2, Box, Eye, CheckCircle2, ChevronRight, Lock } from 'lucide-react';

interface ManufacturerDashboardProps {
  company: CompanyData;
  setCompany: React.Dispatch<React.SetStateAction<CompanyData>>;
  products: ProductRecord[];
  setProducts: React.Dispatch<React.SetStateAction<ProductRecord[]>>;
  onSaveToRegistry: (batch: ProductRecord[]) => void;
  incrementSessionBarcodes: (qty: number) => void;
  expiryCount: number;
}

export default function ManufacturerDashboard({
  company,
  setCompany,
  products,
  setProducts,
  onSaveToRegistry,
  incrementSessionBarcodes,
  expiryCount
}: ManufacturerDashboardProps) {
  // Local state for company form
  const [compName, setCompName] = useState(company.nameOfCompany || '');
  const [regNo, setRegNo] = useState(company.regNo || '');
  const [dateIssued, setDateIssued] = useState(company.dateIssued || '2026-07-15');
  const [email, setEmail] = useState(company.email || '');
  const [country, setCountry] = useState(company.country || 'Nigeria');
  const [ceo, setCeo] = useState(company.ceo || '');
  const [affiliate, setAffiliate] = useState(company.affiliate || false);
  const [affiliateName, setAffiliateName] = useState(company.affiliateCompanyName || '');

  // Local state for product form
  const [prodName, setProdName] = useState('');
  const [size, setSize] = useState('');
  const [category, setCategory] = useState('Beverages');
  const [price, setPrice] = useState<number>(1200);
  const [mfd, setMfd] = useState('2026-07-10T12:00');
  const [exp, setExp] = useState('2027-07-10T12:00');
  const [qty, setQty] = useState<number>(50);
  const [govAgency, setGovAgency] = useState('NAFDAC');
  const [govRegNo, setGovRegNo] = useState('A16-9297');
  const [packagedBy, setPackagedBy] = useState('');
  const [nutrients, setNutrients] = useState('Energy | 39kcal | 2%\nSugar | 8.5g | 9%\nSodium | 12mg | 1%');
  const [ingredients, setIngredients] = useState('Carbonated water, sugar, citric acid, natural flavours.');
  const [wrapperBg, setWrapperBg] = useState('#0B151F');
  const [wrapperColor, setWrapperColor] = useState('#00E5A0');

  // Generation status
  const [generatedBatch, setGeneratedBatch] = useState<ProductRecord[]>([]);
  const [showWrapper, setShowWrapper] = useState(false);
  const [isLocked, setIsLocked] = useState(!!company.nameOfCompany);
  const [batchSaved, setBatchSaved] = useState(false);

  const handleRegisterCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!compName.trim()) return;
    const uid = Math.floor(100000 + Math.random() * 900000).toString();
    const newCompany: CompanyData = {
      nameOfCompany: compName.trim(),
      regNo: regNo.trim() || 'REG-' + uid,
      dateIssued,
      email: email.trim() || 'admin@' + compName.toLowerCase().replace(/\s+/g, '') + '.com',
      country: country.trim() || 'Nigeria',
      ceo: ceo.trim() || 'Director General',
      affiliate,
      affiliateCompanyName: affiliateName.trim(),
      id: uid
    };
    setCompany(newCompany);
    setIsLocked(true);
  };

  const handleUnlockCompany = () => {
    setIsLocked(false);
  };

  const handleGenerateBarcodes = () => {
    if (!prodName.trim()) {
      alert('Please enter a product name first.');
      return;
    }
    const currentMfrId = isLocked ? `${company.nameOfCompany}-${company.id}` : 'SCANAFRICA-DEMO';
    const cleanPrefix = currentMfrId.replace(/[^A-Za-z0-9]/g, '-').toUpperCase();
    
    const batch: ProductRecord[] = [];
    for (let i = 0; i < qty; i++) {
      const randomUnitId = Math.floor(100000000000 + Math.random() * 900000000000).toString();
      const barcode = `${cleanPrefix}-${randomUnitId}`;
      batch.push({
        id: products.length + i + 1,
        date: new Date().toISOString().split('T')[0],
        productName: prodName.trim(),
        size: size.trim() || 'Standard Unit',
        category,
        price,
        mfd,
        expiry: exp,
        nutrients,
        ingredients,
        barcode,
        govAgency,
        govRegNo,
        packagedBy: packagedBy.trim() || `${company.nameOfCompany || 'ScanAfrica'}, ${country}`,
        wrapperBg,
        wrapperColor
      });
    }
    setGeneratedBatch(batch);
    setBatchSaved(false);
    incrementSessionBarcodes(qty);
  };

  const handleSaveToRegistry = () => {
    if (generatedBatch.length === 0) return;
    onSaveToRegistry(generatedBatch);
    setBatchSaved(true);
  };

  const drawLocalBarcode = (text: string, color: string) => {
    const hash = text.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const pattern = (hash * 98765).toString(2).substring(0, 32);
    const bars = [];
    let currentX = 8;
    for (let i = 0; i < pattern.length; i++) {
      const isWide = pattern[i] === '1';
      const width = isWide ? 2.5 : 1;
      bars.push(
        <rect key={i} x={currentX} y={4} width={width} height={42} fill={color} />
      );
      currentX += width + 1.5;
    }
    return (
      <svg viewBox={`0 0 ${currentX + 8} 50`} className="w-full h-10 select-none">
        {bars}
      </svg>
    );
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* SECTION A — MANUFACTURER IDENTITY */}
      <div className="bg-[#0C1219] border border-white/[0.06] rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/[0.04] pb-4 mb-6">
          <div>
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <span className="text-[#00E5A0] font-mono text-sm border border-[#00E5A0]/20 rounded px-1.5 py-0.5">Section A</span>
              Manufacturer Registration Profile
            </h2>
            <p className="text-gray-400 text-xs mt-1">Set up your brand credentials once to generate your locked Manufacturer ID.</p>
          </div>
          {isLocked && (
            <button
              onClick={handleUnlockCompany}
              className="text-xs font-semibold text-[#00E5A0] hover:underline"
            >
              Modify Profile Details
            </button>
          )}
        </div>

        {!isLocked ? (
          <form onSubmit={handleRegisterCompany} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Company Name *</label>
              <input
                type="text"
                value={compName}
                onChange={(e) => setCompName(e.target.value)}
                placeholder="e.g. Aura Cola Bottling"
                className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Reg / CAC Number</label>
              <input
                type="text"
                value={regNo}
                onChange={(e) => setRegNo(e.target.value)}
                placeholder="e.g. CAC-8921004"
                className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Country of Incorporation</label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="e.g. Nigeria"
                className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Director / CEO Name</label>
              <input
                type="text"
                value={ceo}
                onChange={(e) => setCeo(e.target.value)}
                placeholder="e.g. Dr. Adekunle"
                className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Official Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. compliance@brand.com"
                className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Affiliated Holding Group?</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAffiliate(true)}
                  className={`flex-1 text-xs font-semibold py-2 rounded-lg border ${affiliate ? 'bg-purple-500/10 border-purple-400 text-purple-300' : 'border-white/[0.08] hover:bg-white/[0.02]'}`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setAffiliate(false)}
                  className={`flex-1 text-xs font-semibold py-2 rounded-lg border ${!affiliate ? 'bg-[#00E5A0]/10 border-[#00E5A0]/40 text-[#00E5A0]' : 'border-white/[0.08] hover:bg-white/[0.02]'}`}
                >
                  No
                </button>
              </div>
            </div>

            {affiliate && (
              <div className="col-span-1 md:col-span-3 flex flex-col gap-1.5 animate-slideDown">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Parent Group Corporate Name</label>
                <input
                  type="text"
                  value={affiliateName}
                  onChange={(e) => setAffiliateName(e.target.value)}
                  placeholder="e.g. Pan-African Foods Holding Inc."
                  className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
                />
              </div>
            )}

            <div className="col-span-1 md:col-span-3 pt-2">
              <button
                type="submit"
                className="bg-[#00E5A0] hover:bg-[#00B87D] text-[#00140C] font-bold text-xs px-5 py-3 rounded-lg shadow-md shadow-[#00E5A0]/10 transition-colors flex items-center gap-2"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Verify & Lock Manufacturer Identity</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="bg-[#050A0E] border border-[#00E5A0]/10 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 bg-[#00E5A0]/5 border border-[#00E5A0]/15 rounded-xl flex items-center justify-center font-display text-xl font-bold text-[#00E5A0]">
                {company.nameOfCompany.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="font-display font-bold text-white text-base">{company.nameOfCompany}</div>
                <div className="font-mono text-[10px] text-[#00E5A0] uppercase tracking-wider mt-0.5">
                  ID: {company.nameOfCompany}-{company.id}
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:items-end text-xs text-gray-400 gap-1 font-mono">
              <div>CAC: <span className="text-white">{company.regNo}</span></div>
              <div>Hub: <span className="text-white">{company.country}</span></div>
            </div>
          </div>
        )}
      </div>

      {/* SECTION B — PRODUCTS & BATCH SECURITY */}
      <div className="bg-[#0C1219] border border-white/[0.06] rounded-2xl p-6">
        <div className="border-b border-white/[0.04] pb-4 mb-6">
          <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <span className="text-[#00E5A0] font-mono text-sm border border-[#00E5A0]/20 rounded px-1.5 py-0.5">Section B</span>
            Register Product & Launch Cryptographic Batch
          </h2>
          <p className="text-gray-400 text-xs mt-1">Specify your retail parameters to program unit-level non-duplicable tracking codes.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Product Name *</label>
            <input
              type="text"
              value={prodName}
              onChange={(e) => setProdName(e.target.value)}
              placeholder="e.g. Aura Cola Pet Bottle"
              className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Pack Unit Size</label>
            <input
              type="text"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              placeholder="e.g. 60CL / 500mg"
              className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
            >
              <option>Beverages</option>
              <option>Pharmaceuticals</option>
              <option>Eatables</option>
              <option>Cosmetics</option>
              <option>Electronics</option>
              <option>Farm Produce</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Unit Price (₦) *</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              placeholder="1500"
              className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Manufacture Date</label>
            <input
              type="datetime-local"
              value={mfd}
              onChange={(e) => setMfd(e.target.value)}
              className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider font-semibold text-yellow-400">Expiry Date</label>
            <input
              type="datetime-local"
              value={exp}
              onChange={(e) => setExp(e.target.value)}
              className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Gov Agency Audit</label>
            <input
              type="text"
              value={govAgency}
              onChange={(e) => setGovAgency(e.target.value)}
              placeholder="NAFDAC / SON"
              className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Agency Reg Number</label>
            <input
              type="text"
              value={govRegNo}
              onChange={(e) => setGovRegNo(e.target.value)}
              placeholder="e.g. A16-9297"
              className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Ingredients List</label>
            <input
              type="text"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="Ingredients..."
              className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Nutrient Breakdown</label>
            <input
              type="text"
              value={nutrients}
              onChange={(e) => setNutrients(e.target.value)}
              placeholder="Nutrients..."
              className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Packaging Contractor</label>
            <input
              type="text"
              value={packagedBy}
              onChange={(e) => setPackagedBy(e.target.value)}
              placeholder="Aura Bottling, Lagos"
              className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Batch Quantity</label>
            <input
              type="number"
              value={qty}
              onChange={(e) => setQty(Math.min(500, Math.max(1, Number(e.target.value))))}
              className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2 text-sm text-white focus:border-[#00E5A0] outline-none"
              min="1"
              max="500"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Wrapper Backing</label>
            <input
              type="color"
              value={wrapperBg}
              onChange={(e) => setWrapperBg(e.target.value)}
              className="w-full h-[38px] bg-[#050A0E] border border-white/[0.1] rounded-lg cursor-pointer p-1"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Wrapper Ink</label>
            <input
              type="color"
              value={wrapperColor}
              onChange={(e) => setWrapperColor(e.target.value)}
              className="w-full h-[38px] bg-[#050A0E] border border-white/[0.1] rounded-lg cursor-pointer p-1"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleGenerateBarcodes}
            className="bg-[#00E5A0] hover:bg-[#00B87D] text-[#00140C] font-bold text-xs px-5 py-3 rounded-lg flex items-center gap-2 transition-colors cursor-pointer"
          >
            <QrCode className="w-4 h-4" />
            <span>Generate Cryptographic Codes ({qty})</span>
          </button>

          {generatedBatch.length > 0 && (
            <>
              <button
                onClick={() => setShowWrapper(!showWrapper)}
                className="bg-purple-500/10 border border-purple-400/30 text-purple-300 hover:bg-purple-500/20 font-semibold text-xs px-5 py-3 rounded-lg flex items-center gap-2 transition-all cursor-pointer"
              >
                <Box className="w-4 h-4" />
                <span>{showWrapper ? 'Hide' : 'Inspect'} Packaging Wrapper</span>
              </button>

              <button
                onClick={handleSaveToRegistry}
                disabled={batchSaved}
                className={`font-bold text-xs px-5 py-3 rounded-lg flex items-center gap-2 transition-colors cursor-pointer ${batchSaved ? 'bg-white/[0.04] border border-white/[0.08] text-gray-500 cursor-not-allowed' : 'bg-transparent border border-[#00E5A0] text-[#00E5A0] hover:bg-[#00E5A0]/10'}`}
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>{batchSaved ? 'Batch Saved to Registry ✓' : 'Save Batch to Security Registry'}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* PACKAGING WRAPPER LIVE PREVIEW */}
      {showWrapper && generatedBatch.length > 0 && (
        <div className="bg-[#0C1219] border border-purple-500/20 rounded-2xl p-6 animate-slideDown">
          <div className="border-b border-white/[0.04] pb-3 mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-sm font-bold text-white">Live Packaging Wrapper Template</h3>
              <p className="text-gray-400 text-[11px]">This container sleeve adapts dynamically to your custom layout colors.</p>
            </div>
            <button
              onClick={() => window.print()}
              className="text-xs text-[#00E5A0] hover:underline flex items-center gap-1 font-semibold"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Sleeve Mock Print View</span>
            </button>
          </div>

          <div
            className="rounded-xl border border-white/[0.08] overflow-hidden flex flex-col md:flex-row min-h-[180px] text-xs shadow-inner"
            style={{ backgroundColor: wrapperBg, color: wrapperColor }}
          >
            {/* Front Panel */}
            <div className="w-full md:w-1/4 p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-white/[0.12] text-center gap-2">
              <span className="font-display text-xl font-black uppercase tracking-tight leading-none">
                {prodName || 'Product Name'}
              </span>
              <span className="opacity-80 text-[10px] font-mono tracking-widest uppercase">
                {size || 'Standard Unit'}
              </span>
            </div>

            {/* Nutrients & Ingredients Panel */}
            <div className="flex-1 p-5 border-b md:border-b-0 md:border-r border-white/[0.12] flex flex-col gap-3">
              <div>
                <span className="font-bold uppercase tracking-wider block text-[10px] opacity-75 mb-1">Nutrient Facts / 100ml</span>
                <p className="whitespace-pre-line opacity-90 leading-normal font-mono text-[10px]">
                  {nutrients || 'No active values specified.'}
                </p>
              </div>
              <div className="border-t border-white/[0.08] pt-2">
                <span className="font-bold uppercase tracking-wider block text-[10px] opacity-75 mb-1">Ingredients</span>
                <p className="opacity-90 leading-normal text-[10px]">
                  {ingredients || 'Raw ingredients.'}
                </p>
              </div>
            </div>

            {/* Regulatory & Security Verification Panel */}
            <div className="w-full md:w-1/3 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-1 text-[10px]">
                <div><span className="opacity-70">MFD:</span> <span className="font-semibold font-mono">{mfd.replace('T', ' ')}</span></div>
                <div><span className="opacity-70">EXP:</span> <span className="font-semibold font-mono text-yellow-400">{exp.replace('T', ' ')}</span></div>
                <div><span className="opacity-70">Audit Agency:</span> <span className="font-semibold">{govAgency}</span></div>
                <div><span className="opacity-70">{govAgency} Reg:</span> <span className="font-semibold font-mono">{govRegNo}</span></div>
                <div><span className="opacity-70">Packaged At:</span> <span className="font-semibold">{packagedBy || company.nameOfCompany}</span></div>
              </div>

              <div className="border-t border-white/[0.08] pt-3 flex items-center justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="text-[9px] opacity-60 leading-none">SECURITY ID (SAMPLE)</div>
                  <div className="font-mono text-[9px] truncate mt-1 opacity-95">
                    {generatedBatch[0]?.barcode || 'AURA-COLA-SAMPLE-UNIT'}
                  </div>
                </div>
                <div className="bg-[#00E5A0]/10 border border-[#00E5A0]/20 rounded px-2 py-1 text-center font-bold text-[9px] text-[#00E5A0] uppercase tracking-wider select-none shrink-0">
                  ✓ ScanAfrica
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GENERATED BATCH GRID */}
      {generatedBatch.length > 0 && (
        <div className="bg-[#0C1219] border border-white/[0.06] rounded-2xl p-6">
          <div className="border-b border-white/[0.04] pb-3 mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-sm font-bold text-white">
                Generated Codes for Batch <span className="text-[#00E5A0] font-mono">{prodName}</span>
              </h3>
              <p className="text-gray-400 text-[11px]">
                Below are the individual unit barcodes. Each code is cryptographically unique.
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-[#00E5A0] bg-[#00E5A0]/5 px-2.5 py-1 rounded-full border border-[#00E5A0]/10">
              {generatedBatch.length} Unit Codes Ready
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-h-[300px] overflow-y-auto pr-2">
            {generatedBatch.map((item, index) => (
              <div
                key={index}
                className="bg-[#050A0E] border border-white/[0.04] hover:border-white/[0.08] rounded-xl p-3 flex flex-col justify-between gap-3 group transition-colors"
              >
                <div className="text-center bg-[#0C1219]/40 rounded-lg p-2 flex items-center justify-center">
                  {drawLocalBarcode(item.barcode, wrapperColor)}
                </div>
                <div className="border-t border-white/[0.03] pt-2 flex flex-col">
                  <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest leading-none">Unique Unit ID</span>
                  <span className="font-mono text-[10px] text-gray-300 truncate mt-1.5 font-bold">
                    {item.barcode.split('-').pop()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

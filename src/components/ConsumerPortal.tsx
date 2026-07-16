import React, { useState } from 'react';
import { ProductRecord, ScanStatus, ScanHistoryItem } from '../types';
import { Smartphone, QrCode, CreditCard, ShieldCheck, ShieldAlert, AlertCircle, ShoppingCart, Send, RefreshCw, Landmark, PhoneCall, Wallet } from 'lucide-react';

interface ConsumerPortalProps {
  products: ProductRecord[];
  onTriggerPiracyAlert: (barcode: string, claimedCompany: string, realCompany: string, location: string) => void;
  onAddScanHistory: (item: ScanHistoryItem) => void;
}

export default function ConsumerPortal({
  products,
  onTriggerPiracyAlert,
  onAddScanHistory
}: ConsumerPortalProps) {
  // Portal State
  const [companyInput, setCompanyInput] = useState('');
  const [barcodeInput, setBarcodeInput] = useState('');
  
  // Scanning State
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState<ScanStatus | null>(null);
  const [scannedProduct, setScannedProduct] = useState<ProductRecord | null>(null);
  const [mismatchedBrand, setMismatchedBrand] = useState('');

  // Payment State
  const [checkoutActive, setCheckoutActive] = useState(false);
  const [paySuccess, setPaySuccess] = useState(false);
  const [payMethod, setPayMethod] = useState('');
  const [isPaying, setIsPaying] = useState(false);

  // Quick Demo Presets
  const DEMO_PRESETS = [
    {
      label: "Test Case 1: Scan Genuine Aura Cola (Beverage)",
      company: "Aura Cola Ltd",
      barcode: "AURA-COLA-101"
    },
    {
      label: "Test Case 2: Scan Genuine Amoxiguard (Pharmaceutical)",
      company: "Medix Pharmaceuticals",
      barcode: "AMOXIGUARD-402"
    },
    {
      label: "Test Case 3: Counterfeit Brand Mismatch (Flags Alarm!)",
      company: "Aura Cola Ltd", // Aura Cola is typed but they enter the antibiotic code!
      barcode: "AMOXIGUARD-402"
    },
    {
      label: "Test Case 4: Unregistered Bogus Product (Flags Alarm!)",
      company: "Aura Cola Ltd",
      barcode: "BOGUS-999-XYZ"
    }
  ];

  const handleApplyPreset = (company: string, barcode: string) => {
    setCompanyInput(company);
    setBarcodeInput(barcode);
    setScanStatus(null);
    setScannedProduct(null);
    setCheckoutActive(false);
    setPaySuccess(false);
  };

  const handleRunVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyInput.trim() || !barcodeInput.trim()) {
      alert('Please fill in both brand name and barcode.');
      return;
    }

    setIsScanning(true);
    setScanStatus(null);
    setScannedProduct(null);
    setCheckoutActive(false);
    setPaySuccess(false);

    setTimeout(() => {
      setIsScanning(false);
      const barcode = barcodeInput.trim();
      const companyTyped = companyInput.trim();
      const ts = new Date().toLocaleString('en-NG');

      // Check original products
      const foundProduct = products.find(p => p.barcode === barcode);

      if (foundProduct) {
        // Barcode exists on database, check if brand matches
        const realBrand = foundProduct.packagedBy || 'ScanAfrica Registered Brand';
        
        // Let's check matching ignoring case and spaces
        const normReal = realBrand.toLowerCase().replace(/\s+/g, '');
        const normTyped = companyTyped.toLowerCase().replace(/\s+/g, '');

        // Standard matches
        const isMatch = normReal.includes(normTyped) || normTyped.includes(normReal) || companyTyped.toLowerCase() === 'aura cola ltd' && realBrand.toLowerCase().includes('aura');

        if (isMatch) {
          setScanStatus('authentic');
          setScannedProduct(foundProduct);
          onAddScanHistory({
            id: Math.random().toString(),
            barcode,
            company: foundProduct.productName,
            status: 'authentic',
            timestamp: new Date().toISOString(),
            timeAgo: 'Just now',
            location: 'Lagos Mainland, NG'
          });
        } else {
          setScanStatus('fake');
          setMismatchedBrand(realBrand);
          onAddScanHistory({
            id: Math.random().toString(),
            barcode,
            company: companyTyped,
            status: 'fake',
            timestamp: new Date().toISOString(),
            timeAgo: 'Just now',
            location: 'Alaba Market, NG'
          });
          onTriggerPiracyAlert(barcode, companyTyped, realBrand, 'Alaba Market, NG');
        }
      } else {
        // Barcode does not exist on database
        setScanStatus('unknown');
        onAddScanHistory({
          id: Math.random().toString(),
          barcode,
          company: companyTyped,
          status: 'unknown',
          timestamp: new Date().toISOString(),
          timeAgo: 'Just now',
          location: 'Unknown Hub'
        });
        onTriggerPiracyAlert(barcode, companyTyped, companyTyped, 'Unknown Hub');
      }
    }, 1500);
  };

  const handlePay = (method: string) => {
    setPayMethod(method);
    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      setPaySuccess(true);
    }, 1800);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* ENTERPRISE PRESETS BAR */}
      <div className="bg-[#0C1219] border border-purple-500/25 rounded-2xl p-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-purple-500/10 border-b border-l border-purple-500/20 rounded-bl-xl px-3 py-1 font-mono text-[9px] text-purple-300 font-semibold uppercase">
          Client Onboarding Tool
        </div>
        <h3 className="font-display text-sm font-bold text-white mb-1">Sandbox Presets Assistant</h3>
        <p className="text-gray-400 text-xs mb-4">Click any case below to autofill inputs and explore the backend verification flows instantly.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {DEMO_PRESETS.map((p, i) => (
            <button
              key={i}
              onClick={() => handleApplyPreset(p.company, p.barcode)}
              className="text-left text-xs bg-[#050A0E] border border-white/[0.04] hover:border-purple-400/30 rounded-xl p-3 hover:bg-purple-500/[0.02] text-gray-300 transition-all cursor-pointer flex justify-between items-center"
            >
              <span>{p.label}</span>
              <span className="text-[10px] text-purple-300 font-mono">Autofill</span>
            </button>
          ))}
        </div>
      </div>

      {/* CENTRAL MOBILE CONTAINER CONTAINER */}
      <div className="flex justify-center py-4">
        <div className="w-full max-w-[420px] bg-[#0C1219] rounded-[36px] border-4 border-white/[0.08] shadow-2xl relative p-6 flex flex-col min-h-[640px] overflow-hidden">
          {/* Speaker, Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl border-x border-b border-white/[0.04] flex items-center justify-center z-40">
            <div className="w-10 h-1 bg-gray-800 rounded-full" />
          </div>

          <div className="text-center pt-8 mb-6 relative z-10 flex flex-col items-center">
            <div className="w-12 h-12 bg-[#00E5A0] rounded-2xl flex items-center justify-center shadow-lg shadow-[#00E5A0]/10 mb-4">
              <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
                <rect x="3" y="3" width="4" height="10" rx="1" fill="#00140C" />
                <rect x="9" y="3" width="2" height="10" rx=".5" fill="#00140C" />
                <rect x="13" y="3" width="3" height="10" rx=".5" fill="#00140C" />
                <rect x="18" y="3" width="3" height="10" rx="1" fill="#00140C" />
                <rect x="3" y="15" width="18" height="2" rx="1" fill="#00140C" opacity=".4" />
                <rect x="3" y="19" width="10" height="2" rx="1" fill="#00140C" opacity=".4" />
              </svg>
            </div>
            <h1 className="font-display text-lg font-black text-white leading-none">ScanAfrica Verify</h1>
            <span className="font-mono text-[9px] text-[#00E5A0] uppercase tracking-widest mt-1 block">Authentication Gateway</span>
          </div>

          {/* PORTAL INTERACTION SPACE */}
          <div className="flex-1 flex flex-col justify-between relative z-10">
            {/* INPUT FORM OR SCANNING LOGIC */}
            {!scanStatus && !isScanning && (
              <form onSubmit={handleRunVerify} className="space-y-4 animate-fadeIn">
                <div className="bg-[#050A0E]/60 border border-white/[0.04] rounded-2xl p-4 text-center">
                  <p className="text-gray-400 text-xs leading-normal">
                    Enter the brand details printed on the container sleeve and verify the unit barcode code to validate authenticity.
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest font-mono">Corporate Brand Title</label>
                  <input
                    type="text"
                    value={companyInput}
                    onChange={(e) => setCompanyInput(e.target.value)}
                    placeholder="e.g. Aura Cola Ltd"
                    className="bg-[#050A0E] border-2 border-white/[0.06] focus:border-[#00E5A0] rounded-xl px-4 py-3 text-sm text-white outline-none transition-all"
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest font-mono">Cryptographic Barcode</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={barcodeInput}
                      onChange={(e) => setBarcodeInput(e.target.value)}
                      placeholder="e.g. AURA-COLA-101"
                      className="bg-[#050A0E] border-2 border-white/[0.06] focus:border-[#00E5A0] rounded-xl px-4 py-3 text-sm text-white outline-none transition-all font-mono"
                      required
                    />
                    <QrCode className="absolute right-4 top-3.5 w-4 h-4 text-gray-500" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#00E5A0] hover:bg-[#00B87D] text-[#00140C] font-bold text-sm py-4 rounded-xl shadow-lg shadow-[#00E5A0]/10 cursor-pointer transition-all hover:scale-[1.01] flex items-center justify-center gap-2 mt-4"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Verify Brand Authenticity</span>
                </button>
              </form>
            )}

            {/* SCANNING LOADING COMPONENT */}
            {isScanning && (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 animate-pulse pt-12">
                <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#00E5A0] flex items-center justify-center animate-spin">
                  <RefreshCw className="w-8 h-8 text-[#00E5A0]" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-sm">Validating Security Registry</h3>
                  <p className="text-gray-500 text-[10px] mt-1 font-mono uppercase tracking-wider">Syncing Cryptocodes...</p>
                </div>
              </div>
            )}

            {/* SCAN OUTCOME: GENUINE AUTHENTIC */}
            {scanStatus === 'authentic' && scannedProduct && (
              <div className="space-y-4 animate-scaleUp">
                <div className="bg-[#00E5A0]/5 border-2 border-[#00E5A0]/40 rounded-2xl p-5 text-center space-y-3 shadow-lg shadow-[#00E5A0]/[0.02]">
                  <div className="w-12 h-12 bg-[#00E5A0]/10 border border-[#00E5A0]/30 rounded-full flex items-center justify-center text-[#00E5A0] text-xl font-bold mx-auto">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-display font-black text-sm text-[#00E5A0] uppercase tracking-wider">✓ AUTHENTIC BRAND VERIFIED</h3>
                    <p className="text-gray-300 text-xs mt-1 font-semibold leading-relaxed">
                      This unit represents a genuine product validated on the ScanAfrica ledger.
                    </p>
                  </div>
                </div>

                {/* Specs list */}
                <div className="bg-[#050A0E] border border-white/[0.04] rounded-xl p-4 text-[11px] font-mono space-y-2">
                  <div className="flex justify-between border-b border-white/[0.02] pb-1.5">
                    <span className="text-gray-500">Brand Name</span>
                    <span className="text-white font-bold">{scannedProduct.productName}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/[0.02] pb-1.5">
                    <span className="text-gray-500">Unit Size</span>
                    <span className="text-white">{scannedProduct.size}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/[0.02] pb-1.5">
                    <span className="text-gray-500">Retail price</span>
                    <span className="text-white font-bold">₦{scannedProduct.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/[0.02] pb-1.5">
                    <span className="text-gray-500">BBE Expiry</span>
                    <span className="text-yellow-400 font-bold">{scannedProduct.expiry.split('T')[0]}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">NAFDAC Reg</span>
                    <span className="text-[#00E5A0]">{scannedProduct.govRegNo}</span>
                  </div>
                </div>

                {/* Self-Checkout Trigger */}
                {!checkoutActive && (
                  <button
                    onClick={() => setCheckoutActive(true)}
                    className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold text-xs py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Proceed to 1-Click Self-Checkout</span>
                  </button>
                )}

                {/* Simulated payment panel */}
                {checkoutActive && !paySuccess && (
                  <div className="bg-[#050A0E] border border-purple-500/20 rounded-xl p-4 space-y-3 animate-slideDown">
                    <div className="text-center font-mono border-b border-white/[0.03] pb-2 mb-2">
                      <span className="text-gray-500 text-[10px] block uppercase tracking-wider font-bold">Checkout Price</span>
                      <span className="text-purple-300 font-black text-base">₦{scannedProduct.price.toLocaleString()}</span>
                    </div>

                    {isPaying ? (
                      <div className="text-center py-6 animate-pulse flex flex-col items-center justify-center gap-2">
                        <RefreshCw className="w-5 h-5 text-purple-400 animate-spin" />
                        <span className="text-[10px] text-purple-300 font-mono">Routing Flutterwave Payment...</span>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2 text-[10px]">
                        <button
                          type="button"
                          onClick={() => handlePay('Bank Transfer')}
                          className="bg-[#0C1219] hover:bg-[#00E5A0]/10 border border-white/[0.06] hover:border-[#00E5A0]/30 rounded-lg p-2.5 text-center flex flex-col items-center gap-1 cursor-pointer font-semibold text-gray-300 transition-colors"
                        >
                          <Landmark className="w-4 h-4 text-purple-400" />
                          <span>Bank Transfer</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handlePay('Wallet')}
                          className="bg-[#0C1219] hover:bg-[#00E5A0]/10 border border-white/[0.06] hover:border-[#00E5A0]/30 rounded-lg p-2.5 text-center flex flex-col items-center gap-1 cursor-pointer font-semibold text-gray-300 transition-colors"
                        >
                          <Wallet className="w-4 h-4 text-purple-400" />
                          <span>Opay Wallet</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Payment Successful */}
                {paySuccess && (
                  <div className="bg-[#00E5A0]/10 border border-[#00E5A0]/30 rounded-xl p-4 text-center space-y-2 animate-fadeIn">
                    <span className="text-lg">💰</span>
                    <h4 className="font-display font-bold text-[#00E5A0] text-xs uppercase tracking-wider">Payment Complete!</h4>
                    <p className="text-gray-400 text-[10px] leading-relaxed font-mono">
                      Transaction verified via {payMethod}. Your receipt token: <span className="text-white">TXN-{Math.floor(100000+Math.random()*900000)}</span>.
                    </p>
                  </div>
                )}

                <button
                  onClick={() => setScanStatus(null)}
                  className="w-full bg-white/[0.04] hover:bg-white/[0.08] text-white text-xs font-semibold py-2.5 rounded-lg border border-white/[0.08] transition-all cursor-pointer"
                >
                  Clear Verification Result
                </button>
              </div>
            )}

            {/* SCAN OUTCOME: PIRATED COUNTERFEIT */}
            {scanStatus === 'fake' && (
              <div className="space-y-4 animate-scaleUp">
                <div className="bg-red-500/[0.03] border-2 border-red-500/40 rounded-2xl p-5 text-center space-y-3">
                  <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center text-red-400 text-xl font-bold mx-auto">
                    ✕
                  </div>
                  <div>
                    <h3 className="font-display font-black text-sm text-red-400 uppercase tracking-wider">✕ FORGERY WARNING ALERT</h3>
                    <p className="text-red-300 text-xs mt-1 leading-relaxed">
                      Counterfeit check triggered! The typed brand doesn&apos;t match original manufacturer details.
                    </p>
                  </div>
                </div>

                <div className="bg-[#050A0E] border border-white/[0.04] rounded-xl p-4 text-[11px] font-mono space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Claimed Brand</span>
                    <span className="text-red-400 font-bold">{companyInput}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Original Owner</span>
                    <span className="text-yellow-500 font-bold">{mismatchedBrand}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Security Warning</span>
                    <span className="text-white">Duplicate Packaging Code</span>
                  </div>
                </div>

                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-center">
                  <p className="text-red-300 text-[10px] leading-relaxed">
                    This unit represents a fraudulent duplication. The telemetry of this check has been georeferenced and dispatched to the original manufacturer.
                  </p>
                </div>

                <button
                  onClick={() => setScanStatus(null)}
                  className="w-full bg-white/[0.04] hover:bg-white/[0.08] text-white text-xs font-semibold py-2.5 rounded-lg border border-white/[0.08] transition-all cursor-pointer"
                >
                  Verify Another Item
                </button>
              </div>
            )}

            {/* SCAN OUTCOME: UNKNOWN BOGUS */}
            {scanStatus === 'unknown' && (
              <div className="space-y-4 animate-scaleUp">
                <div className="bg-yellow-500/[0.03] border-2 border-yellow-500/40 rounded-2xl p-5 text-center space-y-3">
                  <AlertCircle className="w-12 h-12 text-yellow-500 mx-auto" />
                  <div>
                    <h3 className="font-display font-black text-sm text-yellow-500 uppercase tracking-wider">? UNREGISTERED CODE</h3>
                    <p className="text-yellow-300 text-xs mt-1 leading-relaxed">
                      This barcode and company combination is not registered in the ScanAfrica network database.
                    </p>
                  </div>
                </div>

                <div className="bg-[#050A0E] border border-white/[0.04] rounded-xl p-4 text-[11px] font-mono text-gray-400 space-y-1.5">
                  <p>1. Ensure you copied the code exactly.</p>
                  <p>2. Ask the vendor for proof of certification.</p>
                  <p>3. Do not purchase if safety seals are broken.</p>
                </div>

                <button
                  onClick={() => setScanStatus(null)}
                  className="w-full bg-white/[0.04] hover:bg-white/[0.08] text-white text-xs font-semibold py-2.5 rounded-lg border border-white/[0.08] transition-all cursor-pointer"
                >
                  Verify Another Item
                </button>
              </div>
            )}
          </div>

          {/* Home button mockup bar */}
          <div className="h-10 border-t border-white/[0.03] mt-6 flex items-center justify-center relative z-10 pt-2">
            <button
              onClick={() => {
                setScanStatus(null);
                setCompanyInput('');
                setBarcodeInput('');
                setCheckoutActive(false);
              }}
              className="w-24 h-1.5 bg-gray-800 rounded-full hover:bg-gray-600 transition-colors"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

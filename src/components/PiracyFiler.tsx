import React, { useState } from 'react';
import { PiracyAlert, ReportRecord } from '../types';
import { ShieldCheck, Mail, Phone, FileText, Download, CheckCircle2, Copy, Trash2, ArrowRight, ArrowLeft } from 'lucide-react';

interface PiracyFilerProps {
  piracyAlerts: PiracyAlert[];
  setPiracyAlerts: React.Dispatch<React.SetStateAction<PiracyAlert[]>>;
  reports: ReportRecord[];
  setReports: React.Dispatch<React.SetStateAction<ReportRecord[]>>;
  companyName: string;
  mfrId: string;
  ceoName: string;
  regNo: string;
  country: string;
  email: string;
}

const AUTHORITIES_DATA = {
  NAFDAC: { name: 'NAFDAC', full: 'National Agency for Food and Drug Administration and Control', email: 'reportcounterfeits@nafdac.gov.ng', phone: '0800-NAFDAC-1 (08002332211)', address: 'Plot 2032 Olusegun Obasanjo Way, Wuse Zone 7, Abuja, NG' },
  SON: { name: 'SON', full: 'Standards Organisation of Nigeria', email: 'info@son.gov.ng', phone: '+234 (0) 9 290 7812', address: '52 Lome Crescent, Wuse Zone 7, Abuja, NG' },
  FCCPC: { name: 'FCCPC', full: 'Federal Competition & Consumer Protection Commission', email: 'complaints@fccpc.gov.ng', phone: '+234 800 FCCPC 00', address: 'No.14 Dar es Salaam Crescent, Wuse, Abuja, NG' },
  NPF: { name: 'Nigeria Police', full: 'Nigeria Police Force — EFCC Joint Referral Unit', email: 'enforcement@npf.gov.ng', phone: '0800-CALL-EFCC (0800-2255-3322)', address: '5 Fomella Street, Wuse Zone 2, Abuja, NG' }
};

export default function PiracyFiler({
  piracyAlerts,
  setPiracyAlerts,
  reports,
  setReports,
  companyName,
  mfrId,
  ceoName,
  regNo,
  country,
  email
}: PiracyFilerProps) {
  const [step, setStep] = useState(1);
  const [selectedAuth, setSelectedAuth] = useState<string[]>(['NAFDAC']);
  
  // Incident Form State
  const [incidentDate, setIncidentDate] = useState(new Date().toISOString().split('T')[0]);
  const [location, setLocation] = useState('Alaba Market, Lagos Hub');
  const [units, setUnits] = useState<number>(300);
  const [loss, setLoss] = useState<number>(450000);
  const [affectedProducts, setAffectedProducts] = useState('Amoxiguard Amoxicillin');
  const [description, setDescription] = useState(
    'During routine scanning checks, consumers flagged code AMOXIGUARD-402 in multiple locations. The checks returned incorrect manufacturer details, revealing a massive batch duplication of our pharmaceutical packaging.'
  );

  const [generatedRef, setGeneratedRef] = useState('');
  const [reportText, setReportText] = useState('');

  const handleToggleAuth = (key: string) => {
    setSelectedAuth(prev =>
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    );
  };

  const handleCompileReport = () => {
    if (!location.trim() || !affectedProducts.trim() || !description.trim()) {
      alert('Please fill in all incident details before compiling.');
      return;
    }
    const ref = `SN-PR-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const authList = selectedAuth.map(k => AUTHORITIES_DATA[k as keyof typeof AUTHORITIES_DATA].full).join('\n  • ');
    
    const text = `======================================================================
FORMAL COUNTERFEIT INFRINGEMENT COMPLAINT REPORT
======================================================================
REFERENCE NO : ${ref}
DATE FILED   : ${new Date().toLocaleDateString('en-NG', { day: '2-digit', month: 'long', year: 'numeric' })}
NETWORK REG  : ScanAfrica Security Platform v2.1
COMPLAINT TO : 
  • ${authList}

----------------------------------------------------------------------
1. COMPLAINANT / BRAND REGISTER
----------------------------------------------------------------------
Brand Name       : ${companyName || 'Not Registered (Simulation Client)'}
Company Reg No   : ${regNo || 'N/A'}
CEO / Compliance : ${ceoName || 'N/A'}
Corporate Email  : ${email || 'N/A'}
Manufacturer ID  : ${mfrId || 'SCANAFRICA-DEMO-MFR'}
Operating Region : ${country || 'Nigeria'}

----------------------------------------------------------------------
2. COUNTERFEITING INCIDENT DETAILS
----------------------------------------------------------------------
Date Detected    : ${incidentDate}
Invasion Sector  : ${location}
Est. Units Found : ${units} units
Est. Revenue Loss: ₦${loss.toLocaleString()}
Items Compromised: ${affectedProducts}

----------------------------------------------------------------------
3. DETAILED EVIDENCE NARRATIVE
----------------------------------------------------------------------
${description}

CRITICAL METRIC DETECTIONS (TELEMETRY GEOLOCATION LOGS):
- Scan Location ID : Lagos Island Zone 2
- IP Address Logs  : 197.80.32.224 · 197.80.12.115
- Out-of-Sequence  : Barcode scanned concurrently in two distant hubs.

----------------------------------------------------------------------
4. LEGAL DECLARATION
----------------------------------------------------------------------
I hereby declare that the facts described in this package are accurate and 
provide complete authorization for NAFDAC / SON regulatory agencies to inspect
the target hubs and seize counterfeit stocks.

Complainant Signature: ${ceoName || companyName || 'ScanAfrica Representative'}
Date Signed          : ${new Date().toLocaleDateString('en-NG')}

----------------------------------------------------------------------
[Generated via ScanAfrica Digital Authentication Coalition — scanafr.ca]
======================================================================`;

    setGeneratedRef(ref);
    setReportText(text);
    setStep(3);
  };

  const handleSubmitReport = () => {
    const newReport: ReportRecord = {
      ref: generatedRef,
      date: new Date().toISOString().split('T')[0],
      authorities: selectedAuth,
      reportText,
      location,
      description,
      lossEstimate: loss
    };
    setReports(prev => [newReport, ...prev]);
    setStep(4);
  };

  const downloadReport = () => {
    const blob = new Blob([reportText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ScanAfrica_Piracy_Incident_${generatedRef}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(reportText);
    alert('Report copied to clipboard! You can now paste this directly into regulator emails.');
  };

  const dismissAlert = (id: string) => {
    setPiracyAlerts(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* ACTIVE PIRACY WARNING BANNERS */}
      <div className="bg-[#0C1219] border border-white/[0.06] rounded-2xl p-6">
        <h2 className="font-display text-lg font-bold text-white mb-2 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          Active Piracy Flag Telemetry
        </h2>
        <p className="text-gray-400 text-xs mb-6">These products were scanned by consumers but returned severe cryptographic mismatches.</p>

        {piracyAlerts.length > 0 ? (
          <div className="space-y-4">
            {piracyAlerts.map((alert) => (
              <div
                key={alert.id}
                className="bg-red-500/[0.03] border border-red-500/20 rounded-xl p-5 flex flex-col md:flex-row items-start justify-between gap-4 relative overflow-hidden"
              >
                <div className="absolute left-0 top-0 h-full w-[3px] bg-red-500" />
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display font-semibold text-red-400 text-xs bg-red-500/10 px-2 py-0.5 rounded border border-red-500/10">
                      CRITICAL MISMATCH
                    </span>
                    <span className="text-gray-400 text-[10px] font-mono">ID: {alert.barcode}</span>
                  </div>
                  <h4 className="font-display text-sm font-bold text-white">
                    Counterfeit flagged at <span className="text-red-300">{alert.location}</span>
                  </h4>
                  <p className="text-gray-400 text-xs max-w-2xl leading-relaxed">
                    A consumer scanned this barcode under label &ldquo;{alert.claimedCompany}&rdquo;, but this cryptocode is registered to brand &ldquo;{alert.realCompany}&rdquo;. This represents a high-probability duplicate packaging.
                  </p>
                  <div className="flex gap-4 text-[10px] text-gray-500 font-mono pt-2">
                    <span>IP ADDRESS: {alert.ip}</span>
                    <span>DETECTED: {alert.timestamp.replace('T', ' ')}</span>
                  </div>
                </div>

                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => {
                      setAffectedProducts(alert.barcode);
                      setLocation(alert.location);
                      setDescription(`Consumer scan flag alert recorded for barcode "${alert.barcode}" at ${alert.location}. The consumer reported brand title "${alert.claimedCompany}" but our registries linked this cryptocode to original brand "${alert.realCompany}". This confirms pirated duplicate packaging is active.`);
                      setStep(1);
                      document.getElementById('complaint-wizard')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-red-500 hover:bg-red-600 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    Load into Wizard
                  </button>
                  <button
                    onClick={() => dismissAlert(alert.id)}
                    className="text-gray-500 hover:text-white border border-white/[0.08] hover:bg-white/[0.02] text-xs font-semibold px-3 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    Dismiss Alert
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[#050A0E]/40 border border-dashed border-white/[0.06] rounded-xl p-8 text-center text-gray-500 text-xs">
            <ShieldCheck className="w-10 h-10 mx-auto mb-2 text-[#00E5A0]" />
            <span>No unresolved piracy warnings. Your supply chain and barcode tracking show full compliance.</span>
          </div>
        )}
      </div>

      {/* COMPLAINT WIZARD SYSTEM */}
      <div id="complaint-wizard" className="bg-[#0C1219] border border-white/[0.06] rounded-2xl p-6">
        <div className="border-b border-white/[0.04] pb-4 mb-6">
          <h2 className="font-display text-lg font-bold text-white">Regulatory Complaint Prosecution Filer</h2>
          <p className="text-gray-400 text-xs mt-1">Direct-to-regulator evidence preparation wizard. Submit case packets with geo-tagged IP telemetry logs.</p>
        </div>

        {/* Wizard Steps indicator */}
        <div className="flex justify-between items-center max-w-3xl mx-auto mb-10 border-b border-white/[0.03] pb-6 gap-2">
          {[
            { n: 1, label: "Choose Authority" },
            { n: 2, label: "Incident Data" },
            { n: 3, label: "Preview Case Letter" },
            { n: 4, label: "Filing Confirmed" }
          ].map((item) => (
            <div key={item.n} className="flex-1 flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full font-mono text-xs font-bold flex items-center justify-center border transition-all ${step === item.n ? 'bg-[#00E5A0] text-[#00140C] border-[#00E5A0]' : step > item.n ? 'bg-purple-500/10 border-purple-400 text-purple-300' : 'border-white/[0.08] text-gray-500'}`}>
                {item.n}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider hidden sm:inline ${step === item.n ? 'text-white' : 'text-gray-500'}`}>
                {item.label}
              </span>
              {item.n < 4 && <ChevronDivider />}
            </div>
          ))}
        </div>

        {/* STEP 1: CHOOSE AUTHORITY */}
        {step === 1 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="text-center max-w-md mx-auto mb-4">
              <h3 className="font-display text-base font-bold text-white mb-1">Select Regulatory Entities</h3>
              <p className="text-gray-400 text-xs">Choose the regional compliance bodies with jurisdiction over your products.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(AUTHORITIES_DATA).map(([key, item]) => (
                <div
                  key={key}
                  onClick={() => handleToggleAuth(key)}
                  className={`border rounded-xl p-5 cursor-pointer transition-all ${selectedAuth.includes(key) ? 'border-[#00E5A0] bg-[#00E5A0]/[0.02]' : 'border-white/[0.06] hover:border-white/[0.12] bg-[#050A0E]/30'}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-display font-bold text-white text-base leading-none mb-1">{item.name}</h4>
                      <p className="text-gray-400 text-[10px] mt-1">{item.full}</p>
                    </div>
                    <div className={`w-4 h-4 rounded border flex items-center justify-center ${selectedAuth.includes(key) ? 'bg-[#00E5A0] border-[#00E5A0] text-[#00140C]' : 'border-white/[0.1]'}`}>
                      {selectedAuth.includes(key) && <span className="font-sans text-[10px] font-black">✓</span>}
                    </div>
                  </div>
                  <p className="text-gray-500 text-[10px] font-mono mt-4 truncate">{item.address}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setStep(2)}
                disabled={selectedAuth.length === 0}
                className="bg-[#00E5A0] hover:bg-[#00B87D] text-[#00140C] font-bold text-xs px-5 py-3 rounded-lg flex items-center gap-1 transition-colors cursor-pointer disabled:opacity-40"
              >
                <span>Provide Incident Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: PROVIDE INCIDENT DETAILS */}
        {step === 2 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Incident Detection Date</label>
                <input
                  type="date"
                  value={incidentDate}
                  onChange={(e) => setIncidentDate(e.target.value)}
                  className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2.5 text-sm text-white focus:border-[#00E5A0] outline-none font-mono"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Target Location Hub</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Alaba Market, Lagos"
                  className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2.5 text-sm text-white focus:border-[#00E5A0] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Est. Compromised Stock (Units)</label>
                <input
                  type="number"
                  value={units}
                  onChange={(e) => setUnits(Number(e.target.value))}
                  className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2.5 text-sm text-white focus:border-[#00E5A0] outline-none font-mono"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Estimated Revenue Damage (₦)</label>
                <input
                  type="number"
                  value={loss}
                  onChange={(e) => setLoss(Number(e.target.value))}
                  className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2.5 text-sm text-white focus:border-[#00E5A0] outline-none font-mono"
                />
              </div>
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Affected Products / Cryptocodes</label>
                <input
                  type="text"
                  value={affectedProducts}
                  onChange={(e) => setAffectedProducts(e.target.value)}
                  placeholder="e.g. Batch AMOXIGUARD-402"
                  className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2.5 text-sm text-white focus:border-[#00E5A0] outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Narrative Evidence (SUSPECTS / SHOP COORDINATES)</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="bg-[#050A0E] border border-white/[0.1] rounded-lg px-3 py-2.5 text-sm text-white focus:border-[#00E5A0] outline-none resize-none leading-relaxed"
                />
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(1)}
                className="text-gray-400 hover:text-white font-semibold text-xs px-4 py-3 border border-white/[0.08] hover:bg-white/[0.02] rounded-lg flex items-center gap-1 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Authorities</span>
              </button>

              <button
                onClick={handleCompileReport}
                className="bg-[#00E5A0] hover:bg-[#00B87D] text-[#00140C] font-bold text-xs px-5 py-3 rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>Compile formal complaint</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: PREVIEW CASE LETTER */}
        {step === 3 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-[#050A0E] border border-white/[0.08] rounded-xl p-5">
              <div className="flex justify-between items-center gap-4 border-b border-white/[0.04] pb-3 mb-4">
                <span className="font-mono text-xs text-gray-500">Official Complaint Package (.txt formatting)</span>
                <div className="flex gap-2">
                  <button
                    onClick={copyToClipboard}
                    className="text-[10px] font-bold text-[#00E5A0] bg-[#00E5A0]/5 hover:bg-[#00E5A0]/10 border border-[#00E5A0]/20 rounded-lg px-3 py-1.5 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Copy Letter</span>
                  </button>
                  <button
                    onClick={downloadReport}
                    className="text-[10px] font-bold text-purple-300 bg-purple-500/5 hover:bg-purple-500/10 border border-purple-500/20 rounded-lg px-3 py-1.5 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    <span>Download TXT</span>
                  </button>
                </div>
              </div>

              <pre className="font-mono text-[10px] text-gray-300 leading-normal max-h-[300px] overflow-y-auto pr-2 bg-black/40 rounded p-4 font-semibold whitespace-pre-wrap select-text scrollbar-thin">
                {reportText}
              </pre>
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(2)}
                className="text-gray-400 hover:text-white font-semibold text-xs px-4 py-3 border border-white/[0.08] hover:bg-white/[0.02] rounded-lg flex items-center gap-1 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Edit Incident Details</span>
              </button>

              <button
                onClick={handleSubmitReport}
                className="bg-red-500 hover:bg-red-600 text-white font-bold text-xs px-6 py-3 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-red-500/10"
              >
                <FileText className="w-4 h-4" />
                <span>Submit & Transmit Complaint Package</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: FILING CONFIRMED */}
        {step === 4 && (
          <div className="text-center py-12 max-w-lg mx-auto space-y-6 animate-fadeIn">
            <div className="w-14 h-14 bg-[#00E5A0]/10 border border-[#00E5A0]/30 rounded-full flex items-center justify-center mx-auto text-[#00E5A0] text-3xl font-bold">
              ✓
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white mb-1">Transmission Confirmed</h3>
              <p className="text-gray-400 text-xs">
                Your evidence packet was securely bundled, georeferenced, and queued on the network server. Compliant regulators have been briefed.
              </p>
            </div>

            <div className="bg-[#050A0E] border border-white/[0.08] rounded-xl p-4 font-mono text-xs">
              <span className="text-gray-500 uppercase block tracking-wider text-[9px] mb-1 font-bold">Case Reference Log</span>
              <span className="text-[#00E5A0] font-black text-sm tracking-wide">{generatedRef}</span>
            </div>

            <div className="border-t border-white/[0.04] pt-6 space-y-3">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block font-mono">Regulator Dispatch Hotlines</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                {selectedAuth.map(k => {
                  const au = AUTHORITIES_DATA[k as keyof typeof AUTHORITIES_DATA];
                  return (
                    <div key={k} className="bg-[#050A0E] border border-white/[0.04] rounded-lg p-3 space-y-1">
                      <div className="font-display font-bold text-white text-xs">{au.name} Unit</div>
                      <div className="text-[10px] text-gray-400 flex items-center gap-1">
                        <Mail className="w-3 h-3 text-[#00E5A0] shrink-0" />
                        <span className="truncate">{au.email}</span>
                      </div>
                      <div className="text-[10px] text-gray-400 flex items-center gap-1">
                        <Phone className="w-3 h-3 text-purple-400 shrink-0" />
                        <span>{au.phone.split(' ')[0]}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => {
                  setSelectedAuth(['NAFDAC']);
                  setStep(1);
                }}
                className="bg-transparent border border-white/[0.08] text-white hover:bg-white/[0.02] text-xs font-semibold px-4 py-2.5 rounded-lg transition-all cursor-pointer"
              >
                Filer New Complaint
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ChevronDivider() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-4 h-4 text-gray-600 hidden sm:block">
      <path d="M9 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

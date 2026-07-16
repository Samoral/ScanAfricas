import React, { useState, useEffect } from 'react';
import { ScanHistoryItem } from '../types';
import { MAP_HOTSPOTS } from '../data';
import { AlertOctagon, TrendingUp, ShieldAlert, Globe, Compass, RefreshCw } from 'lucide-react';

interface IntelligenceDashboardProps {
  scanHistory: ScanHistoryItem[];
  productsRegisteredCount: number;
  piracyCount: number;
  expiryCount: number;
}

export default function IntelligenceDashboard({
  scanHistory,
  productsRegisteredCount,
  piracyCount,
  expiryCount
}: IntelligenceDashboardProps) {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [tickerScans, setTickerScans] = useState<string[]>([]);

  // Telemetry ticker generator simulating live product checks across Africa
  useEffect(() => {
    const locations = [
      "Ikeja Mall, Lagos, NG",
      "Kariakoo Market, Dar es Salaam, TZ",
      "Osu Oxford Street, Accra, GH",
      "Sandton City, Johannesburg, ZA",
      "Wuse Market, Abuja, NG",
      "Yaba High Street, Lagos, NG",
      "Kimathi Avenue, Kampala, UG"
    ];
    const products = [
      "Aura Cola Pet Can",
      "Amoxiguard Amoxicillin",
      "SheaGold Pure Butter",
      "Premium Malarial Blocker",
      "Active Oral Suspension"
    ];
    const outcomes = ["authentic", "authentic", "authentic", "fake", "authentic"];

    const interval = setInterval(() => {
      const loc = locations[Math.floor(Math.random() * locations.length)];
      const prod = products[Math.floor(Math.random() * products.length)];
      const out = outcomes[Math.floor(Math.random() * outcomes.length)];
      const now = new Date().toLocaleTimeString();

      const text = out === 'authentic'
        ? `[${now}] ✓ GENUINE check passed for "${prod}" at ${loc}`
        : `[${now}] 🚨 PIRACY ALERT! Unauthorized check for "${prod}" at ${loc} (IP: 197.80.${Math.floor(Math.random()*254)}.${Math.floor(Math.random()*254)})`;

      setTickerScans(prev => [text, ...prev].slice(0, 30));
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* GLOWING METRIC TELEMETRY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#0C1219] border border-white/[0.06] rounded-xl p-5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-[#00E5A0] opacity-[0.01] rounded-full blur-xl group-hover:opacity-[0.04] transition-opacity" />
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2 font-mono">Verification Volume (30d)</span>
          <div className="font-display text-3xl font-black text-white">1,842</div>
          <span className="text-[10px] text-[#00E5A0] font-semibold mt-2 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>↑ 18.2% vs last month</span>
          </span>
        </div>

        <div className="bg-[#0C1219] border border-white/[0.06] rounded-xl p-5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-[#00E5A0] opacity-[0.01] rounded-full blur-xl group-hover:opacity-[0.04] transition-opacity" />
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2 font-mono">Registry Database</span>
          <div className="font-display text-3xl font-black text-[#00E5A0]">{productsRegisteredCount}</div>
          <span className="text-[10px] text-gray-400 mt-2 block">Cryptographically distinct unit-codes</span>
        </div>

        <div className="bg-[#0C1219] border border-white/[0.06] rounded-xl p-5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-red-500 opacity-[0.01] rounded-full blur-xl group-hover:opacity-[0.04] transition-opacity" />
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2 font-mono">Counterfeit Alerts</span>
          <div className={`font-display text-3xl font-black transition-colors ${piracyCount > 0 ? 'text-red-400' : 'text-gray-400'}`}>{piracyCount}</div>
          <span className="text-[10px] text-gray-500 mt-2 block">Active duplicate scan flags</span>
        </div>

        <div className="bg-[#0C1219] border border-white/[0.06] rounded-xl p-5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-500 opacity-[0.01] rounded-full blur-xl group-hover:opacity-[0.04] transition-opacity" />
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2 font-mono">Expiry Watchlist</span>
          <div className={`font-display text-3xl font-black transition-colors ${expiryCount > 0 ? 'text-yellow-400' : 'text-gray-400'}`}>{expiryCount}</div>
          <span className="text-[10px] text-gray-500 mt-2 block">Products expiring within 30 days</span>
        </div>
      </div>

      {/* CHARTS CONTAINER (DAILY VOLUME & BATCH ANALYSIS) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Verification Volume Chart */}
        <div className="bg-[#0C1219] border border-white/[0.06] rounded-2xl p-6">
          <h3 className="font-display text-sm font-bold text-white mb-1">Daily Scan Volume Signals</h3>
          <p className="text-gray-400 text-xs mb-6">Signals authentic consumer activities vs unauthorized triggers over the past 7 days.</p>
          
          <div className="flex items-end justify-between h-48 pt-4 gap-4 border-b border-white/[0.05]">
            {[
              { day: 'Mon', gen: 120, fake: 8 },
              { day: 'Tue', gen: 165, fake: 14 },
              { day: 'Wed', gen: 140, fake: 5 },
              { day: 'Thu', gen: 210, fake: 32 }, // Peak day
              { day: 'Fri', gen: 185, fake: 12 },
              { day: 'Sat', gen: 240, fake: 18 },
              { day: 'Sun', gen: 195, fake: 4 }
            ].map((v, i) => {
              const max = 280;
              const genPct = (v.gen / max) * 100;
              const fakePct = (v.fake / max) * 100;
              return (
                <div key={i} className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer relative">
                  {/* Tooltip */}
                  <div className="absolute bottom-[102%] bg-black border border-white/[0.1] text-[9px] font-mono rounded px-2 py-1 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-10 flex flex-col items-center whitespace-nowrap">
                    <span className="text-[#00E5A0]">Genuine: {v.gen}</span>
                    <span className="text-red-400 font-bold">Fake: {v.fake}</span>
                  </div>

                  <div className="w-full flex justify-center gap-1 items-end h-full">
                    {/* Genuine Bar */}
                    <div
                      style={{ height: `${genPct}%` }}
                      className="w-4 bg-[#00E5A0]/20 border-t border-l border-r border-[#00E5A0]/50 rounded-t group-hover:bg-[#00E5A0]/40 transition-all duration-300"
                    />
                    {/* Pirated Bar */}
                    <div
                      style={{ height: `${fakePct}%` }}
                      className="w-2 bg-red-500/30 border-t border-l border-r border-red-500/70 rounded-t group-hover:bg-red-500/50 transition-all duration-300"
                    />
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 mt-2 block">{v.day}</span>
                </div>
              );
            })}
          </div>

          <div className="flex gap-4 mt-4 justify-center text-[10px] font-mono">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 bg-[#00E5A0]/20 border border-[#00E5A0]/50 rounded-sm" />
              <span className="text-gray-400">Authentic Checkouts</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 bg-red-500/30 border border-red-500/70 rounded-sm" />
              <span className="text-gray-400">Counterfeit Triggers</span>
            </div>
          </div>
        </div>

        {/* Categories Analysis */}
        <div className="bg-[#0C1219] border border-white/[0.06] rounded-2xl p-6">
          <h3 className="font-display text-sm font-bold text-white mb-1">Authenticity Rates by Sector</h3>
          <p className="text-gray-400 text-xs mb-6">Sector audit shows security penetrations and consumer verification profiles.</p>

          <div className="space-y-4">
            {[
              { name: "Pharmaceuticals", total: 412, fake: 21, rate: 94.9, color: "border-[#00E5A0]" },
              { name: "Beverages", total: 684, fake: 12, rate: 98.2, color: "border-[#00E5A0]" },
              { name: "Eatables", total: 310, fake: 4, rate: 98.7, color: "border-[#00E5A0]" },
              { name: "Cosmetics", total: 198, fake: 34, rate: 82.8, color: "border-red-500" } // Low security
            ].map((sect, i) => (
              <div key={i} className="flex flex-col gap-1">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="font-bold text-gray-200">{sect.name}</span>
                  <span className="text-gray-400">
                    {sect.total} Scans · <strong className={sect.rate < 90 ? 'text-red-400' : 'text-[#00E5A0]'}>{sect.rate}% Secure</strong>
                  </span>
                </div>
                <div className="w-full bg-[#050A0E] h-2 rounded-full overflow-hidden border border-white/[0.05]">
                  <div
                    style={{ width: `${sect.rate}%` }}
                    className={`h-full rounded-full bg-gradient-to-r ${sect.rate < 90 ? 'from-red-500 to-amber-500' : 'from-[#00E5A0] to-emerald-500'}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CONTINENTAL HOTSPOT VISUALIZER */}
      <div className="bg-[#0C1219] border border-white/[0.06] rounded-2xl p-6">
        <h3 className="font-display text-sm font-bold text-white mb-1">Active Africa Hotspots Map</h3>
        <p className="text-gray-400 text-xs mb-6">Pulsing telemetry beacons map real-time verification scans across African regional markets.</p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Mock Map Panel */}
          <div className="lg:col-span-7 bg-[#050A0E] border border-white/[0.04] rounded-xl h-[320px] relative overflow-hidden flex items-center justify-center">
            {/* Dark Stylized SVG Map of Africa outline */}
            <svg viewBox="0 0 400 420" className="absolute w-[300px] h-[300px] opacity-[0.08] fill-none stroke-gray-500 stroke-2">
              <path d="M 120,40 C 130,10 200,10 240,40 C 270,70 300,100 320,150 C 330,180 300,210 280,240 C 260,260 250,280 230,320 C 220,340 210,380 200,410 C 190,380 180,350 170,320 C 150,290 140,260 120,240 C 90,210 70,180 60,150 C 50,110 80,70 120,40 Z" />
            </svg>

            <span className="absolute bottom-4 left-4 flex items-center gap-1 font-mono text-[9px] text-gray-600 tracking-wider">
              <Compass className="w-3.5 h-3.5 animate-spin" />
              <span>REGIONAL RADAR TELEMETRY ACTIVE</span>
            </span>

            {/* Plot Hotspots */}
            {MAP_HOTSPOTS.map((hotspot, i) => (
              <button
                key={i}
                onClick={() => setActiveHotspot(hotspot.name)}
                className="absolute group z-20 focus:outline-none"
                style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
              >
                {/* Outer ring */}
                <span className="absolute -left-3.5 -top-3.5 flex h-8 w-8">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${hotspot.counterfeits > 15 ? 'bg-red-500' : 'bg-[#00E5A0]'}`} />
                </span>
                {/* Core dot */}
                <div className={`w-3.5 h-3.5 rounded-full border border-black shadow-lg ${hotspot.counterfeits > 15 ? 'bg-red-500 shadow-red-500/50' : 'bg-[#00E5A0] shadow-[#00E5A0]/50'}`} />
                
                {/* Minimalist Map Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black border border-white/[0.1] rounded px-2 py-1 text-[9px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
                  {hotspot.name} ({hotspot.scans} scans)
                </div>
              </button>
            ))}
          </div>

          {/* Hotspot details panel */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="font-mono text-[10px] uppercase font-bold text-gray-500 tracking-widest flex items-center gap-1.5 border-b border-white/[0.04] pb-2 mb-2">
              <Globe className="w-3.5 h-3.5 text-[#00E5A0]" />
              <span>Hotspot Analytics Log</span>
            </h4>

            {activeHotspot ? (
              (() => {
                const data = MAP_HOTSPOTS.find(h => h.name === activeHotspot);
                if (!data) return null;
                const piracyRate = ((data.counterfeits / data.scans) * 100).toFixed(1);
                return (
                  <div className="bg-[#050A0E] border border-white/[0.06] rounded-xl p-4 space-y-3 animate-fadeIn">
                    <div className="font-display font-bold text-white text-base">{data.name}</div>
                    
                    <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                      <div className="bg-[#0C1219] p-2.5 rounded-lg border border-white/[0.03]">
                        <span className="text-gray-500 block text-[9px] uppercase tracking-wider">Total Checks</span>
                        <span className="text-white text-base font-bold">{data.scans} units</span>
                      </div>
                      <div className="bg-[#0C1219] p-2.5 rounded-lg border border-white/[0.03]">
                        <span className="text-gray-500 block text-[9px] uppercase tracking-wider">Counterfeits</span>
                        <span className="text-red-400 text-base font-bold">{data.counterfeits} detected</span>
                      </div>
                    </div>

                    <div className="border-t border-white/[0.04] pt-3 flex items-center justify-between text-xs font-mono">
                      <span className="text-gray-400">Risk Assessment:</span>
                      <span className={`font-bold uppercase tracking-wider ${data.counterfeits > 15 ? 'text-red-400' : 'text-yellow-500'}`}>
                        {data.counterfeits > 15 ? 'CRITICAL HIGH RISK' : 'STABLE LEVEL'}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setActiveHotspot(null)}
                        className="text-[10px] font-bold text-gray-500 hover:text-white uppercase transition-colors"
                      >
                        Reset Selection
                      </button>
                    </div>
                  </div>
                );
              })()
            ) : (
              <div className="bg-[#050A0E]/40 border border-dashed border-white/[0.06] rounded-xl p-6 text-center text-gray-500 text-xs">
                <ShieldAlert className="w-8 h-8 mx-auto mb-2 opacity-30 text-[#00E5A0]" />
                <span>Click any pulsing regional node on the map to inspect live risk telemetry logs.</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* LIVE INTERACTIVE TELEMETRY STREAM */}
      <div className="bg-[#0C1219] border border-white/[0.06] rounded-2xl p-6">
        <div className="border-b border-white/[0.04] pb-3 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-[#00E5A0] animate-spin" />
            <h3 className="font-display text-sm font-bold text-white">Live Continental Verification Telemetry</h3>
          </div>
          <span className="font-mono text-[10px] text-gray-500 tracking-wider uppercase">REAL-TIME INGRESS</span>
        </div>

        <div className="bg-[#050A0E] border border-white/[0.04] rounded-xl p-4 h-48 overflow-y-auto font-mono text-[10px] space-y-2 selection:bg-purple-500 selection:text-white scrollbar-thin">
          {tickerScans.length > 0 ? (
            tickerScans.map((text, i) => (
              <div
                key={i}
                className={`py-1 border-b border-white/[0.02] last:border-0 leading-relaxed ${text.includes('🚨') ? 'text-red-400 font-bold bg-red-500/[0.02] px-2 rounded' : 'text-gray-400'}`}
              >
                {text}
              </div>
            ))
          ) : (
            <div className="text-gray-600 italic text-center py-16 animate-pulse">
              Waiting for regional node connections... Live checks stream starting in seconds.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

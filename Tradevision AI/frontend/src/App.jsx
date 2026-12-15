import React, { useState, useEffect, useRef } from 'react';
import {
  Zap, BarChart3, Upload, Activity, Newspaper, LayoutDashboard,
  Settings, Calculator, Globe, BarChart, MessageSquare, Bot, Send,
  X, Minimize2, AlarmClock, Clock, CheckCircle2, AlertCircle, Wrench
} from 'lucide-react';

const API_BASE = 'http://localhost:9514';

const MOCK_HEATMAP = {
  'US Equities': { sentiment: 'Neutral (Mock)', change: '+0.00%', status: 'mock' },
  Crypto: { sentiment: 'Pending AI Feed', change: '+0.00%', status: 'mock' },
  Commodities: { sentiment: 'Pending AI Feed', change: '+0.00%', status: 'mock' },
};

const MOCK_EVENTS = [
  {
    id: 1,
    event: 'Economic Calendar Integration (WIP)',
    impact: 'MEDIUM',
    description: 'Live macro event countdown and RBI/Fed news feed are scheduled for the next milestone.',
  },
];

const WipPlaceholder = ({ icon, title, subtitle, checklist }) => (
  <div className="max-w-4xl mx-auto py-8 animate-in fade-in duration-500">
    <div className="bg-slate-900/40 border border-dashed border-cyan-500/30 rounded-[2.5rem] p-10 space-y-6">
      <div className="flex items-center gap-4">
        <div className="p-4 bg-cyan-500/10 rounded-2xl border border-cyan-500/20">
          {React.createElement(icon, { className: 'w-7 h-7 text-cyan-400' })}
        </div>
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Module In Progress • 30% Build
          </span>
          <h2 className="text-2xl font-black text-white uppercase italic tracking-wider mt-2">{title}</h2>
          <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
        </div>
      </div>

      <div className="bg-slate-950/70 border border-white/5 rounded-2xl p-6 space-y-3">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
          <Wrench className="w-3.5 h-3.5 text-cyan-400" /> Planned Implementation (Remaining 70%)
        </p>
        <ul className="space-y-2 text-xs text-slate-300 font-mono">
          {checklist.map((item, idx) => (
            <li key={idx} className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-slate-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

const App = () => {
  const [activeTab, setActiveTab] = useState('scanner');
  const [mode, setMode] = useState('standard');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [backendOnline, setBackendOnline] = useState(false);

  // Scanner state
  const [file, setFile] = useState(null);
  const [fileLong, setFileLong] = useState(null);
  const [preview, setPreview] = useState(null);
  const [previewLong, setPreviewLong] = useState(null);
  const [report, setReport] = useState('');
  const [verdict, setVerdict] = useState(null);
  const [confidence, setConfidence] = useState(null);

  // Risk calculator state (UI shell + client math)
  const [balance, setBalance] = useState(100000);
  const [riskPercent, setRiskPercent] = useState(1.0);
  const [entryPrice, setEntryPrice] = useState(0);
  const [stopLoss, setStopLoss] = useState(0);
  const [takeProfit, setTakeProfit] = useState(0);
  const [calcResults, setCalcResults] = useState(null);

  // Mocked market data state
  const [prices, setPrices] = useState({ NIFTY: 22124.5, GOLD: 2040.0, BTC: 64230.1, ETH: 3452.1 });
  const [heatmapData, setHeatmapData] = useState(MOCK_HEATMAP);
  const [events, setEvents] = useState(MOCK_EVENTS);

  // Mocked chat state
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Prototype UI ready (30% WIP). AI chat responses are currently mocked while the inference engine is under construction.',
    },
  ]);
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Sync with mocked FastAPI backend if running locally; stay in static mock mode otherwise
  useEffect(() => {
    const syncMockBackend = async () => {
      try {
        const res = await fetch(`${API_BASE}/ticker`);
        const data = await res.json();
        if (data.success) {
          setBackendOnline(true);
          setPrices(data.prices);
        }
        const hRes = await fetch(`${API_BASE}/heatmap`);
        const hData = await hRes.json();
        if (hData.success) setHeatmapData(hData.data);

        const eRes = await fetch(`${API_BASE}/economic-events`);
        const eData = await eRes.json();
        if (eData.success) setEvents(eData.events);
      } catch {
        setBackendOnline(false);
      }
    };
    syncMockBackend();
  }, []);

  // Basic Risk-Reward math preview
  useEffect(() => {
    const entry = parseFloat(entryPrice) || 0;
    const sl = parseFloat(stopLoss) || 0;
    const tp = parseFloat(takeProfit) || 0;
    const bal = parseFloat(balance) || 0;
    const riskP = parseFloat(riskPercent) || 0;

    if (entry > 0 && sl > 0 && entry !== sl) {
      const riskAmount = bal * (riskP / 100);
      const riskPerUnit = Math.abs(entry - sl);
      const rewardPerUnit = tp > 0 ? Math.abs(tp - entry) : 0;
      const totalUnits = riskPerUnit > 0 ? riskAmount / riskPerUnit : 0;
      const rrRatio = riskPerUnit > 0 ? rewardPerUnit / riskPerUnit : 0;

      setCalcResults({
        units: totalUnits.toFixed(0),
        riskAmount: riskAmount.toFixed(2),
        potentialProfit: (totalUnits * rewardPerUnit).toFixed(2),
        rr: rrRatio.toFixed(2),
        isSafe: rrRatio >= 1.5,
      });
    } else {
      setCalcResults(null);
    }
  }, [balance, riskPercent, entryPrice, stopLoss, takeProfit]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleFileChange = (e, type = 'short') => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    if (type === 'short') {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    } else {
      setFileLong(selected);
      setPreviewLong(URL.createObjectURL(selected));
    }
    setReport('');
    setVerdict(null);
  };

  const handleDiscard = () => {
    setFile(null);
    setFileLong(null);
    setPreview(null);
    setPreviewLong(null);
    setReport('');
    setVerdict(null);
    setConfidence(null);
    setCalcResults(null);
    setEntryPrice(0);
    setStopLoss(0);
    setTakeProfit(0);
  };

  const applyMockScanResult = (customReport, calcData) => {
    setReport(customReport);
    setVerdict('WAIT (MOCK)');
    setConfidence('--');
    if (calcData) {
      setEntryPrice(calcData.entry || 22150);
      setStopLoss(calcData.sl || 22080);
      setTakeProfit(calcData.tp || 22300);
    }
  };

  const startAnalysis = async () => {
    if (mode === 'standard' && !file) {
      alert('Please select a chart screenshot first.');
      return;
    }
    if (mode === 'confluence' && (!file || !fileLong)) {
      alert('Please upload both 5M and 1H chart screenshots.');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    const endpoint =
      mode === 'standard' ? `${API_BASE}/analyze` : `${API_BASE}/analyze-confluence`;

    if (mode === 'standard') {
      formData.append('file', file);
    } else {
      formData.append('file_short', file);
      formData.append('file_long', fileLong);
    }

    try {
      const response = await fetch(endpoint, { method: 'POST', body: formData });
      const data = await response.json();
      if (data.success) {
        applyMockScanResult(data.report, data.calc_data);
      }
    } catch {
      // Graceful client-side mock fallback when viewing static GitHub Pages build
      applyMockScanResult(
        `### PROTOTYPE MOCK PREVIEW (30% WIP)\nChart "${file?.name}" loaded in UI shell.\n\n### BACKEND ENGINE STATUS\nVision AI decoder & Groq inference are not connected yet. Sample levels have been loaded into the Risk Calculator for UI testing.`,
        { entry: 22150, sl: 22080, tp: 22300 }
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChat = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const query = chatInput.trim();
    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    setChatInput('');
    setChatLoading(true);

    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, context: report || 'Prototype shell' }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) => [...prev, { role: 'bot', text: data.response }]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text: `[Mock Reply] Received "${query}". Live AI mentor integration is planned in the remaining 70% roadmap.`,
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const formatReport = (text) => {
    if (!text) return null;
    return text.split(/###+/).map((section, idx) => {
      const lines = section.trim().split('\n');
      const title = lines[0]?.replace(/\*\*|#/g, '').trim();
      const content = lines.slice(1).join('\n').trim();
      if (!title) return null;
      return (
        <div key={idx} className="bg-slate-900/60 border border-white/5 p-5 rounded-2xl mb-3">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-cyan-400 mb-2">{title}</h4>
          <div className="text-xs leading-relaxed text-slate-300 font-mono whitespace-pre-wrap">{content}</div>
        </div>
      );
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'scanner':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16">
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-slate-900/40 p-8 rounded-[2rem] border border-white/5 shadow-xl relative overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <span className="text-[11px] font-black text-cyan-400 uppercase tracking-[0.3em]">
                    TradeVision AI • Milestone v0.3
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    30% Work Done • UI Shell &amp; Mock APIs
                  </span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-black text-white italic leading-none tracking-tight uppercase">
                  Chart Scanner <span className="text-cyan-400">Prototype</span>
                </h1>
                <div className="mt-5 space-y-1.5">
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 uppercase">
                    <span>Build Progress</span>
                    <span className="text-cyan-400 font-bold">30%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                    <div className="h-full w-[30%] bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full" />
                  </div>
                </div>
              </div>

              <section className="bg-slate-900/40 border border-white/5 rounded-[2rem] p-6 sm:p-8 shadow-xl">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                  <h3 className="text-xs font-bold text-slate-300 flex items-center gap-2 tracking-widest uppercase font-mono">
                    <BarChart3 className="w-4 h-4 text-cyan-400" /> Chart Upload Shell
                  </h3>
                  <div className="flex bg-slate-950 p-1 rounded-xl border border-white/5">
                    <button
                      onClick={() => {
                        setMode('standard');
                        handleDiscard();
                      }}
                      className={`px-4 py-2 rounded-lg text-[10px] font-black transition-all ${
                        mode === 'standard' ? 'bg-cyan-600 text-white' : 'text-slate-500'
                      }`}
                    >
                      STANDARD
                    </button>
                    <button
                      onClick={() => {
                        setMode('confluence');
                        handleDiscard();
                      }}
                      className={`px-4 py-2 rounded-lg text-[10px] font-black transition-all ${
                        mode === 'confluence' ? 'bg-indigo-600 text-white' : 'text-slate-500'
                      }`}
                    >
                      CONFLUENCE (WIP)
                    </button>
                  </div>
                </div>

                {loading ? (
                  <div className="h-[340px] flex flex-col items-center justify-center gap-4">
                    <div className="w-14 h-14 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                    <p className="text-xs font-mono tracking-widest uppercase text-cyan-400">
                      Running Mock Endpoint...
                    </p>
                  </div>
                ) : mode === 'standard' ? (
                  <div
                    className={`border-2 border-dashed rounded-[1.5rem] min-h-[340px] flex flex-col items-center justify-center p-6 ${
                      file ? 'border-cyan-500/30 bg-slate-950/60' : 'border-white/10 bg-slate-950/40'
                    }`}
                  >
                    {preview ? (
                      <div className="w-full flex flex-col items-center">
                        <img
                          src={preview}
                          alt="Uploaded chart preview"
                          className="max-h-[220px] rounded-xl object-contain mb-5"
                        />
                        <div className="flex flex-wrap gap-3 justify-center">
                          <button
                            onClick={handleDiscard}
                            className="text-[10px] text-slate-400 uppercase font-black px-5 py-3 hover:text-red-400"
                          >
                            Discard
                          </button>
                          <button
                            onClick={startAnalysis}
                            className="bg-cyan-600 hover:bg-cyan-500 text-white font-black py-3 px-8 rounded-xl uppercase text-xs tracking-widest"
                          >
                            Run Mock Scan
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center">
                        <input
                          type="file"
                          id="chart-upload"
                          accept="image/*"
                          onChange={(e) => handleFileChange(e)}
                          className="hidden"
                        />
                        <label
                          htmlFor="chart-upload"
                          className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest inline-block"
                        >
                          <Upload className="w-7 h-7 mx-auto mb-3 opacity-60 text-cyan-400" />
                          Select Chart Screenshot
                        </label>
                        <p className="text-[11px] text-slate-500 mt-3 font-mono">
                          UI upload preview + mocked /analyze response
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[280px]">
                      <div className="border-2 border-dashed border-white/10 rounded-[1.5rem] flex items-center justify-center bg-slate-950/40 relative">
                        {preview ? (
                          <img src={preview} alt="5m" className="max-h-full p-3 rounded-2xl object-contain" />
                        ) : (
                          <label className="cursor-pointer text-center p-4">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileChange(e, 'short')}
                              className="hidden"
                            />
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                              Upload 5M Chart
                            </p>
                          </label>
                        )}
                      </div>
                      <div className="border-2 border-dashed border-white/10 rounded-[1.5rem] flex items-center justify-center bg-slate-950/40 relative">
                        {previewLong ? (
                          <img src={previewLong} alt="1h" className="max-h-full p-3 rounded-2xl object-contain" />
                        ) : (
                          <label className="cursor-pointer text-center p-4">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileChange(e, 'long')}
                              className="hidden"
                            />
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                              Upload 1H Chart
                            </p>
                          </label>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={startAnalysis}
                      className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-4 rounded-xl uppercase text-xs tracking-widest"
                    >
                      Run Mock Confluence Scan
                    </button>
                  </div>
                )}

                {report && <div className="mt-6">{formatReport(report)}</div>}
              </section>
            </div>

            {/* Right Sidebar: Mock Signal + Risk Calculator UI */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-slate-900/40 border border-white/5 rounded-[2rem] p-6 shadow-xl">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
                  Signal Output (Mocked)
                </h3>
                {verdict ? (
                  <div className="space-y-4 text-center">
                    <div className="p-6 rounded-2xl border-b-4 bg-amber-500/5 border-amber-500 text-amber-400">
                      <h2 className="text-3xl font-black italic tracking-tight">{verdict}</h2>
                    </div>
                    <div className="bg-slate-950 p-4 rounded-2xl border border-white/5 font-mono">
                      <p className="text-[9px] text-slate-500 uppercase mb-1">AI Confidence</p>
                      <p className="text-xl font-black text-cyan-400">{confidence} (Pending Engine)</p>
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center opacity-50 italic text-xs tracking-widest uppercase">
                    Upload chart &amp; run mock scan
                  </div>
                )}
              </div>

              <div className="bg-slate-900/40 border border-white/5 rounded-[2rem] p-6 shadow-xl space-y-5">
                <div className="flex justify-between items-center">
                  <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-widest flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-cyan-400" /> Risk Calculator Shell
                  </h3>
                  <span className="text-[9px] font-black text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full">
                    WIP
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {[0.5, 1.0, 2.0, 3.0].map((p) => (
                    <button
                      key={p}
                      onClick={() => setRiskPercent(p)}
                      className={`py-1.5 rounded-lg text-[10px] font-black font-mono border ${
                        riskPercent === p
                          ? 'bg-cyan-600 text-white border-cyan-400'
                          : 'bg-slate-950 text-slate-400 border-white/5'
                      }`}
                    >
                      {p}%
                    </button>
                  ))}
                </div>

                <div className="space-y-2.5">
                  <div className="bg-slate-950 border border-white/5 rounded-xl p-3 flex justify-between items-center">
                    <span className="text-[9px] font-bold text-slate-500 uppercase">Capital</span>
                    <input
                      type="number"
                      value={balance}
                      onChange={(e) => setBalance(parseFloat(e.target.value) || 0)}
                      className="w-24 bg-transparent text-right text-xs text-white font-mono font-bold outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-slate-950 border border-white/5 rounded-xl p-2.5">
                      <p className="text-[8px] font-bold text-slate-500 uppercase mb-1">Entry</p>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={entryPrice || ''}
                        onChange={(e) => setEntryPrice(parseFloat(e.target.value) || 0)}
                        className="w-full bg-transparent text-xs text-white font-mono font-bold outline-none"
                      />
                    </div>
                    <div className="bg-slate-950 border border-white/5 rounded-xl p-2.5">
                      <p className="text-[8px] font-bold text-slate-500 uppercase mb-1">Stop Loss</p>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={stopLoss || ''}
                        onChange={(e) => setStopLoss(parseFloat(e.target.value) || 0)}
                        className="w-full bg-transparent text-xs text-red-400 font-mono font-bold outline-none"
                      />
                    </div>
                    <div className="bg-slate-950 border border-white/5 rounded-xl p-2.5">
                      <p className="text-[8px] font-bold text-slate-500 uppercase mb-1">Target</p>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={takeProfit || ''}
                        onChange={(e) => setTakeProfit(parseFloat(e.target.value) || 0)}
                        className="w-full bg-transparent text-xs text-emerald-400 font-mono font-bold outline-none"
                      />
                    </div>
                  </div>
                </div>

                {calcResults ? (
                  <div className="p-4 rounded-xl bg-slate-950/80 border border-white/10 space-y-2 text-xs font-mono">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Position Size:</span>
                      <span className="text-white font-bold">{calcResults.units} units</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Risk Amount:</span>
                      <span className="text-red-400 font-bold">₹{calcResults.riskAmount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Risk : Reward:</span>
                      <span className="text-cyan-400 font-bold">1 : {calcResults.rr}</span>
                    </div>
                    <div className="flex items-center gap-1.5 pt-1 text-[10px]">
                      {calcResults.isSafe ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                      )}
                      <span className={calcResults.isSafe ? 'text-emerald-400' : 'text-amber-400'}>
                        {calcResults.isSafe ? 'Healthy RR (>= 1.5)' : 'Low RR (< 1.5)'}
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-500 text-center py-2 font-mono">
                    Enter Entry &amp; Stop Loss to preview R:R math.
                  </p>
                )}
              </div>
            </div>
          </div>
        );

      case 'heatmap':
        return (
          <div className="space-y-6 pb-16">
            <WipPlaceholder
              icon={Globe}
              title="Global Sentiment Heatmap"
              subtitle="Currently displaying mocked regional placeholders from /heatmap."
              checklist={[
                'Connect live ticker & sentiment aggregator (yfinance)',
                'Compute real-time bullish/bearish market scoring',
                'Add sector drill-down cards',
              ]}
            />
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.entries(heatmapData).map(([region, data]) => (
                <div key={region} className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{region}</p>
                  <p className="text-lg font-black text-white mt-2">{data.sentiment}</p>
                  <p className="text-xs font-mono text-slate-400 mt-1">{data.change}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'fundamental':
        return (
          <div className="space-y-6 pb-16">
            <WipPlaceholder
              icon={AlarmClock}
              title="Fundamental Radar"
              subtitle="Economic calendar feed is mocked; live macro countdowns are pending."
              checklist={[
                'Integrate live macro economic calendar API',
                'Add high-impact RBI / Fed event alerts',
                'Link macro warnings into Scanner output',
              ]}
            />
            <div className="max-w-4xl mx-auto space-y-3">
              {events.map((ev) => (
                <div key={ev.id} className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-black text-amber-400 uppercase">{ev.impact} IMPACT</span>
                    <h4 className="text-base font-bold text-white mt-1">{ev.event}</h4>
                    <p className="text-xs text-slate-400 mt-1">{ev.description}</p>
                  </div>
                  <Clock className="w-5 h-5 text-slate-600 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        );

      case 'analytics':
        return (
          <WipPlaceholder
            icon={BarChart}
            title="Core Engine Analytics"
            subtitle="Hardware telemetry and model accuracy benchmarks will appear here once engines are connected."
            checklist={[
              'Integrate multimodal Vision LLM inference metrics',
              'Track latency and confidence distribution logs',
              'Build trade history backtest summary',
            ]}
          />
        );

      case 'news':
        return (
          <WipPlaceholder
            icon={Newspaper}
            title="Live Intelligence Feed"
            subtitle="News aggregation and sentiment tagging are not yet implemented."
            checklist={[
              'Fetch real-time market headlines via yfinance',
              'Run sentiment classification on breaking news',
              'Filter headlines by scanned asset ticker',
            ]}
          />
        );

      case 'settings':
        return (
          <WipPlaceholder
            icon={Settings}
            title="System Configuration"
            subtitle={`API Mode: ${backendOnline ? 'Local Mock FastAPI (localhost:9514)' : 'Static Client Mock Preview'}`}
            checklist={[
              'Add Groq API key configuration & validation',
              'Allow switching vision/text model presets',
              'Configure default capital & broker lot sizes',
            ]}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans flex flex-col overflow-hidden">
      {/* Top Mock Ticker */}
      <div className="bg-slate-950 border-b border-white/5 py-2 px-6 flex gap-12 overflow-hidden whitespace-nowrap">
        <div className="flex gap-12 animate-marquee">
          {[...Object.entries(prices), ...Object.entries(prices)].map(([asset, price], i) => (
            <div key={`${asset}-${i}`} className="flex gap-3 items-center text-[10px] font-black uppercase">
              <span className="text-slate-500 tracking-widest">{asset}</span>
              <span className="text-cyan-400 font-mono">{price.toLocaleString()}</span>
              <span className="text-[8px] text-slate-600 font-mono">MOCK</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-20 border-r border-white/5 bg-slate-900/20 flex flex-col items-center py-8 gap-5">
          <button
            onClick={() => setActiveTab('scanner')}
            className="p-3 bg-cyan-600 rounded-2xl shadow-lg mb-2"
            title="Scanner"
          >
            <Zap className="text-white w-6 h-6" />
          </button>
          {[
            { id: 'scanner', icon: LayoutDashboard, label: 'Scanner' },
            { id: 'fundamental', icon: AlarmClock, label: 'Fundamental Radar (WIP)' },
            { id: 'heatmap', icon: Globe, label: 'Heatmap (WIP)' },
            { id: 'analytics', icon: BarChart, label: 'Analytics (WIP)' },
            { id: 'news', icon: Newspaper, label: 'News (WIP)' },
          ].map(({ id, icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              title={label}
              className={`p-4 rounded-2xl transition-all ${
                activeTab === id ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {React.createElement(icon, { className: 'w-5 h-5' })}
            </button>
          ))}
          <div className="mt-auto">
            <button
              onClick={() => setActiveTab('settings')}
              title="Settings"
              className={`p-4 rounded-2xl transition-all ${
                activeTab === 'settings' ? 'bg-cyan-600 text-white' : 'text-slate-600 hover:text-slate-300'
              }`}
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-y-auto">
          <nav className="border-b border-white/5 bg-[#020617]/80 backdrop-blur-xl px-6 py-4 sticky top-0 z-40">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="bg-cyan-500 p-2 rounded-xl">
                  <Zap className="text-white w-4 h-4" />
                </div>
                <div>
                  <h1 className="text-lg font-black font-mono tracking-[0.15em] text-white uppercase italic">
                    TradeVision <span className="text-cyan-400">AI</span>
                  </h1>
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.3em]">
                    Prototype UI Shell • 30% WIP
                  </p>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-2.5 px-4 py-2 bg-amber-500/10 rounded-full border border-amber-500/20">
                <Activity className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest">
                  {backendOnline ? 'Mock API Connected' : 'Static Mock Mode'}
                </span>
              </div>
            </div>
          </nav>

          <main className="p-6 lg:p-10 max-w-7xl mx-auto w-full flex-1">{renderContent()}</main>

          <footer className="py-6 text-center border-t border-white/5 text-[9px] text-slate-600 uppercase tracking-[0.4em] font-black">
            TradeVision AI • Prototype Build (30% Complete)
          </footer>
        </div>
      </div>

      {/* Floating Mock Chat Shell */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {isChatOpen && (
          <div className="w-[360px] max-w-[90vw] h-[460px] bg-[#020617] border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
            <div className="p-4 bg-slate-900/70 border-b border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <Bot className="w-5 h-5 text-cyan-400" />
                <span className="text-xs font-black uppercase tracking-widest text-white">
                  Falcon Chat (Mock)
                </span>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-slate-400 hover:text-white">
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-cyan-600 text-white'
                        : 'bg-slate-900 text-slate-300 border border-white/5'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {chatLoading && <div className="text-xs text-cyan-400 font-mono">Mocking reply...</div>}
              <div ref={chatEndRef} />
            </div>
            <form onSubmit={handleChat} className="p-3 bg-slate-900/60 border-t border-white/5 flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Test mock chat..."
                className="flex-1 bg-slate-950 border border-white/10 rounded-full px-4 py-2 text-xs text-white outline-none"
              />
              <button type="submit" className="p-2 bg-cyan-600 rounded-full text-white hover:bg-cyan-500">
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className={`w-14 h-14 rounded-full flex items-center justify-center bg-cyan-600 shadow-xl hover:scale-105 transition-transform ${
            isChatOpen ? 'hidden' : ''
          }`}
          title="Open Mock Chat"
        >
          <MessageSquare className="text-white w-6 h-6" />
        </button>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
            .animate-marquee { display: flex; animation: marquee 35s linear infinite; }
          `,
        }}
      />
    </div>
  );
};

export default App;

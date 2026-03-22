"use client";

import { useState } from "react";

function renderMarkdown(text: string) {
  return text.split("\n").map((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("## ")) return <h2 key={i} className="text-xl font-bold text-white mt-7 mb-3">{trimmed.replace("## ","")}</h2>;
    if (trimmed.startsWith("### ")) return <h3 key={i} className="text-base font-bold text-orange-300 mt-4 mb-2">{trimmed.replace("### ","")}</h3>;
    if (trimmed.startsWith("- ")) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-disc">{trimmed.replace("- ","")}</li>;
    if (/^\d+\.\s/.test(trimmed)) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1">{trimmed.replace(/^\d+\.\s/,"")}</li>;
    if (trimmed === "") return <div key={i} className="h-2" />;
    return <p key={i} className="text-slate-300 text-sm leading-relaxed mb-1">{trimmed}</p>;
  });
}

export default function Home() {
  const [customerName, setCustomerName] = useState("");
  const [productUsageMetrics, setProductUsageMetrics] = useState("");
  const [supportTicketVolume, setSupportTicketVolume] = useState("");
  const [contractDetails, setContractDetails] = useState("");
  const [npsScore, setNpsScore] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const generate = async () => {
    if (!customerName.trim()) { setError("Please enter the customer name."); return; }
    setLoading(true);
    setError("");
    setResult("");
    setDone(false);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerName, productUsageMetrics, supportTicketVolume, contractDetails, npsScore }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Generation failed."); return; }
      setResult(data.result);
      setDone(true);
    } catch { setError("Failed to connect."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950">
      <header className="border-b border-white/10 sticky top-0 z-10 bg-slate-950/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">📈</span>
          <div>
            <h1 className="text-xl font-bold text-white">AI Health Score Report Generator</h1>
            <p className="text-xs text-slate-400">Customer success · Churn prediction · DeepSeek</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Predict Churn Before It Happens 📈</h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto mt-1">Generate customer health score reports with dimension breakdowns, churn risk ratings, and recommended CS actions.</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
          <div>
            <label className="text-white font-semibold text-sm block mb-2">🏢 Customer Name *</label>
            <input value={customerName} onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. TechCorp Inc."
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400" />
          </div>
          <div>
            <label className="text-white font-semibold text-sm block mb-2">📊 Product Usage Metrics</label>
            <textarea value={productUsageMetrics} onChange={(e) => setProductUsageMetrics(e.target.value)} rows={2}
              placeholder="e.g. Daily active users: 12, Feature adoption: 4/10 core features, API calls: 50K/month..."
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🎫 Support Ticket Volume</label>
              <input value={supportTicketVolume} onChange={(e) => setSupportTicketVolume(e.target.value)}
                placeholder="e.g. 8 tickets/month, 2 escalations"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400" />
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">📈 NPS Score (0-10)</label>
              <input value={npsScore} onChange={(e) => setNpsScore(e.target.value)}
                placeholder="e.g. 7"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400" />
            </div>
          </div>
          <div>
            <label className="text-white font-semibold text-sm block mb-2">💰 Contract Details</label>
            <input value={contractDetails} onChange={(e) => setContractDetails(e.target.value)}
              placeholder="e.g. $2,500 MRR, renewal in 3 months, annual contract"
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400" />
          </div>
          <button onClick={generate} disabled={loading}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2">
            {loading ? <><span className="animate-spin text-xl">⚙️</span> Generating health score report...</> : <><span>📈</span> Generate Health Score Report</>}
          </button>
        </div>

        {error && <div className="bg-red-500/20 border border-red-500/40 rounded-xl px-5 py-3 text-red-300 text-sm">{error}</div>}

        {done && result && (
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-orange-500/10 border-b border-orange-500/20">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📈</span>
                <p className="text-orange-300 font-bold text-sm">Health Score Report</p>
              </div>
              <button onClick={() => navigator.clipboard?.writeText(result)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-xs border border-white/10 transition-all">
                📋 Copy All
              </button>
            </div>
            <div className="px-6 py-5">
              {renderMarkdown(result)}
            </div>
          </div>
        )}

        <p className="text-center text-xs text-slate-600">AI Health Score Report Generator · DeepSeek · {new Date().getFullYear()}</p>
      </div>
    </main>
  );
}

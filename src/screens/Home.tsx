import { Flame, Zap, Loader2, RefreshCcw, Navigation, TrendingUp, Shield } from "lucide-react";
import { UserData } from "../types";
import { IndianClock } from "../components/IndianClock";
import { useState } from "react";

interface Props {
  userData: UserData | null;
  onStartRun: () => void;
}

export const Home = ({ userData, onStartRun }: Props) => {
  const [aiBriefing, setAiBriefing] = useState<string | null>(null);
  const [isBriefingLoading, setIsBriefingLoading] = useState(false);

  const fetchBriefing = async () => {
    setIsBriefingLoading(true);
    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `User streak: ${userData?.streak || 0} days. Total distance: ${(userData?.totalKm || 0).toFixed(1)}km. Generate a 2-sentence elite tactical morning briefing to hype up the athlete.`,
          systemPrompt: "You are Runo Elite AI, a high-performance fitness coach. Provide brief, actionable, and motivational tactical responses."
        })
      });
      const data = await response.json();
      setAiBriefing(data.text || "Focus on consistency today. Your momentum is your greatest asset.");
    } catch (e) {
      setAiBriefing("AI Coach offline. Focus on your breathing and maintain momentum.");
    } finally {
      setIsBriefingLoading(false);
    }
  };

  return (
    <main className="absolute inset-0 px-6 pt-6 overflow-y-auto custom-scroll animate-in fade-in duration-500 w-full h-full">
        <IndianClock />
        <header className="flex justify-between items-center mb-8 mt-4">
            <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Runo Fitness</p>
                <h1 className="text-4xl font-black tracking-tighter text-slate-900">Good Morning.</h1>
            </div>
            <div className="bg-white px-5 py-2.5 rounded-full font-bold flex items-center gap-2 fitness-card text-slate-900" aria-label="Streak Days">
                <Flame size={20} color="#ea580c" /> {userData?.streak || 0}
            </div>
        </header>
        
        <section className="mb-8 p-6 bg-white rounded-[2rem] fitness-card relative overflow-hidden">
            <div className="flex justify-between items-center mb-3 relative z-10">
                <p className="text-[10px] font-black uppercase tracking-widest text-blue-600 flex items-center gap-1">
                    <Zap size={14} color="#2563eb" /> AI Coach
                </p>
                <button onClick={fetchBriefing} disabled={isBriefingLoading} aria-label="Refresh AI Briefing" className="p-2 bg-slate-100 rounded-full active:scale-95 transition-transform border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {isBriefingLoading ? <Loader2 className="animate-spin text-slate-900" size={14}/> : <RefreshCcw size={14} color="#0f172a"/>}
                </button>
            </div>
            <div className="relative z-10 min-h-[40px]">
                {aiBriefing ? (
                    <p className="text-sm font-semibold leading-relaxed text-slate-800 animate-in fade-in">{aiBriefing}</p>
                ) : (
                    <p className="text-sm text-slate-400 italic font-medium mt-1">Tap refresh to sync your daily tactical protocol.</p>
                )}
            </div>
        </section>

        <section className="relative bg-blue-600 rounded-[2.5rem] p-8 text-white mb-8 fitness-card premium-mission-border overflow-hidden">
            <div className="water-container">
                <div className="water-wave"></div>
                <div className="water-wave-secondary"></div>
                <div className="water-wave-tertiary"></div>
            </div>
            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                    <p className="text-xs font-black uppercase tracking-widest text-blue-100">Today's Mission</p>
                </div>
                <h2 className="text-7xl font-black tracking-tighter mb-8 text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.2)]">2.5 <span className="text-3xl font-bold opacity-80">KM</span></h2>
                <button onClick={onStartRun} className="w-full py-5 bg-slate-900 text-white rounded-xl font-black text-lg border-2 border-slate-900 shadow-[4px_6px_0px_#0f172a] active:translate-y-1 active:shadow-[2px_3px_0px_#0f172a] transition-all uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-blue-300">
                    START RUN
                </button>
            </div>
            <Navigation size={200} color="rgba(255,255,255,0.1)" className="absolute -right-5 -bottom-5 pointer-events-none" />
        </section>

        <section className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-6 bg-slate-900 rounded-[2rem] fitness-card">
                <TrendingUp size={32} color="#60a5fa" className="mb-4" />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Distance</p>
                <p className="text-3xl font-black tracking-tighter text-white">{(userData?.totalKm || 0).toFixed(1)} <span className="text-sm text-slate-500">KM</span></p>
            </div>
            <div className="p-6 bg-purple-600 rounded-[2rem] fitness-card">
                <Shield size={32} color="#e9d5ff" className="mb-4" />
                <p className="text-[10px] font-black text-purple-200 uppercase tracking-widest mb-1">Streak Shields</p>
                <p className="text-3xl font-black tracking-tighter text-white">{userData?.shields || 1}</p>
            </div>
        </section>
    </main>
  );
};

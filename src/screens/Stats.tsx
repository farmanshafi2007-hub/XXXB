import { IndianClock } from "../components/IndianClock";
import { useState } from "react";

export const Stats = () => {
    const [aiWorkout, setAiWorkout] = useState<string | null>(null);
    const [isWorkoutLoading, setIsWorkoutLoading] = useState(false);

    const fetchWorkout = async (feeling: string) => {
        setIsWorkoutLoading(true);
        try {
            const response = await fetch("/api/gemini", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    prompt: `Athlete is feeling: ${feeling}. Generate a fast, intense 10-minute bodyweight circuit with 4 exercises. Format as a clean, numbered list.`,
                    systemPrompt: "You are Runo Elite AI, a high-performance fitness coach. Provide brief, actionable, and motivational tactical responses."
                })
            });
            const data = await response.json();
            setAiWorkout(data.text || "1. Jump Squats\n2. Narrow Pushups\n3. Mountain Climbers\n4. High Plank");
        } catch (e) {
            setAiWorkout("AI Coach offline. Focus on standard calisthenics.");
        } finally {
            setIsWorkoutLoading(false);
        }
    };

    return (
        <main className="absolute inset-0 px-6 pt-6 overflow-y-auto custom-scroll animate-in fade-in duration-500 w-full h-full pb-32">
            <IndianClock />
            <header className="mb-8 mt-4">
                <p className="text-xs font-black uppercase tracking-widest text-slate-500">AI Personal Training & Stats</p>
                <h1 className="text-4xl font-black tracking-tighter text-slate-900">Analytics.</h1>
            </header>
            
            <section className="p-8 bg-slate-900 text-white rounded-[2.5rem] fitness-card mb-8 relative overflow-hidden">
                <div className="relative z-10">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">AI Coach: How's your body feeling?</p>
                    <div className="grid grid-cols-2 gap-3 mb-8">
                        {["High Energy", "Sore Legs", "Need Recovery", "Short on Time"].map(v => (
                            <button 
                                key={v}
                                onClick={() => fetchWorkout(v)}
                                disabled={isWorkoutLoading}
                                className="p-3 bg-slate-800 rounded-xl text-sm font-bold active:scale-95 transition-transform border border-slate-700 hover:border-blue-500"
                            >
                                {v}
                            </button>
                        ))}
                    </div>
                    {isWorkoutLoading ? (
                        <div className="animate-pulse flex space-x-4">
                            <div className="flex-1 space-y-4 py-1">
                                <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                                <div className="space-y-2">
                                <div className="h-4 bg-slate-700 rounded"></div>
                                <div className="h-4 bg-slate-700 rounded w-5/6"></div>
                                </div>
                            </div>
                        </div>
                    ) : aiWorkout ? (
                        <div className="text-sm font-semibold text-blue-100 whitespace-pre-wrap leading-relaxed animate-in fade-in">
                            {aiWorkout}
                        </div>
                    ) : null}
                </div>
            </section>
        </main>
    );
};

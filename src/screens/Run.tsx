import { Play, Pause, Square } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { IndianClock } from "../components/IndianClock";

interface Props {
  onStopRun: (distance: number, duration: number) => void;
}

export const RunScreen = ({ onStopRun }: Props) => {
    const [isPaused, setIsPaused] = useState(false);
    const [elapsed, setElapsed] = useState(0);
    const [distance, setDistance] = useState(0);
    const [currentSpeed, setCurrentSpeed] = useState(0);

    const startTimeRef = useRef(Date.now());
    const pauseTimeRef = useRef(0);
    const totalPauseTimeRef = useRef(0);
    const rafRef = useRef<number | null>(null);

    // Simulated GPS data for the UI
    useEffect(() => {
        const updateUI = () => {
            if (!isPaused) {
                const now = Date.now();
                const totalElapsedMs = now - startTimeRef.current - totalPauseTimeRef.current;
                setElapsed(Math.floor(totalElapsedMs / 1000));
                
                // Simulate running at ~10 km/h (2.77 m/s)
                setDistance((prev) => prev + (2.77 * (16 / 1000))); // approx 16ms per frame
                setCurrentSpeed(10 + Math.random() * 0.5);
            }
            rafRef.current = requestAnimationFrame(updateUI);
        };
        rafRef.current = requestAnimationFrame(updateUI);
        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [isPaused]);

    const handlePauseToggle = () => {
        if (isPaused) {
            // Resume
            totalPauseTimeRef.current += Date.now() - pauseTimeRef.current;
            setIsPaused(false);
        } else {
            // Pause
            pauseTimeRef.current = Date.now();
            setIsPaused(true);
            setCurrentSpeed(0);
        }
    };

    const handleStop = () => {
        onStopRun(distance, elapsed);
    };

    const formatTime = (totalSeconds: number) => {
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        return `${h > 0 ? h.toString().padStart(2, '0') + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const formatPace = (totalSeconds: number, distanceMeters: number) => {
        if (distanceMeters < 10 || totalSeconds === 0) return "0:00";
        const pace = totalSeconds / (distanceMeters / 1000);
        if (pace > 3599) return "59:59"; 
        return `${Math.floor(pace / 60)}:${Math.floor(pace % 60).toString().padStart(2, '0')}`;
    };

    return (
        <main className="absolute inset-0 bg-slate-900 text-white flex flex-col items-center justify-center animate-in fade-in z-[300] w-full h-full p-6">
            <IndianClock />
            
            <div className="absolute top-12 left-6 right-6 flex justify-between items-center z-10">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">GPS LOCKED</span>
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center w-full relative">
                {/* Visual Radar / Water ripple effect simulated */}
                 <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                    <div className="w-[300px] h-[300px] rounded-full border-2 border-cyan-400 animate-[ping_3s_ease-in-out_infinite]"></div>
                 </div>

                <h1 className="text-[120px] font-black tracking-tighter leading-none hero-distance-glow tabular-nums">
                    {(distance / 1000).toFixed(2)}
                </h1>
                <p className="text-xl font-bold uppercase tracking-widest text-cyan-400 mb-12">Kilometers</p>

                <div className="grid grid-cols-2 gap-6 w-full max-w-sm">
                    <div className="bg-slate-800/50 backdrop-blur-md p-6 rounded-3xl border border-white/10 flex flex-col items-center">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Pace</p>
                        <p className="text-3xl font-black tabular-nums">{formatPace(elapsed, distance)}</p>
                    </div>
                    <div className="bg-slate-800/50 backdrop-blur-md p-6 rounded-3xl border border-white/10 flex flex-col items-center">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Time</p>
                        <p className="text-3xl font-black tabular-nums">{formatTime(elapsed)}</p>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-12 flex items-center gap-8 z-10">
                <button 
                    onClick={handlePauseToggle}
                    className="w-20 h-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center outline-none active:scale-95 transition-transform"
                >
                    {isPaused ? <Play size={32} fill="white" /> : <Pause size={32} fill="white" />}
                </button>
                <button 
                    onClick={handleStop}
                    className="w-20 h-20 bg-red-600 border border-red-400 rounded-full flex items-center justify-center outline-none active:scale-95 transition-transform shadow-[0_0_20px_rgba(239,68,68,0.4)]"
                >
                    <Square size={28} fill="white" />
                </button>
            </div>
        </main>
    );
};

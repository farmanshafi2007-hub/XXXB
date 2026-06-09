import { useState, useEffect } from "react";

export const IndianClock = () => {
    const [time, setTime] = useState("");
    useEffect(() => {
        const tick = () => {
            const options: Intl.DateTimeFormatOptions = { 
                timeZone: "Asia/Kolkata", 
                hour: "2-digit", 
                minute: "2-digit", 
                second: "2-digit", 
                hour12: true 
            };
            setTime(new Intl.DateTimeFormat("en-IN", options).format(new Date()));
        };
        const timerId = setInterval(tick, 1000);
        tick();
        return () => clearInterval(timerId);
    }, []);
    
    return (
        <div 
            className="fixed top-2 left-1/2 -translate-x-1/2 z-[999] pointer-events-none transition-all duration-300" 
            style={{ marginTop: "env(safe-area-inset-top, 8px)" }}
        >
            <div className="bg-black/90 backdrop-blur-md text-white px-3 py-1.5 rounded-full flex items-center justify-center gap-2 border border-white/10 shadow-[0_8px_20px_rgba(0,0,0,0.4)]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#ccff00] animate-pulse shadow-[0_0_8px_#ccff00]"></div>
                <span className="text-[9px] font-black tracking-widest text-white/50 uppercase">IST</span>
                <span className="text-[10px] font-black tabular-nums">{time}</span>
            </div>
        </div>
    );
};

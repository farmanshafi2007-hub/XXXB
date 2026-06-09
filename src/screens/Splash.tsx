import { Activity } from "lucide-react";

export const Splash = () => (
    <main className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center animate-in fade-in duration-500 z-[200] w-full h-full">
        <div className="w-24 h-24 bg-blue-600 rounded-[2rem] rotate-45 flex items-center justify-center shadow-[4px_6px_0px_#0f172a] border-2 border-slate-900 animate-in zoom-in duration-500">
            <Activity size={48} color="white" className="-rotate-45" />
        </div>
    </main>
);

import { Home as HomeIcon, Settings as SettingsIcon, BarChart2 } from "lucide-react";

interface Props {
  currentView: string;
  onChangeView: (view: string) => void;
}

export const NavDock = ({ currentView, onChangeView }: Props) => {
  return (
    <div className="fixed bottom-safe left-1/2 -translate-x-1/2 w-[90%] max-w-[400px] z-[100] pb-6">
      <div className="bg-white border-[2.5px] border-slate-900 shadow-[4px_6px_0px_#0f172a] rounded-[4rem] p-2 flex justify-between items-center">
        <button 
            onClick={() => onChangeView('home')} 
            className={`flex-1 h-16 rounded-[2rem] flex flex-col items-center justify-center transition-all border-[2.5px] ${
                currentView === 'home' 
                ? 'bg-blue-600 border-slate-900 shadow-[2px_4px_0px_#0f172a] text-white -translate-y-0.5' 
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
        >
            <HomeIcon size={24} />
        </button>
        <button 
            onClick={() => onChangeView('stats')} 
            className={`flex-1 h-16 rounded-[2rem] flex flex-col items-center justify-center transition-all border-[2.5px] ${
                currentView === 'stats' 
                ? 'bg-blue-600 border-slate-900 shadow-[2px_4px_0px_#0f172a] text-white -translate-y-0.5' 
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
        >
            <BarChart2 size={24} />
        </button>
        <button 
            onClick={() => onChangeView('settings')}
            className={`flex-1 h-16 rounded-[2rem] flex flex-col items-center justify-center transition-all border-[2.5px] ${
                currentView === 'settings' 
                ? 'bg-blue-600 border-slate-900 shadow-[2px_4px_0px_#0f172a] text-white -translate-y-0.5' 
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
        >
            <SettingsIcon size={24} />
        </button>
      </div>
    </div>
  );
};

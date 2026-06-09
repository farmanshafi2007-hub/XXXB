import React from "react";
import { User, LogOut, Camera } from "lucide-react";
import { UserData } from "../types";

interface Props {
  userData: UserData | null;
  onLogout: () => void;
  onUpdateUser: (user: UserData) => void;
}

export const Settings = ({ userData, onLogout, onUpdateUser }: Props) => {
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (userData && reader.result) {
          onUpdateUser({ ...userData, profilePic: reader.result as string });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <main className="absolute inset-0 px-6 pt-6 overflow-y-auto custom-scroll animate-in fade-in duration-500 w-full h-full pb-32">
        <header className="mb-8 mt-4">
            <p className="text-xs font-black uppercase tracking-widest text-slate-500">Athlete Profile</p>
            <h1 className="text-4xl font-black tracking-tighter text-slate-900">Settings.</h1>
        </header>

        <section className="bg-white p-8 rounded-[2.5rem] fitness-card flex flex-col items-center mb-8 relative">
            <div className="relative mb-6 profile-pic-container group cursor-pointer">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-slate-900 bg-slate-100 flex items-center justify-center shadow-[4px_6px_0px_#0f172a]">
                    {userData?.profilePic ? (
                        <img src={userData.profilePic} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        <User size={48} className="text-slate-400" />
                    )}
                </div>
                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera color="white" />
                </div>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
            </div>
            <h2 className="text-2xl font-black tracking-tighter">{userData?.name || "Athlete"}</h2>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-1">Elite Runner</p>
        </section>

        <button 
            onClick={onLogout}
            className="w-full py-5 bg-red-100 text-red-600 rounded-2xl font-black text-sm fitness-card active:scale-95 transition-all flex items-center justify-center gap-2 border-2 border-red-200 shadow-none mb-8"
        >
            <LogOut size={20} />
            LOG OUT SESSION
        </button>
    </main>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Splash } from "./screens/Splash";
import { Onboarding } from "./screens/Onboarding";
import { Home } from "./screens/Home";
import { Stats } from "./screens/Stats";
import { Settings } from "./screens/Settings";
import { RunScreen } from "./screens/Run";
import { NavDock } from "./components/NavDock";
import { UserData, RunSummary } from "./types";

export default function App() {
  const [view, setView] = useState("splash");
  const [userData, setUserData] = useState<UserData | null>(null);
  const [runs, setRuns] = useState<RunSummary[]>([]);
  const [modal, setModal] = useState<{ type: string; defaultName?: string; onSubmit: (name: string) => void } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const savedUser = localStorage.getItem("runo_user");
        const savedRuns = localStorage.getItem("runo_history");
        if (savedUser) {
          setUserData(JSON.parse(savedUser));
          if (savedRuns) setRuns(JSON.parse(savedRuns));
          setView("home");
        } else {
          setView("onboarding");
        }
      } catch (e) {
        setView("onboarding");
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleOnboardingComplete = (user: UserData) => {
    setUserData(user);
    try {
      localStorage.setItem("runo_user", JSON.stringify(user));
    } catch (e) {}
    setView("home");
  };

  const handleStopRun = (finalDistance: number, finalDuration: number) => {
    if (finalDistance > 5) {
      setModal({
        type: "saveRun",
        defaultName: `Run ${new Date().toLocaleDateString()}`,
        onSubmit: (runName) => finalizeRun(finalDistance, finalDuration, runName),
      });
    } else {
      finalizeRun(finalDistance, finalDuration, "Short Session");
    }
  };

  const finalizeRun = (distance: number, duration: number, runName: string) => {
    setModal(null);
    if (distance > 5 && userData) {
      const pace = (duration / 60) / (distance / 1000);
      const paceString = `${Math.floor(pace)}:${Math.floor((pace % 1) * 60).toString().padStart(2, "0")}`;
      
      const summary: RunSummary = {
        id: Date.now(),
        name: runName || "Morning Session",
        timestamp: Date.now(),
        duration,
        distance,
        pace: paceString,
      };
      
      const updatedRuns = [summary, ...runs];
      setRuns(updatedRuns);
      localStorage.setItem("runo_history", JSON.stringify(updatedRuns));
      
      const updatedUser = {
        ...userData,
        streak: userData.streak + 1,
        totalKm: userData.totalKm + distance / 1000,
      };
      setUserData(updatedUser);
      localStorage.setItem("runo_user", JSON.stringify(updatedUser));
    }
    setView("home");
  };

  const handleUpdateUser = (user: UserData) => {
    setUserData(user);
    localStorage.setItem("runo_user", JSON.stringify(user));
  };

  const handleLogout = () => {
    localStorage.clear();
    setUserData(null);
    setRuns([]);
    setView("onboarding");
  };

  return (
    <div className="w-full h-full relative overflow-hidden bg-slate-100">
      {view === "splash" && <Splash />}
      {view === "onboarding" && <Onboarding onComplete={handleOnboardingComplete} />}
      {view === "home" && <Home userData={userData} onStartRun={() => setView("run")} />}
      {view === "stats" && <Stats />}
      {view === "settings" && <Settings userData={userData} onLogout={handleLogout} onUpdateUser={handleUpdateUser} />}
      {view === "run" && <RunScreen onStopRun={handleStopRun} />}

      {["home", "stats", "settings"].includes(view) && (
        <NavDock currentView={view} onChangeView={setView} />
      )}

      {modal && modal.type === "saveRun" && (
        <div className="absolute inset-0 z-[1000] bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-6 w-full h-full">
          <div className="bg-white p-8 rounded-[2rem] w-full max-w-sm fitness-card animate-in zoom-in duration-200">
            <h3 className="text-2xl font-black tracking-tighter mb-2">Save Session</h3>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-6">Mission Accomplished</p>
            
            <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                modal.onSubmit(formData.get("runName") as string);
            }}>
                <input 
                    name="runName"
                    defaultValue={modal.defaultName} 
                    className="w-full p-4 bg-slate-100 border-2 border-slate-200 rounded-xl font-bold mb-6 focus:outline-none focus:border-blue-500"
                    placeholder="Name your run..."
                    autoFocus
                />
                <button type="submit" className="w-full py-4 bg-slate-900 text-white rounded-xl font-black uppercase tracking-widest border-2 border-slate-900 shadow-[4px_6px_0px_#0f172a] active:translate-y-1 active:shadow-[2px_3px_0px_#0f172a] transition-all">
                    SAVE SESSION
                </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}



import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Dumbbell, 
  Utensils, 
  LineChart, 
  Sparkles, 
  Plus, 
  CheckCircle2, 
  ChevronRight,
  TrendingUp,
  History,
  Target
} from 'lucide-react';
import { View, Workout, WeightLog, DietLog, AIPlan } from './types';
import { StorageService } from './services/storage';
import Dashboard from './components/Dashboard';
import Workouts from './components/Workouts';
import Progress from './components/Progress';
import Diet from './components/Diet';
import AIFeatures from './components/AIFeatures';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [weightLogs, setWeightLogs] = useState<WeightLog[]>([]);
  const [dietLogs, setDietLogs] = useState<DietLog[]>([]);
  const [aiHistory, setAIHistory] = useState<AIPlan[]>([]);

  useEffect(() => {
    // Initial data load
    setWorkouts(StorageService.getWorkouts());
    setWeightLogs(StorageService.getWeightLogs());
    setDietLogs(StorageService.getDietLogs());
    setAIHistory(StorageService.getAIHistory());
  }, []);

  const refreshData = () => {
    setWorkouts(StorageService.getWorkouts());
    setWeightLogs(StorageService.getWeightLogs());
    setDietLogs(StorageService.getDietLogs());
    setAIHistory(StorageService.getAIHistory());
  };

  const NavItem = ({ icon: Icon, label, view }: { icon: any, label: string, view: View }) => (
    <button
      onClick={() => setActiveView(view)}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        activeView === view 
          ? 'bg-emerald-50 text-emerald-600 font-semibold' 
          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeView === view ? 'text-emerald-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
      <span className="text-sm">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col md:flex-row text-slate-900">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-72 h-screen border-r border-slate-200 bg-white sticky top-0 px-6 py-8">
        <div className="flex items-center gap-2 mb-10 px-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Sparkles className="text-white w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">Aura Fitness</h1>
        </div>
        
        <nav className="flex flex-col gap-2 flex-grow">
          <NavItem icon={LayoutDashboard} label="Dashboard" view="dashboard" />
          <NavItem icon={Dumbbell} label="Workouts" view="workouts" />
          <NavItem icon={Utensils} label="Diet Tracker" view="diet" />
          <NavItem icon={LineChart} label="Progress" view="progress" />
          <div className="h-px bg-slate-100 my-4" />
          <NavItem icon={Sparkles} label="AI Coach" view="ai" />
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-100">
          <div className="bg-slate-50 rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
                JD
              </div>
              <div>
                <p className="text-sm font-semibold">User Mode</p>
                <p className="text-xs text-slate-400">Personal MVP</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 px-4 py-6 md:px-10 md:py-12 max-w-7xl mx-auto w-full pb-24 md:pb-12">
        {activeView === 'dashboard' && <Dashboard workouts={workouts} weightLogs={weightLogs} dietLogs={dietLogs} />}
        {activeView === 'workouts' && <Workouts workouts={workouts} onUpdate={refreshData} />}
        {activeView === 'diet' && <Diet dietLogs={dietLogs} onUpdate={refreshData} />}
        {activeView === 'progress' && <Progress weightLogs={weightLogs} onUpdate={refreshData} />}
        {activeView === 'ai' && <AIFeatures workouts={workouts} weightLogs={weightLogs} dietLogs={dietLogs} />}
      </main>

      {/* Bottom Navigation - Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50">
        <button onClick={() => setActiveView('dashboard')} className={`p-2 rounded-xl ${activeView === 'dashboard' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-400'}`}>
          <LayoutDashboard className="w-6 h-6" />
        </button>
        <button onClick={() => setActiveView('workouts')} className={`p-2 rounded-xl ${activeView === 'workouts' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-400'}`}>
          <Dumbbell className="w-6 h-6" />
        </button>
        <button onClick={() => setActiveView('ai')} className="relative -top-6 p-4 bg-emerald-500 rounded-full text-white shadow-lg shadow-emerald-200 transform transition-transform active:scale-90">
          <Sparkles className="w-6 h-6" />
        </button>
        <button onClick={() => setActiveView('diet')} className={`p-2 rounded-xl ${activeView === 'diet' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-400'}`}>
          <Utensils className="w-6 h-6" />
        </button>
        <button onClick={() => setActiveView('progress')} className={`p-2 rounded-xl ${activeView === 'progress' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-400'}`}>
          <LineChart className="w-6 h-6" />
        </button>
      </nav>
    </div>
  );
};

export default App;

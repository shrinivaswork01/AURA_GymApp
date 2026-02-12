
import React, { useState } from 'react';
import { Plus, Coffee, Pizza, UtensilsCrossed, Apple, ChevronRight } from 'lucide-react';
import { DietLog } from '../types';
import { StorageService } from '../services/storage';

interface DietProps {
  dietLogs: DietLog[];
  onUpdate: () => void;
}

const Diet: React.FC<DietProps> = ({ dietLogs, onUpdate }) => {
  const [meal, setMeal] = useState('');
  const [cals, setCals] = useState('');
  const [macros, setMacros] = useState({ p: '', c: '', f: '' });

  const handleAddMeal = () => {
    if (!meal || !cals) return;
    const newLog: DietLog = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      meal,
      calories: parseInt(cals),
      protein: parseInt(macros.p) || 0,
      carbs: parseInt(macros.c) || 0,
      fat: parseInt(macros.f) || 0
    };
    StorageService.saveDietLog(newLog);
    setMeal('');
    setCals('');
    setMacros({ p: '', c: '', f: '' });
    onUpdate();
  };

  const today = new Date().toISOString().split('T')[0];
  const todaysLogs = dietLogs.filter(log => log.date === today);
  const totals = todaysLogs.reduce((acc, curr) => ({
    cals: acc.cals + curr.calories,
    p: acc.p + curr.protein,
    c: acc.c + curr.carbs,
    f: acc.f + curr.fat
  }), { cals: 0, p: 0, c: 0, f: 0 });

  return (
    <div className="animate-in slide-in-from-right-4 duration-500">
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Diet Tracker</h2>
          <p className="text-slate-500">Fuel your body with precision.</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Today's Intake</p>
          <p className="text-4xl font-black text-emerald-500">{totals.cals} <span className="text-sm font-medium text-slate-400">kcal</span></p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold mb-6">Add Meal</h3>
            <div className="space-y-4">
              <input 
                type="text" 
                value={meal}
                onChange={(e) => setMeal(e.target.value)}
                className="w-full bg-slate-50 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-400" 
                placeholder="Meal name (e.g. Chicken Salad)"
              />
              <input 
                type="number" 
                value={cals}
                onChange={(e) => setCals(e.target.value)}
                className="w-full bg-slate-50 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-400" 
                placeholder="Calories"
              />
              <div className="grid grid-cols-3 gap-2">
                <input 
                  type="number" 
                  value={macros.p}
                  onChange={(e) => setMacros({...macros, p: e.target.value})}
                  className="bg-slate-50 p-4 rounded-2xl outline-none text-center text-xs" 
                  placeholder="Prot (g)"
                />
                <input 
                  type="number" 
                  value={macros.c}
                  onChange={(e) => setMacros({...macros, c: e.target.value})}
                  className="bg-slate-50 p-4 rounded-2xl outline-none text-center text-xs" 
                  placeholder="Carb (g)"
                />
                <input 
                  type="number" 
                  value={macros.f}
                  onChange={(e) => setMacros({...macros, f: e.target.value})}
                  className="bg-slate-50 p-4 rounded-2xl outline-none text-center text-xs" 
                  placeholder="Fat (g)"
                />
              </div>
              <button 
                onClick={handleAddMeal}
                className="w-full bg-emerald-500 text-white py-4 rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-50"
              >
                Log Meal
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold">Today's Timeline</h3>
              <div className="flex gap-4">
                <div className="text-center">
                  <div className="text-[10px] font-bold text-slate-400 uppercase">P</div>
                  <div className="text-sm font-bold">{totals.p}g</div>
                </div>
                <div className="text-center">
                  <div className="text-[10px] font-bold text-slate-400 uppercase">C</div>
                  <div className="text-sm font-bold">{totals.c}g</div>
                </div>
                <div className="text-center">
                  <div className="text-[10px] font-bold text-slate-400 uppercase">F</div>
                  <div className="text-sm font-bold">{totals.f}g</div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {todaysLogs.length > 0 ? todaysLogs.map(log => (
                <div key={log.id} className="group flex items-center justify-between p-5 bg-slate-50 rounded-3xl hover:bg-white border border-transparent hover:border-slate-100 transition-all">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-emerald-500 shadow-sm">
                      {log.meal.toLowerCase().includes('coffee') ? <Coffee /> : 
                       log.meal.toLowerCase().includes('pizza') ? <Pizza /> : 
                       log.meal.toLowerCase().includes('snack') ? <Apple /> : <UtensilsCrossed />}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-lg">{log.meal}</h4>
                      <p className="text-xs text-slate-400 font-medium">
                        {log.protein}g P • {log.carbs}g C • {log.fat}g F
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-slate-800">{log.calories}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">kcal</p>
                  </div>
                </div>
              )) : (
                <div className="text-center py-20 text-slate-400">
                  <p>You haven't logged any meals today.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Diet;


import React, { useState } from 'react';
import { Plus, Info, Scale, Target } from 'lucide-react';
import { WeightLog } from '../types';
import { StorageService } from '../services/storage';

interface ProgressProps {
  weightLogs: WeightLog[];
  onUpdate: () => void;
}

const Progress: React.FC<ProgressProps> = ({ weightLogs, onUpdate }) => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('180'); // Hardcoded default for MVP height

  const calculateBMI = (w: number, h: number) => {
    return parseFloat((w / ((h / 100) ** 2)).toFixed(1));
  };

  const handleAddLog = () => {
    const w = parseFloat(weight);
    if (isNaN(w)) return;
    
    const h = parseFloat(height);
    const newLog: WeightLog = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      weight: w,
      bmi: calculateBMI(w, h)
    };
    StorageService.saveWeightLog(newLog);
    setWeight('');
    onUpdate();
  };

  const latestWeight = weightLogs.length > 0 ? weightLogs[weightLogs.length - 1] : null;

  return (
    <div className="animate-in slide-in-from-left-4 duration-500">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Progress Tracking</h2>
        <p className="text-slate-500">Visualize your physical transformation.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Scale className="text-emerald-500 w-5 h-5" /> Log Weight
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Weight (kg)</label>
                <input 
                  type="number" 
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full bg-slate-50 p-4 rounded-2xl text-xl font-bold outline-none focus:ring-2 focus:ring-emerald-400"
                  placeholder="0.0"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Height (cm)</label>
                <input 
                  type="number" 
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full bg-slate-50 p-4 rounded-2xl text-sm font-medium outline-none"
                  placeholder="180"
                />
              </div>
              <button 
                onClick={handleAddLog}
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" /> Save Entry
              </button>
            </div>
          </div>

          <div className="bg-emerald-500 p-8 rounded-[2.5rem] text-white shadow-xl shadow-emerald-100">
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
              <Target className="w-5 h-5" /> Current Status
            </h3>
            <p className="text-emerald-100 text-sm mb-6">Calculated based on latest log</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-emerald-100 text-xs font-bold uppercase mb-1">BMI</p>
                <p className="text-3xl font-bold">{latestWeight ? latestWeight.bmi : '--'}</p>
              </div>
              <div>
                <p className="text-emerald-100 text-xs font-bold uppercase mb-1">Body Type</p>
                <p className="text-3xl font-bold">{latestWeight ? (latestWeight.bmi < 25 ? 'Normal' : 'Over') : '--'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm h-full">
            <h3 className="text-lg font-bold mb-8 flex items-center justify-between">
              History
              <span className="text-xs font-normal text-slate-400">Past {weightLogs.length} entries</span>
            </h3>
            <div className="space-y-4">
              {weightLogs.slice().reverse().map(log => (
                <div key={log.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-500">
                      <Scale className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{log.weight} kg</p>
                      <p className="text-xs text-slate-400">{new Date(log.date).toDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-600">BMI: {log.bmi}</p>
                    <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Normal</p>
                  </div>
                </div>
              ))}
              {weightLogs.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                  <Info className="w-12 h-12 mb-4 opacity-20" />
                  <p>Your journey stats will appear here.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;

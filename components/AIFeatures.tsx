
import React, { useState } from 'react';
// Fix: Added missing icon import 'Plus' from lucide-react
import { Sparkles, BrainCircuit, Rocket, Activity, Loader2, Send, Plus } from 'lucide-react';
import { generateWorkoutPlan, generateDietPlan, getProgressFeedback } from '../services/geminiService';
import { StorageService } from '../services/storage';
import { Workout, WeightLog, DietLog } from '../types';

interface AIProps {
  workouts: Workout[];
  weightLogs: WeightLog[];
  dietLogs: DietLog[];
}

const AIFeatures: React.FC<AIProps> = ({ workouts, weightLogs, dietLogs }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'workout' | 'diet' | 'feedback'>('workout');

  const handleGenerateWorkout = async () => {
    setLoading(true);
    try {
      const plan = await generateWorkoutPlan("Hypertrophy / Muscle Gain", "Intermediate");
      setResult(plan);
      StorageService.saveAIPlan({ type: 'workout', content: plan, timestamp: new Date().toISOString() });
    } catch (e) {
      setResult("Error generating plan. Please check your API key.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateDiet = async () => {
    setLoading(true);
    try {
      const plan = await generateDietPlan("High Protein, No Dairy", 2800);
      setResult(plan);
      StorageService.saveAIPlan({ type: 'diet', content: plan, timestamp: new Date().toISOString() });
    } catch (e) {
      setResult("Error generating plan. Please check your API key.");
    } finally {
      setLoading(false);
    }
  };

  const handleGetFeedback = async () => {
    setLoading(true);
    try {
      const stats = {
        totalWorkouts: workouts.length,
        avgWeight: weightLogs.length > 0 ? weightLogs[weightLogs.length - 1].weight : 0,
        caloriesLogged: dietLogs.length
      };
      const feedback = await getProgressFeedback(stats);
      setResult(feedback);
    } catch (e) {
      setResult("Error getting feedback.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-10 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold mb-4">
          <Sparkles className="w-3 h-3" /> AI COACHING
        </div>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Elevate Your Performance</h2>
        <p className="text-slate-500">Harness the power of Gemini AI to create bespoke training and nutrition plans tailored exactly to your physiology.</p>
      </header>

      <div className="max-w-4xl mx-auto">
        <div className="flex gap-4 mb-8 bg-slate-100 p-2 rounded-3xl">
          <button 
            onClick={() => { setActiveTab('workout'); setResult(null); }}
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === 'workout' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Rocket className="w-4 h-4" /> Workout Plan
          </button>
          <button 
            onClick={() => { setActiveTab('diet'); setResult(null); }}
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === 'diet' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <BrainCircuit className="w-4 h-4" /> Diet Plan
          </button>
          <button 
            onClick={() => { setActiveTab('feedback'); setResult(null); }}
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === 'feedback' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Activity className="w-4 h-4" /> Smart Feedback
          </button>
        </div>

        {!result ? (
          <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-sm text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-emerald-500">
              {activeTab === 'workout' ? <Rocket size={40} /> : activeTab === 'diet' ? <BrainCircuit size={40} /> : <Activity size={40} />}
            </div>
            <h3 className="text-2xl font-bold mb-2">Ready to generate?</h3>
            <p className="text-slate-500 mb-8 max-w-sm mx-auto">
              Our AI analyzes your historical data and goals to provide optimal recommendations.
            </p>
            <button 
              disabled={loading}
              onClick={activeTab === 'workout' ? handleGenerateWorkout : activeTab === 'diet' ? handleGenerateDiet : handleGetFeedback}
              className="px-10 py-5 bg-emerald-500 text-white rounded-[2rem] font-bold text-lg hover:bg-emerald-600 transition-all flex items-center gap-3 mx-auto disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" /> Thinking...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" /> Generate {activeTab}
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="bg-white p-8 md:p-12 rounded-[3rem] border border-slate-100 shadow-xl animate-in zoom-in-95 duration-500">
            <div className="flex justify-between items-start mb-8">
              <h3 className="text-2xl font-bold text-slate-900">Your AI Recommendation</h3>
              <button 
                onClick={() => setResult(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm"
              >
                Clear
              </button>
            </div>
            <div className="prose prose-slate max-w-none prose-headings:font-black prose-p:leading-relaxed prose-li:text-slate-600 text-slate-700 whitespace-pre-wrap">
              {result}
            </div>
            <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-between">
              <div className="text-xs text-slate-400 font-medium">Generated by Gemini 3 Flash</div>
              <button className="text-emerald-500 font-bold flex items-center gap-2 hover:underline">
                Save to Library <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIFeatures;

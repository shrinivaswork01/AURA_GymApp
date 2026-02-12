
import React from 'react';
// Fix: Added missing icon imports 'Dumbbell' and 'CheckCircle2' from lucide-react
import { 
  TrendingUp, 
  Calendar, 
  Flame, 
  Activity,
  ArrowUpRight,
  ChevronRight,
  Dumbbell,
  CheckCircle2
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Workout, WeightLog, DietLog } from '../types';

interface DashboardProps {
  workouts: Workout[];
  weightLogs: WeightLog[];
  dietLogs: DietLog[];
}

const Dashboard: React.FC<DashboardProps> = ({ workouts, weightLogs, dietLogs }) => {
  const recentWeightData = weightLogs.slice(-7).map(log => ({
    date: new Date(log.date).toLocaleDateString('en-US', { weekday: 'short' }),
    weight: log.weight
  }));

  const today = new Date().toISOString().split('T')[0];
  const todayCalories = dietLogs
    .filter(log => log.date === today)
    .reduce((sum, log) => sum + log.calories, 0);
  
  const dailyTarget = 2500;
  const calPercentage = Math.min((todayCalories / dailyTarget) * 100, 100);

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Good morning, Champ.</h2>
        <p className="text-slate-500 mt-1">Ready to hit your targets today?</p>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center">
              <Flame className="text-orange-500 w-6 h-6" />
            </div>
            <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-1 rounded-full">+12% vs last week</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Daily Calories</p>
          <div className="flex items-baseline gap-2 mt-1">
            <h3 className="text-2xl font-bold">{todayCalories}</h3>
            <span className="text-slate-400 text-sm">/ {dailyTarget} kcal</span>
          </div>
          <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-orange-400 transition-all duration-1000" 
              style={{ width: `${calPercentage}%` }}
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center">
              <Activity className="text-emerald-500 w-6 h-6" />
            </div>
            <ArrowUpRight className="text-slate-300 w-5 h-5" />
          </div>
          <p className="text-slate-500 text-sm font-medium">Active Workouts</p>
          <div className="flex items-baseline gap-2 mt-1">
            <h3 className="text-2xl font-bold">{workouts.filter(w => w.completed).length}</h3>
            <span className="text-slate-400 text-sm">this month</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
              <TrendingUp className="text-blue-500 w-6 h-6" />
            </div>
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">-0.4 kg</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Body Weight</p>
          <div className="flex items-baseline gap-2 mt-1">
            <h3 className="text-2xl font-bold">
              {weightLogs.length > 0 ? weightLogs[weightLogs.length - 1].weight : '--'}
            </h3>
            <span className="text-slate-400 text-sm">kg</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weight Progress Chart */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h4 className="font-bold text-slate-800">Weight Progress</h4>
            <button className="text-slate-400 hover:text-slate-600 transition-colors">
              <Calendar className="w-5 h-5" />
            </button>
          </div>
          <div className="h-[240px] w-full">
            {recentWeightData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={recentWeightData}>
                  <defs>
                    <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#94a3b8', fontSize: 12}}
                    dy={10}
                  />
                  <YAxis 
                    hide 
                    domain={['dataMin - 2', 'dataMax + 2']} 
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorWeight)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-400">
                <p className="text-sm">No weight logs yet. Start tracking to see progress.</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Workouts */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-bold text-slate-800">Recent Workouts</h4>
            <button className="text-emerald-500 font-semibold text-sm hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {workouts.length > 0 ? workouts.slice(-3).reverse().map((workout) => (
              <div key={workout.id} className="group flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${workout.completed ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-200 text-slate-400'}`}>
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{workout.title}</p>
                    <p className="text-xs text-slate-400">{workout.exercises.length} Exercises • {new Date(workout.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {workout.completed && <CheckCircle2 className="text-emerald-500 w-5 h-5" />}
                  <ChevronRight className="text-slate-300 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            )) : (
              <div className="text-center py-10">
                <p className="text-slate-400 text-sm">Nothing recorded yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

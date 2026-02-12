
import React, { useState } from 'react';
import { Plus, Trash2, Check, Dumbbell, Clock, ChevronRight } from 'lucide-react';
import { Workout, Exercise } from '../types';
import { StorageService } from '../services/storage';

interface WorkoutsProps {
  workouts: Workout[];
  onUpdate: () => void;
}

const Workouts: React.FC<WorkoutsProps> = ({ workouts, onUpdate }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [tempExercises, setTempExercises] = useState<Partial<Exercise>[]>([]);

  const handleCreateWorkout = () => {
    if (!newTitle) return;
    const workout: Workout = {
      id: Date.now().toString(),
      title: newTitle,
      date: new Date().toISOString().split('T')[0],
      exercises: tempExercises.map((e, idx) => ({
        id: `${Date.now()}-${idx}`,
        name: e.name || 'Untitled',
        sets: e.sets || 3,
        reps: e.reps || '10',
        weight: e.weight || 0,
        completed: false
      })),
      completed: false
    };
    StorageService.saveWorkout(workout);
    setShowAddModal(false);
    setNewTitle('');
    setTempExercises([]);
    onUpdate();
  };

  const toggleWorkoutCompletion = (workout: Workout) => {
    const updated = { ...workout, completed: !workout.completed };
    StorageService.saveWorkout(updated);
    onUpdate();
  };

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Workouts</h2>
          <p className="text-slate-500">Track your training routines and history.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 transition-all shadow-lg shadow-emerald-100"
        >
          <Plus className="w-5 h-5" />
          Create New
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workouts.map(workout => (
          <div key={workout.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-emerald-50 transition-colors">
                <Dumbbell className={`w-6 h-6 ${workout.completed ? 'text-emerald-500' : 'text-slate-400'}`} />
              </div>
              <span className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full ${workout.completed ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                {workout.completed ? 'Completed' : 'Draft'}
              </span>
            </div>
            
            <h3 className="text-xl font-bold mb-1 text-slate-800">{workout.title}</h3>
            <p className="text-xs text-slate-400 mb-6 flex items-center gap-1">
              <Clock className="w-3 h-3" /> {new Date(workout.date).toLocaleDateString()}
            </p>

            <div className="space-y-3 mb-8">
              {workout.exercises.map(ex => (
                <div key={ex.id} className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 font-medium">{ex.name}</span>
                  <span className="text-slate-400">{ex.sets} × {ex.reps} • {ex.weight}kg</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => toggleWorkoutCompletion(workout)}
              className={`mt-auto w-full py-4 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                workout.completed 
                ? 'bg-slate-100 text-slate-500 cursor-not-allowed' 
                : 'bg-emerald-500 text-white hover:bg-emerald-600'
              }`}
            >
              {workout.completed ? (
                <>
                  <Check className="w-4 h-4" />
                  Finished
                </>
              ) : 'Complete Workout'}
            </button>
          </div>
        ))}
      </div>

      {/* Modal - Basic implementation */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-2xl font-bold mb-6">New Workout</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Workout Title</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Push Day, Morning HIIT"
                  className="w-full bg-slate-50 border-0 rounded-2xl p-4 focus:ring-2 focus:ring-emerald-400 outline-none transition-all"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-semibold text-slate-700">Exercises</label>
                  <button 
                    onClick={() => setTempExercises([...tempExercises, { name: '', sets: 3, reps: '12', weight: 0 }])}
                    className="text-emerald-500 text-sm font-bold flex items-center gap-1"
                  >
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>
                
                <div className="max-h-60 overflow-y-auto custom-scrollbar space-y-3 pr-2">
                  {tempExercises.map((ex, idx) => (
                    <div key={idx} className="flex gap-2 items-center bg-slate-50 p-3 rounded-2xl">
                      <input 
                        className="flex-grow bg-transparent text-sm font-medium outline-none" 
                        placeholder="Ex name"
                        value={ex.name}
                        onChange={(e) => {
                          const updated = [...tempExercises];
                          updated[idx].name = e.target.value;
                          setTempExercises(updated);
                        }}
                      />
                      <input 
                        className="w-12 bg-transparent text-sm text-center outline-none border-b border-slate-200" 
                        placeholder="Sets"
                        type="number"
                        value={ex.sets}
                        onChange={(e) => {
                          const updated = [...tempExercises];
                          updated[idx].sets = parseInt(e.target.value);
                          setTempExercises(updated);
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button 
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-4 text-slate-400 font-bold hover:bg-slate-50 rounded-2xl transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={handleCreateWorkout}
                className="flex-1 py-4 bg-emerald-500 text-white font-bold rounded-2xl shadow-lg shadow-emerald-100 hover:bg-emerald-600 transition-all"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Workouts;

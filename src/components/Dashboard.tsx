import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Clock, CheckCircle, RotateCcw } from 'lucide-react';
import { curriculum } from '../data/curriculum';

interface DashboardProps {
  onSelectModule: (moduleId: string) => void;
  completedLessons: string[];
  onResetProgress: () => void;
}

export function Dashboard({ onSelectModule, completedLessons, onResetProgress }: DashboardProps) {
  const totalLessons = curriculum.reduce((acc, mod) => acc + mod.lessons.length, 0);
  const progress = (completedLessons.length / totalLessons) * 100;

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          Welcome to <span className="text-red-600">Briech UAS</span> Academy
        </h1>
        <p className="text-xl text-zinc-400 max-w-2xl">
          Master the operation, maintenance, and tactical deployment of Africa's premier unmanned aerial systems.
        </p>
      </div>

      {/* Progress Overview */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Course Progress</h2>
          <div className="flex items-center gap-4">
            <span className="text-zinc-400 font-mono">{Math.round(progress)}% Complete</span>
            {completedLessons.length > 0 && (
              <button
                onClick={onResetProgress}
                className="flex items-center gap-2 text-xs text-red-500 hover:text-red-400 transition-colors"
                title="Reset all progress"
              >
                <RotateCcw size={14} />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
        <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-red-600"
          />
        </div>
        <div className="mt-4 flex gap-6 text-sm text-zinc-500">
          <div className="flex items-center gap-2">
            <CheckCircle size={16} className="text-emerald-500" />
            <span>{completedLessons.length} Lessons Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} />
            <span>~2 Hours Remaining</span>
          </div>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {curriculum.map((module, index) => {
          const moduleLessons = module.lessons.map(l => l.id);
          const completedCount = moduleLessons.filter(id => completedLessons.includes(id)).length;
          const isCompleted = completedCount === moduleLessons.length;

          return (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onSelectModule(module.id)}
              className="group relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 hover:bg-zinc-800/50 transition-all cursor-pointer overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <module.icon size={120} />
              </div>

              <div className="relative z-10 space-y-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  isCompleted ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-600/20 text-red-500'
                }`}>
                  <module.icon size={24} />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-red-500 transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-zinc-400 text-sm line-clamp-2">
                    {module.description}
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-zinc-800/50">
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                    {module.lessons.length} Lessons • {module.quiz ? '1 Quiz' : 'No Quiz'}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors">
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

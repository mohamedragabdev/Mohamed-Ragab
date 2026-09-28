import React from 'react';
import { Server, Database, ShieldCheck, Cpu, Wrench, Code, Layers, CheckCircle2, Boxes } from 'lucide-react';
import { skillsData } from '../../data/portfolioData';

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Languages':
      return <Code className="w-4 h-4 text-amber-500" />;
    case 'Backend':
      return <Server className="w-4 h-4 text-sky-500" />;
    case 'Laravel Ecosystem':
      return <Layers className="w-4 h-4 text-rose-500" />;
    case 'Authentication & Authorization':
      return <ShieldCheck className="w-4 h-4 text-indigo-500" />;
    case 'Databases':
      return <Database className="w-4 h-4 text-emerald-500" />;
    case 'Testing':
      return <CheckCircle2 className="w-4 h-4 text-teal-500" />;
    case 'DevOps & Infrastructure':
      return <Boxes className="w-4 h-4 text-blue-500" />;
    case 'Engineering':
      return <Cpu className="w-4 h-4 text-violet-500" />;
    case 'Tools':
    default:
      return <Wrench className="w-4 h-4 text-slate-500" />;
  }
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
            <span>02 // Stack &amp; Tools</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Technical Skills
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Core technical proficiencies and engineering tools across backend service architectures, relational databases, testing suites, and containerized workflows.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((categoryGroup, index) => {
            const isPriority = index < 3; // Highlight Backend, Laravel Ecosystem, etc.
            return (
              <div
                key={categoryGroup.category}
                className={`p-6 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                  isPriority
                    ? 'bg-white dark:bg-bg-dark-card border-slate-300/90 dark:border-slate-700 shadow-sm'
                    : 'bg-white/70 dark:bg-bg-dark-card/60 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/80">
                      {getCategoryIcon(categoryGroup.category)}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                        {categoryGroup.category}
                        {isPriority && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800">
                            Core
                          </span>
                        )}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                    {categoryGroup.description}
                  </p>
                </div>

                {/* Skill Chips with Micro-Interactions */}
                <div className="flex flex-wrap gap-2">
                  {categoryGroup.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-slate-100/90 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/80 hover:border-brand-400 dark:hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 hover:scale-[1.02] transition-all duration-150 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

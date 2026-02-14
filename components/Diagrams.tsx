
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Activity, Cpu, BarChart2, TrendingUp } from 'lucide-react';

// --- BRAND HEALTH DIAGRAM (Engagement Ecosystem) ---
export const SurfaceCodeDiagram: React.FC = () => {
  const [activeChannels, setActiveChannels] = useState<number[]>([]);
  
  const adjacency: Record<number, number[]> = {
    0: [0, 1],
    1: [0, 2],
    2: [1, 3],
    3: [2, 3],
    4: [0, 1, 2, 3],
  };

  const toggleChannel = (id: number) => {
    setActiveChannels(prev => prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]);
  };

  const activeKPIs = [0, 1, 2, 3].filter(kpiId => {
    let activityCount = 0;
    Object.entries(adjacency).forEach(([chanId, kpis]) => {
        if (activeChannels.includes(parseInt(chanId)) && kpis.includes(kpiId)) {
            activityCount++;
        }
    });
    return activityCount > 0;
  });

  return (
    <div className="flex flex-col items-center p-8 bg-white rounded-xl shadow-sm border border-stone-200 my-8">
      <h3 className="font-serif text-xl mb-4 text-stone-800">Interactive: Engagement Ecosystem</h3>
      <p className="text-sm text-stone-500 mb-6 text-center max-w-md">
        Click the engagement pillars to explore how content, community, and live experiences work together to build participation, recall, and sustainable growth.
      </p>
      
      <div className="relative w-64 h-64 bg-[#F5F4F0] rounded-lg border border-stone-200 p-4 flex flex-wrap justify-between content-between relative">
         <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-20">
            <div className="w-2/3 h-2/3 border border-stone-400"></div>
            <div className="absolute w-full h-[1px] bg-stone-400"></div>
            <div className="absolute h-full w-[1px] bg-stone-400"></div>
         </div>

         {[
             {id: 0, x: '50%', y: '20%', type: 'ENGAGEMENT', color: 'bg-emerald-500'},
             {id: 1, x: '20%', y: '50%', type: 'AWARENESS', color: 'bg-indigo-500'},
             {id: 2, x: '80%', y: '50%', type: 'PARTICIPATION', color: 'bg-amber-500'},
             {id: 3, x: '50%', y: '80%', type: 'COMMUNITY', color: 'bg-rose-500'},
         ].map(kpi => (
             <motion.div
                key={`kpi-${kpi.id}`}
                className={`absolute w-12 h-12 -ml-6 -mt-6 flex items-center justify-center text-white text-[7px] leading-tight text-center px-1 font-bold rounded-full shadow-sm transition-all duration-300 ${activeKPIs.includes(kpi.id) ? kpi.color + ' opacity-100 scale-110 ring-4 ring-offset-2 ring-stone-200' : 'bg-stone-300 opacity-40'}`}
                style={{ left: kpi.x, top: kpi.y }}
             >
                 {kpi.type}
             </motion.div>
         ))}

         {[
             {id: 0, x: '20%', y: '20%', label: 'SOCIAL CONTENT'}, 
             {id: 1, x: '80%', y: '20%', label: 'STORYTELLING'},
             {id: 4, x: '50%', y: '50%', label: 'PPC'}, 
             {id: 2, x: '20%', y: '80%', label: 'EVENT EXPERIENCE'}, 
             {id: 3, x: '80%', y: '80%', label: 'BRAND RECALL'},
         ].map(chan => (
             <button
                key={`chan-${chan.id}`}
                onClick={() => toggleChannel(chan.id)}
                className={`absolute w-12 h-12 -ml-6 -mt-6 rounded-lg border-2 flex flex-col items-center justify-center transition-all duration-200 z-10 p-1 text-center leading-[1.1] ${activeChannels.includes(chan.id) ? 'bg-stone-800 border-stone-900 text-nobel-gold' : 'bg-white border-stone-300 hover:border-stone-500'}`}
                style={{ left: chan.x, top: chan.y }}
             >
                <div className="text-[6px] font-bold uppercase">{chan.label}</div>
                {activeChannels.includes(chan.id) && <TrendingUp size={10} className="mt-0.5" />}
             </button>
         ))}
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs font-mono text-stone-500">
          <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-emerald-500"></div> Active Growth</div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-indigo-500"></div> Audience Building</div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-stone-300"></div> Emerging Channels</div>
      </div>
    </div>
  );
};

// --- DATA PIPELINE DIAGRAM (formerly Transformer) ---
export const TransformerDecoderDiagram: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
        setStep(s => (s + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center p-8 bg-[#F5F4F0] rounded-xl border border-stone-200 my-8">
      <h3 className="font-serif text-xl mb-4 text-stone-900">Deepthi’s Engagement Process</h3>
      <p className="text-sm text-stone-600 mb-6 text-center max-w-md">
        Audience insights are translated into meaningful content, participation-driven campaigns, and measurable engagement.
      </p>

      <div className="relative w-full max-w-lg h-56 bg-white rounded-lg shadow-inner overflow-hidden mb-6 border border-stone-200 flex items-center justify-center gap-8 p-4">
        
        <div className="flex flex-col items-center gap-2">
            <div className={`w-16 h-16 rounded-lg border-2 flex flex-col items-center justify-center transition-colors duration-500 ${step === 0 ? 'border-nobel-gold bg-nobel-gold/10' : 'border-stone-200 bg-stone-50'}`}>
                <div className="grid grid-cols-3 gap-1">
                    {[...Array(9)].map((_, i) => <div key={i} className={`w-2 h-2 rounded-full ${Math.random() > 0.5 ? 'bg-stone-800' : 'bg-stone-300'}`}></div>)}
                </div>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500 text-center">AUDIENCE INSIGHTS</span>
        </div>

        <motion.div animate={{ opacity: step >= 1 ? 1 : 0.3, x: step >= 1 ? 0 : -5 }}>→</motion.div>

        <div className="flex flex-col items-center gap-2">
             <div className={`w-24 h-24 rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-colors duration-500 relative overflow-hidden ${step === 1 || step === 2 ? 'border-stone-800 bg-stone-900 text-white' : 'border-stone-200 bg-stone-50'}`}>
                <Activity size={24} className={step === 1 || step === 2 ? 'text-nobel-gold animate-pulse' : 'text-stone-300'} />
                {step === 1 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-full h-[1px] bg-nobel-gold absolute top-1/3 animate-ping"></div>
                        <div className="w-full h-[1px] bg-nobel-gold absolute top-2/3 animate-ping delay-75"></div>
                    </div>
                )}
             </div>
             <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500 text-center">CONTENT & CAMPAIGN DESIGN</span>
        </div>

        <motion.div animate={{ opacity: step >= 3 ? 1 : 0.3, x: step >= 3 ? 0 : -5 }}>→</motion.div>

        <div className="flex flex-col items-center gap-2">
            <div className={`w-16 h-16 rounded-lg border-2 flex flex-col items-center justify-center transition-colors duration-500 ${step === 3 ? 'border-emerald-500 bg-emerald-50' : 'border-stone-200 bg-stone-50'}`}>
                {step === 3 ? (
                    <TrendingUp className="text-emerald-600" />
                ) : (
                    <span className="text-2xl font-serif text-stone-300">...</span>
                )}
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500 text-center">ENGAGEMENT & RECALL</span>
        </div>

      </div>

      <div className="flex gap-2">
          {[0, 1, 2, 3].map(s => (
              <div key={s} className={`h-1 rounded-full transition-all duration-300 ${step === s ? 'w-8 bg-nobel-gold' : 'w-2 bg-stone-300'}`}></div>
          ))}
      </div>
    </div>
  );
};

// --- CAPABILITY & SKILL IMPACT DIAGRAM ---
export const PerformanceMetricDiagram: React.FC = () => {
    const [view, setView] = useState<'Marketing' | 'Technical' | 'Tools'>('Marketing');
    
    const marketingSkills = [
        "Content Strategy",
        "Social Media Campaigns",
        "Community Engagement",
        "Event Marketing",
        "Brand Communication",
        "Visual Storytelling"
    ];

    const technicalSkills = [
        "Python",
        "Web Development (HTML • CSS • JavaScript)",
        "SQL & DBMS",
        "C • Java",
        "UI/UX Fundamentals",
        "Excel • PowerPoint • Google Sheets",
        "Prompt Writing • GitHub",
        "Power BI Workshop"
    ];

    return (
        <div className="flex flex-col md:flex-row gap-8 items-stretch p-8 bg-stone-900 text-stone-100 rounded-xl my-8 border border-stone-800 shadow-lg">
            <div className="flex-1 min-w-[240px]">
                <h3 className="font-serif text-xl mb-2 text-nobel-gold">Capability & Skill Impact</h3>
                <p className="text-stone-400 text-sm mb-4 leading-relaxed">
                    A multidisciplinary skill set that blends creative marketing execution with technical expertise, enabling data-aware content, structured campaigns, and platform-focused digital experiences.
                </p>
                <div className="flex flex-wrap gap-2 mt-6">
                    <button 
                        onClick={() => setView('Marketing')} 
                        className={`px-3 py-1.5 rounded text-xs font-medium transition-all duration-200 border ${view === 'Marketing' ? 'bg-nobel-gold text-stone-900 border-nobel-gold' : 'bg-transparent text-stone-400 border-stone-700 hover:border-stone-500 hover:text-stone-200'}`}
                    >
                        Marketing Expertise
                    </button>
                    <button 
                        onClick={() => setView('Technical')} 
                        className={`px-3 py-1.5 rounded text-xs font-medium transition-all duration-200 border ${view === 'Technical' ? 'bg-nobel-gold text-stone-900 border-nobel-gold' : 'bg-transparent text-stone-400 border-stone-700 hover:border-stone-500 hover:text-stone-200'}`}
                    >
                        Technical Stack
                    </button>
                    <button 
                        onClick={() => setView('Tools')} 
                        className={`px-3 py-1.5 rounded text-xs font-medium transition-all duration-200 border ${view === 'Tools' ? 'bg-nobel-gold text-stone-900 border-nobel-gold' : 'bg-transparent text-stone-400 border-stone-700 hover:border-stone-500 hover:text-stone-200'}`}
                    >
                        Tools & Platforms
                    </button>
                </div>
            </div>
            
            <div className="relative flex-1 min-h-[380px] bg-stone-800/50 rounded-xl border border-stone-700/50 p-6 flex justify-around items-end gap-4">
                {/* Marketing Core Pillar */}
                <div className="flex-1 flex flex-col justify-end items-center h-full z-10">
                    <div className="flex-1 w-full flex flex-col items-center justify-end relative mb-3">
                        <div className="absolute -top-6 w-full text-center text-[10px] font-mono text-stone-400 font-bold uppercase tracking-tighter">Creative Strategy</div>
                        <motion.div 
                            className="w-full bg-stone-600 rounded-t-md p-4 overflow-hidden border-t-4 border-stone-500"
                            initial={{ height: 0 }}
                            animate={{ height: '100%' }}
                        >
                            <ul className="text-[10px] font-medium space-y-2 text-stone-100">
                                {marketingSkills.map((s, i) => (
                                    <li key={i} className="border-b border-stone-500/30 pb-1.5 flex items-center gap-1">
                                        <div className="w-1 h-1 bg-nobel-gold rounded-full shrink-0"></div>
                                        {s}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                    <div className="h-6 flex items-center text-[10px] font-bold text-stone-500 uppercase tracking-wider">MARKETING CORE</div>
                </div>

                {/* Technical Foundation Pillar */}
                <div className="flex-1 flex flex-col justify-end items-center h-full z-10">
                     <div className="flex-1 w-full flex flex-col items-center justify-end relative mb-3">
                        <div className="absolute -top-6 w-full text-center text-[10px] font-mono text-nobel-gold font-bold uppercase tracking-tighter">Technical Execution</div>
                        <motion.div 
                            className="w-full bg-nobel-gold rounded-t-md p-4 shadow-[0_0_20px_rgba(197,160,89,0.15)] overflow-hidden border-t-4 border-white/20"
                            initial={{ height: 0 }}
                            animate={{ height: '100%' }}
                            transition={{ delay: 0.1 }}
                        >
                             <ul className="text-[10px] font-bold space-y-1.5 text-stone-900">
                                {technicalSkills.map((s, i) => (
                                    <li key={i} className="border-b border-stone-900/10 pb-1.5 flex items-center gap-1">
                                        <div className="w-1 h-1 bg-stone-800 rounded-full shrink-0"></div>
                                        {s}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                     <div className="h-6 flex items-center text-[10px] font-bold text-nobel-gold uppercase tracking-wider text-center">TECHNICAL FOUNDATION</div>
                </div>
            </div>
        </div>
    )
}

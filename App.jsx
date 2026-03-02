import React, { useState, useEffect } from 'react';
import { Calendar, Timer, Milestone, PartyPopper, Users, ArrowRightLeft, Info, Heart } from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('milestone'); // 'milestone' or 'difference'
  const [birthDate, setBirthDate] = useState('');
  const [secondBirthDate, setSecondBirthDate] = useState('');
  const [stats, setStats] = useState(null);
  const [diffStats, setDiffStats] = useState(null);

  const TARGET_DAYS = 10000;

  const calculateMilestone = (dateString) => {
    if (!dateString) return;
    const birth = new Date(dateString);
    birth.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const msInDay = 24 * 60 * 60 * 1000;
    const milestoneDate = new Date(birth.getTime() + (TARGET_DAYS * msInDay));
    const diffMs = today.getTime() - birth.getTime();
    const daysLived = Math.floor(diffMs / msInDay);
    const daysRemaining = TARGET_DAYS - daysLived;
    const progress = Math.min(Math.max((daysLived / TARGET_DAYS) * 100, 0), 100);

    setStats({
      milestoneDate: milestoneDate.toLocaleDateString(undefined, { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
      }),
      daysLived,
      daysRemaining,
      progress,
      isPassed: daysLived >= TARGET_DAYS
    });
  };

  const calculateDifference = () => {
    if (!birthDate || !secondBirthDate) return;
    
    const d1 = new Date(birthDate);
    const d2 = new Date(secondBirthDate);
    d1.setHours(0, 0, 0, 0);
    d2.setHours(0, 0, 0, 0);

    const msInDay = 24 * 60 * 60 * 1000;
    const diffInMs = Math.abs(d1.getTime() - d2.getTime());
    const diffInDays = Math.floor(diffInMs / msInDay);
    
    // Human readable components
    const totalDays = diffInDays;
    const years = Math.floor(totalDays / 365.25);
    const remainingDaysAfterYears = Math.floor(totalDays % 365.25);

    setDiffStats({
      totalDays,
      years,
      remainingDaysAfterYears,
      older: d1 < d2 ? 'First person' : 'Second person'
    });
  };

  useEffect(() => {
    if (birthDate) calculateMilestone(birthDate);
    if (birthDate && secondBirthDate) calculateDifference();
  }, [birthDate, secondBirthDate]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="mb-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-600 rounded-2xl mb-4 text-white shadow-lg shadow-indigo-200">
            <Milestone size={32} />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-2">
            Life Metrics Lab
          </h1>
          <p className="text-slate-500 text-lg">
            Track your milestones and compare time between lives.
          </p>
        </header>

        {/* Tab Switcher */}
        <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-slate-100 mb-8 max-w-sm mx-auto">
          <button 
            onClick={() => setActiveTab('milestone')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold transition-all ${activeTab === 'milestone' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Timer size={18} /> 10k Quest
          </button>
          <button 
            onClick={() => setActiveTab('difference')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold transition-all ${activeTab === 'difference' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <ArrowRightLeft size={18} /> Age Gap
          </button>
        </div>

        {/* Main Interface */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 md:p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700 ml-1 uppercase tracking-wider">
                {activeTab === 'milestone' ? 'Your Birth Date' : 'Person 1 Birth Date'}
              </label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full h-14 bg-slate-50 border-none rounded-xl px-4 focus:ring-2 focus:ring-indigo-500 transition-all text-lg"
              />
            </div>

            {activeTab === 'difference' && (
              <div className="space-y-2 animate-in fade-in slide-in-from-right-4">
                <label className="block text-sm font-semibold text-slate-700 ml-1 uppercase tracking-wider">
                  Person 2 Birth Date
                </label>
                <input
                  type="date"
                  value={secondBirthDate}
                  onChange={(e) => setSecondBirthDate(e.target.value)}
                  className="w-full h-14 bg-slate-50 border-none rounded-xl px-4 focus:ring-2 focus:ring-indigo-500 transition-all text-lg"
                />
              </div>
            )}
          </div>
        </div>

        {/* Results: Milestone Mode */}
        {activeTab === 'milestone' && stats && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 overflow-hidden relative">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <h2 className="text-slate-500 font-medium uppercase tracking-wider text-xs mb-1">Current Progress</h2>
                  <p className="text-5xl font-black text-slate-900">{stats.progress.toFixed(1)}%</p>
                </div>
                <div className="text-right">
                  <span className="text-indigo-600 font-bold text-lg">{stats.daysLived.toLocaleString()}</span>
                  <span className="text-slate-400 font-medium"> / {TARGET_DAYS.toLocaleString()} days</span>
                </div>
              </div>
              <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden mb-2">
                <div 
                  className={`h-full transition-all duration-1000 ease-out rounded-full ${stats.isPassed ? 'bg-emerald-500' : 'bg-indigo-600'}`}
                  style={{ width: `${stats.progress}%` }}
                />
              </div>
              <div className="flex justify-between text-xs font-semibold text-slate-400 uppercase">
                <span>Arrival</span>
                <span>10,000 Days Milestone</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 flex items-start gap-4">
                <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl"><Calendar size={24} /></div>
                <div>
                  <h3 className="text-slate-500 text-sm font-medium mb-1">Target Date</h3>
                  <p className="text-lg font-bold leading-tight">{stats.milestoneDate}</p>
                </div>
              </div>
              <div className={`rounded-3xl shadow-sm border p-6 flex items-start gap-4 ${stats.isPassed ? 'bg-emerald-50 border-emerald-100' : 'bg-indigo-50 border-indigo-100'}`}>
                <div className={`p-3 rounded-2xl ${stats.isPassed ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white'}`}>
                  {stats.isPassed ? <PartyPopper size={24} /> : <Timer size={24} />}
                </div>
                <div>
                  <h3 className={`text-sm font-medium mb-1 ${stats.isPassed ? 'text-emerald-700' : 'text-indigo-700'}`}>
                    {stats.isPassed ? 'Goal Achieved' : 'Days to Go'}
                  </h3>
                  <p className={`text-lg font-bold ${stats.isPassed ? 'text-emerald-900' : 'text-indigo-900'}`}>
                    {stats.isPassed ? `${Math.abs(stats.daysRemaining).toLocaleString()} days ago` : `${stats.daysRemaining.toLocaleString()} days left`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results: Difference Mode */}
        {activeTab === 'difference' && diffStats && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 text-center relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-5">
                 <Heart size={120} className="text-rose-500" />
               </div>
               <h2 className="text-slate-500 font-medium uppercase tracking-wider text-xs mb-2">Age Gap Calculation</h2>
               <div className="flex items-center justify-center gap-4 mb-4">
                 <div className="h-px w-12 bg-slate-200" />
                 <p className="text-6xl font-black text-slate-900">{diffStats.totalDays.toLocaleString()}</p>
                 <div className="h-px w-12 bg-slate-200" />
               </div>
               <p className="text-xl font-bold text-indigo-600 mb-6">Days Difference</p>
               
               <div className="inline-flex items-center gap-3 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100">
                 <Users size={20} className="text-slate-400" />
                 <span className="text-slate-700 font-medium">
                   Equivalent to <strong className="text-slate-900">{diffStats.years} years</strong> and <strong className="text-slate-900">{diffStats.remainingDaysAfterYears} days</strong>
                 </span>
               </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-3xl p-6 flex items-start gap-4">
              <div className="p-3 bg-blue-500 text-white rounded-2xl">
                <Info size={24} />
              </div>
              <div>
                <h3 className="text-blue-800 font-bold mb-1">Perspective</h3>
                <p className="text-blue-700 leading-relaxed">
                  The {diffStats.older.toLowerCase()} is older. In those {diffStats.totalDays.toLocaleString()} days, 
                  the Earth traveled approximately {(diffStats.totalDays * 2.5).toLocaleString()} million kilometers 
                  around the Sun before the second person was born.
                </p>
              </div>
            </div>
          </div>
        )}

        {!birthDate && (
          <div className="text-center py-20 bg-slate-100/50 rounded-3xl border-2 border-dashed border-slate-200">
            <p className="text-slate-400 font-medium">Please enter the birth date(s) to calculate stats.</p>
          </div>
        )}

        {activeTab === 'difference' && birthDate && !secondBirthDate && (
          <div className="text-center py-20 bg-slate-100/50 rounded-3xl border-2 border-dashed border-slate-200 animate-pulse">
            <p className="text-slate-400 font-medium">Waiting for the second birth date...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
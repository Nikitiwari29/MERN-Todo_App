import React from 'react';

const Progressbar = ({ completed, total }) => {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  return (
    <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-xl relative overflow-hidden h-full flex flex-col justify-center transform transition-transform hover:scale-[1.02] duration-300">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white opacity-10"></div>
      <div className="absolute bottom-0 right-10 -mb-10 w-24 h-24 rounded-full bg-white opacity-10"></div>
      
      <div className="relative z-10">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-medium opacity-90">Daily Progress</h3>
          <div className="p-2 bg-white/20 rounded-full backdrop-blur-sm">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          </div>
        </div>
        
        <div className="mt-4 flex items-end justify-between">
          <div>
            <span className="text-5xl font-bold tracking-tight">{percentage}%</span>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium opacity-90">{completed} of {total}</p>
            <p className="text-xs opacity-75">Tasks completed</p>
          </div>
        </div>
        
        {/* Progress Bar Track */}
        <div className="mt-6 h-2.5 w-full bg-black/20 rounded-full overflow-hidden backdrop-blur-sm">
          <div 
            className="h-full bg-white rounded-full transition-all duration-1000 ease-out relative" 
            style={{ width: `${percentage}%` }}
          >
            <div className="absolute inset-0 bg-white/50 w-full h-full animate-pulse rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progressbar;

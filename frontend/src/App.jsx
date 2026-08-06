import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-700 text-center max-w-md">
        <h1 className="text-3xl font-extrabold text-blue-400 mb-2 tracking-tight">
          Alpha Marketplace
        </h1>
        <p className="text-slate-400 mb-6 text-sm">
          Frontend layout engine initialized successfully with Tailwind CSS.
        </p>
        <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-full text-xs font-semibold border border-emerald-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Ready for API Integration
        </div>
      </div>
    </div>
  );
}

export default App;

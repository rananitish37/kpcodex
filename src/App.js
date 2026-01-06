import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import SyllabusContent from './components/SyllabusContent';

function App() {
  const [activeModule, setActiveModule] = useState('front-end01-week1');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-900 text-white overflow-hidden">
      <div className="flex h-screen">
        <Sidebar activeModule={activeModule} onSelectModule={setActiveModule} />
      
        <div className="flex-1 p-8 overflow-y-auto">
          <SyllabusContent activeModule={activeModule} />
        </div>
      </div>
      <div className="absolute bottom-4 left-4 text-emerald-400 text-sm font-mono">
        #kpcodex
      </div>
    </div>
  );
}

export default App;

import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import SyllabusContent from './components/SyllabusContent';
// Import MUI Icons and Components
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { IconButton } from '@mui/material';

function App() {
  const [activeModule, setActiveModule] = useState('front-end01-week1');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-900 text-white relative">
      
      {/* Mobile Toggle Button using MUI */}
      <div className="lg:hidden fixed top-4 right-4 z-50">
        <IconButton 
          onClick={toggleSidebar}
          sx={{ 
            backgroundColor: '#10b981', // emerald-500
            color: 'white',
            '&:hover': { backgroundColor: '#059669' } // emerald-600
          }}
        >
          {isSidebarOpen ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </div>

      <div className="flex h-screen overflow-hidden">
        {/* Sidebar Logic */}
        <div className={`
          fixed inset-y-0 left-0 z-40 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <Sidebar 
            activeModule={activeModule} 
            onSelectModule={(id) => {
              setActiveModule(id);
              setIsSidebarOpen(false);
            }} 
          />
        </div>
        
        {isSidebarOpen && (
          <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={toggleSidebar} />
        )}

        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
          <SyllabusContent activeModule={activeModule} />
        </div>
      </div>
    </div>
  );
}

export default App;
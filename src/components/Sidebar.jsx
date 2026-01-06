  const Sidebar = ({ activeModule, onSelectModule }) => {
    const syllabusStructure = {
      'front-end01': {
        title: 'Front-end01 (HTML/CSS)',
        weeks: ['Week1', 'Week2', 'Week3', 'Week4']
      },
      'front-end02': {
        title: 'Front-end02 (JavaScript)',
        weeks: ['Week1', 'Week2', 'Week3', 'Week4']
      },
      'front-end03': {
        title: 'Front-end03 (ReactJS)',
        weeks: ['Week1', 'Week2', 'Week3', 'Week4']
      },
      'back-end01': {
        title: 'Back-end01 (Spring Boot)',
        weeks: ['Week1', 'Week2', 'Week3', 'Week4']
      }
    };
  
    return (
            <div className="w-80 h-screen bg-slate-900/80 backdrop-blur-xl border-r border-slate-800 p-8 flex flex-col">
              <div className="mb-12 flex-shrink-0">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                  KpCodex
                </h1>
                <h2 className="text-xl text-emerald-400 font-mono">Mentorship Syllabus</h2>
              </div>
              <nav className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                {Object.entries(syllabusStructure).map(([categoryId, category]) => (
                  <div key={categoryId}>
                    <div className="mb-4 p-3 bg-slate-800/50 rounded-xl border border-slate-700">
                      <h3 className="font-bold text-emerald-300 text-sm uppercase tracking-wider">
                        {category.title}
                      </h3>
                    </div>
        
                    <div className="space-y-2 mb-8">
                      {category.weeks.map((week, index) => {
                        const moduleId = `${categoryId}-${week.toLowerCase().replace(' ', '')}`;
                        return (
                          <button
                            key={moduleId}
                            onClick={() => onSelectModule(moduleId)}
                            className={`w-full text-left p-3 pl-6 rounded-xl transition-all duration-300 group border-l-4 hover:shadow-md ${
                              activeModule === moduleId
                                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-lg shadow-emerald-500/25 font-semibold'
                                : 'bg-slate-800/30 border-transparent text-slate-400 hover:bg-slate-700 hover:text-slate-200 hover:border-slate-600'
                            }`}
                          >
                            <span className="block text-sm font-mono">{week}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </nav>
              <div className="pt-8 mt-4 border-t border-slate-800 text-center flex-shrink-0">
                <p className="text-xs text-slate-500">16+ Weeks Complete</p>
              </div>
            </div>
          );
          
        }
  
  export default Sidebar;
  
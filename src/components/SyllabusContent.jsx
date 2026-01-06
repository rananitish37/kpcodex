const SyllabusContent = ({ activeModule }) => {
    const syllabusData = {
        'front-end01-week1': {
          category: 'HTML5 Fundamentals',
          week: 'Week 1',
          description: 'HTML (HyperText Markup Language) is the standard markup language for documents designed to be displayed in a web browser. It defines the structure and meaning of web content using "tags".',
          breakdown: [
            { 
              day: 'Introduction to HTML', 
              tasks: [
                'Definition: HTML is the skeleton of a webpage. It uses elements to wrap content like text, images, and links.', 
                'How it works: The browser reads the HTML file and renders it into a visual webpage.',
                'Core Structure: Understanding <!DOCTYPE html>, <html>, <head>, and <body> tags.'
              ] 
            },
            { day: 'Semantic Elements', tasks: ['Using <header>, <main>, <footer>, and <article> for accessibility.', 'Why it matters: Better SEO and screen reader support.'] },
            { day: 'Text & Lists', tasks: ['Headings (h1-h6), Paragraphs, and Span vs Div.', 'Ordered and Unordered lists.'] },
            { day: 'Media & Links', tasks: ['The <a> tag and attributes (href, target).', 'Embedding images with <img> and alt text.'] },
            { day: 'Forms & Inputs', tasks: ['Creating user inputs with <form>, <input>, <label>, and <button>.'] }
          ],
          project: {
            name: 'The "About Me" Resume',
            desc: 'Build a purely structural personal resume page using every semantic HTML tag learned this week. No CSS allowed yet!',
            demo: '#', code: '#'
          },
          resources: [
            { name: 'MDN: Introduction to HTML', url: '#' },
            { name: 'W3Schools HTML Tutorial', url: '#' }
          ]
        },
      
        'front-end01-week2': {
          category: 'CSS Styling Basics',
          week: 'Week 2',
          description: 'CSS (Cascading Style Sheets) is used to style and layout web pages — for example, to alter the font, color, size, and spacing of your content.',
          breakdown: [
            { 
              day: 'CSS Core Concepts', 
              tasks: [
                'Definition: CSS describes how HTML elements are to be displayed on screen.', 
                'How it works: Selectors target HTML tags, and declarations (properties/values) apply the styles.',
                'Three ways to add CSS: Inline, Internal, and External stylesheets.'
              ] 
            },
            { day: 'The Box Model', tasks: ['Visualizing Content, Padding, Border, and Margin.', 'Box-sizing: border-box logic.'] },
            { day: 'Colors & Backgrounds', tasks: ['Hex, RGB, and HSL color systems.', 'Background images and gradients.'] },
            { day: 'Typography', tasks: ['Font-family, font-size, line-height, and importing Google Fonts.'] },
            { day: 'Selectors & Specificity', tasks: ['Class vs ID selectors.', 'Understanding the "Cascade" (which style wins?).'] }
          ],
          project: {
            name: 'Styled Landing Page',
            desc: 'Take your HTML resume from Week 1 and transform it into a professional-looking landing page using external CSS.',
            demo: '#', code: '#'
          },
          resources: [
            { name: 'CSS Tricks: The Box Model', url: '#' },
            { name: 'Interactive CSS Grid Guide', url: '#' }
          ]
        },
      
        'front-end01-week3': {
          category: 'Advanced Layouts',
          week: 'Week 3',
          description: 'Mastering modern layout techniques like Flexbox and CSS Grid to create complex, responsive web designs.',
          breakdown: [
            { day: 'Flexbox Deep Dive', tasks: ['Parent properties: justify-content, align-items, flex-direction.', 'Child properties: flex-grow, flex-shrink.'] },
            { day: 'CSS Grid Basics', tasks: ['Defining grid-template-columns and rows.', 'Grid-gap and fractional units (fr).'] },
            { day: 'Responsive Design', tasks: ['Media Queries: Making websites look good on mobile, tablet, and desktop.', 'Mobile-first workflow.'] },
            { day: 'CSS Variables', tasks: ['Creating a design system with --main-color: #hex.'] },
            { day: 'Transitions & Hover', tasks: ['Adding smooth animations to buttons and links.'] }
          ],
          project: {
            name: 'Multi-column Dashboard',
            desc: 'Build a complex admin dashboard layout that responds to different screen sizes using a mix of Flex and Grid.',
            demo: '#', code: '#'
          },
          resources: [
            { name: 'Flexbox Froggy Game', url: '#' },
            { name: 'Grid Garden Game', url: '#' }
          ]
        },
      
        'front-end01-week4': {
          category: 'Capstone Project',
          week: 'Week 4',
          description: 'Combining all HTML structure, CSS styling, and Responsive Design skills to build a production-ready project.',
          breakdown: [
            { day: 'Planning the Build', tasks: ['Wireframing your project.', 'Setting up the file structure and global CSS variables.'] },
            { day: 'Component Development', tasks: ['Building a responsive navigation bar.', 'Creating reusable card components.'] },
            { day: 'Content Integration', tasks: ['Writing clean, semantic HTML for all sections.'] },
            { day: 'Refining & Polishing', tasks: ['Adding micro-interactions and animations.', 'Checking browser compatibility.'] },
            { day: 'Deployment Basics', tasks: ['Hosting your site on GitHub Pages or Vercel.'] }
          ],
          project: {
            name: 'Premium Portfolio Website',
            desc: 'Final Project: A full-page, multi-section personal portfolio including a Home, About, Projects, and Contact section.',
            demo: '#', code: '#'
          },
          resources: [
            { name: 'Web Dev Checklist', url: '#' },
            { name: 'Frontend Mentor Challenges', url: '#' }
          ]
        }
      };
  
    // Fallback to avoid errors if a key doesn't exist
    const week = syllabusData[activeModule] || syllabusData['front-end01-week1'];
  
    return (
      <div className="max-w-4xl animate-in fade-in duration-500">
        {/* Hero Header */}
        <div className="bg-slate-900/50 backdrop-blur-xl rounded-3xl p-12 border border-slate-800 mb-12">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-3 h-12 bg-gradient-to-b from-emerald-400 to-emerald-600 rounded-full"></div>
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {week.category}
              </h1>
              <p className="text-2xl text-emerald-400 font-mono mt-2">{week.week}</p>
            </div>
          </div>
          <p className="text-xl text-slate-400 leading-relaxed max-w-3xl">
            {week.description}
          </p>
        </div>
  
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center space-x-3">
              <span>📅</span>
              <span>Weekly Breakdown</span>
            </h3>
            <div className="space-y-4">
              {week.breakdown.map((item, i) => (
                <div key={i} className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700 hover:border-cyan-500 transition-all">
                  <h4 className="font-bold text-emerald-400 mb-3 flex items-center space-x-2">
                    <span className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</span>
                    {item.day}
                  </h4>
                  <ul className="space-y-2 text-slate-300">
                    {item.tasks.map((task, j) => (
                      <li key={j}>• {task}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-6 flex items-center space-x-3">
                <span>💻</span>
                <span>Project</span>
              </h3>
              <div className="p-8 bg-gradient-to-br from-purple-500/10 to-slate-800/50 rounded-3xl border-2 border-purple-500/30">
                <h4 className="text-xl font-bold text-purple-300 mb-4">{week.project.name}</h4>
                <p className="text-slate-400 mb-6">{week.project.desc}</p>
                <div className="flex space-x-3">
                  <a href={week.project.demo} className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm font-mono hover:bg-purple-500/40">Live Demo</a>
                  <a href={week.project.code} className="px-4 py-2 bg-slate-700 text-slate-300 rounded-full text-sm font-mono hover:bg-slate-600">Code</a>
                </div>
              </div>
            </div>
  
            <div>
              <h3 className="text-2xl font-bold text-emerald-400 mb-6 flex items-center space-x-3">
                <span>🔗</span>
                <span>Resources</span>
              </h3>
              <div className="space-y-3">
                {week.resources.map((res, i) => (
                  <a key={i} href={res.url} target="_blank" rel="noreferrer" className="block p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl hover:bg-emerald-500/20 text-emerald-300">
                    {res.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  export default SyllabusContent;
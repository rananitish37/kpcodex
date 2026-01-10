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
          ],
          project: {
            name: 'The "About Me" Resume',
            desc: 'Build a purely structural personal resume page using every semantic HTML tag learned this week. No CSS allowed yet!',
            demo: '#', code: '#'
          },
          resources: [
            { name: 'Technical Thapa', url: 'https://youtu.be/5ccq_nLHneE?si=2Cgh4YNJ5M_NFiHj' },
            { name: 'W3Schools HTML Tutorial', url: 'https://www.w3schools.com/html/default.asp' }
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
        },

        'front-end02-week1': {
          category: 'Javascript Fundamentals',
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
          ],
          project: {
            name: 'The "About Me" Resume',
            desc: 'Build a purely structural personal resume page using every semantic HTML tag learned this week. No CSS allowed yet!',
            demo: '#', code: '#'
          },
          resources: [
            { name: 'Technical Thapa', url: 'https://youtu.be/5ccq_nLHneE?si=2Cgh4YNJ5M_NFiHj' },
            { name: 'W3Schools HTML Tutorial', url: 'https://www.w3schools.com/html/default.asp' }
          ]
        },
      
        'front-end02-week2': {
          category: 'Javascript in dept',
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
      
        'front-end02-week3': {
          category: 'Advanced Javascript',
          week: 'Week 3',
          description: 'Mastering modern layout techniques like Flexbox and CSS Grid to create complex, responsive web designs.',
          breakdown: [
            { day: 'Flexbox Deep Dive', tasks: ['Parent properties: justify-content, align-items, flex-direction.', 'Child properties: flex-grow, flex-shrink.'] },
            { day: 'CSS Grid Basics', tasks: ['Defining grid-template-columns and rows.', 'Grid-gap and fractional units (fr).'] },
            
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

        'front-end02-week4': {
          category: 'Capstone Project',
          week: 'Week 4',
          description: 'Combining all HTML structure, CSS styling, and Responsive Design skills to build a production-ready project.',
          breakdown: [
            { day: 'Planning the Build', tasks: ['Wireframing your project.', 'Setting up the file structure and global CSS variables.'] },
            { day: 'Component Development', tasks: ['Building a responsive navigation bar.', 'Creating reusable card components.'] },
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
        },

        'front-end03-week1': {
          category: 'Comming soon',
          week: '',
            description: '',
            breakdown: [
              { day: '', tasks: [''] },
              { day: '', tasks: [''] },
            ],
            project: {
              name: '',
              desc: '',
              demo: '#', code: '#'
            },
            resources: [
              { name: '', url: '#' },
              { name: '', url: '#' }
            ]
          // week: 'Week 1',
          // description: 'HTML (HyperText Markup Language) is the standard markup language for documents designed to be displayed in a web browser. It defines the structure and meaning of web content using "tags".',
          // breakdown: [
          //   { 
          //     day: 'Introduction to HTML', 
          //     tasks: [
          //       'Definition: HTML is the skeleton of a webpage. It uses elements to wrap content like text, images, and links.', 
          //       'How it works: The browser reads the HTML file and renders it into a visual webpage.',
          //       'Core Structure: Understanding <!DOCTYPE html>, <html>, <head>, and <body> tags.'
          //     ] 
          //   },
          // ],
          // project: {
          //   name: 'The "About Me" Resume',
          //   desc: 'Build a purely structural personal resume page using every semantic HTML tag learned this week. No CSS allowed yet!',
          //   demo: '#', code: '#'
          // },
          // resources: [
          //   { name: 'Technical Thapa', url: 'https://youtu.be/5ccq_nLHneE?si=2Cgh4YNJ5M_NFiHj' },
          //   { name: 'W3Schools HTML Tutorial', url: 'https://www.w3schools.com/html/default.asp' }
          // ]
        },
      
        'front-end03-week2': {
          category: 'Comming soon',
          week: '',
            description: '',
            breakdown: [
              { day: '', tasks: [''] },
              { day: '', tasks: [''] },
            ],
            project: {
              name: '',
              desc: '',
              demo: '#', code: '#'
            },
            resources: [
              { name: '', url: '#' },
              { name: '', url: '#' }
            ]
          // week: 'Week 2',
          // description: 'CSS (Cascading Style Sheets) is used to style and layout web pages — for example, to alter the font, color, size, and spacing of your content.',
          // breakdown: [
          //   { 
          //     day: 'CSS Core Concepts', 
          //     tasks: [
          //       'Definition: CSS describes how HTML elements are to be displayed on screen.', 
          //       'How it works: Selectors target HTML tags, and declarations (properties/values) apply the styles.',
          //       'Three ways to add CSS: Inline, Internal, and External stylesheets.'
          //     ] 
          //   },
          // ],
          // project: {
          //   name: 'Styled Landing Page',
          //   desc: 'Take your HTML resume from Week 1 and transform it into a professional-looking landing page using external CSS.',
          //   demo: '#', code: '#'
          // },
          // resources: [
          //   { name: 'CSS Tricks: The Box Model', url: '#' },
          //   { name: 'Interactive CSS Grid Guide', url: '#' }
          // ]
        },
      
        'front-end03-week3': {
          category: 'Comming soon',
          week: '',
            description: '',
            breakdown: [
              { day: '', tasks: [''] },
              { day: '', tasks: [''] },
            ],
            project: {
              name: '',
              desc: '',
              demo: '#', code: '#'
            },
            resources: [
              { name: '', url: '#' },
              { name: '', url: '#' }
            ]
          // week: 'Week 3',
          // description: 'Mastering modern layout techniques like Flexbox and CSS Grid to create complex, responsive web designs.',
          // breakdown: [
          //   { day: 'Flexbox Deep Dive', tasks: ['Parent properties: justify-content, align-items, flex-direction.', 'Child properties: flex-grow, flex-shrink.'] },
          //   { day: 'CSS Grid Basics', tasks: ['Defining grid-template-columns and rows.', 'Grid-gap and fractional units (fr).'] },
            
          // ],
          // project: {
          //   name: 'Multi-column Dashboard',
          //   desc: 'Build a complex admin dashboard layout that responds to different screen sizes using a mix of Flex and Grid.',
          //   demo: '#', code: '#'
          // },
          // resources: [
          //   { name: 'Flexbox Froggy Game', url: '#' },
          //   { name: 'Grid Garden Game', url: '#' }
          // ]
        },

        'front-end03-week4': {
          category: 'Comming soon',
          week: '',
            description: '',
            breakdown: [
              { day: '', tasks: [''] },
              { day: '', tasks: [''] },
            ],
            project: {
              name: '',
              desc: '',
              demo: '#', code: '#'
            },
            resources: [
              { name: '', url: '#' },
              { name: '', url: '#' }
            ]
        //   week: 'Week 4',
        //   description: 'Combining all HTML structure, CSS styling, and Responsive Design skills to build a production-ready project.',
        //   breakdown: [
        //     { day: 'Planning the Build', tasks: ['Wireframing your project.', 'Setting up the file structure and global CSS variables.'] },
        //     { day: 'Component Development', tasks: ['Building a responsive navigation bar.', 'Creating reusable card components.'] },
        //   ],
        //   project: {
        //     name: 'Premium Portfolio Website',
        //     desc: 'Final Project: A full-page, multi-section personal portfolio including a Home, About, Projects, and Contact section.',
        //     demo: '#', code: '#'
        //   },
        //   resources: [
        //     { name: 'Web Dev Checklist', url: '#' },
        //     { name: 'Frontend Mentor Challenges', url: '#' }
        //   ]
        },

        'back-end01-week1': {
          category: 'Comming soon',
          week: '',
            description: '',
            breakdown: [
              { day: '', tasks: [''] },
              { day: '', tasks: [''] },
            ],
            project: {
              name: '',
              desc: '',
              demo: '#', code: '#'
            },
            resources: [
              { name: '', url: '#' },
              { name: '', url: '#' }
            ]
          // week: 'Week 1',
          // description: 'HTML (HyperText Markup Language) is the standard markup language for documents designed to be displayed in a web browser. It defines the structure and meaning of web content using "tags".',
          // breakdown: [
          //   { 
          //     day: 'Introduction to HTML', 
          //     tasks: [
          //       'Definition: HTML is the skeleton of a webpage. It uses elements to wrap content like text, images, and links.', 
          //       'How it works: The browser reads the HTML file and renders it into a visual webpage.',
          //       'Core Structure: Understanding <!DOCTYPE html>, <html>, <head>, and <body> tags.'
          //     ] 
          //   },
          // ],
          // project: {
          //   name: 'The "About Me" Resume',
          //   desc: 'Build a purely structural personal resume page using every semantic HTML tag learned this week. No CSS allowed yet!',
          //   demo: '#', code: '#'
          // },
          // resources: [
          //   { name: 'Technical Thapa', url: 'https://youtu.be/5ccq_nLHneE?si=2Cgh4YNJ5M_NFiHj' },
          //   { name: 'W3Schools HTML Tutorial', url: 'https://www.w3schools.com/html/default.asp' }
          // ]
        },
      
        'back-end01-week2': {
          category: 'Comming soon',
          week: '',
            description: '',
            breakdown: [
              { day: '', tasks: [''] },
              { day: '', tasks: [''] },
            ],
            project: {
              name: '',
              desc: '',
              demo: '#', code: '#'
            },
            resources: [
              { name: '', url: '#' },
              { name: '', url: '#' }
            ]
          // week: 'Week 2',
          // description: 'CSS (Cascading Style Sheets) is used to style and layout web pages — for example, to alter the font, color, size, and spacing of your content.',
          // breakdown: [
          //   { 
          //     day: 'CSS Core Concepts', 
          //     tasks: [
          //       'Definition: CSS describes how HTML elements are to be displayed on screen.', 
          //       'How it works: Selectors target HTML tags, and declarations (properties/values) apply the styles.',
          //       'Three ways to add CSS: Inline, Internal, and External stylesheets.'
          //     ] 
          //   },
          // ],
          // project: {
          //   name: 'Styled Landing Page',
          //   desc: 'Take your HTML resume from Week 1 and transform it into a professional-looking landing page using external CSS.',
          //   demo: '#', code: '#'
          // },
          // resources: [
          //   { name: 'CSS Tricks: The Box Model', url: '#' },
          //   { name: 'Interactive CSS Grid Guide', url: '#' }
          // ]
        },
      
        'back-end01-week3': {
          category: 'Comming soon',
          week: '',
            description: '',
            breakdown: [
              { day: '', tasks: [''] },
              { day: '', tasks: [''] },
            ],
            project: {
              name: '',
              desc: '',
              demo: '#', code: '#'
            },
            resources: [
              { name: '', url: '#' },
              { name: '', url: '#' }
            ]
          // week: 'Week 3',
          // description: 'Mastering modern layout techniques like Flexbox and CSS Grid to create complex, responsive web designs.',
          // breakdown: [
          //   { day: 'Flexbox Deep Dive', tasks: ['Parent properties: justify-content, align-items, flex-direction.', 'Child properties: flex-grow, flex-shrink.'] },
          //   { day: 'CSS Grid Basics', tasks: ['Defining grid-template-columns and rows.', 'Grid-gap and fractional units (fr).'] },
            
          // ],
          // project: {
          //   name: 'Multi-column Dashboard',
          //   desc: 'Build a complex admin dashboard layout that responds to different screen sizes using a mix of Flex and Grid.',
          //   demo: '#', code: '#'
          // },
          // resources: [
          //   { name: 'Flexbox Froggy Game', url: '#' },
          //   { name: 'Grid Garden Game', url: '#' }
          // ]
        },

        'back-end01-week4': {
          category: 'Comming soon',
          week: '',
            description: '',
            breakdown: [
              { day: '', tasks: [''] },
              { day: '', tasks: [''] },
            ],
            project: {
              name: '',
              desc: '',
              demo: '#', code: '#'
            },
            resources: [
              { name: '', url: '#' },
              { name: '', url: '#' }
            ]
        //   week: 'Week 4',
        //   description: 'Combining all HTML structure, CSS styling, and Responsive Design skills to build a production-ready project.',
        //   breakdown: [
        //     { day: 'Planning the Build', tasks: ['Wireframing your project.', 'Setting up the file structure and global CSS variables.'] },
        //     { day: 'Component Development', tasks: ['Building a responsive navigation bar.', 'Creating reusable card components.'] },
        //   ],
        //   project: {
        //     name: 'Premium Portfolio Website',
        //     desc: 'Final Project: A full-page, multi-section personal portfolio including a Home, About, Projects, and Contact section.',
        //     demo: '#', code: '#'
        //   },
        //   resources: [
        //     { name: 'Web Dev Checklist', url: '#' },
        //     { name: 'Frontend Mentor Challenges', url: '#' }
        //   ]
        },

      };
  
    // Fallback to avoid errors if a key doesn't exist
    const week = syllabusData[activeModule] || syllabusData['front-end01-week1'];
  
    return (
      <div className="max-w-4xl mx-auto animate-in fade-in duration-500 pb-20 lg:pb-0">
        {/* Hero Header: Responsive padding and text */}
        <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-12 border border-slate-800 mb-8 md:mb-12">
          <div className="flex items-start md:items-center space-x-4 mb-4">
            <div className="w-2 md:w-3 h-10 md:h-12 bg-gradient-to-b from-emerald-400 to-emerald-600 rounded-full flex-shrink-0"></div>
            <div>
              <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent break-words">
                {week.category}
              </h1>
              <p className="text-xl md:text-2xl text-emerald-400 font-mono mt-1 md:mt-2">{week.week}</p>
            </div>
          </div>
          <p className="text-base md:text-xl text-slate-400 leading-relaxed max-w-3xl">
            {week.description}
          </p>
        </div>
  
        {/* Weekly Content Grid: md:grid-cols-2 ensures stack on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          
          {/* Daily Breakdown */}
          <div className="space-y-6">
            <h3 className="text-xl md:text-2xl font-bold text-cyan-400 mb-4 md:mb-6 flex items-center space-x-3">
              <span>📅</span>
              <span>Weekly Breakdown</span>
            </h3>
            <div className="space-y-4">
              {week.breakdown.map((item, i) => (
                <div key={i} className="p-4 md:p-6 bg-slate-800/50 rounded-2xl border border-slate-700 hover:border-cyan-500 transition-all">
                  <h4 className="font-bold text-emerald-400 mb-2 md:mb-3 flex items-center space-x-2">
                    <span className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {i + 1}
                    </span>
                    <span className="truncate">{item.day}</span>
                  </h4>
                  <ul className="space-y-2 text-sm md:text-base text-slate-300">
                    {item.tasks.map((task, j) => (
                      <li key={j} className="leading-snug">• {task}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects & Resources */}
          <div className="space-y-8 md:space-y-6">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-purple-400 mb-4 md:mb-6 flex items-center space-x-3">
                <span>💻</span>
                <span>Project</span>
              </h3>
              <div className="p-6 md:p-8 bg-gradient-to-br from-purple-500/10 to-slate-800/50 rounded-2xl md:rounded-3xl border-2 border-purple-500/30">
                <h4 className="text-lg md:text-xl font-bold text-purple-300 mb-3 md:mb-4">{week.project.name}</h4>
                <p className="text-sm md:text-base text-slate-400 mb-6">{week.project.desc}</p>
                <div className="flex flex-wrap gap-3">
                  <a href={week.project.demo} className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-xs md:text-sm font-mono hover:bg-purple-500/40 transition-colors">
                    Live Demo
                  </a>
                  <a href={week.project.code} className="px-4 py-2 bg-slate-700 text-slate-300 rounded-full text-xs md:text-sm font-mono hover:bg-slate-600 transition-colors">
                    Code
                  </a>
                </div>
              </div>
            </div>
  
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-emerald-400 mb-4 md:mb-6 flex items-center space-x-3">
                <span>🔗</span>
                <span>Resources</span>
              </h3>
              <div className="space-y-3">
                {week.resources.map((res, i) => (
                  <a 
                    key={i} 
                    href={res.url} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="block p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl hover:bg-emerald-500/20 text-emerald-300 text-sm md:text-base truncate"
                  >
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
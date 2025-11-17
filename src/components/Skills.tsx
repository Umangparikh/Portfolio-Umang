export default function Skills() {
    const skillCategories = [
      {
        title: 'Frontend',
        skills: ['React', 'TypeScript', 'Tailwind CSS','HTML5','CSS3'],
        color: 'from-sky-400 to-blue-600',
      },
      {
        title: 'Backend',
        skills: ['Node.js', 'Express', 'PostgreSQL','REST APIs','REDUX','Fast Api',],
        color: 'from-blue-400 to-indigo-600',
      },
      {
        title: 'Tools & DevOps',
        skills: ['Git','Vite', 'npm', 'Linux'],
        color: 'from-indigo-400 to-purple-600',
      },
    ];
  
    return (
      <section id="skills" className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
  
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, idx) => (
              <div
                key={category.title}
                className="group p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl hover:border-sky-500/50 transition-all duration-300 hover:scale-105"
                style={{ animationDelay: `${idx * 200}ms` }}
              >
                <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                  {category.title}
                </h3>
                <ul className="space-y-3">
                  {category.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-3 text-slate-300">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`} />
                      <span className="group-hover:text-white transition-colors duration-300">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  


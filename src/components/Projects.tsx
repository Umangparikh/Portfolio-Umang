import { ExternalLink, Github, FileText } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Employee Management System',
      description: 'An Employee Management system where Admin can Login/Signup and Add, Delete, Update Employees. With use of AWS Cognito',
      tech: ['React', 'Node', 'Express', 'MongoDB', 'AWS Cognito'],
      gradient: 'from-indigo-400 to-purple-600',
      links: [
        { label: 'GitHub', icon: Github, url: 'https://github.com/Umangparikh/cognito-react-auth' },
        { label: 'Live Demo', icon: ExternalLink, url: 'https://cognito-react-auth.vercel.app/' },
      ],
    },
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online store with cart management, payment processing, and admin dashboard.',
      tech: ['React', 'Firebase'],
      gradient: 'from-sky-400 to-blue-600',
      links: [
        { label: 'GitHub', icon: Github, url: 'https://github.com/Umangparikh/Amaze-kaart' },
        { label: 'Live Demo', icon: ExternalLink, url: 'https://waltstore-1aa5f.web.app/' },
      ],
    },
    {
      title: 'Blog App',
      description: 'Collaborative Blog app where user can post and login/signup',
      tech: ['React', 'Appwrite', 'Tailwind CSS'],
      gradient: 'from-blue-400 to-indigo-600',
      links: [
        { label: 'GitHub', icon: Github, url: 'https://github.com/Umangparikh/Blog-App' },
        { label: 'Live Demo', icon: ExternalLink, url: 'https://blog-app-phi-wine-44.vercel.app/' },
      ],
    },
  ];

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className="group relative p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl hover:border-sky-500/50 transition-all duration-300 hover:scale-105 overflow-hidden"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

              <div className="relative">
                <h3 className="text-xl font-bold mb-3 group-hover:text-sky-400 transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-slate-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs bg-sky-500/10 border border-sky-500/30 rounded-full text-sky-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  {project.links.map(({ label, icon: Icon, url }) => (
                    <a
                      key={label}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-slate-400 hover:text-sky-400 transition-colors duration-300"
                    >
                      <Icon size={16} />
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



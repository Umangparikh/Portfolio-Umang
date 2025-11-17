import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8 animate-fade-in">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 p-1 hover:scale-110 transition-transform duration-300">
            <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center text-4xl font-bold">
              UP
            </div>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent animate-slide-up">
          Umang Parikh
        </h1>

        <p className="text-xl md:text-2xl text-slate-400 mb-8 animate-slide-up animation-delay-200">
          Full Stack Developer & Creative Technologist
        </p>

        <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto animate-slide-up animation-delay-400">
          Crafting digital experiences with modern technologies and innovative solutions
        </p>

        <div className="flex gap-4 justify-center mb-12 animate-slide-up animation-delay-600">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
            className="px-8 py-3 bg-gradient-to-r from-sky-500 to-blue-600 rounded-full font-semibold hover:shadow-lg hover:shadow-sky-500/50 transform hover:scale-105 transition-all duration-300"
          >
            Get In Touch
          </a>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('projects');
            }}
            className="px-8 py-3 border-2 border-sky-500 rounded-full font-semibold hover:bg-sky-500/10 transform hover:scale-105 transition-all duration-300"
          >
            View Work
          </a>
        </div>

        <div className="flex gap-6 justify-center mb-16 animate-slide-up animation-delay-800">
          <a href="https://github.com/Umangparikh" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky-400 transform hover:scale-110 transition-all duration-300">
            <Github size={24} />
          </a>
          <a href="https://www.linkedin.com/in/umang-parikh-a8ab73269/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky-400 transform hover:scale-110 transition-all duration-300">
            <Linkedin size={24} />
          </a>
          <a href="mailto:umangparikh2005@example.com" className="text-slate-400 hover:text-sky-400 transform hover:scale-110 transition-all duration-300">
            <Mail size={24} />
          </a>
        </div>

        <button
          onClick={() => scrollToSection('about')}
          className="animate-bounce text-slate-400 hover:text-sky-400 transition-colors duration-300"
        >
          <ArrowDown size={32} />
        </button>
      </div>
    </section>
  );
}



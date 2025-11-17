import { Code2, Palette, Zap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-slate-300 leading-relaxed">
              I'm a passionate full-stack developer with a keen eye for design and a love for building elegant solutions to complex problems.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              With expertise in modern web technologies, I specialize in creating responsive, user-friendly applications that make a difference.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.
            </p>
          </div>

          <div className="grid gap-6">
            <div className="group p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl hover:border-sky-500/50 transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 bg-sky-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-sky-500/20 transition-colors duration-300">
                <Code2 className="text-sky-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Clean Code</h3>
              <p className="text-slate-400">Writing maintainable, scalable code that stands the test of time</p>
            </div>

            <div className="group p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl hover:border-sky-500/50 transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 bg-sky-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-sky-500/20 transition-colors duration-300">
                <Palette className="text-sky-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Design Focused</h3>
              <p className="text-slate-400">Creating beautiful interfaces with attention to every detail</p>
            </div>

            <div className="group p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl hover:border-sky-500/50 transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 bg-sky-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-sky-500/20 transition-colors duration-300">
                <Zap className="text-sky-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Performance</h3>
              <p className="text-slate-400">Optimizing for speed and efficiency in every project</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



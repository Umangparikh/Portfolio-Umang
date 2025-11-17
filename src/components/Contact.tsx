import { Github, Linkedin, Mail, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
          Let's Work Together
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <p className="text-lg text-slate-300 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:umangparikh2005@example.com"
                className="flex items-center gap-4 p-4 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl hover:border-sky-500/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-sky-500/10 rounded-xl flex items-center justify-center group-hover:bg-sky-500/20 transition-colors duration-300">
                  <Mail className="text-sky-400" size={20} />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Email</div>
                  <div className="text-slate-200 group-hover:text-sky-400 transition-colors duration-300">
                     umangparikh2005@example.com
                  </div>
                </div>
              </a>

              <a
                href="https://github.com/Umangparikh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl hover:border-sky-500/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-sky-500/10 rounded-xl flex items-center justify-center group-hover:bg-sky-500/20 transition-colors duration-300">
                  <Github className="text-sky-400" size={20} />
                </div>
                <div>
                  <div className="text-sm text-slate-400">GitHub</div>
                  <div className="text-slate-200 group-hover:text-sky-400 transition-colors duration-300">
                    @Umangparikh
                  </div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/umang-parikh-a8ab73269/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl hover:border-sky-500/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-sky-500/10 rounded-xl flex items-center justify-center group-hover:bg-sky-500/20 transition-colors duration-300">
                  <Linkedin className="text-sky-400" size={20} />
                </div>
                <div>
                  <div className="text-sm text-slate-400">LinkedIn</div>
                  <div className="text-slate-200 group-hover:text-sky-400 transition-colors duration-300">
                    Umang Parikh
                  </div>
                </div>
              </a>
            </div>
          </div>

          <form className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500/50 transition-colors duration-300 text-slate-200 placeholder-slate-500"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500/50 transition-colors duration-300 text-slate-200 placeholder-slate-500"
              />
            </div>
            <div>
              <textarea
                rows={5}
                placeholder="Your Message"
                className="w-full px-4 py-3 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl focus:outline-none focus:border-sky-500/50 transition-colors duration-300 text-slate-200 placeholder-slate-500 resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-sky-500 to-blue-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-sky-500/50 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Send Message
              <Send size={18} />
            </button>
          </form>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 text-center text-slate-400">
          <p>&copy; 2025 Umang. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}


import React from 'react';
import { ArrowDown, Linkedin, Mail } from 'lucide-react';
import { RESUME_CONTENT } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="about" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Abstract Background Shapes */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary-100 dark:bg-primary-900/20 rounded-full blur-3xl opacity-50 dark:opacity-20 -translate-y-1/2 translate-x-1/4 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-100 dark:bg-indigo-900/20 rounded-full blur-3xl opacity-50 dark:opacity-20 translate-y-1/3 -translate-x-1/4" />

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-block px-4 py-2 bg-primary-50 dark:bg-primary-900/30 border border-primary-100 dark:border-primary-800 rounded-full text-primary-700 dark:text-primary-300 text-sm font-semibold tracking-wide mb-2">
            Available for Opportunities
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white leading-tight">
            Hello, I'm <span className="text-primary-600 dark:text-primary-400">{RESUME_CONTENT.name}.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-light max-w-lg">
            {RESUME_CONTENT.role}
          </p>

          <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
            {RESUME_CONTENT.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a 
              href={`mailto:${RESUME_CONTENT.contact.email}`}
              className="inline-flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors shadow-lg shadow-slate-200 dark:shadow-none"
            >
              <Mail size={18} />
              Contact Me
            </a>

            <a 
               href={RESUME_CONTENT.contact.linkedin}
               target="_blank" 
               rel="noopener noreferrer"
               className="p-3.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-all text-slate-600 dark:text-slate-400"
            >
                <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Abstract Visual Representation instead of Photo */}
        <div className="hidden md:flex justify-center items-center relative">
          <div className="relative w-96 h-96">
            <div className="absolute inset-0 border-2 border-slate-200 dark:border-slate-800 rounded-full animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-8 border-2 border-dashed border-primary-200 dark:border-primary-800 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
            <div className="absolute inset-16 bg-gradient-to-tr from-white to-primary-50 dark:from-slate-800 dark:to-slate-900 rounded-full shadow-xl flex flex-col items-center justify-center p-8 text-center border border-white dark:border-slate-700">
                 <span className="text-6xl font-bold text-slate-200 dark:text-slate-700 mb-2">{'</>'}</span>
                 <div className="text-sm font-mono text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-full">
                    Full Stack Dev
                 </div>
                 <div className="mt-4 flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-400" />
                    <div className="w-2 h-2 rounded-full bg-yellow-400" />
                    <div className="w-2 h-2 rounded-full bg-green-400" />
                 </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-slate-400 dark:text-slate-600">
        <ArrowDown size={24} />
      </div>
    </section>
  );
};

export default Hero;
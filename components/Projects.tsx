import React from 'react';
import { RESUME_CONTENT } from '../constants';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Featured Projects</h2>
                <div className="w-16 h-1 bg-primary-500 rounded-full" />
            </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {RESUME_CONTENT.projects.map((project, idx) => (
            <div 
              key={idx} 
              className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                    <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider bg-primary-50 dark:bg-primary-900/20 px-2 py-1 rounded">
                        {project.type}
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        {project.title}
                    </h3>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-2 rounded-full text-slate-400 dark:text-slate-500 group-hover:text-primary-600 dark:group-hover:text-primary-400 group-hover:bg-primary-50 dark:group-hover:bg-slate-700 transition-colors">
                    <FolderGit2 size={24} />
                </div>
              </div>
              
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-6">{project.period}</p>
              
              <ul className="space-y-2 mb-6">
                {project.description.map((desc, dIdx) => (
                    <li key={dIdx} className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed list-disc list-inside marker:text-primary-300 dark:marker:text-primary-700">
                        {desc}
                    </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                {project.tech?.map((tech, tIdx) => (
                    <span key={tIdx} className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
                        {tech}
                    </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
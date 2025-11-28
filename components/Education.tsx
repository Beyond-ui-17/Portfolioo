import React from 'react';
import { RESUME_CONTENT } from '../constants';
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Education Column */}
          <div>
            <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
                    <GraduationCap size={24} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Education</h2>
            </div>

            <div className="space-y-8 relative pl-4 border-l-2 border-slate-100 dark:border-slate-800 ml-4">
              {RESUME_CONTENT.education.map((edu, idx) => (
                <div key={idx} className="relative pl-8">
                   <div className="absolute -left-[21px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-slate-900 border-4 border-blue-100 dark:border-blue-900" />
                   <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{edu.institution}</h3>
                   <p className="text-primary-600 dark:text-primary-400 font-medium mb-1">{edu.degree}</p>
                   <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-slate-500 dark:text-slate-400 mb-2">
                      <span className="flex items-center gap-1"><Calendar size={14}/> {edu.period}</span>
                      <span className="flex items-center gap-1"><MapPin size={14}/> {edu.location}</span>
                   </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div>
            <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl">
                    <Award size={24} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Certifications</h2>
            </div>

            <div className="grid gap-4">
               {RESUME_CONTENT.certifications.map((cert, idx) => (
                  <div key={idx} className="p-4 border border-slate-100 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex justify-between items-start gap-4">
                      <div>
                          <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-sm">{cert.name}</h4>
                          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">{cert.issuer}</p>
                      </div>
                      <span className="text-xs font-medium text-slate-400 dark:text-slate-500 whitespace-nowrap bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
                        {cert.date}
                      </span>
                  </div>
               ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Education;
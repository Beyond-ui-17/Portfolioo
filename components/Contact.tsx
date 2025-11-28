import React from 'react';
import { RESUME_CONTENT } from '../constants';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-900 dark:bg-slate-950 text-slate-300 py-16 transition-colors duration-300 border-t border-transparent dark:border-slate-800">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Let's Connect</h2>
            <p className="mb-8 text-slate-400 max-w-md">
              I'm currently looking for internships and full-time opportunities in software development. 
              Feel free to reach out if you have any questions or just want to say hi!
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 dark:bg-slate-900 flex items-center justify-center text-primary-400">
                    <Phone size={20} />
                </div>
                <span className="text-white">{RESUME_CONTENT.contact.phone}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 dark:bg-slate-900 flex items-center justify-center text-primary-400">
                    <Mail size={20} />
                </div>
                <a href={`mailto:${RESUME_CONTENT.contact.email}`} className="text-white hover:text-primary-400 transition-colors">
                    {RESUME_CONTENT.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 dark:bg-slate-900 flex items-center justify-center text-primary-400">
                    <MapPin size={20} />
                </div>
                <span className="text-white">{RESUME_CONTENT.contact.location}</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-700 dark:border-slate-800">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Name</label>
                <input type="text" className="w-full bg-slate-900 dark:bg-slate-950 border border-slate-700 dark:border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Email</label>
                <input type="email" className="w-full bg-slate-900 dark:bg-slate-950 border border-slate-700 dark:border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500" placeholder="Your email" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Message</label>
                <textarea rows={4} className="w-full bg-slate-900 dark:bg-slate-950 border border-slate-700 dark:border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500" placeholder="How can I help you?"></textarea>
              </div>
              <button className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 rounded-lg transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
            &copy; {new Date().getFullYear()} John. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Contact;
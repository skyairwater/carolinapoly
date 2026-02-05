
import React from 'react';
import { SITE_CONFIG } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white italic">CP</div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                CAROLINA<span className="text-blue-600">POLY</span>
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-6">
              A proud member of the {SITE_CONFIG.parentCompany} family. We are the world's most modern polyethylene manufacturing plant, dedicated to innovation and sustainability.
            </p>
            <div className="text-sm text-slate-500 dark:text-slate-400">
              <p className="font-semibold text-slate-900 dark:text-white mb-1">Location:</p>
              <p>7550 Carolina Poly Dr,<br />Chester, SC 29706</p>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm">Products</a></li>
              <li><a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm">Sustainability</a></li>
              <li><a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm">Careers</a></li>
              <li><a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                <span className="mr-2">📞</span> (803) 789-2100
              </li>
              <li className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                <span className="mr-2">📧</span> sales@carolinapoly.com
              </li>
              <li className="pt-4">
                <div className="flex space-x-4">
                  <a href="#" className="text-slate-400 hover:text-blue-600"><span className="sr-only">LinkedIn</span><svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Carolina Poly, LLC. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Part of the <span className="font-medium text-slate-900 dark:text-white">{SITE_CONFIG.parentCompany}</span> Network</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

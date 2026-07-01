import React from 'react';
import { Github, Linkedin, Terminal } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer footer-center p-10 bg-base-100 text-base-content border-t border-base-200">
      <aside>
        <div className="flex gap-4 mb-4">
          <a href="https://github.com" className="hover:text-primary transition-colors"><Github className="w-6 h-6" /></a>
          <a href="https://linkedin.com" className="hover:text-primary transition-colors"><Linkedin className="w-6 h-6" /></a>
        </div>
        <p className="font-medium text-sm text-base-content/70">Copyright © {new Date().getFullYear()} - All right reserved by JD.Dev</p>
        <p className="text-xs text-base-content/50 mt-1 flex items-center justify-center gap-1">
          Built with <Terminal className="w-3 h-3" /> React, Express & Tailwind
        </p>
      </aside>
    </footer>
  );
}

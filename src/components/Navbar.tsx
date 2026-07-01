import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="navbar bg-base-100/90 backdrop-blur sticky top-0 z-50 border-b border-base-300 px-4 md:px-8">
      <div className="flex-1">
        <Link to="/" className="text-xl font-bold tracking-tighter bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          JD.Dev
        </Link>
      </div>
      <div className="flex-none hidden lg:flex space-x-2">
        <ul className="menu menu-horizontal px-1 font-medium text-sm">
          <li><Link to="/">About</Link></li>
          <li><Link to="/experience">Experience</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/case-studies">Case Studies</Link></li>
          <li><Link to="/industries">Industries</Link></li>
          <li><Link to="/certifications">Certifications</Link></li>
          <li><Link to="/testimonials">Testimonials</Link></li>
        </ul>
      </div>
      <div className="flex-none gap-2">
        {/* Mobile Dropdown */}
        <div className="dropdown dropdown-end lg:hidden">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
          </label>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 border border-base-200">
            <li><Link to="/">About</Link></li>
            <li><Link to="/experience">Experience</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/case-studies">Case Studies</Link></li>
            <li><Link to="/industries">Industries</Link></li>
            <li><Link to="/certifications">Certifications</Link></li>
            <li><Link to="/testimonials">Testimonials</Link></li>
          </ul>
        </div>
        <Link to="/admin" className="btn btn-sm btn-ghost gap-2 ml-2">
          <Terminal className="w-4 h-4" />
          <span className="hidden sm:inline">Admin</span>
        </Link>
      </div>
    </nav>
  );
}

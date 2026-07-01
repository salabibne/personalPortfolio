/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Portfolio from './pages/Portfolio';
import Admin from './pages/Admin';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import CaseStudies from './pages/CaseStudies';
import Industries from './pages/Industries';
import Certifications from './pages/Certifications';
import Testimonials from './pages/Testimonials';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/testimonials" element={<Testimonials />} />
      </Routes>
    </BrowserRouter>
  );
}

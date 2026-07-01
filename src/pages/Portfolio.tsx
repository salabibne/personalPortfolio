import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ChevronRight, 
  BookOpen, 
  Terminal,
  ExternalLink 
} from 'lucide-react';
import { motion } from 'motion/react';
import { projectsData, experienceData, certificationsData, caseStudiesData, industriesData, testimonialsData } from '../data';
import Layout from '../components/Layout';

export default function Portfolio() {
  // Show only 1-2 items from each array to create previews
  const previewProjects = projectsData.slice(0, 3);
  const previewExperience = experienceData.slice(0, 2);
  const previewCertifications = certificationsData.slice(0, 2);
  const previewCaseStudies = caseStudiesData.slice(0, 2);
  const previewIndustries = industriesData.slice(0, 2);
  const previewTestimonials = testimonialsData.slice(0, 2);

  return (
    <Layout>
      <div className="flex-grow flex flex-col items-center">
        {/* Hero Section */}
        <section id="about" className="hero min-h-[70vh] bg-base-200">
          <div className="hero-content flex-col lg:flex-row-reverse gap-12 w-full max-w-6xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="avatar">
                <div className="w-64 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2 shadow-2xl">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=640&auto=format&fit=crop" alt="John Doe" />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-base-100 p-3 rounded-2xl shadow-xl shadow-base-300/50 flex gap-2">
                <a href="https://github.com" target="_blank" rel="noreferrer" className="btn btn-circle btn-sm btn-ghost hover:bg-base-200">
                  <Github className="w-4 h-4" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="btn btn-circle btn-sm btn-ghost hover:bg-base-200">
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="max-w-2xl text-center lg:text-left"
            >
              <div className="badge badge-primary badge-outline mb-6 p-3">Senior Full Stack Engineer</div>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
                Building scalable architectures for the <span className="text-primary">decentralized web.</span>
              </h1>
              <p className="py-6 text-lg text-base-content/70">
                I specialize in Node.js, Typescript, and building robust backend services using modern microservices architectures. Bringing 8+ years of experience transforming complex business requirements into seamless, performant digital realities.
              </p>
              <div className="flex gap-4 justify-center lg:justify-start">
                <a href="#contact" className="btn btn-primary lg:btn-lg shadow-lg shadow-primary/30">
                  <Mail className="w-5 h-5 mr-2" />
                  Get In Touch
                </a>
                <a href="#projects" className="btn btn-outline lg:btn-lg group">
                  View Work
                  <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Experience Preview */}
        <section className="w-full bg-base-100 py-16" id="experience">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-3xl font-black mb-2">Experience</h2>
                <p className="text-base-content/70">My recent professional journey.</p>
              </div>
              <Link to="/experience" className="btn btn-sm btn-outline">View All</Link>
            </div>
            
            <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
              {previewExperience.map((exp, i) => (
                <li key={exp.id}>
                  {i > 0 && <hr className={`bg-${exp.color}/20`} />}
                  <div className="timeline-middle">
                    <div className={`w-4 h-4 rounded-full bg-${exp.color} ring ring-${exp.color} ring-opacity-20 ring-offset-2 ring-offset-base-100`}></div>
                  </div>
                  <div className={`mb-10 pb-4 ${i % 2 === 0 ? 'timeline-start md:text-end' : 'timeline-end md:text-start'}`}>
                    <time className="font-mono italic text-sm text-base-content/50">{exp.date}</time>
                    <div className="text-xl font-black mt-1">{exp.role}</div>
                    <div className={`text-lg text-${exp.color} font-medium mb-3`}>{exp.company}</div>
                    <p className="text-base-content/70 leading-relaxed text-sm md:text-base">
                      {exp.description}
                    </p>
                  </div>
                  {i < previewExperience.length - 1 && <hr className={`bg-${exp.color}/20`} />}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Projects Preview */}
        <section className="w-full bg-base-300 py-16" id="projects">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-3xl font-black mb-2">Selected Projects</h2>
                <p className="text-base-content/70">A glimpse into some of my technical creations.</p>
              </div>
              <Link to="/projects" className="btn btn-sm btn-outline">View All</Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {previewProjects.map((project, i) => (
                <div key={i} className="card bg-base-100 shadow-xl border border-base-200 overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1">
                  <figure className="h-48">
                    <img src={project.image} alt={project.title} className="object-cover w-full h-full" />
                  </figure>
                  <div className="card-body">
                    <h2 className="card-title text-xl mb-1">{project.title}</h2>
                    <p className="text-sm text-base-content/70">{project.description}</p>
                    <div className="pt-4 flex flex-wrap gap-2">
                      {project.stack.map((tech, j) => (
                        <div key={j} className="badge badge-secondary badge-outline text-xs">{tech}</div>
                      ))}
                    </div>
                    <div className="card-actions justify-end mt-4">
                      <button className="btn btn-sm btn-ghost text-primary hover:bg-primary/10">
                        <Github className="w-4 h-4 mr-2" /> Code
                      </button>
                      <button className="btn btn-sm btn-ghost text-primary hover:bg-primary/10">
                        <ExternalLink className="w-4 h-4 mr-2" /> Demo
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies Preview */}
        <section className="w-full bg-base-100 py-16" id="casestudies">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-3xl font-black mb-2">Case Studies</h2>
                <p className="text-base-content/70">Deep dives into architectural decisions and outcomes.</p>
              </div>
              <Link to="/case-studies" className="btn btn-sm btn-outline">View All</Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {previewCaseStudies.map((study, i) => (
                <div key={i} className="card bg-base-200 shadow-xl border border-base-300 overflow-hidden hover:-translate-y-1 transition-transform">
                  <figure className="h-56">
                    <img src={study.image} alt={study.title} className="object-cover w-full h-full" />
                  </figure>
                  <div className="card-body">
                    <div className="text-xs text-primary font-bold uppercase tracking-wider mb-2">{study.date}</div>
                    <h2 className="card-title text-2xl mb-2">{study.title}</h2>
                    <p className="text-base-content/70">{study.description}</p>
                    <div className="pt-4 flex flex-wrap gap-2">
                      {study.tags.map((tag, j) => (
                        <div key={j} className="badge badge-primary badge-outline text-xs">{tag}</div>
                      ))}
                    </div>
                    <div className="card-actions justify-end mt-4">
                      <button className="btn btn-primary btn-sm">Read Full Study</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries & Certifications Previews */}
        <section className="w-full bg-base-200 py-16">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Industries Preview */}
            <div>
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-2xl font-black mb-2">Industries</h2>
                  <p className="text-base-content/70 text-sm">Domains I have experience building for.</p>
                </div>
                <Link to="/industries" className="btn btn-sm btn-ghost">View All</Link>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {previewIndustries.map((ind, i) => (
                  <div key={i} className="flex gap-4 p-4 bg-base-100 rounded-2xl border border-base-300">
                    <div className="text-3xl">{ind.icon}</div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{ind.name}</h3>
                      <p className="text-sm text-base-content/70">{ind.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Preview */}
            <div>
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-2xl font-black mb-2">Certifications</h2>
                  <p className="text-base-content/70 text-sm">Formal validations of my technical expertise.</p>
                </div>
                <Link to="/certifications" className="btn btn-sm btn-ghost">View All</Link>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {previewCertifications.map((cert, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-base-100 rounded-2xl border border-base-300">
                    <div className="bg-primary/10 p-3 rounded-xl text-primary">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold">{cert.name}</h3>
                      <div className="flex gap-2 items-center text-xs mt-1">
                        <span className="text-base-content/60">{cert.org}</span>
                        <span>&bull;</span>
                        <span className="font-mono text-primary">{cert.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* Testimonials Preview */}
        <section className="w-full bg-base-100 py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-3xl font-black mb-2">Testimonials</h2>
                <p className="text-base-content/70">What others say about working with me.</p>
              </div>
              <Link to="/testimonials" className="btn btn-sm btn-outline">View All</Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {previewTestimonials.map((test, i) => (
                <div key={i} className="card bg-base-200 border border-base-300">
                  <div className="card-body">
                    <div className="flex text-warning mb-2">
                      {Array(test.rating).fill(0).map((_, idx) => (
                        <svg key={idx} xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="italic text-base-content/80 text-sm">"{test.feedback}"</p>
                    <div className="mt-4 flex flex-col">
                      <span className="font-bold text-sm">{test.name}</span>
                      <span className="text-xs text-base-content/60">{test.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contact" className="w-full bg-base-300 py-24">
          <div className="max-w-xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black mb-4">Let's Connect</h2>
              <p className="text-base-content/70 text-lg">Have a project in mind? Looking for a technical co-founder or senior developer? Drop a message below.</p>
            </div>
            
            <div className="bg-base-100 p-8 md:p-10 rounded-3xl shadow-2xl border border-base-200">
              <form className="space-y-6">
                <div>
                  <label className="label">
                    <span className="label-text font-semibold">Name</span>
                  </label>
                  <input type="text" placeholder="John Doe" className="input input-bordered w-full bg-base-200/50 focus:bg-base-100 transition-colors" />
                </div>
                <div>
                  <label className="label">
                    <span className="label-text font-semibold">Email</span>
                  </label>
                  <input type="email" placeholder="john@example.com" className="input input-bordered w-full bg-base-200/50 focus:bg-base-100 transition-colors" />
                </div>
                <div>
                  <label className="label">
                    <span className="label-text font-semibold">Message</span>
                  </label>
                  <textarea className="textarea textarea-bordered h-32 w-full bg-base-200/50 focus:bg-base-100 transition-colors" placeholder="How can I help you?"></textarea>
                </div>
                <button type="button" className="btn btn-primary w-full shadow-lg shadow-primary/20">
                  <Mail className="w-5 h-5 mr-2" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

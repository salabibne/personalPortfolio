import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { projectsData } from '../data';
import Layout from '../components/Layout';

export default function Projects() {
  return (
    <Layout>
      <div className="py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">All Projects</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="card bg-base-100 shadow-xl border border-base-200 overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1"
            >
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
            </motion.div>
          ))}
        </div>
      </div>
      </div>
    </Layout>
  );
}

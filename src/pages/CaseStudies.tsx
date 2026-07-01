import React from 'react';
import { motion } from 'motion/react';
import { caseStudiesData } from '../data';
import Layout from '../components/Layout';

export default function CaseStudies() {
  return (
    <Layout>
      <div className="py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Case Studies</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {caseStudiesData.map((study, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="card bg-base-100 shadow-xl border border-base-200 overflow-hidden hover:-translate-y-1 transition-transform"
            >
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
            </motion.div>
          ))}
        </div>
      </div>
      </div>
    </Layout>
  );
}

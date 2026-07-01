import React from 'react';
import { motion } from 'motion/react';
import { industriesData } from '../data';
import Layout from '../components/Layout';

export default function Industries() {
  return (
    <Layout>
      <div className="py-12 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Industries Experience</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {industriesData.map((ind, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="flex gap-6 p-6 bg-base-100 rounded-3xl border border-base-200 hover:shadow-xl transition-shadow"
            >
              <div className="text-4xl">{ind.icon}</div>
              <div>
                <h3 className="font-bold text-xl mb-2 text-base-content">{ind.name}</h3>
                <p className="text-sm text-base-content/70 leading-relaxed">{ind.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      </div>
    </Layout>
  );
}

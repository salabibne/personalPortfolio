import React from 'react';
import { BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { certificationsData } from '../data';
import Layout from '../components/Layout';

export default function Certifications() {
  return (
    <Layout>
      <div className="py-12 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Certifications</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificationsData.map((cert, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="flex items-start gap-4 p-6 bg-base-100 rounded-2xl border border-base-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="bg-primary/10 p-4 rounded-xl text-primary">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">{cert.name}</h3>
                <p className="text-base-content/60 text-sm mt-1">{cert.org}</p>
                <div className="badge badge-ghost badge-sm mt-2 font-mono">{cert.date}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      </div>
    </Layout>
  );
}

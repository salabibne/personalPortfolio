import React from 'react';
import { motion } from 'motion/react';
import { experienceData } from '../data';
import Layout from '../components/Layout';

export default function Experience() {
  return (
    <Layout>
      <div className="py-12 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Work Experience</h1>
        
        <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
          {experienceData.map((exp, i) => (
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
              {i < experienceData.length - 1 && <hr className={`bg-${exp.color}/20`} />}
            </li>
          ))}
        </ul>
      </div>
      </div>
    </Layout>
  );
}

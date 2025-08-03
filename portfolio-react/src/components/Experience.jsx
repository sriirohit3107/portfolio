import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpring, animated } from '@react-spring/web';

const experiences = [
  {
    title: 'Integrated Predictive and Causal Modeling for Metastasis in Colon Cancer Patients using National Inpatient Sample',
    role: 'Research Assistant',
    details: [
      'This ongoing large-scale research, supervised by Dr. Melissa Zeynep Ertem, leverages over 40 million records from the National Inpatient Sample (2016–2022) to build a neural network-driven analytics framework for predicting metastasis in colon cancer.',
      'The model (AUC: 0.85) enables risk stratification, patient profiling, and subtype discovery to support clinical decision-making and operational planning. Causal inference methods (PSM, IPW) are used to quantify the impact of comorbidities (e.g., obesity, diabetes), enhancing visibility into patient outcomes and informing care workflows in healthcare settings.'
    ]
  }
  // Add more experiences here if needed
];

const Experience = () => {
  const [openIdx, setOpenIdx] = useState(null);
  const [hovered, setHovered] = useState(null);

  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <h2>Experience</h2>
      <div className="experience-list">
        {experiences.map((exp, idx) => {
          const spring = useSpring({
            scale: hovered === idx ? 1.04 : 1,
            boxShadow: hovered === idx ? '0 8px 32px #00bfff33' : '0 2px 12px #00bfff11',
            config: { tension: 210, friction: 18 },
          });
          return (
            <animated.div
              className="exp-item"
              key={exp.title}
              style={{ cursor: 'pointer', ...spring }}
              onClick={() => setOpenIdx(idx)}
              tabIndex={0}
              onKeyDown={e => { if (e.key === 'Enter') setOpenIdx(idx); }}
              aria-label={`Open details for ${exp.title}`}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(idx)}
              onBlur={() => setHovered(null)}
            >
              <h3>{exp.title}</h3>
              <p><strong>{exp.role}</strong></p>
              <ul>
                {exp.details.slice(0, 1).map((d, i) => <li key={i}>{d}</li>)}
              </ul>
              <span style={{ color: '#00bfff', fontSize: '0.95em' }}>Click for more</span>
            </animated.div>
          );
        })}
      </div>
      <AnimatePresence>
        {openIdx !== null && (
          <motion.div
            className="modal-backdrop"
            style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(10,20,40,0.85)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenIdx(null)}
          >
            <motion.div
              className="modal-content"
              style={{ background: '#181c2f', borderRadius: 16, padding: 32, maxWidth: 480, width: '90%', boxShadow: '0 8px 48px #00bfff33', position: 'relative' }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setOpenIdx(null)}
                style={{ position: 'absolute', top: 12, right: 16, background: 'none', border: 'none', color: '#fff', fontSize: 24, cursor: 'pointer' }}
                aria-label="Close experience details"
              >
                &times;
              </button>
              <h3 style={{ color: '#7c4dff' }}>{experiences[openIdx].title}</h3>
              <p style={{ color: '#b2ebf2' }}><strong>{experiences[openIdx].role}</strong></p>
              <ul>
                {experiences[openIdx].details.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
              <a
                href="https://github.com/sriirohit3107"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#00bfff', fontWeight: 'bold', textDecoration: 'underline', marginTop: 16, display: 'inline-block' }}
                aria-label="View experience on GitHub"
              >
                View on GitHub
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default Experience; 
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpring, animated } from '@react-spring/web';

const projects = [
  {
    title: 'Real-Time Detection of Denial of Service (DoS) Attacks',
    tech: 'Python, GNS-3 (Published in Futuristic Trends in Information Technology)',
    details: [
      'Developed a real-time DoS attack detection system for IEEE 802.11 wireless networks targeting MAC layer vulnerabilities, including SYN flood and Short DIFS attacks, using change point detection to identify abnormal traffic patterns caused by malicious nodes.',
      'Applied Big Data mining techniques to optimize detection accuracy, reducing false positives by 15% and validating the system through extensive testing across 100+ network scenarios.'
    ]
  },
  {
    title: 'SmartFinancial AI',
    tech: 'Python, React, Node.js, MongoDB, GPT-4, LangChain, Streamlit, LSTM, Alpha Vantage API',
    details: [
      'Built an AI-powered stock advisor that forecasts short-term prices using LSTM models on historical OHLCV data, integrated with real-time stock quotes and financial news via automated API pipelines.',
      'Used LangChain and GPT-4 to explain predictions and generate natural language investment advice (“Buy/Sell/Hold”) through a conversational dashboard.',
      'Deployed a full-stack system with React, Node.js, and MongoDB for live tracking, modular analytics, and scalable reasoning workflows.'
    ]
  },
  {
    title: 'Graph-Augmented Course Recommender with Explainable AI',
    tech: 'PyTorch Geometric, NetworkX, MongoDB, Streamlit, Pandas',
    details: [
      'Engineered a heterogeneous academic graph comprising 1,000+ students and 200+ courses with multi-relational edges encoding prerequisites, skill mappings, and enrollment history.',
      'Trained a GraphSAGE-based GNN for inductive node embedding and link prediction, achieving ~87% accuracy in forecasting suitable course enrollments.',
      'Integrated Explainable AI techniques using graph attribution and node similarity to provide interpretable rationales based on skill alignment, prerequisite fulfillment, and peer influence and utilized MongoDB for graph metadata management and deployed an interactive Streamlit UI enabling real-time personalized recommendations and exploration.'
    ]
  },
  {
    title: 'Real-Time Video Tracking using Optical Flow',
    tech: 'Python, OpenCV, NumPy',
    details: [
      'Developed and benchmarked 5 video tracking models, including Lucas-Kanade (2 DOF & 6 DOF), Matthews-Baker, and pyramid-based tracking.',
      'Achieved up to 40% runtime reduction using inverse compositional methods and improved tracking robustness by 30% under occlusion and lighting variation with M-estimators. Validated performance across 3 diverse video sequences with over 750 frames in total.'
    ]
  }
];

const Projects = () => {
  const [openIdx, setOpenIdx] = useState(null);
  const [hovered, setHovered] = useState(null);

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <h2>Projects</h2>
      <div className="projects-list">
        {projects.map((proj, idx) => {
          const spring = useSpring({
            scale: hovered === idx ? 1.04 : 1,
            boxShadow: hovered === idx ? '0 8px 32px #00bfff33' : '0 2px 12px #00bfff11',
            config: { tension: 210, friction: 18 },
          });
          return (
            <animated.div
              className="project-item"
              key={proj.title}
              style={{ cursor: 'pointer', ...spring }}
              onClick={() => setOpenIdx(idx)}
              tabIndex={0}
              onKeyDown={e => { if (e.key === 'Enter') setOpenIdx(idx); }}
              aria-label={`Open details for ${proj.title}`}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(idx)}
              onBlur={() => setHovered(null)}
            >
              <h3>{proj.title}</h3>
              <p><em>{proj.tech}</em></p>
              <ul>
                {proj.details.slice(0, 1).map((d, i) => <li key={i}>{d}</li>)}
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
                aria-label="Close project details"
              >
                &times;
              </button>
              <h3 style={{ color: '#7c4dff' }}>{projects[openIdx].title}</h3>
              <p style={{ color: '#b2ebf2' }}><em>{projects[openIdx].tech}</em></p>
              <ul>
                {projects[openIdx].details.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
              <a
                href="https://github.com/sriirohit3107"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#00bfff', fontWeight: 'bold', textDecoration: 'underline', marginTop: 16, display: 'inline-block' }}
                aria-label="View project on GitHub"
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

export default Projects; 
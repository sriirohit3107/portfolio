import React from 'react';
import { motion } from 'framer-motion';

const About = () => (
  <motion.section
    id="about"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: 'easeOut' }}
  >
    <h2>About / Education</h2>
    <div className="education-list">
      <div className="edu-item">
        <h3>Binghamton University, State University of New York<br/>
        <span style={{fontWeight: 'normal'}}>Thomas J. Watson College of Engineering and Applied Science</span></h3>
        <p><strong>Master of Science in Computer Science – AI track</strong></p>
        <p>August 2024 - May 2026<br/>Cumulative GPA: 3.62 / 4</p>
        <p><em>Relevant Coursework:</em> Design & Analysis of Algorithms, Programming Languages, Machine Learning, Design Patterns, Computer Vision, Systems Programming, Data Mining.</p>
      </div>
      <div className="edu-item">
        <h3>PSG College Of Arts and Science</h3>
        <p><strong>Bachelor of Science in Computer Science with Data Analytics</strong></p>
        <p>September 2020 – May 2023<br/>Cumulative GPA: 8.20 / 10</p>
        <p><em>Relevant Coursework:</em> Artificial Intelligence, Object Oriented Programming, Relational Database Management Systems, Linear Algebra, Probability and Statistics, Optimization Techniques.</p>
      </div>
    </div>
  </motion.section>
);

export default About; 
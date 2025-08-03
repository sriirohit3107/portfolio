import React from 'react';
import { motion } from 'framer-motion';
import { TagCloud } from 'react-tagcloud';

const skillIcons = [
  { name: 'Python', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'JavaScript', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'Java', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
  { name: 'C++', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
  { name: 'React', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'HTML5', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'Node.js', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'MongoDB', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'MySQL', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'Pandas', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
  { name: 'Tableau', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tableau/tableau-original.svg' },
  { name: 'Power BI', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/powerbi/powerbi-original.svg' },
];

const tagData = [
  { value: 'Python', count: 38 },
  { value: 'JavaScript', count: 32 },
  { value: 'Java', count: 28 },
  { value: 'C++', count: 25 },
  { value: 'React', count: 30 },
  { value: 'HTML', count: 22 },
  { value: 'CSS', count: 22 },
  { value: 'Node.js', count: 24 },
  { value: 'MongoDB', count: 20 },
  { value: 'MySQL', count: 20 },
  { value: 'Pandas', count: 18 },
  { value: 'Tableau', count: 16 },
  { value: 'Power BI', count: 16 },
  { value: 'PyTorch', count: 18 },
  { value: 'Scikit-learn', count: 16 },
  { value: 'NumPy', count: 16 },
  { value: 'Streamlit', count: 14 },
  { value: 'NetworkX', count: 14 },
  { value: 'Matplotlib', count: 14 },
  { value: 'Seaborn', count: 14 },
  { value: 'LangChain', count: 14 },
  { value: 'Express.js', count: 14 },
  { value: 'PostgreSQL', count: 14 },
];

const customRenderer = (tag, size, color) => (
  <span
    key={tag.value}
    style={{
      margin: '0 8px',
      padding: '2px 8px',
      display: 'inline-block',
      fontSize: `${size}px`,
      color: color,
      fontWeight: 600,
      borderRadius: 8,
      transition: 'background 0.2s, color 0.2s',
      cursor: 'pointer',
    }}
    onMouseOver={e => (e.target.style.background = '#00bfff22')}
    onMouseOut={e => (e.target.style.background = 'transparent')}
  >
    {tag.value}
  </span>
);

const Skills = () => (
  <motion.section
    id="skills"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: 'easeOut' }}
  >
    <h2>Technical Skills</h2>
    <div className="skills-icons-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', marginBottom: '32px', justifyContent: 'center' }}>
      {skillIcons.map(icon => (
        <div key={icon.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <img src={icon.url} alt={icon.name} title={icon.name} loading="lazy" aria-label={icon.name + ' logo'} style={{ width: 48, height: 48, marginBottom: 6, filter: 'drop-shadow(0 2px 8px #00bfff88)' }} />
          <span style={{ fontSize: '0.85rem', color: '#b2ebf2' }}>{icon.name}</span>
        </div>
      ))}
    </div>
    <div style={{ width: '100%', maxWidth: 480, margin: '0 auto 32px auto', background: 'rgba(10,20,40,0.10)', borderRadius: 16, padding: 12 }}>
      <TagCloud
        minSize={18}
        maxSize={38}
        tags={tagData}
        renderer={customRenderer}
        colorOptions={{ luminosity: 'bright', hue: 'blue' }}
        shuffle={true}
        style={{ width: '100%', textAlign: 'center' }}
      />
    </div>
    <ul className="skills-list">
      <li><strong>Programming Languages:</strong> Python, SQL, Java, C, C++, JavaScript, HTML, CSS</li>
      <li><strong>Libraries & Frameworks:</strong> PyTorch, PyTorch Geometric, Scikit-learn, Pandas, NumPy, Streamlit, NetworkX, Matplotlib, Seaborn, LangChain, React.js, Express.js</li>
      <li><strong>Tools & Visualization:</strong> Power BI, Tableau, Excel, Jupyter Notebooks</li>
      <li><strong>Databases:</strong> MongoDB, MySQL, PostgreSQL</li>
    </ul>
  </motion.section>
);

export default Skills; 
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const Landing = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    mountRef.current.appendChild(renderer.domElement);

    // Floating particles
    const particles = [];
    const particleCount = 120;
    const geometry = new THREE.SphereGeometry(0.08, 8, 8);
    const material = new THREE.MeshBasicMaterial({ color: 0x00bfff });
    for (let i = 0; i < particleCount; i++) {
      const particle = new THREE.Mesh(geometry, material.clone());
      particle.position.set(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 8
      );
      scene.add(particle);
      particles.push(particle);
    }

    // Animated cubes
    const cubes = [];
    const cubeGeometry = new THREE.BoxGeometry(0.25, 0.25, 0.25);
    const cubeMaterial = new THREE.MeshStandardMaterial({ color: 0x7c4dff, metalness: 0.6, roughness: 0.3 });
    for (let i = 0; i < 18; i++) {
      const cube = new THREE.Mesh(cubeGeometry, cubeMaterial.clone());
      cube.position.set(
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 10
      );
      scene.add(cube);
      cubes.push(cube);
    }
    // Lighting for cubes
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0x00bfff, 1, 30);
    pointLight.position.set(0, 0, 8);
    scene.add(pointLight);

    camera.position.z = 6;
    let mouseX = 0, mouseY = 0;
    const onMouseMove = (e) => {
      mouseX = (e.clientX / width) * 2 - 1;
      mouseY = -(e.clientY / height) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove);

    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      // Parallax camera
      camera.position.x += (mouseX * 1.2 - camera.position.x) * 0.04;
      camera.position.y += (mouseY * 0.8 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      // Animate particles
      particles.forEach((p, i) => {
        p.position.x += Math.sin(Date.now() * 0.0005 + i) * 0.002;
        p.position.y += Math.cos(Date.now() * 0.0007 + i) * 0.002;
        p.rotation.x += 0.01;
        p.rotation.y += 0.01;
      });
      // Animate cubes
      cubes.forEach((cube, i) => {
        cube.rotation.x += 0.01 + i * 0.0005;
        cube.rotation.y += 0.012 + i * 0.0007;
        cube.position.x += Math.sin(Date.now() * 0.0003 + i) * 0.0015;
        cube.position.y += Math.cos(Date.now() * 0.0004 + i) * 0.0015;
      });
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      renderer.dispose();
      if (mountRef.current && renderer.domElement.parentNode === mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <motion.section
      id="landing"
      style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div ref={mountRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }} />
      <div className="intro" style={{ position: 'relative', zIndex: 1, textAlign: 'center', background: 'rgba(10,10,30,0.7)', padding: '40px 20px', borderRadius: '16px', boxShadow: '0 4px 32px rgba(0,0,0,0.4)', margin: '0 auto', top: '20vh', maxWidth: 600 }}>
        <h1 style={{ fontSize: '2.8rem', color: '#00bfff', marginBottom: '0.5em' }}>Srii Rohit Prakash</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '1em', color: '#fff' }}>MS CS (AI) | Data Analyst | Full Stack Developer</p>
        <div className="contact-links">
          <a href="mailto:sprakash1@binghamton.edu">Email</a>
          <a href="https://www.linkedin.com/in/sriirohit" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/sriirohit3107" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </motion.section>
  );
};

export default Landing; 
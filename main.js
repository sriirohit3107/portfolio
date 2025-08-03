// THREE.js animated background for landing
const canvas = document.getElementById('three-bg');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);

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
camera.position.z = 6;
function animate() {
  requestAnimationFrame(animate);
  particles.forEach((p, i) => {
    p.position.x += Math.sin(Date.now() * 0.0005 + i) * 0.002;
    p.position.y += Math.cos(Date.now() * 0.0007 + i) * 0.002;
    p.rotation.x += 0.01;
    p.rotation.y += 0.01;
  });
  renderer.render(scene, camera);
}
animate();
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Placeholder: Populate sections (to be implemented)
// document.getElementById('education').innerHTML = ...
// document.getElementById('skills-3d').innerHTML = ...
// document.getElementById('experience-list').innerHTML = ...
// document.getElementById('projects-list').innerHTML = ... 
const planetData = [
  { name: "Mercury", size: 0.38, distance: 4, color: "#8C7853", speed: 4.15, speedMultiplier: 1 },
  { name: "Venus", size: 0.95, distance: 5.5, color: "#FFC649", speed: 1.62, speedMultiplier: 1 },
  { name: "Earth", size: 1, distance: 7, color: "#6B93D6", speed: 1, speedMultiplier: 1 },
  { name: "Mars", size: 0.53, distance: 8.5, color: "#CD5C5C", speed: 0.53, speedMultiplier: 1 },
  { name: "Jupiter", size: 2.5, distance: 12, color: "#D8CA9D", speed: 0.084, speedMultiplier: 1 },
  { name: "Saturn", size: 2.1, distance: 15, color: "#FAD5A5", speed: 0.034, speedMultiplier: 1 },
  { name: "Uranus", size: 1.6, distance: 18, color: "#4FD0E7", speed: 0.05, speedMultiplier: 1 },
  { name: "Neptune", size: 1.5, distance: 21, color: "#4B70DD", speed: 0.04, speedMultiplier: 1 },
  { name: "Pluto", size: 0.8, distance: 24, color: "#AAAAAA", speed: 0.06, speedMultiplier: 1 }
];

const planetInfo = {
  Mercury: "Mercury is the smallest planet and closest to the Sun.",
  Venus: "Venus is the hottest planet with a thick toxic atmosphere.",
  Earth: "Earth is our home with one moon.",
  Mars: "Mars is known as the Red Planet.",
  Jupiter: "Jupiter is the largest planet with many moons and a Great Red Spot.",
  Saturn: "Saturn has beautiful rings made of ice and rock.",
  Uranus: "Uranus rotates on its side and has faint rings.",
  Neptune: "Neptune is the farthest known planet in our solar system.",
  Pluto: "Pluto is a dwarf planet with an icy surface and thin atmosphere."
};

// Scene setup
const scene = new THREE.Scene();

// Create starfield background
function createStarfield() {
  const starGeometry = new THREE.BufferGeometry();
  const starCount = 5000;
  const positions = new Float32Array(starCount * 3);
  const colors = new Float32Array(starCount * 3);

  for (let i = 0; i < starCount; i++) {
    const radius = Math.random() * 500 + 50;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI;

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);

    const color = new THREE.Color();
    const hue = Math.random() * 0.1 + 0.5;
    const saturation = Math.random() * 0.3;
    const lightness = Math.random() * 0.5 + 0.5;
    color.setHSL(hue, saturation, lightness);

    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const starMaterial = new THREE.PointsMaterial({
    size: 2,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: false
  });

  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);
  return stars;
}

const starfield = createStarfield();
scene.background = new THREE.Color(0x000000);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 30, 45);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// AUDIO - SUPER SIMPLE VERSION
const audioElement = document.createElement('audio');
audioElement.id = 'backgroundMusic';
audioElement.loop = true;
audioElement.volume = 0.3;
audioElement.style.display = 'none';
document.body.appendChild(audioElement);

const source1 = document.createElement('source');
source1.src = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
source1.type = 'audio/mp3';
audioElement.appendChild(source1);

const playBtn = document.createElement('button');
playBtn.innerHTML = '▶️ Play Music';
playBtn.style.position = 'absolute';
playBtn.style.bottom = '10px';
playBtn.style.left = '10px';
playBtn.style.zIndex = '1000';
playBtn.style.padding = '10px';
playBtn.style.background = 'black';
playBtn.style.color = 'white';
playBtn.style.border = '1px solid white';
playBtn.style.borderRadius = '5px';
playBtn.style.cursor = 'pointer';
document.body.appendChild(playBtn);

playBtn.addEventListener('click', function() {
  if (audioElement.paused) {
    audioElement.play();
    playBtn.innerHTML = '⏸️ Pause';
  } else {
    audioElement.pause();
    playBtn.innerHTML = '▶️ Play Music';
  }
});

audioElement.addEventListener('error', function(e) {
  console.error('Audio error:', e);
  playBtn.innerHTML = '❌ Audio Error';
});

// Controls & Lighting
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

scene.add(new THREE.AmbientLight(0xffffff, 0.2));
const sunLight = new THREE.PointLight(0xffffff, 2, 100);
sunLight.position.set(0, 0, 0);
scene.add(sunLight);

// Sun
const sun = new THREE.Mesh(
  new THREE.SphereGeometry(1.5, 32, 32),
  new THREE.MeshBasicMaterial({ color: 0xFDB813 })
);
scene.add(sun);

// Planets + Rings + Moon + Orbits
const planets = [], planetGroups = [], moonGroups = [];
planetData.forEach(data => {
  const group = new THREE.Group();
  scene.add(group);
  planetGroups.push(group);

  const geometry = new THREE.SphereGeometry(data.size * 0.5, 32, 32);
  const material = new THREE.MeshStandardMaterial({ color: data.color });
  const planet = new THREE.Mesh(geometry, material);
  planet.position.x = data.distance;
  group.add(planet);
  planets.push(planet);

  // Saturn's ring
  if (data.name === "Saturn") {
    const ringGeo = new THREE.RingGeometry(data.size * 0.55, data.size * 0.95, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.5
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    planet.add(ring);
  }

  // Earth's moon
  if (data.name === "Earth") {
    const moonGroup = new THREE.Group();
    const moonGeo = new THREE.SphereGeometry(0.1, 16, 16);
    const moonMat = new THREE.MeshStandardMaterial({ color: 0xcccccc });
    const moon = new THREE.Mesh(moonGeo, moonMat);
    moon.position.x = 0.5;
    moonGroup.add(moon);
    planet.add(moonGroup);
    moonGroups.push(moonGroup);
  }

  // Orbit ring
  const orbitGeo = new THREE.RingGeometry(data.distance - 0.02, data.distance + 0.02, 64);
  const orbitMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, opacity: 0.2, transparent: true });
  const orbit = new THREE.Mesh(orbitGeo, orbitMat);
  orbit.rotation.x = Math.PI / 2;
  scene.add(orbit);
});

// Tooltip + Raycaster
const tooltip = document.createElement('div');
tooltip.style.position = 'absolute';
tooltip.style.background = 'rgba(0,0,0,0.7)';
tooltip.style.color = 'white';
tooltip.style.padding = '5px 10px';
tooltip.style.borderRadius = '5px';
tooltip.style.display = 'none';
tooltip.style.pointerEvents = 'none';
document.body.appendChild(tooltip);

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
window.addEventListener('mousemove', (e) => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  tooltip.style.left = e.clientX + 10 + 'px';
  tooltip.style.top = e.clientY + 10 + 'px';
});

// Click for Zoom + Info
window.addEventListener('click', () => {
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(planets);
  if (intersects.length > 0) {
    const idx = planets.indexOf(intersects[0].object);
    const planet = planets[idx];
    const info = planetInfo[planetData[idx].name];
    if (info) alert(`${planetData[idx].name}:\n\n${info}`);
    camera.position.set(planet.position.x + 5, planet.position.y + 5, planet.position.z + 5);
    controls.target.copy(planet.position);
  }
});

// Pause/Resume + Speed Sliders
let isPaused = false;
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

pauseBtn.addEventListener('click', () => {
  isPaused = !isPaused;
  pauseBtn.textContent = isPaused ? 'Resume' : 'Pause';
});

resetBtn.addEventListener('click', () => {
  planetData.forEach((data) => {
    data.speedMultiplier = 1;
    const id = data.name.toLowerCase();
    document.getElementById(id).value = 1;
    document.getElementById(`${id}Value`).textContent = '1.0';
  });
});

planetData.forEach((data) => {
  const id = data.name.toLowerCase();
  const slider = document.getElementById(id);
  if (slider) {
    slider.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      data.speedMultiplier = val;
      document.getElementById(`${id}Value`).textContent = val.toFixed(1);
    });
  }
});

// Animate Loop
function animate() {
  requestAnimationFrame(animate);

  sun.rotation.y += 0.005;
  starfield.rotation.y += 0.0001;
  starfield.rotation.x += 0.00005;

  if (!isPaused) {
    planetData.forEach((data, index) => {
      planetGroups[index].rotation.y += data.speed * data.speedMultiplier * 0.01;
      planets[index].rotation.y += 0.01;
    });

    moonGroups.forEach(group => group.rotation.y += 0.05);
  }

  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(planets);
  if (intersects.length > 0) {
    const idx = planets.indexOf(intersects[0].object);
    tooltip.textContent = planetData[idx].name;
    tooltip.style.display = 'block';
  } else {
    tooltip.style.display = 'none';
  }

  controls.update();
  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
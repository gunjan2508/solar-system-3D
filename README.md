# 3D Solar System

Interactive 3D solar system simulation built with Three.js featuring all planets with realistic orbits and interactive controls.

## Features

✅ **Core Requirements:**
- Complete 3D solar system with Sun at center
- All 8 planets (Mercury to Neptune) + Pluto
- Individual speed controls for each planet
- Real-time animation with smooth performance
- Mobile responsive design

✅ **Bonus Features:**
- Pause/Resume animation controls
- 5000+ background stars with rotation
- Planet tooltips on hover
- Detailed planet information on click
- Background music with controls
- Saturn's rings and Earth's moon
- Orbit visualization rings
- Camera controls (zoom, rotate)

## How to Run

⚠️ **Important**: This project requires a local web server due to browser security restrictions.

### Method 1: VS Code Live Server (Recommended)
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Project opens at `http://127.0.0.1:5500`

### Method 2: Python Server
1. Open terminal in project folder
2. Run: `python -m http.server 8000`
3. Open: `http://localhost:8000`

### Method 3: Node.js
1. Install: `npm install -g http-server`
2. Run: `http-server`
3. Open: `http://localhost:8080`

## Controls

- **Mouse**: Rotate and zoom around solar system
- **Speed Sliders**: Adjust individual planet speeds (0x to 5x)
- **Pause Button**: Stop/resume all animations
- **Reset Button**: Return all speeds to normal
- **Music Button**: Play/pause background music
- **Planet Hover**: Shows planet names
- **Planet Click**: Displays detailed information

## Technical Notes

- Built with vanilla JavaScript and Three.js
- Optimized for 60 FPS performance
- Uses hierarchical animation with THREE.Group
- Procedural starfield generation
- Real-time raycasting for interactions

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Demo Video Note

*Background music may not be audible in screen recordings due to system audio capture limitations. The music feature works perfectly when running the project locally.*
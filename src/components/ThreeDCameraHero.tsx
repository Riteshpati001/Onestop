import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'motion/react';
import { Eye, RotateCw, Sparkles, Sliders, Zap } from 'lucide-react';

interface ThreeDCameraHeroProps {
  onInteract?: (info: { focalLength: number; aperture: string }) => void;
}

export const ThreeDCameraHero: React.FC<ThreeDCameraHeroProps> = ({ onInteract }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [focalLength, setFocalLength] = useState<24 | 50 | 85>(50);
  const [aperture, setAperture] = useState<'f1.4' | 'f2.8' | 'f5.6' | 'f11'>('f1.4');
  const [viewMode, setViewMode] = useState<'solid' | 'xray' | 'bokeh'>('solid');
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // References for Three.js objects
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const lensGroupRef = useRef<THREE.Group | null>(null);
  const opticalElementsGroupRef = useRef<THREE.Group | null>(null);
  const apertureBladesGroupRef = useRef<THREE.Group | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const mouseTargetRef = useRef<{ x: number; y: number; isDown: boolean; startX: number; startY: number }>({
    x: 0,
    y: 0,
    isDown: false,
    startX: 0,
    startY: 0,
  });
  const currentRotRef = useRef<{ x: number; y: number }>({ x: 0.15, y: -0.35 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera setup
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);
    cameraRef.current = camera;

    // 3. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    rendererRef.current = renderer;

    container.appendChild(renderer.domElement);

    // 4. Lighting System
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    // Key studio warm light (representing One Stop gold accent)
    const keyLight = new THREE.DirectionalLight(0xf2c94c, 3.5);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    // Rim cool light for crisp lens silhouette
    const rimLight = new THREE.DirectionalLight(0x70a6ff, 2.8);
    rimLight.position.set(-6, 3, -4);
    scene.add(rimLight);

    // Fill light from bottom
    const fillLight = new THREE.PointLight(0xffeedd, 1.8, 15);
    fillLight.position.set(0, -4, 4);
    scene.add(fillLight);

    // 5. Construct 3D Camera Lens Rig
    const lensMasterGroup = new THREE.Group();
    lensGroupRef.current = lensMasterGroup;
    scene.add(lensMasterGroup);

    // Materials
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x18181a,
      metalness: 0.85,
      roughness: 0.25,
    });

    const matteBarrelMat = new THREE.MeshStandardMaterial({
      color: 0x111215,
      metalness: 0.4,
      roughness: 0.65,
    });

    const goldRingMat = new THREE.MeshStandardMaterial({
      color: 0xf2c94c,
      metalness: 0.95,
      roughness: 0.15,
      emissive: 0x6a4f10,
      emissiveIntensity: 0.25,
    });

    const redDotMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      metalness: 0.2,
      roughness: 0.2,
    });

    const rubberGripMat = new THREE.MeshStandardMaterial({
      color: 0x0c0c0e,
      roughness: 0.9,
      metalness: 0.05,
    });

    const opticalGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xeef6ff,
      metalness: 0.05,
      roughness: 0.02,
      transmission: 0.94,
      thickness: 0.8,
      ior: 1.55,
      transparent: true,
      opacity: 0.75,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });

    const innerGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd0f0fd,
      metalness: 0.1,
      roughness: 0.04,
      transmission: 0.88,
      thickness: 0.5,
      ior: 1.62,
      transparent: true,
      opacity: 0.65,
    });

    // Outer Barrel Sections (Main chassis)
    const barrelBack = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 0.7, 48), metalMat);
    barrelBack.rotation.x = Math.PI / 2;
    barrelBack.position.z = -1.6;
    lensMasterGroup.add(barrelBack);

    // Chrome E-Mount ring
    const mountRing = new THREE.Mesh(
      new THREE.CylinderGeometry(1.35, 1.35, 0.2, 48),
      new THREE.MeshStandardMaterial({ color: 0xd0d0d8, metalness: 0.98, roughness: 0.1 })
    );
    mountRing.rotation.x = Math.PI / 2;
    mountRing.position.z = -2.0;
    lensMasterGroup.add(mountRing);

    // Gold Luxury Accent Ring
    const goldRing = new THREE.Mesh(new THREE.TorusGeometry(1.47, 0.04, 24, 64), goldRingMat);
    goldRing.position.z = -1.2;
    lensMasterGroup.add(goldRing);

    // Aperture Selection Ring
    const apertureRing = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.48, 0.5, 48), matteBarrelMat);
    apertureRing.rotation.x = Math.PI / 2;
    apertureRing.position.z = -0.9;
    lensMasterGroup.add(apertureRing);

    // Rubber Focus Ring with knurled ridges
    const focusGripRing = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.52, 1.1, 48), rubberGripMat);
    focusGripRing.rotation.x = Math.PI / 2;
    focusGripRing.position.z = -0.1;
    lensMasterGroup.add(focusGripRing);

    // Individual knurled grip ridges around focus ring
    const ridgeCount = 36;
    for (let i = 0; i < ridgeCount; i++) {
      const angle = (i / ridgeCount) * Math.PI * 2;
      const ridge = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, 1.05, 0.08),
        new THREE.MeshStandardMaterial({ color: 0x1f1f24, roughness: 0.8 })
      );
      ridge.position.set(Math.cos(angle) * 1.54, Math.sin(angle) * 1.54, -0.1);
      ridge.rotation.z = angle;
      lensMasterGroup.add(ridge);
    }

    // Front Barrel Extension
    const frontBarrel = new THREE.Mesh(new THREE.CylinderGeometry(1.68, 1.54, 0.9, 48), metalMat);
    frontBarrel.rotation.x = Math.PI / 2;
    frontBarrel.position.z = 0.8;
    lensMasterGroup.add(frontBarrel);

    // Front Engraved Bezel Ring
    const frontBezel = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.08, 24, 64), metalMat);
    frontBezel.position.z = 1.25;
    lensMasterGroup.add(frontBezel);

    // Front Filter Thread Ring
    const filterRing = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.62, 0.2, 48), metalMat);
    filterRing.rotation.x = Math.PI / 2;
    filterRing.position.z = 1.35;
    lensMasterGroup.add(filterRing);

    // Lens Index Alignment Red Dot
    const redDot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), redDotMat);
    redDot.position.set(0, 1.5, -1.5);
    lensMasterGroup.add(redDot);

    // Gold "G Master" / "ONE STOP" Badge on Lens Barrel
    const badgeGeom = new THREE.BoxGeometry(0.5, 0.25, 0.05);
    const badge = new THREE.Mesh(badgeGeom, goldRingMat);
    badge.position.set(1.5, 0, 0.8);
    badge.rotation.y = Math.PI / 2;
    lensMasterGroup.add(badge);

    // 6. Optical Glass Elements Group (Convex & Concave Elements)
    const opticsGroup = new THREE.Group();
    opticalElementsGroupRef.current = opticsGroup;
    lensMasterGroup.add(opticsGroup);

    // Front Large Aspherical Front Element (Convex)
    const frontGlass = new THREE.Mesh(new THREE.SphereGeometry(1.5, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.35), opticalGlassMat);
    frontGlass.position.z = 0.5;
    opticsGroup.add(frontGlass);

    // Middle ED Glass Element
    const midGlass = new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.4), innerGlassMat);
    midGlass.position.z = -0.3;
    midGlass.rotation.x = Math.PI;
    opticsGroup.add(midGlass);

    // Rear Element
    const rearGlass = new THREE.Mesh(new THREE.SphereGeometry(1.0, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.3), opticalGlassMat);
    rearGlass.position.z = -1.4;
    opticsGroup.add(rearGlass);

    // 7. Dynamic Aperture Iris Blades (8 Metallic Blades that rotate/scale)
    const apertureGroup = new THREE.Group();
    apertureBladesGroupRef.current = apertureGroup;
    apertureGroup.position.z = -0.5;
    lensMasterGroup.add(apertureGroup);

    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x222228,
      metalness: 0.9,
      roughness: 0.3,
      side: THREE.DoubleSide,
    });

    const bladeCount = 8;
    for (let i = 0; i < bladeCount; i++) {
      const angle = (i / bladeCount) * Math.PI * 2;
      const bladeGeom = new THREE.PlaneGeometry(0.7, 0.4);
      const blade = new THREE.Mesh(bladeGeom, bladeMat);
      blade.position.set(Math.cos(angle) * 0.45, Math.sin(angle) * 0.45, (i * 0.005));
      blade.rotation.z = angle + 0.5;
      apertureGroup.add(blade);
    }

    // 8. 3D Floating Cinematic Bokeh Particles / Dust Motes
    const particleCount = 180;
    const particleGeom = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const goldColor = new THREE.Color(0xf2c94c);
    const cyanColor = new THREE.Color(0x93c5fd);
    const whiteColor = new THREE.Color(0xffffff);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;

      const chosenColor = Math.random() > 0.4 ? goldColor : (Math.random() > 0.5 ? cyanColor : whiteColor);
      colors[i * 3] = chosenColor.r;
      colors[i * 3 + 1] = chosenColor.g;
      colors[i * 3 + 2] = chosenColor.b;

      sizes[i] = Math.random() * 0.18 + 0.04;
    }

    particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Create custom circle texture for soft bokeh dots
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.4, 'rgba(255, 255, 255, 0.7)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
    }
    const particleTexture = new THREE.CanvasTexture(canvas);

    const particleMat = new THREE.PointsMaterial({
      size: 0.22,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeom, particleMat);
    particlesRef.current = particles;
    scene.add(particles);

    // Initial position
    lensMasterGroup.rotation.x = currentRotRef.current.x;
    lensMasterGroup.rotation.y = currentRotRef.current.y;

    // 9. Pointer Event Listeners for smooth 3D Orbiting
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      mouseTargetRef.current.isDown = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      mouseTargetRef.current.startX = clientX;
      mouseTargetRef.current.startY = clientY;
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      if (mouseTargetRef.current.isDown) {
        const deltaX = (clientX - mouseTargetRef.current.startX) * 0.005;
        const deltaY = (clientY - mouseTargetRef.current.startY) * 0.005;
        currentRotRef.current.y += deltaX;
        currentRotRef.current.x += deltaY;
        mouseTargetRef.current.startX = clientX;
        mouseTargetRef.current.startY = clientY;
      } else {
        // Subtle mouse parallax
        const rect = container.getBoundingClientRect();
        const normX = ((clientX - rect.left) / rect.width - 0.5) * 2;
        const normY = ((clientY - rect.top) / rect.height - 0.5) * 2;
        mouseTargetRef.current.x = normX * 0.4;
        mouseTargetRef.current.y = normY * 0.3;
      }
    };

    const handlePointerUp = () => {
      mouseTargetRef.current.isDown = false;
    };

    container.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseup', handlePointerUp);

    container.addEventListener('touchstart', handlePointerDown, { passive: true });
    window.addEventListener('touchmove', handlePointerMove, { passive: true });
    window.addEventListener('touchend', handlePointerUp);

    // 10. Responsive Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    // 11. Animation Render Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Idle auto-rotation if enabled & not dragging
      if (isAutoRotating && !mouseTargetRef.current.isDown) {
        currentRotRef.current.y += 0.003;
      }

      // Smooth lerp to mouse parallax target
      const targetRotX = currentRotRef.current.x + mouseTargetRef.current.y;
      const targetRotY = currentRotRef.current.y + mouseTargetRef.current.x;

      if (lensGroupRef.current) {
        lensGroupRef.current.rotation.x += (targetRotX - lensGroupRef.current.rotation.x) * 0.08;
        lensGroupRef.current.rotation.y += (targetRotY - lensGroupRef.current.rotation.y) * 0.08;

        // Subtle gentle breathing float
        lensGroupRef.current.position.y = Math.sin(elapsedTime * 1.5) * 0.08;
      }

      // Swirling particles
      if (particlesRef.current) {
        particlesRef.current.rotation.y = elapsedTime * 0.03;
        particlesRef.current.rotation.x = Math.sin(elapsedTime * 0.02) * 0.05;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 12. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      container.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseup', handlePointerUp);
      container.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerUp);

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [isAutoRotating]);

  // Handle Focal Length change & visual transforms
  useEffect(() => {
    if (!lensGroupRef.current || !cameraRef.current) return;

    // Scale lens barrel length based on focal length
    if (focalLength === 24) {
      lensGroupRef.current.scale.set(1.05, 1.05, 0.85);
      cameraRef.current.position.z = 6.6;
    } else if (focalLength === 50) {
      lensGroupRef.current.scale.set(1.0, 1.0, 1.0);
      cameraRef.current.position.z = 7.2;
    } else if (focalLength === 85) {
      lensGroupRef.current.scale.set(0.95, 0.95, 1.35);
      cameraRef.current.position.z = 7.8;
    }
  }, [focalLength]);

  // Handle Aperture blade iris rotation
  useEffect(() => {
    if (!apertureBladesGroupRef.current) return;
    const iris = apertureBladesGroupRef.current;

    let scale = 1.0;
    if (aperture === 'f1.4') scale = 1.4;
    else if (aperture === 'f2.8') scale = 1.0;
    else if (aperture === 'f5.6') scale = 0.65;
    else if (aperture === 'f11') scale = 0.35;

    iris.scale.set(scale, scale, 1);
  }, [aperture]);

  // Handle View Mode (Solid, X-Ray transparent, Bokeh)
  useEffect(() => {
    if (!lensGroupRef.current) return;

    lensGroupRef.current.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        if (child.material instanceof THREE.MeshStandardMaterial) {
          if (viewMode === 'xray') {
            child.material.transparent = true;
            child.material.opacity = 0.35;
            child.material.wireframe = false;
          } else {
            child.material.transparent = false;
            child.material.opacity = 1.0;
            child.material.wireframe = false;
          }
        }
      }
    });

    if (particlesRef.current) {
      particlesRef.current.visible = viewMode === 'bokeh' || viewMode === 'solid';
    }
  }, [viewMode]);

  return (
    <div
      className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] flex items-center justify-center select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 3D WebGL Canvas Container */}
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing z-10"
        title="Click & Drag to rotate 3D Camera Lens in 360°"
      />

      {/* Floating 3D Interaction Control Island */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 w-[92%] sm:w-auto max-w-xl px-4 py-3 rounded-2xl bg-[#0A0A0A]/85 backdrop-blur-xl border border-white/15 shadow-2xl flex flex-wrap items-center justify-between sm:justify-center gap-3 text-xs"
      >
        {/* Focal Length Selector */}
        <div className="flex items-center gap-1.5 bg-white/[0.04] p-1 rounded-xl border border-white/10">
          <span className="text-[10px] font-mono text-neutral-400 px-1.5 hidden sm:inline">FOCAL:</span>
          {([24, 50, 85] as const).map((fl) => (
            <button
              key={fl}
              onClick={() => setFocalLength(fl)}
              className={`px-2.5 py-1 rounded-lg font-mono text-xs font-semibold transition-all cursor-pointer ${
                focalLength === fl
                  ? 'bg-[#F2C94C] text-[#0A0A0A] shadow-md shadow-[#F2C94C]/20'
                  : 'text-neutral-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {fl}mm
            </button>
          ))}
        </div>

        {/* Aperture Iris Controls */}
        <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-xl border border-white/10">
          <span className="text-[10px] font-mono text-neutral-400 px-1.5 hidden sm:inline">IRIS:</span>
          {(['f1.4', 'f2.8', 'f5.6', 'f11'] as const).map((ap) => (
            <button
              key={ap}
              onClick={() => setAperture(ap)}
              className={`px-2 py-1 rounded-lg font-mono text-[11px] transition-all cursor-pointer ${
                aperture === ap
                  ? 'bg-white/20 text-white font-bold border border-white/25'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              {ap}
            </button>
          ))}
        </div>

        {/* 3D View Mode Switcher */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setViewMode(viewMode === 'solid' ? 'xray' : viewMode === 'xray' ? 'bokeh' : 'solid')}
            className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 ${
              viewMode !== 'solid'
                ? 'bg-[#F2C94C]/20 border-[#F2C94C]/50 text-[#F2C94C]'
                : 'bg-white/[0.04] border-white/10 text-neutral-300 hover:bg-white/10'
            }`}
            title="Switch 3D View Mode (Solid / X-Ray Optical Glass / Cinematic Bokeh)"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="capitalize font-mono text-[11px] hidden sm:inline">{viewMode}</span>
          </button>

          <button
            onClick={() => setIsAutoRotating(!isAutoRotating)}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              isAutoRotating
                ? 'bg-[#F2C94C]/20 border-[#F2C94C]/50 text-[#F2C94C]'
                : 'bg-white/[0.04] border-white/10 text-neutral-400 hover:text-white'
            }`}
            title={isAutoRotating ? 'Pause 3D Auto-Spin' : 'Resume 3D Auto-Spin'}
          >
            <RotateCw className={`w-3.5 h-3.5 ${isAutoRotating ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
          </button>
        </div>
      </motion.div>

      {/* Floating 3D Optical Specification Tag */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="absolute top-6 left-6 hidden lg:block p-3.5 rounded-2xl bg-[#0A0A0A]/70 backdrop-blur-md border border-white/10 text-left font-mono space-y-1 text-xs pointer-events-none"
      >
        <div className="flex items-center gap-2 text-[#F2C94C]">
          <Zap className="w-3.5 h-3.5" />
          <span className="font-bold tracking-wider">3D INTERACTIVE OPTICS</span>
        </div>
        <p className="text-white font-bold text-sm">ONE STOP CINE MASTER {focalLength}mm</p>
        <p className="text-neutral-400 text-[11px]">Aperture: {aperture} • ⌀ 82mm Thread • 8-Blade Iris</p>
        <p className="text-emerald-400 text-[10px] flex items-center gap-1 pt-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span>Real-time WebGL Physics Active</span>
        </p>
      </motion.div>

      {/* Interactive Helper Hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 0.9 : 0.4 }}
        className="absolute bottom-20 right-6 hidden md:flex items-center gap-2 text-[11px] font-mono text-neutral-400 bg-black/40 px-3 py-1.5 rounded-full border border-white/10 pointer-events-none"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#F2C94C]" />
        <span>Drag to orbit 360° • Select focal length</span>
      </motion.div>
    </div>
  );
};

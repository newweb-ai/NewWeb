import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface IridescentRibbonSceneProps {
  scrollProgress: number;
}

export const IridescentRibbonScene: React.FC<IridescentRibbonSceneProps> = ({ scrollProgress }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webGlSupported, setWebGlSupported] = useState(true);

  // Keep a mutable ref of scrollProgress for smooth frame-by-frame interpolation
  const scrollRef = useRef(scrollProgress);
  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect WebGL2 & Software WebGL
    let isSoftwareGl = false;
    try {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (!gl) {
        setWebGlSupported(false);
        return;
      }
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
      setWebGlSupported(false);
      return;
    }

    // 1. Scene & Clean Studio Fog
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#FFFFFF', 0.022);

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 8.8);

    // 3. High Performance Renderer
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      container.appendChild(renderer.domElement);
    } catch (e) {
      console.warn('WebGLRenderer creation failed, using fallback visual:', e);
      setWebGlSupported(false);
      return;
    }

    // Mandatory Procedural Studio Environment Reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // 4. Studio Lighting Rig (Subtle, High-Key, Clean)
    const ambientLight = new THREE.AmbientLight('#ffffff', 1.6);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight('#f5f0ff', '#eaf2ff', 1.5);
    scene.add(hemiLight);

    // Key directional light for crisp specular sweeps across the glass bevels
    const keyLight = new THREE.DirectionalLight('#ffffff', 3.2);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    // Soft Rim fill light
    const fillLight = new THREE.DirectionalLight('#e0e7ff', 1.8);
    fillLight.position.set(-6, 3, 5);
    scene.add(fillLight);

    // Dynamic Prismatic Accent Lights (Cyan, Electric Blue, Violet, Rose)
    const cyanLight = new THREE.PointLight('#38bdf8', 2.8, 20);
    cyanLight.position.set(-2.5, 3.2, 3);
    scene.add(cyanLight);

    const violetLight = new THREE.PointLight('#A855F7', 2.6, 20);
    violetLight.position.set(3.8, -1.8, 2.5);
    scene.add(violetLight);

    const roseLight = new THREE.PointLight('#f472b6', 2.2, 18);
    roseLight.position.set(1.5, 4.2, -1.2);
    scene.add(roseLight);

    // Master Sculptural Group
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // ==========================================
    // 5. Iridescent Optical Glass Material
    // (Matches the reference artwork: thick, glossy, iridescent glass)
    // ==========================================
    const primaryGlassMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      transmission: isSoftwareGl ? 0 : 0.94,
      opacity: isSoftwareGl ? 0.42 : 1.0,
      transparent: true,
      roughness: 0.04,
      metalness: 0.05,
      ior: 1.54,
      thickness: 2.4, // Thick optical glass
      specularIntensity: 1.0,
      specularColor: new THREE.Color('#FFFFFF'),
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      iridescence: 1.0, // Prismatic thin-film dispersion
      iridescenceIOR: 1.44,
      iridescenceThicknessRange: [160, 520], // Cyan, violet, pink, gold sheen
      attenuationColor: new THREE.Color('#e0e8ff'),
      attenuationDistance: 2.4,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    const coreGlassMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      transmission: isSoftwareGl ? 0 : 0.92,
      opacity: isSoftwareGl ? 0.4 : 0.95,
      transparent: true,
      roughness: 0.08,
      metalness: 0.04,
      ior: 1.48,
      thickness: 1.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.95,
      iridescenceIOR: 1.38,
      iridescenceThicknessRange: [140, 440],
      attenuationColor: new THREE.Color('#f3e8ff'),
      attenuationDistance: 2.0,
      depthWrite: false
    });

    const platformGlassMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F8FAFF'),
      transmission: isSoftwareGl ? 0 : 0.88,
      opacity: isSoftwareGl ? 0.35 : 0.85,
      transparent: true,
      roughness: 0.1,
      metalness: 0.08,
      ior: 1.5,
      clearcoat: 0.9,
      depthWrite: false
    });

    // ==========================================
    // 6. 3D Architectural Sculptural Forms
    // (A) Main Helical Glass Ribbon Loop
    // (B) Luminous Inner Core Orb
    // (C) Sweeping Outer Glass Fin / Wing
    // (D) Concentric Curved Glass Pedestal Platform
    // ==========================================

    // A. Main Helical Glass Ribbon Loop (Voluptuous, smooth rounded profile)
    const mainLoopPoints = [
      new THREE.Vector3(1.8, 1.9, 0.3),
      new THREE.Vector3(2.6, 0.4, -0.6),
      new THREE.Vector3(1.8, -1.6, -0.8),
      new THREE.Vector3(0.5, -2.1, 0.2),
      new THREE.Vector3(-0.6, -1.3, 1.1),
      new THREE.Vector3(-0.2, 0.5, 1.3),
      new THREE.Vector3(1.1, 1.6, 0.7),
      new THREE.Vector3(2.3, 1.1, -0.2),
      new THREE.Vector3(2.4, -0.8, -0.9),
      new THREE.Vector3(1.3, -1.9, -0.2),
      new THREE.Vector3(0.1, -1.2, 0.7),
      new THREE.Vector3(0.6, 0.8, 1.0),
      new THREE.Vector3(1.8, 1.9, 0.3)
    ];
    const mainSpline = new THREE.CatmullRomCurve3(mainLoopPoints, true, 'centripetal');
    // Using a thick rounded tube geometry (radius 0.38) for substantial optical glass volume
    const mainLoopGeom = new THREE.TubeGeometry(mainSpline, 240, 0.38, 24, true);
    const mainLoopMesh = new THREE.Mesh(mainLoopGeom, primaryGlassMaterial);
    masterGroup.add(mainLoopMesh);

    // B. Luminous Spherical Core Orb (Nestled inside the core of the loop as seen in the reference)
    const coreOrbGeom = new THREE.SphereGeometry(1.22, 48, 48);
    const coreOrbMesh = new THREE.Mesh(coreOrbGeom, coreGlassMaterial);
    coreOrbMesh.position.set(1.2, -0.25, 0.1);
    masterGroup.add(coreOrbMesh);

    // Internal soft light inside the core orb for that ethereal translucent glow
    const corePointLight = new THREE.PointLight('#a855f7', 1.8, 8);
    corePointLight.position.set(1.2, -0.25, 0.1);
    masterGroup.add(corePointLight);

    // C. Sweeping Outer Glass Wing / Petal (Arcs outward from top-right down along the back)
    const wingPoints = [
      new THREE.Vector3(-0.4, 2.3, 0.6),
      new THREE.Vector3(1.2, 2.1, -0.2),
      new THREE.Vector3(2.5, 0.8, -1.1),
      new THREE.Vector3(2.8, -1.1, -0.9),
      new THREE.Vector3(1.8, -2.4, 0.1),
      new THREE.Vector3(0.2, -2.6, 0.9),
      new THREE.Vector3(-1.0, -1.8, 1.2),
      new THREE.Vector3(-0.4, 2.3, 0.6)
    ];
    const wingSpline = new THREE.CatmullRomCurve3(wingPoints, true, 'centripetal');
    const wingGeom = new THREE.TubeGeometry(wingSpline, 180, 0.22, 20, true);
    const wingMesh = new THREE.Mesh(wingGeom, primaryGlassMaterial);
    masterGroup.add(wingMesh);

    // D. Curved Tiered Glass Pedestal Platform (Sweeps across the lower canvas as in reference)
    const platformGroup = new THREE.Group();
    platformGroup.position.set(1.4, -2.8, 0.2);
    platformGroup.rotation.set(0.35, -0.2, 0.05);

    // Tier 1: Outer Glass Curve Ring
    const tier1Geom = new THREE.CylinderGeometry(3.6, 3.8, 0.22, 64, 1, true);
    const tier1Mesh = new THREE.Mesh(tier1Geom, platformGlassMaterial);
    platformGroup.add(tier1Mesh);

    // Tier 2: Inner Stepped Rim
    const tier2Geom = new THREE.CylinderGeometry(2.9, 3.0, 0.16, 64, 1, true);
    const tier2Mesh = new THREE.Mesh(tier2Geom, platformGlassMaterial);
    tier2Mesh.position.y = 0.12;
    platformGroup.add(tier2Mesh);

    masterGroup.add(platformGroup);

    // Soft Radial Ground Contact Shadow / Caustic Glow
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 512;
    shadowCanvas.height = 512;
    const shCtx = shadowCanvas.getContext('2d')!;
    const shGrad = shCtx.createRadialGradient(256, 256, 30, 256, 256, 250);
    shGrad.addColorStop(0, 'rgba(98, 87, 255, 0.24)');
    shGrad.addColorStop(0.35, 'rgba(168, 85, 247, 0.12)');
    shGrad.addColorStop(0.7, 'rgba(56, 189, 248, 0.06)');
    shGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    shCtx.fillStyle = shGrad;
    shCtx.fillRect(0, 0, 512, 512);

    const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(9.6, 9.6),
      new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        opacity: 0.75,
        depthWrite: false
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(1.5, -3.2, 0);
    masterGroup.add(shadowPlane);

    // ==========================================
    // 7. Desktop Cursor Tracking & Smooth Inertia
    // ==========================================
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      mouse.targetX = (cx / rect.width - 0.5) * 2;
      mouse.targetY = -(cy / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove);

    // ==========================================
    // 8. Continuous Scroll-Driven 3D Choreography
    // (Reversible in Both Directions!)
    // ==========================================
    let frameId = 0;
    const clock = new THREE.Clock();

    const render = () => {
      const dt = Math.min(clock.getDelta(), 0.1);
      const time = clock.getElapsedTime();

      // Smooth cursor damping (restrained, luxurious parallax)
      mouse.x = THREE.MathUtils.damp(mouse.x, mouse.targetX, 3.2, dt);
      mouse.y = THREE.MathUtils.damp(mouse.y, mouse.targetY, 3.2, dt);

      // Slow fluid continuous breathing & floating rotation
      const idleFloatY = Math.sin(time * 0.42) * 0.09;
      const idleRotation = time * 0.07;

      const scroll = scrollRef.current;
      const isMobile = container.clientWidth < 1024;

      // Hero Position (Matching Reference Artwork: Grand helical glass form on right, pedestal at base)
      let targetX = isMobile ? 0.0 : 1.45;
      let targetY = (isMobile ? 0.25 : 0.0) + idleFloatY;
      let targetZ = 0.0;
      let targetRotX = mouse.y * 0.15 + Math.sin(time * 0.3) * 0.04;
      let targetRotY = idleRotation + mouse.x * 0.22;
      let targetRotZ = 0.02;
      let targetScale = isMobile ? 0.72 : 1.05;

      // Scroll Phase Evolution Across the Page
      if (scroll > 0.08 && scroll <= 0.38) {
        // Services: The ribbon gently expands and flows toward center-right as a majestic wave
        const t = (scroll - 0.08) / 0.30;
        targetX = THREE.MathUtils.lerp(targetX, isMobile ? 0.0 : 0.3, t);
        targetY = THREE.MathUtils.lerp(targetY, -0.25, t);
        targetZ = THREE.MathUtils.lerp(0.0, 0.5, t);
        targetRotY = idleRotation + t * 1.3;
        targetRotX = 0.22 + mouse.y * 0.12;
        targetRotZ = -0.12 * t;
        targetScale = THREE.MathUtils.lerp(targetScale, 1.2, t);
      } else if (scroll > 0.38 && scroll <= 0.72) {
        // Process & Team: The sculpture unrolls and recedes along the perimeter, framing the cards
        const t = (scroll - 0.38) / 0.34;
        targetX = THREE.MathUtils.lerp(0.3, isMobile ? 0.0 : -1.3, t);
        targetY = THREE.MathUtils.lerp(-0.25, 0.35, t);
        targetZ = THREE.MathUtils.lerp(0.5, -1.0, t);
        targetRotY = idleRotation + 1.3 + t * 1.5;
        targetRotX = -0.08 + mouse.y * 0.12;
        targetScale = THREE.MathUtils.lerp(1.2, 0.88, t);
      } else if (scroll > 0.72) {
        // Final CTA: Returns gracefully beside the Book Your Free Demo invitation
        const t = (scroll - 0.72) / 0.28;
        targetX = THREE.MathUtils.lerp(-1.3, isMobile ? 0.0 : 1.6, t);
        targetY = THREE.MathUtils.lerp(0.35, -0.1, t) + idleFloatY;
        targetZ = -0.2;
        targetScale = 0.92;
        targetRotY = idleRotation + 3.2 + mouse.x * 0.18;
      }

      // Smoothly Damp Master Group Transforms
      masterGroup.position.x = THREE.MathUtils.damp(masterGroup.position.x, targetX, 3.2, dt);
      masterGroup.position.y = THREE.MathUtils.damp(masterGroup.position.y, targetY, 3.2, dt);
      masterGroup.position.z = THREE.MathUtils.damp(masterGroup.position.z, targetZ, 3.2, dt);

      masterGroup.rotation.x = THREE.MathUtils.damp(masterGroup.rotation.x, targetRotX, 2.8, dt);
      masterGroup.rotation.y = THREE.MathUtils.damp(masterGroup.rotation.y, targetRotY, 2.8, dt);
      masterGroup.rotation.z = THREE.MathUtils.damp(masterGroup.rotation.z, targetRotZ, 2.8, dt);

      const curScale = THREE.MathUtils.damp(masterGroup.scale.x, targetScale, 3.0, dt);
      masterGroup.scale.set(curScale, curScale, curScale);

      // Subtle breathing counter-pulsing of core orb
      const orbScale = 1.0 + Math.sin(time * 0.8) * 0.03;
      coreOrbMesh.scale.set(orbScale, orbScale, orbScale);

      // Animate Light Orbits for Dynamic Rainbow / Iridescent Refractions
      cyanLight.position.x = Math.cos(time * 0.45) * 4.2;
      cyanLight.position.y = Math.sin(time * 0.55) * 3.4;
      violetLight.position.x = Math.sin(time * 0.4) * 4.6;
      violetLight.position.z = Math.cos(time * 0.35) * 3.6;
      roseLight.position.y = Math.cos(time * 0.3) * 4.0;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);

    // Responsive Resize Handler
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }

      mainLoopGeom.dispose();
      primaryGlassMaterial.dispose();
      coreOrbGeom.dispose();
      coreGlassMaterial.dispose();
      wingGeom.dispose();
      tier1Geom.dispose();
      tier2Geom.dispose();
      platformGlassMaterial.dispose();
      shadowPlane.geometry.dispose();
      (shadowPlane.material as THREE.Material).dispose();
      renderer.dispose();
    };
  }, []);

  if (!webGlSupported) {
    // High-fidelity fallback using the user's reference image
    return (
      <div className="absolute inset-0 flex items-center justify-end pr-8 sm:pr-16 pointer-events-none">
        <div className="relative w-full max-w-2xl aspect-video">
          <img
            src="/assets/aistudio/7fdb3893-2efa-45d5-8dfd-6138849fc920_833359ed.png"
            alt="NewWeb Sculptural Glass Background"
            className="w-full h-full object-contain filter drop-shadow-2xl animate-float-gentle opacity-95"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};

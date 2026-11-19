import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface ThreeRibbonSceneProps {
  scrollProgress?: number;
  activeSection?: string;
}

export const ThreeRibbonScene: React.FC<ThreeRibbonSceneProps> = ({
  scrollProgress = 0,
  activeSection = 'home'
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webGlSupported, setWebGlSupported] = useState(true);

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

    // Scene Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#FFFFFF', 0.038);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.8);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Mandatory Studio Environment Reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Lighting Rig (Warm/Cool Contrast with Studio Soft Refractions)
    const ambientLight = new THREE.AmbientLight('#f8faff', 1.2);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight('#f3eeff', '#eaf2ff', 1.4);
    scene.add(hemiLight);

    // Key Light
    const keyLight = new THREE.DirectionalLight('#ffffff', 2.8);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    // Accent Light 1 (Electric Blue)
    const electricLight = new THREE.PointLight('#6257FF', 3.2, 18);
    electricLight.position.set(-3, 2, 2.5);
    scene.add(electricLight);

    // Accent Light 2 (Soft Violet / Magenta)
    const purpleLight = new THREE.PointLight('#A855F7', 3.0, 18);
    purpleLight.position.set(3.5, -2, 2);
    scene.add(purpleLight);

    // Accent Light 3 (Cyan Refraction Rim)
    const cyanLight = new THREE.PointLight('#38bdf8', 2.5, 16);
    cyanLight.position.set(0, 4, -2);
    scene.add(cyanLight);

    // Master Group for 3D Elements
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // ==========================================
    // 1. Procedural Flowing Glass Ribbon (Abstract N/W Shape)
    // ==========================================
    // Generate an organic 3D spline curve matching the reference sculpture
    const curvePoints = [
      new THREE.Vector3(0.4, 2.4, 0.2),
      new THREE.Vector3(1.6, 1.8, -0.6),
      new THREE.Vector3(1.9, 0.2, -1.0),
      new THREE.Vector3(0.9, -1.4, -0.3),
      new THREE.Vector3(-0.6, -2.1, 0.4),
      new THREE.Vector3(-1.8, -1.2, 1.2),
      new THREE.Vector3(-1.2, 0.6, 1.1),
      new THREE.Vector3(0.2, 1.6, 0.2),
      new THREE.Vector3(1.7, 0.4, -0.4),
      new THREE.Vector3(1.5, -1.6, 0.5),
      new THREE.Vector3(0.0, -2.2, 0.2),
      new THREE.Vector3(-1.4, -1.6, -0.6),
      new THREE.Vector3(-1.6, 0.2, -0.8),
      new THREE.Vector3(-0.4, 1.9, 0.3),
      new THREE.Vector3(0.4, 2.4, 0.2)
    ];

    const ribbonSpline = new THREE.CatmullRomCurve3(curvePoints, true, 'centripetal');

    // Create a twisted, smooth flat ribbon BufferGeometry along the curve
    const ribbonSegments = 220;
    const ribbonWidth = 0.68;
    const ribbonPositions: number[] = [];
    const ribbonNormals: number[] = [];
    const ribbonUvs: number[] = [];
    const ribbonIndices: number[] = [];

    const up = new THREE.Vector3(0, 1, 0);
    const tangent = new THREE.Vector3();
    const normal = new THREE.Vector3();
    const binormal = new THREE.Vector3();

    for (let i = 0; i <= ribbonSegments; i++) {
      const t = i / ribbonSegments;
      const point = ribbonSpline.getPointAt(t);
      ribbonSpline.getTangentAt(t, tangent).normalize();

      // Compute consistent perpendicular normal and binormal
      binormal.crossVectors(tangent, up).normalize();
      if (binormal.lengthSq() < 0.001) {
        binormal.set(1, 0, 0);
      }
      normal.crossVectors(tangent, binormal).normalize();

      // Add a progressive twist along the ribbon for dynamic reflections
      const twistAngle = t * Math.PI * 4.2;
      const cosTwist = Math.cos(twistAngle);
      const sinTwist = Math.sin(twistAngle);
      const twistedBinormal = binormal.clone().multiplyScalar(cosTwist).add(normal.clone().multiplyScalar(sinTwist)).normalize();

      // Width modulation: slight taper at crests
      const currentWidth = ribbonWidth * (0.85 + 0.25 * Math.sin(t * Math.PI * 5));

      // Left and right edges of ribbon strip
      const p1 = point.clone().add(twistedBinormal.clone().multiplyScalar(currentWidth * 0.5));
      const p2 = point.clone().add(twistedBinormal.clone().multiplyScalar(-currentWidth * 0.5));

      ribbonPositions.push(p1.x, p1.y, p1.z);
      ribbonPositions.push(p2.x, p2.y, p2.z);

      // Ribbon face normal
      const faceNormal = normal.clone().multiplyScalar(cosTwist).sub(binormal.clone().multiplyScalar(sinTwist)).normalize();
      ribbonNormals.push(faceNormal.x, faceNormal.y, faceNormal.z);
      ribbonNormals.push(faceNormal.x, faceNormal.y, faceNormal.z);

      ribbonUvs.push(t, 0);
      ribbonUvs.push(t, 1);
    }

    for (let i = 0; i < ribbonSegments; i++) {
      const a = i * 2;
      const b = i * 2 + 1;
      const c = (i + 1) * 2;
      const d = (i + 1) * 2 + 1;

      // Two triangles per quad (double sided rendering)
      ribbonIndices.push(a, b, c);
      ribbonIndices.push(b, d, c);
    }

    const ribbonGeometry = new THREE.BufferGeometry();
    ribbonGeometry.setAttribute('position', new THREE.Float32BufferAttribute(ribbonPositions, 3));
    ribbonGeometry.setAttribute('normal', new THREE.Float32BufferAttribute(ribbonNormals, 3));
    ribbonGeometry.setAttribute('uv', new THREE.Float32BufferAttribute(ribbonUvs, 2));
    ribbonGeometry.setIndex(ribbonIndices);
    ribbonGeometry.computeVertexNormals();

    // Glossy Iridescent Glass Material (matching the attached reference image)
    const glassRibbonMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      transmission: isSoftwareGl ? 0 : 0.92,
      opacity: isSoftwareGl ? 0.38 : 1.0,
      transparent: true,
      roughness: 0.06,
      metalness: 0.05,
      ior: 1.54,
      thickness: 1.4,
      specularIntensity: 1.0,
      specularColor: new THREE.Color('#ffffff'),
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      iridescence: 0.95,
      iridescenceIOR: 1.42,
      iridescenceThicknessRange: [120, 420],
      attenuationColor: new THREE.Color('#e0e7ff'),
      attenuationDistance: 1.2,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    const mainRibbonMesh = new THREE.Mesh(ribbonGeometry, glassRibbonMaterial);
    mainRibbonMesh.scale.set(1.15, 1.15, 1.15);
    masterGroup.add(mainRibbonMesh);

    // Secondary subtle companion ribbon (inner helix flow)
    const companionPoints = [
      new THREE.Vector3(-0.2, 1.8, 0.4),
      new THREE.Vector3(1.1, 1.2, -0.3),
      new THREE.Vector3(1.4, -0.2, -0.6),
      new THREE.Vector3(0.5, -1.4, 0.2),
      new THREE.Vector3(-0.9, -1.2, 0.8),
      new THREE.Vector3(-1.2, 0.3, 0.5),
      new THREE.Vector3(-0.2, 1.8, 0.4)
    ];
    const companionSpline = new THREE.CatmullRomCurve3(companionPoints, true);
    const companionTubeGeom = new THREE.TubeGeometry(companionSpline, 100, 0.06, 16, true);
    const companionMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#93c5fd'),
      transmission: isSoftwareGl ? 0 : 0.85,
      opacity: isSoftwareGl ? 0.4 : 0.9,
      transparent: true,
      roughness: 0.1,
      metalness: 0.1,
      ior: 1.48,
      clearcoat: 1.0,
      iridescence: 0.8,
      iridescenceIOR: 1.35,
      iridescenceThicknessRange: [100, 300],
      depthWrite: false
    });
    const companionMesh = new THREE.Mesh(companionTubeGeom, companionMaterial);
    masterGroup.add(companionMesh);

    // ==========================================
    // 2. Integrated Semi-Transparent 3D Digital Interface Elements
    // (As requested: hints of website interfaces, online store, and AI chat,
    // integrated organically into the 3D space rather than standalone 2D cards)
    // ==========================================
    const uiElementsGroup = new THREE.Group();
    masterGroup.add(uiElementsGroup);

    // A. Translucent Website Interface Plane (Minimalist glass viewport mockup)
    const webPlaneGeom = new THREE.PlaneGeometry(1.6, 1.0);
    const webPlaneMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      transmission: isSoftwareGl ? 0 : 0.88,
      opacity: 0.85,
      transparent: true,
      roughness: 0.12,
      clearcoat: 0.8,
      ior: 1.45,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const webPlane = new THREE.Mesh(webPlaneGeom, webPlaneMat);
    webPlane.position.set(-1.8, 0.4, 0.5);
    webPlane.rotation.set(0.1, 0.45, -0.05);

    // Inner wireframe header & lines on the web plane
    const wireHeaderGeom = new THREE.PlaneGeometry(1.4, 0.12);
    const wireHeaderMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#6257FF'),
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide
    });
    const wireHeader = new THREE.Mesh(wireHeaderGeom, wireHeaderMat);
    wireHeader.position.set(0, 0.36, 0.02);
    webPlane.add(wireHeader);

    // Wireframe content blocks
    const wireBlockGeom1 = new THREE.PlaneGeometry(0.85, 0.5);
    const wireBlockMat1 = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#38bdf8'),
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide
    });
    const wireBlock1 = new THREE.Mesh(wireBlockGeom1, wireBlockMat1);
    wireBlock1.position.set(-0.27, -0.05, 0.02);
    webPlane.add(wireBlock1);

    const wireBlockGeom2 = new THREE.PlaneGeometry(0.45, 0.5);
    const wireBlockMat2 = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#A855F7'),
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide
    });
    const wireBlock2 = new THREE.Mesh(wireBlockGeom2, wireBlockMat2);
    wireBlock2.position.set(0.47, -0.05, 0.02);
    webPlane.add(wireBlock2);

    uiElementsGroup.add(webPlane);

    // B. Translucent E-commerce Pedestal / Product Showcase Hint
    const storePedestalGeom = new THREE.CylinderGeometry(0.55, 0.55, 0.12, 32);
    const storePedestalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F3EEFF'),
      transmission: isSoftwareGl ? 0 : 0.85,
      opacity: 0.8,
      transparent: true,
      roughness: 0.08,
      clearcoat: 1.0,
      ior: 1.45,
      depthWrite: false
    });
    const storePedestal = new THREE.Mesh(storePedestalGeom, storePedestalMat);
    storePedestal.position.set(2.0, -1.2, 0.2);
    storePedestal.rotation.set(0.4, -0.3, 0.1);

    // Floating gem/product icon atop pedestal
    const gemGeom = new THREE.OctahedronGeometry(0.24, 0);
    const gemMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#6257FF'),
      transmission: isSoftwareGl ? 0 : 0.75,
      opacity: 0.95,
      transparent: true,
      roughness: 0.05,
      metalness: 0.2,
      ior: 1.6,
      clearcoat: 1.0,
      depthWrite: false
    });
    const gemMesh = new THREE.Mesh(gemGeom, gemMat);
    gemMesh.position.set(0, 0.35, 0);
    storePedestal.add(gemMesh);

    uiElementsGroup.add(storePedestal);

    // C. Translucent AI Chat Interface Bubbles
    const chatGroup = new THREE.Group();
    chatGroup.position.set(1.9, 1.4, 0.8);
    chatGroup.rotation.set(-0.1, -0.35, 0.05);

    const bubbleGeom1 = new THREE.PlaneGeometry(1.2, 0.42);
    const bubbleMat1 = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      transmission: isSoftwareGl ? 0 : 0.85,
      opacity: 0.9,
      transparent: true,
      roughness: 0.1,
      clearcoat: 0.9,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const bubbleMesh1 = new THREE.Mesh(bubbleGeom1, bubbleMat1);
    bubbleMesh1.position.set(0, 0.3, 0);

    // Chat text line indicator inside bubble
    const chatLine1 = new THREE.Mesh(
      new THREE.PlaneGeometry(0.8, 0.06),
      new THREE.MeshBasicMaterial({ color: '#6257FF', transparent: true, opacity: 0.6, side: THREE.DoubleSide })
    );
    chatLine1.position.set(-0.1, 0.04, 0.02);
    bubbleMesh1.add(chatLine1);

    const chatLine2 = new THREE.Mesh(
      new THREE.PlaneGeometry(0.5, 0.05),
      new THREE.MeshBasicMaterial({ color: '#A855F7', transparent: true, opacity: 0.4, side: THREE.DoubleSide })
    );
    chatLine2.position.set(-0.25, -0.06, 0.02);
    bubbleMesh1.add(chatLine2);

    // Response bubble
    const bubbleGeom2 = new THREE.PlaneGeometry(1.0, 0.36);
    const bubbleMat2 = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#EAF2FF'),
      transmission: isSoftwareGl ? 0 : 0.85,
      opacity: 0.9,
      transparent: true,
      roughness: 0.1,
      clearcoat: 0.9,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const bubbleMesh2 = new THREE.Mesh(bubbleGeom2, bubbleMat2);
    bubbleMesh2.position.set(0.2, -0.25, 0.15);

    const chatResponseLine = new THREE.Mesh(
      new THREE.PlaneGeometry(0.7, 0.06),
      new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.7, side: THREE.DoubleSide })
    );
    chatResponseLine.position.set(0, 0, 0.02);
    bubbleMesh2.add(chatResponseLine);

    chatGroup.add(bubbleMesh1);
    chatGroup.add(bubbleMesh2);
    uiElementsGroup.add(chatGroup);

    // D. Translucent Search / SEO Graph Nodes
    const seoGroup = new THREE.Group();
    seoGroup.position.set(-2.2, -1.3, 0.6);
    seoGroup.rotation.set(0.15, 0.4, 0);

    const nodeCount = 5;
    const nodeCoords = [
      new THREE.Vector3(-0.4, -0.2, 0),
      new THREE.Vector3(-0.1, 0.2, 0.1),
      new THREE.Vector3(0.3, -0.1, 0),
      new THREE.Vector3(0.5, 0.35, -0.1),
      new THREE.Vector3(0.8, 0.0, 0.1)
    ];

    const nodeGeom = new THREE.SphereGeometry(0.08, 16, 16);
    const nodeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#6257FF'),
      roughness: 0.1,
      clearcoat: 1.0,
      metalness: 0.2
    });

    nodeCoords.forEach((pos, idx) => {
      const node = new THREE.Mesh(nodeGeom, nodeMat);
      node.position.copy(pos);
      seoGroup.add(node);

      if (idx > 0) {
        const lineGeom = new THREE.BufferGeometry().setFromPoints([nodeCoords[idx - 1], pos]);
        const lineMat = new THREE.LineBasicMaterial({
          color: idx % 2 === 0 ? '#A855F7' : '#38bdf8',
          transparent: true,
          opacity: 0.45,
          linewidth: 2
        });
        const line = new THREE.Line(lineGeom, lineMat);
        seoGroup.add(line);
      }
    });
    uiElementsGroup.add(seoGroup);

    // ==========================================
    // 3. Subtle Floating Glass Droplets & Iridescent Particles
    // ==========================================
    const particleCount = 42;
    const particleGeom = new THREE.SphereGeometry(0.045, 12, 12);
    const particleMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      transmission: isSoftwareGl ? 0 : 0.8,
      opacity: 0.75,
      transparent: true,
      roughness: 0.1,
      ior: 1.45,
      iridescence: 0.9,
      iridescenceIOR: 1.35,
      clearcoat: 1.0
    });

    const particles: { mesh: THREE.Mesh; basePos: THREE.Vector3; speed: number; phase: number }[] = [];
    for (let i = 0; i < particleCount; i++) {
      const pMesh = new THREE.Mesh(particleGeom, particleMat);
      const radius = 2.2 + Math.random() * 2.8;
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 5.2;
      const z = (Math.random() - 0.5) * 4.0;
      const basePos = new THREE.Vector3(Math.cos(angle) * radius, y, z);
      pMesh.position.copy(basePos);
      const scale = 0.5 + Math.random() * 0.9;
      pMesh.scale.set(scale, scale, scale);

      masterGroup.add(pMesh);
      particles.push({
        mesh: pMesh,
        basePos,
        speed: 0.4 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2
      });
    }

    // ==========================================
    // 4. Cursor / Mouse Parallax Tracking
    // ==========================================
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;
      mouse.targetX = (clientX / rect.width - 0.5) * 2;
      mouse.targetY = -(clientY / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove);

    // ==========================================
    // 5. Animation Loop with Exponential Damping & Scroll Evolution
    // ==========================================
    let frameId = 0;
    let clock = new THREE.Clock();

    const render = () => {
      const dt = Math.min(clock.getDelta(), 0.1);
      const time = clock.getElapsedTime();

      // Smooth mouse damping
      mouse.x = THREE.MathUtils.damp(mouse.x, mouse.targetX, 4.0, dt);
      mouse.y = THREE.MathUtils.damp(mouse.y, mouse.targetY, 4.0, dt);

      // Continuous gentle idle breathing & floating
      const idleFloatY = Math.sin(time * 0.85) * 0.12;
      const idleRotation = time * 0.18;

      // Section-specific dynamic choreographies based on scroll progress
      // Progress ranges:
      // 0.0 - 0.20: Hero
      // 0.20 - 0.40: Services
      // 0.40 - 0.60: How We Work
      // 0.60 - 0.80: Portfolio
      // 0.80 - 1.00: Final CTA
      const scroll = scrollProgress;

      // Target positions & rotations based on scroll
      let targetGroupX = 1.35; // Positioned gracefully on right for desktop hero
      let targetGroupY = 0.0 + idleFloatY;
      let targetGroupZ = 0.0;
      let targetRotX = mouse.y * 0.25;
      let targetRotY = idleRotation + mouse.x * 0.35;
      let targetRotZ = 0;
      let targetScale = 1.0;

      // UI Elements visibility & highlights
      let targetWebOpacity = 0.2;
      let targetStoreOpacity = 0.2;
      let targetChatOpacity = 0.2;
      let targetSeoOpacity = 0.2;

      // Responsive adjustment: if viewport is narrower, center the 3D ribbon
      if (container.clientWidth < 1024) {
        targetGroupX = 0.0;
        targetGroupY = 0.4 + idleFloatY;
        targetScale = 0.78;
      }

      if (scroll > 0.05 && scroll <= 0.30) {
        // Services: Ribbon unfolds toward web & e-commerce
        const t = (scroll - 0.05) / 0.25;
        targetGroupX = THREE.MathUtils.lerp(targetGroupX, 0.4, t);
        targetGroupY = THREE.MathUtils.lerp(targetGroupY, -0.2, t);
        targetRotY = idleRotation + t * 1.2 + mouse.x * 0.3;
        targetRotX = 0.2 + mouse.y * 0.2;
        targetWebOpacity = 0.85;
        targetStoreOpacity = 0.85;
      } else if (scroll > 0.30 && scroll <= 0.55) {
        // How We Work / AI Solutions: Ribbon twists into dynamic conversational flow
        const t = (scroll - 0.30) / 0.25;
        targetGroupX = THREE.MathUtils.lerp(0.4, -0.6, t);
        targetGroupY = THREE.MathUtils.lerp(-0.2, 0.3, t);
        targetRotY = idleRotation + 1.8 + t * 1.5;
        targetRotZ = 0.25;
        targetChatOpacity = 0.9;
        targetSeoOpacity = 0.8;
      } else if (scroll > 0.55 && scroll <= 0.80) {
        // Portfolio: Ribbon recedes gracefully into the background
        const t = (scroll - 0.55) / 0.25;
        targetGroupX = THREE.MathUtils.lerp(-0.6, 1.2, t);
        targetGroupY = 0.0;
        targetGroupZ = THREE.MathUtils.lerp(0.0, -1.8, t);
        targetScale = THREE.MathUtils.lerp(1.0, 0.65, t);
        targetRotY = idleRotation + 3.2;
        targetWebOpacity = 0.15;
        targetStoreOpacity = 0.15;
        targetChatOpacity = 0.15;
        targetSeoOpacity = 0.15;
      } else if (scroll > 0.80) {
        // Final CTA: Ribbon returns in compact elegant jewel composition
        const t = (scroll - 0.80) / 0.20;
        targetGroupX = THREE.MathUtils.lerp(1.2, 1.6, t);
        targetGroupY = -0.1 + idleFloatY;
        targetGroupZ = 0.2;
        targetScale = 0.82;
        targetRotY = idleRotation + 4.5 + mouse.x * 0.25;
        targetRotX = -0.15 + mouse.y * 0.2;
      }

      // Smoothly damp Master Group transforms
      masterGroup.position.x = THREE.MathUtils.damp(masterGroup.position.x, targetGroupX, 3.5, dt);
      masterGroup.position.y = THREE.MathUtils.damp(masterGroup.position.y, targetGroupY, 3.5, dt);
      masterGroup.position.z = THREE.MathUtils.damp(masterGroup.position.z, targetGroupZ, 3.5, dt);

      masterGroup.rotation.x = THREE.MathUtils.damp(masterGroup.rotation.x, targetRotX, 3.0, dt);
      masterGroup.rotation.y = THREE.MathUtils.damp(masterGroup.rotation.y, targetRotY, 3.0, dt);
      masterGroup.rotation.z = THREE.MathUtils.damp(masterGroup.rotation.z, targetRotZ, 3.0, dt);

      const curScale = THREE.MathUtils.damp(masterGroup.scale.x, targetScale, 3.0, dt);
      masterGroup.scale.set(curScale, curScale, curScale);

      // Animate secondary companion mesh
      companionMesh.rotation.y = time * 0.35;
      companionMesh.rotation.x = Math.sin(time * 0.5) * 0.2;

      // Animate gemstone on pedestal
      gemMesh.rotation.y = time * 1.2;
      gemMesh.rotation.x = time * 0.8;

      // Animate floating particles
      particles.forEach((p) => {
        p.mesh.position.y = p.basePos.y + Math.sin(time * p.speed + p.phase) * 0.22;
        p.mesh.position.x = p.basePos.x + Math.cos(time * 0.5 * p.speed + p.phase) * 0.12;
      });

      // Animate dynamic point light orbits for shimmering iridescent specular highlights
      electricLight.position.x = Math.cos(time * 0.7) * 4.2;
      electricLight.position.y = Math.sin(time * 0.9) * 2.8;
      purpleLight.position.x = Math.sin(time * 0.8) * 4.5;
      purpleLight.position.z = Math.cos(time * 0.6) * 3.2;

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

      ribbonGeometry.dispose();
      glassRibbonMaterial.dispose();
      companionTubeGeom.dispose();
      companionMaterial.dispose();
      webPlaneGeom.dispose();
      webPlaneMat.dispose();
      storePedestalGeom.dispose();
      storePedestalMat.dispose();
      gemGeom.dispose();
      gemMat.dispose();
      bubbleGeom1.dispose();
      bubbleMat1.dispose();
      bubbleGeom2.dispose();
      bubbleMat2.dispose();
      nodeGeom.dispose();
      nodeMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, [scrollProgress]);

  if (!webGlSupported) {
    // Elegant fallback container using the reference asset
    return (
      <div className="absolute inset-0 flex items-center justify-end pr-8 sm:pr-16 pointer-events-none">
        <div className="relative w-full max-w-lg aspect-square">
          <img
            src="/assets/aistudio/Hero_visual_fbb100a2.jfif"
            alt="NewWeb 3D Glass Sculpture"
            className="w-full h-full object-contain filter drop-shadow-2xl animate-float-gentle opacity-90"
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

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface FuturisticEnvironmentSceneProps {
  scrollProgress: number; // Normalized scroll 0 to 1
  activeChapterIndex?: number; // 0: Web, 1: E-com, 2: AI Chatbot, 3: AI SEO
  onChapterSelect?: (index: number) => void;
}

export const FuturisticEnvironmentScene: React.FC<FuturisticEnvironmentSceneProps> = ({
  scrollProgress,
  activeChapterIndex = 0,
  onChapterSelect
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webGlSupported, setWebGlSupported] = useState(true);

  const scrollRef = useRef(scrollProgress);
  const activeChapterRef = useRef(activeChapterIndex);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    activeChapterRef.current = activeChapterIndex;
  }, [activeChapterIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let frameId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let pmremGenerator: THREE.PMREMGenerator | null = null;

    try {
      // 1. Detect WebGL2 & Software WebGL
      let isSoftwareGl = false;
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (!gl) {
        setWebGlSupported(false);
        return;
      }
      try {
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch (_) {}
      probeCanvas.remove();

      // 2. Scene Setup (Pearl-white & luminous ivory palette)
      const scene = new THREE.Scene();
      scene.background = null; // Transparent to integrate smoothly with CSS ivory/pearl background
      scene.fog = new THREE.FogExp2(0xfaf8ff, 0.022);

      const camera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / container.clientHeight,
        0.1,
        100
      );
      camera.position.set(0, 1.4, 6.0);

      // 3. High-Performance PBR Renderer
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      container.appendChild(renderer.domElement);

      // 4. Procedural Studio Reflection Map
      pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      scene.environment = pmremGenerator.fromScene(roomEnv, 0.04).texture;
      roomEnv.dispose();

      // 5. Cinematic Lighting Rig
      const ambientLight = new THREE.HemisphereLight(0xffffff, 0xf1f3fd, 1.1);
      scene.add(ambientLight);

      // Warm Key Light
      const keyLight = new THREE.DirectionalLight(0xfffdfa, 1.8);
      keyLight.position.set(4, 7, 5);
      keyLight.castShadow = !isSoftwareGl;
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.bias = -0.0005;
      scene.add(keyLight);

      // Icy Blue / Cyan Left Fill Light
      const cyanFill = new THREE.DirectionalLight(0x38bdf8, 1.6);
      cyanFill.position.set(-6, 3, -2);
      scene.add(cyanFill);

      // Soft Lavender / Violet Right Rim Light
      const violetRim = new THREE.DirectionalLight(0xa855f7, 1.8);
      violetRim.position.set(6, 2, -3);
      scene.add(violetRim);

      // =========================================================================
      // 6. ARCHITECTURAL FOUNDATION & CONCENTRIC REFLECTIVE PLATFORMS
      // =========================================================================
      const architectureGroup = new THREE.Group();
      scene.add(architectureGroup);

      // Concentric Floor Platforms (Polished Pearl & Glass Disks)
      const platformMat = new THREE.MeshStandardMaterial({
        color: 0xfafaff,
        roughness: 0.18,
        metalness: 0.12
      });

      const platformGeo = new THREE.CylinderGeometry(4.8, 5.0, 0.18, 48);
      const platformMesh = new THREE.Mesh(platformGeo, platformMat);
      platformMesh.position.set(0, -1.2, 0);
      platformMesh.receiveShadow = !isSoftwareGl;
      architectureGroup.add(platformMesh);

      // Secondary Concentric Stepped Disk
      const innerDiskGeo = new THREE.CylinderGeometry(3.2, 3.4, 0.08, 48);
      const innerDisk = new THREE.Mesh(innerDiskGeo, platformMat);
      innerDisk.position.set(0, -1.08, 0);
      architectureGroup.add(innerDisk);

      // Glowing Concentric Light Rings in the floor
      const ringMatCyan = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.55
      });
      const ringMatViolet = new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        transparent: true,
        opacity: 0.45
      });

      const floorRing1 = new THREE.Mesh(new THREE.RingGeometry(3.38, 3.42, 64), ringMatCyan);
      floorRing1.rotation.x = -Math.PI / 2;
      floorRing1.position.set(0, -1.03, 0);
      architectureGroup.add(floorRing1);

      const floorRing2 = new THREE.Mesh(new THREE.RingGeometry(4.68, 4.73, 64), ringMatViolet);
      floorRing2.rotation.x = -Math.PI / 2;
      floorRing2.position.set(0, -1.1, 0);
      architectureGroup.add(floorRing2);

      // Distant Minimalist Architectural Monoliths (Subtle Skyline depth)
      const monolithMat = new THREE.MeshStandardMaterial({
        color: 0xf5f6ff,
        roughness: 0.25,
        metalness: 0.08
      });

      const monolithGroup = new THREE.Group();
      architectureGroup.add(monolithGroup);

      const monolithSpecs = [
        { x: -5.2, y: 1.5, z: -6.5, w: 0.8, h: 5.5, d: 0.8, rot: 0.15 },
        { x: -3.8, y: 1.0, z: -7.5, w: 0.6, h: 4.5, d: 0.6, rot: -0.1 },
        { x: 3.6, y: 1.2, z: -7.0, w: 0.7, h: 4.8, d: 0.7, rot: 0.2 },
        { x: 5.4, y: 1.8, z: -6.2, w: 0.9, h: 6.0, d: 0.9, rot: -0.18 }
      ];

      monolithSpecs.forEach((spec) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(spec.w, spec.h, spec.d), monolithMat);
        mesh.position.set(spec.x, spec.y, spec.z);
        mesh.rotation.y = spec.rot;
        monolithGroup.add(mesh);
      });

      // Luminous Circular Portal Gateway in the background
      const portalGroup = new THREE.Group();
      portalGroup.position.set(0, 0.8, -2.5);
      architectureGroup.add(portalGroup);

      // Outer Portal Glass Ring
      const portalOuterGeo = new THREE.TorusGeometry(2.4, 0.08, 24, 64);
      const portalGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.1,
        metalness: 0.1,
        transmission: isSoftwareGl ? 0 : 0.85,
        transparent: true,
        opacity: isSoftwareGl ? 0.4 : 0.85,
        clearcoat: 1.0
      });
      const portalOuterMesh = new THREE.Mesh(portalOuterGeo, portalGlassMat);
      portalGroup.add(portalOuterMesh);

      // Inner Glowing Portal Edge
      const portalInnerMesh = new THREE.Mesh(
        new THREE.TorusGeometry(2.32, 0.025, 16, 64),
        new THREE.MeshBasicMaterial({ color: 0x6257ff, transparent: true, opacity: 0.8 })
      );
      portalGroup.add(portalInnerMesh);

      // Concentric Orbiting Gyro Rings
      const ringOrbit1 = new THREE.Mesh(
        new THREE.TorusGeometry(2.65, 0.015, 12, 64),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.6 })
      );
      ringOrbit1.rotation.x = Math.PI / 4;
      portalGroup.add(ringOrbit1);

      const ringOrbit2 = new THREE.Mesh(
        new THREE.TorusGeometry(2.9, 0.012, 12, 64),
        new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.5 })
      );
      ringOrbit2.rotation.y = Math.PI / 3;
      portalGroup.add(ringOrbit2);

      // =========================================================================
      // 7. TRANSLUCENT FLOWING GLASS RIBBONS
      // =========================================================================
      const ribbonsGroup = new THREE.Group();
      scene.add(ribbonsGroup);

      // Helper to generate a procedural 3D aerodynamic twisting ribbon
      const createFlowingRibbon = (
        controlPoints: THREE.Vector3[],
        ribbonWidth: number,
        colorHex: number,
        attenuationHex: number
      ) => {
        const curve = new THREE.CatmullRomCurve3(controlPoints);
        curve.curveType = 'centripetal';
        const segments = 90;
        const points = curve.getPoints(segments);

        // Build continuous dual-sided planar ribbon geometry
        const geom = new THREE.BufferGeometry();
        const positions = new Float32Array((segments + 1) * 2 * 3);
        const indices: number[] = [];

        const up = new THREE.Vector3(0, 1, 0);

        for (let i = 0; i <= segments; i++) {
          const t = i / segments;
          const pt = points[i];
          const tangent = curve.getTangent(t).normalize();
          const normal = new THREE.Vector3().crossVectors(tangent, up).normalize();

          // Subtle twist along ribbon
          normal.applyAxisAngle(tangent, Math.sin(t * Math.PI * 3) * 0.4);

          const p1 = new THREE.Vector3().copy(pt).addScaledVector(normal, ribbonWidth / 2);
          const p2 = new THREE.Vector3().copy(pt).addScaledVector(normal, -ribbonWidth / 2);

          const idx = i * 2;
          positions[idx * 3] = p1.x;
          positions[idx * 3 + 1] = p1.y;
          positions[idx * 3 + 2] = p1.z;

          positions[(idx + 1) * 3] = p2.x;
          positions[(idx + 1) * 3 + 1] = p2.y;
          positions[(idx + 1) * 3 + 2] = p2.z;

          if (i < segments) {
            const a = idx;
            const b = idx + 1;
            const c = idx + 2;
            const d = idx + 3;
            // 2 triangles per segment (two-sided)
            indices.push(a, b, c, b, d, c);
            indices.push(c, b, a, c, d, b);
          }
        }

        geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geom.setIndex(indices);
        geom.computeVertexNormals();

        const mat = new THREE.MeshPhysicalMaterial({
          color: colorHex,
          metalness: 0.1,
          roughness: 0.12,
          transmission: isSoftwareGl ? 0 : 0.88,
          transparent: true,
          opacity: isSoftwareGl ? 0.4 : 0.82,
          ior: 1.52,
          clearcoat: 1.0,
          clearcoatRoughness: 0.1,
          attenuationColor: new THREE.Color(attenuationHex),
          attenuationDistance: 1.8,
          side: THREE.DoubleSide
        });

        const mesh = new THREE.Mesh(geom, mat);
        return { mesh, curve, points, segments, ribbonWidth };
      };

      // 1. Primary Hero Sweeping Architectural Ribbon (Translucent Icy Cyan to Violet)
      const ribbon1Ctrl = [
        new THREE.Vector3(-4.0, -0.6, -1.0),
        new THREE.Vector3(-2.2, 0.8, -0.2),
        new THREE.Vector3(0.0, 1.8, -1.5),
        new THREE.Vector3(2.4, 0.4, 0.2),
        new THREE.Vector3(3.8, 1.4, -1.8),
        new THREE.Vector3(5.0, -0.2, -3.2)
      ];
      const ribbon1 = createFlowingRibbon(ribbon1Ctrl, 0.45, 0xffffff, 0xdbeafe);
      ribbonsGroup.add(ribbon1.mesh);

      // 2. Secondary Floating Accent Ribbon (Soft Lavender)
      const ribbon2Ctrl = [
        new THREE.Vector3(4.2, 1.6, -2.5),
        new THREE.Vector3(1.8, 0.2, -0.8),
        new THREE.Vector3(-0.5, 0.5, 0.4),
        new THREE.Vector3(-2.8, 1.6, -1.2),
        new THREE.Vector3(-4.5, 0.3, -3.0)
      ];
      const ribbon2 = createFlowingRibbon(ribbon2Ctrl, 0.32, 0xf5f3ff, 0xf3e8ff);
      ribbonsGroup.add(ribbon2.mesh);

      // =========================================================================
      // 8. DRIFTING GLASS SPHERES & FLOATING ORBS
      // =========================================================================
      const spheresGroup = new THREE.Group();
      scene.add(spheresGroup);

      const glassSphereMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.08,
        metalness: 0.15,
        transmission: isSoftwareGl ? 0 : 0.92,
        transparent: true,
        opacity: isSoftwareGl ? 0.35 : 0.9,
        ior: 1.55,
        clearcoat: 1.0
      });

      const sphereDefs = [
        { radius: 0.38, x: 2.2, y: 1.2, z: 0.6, speed: 1.1, phase: 0.0 },
        { radius: 0.26, x: 3.4, y: 0.2, z: -0.8, speed: 0.9, phase: 1.8 },
        { radius: 0.18, x: -2.8, y: 1.6, z: 0.2, speed: 1.3, phase: 3.2 },
        { radius: 0.22, x: -3.2, y: -0.2, z: -1.2, speed: 0.8, phase: 4.5 },
        { radius: 0.14, x: 0.8, y: 2.1, z: -1.0, speed: 1.5, phase: 2.1 },
        { radius: 0.12, x: -1.2, y: 1.9, z: -0.6, speed: 1.2, phase: 5.0 }
      ];

      const sphereMeshes = sphereDefs.map((def) => {
        const mesh = new THREE.Mesh(new THREE.SphereGeometry(def.radius, 32, 24), glassSphereMat);
        mesh.position.set(def.x, def.y, def.z);
        spheresGroup.add(mesh);
        return { mesh, ...def };
      });

      // Subtle Luminous Dust Particles
      const particleCount = isSoftwareGl ? 40 : 120;
      const particleGeo = new THREE.BufferGeometry();
      const pPositions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount * 3; i += 3) {
        pPositions[i] = (Math.random() - 0.5) * 12;
        pPositions[i + 1] = Math.random() * 5 - 1.0;
        pPositions[i + 2] = (Math.random() - 0.5) * 8;
      }
      particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
      const particleMat = new THREE.PointsMaterial({
        size: 0.04,
        color: 0x6257ff,
        transparent: true,
        opacity: 0.55
      });
      const particlePoints = new THREE.Points(particleGeo, particleMat);
      scene.add(particlePoints);

      // =========================================================================
      // 9. FOUR 3D SERVICE CHAPTER INTERFACE OBJECTS (SCROLL INTEGRATED)
      // =========================================================================
      const serviceStagesGroup = new THREE.Group();
      scene.add(serviceStagesGroup);

      // --- Stage 1: Website Design & Development (Floating Translucent Glass Canvas & Frame) ---
      const stage1 = new THREE.Group();
      stage1.position.set(1.5, 0.4, 0.5);
      serviceStagesGroup.add(stage1);

      const browserWindowGeo = new THREE.BoxGeometry(1.9, 1.15, 0.03);
      const browserWindowMesh = new THREE.Mesh(browserWindowGeo, portalGlassMat);
      stage1.add(browserWindowMesh);

      // Top Glass Title Bar
      const titleBar = new THREE.Mesh(
        new THREE.BoxGeometry(1.86, 0.12, 0.04),
        new THREE.MeshStandardMaterial({ color: 0x6257ff, roughness: 0.25 })
      );
      titleBar.position.set(0, 0.5, 0.015);
      stage1.add(titleBar);

      // Floating Responsive Mobile Canvas next to it
      const mobilePhoneMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 0.72, 0.04),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.85 })
      );
      mobilePhoneMesh.position.set(1.15, -0.1, 0.35);
      mobilePhoneMesh.rotation.y = -0.35;
      stage1.add(mobilePhoneMesh);

      const phoneScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.34, 0.64),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 })
      );
      phoneScreen.position.set(1.15, -0.1, 0.375);
      phoneScreen.rotation.y = -0.35;
      stage1.add(phoneScreen);

      // --- Stage 2: E-Commerce Development (Dimensional Storefront & Pedestal) ---
      const stage2 = new THREE.Group();
      stage2.position.set(1.5, 0.4, 0.5);
      stage2.visible = false;
      serviceStagesGroup.add(stage2);

      const ecomPedestal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.85, 0.9, 0.12, 32),
        platformMat
      );
      ecomPedestal.position.set(0, -0.45, 0);
      stage2.add(ecomPedestal);

      // 3D Glass Shopping Cart Geometry
      const cartGeo = new THREE.BoxGeometry(0.8, 0.5, 0.55);
      const cartWire = new THREE.LineSegments(
        new THREE.EdgesGeometry(cartGeo),
        new THREE.LineBasicMaterial({ color: 0x6257ff, linewidth: 2 })
      );
      cartWire.position.set(0, 0.05, 0);
      stage2.add(cartWire);

      // Floating Glass Payment Token (Stripe/Apple Pay badge)
      const tokenMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 0.04, 24),
        new THREE.MeshStandardMaterial({ color: 0x6257ff, emissive: 0x6257ff, emissiveIntensity: 0.5, metalness: 0.85 })
      );
      tokenMesh.rotation.x = Math.PI / 2;
      tokenMesh.position.set(0.65, 0.35, 0.25);
      stage2.add(tokenMesh);

      // --- Stage 3: AI Chatbots (Connected Neural Pathways & Conversation Pods) ---
      const stage3 = new THREE.Group();
      stage3.position.set(1.5, 0.4, 0.5);
      stage3.visible = false;
      serviceStagesGroup.add(stage3);

      // Neural Core Sphere
      const neuralCore = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.48, 2),
        new THREE.MeshStandardMaterial({
          color: 0xa855f7,
          emissive: 0x9333ea,
          emissiveIntensity: 0.65,
          wireframe: true
        })
      );
      neuralCore.position.set(0, 0.1, 0);
      stage3.add(neuralCore);

      // Conversational Glass Dialog Capsules orbiting core
      for (let i = 0; i < 3; i++) {
        const pod = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.24, 0.05), portalGlassMat);
        const angle = (i * Math.PI * 2) / 3;
        pod.position.set(Math.cos(angle) * 0.95, Math.sin(angle) * 0.5, Math.sin(angle) * 0.25);
        stage3.add(pod);

        const neonStrip = new THREE.Mesh(
          new THREE.BoxGeometry(0.45, 0.03, 0.06),
          new THREE.MeshBasicMaterial({ color: 0xa855f7 })
        );
        neonStrip.position.copy(pod.position);
        neonStrip.position.z += 0.03;
        stage3.add(neonStrip);
      }

      // --- Stage 4: AI SEO (Layered Glass Architecture & Discoverability Nodes) ---
      const stage4 = new THREE.Group();
      stage4.position.set(1.5, 0.4, 0.5);
      stage4.visible = false;
      serviceStagesGroup.add(stage4);

      // Ascending Glass Ranking Analytics Pillars
      const barHeights = [0.35, 0.6, 0.85, 1.15];
      for (let i = 0; i < 4; i++) {
        const barGeo = new THREE.BoxGeometry(0.2, barHeights[i], 0.2);
        const barMesh = new THREE.Mesh(
          barGeo,
          new THREE.MeshStandardMaterial({
            color: 0x6257ff,
            emissive: i === 3 ? 0x00f0ff : 0x4f46e5,
            emissiveIntensity: i === 3 ? 0.85 : 0.35,
            roughness: 0.15,
            metalness: 0.7
          })
        );
        barMesh.position.set(-0.55 + i * 0.36, -0.45 + barHeights[i] / 2, 0);
        stage4.add(barMesh);
      }

      // Floating Linked Knowledge Octahedron
      const schemaOcta = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.28, 0),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true })
      );
      schemaOcta.position.set(0.68, 0.4, 0.15);
      stage4.add(schemaOcta);

      const stages = [stage1, stage2, stage3, stage4];

      // =========================================================================
      // 10. ANIMATION & SMOOTH SCROLL KINEMATICS LOOP
      // =========================================================================
      const clock = new THREE.Clock();

      const animate = () => {
        const delta = clock.getDelta();
        const t = clock.getElapsedTime();

        const scroll = scrollRef.current; // 0 to 1
        const activeChapter = activeChapterRef.current;

        const motionMult = prefersReducedMotion ? 0.15 : 1.0;

        // Subtle slow flowing oscillation on ribbons
        ribbon1.mesh.rotation.y = Math.sin(t * 0.35 * motionMult) * 0.08;
        ribbon1.mesh.position.y = Math.sin(t * 0.6 * motionMult) * 0.05;

        ribbon2.mesh.rotation.y = Math.cos(t * 0.4 * motionMult) * 0.06;
        ribbon2.mesh.position.y = Math.cos(t * 0.5 * motionMult) * 0.04;

        // Portal Concentric Ring Rotation
        ringOrbit1.rotation.z += 0.005 * motionMult;
        ringOrbit2.rotation.x += 0.006 * motionMult;

        // Drifting glass spheres with gentle floating motion
        sphereMeshes.forEach((s) => {
          s.mesh.position.y = s.y + Math.sin(t * s.speed * motionMult + s.phase) * 0.12;
          s.mesh.rotation.y += 0.008 * motionMult;
          s.mesh.rotation.x += 0.004 * motionMult;
        });

        // Stage-specific sub rotations
        neuralCore.rotation.y += 0.012 * motionMult;
        tokenMesh.rotation.z += 0.015 * motionMult;
        schemaOcta.rotation.y += 0.015 * motionMult;
        schemaOcta.rotation.x += 0.01 * motionMult;

        // Subtle particle drift
        particlePoints.rotation.y = t * 0.02 * motionMult;

        // =====================================================================
        // SCROLL DRIVEN TRANSITIONS (5 STAGES)
        // =====================================================================
        if (scroll < 0.2) {
          // --- SCENE 1: HERO ---
          // Camera centered, looking at portal, ribbons and spheres
          camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0.0, 0.06);
          camera.position.y = THREE.MathUtils.lerp(camera.position.y, 1.4, 0.06);
          camera.position.z = THREE.MathUtils.lerp(camera.position.z, 6.0, 0.06);
          camera.lookAt(0.3, 0.5, 0);

          // Service stages hidden or receding
          stages.forEach((st) => {
            st.visible = false;
          });
        } else if (scroll <= 0.95) {
          // --- SCENES 2 to 5: THE 4 SERVICE CHAPTERS ---
          // Camera glides forward through portal and focuses on the active 3D service layout
          camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0.5, 0.06);
          camera.position.y = THREE.MathUtils.lerp(camera.position.y, 1.2, 0.06);
          camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5.0, 0.06);
          camera.lookAt(0.6, 0.35, 0);

          // Update active stage display
          stages.forEach((st, idx) => {
            const isActive = idx === activeChapter;
            st.visible = isActive;
            if (isActive) {
              st.position.x = THREE.MathUtils.lerp(st.position.x, 1.4, 0.08);
              st.position.z = THREE.MathUtils.lerp(st.position.z, 0.5, 0.08);
              st.scale.setScalar(THREE.MathUtils.lerp(st.scale.x, 1.0, 0.08));
              st.rotation.y = Math.sin(t * 0.8 * motionMult) * 0.05;
            } else {
              st.position.x = THREE.MathUtils.lerp(st.position.x, 2.5, 0.08);
              st.position.z = THREE.MathUtils.lerp(st.position.z, -1.0, 0.08);
              st.scale.setScalar(THREE.MathUtils.lerp(st.scale.x, 0.7, 0.08));
            }
          });
        } else {
          // --- TRANSITION INTO SUBSEQUENT SECTIONS ---
          // Pull camera back and raise slightly, soften background elements
          const pullProgress = (scroll - 0.95) / 0.05;
          camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0.0, 0.06);
          camera.position.y = THREE.MathUtils.lerp(camera.position.y, 2.2 + pullProgress * 0.5, 0.06);
          camera.position.z = THREE.MathUtils.lerp(camera.position.z, 7.2 + pullProgress * 0.8, 0.06);
          camera.lookAt(0, -0.4, 0);

          stages.forEach((st) => {
            st.visible = false;
          });
        }

        renderer?.render(scene, camera);
        frameId = requestAnimationFrame(animate);
      };

      animate();

      // Window Resize Handler
      const handleResize = () => {
        if (!container || !renderer) return;
        const width = container.clientWidth;
        const height = container.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };

      window.addEventListener('resize', handleResize);

      // Cleanup
      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(frameId);
        if (renderer && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement.parentNode);
        }
        pmremGenerator?.dispose();
        renderer?.dispose();
      };
    } catch (err) {
      console.warn('Three.js scene initialization error:', err);
      setWebGlSupported(false);
    }
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-opacity duration-700"
      style={{
        touchAction: 'none',
        opacity: scrollProgress > 0.96 ? 0.35 : 1.0 // Reduces intensity gracefully in portfolio/team/faq sections
      }}
    />
  );
};

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

/**
 * Computational Architecture Core
 * A precision-engineered 3D artifact representing distributed systems & intelligence.
 * Single centerpiece: Gyroscopic metallic structural rings with a glowing core.
 */
const ThreeCanvas = ({ isDark = true }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Scene setup
    const scene = new THREE.Scene();

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      45,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 5.5);

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.2 : 1.0;

    mount.appendChild(renderer.domElement);

    // Dynamic Theme Colors
    const primaryColor = isDark ? 0xB6FF3B : 0x4A8505; // Neon green / deep olive-green
    const secondaryColor = isDark ? 0xFF4D9D : 0xD11A6A; // Hot pink
    const metalColor = isDark ? 0x222623 : 0xCCCCCC;
    const coreColor = isDark ? 0xB6FF3B : 0x76C914;

    // Lights
    const ambientLight = new THREE.AmbientLight(isDark ? 0x1A201C : 0xFFFFFF, isDark ? 1.5 : 2.5);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(primaryColor, isDark ? 3.0 : 2.0);
    dirLight1.position.set(4, 5, 4);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(secondaryColor, isDark ? 2.5 : 1.5);
    dirLight2.position.set(-4, -3, 2);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xFFFFFF, isDark ? 1.0 : 2.0, 10);
    pointLight.position.set(0, 2, 4);
    scene.add(pointLight);

    // The Master Core Group
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Central Glowing Energy Sphere
    const coreGeo = new THREE.IcosahedronGeometry(0.55, 3);
    const coreMat = new THREE.MeshStandardMaterial({
      color: coreColor,
      emissive: primaryColor,
      emissiveIntensity: isDark ? 0.6 : 0.2,
      roughness: 0.2,
      metalness: 0.8,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // Outer wireframe shell over core
    const shellGeo = new THREE.IcosahedronGeometry(0.65, 1);
    const shellMat = new THREE.MeshBasicMaterial({
      color: isDark ? primaryColor : 0x333333,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.4 : 0.25,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    coreGroup.add(shellMesh);

    // 2. Precision Structural Rings (Gyroscopic)
    const createRing = (radius, tube, color, metalness, roughness) => {
      const geo = new THREE.TorusGeometry(radius, tube, 16, 100);
      const mat = new THREE.MeshStandardMaterial({
        color: color,
        metalness: metalness,
        roughness: roughness,
      });
      return new THREE.Mesh(geo, mat);
    };

    // Ring 1 (Inner fast ring)
    const ring1 = createRing(0.95, 0.025, metalColor, 0.9, 0.2);
    coreGroup.add(ring1);

    // Ring 2 (Middle structural ring with pink accent)
    const ring2 = createRing(1.3, 0.03, isDark ? metalColor : 0xAAAAAA, 0.8, 0.3);
    ring2.rotation.x = Math.PI / 3;
    coreGroup.add(ring2);

    // Ring 3 (Outer precision ring with neon ticks)
    const ring3 = createRing(1.65, 0.02, metalColor, 0.9, 0.1);
    ring3.rotation.y = Math.PI / 4;
    coreGroup.add(ring3);

    // 3. Small Orbiting Data Nodes
    const nodeCount = 8;
    const nodeGroup = new THREE.Group();
    coreGroup.add(nodeGroup);

    for (let i = 0; i < nodeCount; i++) {
      const nodeGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? primaryColor : secondaryColor,
        emissive: i % 2 === 0 ? primaryColor : secondaryColor,
        emissiveIntensity: 0.5,
        metalness: 0.8,
        roughness: 0.2,
      });
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      const angle = (i / nodeCount) * Math.PI * 2;
      node.position.set(Math.cos(angle) * 1.3, Math.sin(angle) * 1.3, 0);
      nodeGroup.add(node);
    }
    nodeGroup.rotation.x = Math.PI / 3;

    // Mouse Tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event) => {
      const { innerWidth, innerHeight } = window;
      mouseX = (event.clientX / innerWidth - 0.5) * 2;
      mouseY = (event.clientY / innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth mouse parallax easing
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      // Rotate individual elements smoothly
      coreMesh.rotation.y = t * 0.3;
      coreMesh.rotation.x = t * 0.2;

      shellMesh.rotation.y = -t * 0.4;
      shellMesh.rotation.z = t * 0.2;

      ring1.rotation.x = t * 0.6;
      ring1.rotation.y = t * 0.4;

      ring2.rotation.y = -t * 0.5;
      ring2.rotation.z = t * 0.3;

      ring3.rotation.z = t * 0.3;
      ring3.rotation.x = -t * 0.2;

      nodeGroup.rotation.z = t * 0.4;

      // Group responds gently to cursor
      coreGroup.rotation.y = targetX * 0.4;
      coreGroup.rotation.x = -targetY * 0.3;

      // Subtle breathing float
      coreGroup.position.y = Math.sin(t * 1.2) * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    // Responsive resize
    const handleResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      scene.clear();
    };
  }, [isDark]);

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    />
  );
};

export default ThreeCanvas;

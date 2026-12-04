import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

/**
 * Premium 3D Computational Artifact Hero Centerpiece
 * Loads GLTF Desktop model with dark metallic materials, atmospheric lighting,
 * and mouse-responsive interactive parallax.
 */
const ThreeCanvas = ({ isDark = true }) => {
  const mountRef = useRef(null);
  const [loading, setLoading] = useState(true);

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
      1000
    );
    camera.position.set(0, 0.5, 6.5);

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    mount.appendChild(renderer.domElement);

    // Lighting setup - Futuristic dark ambient + key lights
    const ambientLight = new THREE.AmbientLight(
      isDark ? 0x121613 : 0xffffff,
      isDark ? 1.2 : 2.0
    );
    scene.add(ambientLight);

    // Key Light (Neon Green accent)
    const keyLight = new THREE.DirectionalLight(
      isDark ? 0xB6FF3B : 0x8FD62E,
      isDark ? 3.5 : 2.5
    );
    keyLight.position.set(5, 5, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    // Fill Light (Subtle Magenta / Cyan contrast)
    const fillLight = new THREE.PointLight(
      isDark ? 0xFF4D9D : 0xE83E8A,
      isDark ? 3.0 : 1.5,
      10
    );
    fillLight.position.set(-4, -2, 2);
    scene.add(fillLight);

    // Rim Light (Top back highlight)
    const rimLight = new THREE.PointLight(
      isDark ? 0xB6FF3B : 0xffffff,
      isDark ? 2.0 : 1.0,
      10
    );
    rimLight.position.set(0, 4, -3);
    scene.add(rimLight);

    // Group to hold model and control orientation
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);

    // Mouse position tracking for smooth parallax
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

    // Load 3D Asset
    const loader = new GLTFLoader();
    let modelMesh = null;

    loader.load(
      '/desktop_pc/scene.gltf',
      (gltf) => {
        modelMesh = gltf.scene;

        // Position and scale adjustments
        modelMesh.scale.set(0.45, 0.45, 0.45);
        modelMesh.position.set(0, -0.65, 0);
        modelMesh.rotation.y = -Math.PI / 4;

        // Apply dark metallic aesthetic with controlled emissive accents
        modelMesh.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;

            // Enhance materials for futuristic dark look
            if (child.material) {
              child.material.roughness = 0.3;
              child.material.metalness = 0.8;
            }
          }
        });

        modelGroup.add(modelMesh);
        setLoading(false);
      },
      undefined,
      (error) => {
        console.error('Error loading 3D asset:', error);
        setLoading(false);
      }
    );

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse interpolation (ease-out)
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      if (modelMesh) {
        // Continuous slow rotation + mouse tilt
        modelMesh.rotation.y = -Math.PI / 5 + elapsedTime * 0.15 + targetX * 0.3;
        modelMesh.rotation.x = targetY * 0.15;

        // Subtle floating breathing effect
        modelMesh.position.y = -0.75 + Math.sin(elapsedTime * 1.5) * 0.05;
      } else {
        // Fallback subtle group rotation while loading
        modelGroup.rotation.y = elapsedTime * 0.2;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle Window Resize
    const handleResize = () => {
      if (!mount) return;
      const width = mount.clientWidth;
      const height = mount.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }

      // Cleanup WebGL resources
      renderer.dispose();
      scene.clear();
    };
  }, [isDark]);

  return (
    <div
      ref={mountRef}
      className="canvas-container"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        opacity: loading ? 0 : 1,
        transition: 'opacity 0.8s ease-in-out',
      }}
    />
  );
};

export default ThreeCanvas;
import React, { useRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';

/**
 * Hero Canvas - Technical Network Visualization
 * Represents distributed systems architecture with animated data flows
 */
const ThreeCanvas = ({ isDark = true }) => {
  const mountRef = useRef(null);
  const frameRef = useRef(0);

  // Color palette based on theme
  const colors = useMemo(() => ({
    bg: isDark ? 0x090B0A : 0xFAF9F6,
    nodePrimary: isDark ? 0xB6FF3B : 0x8FD62E,
    nodeSecondary: isDark ? 0xFF4D9D : 0xE83E8A,
    nodeMuted: isDark ? 0x8D9A8E : 0x6A6F6C,
    linePrimary: isDark ? 0xB6FF3B : 0x8FD62E,
    lineSecondary: isDark ? 0xFF4D9D : 0xE83E8A,
    particle: isDark ? 0xB6FF3B : 0x8FD62E,
    glowPrimary: isDark ? 0xB6FF3B : 0x8FD62E,
    glowSecondary: isDark ? 0xFF4D9D : 0xE83E8A,
  }), [isDark]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });

    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    camera.position.set(0, 0, 3.5);

    // ---- NODE SYSTEM ----
    // Create a network of interconnected nodes representing services
    const nodeCount = 18;
    const nodes = [];
    const connections = [];

    // Define node positions in a structured but organic layout
    const basePositions = [
      [0, 0, 0],           // Central hub
      [-1.4, 0.8, -0.5],   // Service cluster 1
      [1.4, 0.8, -0.5],
      [-1.8, -0.6, -0.3],
      [1.8, -0.6, -0.3],
      [-0.7, 1.5, -1],
      [0.7, 1.5, -1],
      [-1.2, -1.4, -0.8],
      [1.2, -1.4, -0.8],
      [0, 1.8, 0.3],       // API Gateway
      [-1.6, 0, 0.6],      // Database cluster
      [1.6, 0, 0.6],
      [0, -1.8, 0.4],      // Cache layer
      [-0.9, 0.3, 1.1],    // Message queue
      [0.9, 0.3, 1.1],
      [0, 0, -1.5],        // External API
      [-0.5, -0.8, 1.3],   // Worker
      [0.5, -0.8, 1.3],
    ];

    // Node types: 0=central, 1=service, 2=database, 3=gateway, 4=cache, 5=queue, 6=worker, 7=external
    const nodeTypes = [0, 1, 1, 1, 1, 1, 1, 1, 1, 3, 2, 2, 4, 5, 5, 7, 6, 6];

    // Connection map (indices of connected nodes)
    const connectionMap = [
      [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [0, 8], [0, 9],
      [1, 10], [2, 11], [3, 12], [4, 13], [5, 14], [6, 14], [7, 15], [8, 15],
      [9, 10], [9, 11], [10, 13], [11, 13], [12, 16], [13, 16], [14, 16],
      [15, 16], [15, 17], [16, 17], [0, 17]
    ];

    // Create node geometries
    const nodeGroup = new THREE.Group();
    const lineGroup = new THREE.Group();

    // Central node - larger, pulsing
    const centralGeometry = new THREE.IcosahedronGeometry(0.18, 1);
    const centralMaterial = new THREE.MeshBasicMaterial({
      color: colors.nodePrimary,
      transparent: true,
      opacity: 1,
    });
    const centralNode = new THREE.Mesh(centralGeometry, centralMaterial);
    centralNode.position.fromArray(basePositions[0]);
    centralNode.userData = { type: 0, baseScale: 1, phase: 0 };
    nodeGroup.add(centralNode);
    nodes.push(centralNode);

    // Add glow to central node
    const glowGeometry = new THREE.IcosahedronGeometry(0.28, 0);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: colors.glowPrimary,
      transparent: true,
      opacity: 0.15,
      side: THREE.BackSide,
    });
    const centralGlow = new THREE.Mesh(glowGeometry, glowMaterial);
    centralGlow.position.copy(centralNode.position);
    centralNode.userData.glow = centralGlow;
    nodeGroup.add(centralGlow);

    // Create other nodes
    for (let i = 1; i < nodeCount; i++) {
      const type = nodeTypes[i];
      let geometry, material, size, baseOpacity;

      switch (type) {
        case 1: // Service
          geometry = new THREE.OctahedronGeometry(0.09, 0);
          material = new THREE.MeshBasicMaterial({
            color: colors.nodePrimary,
            transparent: true,
            opacity: 0.9,
          });
          size = 0.09;
          baseOpacity = 0.9;
          break;
        case 2: // Database
          geometry = new THREE.CylinderGeometry(0.08, 0.08, 0.16, 6);
          material = new THREE.MeshBasicMaterial({
            color: colors.nodeSecondary,
            transparent: true,
            opacity: 0.9,
          });
          size = 0.08;
          baseOpacity = 0.9;
          break;
        case 3: // Gateway
          geometry = new THREE.BoxGeometry(0.12, 0.12, 0.12);
          material = new THREE.MeshBasicMaterial({
            color: colors.nodePrimary,
            transparent: true,
            opacity: 0.95,
          });
          size = 0.12;
          baseOpacity = 0.95;
          break;
        case 4: // Cache
          geometry = new THREE.TetrahedronGeometry(0.08, 0);
          material = new THREE.MeshBasicMaterial({
            color: colors.nodePrimary,
            transparent: true,
            opacity: 0.85,
          });
          size = 0.08;
          baseOpacity = 0.85;
          break;
        case 5: // Queue
          geometry = new THREE.TorusGeometry(0.07, 0.025, 8, 12);
          material = new THREE.MeshBasicMaterial({
            color: colors.nodeSecondary,
            transparent: true,
            opacity: 0.85,
          });
          size = 0.07;
          baseOpacity = 0.85;
          break;
        case 6: // Worker
          geometry = new THREE.DodecahedronGeometry(0.075, 0);
          material = new THREE.MeshBasicMaterial({
            color: colors.nodeMuted,
            transparent: true,
            opacity: 0.8,
          });
          size = 0.075;
          baseOpacity = 0.8;
          break;
        case 7: // External
          geometry = new THREE.IcosahedronGeometry(0.07, 0);
          material = new THREE.MeshBasicMaterial({
            color: colors.nodeMuted,
            transparent: true,
            opacity: 0.6,
          });
          size = 0.07;
          baseOpacity = 0.6;
          break;
        default:
          geometry = new THREE.SphereGeometry(0.08, 8, 8);
          material = new THREE.MeshBasicMaterial({
            color: colors.nodeMuted,
            transparent: true,
            opacity: 0.7,
          });
          size = 0.08;
          baseOpacity = 0.7;
      }

      const node = new THREE.Mesh(geometry, material);
      node.position.fromArray(basePositions[i]);
      node.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      node.userData = {
        type,
        baseScale: 1,
        phase: Math.random() * Math.PI * 2,
        baseOpacity,
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.002,
          y: (Math.random() - 0.5) * 0.003,
          z: (Math.random() - 0.5) * 0.001,
        },
      };
      nodeGroup.add(node);
      nodes.push(node);

      // Add subtle glow for important nodes
      if (type === 2 || type === 3 || type === 5) {
        const glowGeo = geometry.clone();
        glowGeo.scale(1.6, 1.6, 1.6);
        const glowMat = new THREE.MeshBasicMaterial({
          color: type === 2 || type === 5 ? colors.glowSecondary : colors.glowPrimary,
          transparent: true,
          opacity: 0.08,
          side: THREE.BackSide,
        });
        const glow = new THREE.Mesh(glowGeo, glowMat);
        glow.position.copy(node.position);
        node.userData.glow = glow;
        nodeGroup.add(glow);
      }
    }

    // Create connection lines
    const lineMaterialPrimary = new THREE.LineBasicMaterial({
      color: colors.linePrimary,
      transparent: true,
      opacity: 0.3,
      linewidth: 1,
    });

    const lineMaterialSecondary = new THREE.LineBasicMaterial({
      color: colors.lineSecondary,
      transparent: true,
      opacity: 0.25,
      linewidth: 1,
    });

    const lineMaterialActive = new THREE.LineBasicMaterial({
      color: colors.linePrimary,
      transparent: true,
      opacity: 0.8,
      linewidth: 2,
    });

    connectionMap.forEach(([from, to], idx) => {
      const pos1 = basePositions[from];
      const pos2 = basePositions[to];

      // Create curved line
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(...pos1),
        new THREE.Vector3(
          (pos1[0] + pos2[0]) / 2 + (Math.random() - 0.5) * 0.3,
          (pos1[1] + pos2[1]) / 2 + (Math.random() - 0.5) * 0.3,
          (pos1[2] + pos2[2]) / 2 + (Math.random() - 0.5) * 0.3
        ),
        new THREE.Vector3(...pos2)
      );

      const points = curve.getPoints(20);
      const geometry = new THREE.BufferGeometry().setFromPoints(points);

      const isPrimary = nodes[from].userData.type === 0 || nodes[to].userData.type === 0;
      const material = isPrimary ? lineMaterialPrimary : lineMaterialSecondary;

      const line = new THREE.Line(geometry, material);
      line.userData = {
        curve,
        progress: 0,
        speed: 0.0005 + Math.random() * 0.001,
        direction: Math.random() > 0.5 ? 1 : -1,
        active: false,
        activeProgress: 0,
      };
      lineGroup.add(line);
      connections.push(line);
    });

    scene.add(nodeGroup);
    scene.add(lineGroup);

    // ---- PARTICLE FIELD ----
    const particleCount = 800;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSizes = new Float32Array(particleCount);
    const particleAlphas = new Float32Array(particleCount);
    const particleSpeeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const radius = 2 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);

      particleSizes[i] = 0.5 + Math.random() * 1.5;
      particleAlphas[i] = 0.1 + Math.random() * 0.3;
      particleSpeeds[i] = 0.0001 + Math.random() * 0.0003;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(particleSizes, 1));
    particleGeometry.setAttribute('alpha', new THREE.BufferAttribute(particleAlphas, 1));

    const particleMaterial = new THREE.PointsMaterial({
      color: colors.particle,
      size: 1,
      transparent: true,
      opacity: 0.6,
      vertexColors: false,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // ---- FLOATING DATA PACKETS ----
    const packetCount = 12;
    const packets = [];

    for (let i = 0; i < packetCount; i++) {
      const packetGeometry = new THREE.OctahedronGeometry(0.015, 0);
      const packetMaterial = new THREE.MeshBasicMaterial({
        color: Math.random() > 0.6 ? colors.nodePrimary : colors.nodeSecondary,
        transparent: true,
        opacity: 0,
      });
      const packet = new THREE.Mesh(packetGeometry, packetMaterial);
      packet.userData = {
        progress: Math.random(),
        speed: 0.002 + Math.random() * 0.003,
        pathIndex: Math.floor(Math.random() * connectionMap.length),
        visible: false,
      };
      scene.add(packet);
      packets.push(packet);
    }

    // Animation loop
    let lastTime = 0;

    const animate = (time) => {
      frameRef.current = requestAnimationFrame(animate);
      const delta = (time - lastTime) / 1000;
      lastTime = time;
      const t = time * 0.001;

      // Animate nodes
      nodes.forEach((node, i) => {
        const data = node.userData;

        // Rotation
        if (data.rotationSpeed) {
          node.rotation.x += data.rotationSpeed.x * 60 * delta;
          node.rotation.y += data.rotationSpeed.y * 60 * delta;
          node.rotation.z += data.rotationSpeed.z * 60 * delta;
        }

        // Floating motion
        const floatY = Math.sin(t * 0.8 + data.phase) * 0.02;
        const floatX = Math.cos(t * 0.6 + data.phase) * 0.015;
        node.position.y = basePositions[i][1] + floatY;
        node.position.x = basePositions[i][0] + floatX;

        // Central node pulse
        if (i === 0) {
          const pulse = 1 + Math.sin(t * 3) * 0.12;
          node.scale.setScalar(pulse);
          if (data.glow) {
            data.glow.scale.setScalar(pulse * 1.1);
            data.glow.material.opacity = 0.15 + Math.sin(t * 3) * 0.05;
            data.glow.position.copy(node.position);
          }
        }

        // Glow follow
        if (data.glow) {
          data.glow.position.copy(node.position);
          data.glow.rotation.copy(node.rotation);
        }

        // Subtle opacity pulse for non-central nodes
        if (i > 0) {
          const opacityPulse = data.baseOpacity + Math.sin(t * 1.5 + data.phase * 2) * 0.1;
          node.material.opacity = Math.max(0.4, Math.min(1, opacityPulse));
        }
      });

      // Animate connection lines - data flow effect
      connections.forEach((line, idx) => {
        const data = line.userData;
        data.progress += data.speed * data.direction * 60 * delta;

        if (data.progress > 1) {
          data.progress = 0;
          // Randomly activate data flow
          if (Math.random() < 0.02) {
            data.active = true;
            data.activeProgress = 0;
          }
        }

        if (data.active) {
          data.activeProgress += 0.02;
          if (data.activeProgress > 1) {
            data.active = false;
            line.material.opacity = line.userData.isPrimary ? 0.3 : 0.25;
          } else {
            line.material.opacity = 0.8 * (1 - data.activeProgress) + 0.3 * data.activeProgress;
          }
        }
      });

      // Animate data packets moving along connections
      packets.forEach((packet) => {
        const data = packet.userData;
        data.progress += data.speed * 60 * delta;

        if (data.progress > 1) {
          data.progress = 0;
          data.pathIndex = Math.floor(Math.random() * connectionMap.length);
          data.visible = true;
          packet.material.color.setHex(Math.random() > 0.6 ? colors.nodePrimary : colors.nodeSecondary);
        }

        if (data.visible) {
          const connection = connections[data.pathIndex];
          if (connection && connection.userData.curve) {
            const point = connection.userData.curve.getPoint(data.progress);
            packet.position.copy(point);
            packet.material.opacity = Math.sin(data.progress * Math.PI) * 0.8;
            packet.rotation.x += 0.02;
            packet.rotation.y += 0.03;
          } else {
            data.visible = false;
            packet.material.opacity = 0;
          }
        }
      });

      // Slowly rotate entire scene
      nodeGroup.rotation.y += 0.00015 * 60 * delta;
      lineGroup.rotation.y += 0.00015 * 60 * delta;

      // Rotate particle field slowly in opposite direction
      particles.rotation.y -= 0.00008 * 60 * delta;
      particles.rotation.x += 0.00003 * 60 * delta;

      renderer.render(scene, camera);
    };

    animate(0);

    // Handle resize
    const handleResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameRef.current);
      mount.removeChild(renderer.domElement);

      // Dispose geometries
      nodes.forEach(node => {
        node.geometry.dispose();
        node.material.dispose();
        if (node.userData.glow) {
          node.userData.glow.geometry.dispose();
          node.userData.glow.material.dispose();
        }
      });

      connections.forEach(line => {
        line.geometry.dispose();
        line.material.dispose();
      });

      particles.geometry.dispose();
      particles.material.dispose();

      packets.forEach(packet => {
        packet.geometry.dispose();
        packet.material.dispose();
      });

      renderer.dispose();
    };
  }, [isDark]);

  return <div ref={mountRef} className="canvas-container" aria-hidden="true" />;
};

export default ThreeCanvas;
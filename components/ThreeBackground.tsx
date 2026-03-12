"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 40;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ── Particles ──────────────────────────────────────────────
    const particleCount = 2200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const palette = [
      new THREE.Color("#00e5ff"),
      new THREE.Color("#00ff88"),
      new THREE.Color("#ff6b35"),
      new THREE.Color("#7c6fff"),
      new THREE.Color("#ffffff"),
    ];

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 20 + Math.random() * 50;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      positions[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
      sizes[i] = Math.random() * 1.8 + 0.3;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    particleGeo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    const particleMat = new THREE.PointsMaterial({
      size: 0.25,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ── Wireframe floating objects ─────────────────────────────
    const floaters: THREE.Mesh[] = [];

    const wireMat = (color: string, opacity = 0.18) =>
      new THREE.MeshBasicMaterial({
        color,
        wireframe: true,
        transparent: true,
        opacity,
      });

    const makeFloater = (
      geo: THREE.BufferGeometry,
      color: string,
      x: number,
      y: number,
      z: number,
      opacity?: number
    ) => {
      const mesh = new THREE.Mesh(geo, wireMat(color, opacity));
      mesh.position.set(x, y, z);
      scene.add(mesh);
      floaters.push(mesh);
      return mesh;
    };

    makeFloater(new THREE.IcosahedronGeometry(4, 1), "#00e5ff", -14, 6, -5, 0.2);
    makeFloater(new THREE.OctahedronGeometry(3, 0), "#00ff88", 16, -5, -8, 0.18);
    makeFloater(new THREE.TetrahedronGeometry(2.5, 0), "#ff6b35", 8, 10, -12, 0.15);
    makeFloater(new THREE.IcosahedronGeometry(2, 0), "#7c6fff", -18, -8, -6, 0.16);
    makeFloater(new THREE.OctahedronGeometry(1.5, 0), "#00e5ff", 0, -12, -3, 0.14);
    makeFloater(new THREE.TetrahedronGeometry(1.8, 0), "#00ff88", -6, 14, -10, 0.13);

    // ── Ring (torus) ───────────────────────────────────────────
    const torusGeo = new THREE.TorusGeometry(8, 0.08, 6, 80);
    const torusMat = new THREE.MeshBasicMaterial({
      color: "#00e5ff",
      transparent: true,
      opacity: 0.12,
    });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    torus.rotation.x = Math.PI / 4;
    torus.position.set(5, 0, -15);
    scene.add(torus);

    // Second ring
    const torus2 = new THREE.Mesh(
      new THREE.TorusGeometry(12, 0.05, 4, 120),
      new THREE.MeshBasicMaterial({ color: "#7c6fff", transparent: true, opacity: 0.08 })
    );
    torus2.rotation.x = -Math.PI / 6;
    torus2.rotation.y = Math.PI / 5;
    torus2.position.set(-10, 3, -20);
    scene.add(torus2);

    // ── Mouse parallax ─────────────────────────────────────────
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * -2;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // ── Resize ─────────────────────────────────────────────────
    const handleResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    // ── Animation ──────────────────────────────────────────────
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Particles slow drift
      particles.rotation.y = t * 0.025;
      particles.rotation.x = t * 0.008;

      // Camera parallax
      camera.position.x += (mouseX * 3 - camera.position.x) * 0.04;
      camera.position.y += (mouseY * 2 - camera.position.y) * 0.04;
      camera.lookAt(scene.position);

      // Floaters individual rotation
      const speeds = [0.4, 0.3, 0.5, 0.35, 0.6, 0.28];
      const offsets = [0, 1.2, 2.4, 0.8, 1.6, 3.0];
      floaters.forEach((m, i) => {
        m.rotation.x = t * speeds[i] * 0.7 + offsets[i];
        m.rotation.y = t * speeds[i] + offsets[i] * 0.5;
        m.rotation.z = t * speeds[i] * 0.4;
        // gentle float
        m.position.y += Math.sin(t * 0.5 + offsets[i]) * 0.003;
      });

      // Torus rotation
      torus.rotation.z = t * 0.12;
      torus.rotation.y = t * 0.06;
      torus2.rotation.z = -t * 0.08;
      torus2.rotation.x = Math.PI / -6 + Math.sin(t * 0.15) * 0.1;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}

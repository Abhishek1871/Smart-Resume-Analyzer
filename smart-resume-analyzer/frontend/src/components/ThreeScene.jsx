import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, PerspectiveCamera, Stars } from '@react-three/drei';
import * as THREE from 'three';

const Particles = ({ count = 5000 }) => {
  const points = useRef();

  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    if (!points.current) return;
    const time = state.clock.getElapsedTime();
    const positions = points.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3 + 1] += Math.sin(time + i) * 0.001;
    }
    points.current.geometry.attributes.position.needsUpdate = true;
    points.current.rotation.y += 0.0005;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesPosition.length / 3}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color="#00d4ff"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
};

const FloatingResume = () => {
  const resumeRef = useRef();

  useFrame((state) => {
    if (!resumeRef.current) return;
    const time = state.clock.getElapsedTime();
    resumeRef.current.rotation.x = Math.sin(time * 0.5) * 0.1;
    resumeRef.current.rotation.y = Math.cos(time * 0.3) * 0.2;
    resumeRef.current.position.y = Math.sin(time * 0.7) * 0.1;
  });

  return (
    <group ref={resumeRef} position={[2, 0, 0]}>
      {/* Main Document Body */}
      <mesh>
        <planeGeometry args={[2.5, 3.5, 1, 1]} />
        <meshStandardMaterial
          color="#111827"
          metalness={0.9}
          roughness={0.1}
          transparent
          opacity={0.8}
        />
      </mesh>
      
      {/* Glowing Edge */}
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[2.6, 3.6]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.3} />
      </mesh>

      {/* Internal "Lines" to simulate text */}
      {[...Array(12)].map((_, i) => (
        <mesh key={i} position={[0, 1.2 - i * 0.25, 0.02]}>
          <planeGeometry args={[1.8, 0.05]} />
          <meshBasicMaterial color="#00d4ff" transparent opacity={0.4} />
        </mesh>
      ))}

      {/* Scanning Light Effect */}
      <ScanningLight />
    </group>
  );
};

const ScanningLight = () => {
  const lightRef = useRef();
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    lightRef.current.position.y = Math.sin(time * 2) * 1.5;
  });

  return (
    <mesh ref={lightRef} position={[0, 0, 0.03]}>
      <planeGeometry args={[2.2, 0.1]} />
      <meshBasicMaterial color="#a855f7" transparent opacity={0.8} />
    </mesh>
  );
};

const FloatingIcons = () => {
  const iconsRef = useRef([]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    iconsRef.current.forEach((ref, i) => {
      if (ref) {
        ref.position.y += Math.sin(time + i) * 0.002;
        ref.rotation.y += 0.01;
      }
    });
  });

  return (
    <>
      {[...Array(5)].map((_, i) => (
        <mesh 
          key={i} 
          ref={el => iconsRef.current[i] = el}
          position={[(Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, -5]}
        >
          <boxGeometry args={[0.3, 0.3, 0.3]} />
          <meshStandardMaterial color={i % 2 === 0 ? "#00d4ff" : "#a855f7"} metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
    </>
  );
};

const ThreeScene = () => {
  const containerRef = useRef();

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00d4ff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#a855f7" />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <Particles count={3000} />
        <FloatingIcons />
        
        <SceneContent />

        <mesh position={[-4, 2, -3]}>
          <sphereGeometry args={[1.5, 32, 32]} />
          <MeshDistortMaterial
            color="#00d4ff"
            speed={2}
            distort={0.4}
            metalness={0.9}
            roughness={0.1}
            transparent
            opacity={0.2}
          />
        </mesh>
      </Canvas>
    </div>
  );
};

const SceneContent = () => {
  useFrame((state) => {
    // Parallax based on scroll
    const scroll = window.scrollY;
    state.camera.position.y = -scroll * 0.005;
    state.camera.lookAt(0, -scroll * 0.005, 0);
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <FloatingResume />
    </Float>
  );
};

export default ThreeScene;

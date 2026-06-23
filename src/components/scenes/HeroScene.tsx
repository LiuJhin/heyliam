"use client";

import { Float } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

const CAMERA_POSITION = 4.4;
const AMBIENT_INTENSITY = 1.25;
const DIRECTIONAL_INTENSITY = 2.8;
const POINT_INTENSITY = 10;

function Orb() {
  return (
    <Float speed={1.8} rotationIntensity={0.8} floatIntensity={0.9}>
      <mesh>
        <sphereGeometry args={[1.18, 96, 96]} />
        <meshStandardMaterial
          color="#f8f7f3"
          emissive="#ffffff"
          emissiveIntensity={0.12}
          metalness={0.18}
          roughness={0.05}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, CAMERA_POSITION] }} dpr={[1, 1.5]}>
      <color attach="background" args={["#f8f5ef"]} />
      <ambientLight intensity={AMBIENT_INTENSITY} />
      <directionalLight
        position={[3, 3, CAMERA_POSITION]}
        intensity={DIRECTIONAL_INTENSITY}
        color="#ffffff"
      />
      <pointLight position={[-3, -2, 2]} intensity={POINT_INTENSITY} color="#dbeafe" />
      <Orb />
    </Canvas>
  );
}

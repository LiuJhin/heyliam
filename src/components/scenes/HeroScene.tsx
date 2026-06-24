"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import * as BufferGeometryUtils from "three/examples/jsm/utils/BufferGeometryUtils.js";

const CLUSTER_COUNT = 42;
const COLLISION_RADIUS = 0.52;
const OUTER_RADIUS = 0.18;
const INNER_RADIUS = 0.072;
const ARM_LENGTH = 1.56;
const RADIAL_SEGMENTS = 32;
const POINTER_RADIUS = 1.55;
const POINTER_FORCE = 0.034;
const SPRING_FORCE = 0.012;
const DAMPING = 0.93;
const CAMERA_DISTANCE = 6.4;

type PieceState = {
  anchor: THREE.Vector3;
  color: THREE.Color;
  drift: number;
  position: THREE.Vector3;
  rotation: THREE.Euler;
  scale: number;
  spin: THREE.Vector3;
  velocity: THREE.Vector3;
};

function seededRandom(seed: number) {
  const value = Math.sin(seed * 127.1) * 43758.5453123;
  return value - Math.floor(value);
}

function createHollowArm() {
  const outerShell = new THREE.CylinderGeometry(
    OUTER_RADIUS,
    OUTER_RADIUS,
    ARM_LENGTH,
    RADIAL_SEGMENTS,
    1,
    true,
  );
  const innerShell = new THREE.CylinderGeometry(
    INNER_RADIUS,
    INNER_RADIUS,
    ARM_LENGTH,
    RADIAL_SEGMENTS,
    1,
    true,
  );
  innerShell.scale(-1, 1, 1);

  const frontCap = new THREE.RingGeometry(
    INNER_RADIUS,
    OUTER_RADIUS,
    RADIAL_SEGMENTS,
  );
  frontCap.rotateX(Math.PI / 2);
  frontCap.translate(0, ARM_LENGTH / 2, 0);

  const backCap = new THREE.RingGeometry(
    INNER_RADIUS,
    OUTER_RADIUS,
    RADIAL_SEGMENTS,
  );
  backCap.rotateX(-Math.PI / 2);
  backCap.translate(0, -ARM_LENGTH / 2, 0);

  return BufferGeometryUtils.mergeGeometries([
    outerShell,
    innerShell,
    frontCap,
    backCap,
  ]);
}

function createUnifiedCross() {
  const armY = createHollowArm();
  const armX = createHollowArm();
  armX.rotateZ(Math.PI / 2);

  const armZ = createHollowArm();
  armZ.rotateX(Math.PI / 2);

  return BufferGeometryUtils.mergeGeometries([armY, armX, armZ]);
}

function CameraRig() {
  const { pointer } = useThree();

  useFrame((state) => {
    const camera = state.camera;
    const targetX = pointer.x * 0.38;
    const targetY = pointer.y * 0.28;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.045);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.045);
    camera.lookAt(0, 0.1, 0);
  });

  return null;
}

function PhysicsCrossCluster() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { pointer, viewport } = useThree();

  const colors = useMemo(
    () => [
      new THREE.Color("#112fff"),
      new THREE.Color("#f3f4f6"),
      new THREE.Color("#040507"),
    ],
    [],
  );

  const crossGeom = useMemo(() => createUnifiedCross(), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pointerLocal = useMemo(() => new THREE.Vector3(), []);

  const pieces = useMemo<PieceState[]>(() => {
    return Array.from({ length: CLUSTER_COUNT }, (_, index) => {
      const t = index / CLUSTER_COUNT;
      const depthNoise = seededRandom(index + 0.17);
      const xNoise = seededRandom(index + 1.31);
      const yNoise = seededRandom(index + 2.63);
      const scaleNoise = seededRandom(index + 3.97);
      const colorNoise = seededRandom(index + 4.41);
      const driftNoise = seededRandom(index + 5.73);
      const rotXNoise = seededRandom(index + 6.11);
      const rotYNoise = seededRandom(index + 7.29);
      const rotZNoise = seededRandom(index + 8.53);
      const spinXNoise = seededRandom(index + 9.67);
      const spinYNoise = seededRandom(index + 10.89);
      const spinZNoise = seededRandom(index + 11.23);

      const z = THREE.MathUtils.lerp(-2.8, 1.65, Math.pow(depthNoise, 0.72));
      const x = (xNoise - 0.5) * 5.4 + Math.sin(t * Math.PI * 3) * 0.7;
      const y = (yNoise - 0.5) * 3.25 + Math.cos(t * Math.PI * 2.5) * 0.3;
      const scale =
        0.84 +
        scaleNoise * 0.42 +
        THREE.MathUtils.mapLinear(z, -2.8, 1.65, 0, 0.86);

      let color = colors[1];
      if (colorNoise < 0.32) {
        color = colors[0];
      } else if (colorNoise > 0.68) {
        color = colors[2];
      }

      const anchor = new THREE.Vector3(x, y, z);

      return {
        anchor,
        color,
        drift: driftNoise * Math.PI * 2,
        position: anchor.clone(),
        rotation: new THREE.Euler(
          rotXNoise * Math.PI,
          rotYNoise * Math.PI,
          rotZNoise * Math.PI,
        ),
        scale,
        spin: new THREE.Vector3(
          (spinXNoise - 0.5) * 0.0022,
          (spinYNoise - 0.5) * 0.0022,
          (spinZNoise - 0.5) * 0.0014,
        ),
        velocity: new THREE.Vector3(),
      };
    });
  }, [colors]);

  useFrame((state) => {
    if (!meshRef.current || !groupRef.current) {
      return;
    }

    const mesh = meshRef.current;
    const time = state.clock.getElapsedTime();
    pointerLocal.set(
      pointer.x * viewport.width * 0.42,
      pointer.y * viewport.height * 0.28,
      1.2,
    );

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointer.y * 0.08,
      0.035,
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      pointer.x * 0.16,
      0.035,
    );

    pieces.forEach((piece, index) => {
      const target = piece.anchor.clone();
      target.x += Math.sin(time * 0.42 + piece.drift) * 0.16;
      target.y += Math.cos(time * 0.36 + piece.drift * 0.7) * 0.14;
      target.z += Math.sin(time * 0.24 + piece.drift) * 0.08;

      piece.velocity.add(
        target.sub(piece.position).multiplyScalar(SPRING_FORCE),
      );

      const distToPointer = piece.position.distanceTo(pointerLocal);
      if (distToPointer < POINTER_RADIUS) {
        const repulsion = piece.position
          .clone()
          .sub(pointerLocal)
          .normalize()
          .multiplyScalar(
            Math.pow((POINTER_RADIUS - distToPointer) / POINTER_RADIUS, 2) *
              POINTER_FORCE,
          );
        piece.velocity.add(repulsion);
        piece.spin.x += repulsion.y * 0.08;
        piece.spin.y += repulsion.x * 0.08;
      }

      for (let otherIndex = 0; otherIndex < pieces.length; otherIndex += 1) {
        if (index === otherIndex) {
          continue;
        }

        const other = pieces[otherIndex];
        const offset = piece.position.clone().sub(other.position);
        const distance = offset.length();
        const minDistance =
          COLLISION_RADIUS * piece.scale + COLLISION_RADIUS * other.scale;

        if (distance > 0.001 && distance < minDistance) {
          const push = offset
            .normalize()
            .multiplyScalar((minDistance - distance) * 0.018);
          piece.velocity.add(push);
        }
      }

      piece.velocity.multiplyScalar(DAMPING);
      piece.position.add(piece.velocity);

      piece.rotation.x +=
        piece.spin.x + Math.sin(time * 0.24 + piece.drift) * 0.0012;
      piece.rotation.y +=
        piece.spin.y + Math.cos(time * 0.21 + piece.drift) * 0.0012;
      piece.rotation.z += piece.spin.z;
      piece.spin.multiplyScalar(0.96);

      dummy.position.copy(piece.position);
      dummy.rotation.copy(piece.rotation);
      dummy.scale.setScalar(piece.scale);
      dummy.updateMatrix();

      mesh.setMatrixAt(index, dummy.matrix);
      mesh.setColorAt(index, piece.color);
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} position={[0.1, -0.1, 0]}>
      <instancedMesh ref={meshRef} args={[crossGeom, undefined, CLUSTER_COUNT]}>
        <meshPhysicalMaterial
          clearcoat={0.34}
          clearcoatRoughness={0.18}
          metalness={0.03}
          reflectivity={0.38}
          roughness={0.24}
        />
      </instancedMesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div
      className="relative h-full w-full"
      style={{
        background:
          "radial-gradient(circle at 50% 46%, #1b1f28 0%, #0f1218 46%, #07090d 100%)",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, CAMERA_DISTANCE], fov: 29 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#090b10"]} />
        <fog attach="fog" args={["#090b10", 8, 15]} />
        <hemisphereLight
          intensity={0.8}
          color="#ffffff"
          groundColor="#050608"
        />
        <directionalLight
          position={[4.8, 5.4, 6.4]}
          intensity={4.4}
          color="#ffffff"
        />
        <directionalLight
          position={[-5.5, -1.2, 4.6]}
          intensity={2.9}
          color="#1737ff"
        />
        <pointLight
          position={[0, -3.8, 6.4]}
          intensity={10}
          distance={20}
          color="#ffffff"
        />
        <CameraRig />
        <PhysicsCrossCluster />
      </Canvas>
    </div>
  );
}

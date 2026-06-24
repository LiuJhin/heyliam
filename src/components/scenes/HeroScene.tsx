"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import * as BufferGeometryUtils from "three/examples/jsm/utils/BufferGeometryUtils.js";

const TOTAL_COUNT = 45;

const OUTER_RADIUS = 0.13;
const INNER_RADIUS = 0.055;
const ARM_LENGTH = 0.48;

const POINTER_RADIUS = 1.8;
const POINTER_FORCE = 0.008;
const SPRING_FORCE = 0.0008;
const DAMPING = 0.982;
const CAMERA_DISTANCE = 6.0;

type PieceState = {
  anchor: THREE.Vector3;
  drift: number;
  position: THREE.Vector3;
  rotation: THREE.Euler;
  baseRotation: THREE.Euler;
  scale: number;
  spin: THREE.Vector3;
  velocity: THREE.Vector3;
  colorType: 0 | 1 | 2;
  rotSpeed: THREE.Vector3;
};

function seededRandom(seed: number) {
  const value = Math.sin(seed * 127.1) * 43758.5453123;
  return value - Math.floor(value);
}

function createSingleBranch() {
  const segments = 32;
  const shape = new THREE.Shape();
  shape.absarc(0, 0, OUTER_RADIUS, 0, Math.PI * 2, false);

  const holePath = new THREE.Path();
  holePath.absarc(0, 0, INNER_RADIUS, 0, Math.PI * 2, true);
  shape.holes.push(holePath);

  const extrudeSettings = {
    depth: ARM_LENGTH - 0.02,
    steps: 1,
    curveSegments: segments,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.008,
    bevelOffset: 0,
    bevelSegments: 4,
  };

  const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geometry.translate(0, 0, 0);
  return geometry;
}

function createTrue6WayCross() {
  const branches: THREE.BufferGeometry[] = [];
  const directions = [
    new THREE.Euler(0, 0, 0),
    new THREE.Euler(Math.PI, 0, 0),
    new THREE.Euler(Math.PI / 2, 0, 0),
    new THREE.Euler(-Math.PI / 2, 0, 0),
    new THREE.Euler(0, Math.PI / 2, 0),
    new THREE.Euler(0, -Math.PI / 2, 0),
  ];

  const matrix = new THREE.Matrix4();
  directions.forEach((rot) => {
    const geom = createSingleBranch();
    matrix.makeRotationFromEuler(rot);
    geom.applyMatrix4(matrix);
    branches.push(geom);
  });

  const unified = BufferGeometryUtils.mergeGeometries(branches);
  unified.computeVertexNormals();
  return unified;
}

function createFullRadianceStudioEnv() {
  const size = 512;
  const data = new Uint8Array(size * size * 3);

  for (let y = 0; y < size; y++) {
    const yNorm = y / size;
    for (let x = 0; x < size; x++) {
      const xNorm = x / size;
      const idx = (y * size + x) * 3;

      const topSky = Math.pow(Math.max(0, 1 - yNorm * 1.1), 1.2) * 0.85;

      const leftCenter = 0.3;
      const leftWidth = 0.25;
      const leftDist = Math.abs(xNorm - leftCenter) / leftWidth;
      const leftBox =
        leftDist < 1
          ? Math.pow(Math.cos(leftDist * Math.PI * 0.5), 2) * 0.9
          : 0;

      const rightCenter = 0.75;
      const rightWidth = 0.2;
      const rightDist = Math.abs(xNorm - rightCenter) / rightWidth;
      const rightBox =
        rightDist < 1
          ? Math.pow(Math.cos(rightDist * Math.PI * 0.5), 2) * 0.5
          : 0;

      const envBase = 0.45 - yNorm * 0.15;

      const totalIntensity = envBase + leftBox + rightBox + topSky;

      data[idx] = Math.min(255, Math.floor(totalIntensity * 235));
      data[idx + 1] = Math.min(255, Math.floor(totalIntensity * 238));
      data[idx + 2] = Math.min(255, Math.floor(totalIntensity * 245));
    }
  }

  const texture = new THREE.DataTexture(data, size, size, THREE.RGBFormat);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function CameraRig({ isHovered }: { isHovered: boolean }) {
  const { pointer } = useThree();
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const passiveX = Math.sin(time * 0.2) * 0.08 + Math.cos(time * 0.09) * 0.04;
    const passiveY =
      Math.cos(time * 0.16) * 0.05 + Math.sin(time * 0.07) * 0.03;

    const targetX = isHovered ? pointer.x * 0.25 : passiveX;
    const targetY = isHovered ? pointer.y * 0.18 : passiveY;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX,
      0.02,
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY,
      0.02,
    );
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

function PhysicsCrossCluster({ isHovered }: { isHovered: boolean }) {
  const blueRef = useRef<THREE.InstancedMesh>(null);
  const whiteRef = useRef<THREE.InstancedMesh>(null);
  const blackRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { pointer, viewport } = useThree();

  const crossGeom = useMemo(() => createTrue6WayCross(), []);
  const envMap = useMemo(() => createFullRadianceStudioEnv(), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pointerLocal = useMemo(() => new THREE.Vector3(), []);

  const localColliderOffsets = useMemo(() => {
    const d = ARM_LENGTH * 0.85;
    return [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(d, 0, 0),
      new THREE.Vector3(-d, 0, 0),
      new THREE.Vector3(0, d, 0),
      new THREE.Vector3(0, -d, 0),
      new THREE.Vector3(0, 0, d),
      new THREE.Vector3(0, 0, -d),
    ];
  }, []);

  const [pieces, counts] = useMemo(() => {
    let bCount = 0,
      wCount = 0,
      blCount = 0;

    const pList = Array.from({ length: TOTAL_COUNT }, (_, index) => {
      const t = index / TOTAL_COUNT;
      const depthNoise = seededRandom(index + 0.17);
      const xNoise = seededRandom(index + 1.31);
      const yNoise = seededRandom(index + 2.63);
      const scaleNoise = seededRandom(index + 3.97);
      const colorNoise = seededRandom(index + 4.41);

      const z = THREE.MathUtils.lerp(-1.6, 0.6, Math.pow(depthNoise, 0.75));
      const x = (xNoise - 0.5) * 3.8 + Math.sin(t * Math.PI * 3) * 0.3;
      const y = (yNoise - 0.5) * 2.2 + Math.cos(t * Math.PI * 2.5) * 0.15;
      const scale =
        0.85 +
        scaleNoise * 0.25 +
        THREE.MathUtils.mapLinear(z, -1.6, 0.6, 0, 0.4);

      let colorType: 0 | 1 | 2 = 1;
      if (colorNoise < 0.35) {
        colorType = 0;
        bCount++;
      } else if (colorNoise > 0.68) {
        colorType = 2;
        blCount++;
      } else {
        wCount++;
      }

      const anchor = new THREE.Vector3(x, y, z);
      const initialRot = new THREE.Euler(
        seededRandom(index + 6.1) * Math.PI * 2,
        seededRandom(index + 7.2) * Math.PI * 2,
        seededRandom(index + 8.5) * Math.PI,
      );

      const rotSpeed = new THREE.Vector3(
        (seededRandom(index + 9.1) - 0.5) * 0.003,
        (seededRandom(index + 10.4) - 0.5) * 0.003,
        (seededRandom(index + 11.8) - 0.5) * 0.002,
      );

      return {
        anchor,
        drift: seededRandom(index + 5.7) * Math.PI * 2,
        position: anchor.clone(),
        rotation: initialRot.clone(),
        baseRotation: initialRot.clone(),
        scale,
        spin: new THREE.Vector3(),
        velocity: new THREE.Vector3(),
        colorType,
        rotSpeed,
      };
    });

    return [pList, { blue: bCount, white: wCount, black: blCount }] as const;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    const groupRotX = isHovered
      ? pointer.y * 0.02
      : Math.sin(time * 0.08) * 0.015;
    const groupRotY = isHovered
      ? pointer.x * 0.04
      : Math.cos(time * 0.06) * 0.025;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      groupRotX,
      0.02,
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      groupRotY,
      0.02,
    );

    pointerLocal.set(
      pointer.x * viewport.width * 0.42,
      pointer.y * viewport.height * 0.28,
      0.8,
    );

    pieces.forEach((piece) => {
      const target = piece.anchor.clone();

      const wave1X = Math.sin(time * 0.18 + piece.drift) * 0.22;
      const wave2X = Math.cos(time * 0.35 + piece.drift * 1.5) * 0.08;
      target.x += wave1X + wave2X;

      const wave1Y = Math.cos(time * 0.14 + piece.drift * 0.8) * 0.18;
      const wave2Y = Math.sin(time * 0.41 + piece.drift * 2.1) * 0.06;
      target.y += wave1Y + wave2Y;

      const wave1Z = Math.sin(time * 0.11 + piece.drift * 1.2) * 0.12;
      target.z += wave1Z;

      piece.velocity.add(
        target.sub(piece.position).multiplyScalar(SPRING_FORCE),
      );

      if (isHovered) {
        const dist = piece.position.distanceTo(pointerLocal);
        if (dist < POINTER_RADIUS) {
          const forceFactor = Math.pow(
            (POINTER_RADIUS - dist) / POINTER_RADIUS,
            2.5,
          );
          const repulsion = piece.position
            .clone()
            .sub(pointerLocal)
            .normalize()
            .multiplyScalar(forceFactor * POINTER_FORCE);
          piece.velocity.add(repulsion);

          piece.spin.x += repulsion.y * 0.025;
          piece.spin.y += repulsion.x * 0.025;
          piece.spin.z += (repulsion.x + repulsion.y) * 0.015;
        }
      }

      piece.baseRotation.x += piece.rotSpeed.x;
      piece.baseRotation.y += piece.rotSpeed.y;
      piece.baseRotation.z += piece.rotSpeed.z;

      piece.velocity.multiplyScalar(DAMPING);
      piece.position.add(piece.velocity);

      piece.spin.multiplyScalar(0.96);

      piece.rotation.x = THREE.MathUtils.lerp(
        piece.rotation.x + piece.spin.x,
        piece.baseRotation.x,
        0.015,
      );
      piece.rotation.y = THREE.MathUtils.lerp(
        piece.rotation.y + piece.spin.y,
        piece.baseRotation.y,
        0.015,
      );
      piece.rotation.z = THREE.MathUtils.lerp(
        piece.rotation.z + piece.spin.z,
        piece.baseRotation.z,
        0.015,
      );
    });

    const matA = new THREE.Matrix4(),
      matB = new THREE.Matrix4();
    const sphereA = new THREE.Vector3(),
      sphereB = new THREE.Vector3();
    const ballRadiusBase = OUTER_RADIUS * 1.15;

    for (let iteration = 0; iteration < 2; iteration++) {
      for (let i = 0; i < pieces.length; i++) {
        for (let j = i + 1; j < pieces.length; j++) {
          const pA = pieces[i];
          const pB = pieces[j];
          if (
            pA.position.distanceTo(pB.position) >
            ARM_LENGTH * 2.1 * pA.scale + ARM_LENGTH * 2.1 * pB.scale
          )
            continue;

          matA.makeRotationFromEuler(pA.rotation).setPosition(pA.position);
          matB.makeRotationFromEuler(pB.rotation).setPosition(pB.position);

          for (let k = 0; k < 7; k++) {
            sphereA
              .copy(localColliderOffsets[k])
              .multiplyScalar(pA.scale)
              .applyMatrix4(matA);
            for (let m = 0; m < 7; m++) {
              sphereB
                .copy(localColliderOffsets[m])
                .multiplyScalar(pB.scale)
                .applyMatrix4(matB);
              const dist = sphereA.distanceTo(sphereB);
              const minDist =
                ballRadiusBase * pA.scale + ballRadiusBase * pB.scale;

              if (dist < minDist && dist > 0.0001) {
                const overlap = minDist - dist;
                const normal = sphereA.clone().sub(sphereB).normalize();

                pA.position.addScaledVector(normal, overlap * 0.35);
                pB.position.addScaledVector(normal, -overlap * 0.35);

                const relVel = pA.velocity.clone().sub(pB.velocity);
                const velNormal = relVel.dot(normal);
                if (velNormal < 0) {
                  pA.velocity.addScaledVector(normal, -0.08 * velNormal * 0.5);
                  pB.velocity.addScaledVector(normal, 0.08 * velNormal * 0.5);
                }
              }
            }
          }
        }
      }
    }

    let bIdx = 0,
      wIdx = 0,
      blIdx = 0;
    pieces.forEach((piece) => {
      dummy.position.copy(piece.position);
      dummy.rotation.copy(piece.rotation);
      dummy.scale.setScalar(piece.scale);
      dummy.updateMatrix();

      if (piece.colorType === 0 && blueRef.current) {
        blueRef.current.setMatrixAt(bIdx++, dummy.matrix);
      } else if (piece.colorType === 1 && whiteRef.current) {
        whiteRef.current.setMatrixAt(wIdx++, dummy.matrix);
      } else if (piece.colorType === 2 && blackRef.current) {
        blackRef.current.setMatrixAt(blIdx++, dummy.matrix);
      }
    });

    if (blueRef.current) blueRef.current.instanceMatrix.needsUpdate = true;
    if (whiteRef.current) whiteRef.current.instanceMatrix.needsUpdate = true;
    if (blackRef.current) blackRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      <instancedMesh ref={blueRef} args={[crossGeom, undefined, counts.blue]}>
        <meshPhysicalMaterial
          color="#002ced"
          roughness={0.02}
          metalness={0.0}
          clearcoat={1.0}
          clearcoatRoughness={0.01}
          ior={1.52}
          envMap={envMap}
          envMapIntensity={3.6}
        />
      </instancedMesh>

      <instancedMesh ref={whiteRef} args={[crossGeom, undefined, counts.white]}>
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.02}
          metalness={0.0}
          clearcoat={1.0}
          clearcoatRoughness={0.01}
          ior={1.52}
          envMap={envMap}
          envMapIntensity={2.8}
        />
      </instancedMesh>

      <instancedMesh ref={blackRef} args={[crossGeom, undefined, counts.black]}>
        <meshStandardMaterial
          color="#12141a"
          roughness={0.78}
          metalness={0.2}
        />
      </instancedMesh>
    </group>
  );
}

export default function HeroScene() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative h-full w-full container-grab"
      style={{ background: "#11141c" }}
      onPointerOver={() => setIsHovered(true)}
      onPointerOut={() => setIsHovered(false)}
    >
      <Canvas
        camera={{ position: [0, 0, CAMERA_DISTANCE], fov: 24 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
      >
        <color attach="background" args={["#11141c"]} />
        <ambientLight intensity={0.35} />
        <directionalLight
          position={[4, 8, 5]}
          intensity={1.5}
          color="#eef2ff"
        />

        <CameraRig isHovered={isHovered} />
        <PhysicsCrossCluster isHovered={isHovered} />
      </Canvas>
    </div>
  );
}

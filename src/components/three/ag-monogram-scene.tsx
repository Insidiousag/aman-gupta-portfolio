'use client';

import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface MonogramSceneProps {
  compact?: boolean;
}

function createMonogramGeometries() {
  // Architectural 'A'
  const shapeA = new THREE.Shape();
  shapeA.moveTo(-0.98, -0.54);
  shapeA.lineTo(-0.62, 0.54);
  shapeA.lineTo(-0.40, 0.54);
  shapeA.lineTo(-0.04, -0.54);
  shapeA.lineTo(-0.26, -0.54);
  shapeA.lineTo(-0.34, -0.26);
  shapeA.lineTo(-0.68, -0.26);
  shapeA.lineTo(-0.76, -0.54);
  shapeA.closePath();

  const holeA = new THREE.Path();
  holeA.moveTo(-0.62, -0.07);
  holeA.lineTo(-0.40, -0.07);
  holeA.lineTo(-0.51, 0.29);
  holeA.closePath();
  shapeA.holes.push(holeA);

  // Architectural 'G'
  const shapeG = new THREE.Shape();
  shapeG.moveTo(0.94, 0.31);
  shapeG.lineTo(0.77, 0.54);
  shapeG.lineTo(0.24, 0.54);
  shapeG.lineTo(0.08, 0.34);
  shapeG.lineTo(0.08, -0.34);
  shapeG.lineTo(0.24, -0.54);
  shapeG.lineTo(0.80, -0.54);
  shapeG.lineTo(0.96, -0.36);
  shapeG.lineTo(0.96, 0.04);
  shapeG.lineTo(0.50, 0.04);
  shapeG.lineTo(0.50, -0.15);
  shapeG.lineTo(0.76, -0.15);
  shapeG.lineTo(0.76, -0.35);
  shapeG.lineTo(0.29, -0.35);
  shapeG.lineTo(0.29, 0.35);
  shapeG.lineTo(0.73, 0.35);
  shapeG.lineTo(0.78, 0.27);
  shapeG.closePath();

  const extrudeSettings: THREE.ExtrudeGeometryOptions = {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.025,
    bevelSegments: 4,
    curveSegments: 8,
  };

  const geoA = new THREE.ExtrudeGeometry(shapeA, extrudeSettings);
  const geoG = new THREE.ExtrudeGeometry(shapeG, extrudeSettings);
  geoA.translate(0, 0, -0.12);
  geoG.translate(0, 0, -0.12);

  return { geoA, geoG };
}

export function AGMonogramScene({ compact = false }: MonogramSceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const { geoA, geoG } = useMemo(() => createMonogramGeometries(), []);

  const floatingNodes = useMemo(
    () => [
      { pos: [1.65, 0.92, 0.45] as [number, number, number], size: 0.09, color: '#22d3ee' },
      { pos: [-1.72, -0.68, 0.55] as [number, number, number], size: 0.08, color: '#8b5cf6' },
      { pos: [1.35, -1.08, -0.45] as [number, number, number], size: 0.075, color: '#3b82f6' },
      { pos: [-1.42, 1.05, -0.38] as [number, number, number], size: 0.07, color: '#22d3ee' },
    ],
    [],
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      const targetRotY = pointer.x * (compact ? 0.22 : 0.38) + Math.sin(t * 0.45) * 0.14;
      const targetRotX = -pointer.y * (compact ? 0.14 : 0.24) + Math.cos(t * 0.35) * 0.07;

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        1 - Math.exp(-delta * 4.5),
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        1 - Math.exp(-delta * 4.5),
      );
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.26;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.19;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y += delta * 0.16;
    }
    if (nodesRef.current) {
      nodesRef.current.rotation.y = t * 0.14;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} color="#e0f2fe" />
      <pointLight position={[-4, -2, 3]} intensity={1.8} color="#8b5cf6" distance={10} />
      <pointLight position={[3, 2, -3]} intensity={1.6} color="#22d3ee" distance={10} />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={3}
          color="#38bdf8"
          scale={[6, 2, 1]}
          position={[0, 4, 3]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#818cf8"
          scale={[5, 2, 1]}
          position={[-4, -2, 2]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2}
          color="#e2e8f0"
          scale={3}
          position={[3, 1, 4]}
          target={[0, 0, 0]}
        />
      </Environment>

      <group ref={rootRef} scale={compact ? 0.84 : 1}>
        <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.35}>
          {/* Sculptural AG Monogram */}
          <group>
            <mesh geometry={geoA} castShadow receiveShadow>
              <meshPhysicalMaterial
                color="#dbeafe"
                metalness={0.82}
                roughness={0.16}
                clearcoat={0.9}
                clearcoatRoughness={0.12}
                reflectivity={1}
                emissive="#1d4ed8"
                emissiveIntensity={0.22}
              />
            </mesh>
            <mesh geometry={geoG} castShadow receiveShadow>
              <meshPhysicalMaterial
                color="#cffafe"
                metalness={0.82}
                roughness={0.16}
                clearcoat={0.9}
                clearcoatRoughness={0.12}
                reflectivity={1}
                emissive="#0891b2"
                emissiveIntensity={0.22}
              />
            </mesh>
          </group>

          {/* Subtle crystalline containment frame */}
          {!compact && (
            <mesh rotation={[0.45, 0.55, 0.15]}>
              <icosahedronGeometry args={[1.48, 0]} />
              <meshBasicMaterial
                color="#38bdf8"
                wireframe
                transparent
                opacity={0.12}
              />
            </mesh>
          )}
        </Float>

        {/* Orbital Gyroscopic Rings */}
        <mesh ref={ring1Ref} rotation={[1.15, 0.25, 0]}>
          <torusGeometry args={[1.78, 0.014, 16, compact ? 64 : 110]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.9}
            metalness={0.5}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-0.85, 0.6, 0.35]}>
          <torusGeometry args={[2.06, 0.011, 16, compact ? 64 : 110]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={0.85}
            metalness={0.5}
            roughness={0.25}
          />
        </mesh>

        {!compact && (
          <mesh ref={ring3Ref} rotation={[0.35, -0.7, 0.9]}>
            <torusGeometry args={[2.32, 0.008, 12, 100]} />
            <meshBasicMaterial color="#3b82f6" transparent opacity={0.42} />
          </mesh>
        )}

        {/* Technical Satellite Nodes */}
        <group ref={nodesRef}>
          {(compact ? floatingNodes.slice(0, 2) : floatingNodes).map((node, idx) => (
            <mesh key={idx} position={node.pos}>
              <octahedronGeometry args={[node.size, 0]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={1.2}
                metalness={0.6}
                roughness={0.15}
              />
            </mesh>
          ))}
        </group>
      </group>

      <Sparkles
        count={compact ? 22 : 48}
        scale={[5.2, 4.2, 3.6]}
        size={compact ? 1.6 : 2.1}
        speed={0.28}
        opacity={0.55}
        color="#67e8f9"
      />
    </>
  );
}

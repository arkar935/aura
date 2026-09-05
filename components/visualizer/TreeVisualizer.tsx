'use client';

import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useProgressionStore } from '@/lib/progression/store';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { useTheme } from '@/lib/theme/ThemeContext';
import { AudioEngine } from '@/lib/audio/AudioEngine';
import { SoundscapeMode } from '@/lib/audio/types';
import { Sparkles as SparklesIcon, Compass, RotateCcw, Plus, ArrowUpRight } from 'lucide-react';
import { useDocumentHidden } from '@/hooks/useDocumentHidden';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface TreeVisualizerProps {
  engine?: AudioEngine | null;
  mode?: SoundscapeMode;
  isPlaying?: boolean;
  breathingPhase?: 'inhale' | 'hold' | 'exhale' | 'rest';
  onOpenMeditation?: () => void;
}

// Branch segment definition
interface BranchNode {
  id: string;
  start: [number, number, number];
  end: [number, number, number];
  radiusBottom: number;
  radiusTop: number;
  tier: number; // 1 to 5
  length: number;
  direction: [number, number, number];
  rotation: [number, number, number];
}

// Generate mathematical fractal Bodhi Tree structure
function generateBodhiTree(): { branches: BranchNode[]; leafAnchors: [number, number, number][] } {
  const branches: BranchNode[] = [];
  const leafAnchors: [number, number, number][] = [];

  function buildBranch(
    start: [number, number, number],
    dir: THREE.Vector3,
    length: number,
    radius: number,
    tier: number,
    id: string
  ) {
    if (tier > 5) return;

    const startVec = new THREE.Vector3(...start);
    const endVec = startVec.clone().add(dir.clone().multiplyScalar(length));
    const end: [number, number, number] = [endVec.x, endVec.y, endVec.z];

    const up = new THREE.Vector3(0, 1, 0);
    const quaternion = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());
    const euler = new THREE.Euler().setFromQuaternion(quaternion);

    const branch: BranchNode = {
      id,
      start,
      end,
      radiusBottom: radius,
      radiusTop: radius * 0.72,
      tier,
      length,
      direction: [dir.x, dir.y, dir.z],
      rotation: [euler.x, euler.y, euler.z],
    };

    branches.push(branch);

    if (tier >= 2) {
      leafAnchors.push(end);
    }

    if (tier < 5) {
      const branchCount = tier === 1 ? 3 : tier === 2 ? 3 : 2;
      const angleStep = (Math.PI * 2) / branchCount;
      const spreadAngle = tier === 1 ? 0.55 : tier === 2 ? 0.65 : 0.75;

      for (let i = 0; i < branchCount; i++) {
        const phi = angleStep * i + (tier * 0.78);
        const nextDir = dir.clone();

        const perp = new THREE.Vector3(Math.cos(phi), 0, Math.sin(phi)).normalize();
        nextDir.lerp(perp, spreadAngle).normalize();
        
        nextDir.y += 0.25;
        nextDir.normalize();

        const nextLength = length * (tier === 1 ? 0.75 : 0.70);
        const nextRadius = radius * 0.68;

        buildBranch(end, nextDir, nextLength, nextRadius, tier + 1, `${id}-${i}`);
      }
    }
  }

  const trunkStart: [number, number, number] = [0, -2.4, 0];
  const trunkDir = new THREE.Vector3(0, 1, 0);
  buildBranch(trunkStart, trunkDir, 2.2, 0.28, 1, 'trunk');

  return { branches, leafAnchors };
}

// 3D Branch Mesh Component - Theme-Adaptive (Glowing White vs India Ink Lithograph)
function BranchMesh({
  branch,
  activeStage,
  isDark,
}: {
  branch: BranchNode;
  activeStage: number;
  isDark: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);
  const isVisible = branch.tier <= activeStage;
  const currentScaleRef = useRef(isVisible ? 1 : 0);

  const midPoint = useMemo(() => {
    return [
      (branch.start[0] + branch.end[0]) / 2,
      (branch.start[1] + branch.end[1]) / 2,
      (branch.start[2] + branch.end[2]) / 2,
    ] as [number, number, number];
  }, [branch]);

  useFrame((_, delta) => {
    const targetScale = isVisible ? 1 : 0;
    currentScaleRef.current = THREE.MathUtils.lerp(currentScaleRef.current, targetScale, delta * 4.5);

    if (meshRef.current) {
      meshRef.current.scale.set(
        currentScaleRef.current,
        currentScaleRef.current,
        currentScaleRef.current
      );
      meshRef.current.visible = currentScaleRef.current > 0.01;
    }
    if (wireRef.current) {
      wireRef.current.scale.set(
        currentScaleRef.current,
        currentScaleRef.current,
        currentScaleRef.current
      );
      wireRef.current.visible = currentScaleRef.current > 0.01;
    }
  });

  const cylinderGeometry = useMemo(() => {
    return new THREE.CylinderGeometry(
      branch.radiusTop,
      branch.radiusBottom,
      branch.length,
      7,
      1,
      false
    );
  }, [branch]);

  const wireframeGeometry = useMemo(() => {
    return new THREE.WireframeGeometry(cylinderGeometry);
  }, [cylinderGeometry]);

  // Color selection based on theme:
  // Dark mode: Deep obsidian trunk with white wireframe outline
  // Light mode: Matte India Ink solid core with sharp dark ink structural contours
  const trunkColor = isDark ? '#0d0d0f' : '#18181b';
  const wireColor = isDark
    ? (branch.tier === 1 ? '#ffffff' : branch.tier <= 3 ? '#d4d4d8' : '#a1a1aa')
    : (branch.tier === 1 ? '#09090b' : branch.tier <= 3 ? '#27272a' : '#52525b');
  const wireOpacity = isDark
    ? (branch.tier === 1 ? 0.8 : 0.5)
    : (branch.tier === 1 ? 0.95 : 0.75);

  return (
    <group position={midPoint} rotation={branch.rotation}>
      <mesh ref={meshRef} geometry={cylinderGeometry}>
        <meshStandardMaterial
          color={trunkColor}
          roughness={isDark ? 0.85 : 0.95}
          metalness={isDark ? 0.15 : 0.05}
          flatShading
        />
      </mesh>

      <lineSegments ref={wireRef} geometry={wireframeGeometry}>
        <lineBasicMaterial
          color={wireColor}
          transparent
          opacity={wireOpacity}
          linewidth={isDark ? 1 : 1.5}
        />
      </lineSegments>
    </group>
  );
}

// Instanced Leaves / Blossoms Component - Theme-Adaptive (Emissive Diamond vs India Ink Facets)
function InstancedLeaves({
  anchors,
  leavesCount,
  activeStage,
  isDark,
}: {
  anchors: [number, number, number][];
  leavesCount: number;
  activeStage: number;
  isDark: boolean;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const validAnchors = useMemo(() => {
    const list: THREE.Vector3[] = [];
    anchors.forEach((pos) => {
      const base = new THREE.Vector3(...pos);
      list.push(base);

      if (activeStage >= 3) {
        list.push(base.clone().add(new THREE.Vector3(0.12, 0.08, -0.06)));
        list.push(base.clone().add(new THREE.Vector3(-0.09, 0.14, 0.11)));
      }
      if (activeStage >= 4) {
        list.push(base.clone().add(new THREE.Vector3(0.08, -0.08, 0.12)));
        list.push(base.clone().add(new THREE.Vector3(-0.14, -0.05, -0.08)));
      }
      if (activeStage >= 5) {
        list.push(base.clone().add(new THREE.Vector3(0.18, 0.16, 0.05)));
        list.push(base.clone().add(new THREE.Vector3(-0.16, 0.12, -0.14)));
      }
    });
    return list;
  }, [anchors, activeStage]);

  const activeCount = Math.min(leavesCount * 3 + activeStage * 8, validAnchors.length);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const time = clock.getElapsedTime();

    for (let i = 0; i < validAnchors.length; i++) {
      if (i < activeCount) {
        const anchor = validAnchors[i];
        const phase = i * 0.4;
        
        const flutterX = Math.sin(time * 1.8 + phase) * 0.04;
        const flutterY = Math.cos(time * 2.2 + phase) * 0.04;
        const flutterZ = Math.sin(time * 1.4 + phase) * 0.04;

        dummy.position.set(
          anchor.x + flutterX,
          anchor.y + flutterY,
          anchor.z + flutterZ
        );

        dummy.rotation.set(
          Math.sin(time * 0.8 + phase) * 0.4,
          time * 0.3 + phase,
          Math.cos(time * 0.6 + phase) * 0.4
        );

        const baseScale = 0.075 + (i % 3) * 0.02;
        const breatheScale = baseScale * (1 + Math.sin(time * 1.2 + phase) * 0.15);
        dummy.scale.set(breatheScale, breatheScale * 1.6, breatheScale);
      } else {
        dummy.position.set(0, -999, 0);
        dummy.scale.set(0, 0, 0);
      }

      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  const leafGeometry = useMemo(() => {
    return new THREE.IcosahedronGeometry(1, 0);
  }, []);

  return (
    <instancedMesh
      ref={meshRef}
      args={[leafGeometry, undefined, validAnchors.length]}
    >
      <meshStandardMaterial
        color={isDark ? '#ffffff' : '#0a0a0a'}
        emissive={isDark ? '#ffffff' : '#000000'}
        emissiveIntensity={isDark ? 0.65 : 0}
        roughness={isDark ? 0.2 : 0.85}
        metalness={isDark ? 0.8 : 0.1}
        wireframe={!isDark}
      />
    </instancedMesh>
  );
}

// Zen Ground Ripple / Floor Base - Theme Adaptive
function ZenGround({ isDark }: { isDark: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <group position={[0, -2.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh ref={meshRef}>
        <ringGeometry args={[0.3, 3.8, 48, 8]} />
        <meshBasicMaterial
          color={isDark ? '#27272a' : '#a1a1aa'}
          wireframe
          transparent
          opacity={isDark ? 0.18 : 0.25}
        />
      </mesh>
      <mesh position={[0, 0, -0.05]}>
        <circleGeometry args={[0.8, 32]} />
        <meshStandardMaterial
          color={isDark ? '#09090b' : '#e4e4e7'}
          roughness={0.9}
        />
      </mesh>
    </group>
  );
}

// Tree Scene & Kinetic Ambient Sway Loop
function TreeScene({
  activeStage,
  leavesCount,
  isPlaying,
  breathingPhase,
  isDark,
}: {
  activeStage: number;
  leavesCount: number;
  isPlaying?: boolean;
  breathingPhase?: 'inhale' | 'hold' | 'exhale' | 'rest';
  isDark: boolean;
}) {
  const treeGroupRef = useRef<THREE.Group>(null);
  const levelUpTriggered = useProgressionStore(s => s.levelUpTriggered);
  const resetLevelUp = useProgressionStore(s => s.resetLevelUp);

  const { branches, leafAnchors } = useMemo(() => {
    return generateBodhiTree();
  }, []);

  useEffect(() => {
    if (levelUpTriggered) {
      const timer = setTimeout(() => {
        resetLevelUp();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [levelUpTriggered, resetLevelUp]);

  useFrame(({ clock }, delta) => {
    if (!treeGroupRef.current) return;
    const time = clock.getElapsedTime();

    let breathMod = 1.0;
    if (breathingPhase === 'inhale') breathMod = 1.25;
    else if (breathingPhase === 'exhale') breathMod = 0.85;

    const swaySpeed = isPlaying ? 0.7 : 0.4;
    const swayAngleZ = Math.sin(time * swaySpeed) * 0.028 * breathMod;
    const swayAngleX = Math.cos(time * (swaySpeed * 0.8)) * 0.018 * breathMod;

    treeGroupRef.current.rotation.z = THREE.MathUtils.lerp(
      treeGroupRef.current.rotation.z,
      swayAngleZ,
      delta * 2.5
    );
    treeGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      treeGroupRef.current.rotation.x,
      swayAngleX,
      delta * 2.5
    );

    if (levelUpTriggered) {
      treeGroupRef.current.rotation.y += delta * 1.2;
    }
  });

  return (
    <>
      <ambientLight intensity={isDark ? 0.45 : 0.85} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={isDark ? 1.2 : 1.5}
        color={isDark ? '#ffffff' : '#ffffff'}
      />
      <pointLight
        position={[-4, 3, -3]}
        intensity={isDark ? 0.6 : 0.3}
        color={isDark ? '#d4d4d8' : '#71717a'}
      />
      <pointLight
        position={[0, 1.5, 0]}
        intensity={isDark ? 1.0 : 0.4}
        color={isDark ? '#ffffff' : '#18181b'}
        distance={6}
      />

      {/* Theme-Adaptive Ambient Floating Particles */}
      <Sparkles
        count={activeStage * 25 + 40}
        scale={7}
        size={isDark ? (activeStage >= 4 ? 3.5 : 2.2) : 1.8}
        speed={0.3}
        color={isDark ? '#ffffff' : '#3f3f46'}
        opacity={isDark ? 0.55 : 0.35}
      />

      <ZenGround isDark={isDark} />

      <group ref={treeGroupRef} position={[0, 0, 0]}>
        {branches.map(b => (
          <BranchMesh
            key={b.id}
            branch={b}
            activeStage={activeStage}
            isDark={isDark}
          />
        ))}

        <InstancedLeaves
          anchors={leafAnchors}
          leavesCount={leavesCount}
          activeStage={activeStage}
          isDark={isDark}
        />
      </group>
    </>
  );
}

// Main Interactive Component
export function TreeVisualizer({
  engine: _engine,
  mode: _mode,
  isPlaying,
  breathingPhase,
  onOpenMeditation,
}: TreeVisualizerProps) {
  const { t, isBurmese } = useLanguage();
  const { isDark } = useTheme();
  const tabHidden = useDocumentHidden();
  const reduceMotion = usePrefersReducedMotion();
  const pauseViz = tabHidden || reduceMotion;
  const {
    totalSessions,
    totalMinutes,
    currentStage,
    leavesCount,
    levelUpTriggered,
    setStage,
    addSession,
  } = useProgressionStore();

  const [autoRotate, setAutoRotate] = useState(true);
  const [controlsRef, setControlsRef] = useState<any>(null);

  const stageInfo = useMemo(() => {
    return (
      t.treeProgression.stages.find(s => s.stage === currentStage) ||
      t.treeProgression.stages[0]
    );
  }, [t, currentStage]);

  const handleResetCamera = () => {
    if (controlsRef) {
      controlsRef.reset();
    }
  };

  return (
    <div className="relative w-full h-full min-h-[480px] flex flex-col items-center justify-center select-none overflow-hidden bg-[#fafafa] dark:bg-[#050505] transition-colors duration-300" role="img" aria-label="Bodhi tree progression">
      {/* 3D Canvas Scene */}
      <Canvas
        camera={{ position: [0, 0.4, 6.8], fov: 42 }}
        className="w-full h-full cursor-grab active:cursor-grabbing pointer-events-none md:pointer-events-auto"
        frameloop={pauseViz ? 'never' : 'always'}
      >
        <OrbitControls
          ref={setControlsRef}
          enablePan={false}
          minDistance={3.5}
          maxDistance={12}
          maxPolarAngle={Math.PI / 2 + 0.05}
          minPolarAngle={0.2}
          autoRotate={autoRotate && !pauseViz}
          autoRotateSpeed={0.65}
          dampingFactor={0.06}
          enableDamping
        />
        <TreeScene
          activeStage={currentStage}
          leavesCount={leavesCount}
          isPlaying={isPlaying}
          breathingPhase={breathingPhase}
          isDark={isDark}
        />
      </Canvas>

      {/* Level Up Flash Banner */}
      {levelUpTriggered && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-5 py-3 bg-white/95 dark:bg-zinc-950/90 border border-black/20 dark:border-white/40 shadow-2xl backdrop-blur-xl">
          <SparklesIcon className="w-5 h-5 text-black dark:text-white animate-spin" />
          <div className="flex flex-col text-left">
            <span className="text-xs font-bold text-black dark:text-white tracking-wide">
              {t.treeProgression.levelUp}
            </span>
            <span className="text-[11px] text-zinc-600 dark:text-zinc-400 max-w-sm">
              {t.treeProgression.levelUpDesc}
            </span>
          </div>
        </div>
      )}

      {/* Top Left: Stage & Contemplative Identity */}
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-1.5 pointer-events-auto">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/90 dark:bg-zinc-950/80 border border-black/10 dark:border-white/10 backdrop-blur-md">
          <span className="w-2 h-2 bg-black dark:bg-white animate-ping" />
          <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            {t.treeProgression.stageLabel} 0{currentStage} / 05
          </span>
          <span className="text-xs font-semibold text-black dark:text-white ml-1">
            {stageInfo.title.split('(')[0]}
          </span>
        </div>

        <p className="text-[11px] text-zinc-600 dark:text-zinc-400 max-w-xs px-2 hidden sm:block italic leading-relaxed">
          {stageInfo.traditionQuote}
        </p>
      </div>

      {/* Top Right: Kinetic 3D Controls */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 pointer-events-auto">
        <button
          onClick={() => setAutoRotate(prev => !prev)}
          title={t.visualizer.toggleAutoRotate}
          className={`flex items-center gap-1.5 min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 px-2.5 py-1.5 text-xs font-mono border backdrop-blur-md transition-all ${
            autoRotate
              ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white font-semibold'
              : 'bg-white/80 text-zinc-600 border-black/10 hover:text-black dark:bg-zinc-950/80 dark:text-zinc-400 dark:border-white/10 dark:hover:text-white'
          }`}
        >
          <Compass className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
          <span className="hidden sm:inline">{t.visualizer.toggleAutoRotate}</span>
        </button>

        <button
          onClick={handleResetCamera}
          title={t.visualizer.resetCamera}
          className="min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 p-2 sm:p-1.5 text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white bg-white/80 hover:bg-white dark:bg-zinc-950/80 dark:hover:bg-zinc-900 border border-black/10 dark:border-white/10 backdrop-blur-md transition-all flex items-center justify-center"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Bottom Center: Stage Progression Selector & Growth Telemetry */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2.5 pointer-events-auto max-w-xl w-[94%] sm:w-auto font-mono">
        {/* Stage Pills Matrix */}
        <div className="flex items-center gap-1 p-1 bg-white/90 dark:bg-zinc-950/90 border border-black/10 dark:border-white/10 backdrop-blur-xl shadow-lg">
          {[1, 2, 3, 4, 5].map(stg => (
            <button
              key={stg}
              onClick={() => setStage(stg)}
              className={`min-h-[40px] px-3 py-1 text-xs font-medium transition-all ${
                currentStage === stg
                  ? 'bg-black text-white dark:bg-white dark:text-black font-semibold shadow-sm'
                  : 'text-zinc-600 hover:text-black hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900/60'
              }`}
            >
              {isBurmese ? `အဆင့် ${stg}` : `Tier ${stg}`}
            </button>
          ))}

          <div className="h-4 w-[1px] bg-black/10 dark:bg-white/10 mx-1" />

          {/* Quick Demo Complete Session Button */}
          <button
            onClick={() => addSession(5)}
            title={t.treeProgression.addSessionDemo}
            className="flex items-center gap-1 min-h-[40px] px-2.5 py-1 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-black/10 dark:border-white/15 text-zinc-700 dark:text-zinc-200 hover:text-black dark:hover:text-white text-xs transition-all group"
          >
            <Plus className="w-3 h-3 group-hover:scale-125 transition-transform" />
            <span className="hidden sm:inline">{t.treeProgression.addSessionDemo.split('(')[0]}</span>
            <span className="sm:hidden">+Grow</span>
          </button>
        </div>

        {/* Growth Statistics Bar */}
        <div className="flex items-center justify-between gap-3 sm:gap-4 px-3 sm:px-4 py-1.5 bg-white/80 dark:bg-zinc-950/70 border border-black/5 dark:border-white/5 backdrop-blur-md text-[11px] text-zinc-600 dark:text-zinc-400">
          <div className="flex items-center gap-1.5">
            <span className="text-zinc-500">{t.treeProgression.totalSessions}:</span>
            <span className="text-black dark:text-white font-semibold">{totalSessions}</span>
          </div>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <div className="flex items-center gap-1.5">
            <span className="text-zinc-500">{t.treeProgression.totalMinutes}:</span>
            <span className="text-black dark:text-white font-semibold">{totalMinutes}m</span>
          </div>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <div className="flex items-center gap-1.5">
            <span className="text-zinc-500">{t.treeProgression.bodhiLeaves}:</span>
            <span className="text-black dark:text-white font-semibold">{leavesCount} 🍃</span>
          </div>
          {onOpenMeditation && (
            <>
              <span className="text-zinc-300 dark:text-zinc-700 hidden sm:inline">·</span>
              <button
                onClick={onOpenMeditation}
                className="hidden sm:flex items-center gap-1 text-black dark:text-zinc-300 hover:underline underline-offset-2 transition-colors"
              >
                <span>{t.common.practice}</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

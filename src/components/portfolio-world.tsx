"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { X, Move, MousePointer2 } from "lucide-react";

const places = [
  { title: "Start", subtitle: "Meet Riya", target: "top", position: [0, 0, 0] as [number, number, number], color: "#b89bd0" },
  { title: "Perspective", subtitle: "What I believe", target: "point-of-view", position: [-4, 0, -3] as [number, number, number], color: "#e8b9c9" },
  { title: "Selected work", subtitle: "Projects & proof", target: "work", position: [4, 0, -3] as [number, number, number], color: "#a8cdb7" },
  { title: "Curiosities", subtitle: "Things I explore", target: "curiosity", position: [-4, 0, 3] as [number, number, number], color: "#a9c8da" },
  { title: "My process", subtitle: "How ideas take shape", target: "method", position: [4, 0, 3] as [number, number, number], color: "#e8c5a9" },
  { title: "Contact", subtitle: "Let's connect", target: "contact", position: [0, 0, 5.5] as [number, number, number], color: "#d6b4ce" },
];

function Island({ place, onSelect }: { place: typeof places[number]; onSelect: (target: string, title: string) => void }) {
  return (
    <group position={place.position}>
      <mesh position={[0, -0.38, 0]} receiveShadow>
        <cylinderGeometry args={[1.3, 1.55, 0.45, 48]} />
        <meshStandardMaterial color="#e8dff0" roughness={0.8} />
      </mesh>
      <mesh position={[0, -0.12, 0]} receiveShadow>
        <cylinderGeometry args={[1.28, 1.28, 0.12, 48]} />
        <meshStandardMaterial color={place.color} roughness={0.7} />
      </mesh>
      <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.2}>
        <mesh position={[0, 0.48, 0]} onClick={() => onSelect(place.target, place.title)} onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = "pointer"; }} onPointerOut={() => { document.body.style.cursor = "auto"; }}>
          <torusGeometry args={[0.72, 0.055, 12, 64]} />
          <meshStandardMaterial color={place.color} emissive={place.color} emissiveIntensity={0.24} />
        </mesh>
        <mesh position={[0, 0.48, 0]} onClick={() => onSelect(place.target, place.title)}>
          <sphereGeometry args={[0.48, 32, 24]} />
          <meshStandardMaterial color={place.color} roughness={0.35} metalness={0.08} />
        </mesh>
        <Html position={[0, 1.28, 0]} center distanceFactor={10} style={{ pointerEvents: "none" }}>
          <div className="world-place-label"><strong>{place.title}</strong><span>{place.subtitle}</span></div>
        </Html>
      </Float>
      <mesh position={[0, -0.66, 0]}><cylinderGeometry args={[0.2, 0.32, 0.18, 24]} /><meshStandardMaterial color="#a88fba" /></mesh>
    </group>
  );
}

function LittleBot({ positionRef }: { positionRef: React.MutableRefObject<THREE.Vector3> }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.position.lerp(positionRef.current, 1 - Math.exp(-delta * 8));
    group.current.position.y = 0.35 + Math.sin(performance.now() * 0.003) * 0.06;
  });
  return (
    <group ref={group}>
      <mesh castShadow><sphereGeometry args={[0.34, 32, 24]} /><meshStandardMaterial color="#8061a6" roughness={0.38} /></mesh>
      <mesh position={[0, 0.04, 0.27]}><boxGeometry args={[0.38, 0.16, 0.08]} /><meshStandardMaterial color="#fff9f2" /></mesh>
      <mesh position={[-0.09, 0.04, 0.32]}><sphereGeometry args={[0.035, 12, 12]} /><meshBasicMaterial color="#40334d" /></mesh>
      <mesh position={[0.09, 0.04, 0.32]}><sphereGeometry args={[0.035, 12, 12]} /><meshBasicMaterial color="#40334d" /></mesh>
      <mesh position={[0, 0.38, 0]}><sphereGeometry args={[0.08, 12, 12]} /><meshStandardMaterial color="#e8c97a" /></mesh>
    </group>
  );
}

function WorldScene({ onSelect }: { onSelect: (target: string, title: string) => void }) {
  const bot = useRef(new THREE.Vector3(0, 0.35, 1.5));
  const keys = useRef<Record<string, boolean>>({});
  const cameraTarget = useRef(new THREE.Vector3(0, 7, 12));
  useEffect(() => {
    const down = (e: KeyboardEvent) => { if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"].includes(e.key)) { e.preventDefault(); keys.current[e.key.toLowerCase()] = true; } };
    const up = (e: KeyboardEvent) => { keys.current[e.key.toLowerCase()] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, []);
  useFrame(({ camera }, delta) => {
    const k = keys.current;
    const speed = 4.2 * delta;
    if (k.w || k.arrowup) bot.current.z -= speed;
    if (k.s || k.arrowdown) bot.current.z += speed;
    if (k.a || k.arrowleft) bot.current.x -= speed;
    if (k.d || k.arrowright) bot.current.x += speed;
    bot.current.x = THREE.MathUtils.clamp(bot.current.x, -6.2, 6.2);
    bot.current.z = THREE.MathUtils.clamp(bot.current.z, -5.2, 7);
    cameraTarget.current.set(bot.current.x, 7.5, bot.current.z + 10.5);
    camera.position.lerp(cameraTarget.current, 1 - Math.exp(-delta * 2.2));
    camera.lookAt(bot.current.x, 0, bot.current.z - 1.5);
  });
  return (
    <>
      <color attach="background" args={["#fff9f2"]} />
      <fog attach="fog" args={["#fff9f2", 17, 34]} />
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 10, 5]} intensity={2.2} castShadow />
      <Sparkles count={100} scale={[22, 6, 22]} size={2.2} speed={0.25} color="#b89bd0" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.95, 0]} receiveShadow><planeGeometry args={[24, 24]} /><meshStandardMaterial color="#f2eaf6" roughness={1} /></mesh>
      {places.map((place) => <Island key={place.target} place={place} onSelect={onSelect} />)}
      <mesh position={[0, -0.7, -1.5]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2.2, 8]} /><meshStandardMaterial color="#e7d8ec" /></mesh>
      <mesh position={[0, -0.7, 2.8]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2.2, 6]} /><meshStandardMaterial color="#e7d8ec" /></mesh>
      <LittleBot positionRef={bot} />
    </>
  );
}

export default function PortfolioWorld({ onClose, onNavigate }: { onClose: () => void; onNavigate: (target: string, title: string) => void }) {
  return (
    <div className="portfolio-world-overlay" role="dialog" aria-modal="true" aria-label="Explore Riya's portfolio world">
      <div className="portfolio-world-topbar"><div><span className="world-live-dot" /> <strong>A LITTLE WORLD OF IDEAS</strong><small>Explore at your own pace</small></div><button type="button" onClick={onClose} aria-label="Close world"><X size={20} /> Exit world</button></div>
      <Canvas camera={{ position: [0, 8, 12], fov: 46 }} shadows dpr={[1, 1.6]}>
        <WorldScene onSelect={onNavigate} />
      </Canvas>
      <div className="portfolio-world-controls"><span><Move size={15} /> Move Dot with WASD or arrow keys</span><span><MousePointer2 size={15} /> Click a destination to visit</span></div>
      <div className="portfolio-world-mobile">
        <button aria-label="Move forward" onPointerDown={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp" }))} onPointerUp={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowUp" }))} onPointerLeave={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowUp" }))}>↑</button>
        <div><button aria-label="Move left" onPointerDown={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft" }))} onPointerUp={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowLeft" }))} onPointerLeave={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowLeft" }))}>←</button><button aria-label="Move right" onPointerDown={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }))} onPointerUp={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowRight" }))} onPointerLeave={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowRight" }))}>→</button></div>
        <button aria-label="Move backward" onPointerDown={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }))} onPointerUp={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowDown" }))} onPointerLeave={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowDown" }))}>↓</button>
      </div>
    </div>
  );
}

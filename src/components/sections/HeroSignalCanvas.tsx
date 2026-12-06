"use client";

import { PointMaterial, Points } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Component,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import * as THREE from "three";
import { useTheme } from "@/components/chrome/ThemeProvider";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function SignalParticles({
  pointer,
  accentHex,
}: {
  pointer: { x: number; y: number };
  accentHex: string;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  const { positions, linePositions } = useMemo(() => {
    const count = 140;
    const pts = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = i * 2.3999632;
      const radius = 1.9 + Math.sqrt(t) * 4.2;
      pts[i * 3] = Math.cos(angle) * radius;
      pts[i * 3 + 1] = Math.sin(i * 0.73) * 2.0 + (t - 0.5) * 2.1;
      pts[i * 3 + 2] = Math.sin(angle) * radius * 0.5 - 1.5;
    }

    const segments: number[] = [];
    for (let i = 0; i < count; i += 4) {
      const next = (i + 7) % count;
      segments.push(
        pts[i * 3] ?? 0,
        pts[i * 3 + 1] ?? 0,
        pts[i * 3 + 2] ?? 0,
        pts[next * 3] ?? 0,
        pts[next * 3 + 1] ?? 0,
        pts[next * 3 + 2] ?? 0
      );
    }

    return {
      positions: pts,
      linePositions: new Float32Array(segments),
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const targetRotY = pointer.x * 0.18 + t * 0.025;
    const targetRotX = -pointer.y * 0.1 + Math.sin(t * 0.2) * 0.04;

    if (pointsRef.current) {
      pointsRef.current.rotation.y = THREE.MathUtils.lerp(
        pointsRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 2.6)
      );
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 2.6)
      );
    }
    if (linesRef.current) {
      linesRef.current.rotation.y = pointsRef.current?.rotation.y ?? 0;
      linesRef.current.rotation.x = pointsRef.current?.rotation.x ?? 0;
    }
  });

  return (
    <group>
      <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color={accentHex}
          size={0.05}
          sizeAttenuation
          depthWrite={false}
          opacity={0.55}
        />
      </Points>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={accentHex} transparent opacity={0.14} />
      </lineSegments>
    </group>
  );
}

export function StaticSignalFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute -top-28 right-[-8%] h-[420px] w-[420px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--accent-dim) 0%, transparent 70%)",
        }}
      />
      <svg
        viewBox="0 0 1200 720"
        className="h-full w-full opacity-25"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M 80 560 C 260 480, 340 220, 620 260 S 940 420, 1140 160"
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />
        <path
          d="M 120 180 C 340 260, 480 420, 760 320 S 1020 180, 1160 390"
          fill="none"
          stroke="var(--trace-track)"
          strokeWidth="1"
        />
        <circle cx="620" cy="260" r="3.5" fill="var(--accent)" />
        <circle cx="760" cy="320" r="2.5" fill="var(--accent)" opacity="0.6" />
      </svg>
    </div>
  );
}

export default function HeroSignalCanvas({
  inView,
  pointer,
}: {
  inView: boolean;
  pointer: { x: number; y: number };
}) {
  const reduced = usePrefersReducedMotion();
  const { theme } = useTheme();
  const [capableDesktop, setCapableDesktop] = useState(false);

  useEffect(() => {
    if (reduced) {
      setCapableDesktop(false);
      return;
    }

    const checkCapability = () => {
      const isDesktop = window.innerWidth >= 768;
      const cores = navigator.hardwareConcurrency ?? 8;
      if (!isDesktop || cores <= 2) {
        setCapableDesktop(false);
        return;
      }
      try {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
        setCapableDesktop(Boolean(gl));
      } catch {
        setCapableDesktop(false);
      }
    };

    checkCapability();
    window.addEventListener("resize", checkCapability);
    return () => window.removeEventListener("resize", checkCapability);
  }, [reduced]);

  if (!capableDesktop || reduced) {
    return <StaticSignalFallback />;
  }

  const accentHex = theme === "dark" ? "#ff5e2b" : "#ff4d1c";

  return (
    <WebGLErrorBoundary fallback={<StaticSignalFallback />}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <StaticSignalFallback />
        <Canvas
          dpr={[1, 1.4]}
          camera={{ position: [0, 0, 6.4], fov: 46 }}
          frameloop={inView ? "always" : "demand"}
          gl={{
            alpha: true,
            antialias: false,
            powerPreference: "low-power",
          }}
          className="opacity-45"
        >
          <SignalParticles pointer={pointer} accentHex={accentHex} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}

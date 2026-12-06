import * as THREE from 'three';
import { prefersReducedMotion, scrollState } from './smooth';

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uVelocity;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform vec3 uBg;
  uniform vec3 uAccent;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;
    vec2 m = (uMouse - 0.5) * aspect;

    float dist = length(uv - m);
    float pull = exp(-dist * 2.8) * 0.35;
    float velWarp = clamp(uVelocity * 0.015, -0.45, 0.45);

    vec2 p = uv * 2.15 + vec2(uTime * 0.035, -uTime * 0.02 + velWarp);
    float n = fbm(p + vec2(pull));

    // Topographic signal contours
    float bands = abs(fract(n * 8.0) - 0.5);
    float line = 1.0 - smoothstep(0.015, 0.055, bands);

    float fade = smoothstep(1.2, 0.2, length(uv));
    float strength = line * (0.08 + pull * 0.14) * (0.55 + 0.45 * fade);

    vec3 col = mix(uBg, uAccent, clamp(strength, 0.0, 0.22));
    gl_FragColor = vec4(col, 0.85);
  }
`;

function parseCssHexToThreeColor(raw: string, fallback: string): THREE.Color {
  const val = raw.trim();
  try {
    return new THREE.Color(val || fallback);
  } catch {
    return new THREE.Color(fallback);
  }
}

export function mountSignalField(container: HTMLElement): () => void {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });
  } catch {
    return () => {};
  }

  const lowTier =
    (typeof navigator !== 'undefined' && (navigator.hardwareConcurrency ?? 8) <= 4) ||
    window.matchMedia('(pointer: coarse)').matches;

  const setDpr = () => {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowTier ? 1 : 1.5));
  };
  setDpr();

  const canvas = renderer.domElement;
  container.appendChild(canvas);

  let isContextLost = false;
  const onContextLost = (e: Event) => {
    e.preventDefault();
    isContextLost = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };
  const onContextRestored = () => {
    isContextLost = false;
    syncLoop();
  };
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const readTheme = () => {
    const main = document.querySelector<HTMLElement>('main') || document.body;
    const styles = getComputedStyle(main);
    return {
      bg: parseCssHexToThreeColor(styles.getPropertyValue('--page-bg'), '#08090c'),
      accent: parseCssHexToThreeColor(styles.getPropertyValue('--page-accent'), '#d8ff4d'),
    };
  };

  const initialTheme = readTheme();
  const uniforms = {
    uTime: { value: 0 },
    uVelocity: { value: 0 },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uResolution: { value: new THREE.Vector2(container.clientWidth || 1, container.clientHeight || 1) },
    uBg: { value: initialTheme.bg },
    uAccent: { value: initialTheme.accent },
  };

  const geometry = new THREE.PlaneGeometry(2, 2);
  const material = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms,
    transparent: true,
    depthWrite: false,
  });

  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  let lastW = container.clientWidth || 1;
  let lastH = container.clientHeight || 1;

  const resize = () => {
    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    // Ignore minor jitter from mobile address bar collapse
    if (Math.abs(w - lastW) < 2 && Math.abs(h - lastH) < 40) return;
    lastW = w;
    lastH = h;
    setDpr();
    renderer.setSize(w, h, false);
    uniforms.uResolution.value.set(w, h);
  };
  resize();

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  let targetMouseX = 0.5;
  let targetMouseY = 0.5;
  let lastInteractionTime = performance.now();

  const wakeInteraction = () => {
    lastInteractionTime = performance.now();
    syncLoop();
  };

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    targetMouseX = e.clientX / Math.max(window.innerWidth, 1);
    targetMouseY = 1 - e.clientY / Math.max(window.innerHeight, 1);
    wakeInteraction();
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', wakeInteraction, { passive: true });

  let inView = true;
  const intersectionObserver = new IntersectionObserver((entries) => {
    inView = entries[0]?.isIntersecting ?? true;
    syncLoop();
  });
  intersectionObserver.observe(container);

  const onVisibility = () => syncLoop();
  document.addEventListener('visibilitychange', onVisibility);

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const onMotionChange = () => syncLoop();
  motionQuery.addEventListener('change', onMotionChange);

  // Re-sync shader theme after Astro page swap
  const onPageLoad = () => {
    const next = readTheme();
    uniforms.uBg.value.copy(next.bg);
    uniforms.uAccent.value.copy(next.accent);
    if (prefersReducedMotion()) {
      renderer.render(scene, camera);
    }
  };
  document.addEventListener('astro:page-load', onPageLoad);

  let rafId = 0;
  let lastTs = performance.now();

  const renderFrame = (now: number) => {
    if (isContextLost) return;
    const dt = Math.min((now - lastTs) / 1000, 0.05);
    lastTs = now;

    uniforms.uTime.value += dt;
    uniforms.uMouse.value.x += (targetMouseX - uniforms.uMouse.value.x) * 0.08;
    uniforms.uMouse.value.y += (targetMouseY - uniforms.uMouse.value.y) * 0.08;
    uniforms.uVelocity.value += (scrollState.velocity - uniforms.uVelocity.value) * 0.1;

    renderer.render(scene, camera);

    // Throttle rendering if user has been inactive for > 15s to conserve GPU
    const isIdle = now - lastInteractionTime > 15000;
    if (!prefersReducedMotion() && inView && document.visibilityState === 'visible' && !isIdle) {
      rafId = requestAnimationFrame(renderFrame);
    } else {
      rafId = 0;
    }
  };

  function syncLoop() {
    if (isContextLost) return;
    if (prefersReducedMotion()) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      renderer.render(scene, camera);
      return;
    }
    if (inView && document.visibilityState === 'visible' && !rafId) {
      lastTs = performance.now();
      lastInteractionTime = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    } else if ((!inView || document.visibilityState !== 'visible') && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  // Render static frame or start loop
  if (prefersReducedMotion()) {
    renderer.render(scene, camera);
  } else {
    syncLoop();
  }

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    canvas.removeEventListener('webglcontextrestored', onContextRestored);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('scroll', wakeInteraction);
    document.removeEventListener('visibilitychange', onVisibility);
    document.removeEventListener('astro:page-load', onPageLoad);
    motionQuery.removeEventListener('change', onMotionChange);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    canvas.remove();
  };
}

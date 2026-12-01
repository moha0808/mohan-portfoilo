import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { assetSlots, keyboardKeys } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/useScrollAnimation';

/**
 * Generates a crisp top-face texture for each colorful 3D keycap.
 */
function createKeyCapTexture(keyConfig) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Keycap base color with subtle top sheen
  ctx.fillStyle = keyConfig.color;
  ctx.fillRect(0, 0, size, size);

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, 'rgba(255,255,255,0.22)');
  grad.addColorStop(0.55, 'rgba(255,255,255,0.03)');
  grad.addColorStop(1, 'rgba(0,0,0,0.2)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle inner rim highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, size - 36, size - 36);

  // Tech mark text
  ctx.fillStyle = keyConfig.textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const fontSize = keyConfig.mark.length >= 3 ? 64 : 84;
  ctx.font = `700 ${fontSize}px "Space Grotesk", Inter, system-ui, sans-serif`;
  ctx.fillText(keyConfig.mark, size / 2, size / 2 - 8);

  // Subtle full label footer inside keycap
  ctx.globalAlpha = 0.82;
  ctx.font = '600 22px Inter, system-ui, sans-serif';
  ctx.fillText(keyConfig.name.toUpperCase().slice(0, 10), size / 2, size - 44);
  ctx.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/**
 * Computes scroll-driven 3D keyboard target pose from normalized scroll progress [0..1].
 */
function getTargetPose(progress, isCompact) {
  const p = Math.max(0, Math.min(1, progress));

  if (isCompact) {
    // Mobile / tablet composition: keep centered & slightly smaller so text stays legible
    if (p < 0.16) {
      return { x: 0, y: -1.45, z: 0, rx: 0.66, ry: -0.28, rz: 0.12, scale: 0.66, opacity: 1 };
    }
    if (p < 0.36) {
      return { x: 0, y: -0.35, z: 0.3, rx: 0.72, ry: -0.1, rz: 0.04, scale: 0.76, opacity: 1 };
    }
    if (p < 0.62) {
      return { x: 0, y: -0.45, z: -1.2, rx: 0.85, ry: 0.22, rz: -0.06, scale: 0.56, opacity: 0.32 };
    }
    if (p < 0.84) {
      return { x: 0, y: -0.1, z: -0.4, rx: 0.88, ry: 0.32, rz: -0.08, scale: 0.68, opacity: 0.75 };
    }
    return { x: 0, y: 1.55, z: 0, rx: 0.68, ry: -0.22, rz: 0.1, scale: 0.62, opacity: 0.9 };
  }

  // Desktop choreography matching reference recording timestamps:
  // 0.00-0.16 Hero -> 0.16-0.36 Tech Stack -> 0.36-0.62 Experience -> 0.62-0.84 Projects -> 0.84-1.00 Contact
  if (p < 0.18) {
    const t = p / 0.18;
    return {
      x: THREE.MathUtils.lerp(1.95, 0, t),
      y: THREE.MathUtils.lerp(-0.15, -0.35, t),
      z: THREE.MathUtils.lerp(0, 0.35, t),
      rx: THREE.MathUtils.lerp(0.64, 0.72, t),
      ry: THREE.MathUtils.lerp(-0.48, -0.16, t),
      rz: THREE.MathUtils.lerp(0.18, 0.06, t),
      scale: THREE.MathUtils.lerp(1.0, 1.12, t),
      opacity: 1,
    };
  }
  if (p < 0.36) {
    return { x: 0, y: -0.35, z: 0.35, rx: 0.72, ry: -0.16, rz: 0.06, scale: 1.12, opacity: 1 };
  }
  if (p < 0.6) {
    const t = (p - 0.36) / 0.24;
    return {
      x: 0,
      y: THREE.MathUtils.lerp(-0.35, -0.45, t),
      z: THREE.MathUtils.lerp(0.35, -1.5, t),
      rx: THREE.MathUtils.lerp(0.72, 0.9, t),
      ry: THREE.MathUtils.lerp(-0.16, 0.25, t),
      rz: THREE.MathUtils.lerp(0.06, -0.08, t),
      scale: THREE.MathUtils.lerp(1.12, 0.76, t),
      opacity: THREE.MathUtils.lerp(1, 0.42, t),
    };
  }
  if (p < 0.82) {
    const t = (p - 0.6) / 0.22;
    return {
      x: 0,
      y: THREE.MathUtils.lerp(-0.45, -0.15, t),
      z: THREE.MathUtils.lerp(-1.5, -0.3, t),
      rx: THREE.MathUtils.lerp(0.9, 0.82, t),
      ry: THREE.MathUtils.lerp(0.25, 0.38, t),
      rz: THREE.MathUtils.lerp(-0.08, -0.12, t),
      scale: THREE.MathUtils.lerp(0.76, 0.98, t),
      opacity: THREE.MathUtils.lerp(0.42, 0.88, t),
    };
  }

  const t = Math.min(1, (p - 0.82) / 0.14);
  return {
    x: THREE.MathUtils.lerp(0, 1.85, t),
    y: THREE.MathUtils.lerp(-0.15, -0.15, t),
    z: THREE.MathUtils.lerp(-0.3, 0.1, t),
    rx: THREE.MathUtils.lerp(0.82, 0.64, t),
    ry: THREE.MathUtils.lerp(0.38, -0.44, t),
    rz: THREE.MathUtils.lerp(-0.12, 0.16, t),
    scale: THREE.MathUtils.lerp(0.98, 0.96, t),
    opacity: THREE.MathUtils.lerp(0.88, 1, t),
  };
}

/**
 * Graceful CSS-3D fallback keyboard rendered if WebGL context cannot be created.
 */
function CssKeyboardFallback({ activeKey, onKeyHover, onKeySelect, scrollProgress }) {
  const isTechStack = scrollProgress >= 0.14 && scrollProgress <= 0.38;
  const isContact = scrollProgress >= 0.82;

  return (
    <div
      data-slot={assetSlots.heroKeyboard}
      className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center overflow-hidden"
    >
      <div
        className={`css-keyboard-stage transition-all duration-500 ${
          isTechStack
            ? 'translate-x-0 translate-y-6 scale-105 opacity-100'
            : isContact
            ? 'lg:translate-x-[22%] translate-y-24 lg:translate-y-4 scale-90 opacity-95'
            : 'lg:translate-x-[22%] translate-y-28 lg:translate-y-0 scale-90 opacity-90'
        }`}
      >
        <div
          className="css-keyboard-board pointer-events-auto rounded-3xl border border-white/15 bg-[#121622] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
          style={{
            transform: 'rotateX(36deg) rotateZ(-18deg)',
          }}
        >
          <div className="grid grid-cols-5 gap-2.5">
            {keyboardKeys.map((key) => {
              const isSelected = activeKey?.assetId === key.assetId;
              return (
                <button
                  key={key.assetId}
                  type="button"
                  onMouseEnter={() => onKeyHover?.(key)}
                  onMouseLeave={() => onKeyHover?.(null)}
                  onClick={() => onKeySelect?.(key)}
                  aria-label={`${key.name} (${key.category})`}
                  style={{
                    backgroundColor: key.color,
                    color: key.textColor,
                  }}
                  className={`flex h-12 w-12 sm:h-14 sm:w-14 flex-col items-center justify-center rounded-xl border border-white/25 font-heading text-xs sm:text-sm font-bold shadow-[0_6px_0_rgba(0,0,0,0.45)] transition-transform duration-150 hover:translate-y-1 cursor-pointer ${
                    isSelected ? 'translate-y-1 ring-2 ring-white' : ''
                  }`}
                >
                  <span>{key.mark}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Real-time Three.js 3D Isometric Mechanical Keyboard driven by normalized scroll progress,
 * pointer parallax, and raycasted keycap hover/click interactions.
 */
export default function Keyboard3D({
  scrollProgress = 0,
  activeKey = null,
  onKeyHover,
  onKeySelect,
  interactive = false,
}) {
  const mountRef = useRef(null);
  const progressRef = useRef(scrollProgress);
  const interactiveRef = useRef(interactive);
  const onKeyHoverRef = useRef(onKeyHover);
  const onKeySelectRef = useRef(onKeySelect);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [webglSupported] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      const testCanvas = document.createElement('canvas');
      return Boolean(
        window.WebGLRenderingContext &&
          (testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'))
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    progressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    interactiveRef.current = interactive;
  }, [interactive]);

  useEffect(() => {
    onKeyHoverRef.current = onKeyHover;
    onKeySelectRef.current = onKeySelect;
  }, [onKeyHover, onKeySelect]);

  useEffect(() => {
    if (!webglSupported) return undefined;
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      36,
      window.innerWidth / window.innerHeight,
      0.1,
      50
    );
    camera.position.set(0, 0.2, 9.8);

    // Studio lighting matching the dark nocturnal keyboard sheen
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x090b12, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(4.5, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.25);
    rimLight.position.set(-6, -2, 4);
    scene.add(rimLight);

    const warmRim = new THREE.DirectionalLight(0xff5a36, 0.75);
    warmRim.position.set(5, -4, -3);
    scene.add(warmRim);

    // Keyboard root group
    const keyboardGroup = new THREE.Group();
    scene.add(keyboardGroup);

    // Matte obsidian base chassis + dimensional platform beneath it
    const trayGeo = new RoundedBoxGeometry(4.95, 0.42, 4.05, 5, 0.16);
    const trayMat = new THREE.MeshStandardMaterial({
      color: 0x11151f,
      roughness: 0.48,
      metalness: 0.28,
    });
    const trayMesh = new THREE.Mesh(trayGeo, trayMat);
    trayMesh.position.y = -0.14;
    keyboardGroup.add(trayMesh);

    const recessGeo = new RoundedBoxGeometry(4.55, 0.14, 3.65, 4, 0.08);
    const recessMat = new THREE.MeshStandardMaterial({
      color: 0x090c14,
      roughness: 0.65,
      metalness: 0.2,
    });
    const recessMesh = new THREE.Mesh(recessGeo, recessMat);
    recessMesh.position.y = 0.04;
    keyboardGroup.add(recessMesh);

    const platformGeo = new RoundedBoxGeometry(5.5, 0.1, 4.6, 4, 0.22);
    const platformMat = new THREE.MeshStandardMaterial({
      color: 0x0b1120,
      roughness: 0.72,
      metalness: 0.35,
      transparent: true,
      opacity: 0.65,
    });
    const platformMesh = new THREE.Mesh(platformGeo, platformMat);
    platformMesh.position.y = -0.45;
    keyboardGroup.add(platformMesh);

    // Build 20 rounded colorful 3D keycaps (5 columns x 4 rows)
    const keycapGeo = new RoundedBoxGeometry(0.76, 0.42, 0.76, 5, 0.13);
    const keyMeshes = [];
    const textures = [];

    const cols = 5;
    const rows = 4;
    const spacingX = 0.87;
    const spacingZ = 0.87;
    const startX = -((cols - 1) * spacingX) / 2;
    const startZ = -((rows - 1) * spacingZ) / 2;

    keyboardKeys.forEach((keyCfg, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);

      const topTexture = createKeyCapTexture(keyCfg);
      textures.push(topTexture);

      const sideMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(keyCfg.color).multiplyScalar(0.86),
        roughness: 0.38,
        metalness: 0.12,
      });

      const topMat = new THREE.MeshStandardMaterial({
        map: topTexture,
        roughness: 0.3,
        metalness: 0.08,
      });

      // RoundedBoxGeometry uses single material index cleanly, or material array per face (top is index 2)
      const materials = [sideMat, sideMat, topMat, sideMat, sideMat, sideMat];
      const mesh = new THREE.Mesh(keycapGeo, materials);

      const baseY = 0.24;
      mesh.position.set(startX + col * spacingX, baseY, startZ + row * spacingZ);
      mesh.userData = {
        keyConfig: keyCfg,
        baseY,
        currentY: baseY,
        targetY: baseY,
      };

      keyboardGroup.add(mesh);
      keyMeshes.push(mesh);
    });

    // Pointer parallax & raycasting
    const pointer = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    let hoveredMesh = null;

    const handlePointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointer.set(nx, ny);

      if (!interactiveRef.current) {
        if (hoveredMesh) {
          hoveredMesh.userData.targetY = hoveredMesh.userData.baseY;
          hoveredMesh = null;
          onKeyHoverRef.current?.(null);
          container.style.cursor = 'default';
        }
        return;
      }

      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(keyMeshes, false);

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        if (hoveredMesh !== hit) {
          if (hoveredMesh) {
            hoveredMesh.userData.targetY = hoveredMesh.userData.baseY;
          }
          hoveredMesh = hit;
          hoveredMesh.userData.targetY = hoveredMesh.userData.baseY - 0.13;
          onKeyHoverRef.current?.(hit.userData.keyConfig);
          container.style.cursor = 'pointer';
        }
      } else if (hoveredMesh) {
        hoveredMesh.userData.targetY = hoveredMesh.userData.baseY;
        hoveredMesh = null;
        onKeyHoverRef.current?.(null);
        container.style.cursor = 'default';
      }
    };

    const handleClick = () => {
      if (!interactiveRef.current) return;
      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(keyMeshes, false);
      if (intersects.length > 0) {
        const hit = intersects[0].object;
        hit.userData.currentY = hit.userData.baseY - 0.17;
        onKeySelectRef.current?.(hit.userData.keyConfig);
      }
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('click', handleClick);
    window.addEventListener('resize', handleResize, { passive: true });

    // Current interpolated state
    const currentPose = getTargetPose(progressRef.current, window.innerWidth < 1024);
    let animId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      if (document.hidden) {
        animId = null;
        return;
      }

      const elapsed = clock.getElapsedTime();
      const isCompact = window.innerWidth < 1024;
      const target = getTargetPose(progressRef.current, isCompact);

      const lerpFactor = prefersReducedMotion ? 1 : 0.085;
      currentPose.x = THREE.MathUtils.lerp(currentPose.x, target.x, lerpFactor);
      currentPose.y = THREE.MathUtils.lerp(currentPose.y, target.y, lerpFactor);
      currentPose.z = THREE.MathUtils.lerp(currentPose.z, target.z, lerpFactor);
      currentPose.rx = THREE.MathUtils.lerp(currentPose.rx, target.rx, lerpFactor);
      currentPose.ry = THREE.MathUtils.lerp(currentPose.ry, target.ry, lerpFactor);
      currentPose.rz = THREE.MathUtils.lerp(currentPose.rz, target.rz, lerpFactor);
      currentPose.scale = THREE.MathUtils.lerp(currentPose.scale, target.scale, lerpFactor);
      currentPose.opacity = THREE.MathUtils.lerp(currentPose.opacity, target.opacity, lerpFactor);

      const floatY = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.4) * 0.06;
      const tiltX = prefersReducedMotion ? 0 : pointer.y * 0.07;
      const tiltY = prefersReducedMotion ? 0 : pointer.x * 0.09;

      keyboardGroup.position.set(currentPose.x, currentPose.y + floatY, currentPose.z);
      keyboardGroup.rotation.set(
        currentPose.rx - tiltX,
        currentPose.ry + tiltY,
        currentPose.rz
      );
      keyboardGroup.scale.setScalar(currentPose.scale);

      // Update keycap press spring
      for (let i = 0; i < keyMeshes.length; i += 1) {
        const m = keyMeshes[i];
        m.userData.currentY = THREE.MathUtils.lerp(
          m.userData.currentY,
          m.userData.targetY,
          0.22
        );
        m.position.y = m.userData.currentY;
      }

      container.style.opacity = String(currentPose.opacity);

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(animate);
      }
    };

    animate();

    const handleVisibility = () => {
      if (!document.hidden && !prefersReducedMotion && !animId) {
        clock.start();
        animId = requestAnimationFrame(animate);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    // If reduced motion is active, re-render whenever scrollProgress changes
    let scrollRenderId = null;
    const handleScrollRender = () => {
      if (!prefersReducedMotion) return;
      if (scrollRenderId) cancelAnimationFrame(scrollRenderId);
      scrollRenderId = requestAnimationFrame(animate);
    };
    window.addEventListener('scroll', handleScrollRender, { passive: true });

    return () => {
      if (animId) cancelAnimationFrame(animId);
      if (scrollRenderId) cancelAnimationFrame(scrollRenderId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScrollRender);
      document.removeEventListener('visibilitychange', handleVisibility);

      keycapGeo.dispose();
      trayGeo.dispose();
      recessGeo.dispose();
      platformGeo.dispose();
      trayMat.dispose();
      recessMat.dispose();
      platformMat.dispose();
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion, webglSupported]);

  if (!webglSupported) {
    return (
      <CssKeyboardFallback
        activeKey={activeKey}
        onKeyHover={onKeyHover}
        onKeySelect={onKeySelect}
        scrollProgress={scrollProgress}
      />
    );
  }

  return (
    <div
      ref={mountRef}
      data-slot={assetSlots.heroKeyboard}
      aria-hidden={!interactive}
      className={`fixed inset-0 z-10 transition-opacity duration-300 ${
        interactive ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    />
  );
}

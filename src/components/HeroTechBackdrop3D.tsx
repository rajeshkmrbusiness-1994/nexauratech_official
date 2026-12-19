import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function HeroTechBackdrop3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 1280;
    const height = container.clientHeight || 420;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.052);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 90);
    camera.position.set(0, 2.75, 10.6);
    camera.lookAt(0, 0.15, -1.5);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const cCyan = new THREE.Color(0x38bdf8);
    const cCobalt = new THREE.Color(0x3b82f6);
    const cViolet = new THREE.Color(0xa855f7);

    // 1. Sculpted 3D Horizon Particle Terrain (cleaner & more modern than heavy wireframes)
    const gridX = 56;
    const gridZ = 30;
    const totalPoints = gridX * gridZ;
    const pointPositions = new Float32Array(totalPoints * 3);
    const pointColors = new Float32Array(totalPoints * 3);
    const baseXZ = new Float32Array(totalPoints * 2);

    let pIdx = 0;
    for (let ix = 0; ix < gridX; ix++) {
      for (let iz = 0; iz < gridZ; iz++) {
        const x = (ix / (gridX - 1) - 0.5) * 32;
        const z = (iz / (gridZ - 1) - 0.5) * 18 - 2.0;
        baseXZ[pIdx * 2] = x;
        baseXZ[pIdx * 2 + 1] = z;

        pointPositions[pIdx * 3] = x;
        pointPositions[pIdx * 3 + 1] = -1.75;
        pointPositions[pIdx * 3 + 2] = z;

        const t = THREE.MathUtils.clamp((x + 16) / 32, 0, 1);
        if (t < 0.5) {
          _color.lerpColors(cCyan, cCobalt, t * 2);
        } else {
          _color.lerpColors(cCobalt, cViolet, (t - 0.5) * 2);
        }
        pointColors[pIdx * 3] = _color.r;
        pointColors[pIdx * 3 + 1] = _color.g;
        pointColors[pIdx * 3 + 2] = _color.b;
        pIdx++;
      }
    }

    const fieldGeo = new THREE.BufferGeometry();
    fieldGeo.setAttribute('position', new THREE.BufferAttribute(pointPositions, 3));
    fieldGeo.setAttribute('color', new THREE.BufferAttribute(pointColors, 3));
    geometries.push(fieldGeo);

    const fieldMat = new THREE.PointsMaterial({
      size: 0.088,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    materials.push(fieldMat);

    const fieldPoints = new THREE.Points(fieldGeo, fieldMat);
    scene.add(fieldPoints);

    // 2. Whisper-Thin Perspective Flow Ribbon Mesh underneath particles
    const ribbonGeo = new THREE.PlaneGeometry(34, 18, 42, 18);
    ribbonGeo.rotateX(-Math.PI / 2);
    geometries.push(ribbonGeo);

    const rPos = ribbonGeo.attributes.position as THREE.BufferAttribute;
    const rColors = new Float32Array(rPos.count * 3);
    const rBase = new Float32Array(rPos.count * 2);
    for (let i = 0; i < rPos.count; i++) {
      const rx = rPos.getX(i);
      const rz = rPos.getZ(i);
      rBase[i * 2] = rx;
      rBase[i * 2 + 1] = rz;
      const t = THREE.MathUtils.clamp((rx + 17) / 34, 0, 1);
      if (t < 0.5) {
        _color.lerpColors(cCyan, cCobalt, t * 2);
      } else {
        _color.lerpColors(cCobalt, cViolet, (t - 0.5) * 2);
      }
      rColors[i * 3] = _color.r;
      rColors[i * 3 + 1] = _color.g;
      rColors[i * 3 + 2] = _color.b;
    }
    ribbonGeo.setAttribute('color', new THREE.BufferAttribute(rColors, 3));

    const ribbonMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    });
    materials.push(ribbonMat);

    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbonMesh.position.set(0, -1.85, -2.0);
    scene.add(ribbonMesh);

    // 3. Instanced Sleek Floating Data Shards (76 delicate glowing prisms)
    const SHARD_COUNT = 76;
    const shardGeo = new THREE.OctahedronGeometry(0.056, 0);
    geometries.push(shardGeo);

    const shardMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    materials.push(shardMat);

    const shards = new THREE.InstancedMesh(shardGeo, shardMat, SHARD_COUNT);
    shards.frustumCulled = false;

    const shardMeta = Array.from({ length: SHARD_COUNT }, (_, i) => {
      const x = ((i * 89) % 280) / 10 - 14;
      const z = ((i * 53) % 160) / 10 - 9.5;
      const t = THREE.MathUtils.clamp((x + 14) / 28, 0, 1);
      if (t < 0.5) {
        _color.lerpColors(cCyan, cCobalt, t * 2);
      } else {
        _color.lerpColors(cCobalt, cViolet, (t - 0.5) * 2);
      }
      shards.setColorAt(i, _color);
      return {
        x,
        z,
        speed: 0.55 + (i % 5) * 0.2,
        lift: 0.35 + (i % 8) * 0.34,
        phase: (i / SHARD_COUNT) * Math.PI * 2,
        scale: 0.65 + (i % 4) * 0.28,
      };
    });
    if (shards.instanceColor) {
      shards.instanceColor.needsUpdate = true;
    }
    scene.add(shards);

    // 4. Precision Gyroscopic Orbital Rings framing the centered logo
    const ringGroup = new THREE.Group();
    ringGroup.position.set(0, 0.2, -3.2);
    scene.add(ringGroup);

    const ringSpecs = [
      { radius: 4.15, tube: 0.015, color: 0x38bdf8, rx: Math.PI * 0.44, ry: 0.28, opacity: 0.38 },
      { radius: 5.25, tube: 0.012, color: 0x818cf8, rx: Math.PI * 0.56, ry: -0.24, opacity: 0.3 },
      { radius: 6.4, tube: 0.01, color: 0xa855f7, rx: Math.PI * 0.49, ry: 0.14, opacity: 0.26 },
    ];

    const rings = ringSpecs.map((spec) => {
      const g = new THREE.TorusGeometry(spec.radius, spec.tube, 10, 112);
      const m = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: spec.opacity,
        blending: THREE.AdditiveBlending,
      });
      geometries.push(g);
      materials.push(m);
      const mesh = new THREE.Mesh(g, m);
      mesh.rotation.set(spec.rx, spec.ry, 0);
      ringGroup.add(mesh);
      return mesh;
    });

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, entry.contentRect.width);
        const h = Math.max(1, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const t = reducedMotion ? 0 : clock.getElapsedTime();

      // Animate sculpted horizon particle field
      const fpAttr = fieldGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < totalPoints; i++) {
        const bx = baseXZ[i * 2];
        const bz = baseXZ[i * 2 + 1];
        const y =
          -1.75 +
          Math.sin(bx * 0.34 + t * 0.95) * 0.44 +
          Math.cos(bz * 0.44 - t * 0.78) * 0.38 +
          Math.sin((bx - bz) * 0.2 + t * 0.65) * 0.24;
        fpAttr.setY(i, y);
      }
      fpAttr.needsUpdate = true;

      // Animate whisper-thin ribbon mesh in sync
      for (let i = 0; i < rPos.count; i++) {
        const bx = rBase[i * 2];
        const bz = rBase[i * 2 + 1];
        const y =
          Math.sin(bx * 0.34 + t * 0.95) * 0.44 +
          Math.cos(bz * 0.44 - t * 0.78) * 0.38;
        rPos.setY(i, y);
      }
      rPos.needsUpdate = true;

      // Float glowing shards forward across the wave
      for (let i = 0; i < SHARD_COUNT; i++) {
        const d = shardMeta[i];
        const z = ((d.z + t * d.speed + 9.5) % 16) - 9.5;
        const y =
          -1.5 +
          Math.sin(d.x * 0.34 + t * 0.95) * 0.44 +
          Math.cos(z * 0.44 - t * 0.78) * 0.38 +
          d.lift +
          Math.sin(t * 1.45 + d.phase) * 0.16;
        _dummy.position.set(d.x, y, z - 1.5);
        _dummy.rotation.set(t * 0.65 + d.phase, t * 0.95, 0);
        _dummy.scale.setScalar(d.scale);
        _dummy.updateMatrix();
        shards.setMatrixAt(i, _dummy.matrix);
      }
      shards.instanceMatrix.needsUpdate = true;

      if (!reducedMotion) {
        rings[0].rotation.z = t * 0.22;
        rings[1].rotation.z = -t * 0.16;
        rings[2].rotation.z = t * 0.11;
        ringGroup.rotation.y = THREE.MathUtils.damp(
          ringGroup.rotation.y,
          pointer.x * 0.22,
          2.6,
          delta
        );
        ringGroup.rotation.x = THREE.MathUtils.damp(
          ringGroup.rotation.x,
          pointer.y * 0.14,
          2.6,
          delta
        );
      }

      const targetCamX = pointer.x * 0.95;
      const targetCamY = 2.75 - pointer.y * 0.42;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 3.2, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 3.2, delta);
      camera.lookAt(0, 0.15, -1.5);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-95"
    />
  );
}

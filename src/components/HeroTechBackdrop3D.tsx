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

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 360;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.058);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 80);
    camera.position.set(0, 3.1, 10.5);
    camera.lookAt(0, 0.2, 0);

    // Track resources for disposal
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    // 1. Live Undulating 3D Tech Wireframe Wave Terrain (Cyan -> Cobalt -> Violet)
    const segX = 48;
    const segZ = 28;
    const waveGeo = new THREE.PlaneGeometry(32, 20, segX, segZ);
    waveGeo.rotateX(-Math.PI / 2);
    geometries.push(waveGeo);

    const posAttr = waveGeo.attributes.position as THREE.BufferAttribute;
    const vertexCount = posAttr.count;
    const basePositions = new Float32Array(vertexCount * 3);
    const colors = new Float32Array(vertexCount * 3);

    const cCyan = new THREE.Color(0x38bdf8);
    const cCobalt = new THREE.Color(0x2563eb);
    const cViolet = new THREE.Color(0xa855f7);

    for (let i = 0; i < vertexCount; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const z = posAttr.getZ(i);
      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;

      const t = THREE.MathUtils.clamp((x + 16) / 32, 0, 1);
      if (t < 0.5) {
        _color.lerpColors(cCyan, cCobalt, t * 2);
      } else {
        _color.lerpColors(cCobalt, cViolet, (t - 0.5) * 2);
      }
      colors[i * 3] = _color.r;
      colors[i * 3 + 1] = _color.g;
      colors[i * 3 + 2] = _color.b;
    }
    waveGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const waveMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    materials.push(waveMat);

    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    waveMesh.position.set(0, -1.65, -2.0);
    scene.add(waveMesh);

    // 2. Instanced Floating 3D Tech Packet Nodes (110 glowing prisms gliding over the wave)
    const NODE_COUNT = 110;
    const nodeGeo = new THREE.OctahedronGeometry(0.068, 0);
    geometries.push(nodeGeo);

    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85,
    });
    materials.push(nodeMat);

    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, NODE_COUNT);
    instancedNodes.frustumCulled = false;

    const nodeData: {
      x: number;
      z: number;
      speed: number;
      lift: number;
      phase: number;
      scale: number;
    }[] = [];

    for (let i = 0; i < NODE_COUNT; i++) {
      const x = ((i * 73) % 280) / 10 - 14;
      const z = ((i * 41) % 160) / 10 - 10;
      const t = THREE.MathUtils.clamp((x + 14) / 28, 0, 1);
      if (t < 0.5) {
        _color.lerpColors(cCyan, cCobalt, t * 2);
      } else {
        _color.lerpColors(cCobalt, cViolet, (t - 0.5) * 2);
      }
      instancedNodes.setColorAt(i, _color);
      nodeData.push({
        x,
        z,
        speed: 0.6 + (i % 5) * 0.18,
        lift: 0.35 + (i % 7) * 0.24,
        phase: (i / NODE_COUNT) * Math.PI * 2,
        scale: 0.65 + (i % 4) * 0.22,
      });
    }
    if (instancedNodes.instanceColor) {
      instancedNodes.instanceColor.needsUpdate = true;
    }
    scene.add(instancedNodes);

    // 3. Precision 3D Orbital Circuit Rings framing the horizon behind the logo
    const ringGroup = new THREE.Group();
    ringGroup.position.set(0, 0.35, -3.5);
    scene.add(ringGroup);

    const ringSpecs = [
      { radius: 4.4, tube: 0.018, color: 0x38bdf8, rx: Math.PI * 0.42, ry: 0.22 },
      { radius: 5.5, tube: 0.015, color: 0x818cf8, rx: Math.PI * 0.56, ry: -0.18 },
      { radius: 6.7, tube: 0.012, color: 0xa855f7, rx: Math.PI * 0.48, ry: 0.08 },
    ];

    const rings: THREE.Mesh[] = [];
    ringSpecs.forEach((spec) => {
      const rGeo = new THREE.TorusGeometry(spec.radius, spec.tube, 10, 96);
      const rMat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.28,
      });
      geometries.push(rGeo);
      materials.push(rMat);
      const mesh = new THREE.Mesh(rGeo, rMat);
      mesh.rotation.set(spec.rx, spec.ry, 0);
      ringGroup.add(mesh);
      rings.push(mesh);
    });

    // Subtle pointer parallax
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

      // Update wave terrain smoothly
      for (let i = 0; i < vertexCount; i++) {
        const bx = basePositions[i * 3];
        const bz = basePositions[i * 3 + 2];
        const waveY =
          Math.sin(bx * 0.38 + t * 1.15) * 0.42 +
          Math.cos(bz * 0.48 - t * 0.9) * 0.36 +
          Math.sin((bx + bz) * 0.22 + t * 0.7) * 0.22;
        posAttr.setY(i, waveY);
      }
      posAttr.needsUpdate = true;

      // Update instanced 3D tech nodes
      for (let i = 0; i < NODE_COUNT; i++) {
        const d = nodeData[i];
        const zOffset = ((d.z + t * d.speed + 10) % 16) - 10;
        const yWave =
          Math.sin(d.x * 0.38 + t * 1.15) * 0.42 +
          Math.cos(zOffset * 0.48 - t * 0.9) * 0.36;
        _dummy.position.set(
          d.x,
          -1.4 + yWave + d.lift + Math.sin(t * 1.6 + d.phase) * 0.14,
          zOffset - 2.0
        );
        _dummy.rotation.set(t * 0.8 + d.phase, t * 1.1, 0);
        _dummy.scale.setScalar(d.scale);
        _dummy.updateMatrix();
        instancedNodes.setMatrixAt(i, _dummy.matrix);
      }
      instancedNodes.instanceMatrix.needsUpdate = true;

      // Rotate subtle orbital rings
      if (!reducedMotion) {
        rings[0].rotation.z = t * 0.18;
        rings[1].rotation.z = -t * 0.14;
        rings[2].rotation.z = t * 0.1;
      }

      // Smooth pointer parallax on camera
      const targetCamX = pointer.x * 0.9;
      const targetCamY = 3.1 - pointer.y * 0.45;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 3.5, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 3.5, delta);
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
      className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
    />
  );
}

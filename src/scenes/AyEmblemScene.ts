import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { AY_PART_A_POINTS, AY_PART_Y_POINTS } from '@/components/brand/AyLogo';

export interface AyEmblemSceneOptions {
  container: HTMLElement;
  mode?: 'ambient' | 'scroll-transition';
  interactive?: boolean;
  scale?: number;
  cobaltIntensity?: number;
  particles?: boolean;
  onUnsupported?: () => void;
}

function createBrushedTitaniumMaps(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const size = 512;

  // Albedo canvas
  const aCanvas = document.createElement('canvas');
  aCanvas.width = size;
  aCanvas.height = size;
  const aCtx = aCanvas.getContext('2d')!;
  const grad = aCtx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#c8d0da');
  grad.addColorStop(0.45, '#8c96a4');
  grad.addColorStop(0.7, '#b5bfcc');
  grad.addColorStop(1, '#586373');
  aCtx.fillStyle = grad;
  aCtx.fillRect(0, 0, size, size);

  // Bump & roughness canvas
  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  const rCanvas = document.createElement('canvas');
  rCanvas.width = size;
  rCanvas.height = size;
  const rCtx = rCanvas.getContext('2d')!;
  rCtx.fillStyle = '#4a4a4a';
  rCtx.fillRect(0, 0, size, size);

  // Diagonal fine brushed titanium streaks matching branding sheet
  for (let i = -size; i < size * 2; i += 2) {
    const shade = Math.random();
    const alpha = 0.05 + shade * 0.14;
    aCtx.strokeStyle =
      shade > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(20,28,40,${alpha})`;
    aCtx.lineWidth = Math.random() * 1.4 + 0.5;
    aCtx.beginPath();
    aCtx.moveTo(i, 0);
    aCtx.lineTo(i - size * 0.72, size);
    aCtx.stroke();

    const bv = Math.floor(105 + shade * 55);
    bCtx.strokeStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.lineWidth = 1;
    bCtx.beginPath();
    bCtx.moveTo(i, 0);
    bCtx.lineTo(i - size * 0.72, size);
    bCtx.stroke();

    const rv = Math.floor(42 + shade * 70);
    rCtx.strokeStyle = `rgb(${rv},${rv},${rv})`;
    rCtx.lineWidth = 1.2;
    rCtx.beginPath();
    rCtx.moveTo(i, 0);
    rCtx.lineTo(i - size * 0.72, size);
    rCtx.stroke();
  }

  const albedo = new THREE.CanvasTexture(aCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  const bump = new THREE.CanvasTexture(bCanvas);
  const roughness = new THREE.CanvasTexture(rCanvas);

  // Use a single seamless world-scaled projection across the whole sculpture
  // so ExtrudeGeometry UVs never show rectangular tiling seams.
  [albedo, bump, roughness].forEach((t) => {
    t.wrapS = THREE.MirroredRepeatWrapping;
    t.wrapT = THREE.MirroredRepeatWrapping;
    t.repeat.set(0.16, 0.16);
    t.offset.set(0.5, 0.5);
    t.anisotropy = 4;
    t.needsUpdate = true;
  });

  return { albedo, bump, roughness };
}

function makeShape(pts: Array<[number, number]>): THREE.Shape {
  const cx = 50;
  const cy = 36.3;
  const scale = 0.068;
  const shape = new THREE.Shape();
  pts.forEach(([x, y], i) => {
    const sx = (x - cx) * scale;
    const sy = -(y - cy) * scale;
    if (i === 0) shape.moveTo(sx, sy);
    else shape.lineTo(sx, sy);
  });
  shape.closePath();
  return shape;
}

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export class AyEmblemScene {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private group: THREE.Group;
  private particles: THREE.Points | null = null;
  private pmremGenerator: THREE.PMREMGenerator | null = null;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private maps: Array<THREE.CanvasTexture> = [];
  private geometries: THREE.BufferGeometry[] = [];
  private materials: THREE.Material[] = [];
  private rafId: number | null = null;
  private observer: IntersectionObserver | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private mode: 'ambient' | 'scroll-transition';
  private baseScale: number;
  private isVisible = true;
  private disposed = false;
  private reducedMotion = false;
  private scrollProgress = 0;
  private scrollTarget = 0;
  private pointerTarget = { x: 0, y: 0 };
  private pointerCurrent = { x: 0, y: 0 };
  private startTime = performance.now();
  private onPointerMove?: (e: PointerEvent) => void;
  private onContextLost?: (e: Event) => void;

  constructor(options: AyEmblemSceneOptions) {
    this.container = options.container;
    this.mode = options.mode ?? 'ambient';
    this.baseScale = options.scale ?? 1;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    this.camera.position.set(0, 0, this.mode === 'scroll-transition' ? 9.6 : 8.6);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    if (!isWebGLAvailable()) {
      options.onUnsupported?.();
      return;
    }

    try {
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      options.onUnsupported?.();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(dpr);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.25;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setClearColor(0x000000, 0);

    // Real studio environment reflections for brushed titanium
    this.pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envRT = this.pmremGenerator.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envRT.texture;
    roomEnv.dispose();

    const dom = this.renderer.domElement;
    dom.style.width = '100%';
    dom.style.height = '100%';
    dom.style.display = 'block';
    dom.style.pointerEvents = 'none';
    this.container.appendChild(dom);

    this.onContextLost = (e) => {
      e.preventDefault();
      this.stopLoop();
      options.onUnsupported?.();
    };
    dom.addEventListener('webglcontextlost', this.onContextLost, false);

    this.setupLighting(options.cobaltIntensity ?? 1.2);
    this.buildSculpture();
    if (options.particles !== false) {
      this.buildParticles();
    }
    this.updateSize();

    this.resizeObserver = new ResizeObserver(() => this.updateSize());
    this.resizeObserver.observe(this.container);

    this.observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        this.isVisible = entry ? entry.isIntersecting : true;
        if (this.isVisible && !this.disposed) {
          this.startLoop();
        } else {
          this.stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    this.observer.observe(this.container);

    if (options.interactive && !this.reducedMotion) {
      this.onPointerMove = (e: PointerEvent) => {
        this.pointerTarget.x = THREE.MathUtils.clamp(
          (e.clientX / window.innerWidth - 0.5) * 2,
          -1,
          1
        );
        this.pointerTarget.y = THREE.MathUtils.clamp(
          (e.clientY / window.innerHeight - 0.5) * 2,
          -1,
          1
        );
      };
      window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    }

    if (this.reducedMotion) {
      this.group.rotation.set(0.08, -0.26, 0);
      this.renderOnce();
    } else {
      this.startLoop();
    }
  }

  public setScrollProgress(progress: number): void {
    this.scrollTarget = THREE.MathUtils.clamp(progress, 0, 1);
  }

  private setupLighting(intensity: number): void {
    // Crisp high key studio light from top-left
    const key = new THREE.DirectionalLight(0xf3f6fc, 2.8);
    key.position.set(-5, 6, 7);
    this.scene.add(key);

    // Signature cobalt blue rim grazing lower right bevel
    const cobaltRim = new THREE.DirectionalLight(0x345ddf, 6.2 * intensity);
    cobaltRim.position.set(6.5, -2.5, 1.5);
    this.scene.add(cobaltRim);

    // High electric cobalt backlight separating dark silhouette
    const cobaltBack = new THREE.PointLight(0x4f77f5, 36 * intensity, 22, 1.6);
    cobaltBack.position.set(3.2, -2.4, -1.8);
    this.scene.add(cobaltBack);

    // Upper cool silver edge accent
    const silverBack = new THREE.PointLight(0xc2d8ff, 18 * intensity, 20, 1.6);
    silverBack.position.set(-3.4, 3.2, -1.6);
    this.scene.add(silverBack);
  }

  private buildSculpture(): void {
    const { albedo, bump, roughness } = createBrushedTitaniumMaps();
    this.maps.push(albedo, bump, roughness);

    const faceMat = new THREE.MeshStandardMaterial({
      color: 0xd8dfe8,
      metalness: 0.96,
      roughness: 0.28,
      map: albedo,
      bumpMap: bump,
      bumpScale: 0.022,
      roughnessMap: roughness,
      envMapIntensity: 1.55,
    });

    const bevelSideMat = new THREE.MeshStandardMaterial({
      color: 0x162442,
      metalness: 0.92,
      roughness: 0.2,
      emissive: new THREE.Color(0x2850d6),
      emissiveIntensity: 0.65,
      envMapIntensity: 1.2,
    });

    this.materials.push(faceMat, bevelSideMat);

    const extrudeOpts: THREE.ExtrudeGeometryOptions = {
      depth: 0.56,
      bevelEnabled: true,
      bevelThickness: 0.095,
      bevelSize: 0.075,
      bevelSegments: 6,
      steps: 1,
    };

    const geoA = new THREE.ExtrudeGeometry(makeShape(AY_PART_A_POINTS), extrudeOpts);
    const geoY = new THREE.ExtrudeGeometry(makeShape(AY_PART_Y_POINTS), extrudeOpts);

    // Slight Z offset gives authentic interlocking shadow depth between A and Y
    geoY.translate(0, 0, 0.08);
    this.geometries.push(geoA, geoY);

    const meshA = new THREE.Mesh(geoA, [faceMat, bevelSideMat]);
    const meshY = new THREE.Mesh(geoY, [faceMat, bevelSideMat]);

    // Center the combined sculpture around origin
    const sculpture = new THREE.Group();
    sculpture.add(meshA, meshY);
    const box = new THREE.Box3().setFromObject(sculpture);
    const center = box.getCenter(new THREE.Vector3());
    sculpture.position.sub(center);

    // Subtle crisp cobalt wireframe bevel accent
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x6b90ff,
      transparent: true,
      opacity: 0.28,
    });
    this.materials.push(edgeMat);

    const edgeA = new THREE.EdgesGeometry(geoA, 28);
    const edgeY = new THREE.EdgesGeometry(geoY, 28);
    this.geometries.push(edgeA, edgeY);
    const linesA = new THREE.LineSegments(edgeA, edgeMat);
    const linesY = new THREE.LineSegments(edgeY, edgeMat);
    sculpture.add(linesA, linesY);

    this.group.add(sculpture);
    this.group.scale.setScalar(this.baseScale);
  }

  private buildParticles(): void {
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x7ea2ff,
      size: 0.045,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.geometries.push(pGeo);
    this.materials.push(pMat);
    this.particles = new THREE.Points(pGeo, pMat);
    this.scene.add(this.particles);
  }

  private updateSize(): void {
    if (!this.renderer || this.disposed) return;
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    if (this.reducedMotion) this.renderOnce();
  }

  private renderOnce(): void {
    if (!this.renderer || this.disposed) return;
    this.renderer.render(this.scene, this.camera);
  }

  private startLoop(): void {
    if (this.rafId !== null || !this.renderer || this.disposed) return;
    const tick = (now: number) => {
      if (this.disposed || !this.isVisible) {
        this.rafId = null;
        return;
      }
      const elapsed = (now - this.startTime) / 1000;

      this.pointerCurrent.x += (this.pointerTarget.x - this.pointerCurrent.x) * 0.06;
      this.pointerCurrent.y += (this.pointerTarget.y - this.pointerCurrent.y) * 0.06;

      if (this.mode === 'scroll-transition') {
        // Smooth damping of scroll progress
        this.scrollProgress += (this.scrollTarget - this.scrollProgress) * 0.1;
        const p = this.scrollProgress;

        // 0..0.55: dramatic cinematic 3D sweep + tilt
        // 0.55..1.0: accelerate forward toward camera to expand into next chapter
        const rotatePhase = Math.min(1, p / 0.72);
        const zoomPhase = Math.max(0, (p - 0.58) / 0.42);
        const zoomEase = zoomPhase * zoomPhase * zoomPhase;

        this.group.rotation.y =
          -0.65 + rotatePhase * Math.PI * 1.15 + this.pointerCurrent.x * 0.18;
        this.group.rotation.x =
          0.16 * Math.sin(rotatePhase * Math.PI) + this.pointerCurrent.y * 0.12;
        this.group.rotation.z = -0.06 * (1 - rotatePhase);

        this.camera.position.z = THREE.MathUtils.lerp(9.6, 1.8, zoomEase);
        const s = this.baseScale * (0.9 + rotatePhase * 0.22 + zoomEase * 2.1);
        this.group.scale.setScalar(s);

        if (this.particles) {
          this.particles.rotation.y = p * 0.55 + elapsed * 0.025;
          this.particles.position.z = zoomEase * 2.5;
        }
      } else {
        // Ambient hero sculptural presence with refined arrival
        const arrival = Math.min(1, elapsed / 1.5);
        const ease = 1 - Math.pow(1 - arrival, 3);
        const rotIntro = (1 - ease) * Math.PI * 0.45;
        this.group.rotation.y =
          -0.28 + rotIntro + Math.sin(elapsed * 0.55) * 0.16 + this.pointerCurrent.x * 0.28;
        this.group.rotation.x =
          0.08 + Math.cos(elapsed * 0.42) * 0.06 + this.pointerCurrent.y * 0.16;
        this.group.position.y = Math.sin(elapsed * 0.65) * 0.09;
        if (this.particles) {
          this.particles.rotation.y = elapsed * 0.03;
        }
      }

      this.renderOnce();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  public dispose(): void {
    this.disposed = true;
    this.stopLoop();
    this.observer?.disconnect();
    this.resizeObserver?.disconnect();
    if (this.onPointerMove) {
      window.removeEventListener('pointermove', this.onPointerMove);
    }
    this.geometries.forEach((g) => g.dispose());
    this.materials.forEach((m) => m.dispose());
    this.maps.forEach((t) => t.dispose());
    this.envRT?.dispose();
    this.pmremGenerator?.dispose();
    if (this.renderer) {
      const dom = this.renderer.domElement;
      if (this.onContextLost) {
        dom.removeEventListener('webglcontextlost', this.onContextLost);
      }
      this.renderer.dispose();
      dom.parentElement?.removeChild(dom);
      this.renderer = null;
    }
  }
}

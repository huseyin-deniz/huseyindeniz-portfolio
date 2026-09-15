"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
const positions = [-6.4, 0, 6.4],
  images = [
    "/images/digital-twin-lab.png",
    "/images/earth-observation.png",
    "/images/software-studio.png",
  ];
export default function ImmersiveScene({
  active,
  detail,
  onSelect,
  onFeature,
}: {
  active: number;
  detail: boolean;
  onSelect: (i: number) => void;
  onFeature: (key: string) => void;
}) {
  const mount = useRef<HTMLDivElement>(null),
    activeRef = useRef(active),
    detailRef = useRef(detail);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);
  useEffect(() => {
    detailRef.current = detail;
  }, [detail]);
  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xedeae3, 0.042);
    const camera = new THREE.PerspectiveCamera(
      42,
      host.clientWidth / host.clientHeight,
      0.1,
      100,
    );
    camera.position.set(positions[activeRef.current], 0.3, 8.8);
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      host.dataset.graphics = "unavailable";
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);
    scene.add(new THREE.HemisphereLight(0xfffbf0, 0x879ca4, 2.5));
    const sun = new THREE.DirectionalLight(0xffffff, 3);
    sun.position.set(-4, 8, 6);
    scene.add(sun);
    const group = new THREE.Group();
    scene.add(group);
    const loader = new THREE.TextureLoader(),
      planes: THREE.Mesh[] = [];

    const hive = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.82, 0.32, 0.68),
        new THREE.MeshStandardMaterial({
          color: i === 1 ? 0xb9823f : 0xc99b58,
          roughness: 0.82,
        }),
      );
      box.position.y = i * 0.3;
      hive.add(box);
    }
    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(0.98, 0.12, 0.82),
      new THREE.MeshStandardMaterial({ color: 0x79624b, roughness: 0.7 }),
    );
    roof.position.y = 1.02;
    hive.add(roof);
    hive.position.set(-6.2, -2.55, 0.4);
    group.add(hive);
    const sensors: THREE.Mesh[] = [];
    [
      ["temperature", -0.58, 0.72],
      ["humidity", 0.58, 0.42],
      ["weight", 0, -0.14],
      ["gas", 0.55, 0.92],
    ].forEach(([name, x, y]) => {
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 20, 20),
        new THREE.MeshBasicMaterial({ color: 0x9ef3d0 }),
      );
      dot.position.set(Number(x), Number(y), 0.39);
      dot.userData.feature = name;
      hive.add(dot);
      sensors.push(dot);
    });
    const earthGroup = new THREE.Group();
    earthGroup.position.set(0.1, -2.3, 0.25);
    group.add(earthGroup);
    const earthTexture = loader.load("/images/earth-surface.jpg");
    earthTexture.colorSpace = THREE.SRGBColorSpace;
    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(0.9, 48, 48),
      new THREE.MeshPhysicalMaterial({
        map: earthTexture,
        color: 0xffffff,
        roughness: 0.6,
        metalness: 0.06,
        clearcoat: 0.3,
      }),
    );
    earthGroup.add(earth);
    const grid = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.SphereGeometry(0.915, 18, 12)),
      new THREE.LineBasicMaterial({
        color: 0xb9e5dd,
        transparent: true,
        opacity: 0.22,
      }),
    );
    earthGroup.add(grid);
    const orbit = new THREE.Mesh(
      new THREE.TorusGeometry(1.32, 0.012, 8, 100),
      new THREE.MeshBasicMaterial({
        color: 0x89c9cb,
        transparent: true,
        opacity: 0.75,
      }),
    );
    orbit.rotation.x = 1.1;
    orbit.rotation.y = 0.3;
    earthGroup.add(orbit);
    const satellite = new THREE.Group(),
      satBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.25, 0.18, 0.18),
        new THREE.MeshStandardMaterial({
          color: 0xb47755,
          metalness: 0.55,
          roughness: 0.35,
        }),
      );
    satBody.userData.feature = "satellite";
    satellite.add(satBody);
    [-1, 1].forEach((side) => {
      const panel = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.015, 0.25),
        new THREE.MeshStandardMaterial({
          color: 0x345f76,
          metalness: 0.4,
          roughness: 0.35,
        }),
      );
      panel.position.x = side * 0.43;
      satellite.add(panel);
    });
    satellite.position.set(1.1, 0.55, 0.5);
    earthGroup.add(satellite);
    const geoFeatures: THREE.Mesh[] = [];
    [
      ["drone", -0.55, 0.52, 0.66, 0xf6d48a],
      ["ndvi", 0.58, 0.15, 0.72, 0x9ef0b7],
      ["route", -0.2, -0.55, 0.78, 0xffaa88],
    ].forEach(([name, x, y, z, color]) => {
      const marker = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 20, 20),
        new THREE.MeshBasicMaterial({ color: Number(color) }),
      );
      marker.position.set(Number(x), Number(y), Number(z));
      marker.userData.feature = name;
      earthGroup.add(marker);
      geoFeatures.push(marker);
    });
    const server = new THREE.Group();
    server.position.set(6.4, -2.3, 0.4);
    group.add(server);
    const softwareNodes: THREE.Mesh[] = [];
    [
      ["interface", 0, 0.75, 0x8fc6d6],
      ["api", -0.48, 0.2, 0xd9a77d],
      ["data", 0.48, 0.2, 0x7f93aa],
      ["intelligence", 0, -0.35, 0xb29bd5],
    ].forEach(([name, x, y, color], i) => {
      const node = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 0.22, 0.48),
        new THREE.MeshStandardMaterial({
          color: Number(color),
          metalness: 0.28,
          roughness: 0.4,
        }),
      );
      node.position.set(Number(x), Number(y), i * -0.08);
      node.userData.feature = name;
      server.add(node);
      softwareNodes.push(node);
    });
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xa9c8cf,
      transparent: true,
      opacity: 0.48,
    });
    [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
    ].forEach(([a, b]) =>
      server.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([
            softwareNodes[a].position,
            softwareNodes[b].position,
          ]),
          lineMaterial,
        ),
      ),
    );
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(32, 18),
      new THREE.MeshStandardMaterial({ color: 0xe6e1d8, roughness: 1 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -3;
    floor.visible = false;
    scene.add(floor);
    const raycaster = new THREE.Raycaster(),
      pointer = new THREE.Vector2(),
      interactive = [...sensors, ...geoFeatures, satBody, ...softwareNodes];
    let mx = 0,
      my = 0,
      raf = 0;
    const move = (e: PointerEvent) => {
      mx = (e.clientX / innerWidth - 0.5) * 2;
      my = (e.clientY / innerHeight - 0.5) * 2;
      pointer.set(mx, -my);
    };
    const click = (e: MouseEvent) => {
      pointer.set(
        (e.clientX / innerWidth) * 2 - 1,
        1 - (e.clientY / innerHeight) * 2,
      );
      raycaster.setFromCamera(pointer, camera);
      if (detailRef.current) {
        const targets =
          activeRef.current === 0
            ? sensors
            : activeRef.current === 1
              ? [...geoFeatures, satBody]
              : softwareNodes;
        const hit = raycaster.intersectObjects(targets, true)[0],
          feature =
            hit?.object.userData.feature ||
            hit?.object.parent?.userData.feature;
        if (feature) {
          onFeature(feature);
          return;
        }
      }
      const hit = raycaster.intersectObjects(planes)[0];
      if (hit) onSelect(hit.object.userData.index);
    };
    addEventListener("pointermove", move);
    renderer.domElement.addEventListener("click", click);
    const clock = new THREE.Clock();

    const bees = Array.from({ length: 9 }, (_, i) => {
      const bee = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 12, 8),
        new THREE.MeshStandardMaterial({ color: 0xdda843, roughness: 0.65 }),
      );
      body.scale.set(1.5, 0.8, 0.8);
      bee.add(body);
      for (let j = -1; j <= 1; j++) {
        const stripe = new THREE.Mesh(
          new THREE.TorusGeometry(0.041, 0.01, 5, 12),
          new THREE.MeshStandardMaterial({ color: 0x30261c }),
        );
        stripe.rotation.y = Math.PI / 2;
        stripe.position.x = j * 0.032;
        bee.add(stripe);
      }
      const wings = [-1, 1].map((side) => {
        const w = new THREE.Mesh(
          new THREE.SphereGeometry(0.06, 10, 6),
          new THREE.MeshPhysicalMaterial({
            color: 0xecf3ed,
            transparent: true,
            opacity: 0.6,
            side: THREE.DoubleSide,
          }),
        );
        w.scale.set(0.9, 0.08, 1.5);
        w.position.set(0, 0.035, side * 0.05);
        bee.add(w);
        return w;
      });
      group.add(bee);
      return { bee, wings, phase: i * 0.9 };
    });
    const scan = new THREE.Group();
    earthGroup.add(scan);
    const scanMat = new THREE.MeshBasicMaterial({
      color: 0x8cf4cc,
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const footprint = new THREE.Mesh(
      new THREE.RingGeometry(0.12, 0.19, 40),
      scanMat,
    );
    footprint.position.set(0.15, 0.25, 0.87);
    footprint.lookAt(new THREE.Vector3(0.3, 0.5, 1.74));
    scan.add(footprint);
    const beam = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(1.1, 0.55, 0.5),
        footprint.position,
      ]),
      new THREE.LineBasicMaterial({
        color: 0xb9ffe9,
        transparent: true,
        opacity: 0.65,
      }),
    );
    scan.add(beam);
    const scanPatch = new THREE.Mesh(
      new THREE.SphereGeometry(0.924, 24, 12, 0.9, 0.35, 0.9, 0.3),
      new THREE.MeshBasicMaterial({
        color: 0x70dcac,
        transparent: true,
        opacity: 0.3,
        side: THREE.DoubleSide,
      }),
    );
    earthGroup.add(scanPatch);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let sceneVisible = true,
      lastFrame = 0;
    const observed = document.getElementById("work");
    const observer = new IntersectionObserver(([entry]) => {
      sceneVisible = entry.isIntersecting;
    });
    if (observed) observer.observe(observed);
    const render = () => {
      raf = requestAnimationFrame(render);
      const now = performance.now();
      if (
        document.hidden ||
        (!sceneVisible && !detailRef.current) ||
        now - lastFrame < (reduced.matches ? 100 : 33)
      )
        return;
      lastFrame = now;
      const t = reduced.matches ? 0 : clock.getElapsedTime(),
        current = activeRef.current,
        isDetail = detailRef.current,
        targetX = positions[current],
        targetZ = isDetail ? (current === 1 ? 4.35 : 3.65) : 8.8;
      camera.position.x +=
        (targetX + mx * (isDetail ? 0.18 : 0.38) - camera.position.x) * 0.045;
      camera.position.y +=
        ((isDetail ? -1.55 : 0) - my * 0.22 - camera.position.y) * 0.04;
      camera.position.z += (targetZ - camera.position.z) * 0.045;
      camera.lookAt(targetX, isDetail ? -1.9 : 0, 0);
      earthGroup.rotation.y =
        t * (isDetail && current === 1 ? 0.28 : 0.12) +
        mx * (current === 1 ? 0.35 : 0.08);
      grid.rotation.y = -t * 0.05;
      orbit.rotation.z = t * 0.12;
      satellite.position.y = 0.55 + Math.sin(t * 1.2) * 0.08;
      satellite.rotation.y = t * 0.2;
      hive.rotation.y =
        isDetail && current === 0
          ? t * 0.28 + mx * 0.18
          : Math.sin(t * 0.45) * 0.08;
      server.rotation.y =
        isDetail && current === 2
          ? mx * 0.28 + Math.sin(t * 0.35) * 0.08
          : Math.sin(t * 0.5) * -0.09;
      [...sensors, ...geoFeatures, ...softwareNodes].forEach((s, i) =>
        s.scale.setScalar(1 + Math.sin(t * 2 + i) * 0.12),
      );
      planes.forEach((p, i) => (p.position.y = Math.sin(t * 0.55 + i) * 0.055));
      hive.visible = current === 0;
      earthGroup.visible = current === 1;
      server.visible = current === 2;
      bees.forEach(({ bee, wings, phase }) => {
        bee.visible = current === 0;
        bee.position.set(
          -6.2 + Math.cos(t * 0.55 + phase) * 1.2,
          -1.75 + Math.sin(t * 0.8 + phase) * 0.65,
          0.6 + Math.sin(t * 0.55 + phase) * 0.65,
        );
        bee.rotation.y = -t * 0.55 - phase;
        wings.forEach(
          (w, j) =>
            (w.rotation.x = Math.sin(t * 55 + phase) * (j ? 1 : -1) * 0.7),
        );
      });
      footprint.scale.setScalar(1 + ((t * 0.4) % 1));
      scanMat.opacity = 0.35 * (1 - ((t * 0.4) % 1));
      scanPatch.material.opacity = 0.2 + Math.sin(t) * 0.12;
      renderer.render(scene, camera);
    };
    render();
    const resize = () => {
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };
    addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      scene.traverse((obj) => {
        const drawable = obj as THREE.Mesh;
        if (drawable.geometry) drawable.geometry.dispose();
        if (drawable.material) {
          const materials = Array.isArray(drawable.material)
            ? drawable.material
            : [drawable.material];
          materials.forEach((m) => m.dispose());
        }
      });
      earthTexture.dispose();
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      renderer.domElement.removeEventListener("click", click);
      renderer.dispose();
      host.removeChild(renderer.domElement);
    };
  }, [onSelect, onFeature]);
  return <div className="immersive-canvas" ref={mount} aria-hidden="true" />;
}

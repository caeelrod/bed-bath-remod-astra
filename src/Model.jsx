import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RotateCcw } from "lucide-react";
import { layout, products, sketch } from "./model";

function furnish(scene, plan, light) {
  const oak = 0xa26a42,
    plaster = 0xfff7e9,
    linen = 0xf6eddd,
    green = 0x697152,
    bronze = 0xba843b;
  const materials = new Map();
  function box(x, z, y, w, d, h, color, r = 0) {
    if (!materials.has(color))
      materials.set(
        color,
        new THREE.MeshStandardMaterial({ color, roughness: 0.82 }),
      );
    const geo = r
      ? new RoundedBoxGeometry(w, h, d, 2, r)
      : new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, materials.get(color));
    mesh.position.set(x + w / 2, y + h / 2, z + d / 2);
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  }
  box(-5, -5, -6, plan.w + 10, plan.end + 10, 5, 0x9e8d73);
  box(0, 0, -1, plan.w, plan.end, 1, 0xd1a279);
  box(0, 0, 0, plan.w, sketch.bath, 0.15, 0xe7ddca);
  for (let x = 0; x < plan.w; x += 6)
    box(x, plan.y, 0, 5.9, sketch.bed, 0.15, x % 12 ? 0xd1a67e : 0xc99c77);
  for (const [x, z, w, d] of plan.walls) box(x, z, -1, w, d, 25, plaster);
  if (!plan.existing) box(43, plan.y + 28, 0.2, 75, 92, 0.4, 0xc49175);
  if (!plan.tub && !plan.existing) {
    box(73, 54, 0.3, 62, 19, 30, oak);
    box(116, 73, 0.3, 19, 38, 30, oak);
    for (let x = 76; x < 132; x += 5)
      box(x, 58, 30.3, 4, 13, 2, x % 3 ? linen : green, 1);
  }
  for (const { x, y: z, width: w, depth: d, type } of plan.items) {
    switch (type) {
      case "bed":
        box(x, z, 6, w, d, 8, oak, 1);
        for (const px of [x + 3, x + w - 8])
          for (const pz of [z + 3, z + d - 8]) box(px, pz, 0, 5, 5, 6, oak);
        box(x + w - 4, z, 1, 4, d, products.bed[2] - 1, oak, 1);
        box(x + 2, z + 2, 14, w - 6, d - 4, 11, linen, 4);
        box(x, z, 22, w - 25, d, 6, plaster, 2);
        box(x + 6, z - 1, 27, 20, d + 2, 2, green, 1);
        for (const pz of [z + 4, z + 35]) {
          box(x + w - 24, pz, 23, 18, 28, 9, linen, 4);
          box(x + w - 31, pz + 3, 27, 10, 22, 7, green, 3);
        }
        box(x + w - 37, z + 20, 28, 8, 27, 6, 0xab5731, 3);
        break;
      case "stand":
        box(x, z, 6, w, d, 20, linen, 1);
        for (const h of [10, 16, 22]) box(x - 0.5, z + 10, h, 1, 12, 1, bronze);
        for (const off of [2, d - 3]) box(x + 2, z + off, 0, 14, 1, 6, bronze);
        box(x + 8, z + 14, 26, 4, 4, 10, bronze, 2);
        box(x + 4, z + 10, 34, 12, 12, 9, 0xffdea4, 3);
        break;
      case "dresser":
      case "reach":
        box(x, z, 0, w, d, type === "reach" ? 23 : products.dresser[2], oak, 1);
        if (type === "dresser")
          for (let i = 1; i < 3; i++)
            box(x + w, z, i * 12, 0.5, d, 1, 0x5b3e29);
        if (type === "reach") box(119, z, 23, 19, -plan.spare, 5, 0xcf4120);
        break;
      case "shower":
        box(x, z, 0.2, w, d, 2, 0xdad2c4);
        for (let i = 0; i < w; i += 6)
          box(
            x + i,
            z,
            1,
            5.9,
            1,
            33,
            plan.existing || plan.choice === "refresh"
              ? 0xeeeae1
              : i % 4 === 0
                ? light
                  ? 0x90b9b1
                  : 0x657963
                : light
                  ? 0xb0d1cf
                  : 0x536650,
          );
        box(
          x + w - 1,
          z,
          1,
          1,
          d,
          33,
          plan.existing || plan.choice === "refresh"
            ? 0xeeeae1
            : light
              ? 0x90b9b1
              : 0x657963,
        );
        box(x + 35, z + 21, 2.2, 4, 4, 0.2, bronze);
        break;
      case "wc":
        box(x, z, 0, 7, d, 29, plaster, 2);
        box(x + 6, z + 2, 0, 16, 14, 13, plaster, 4);
        box(x + 5, z + 1, 12, 23, 16, 5, plaster, 2);
        box(x + 10, z + 4, 16, 14, 10, 1.2, 0xd3cfc2, 1);
        break;
      case "tub":
        box(x, z, 0, w, d, 22, plaster, 6);
        box(x + 3, z + 3, 20, w - 6, d - 6, 2.2, 0xb2c9c3, 1);
        break;
      case "vanity":
        box(x, z, 5, w, d, 27, 0x74452c, 1);
        box(x, z, 32, w, d, 2, plaster, 1);
        box(x + 4, z + d / 2 - 10, 34, 14, 20, 0.5, 0xd1d3c6);
        box(x + 2, z + d / 2, 34, 1, 1, 6, bronze);
        box(x + 2, z + d / 2, 40, 7, 1, 1, bronze);
        for (const h of [10, 19, 27])
          for (const side of [6, d - 15])
            box(x + w, z + side, h, 1, 9, 1, bronze);
        break;
      case "ladder":
        for (let i = 0; i < 6; i++) box(x, z + 4 * i, 30 - 5 * i, w, 3, 2, oak);
        break;
      default:
        box(x, z, 0, w, d, 33, plaster);
    }
  }
}
export default function Model({ choice, light }) {
  const ref = useRef(null),
    control = useRef(null);
  const setDeck = useRef(null);
  const [showLoft, setShowLoft] = useState(false);
  const hasLoft = layout(choice).loft;
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const el = ref.current,
      plan = layout(choice);
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFailed(true);
      return;
    }
    el.appendChild(renderer.domElement);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    const scene = new THREE.Scene();
    const sun = new THREE.DirectionalLight(0xffedda, 2.1);
    sun.position.set(-90, 340, 150);
    sun.target.position.set(65, 0, 135);
    sun.castShadow = true;
    Object.assign(sun.shadow.camera, {
      left: -185,
      right: 185,
      top: 185,
      bottom: -185,
      near: 1,
      far: 700,
    });
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.normalBias = 0.2;
    scene.add(
      sun,
      sun.target,
      new THREE.HemisphereLight(0xfffbf6, 0xd1c4af, 1.85),
    );
    furnish(scene, plan, light);
    // Illustrate the overhead zone with a symbolic floating plane. Headroom is unsurveyed.
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(plan.w, 4, sketch.bath),
      new THREE.MeshStandardMaterial({
        color: 0xad8652,
        transparent: true,
        opacity: 0.6,
      }),
    );
    deck.position.set(plan.w / 2, 62, sketch.bath / 2);
    deck.visible = false;
    scene.add(deck);
    const camera = new THREE.OrthographicCamera(
      -165,
      165,
      165,
      -165,
      0.1,
      1500,
    );
    camera.position.set(-145, 420, 480);
    const orbit = new OrbitControls(camera, renderer.domElement);
    orbit.target.set(plan.w / 2, 10, plan.end / 2);
    orbit.enablePan = false;
    orbit.minZoom = 0.65;
    orbit.maxZoom = 3;
    orbit.minPolarAngle = 0.05;
    orbit.maxPolarAngle = 1.35;
    orbit.update();
    orbit.saveState();
    control.current = orbit;
    const draw = () => renderer.render(scene, camera);
    setDeck.current = (visible) => {
      deck.visible = plan.loft && visible;
      draw();
    };
    orbit.addEventListener("change", draw);
    const resize = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      const factor = Math.max(287 / w, 320 / h);
      camera.left = (-w * factor) / 2;
      camera.right = -camera.left;
      camera.top = (h * factor) / 2;
      camera.bottom = -camera.top;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      draw();
    });
    resize.observe(el);
    return () => {
      resize.disconnect();
      orbit.dispose();
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      sun.shadow.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [choice, light]);
  useEffect(() => setDeck.current?.(showLoft), [showLoft, choice, light]);
  return (
    <div ref={ref} className="model">
      {hasLoft && !failed && (
        <button
          className="loft"
          aria-pressed={showLoft}
          onClick={() => setShowLoft(!showLoft)}
        >
          {showLoft ? "Hide" : "Show"} loft zone · symbolic
        </button>
      )}
      {failed ? (
        <p>3D needs WebGL. The same layout is available in the 2D plan.</p>
      ) : (
        <button
          className="circle"
          aria-label="Reset view"
          onClick={() => control.current?.reset()}
        >
          <RotateCcw />
        </button>
      )}
    </div>
  );
}

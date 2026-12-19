import * as T from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useMemo, useState } from "react";
import { b } from "./content/business";
type Props = {
  kind: number;
  start: number;
  count: number;
  ready: () => void;
  tilt: number;
};
const hot = new T.Color(5, 0.65, 0.03);
function model(kind: number) {
  let seed = 42;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const root = new T.Group(),
    lid = new T.Group(),
    bread = new T.Group(),
    trays = new T.Group();
  root.add(lid, bread, trays);
  function mesh(
    g: T.BufferGeometry,
    c: T.ColorRepresentation,
    x: number,
    y: number,
    z: number,
    p: T.Group = root,
  ) {
    const m = new T.Mesh(
      g,
      new T.MeshStandardMaterial({
        color: c,
        roughness: 0.42,
        side: T.DoubleSide,
      }),
    );
    m.position.set(x, y, z);
    p.add(m);
    return m;
  }
  const cylinder = (
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    c: T.ColorRepresentation,
    p = root,
  ) => mesh(new T.CylinderGeometry(r, r * 0.95, h, 48), c, x, y, z, p);
  function ring(
    x: number,
    y: number,
    z: number,
    r: number,
    w: number,
    c: string,
    p = root,
  ) {
    const m = mesh(new T.TorusGeometry(r, w, 8, 48), c, x, y, z, p);
    m.rotation.x = Math.PI / 2;
    return m;
  }
  function batch(
    n: number,
    g: T.BufferGeometry,
    fill: (o: T.Object3D, i: number) => T.ColorRepresentation,
    p = root,
  ) {
    let m = new T.InstancedMesh(
      g,
      new T.MeshStandardMaterial({ roughness: 0.48 }),
      n,
    );
    for (let i = 0; i < n; i++) {
      let o = new T.Object3D();
      m.setColorAt(i, new T.Color(fill(o, i)));
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    p.add(m);
    return m;
  }
  const stone = () => new T.DodecahedronGeometry(1),
    steel = "#999897",
    iron = "#24212a";
  function coal(x: number, y: number, z: number, r: number) {
    batch(95, stone(), (o) => {
      let a = rand() * 6.28,
        d = Math.sqrt(rand()) * r;
      o.position.set(
        x + d * Math.cos(a),
        y + rand() * 0.12,
        z + d * Math.sin(a),
      );
      o.scale.setScalar(0.12 + rand() * 0.16);
      return rand() < 0.42 ? hot : "#51160c";
    });
  }
  if (kind === 1) {
    for (let i = 0; i < 6; i++)
      ring(
        -0.8,
        -0.85 + i * 0.22,
        0,
        1.65 - i * 0.055,
        0.17,
        i === 5 ? "#ed884a" : "#943822",
      );
    coal(-0.8, -0.4, 0, 1.13);
    for (let i = 0; i < 4; i++)
      cylinder(1.62, i * 0.08, 0, 0.74, 0.09, "#db8f38");
  } else {
    let x = kind ? -0.8 : 5.15,
      z = kind ? 0 : -0.8;
    cylinder(x, -0.56, z, 1.68, 1.78, steel);
    for (let y of [-1, -0.85, 0.35]) ring(x, y, z, 1.69, 0.057, "#e8dfcf");
    cylinder(x, 0.36, z, 1.63, 0.05, "#eba635");
    batch(2050, new T.OctahedronGeometry(), (o) => {
      let a = rand() * 6.28,
        d = Math.sqrt(rand()) * 1.62;
      o.position.set(
        x + d * Math.sin(a),
        0.45 + 0.66 * (1 - (d * d) / 2.7) + rand() * 0.13,
        z + d * Math.cos(a),
      );
      o.scale.set(0.1, 0.035, 0.042);
      o.rotation.set(rand(), rand() * 6, rand());
      return ["#fff3ce", "#ffac10", "#fffdec", "#d74e08"][
        Math.floor(rand() * 4)
      ];
    });
    lid.position.set(x, 0.48, z);
    cylinder(0, 0, 0, 1.76, 0.12, steel, lid);
    cylinder(0, 0.16, 0, 0.29, 0.24, iron, lid);
    if (kind) {
      for (let i of [-1, 1]) {
        mesh(
          new T.BoxGeometry(1.75, 0.46, 1.48),
          steel,
          1.95,
          -0.47,
          i * 0.86,
          trays,
        );
        mesh(
          new T.BoxGeometry(1.6, 0.08, 1.34),
          "#ba3920",
          1.95,
          -0.22,
          i * 0.86,
          trays,
        );
      }
    } else {
      mesh(new T.BoxGeometry(22, 0.25, 7), iron, 0, -1.64, 0);
      coal(-5, -0.86, 0, 1.68);
      coal(0, -1.36, 0, 1.65);
      for (let i = -3; i <= 3; i++) {
        let a = new T.Group();
        root.add(a);
        a.position.set(-5 + i * 0.46, -0.28, 0);
        a.rotation.y = -0.42;
        mesh(new T.BoxGeometry(0.075, 0.075, 5.3), steel, 0, 0, 0, a);
        batch(
          21,
          stone(),
          (o, j) => {
            o.position.z = j * 0.15 - 1.63;
            o.scale.setScalar(0.218 + rand() * 0.045);
            o.rotation.x = rand();
            return rand() < 0.24 ? "#62210d" : "#bc5119";
          },
          a,
        );
      }
      function curry(x: number, y: number, z: number, r: number) {
        mesh(
          new T.LatheGeometry(
            [
              [0.01, -0.56],
              [0.46, -0.54],
              [0.76, -0.39],
              [0.95, -0.15],
              [1, 0],
            ].map(([a, h]) => new T.Vector2(a * r, h * r)),
            64,
          ),
          iron,
          x,
          y,
          z,
        );
        ring(x, y, z, r, 0.045, "#80746a");
        cylinder(x, y - 0.09, z, r * 0.946, 0.12, "#bd2605");
        for (let k of [-1, 1]) {
          let m = ring(x + k * r, y + 0.19, z, r * 0.19, 0.068, iron);
          m.rotation.x = 0.13;
          m.rotation.z = 0.35 * k;
        }
        batch(125, stone(), (o) => {
          let a = rand() * 6.28,
            d = Math.sqrt(rand()) * 0.84;
          o.position.set(
            x + r * d * Math.cos(a),
            y + r * (0.11 - 0.24 * d * d),
            z + r * d * Math.sin(a),
          );
          o.rotation.set(rand(), rand(), rand());
          o.scale.setScalar(r * (0.06 + 0.089 * rand()));
          return ["#c43908", "#eb5409", "#952109", "#852006"][
            Math.floor(rand() * 4)
          ];
        });
        batch(73, new T.OctahedronGeometry(), (o, i) => {
          let a = rand() * 6.28,
            d = rand() * 0.69;
          o.position.set(
            x + r * d * Math.cos(a),
            y + r * (0.29 - 0.3 * d * d),
            z + r * d * Math.sin(a),
          );
          o.rotation.y = rand() * 6;
          if (i < 25) o.scale.set(0.29, 0.018, 0.027);
          else o.scale.set(0.12, 0.038, 0.074);
          return i < 25 ? "#ffda78" : "#4c9721";
        });
      }
      curry(0, 0.32, 0, 2.17);
      curry(3.85, -0.46, 2.08, 1);
      cylinder(5.7, -0.59, 2.5, 1.05, 0.12, "#efaf51");
      batch(44, stone(), (o) => {
        let a = rand() * 6,
          d = rand();
        o.position.set(5.7 + d * Math.cos(a), -0.54, 2.5 + d * Math.sin(a));
        o.scale.set(0.14, 0.09, 0.12);
        return "#985322";
      });
    }
  }
  const fire = new T.Group();
  root.add(fire);
  if (kind === 0)
    batch(
      65,
      new T.ConeGeometry(1, 1, 8),
      (o, i) => {
        let a = i * 2.4;
        o.position.set(Math.cos(a) * 1.69, -1, Math.sin(a) * 1.55);
        o.scale.set(0.23, 0.58 + rand() * 1.33, 0.23);
        o.rotation.z = rand() - 0.5;
        return hot;
      },
      fire,
    );
  const seconds = { value: 0 },
    toast = { value: 0 };
  if (kind === 0) {
    const flames = fire.children[0] as T.InstancedMesh<
      T.BufferGeometry,
      T.MeshStandardMaterial
    >;
    flames.material.onBeforeCompile = (shader) => {
      shader.uniforms.seconds = seconds;
      shader.vertexShader =
        "uniform float seconds; varying float heightV;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          `
        vec3 transformed=position;
        heightV=position.y+.5;
        float phase=seconds*7.+instanceMatrix[3].x*6.;
        transformed.x+=heightV*heightV*sin(phase)*.65;
        transformed.y+=heightV*sin(phase)*.12;`,
        );
      shader.fragmentShader =
        "varying float heightV;\n" +
        shader.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
        outgoingLight=mix(vec3(4.,1.32,.065),vec3(1.,.074,.008),heightV);
        #include <opaque_fragment>`,
        );
    };
  }
  const sparks = batch(85, new T.OctahedronGeometry(), (o) => {
    o.position.set(
      kind ? rand() * 2 - 1.8 : rand() * 14 - 7,
      rand() * 3 - 1,
      rand() * 2,
    );
    o.scale.set(0.014, 0.036, 0.014);
    return hot;
  });
  const dough = mesh(
    new T.SphereGeometry(0.74, 40, 24),
    "#fff0be",
    0,
    0,
    0,
    bread,
  );
  dough.material.onBeforeCompile = (shader) => {
    shader.uniforms.toast = toast;
    shader.fragmentShader =
      "uniform float toast;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
      #include <color_fragment>
      float blister=sin(vViewPosition.x*32.)*cos(vViewPosition.y*24.);
      diffuseColor.rgb*=1.-toast*.64*smoothstep(.25,.95,blister);`,
      );
  };
  const pos = dough.geometry.attributes.position,
    raw = pos.array.slice();
  batch(
    48,
    stone(),
    (o) => {
      let a = rand() * 6,
        d = rand() * 0.68;
      o.position.set(d * Math.cos(a), Math.sqrt(0.55 - d * d), d * Math.sin(a));
      o.scale.setScalar(0.035 + rand() * 0.071);
      return "#aa5319";
    },
    bread,
  );
  return {
    seconds,
    toast,
    root,
    fire,
    lid,
    trays,
    bread,
    dough,
    pos,
    raw,
    sparks,
  };
}
function World(p: Props) {
  const m = useMemo(() => model(p.kind), [p.kind]);
  const [label, set] = useState("");
  useFrame(({ clock, camera, pointer, size, invalidate }) => {
    let t = clock.elapsedTime,
      k = p.kind,
      v = Math.min(1, t * 2),
      u = p.start ? Math.min(1, (performance.now() - p.start) / 3500) : 1;
    m.seconds.value = t;
    m.toast.value = u;
    if (t > 0.12) p.ready();
    camera.position.set(
      pointer.x * 0.34 + p.tilt,
      k === 1 ? 12 : k ? 6 : 4.7 + Math.min(0.7, scrollY / 600),
      k === 1 ? 3 : 11,
    );
    camera.lookAt(0, k ? 0 : 0.22, 0);
    camera.zoom = k
      ? Math.min(size.width / 6, size.height / 4.35)
      : Math.max(size.width / 16, size.height / 5.1);
    camera.updateProjectionMatrix();
    m.lid.rotation.x = -(k ? v : 1) * 1.19;
    m.lid.position.z = (k ? v : 1) * -2.44;
    m.lid.position.y = 0.48 + (k ? v : 1) * 0.56;
    m.trays.position.x = 3 * (1 - v);
    m.fire.scale.y = 1 + 0.32 * Math.max(0, 1 - t * 2);
    m.fire.scale.x = 1 + 0.035 * Math.sin(t * 10);
    m.fire.position.y = 0.06 * Math.sin(t * 9);
    m.sparks.position.y = (t * 0.42) % 2;
    m.bread.visible = k === 1 && !!p.start;
    if (k === 1) {
      let a = Math.max(0, (u - 0.76) / 0.24);
      m.bread.position.set(
        -1.68 + a * 3.3,
        0.32 + Math.sin(a * Math.PI) * 1.4,
        0,
      );
      m.bread.rotation.z = -0.94 * (1 - a);
      m.bread.scale.y = 0.07 + 0.19 * Math.sin(u * Math.PI);
      m.dough.material.color.set("#fff3ce").lerp(new T.Color("#d48a32"), u);
      for (let i = 0; i < m.pos.count; i++)
        m.pos.setY(i, m.raw[i * 3 + 1] * (1 + 0.17 * Math.sin(i * 18) * u));
      m.pos.needsUpdate = true;
    }
    if (!k || t < 1 || u < 1) invalidate();
  });
  return (
    <>
      <hemisphereLight intensity={1.45} color="#ffe4bf" groundColor="#643322" />
      <directionalLight position={[-3, 6, 4]} intensity={2.3} color="#ffd08a" />
      <pointLight position={[0, -0.65, 2]} intensity={3} color="#ff7a2e" />
      <directionalLight position={[2, 3, -6]} color="#4d6fb0" intensity={3} />
      <primitive
        object={m.root}
        onPointerMove={(e: any) => {
          if (!p.kind)
            set(
              b.dishes[
                e.point.x < -2.6
                  ? 3
                  : e.point.x < 2.6
                    ? 1
                    : e.point.z < 1
                      ? 0
                      : e.point.x < 5
                        ? 2
                        : 9
              ][0],
            );
        }}
        onPointerOut={() => set("")}
      />
      {label && (
        <Html center>
          <strong
            style={{
              background: "#141821",
              padding: 10,
              whiteSpace: "nowrap",
              pointerEvents: "none",
            }}
          >
            {label}
          </strong>
        </Html>
      )}
      {!p.kind && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur intensity={0.36} luminanceThreshold={0.71} />
        </EffectComposer>
      )}
    </>
  );
}
export default function Scene(p: Props) {
  return (
    <Canvas
      orthographic
      frameloop="demand"
      dpr={[1, innerWidth < 700 ? 1 : 1.75]}
      gl={{
        alpha: true,
        antialias: true,
        toneMapping: T.ACESFilmicToneMapping,
      }}
    >
      <World {...p} />
    </Canvas>
  );
}

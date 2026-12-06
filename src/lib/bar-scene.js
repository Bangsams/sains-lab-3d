// Adegan diagram batang 3D sederhana untuk topik Teknik Industri.
// bars(p) mengembalikan [{ name, value, color?, text? }], head(p) teks judul.
import { mat, mesh, ground, label } from './helpers.js';

const PALET = [0x5fd6c4, 0xf5d76e, 0xff8a6b, 0x7fa8ff, 0xc792ea, 0x86e0a8, 0xffb86b, 0x9ad0ff];

export function barScene({ THREE, scene }, { n, bars, head, deco, height = 4, floor = 0xc9cfd6 }) {
  ground(scene, { color: floor, size: 16 });
  const gap = Math.min(1.6, 9 / n), x0 = -((n - 1) * gap) / 2;
  const items = [];
  for (let i = 0; i < n; i++) {
    const m = mesh(new THREE.BoxGeometry(gap * 0.62, 1, gap * 0.62), mat(PALET[i % PALET.length], { roughness: 0.45, metalness: 0.15 }), { x: x0 + i * gap });
    m.geometry.translate(0, 0.5, 0);
    const v = label('', { size: 0.3 }), nm = label('', { size: 0.26, color: '#b9c6dd' });
    nm.position.set(x0 + i * gap, -0.05, gap * 0.6);
    scene.add(m, v, nm);
    items.push({ m, v, nm });
  }
  const tag = label('', { size: 0.42 });
  tag.position.set(0, height + 1.4, 0);
  scene.add(tag);
  const extra = deco ? deco({ THREE, scene }) : null;
  const cur = new Array(n).fill(0.01);
  return {
    update(p, t, dt) {
      const b = bars(p), max = Math.max(1e-9, ...b.map((d) => Math.abs(d.value)));
      b.forEach((d, i) => {
        const it = items[i];
        if (!it) return;
        const target = Math.max(0.02, (d.h ?? Math.abs(d.value) / max) * height);
        cur[i] += (target - cur[i]) * Math.min(1, (dt || 0.016) * 6);
        it.m.scale.y = cur[i];
        if (d.color != null) it.m.material.color.setHex(d.color);
        it.v.position.set(it.m.position.x, cur[i] + 0.35, 0);
        it.v.setText(d.text ?? String(d.value));
        it.nm.setText(d.name);
      });
      tag.setText(head(p));
      extra?.update?.(p, t, dt);
    },
  };
}

export const fmt = (v, d = 0) => Number(v).toLocaleString('id-ID', { maximumFractionDigits: d, minimumFractionDigits: d });

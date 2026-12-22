// Rumus acuan per soal hitungan: { idTopik: { nomorSoal(mulai 0): [indeks rumus di t.equations | 'bentuk siap pakai'] } }.
// Teks ditambahkan bila rumus topik perlu diubah bentuknya dulu. Diperiksa oleh npm run check.
export const FORMULA_MAP = {
  'apung-archimedes': { 0: [0], 1: [1], 2: [1, 2], 5: ['V<sub>maks</sub> = L · B · d<sub>maks</sub>', 'm = ρ · V'] },
  'pegas-suspensi': { 0: ['k = F / x', 0], 1: ['x = m · g / k', 0], 2: [2], 5: [1] },
  'kalor-pemanas': { 0: [0], 1: [1], 2: [0, 1] },
  'lensa-kamera': { 0: ['1/s\' = 1/f − 1/s', 0], 1: ['1/s\' = 1/f − 1/s', 1], 2: [2] },
  'ph-air': { 0: [0], 1: [0], 2: ['M₂ = M₁ · V₁ / V₂', 0, 1] },
  'laju-reaksi': { 0: ['Kelipatan laju = Q₁₀<sup>(T − T₀)/10</sup>', 0], 1: [1], 2: ['Kelipatan laju = Q₁₀<sup>(T − T₀)/10</sup>', 0] },
  'gas-ideal': { 0: ['P = n · R · T / V', 0], 1: ['P₂ = P₁ · T₂ / T₁', 1], 2: ['P₂ = P₁ · V₁ / V₂', 2], 3: ['T(K) = T(°C) + 273'] },
  'genetika-mendel': { 0: [0], 1: [0, 2], 2: [0] },
  'gizi-energi': { 0: [0], 1: [1], 2: [2] },
  'jantung-olahraga': { 0: [0], 1: [1], 2: [1, 2] },
  'max-q': { 0: [0], 1: [1], 2: ['q₂ / q₁ = (v₂ / v₁)²', 0] },
  'transfer-hohmann': { 0: [0], 1: [2], 2: [3] },
  'parasut-kapsul': { 0: [2], 1: [1], 2: ['v<sub>t2</sub> / v<sub>t1</sub> = √(A₁ / A₂)', 1, 2] },
  'hukum-kepler': { 0: [0], 1: [0], 2: [2] },
  'mesin-penilai': { 0: [0], 1: [1], 4: [3] },
  'deploy-vercel': { 0: [0], 1: [1, 3], 3: [2] },
  'integrasi-api': { 0: [0], 1: [1], 4: [2] },
  'unduh-bertahap': { 0: ['Jumlah permintaan = k + 1 (meta)', 0], 1: [0, 1], 3: [2], 4: [0] },
  'angkat-niosh': { 0: [0, 1, 2, 3], 1: [4], 2: [0, 2] },
  'npv-investasi': { 0: [0], 1: [2], 2: [0, 1] },
  'lokasi-gudang': { 0: [0], 1: [1], 2: [0] },
  'keandalan-sistem': { 0: [0], 1: [1], 2: [1, 0] },
  'program-linear': { 0: [0], 1: ['Kayu terpakai = 4x + 2y', 1], 2: [0], 5: [0] },
  'kurva-belajar': { 0: [0, 1], 1: [1], 2: ['T<sub>n</sub> = T₁ · r<sup>k</sup>, dengan n = 2<sup>k</sup>', 0, 1], 5: ['T<sub>n</sub> = T₁ · r<sup>k</sup>, dengan n = 2<sup>k</sup>', 0, 1] },
  'hukum-little': { 0: [0], 1: ['CT = WIP / TH', 0], 2: ['CT = WIP / TH', 0], 5: [0] },
  'penyusutan-aset': { 0: [0], 1: [1, 0], 2: [2], 5: [1, 2] },
  'mrp-sepeda': { 0: [0, 1], 1: [0, 1], 2: [0, 1] },
  'kapasitor-kilat': { 0: [0], 1: [1], 2: [2], 5: ['C = 2 · E / V²', 1] },
  'faktor-daya': { 0: [1], 1: [0], 2: ['cos φ = P / S', 1], 5: ['I = P / (√3 · V · cos φ)', 1] },
  'plta-bendungan': { 0: [0], 1: [1], 2: ['Q = P / (η · ρ · g · h)', 0] },
  'keseimbangan-pasar': { 0: [2], 1: ['Q* = a − b · P*', 2], 2: [2], 3: [3] },
  'pdb-inflasi': { 0: [0], 1: [1], 2: [2], 3: [3] },
  'pilih-aset': { 0: [0], 1: [2], 2: [3], 3: [4] },
  'analisis-fundamental': { 0: [0], 1: [1], 2: [3], 3: [6] },
  'fabrikasi-wafer': { 0: [0], 1: [1, 3], 2: [2, 1, 3] },
  'transistor-mosfet': { 0: [0], 1: [1], 4: ['Hemat = 1 − (V₂ / V₁)²', 2], 5: [2] },
  'fotolitografi': { 0: [0], 1: [0] },
  'kata-sandi': { 0: [0], 1: ['t = Kombinasi / (2 · laju)', 2, 1] },
  'injeksi-sql': { 0: [0], 1: [1] },
  'jaringan-firewall': { 0: [1], 1: [0] },
};
// Rumus acuan sebuah soal: { direct: [teks], eqs: [rumus topik], rest: [rumus lain] } atau null bila bukan hitungan.
export function formulasFor(t, i) {
  const ref = FORMULA_MAP[t.id]?.[i];
  if (!ref) return null;
  const idx = ref.filter((x) => typeof x === 'number');
  return { direct: ref.filter((x) => typeof x === 'string'), eqs: idx.map((k) => t.equations[k]), rest: t.equations.filter((e, k) => !idx.includes(k)) };
}

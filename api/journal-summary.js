// Ringkasan jurnal oleh Claude. GET: apakah kunci API sudah dipasang dan sisa kuota · POST {pages:[teks per halaman]}.
// Jawaban POST dikirim bertahap, satu objek JSON per baris: {t:'tick'} … lalu {t:'done',data} atau {t:'error',error}.
import Anthropic from '@anthropic-ai/sdk';
import { json, readBody, getUser, loadJson, saveJson, hashId, userKey } from './_lib.js';
import { SYSTEM, SCHEMA, pagesToText, cleanSummary } from '../src/lib/journal-prompt.js';

const MODEL = 'claude-opus-5-6';
const VERSION = 1; // naikkan bila aturan ringkasan berubah, agar simpanan lama tidak dipakai
const MAX_CHARS = 400_000;
const DAILY = Math.max(0, Number(process.env.AI_DAILY_LIMIT ?? 15)) || 0;
const ready = () => !!process.env.ANTHROPIC_API_KEY;
// Opsional: AI_ALLOWED_EMAILS="a@x.com,b@y.com" membatasi siapa yang boleh memakai kunci API pemilik.
const allowed = (user) => {
  const list = (process.env.AI_ALLOWED_EMAILS || '').toLowerCase().split(/[\s,;]+/).filter(Boolean);
  return !list.length || list.includes(String(user.email || '').toLowerCase());
};
const today = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); // hari menurut WIB
const quotaPath = (user) => `journal/quota/${userKey(user.sub)}.json`;
async function used(user) { const q = await loadJson(quotaPath(user)); return q?.day === today() ? q.n : 0; }

export default async function handler(req, res) {
  const user = getUser(req);
  if (!user) return json(res, 401, { error: 'Silakan masuk dengan akun Google dulu' });
  try {
    if (req.method === 'GET') {
      const on = ready() && allowed(user);
      return json(res, 200, { ready: on, left: on ? Math.max(0, DAILY - await used(user)) : 0, daily: DAILY });
    }
    if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return json(res, 405, { error: 'Metode tidak didukung' }); }
    if (!ready()) return json(res, 503, { error: 'ANTHROPIC_API_KEY belum dipasang di server', code: 'no-key' });
    if (!allowed(user)) return json(res, 403, { error: 'Akun ini belum diizinkan memakai ringkasan AI', code: 'no-key' });
    const { pages } = await readBody(req, 4 * 1024 * 1024);
    if (!Array.isArray(pages) || !pages.length || pages.length > 600 || pages.some((p) => typeof p !== 'string')) return json(res, 400, { error: 'Teks jurnal tidak valid' });
    const text = pagesToText(pages);
    if (text.length > MAX_CHARS) return json(res, 413, { error: 'Dokumen ini terlalu panjang untuk diringkas sekaligus (batas sekitar 150 halaman)' });
    if (pages.join('').trim().length < 400) return json(res, 422, { error: 'PDF ini tidak berisi teks yang bisa dibaca (kemungkinan hasil scan)' });

    // Jurnal yang sama tidak diringkas (dan tidak ditagih) dua kali.
    const cachePath = `journal/summary/v${VERSION}-${hashId(text)}.json`;
    const saved = await loadJson(cachePath);
    if (saved) { res.setHeader('Content-Type', 'application/x-ndjson'); return res.end(`${JSON.stringify({ t: 'done', data: saved, cached: true })}\n`); }
    const n = await used(user);
    if (n >= DAILY) return json(res, 429, { error: `Batas ${DAILY} ringkasan per hari sudah tercapai. Coba lagi besok.` });
    await saveJson(quotaPath(user), { day: today(), n: n + 1 });
    const refund = () => saveJson(quotaPath(user), { day: today(), n }).catch(() => {});

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Accel-Buffering', 'no');
    const send = (o) => { if (!res.writableEnded && !res.destroyed) res.write(`${JSON.stringify(o)}\n`); };
    let chars = 0;
    send({ t: 'tick', chars });
    const beat = setInterval(() => send({ t: 'tick', chars }), 2000);
    try {
      const client = new Anthropic({ timeout: 280_000, maxRetries: 1 });
      const stream = client.beta.messages.stream({
        model: MODEL,
        max_tokens: 16000,
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default', // bila filter keamanan menolak, API mencoba model cadangan
        output_config: { effort: 'medium', format: { type: 'json_schema', schema: SCHEMA } },
        system: SYSTEM,
        messages: [{ role: 'user', content: `${text}\n\nRingkas artikel di atas sesuai aturan.` }],
      });
      res.on('close', () => { if (!res.writableEnded) stream.abort(); });
      stream.on('text', (d) => { chars += d.length; });
      const msg = await stream.finalMessage();
      if (msg.stop_reason === 'refusal') { send({ t: 'error', error: 'Claude menolak meringkas dokumen ini.' }); return undefined; }
      if (msg.stop_reason !== 'end_turn') { send({ t: 'error', error: 'Ringkasan tidak selesai. Silakan coba lagi.' }); return undefined; }
      let data = null;
      try { data = cleanSummary(JSON.parse(msg.content.filter((b) => b.type === 'text').at(-1)?.text || ''), pages.length); } catch { /* ditangani di bawah */ }
      if (!data) { send({ t: 'error', error: 'Jawaban AI tidak bisa dibaca. Silakan coba lagi.' }); return undefined; }
      data.model = msg.model;
      await saveJson(cachePath, data).catch((e) => console.error('simpan ringkasan', e.message));
      send({ t: 'done', data });
    } catch (e) {
      if (!(e instanceof Anthropic.APIUserAbortError)) await refund();
      console.error('ringkasan', e.status || '', e.name);
      send({ t: 'error', error: e instanceof Anthropic.AuthenticationError ? 'Kunci API Claude tidak valid. Periksa ANTHROPIC_API_KEY di Vercel.'
        : e instanceof Anthropic.PermissionDeniedError ? 'Kunci API Claude tidak punya izin untuk model ini.'
        : e instanceof Anthropic.RateLimitError ? 'Claude sedang ramai. Coba lagi sebentar.'
        : e instanceof Anthropic.BadRequestError ? 'Permintaan ditolak Claude API. Periksa saldo kredit dan retensi data di Claude Console.'
        : e instanceof Anthropic.APIConnectionError ? 'Tidak bisa menghubungi Claude. Coba lagi.' : 'Claude sedang bermasalah. Coba lagi sebentar.' });
    } finally { clearInterval(beat); if (!res.writableEnded) res.end(); }
    return undefined;
  } catch (e) {
    console.error(e);
    if (res.headersSent) { res.end(); return undefined; }
    return json(res, 500, { error: 'Gagal memproses ringkasan' });
  }
}

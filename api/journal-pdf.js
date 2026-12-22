// GET /api/journal-pdf?u=<url>: mengambil PDF jurnal terbuka lewat server, karena situs jurnal umumnya
// tidak mengizinkan halaman lain membaca PDF-nya langsung (CORS). Hanya untuk pengguna yang login,
// hanya meneruskan berkas yang benar-benar PDF, dan tidak bisa dipakai membuka alamat jaringan internal.
import http from 'node:http';
import https from 'node:https';
import dns from 'node:dns';
import net from 'node:net';
import zlib from 'node:zlib';
import { json, getUser } from './_lib.js';

const MAX_BYTES = 40 * 1024 * 1024;
const MAX_HTML = 2 * 1024 * 1024;
const MAX_HOPS = 7;
const UA = 'Mozilla/5.0 (compatible; JournalReader/1.0)';

const blocked = new net.BlockList();
[['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24],
  ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4]].forEach(([a, p]) => blocked.addSubnet(a, p, 'ipv4'));
const publicV6 = new net.BlockList();
publicV6.addSubnet('2000::', 3, 'ipv6');
// Rentang 2000::/3 yang membungkus alamat IPv4 (6to4, Teredo) atau hanya untuk dokumentasi.
[['2002::', 16], ['2001::', 32], ['2001:db8::', 32]].forEach(([a, p]) => blocked.addSubnet(a, p, 'ipv6'));
export const isPublicIp = (ip) => (net.isIP(ip) === 4 ? !blocked.check(ip, 'ipv4') : net.isIP(ip) === 6 ? publicV6.check(ip, 'ipv6') && !blocked.check(ip, 'ipv6') : false);

// Alamat diperiksa tepat saat menyambung, jadi DNS yang berubah-ubah pun tidak bisa menembusnya.
function safeLookup(host, opts, cb) {
  dns.lookup(host, { ...opts, all: true }, (err, list) => {
    if (err) return cb(err);
    const ok = list.filter((a) => isPublicIp(a.address));
    if (!ok.length) return cb(Object.assign(new Error('Alamat tidak diizinkan'), { code: 'EBLOCKED' }));
    return opts.all ? cb(null, ok) : cb(null, ok[0].address, ok[0].family);
  });
}

export function checkUrl(raw, base) {
  let u;
  try { u = new URL(raw, base); } catch { return null; }
  if (!/^https?:$/.test(u.protocol) || u.username || u.password) return null;
  if (u.port && u.port !== '80' && u.port !== '443') return null;
  const host = u.hostname.replace(/^\[|\]$/g, '');
  if (net.isIP(host) ? !isPublicIp(host) : !host.includes('.')) return null;
  return u;
}

function open(u, cookies, signal) {
  return new Promise((ok, no) => {
    const mod = u.protocol === 'https:' ? https : http;
    const headers = { 'User-Agent': UA, Accept: 'application/pdf,text/html;q=0.8,*/*;q=0.5', 'Accept-Language': 'id,en;q=0.8', 'Accept-Encoding': 'identity' };
    const jar = cookies.filter((c) => u.hostname === c.host || (c.wide && u.hostname.endsWith(`.${c.host}`)));
    if (jar.length) headers.Cookie = jar.map((c) => `${c.k}=${c.v}`).join('; ');
    const rq = mod.get(u, { headers, lookup: safeLookup, signal, timeout: 20000 }, ok);
    rq.on('timeout', () => rq.destroy(new Error('Situs jurnal terlalu lama menjawab')));
    rq.on('error', no);
  });
}
function decoded(r) {
  const enc = String(r.headers['content-encoding'] || '').toLowerCase();
  const z = enc === 'gzip' ? zlib.createGunzip() : enc === 'br' ? zlib.createBrotliDecompress() : enc === 'deflate' ? zlib.createInflate() : null;
  if (!z) return r;
  r.on('error', (e) => z.destroy(e));
  return r.pipe(z);
}
const attr = (tag, name) => new RegExp(`${name}\\s*=\\s*["']([^"']+)["']`, 'i').exec(tag)?.[1]?.replace(/&amp;/g, '&');
// Halaman artikel (OJS dan sebagian besar penerbit) menuliskan alamat PDF di meta citation_pdf_url.
export function findPdfLink(html) {
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) if (/citation_pdf_url/i.test(tag)) return attr(tag, 'content');
  for (const tag of html.match(/<a\b[^>]*>/gi) || []) {
    const href = attr(tag, 'href') || '';
    if (/\/article\/download\/\d+\/\d+/.test(href)) return href;
    if (/obj_galley_link/.test(tag) && /\/article\/view\/\d+\/\d+/.test(href)) return href.replace('/article/view/', '/article/download/');
  }
  return null;
}

export default async function handler(req, res) {
  if (req.method !== 'GET') return json(res, 405, { error: 'Metode tidak didukung' });
  if (!getUser(req)) return json(res, 401, { error: 'Silakan masuk dengan akun Google dulu' });
  const params = new URL(req.url, 'http://x').searchParams, q = params.get('u') || '';
  const checkOnly = params.get('check') === '1'; // hanya memastikan PDF-nya ada, tanpa mengunduh isinya
  let u = q.length < 2000 ? checkUrl(q) : null;
  if (!u) return json(res, 400, { error: 'Alamat PDF tidak valid' });
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), checkOnly ? 20000 : 50000);
  res.on('close', () => ctl.abort());
  const seen = new Set();
  let cookies = [];
  try {
    for (let hop = 0; hop < MAX_HOPS; hop++) {
      const r = await open(u, cookies, ctl.signal);
      for (const c of r.headers['set-cookie'] || []) {
        // Kuki hanya hidup selama satu permintaan ini; atribut Domain dihormati bila memang induk dari situs itu.
        const [pair] = c.split(';'), k = pair.indexOf('='), d = /;\s*domain=\.?([^;\s]+)/i.exec(c)?.[1]?.toLowerCase();
        const wide = !!d && d.includes('.') && (u.hostname === d || u.hostname.endsWith(`.${d}`)), host = wide ? d : u.hostname;
        if (k > 0) { const name = pair.slice(0, k).trim(); cookies = cookies.filter((x) => x.k !== name || x.host !== host); cookies.push({ host, wide, k: name, v: pair.slice(k + 1).trim() }); }
      }
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) {
        r.destroy();
        u = checkUrl(r.headers.location, u);
        if (!u) return json(res, 502, { error: 'Pengalihan tidak diizinkan' });
        continue;
      }
      if (r.statusCode !== 200) { r.destroy(); return json(res, 502, { error: `Situs jurnal menolak (kode ${r.statusCode})` }); }
      if (Number(r.headers['content-length']) > MAX_BYTES) { r.destroy(); return json(res, 413, { error: 'PDF lebih besar dari 40 MB' }); }
      const body = decoded(r);
      const it = body[Symbol.asyncIterator]();
      let head = Buffer.alloc(0), end = false;
      while (head.length < 1024 && !end) { const c = await it.next(); if (c.done) end = true; else head = Buffer.concat([head, c.value]); }
      const at = head.subarray(0, 1024).indexOf('%PDF-');
      if (at >= 0) {
        if (checkOnly) { r.destroy(); return json(res, 200, { ok: true }, { 'Cache-Control': 'private, max-age=86400' }); }
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename="jurnal.pdf"');
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('Content-Security-Policy', "default-src 'none'; sandbox");
        res.setHeader('Cache-Control', 'private, max-age=86400');
        const send = (b) => (res.write(b) ? null : new Promise((k) => { const go = () => { res.off('drain', go); res.off('close', go); k(); }; res.on('drain', go); res.on('close', go); }));
        let n = head.length;
        await send(head.subarray(at));
        while (!end && !res.destroyed) {
          const c = await it.next();
          if (c.done) break;
          n += c.value.length;
          if (n > MAX_BYTES) { res.destroy(); return undefined; }
          await send(c.value);
        }
        return res.end();
      }
      while (!end && head.length < MAX_HTML) { const c = await it.next(); if (c.done) end = true; else head = Buffer.concat([head, c.value]); }
      r.destroy();
      seen.add(u.href);
      const next = checkUrl(findPdfLink(head.toString('utf8')) || '', u);
      if (!next || seen.has(next.href)) return json(res, 502, { error: 'Situs jurnal tidak memberikan berkas PDF langsung' });
      u = next;
    }
    return json(res, 502, { error: 'Terlalu banyak pengalihan' });
  } catch (e) {
    if (res.headersSent) { res.destroy(); return undefined; }
    return json(res, 502, { error: ctl.signal.aborted ? 'Situs jurnal terlalu lama menjawab' : 'Situs jurnal tidak bisa dihubungi' });
  } finally { clearTimeout(timer); }
}

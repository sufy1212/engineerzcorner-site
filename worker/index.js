// Engineerz CorneR comments API — Cloudflare Worker + D1 (free plan).
// Public:  GET  /api/comments?page=/posts/...   -> approved comments only
//          POST /api/comments {page,name,text,website(honeypot),elapsed}
//               -> saved as status='pending', NEVER shown until owner approves
// Admin (header: Authorization: Bearer <ADMIN_TOKEN secret>):
//          GET  /api/admin/comments?status=pending
//          POST /api/admin/comments/:id/approve | /reject | /delete
//          GET  /admin/comments  -> simple moderation page (token asked in page)
// Everything else falls through to static assets (env.ASSETS).
const json = (o, s = 200, extra = {}) =>
  new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', ...extra } });

async function sha256(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
// Live D1 table was first created with created_at as TEXT, so Date.now()
// is stored/returned as a numeric string ("1766...") and new Date(that)
// is Invalid Date in browsers. Always return created_at as ms number.
const normTime = v => {
  if (typeof v === 'number') return v < 1e12 ? v * 1000 : v;
  const s = String(v || '').trim();
  if (/^\d+$/.test(s)) { const n = Number(s); return n < 1e12 ? n * 1000 : n; }
  const t = Date.parse(s.replace(' ', 'T') + (/Z$|[+-]\d\d:?\d\d$/.test(s) ? '' : 'Z'));
  return isNaN(t) ? 0 : t;
};
const withTime = rows => rows.map(r => ({ ...r, created_at: normTime(r.created_at) }));

const cleanPage = p => {
  p = String(p || '').split(/[?#]/)[0].replace(/index\.html$/, '').replace(/\.html$/, '');
  if (!p.startsWith('/') || p.length > 200 || /[<>"'\s]/.test(p)) return null;
  return p.length > 1 ? p.replace(/\/$/, '') : p;
};

// Email the owner when a comment is waiting for approval (free on Workers
// Free plan: send_email binding may mail verified destination addresses).
// Failure here must never break commenting, so errors are only logged.
async function notifyOwner(env, { page, name, text }) {
  if (!env.EMAIL) return; // binding not configured yet
  try {
    await env.EMAIL.send({
      to: env.NOTIFY_EMAIL || 'Sufyan120929@gmail.com',
      from: { email: 'comments@engineerzcorner.com', name: 'Engineerz CorneR' },
      subject: 'New comment waiting for approval — Engineerz CorneR',
      text:
        'A visitor comment is waiting for your approval.\n\n' +
        'Page: https://www.engineerzcorner.com' + page + '\n' +
        'Name: ' + name + '\n' +
        'Comment: ' + text + '\n\n' +
        'Approve or reject here:\nhttps://www.engineerzcorner.com/admin/comments\n',
    });
  } catch (e) {
    console.log('comment email notification failed:', e && e.code, e && e.message);
  }
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const path = url.pathname;

    if (path === '/api/comments' && req.method === 'GET') {
      const page = cleanPage(url.searchParams.get('page'));
      if (!page) return json({ error: 'bad page' }, 400);
      const { results } = await env.DB.prepare(
        `SELECT name, text, created_at FROM comments
         WHERE page = ? AND status = 'approved' ORDER BY created_at DESC LIMIT 100`
      ).bind(page).all();
      return json({ comments: withTime(results) }, 200, { 'cache-control': 'public, max-age=60' });
    }

    if (path === '/api/comments' && req.method === 'POST') {
      let body; try { body = await req.json(); } catch { return json({ error: 'bad json' }, 400); }
      const page = cleanPage(body.page);
      const name = String(body.name || '').trim().slice(0, 40);
      const text = String(body.text || '').trim();
      // Spam guards: honeypot filled, submitted too fast, length, links, repeats
      if (body.website) return json({ ok: true }); // bot: pretend success, save nothing
      if (!page || text.length < 2 || text.length > 1000) return json({ error: 'Comment must be 2-1000 characters.' }, 400);
      if (Number(body.elapsed || 0) < 3000) return json({ error: 'Please take a moment and try again.' }, 400);
      if ((text.match(/https?:\/\//gi) || []).length > 1) return json({ error: 'Maximum one link allowed.' }, 400);
      if (/(.)\1{12,}/.test(text)) return json({ error: 'Comment looks like spam.' }, 400);
      const ipHash = await sha256((req.headers.get('cf-connecting-ip') || '') + (env.IP_SALT || ''));
      const since = Date.now() - 3600e3;
      const { results } = await env.DB.prepare(
        'SELECT COUNT(*) AS n FROM comments WHERE ip_hash = ? AND created_at > ?'
      ).bind(ipHash, since).all();
      if (results[0].n >= 3) return json({ error: 'Too many comments. Please try after one hour.' }, 429);
      await env.DB.prepare(
        `INSERT INTO comments (page, name, text, status, created_at, ip_hash)
         VALUES (?, ?, ?, 'pending', ?, ?)`
      ).bind(page, name || 'Visitor', text, Date.now(), ipHash).run();
      ctx.waitUntil(notifyOwner(env, { page, name: name || 'Visitor', text }));
      return json({ ok: true, message: 'Thank you. Your comment will appear after approval.' });
    }

    if (path.startsWith('/api/admin/')) {
      if (!env.ADMIN_TOKEN || req.headers.get('authorization') !== 'Bearer ' + env.ADMIN_TOKEN)
        return json({ error: 'unauthorized' }, 401);
      if (path === '/api/admin/comments' && req.method === 'GET') {
        const status = ['pending', 'approved', 'rejected'].includes(url.searchParams.get('status'))
          ? url.searchParams.get('status') : 'pending';
        const { results } = await env.DB.prepare(
          'SELECT id, page, name, text, status, created_at FROM comments WHERE status = ? ORDER BY created_at DESC LIMIT 200'
        ).bind(status).all();
        return json({ comments: withTime(results) });
      }
      const m = path.match(/^\/api\/admin\/comments\/(\d+)\/(approve|reject|delete)$/);
      if (m && req.method === 'POST') {
        if (m[2] === 'delete')
          await env.DB.prepare('DELETE FROM comments WHERE id = ?').bind(m[1]).run();
        else
          await env.DB.prepare('UPDATE comments SET status = ? WHERE id = ?')
            .bind(m[2] === 'approve' ? 'approved' : 'rejected', m[1]).run();
        return json({ ok: true });
      }
      return json({ error: 'not found' }, 404);
    }

    if (path === '/admin/comments') return new Response(ADMIN_HTML, { headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex' } });

    return env.ASSETS.fetch(req); // normal website files
  }
};

const ADMIN_HTML = `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Comment approval — Engineerz CorneR</title>
<body style="font-family:system-ui;max-width:800px;margin:20px auto;padding:0 16px">
<h1>Comment approval</h1><p>Only approved comments show on the website.</p>
<input id="tok" type="password" placeholder="Admin token" style="width:100%;padding:12px;font-size:16px">
<button id="load" style="padding:12px 20px;margin:12px 0">Load pending comments</button>
<div id="list"></div><script>
const H=()=>({authorization:'Bearer '+document.getElementById('tok').value});
async function load(){const r=await fetch('/api/admin/comments?status=pending',{headers:H()});
 const d=await r.json();const L=document.getElementById('list');L.innerHTML='';
 if(!r.ok){L.textContent='Wrong token or error.';return}
 if(!d.comments.length){L.textContent='No pending comments.';return}
 d.comments.forEach(c=>{const div=document.createElement('div');
  div.style.cssText='border:1px solid #ccc;border-radius:12px;padding:14px;margin:12px 0';
  const dt=new Date(typeof c.created_at==='string'&&/^\\d+$/.test(c.created_at)?Number(c.created_at):c.created_at);
  const p=document.createElement('p');p.textContent=c.name+' · '+c.page+' · '+(isNaN(dt)?'':dt.toLocaleString());
  const t=document.createElement('p');t.textContent=c.text;div.append(p,t);
  ['approve','reject','delete'].forEach(a=>{const b=document.createElement('button');
   b.textContent=a;b.style.cssText='padding:10px 16px;margin-right:8px';
   b.onclick=async()=>{await fetch('/api/admin/comments/'+c.id+'/'+a,{method:'POST',headers:H()});load()};
   div.appendChild(b)});L.appendChild(div)})}
document.getElementById('load').onclick=load;
</script></body>`;

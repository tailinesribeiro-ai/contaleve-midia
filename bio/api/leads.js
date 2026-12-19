// Lista os cadastros. Acesso só com a chave: /api/leads?k=CHAVE  (CSV: &fmt=csv)
const crypto = require('crypto');
const { list, get } = require('@vercel/blob');

const NOMES = { lancheira: 'Lancheira Leve', vistoria: 'Vistoria Perfeita', compra: 'Compra Perfeita' };
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function okKey(k) {
  const want = process.env.LEADS_KEY || '';
  if (!want || !k) return false;
  const a = Buffer.from(String(k)), b = Buffer.from(want);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

async function lerTudo() {
  const blobs = [];
  let cursor;
  do {
    const r = await list({ prefix: 'leads/', cursor, limit: 1000 });
    blobs.push(...r.blobs);
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor && blobs.length < 5000);
  const out = [];
  for (let i = 0; i < blobs.length; i += 20) {
    const lote = await Promise.all(blobs.slice(i, i + 20).map(async x => {
      try {
        const r = await get(x.pathname, { access: 'private' });
        if (!r || r.statusCode !== 200) return null;
        return JSON.parse(await new Response(r.stream).text());
      } catch { return null; }
    }));
    out.push(...lote.filter(Boolean));
  }
  return out.sort((a, b) => (b.em || '').localeCompare(a.em || ''));
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  const k = (req.query && req.query.k) || '';
  if (!okKey(k)) return res.status(401).send('Acesso negado.');

  const leads = await lerTudo();
  const fmt = (req.query && req.query.fmt) || '';
  const quando = s => new Date(s).toLocaleString('pt-BR', { timeZone: 'America/Bahia', dateStyle: 'short', timeStyle: 'short' });

  if (fmt === 'csv') {
    const linhas = [['data', 'nome', 'whatsapp', 'email', 'guia', 'origem']]
      .concat(leads.map(l => [quando(l.em), l.nome, l.tel, l.email, NOMES[l.guia] || l.guia, l.origem]));
    const csv = '\ufeff' + linhas.map(r => r.map(v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"').join(';')).join('\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="cadastros-conta-leve.csv"');
    return res.status(200).send(csv);
  }

  const cont = {};
  leads.forEach(l => { cont[l.guia] = (cont[l.guia] || 0) + 1; });
  const tel = t => { const d = String(t || ''); return d.length <= 11 ? '55' + d : d; };
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Cadastros · Conta Leve</title>
<style>body{margin:0;font:15px/1.45 system-ui,sans-serif;background:#faf6f0;color:#2a1a0e}main{max-width:760px;margin:0 auto;padding:20px 16px 40px}h1{font-size:24px;margin:0 0 4px}.sum{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 18px}.sum span{background:#fff;border-radius:99px;padding:6px 12px;font-weight:600}.csv{display:inline-block;margin-bottom:16px;padding:10px 16px;border-radius:99px;background:#2a1a0e;color:#fff;text-decoration:none;font-weight:600}.l{background:#fff;border-radius:16px;padding:12px 14px;margin:0 0 10px;box-shadow:0 8px 20px -16px rgba(0,0,0,.4)}.l b{font-size:16px}.l small{display:block;color:#7a6252}.l a{color:#2f7d58;font-weight:600;margin-right:14px}.g{display:inline-block;font-size:12px;font-weight:700;background:#ffe9d6;color:#c0562a;border-radius:99px;padding:2px 8px;margin-left:6px}</style></head><body><main>
<h1>Cadastros dos guias</h1><small>${leads.length} no total · mais recentes primeiro</small>
<div class="sum">${Object.keys(cont).map(g => `<span>${esc(NOMES[g] || g)}: ${cont[g]}</span>`).join('')}</div>
<a class="csv" href="?k=${encodeURIComponent(k)}&fmt=csv">Baixar planilha (CSV)</a>
${leads.map(l => `<div class="l"><b>${esc(l.nome)}</b><span class="g">${esc(NOMES[l.guia] || l.guia)}</span><small>${esc(quando(l.em))}${l.origem ? ' · ' + esc(l.origem) : ''}</small><a href="https://wa.me/${esc(tel(l.tel))}" target="_blank" rel="noopener">WhatsApp ${esc(l.tel)}</a><a href="mailto:${esc(l.email)}">${esc(l.email)}</a></div>`).join('') || '<p>Nenhum cadastro ainda.</p>'}
</main></body></html>`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.status(200).send(html);
};

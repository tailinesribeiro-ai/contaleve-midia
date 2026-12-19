// Recebe o cadastro de quem pede um guia e guarda no Vercel Blob (privado).
const { put } = require('@vercel/blob');

const GUIAS = ['lancheira', 'vistoria', 'compra'];

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');
}

module.exports = async (req, res) => {
  cors(res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, erro: 'método' });

  let b = req.body || {};
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }

  // armadilha para robôs: campo invisível que pessoas não preenchem
  if (b.site) return res.status(200).json({ ok: true });

  const nome = String(b.nome || '').trim().slice(0, 80);
  const tel = String(b.tel || '').replace(/\D/g, '').slice(0, 13);
  const email = String(b.email || '').trim().toLowerCase().slice(0, 120);
  const guia = String(b.guia || '');
  const origem = String(b.origem || '').slice(0, 80);

  if (nome.length < 2) return res.status(400).json({ ok: false, erro: 'nome' });
  if (tel.length < 10) return res.status(400).json({ ok: false, erro: 'tel' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return res.status(400).json({ ok: false, erro: 'email' });
  if (!GUIAS.includes(guia)) return res.status(400).json({ ok: false, erro: 'guia' });
  if (b.aceite !== true) return res.status(400).json({ ok: false, erro: 'aceite' });

  const agora = new Date();
  const dia = agora.toISOString().slice(0, 10);
  const id = agora.getTime() + '-' + Math.random().toString(36).slice(2, 8);
  const lead = { em: agora.toISOString(), nome, tel, email, guia, origem, aceite: true };

  try {
    await put(`leads/${dia}/${id}.json`, JSON.stringify(lead), {
      access: 'private', contentType: 'application/json', addRandomSuffix: false
    });
  } catch (e) {
    console.error('lead put', e && e.message);
    return res.status(500).json({ ok: false, erro: 'salvar' });
  }
  return res.status(200).json({ ok: true });
};

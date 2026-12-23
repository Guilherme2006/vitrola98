// Ligação da Vitrola 98 com o Supabase: login por e-mail, banco e arquivos.
// Você não precisa mexer aqui. Os dados do seu projeto ficam em config.js.
import { supabaseConfig } from './config.js';

const CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/+esm';
const BALDE = 'musicas';
const VALIDADE = 60 * 60 * 24; // links das músicas valem 24 h

const enabled = !!(supabaseConfig && supabaseConfig.url && !supabaseConfig.url.includes('COLE')
  && supabaseConfig.chave && !supabaseConfig.chave.startsWith('COLE'));

let sb = null, aoRecuperar = null;
const voltar = () => location.origin + location.pathname;
async function carregar() {
  if (sb) return sb;
  const { createClient } = await import(CDN);
  sb = createClient(supabaseConfig.url, supabaseConfig.chave);
  return sb;
}
const ok = ({ data, error }) => { if (error) throw error; return data; };

async function eu() {
  const s = await carregar();
  const { data } = await s.auth.getUser();
  if (!data.user) throw new Error('faça login primeiro');
  return data.user;
}

async function links(s, caminhos) {
  const lista = caminhos.filter(Boolean);
  if (!lista.length) return {};
  const res = ok(await s.storage.from(BALDE).createSignedUrls(lista, VALIDADE));
  const mapa = {};
  res.forEach(r => { if (r.signedUrl) mapa[r.path] = r.signedUrl; });
  return mapa;
}

async function enviar(s, caminho, blob, tipoPadrao) {
  ok(await s.storage.from(BALDE).upload(caminho, blob, { contentType: blob.type || tipoPadrao, upsert: true }));
  return (await links(s, [caminho]))[caminho];
}

export const nuvem = {
  enabled,

  temGoogle: supabaseConfig.google !== false,
  onRecovery(cb) { aoRecuperar = cb; },
  async onUser(cb) {
    const s = await carregar();
    let ultimo;
    s.auth.onAuthStateChange((evento, sessao) => {
      if (evento === 'PASSWORD_RECOVERY' && aoRecuperar) setTimeout(aoRecuperar, 0);
      const u = sessao ? sessao.user : null;
      const id = u ? u.id : null;
      if (id === ultimo) return; // ignora renovação de sessão
      ultimo = id;
      setTimeout(() => cb(u), 0);
    });
  },
  async entrar(email, senha) {
    const s = await carregar();
    ok(await s.auth.signInWithPassword({ email, password: senha }));
  },
  async cadastrar(email, senha) {
    const s = await carregar();
    const d = ok(await s.auth.signUp({ email, password: senha, options: { emailRedirectTo: voltar() } }));
    const jaExiste = !!(d.user && Array.isArray(d.user.identities) && d.user.identities.length === 0);
    return { jaExiste, confirmar: !jaExiste && !d.session };
  },
  async google() {
    const s = await carregar();
    ok(await s.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: voltar() } }));
  },
  async esqueci(email) {
    const s = await carregar();
    ok(await s.auth.resetPasswordForEmail(email, { redirectTo: voltar() }));
  },
  async novaSenha(senha) {
    const s = await carregar();
    ok(await s.auth.updateUser({ password: senha }));
  },
  async logout() {
    const s = await carregar();
    await s.auth.signOut();
  },

  // ---- estante ----
  async list() {
    const s = await carregar();
    const rows = ok(await s.from('discos').select('*').order('criado'));
    const mapa = await links(s, rows.flatMap(r => [r.audio_path, r.cover_path]));
    return rows.map(r => ({
      id: r.id, t: r.t, a: r.a, al: r.al, y: r.y, c1: r.c1, cat: r.categoria || null,
      audioPath: r.audio_path, coverPath: r.cover_path,
      audioUrl: mapa[r.audio_path], coverUrl: r.cover_path ? mapa[r.cover_path] : null
    })).filter(r => r.audioUrl);
  },
  async add(rec, progresso) {
    const s = await carregar(), u = await eu();
    progresso && progresso(0);
    const ext = ((rec.file.name || '').match(/\.[a-z0-9]{2,4}$/i) || ['.mp3'])[0].toLowerCase();
    rec.audioPath = `${u.id}/audio/${rec.id}${ext}`;
    rec.audioUrl = await enviar(s, rec.audioPath, rec.file, 'audio/mpeg');
    if (rec.pic) {
      rec.coverPath = `${u.id}/capas/${rec.id}-${Date.now()}.jpg`;
      rec.coverUrl = await enviar(s, rec.coverPath, rec.pic, 'image/jpeg');
    }
    const { error } = await s.from('discos').insert({
      id: rec.id, t: rec.t, a: rec.a || '', al: rec.al || '', y: rec.y || '', c1: rec.c1, categoria: rec.cat || null,
      audio_path: rec.audioPath, cover_path: rec.coverPath || null
    });
    if (error) {
      await s.storage.from(BALDE).remove([rec.audioPath, rec.coverPath].filter(Boolean));
      throw error;
    }
    progresso && progresso(1);
    return rec;
  },
  async update(rec, capaMudou) {
    const s = await carregar(), u = await eu();
    if (capaMudou) {
      if (rec.coverPath) await s.storage.from(BALDE).remove([rec.coverPath]);
      rec.coverPath = null; rec.coverUrl = null;
      if (rec.pic) {
        rec.coverPath = `${u.id}/capas/${rec.id}-${Date.now()}.jpg`;
        rec.coverUrl = await enviar(s, rec.coverPath, rec.pic, 'image/jpeg');
      }
    }
    ok(await s.from('discos').update({
      t: rec.t, a: rec.a || '', al: rec.al || '', y: rec.y || '', categoria: rec.cat || null, cover_path: rec.coverPath || null
    }).eq('id', rec.id));
    return rec;
  },
  async remove(rec) {
    const s = await carregar();
    ok(await s.from('discos').delete().eq('id', rec.id));
    await s.storage.from(BALDE).remove([rec.audioPath, rec.coverPath].filter(Boolean));
  },

  // ---- classes (Rock, Blues, Jazz...) ----
  async cats() {
    const s = await carregar();
    return ok(await s.from('categorias').select('id,nome').order('criado'));
  },
  async addCat(nome) {
    const s = await carregar();
    return ok(await s.from('categorias').insert({ nome }).select('id,nome').single());
  },
  async renameCat(id, nome) {
    const s = await carregar();
    ok(await s.from('categorias').update({ nome }).eq('id', id));
  },
  async delCat(id) {
    const s = await carregar();
    ok(await s.from('categorias').delete().eq('id', id));
  },

  // ---- fitas K7 (playlists) ----
  async fitas() {
    const s = await carregar();
    const rows = ok(await s.from('fitas').select('id,nome,faixas').order('criado'));
    return rows.map(r => ({ id: r.id, nome: r.nome, faixas: r.faixas || [] }));
  },
  async addFita(nome) {
    const s = await carregar();
    const r = ok(await s.from('fitas').insert({ nome, faixas: [] }).select('id,nome,faixas').single());
    return { id: r.id, nome: r.nome, faixas: r.faixas || [] };
  },
  async renameFita(id, nome) {
    const s = await carregar();
    ok(await s.from('fitas').update({ nome }).eq('id', id));
  },
  async setFaixas(id, faixas) {
    const s = await carregar();
    ok(await s.from('fitas').update({ faixas }).eq('id', id));
  },
  async delFita(id) {
    const s = await carregar();
    ok(await s.from('fitas').delete().eq('id', id));
  },

  // ---- espaço usado no Storage (bytes) ----
  async espaco() {
    const s = await carregar(), u = await eu();
    let total = 0;
    for (const pasta of ['audio', 'capas']) {
      let offset = 0;
      for (;;) {
        const lista = ok(await s.storage.from(BALDE).list(`${u.id}/${pasta}`, { limit: 1000, offset }));
        lista.forEach(o => { total += (o.metadata && o.metadata.size) || 0; });
        if (lista.length < 1000) break;
        offset += 1000;
      }
    }
    return total;
  },

  // ---- livro de visitas (público) ----
  async recados() {
    const s = await carregar();
    const rows = ok(await s.from('recados').select('n,m,d').order('d', { ascending: false }).limit(40));
    return rows.map(r => ({ n: r.n, m: r.m, d: new Date(r.d).toLocaleDateString('pt-BR') }));
  },
  async recadar(n, m) {
    const s = await carregar();
    ok(await s.from('recados').insert({ n, m }));
  }
};

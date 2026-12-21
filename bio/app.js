(async()=>{
const IG='https://www.instagram.com/contaleve.wt/';
let G=JSON.parse(document.getElementById('giro').textContent);

const $=id=>document.getElementById(id);
const pairs=G.conexoes.map((c,k)=>[c,k]).sort((x,y)=>(y[0].data||'').localeCompare(x[0].data||'')||x[1]-y[1]).map(x=>x[0]),N=pairs.length,ECON=G.economia;
const NOVA=pairs.reduce((m,c)=>(c.data||'')>m?c.data:m,'');
{const d=G.destaques||{},gu=d.guia||{},pc=pairs.find(c=>c.id===d.noticia)||pairs[0];
if(gu.titulo){$('hlGt').innerHTML=gu.titulo;const t=document.querySelector('#guia h2');if(t)t.innerHTML=gu.titulo}
if(gu.sub)$('hlGs').textContent=gu.sub;
$('hlNt').textContent=pc.rotulo;
{const f=(pc.a&&pc.a.foto)||pc.foto;if(f){const i=$('hlNi');i.src=f.src.replace(/w=\d+&h=\d+/,'w=400&h=220');i.alt=f.alt||''}else $('hlNi').parentNode.remove()}
{const gc=(G.guias||{}).compra;if(gc){if(gc.titulo)$('gcT').innerHTML=gc.titulo;if(gc.sub)$('gcS').textContent=gc.sub;}}

/* Vagas da semana */
(()=>{const V=G.vagas;if(!V||!(V.itens||[]).length)return;const fd=d=>{const [y,m,dd]=(d||'').split('-');return dd?`${dd}/${m}`:''};const sec=$('vagas');sec.hidden=false;if(V.intro)$('vgIntro').textContent=V.intro;
 const it=V.itens.map(v=>`<article class="vg-i gl"><div class="meta"><b>${v.onde}</b><span>${fd(v.data)}</span></div><h3>${v.cargo}</h3><p>${v.resumo}</p>${v.como?`<p class="como">${v.como}</p>`:''}${v.aviso?`<p class="warn">${v.aviso}</p>`:''}<p class="src">${v.link?`<a href="${v.link}" target="_blank" rel="noopener">${v.fonte}</a>`:v.fonte}</p></article>`).join('');
 const al=V.alerta?`<div class="vg-al"><b>${V.alerta.titulo}</b><p>${V.alerta.texto}</p><small>${V.alerta.link?`<a href="${V.alerta.link}" target="_blank" rel="noopener">${V.alerta.fonte}</a>`:V.alerta.fonte}</small></div>`:'';
 const wa=V.whatsapp?`<a class="vg-wa" href="https://wa.me/5575998398933?text=${encodeURIComponent(V.whatsapp)}" target="_blank" rel="noopener">Quero receber as vagas no WhatsApp</a>`:'';
 $('vg').innerHTML=it+al+wa})();
const P=(G.posts||[]).slice().sort((x,y)=>(y.data||'').localeCompare(x.data||''));
const fmt=d=>{const [y,m,dd]=d.split('-');return `${dd}/${m}`};
if(P.length)$('posts').innerHTML=P.map((q,n)=>`<a class="post gl${n>2?' more-p':''}" href="${q.link}" target="_blank" rel="noopener"><span class="cov" aria-hidden="true"><span class="h"><i></i>@contaleve.wt</span><b>${q.capa}</b>${q.capa_sub?`<small>${q.capa_sub}</small>`:''}<span class="n">${q.slides?'01/'+String(q.slides).padStart(2,'0'):''}</span>${q.formato==='Reel'?'<span class="play" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg></span>':''}</span><span><span class="meta">${q.formato||'Post'} · ${fmt(q.data)}</span><h3>${q.titulo}</h3><p>${q.resumo}</p><span class="go">Ver no Instagram →</span></span></a>`).join('');
else $('blog').hidden=true;
if(P.length>3){const b=document.createElement('button');b.className='morebtn';b.type='button';b.textContent=`Ver mais ${P.length-3} explicações`;b.onclick=()=>{$('posts').classList.add('all');b.remove()};$('posts').after(b)}$('hlNs').textContent=pc.pergunta;$('hlN').href='#'+pc.id;}
$('wk').textContent=G.edicao||('Newsletter da semana · '+G.semana);
const NAR={tailine:{n:'Tailine',img:document.querySelector('img[alt="Tailine"]').src},wesley:{n:'Wesley',img:document.querySelector('img[alt="Wesley"]').src}};
const secs=p=>Math.max(15,Math.round((p.cruza+' '+p.dia).replace(/<[^>]+>/g,'').split(/\s+/).length/3.4/5)*5);
const half=(c,k,id,f)=>{f=c.foto||f;return `<div class="half ${k}${f?' hasph':''}">${f?`<figure class="phf"><img src="${f.src}" alt="${f.alt||''}" loading="lazy" decoding="async"><figcaption>Foto: Unsplash</figcaption></figure>`:''}<span class="hd"><span class="tag m ${k==='b'?'k':''}">${c.tag}</span></span><div class="num">${c.big}${c.sub?`<small>${c.sub}</small>`:''}</div><h3>${c.h}</h3><p>${c.p}</p>${c.reel?`<a class="reel" href="${c.reel}" target="_blank" rel="noopener">Ver o Reel no Instagram →</a>`:''}${c.fonte?(c.link?`<a class="src" href="${c.link}" target="_blank" rel="noopener">${c.fonte}</a>`:`<span class="src" style="text-decoration:none">${c.fonte}</span>`):''}<div class="acts"><button class="like" data-like="${id}-${k}" aria-pressed="false" aria-label="Curtir esta notícia"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9.3C1 8 3.4 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.6 0 6 3.5 4.5 7.2C19.5 16.4 12 21 12 21z"/></svg><span class="vh">Curtir</span></button><button class="sh1" type="button" data-sh="${id}|${k}" aria-label="Compartilhar esta notícia no Instagram, WhatsApp ou TikTok"><svg class="shi" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M12 3v13M7 8l5-5 5 5"/></svg><span>Compartilhar</span><i class="soc" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.4 2.3 1.9 3.9 4.4 4.1v3.2c-1.6.1-3-.4-4.4-1.3v6.1c0 3.9-3.1 6.4-6.4 6.4-3.6 0-6.2-2.9-6.2-6.2 0-3.9 3.5-6.6 7.3-6v3.3c-1.8-.4-3.9.6-3.9 2.7 0 1.6 1.3 2.9 2.9 2.9 1.7 0 3-1.2 3-3.2V3z"/></svg></i></button>${c.guia&&(G.guias||{})[c.guia]?`<button class="gq" type="button" data-guia="${c.guia}" data-orig="${id}-${k}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/></svg>Quero o guia</button>`:''}</div></div>`};
const plain=h=>h.replace(/<[^>]+>/g,'');
$('cxs').innerHTML=pairs.map((p,i)=>{const q=NAR[p.quem]||NAR.tailine,wa='https://wa.me/5575998398933?text='+encodeURIComponent(`Oi, ${q.n}! Vi a conexão "${plain(p.rotulo)}" no link da bio e quero a simulação gratuita.`);const slug=p.id||("conexao-"+(i+1)),share="https://wa.me/?text="+encodeURIComponent(`${p.enviar||("Olha essa explicação da Conta Leve: "+plain(p.rotulo).replace("×","+"))} https://contalevewt.vercel.app/n/${slug}/`);return `<article class="cx" id="cx${i}" data-slug="${slug}"><span class="anc" id="${slug}"></span>
  <p class="cxh"><span class="m">${String(p.num||N-i).padStart(2,'0')}</span><b>${p.rotulo.replace('×','+')}</b>${p.data&&p.data===NOVA?'<em class="nova">Nova</em>':''}<span class="m">${secs(p)} s</span></p>
  <div class="pop">${half(p.a,'a',slug,p.foto)}
    <div class="mid"><span class="port t"></span><span class="port b"></span><button class="guide" data-i="${i}" aria-expanded="false" aria-controls="say${i}" aria-label="${p.pergunta||'Abrir a explicação'} Toque para ${q.n} responder"><span class="ph"><img src="${q.img}" alt=""></span><b class="q">${p.pergunta||(q.n+', como isso entra no meu dia a dia?')}<small>Toque para ${q.n==="Tailine"?"a Tai":"o Wesley"} responder</small></b></button></div>
    ${half(p.b,'b',slug)}
    <div class="say" id="say${i}" role="dialog" aria-label="${q.n} explica a conexão">
      <header><img src="${q.img}" alt=""><b>${q.n} explica<small>como essas duas se conversam</small></b><button class="x" data-i="${i}" aria-label="Fechar a explicação">Fechar<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>
      <div class="msg q">${p.pergunta||(q.n+', como isso entra no meu dia a dia?')}</div>
      <div class="typing" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="msg m1"><small>O que se cruza</small>${p.cruza}</div>
      <div class="msg m2"><small><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>No seu dia a dia</small>${p.dia}</div>
      ${(p.extras||[]).map((x,j)=>`<button class="msg q2${j?' wait':''}" data-x="${j}">${x.pergunta}<small>toque para perguntar</small></button><div class="typing t2" data-x="${j}" aria-hidden="true"><i></i><i></i><i></i></div><div class="msg ans ${x.tipo==='perigo'?'pe':x.tipo==='duvida'?'du':x.tipo==='aberto'?'ab':'op'}" data-x="${j}"><small>${x.tipo==='aberto'?'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>O que ainda não está claro':x.tipo==='duvida'?'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h0"/></svg>Na prática':x.tipo==='perigo'?'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.5h0"/></svg>O perigo escondido':'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg>A oportunidade'}</small>${x.texto}${x.nota?`<em>${x.nota}</em>`:''}</div>`).join('')}
      <a class="msg shc" href="${share}" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.9A11.82 11.82 0 0 0 12.05 0Zm0 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 5.45 0 9.88 4.43 9.88 9.89 0 5.45-4.44 9.88-9.89 9.88Z"/></svg>Mandar essa explicação pra alguém</a>
      <button class="msg endc x" data-i="${i}" type="button">Encerrar conversa e continuar lendo<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>
      ${p.cta?`<a class="msg m3" href="${wa}" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.9A11.82 11.82 0 0 0 12.05 0Zm0 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 5.45 0 9.88 4.43 9.88 9.89 0 5.45-4.44 9.88-9.89 9.88Z"/></svg>Quer que eu simule a sua conta? Me chama aqui</a>`:''}
    </div></div></article>`}).join('');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const tmr={};
const openSay=i=>{const pop=$('cx'+i).querySelector('.pop'),say=pop.querySelector('.say');say.style.justifyContent='flex-start';pop.style.minHeight=(say.scrollHeight+8)+'px';say.style.justifyContent='';pop.classList.add('talk');pop.classList.remove('ready');$('cx'+i).querySelector('.guide').setAttribute('aria-expanded',true);clearTimeout(tmr[i]);tmr[i]=setTimeout(()=>pop.classList.add('ready'),still?0:900);document.body.classList.add('reading')};
const closeSay=i=>{const pop=$('cx'+i).querySelector('.pop');pop.classList.remove('talk','ready');pop.style.minHeight='';pop.querySelectorAll('.q2').forEach((b,k)=>{b.classList.remove('sent');b.classList.toggle('wait',k>0)});pop.querySelectorAll('.t2,.ans').forEach(e=>e.classList.remove('show'));clearTimeout(tmr[i]);const g=$('cx'+i).querySelector('.guide');g.setAttribute('aria-expanded',false);document.body.classList.toggle('reading',!!document.querySelector('.pop.talk'))};
$('cxs').addEventListener('click',e=>{const lk=e.target.closest('.like');if(lk){const on=lk.getAttribute('aria-pressed')!=='true';lk.setAttribute('aria-pressed',on);lk.querySelector('span').textContent=on?'Curti':'Curtir';try{const L=JSON.parse(localStorage.getItem('cl-likes')||'{}');on?L[lk.dataset.like]=1:delete L[lk.dataset.like];localStorage.setItem('cl-likes',JSON.stringify(L))}catch(_){}e.stopPropagation();return}const q=e.target.closest('.q2');if(q){if(q.classList.contains('sent'))return;const pop=q.closest('.pop'),say=pop.querySelector('.say'),j=q.dataset.x;q.classList.add('sent');const t=say.querySelector(`.t2[data-x="${j}"]`),a=say.querySelector(`.ans[data-x="${j}"]`),fit=()=>{say.style.justifyContent='flex-start';pop.style.minHeight=(say.scrollHeight+8)+'px';say.style.justifyContent=''};t.classList.add('show');fit();setTimeout(()=>{t.classList.remove('show');a.classList.add('show');const nx=say.querySelector(`.q2[data-x="${+j+1}"]`);if(nx)nx.classList.remove('wait');fit()},900);return}const x=e.target.closest('.x');if(x){closeSay(+x.dataset.i);if(x.classList.contains('endc')){const c=$('cx'+x.dataset.i);setTimeout(()=>c.scrollIntoView({behavior:'smooth',block:'start'}),60)}return}const g=e.target.closest('.guide');if(g){openSay(+g.dataset.i);return}
  const say=e.target.closest('.say');if(say&&!e.target.closest('.msg,header')){closeSay(+say.id.slice(3))}});

// ---- compartilhar cada notícia (story/status/WhatsApp) ----
{const BASE='https://contalevewt.vercel.app';let cur=null,blob=null;
const shs=$('shs'),img=$('shsImg'),wait=$('shsWait'),go=$('shsStory');
const findH=(id,k)=>{const c=pairs.find(x=>x.id===id);return c?{c,h:c[k],k,f:(c[k]&&c[k].foto)||(k==='a'?c.foto:null)}:null};
const txt=o=>{const t=o.h.enviar||plain(o.h.h);return t+' '+BASE+'/n/'+o.c.id+'-'+o.k+'/'};
const wrap=(x,t,w)=>{const W=t.split(' '),L=[];let l='';for(const w2 of W){const tt=l?l+' '+w2:w2;if(x.measureText(tt).width>w&&l){L.push(l);l=w2}else l=tt}if(l)L.push(l);return L};
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
const loadImg=src=>new Promise(r=>{if(!src)return r(null);const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src.replace(/\?.*$/,'')+'?w=1080&h=1100&q=80&auto=format&fit=crop'});
async function story(o){const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 try{await Promise.all(['600 80px "Space Grotesk"','400 40px Inter','600 40px Inter','italic 60px "Instrument Serif"'].map(f=>document.fonts.load(f)))}catch(_){}
 /* Zona segura de story (Instagram, WhatsApp, TikTok): o topo (até 250px) fica sob a barra de progresso e o nome do perfil,
    e a base (últimos 340px) fica sob o campo de resposta e onde a pessoa põe o adesivo de link.
    Todo texto importante fica entre SAFE_T e SAFE_B. Layout: foto no alto, cartão claro ancorado na base da zona segura,
    e fundo escuro embaixo (área do adesivo de link). */
 const SAFE_T=260,SAFE_B=1560,BG='#24170e',CR='#fbf6ef',INK='#2a1a0e',SOFT='#6b5546',ACC='#c0562a';
 x.fillStyle=BG;x.fillRect(0,0,W,H);
 const ph=await loadImg(o.f&&o.f.src),PHH=1180;
 if(ph){const r=Math.max(W/ph.width,PHH/ph.height),dw=ph.width*r,dh=ph.height*r;x.drawImage(ph,(W-dw)/2,(PHH-dh)/2,dw,dh)}
 else{const g0=x.createLinearGradient(0,0,W,PHH);g0.addColorStop(0,'#e9b27a');g0.addColorStop(1,'#6d8fb8');x.fillStyle=g0;x.fillRect(0,0,W,PHH)}
 let g=x.createLinearGradient(0,0,0,360);g.addColorStop(0,'rgba(36,23,14,.55)');g.addColorStop(1,'rgba(36,23,14,0)');x.fillStyle=g;x.fillRect(0,0,W,360);
 g=x.createLinearGradient(0,PHH-420,0,PHH);g.addColorStop(0,'rgba(36,23,14,0)');g.addColorStop(1,BG);x.fillStyle=g;x.fillRect(0,PHH-420,W,422);
 /* mede o conteúdo do cartão */
 const PX=72,CX=40,CW=W-2*CX,IW=CW-2*(PX-CX)-8;
 x.font='600 128px "Space Grotesk"';const big=plain(o.h.big||'');
 x.font='400 38px Inter';const sl=wrap(x,plain(o.h.sub||''),IW).slice(0,2);
 x.font='600 58px "Space Grotesk"';const tl=wrap(x,plain(o.h.h||''),IW).slice(0,3);
 const q=o.h.story_q||'Você já sabia disso?';x.font='italic 52px "Instrument Serif"';const ql=wrap(x,q,IW-70).slice(0,2);
 const hBig=118,hSub=sl.length*48,hT=tl.length*68,hQ=56+ql.length*60;
 const CH=56+64+34+hBig+14+hSub+30+hT+34+hQ+30+40+48;
 const CT=Math.max(SAFE_T+120,SAFE_B-CH);
 /* selo da marca, no topo da zona segura */
 x.fillStyle='rgba(251,246,239,.94)';rr(x,CX+8,SAFE_T,400,64,32);x.fill();x.fillStyle=INK;x.font='600 30px Inter';x.fillText('CONTA LEVE · NEWS',CX+40,SAFE_T+43);
 /* cartão */
 x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=60;x.shadowOffsetY=20;x.fillStyle=CR;rr(x,CX,CT,CW,SAFE_B-CT+40,48);x.fill();x.restore();
 let y=CT+56;
 x.font='600 30px Inter';const tg=(o.h.tag||'').toUpperCase(),tw=x.measureText(tg).width;x.fillStyle=INK;rr(x,PX,y,tw+56,60,30);x.fill();x.fillStyle='#fff4e2';x.fillText(tg,PX+28,y+41);
 y+=64+34+hBig-14;x.fillStyle=ACC;x.font='600 128px "Space Grotesk"';x.fillText(big,PX-4,y);
 y+=14;x.fillStyle=SOFT;x.font='400 38px Inter';sl.forEach(l=>{y+=48;x.fillText(l,PX,y)});
 y+=30;x.fillStyle=INK;x.font='600 58px "Space Grotesk"';tl.forEach(l=>{y+=68;x.fillText(l,PX,y-12)});
 y+=34;x.fillStyle='#fff1e3';rr(x,PX,y,IW,hQ,30);x.fill();x.fillStyle=ACC;rr(x,PX,y,10,hQ,5);x.fill();
 x.fillStyle=INK;x.font='italic 52px "Instrument Serif"';ql.forEach((l,i)=>x.fillText(l,PX+40,y+70+i*60));
 y+=hQ+30+40;x.font='400 30px Inter';x.fillStyle=SOFT;const ft='Explicação completa: ';x.fillText(ft,PX,y);const fw=x.measureText(ft).width;x.font='600 30px Inter';x.fillStyle=INK;x.fillText('contalevewt.vercel.app',PX+fw,y);
 /* base escura: área do adesivo de link e do campo de resposta */
 x.fillStyle='rgba(251,246,239,.55)';x.font='500 30px Inter';const bt='Conta Leve · Feira de Santana';x.fillText(bt,(W-x.measureText(bt).width)/2,1760);
 return new Promise(r=>cv.toBlob(b=>r(b),'image/png'))}
async function open(id,k){const o=findH(id,k);if(!o)return;cur=o;blob=null;img.removeAttribute('src');wait.hidden=false;go.disabled=true;shs.hidden=false;
 $('shsWa').href='https://wa.me/?text='+encodeURIComponent(txt(o));
 try{blob=await story(o)}catch(_){blob=null}
 if(cur!==o)return;if(blob){img.src=URL.createObjectURL(blob);wait.hidden=true;go.disabled=false}else{wait.textContent='Não deu para montar a imagem. Use o WhatsApp ou copie o link.'}}
const close=()=>{shs.hidden=true;cur=null};
document.addEventListener('click',e=>{const b=e.target.closest('.sh1');if(b){e.stopPropagation();const [id,k]=b.dataset.sh.split('|');open(id,k)}});
shs.addEventListener('click',e=>{if(e.target===shs||e.target.closest('[data-shx]'))close()});
go.addEventListener('click',async()=>{if(!cur||!blob)return;const f=new File([blob],'conta-leve-'+cur.c.id+'-'+cur.k+'.png',{type:'image/png'});const t=txt(cur);
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:t});return}}catch(err){if(err&&err.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=f.name;a.click();try{await navigator.clipboard.writeText(t)}catch(_){}
 go.textContent='Imagem baixada e texto copiado ✓';setTimeout(()=>go.textContent='Postar no story ou status',2600)});
$('shsCopy').addEventListener('click',async e=>{if(!cur)return;const u=BASE+'/n/'+cur.c.id+'-'+cur.k+'/';try{await navigator.clipboard.writeText(u);e.target.textContent='Copiado ✓'}catch(_){prompt('Copie o link:',u)}setTimeout(()=>e.target.textContent='Copiar link',2000)});
$('shsDl').addEventListener('click',()=>{if(!blob||!cur)return;const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='conta-leve-'+cur.c.id+'-'+cur.k+'.png';a.click()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!shs.hidden)close()});}
{const ld=$('ld'),F=$('ldF'),GU=G.guias||{},LK='cl-lead',BASE='https://contalevewt.vercel.app';
const ORIG=/(^|\.)contalevewt\.vercel\.app$|^localhost$|^127\./.test(location.hostname)?'':BASE;
const mem={get(){try{return JSON.parse(localStorage.getItem(LK)||'null')}catch(e){return null}},set(v){try{localStorage.setItem(LK,JSON.stringify(v))}catch(e){}}};
let cur=null,last=null;
const url=g=>(ORIG||'')+g.arquivo;
const send=(d,key,orig)=>fetch(ORIG+'/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,body:JSON.stringify(Object.assign({},d,{guia:key,origem:orig,aceite:true}))}).then(r=>r.json().catch(()=>({ok:r.ok}))).catch(()=>({ok:false,rede:true}));
function done(key,nome){const g=GU[key];F.hidden=true;$('ldD').hidden=false;$('ldDT').textContent=(nome?'Pronto, '+nome.split(' ')[0]+'! ':'Pronto! ')+'Seu guia está liberado';$('ldO').href=url(g);$('ldO').textContent=/\.pdf$/.test(g.arquivo)?'Abrir o guia (PDF)':'Abrir o guia';$('ldWa').href='https://wa.me/5575998398933?text='+encodeURIComponent('Oi! Baixei o '+g.nome+' e fiquei com uma dúvida.');setTimeout(()=>$('ldO').focus(),60)}
function open(key,orig){const g=GU[key];if(!g||!g.arquivo)return;cur=key;last=document.activeElement;
$('ldT').textContent=g.nome;$('ldS').textContent=g.sub||'';$('ldM').textContent=g.formato||'';$('ldR').textContent='';
ld.hidden=false;document.documentElement.style.overflow='hidden';
const m=mem.get();if(m&&m.nome&&m.tel&&m.email){send(m,key,orig);done(key,m.nome);return}
F.hidden=false;$('ldD').hidden=true;F.dataset.orig=orig||'';setTimeout(()=>$('ldN').focus(),60)}
function close(){ld.hidden=true;document.documentElement.style.overflow='';if(last&&last.focus)last.focus()}
$('ldX').onclick=close;ld.addEventListener('click',e=>{if(e.target===ld)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!ld.hidden)close()});
$('ldW').addEventListener('input',e=>{let d=e.target.value.replace(/\D/g,'').slice(0,11);e.target.value=d.length>6?`(${d.slice(0,2)}) ${d.slice(2,d.length-4)}-${d.slice(-4)}`:d.length>2?`(${d.slice(0,2)}) ${d.slice(2)}`:d});
F.addEventListener('submit',async e=>{e.preventDefault();const R=$('ldR');
const d={nome:$('ldN').value.trim(),tel:$('ldW').value.replace(/\D/g,''),email:$('ldE').value.trim(),site:$('ldH').value};
if(d.nome.length<2)return R.textContent='Conta pra gente o seu nome.',$('ldN').focus();
if(d.tel.length<10)return R.textContent='Coloque o WhatsApp com DDD, tipo (75) 99999-9999.',$('ldW').focus();
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email))return R.textContent='Confere o e-mail? Parece que falta alguma coisa.',$('ldE').focus();
if(!$('ldA').checked)return R.textContent='Marque a caixinha para a gente poder te mandar o guia.';
R.textContent='';const b=$('ldG');b.disabled=true;b.textContent='Liberando...';
const r=await send(d,cur,F.dataset.orig);b.disabled=false;b.textContent='Liberar meu guia';
if(r&&r.ok===false&&['nome','tel','email','aceite'].includes(r.erro)){R.textContent=r.erro==='email'?'Confere o e-mail?':r.erro==='tel'?'Confere o WhatsApp com DDD?':'Confere os dados e tenta de novo?';return}
mem.set({nome:d.nome,tel:d.tel,email:d.email});done(cur,d.nome)});
document.addEventListener('click',e=>{const t=e.target.closest('[data-guia]');if(!t)return;e.preventDefault();e.stopPropagation();open(t.dataset.guia,t.dataset.orig||'')},true);}

document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.pop.talk').forEach(p=>closeSay(+p.closest('.cx').id.slice(2)))});
const io=new IntersectionObserver(es=>{for(const x of es)if(x.isIntersecting){x.target.classList.add('seen');io.unobserve(x.target)}},{threshold:.6});
document.querySelectorAll('.cx').forEach(c=>io.observe(c));
try{const L=JSON.parse(localStorage.getItem('cl-likes')||'{}');document.querySelectorAll('.like').forEach(b=>{if(L[b.dataset.like]){b.setAttribute('aria-pressed','true');b.querySelector('span').textContent='Curti'}})}catch(_){}
const fromHash=()=>{const h=decodeURIComponent(location.hash.slice(1));if(!h)return;const el=document.querySelector(`.cx[data-slug="${h.replace(/[^a-z0-9-]/gi,'')}"]`);if(el){el.scrollIntoView({block:'start'});openSay(+el.id.slice(2))}};
addEventListener('hashchange',fromHash);setTimeout(fromHash,300);
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
$('pct').textContent=$('pct2').textContent=Math.round(ECON*100);
const r=$('conta'),nI=$('contaN'),PRE=[150,300,500,1000,2000];
$('pre').innerHTML=PRE.map(v=>`<button type="button" data-v="${v}" aria-pressed="false">${brl(v)}</button>`).join('');
const showSim=v=>{v=Math.max(0,Math.round(v||0));const m=Math.round(v*ECON);
  $('hoje').textContent=brl(v);$('fillN').style.width=((1-ECON)*100)+'%';$('dep').textContent=brl(v-m);$('saveL').textContent='−'+brl(m);$('mes').textContent=brl(m)+' por mês';$('ano').textContent=brl(m*12)+' por ano';
  document.querySelectorAll('#pre button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===v));
  $('simWa').href='https://wa.me/5575998398933?text='+encodeURIComponent(`Oi, Tailine e Wesley! Vim pelo link da bio. Minha conta de luz vem em torno de ${brl(v)} por mês e quero a simulação gratuita.`)};
r.addEventListener('input',()=>{nI.value=r.value;showSim(+r.value)});
nI.addEventListener('input',()=>{r.value=Math.min(3000,Math.max(100,+nI.value||100));showSim(+nI.value)});
$('pre').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;nI.value=r.value=b.dataset.v;showSim(+b.dataset.v)});
showSim(+nI.value);

const heads=G.fita;
const one=heads.map(h=>`<span>${h}</span>`).join('');$('tape').innerHTML=one+one;
const sb=$('sbar');const onS=()=>{const h=document.documentElement.scrollHeight-innerHeight;sb.style.setProperty('--p',h>0?scrollY/h:0)};addEventListener('scroll',()=>requestAnimationFrame(onS),{passive:true});onS();

let lp=null,held=false;
document.querySelectorAll('.ico').forEach(a=>{
  a.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;held=false;lp=setTimeout(()=>{held=true;document.querySelectorAll('.ico.show').forEach(x=>x.classList.remove('show'));a.classList.add('show')},380)});
  ['pointerup','pointercancel','pointerleave'].forEach(t=>a.addEventListener(t,()=>clearTimeout(lp)));
  a.addEventListener('click',e=>{if(held){e.preventDefault();held=false}});
  a.addEventListener('contextmenu',e=>e.preventDefault());
});
const rail=$('rail');let lastY=scrollY,idle;
new IntersectionObserver(es=>rail.classList.toggle('top',es[0].isIntersecting)).observe($('destaques'));
$('railMo').addEventListener('click',()=>{const o=rail.classList.toggle('open');$('railMo').setAttribute('aria-expanded',o)});
rail.addEventListener('click',e=>{if(e.target.closest('.xtra'))rail.classList.remove('open')});
addEventListener('scroll',()=>{if(innerWidth>=600){rail.classList.remove('away');return}const y=scrollY,d=y-lastY;lastY=y;if(d>6){rail.classList.add('away');rail.classList.remove('open')}else if(d<-6)rail.classList.remove('away');clearTimeout(idle);idle=setTimeout(()=>rail.classList.remove('away'),900)},{passive:true});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.ico'))document.querySelectorAll('.ico.show').forEach(x=>x.classList.remove('show'))});

const root=document.documentElement,orig=root.getAttribute('data-theme'),tb=$('thBtn'),tm=$('thMenu');
const setT=t=>{if(t==='auto'){orig?root.setAttribute('data-theme',orig):root.removeAttribute('data-theme')}else root.setAttribute('data-theme',t);tm.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-checked',b.dataset.t===t));try{localStorage.setItem('cl-tema',t)}catch(e){}};
let saved='auto';try{saved=localStorage.getItem('cl-tema')||'auto'}catch(e){}setT(saved);
tb.addEventListener('click',()=>{const o=tm.hidden;tm.hidden=!o;tb.setAttribute('aria-expanded',o)});
tm.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;setT(b.dataset.t);tm.hidden=true;tb.setAttribute('aria-expanded',false)});
document.addEventListener('click',e=>{if(!e.target.closest('.th')){tm.hidden=true;tb.setAttribute('aria-expanded',false)}});
})();
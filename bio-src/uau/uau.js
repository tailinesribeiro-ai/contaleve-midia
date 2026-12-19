/* Camada "uau" do link da bio: personalização, stories, cores por notícia, números animados e simulador */
(()=>{
const D=document,R=D.documentElement;if(!R.classList.contains('uau'))return;
const $=id=>D.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let G;try{G=JSON.parse($('giro').textContent)}catch(e){return}
const strip=h=>(h||'').replace(/<[^>]+>/g,'');
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const PAL=[['#f4b860','#e9a0a8'],['#7cf0c4','#8ec9ef'],['#ffb347','#df7b3e'],['#b6f36b','#8fd3aa'],['#ff8fd0','#b9b2f0'],['#ffcf6e','#e9483b'],['#8fd3ff','#5b7fd0'],['#ffd27a','#c0562a']];
const BG=['#0f2e2b','#141a33','#3a1608','#102a1a','#24123a','#3b0f14','#0e2233','#2a1d0e'];
const SEC={top:['#0f1720','#f4b860'],destaques:['#0f1720','#f4b860'],duasvidas:['#151515','#f4b860'],blog:['#1b1530','#c9b6ff'],guia:['#2a1d0e','#ffd27a'],compra:['#0e2233','#8fd3ff'],quem:['#241018','#ff9ab0'],simule:['#0f2a1a','#b6f36b'],servicos:['#1a1a1a','#f4b860']};
const setScene=(bgc,ac)=>{R.style.setProperty('--uBg',bgc);R.style.setProperty('--uAc',ac);const m=D.querySelector('meta[name=theme-color]');if(m)m.content=bgc};
const hex=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};
const byId={};G.conexoes.forEach(c=>byId[c.id]=c);
const NAR={tailine:['Tai','img/tailine-p.jpg'],wesley:['Wesley','img/wesley-p.jpg']};

/* fundo e progresso */
const bg=D.createElement('div');bg.id='uauBg';D.body.prepend(bg);
const pg=D.createElement('div');pg.id='uauProg';D.body.prepend(pg);
addEventListener('scroll',()=>{const h=R.scrollHeight-R.clientHeight;pg.style.width=(h>0?R.scrollTop/h*100:0)+'%'},{passive:true});

/* números que sobem */
function countUp(el){
  const tn=[...el.childNodes].find(n=>n.nodeType===3&&/\d/.test(n.textContent));if(!tn||RM)return;
  if(el.dataset.orig===undefined)el.dataset.orig=tn.textContent;
  const txt=el.dataset.orig,m=txt.match(/\d[\d.,]*/);if(!m)return;const s=m[0];el._run=(el._run||0)+1;const run=el._run;
  if(/\/\d{4}/.test(txt)||(+s>=1900&&+s<=2100))return;
  const dec=s.includes(',')?s.split(',')[1].length:0,val=parseFloat(s.replace(/\./g,'').replace(',','.'));if(!isFinite(val)||val===0)return;
  const pre=txt.slice(0,m.index),pos=txt.slice(m.index+s.length),t0=performance.now(),T=1200;
  const f=v=>v.toLocaleString('pt-BR',{minimumFractionDigits:dec,maximumFractionDigits:dec});
  (function st(t){if(run!==el._run)return;const k=Math.min(1,(t-t0)/T),e=1-Math.pow(1-k,3);tn.textContent=pre+f(val*e)+pos;if(k<1)requestAnimationFrame(st)})(t0);
}

/* espera as notícias aparecerem na página */
function ready(fn){const go=()=>D.querySelector('#cxs .cx')?fn():setTimeout(go,60);go()}
ready(()=>{
  const cxs=[...D.querySelectorAll('#cxs .cx')];
  cxs.forEach((cx,i)=>{cx.dataset.pal=i%PAL.length});

  /* cor da cena: a página inteira muda conforme a pessoa rola */
  const setTint=p=>{bg.style.setProperty('--u1',hex(p[0],.28));bg.style.setProperty('--u2',hex(p[1],.22))};
  setScene(...SEC.top);setTint(['#f3b46c','#8ec9ef']);
  cxs.forEach((cx,i)=>{const g=D.createElement('div');g.className='uau-ghost';g.setAttribute('aria-hidden','true');g.textContent=(cx.querySelector('.cxh .m')||{}).textContent||String(i+1);cx.prepend(g)});
  const scenes=[...cxs];
  const tio=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const t=en.target;
    if(t.classList.contains('cx')){const k=+t.dataset.pal;setScene(BG[k],PAL[k][0]);setTint(PAL[k])}
    else{const p=SEC[t.id]||SEC.top;setScene(p[0],p[1]);setTint([p[1],p[1]])}}),{rootMargin:'-45% 0px -45% 0px'});
  const later=()=>{['top','destaques','duasvidas','blog','guia','compra','quem','simule','servicos'].forEach(id=>{const e=$(id);if(e)tio.observe(e)});cxs.forEach(c=>tio.observe(c))};
  /* profundidade: a notícia vem para a frente quando chega no meio da tela */
  if(!RM){let tk=0;const depth=()=>{tk=0;const H=innerHeight;
    cxs.forEach(cx=>{const r=cx.getBoundingClientRect();if(r.bottom<-50||r.top>H+50)return;
      if(cx.querySelector('.pop.talk')){cx.style.transform='none';cx.style.opacity=1;return}
      const k=Math.max(-1,Math.min(1,((r.top+Math.min(r.height,H)/2)-H/2)/H)),e=Math.max(0,k);
      cx.style.transform=e>0.01?`perspective(1100px) rotateX(${(e*12).toFixed(2)}deg) translateY(${(e*40).toFixed(1)}px) scale(${(1-e*.06).toFixed(3)})`:'none';
      cx.style.opacity=1;
      const g=cx.querySelector('.uau-ghost');if(g)g.style.transform=`translateY(${(k*200).toFixed(1)}px) scale(${(1+Math.abs(k)*.08).toFixed(3)})`});};
    addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(depth)},{passive:true});addEventListener('resize',depth);requestAnimationFrame(depth)}

  /* revelar: tudo entra de novo toda vez que aparece na tela */
  const pops=[];
  cxs.forEach(cx=>{[['.cxh',0],['.half.a',.08],['.mid',.22],['.half.b',.3]].forEach(([q,d])=>{const e=cx.querySelector(q);if(e){e.style.animationDelay=d+'s';pops.push(e)}})});
  const others=[...D.querySelectorAll('#blog .post,#guia>*,#compra>*,#quem>*,#simule>*,#servicos>*,#destaques .hlc')];
  others.forEach((e,i)=>{e.style.animationDelay=((i%3)*.08)+'s';pops.push(e)});
  const pio=new IntersectionObserver(es=>es.forEach(en=>{const e=en.target;
    if(en.isIntersecting){if(e.classList.contains('uau-pop'))return;if(e.closest('.pop.talk'))return;e.classList.add('uau-pop');e.querySelectorAll('.num').forEach(countUp);if(e.matches('.num'))countUp(e)}
    else if(en.boundingClientRect.top>0||en.boundingClientRect.bottom<0){e.classList.remove('uau-pop')}}),{threshold:.12});
  if(!RM)pops.forEach(e=>pio.observe(e));
  D.querySelector('#duasvidas')&&0;

  /* fotos que se mexem bastante ao rolar */
  if(!RM){let tk=0;const par=()=>{tk=0;const H=innerHeight;D.querySelectorAll('.half .phf img').forEach(im=>{const fr=im.parentNode,r=fr.getBoundingClientRect();if(r.bottom<0||r.top>H)return;const room=im.offsetHeight-r.height;const k=Math.max(-1,Math.min(1,((r.top+r.height/2)-H/2)/(H/2)));im.style.transform=`translateY(${(-room/2+k*room/2).toFixed(1)}px)`})};addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(par)},{passive:true});addEventListener('resize',par);par()}

  /* só o botão de stories, junto das notícias */
  const bar=D.createElement('div');bar.className='uau-newsbar';bar.innerHTML=`<button class="uau-btn" type="button" data-stories><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>Ver em stories</button><span class="uau-or">ou role para ver no feed</span>`;
  $('cxs').insertAdjacentElement('beforebegin',bar);

  /* simulador duas vidas, antes do blog */
  const sim=D.createElement('section');sim.className='wrap uau-sim';sim.id='duasvidas';
  sim.innerHTML=`<p class="kick m">Faça a sua conta</p><h2>Mesmo salário, <em class="s">duas vidas</em></h2>
  <div class="panel gl"><p style="margin:0 0 14px;color:var(--soft)">Um parcela um carro. O outro guarda o mesmo valor todo mês. Mexa nos números.</p>
  <div class="uau-ctl"><div><label for="uSv">Quanto sobra por mês</label><output id="uSvo"></output><input type="range" id="uSv" min="100" max="2000" step="50" value="800"></div>
  <div><label for="uSy">Por quantos anos</label><output id="uSyo"></output><input type="range" id="uSy" min="1" max="10" step="1" value="4"></div></div>
  <div class="uau-lives"><div class="uau-life"><small>Parcelou</small><b id="uLa">R$ 0</b><div class="uau-bar"><i></i></div><p id="uLat"></p></div>
  <div class="uau-life g"><small>Guardou</small><b id="uLb">R$ 0</b><div class="uau-bar"><i id="uLbb"></i></div><p id="uLbt"></p></div></div>
  <p class="uau-note">Simulação com os juros de hoje: CDB que rende 100% do CDI (cerca de 13,65% ao ano), com Imposto de Renda pela tabela regressiva sobre o rendimento. Conteúdo educativo, não é recomendação de investimento.</p>
  <p class="uau-open"><b>O que ainda não está claro:</b> os juros devem cair nos próximos anos, então o valor real tende a ser menor. E quanto o carro vale no fim depende do modelo.</p></div>`;
  ($('blog')||$('guia')).insertAdjacentElement('beforebegin',sim);
  const brl=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
  const M=Math.pow(1.1365,1/12)-1,ir=n=>n<=6?.225:n<=12?.2:n<=24?.175:.15;
  const fv=(v,n)=>{let s=0;for(let i=0;i<n;i++)s=s*(1+M)+v;const d=v*n;return d+(s-d)*(1-ir(n))};
  const MAX=fv(2000,120);
  const run=()=>{const v=+$('uSv').value,y=+$('uSy').value,n=y*12,d=v*n,l=fv(v,n);
    $('uSvo').textContent=brl(v);$('uSyo').textContent=y+(y>1?' anos':' ano');
    $('uLat').textContent=`Pagou ${brl(d)} em parcelas e ficou com um carro usado.`;
    $('uLb').textContent=brl(l);$('uLbt').textContent=`Guardou ${brl(d)} e os juros somaram ${brl(l-d)}, já sem o imposto.`;
    $('uLbb').style.width=Math.max(6,l/MAX*100)+'%'};
  ['uSv','uSy'].forEach(id=>$(id).addEventListener('input',run));run();
  later();

  /* stories */
  const order=cxs.map(cx=>byId[cx.dataset.slug]).filter(Boolean);
  const st=D.createElement('div');st.className='uau-st';st.hidden=true;st.setAttribute('role','dialog');st.setAttribute('aria-label','Notícias da semana em stories');
  st.innerHTML='<div class="ufr"><div class="ubars"></div><div class="uhd"></div><div class="uslides"></div><button class="tapL" aria-label="Voltar"></button><button class="tapR" aria-label="Avançar"></button><div class="uhint">Toque para passar · segure para pausar</div></div>';
  D.body.appendChild(st);
  const fr=st.querySelector('.ufr'),bars=st.querySelector('.ubars'),hd=st.querySelector('.uhd'),box=st.querySelector('.uslides');
  let ci=0,si=0,slides=[],t0=0,dur=6500,raf=0,paused=false,elapsed=0;
  const half=(h,c,i)=>`<div class="usl"><div class="ubg">${h.foto?`<img src="${h.foto.src}" alt="${h.foto.alt||''}">`:''}</div><span class="utg">${h.tag}</span><div class="ubn" data-n>${strip(h.big)}</div><div class="usb">${h.sub||''}</div><h3>${h.h}</h3><p>${h.p}</p></div>`;
  function build(i){
    const c=order[i],p=PAL[i%PAL.length],q=NAR[c.quem]||NAR.tailine,[l,r]=c.rotulo.split(/\s*×\s*/);
    fr.style.setProperty('--sac',p[0]);fr.style.setProperty('--sbg','#111');
    hd.innerHTML=`<img src="${q[1]}" alt=""><div>${q[0]} · Conta Leve<small>Conexão ${String(c.num||'').padStart(2,'0')}</small></div><button type="button" aria-label="Fechar">×</button>`;
    box.innerHTML=`<div class="usl ucover"><div class="ubg">${c.a.foto?`<img src="${c.a.foto.src}" alt="">`:''}</div><span class="unum">${i+1} de ${order.length}</span><h2>${l} <em>×</em> ${r||''}</h2><p>${strip(c.pergunta)}</p></div>`+half(c.a,c,i)+half(c.b,c,i)+
      `<div class="usl"><div class="ubg">${c.b.foto?`<img src="${c.b.foto.src}" alt="">`:''}</div><div class="usay"><small>${q[0]} explica o encaixe</small><p>${strip(c.cruza)}</p></div><div class="ucta"><button class="p" type="button" data-read="${c.id}">Ler a conversa completa</button><button class="s" type="button" data-sh="${c.id}">Compartilhar</button></div></div>`;
    slides=[...box.children];bars.innerHTML=slides.map(()=>'<i><b></b></i>').join('');
  }
  function show(j){
    si=Math.max(0,Math.min(slides.length-1,j));slides.forEach((s,k)=>s.classList.toggle('on',k===si));
    [...bars.children].forEach((b,k)=>{b.classList.toggle('done',k<si);b.firstChild.style.width=k<si?'100%':'0'});
    const n=slides[si].querySelector('[data-n]');if(n&&!n.dataset.u){n.dataset.u=1;countUp(n)}
    elapsed=0;t0=performance.now();
  }
  function next(){if(si<slides.length-1)show(si+1);else if(ci<order.length-1){ci++;build(ci);show(0)}else close()}
  function prev(){if(si>0)show(si-1);else if(ci>0){ci--;build(ci);show(slides.length-1)}else show(0)}
  function tick(t){if(st.hidden)return;if(!paused){const k=Math.min(1,(elapsed+(t-t0))/dur);const b=bars.children[si];if(b)b.firstChild.style.width=(k*100)+'%';if(k>=1){next()}}raf=requestAnimationFrame(tick)}
  function open(i=0){ci=i;build(ci);st.hidden=false;R.style.overflow='hidden';show(0);cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);st.querySelector('.uhd button').focus()}
  function close(){st.hidden=true;R.style.overflow='';cancelAnimationFrame(raf)}
  const pause=on=>{if(on&&!paused){elapsed+=performance.now()-t0;paused=true}else if(!on&&paused){paused=false;t0=performance.now()}};
  const tapped=()=>{const h=downAt?Date.now()-downAt:0;downAt=0;return h<350};st.querySelector('.tapR').addEventListener('click',()=>{if(tapped())next()});st.querySelector('.tapL').addEventListener('click',()=>{if(tapped())prev()});
  let downAt=0;st.addEventListener('pointerdown',e=>{if(e.target.closest('.tapL,.tapR')){downAt=Date.now();pause(true)}});
  st.addEventListener('pointerup',()=>pause(false));st.addEventListener('pointercancel',()=>pause(false));
  let sx=0;st.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
  st.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>60){dx<0?(ci<order.length-1&&(ci++,build(ci),show(0))):(ci>0&&(ci--,build(ci),show(0)))}},{passive:true});
  st.addEventListener('click',e=>{
    if(e.target.closest('.uhd button')){close();return}
    const rd=e.target.closest('[data-read]');if(rd){close();const cx=D.querySelector(`#cxs .cx[data-slug="${rd.dataset.read}"]`);if(cx){cx.scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>{const g=cx.querySelector('.guide');if(g)g.click()},650)}return}
    const sh=e.target.closest('[data-sh]');if(sh){const c=byId[sh.dataset.sh],url=location.origin+'/n/'+c.id+'/',text=strip(c.enviar)||strip(c.rotulo);pause(true);
      (navigator.share?navigator.share({title:'Conta Leve · News',text,url}):navigator.clipboard.writeText(text+' '+url)).catch(()=>{}).finally(()=>pause(false))}
  });
  D.addEventListener('keydown',e=>{if(st.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')prev()});
  D.addEventListener('click',e=>{const b=e.target.closest('[data-stories]');if(!b)return;e.preventDefault();
    open(0)});
});
})();

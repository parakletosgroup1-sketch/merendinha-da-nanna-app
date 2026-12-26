const CODE='MERENDINHA';
const EMO=['🥐','🧁','🥪','🍪','🍓','⏱️','❄️','🌾','🧃'];
const UP1='#CHECKOUT_UPSELL1',UP2='#CHECKOUT_UPSELL2';
let D=null,hist=[];const $=s=>document.querySelector(s),V=$('#v');
const ls={get:(k,d)=>{try{const v=localStorage.getItem('mer_'+k);return v?JSON.parse(v):d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem('mer_'+k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const thumb=r=>r.foto?`<img loading="lazy" src="img/r${String(r.k).padStart(3,'0')}.webp" alt="">`:EMO[r.cat];
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function item(r){const f=ls.get('fav',[]).includes(r.id);return `<div class="it" onclick="go('rec',${r.id})"><div class="th c${r.cat}">${thumb(r)}</div><div><b>${esc(r.nome)}</b><small>${esc(r.idade)} · ⏰ ${esc(r.mao)} · ${r.dura.includes('com')||r.dura.includes('congelado')?'🧊 com gelo':'🎒 sem gelo'}</small></div><button class="fv" onclick="event.stopPropagation();tf(${r.id},this)">${f?'❤️':'🤍'}</button></div>`}
function tf(id,el){let f=ls.get('fav',[]);f=f.includes(id)?f.filter(x=>x!==id):[...f,id];ls.set('fav',f);if(el)el.textContent=f.includes(id)?'❤️':'🤍'}
function setNav(t){document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t))}
function head(t,back){$('#ttl').textContent=t;$('#back').hidden=!back;window.scrollTo(0,0)}
const views={
home(){head('Merendinha da Nanna');const cover=c=>{const r=D.r.find(x=>x.cat===c&&x.foto);return r?`<img loading="lazy" src="img/r${String(r.k).padStart(3,'0')}.webp" alt="">`:''};
 V.innerHTML=`<div class="hero"><img src="hero.webp" alt="Merendinha da Nanna"></div><div class="srch">🔎<input id="q" placeholder="Buscar por nome ou ingrediente"></div><div id="res"></div><div id="hm"><h2>Categorias</h2><div class="cats">${D.cats.map((c,i)=>`<button class="cat c${i}" onclick="go('cat',${i})">${cover(i)||`<div style="font-size:50px;display:grid;place-items:center;height:100%">${EMO[i]}</div>`}<span>${EMO[i]} ${esc(c)}</span></button>`).join('')}</div><p class="warn">Este material não substitui a orientação do pediatra ou nutricionista.</p></div>`;
 $('#q').oninput=e=>{const q=norm(e.target.value.trim());$('#hm').hidden=!!q;if(!q){$('#res').innerHTML='';return}const rs=D.r.filter(r=>norm(r.nome+' '+r.ing.join(' ')).includes(q));$('#res').innerHTML=rs.length?`<div class="list">${rs.slice(0,60).map(item).join('')}</div>`:'<p class="empty">Nada encontrado. Tente outro ingrediente.</p>'}},
cat(i){head(D.cats[i],1);V.innerHTML=`<div class="list">${D.r.filter(r=>r.cat==i).map(item).join('')}</div>`},
rec(id){const r=D.r.find(x=>x.id==id);head(r.nome,1);const ck=ls.get('ck'+id,[]);const fav=ls.get('fav',[]).includes(id);const inShop=ls.get('shopR',[]).includes(id);
 V.innerHTML=`<div class="ph c${r.cat}">${r.foto?`<img src="img/r${String(r.k).padStart(3,'0')}.webp" alt="">`:EMO[r.cat]}</div><h2 class="rt">${esc(r.nome)}</h2><div class="tags"><span class="tg">${esc(r.idade)}</span><span class="tg">⏰ ${esc(r.mao)}</span>${r.forno!=='—'?`<span class="tg">🔥 ${esc(r.forno)}</span>`:''}<span class="tg">${r.dura.includes('com')||r.dura.includes('congelado')?'🧊':'🎒'} ${esc(r.dura)}</span><span class="tg">🍽️ ${esc(r.rend)}</span></div>
 <div class="box ing"><h3>Ingredientes</h3>${r.ing.map((x,i)=>`<label><input type="checkbox" ${ck.includes(i)?'checked':''} onchange="ckI(${id},${i},this.checked)"><span>${esc(x)}</span></label>`).join('')}</div>
 <button class="btn" onclick="stepMode(${id},0)">▶ MODO PASSO A PASSO</button>
 <div class="box"><h3>Modo de preparo</h3><ol>${r.prep.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>
 <div class="tip" style="background:#FFF1C9"><b>💡 Dica da Nanna</b>${esc(r.dica)}</div><div class="tip" style="background:#E3F2E7"><b>🔄 Troca esperta</b>${esc(r.troca)}</div><div class="tip" style="background:#E4EEFA"><b>❄️ Conservação</b>${esc(r.cons)}</div>
 <button class="btn o" id="fb" onclick="tf(${id});this.textContent=ls.get('fav',[]).includes(${id})?'❤️ Nos favoritos':'🤍 Favoritar'">${fav?'❤️ Nos favoritos':'🤍 Favoritar'}</button>
 <button class="btn o" onclick="addShop(${id},this)">${inShop?'✓ Na lista de compras':'🛒 Adicionar à lista de compras'}</button>`},
week(){head('Cardápio da semana');let w=ls.get('wk',0);const DIAS=['Seg','Ter','Qua','Qui','Sex'];const nm=t=>t.r?`<a href="#" onclick="go('rec',${t.r});return false">${esc(D.r[t.r-1].nome)}</a>`:esc(t.t);
 V.innerHTML=`<div class="wsel"><button onclick="wk(-1)">‹</button><b>Semana ${w+1} de 40</b><button onclick="wk(1)">›</button></div><div class="wk"><table>${D.w[w].map((d,i)=>`<tr><td>${DIAS[i]}</td><td>🥪 ${nm({r:d.l})}<br>🍎 ${nm(d.f)}<br>🧃 ${nm(d.b)}</td></tr>`).join('')}</table></div><button class="btn" onclick="weekShop(${w})">🛒 Pôr a semana na lista de compras</button>`},
fav(){head('Favoritos');const f=ls.get('fav',[]);V.innerHTML=f.length?`<div class="list">${f.map(id=>item(D.r[id-1])).join('')}</div>`:'<p class="empty">Toque no 🤍 de uma receita para guardar aqui.</p>'},
shop(){head('Lista de compras');const it=shopItems();const ck=ls.get('shopCk',[]);
 V.innerHTML=it.length?`<div class="box sh">${it.map(x=>`<label><input type="checkbox" ${ck.includes(x)?'checked':''} onchange="sck('${esc(x).replace(/'/g,"\\'")}',this.checked)"><span>${esc(x)}</span></label>`).join('')}</div><p class="empty" style="padding:10px">Receitas na lista: ${ls.get('shopR',[]).map(id=>esc(D.r[id-1].nome)).join(', ')}</p><button class="btn o" onclick="ls.set('shopR',[]);ls.set('shopCk',[]);go('shop')">Limpar lista</button>`:'<p class="empty">Abra uma receita e toque em "Adicionar à lista de compras", ou use o botão da Semana.</p>'},
more(){head('Mais');V.innerHTML=`<h2>Conheça também</h2><div class="ups"><a class="up" href="${UP1}"><b>🎬 Aulas: Lancheira da Semana em 1 Hora</b><span>Veja a Nanna planejando, assando em lote e montando a lancheira.</span></a><a class="up" href="${UP2}"><b>🤫 Lanchinhos Secretos</b><span>20 receitas com legume escondido para o filho seletivo.</span></a></div><h2>Como instalar no celular</h2><div class="box" style="font-size:14px"><b>Android (Chrome):</b> menu ⋮ → "Adicionar à tela inicial".<br><br><b>iPhone (Safari):</b> botão compartilhar → "Adicionar à Tela de Início".</div><p class="warn">Merendinha da Nanna · Chef Nanna Azuos<br>Este material não substitui a orientação do pediatra ou nutricionista.</p>`}
};
function ckI(id,i,on){let c=ls.get('ck'+id,[]);c=on?[...c,i]:c.filter(x=>x!==i);ls.set('ck'+id,c)}
function wk(d){let w=ls.get('wk',0)+d;w=(w+40)%40;ls.set('wk',w);views.week()}
function addShop(id,el){let s=ls.get('shopR',[]);if(!s.includes(id))s.push(id);ls.set('shopR',s);if(el)el.textContent='✓ Na lista de compras'}
function weekShop(w){D.w[w].forEach(d=>{addShop(d.l);if(d.f.r)addShop(d.f.r);if(d.b.r)addShop(d.b.r)});go('shop')}
function sck(x,on){let c=ls.get('shopCk',[]);c=on?[...c,x]:c.filter(y=>y!==x);ls.set('shopCk',c)}
function shopItems(){const set=new Set();ls.get('shopR',[]).forEach(id=>D.r[id-1].ing.forEach(i=>set.add(i)));return [...set]}
let wl=null,tmr=null,left=0;
async function stepMode(id,i){const r=D.r.find(x=>x.id==id);try{if('wakeLock'in navigator&&!wl)wl=await navigator.wakeLock.request('screen')}catch(e){}
 let el=$('#step');if(!el){el=document.createElement('div');el.id='step';el.className='step';document.body.appendChild(el)}
 el.innerHTML=`<button class="x" onclick="closeStep()">✕</button><div class="sn">PASSO ${i+1} DE ${r.prep.length}</div><p>${esc(r.prep[i])}</p><div class="tm"><button onclick="tAdd(60)">+1 min</button><button onclick="tAdd(300)">+5 min</button><b id="tv">${fmt(left)}</b><button onclick="tStop()">⟲</button></div><div class="nv"><button onclick="stepMode(${id},${Math.max(0,i-1)})">‹ Anterior</button>${i<r.prep.length-1?`<button class="p" onclick="stepMode(${id},${i+1})">Próximo ›</button>`:`<button class="p" onclick="closeStep()">Pronto! ✓</button>`}</div><small style="opacity:.7;margin-top:10px;text-align:center">A tela fica acesa enquanto você cozinha</small>`}
function closeStep(){const el=$('#step');if(el)el.remove();if(wl){wl.release();wl=null}}
const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
function tAdd(s){left+=s;if(!tmr)tmr=setInterval(()=>{left=Math.max(0,left-1);const t=$('#tv');if(t)t.textContent=fmt(left);if(!left){clearInterval(tmr);tmr=null;try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}if(t)t.textContent='⏰ Pronto!'}},1000);const t=$('#tv');if(t)t.textContent=fmt(left)}
function tStop(){left=0;clearInterval(tmr);tmr=null;const t=$('#tv');if(t)t.textContent=fmt(0)}
function go(v,a,push=true){if(push)hist.push([v,a]);if(['home','week','fav','shop','more'].includes(v))setNav(v);views[v](a)}
$('#back').onclick=()=>{hist.pop();const p=hist[hist.length-1]||['home'];go(p[0],p[1],false)};
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{hist=[];go(b.dataset.t)});
function unlock(){$('#lock').hidden=true}
fetch('data.json').then(r=>r.json()).then(d=>{D=d;if(ls.get('ok',false))unlock();else{$('#lock').hidden=false;$('#enter').onclick=()=>{if($('#code').value.trim().toUpperCase()===CODE){ls.set('ok',true);unlock()}else $('#lmsg').textContent='Código incorreto. Confira a mensagem do WhatsApp.'}}go('home')});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

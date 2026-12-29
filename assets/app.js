const $=s=>document.querySelector(s),P=window.PROJECTS,sheet=$('#sheet');
const slug=p=>p.slug||p.name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const repo=p=>p.repo.startsWith('http')?p.repo:window.GITHUB+p.repo;
const TINT={about:'#9FC2FF',work:'#2F55FF',experience:'#F4F7FF',skills:'#5B7CFF',certs:'#4668E8',contact:'#C9DCFF'};

/* projects: a ring of pictures. Click one to open it. */
const N=P.length,step=360/N;let n=0,dragged=false;
const pic=p=>`assets/img/projects/${p.img}`,mod=i=>((i%N)+N)%N;
$('#detail').remove();
$('#grid').outerHTML=`<div id="gallery"><div id="stage3d"><div id="ring">${P.map((p,i)=>`<button style="--a:${i*step}deg" data-i="${i}" aria-label="Open ${p.name}"><img src="${pic(p)}" alt=""></button>`).join('')}</div></div>
<div id="turn"><button data-d="-1" aria-label="Previous project">←</button><h3 id="name" aria-live="polite"></h3><button data-d="1" aria-label="Next project">→</button></div></div><div id="view" hidden></div>`;
function turn(){$('#ring').style.setProperty('--turn',-n*step+'deg');$('#name').textContent=P[mod(n)].name;
document.querySelectorAll('#ring button').forEach(b=>b.classList.toggle('on',+b.dataset.i===mod(n)))}
function go(i){let d=mod(i-n);if(d>N/2)d-=N;n+=d;turn()}
function view(i){const v=$('#view');$('#gallery').hidden=i>=0;v.hidden=i<0;if(i<0)return;
const p=P[i],[what,why]=window.SIMPLE[p.name]||[p.desc,''];
v.innerHTML=`<a class="back" href="#work">← All projects</a><div class="split"><a class="shot" href="${pic(p)}" target="_blank" title="Open full size"><img src="${pic(p)}" alt="${p.name} screenshot"></a>
<div><h3>${p.name}</h3><p class="lead">${what}</p><p>${why}</p><small>Built with ${(p.tags||[]).join(', ')}</small><div>${p.live?`<a class="btn" href="${p.live}" target="_blank" rel="noopener">Try it ↗</a>`:''}<a class="btn ghost" href="${repo(p)}" target="_blank" rel="noopener">Code on GitHub ↗</a></div></div></div>
<div id="thumbs">${P.map((q,j)=>`<a href="#work/${slug(q)}" class="${j===i?'on':''}" title="${q.name}"><img src="${pic(q)}" alt="${q.name}"></a>`).join('')}</div>`}
$('#gallery').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||dragged){dragged=false;return}
if(b.dataset.d){n+=+b.dataset.d;turn()}else{go(+b.dataset.i);location.hash='work/'+slug(P[+b.dataset.i])}});
let x0=null;const st=$('#stage3d');
st.onpointerdown=e=>{x0=e.clientX;dragged=false};
st.onpointerup=e=>{if(x0!==null&&Math.abs(e.clientX-x0)>40){dragged=true;n+=e.clientX<x0?1:-1;turn()}x0=null};
turn();

$('#certlist').innerHTML=window.CERTS.map(([name,org,f,date,u])=>`<article><a class="paper" href="assets/img/certs/${f}.webp" target="_blank" title="Open full size"><img src="assets/img/certs/${f}.webp" alt="${name} certificate" loading="lazy"></a><h3>${name}</h3><small>${org} · ${date}</small>${u?`<a class="verify" href="${u}" target="_blank" rel="noopener">Verify ↗</a>`:''}</article>`).join('');

/* one hash = one open container */
function route(){let [a,b]=location.hash.slice(1).split('/');if(a==='projects')a='work';
const s=a&&sheet.querySelector('#'+a);
if(!s){if(sheet.open)sheet.close();return}
sheet.querySelectorAll('section').forEach(x=>x.hidden=x!==s);sheet.style.setProperty('--tint',TINT[a]);
if(!sheet.open)sheet.showModal();sheet.scrollTop=0;
const i=a==='work'?P.findIndex(p=>slug(p)===b):-1;if(i>=0)go(i);view(i)}
$('#close').onclick=()=>sheet.close();
sheet.addEventListener('close',()=>{history.replaceState(null,'',location.pathname);dispatchEvent(new Event('sheetclosed'))});
addEventListener('hashchange',route);route();

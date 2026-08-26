const header = document.querySelector('.site-header');
const scrollProgress = document.getElementById('scrollProgress');
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const toast = document.getElementById('toast');

const fmtBRL = value => new Intl.NumberFormat('pt-BR', {style:'currency',currency:'BRL',maximumFractionDigits:0}).format(Number(value)||0);
const txt=(sel,value)=>{const el=document.querySelector(sel);if(el && value!==undefined && value!==null) el.textContent=value};
const attr=(sel,name,value)=>{const el=document.querySelector(sel);if(el && value) el.setAttribute(name,value)};
const bg=(sel,value)=>{const el=document.querySelector(sel);if(el && value) el.style.backgroundImage=`url("${value}")`};
const heading=(sel,main,highlight)=>{const el=document.querySelector(sel);if(!el)return;el.textContent='';el.append(document.createTextNode(main||''));if(highlight){el.append(document.createTextNode(' '));const s=document.createElement('span');s.textContent=highlight;el.append(s)}};

async function loadSiteContent(){
  try{
    const res=await fetch('content/site.json',{cache:'no-store'});
    if(!res.ok) throw new Error('content unavailable');
    const c=await res.json();
    applyContent(c);
  }catch(err){
    console.info('Conteúdo estático mantido. Em acesso file://, o navegador pode bloquear content/site.json.');
  }
}

function applyContent(c){
  if(!c) return;
  const g=c.general||{};
  if(g.site_title) document.title=g.site_title;
  attr('.brand img','src',g.logo); attr('.hero-logo','src',g.logo); attr('.closing img','src',g.logo);
  const goal=Number(g.goal)||15000, stretchGoal=Number(g.stretch_goal)||20000, raised=Number(g.raised)||0, supporters=Number(g.supporters)||0;
  document.querySelectorAll('[data-goal]').forEach(el=>el.textContent=new Intl.NumberFormat('pt-BR').format(goal));
  document.querySelectorAll('[data-stretch-goal]').forEach(el=>el.textContent=new Intl.NumberFormat('pt-BR').format(stretchGoal));
  txt('.hero-proof div:first-child strong',fmtBRL(goal).replace('R$ ','R$ '));
  txt('.mobile-support strong',fmtBRL(goal).replace('R$ ','R$ '));
  const pct=goal>0?Math.max(0,Math.min(100,(raised/goal)*100)):0;
  const bar=document.getElementById('campaignProgress'); if(bar) bar.style.width=`${pct}%`;
  txt('.progress-meta span', raised>0 ? `${fmtBRL(raised)} arrecadados • ${supporters} apoiadores` : (g.campaign_status||'Campanha em preparação'));
  txt('.progress-meta strong',`Meta: ${fmtBRL(goal)}`);
  txt('.campaign-progress small', raised>0 ? `${Math.round(pct)}% da meta financiada. Obrigado a cada pessoa que já faz parte desta história.` : 'O valor arrecadado e o número de apoiadores serão exibidos aqui quando a campanha for lançada.');
  document.querySelectorAll('.placeholder-link, .funding-main .btn, .mobile-support a').forEach(link=>{
    if(g.campaign_url){link.href=g.campaign_url;link.classList.remove('placeholder-link');link.target='_blank';link.rel='noopener'}
  });

  const h=c.hero||{}; bg('.hero-media',h.background); txt('.eyebrow',h.eyebrow); heading('#heroTitle',h.headline,h.headline_highlight); txt('.hero> .hero-content > p',h.description); txt('.hero-proof div:nth-child(2) strong',h.metric2_value); txt('.hero-proof div:nth-child(2) span',h.metric2_label); txt('.hero-proof div:nth-child(3) strong',h.metric3_value); txt('.hero-proof div:nth-child(3) span',h.metric3_label);

  const t=c.teaser||{}; attr('#campaignVideo','poster',t.poster); const cover=document.querySelector('.video-cover'); if(cover&&t.poster) cover.style.backgroundImage=`linear-gradient(rgba(5,8,6,.42),rgba(5,8,6,.86)),url("${t.poster}")`; txt('#teaser .overline',t.overline); heading('#teaserTitle',t.headline,t.headline_highlight); txt('#teaser .section-head>p',t.intro); txt('.teaser-after p',t.after); if(t.video_url){const v=document.getElementById('campaignVideo');const panel=document.getElementById('videoUploadPanel');v.src=t.video_url;panel?.classList.add('hidden');v.load();}

  const w=c.why||{}; bg('.memory-image',w.background); heading('#whyTitle',w.headline,w.headline_highlight); txt('.memory-copy .big-copy',w.big); const wp=document.querySelectorAll('.memory-copy>p:not(.big-copy)'); if(wp[0]) wp[0].textContent=w.p1||''; if(wp[1]) wp[1].textContent=w.p2||''; txt('.memory-copy blockquote',w.quote);

  const si=c.stories_info||{}; txt('.stories-overline',si.overline); heading('#storiesTitle',si.headline,si.headline_highlight); txt('.stories-intro',si.intro); txt('.story-disclaimer p',si.disclaimer); txt('.stories-note',si.note);

  (c.stories||[]).slice(0,3).forEach((s,i)=>{const card=document.querySelectorAll('.story-card')[i]; if(!card)return; card.style.setProperty('--story-image',`url("${s.image}")`); card.classList.add('cms-story-image'); const body=card.querySelector('.story-body'); if(body){txtIn(body,'span',s.person);txtIn(body,'h3',s.title);txtIn(body,'p',s.description)}});

  const f=c.fidelity||{}; heading('#fidelityTitle',f.headline,f.headline_highlight); txt('.fidelity .section-head>p',f.intro); const hp=document.querySelector('.historical-placeholder'); if(hp&&f.historical_image) hp.style.backgroundImage=`linear-gradient(rgba(9,12,9,.45),rgba(9,12,9,.78)),url("${f.historical_image}")`; txt('.compare-card.historical figcaption',f.historical_caption); attr('.compare-card:not(.historical) img','src',f.reconstruction_image); txt('.compare-card:not(.historical) figcaption',f.reconstruction_caption);

  const p=c.process||{}; heading('#processTitle',p.headline,p.headline_highlight); txt('#processo .section-head>p',p.intro); attr('.process-showcase img','src',p.image); txt('.process-showcase span',p.callout); txt('.process-showcase h3',p.callout_text); txt('.hybrid-production h3',p.hybrid_title); txt('.hybrid-production p',p.hybrid_text);

  const pr=c.proof||{}; heading('#proofTitle',pr.headline,pr.headline_highlight); txt('.proof .section-head>p',pr.intro); (pr.gallery||[]).slice(0,3).forEach((it,i)=>{const fig=document.querySelectorAll('.proof-gallery figure')[i];if(!fig)return;attrIn(fig,'img','src',it.image);txtIn(fig,'figcaption',it.caption)}); const cta=document.querySelector('.proof-cta p'); if(cta) cta.textContent=pr.cta||'';

  const team=c.team||{}; heading('#teamTitle',team.headline,team.headline_highlight); txt('.team-copy>p:last-child',team.intro); txt('.profile-info>span',team.role); txt('.profile-info h3',team.name); txt('.profile-info p',team.bio); const photo=document.querySelector('.profile-photo'); if(photo&&team.photo){photo.style.backgroundImage=`linear-gradient(rgba(8,12,9,.05),rgba(8,12,9,.2)),url("${team.photo}")`;photo.style.backgroundSize='cover';photo.style.backgroundPosition='center';photo.querySelectorAll('span,small').forEach(x=>x.style.display='none')}; const tags=document.querySelector('.profile-tags'); if(tags&&team.tags){tags.innerHTML='';team.tags.split(',').map(x=>x.trim()).filter(Boolean).forEach(v=>{const s=document.createElement('span');s.textContent=v;tags.append(s)})}; const social=document.querySelector('.profile-info .text-link'); if(social&&team.instagram_url){social.href=team.instagram_url;social.target='_blank';social.rel='noopener';social.classList.remove('placeholder-link')}

  const fu=c.funding||{}; txt('.funding-lead',fu.lead); txt('.budget-card>p',fu.budget_intro); if(fu.stretch_goal) document.querySelectorAll('[data-stretch-goal]').forEach(el=>el.textContent=new Intl.NumberFormat('pt-BR').format(Number(fu.stretch_goal))); txt('.stretch-goal-top>span',fu.stretch_title); txt('.stretch-goal-text',fu.stretch_text); txt('.stretch-goal-use',fu.stretch_use); const budget=fu.budget||[]; const budgetList=document.querySelector('.budget-list'); if(budgetList&&budget.length){budgetList.innerHTML='';budget.forEach(it=>{const d=document.createElement('div');d.innerHTML=`<span><b></b><small></small></span><i></i>`;d.querySelector('b').textContent=it.label||'';d.querySelector('small').textContent=`${Number(it.percent)||0}%`;d.querySelector('i').style.setProperty('--w',`${Number(it.percent)||0}%`);budgetList.append(d)})}

  const rewards=c.rewards||[]; document.querySelectorAll('.reward-card').forEach((card,i)=>{const r=rewards[i];if(!r)return;txtIn(card,'span',r.value);txtIn(card,'h3',r.name);txtIn(card,'p',r.description)});

  const fs=c.first_step||{}; bg('.first-step-bg',fs.background); heading('#firstStepTitle',fs.headline,fs.headline_highlight); const fps=document.querySelectorAll('.first-step-copy>p'); if(fps[0]) fps[0].textContent=fs.p1||''; if(fps[1]) fps[1].textContent=fs.p2||'';
  const cl=c.closing||{}; txt('.closing>p',cl.line); heading('.closing h2',cl.headline,cl.headline_highlight);
}
function txtIn(root,sel,value){const el=root?.querySelector(sel);if(el&&value!==undefined)el.textContent=value}
function attrIn(root,sel,name,value){const el=root?.querySelector(sel);if(el&&value)el.setAttribute(name,value)}

function onScroll(){
  const y=window.scrollY;
  header?.classList.toggle('scrolled',y>24);
  const max=document.documentElement.scrollHeight-window.innerHeight;
  if(scrollProgress) scrollProgress.style.width=`${max>0?Math.min(100,(y/max)*100):0}%`;
  const heroMedia=document.querySelector('.hero-media');
  if(heroMedia&&window.innerWidth>780) heroMedia.style.transform=`scale(1.04) translateY(${Math.min(y*.045,28)}px)`;
}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
menuToggle?.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open))});
mainNav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false')}));

const revealEls=[...document.querySelectorAll('.reveal')];
const revealModes=['up','left','right','scale'];
revealEls.forEach((el,i)=>{
  if(!el.dataset.reveal) el.dataset.reveal=revealModes[i%revealModes.length];
  const group=el.closest('.story-grid,.reward-grid,.compare-grid,.proof-gallery,.pipeline');
  if(group){const siblings=[...group.querySelectorAll(':scope > .reveal')];const idx=Math.max(0,siblings.indexOf(el));el.style.setProperty('--reveal-delay',`${Math.min(idx*90,360)}ms`)}
});
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.1,rootMargin:'0px 0px -6% 0px'});
revealEls.forEach(el=>observer.observe(el));

const videoInput=document.getElementById('videoInput'), video=document.getElementById('campaignVideo'), panel=document.getElementById('videoUploadPanel'), zone=document.getElementById('videoDropZone'), chooseVideoButton=document.getElementById('chooseVideoButton');
let currentVideoUrl=null;
function loadVideo(file){if(!file||!file.type?.startsWith('video/')){showToast('Selecione um arquivo de vídeo válido.');return}if(currentVideoUrl)URL.revokeObjectURL(currentVideoUrl);currentVideoUrl=URL.createObjectURL(file);video.src=currentVideoUrl;panel.classList.add('hidden');video.load();video.play().catch(()=>{});showToast('Vídeo carregado para prévia. Para publicar, use o painel /admin.')}
videoInput?.addEventListener('change',e=>loadVideo(e.target.files?.[0]));chooseVideoButton?.addEventListener('click',()=>videoInput?.click());
['dragenter','dragover'].forEach(ev=>zone?.addEventListener(ev,e=>{e.preventDefault();panel.classList.add('dragging')}));['dragleave','drop'].forEach(ev=>zone?.addEventListener(ev,e=>{e.preventDefault();panel.classList.remove('dragging')}));zone?.addEventListener('drop',e=>loadVideo(e.dataTransfer?.files?.[0]));
function showToast(message){if(!toast)return;toast.textContent=message;toast.classList.add('show');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove('show'),3400)}
document.addEventListener('click',e=>{const link=e.target.closest('.placeholder-link');if(link){e.preventDefault();showToast('Este link ainda não foi configurado no painel de edição.')}});


// V4 — tactile buttons, desktop-only magnetic motion and card tilt.
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.btn,.mobile-support a').forEach(el=>{
  el.addEventListener('pointerdown',e=>{
    const r=el.getBoundingClientRect(), dot=document.createElement('span');
    dot.className='ripple'; dot.style.left=`${e.clientX-r.left}px`; dot.style.top=`${e.clientY-r.top}px`;
    dot.style.width=dot.style.height=`${Math.max(r.width,r.height)*.42}px`; el.append(dot); setTimeout(()=>dot.remove(),700);
  });
});
if(!reducedMotion && window.matchMedia('(hover:hover) and (pointer:fine)').matches){
  document.querySelectorAll('.btn').forEach(btn=>{
    btn.addEventListener('pointermove',e=>{const r=btn.getBoundingClientRect();const x=(e.clientX-r.left-r.width/2)*.08,y=(e.clientY-r.top-r.height/2)*.12;btn.style.transform=`translate3d(${x}px,${y}px,0) translateY(-2px)`});
    btn.addEventListener('pointerleave',()=>btn.style.transform='');
  });
  document.querySelectorAll('.story-card,.reward-card,.compare-card,.process-showcase,.proof-gallery figure,.profile-card,.hybrid-production').forEach(card=>{
    card.classList.add('tilt-card');
    card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();const rx=((e.clientY-r.top)/r.height-.5)*-3.5,ry=((e.clientX-r.left)/r.width-.5)*4.5;card.style.transform=`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`});
    card.addEventListener('pointerleave',()=>card.style.transform='');
  });
}

loadSiteContent();

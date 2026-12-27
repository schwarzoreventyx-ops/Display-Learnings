(function(){
const S=window.STORIES,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const shape={'bamboo-kit':'big','bhaag-ke':'side','white-tshirt':'side','galat-size':'half','bread-yeast':'half','nale-ba':'big','raft':'side','one-job':'side'};
const pic=s=>`i/${s.id}.jpg`;
const file=(s,n)=>s.id+(n?'-'+(n+1):'');
const ad=s=>s.brand!=='Made free'&&s.brand!=='Cutting room';
const heads=s=>s.heads||{'Made free':['The idea','How it was built','What we learned'],'Cutting room':['What we wanted','What went wrong','What we learned']}[s.brand]||['The problem','Our answer','What we learned'];

$('#grid').innerHTML=S.map(s=>`<a class="tile ${s.wide?'wide':shape[s.id]||''}" data-b="${s.brand}" href="#/${s.id}">
<img src="${pic(s)}" alt="" loading="lazy"><div class="paper"><h2>${s.title}</h2><p>${s.card}</p><small>${s.brand}</small></div></a>`).join('');

const rules=[
['breakfast','Slow her down','Stay under 2.3 words a second. Our first reel packed in 14 words in 3.4 seconds and felt rushed.'],
['bhaag-ke','Someone has to ask','A question, a problem, a pay-off. Without those three it’s only a nice clip.'],
['adalat','Give the product a reason to walk in','In our court film the tube is evidence, so nobody minds seeing it.'],
['pakora','Test six seconds first','Pay for the opening shot alone. Make the rest only if it stops you.'],
['pehle-chai','Record the feeling first','Make the most emotional line, then use that voice for every other shot.'],
['white-tshirt','Spell English in Hindi','ऑफिस, not “office”. It keeps the accent Indian.'],
['bread-yeast','Trust the sound, not the script','Set captions to the recorded voice. The AI never keeps to your timing.'],
['knocker','End where you began','Finish on “because…” and let the first line answer it. The video loops by itself.'],
['nale-ba','One twist is enough','Set one rule, break it once, and end on a question people want to answer.'],
['double-label','Zoom in on the small print','The AI prints labels twice and drops letters. Check the pack before anything else.'],
['helmet','Follow every object','If a helmet comes off, it stays off. Check each thing from scene to scene.'],
['last-ember-2','Every move needs a why','Pretty shots don’t hide a story that makes no sense.']];
$('#rules').innerHTML=rules.map(([id,t,d])=>`<a class="rule" href="#/${id}"><img src="i/${id}.jpg" alt="" loading="lazy"><div><b>${t}</b><span>${d}</span></div></a>`).join('');

$('#track').innerHTML=S.map(s=>`<article class="slide ${s.wide?'wide':''}" id="s-${s.id}" aria-label="${s.title}">
<div class="film"><video preload="none" playsinline poster="${pic(s)}" src="v/${s.id}.mp4"></video>
<button class="play" type="button" aria-label="Play ${s.title}"><span><svg viewBox="0 0 16 18" aria-hidden="true"><path d="M0 0l16 9-16 9z"/></svg>Play</span></button></div>
<div class="story"><h2>${s.title}</h2><p class="meta"><b>${s.brand}</b>&ensp;${s.facts.join(', ')}</p>
${s.versions?`<div class="vers" role="group" aria-label="Versions">${s.versions.map((t,n)=>`<button type="button" data-n="${n}" aria-pressed="${!n}">${t}</button>`).join('')}</div>`:''}
<div class="cols"><div><h3>${heads(s)[0]}</h3><p>${s.problem}</p></div><div><h3>${heads(s)[1]}</h3><p>${s.answer}</p></div><div><h3>${heads(s)[2]}</h3><p>${s.learned}</p></div></div>
${s.source?`<p class="source"><b>Sources</b> ${s.source.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}</p>`:''}${s.check?`<p class="check">${ad(s)?'Still a draft. ':''}${s.check}</p>`:''}</div></article>`).join('');

const track=$('#track'),slides=$$('.slide'),wall=$$('.wall video');
let at=-1,homeY=0,heard=false,wallOn=!calm;

function setWall(){const go=wallOn&&$('#deck').hidden;wall.forEach(v=>go?v.play().catch(()=>{}):v.pause());$('.still').textContent=wallOn?'Pause':'Play';$('.still').setAttribute('aria-pressed',String(!wallOn))}
$('.still').onclick=()=>{wallOn=!wallOn;setWall()};

function start(i){const v=slides[i].querySelector('video');v.play().then(()=>{heard=true}).catch(()=>{})}
slides.forEach((el,i)=>{const v=el.querySelector('video'),b=el.querySelector('.play');
 b.onclick=()=>{start(i);v.focus()};
 el.querySelectorAll('.vers button').forEach(c=>c.onclick=()=>{const f=file(S[i],+c.dataset.n);
  el.querySelectorAll('.vers button').forEach(x=>x.setAttribute('aria-pressed',String(x===c)));
  v.poster=`i/${f}.jpg`;v.src=`v/${f}.mp4`;start(i)});
 v.onplay=()=>{b.hidden=true;v.controls=true};
 v.onended=()=>{v.controls=false;v.load();b.hidden=false};
 v.onerror=()=>{b.hidden=false;b.querySelector('span').textContent='This video didn’t load. Tap to try again'};
});
function settle(i){if(i===at)return;
 if(slides[at])slides[at].querySelector('video').pause();
 at=i;const p=S[i-1],n=S[i+1];
 $('#count').textContent=`${i+1} of ${S.length}`;
 $('#prev').disabled=!p;$('#next').disabled=!n;
 $('#prev span').textContent=p?p.title:'';$('#next span').textContent=n?n.title:'';
 $('#prev').setAttribute('aria-label',p?'Previous: '+p.title:'No earlier video');
 $('#next').setAttribute('aria-label',n?'Next: '+n.title:'No more videos');
 slides.forEach((el,k)=>el.inert=k!==i);
 document.title=S[i].title+' | Rough Cut';
 history.replaceState(null,'','#/'+S[i].id);
 if(heard)start(i);
}
const go=(i,smooth)=>{if(i<0||i>=S.length)return;track.scrollTo({left:i*track.clientWidth,behavior:smooth&&!calm?'smooth':'instant'});if(!smooth||calm)settle(i)};
let t;track.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>settle(Math.round(track.scrollLeft/track.clientWidth)),110)});
addEventListener('resize',()=>{if(!$('#deck').hidden)track.scrollTo({left:at*track.clientWidth,behavior:'instant'})});
$('#prev').onclick=()=>go(at-1,true);$('#next').onclick=()=>go(at+1,true);
addEventListener('keydown',e=>{if($('#deck').hidden||e.target.tagName==='VIDEO'&&e.key!=='Escape')return;
 if(e.key==='ArrowRight')go(at+1,true),e.preventDefault();
 if(e.key==='ArrowLeft')go(at-1,true),e.preventDefault();
 if(e.key==='Escape')location.hash='#/'});

function filter(f){$$('.bar button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.f===f)));
 $$('.tile').forEach(a=>{a.hidden=f!=='All'&&a.dataset.b!==f});
 S.forEach((s,i)=>{const a=$$('.tile')[i];a.className='tile '+(s.wide?'wide':f==='All'?shape[s.id]||'':ad(s)?'half':'')})}
$$('.bar button').forEach(b=>b.onclick=()=>{filter(b.dataset.f);const y=$('#grid').getBoundingClientRect().top+scrollY-90;scrollTo({top:y,behavior:calm?'instant':'smooth'})});

function route(){const h=location.hash.replace(/^#\/?/,''),i=S.findIndex(s=>s.id===h),deck=$('#deck'),home=$('#home');
 if(i>=0){if(deck.hidden){homeY=scrollY;deck.hidden=false;home.inert=true;document.body.style.overflow='hidden'}
  at=at===i?-1:at;go(i);track.focus({preventScroll:true});setWall();return}
 if(!deck.hidden){slides[at]&&slides[at].querySelector('video').pause();deck.hidden=true;home.inert=false;document.body.style.overflow='';at=-1;scrollTo({top:homeY,behavior:'instant'})}
 else if(h===''&&location.hash)scrollTo({top:0,behavior:calm?'instant':'smooth'});
 document.title='Rough Cut: our AI videos and what they taught us';
 if(h==='learned')$('#learned').scrollIntoView({behavior:calm?'instant':'smooth'});
 setWall()}
addEventListener('hashchange',route);route();
})();

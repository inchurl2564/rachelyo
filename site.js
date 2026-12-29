{
// id, width/height, deep ground, wall colours, groups, description. Swap the descriptions for real titles.
const W = [
 ['08',.821,'#483a73',['#514181','#b3b2d6','#1d1839'],'abstract','Violet light on black, with a pale printed column'],
 ['12',1.2632,'#632e7f',['#a87eba','#6b3289','#2c0d44'],'abstract','Violet currents folding into each other'],
 ['04',.7755,'#911b51',['#a8a1cb','#981d55','#5358a3','#231f60'],'abstract','Magenta and indigo in motion'],
 ['03',1,'#9b1117',['#252644','#c4161d','#995371','#5d1518'],'figures','Half a face in red and blue-black'],
 ['22',1.2729,'#901d20',['#1f626e','#c8a651','#a56434','#991f22'],'water','A red sun setting into a patterned sea'],
 ['14',1,'#9d0f0f',['#406d34','#c61414','#e1b96f','#a37544'],'figures','A cheetah among red poppies','72%'],
 ['13',1,'#942313',['#d8bd8a','#b92c18','#a26b3b','#6e2b18'],'figures','A face with a butterfly wing and red flowers','68%'],
 ['16',2.4828,'#a00d0d',['#d7b243','#f41413','#e76b3d','#9f110e'],'figures','One eye in red, yellow and black','27%'],
 ['19',1.2681,'#93211a',['#2a4970','#b5a034','#a4251d','#502327'],'land','A blue river through burning hills'],
 ['15',.658,'#7a3e1e',['#1e153b','#db9a64','#b55c2d','#6d382e'],'figures','A chestnut horse with red flowers in its mane'],
 ['07',1.2743,'#5c4c3c',['#bdae9a','#9c8369','#6c4f3a','#372319'],'figures','Seven workers, painted in sepia'],
 ['21',1,'#72420c',['#493427','#eda85b','#875633'],'water','Last light on dark water'],
 ['09',1,'#5f4a29',['#bd9c68','#86725a','#4e453d'],'water','Gold ridges under a gold moon'],
 ['18',.7616,'#644b1b',['#3f2417','#cda046','#815129'],'figures','A gold garden with a face at its edge'],
 ['11',1,'#5c4e0e',['#d61d0a','#ddbc25','#da7622','#e8e583'],'abstract','Red and yellow, with faces hidden inside'],
 ['02',.4975,'#125854',['#d6a458','#438463','#84c4b3','#2fd3c9'],'water land','A waterfall against a gold sky'],
 ['05',1,'#0e5756',['#1c4e4a','#1a9c9a','#579665','#9eca80'],'water','Trees and light reflected in water'],
 ['23',.7723,'#1e564a',['#9edbd0','#389e88','#4bcfbe','#0c463c'],'water','Green water, from bright to deep'],
 ['20',1,'#165958',['#727e44','#2cacaa','#2c7969','#98b386'],'water figures','A mermaid off a steep coast','60%'],
 ['10',.4252,'#14585c',['#742f2a','#27acb3','#1a656f','#84bbc0'],'water land','A waterfall under a red moon'],
 ['01',.75,'#07575e',['#dbbcaf','#619690','#076972'],'water','Pink light on a teal sea'],
 ['17',1,'#2f555f',['#a6bbc5','#3e707d','#13394b','#e8e6e6'],'water','White water in a storm'],
 ['06',1.3171,'#14566a',['#afdcc7','#218aab','#14477f','#10132f'],'water','A wave curling over a pale sky','62%']
].map(([id,r,c,s,g,t,x='50%'])=>({id,r,c,s,g,t,x}));
const $ = i => document.getElementById(i), by = i => W.find(w=>w.id===i);

// Hero curtain. The pointer's position along the full width picks the slice, so the open one is always under it.
const cur = $('curtain'), small = matchMedia('(max-width:760px)');
let set = [];
const open = w => {
  for (const b of cur.children) b.classList.toggle('on', b.dataset.id===w.id);
  document.querySelector('.hero').style.setProperty('--g', w.c); $('cap').textContent = w.t + '.';
};
const hang = () => {
  set = small.matches ? ['12','03','22','14','13','19','15','11','05','20','01','06'].map(by) : W;
  cur.innerHTML = set.map(w=>`<button type="button" data-id="${w.id}" style="--r:${w.r};--x:${w.x}" aria-label="Enlarge: ${w.t}"><img src="art/${w.id}-s.jpg" alt="" draggable="false"></button>`).join('');
  open(by('14'));
};
const at = e => { const b = cur.getBoundingClientRect(); return set[Math.max(0,Math.min(set.length-1,Math.floor((e.clientX-b.left)/b.width*set.length)))]; };
cur.addEventListener('pointermove', e=>open(at(e)));
cur.addEventListener('focusin', e=>{ if (e.target.matches(':focus-visible')) open(by(e.target.dataset.id)); });
let was;
cur.addEventListener('pointerdown', e=>{ was = cur.querySelector('.on')?.dataset.id; if (e.pointerType!=='mouse') open(at(e)); });
cur.addEventListener('click', e=>{
  const w = e.detail ? at(e) : by(e.target.closest('button').dataset.id);
  if (e.detail && e.pointerType==='touch' && was!==w.id) return; // first tap opens the slice, second enlarges
  show(w, W);
});
hang(); small.addEventListener('change', hang);

// Gallery
const F = [['all','All'],['water','Water'],['figures','Faces and creatures'],['land','Land'],['abstract','Abstract']];
let list = W;
const G = ['14','06','13','22','10','20','12','15','11','17','19','18','23','03','09','16','04','05','02','07','01','21','08'].map(by);
const fill = f => {
  list = G.filter(w=>f==='all'||w.g.includes(f));
  $('rows').innerHTML = list.map(w=>`<button type="button" data-id="${w.id}" style="--r:${w.r};--c:${w.c}" aria-label="Enlarge: ${w.t}"><img src="art/${w.id}-s.jpg" alt="${w.t}" loading="lazy"></button>`).join('');
  for (const b of $('filters').children) b.setAttribute('aria-pressed', b.dataset.f===f);
};
$('filters').innerHTML = F.map(([k,n])=>`<button type="button" data-f="${k}">${n}</button>`).join('');
$('filters').onclick = e => { const b = e.target.closest('button'); if (b) fill(b.dataset.f); };
$('rows').onclick = e => { const b = e.target.closest('button'); if (b) show(by(b.dataset.id), list); };
fill('all');

// Enlarged view
let now, run = W;
const box = $('box');
const show = (w, l) => {
  now = w; run = l; $('big').src = `art/${w.id}.jpg`; $('big').alt = w.t; $('bigcap').textContent = w.t;
  box.style.setProperty('--c', w.c); if (!box.open) box.showModal();
};
const step = d => show(run[(run.indexOf(now)+d+run.length)%run.length], run);
$('prev').onclick = () => step(-1); $('next').onclick = () => step(1); $('shut').onclick = () => box.close();
box.addEventListener('keydown', e=>{ if (e.key==='ArrowLeft') step(-1); if (e.key==='ArrowRight') step(1); });
const about = $('f-about');
$('ask').onclick = () => {
  const t = 'The painting: ' + now.t;
  if (![...about.options].some(o=>o.value===t)) about.add(new Option(t, t));
  about.value = t; box.close(); $('contact').scrollIntoView(); $('f-name').focus({preventScroll:true});
};

// Lens
const lens = $('lens'), glass = $('glass'), Z = 2.6;
let px = .665, py = .465;
const focus = (x, y, go) => {
  px = x; py = y; const b = lens.getBoundingClientRect(), g = glass.clientWidth;
  glass.classList.toggle('go', !!go); glass.style.left = x*100+'%'; glass.style.top = y*100+'%';
  glass.style.backgroundSize = b.width*Z+'px';
  glass.style.backgroundPosition = `${g/2-x*b.width*Z}px ${g/2-y*b.height*Z}px`;
};
const drag = e => { const b = lens.getBoundingClientRect(); focus((e.clientX-b.left)/b.width, (e.clientY-b.top)/b.height); };
lens.addEventListener('pointermove', drag); lens.addEventListener('pointerdown', drag);
const lensSize = new ResizeObserver(()=>focus(px,py)); lensSize.observe(lens);
const S = [['The watching eyes',.665,.465],['A profile',.73,.59],['One eye, top left',.12,.1]];
$('finds').innerHTML = S.map((s,i)=>`<button type="button" data-i="${i}">${s[0]}</button>`).join('');
$('finds').onclick = e => { const b = e.target.closest('button'); if (b) focus(S[b.dataset.i][1], S[b.dataset.i][2], true); };

// Room
let hung = by('20');
const paint = s => {
  $('room').style.setProperty('--w', s);
  for (const b of $('walls').children) b.setAttribute('aria-pressed', b.dataset.s===s);
  const o = hung.s.filter(x=>x!==s); $('pillow').setAttribute('fill', o[0]); $('pillow2').setAttribute('fill', o[1]||o[0]);
};
const put = w => {
  hung = w; $('hung').src = `art/${w.id}.jpg`; $('hung').alt = w.t + ', hung above a sofa';
  $('walls').innerHTML = [...w.s,'#f4f1ea'].map((s,i)=>`<button type="button" data-s="${s}" style="--s:${s}" aria-label="Wall color ${i+1}"></button>`).join('');
  for (const b of $('picks').children) b.setAttribute('aria-pressed', b.dataset.id===w.id);
  paint(w.s[0]);
};
$('picks').innerHTML = G.map(w=>`<button type="button" data-id="${w.id}" aria-label="${w.t}"><img src="art/${w.id}-s.jpg" alt="" loading="lazy" style="aspect-ratio:${w.r}"></button>`).join('');
$('picks').onclick = e => { const b = e.target.closest('button'); if (b) put(by(b.dataset.id)); };
$('walls').onclick = e => { const b = e.target.closest('button'); if (b) paint(b.dataset.s); };
put(hung);

// Contact
const M = 'rachelyoart@gmail.com';
const copy = async (t, b) => { const n = b.textContent; try { await navigator.clipboard.writeText(t); b.textContent = 'Copied'; } catch { b.textContent = 'Copy failed'; } setTimeout(()=>b.textContent=n, 1800); };
$('copymail').onclick = e => copy(M, e.currentTarget);
const text = () => `About: ${about.value}\n\n${$('f-msg').value}\n\n${$('f-name').value}`;
$('form').addEventListener('submit', e=>{
  e.preventDefault();
  $('note').textContent = `If your email app didn't open, copy the message and send it to ${M}.`; $('copymsg').hidden = false;
  const a = document.createElement('a'); a.href = `mailto:${M}?subject=${encodeURIComponent('Hello from '+$('f-name').value)}&body=${encodeURIComponent(text())}`; a.click();
});
$('copymsg').onclick = e => copy(text(), e.currentTarget);
$('yr').textContent = new Date().getFullYear();
}

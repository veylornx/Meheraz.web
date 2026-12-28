import gsap from 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/index.js';
import ScrollTrigger from 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/ScrollTrigger.js';
const handle = 'chistyeee';
// Empty links are hidden.
const socials = { Facebook:'https://www.facebook.com/chistyeee', Instagram:'https://www.instagram.com/chistyeee', TikTok:'https://www.tiktok.com/@chistyeee', YouTube:'https://www.youtube.com/@chistyeee', Telegram:'https://t.me/chistyeee', GitHub:'https://github.com/chistyeee', X:'https://x.com/chistyeee', Pinterest:'https://www.pinterest.com/chistyeee' };
const sections = [
 {id:'top', title:'Meheraz Islam', text:'Developer, website designer and event organiser from Chattogram, Bangladesh.', cta:true},
 {id:'about', nav:'About', title:'Al Zaberian', text:'I’m interested in technology, entrepreneurship, creativity, online business and community.', now:[['Studying','Science group at Al-Zaber Institute'],['Building','Websites, bots and digital platforms'],['Creating','Art, music and singing'],['Community','Event organising and social services'],['Learning','Japanese']]},
 {id:'skills', nav:'Skills', title:'What I do', groups:{'Build':['Website development','Website deployment','API integration','Database management'],'Automate':['Telegram bots','Discord bots','Instagram group chat bots'],'Run':['Online business','Digital platforms','Facebook platforms','Online communities'],'Organise':['Event organisation','Social services']}},
 {id:'projects', nav:'Work', title:'Selected work', cards:[
  {name:'Travel Agency Website', cat:'Web', type:'Website', tags:['Supabase'], url:'https://travelwaybd.onrender.com/'},
  {name:'MongoDB API', cat:'API', type:'API and database integration', tags:['MongoDB']},
  {name:'Aphelion Bot', cat:'Bot', type:'Facebook bot', tags:['Facebook']},
  {name:'24 Clothes', cat:'Web', type:'Online clothing project', tags:[]}]},
 {id:'interests', nav:'Interests', title:'Beyond code', list:['Music and singing','Art','Digital innovation','Event management','Social activities','Community management']},
 {id:'tools', nav:'Tools', title:'My toolkit', groups:{'Data':['MongoDB','Supabase','Firebase'],'Code and ship':['Node.js','GitHub','Vercel','Visual Studio Code'],'Web setup':['Google Search Console','Domains and hosting','Backend configuration'],'Systems':['Windows 11','Wi-Fi router setup']}},
 {id:'languages', nav:'Languages', title:'I speak', list:['Bangla, native','Urdu, good','English, basic','Japanese, currently learning']},
 {id:'contact', nav:'Contact', title:'Contact With Me', contact:true},
 {id:'outro', nav:'Finale', title:'Until next time', text:'Meheraz Islam, Chattogram', cta:'top'}
];

gsap.registerPlugin(ScrollTrigger);
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const map = (a, f) => (a || []).map(f).join('');
const out = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
const links = Object.entries(socials).filter(([, v]) => v);
const projects = sections.find(s => s.cards).cards;

const icons = { Facebook:'facebook-f', Instagram:'instagram', TikTok:'tiktok', YouTube:'youtube', Telegram:'telegram', GitHub:'github', X:'x-twitter', Pinterest:'pinterest-p' };
sections.forEach((s, i) => {
  const el = document.createElement('section'), h = i ? 'h2' : 'h1';
  el.id = s.id;
  el.innerHTML = `<${h}${i ? '' : ' class="sr"'}>${map(s.title.split(' '), w => `<span class="w"><span>${w}</span></span> `)}</${h}>`
    + (s.id === 'top' ? `<div class="hero-profile"><div class="hero-copy"><p class="eyebrow">PERSONAL PORTFOLIO · CHATTOGRAM, BANGLADESH</p><p class="hero-name">Meheraz<br><span>Islam.</span></p><p class="lead">${s.text}</p><div class="hero-tags"><span>Web & Digital</span><span>Creative Projects</span><span>Community</span></div></div><figure class="profile-frame"><img src="/assets/meheraz-profile.webp" alt="Portrait of Meheraz Islam" fetchpriority="high"><figcaption><span>MEHERAZ ISLAM</span><span>01 / PROFILE</span></figcaption></figure></div>` : (s.text ? `<p class="lead">${s.text}</p>` : ''))
    + (s.now ? `<ol class="line">${map(s.now, ([a, b]) => `<li><b>${a}</b> ${b}</li>`)}</ol>` : '')
    + (s.groups ? `<div class="grid">${map(Object.entries(s.groups), ([k, v]) => `<article><h3>${k}</h3><ul class="chips">${map(v, x => `<li>${x}</li>`)}</ul></article>`)}</div>` : '')
    + (s.list ? `<ul>${map(s.list, x => `<li>${x}</li>`)}</ul>` : '')
    + (s.cards ? `<div class="filters" role="group" aria-label="Filter projects">${map(['All', ...new Set(s.cards.map(c => c.cat))], f => `<button type="button" data-filter="${f}" aria-pressed="${f === 'All'}">${f}</button>`)}</div><div class="cards">${map(s.cards, (c, n) => `<article data-cat="${c.cat}"><div class="art" aria-hidden="true">${c.name}</div><h3>${c.name}</h3><p>${c.type}</p><button type="button" data-open="${n}">Details<span class="sr"> about ${c.name}</span></button></article>`)}</div>` : '')
    + (s.contact ? `<div class="hub">${map(links, ([k, v]) => `<a class="icon-btn" href="${v}" target="_blank" rel="noopener" aria-label="${k}" title="${k}"><i class="fa-brands fa-${icons[k]}" aria-hidden="true"></i></a>`)}</div>` : '')
    + (s.cta === true ? '<div class="cta"><a href="#projects">Explore my work</a><a href="#about">About me</a></div><p class="cue">Scroll to explore</p>' : s.cta ? '<div class="cta"><a href="#top">Back to start</a></div>' : '');
  $('#main').append(el);
  $('#nav').insertAdjacentHTML('beforeend', `<a href="#${s.id}">${s.id === 'contact' ? 'Contact' : (s.nav || 'Home')}</a>`);
});
$('#foot').innerHTML = `<p class="big">Meheraz Islam</p><p>Chattogram, Bangladesh</p><p class="social">${map(links, ([k, v]) => out(v, k))}</p><p>© ${new Date().getFullYear()} Meheraz Islam · All rights reserved</p>`;
document.body.insertAdjacentHTML('beforeend', '<dialog id="detail" aria-labelledby="dname"></dialog><a id="up" href="#top" hidden>Top</a>');

const menu = $('#menu'), dialog = $('#detail');
const setMenu = open => { document.body.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.setAttribute('aria-label', open ? 'Close menu' : 'Menu'); };
menu.onclick = () => setMenu(!document.body.classList.contains('open'));
addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
addEventListener('scroll', () => $('#up').hidden = scrollY < innerHeight, { passive: true });
document.addEventListener('click', async e => {
  const t = e.target.closest('a[href^="#"], [data-filter], [data-open], [data-close]');
  if (!t) return;
  if (t.matches('a')) { e.preventDefault(); setMenu(false); $(t.getAttribute('href')).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); }
  else if (t.dataset.filter) {
    $$('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b === t));
    $$('.cards article').forEach(a => a.hidden = t.dataset.filter !== 'All' && a.dataset.cat !== t.dataset.filter);
    ScrollTrigger.refresh();
  } else if (t.dataset.open) {
    const c = projects[t.dataset.open];
    dialog.innerHTML = `<h3 id="dname">${c.name}</h3><p>${c.type}</p>${c.tags.length ? `<ul class="chips">${map(c.tags, x => `<li>${x}</li>`)}</ul>` : ''}${c.url ? `<p>${out(c.url, 'Visit website')}</p>` : ''}<button type="button" data-close>Close</button>`;
    dialog.showModal();
  } else if ('close' in t.dataset) dialog.close();
});

gsap.to('#bar', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
if (!calm) $$('section:not(#top)').forEach(sec => gsap.from(sec.querySelectorAll('.w>span, .lead, li, article, .card, .cta'), { y: 40, opacity: 0, duration: .9, stagger: .025, ease: 'expo.out', clearProps: 'all', scrollTrigger: { trigger: sec, start: 'top 70%' } }));
const moveX = gsap.quickTo('#cursor', 'left', { duration: .2 }), moveY = gsap.quickTo('#cursor', 'top', { duration: .2 });
addEventListener('pointermove', e => { moveX(e.clientX); moveY(e.clientY); });
addEventListener('pointerover', e => $('#cursor').classList.toggle('big', !!e.target.closest('a,button')));

function intro() {
  const el = $('#loader'), cv = el.querySelector('canvas'), c = cv.getContext('2d');
  const W = innerWidth, H = innerHeight, d = Math.min(devicePixelRatio, 2);
  cv.width = W * d; cv.height = H * d; c.scale(d, d);
  const face = n => `800 ${n}px "Bricolage Grotesque", sans-serif`;
  let size = Math.min(W * .22, 190), out = 0, formed;
  const exit = () => {
    if (out) return;
    out = performance.now(); el.classList.add('out'); document.body.classList.add('ready');
    setTimeout(() => el.remove(), 2200); setTimeout(revealCard, 2500);
  };
  const ready = new Promise(r => formed = r);
  setTimeout(exit, 9000);
  const layer = (w, h) => { const l = document.createElement('canvas'), g = l.getContext('2d'); l.width = w * d; l.height = h * d; g.scale(d, d); return [l, g]; };
  Promise.race([document.fonts.load(face(size)), new Promise(r => setTimeout(r, 700))]).catch(() => {}).then(() => {
    c.font = face(size); size *= Math.min(1, W * .86 / c.measureText('CHISTY').width); c.font = face(size);
    const bw = Math.ceil(c.measureText('CHISTY').width + 40), bh = Math.ceil(size * 1.5), x0 = (W - bw) / 2, y0 = (H - bh) / 2;
    // chrome 3D lettering, drawn once
    const [art, a] = layer(bw, bh), [shine, g] = layer(bw, bh);
    a.font = face(size); a.textAlign = 'center'; a.textBaseline = 'middle';
    for (let i = Math.round(size * .1); i > 0; i--) { const v = Math.max(18, 85 - i * 5); a.fillStyle = `rgb(${v},${v},${v})`; a.fillText('CHISTY', bw / 2 + i * .3, bh / 2 + i); }
    const chrome = a.createLinearGradient(0, bh / 2 - size * .4, 0, bh / 2 + size * .4);
    [[0, '#fff'], [.42, '#c4c4c4'], [.5, '#3c3c3c'], [.58, '#999'], [.82, '#fff'], [1, '#777']].forEach(([q, col]) => chrome.addColorStop(q, col));
    a.fillStyle = chrome; a.fillText('CHISTY', bw / 2, bh / 2);
    a.strokeStyle = '#ffffffb0'; a.lineWidth = 1; a.strokeText('CHISTY', bw / 2, bh / 2);
    if (calm) { c.drawImage(art, x0, y0, bw, bh); setTimeout(formed, 500); return; }
    const [puff, pc] = layer(64, 64), soft = pc.createRadialGradient(32, 32, 0, 32, 32, 32);
    soft.addColorStop(0, 'rgba(210,210,210,.8)'); soft.addColorStop(.5, 'rgba(160,160,160,.3)'); soft.addColorStop(1, 'rgba(150,150,150,0)');
    pc.fillStyle = soft; pc.fillRect(0, 0, 64, 64);
    const px = a.getImageData(0, 0, art.width, art.height).data, points = [];
    for (let y = 0; y < bh; y += 5) for (let x = 0; x < bw; x += 5) if (px[(Math.floor(y * d) * art.width + Math.floor(x * d)) * 4 + 3] > 128) points.push({ x: x0 + x, y: y0 + y });
    const smoke = points.filter((_, i) => i % Math.max(1, Math.floor(points.length / 340)) === 0).map(q => ({ ...q, vx: (Math.random() - .5) * 40, vy: -20 - Math.random() * 90, s: size * (.1 + Math.random() * .16), ph: Math.random() * 6.283, wait: (q.x - x0) / bw * .4 }));
    const fog = [...Array(12)].map(() => ({ x: Math.random() * W, y: H * (.35 + Math.random() * .35), r: W * (.25 + Math.random() * .3), v: (Math.random() - .5) * 30 }));
    let sparks = [], last = performance.now();
    const t0 = last;
    setTimeout(formed, 3200);
    const frame = now => {
      if (!el.isConnected) return;
      const t = (now - t0) / 1000, dt = Math.min(.05, (now - last) / 1000), gone = out ? (now - out) / 1000 : 0; last = now;
      const q = Math.min(1, Math.max(0, (t - .5) / 1.9)), wipe = q * q * (3 - 2 * q), bx = x0 + wipe * bw;
      const veil = Math.max(0, 1 - gone / 1.2);
      c.clearRect(0, 0, W, H); c.globalAlpha = veil; c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
      for (const f of fog) { c.globalAlpha = .07 * Math.min(1, t) * veil; c.drawImage(puff, f.x + f.v * t - f.r, f.y - f.r * .5, f.r * 2, f.r); }
      c.save(); c.translate(W / 2, H / 2); const zoom = .96 + Math.min(t, 4) * .018; c.scale(zoom, zoom); c.translate(-W / 2, -H / 2 - gone * 28);
      const fade = Math.max(0, 1 - gone * 1.5);
      if (wipe > 0) {
        g.clearRect(0, 0, bw, bh); g.globalCompositeOperation = 'source-over'; g.drawImage(art, 0, 0, bw, bh);
        const gx = ((t - 2.2) * .9 % 1.8) * bw - bw * .3, band = g.createLinearGradient(gx, 0, gx + bw * .25, bh * .4);
        band.addColorStop(0, '#fff0'); band.addColorStop(.5, '#fffd'); band.addColorStop(1, '#fff0');
        g.globalCompositeOperation = 'source-atop'; if (t > 2.2) { g.fillStyle = band; g.fillRect(0, 0, bw, bh); }
        const cut = Math.max(1, wipe * bw);
        c.globalAlpha = fade; c.drawImage(shine, 0, 0, cut * d, bh * d, x0, y0, cut, bh);
        c.save(); c.translate(0, H / 2 * 2 + size * .95); c.scale(1, -1); c.globalAlpha = .13 * fade; c.drawImage(shine, 0, 0, cut * d, bh * d, x0, y0, cut, bh); c.restore();
      }
      c.globalCompositeOperation = 'lighter';
      if (q > 0 && q < 1) {
        const beam = c.createLinearGradient(bx - 40, 0, bx + 8, 0);
        beam.addColorStop(0, '#fff0'); beam.addColorStop(.85, '#fff9'); beam.addColorStop(1, '#fff0');
        c.globalAlpha = Math.sin(q * Math.PI) * .9; c.fillStyle = beam; c.fillRect(bx - 40, H / 2 - size * .7, 48, size * 1.4);
        for (let i = 0; i < 5; i++) sparks.push({ x: bx, y: H / 2 + (Math.random() - .5) * size * .8, vx: -40 - Math.random() * 160, vy: (Math.random() - .6) * 180, life: 1 });
      }
      c.strokeStyle = '#fff'; c.lineWidth = 1.2;
      sparks = sparks.filter(k => (k.life -= dt * 1.4) > 0);
      for (const k of sparks) { k.vy += 260 * dt; k.x += k.vx * dt; k.y += k.vy * dt; c.globalAlpha = k.life * fade; c.beginPath(); c.moveTo(k.x, k.y); c.lineTo(k.x - k.vx * .03, k.y - k.vy * .03); c.stroke(); }
      c.globalCompositeOperation = 'source-over';
      if (out) for (const k of smoke) {
        const age = gone - k.wait;
        if (age <= 0) continue;
        const rad = k.s * (1 + age * 2.4);
        c.globalAlpha = .2 * Math.min(1, age * 6) * Math.max(0, 1 - age / 1.7);
        c.drawImage(puff, k.x + k.vx * age + Math.sin(age * 2.6 + k.ph) * 24 * age - rad, k.y + k.vy * age - rad, rad * 2, rad * 2);
      }
      c.restore(); c.globalAlpha = 1;
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
  return { ready, exit };
}
function revealCard() {
  const card = $('.profile-frame'), img = card && card.querySelector('img');
  const reveal = () => document.body.classList.add('card-in');
  if (!img || calm) return reveal();
  const run = async () => {
    try { await img.decode(); } catch { return reveal(); }
    const box = img.getBoundingClientRect(), cols = 180, rows = Math.round(cols * box.height / box.width) || 240;
    const off = document.createElement('canvas'), o = off.getContext('2d');
    off.width = cols; off.height = rows;
    const s = Math.max(cols / img.naturalWidth, rows / img.naturalHeight), w = img.naturalWidth * s, h = img.naturalHeight * s;
    o.drawImage(img, (cols - w) / 2, (rows - h) * .32, w, h);
    const px = o.getImageData(0, 0, cols, rows).data, atoms = [], reach = Math.max(innerWidth, innerHeight);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const n = (j * cols + i) * 4;
      atoms.push({ u: i / cols, t: j / rows, v: Math.round(30 + (px[n] * .3 + px[n + 1] * .59 + px[n + 2] * .11) * .88), a: Math.random() * 6.283, r: 30 + Math.random() * reach * .35, wait: j / rows * .8 + Math.random() * .35 });
    }
    const cv = document.createElement('canvas'), c = cv.getContext('2d'), d = Math.min(devicePixelRatio, 2);
    cv.id = 'atoms'; cv.setAttribute('aria-hidden', 'true');
    cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d);
    const W = cv.width, H = cv.height, frameData = c.createImageData(W, H), buf = new Uint32Array(frameData.data.buffer);
    document.body.append(cv);
    const t0 = performance.now();
    const frame = now => {
      const time = (now - t0) / 1000, b = img.getBoundingClientRect(), cell = b.width / cols * d;
      buf.fill(0);
      for (const p of atoms) {
        const k = Math.min(1, Math.max(0, (time - p.wait) / 1.7));
        if (!k) continue;
        const e = 1 - Math.pow(1 - k, 3), a = p.a + (1 - e) * 4, size = Math.max(1, Math.round(cell * (.3 + e * .75)));
        const x = Math.round((b.left + p.u * b.width) * d + Math.cos(a) * p.r * (1 - e) * d), y = Math.round((b.top + p.t * b.height) * d + Math.sin(a) * p.r * (1 - e) * d);
        if (x < 0 || y < 0 || x + size > W || y + size > H) continue;
        const v = Math.min(255, Math.round(p.v + (1 - e) * 90)), color = ((Math.min(255, k * 510) << 24) | (v << 16) | (v << 8) | v) >>> 0;
        for (let q = 0; q < size; q++) for (let n = (y + q) * W + x, end = n + size; n < end; n++) buf[n] = color;
      }
      c.putImageData(frameData, 0, 0);
      if (time > 2.85) { reveal(); cv.style.opacity = 0; }
      if (time < 3.45) requestAnimationFrame(frame); else cv.remove();
    };
    requestAnimationFrame(frame);
  };
  const seen = new IntersectionObserver(list => { if (list[0].isIntersecting) { seen.disconnect(); run(); } }, { threshold: .3 });
  seen.observe(card);
}
// finger glow on cards and a small particle burst on tap
addEventListener('pointermove', e => {
  const card = e.target.closest && e.target.closest('article');
  if (!card) return;
  const b = card.getBoundingClientRect();
  card.style.setProperty('--x', `${e.clientX - b.left}px`); card.style.setProperty('--y', `${e.clientY - b.top}px`);
}, { passive: true });
addEventListener('click', e => {
  if (calm || !e.clientX) return;
  for (let i = 0; i < 14; i++) {
    const dot = document.body.appendChild(document.createElement('i')), a = i / 14 * 6.283, r = 25 + Math.random() * 35;
    dot.className = 'spark'; dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`;
    dot.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(.2)`, opacity: 0 }], { duration: 600, easing: 'ease-out' }).onfinish = () => dot.remove();
  }
});
const show = intro();
const done = () => show.exit();
show.ready.then(() => start(calm, done)).catch(err => {
  console.error(err); document.documentElement.classList.add('nogl'); done();
});


async function start(calm, ready) {
  const THREE = await import('three');
  const { EffectComposer } = await import('three/examples/jsm/postprocessing/EffectComposer.js');
  const { RenderPass } = await import('three/examples/jsm/postprocessing/RenderPass.js');
  const { GTAOPass } = await import('three/examples/jsm/postprocessing/GTAOPass.js');
  const { UnrealBloomPass } = await import('three/examples/jsm/postprocessing/UnrealBloomPass.js');
  const { OutputPass } = await import('three/examples/jsm/postprocessing/OutputPass.js');
  const { mergeVertices } = await import('three/examples/jsm/utils/BufferGeometryUtils.js');
  const { Font } = await import('three/examples/jsm/loaders/FontLoader.js');
  const { TextGeometry } = await import('three/examples/jsm/geometries/TextGeometry.js');
  let fontData = null;
  try { fontData = (await import('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/fonts/helvetiker_bold.typeface.json', { with: { type: 'json' } })).default; } catch (e) { console.warn(e); }

  const low = matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency || 4) <= 4;
  const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('#gl'), antialias: true, powerPreference: 'high-performance' });
  let dpr = Math.min(devicePixelRatio, low ? 1.5 : 2);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0);
  scene.fog = new THREE.Fog(0, 9, 19);
  const camera = new THREE.PerspectiveCamera(45, 1, .1, 60);

  // Studio softboxes: these are what the chrome reflects
  const studio = new THREE.Scene();
  [[0,6,0,10,3],[-7,1,2,2,9],[7,0,-2,1,9],[0,1,8,8,.6],[3,-3,-7,7,.4]].forEach(([x,y,z,w,h]) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(5), side: THREE.DoubleSide }));
    p.position.set(x, y, z); p.lookAt(0, 0, 0); studio.add(p);
  });
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(studio, .03).texture;

  const chrome = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: .08, clearcoat: 1 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: .9, roughness: .25 });
  const mesh = (g, parent, m = chrome) => {
    const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; parent.add(o); return o;
  };
  const GAP = 12, N = 9;
  const groups = [...Array(N)].map((_, i) => { const g = new THREE.Group(); g.position.z = -i * GAP; scene.add(g); return g; });
  const stage = groups.map(g => { const s = new THREE.Group(); g.add(s); return s; });

  // Liquid chrome sphere
  let geo = new THREE.IcosahedronGeometry(1.5, low ? 20 : 36);
  geo.deleteAttribute('normal'); geo.deleteAttribute('uv'); geo = mergeVertices(geo);
  const base = geo.attributes.position.array.slice();
  const blob = mesh(geo, stage[0]); blob.position.z = -1.5;
  const pointer = new THREE.Vector2();
  const liquid = t => {
    const p = geo.attributes.position.array;
    for (let i = 0; i < p.length; i += 3) {
      const x = base[i], y = base[i+1], z = base[i+2];
      const k = 1 + .09 * Math.sin(2.2*x + t + pointer.x*2) * Math.sin(2*y + t*.8) + .07 * Math.sin(3*z - t*1.3 + pointer.y*2);
      p[i] = x*k; p[i+1] = y*k; p[i+2] = z*k;
    }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
  };
  liquid(0);

  const rings = [2.1, 2.45].map((r, i) => { const o = mesh(new THREE.TorusGeometry(r, .018, 12, 128), stage[0]); o.position.z = -1.5; o.rotation.x = 1.2 + i*.5; return o; });

  // Extruded name, one mesh per letter
  const font = fontData && new Font(fontData), letters = [];
  const makeName = parent => {
    const name = new THREE.Group();
    ['MEHERAZ', 'ISLAM'].forEach((word, row) => {
      let x = 0; const line = new THREE.Group();
      for (const c of word) {
        const g = new TextGeometry(c, { font, size: .8, depth: .25, curveSegments: 6, bevelEnabled: true, bevelSize: .015, bevelThickness: .03 });
        const l = mesh(g, line); l.position.x = x; x += font.data.glyphs[c].ha * .8 / font.data.resolution + .04; letters.push(l);
      }
      line.position.set(-x / 2, -row, 0); name.add(line);
    });
    parent.add(name); return name;
  };
  const names = font ? [makeName(stage[0]), makeName(stage[8])] : [];

  // One sculpture per chapter
  mesh(new THREE.TorusKnotGeometry(1, .34, 200, 32), stage[1]);
  [new THREE.OctahedronGeometry(.7), new THREE.BoxGeometry(.9,.9,.9), new THREE.ConeGeometry(.5,1.1,48), new THREE.DodecahedronGeometry(.6)]
    .forEach((g, i) => mesh(g, stage[2], i % 2 ? dark : chrome).position.set(Math.cos(i*1.57)*1.4, Math.sin(i*1.57)*1.4, 0));
  const slabs = [0,1,2,3].map(i => { const s = mesh(new THREE.BoxGeometry(2.4,1.4,.14), stage[3], i ? dark : chrome); s.position.set(0, (1.5-i)*.6, -i*.7); return s; });
  for (let i = 0; i < 5; i++) mesh(new THREE.TorusGeometry(1.7 - i*.22, .07, 16, 96), stage[4]).position.z = -i*.6;
  for (let i = 0; i < 25; i++) mesh(new THREE.SphereGeometry(.24, 32, 16), stage[5], (i*7) % 3 ? chrome : dark).position.set((i%5-2)*.65, (Math.floor(i/5)-2)*.65, Math.sin(i*1.7)*.5);
  mesh(new THREE.TorusKnotGeometry(1, .22, 240, 24, 3, 5), stage[6]);
  mesh(new THREE.CapsuleGeometry(.6, 1.4, 12, 48), stage[7]).rotation.z = .8;
  groups.forEach(g => {
    const floor = mesh(new THREE.PlaneGeometry(14, 10), g, new THREE.MeshStandardMaterial({ color: 0x0b0b0b, metalness: .6, roughness: .5 }));
    floor.rotation.x = -Math.PI/2; floor.position.y = -2.6; floor.castShadow = false;
  });

  const key = new THREE.SpotLight(0xffffff, 250, 30, .7, .6);
  key.castShadow = true; key.shadow.mapSize.setScalar(low ? 512 : 1024); key.shadow.bias = -.0005;
  scene.add(key, key.target);

  const lamp = new THREE.PointLight(0xffffff, 30, 14); scene.add(lamp);

  // Dust with depth; GLSL pulls it toward the pointer
  const count = low ? 900 : 2500, pos = new Float32Array(count*3);
  for (let i = 0; i < count; i++) pos.set([(Math.random()-.5)*14, (Math.random()-.5)*9, 8 - Math.random()*GAP*N], i*3);
  const dustMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, m: { value: new THREE.Vector3() } },
    vertexShader: `uniform float t;uniform vec3 m;varying float a;void main(){vec3 p=position;p.y+=sin(t*.3+p.x*3.+p.z)*.15;
      vec2 d=m.xy-p.xy;p.xy+=d*.5*exp(-dot(d,d))*exp(-abs(p.z-m.z)*.3);vec4 v=modelViewMatrix*vec4(p,1.);
      a=smoothstep(19.,4.,-v.z);gl_PointSize=40./-v.z;gl_Position=projectionMatrix*v;}`,
    fragmentShader: `varying float a;void main(){if(length(gl_PointCoord-.5)>.5)discard;gl_FragColor=vec4(vec3(.8),a*.7);}`
  });
  scene.add(new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3)), dustMat));

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  if (!low) composer.addPass(new GTAOPass(scene, camera, innerWidth, innerHeight));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .25, .4, .92));
  composer.addPass(new OutputPass());

  const resize = () => {
    const w = innerWidth, h = document.querySelector('#gl').clientHeight;
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
    composer.setPixelRatio(dpr); composer.setSize(w, h);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const wide = camera.aspect > 1, visW = 6.6 * camera.aspect;
    stage.forEach((s, i) => {
      s.position.set(0, !wide && i && i < 8 ? 1.3 : 0, 0);
      s.scale.setScalar(wide ? 1 : .65);
    });
    names.forEach(n => { n.scale.setScalar(Math.min(1, visW * .85 / (5.8 * (wide ? 1 : .65)))); n.position.set(0, .3, 1); });
  };
  addEventListener('resize', resize); resize();

  const scroll = { p: 0 };
  const secs = [...document.querySelectorAll('section')];
  const target = () => { let i = 0; while (i < N-2 && scrollY >= secs[i+1].offsetTop) i++;
    return i + Math.min(1, Math.max(0, (scrollY - secs[i].offsetTop) / (secs[i+1].offsetTop - secs[i].offsetTop))); };
  const links = [...document.querySelectorAll('#nav a')];
  document.querySelectorAll('section').forEach((s, i) => ScrollTrigger.create({
    trigger: s, start: 'top center', end: 'bottom center',
    onToggle: x => { links[i].classList.toggle('on', x.isActive); x.isActive ? links[i].setAttribute('aria-current', 'true') : links[i].removeAttribute('aria-current'); }
  }));
  let focus = -1;
  document.querySelectorAll('#projects article').forEach((li, i) => {
    li.onpointerenter = li.onfocus = li.onclick = () => focus = i;
    li.onpointerleave = li.onblur = () => focus = -1;
  });
  let drag = null, spin = 0;
  const canvas = renderer.domElement;
  addEventListener('pointermove', e => {
    pointer.set(e.clientX/innerWidth*2 - 1, 1 - e.clientY/innerHeight*2);
    if (drag !== null) { spin += (e.clientX - drag) * .01; drag = e.clientX; }
  });
  canvas.onpointerdown = e => drag = e.clientX;
  ['pointerup','pointercancel'].forEach(n => addEventListener(n, () => drag = null));

  const intro = { d: calm ? 0 : 7, l: calm ? 1 : 0 };
  if (!calm) {
    gsap.to(intro, { d: 0, l: 1, duration: 2.6, ease: 'power3.out' });
    gsap.from(letters.slice(0, 12).map(l => l.position), { z: -4, y: -1.5, duration: 1.2, stagger: .07, delay: .4, ease: 'expo.out' });
  }
  const clock = new THREE.Clock(); let t = 0, frames = 0, since = 0;
  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), .1); if (!calm) t += dt;
    scroll.p += (target() - scroll.p) * (calm ? 1 : Math.min(1, dt*6));
    const p = scroll.p, z = -p * GAP, arc = Math.sin((p % 1) * Math.PI);
    camera.position.set(-arc*3.5 + pointer.x*.35, arc*.6 + pointer.y*.25, z + 8 + intro.d);
    camera.lookAt(0, 0, z - arc*3);
    key.position.set(Math.sin(p*1.3)*5, 6, z + 5); key.target.position.set(0, 0, z);
    renderer.toneMappingExposure = intro.l * (1 - arc*.35);
    lamp.position.set(pointer.x*4, pointer.y*3, z + 2.5);
    dustMat.uniforms.t.value = t;
    dustMat.uniforms.m.value.set(pointer.x*3*camera.aspect, pointer.y*3, z);
    if (p < 1) liquid(t);
    rings.forEach((r, i) => r.rotation.y = t * (i ? -.25 : .35));
    stage.forEach((s, i) => {
      groups[i].visible = Math.abs(i - p) < 2;
      s.rotation.y = i && i < 8 ? spin + t*.15 + (p-i)*2 : pointer.x*.15 + (p-i)*.5;
      s.rotation.x = -pointer.y*.1;
    });
    stage[3].rotation.y = -.35 + spin + (p-3)*2;
    slabs.forEach((s, i) => { s.position.x += ((focus === i ? -.6 : 0) - s.position.x) * .1; s.position.z += ((focus === i ? .8 : -i*.7) - s.position.z) * .1; });
    stage[2].children.forEach((o, i) => o.rotation.set(t*.3 + i, t*.2, 0));
    if (document.querySelector('#foot').getBoundingClientRect().top > 0) composer.render();
    frames++; since += dt;
    if (since > 2) { if (frames/since < 40 && dpr > 1) { dpr = Math.max(1, dpr - .25); resize(); } frames = since = 0; }
  });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); document.documentElement.classList.add('nogl'); });
  canvas.addEventListener('webglcontextrestored', () => location.reload());
  addEventListener('pagehide', e => {
    if (e.persisted) return;
    renderer.setAnimationLoop(null);
    scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
    composer.passes.forEach(x => x.dispose?.()); composer.dispose(); pmrem.dispose(); renderer.dispose();
  });
  ready();
}


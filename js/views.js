/* Page templates, shared by the browser (js/app.js) and the page builder (scripts/build-pages.js).
   Pure functions of the content in js/data.js: no DOM access here. */

// Header links: [label, href]. Story and Life are sections of the home page.
const N=[['Work','projects'],['Tools','tools'],['Experience','experience'],['Writing','writing'],['Freebies','freebies'],['About','about'],['Contact','contact','m']];
const SOCIAL=[['LinkedIn','https://www.linkedin.com/in/aakarshb/'],['Behance','https://www.behance.net/aakarshb'],['Dribbble','https://dribbble.com/aakarshb'],['Medium',WRITING_URL],['X','https://x.com/Aakarsh_B']];
const SVG=(d,s=18)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON={
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 figma:'<path d="M9 3h3v6H9a3 3 0 0 1 0-6zM12 3h3a3 3 0 0 1 0 6h-3zM9 9h3v6H9a3 3 0 0 1 0-6zM12 12a3 3 0 1 1 3 3 3 3 0 0 1-3-3zM9 15h3v3a3 3 0 1 1-3-3z"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 back:'<path d="M19 12H5m6-6-6 6 6 6"/>',
 menu:'<path d="M4 8h16M4 16h16"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'};
const BRAND={
 LinkedIn:'<path fill="currentColor" stroke="none" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.5-2.1 3V21H9z"/>',
 Behance:'<path fill="currentColor" stroke="none" d="M8.2 11.4c.9-.4 1.4-1.2 1.4-2.3C9.6 7 8 6 6 6H1v12h5.2c2.2 0 4.2-1 4.2-3.4 0-1.5-.8-2.7-2.2-3.2zM3.5 8h2.1c.8 0 1.6.2 1.6 1.2 0 .9-.6 1.2-1.4 1.2H3.5zm2.4 8H3.5v-3.2h2.4c1 0 1.7.4 1.7 1.6s-.8 1.6-1.7 1.6zM17.6 9c-2.6 0-4.4 2-4.4 4.5 0 2.7 1.7 4.5 4.4 4.5 2 0 3.3-.9 4-2.9h-2.1c-.3.8-1 1.1-1.8 1.1-1.3 0-2-.8-2-2.1h6c.2-2.9-1.5-5.1-4.1-5.1zm-1.9 3.6c.1-1 .7-1.7 1.8-1.7s1.6.6 1.7 1.7zM15 6.6h5v1.3h-5z"/>',
 Dribbble:'<circle cx="12" cy="12" r="9.5"/><path d="M8.5 3.2c3.7 4.6 6 10.6 7 17.3M2.6 10.5c5.6.2 11.2-1 15.6-4.3M5 18.5c3.6-4.4 9.4-6.1 16-4.6"/>',
 X:'<path fill="currentColor" stroke="none" d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.9 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/>',
 Medium:'<path fill="currentColor" stroke="none" d="M7 6a6 6 0 1 1 0 12A6 6 0 0 1 7 6zm9.5.5c1.6 0 3 2.5 3 5.5s-1.4 5.5-3 5.5-3-2.5-3-5.5 1.4-5.5 3-5.5zM22 7c.6 0 1 2.2 1 5s-.4 5-1 5-1-2.2-1-5 .4-5 1-5z"/>'};
const soc=(names,cls='soc')=>`<span class="${cls}">${SOCIAL.filter(s=>names.includes(s[0])).map(s=>`<a href="${s[1]}" target="_blank" rel="noopener" aria-label="${s[0]}">${SVG(BRAND[s[0]],17)}</a>`).join('')}</span>`;

// Bump CV whenever a cover image changes, so browsers fetch the new one.
const CV='4';
const cover=p=>`images/projects/${p.id}/cover.jpg?v=${CV}`;
const coverMd=p=>`images/projects/${p.id}/cover-md.jpg?v=${CV}`;
const coverSm=p=>`images/projects/${p.id}/cover-sm.jpg?v=${CV}`;
const coverSet=p=>`${coverSm(p)} 600w, ${coverMd(p)} 900w, ${cover(p)} 1200w`;
// Pages load the WebP copy of every local image (scripts/thumbs.py makes one next to each JPG/PNG; about a third
// of the size). Share cards in images/og stay JPG. If a WebP is ever missing, the script in index.html falls back to the JPG.
const webp=h=>h.replace(/(^|["'\s,(])(images\/(?!og\/)[\w\-\/.]+?)\.(?:jpe?g|png)(?=[?"'\s,)]|$)/g,'$1$2.webp');
const kfmt=n=>n>=1000?(n/1000).toFixed(1).replace(/\.0$/,'')+'k':String(n);
const USES=COMMUNITY.reduce((a,c)=>a+c.uses,0);
const sec=(id,cls,inner)=>`<section class="band ${cls}"${id?` id="${id}"`:''}><div class="wrap">${inner}</div></section>`;
const fade=dir=>`<div class="fade ${dir}" aria-hidden="true"></div>`;

// A project tile: title strip, the cover on a soft panel, and the kind of work underneath.
const tile=(p,i=9)=>`<a class="tile rv" href="projects/${p.id}"><div class="th"><b>${p.t.split(' · ')[0]}</b></div><div class="tb full"><img src="${coverSm(p)}" srcset="${coverSet(p)}" sizes="(max-width:760px) 92vw, 440px" width="1200" height="900" alt="${p.t} cover" ${i<2?'':'loading="lazy"'}></div><div class="tf">${p.ty}</div></a>`;
const nextTile=()=>`<a class="tile rv next-up" href="work-with-me"><div class="th"><b>What's next?</b></div><div class="tb"><span class="sticker" aria-hidden="true">open<br>for work</span></div><div class="tf">Freelance brand, web and Webflow design</div></a>`;
// Free tools: each runs in the browser, so they cost nothing to host however many people use them.
const FREE=[['streaks','Streaks','Training streaks, XP and badges from your Garmin watch','app'],['faceless-shorts','Faceless Shorts pipeline','Run a YouTube Shorts channel as a production line with Claude Code','kit'],['style-guide','Style guide from any website','Colours, fonts and type sizes, on one sheet for Figma'],['link-preview','Link preview checker','See how your link looks on LinkedIn, X, Slack and WhatsApp'],['webflow-speed','Webflow speed check','A Lighthouse-style audit for Webflow: speed, SEO and accessibility'],['text-match-cut','Text match cut','Your phrase, highlighted on page after page, as a video'],['image-compressor','Image compressor','Shrink JPG, PNG and WebP, or convert to WebP'],['palette-generator','Palette generator','Lock the colours you love, generate the rest'],['image-palette','Palette from image','Pull the main colours out of any photo'],['contrast-checker','Contrast checker','Check text against WCAG, get the nearest fix']];
// Each tool card shows what the tool makes, drawn in HTML so it stays sharp and readable at any size.
const ART={
 'style-guide':`<div class="art-g"><div class="sga"><b>Aa</b><span><i style="background:#2f56f5"></i><i style="background:#40d4ff"></i><i style="background:#ff7a59"></i><i style="background:#0b0b0c"></i><i style="background:#f2f2f4"></i></span><small>Funnel Sans · 400 · 600 · 700</small></div></div>`,
 'link-preview':`<div class="art-l"><div class="lpa"><img src="images/og/tools.jpg" alt="" width="1200" height="630" loading="lazy"><b>Free tools for designers</b><small>aakarsh.design</small></div><ul><li><i class="g">✓</i>1200 × 630</li><li><i class="o">!</i>Title cut off</li><li><i class="r">✕</i>No X card</li></ul></div>`,
 'webflow-speed':`<div class="art-w"><span class="wf-ring o big" style="--p:64"><b>64</b></span><ul><li><i class="r">✕</i>Video placed twice<em>−5.8 MB</em></li><li><i class="r">✕</i>Hero image lazy loaded</li><li><i class="o">!</i>Convert to WebP<em>−663 KB</em></li><li><i class="g">✓</i>No GIFs</li></ul></div>`,
 'text-match-cut':`<div class="art-m"><span style="--r:-9deg;--x:-70px"></span><span style="--r:7deg;--x:70px"></span><div><em>The Morning Shrug</em><i></i><b>Local man says <mark>match cut</mark> was his idea</b><i></i><i></i><i style="width:70%"></i><i></i></div></div>`,
 'image-compressor':`<div class="art-c"><img src="images/board/bike.jpg" alt="" width="400" height="400" loading="lazy"><span class="art-badge">WebP</span><span class="art-size"><s>2.4 MB</s> 412 KB</span><span class="art-pc">−83%</span></div>`,
 'palette-generator':`<div class="art-p">${['#1b2a6b','#2f56f5','#7fd8ee','#f2efe6','#f2a33a'].map((c,i)=>`<span style="--c:${c};--t:${i>1&&i<5?'#0b0b0c':'#fff'}"><i>${i===1?'🔒':''}</i><b>${c.slice(1).toUpperCase()}</b></span>`).join('')}</div>`,
 'image-palette':`<div class="art-i"><img src="images/board/coffee.jpg" alt="" width="400" height="400" loading="lazy"><span class="art-dots">${['#21211f','#5e3b20','#93693d','#a58a67','#adada5'].map(c=>`<i style="--c:${c}"></i>`).join('')}</span></div>`,
 'streaks':`<div class="art-s">${['today','badges','trends'].map((s,i)=>`<img src="images/tools/streaks/${s}.jpg" alt="" width="540" height="1169" loading="lazy" style="--i:${i}">`).join('')}<span class="art-badge">Android</span></div>`,
 'faceless-shorts':`<div class="art-s">${['toy3d','crayon','sticker'].map((s,i)=>`<img src="images/tools/faceless-shorts/${s}.jpg" alt="" width="540" height="960" loading="lazy" style="--i:${i}">`).join('')}<span class="art-badge">200 Shorts</span></div>`,
 'contrast-checker':`<div class="art-k"><span class="art-aa">Aa</span><span class="art-r">8.59<small>:1</small></span><span class="art-ok"><i>✓</i> AA <i>✓</i> AAA</span></div>`};
const toolTile=t=>`<a class="ttool rv" href="tools/${t[0]}"><div class="tt-art" aria-hidden="true">${ART[t[0]]}</div><div class="tt-b"><b>${t[1]}</b><span>${t[2]}</span><em>${t[3]==='kit'?'Get the kit':t[3]==='app'?'Get the app':'Open tool'} →</em></div></a>`;
const projectGrid=()=>PROJECTS.map(tile).join('');

// One person's words on a card. The home page stacks them; the Work with me page lays them out.
const qcard=(q,i)=>`<figure class="qc" style="--i:${i}"><blockquote><p>“${q.q}”</p></blockquote><figcaption>${q.img?`<img class="qa" src="${q.img}" alt="" width="34" height="34" loading="lazy">`:`<span class="qa" aria-hidden="true">${q.n.split(' ').map(w=>w[0]).slice(0,2).join('')}</span>`}<span><b>${q.n}</b><small>${q.r}</small></span></figcaption></figure>`;
const quotes=()=>`<div class="qgrid">${QUOTES.map(qcard).join('')}</div><a class="more" href="${QUOTES_URL}" target="_blank" rel="noopener">Read them on LinkedIn ↗</a>`;

const post=w=>`<a class="tile post rv" href="${w.url}" target="_blank" rel="noopener"><div class="th"><b>${w.t}</b></div><div class="tb img"><img src="images/writing/${w.slug}.jpg" width="800" height="500" alt="" loading="lazy"></div><div class="tf">Medium · ${w.d}<span class="sr"> (opens Medium in a new tab)</span></div></a>`;
const freebie=c=>`<a class="tile rv" href="${c.url}" target="_blank" rel="noopener"><div class="th"><b>${c.t}</b><span class="get">Get file ↗</span></div><div class="tb img"><img src="images/community/${c.slug}.jpg" alt="${c.t} preview" loading="lazy"></div><div class="tf">${c.k} · ${kfmt(c.uses)} uses</div></a>`;
const svc=x=>`<article class="svc-card"><h3>${x.t}</h3>${SHOW_PRICES?`<p class="price"><span>from</span> ${x.p}${x.u?` <span>${x.u}</span>`:''}</p>`:''}<p class="when">${x.w}</p><ul>${x.i.map(i=>`<li>${i}</li>`).join('')}</ul><a class="btn sm enq" href="contact?s=${encodeURIComponent(x.t)}">Enquire</a></article>`;
const tools=()=>`<div class="tools">${TOOLS.map(t=>`<div class="tool"><span class="ti" style="background:${t[2]}"><img src="images/tools/${t[1]}.svg" alt="" width="22" height="22"></span><div><b>${t[0]}</b><span>${t[3]}</span></div></div>`).join('')}</div>`;
const certs=()=>`<div class="certs">${CERTS.map(c=>`<a class="tile rv" href="${c.url}" target="_blank" rel="noopener"><div class="th"><b>${c.t}</b><span class="get">Verify ↗</span></div><div class="tb img"><img src="${c.img}" alt="${c.t} certificate for Aakarsh B" loading="lazy"></div><div class="tf">${c.by} · ${c.d}</div></a>`).join('')}</div>`;
const logo=c=>c.logo?`<img class="logo" src="${c.logo}" alt="" width="44" height="44">`:`<span class="logo" aria-hidden="true">${c.co.split(' ').map(w=>w[0]).slice(0,2).join('')}</span>`;

// Footer brand list: white logos where there's a file, names otherwise; linked where there's a site.
const brands=()=>BRANDS.map(b=>{const m=SHOW_LOGOS&&b.logo?`<img src="images/brands/${b.logo}" alt="${b.n}" height="24">`:`<span>${b.n}</span>`;return `<li>${b.url?`<a href="${b.url}" target="_blank" rel="noopener">${m}</a>`:m}</li>`}).join('');

/* ---------- Home ---------- */
// Three checkpoints: the work, the road here, and life off the clock. One line of circles ties them together.
const ROUTE=[['Where I help','AI creative · Brand · Web','./#work',['creative-studio','bitespeed','garmin-streaks']],['How I got here','2020 → now','./#story','images/board/travel.jpg'],['Off the clock','Rides, runs and Tinki','./#life','images/board/bike.jpg']];
const heroCards=()=>`<div class="route">${ROUTE.map(r=>`<a class="cp${Array.isArray(r[3])?' fan':''}" href="${r[2]}">${Array.isArray(r[3])?`<span class="fanw">${r[3].map(id=>`<img src="images/projects/${id}/cover-sm.jpg?v=${CV}" alt="" width="600" height="450">`).join('')}</span>`:`<img src="${r[3]}" alt="" width="600" height="750">`}<span class="cpl"><b>${r[0]}</b><small>${r[1]}</small></span></a>`).join('')}</div><div class="rline" aria-hidden="true"><i></i><i></i><i></i></div>`;

const STATS=[['figma',`6+ years in design`,'Brand, web and growth design at BiteSpeed, CloudEagle.ai and Hexnode.'],['chart','+60% ad click-through','From creative testing on BiteSpeed\'s paid campaigns.'],['bolt',`${(Math.floor(USES/100)*100).toLocaleString('en-IN')}+ Figma duplicates`,'Free community files other designers actually use.']];


// The photo board: polaroids and sticky notes you can drag around (positions saved per visitor).
const pin=(b,attrs='')=>webp(pin_(b,attrs));
const pin_=(b,attrs='')=>{const t=attrs?'div':'figure',c=attrs?'div class="cap"':'figcaption';return `<${t} class="pin${b.note?' note':''}" style="--r:${b.r}deg;--c:${b.color}" ${attrs}>${b.note?'':`<img src="${b.src}" alt="${b.alt||b.caption}" draggable="false">`}<${c}>${b.caption}</${c.split(' ')[0]}></${t}>`};
const board=()=>`<div class="board" id="board" role="region" aria-label="Photo board. Tab to a photo, arrow keys move it, Enter opens it."></div><div class="board-foot"><button class="btn sm" id="reset" type="button">Tidy up</button></div>`;

// v3 home: light and quiet, after Rakshit Keswani's portfolio (not copied): a small portrait, a one-line headline with a
// cursor spotlight, big calm work panels, an about block with the photo pegboard, and the journey as a plain table.
const glow=(tag,txt,cls='')=>`<${tag} class="glow${cls?' '+cls:''}"><span class="gl-t">${txt}</span><span class="gl-c" aria-hidden="true">${txt}</span></${tag}>`;
const frame=(p,lazy)=>`<div class="frame"><img src="${coverSm(p)}" srcset="${coverSet(p)}" sizes="(max-width:760px) 86vw, 640px" width="1200" height="900" alt="${p.t} cover" ${lazy?'loading="lazy"':''}></div>`;
const wcard=(p,i)=>`<a class="wcard rv" href="projects/${p.id}">${frame(p,i>0)}<div class="wc-t"><div><h3>${p.t}</h3><p>${p.s}</p></div><span class="wc-ty">${p.ty}</span></div></a>`;
const mcard=p=>`<a class="mcard rv" href="projects/${p.id}"><div class="mframe"><img src="${coverSm(p)}" width="600" height="450" alt="${p.t} cover" loading="lazy"></div><h3>${p.t}</h3><p>${p.ty}</p></a>`;
const jrow=c=>`<li class="jrow rv"><span class="jy">${c.y}</span><span class="jdot" aria-hidden="true"></span><div class="jb"><h3>${c.t}</h3>${c.p.map(x=>`<p>${x}</p>`).join('')}${c.link?`<a class="wlink" href="${c.link[1]}">${c.link[0]} →</a>`:''}</div><div class="jimg" aria-hidden="true">${c.img.slice(0,2).map(s=>`<img src="${s}" alt="" loading="lazy">`).join('')}</div></li>`;
const story=()=>`<ol class="journey">${STORY.map(jrow).join('')}<li class="jrow end rv"><span class="jy">Next</span><span class="jdot" aria-hidden="true"></span><div class="jb"><h3>Your brand?</h3><p>I take on a few freelance projects alongside my work at BiteSpeed.</p><a class="wlink" href="work-with-me">Work with me →</a></div></li></ol>`;
// Journey table: one row per role, newest first. Teaching roles carry the school in the title ("Tutor, Superprof").
const yr=d=>d.replace(/\b[A-Z][a-z]{2} /g,'').replace(' – ','–');
// One row per company, titled with the role I joined as; early freelance and teaching stay on the Experience page.
const ROLES=EXPERIENCE.filter(c=>c.logo).map(c=>{const f=c.roles[c.roles.length-1],l=c.roles[0];return {t:l.t.split(',')[0],co:c.co.replace(/ \(.*\)/,''),d:yr(f.d.split(' – ')[0]+' – '+l.d.split(' – ')[1]),logo:c.logo}});
const journey=()=>`<ul class="jt">${ROLES.map(r=>`<li class="rv"><b>${r.t}</b><span class="jt-co">${r.logo?`<img src="${r.logo}" alt="" width="18" height="18">`:''}${r.co}</span><span class="jt-d">${r.d}</span></li>`).join('')}</ul>`;
// "Claudemaxxxing" card: four numbers and one bar per day from the usage ledger.
const claude=()=>{const mx=Math.max(...CLAUDE.days.map(d=>d[1]));const fmt=d=>new Date(d+'T00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'});
return `<div class="cm rv"><div class="cm-h"><span class="l-eye">Claudemaxxxing, in numbers</span><span class="cm-d">${CLAUDE.from} – ${CLAUDE.to}</span></div>
<dl class="cm-s"><div><dt>tokens through Claude</dt><dd>${CLAUDE.tokens}</dd></div><div><dt>replies from Claude Code</dt><dd>${CLAUDE.replies}</dd></div><div><dt>days in a row</dt><dd>${CLAUDE.streak}</dd></div><div><dt>replies on the busiest day</dt><dd>${CLAUDE.peak}</dd></div></dl>
<div class="cm-b" role="img" aria-label="Daily Claude Code tokens, ${CLAUDE.from} to ${CLAUDE.to}">${CLAUDE.days.map((d,i)=>`<i style="--h:${d[1]?Math.max(3,d[1]/mx*100):0}%;--i:${i}" title="${fmt(d[0])}: ${d[1]}M tokens, ${d[2]} replies"></i>`).join('')}</div>
<p class="cm-f">One bar per day, tokens from my Claude Code logs. Most of it is Opus.</p></div>`};
const HOME_TOOLS=['style-guide','webflow-speed','palette-generator','contrast-checker'];
const ME=WORLD.find(w=>w.src.endsWith('me.jpg'));
const home=()=>`<section class="l-hero"><div class="wrap">
<img class="l-me" src="${ME.src}" alt="${ME.alt}" width="600" height="750" fetchpriority="high">
<p class="l-hi"><b>Aakarsh B</b><span>AI Creative Technologist · Bengaluru</span></p>
${glow('h1','I build the brands, and the AI creative systems, that make SaaS and D2C ads pull their weight.')}
<p class="l-lead">Brand & Creative Lead at <a href="experience">BiteSpeed</a>, where I built the team and tooling behind <a href="projects/creative-studio">1,000+ AI video ads for 100+ brands</a>. 6+ years of brand, web and growth design. The craft matters, and so do the numbers it moves.</p>
<div class="btns"><a class="btn p" href="work-with-me">Work with me</a><a class="btn" href="resume.html" target="_blank" rel="noopener">Resume ↗</a></div>
</div></section>
<section class="l-sec" id="work"><div class="wrap"><h2 class="l-h">Work</h2>
<div class="wcards">${PROJECTS.slice(0,4).map(wcard).join('')}</div>
<h2 class="l-h l-h2">More projects</h2><div class="mgrid">${PROJECTS.slice(4,8).map(mcard).join('')}</div>
<a class="l-more" href="projects">See all ${PROJECTS.length} projects →</a></div></section>
<section class="l-sec" id="tools"><div class="wrap"><h2 class="l-h">Tools, <em>free forever</em></h2><p class="l-sub">Small things I built for designers and marketers. They run in your browser: no sign-up, no uploads, no catch.</p><div class="ttools lt l-tools">${FREE.filter(t=>HOME_TOOLS.includes(t[0])).map(toolTile).join('')}</div><a class="l-more" href="tools">All tools →</a></div></section>
<section class="l-sec" id="words"><div class="wrap"><h2 class="l-h">Kind words, <em>unedited</em></h2><div class="stack" id="stack" aria-roledescription="carousel">${QUOTES.map(qcard).join('')}</div><p class="stack-hint">Flick the card to read the next one</p></div></section>
<section class="l-sec l-tint" id="life"><div class="wrap"><p class="l-eye">About me</p><h2 class="l-h">Designer at work. Curious human otherwise.</h2><p class="l-sub">I care less about the tool and more about what we're trying to achieve with it. I like getting involved beyond the design file: understanding the audience, thinking about conversion and improving the website.</p><p class="l-sub">Usually planning a ride, playing chess, travelling, or being managed by my cat.</p>${board()}${claude()}</div></section>
<section class="l-sec l-tint l-last" id="story"><div class="wrap"><h2 class="l-h">Journey</h2>${journey()}<a class="l-more" href="experience">Full experience →</a></div></section>`;

/* ---------- Inner pages ---------- */
const head=(t,lead,extra='')=>`<header class="ph-head">${glow('h1',t)}${lead?`<p class="lead">${lead}</p>`:''}${extra}</header>`;
// Colour field: the native picker (a swatch you click) beside a hex box you can type or paste into.
const cfield=(id,label,val)=>`<div class="cf"><label for="${id}">${label}</label><div class="cf-in"><input type="color" id="${id}P" value="${val}" aria-label="${label} picker"><input id="${id}" value="${val.toUpperCase()}" spellcheck="false" autocomplete="off" maxlength="7" inputmode="text"></div></div>`;
const V={
'/':home,
'/projects':()=>`${head('Projects','AI creative systems, tools I\'ve built, and brand and web design for SaaS teams.')}<div class="tiles" id="pg">${projectGrid()}</div>`,
'/experience':()=>`${head('Experience','6+ years across brand, web and growth design, now building AI creative systems: most recently a team that shipped 1,000+ AI video ads at BiteSpeed.','<div class="btns"><a class="btn" href="resume.html" target="_blank" rel="noopener">View resume ↗</a></div>')}<div class="xp">${EXPERIENCE.map(c=>`<section class="job rv"><div class="jl">${logo(c)}<h2>${c.co}</h2><span class="mono">${c.roles.length>1?c.roles[c.roles.length-1].d.split(' – ')[0]+' – '+c.roles[0].d.split(' – ')[1]:c.roles[0].d}</span>${c.where?`<span class="mono">${c.where}</span>`:''}</div><div class="jb">${c.roles.map(r=>`<div class="role"><b>${r.t}</b>${c.roles.length>1?` <span class="where2">${r.d}</span>`:''}${r.p.length?`<ul>${r.p.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}</div>`).join('')}</div></section>`).join('')}</div><h2 class="h3">Tools I use</h2>${tools()}`,
'/work-with-me':()=>`${head('Work with me','Freelance brand, web and Webflow design for agencies. When your team is stretched, I take on client projects under your name, in your Figma and your client\'s Webflow.',`<div class="btns"><a class="btn p" href="${CAL_URL}" target="_blank" rel="noopener">Book a 30-min call ↗</a><a class="btn" href="contact?s=${encodeURIComponent('Not sure yet')}">Send a brief</a></div>`)}<dl class="proof">${PROOF.map(x=>`<div><dt>${x[1]}<span>${x[2]}</span></dt><dd>${x[0]}</dd></div>`).join('')}</dl><h2 class="h3">What I can take on</h2><div class="svc">${SERVICES.map(svc).join('')}</div><article class="invite"><div><span class="pill">Start here</span><h3>${INVITE.t}</h3><p>${INVITE.s}</p></div><div class="inv-price"><p class="when">${INVITE.w}</p><a class="btn" href="contact?s=${encodeURIComponent(INVITE.t)}">Send a site</a><a class="inv-l" href="tools/webflow-speed">Or try the tool yourself →</a></div></article><div class="wfit"><section><h2>How I work with agencies</h2><ul class="keys">${FIT.map(f=>`<li>${f}</li>`).join('')}</ul></section><section><h2>How a project runs</h2><ol class="steps">${STEPS.map(x=>`<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ol></section></div><h2 class="h3 ctr">What people say</h2><div class="stack" id="stack" aria-roledescription="carousel">${QUOTES.map(qcard).join('')}</div><p class="stack-hint">Flick the card to read the next one</p><h2 class="h3">Questions agencies ask</h2><div class="faq">${FAQ.map(x=>`<details><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')}</div><div class="faq-end"><p>Have a project that needs an extra pair of hands?</p><div class="btns"><a class="btn p" href="${CAL_URL}" target="_blank" rel="noopener">Book a 30-min call ↗</a><a class="btn" href="contact?s=${encodeURIComponent('Not sure yet')}">Send a brief</a></div></div>`,
'/tools':()=>`${head('Tools, free forever','Small things I built for designers, marketers and creators. The tools run entirely in your browser; the kits are free downloads you run on your own machine. No sign-up, no catch. More are on the way.')}<div class="ttools lt">${FREE.map(toolTile).join('')}</div>`,
'/writing':()=>`${head('Writing','Longer thoughts on design, process and the occasional expensive mistake. Each one opens on Medium.')}<div class="tiles">${WRITING.map(post).join('')}</div><a class="more" href="${WRITING_URL}" target="_blank" rel="noopener">Follow me on Medium ↗</a>`,
'/freebies':()=>`${head('Freebies','Free Figma files I\'ve published. Duplicate them, take them apart and use them in your own work.')}<div class="tiles">${COMMUNITY.map(freebie).join('')}</div><a class="more" href="${COMMUNITY_URL}" target="_blank" rel="noopener">See everything on Figma ↗</a>`,
'/about':()=>`<div class="ab"><figure class="ab-me"><img src="${ME.src}" alt="${ME.alt}" width="600" height="750" fetchpriority="high"><figcaption><span class="mono">Based in</span><b>Bengaluru</b><span class="mono">Currently</span><b>${EXPERIENCE[0].co} · ${EXPERIENCE[0].roles[EXPERIENCE[0].roles.length-1].t}</b></figcaption></figure><div class="ab-tx">${head('About','I\'m a brand and visual designer who leads an AI creative team and builds with code: AI video pipelines, tools and processes, alongside brand, web and campaign design.')}<p class="lead">I care less about the tool and more about what we're trying to achieve with it. These days that often means writing code with Claude: a status command for my team, a launch film rendered from HTML, a free tool someone needed. The design file is where I start, not where I stop.</p><p class="lead">Designer at work. Curious human otherwise. Usually planning a ride, playing chess, travelling, or being managed by my cat.</p></div></div><h2 class="h3">The long way round</h2><p class="lead ab-sl">Six stops between a computer science degree and building AI creative systems.</p>${story()}<h2 class="h3">Certificates</h2>${certs()}`,
// Free tools. Each runs entirely in the visitor's browser: no uploads, no server.
'/tools/image-compressor':()=>`${head('Image compressor','Make JPG, PNG and WebP images smaller, or turn them into WebP. It all happens in your browser, so your images never leave your device.')}
<div class="tk">
 <label class="drop" id="drop" for="files"><span class="drop-ic" aria-hidden="true">${SVG('<path d="M12 16V4m0 0-4 4m4-4 4 4"/><path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',26)}</span><b>Drop images here, or click to choose</b><span>JPG, PNG or WebP · up to 20 at a time</span><input type="file" id="files" accept="image/jpeg,image/png,image/webp" multiple></label>
 <div class="opts">
  <fieldset class="seg"><legend>Save as</legend><label><input type="radio" name="fmt" value="image/webp" checked><span>WebP</span></label><label><input type="radio" name="fmt" value="image/jpeg"><span>JPEG</span></label></fieldset>
  <div class="opt"><label for="q">Quality <output id="qv" for="q">80</output></label><input type="range" id="q" min="40" max="100" step="1" value="80"></div>
  <div class="opt"><label for="mw">Max width</label><select id="mw"><option value="0">Keep original</option><option>2560</option><option>1920</option><option>1600</option><option>1280</option><option>800</option></select></div>
 </div>
 <p class="tnote" id="tnote" role="status" aria-live="polite"></p>
 <div class="sum" id="sum" hidden><span id="sumt"></span><span class="sum-b"><button class="btn sm" id="clear" type="button">Clear</button><button class="btn p sm" id="all" type="button">Download all</button></span></div>
 <ol class="res" id="res"></ol>
 <figure class="cmp" id="cmp" hidden><div class="cmp-v"><img id="cmpA" alt="Original"><img id="cmpB" alt="Compressed"><span class="cmp-l">Original</span><span class="cmp-r">Compressed</span></div><input type="range" id="cmpR" min="0" max="100" value="50" aria-label="Compare original and compressed"><figcaption id="cmpC"></figcaption></figure>
</div>
<section class="tips"><h2 class="h3">Good to know</h2><div class="tip-grid">
 <div><h3>Why WebP?</h3><p>WebP files are usually 25–35% smaller than JPEGs that look the same, and every current browser shows them. Use it for anything that goes on a website.</p></div>
 <div><h3>Which quality?</h3><p>Around 80 suits photos. Screenshots and graphics with text stay crisper at 90. If you can't spot a difference in the compare view, go lower.</p></div>
 <div><h3>Resize first</h3><p>A 4000px photo in a 1200px slot wastes most of its weight. Set a max width to match where the image is shown: 1920 for full-width, 1280 or less for content.</p></div>
 <div><h3>Private by design</h3><p>Nothing is uploaded. Your browser does the work, so it's as fast as your device and works offline once the page has loaded.</p></div>
</div><p class="tool-cta">I took a landing page from 47 to 85 on PageSpeed, mostly by fixing images like this. <a href="work-with-me">Need a faster site?</a></p></section>`,
'/tools/palette-generator':()=>`${head('Palette generator','Lock the colours you love and generate the rest. Press space (or Generate) as often as you like, up to five colours. When it feels right, turn the palette into full 50–950 scales and download the lot.')}
<div class="tk">
 <div class="pbar"><button class="btn p" type="button" id="gen">Generate <kbd>space</kbd></button><button class="btn sm" type="button" id="undo" disabled>Undo</button><button class="btn sm" type="button" id="addc">+ Add colour</button><span class="pbar-h">Click a hex to copy it · 🔒 keeps a colour</span></div>
 <div class="pal" id="pal" aria-live="polite"></div>
 <section class="scales"><div class="scales-h"><h2 class="h4">Full scales</h2><p class="hint">Every colour from 50 to 950, plus a neutral grey tinted by your first colour. Rename them for your code.</p></div><div id="scales"></div>
 <div class="exp"><div class="exp-h"><div class="seg" role="tablist" aria-label="Export format"><button role="tab" type="button" data-f="css" aria-selected="true">CSS</button><button role="tab" type="button" data-f="tw" aria-selected="false">Tailwind</button><button role="tab" type="button" data-f="json" aria-selected="false">JSON</button></div><span class="exp-b"><button class="btn sm" type="button" id="cpy">Copy code</button><button class="btn sm" type="button" id="dlf">Download file</button><button class="btn p sm" type="button" id="dlp">Download PNG</button></span></div><pre class="code" id="code" tabindex="0"></pre></div></section>
 <p class="tool-cta">Got a photo you like? Try <a href="tools/image-palette">palette from image</a>. Checking text colours? Try the <a href="tools/contrast-checker">contrast checker</a>.</p>
</div>
<section class="tips"><h2 class="h3">Good to know</h2><div class="tip-grid">
 <div><h3>Lock, then explore</h3><p>Start with your brand colour, lock it, and generate. Each round picks a colour scheme (close neighbours, opposites or triads) built around what you've locked.</p></div>
 <div><h3>Even steps, not guesses</h3><p>Scales are made in OKLCH, a colour space where equal steps look equally different to the eye, so the middle shades don't turn muddy.</p></div>
 <div><h3>Your colours stay put</h3><p>Each scale is built around your exact colour: it lands on the step that matches its lightness, and the others are spaced evenly around it.</p></div>
 <div><h3>One download for everything</h3><p>CSS variables, a Tailwind block or JSON design tokens for every scale at once, or a PNG sheet for Figma and brand decks.</p></div>
</div><p class="tool-cta">Need a whole brand system, not just a palette? <a href="work-with-me">Work with me</a>.</p></section>`,
'/tools/image-palette':()=>`${head('Palette from image','Drop in a photo, screenshot or moodboard and get its main colours. Click anywhere on the image to pick an exact colour.')}
<div class="tk">
 <label class="drop slim" id="drop" for="files"><span class="drop-ic" aria-hidden="true">${SVG('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',22)}</span><b>Drop an image, or click to choose</b><span>JPG, PNG or WebP · the example below is a coffee photo</span><input type="file" id="files" accept="image/*"></label>
 <div class="ip"><div class="ip-img"><canvas id="cv" aria-label="Your image. Click to pick a colour."></canvas><span class="ip-pick" id="pick" hidden></span></div>
 <div class="ip-side"><div class="ip-h"><b>Main colours</b><label class="opt">How many <select id="k"><option>4</option><option selected>5</option><option>6</option><option>7</option></select></label></div><ol class="ip-sw" id="sw"></ol>
 <div class="ip-picked" id="picked" hidden></div>
 <div class="ip-act"><a class="btn p sm" id="toGen" href="tools/palette-generator">Open in palette generator →</a><button class="btn sm" type="button" id="cpyAll">Copy hex codes</button><button class="btn sm" type="button" id="dlp">Download PNG</button></div></div></div>
 <p class="tool-cta">Want full 50–950 scales from these? <b>Open in palette generator</b> takes them with you.</p>
</div>
<section class="tips"><h2 class="h3">Good to know</h2><div class="tip-grid">
 <div><h3>How the colours are picked</h3><p>The image is shrunk, then grouped into clusters of similar colours (k-means, in a colour space that matches how we see). The biggest groups come first.</p></div>
 <div><h3>Pick the exact pixel</h3><p>Click or tap the image to sample one spot. The picked colour can be copied or added to the palette.</p></div>
 <div><h3>Moodboards work best</h3><p>A screenshot of a moodboard or a brand photo gives a more usable palette than a busy scene with many objects.</p></div>
 <div><h3>Private by design</h3><p>Your image never leaves your device. Everything happens in your browser.</p></div>
</div></section>`,
'/tools/text-match-cut':()=>{const rad=(n,a)=>a.map(([v,l],i)=>`<label><input type="radio" name="${n}" value="${v}"${i?'':' checked'}><span>${l}</span></label>`).join(''),grp=(t,n,a)=>`<div><span class="ol" aria-hidden="true">${t}</span><fieldset class="seg"><legend>${t}</legend>${rad(n,a)}</fieldset></div>`;
 return `${head('Text match cut','Type a word or phrase and get a fast-cut video: your words stay highlighted in the same spot while made-up newspapers and web pages flash past. Free, no watermark, made in your browser.')}
<div class="tk">
 <div class="opts mc-in"><div class="opt mc-t"><label for="mcT">Your phrase</label><input id="mcT" value="Brand designer" maxlength="32" spellcheck="false" autocomplete="off"></div>${grp('Pages','mst',[['news','Newspapers'],['web','Websites'],['mix','Mix']])}</div>
 <div class="mc-grid">
  <div class="mc-stage"><canvas id="mc" width="540" height="960" aria-label="Preview of your match cut video"></canvas></div>
  <div class="mc-side">
   ${grp('Size','mar',[['9:16','9:16'],['1:1','1:1'],['16:9','16:9']])}
   <div><span class="ol" aria-hidden="true">Highlight</span><fieldset class="mc-sw"><legend>Highlight</legend>${[['#ffe45c','Yellow'],['#9ec5ff','Blue'],['#ff9fcf','Pink'],['#a6f0b4','Green'],['','None']].map(([c,l],i)=>`<label${c?'':' class="no"'}><input type="radio" name="mhl" value="${c}"${i?'':' checked'} aria-label="${l}"><span style="--c:${c||'#fff'}"></span></label>`).join('')}</fieldset></div>
   ${grp('Length','mdu',[['5','5 s'],['3','3 s'],['8','8 s']])}
   ${grp('Sound','msn',[['none','None'],['paper','Paper'],['shutter','Shutter']])}
   <div class="opt"><label for="mcs">Cuts per second <output id="mcsv" for="mcs">12</output></label><input type="range" id="mcs" min="4" max="20" step="1" value="12"></div>
   <div class="opt"><label for="mbl">Focus blur</label><input type="range" id="mbl" min="0" max="20" step="1" value="10"></div>
   <div class="mc-act"><button class="btn sm" type="button" id="mcR">Shuffle pages</button><button class="btn p sm" type="button" id="mcD">Download video</button></div>
   <p class="mc-n" id="mcN" role="status" aria-live="polite">Saves as MP4 in Chrome and Safari, WebM in Firefox.</p>
  </div>
 </div>
</div>
<section class="tips"><h2 class="h3">Good to know</h2><div class="tip-grid">
 <div><h3>What's a match cut?</h3><p>A cut that keeps one thing in the same place while everything around it changes. Your eye stays on the words, which is why these videos are so hard to scroll past.</p></div>
 <div><h3>Keep it short</h3><p>Two or three words read best at 12 cuts a second. Shorter phrases also come out bigger.</p></div>
 <div><h3>Where to post it</h3><p>9:16 for Reels, Shorts and TikTok, 1:1 or 16:9 for X and LinkedIn. Add sound in the app, or pick a cut sound here.</p></div>
 <div><h3>Every page is made up</h3><p>The papers, headlines and websites are invented on the spot, so there's nothing to license. The video is recorded in your browser; nothing is uploaded.</p></div>
</div></section>`},
'/tools/webflow-speed':()=>{const seg=(n,a,c=0)=>a.map(([v,l],i)=>`<label><input type="radio" name="${n}" value="${v}"${i===c?' checked':''}><span>${l}</span></label>`).join('');
 const I=d=>SVG(d,17),NAV=[['overview','Overview','<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'],['speed','Speed','<path d="M12 14l4-4"/><path d="M3.5 18a9 9 0 1 1 17 0"/>'],['seo','SEO','<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'],['a11y','Accessibility','<circle cx="12" cy="4.5" r="1.8"/><path d="M5 8.5l7 1.5 7-1.5M12 10v5l-3 6M12 15l3 6"/>'],['pages','Pages','<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'],['files','Files','<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>'],['site','Site data','<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>']];
 return `<div class="wfd" id="wfApp">
<aside class="wfd-side" aria-label="Webflow speed check">
 <a class="wfd-brand" href="./"><span class="dot" aria-hidden="true"></span><span>aakarsh.design</span></a>
 <p class="wfd-ttl">Webflow speed check</p>
 <nav class="wfd-nav" id="wfSide" aria-label="Report sections">${NAV.map(([id,nm,ic])=>`<button type="button" data-view="${id}" disabled>${I(ic)}<span>${nm}</span><small></small></button>`).join('')}<button type="button" class="wfd-cta" data-view="steps" disabled>${I('<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1.5 1.5L7.5 5M3.5 12l1.5 1.5 2.5-2.5M3.5 18l1.5 1.5 2.5-2.5"/>')}<span>Next 10 steps</span><small></small></button></nav>
 <div class="wfd-rec"><p class="wfd-k">Recent scans</p><ul id="wfRecent"><li class="wfd-none">Your scans show up here, saved in this browser only.</li></ul></div>
 <div class="wfd-bot"><a href="tools">${I('<path d="m15 18-6-6 6-6"/>')}<span>All free tools</span></a><a href="work-with-me">${I('<path d="M7 17 17 7M8 7h9v9"/>')}<span>Work with me</span></a></div>
</aside>
<div class="wfd-main">
 <div class="wfd-top"><p class="wfd-crumb"><a href="tools">Tools</a><i>›</i><span>Webflow speed check</span><b id="wfCrumb"></b></p><div class="wfd-tr"><button type="button" class="wfd-theme" id="wfTheme" aria-pressed="false" aria-label="Dark mode" title="Dark mode">${I('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>')}${I('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>')}</button><div class="wf-acts" id="wfActs" hidden><button class="btn sm" type="button" id="wfLink">Copy link</button><button class="btn sm" type="button" id="wfCsvOut">Download CSV</button><button class="btn sm" type="button" id="wfPdf">Save PDF</button></div></div></div>
 ${head('Webflow speed check','A free Lighthouse-style audit made for Webflow. Scan the whole site, not one page, and get a speed score, SEO and accessibility checks, and fixes in Webflow\'s own words, down to the section and class name.')}
<div class="tk">
 <form class="wf-f" id="wfF" novalidate>
  <label for="wfU">Your Webflow site</label>
  <div class="wf-in"><input id="wfU" type="url" inputmode="url" placeholder="yoursite.com" autocomplete="url" spellcheck="false"><button class="btn p" type="submit" id="wfGo">Scan site</button></div>
  <div class="wf-o"><span class="ol" aria-hidden="true">Pages to scan</span><fieldset class="seg"><legend>Pages to scan</legend>${seg('wfp',[['30','30'],['100','100'],['500','500']],1)}</fieldset><span class="wf-h">Lots of blog posts? Pick 500.</span></div>
  <div class="wf-foot"><p class="wf-try">No site handy? Try ${['webflow.com','relume.io','finsweet.com'].map(s=>`<button type="button" class="wf-ex" data-try="${s}">${s}</button>`).join('')}</p><label class="wf-up" id="wfDrop" title="In Webflow: Site settings → Site usage → pick a date range → download CSV. Read on your device, never uploaded.">${SVG('<path d="M12 16V4m0 0-4 4m4-4 4 4"/><path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',15)}<span>Add bandwidth CSV</span><input type="file" id="wfFile" accept=".csv,text/csv" aria-describedby="wfUpH"></label><span class="sr" id="wfUpH">Optional. Webflow's bandwidth report: Site settings, Site usage, download CSV. It's read on your device, never uploaded.</span></div>
  <div class="wf-pb" id="wfPb" hidden><i id="wfP"></i></div><p class="wf-st" id="wfS" role="status" aria-live="polite"></p>
 </form>
 <div class="wf-intro" id="wfIntro">${[['The whole site, not one page','Up to 500 pages in one go, blog posts included. Lighthouse checks one address at a time.'],['Same site, same score','It reads what your site actually sends instead of simulating a slow phone, so the score doesn\'t jump between runs.'],['Fixes in Webflow\'s words','Each check names the panel or setting to change, and points to the page, section and class.'],['Speed, SEO and accessibility','Heavy files, broken links, duplicate titles, an indexable staging site, missing alt text and form labels.']].map(([t,p])=>`<div><b>${t}</b><p>${p}</p></div>`).join('')}</div>
 <section class="wf-r" id="wfR" hidden aria-label="Report">
  <div class="wfo" id="wfOv">
   <div class="wf-score" id="wfScore"></div>
   <div class="wfc wfo-bd" id="wfBd"></div>
   <div class="wfo-tiles" id="wfTiles"></div>
   <section class="wf-risks" id="wfRisk" aria-label="Issues to fix first"></section>
   <section class="wf-next" id="wfNext" aria-label="Next steps"></section>
   <section class="wf-call" id="wfCall" aria-label="Next 10 steps"></section>
   <div class="wfc wfo-pages" id="wfPt"></div>
  </div>
  <div class="wf-dh"><h2 class="h3" id="wfDhT">Full analysis</h2></div>
  <div class="wf-nav" id="wfNav"><div class="wf-tabs" role="tablist" aria-label="Report sections" id="wfTabs"></div></div>
  ${['speed','seo','a11y'].map((id,i)=>`<div class="wf-pan" id="wfpan-${id}" role="tabpanel" aria-labelledby="wft-${id}"${i?' hidden':''}></div>`).join('')}
  <div class="wf-pan" id="wfpan-pages" role="tabpanel" aria-labelledby="wft-pages" hidden><div class="wf-bar"><select id="wfSec" aria-label="Part of the site"></select><select id="wfSort" aria-label="Sort pages"><option value="w">Heaviest first</option><option value="i">Most issues first</option><option value="a">A to Z</option></select><input id="wfPQ" type="search" placeholder="Find a page" aria-label="Find a page"></div><ol class="wf-l" id="wfPl"></ol><button class="btn sm" type="button" id="wfPMore" hidden>Show all</button></div>
  <div class="wf-pan" id="wfpan-files" role="tabpanel" aria-labelledby="wft-files" hidden><div class="wf-sum" id="wfSum"></div><div class="wf-bar"><fieldset class="seg"><legend>Show</legend>${seg('wfk',[['all','All'],['image','Images'],['video','Videos'],['lottie','Lottie'],['font','Fonts'],['code','Code']])}</fieldset><input id="wfQ" type="search" placeholder="Find a file name" aria-label="Find a file name"></div><ol class="wf-l" id="wfL"></ol><button class="btn sm" type="button" id="wfMore" hidden>Show all</button></div>
  <div class="wf-pan" id="wfpan-site" role="tabpanel" aria-labelledby="wft-site" hidden><div class="wfo-side"><div class="wf-card" id="wfG" hidden></div><div class="wf-card" id="wfAuth"></div><div class="wf-card" id="wfBw"></div></div><div class="wf-ov" id="wfSiteB"></div></div>
  <div class="wf-pan" id="wfpan-steps" role="tabpanel" aria-labelledby="wft-steps" hidden></div>
 </section>
 <section class="wf-r" id="wfC" hidden aria-label="Bandwidth from your CSV"><h2 class="h3">What's using your bandwidth</h2><p class="wf-note" id="wfCh"></p><ol class="wf-l wf-cl" id="wfCl"></ol></section>
</div>
<section class="tips"><h2 class="h3">How it works</h2><div class="tip-grid">
 <div><h3>How the score works</h3><p>Each check scores from 0 to 100 by how much it affects the site, and each category averages its checks. The speed score is the average of Images, Video &amp; animation, Loading, and Fonts &amp; code. SEO and accessibility are scored on their own.</p></div>
 <div><h3>Why it differs from Lighthouse</h3><p>Lighthouse loads one page on a simulated slow phone and times it, so its score moves between runs. This reads every page's code and files directly. Use both: this says what to fix, Lighthouse how it feels.</p></div>
 <div><h3>Authority, for free</h3><p>Moz DA and Ahrefs DR are paid. The Site data tab shows the free Tranco rank instead: where the site sits among the top million by popularity, with its 30-day trend.</p></div>
 <div><h3>Real visitors</h3><p>When available, the Site data tab also shows Core Web Vitals from real Chrome visitors over the last 28 days, the numbers Google uses for ranking.</p></div>
 <div><h3>What it can't see</h3><p>It doesn't run the site's scripts, so files loaded later by interactions or Lottie may be missed. Page weight counts every file a page references, at full size.</p></div>
 <div><h3>Private and free</h3><p>No sign-up. Up to 500 pages a scan. Your bandwidth CSV is read in your browser and never uploaded.</p></div>
</div></section>
<section class="tips"><h2 class="h3">Make a Webflow site faster</h2><div class="tip-grid">
 <div><h3>Convert images to WebP</h3><p>Select images in the Assets panel and convert them to WebP or AVIF. Same look, often half the size. Upload at the largest size they're shown, usually 1920 px wide or less.</p></div>
 <div><h3>Go easy on background videos</h3><p>Keep them under 2–3 MB and a few seconds long. A desktop and a mobile copy of the same section can mean the video downloads twice.</p></div>
 <div><h3>Lazy load below the fold</h3><p>Leave images set to lazy load, except the first one people see, which should load eagerly. CSS background images can't lazy load, so use Image elements where you can.</p></div>
 <div><h3>Trim Lottie files</h3><p>Lotties with embedded images can weigh more than a video. Remove the images, simplify the paths, and only autoplay what's on screen.</p></div>
 <div><h3>Fewer fonts and weights</h3><p>Every weight is another file. Upload WOFF2, keep to two or three weights, and don't load a Google Font you've also uploaded.</p></div>
 <div><h3>Check your custom code</h3><p>Chat widgets, tag managers and embeds in site settings often cost more than images. Load them after the page, or on interaction.</p></div>
</div></section>
</div>
</div>`},
'/tools/style-guide':()=>`${head('Style guide from any website','Paste a website and get its colours, fonts and type sizes on one clean sheet. Copy it into Figma as editable layers, download it as an image, or copy it as CSS variables.')}
<div class="tk">
 <form class="wf-f" id="sgF" novalidate>
  <label for="sgU">Website</label>
  <div class="wf-in"><input id="sgU" type="url" inputmode="url" placeholder="yoursite.com" autocomplete="url" spellcheck="false"><button class="btn p" type="submit" id="sgGo">Get style guide</button></div>
  <p class="wf-try">Try ${['linear.app','stripe.com','aakarsh.design'].map(s=>`<button type="button" class="wf-ex" data-try="${s}">${s}</button>`).join('')}</p>
  <p class="wf-st" id="sgS" role="status" aria-live="polite"></p>
 </form>
 <div class="wf-intro sg-intro" id="sgIntro">${[['Colours','The brand colours and neutrals the site really uses, ranked by how often.'],['Typefaces','Heading and body fonts with their weights, drawn in the real fonts when they load.'],['Ready for Figma','One click copies the sheet as SVG. Paste it into Figma and every swatch and label stays editable.']].map(([t,p])=>`<div><b>${t}</b><p>${p}</p></div>`).join('')}</div>
 <section class="sg-r" id="sgR" hidden aria-label="Style guide">
  <div class="sg-bar"><button class="btn sm p" type="button" id="sgSvg">Copy SVG for Figma</button><button class="btn sm" type="button" id="sgPng">Download PNG</button><button class="btn sm" type="button" id="sgCss">Copy CSS variables</button></div>
  <div class="sg-frame"><canvas id="sgC" role="img" aria-label="Style guide sheet"></canvas></div>
  <p class="wf-fine" id="sgN"></p>
 </section>
</div>`,
'/tools/link-preview':()=>`${head('Link preview checker','See how a link looks when it\'s shared on LinkedIn, X, Facebook, Slack, WhatsApp, iMessage and in Google, before anyone else does. Then fix the title, description and image, with steps for Webflow.')}
<div class="tk">
 <form class="wf-f" id="lpF" novalidate>
  <label for="lpU">Page to check</label>
  <div class="wf-in"><input id="lpU" type="url" inputmode="url" placeholder="yoursite.com/blog/post" autocomplete="url" spellcheck="false"><button class="btn p" type="submit" id="lpGo">Check link</button></div>
  <p class="wf-try">Try ${['aakarsh.design','webflow.com','linear.app'].map(s=>`<button type="button" class="wf-ex" data-try="${s}">${s}</button>`).join('')}</p>
  <p class="wf-st" id="lpS" role="status" aria-live="polite"></p>
 </form>
 <div class="wf-intro" id="lpIntro">${[['Seven previews at once','LinkedIn, X, Facebook, Slack, WhatsApp, iMessage and Google, side by side.'],['Checks that matter','Missing tags, images that get cropped or shrink to a thumbnail, titles that get cut off.'],['Try before you change','Edit the title, description and image here and watch every preview update.'],['Fixes for Webflow','On Webflow sites, each fix names the setting to change. Elsewhere, you get the exact tags.']].map(([t,p])=>`<div><b>${t}</b><p>${p}</p></div>`).join('')}</div>
 <section class="lp-r" id="lpR" hidden aria-label="Link preview">
  <div class="lp-head" id="lpHead"></div>
  <div class="lp-grid">
   <div class="lp-pv" id="lpPv"></div>
   <aside class="lp-side">
    <div class="wf-card"><h3>Checks</h3><ol class="lp-cl" id="lpC"></ol></div>
    <div class="lp-col"><div class="wf-card" id="lpE"><h3>Try a change</h3><p class="wf-note">Edits only change the previews here. Nothing is saved to your site.</p>
     <label class="lp-f">Title<input id="lpEt" type="text"></label><label class="lp-f">Description<textarea id="lpEd" rows="3"></textarea></label><label class="lp-f">Image address<input id="lpEi" type="url" spellcheck="false"></label>
     <p class="wf-fine" id="lpEc"></p><p class="wf-act"><button type="button" class="btn sm" id="lpReset">Reset</button><button type="button" class="btn sm" id="lpCopy">Copy meta tags</button></p><pre class="lp-tags" id="lpTags"></pre></div>
    <div class="wf-card"><h3>Still seeing the old preview?</h3><p class="wf-note">Apps keep a copy of each link's preview. After you publish a change, ask them to read the page again:</p><ul class="lp-links"><li><a href="https://www.linkedin.com/post-inspector/" target="_blank" rel="noopener">LinkedIn Post Inspector ↗</a></li><li><a href="https://developers.facebook.com/tools/debug/" target="_blank" rel="noopener">Facebook Sharing Debugger ↗</a></li></ul><p class="wf-fine">X, Slack and WhatsApp refresh on their own, usually within a day.</p></div></div>
   </aside>
  </div>
 </section>
</div>
<section class="tips"><h2 class="h3">Share images that work everywhere</h2><div class="tip-grid">
 <div><h3>1200 × 630, always</h3><p>That's 1.91 : 1, the shape LinkedIn, Facebook, Slack and iMessage use. X crops a little more, to 2 : 1, so keep text and logos away from the top and bottom edges.</p></div>
 <div><h3>Big, few words</h3><p>Previews show up small in feeds and chats. Use one short line in large type, or no text at all and a strong image.</p></div>
 <div><h3>Keep it light</h3><p>Save share images as JPG or WebP under 300 KB. Heavy images load slowly and some apps skip them.</p></div>
 <div><h3>One per page</h3><p>In Webflow, every static page has its own Open Graph image, and CMS templates can bind one to an image field, so each blog post shares with its own cover.</p></div>
</div></section>`,
'/tools/streaks':()=>`${head('Streaks','Training streaks, XP and badges from your Garmin watch. Gym, runs, sleep and recovery, turned into a game you keep coming back to. Free.','<div class="btns"><a class="btn p" href="files/streaks.apk" download>Download for Android (APK, 1.9 MB)</a><a class="btn" href="https://streaks.aakarsh.design/demo" target="_blank" rel="noopener">Try the demo ↗</a></div>')}
<div class="fs-show">
 <figure class="fs-vid"><img src="images/tools/streaks/today.jpg" alt="Streaks Today screen: weekly progress ring, today's gym, run, sleep and weigh-in tiles, and a week calendar" width="540" height="1169"><figcaption>The Today screen: what's done this week, what's left, and which streaks are safe.</figcaption></figure>
 <div class="fs-side">
  <dl class="facts"><div><dt>Works with</dt><dd>The Garmin Connect™ app</dd></div><div><dt>Tracks</dt><dd>Gym, runs, sleep, recovery</dd></div><div><dt>Runs on</dt><dd>Android app, or any browser</dd></div><div><dt>Price</dt><dd>Free</dd></div></dl>
  <div class="fs-styles st-2">${[['badges','Badges screen: level, XP and the next badge tiers to unlock'],['trends','Trends screen: sessions per week and run distance charts']].map(s=>`<img src="images/tools/streaks/${s[0]}.jpg" alt="${s[1]}" width="540" height="1169" loading="lazy">`).join('')}</div>
  <p class="fs-note">No Garmin handy? <a href="https://streaks.aakarsh.design/demo" target="_blank" rel="noopener">Try the demo</a> with sample data first. I built Streaks for my own training, then opened it up. It reads only what you choose to share from Garmin Connect, and every screen says which watch the data came from.</p>
 </div>
</div>
<section class="fs-sec"><h2 class="h3">How it works</h2><ol class="steps">
 <li><b>Connect Garmin</b><span>Sign in with your Garmin account and choose what to share. No new password to make.</span></li>
 <li><b>Sync your watch</b><span>New workouts, sleep and health data arrive in Streaks a few minutes after each Garmin Connect sync. Nothing to log by hand.</span></li>
 <li><b>Keep the streaks</b><span>Weekly gym and Zone 2 run targets, nights of 7h+ sleep, and a momentum chain that a second rest day breaks.</span></li>
 <li><b>Level up</b><span>Every session earns XP, with a bonus for training early. Badges for distance, strength, sleep, recovery and more keep tiering up.</span></li>
</ol></section>
<section class="fs-sec" id="install"><h2 class="h3">Install it</h2><div class="tip-grid">
 <div><h3>Android</h3><p>Download the APK above and open it. Android asks once to allow installs from your browser; allow it, install, then tap Connect Garmin.</p></div>
 <div><h3>iPhone</h3><p>Open <a href="https://streaks.aakarsh.design" target="_blank" rel="noopener">streaks.aakarsh.design</a> in Safari, tap Share, then Add to Home Screen. It opens like an app.</p></div>
 <div><h3>Any computer</h3><p>Use it in the browser at the same address. Your streaks follow your Garmin account across devices.</p></div>
 <div><h3>Check the download</h3><p>SHA-256 of <code>streaks.apk</code>:<br><code style="word-break:break-all">cc124f3cec317fb98f9349a1bfaeec0ecddbe76d33d1a84a7cfef2f5ba269621</code></p></div>
</div></section>
<section class="tips"><h2 class="h3">Good to know</h2><div class="tip-grid">
 <div><h3>Built on Garmin's developer program</h3><p>Streaks gets your data through the Garmin Connect Developer Program, which lets apps receive what people choose to share from Garmin Connect.</p></div>
 <div><h3>It starts from today</h3><p>Garmin sends new data from the day you connect, so your first streaks build from there. Past workouts don't come across.</p></div>
 <div><h3>Your data, your call</h3><p>Disconnect stops Garmin sharing and deletes your Garmin data straight away. Delete removes everything. <a href="https://streaks.aakarsh.design/privacy" target="_blank" rel="noopener">Privacy</a></p></div>
 <div><h3>Early days</h3><p>It's free and I'm adding to it. Found a bug or want a badge? <a href="contact?s=${encodeURIComponent('Streaks')}">Tell me</a>.</p></div>
</div></section>
<p class="fs-note st-tm">Garmin, Garmin Connect and Forerunner are trademarks of Garmin Ltd. or its subsidiaries. Streaks is an independent app and isn't made, sponsored or endorsed by Garmin.</p>`,
'/tools/faceless-shorts':()=>`${head('Faceless Shorts pipeline','Run a YouTube Shorts channel as a production line, not one video at a time. A free kit for Claude Code: slate, scripts, cloned voices, render, QA and scheduled uploads.','<div class="btns"><a class="btn p" href="files/faceless-shorts-pipeline.zip" download>Download the kit (ZIP, 3 MB)</a><a class="btn" href="tools/faceless-shorts#setup">How to set it up</a></div>')}
<div class="fs-show">
 <figure class="fs-vid"><video src="images/tools/faceless-shorts/sample.mp4" poster="images/tools/faceless-shorts/poster.jpg" controls playsinline preload="none" width="540" height="960"></video><figcaption>Episode 1 of <i>Gerald Has 3 Days</i>, made by this pipeline. Script, voices, animation and music, start to finish.</figcaption></figure>
 <div class="fs-side">
  <dl class="facts"><div><dt>Slate</dt><dd>20 shows × 10 episodes</dd></div><div><dt>Output</dt><dd>5 Shorts a day, under 30 s</dd></div><div><dt>Styles</dt><dd>Toy 3D, crayon, sticker</dd></div><div><dt>Cost to run</dt><dd>Free (local voices and render)</dd></div></dl>
  <div class="fs-styles">${['toy3d','crayon','sticker'].map(s=>`<img src="images/tools/faceless-shorts/${s}.jpg" alt="Cover frame in the ${s} style" width="540" height="960" loading="lazy">`).join('')}</div>
  <p class="fs-note">Most free faceless-Shorts tools make one video from one prompt. This one runs the whole channel, and it's split so you can hand each step to someone else.</p>
 </div>
</div>
<section class="fs-sec"><h2 class="h3">How it runs</h2><ol class="steps">
 <li><b>Slate</b><span>One file lists every show: posting lane, round, style, narrator, premise. The calendar is worked out from it, so a missing episode leaves a gap instead of shifting everything after it.</span></li>
 <li><b>Arc, then scripts</b><span>Each show gets a 10-episode arc. Claude Code writes every script with the included comedy skill: 6 to 9 lines, 60 to 75 words, then vets it against a checklist.</span></li>
 <li><b>Voice</b><span>Each line is voiced in its character's cloned voice, locally with Chatterbox. Lines are cached, so fixing one joke re-voices only that line.</span></li>
 <li><b>Render</b><span>Each episode is an HTML animation rendered to MP4, with music, loudness set to −14 LUFS, and kept under 30 seconds. About a minute per Short.</span></li>
 <li><b>QA contact sheet</b><span>Check stills from one episode per style, then every 10th render, on one sheet instead of watching 200 videos.</span></li>
 <li><b>Scheduled upload</b><span>Videos go to YouTube as private with a publish time, one playlist per show. Nothing goes public by hand.</span></li>
</ol></section>
<section class="fs-sec" id="setup"><h2 class="h3">Set it up</h2><div class="tip-grid">
 <div><h3>What you need</h3><p>A Mac with Apple Silicon, Python 3.12, Node 18+, ffmpeg and Claude Code. On other machines, swap the voice model in <code>tools/voice.py</code> for any local text-to-speech.</p></div>
 <div><h3>Install</h3><p>Unzip, then run <code>tools/setup.sh</code>. It sets up Python, the render CLI and the animation library. About 20 minutes.</p></div>
 <div><h3>Make it yours</h3><p>Fill in <code>channel.json</code> (name, handle, start date, time zone, posting times), add a 6 to 12 second voice clip per character, and swap the example shows for your own.</p></div>
 <div><h3>Uploads</h3><p>Bring your own Google Cloud OAuth client as <code>client_secret.json</code>. The first upload asks you to sign in. The README walks through every step.</p></div>
</div></section>
<section class="tips"><h2 class="h3">Good to know</h2><div class="tip-grid">
 <div><h3>Bring your own voices</h3><p>No voices ship with the kit. Record clips yourself or use voices you have the rights to clone.</p></div>
 <div><h3>The quota is the bottleneck</h3><p>YouTube's default API quota allows about 6 uploads a day. The uploader stops at the limit and carries on next run.</p></div>
 <div><h3>Keep every episode original</h3><p>Since July 2026 YouTube demonetises channels that look templated. Different stories and shots every episode, not swapped words.</p></div>
 <div><h3>Free, MIT licensed</h3><p>Use it, change it, run your own channel with it. Third-party parts and their licenses are listed in the kit.</p></div>
</div></section>`,
'/tools/contrast-checker':()=>`${head('Contrast checker','Check whether text is readable on its background, against the WCAG 2.2 standards. If it fails, get the nearest colour that passes.')}
<div class="tk">
 <div class="opts cc-in">${cfield('fg','Text','#5b6170')}<button class="btn sm swap" type="button" id="swap" aria-label="Swap text and background">⇄ Swap</button>${cfield('bg','Background','#ffffff')}</div>
 <div class="cc-grid">
  <div class="cc-prev" id="prev"><p class="cc-k">Preview</p><h3>Readable type is good design</h3><p>Body text needs a contrast ratio of at least 4.5:1. Large text, 24px and up or 18.5px bold, needs 3:1.</p><span class="cc-btn">Button label</span></div>
  <div class="cc-res"><p class="cc-k">Contrast ratio</p><p class="ratio" id="ratio" aria-live="polite">–</p><ul class="checks" id="checks"></ul><div class="fix" id="fix" hidden></div></div>
 </div>
 <p class="tool-cta">Building a full set of colours? Try the <a href="tools/palette-generator">palette generator</a>.</p>
</div>
<section class="tips"><h2 class="h3">Good to know</h2><div class="tip-grid">
 <div><h3>What AA and AAA mean</h3><p>AA is the level most laws and style guides ask for: 4.5:1 for body text, 3:1 for large text. AAA is stricter, 7:1 and 4.5:1.</p></div>
 <div><h3>Buttons and icons count too</h3><p>Borders, icons and focus rings need 3:1 against what's next to them, so people can see what they can click.</p></div>
 <div><h3>Grey on grey is the usual culprit</h3><p>Light grey captions and placeholder text fail most often. Nudge them darker until they pass; it rarely changes the look.</p></div>
 <div><h3>How the fix works</h3><p>When a pair fails, the checker keeps your text colour's hue and adjusts only its lightness until it passes, so it still feels like your colour.</p></div>
</div></section>`,
'/contact':()=>`${head('Say hi','Hiring, or working on a brand, website or campaign that needs clearer design? Tell me a little about it and I\'ll reply within two working days.')}<div class="contact"><form id="cf" class="panel form" novalidate><div class="f2"><label>Name<input name="name" required autocomplete="name"></label><label>Email<input name="email" type="email" required autocomplete="email"></label></div><div class="f2"><label><span>Phone <span class="opt">optional</span></span><input name="phone" type="tel" autocomplete="tel"></label><label>Looking for<select name="service">${['Not sure yet',INVITE.t,...SERVICES.map(x=>x.t),'Full-time role'].map(o=>`<option>${o}</option>`).join('')}</select></label></div><label>About the project<textarea name="message" rows="5" required placeholder="What you're building, timeline, budget range"></textarea></label><input type="text" name="_honey" class="sr" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn p" type="submit">Send message</button><p class="fmsg" id="fmsg" role="status" aria-live="polite"></p></form><div class="elsewhere"><h2>Or reach me directly</h2><a href="mailto:aakarshbiju@gmail.com">aakarshbiju@gmail.com</a>${SOCIAL.map(s=>`<a href="${s[1]}" target="_blank" rel="noopener">${s[0]} ↗</a>`).join('')}</div></div>`
};

// Case-study template: summary, facts, cover, then Challenge → Approach → Solution → Result, captioned gallery, next project.
// Every section is optional, so a project shows only what its data has.
function caseStudy(p){
 // Images listed in p.small (1-based) sit side by side: runs of 2 or 4 go two to a row, a run of 3 goes three.
 const sm=new Set(p.small||[]),run=j=>{let a=j,b=j;while(sm.has(a-1))a--;while(sm.has(b+1))b++;return b-a+1};
 const span=j=>sm.has(j)?` class="s${run(j)===3?3:2}"`:'';
 const imgs=p.n?Array.from({length:p.n},(_,i)=>`images/projects/${p.id}/${i+1}.jpg`):[];
 const src=p.src&&(p.src.includes('behance')?'Behance':'Dribbble');
 const live=p.live?`<a class="btn p sm" href="${p.live}" target="_blank" rel="noopener">${p.live.includes('figma')?'Get the Figma file':'Visit live site'} ↗</a>`:'';
 const facts=[['Role',p.me],['Timeline',p.when],['Tools',p.tools],['Deliverables',p.made&&p.made.join(', ')]].filter(f=>f[1]);
 const how=p.how?`<ol class="steps">${p.how.map(h=>`<li><b>${h[0]}</b><span>${h[1]}</span></li>`).join('')}</ol>`:p.role?`<p>${p.role}</p>`:'';
 const sol=`<p>${p.out}</p>${p.key?`<ul class="keys">${p.key.map(k=>`<li>${k}</li>`).join('')}</ul>`:''}${p.freebie?`<p><a href="${p.freebie}" target="_blank" rel="noopener">Get the Figma file ↗</a></p>`:''}`;
 const S=[['The challenge',p.ctx&&`<p>${p.ctx}</p>`],['Approach',how],['The solution',sol],['Result',p.res&&`<p>${p.res}</p>`]].filter(x=>x[1]);
 const i=PROJECTS.indexOf(p),nx=PROJECTS[(i+1)%PROJECTS.length];
 return `<a class="back" href="projects" data-back>${SVG(ICON.back,16)}All projects</a><header class="ph-head"><p class="kicker">${p.ty}${p.date?` · ${p.date}`:''}</p><h1 class="cs-t">${p.t}</h1><p class="lead">${p.s}</p>${live||src?`<div class="btns">${live}${src?`<a class="btn sm" href="${p.src}" target="_blank" rel="noopener">View on ${src} ↗</a>`:''}</div>`:''}</header>${facts.length?`<dl class="facts">${facts.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>`:''}${p.video?`<div class="cs-cover"><video data-loop src="images/projects/${p.id}/${p.video}" poster="images/projects/${p.id}/poster.jpg" width="1280" height="720" autoplay muted loop playsinline preload="metadata" disablepictureinpicture disableremoteplayback controlslist="nodownload noplaybackrate noremoteplayback" aria-label="${p.t}, short clip from the launch film"></video></div>${p.ask?`<p class="cs-ask"><a class="wlink" href="contact">${p.ask} →</a></p>`:''}`:`<div class="cs-cover"><img src="${cover(p)}" srcset="${coverSet(p)}" sizes="(max-width:760px) 100vw, 1200px" width="1200" height="900" alt="${p.t}, cover" fetchpriority="high"></div>`}<div class="cs">${S.map(s=>`<section class="sec"><h2>${s[0]}</h2><div>${s[1]}</div></section>`).join('')}</div>${p.toolCards?`<section class="cs-tools"><h2>Try the tools</h2><p>They're live and free. Open any of them; nothing to sign up for.</p><div class="ttools lt">${FREE.map(toolTile).join('')}</div></section>`:''}${p.embed?`<div class="embed"><iframe src="${p.embed}" title="${p.t} interactive prototype" loading="lazy" allowfullscreen></iframe></div>`:''}${imgs.length?`<div class="gallery">${imgs.map((src,j)=>`<figure${span(j+1)}><img src="${src}" alt="${p.cap&&p.cap[j]||`${p.t}, image ${j+1}`}" loading="lazy">${p.cap&&p.cap[j]?`<figcaption>${p.cap[j]}</figcaption>`:''}</figure>`).join('')}</div>`:''}<a class="nextp" href="projects/${nx.id}"><img src="${coverSm(nx)}" width="600" height="450" alt="" loading="lazy"><span><small>Next project</small><b>${nx.t}</b><em>${nx.ty}</em></span>${SVG(ICON.arrow,22)}</a>`;
}

// Unknown routes (old links, typos) get an honest page instead of quietly showing the home page.
const notFound=()=>`${head('This page wandered off','The link might be old, or I moved things around. Here\'s some work to look at instead.','<div class="btns"><a class="btn p" href="./">Back home</a><a class="btn" href="contact">Say hi</a></div>')}<div class="tiles">${PROJECTS.slice(0,4).map(tile).join('')}</div>`;
const TITLES={'/tools':'Free design tools','/tools/streaks':'Streaks: training streaks for Garmin','/tools/faceless-shorts':'Free faceless Shorts pipeline','/tools/style-guide':'Free style guide from any website','/tools/link-preview':'Free link preview checker','/tools/webflow-speed':'Free Webflow speed check','/tools/text-match-cut':'Free text match cut video maker','/tools/image-palette':'Free palette from image','/tools/palette-generator':'Free colour palette generator','/tools/contrast-checker':'Free colour contrast checker','/tools/image-compressor':'Free image compressor and WebP converter','/projects':'Projects','/experience':'Experience','/work-with-me':'Work with me','/writing':'Writing','/freebies':'Freebies','/about':'About','/contact':'Contact','/404':'Page not found'};
// Resolve a route (e.g. /projects/bitespeed) to its key, project, page content and header links.
function page(h){
 let html,key=h;
 const m=h.match(/^\/projects\/([\w-]+)/);let proj;
 if(m){proj=PROJECTS.find(x=>x.id===m[1]);key='/projects';if(proj)html=caseStudy(proj)}
 if(h==='/board')key='/';
 if(h==='/community')key='/freebies';
 if(key==='/services')key='/work-with-me';
 if(!html){if(V[key]&&!(m&&!proj))html=V[key]();else{key='/404';html=notFound()}}
 const nav=N.map(n=>`<a href="${n[1]}"${n[2]?' class="m-only"':''}${'/'+n[1]===key||key.startsWith('/'+n[1]+'/')?' aria-current="page"':''}>${n[0]}</a>`).join('');
 return {key,proj,html:webp(html),nav,brands:webp(brands()),dark:key==='/'};
}

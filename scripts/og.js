/* Makes the 1200×630 share images (images/og/<page>.jpg) that X, LinkedIn and WhatsApp show for each page.
   Run after changing a project title, type or cover:  node scripts/og.js   then  node scripts/build-pages.js
   Needs Playwright: run  npm run setup  once (installs it from package.json, plus its Chromium). The build falls back to the cover
   or portrait for any page without one, so skipping this never breaks the site.
   Cards whose text, image and template haven't changed are skipped (images/og/manifest.json), so re-running is cheap
   and doesn't create a new commit every time. */
const fs=require('fs'),path=require('path');
let chromium;
try{({chromium}=require(process.env.PLAYWRIGHT||'playwright'))}catch(e){
 console.error('scripts/og.js needs Playwright. In this folder run:  npm run setup   (once), then  node scripts/og.js');process.exit(1)}
const root=path.join(__dirname,'..');
const src=f=>fs.readFileSync(path.join(root,f),'utf8');
const {PROJECTS,COMMUNITY}=new Function(src('js/data.js')+';return {PROJECTS,COMMUNITY}')();
const crypto=require('crypto');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');

// [file name, tag, headline, image, image caption]. Pages share the portrait; projects show their cover.
// Look matches the Dec 2026 site: white, Funnel Display, charcoal text with a cobalt glow, tilted portrait card.
const ME=['images/board/me.jpg',"hi, that's me"];
const cards=[
 ['home','Brand & Creative Lead at BiteSpeed','I build the brands, and the AI creative systems, that make ads pull their weight.',...ME],
 ['projects',`${PROJECTS.length} projects`,'AI creative systems, tools, brand and web design',...ME],
 ['experience','BiteSpeed · CloudEagle.ai · Hexnode','From brand design to 1,000+ AI video ads',...ME],
 ['work-with-me','for agencies','Freelance brand, web and Webflow design for your clients',...ME],
 ['tools','free forever','Free tools for designers and marketers',...ME],
 ['streaks','free app · Android and browser','Training streaks, XP and badges from your Garmin','images/tools/streaks/card.jpg',''],
 ['faceless-shorts','free kit for Claude Code','Run a YouTube Shorts channel as a production line','images/tools/faceless-shorts/card.jpg',''],
 ['style-guide','free tool','Any website\'s colours and fonts, on one sheet',...ME],
 ['link-preview','free tool','See how your link looks before anyone shares it',...ME],
 ['webflow-speed','free tool','A Lighthouse-style audit made for Webflow sites',...ME],
 ['text-match-cut','free tool','Your phrase, highlighted on page after page',...ME],
 ['image-compressor','free tool','Compress images and convert to WebP, in your browser',...ME],
 ['palette-generator','free tool','Lock the colours you love, generate the rest',...ME],
 ['image-palette','free tool','Pull the main colours out of any photo',...ME],
 ['contrast-checker','free tool','Is your text readable? Check it against WCAG',...ME],
 ['writing','on Medium','Longer thoughts on design and the occasional expensive mistake',...ME],
 ['freebies',`${COMMUNITY.length} free Figma files`,'Free files to duplicate, take apart and reuse',...ME],
 ['about','about','I build the systems behind the work.',...ME],
 ['contact','say hi','Hiring, or working on a brand, website or campaign?',...ME],
 ...PROJECTS.map(p=>[p.id,p.ty,p.t,`images/projects/${p.id}/cover.jpg`,''])];

const page=([,tag,title,img,cap])=>{const fs_=title.length>70?54:title.length>44?62:title.length>28?70:78;return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="css/fonts.css"><style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;background:#fff;color:#2b2c2e;font-family:'Funnel Sans';display:grid;grid-template-columns:1fr auto;align-items:center;gap:56px;padding:64px 72px;position:relative}
body::before{content:'';position:absolute;inset:0;background:radial-gradient(520px 360px at 18% 70%,rgba(47,86,245,.10),transparent 70%),radial-gradient(420px 320px at 85% 15%,rgba(64,200,255,.10),transparent 70%);z-index:-1}
.who{display:flex;align-items:center;gap:12px;font-size:22px;color:#6d7075}.who b{color:#2b2c2e;font-weight:600}
.dot{width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#b7c6ff,#3a5cff 55%,#1a2fc2)}
.tag{margin:44px 0 16px;font-size:21px;font-weight:600;color:#2f56f5;letter-spacing:.01em}
h1{font-family:'Funnel Display';font-weight:600;font-size:${fs_}px;line-height:1.04;letter-spacing:-.04em;max-width:${cap?660:600}px;text-wrap:balance;
 background:linear-gradient(100deg,#2b2c2e 0%,#2b2c2e 52%,#2f56f5 78%,#40c8ff 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.url{margin-top:36px;font-size:21px;font-weight:600;color:#2b2c2e}
.pic{padding:${cap?10:12}px;background:#fff;border-radius:${cap?26:22}px;box-shadow:0 0 0 1px rgba(0,0,0,.07),0 30px 60px -24px rgba(0,0,0,.35);transform:rotate(${cap?3:2}deg)}
img{display:block;width:${cap?300:460}px;aspect-ratio:${cap?'4/5':'4/3'};object-fit:cover;object-position:50% 25%;border-radius:${cap?18:14}px}
.cap{font:500 13px/1 'Geist Mono';letter-spacing:.06em;text-transform:uppercase;color:#6d7075;text-align:center;padding:12px 0 4px}
</style></head><body><div><div class="who"><i class="dot"></i><b>Aakarsh B</b>· AI creative technologist</div>
<p class="tag">${esc(tag)}</p><h1>${esc(title)}</h1><div class="url">aakarsh.design</div></div>
<div class="pic"><img src="${img}" alt="">${cap?`<div class="cap">${esc(cap)}</div>`:''}</div></body></html>`};

(async()=>{
 fs.mkdirSync(path.join(root,'images/og'),{recursive:true});
 const mf=path.join(root,'images/og/manifest.json');
 let seen={};try{seen=JSON.parse(fs.readFileSync(mf,'utf8'))}catch(e){}
 const hash=c=>crypto.createHash('sha1').update(page(c)).update(fs.readFileSync(path.join(root,c[3]))).update(src('css/fonts.css')).digest('hex').slice(0,16);
 const todo=cards.filter(c=>seen[c[0]]!==hash(c)||!fs.existsSync(path.join(root,`images/og/${c[0]}.jpg`)));
 if(!todo.length){console.log('Share cards: all up to date');return}
 const tmp=path.join(root,'.og-tmp.html');
 const b=await chromium.launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
 const pg=await b.newPage({viewport:{width:1200,height:630}});
 try{
  for(const c of todo){
   fs.writeFileSync(tmp,page(c));
   await pg.goto('file://'+tmp);await pg.evaluate(()=>document.fonts.ready);await pg.waitForLoadState('networkidle');
   await pg.screenshot({path:path.join(root,`images/og/${c[0]}.jpg`),type:'jpeg',quality:86});
   console.log('images/og/'+c[0]+'.jpg');seen[c[0]]=hash(c);
  }
  fs.writeFileSync(mf,JSON.stringify(seen,null,1)+'\n');
 }finally{fs.rmSync(tmp,{force:true});await b.close()}
})();

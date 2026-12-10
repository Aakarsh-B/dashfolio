/* Writes a real HTML file for every route (e.g. projects/bitespeed/index.html) so each page
   has its own URL, title, preview and full text (pre-rendered with js/views.js, so search engines
   and link previews see the content without running JavaScript), and loads directly on any static host.
   Run after changing js/data.js:  node scripts/build-pages.js
   Pages work from any folder or domain. Only 404.html needs the hosting path: BASE_PATH=/dashfolio/ for username.github.io/dashfolio/.
   Set SITE_URL (e.g. SITE_URL=https://aakarsh.design node scripts/build-pages.js) to add canonical
   links and a sitemap once the domain is live. */
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
// Stamp CSS/JS with a content hash so a new deploy never mixes a cached old file with new ones.
const crypto=require('crypto');
const ver=crypto.createHash('sha1').update(['css/style.css','js/data.js','js/views.js','js/app.js','js/webflow-speed.js','js/link-preview.js','js/style-guide.js'].map(f=>fs.readFileSync(path.join(root,f))).join('')).digest('hex').slice(0,8);
const stamp=html=>html.replace(/((?:href|src)="(?:css\/style\.css|js\/(?:data|views|app)\.js))(\?v=\w+)?"/g,`$1?v=${ver}"`);
// Drop tags and content a previous build added, so re-running never duplicates them.
const tpl=stamp(fs.readFileSync(path.join(root,'index.html'),'utf8'))
 .replace(/<style id="fonts">[\s\S]*?<\/style>/,'<link rel="stylesheet" href="css/fonts.css">')
 .replace(/\n<link rel="canonical"[^>]*>|\n<meta property="og:(?:url|image|image:alt|image:width|image:height|site_name|locale)"[^>]*>|\n<meta name="twitter:image"[^>]*>|\n<base [^>]*>|\n<script type="application\/ld\+json">[^<]*<\/script>/g,'')
 .replace(/(<nav aria-label="Main" id="nav">)[\s\S]*?(<\/nav>)/,'$1$2')
 .replace(/<main id="main"[^>]*>[\s\S]*?<\/main>/,'<main id="main" tabindex="-1"></main>')
 .replace(/(<nav class="tabbar" id="tabs" aria-label="Main \(mobile\)">)[\s\S]*?(<\/nav>)/,'$1$2')
 .replace(/<ul id="brands">[\s\S]*?<\/ul>/,'<ul id="brands"></ul>');
// The @font-face rules go inline in every page (3 KB), so text doesn't wait on a second stylesheet before it paints.
const fontsCSS=fs.readFileSync(path.join(root,'css/fonts.css'),'utf8').replace(/\/\*[\s\S]*?\*\//g,'').replace(/url\(\.\.\/fonts\//g,'url(fonts/').trim();
const inlineFonts=html=>html.replace('<link rel="stylesheet" href="css/fonts.css">',()=>`<style id="fonts">${fontsCSS}</style>`);
// A copy in a sub-folder (or 404.html, at any depth) resolves every relative link from the site root.
const rel=(html,pre)=>html.replace('<meta charset="utf-8">',`<meta charset="utf-8">\n<base href="${pre}">`);
const src=f=>fs.readFileSync(path.join(root,f),'utf8');
const data=new Function(src('js/data.js')+';'+src('js/views.js')+';return {PROJECTS,COMMUNITY,SERVICES,FAQ,FREE,page}')();
const PROJ=Object.fromEntries(data.PROJECTS.map(p=>['projects/'+p.id,p]));
// Fill the sidebar, page content and tab bar for one route, as app.js would on load.
const fill=(html,route)=>{const p=data.page(route);return html
 .replace('<nav aria-label="Main" id="nav"></nav>',()=>`<nav aria-label="Main" id="nav">${p.nav}</nav>`)
 .replace('<main id="main" tabindex="-1"></main>',()=>`<main id="main" tabindex="-1" data-pre="${route}">${p.html}</main>`)
 .replace('<ul id="brands"></ul>',()=>`<ul id="brands">${p.brands}</ul>`)
 .replace('<nav class="tabbar" id="tabs" aria-label="Main (mobile)"></nav>',()=>`<nav class="tabbar" id="tabs" aria-label="Main (mobile)">${p.tabs}</nav>`)};
const SITE=(process.env.SITE_URL||'').replace(/\/$/,'');
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const base='Aakarsh B · AI Creative Technologist';
// Positioning, used everywhere (titles, descriptions, share cards, JSON-LD, llms.txt): an AI creative technologist,
// i.e. a brand and visual designer who leads an AI creative team and builds with code. Keep scripts/og.js and resume.html in step.
const HOME=['Aakarsh B · AI Creative Technologist in Bengaluru',"Aakarsh B, AI creative technologist in Bengaluru: a brand and visual designer who leads BiteSpeed's AI creative team (1,000+ video ads) and builds with code."];
// Search results cut titles near 60 characters and descriptions near 160: shorten the suffix, then trim at a word.
const fitT=t=>t.length>60?t.replace(' · '+base,' · Aakarsh B'):t;
const fitD=d=>{if(d.length<=158)return d;const c=d.slice(0,155);return c.slice(0,c.lastIndexOf(' ')).replace(/[,:;.\s]+$/,'')+'…'};
const pages=[
 ['projects','Projects · '+base,'Case studies by Aakarsh B: AI video ads at scale, a launch film made in code, free browser tools, and brand and web design for SaaS teams.'],
 ['experience','Experience · '+base,'6+ years of brand, web and growth design, now leading AI creative at BiteSpeed. Previously CloudEagle.ai and Hexnode.'],
 ['work-with-me','Work with me · '+base,'Freelance brand, web and Webflow designer for agencies: white-label brand identities, Figma website design, Webflow builds, landing pages and ads.'],
 ['tools','Free design tools · '+base,'Free browser tools for designers and marketers by Aakarsh B: style guide from any site, link preview checker, Webflow speed check and more. No sign-up.'],
 ['tools/streaks','Streaks: training streaks for Garmin · '+base,'A free app that turns your Garmin watch data into weekly streaks, XP and badges for gym, runs, sleep and recovery. Android APK or any browser.'],
 ['tools/faceless-shorts','Free faceless YouTube Shorts pipeline · '+base,'A free Claude Code kit that runs a YouTube Shorts channel as a production line: slate, scripts, cloned voices, render, QA and scheduled uploads.'],
 ['tools/text-match-cut','Free text match cut video maker · '+base,'Make a text match cut video for free: your phrase stays highlighted while newspapers and web pages flash past. MP4, no watermark, no sign-up.'],
 ['tools/image-compressor','Free image compressor and WebP converter · '+base,'Compress JPG, PNG and WebP images and convert them to WebP for free, right in your browser. No uploads, no sign-up.'],
 ['tools/palette-generator','Free colour palette generator · '+base,'Lock the colours you love and generate the rest, up to five, then export full 50–950 scales as CSS, Tailwind, JSON or PNG. Free, in your browser.'],
 ['tools/image-palette','Free palette from image · '+base,'Pull the main colours out of any photo or screenshot, or click to pick an exact colour. Copy hex codes or open them in the palette generator. Free, in your browser.'],
 ['tools/contrast-checker','Free colour contrast checker · '+base,'Check text and background colours against WCAG 2.2 AA and AAA, and get the nearest colour that passes. Free, in your browser.'],
 ['tools/style-guide','Free style guide from any website · '+base,'Paste any website and get its brand colours, fonts and type scale on one sheet. Copy it into Figma as editable SVG, download a PNG or copy CSS variables. Free.'],
 ['tools/link-preview','Free link preview checker · '+base,'See how any link looks when shared on LinkedIn, X, Slack, WhatsApp and Google. Check the title, description and share image, with Webflow fixes. Free.'],
 ['tools/webflow-speed','Webflow speed check · '+base,'Free Lighthouse-style audit for Webflow sites: speed score, SEO and accessibility checks, broken links and fixes in Webflow\'s own words. No login.'],
 ['writing','Writing · '+base,'Articles by Aakarsh B on design, process and lessons learned the hard way.'],
 ['freebies','Freebies · '+base,'Free Figma Community files by Aakarsh B: hotel booking app UI, Dynamic Island prototype, auto layout cards and more.'],
 ['about','About · '+base,'Aakarsh B, AI creative technologist in Bengaluru: a brand and visual designer who leads an AI creative team and builds with code. How I work, and why.'],
 ['contact','Contact · '+base,'Hiring, or working on a brand, website or campaign? Get in touch with Aakarsh B.'],
 ...data.PROJECTS.map(p=>['projects/'+p.id,p.t+' · '+base,p.s,`images/projects/${p.id}/cover.jpg`])];
// Share-preview extras every page gets: page URL, image alt text, site name, locale, large card on X.
const social=(url,alt)=>`\n<meta property="og:url" content="${url}">\n<meta property="og:image:alt" content="${esc(alt)}">\n<meta property="og:site_name" content="Aakarsh B">\n<meta property="og:locale" content="en_IN">`;
// Share image: the 1200×630 card from scripts/og.js when it exists, else the cover or portrait (square/4:3, X crops it).
const og=(name,fallback)=>fs.existsSync(path.join(root,`images/og/${name}.jpg`))?[`images/og/${name}.jpg`,1200,630]:[fallback,null,null];
const ogTags=([img,w,h])=>`\n<meta property="og:image" content="${SITE}/${img}">`+(w?`\n<meta property="og:image:width" content="${w}">\n<meta property="og:image:height" content="${h}">\n<meta name="twitter:image" content="${SITE}/${img}">`:'');
const ld=o=>`<script type="application/ld+json">${JSON.stringify(o).replace(/</g,'\\u003c')}</script>\n</head>`;
// Cards use a 600px cover; warn if one is missing so a new project doesn't show a broken image.
for(const p of data.PROJECTS)if(!fs.existsSync(path.join(root,`images/projects/${p.id}/cover-sm.jpg`)))console.warn(`Missing images/projects/${p.id}/cover-sm.jpg: run python3 scripts/thumbs.py`);
const urls=[''];
// Unlisted: the page works at its link but stays out of the sitemap and search results until it's announced.
const UNLISTED=new Set([]);
let home=fill(tpl,'/').replace(/<title>[^<]*<\/title>/,`<title>${esc(HOME[0])}</title>`)
 .replace(/(<meta name="description" content=")[^"]*/,'$1'+esc(HOME[1]))
 .replace(/(<meta property="og:title" content=")[^"]*/,'$1'+esc(HOME[0]))
 .replace(/(<meta property="og:description" content=")[^"]*/,'$1'+esc(HOME[1]));
// Who this site is about, for search engines: name, role and the profiles that belong to the same person.
const person={'@context':'https://schema.org','@type':'Person',name:'Aakarsh B',jobTitle:'Brand & Creative Lead',worksFor:{'@type':'Organization',name:'BiteSpeed',url:'https://www.bitespeed.co'},
 description:'AI creative technologist in Bengaluru: a brand and visual designer who leads the AI creative team at BiteSpeed and builds with code. Brand & Creative Lead at BiteSpeed; previously Senior Visual Designer at CloudEagle.ai and UI/UX Designer at Hexnode.',
 alumniOf:{'@type':'CollegeOrUniversity',name:'Government Engineering College, Idukki'},
 knowsAbout:['AI video production','Creative technology','Generative AI','Brand identity','Visual design','Web design','Webflow','UI/UX design','Campaign creative'],
 address:{'@type':'PostalAddress',addressLocality:'Bengaluru',addressCountry:'IN'},
 sameAs:['https://www.linkedin.com/in/aakarshb/','https://www.behance.net/aakarshb','https://dribbble.com/aakarshb','https://aakarshbiju.medium.com/','https://www.figma.com/@aakarsh','https://x.com/Aakarsh_B']};
if(SITE){person['@id']=SITE+'/#me';person.url=SITE+'/';person.image=SITE+'/images/board/me.jpg';home=home.replace('</title>',`</title>\n<link rel="canonical" href="${SITE}/">${social(SITE+'/','Aakarsh B, AI creative technologist: AI video ads, creative tools, brand and web design')}${ogTags(og('home','images/board/me.jpg'))}`)}
const site=SITE?{'@type':'WebSite','@id':SITE+'/#site',name:'Aakarsh B',url:SITE+'/',inLanguage:'en',author:{'@id':SITE+'/#me'},publisher:{'@id':SITE+'/#me'}}:null;
const {['@context']:_c,...me}=person;
home=home.replace('</head>',()=>ld({'@context':'https://schema.org','@graph':[me,...(site?[site]:[])]}));
fs.writeFileSync(path.join(root,'index.html'),inlineFonts(home));
for(let [dir,title,desc,img] of pages){
 title=fitT(title);desc=fitD(desc);
 const url=SITE+'/'+dir+'/',p=PROJ[dir];
 let html=fill(tpl,'/'+dir).replace(/<title>[^<]*<\/title>/,`<title>${esc(title)}</title>`)
  .replace(/(<meta name="description" content=")[^"]*/,'$1'+esc(desc))
  .replace(/(<meta property="og:title" content=")[^"]*/,'$1'+esc(title))
  .replace(/(<meta property="og:description" content=")[^"]*/,'$1'+esc(desc));
 if(SITE)html=html.replace('</title>',()=>`</title>${ogTags(og(p?p.id:dir.split('/').pop(),img||'images/board/me.jpg'))}`);
 if(SITE)html=html.replace('</title>',`</title>\n<link rel="canonical" href="${url}">${social(url,p?p.t+', cover':og(dir.split('/').pop())[1]?title.split(' · ')[0]+', share card':'Aakarsh B, smiling')}`);
 // Project pages: say what the work is and who made it, plus a Projects › title breadcrumb.
 if(SITE&&p)html=html.replace('</head>',()=>ld({'@context':'https://schema.org','@graph':[
  {'@type':'CreativeWork',name:p.t,description:p.s,genre:p.ty,image:SITE+'/'+img,url,author:{'@type':'Person','@id':SITE+'/#me',name:'Aakarsh B',url:SITE+'/'}},
  {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Projects',item:SITE+'/projects/'},{'@type':'ListItem',position:2,name:p.t,item:url}]}]}));
 const who={'@type':'Person','@id':SITE+'/#me',name:'Aakarsh B',url:SITE+'/'};
 // Free tools: what each one is, that it's free and runs in the browser, plus a Tools › name breadcrumb.
 const tool=SITE&&dir.startsWith('tools/')&&data.FREE.find(t=>'tools/'+t[0]===dir);
 if(tool)html=html.replace('</head>',()=>ld({'@context':'https://schema.org','@graph':[
  {'@type':tool[3]==='kit'?'SoftwareApplication':'WebApplication',name:tool[1],description:desc,url,applicationCategory:tool[3]==='kit'?'MultimediaApplication':'DesignApplication',operatingSystem:tool[3]==='kit'?'macOS (Apple Silicon)':'Any (runs in the browser)',isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'INR'},author:who},
  {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Tools',item:SITE+'/tools/'},{'@type':'ListItem',position:2,name:tool[1],item:url}]}]}));
 if(SITE&&dir==='about')html=html.replace('</head>',()=>ld({'@context':'https://schema.org','@type':'ProfilePage',url,mainEntity:who}));
 if(SITE&&dir==='projects')html=html.replace('</head>',()=>ld({'@context':'https://schema.org','@type':'CollectionPage',name:'Projects',url,author:who,mainEntity:{'@type':'ItemList',itemListElement:data.PROJECTS.map((x,i)=>({'@type':'ListItem',position:i+1,name:x.t,url:SITE+'/projects/'+x.id+'/'}))}}));
 if(SITE&&dir==='tools')html=html.replace('</head>',()=>ld({'@context':'https://schema.org','@type':'CollectionPage',name:'Free design tools',url,author:who,mainEntity:{'@type':'ItemList',itemListElement:data.FREE.map((x,i)=>({'@type':'ListItem',position:i+1,name:x[1],url:SITE+'/tools/'+x[0]+'/'}))}}));
 if(SITE&&dir==='work-with-me')html=html.replace('</head>',()=>ld({'@context':'https://schema.org','@type':'Service',name:'Freelance brand, web and Webflow design for agencies',url,provider:who,areaServed:'Worldwide',serviceType:data.SERVICES.map(x=>x.t),audience:{'@type':'BusinessAudience',audienceType:'Design and marketing agencies'},description:desc}));
 if(SITE&&dir==='work-with-me'&&data.FAQ)html=html.replace('</head>',()=>ld({'@context':'https://schema.org','@type':'FAQPage',mainEntity:data.FAQ.map(x=>({'@type':'Question',name:x[0],acceptedAnswer:{'@type':'Answer',text:x[1]}}))}));
 html=rel(html,'../'.repeat(dir.split('/').length));
 fs.mkdirSync(path.join(root,dir),{recursive:true});
 if(UNLISTED.has(dir))html=html.replace('</title>','</title>\n<meta name="robots" content="noindex">');
 fs.writeFileSync(path.join(root,dir,'index.html'),inlineFonts(html));if(!UNLISTED.has(dir))urls.push(dir+'/');
}
fs.writeFileSync(path.join(root,'404.html'),inlineFonts(rel(tpl,process.env.BASE_PATH||'/').replace(/<title>[^<]*<\/title>/,'<title>Page not found · Aakarsh B</title>\n<meta name="robots" content="noindex">')));
// Old links that moved: a tiny page that forwards at once (search engines follow the canonical link).
for(const [from,to] of [['services','work-with-me'],['community','freebies']]){
 const u=(SITE||'')+'/'+to+'/';fs.mkdirSync(path.join(root,from),{recursive:true});
 fs.writeFileSync(path.join(root,from,'index.html'),`<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>Moved · Aakarsh B</title><link rel="canonical" href="${u}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=../${to}/"><script>location.replace('../${to}/'+location.search+location.hash)</script></head><body><p><a href="../${to}/">This page moved here</a>.</p></body></html>\n`);
}
// llms.txt: a plain summary for AI answer engines (who, what, where to look), built from the same data as the pages.
if(SITE)fs.writeFileSync(path.join(root,'llms.txt'),`# Aakarsh B

> ${HOME[1]}

Aakarsh B is an AI creative technologist based in Bengaluru, India: a brand and visual designer who leads an AI creative team and builds with code, with 6+ years of brand, web and growth design for SaaS teams. Currently Brand & Creative Lead at BiteSpeed, where he built and leads the AI ads team behind 1,000+ AI video ads; previously Senior Visual Designer at CloudEagle.ai and UI/UX Designer at Hexnode. Open to remote freelance projects alongside the full-time role.

## Pages
- [Work](${SITE}/projects/): case studies
- [Experience](${SITE}/experience/): roles and results
- [Work with me](${SITE}/work-with-me/): freelance brand, web and Webflow design for agencies: services, how a project runs, FAQ
- [About](${SITE}/about/): background and certificates
- [Free tools](${SITE}/tools/): browser tools for designers and marketers
- [Writing](${SITE}/writing/): articles
- [Contact](${SITE}/contact/): contact form and email

## Freelance services
${data.SERVICES.map(x=>'- '+x.t).join('\n')}

## Projects
${data.PROJECTS.map(p=>`- [${p.t}](${SITE}/projects/${p.id}/): ${p.s}`).join('\n')}

## Free tools
${data.FREE.map(t=>`- [${t[1]}](${SITE}/tools/${t[0]}/): ${t[2]}`).join('\n')}

## Profiles
- LinkedIn: https://www.linkedin.com/in/aakarshb/
- Behance: https://www.behance.net/aakarshb
- Dribbble: https://dribbble.com/aakarshb
`);
if(SITE)fs.writeFileSync(path.join(root,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
if(SITE)fs.writeFileSync(path.join(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`  <url><loc>${SITE}/${u}</loc><lastmod>${new Date().toISOString().slice(0,10)}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log(`v=${ver} · Wrote ${pages.length} pages + 404.html${SITE?' + sitemap.xml':''}`);

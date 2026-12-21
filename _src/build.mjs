import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tr, faqTR } from './content/tr.mjs';
import { en, faqEN } from './content/en.mjs';

// Run node _src/build.mjs from the repository root. GitHub Pages serves the output directly.
const template = readFileSync('_src/templates/home.html','utf8').trim();
const origin = 'https://fiveinio.com';
const urls = [];
function pathFor(english,i) {
  if (i < 0) return english ? '/en/' : '/';
  const base = english ? '/en/' : '/tr/';
  const section = i < 5 ? (english ? 'services/' : 'hizmetler/') :
    i < 8 ? (english ? 'guides/' : 'rehber/') : '';
  return base + section + (english ? en : tr)[i][0] + '/';
}
const arrow = '<span aria-hidden="true">↗</span>';

for (const english of [false,true]) {
  const t = (a,b) => english ? b : a;
  const pages = t(tr,en);
  const lang = t('tr','en');
  const route = i => pathFor(english,i);
  const home = route(-1);
  const services = t('Hizmetler','Services');
  const notes = t('Proje rehberleri','Project guides');
  const contact = t('İletişim','Contact');
  const privacy = `<a href="${route(8)}">${t('Gizlilik','Privacy')}</a>`;
  const nav = `
        <a href="${home}#hizmetler">${services}</a>
        <a href="${home}#surec">${t('Süreç','Process')}</a>
        <a href="${home}#rehber">${t('Rehber','Guides')}</a>
        <a href="${home}#iletisim" class="outline">${contact} ${arrow}</a>
      `;
  const link = i => `<a class="reading" href="${route(i)}"><span>${pages[i][1]}</span> ${arrow}</a>`;
  const more = `<section class="section" id="rehber">
      <div class="container contact">
        <div><p class="eyebrow">${t('Örnekler ve yazılar','Examples and articles')}</p><h2>${notes}</h2></div>
        <div class="rows">${[5,6,7].map(link).join('\n')}</div>
      </div>
    </section>
    <section class="section" id="sss">
      <div class="container contact">
        <h2>${t('Sık sorulan sorular','Common questions')}</h2>
        <div class="rows">${t(faqTR,faqEN).map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}</div>
      </div>
    </section>`;
  const cta = `<a href="#iletisim" class="btn">${t('Projenizi konuşalım','Discuss your project')} ${arrow}</a>`;
  const planner = `<button type="button" class="outline plan" id="startPlan" hidden>${t('Teklif talebi hazırla','Plan a project')} ${arrow}</button>`;
  const footer = `<nav class="footlinks"><a href="${home}#sss">${t('SSS','FAQ')}</a>${privacy}<a href="${home}#iletisim">${contact}</a></nav>`;

  function detail(i) {
    const [,title,summary,...copy] = pages[i];
    const service = i < 5;
    const back = service ? '#hizmetler' : i===8 ? '' : '#rehber';
    const label = service ? services : i===8 ? t('Ana sayfa','Home') : notes;
    let sections = '';
    for (let n=0;n<copy.length;n+=2) sections += `<section><h2>${copy[n]}</h2><p>${copy[n+1]}</p></section>\n`;
    const demo = i===5 ? `<div id="inventory">
        ${t(['Koli','Etiket','Bant'],['Box','Label','Tape']).map((item,n)=>`<div class="item">
          <div><strong>${item}</strong><p>${t('Alt sınır','Minimum')} 5</p></div>
          <div class="quantity"><button aria-label="${item} −1">−</button><output>${[6,12,4][n]}</output><button aria-label="${item} +1">+</button></div>
          <small role="status"></small></div>`).join('')}
        <button class="outline" id="resetStock">${t('Sıfırla','Reset')}</button></div>` : '';
    return `<main class="container story" id="top">
      <a class="eyebrow" href="${home}${back}">← ${label}</a>
      <h1>${title}<span>.</span></h1>
      <p class="intro">${summary}</p>
      ${sections}${demo}
      ${i===8 ? '<a class="mail" href="mailto:fiveinio@gmail.com">fiveinio@gmail.com</a>' : `<a class="btn" href="${home}${service?'?plan='+i:''}#iletisim">${service?t('Teklif talebi hazırla','Plan a project'):t('Projenizi konuşalım','Discuss your project')} ${arrow}</a>`}
      ${i===8?'':link([6,6,5,7,6,2,1,3][i])}
    </main>`;
  }
  for (let i=english?-1:-2; i<pages.length; i++) {
    const error=i===-2;
    const path=route(i);
    const url=origin+path;
    const title=error?'404 | fiveinio':(i<0?t('Web ve Mobil Uygulama Geliştirme','Web and Mobile App Development'):pages[i][1])+' | fiveinio';
    const description=i<0?t('fiveinio ile işinize özel web ve mobil uygulamalar geliştirin. Kurumsal web siteleri, yönetim panelleri ve API entegrasyonları için projenizi konuşalım.','Custom web and mobile applications, customer portals and API integrations. Discuss your software project with fiveinio.'):pages[i][2];
    const org={'@type':'Organization','@id':origin+'/#organization',name:'fiveinio',url:origin+'/',email:'fiveinio@gmail.com',logo:origin+'/assets/images/brand.png'};
    const entity=i<0?{'@type':'WebSite',name:'fiveinio',url:origin+'/',inLanguage:['tr','en'],publisher:{'@id':org['@id']}}:
      i<5?{'@type':'Service',name:pages[i][1],url,description,provider:{'@id':org['@id']}}:
      {'@type':[6,7].includes(i)?'TechArticle':'WebPage',headline:pages[i][1],url,description,inLanguage:lang,author:{'@id':org['@id']}};
    const image=origin+'/assets/images/'+t('fiveinio','fiveinio-en')+'.png';
    const alt=t('fiveinio — İşinize özel yazılım çözümleri','fiveinio — Software built for your business');
    const head=`<title>${title}</title>
  ${error?'<meta name="robots" content="noindex">':`<meta name="description" content="${description}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="tr" href="${origin+pathFor(false,i)}">
  <link rel="alternate" hreflang="en" href="${origin+pathFor(true,i)}">
  <link rel="alternate" hreflang="x-default" href="${origin+pathFor(false,i)}">
  <meta property="og:type" content="${[6,7].includes(i)?'article':'website'}">
  <meta property="og:locale" content="${t('tr_TR','en_GB')}">
  <meta property="og:site_name" content="fiveinio">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${alt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image:alt" content="${alt}">
  <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':[org,entity]})}</script>`}`;
    const language=`<a class="language" lang="${t('en','tr')}" aria-label="${t('English','Türkçe')}" href="${pathFor(!english,i)}">${t('EN','TR')}</a>`;
    const extra=i===-1?'<script defer src="/assets/js/planner.js"></script>':'';
    const fields={lang,head,home,language,nav,cta,planner,more,privacy,footer,extra};
    let html=template;
    if(i>=0) html=html.replace(/<main[^]*?<\/main>/,detail(i));
    if(error) html=html.replace(/<main[^]*?<\/main>/,`<main class="hero"><canvas id="landscape" aria-hidden="true"></canvas><div class="container">
        <p class="eyebrow">404</p><h1>Sayfa bulunamadı<span>.</span></h1>
        <p class="lead">Bağlantı değişmiş olabilir.</p>
        <a class="btn" href="/">Ana sayfaya dön ${arrow}</a> <a class="english-home" lang="en" href="/en/">English home</a>
      </div></main>`);
    let card=0;
    html=html.replace(/\[\[(.*?)\|(.*?)\]\]/g,(_,a,b)=>t(a,b)).replace(/{{(\w+)}}/g,(_,key)=>{
      if(key!=='card') {
        if(!(key in fields)) throw Error(key);
        return fields[key];
      }
      const j=card++;
      return `<h3><a href="${route(j)}">${pages[j][1]}</a></h3>
            <p>${pages[j][2]}</p><span class="go" aria-hidden="true">↗</span>`;
    });
    mkdirSync('.'+path,{recursive:true});
    writeFileSync(error?'404.html':'.'+path+'index.html',html.replace(/[ \t]+$/gm,'')+'\n');
    if(!error) urls.push(url);
  }
}
writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')}
</urlset>
`);

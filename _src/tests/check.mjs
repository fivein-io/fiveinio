import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

const domain = 'https://fiveinio.com';
const robots = readFileSync('robots.txt','utf8');
assert(robots.includes('Sitemap: '+domain+'/sitemap.xml'));
assert.match(robots,/User-agent: \*\s+Allow: \/\s/);
assert.doesNotMatch(robots,/^Disallow:\s*\//im);
const paths = [...readFileSync('sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
assert.equal(paths.length,new Set(paths).size);
const file = path => '.' + path + (path.endsWith('/') ? 'index.html' : '');
for (const path of [...paths,'/404.html']) {
  const page = readFileSync(file(path),'utf8');
  assert.equal(page.match(/<h1>/g)?.length,1,path);
  assert(!page.includes('{{') && !page.includes('[['),path);
  for (const [,value] of page.matchAll(/(?:href|src)="(.*?)"/g)) {
    const url = new URL(value,domain+path);
    if(url.origin !== domain) continue;
    assert(existsSync(file(url.pathname)), path+' → '+value);
    if (url.hash) assert(readFileSync(file(url.pathname),'utf8').includes('id="'+url.hash.slice(1)+'"'),value);
  }
  if(path==='/404.html') continue;
  const graph = JSON.parse(page.match(/application\/ld\+json">(.+?)<\/script>/)[1]);
  assert.doesNotMatch(page,/noindex|nosnippet|nofollow/i);
  const [org,site,web,entity] = graph['@graph'];
  assert.equal(web.url,domain+path);
  assert.equal(web.isPartOf['@id'],site['@id']);
  if(org.makesOffer) {
    assert(page.includes(org.description));
    for (const offer of org.makesOffer) {
      assert(page.includes('href="'+new URL(offer.itemOffered.url).pathname+'"'));
    }
  }
  if(entity) {
    assert.equal(entity['@id'],web.mainEntity['@id']);
    assert.equal((entity.provider || entity.author)['@id'],org['@id']);
    assert(page.includes(entity.description));
  }
  assert(existsSync(file(new URL(graph['@graph'][0].logo).pathname)));
  assert(page.includes('rel="canonical" href="'+domain+path+'"'));
  const alternate = page.match(/class="language".*?href="([^"]+)"/)[1];
  assert(paths.includes(alternate));
  assert.equal(readFileSync(file(alternate),'utf8').match(/class="language".*?href="([^"]+)"/)[1],path);
  const image = new URL(page.match(/og:image" content="([^"]+)"/)[1]);
  const data = readFileSync(file(image.pathname));
  assert.equal(data.readUInt32BE(16),1200);
  assert.equal(data.readUInt32BE(20),630);
}
console.log(paths.length+' pages and 404 checked');

const assert = require('node:assert/strict');
const fs = require('node:fs');
const {JSDOM} = require(process.env.JSDOM_MODULE || 'jsdom');
const dom = new JSDOM(fs.readFileSync('index.html', 'utf8'), {
  url:'https://test.example/manuales/', runScripts:'outside-only'
});
const w = dom.window;
const reads=[];
w.fetch=async (url)=> {
  reads.push(url);
  return {ok:true,json:async()=>JSON.parse(fs.readFileSync(url,'utf8'))};
};
w.eval(fs.readFileSync('app.js','utf8')+'\nwindow.app=AppUI;window.data=DataService;');
(async()=>{
  assert.equal(await w.data.loadData(),true);
  const items = [...w.data.manuals];
  assert.equal(new Set(items.map(x=>x.id)).size,items.length);
  assert(items.length>3000,items.length);
  assert.equal(new Set(reads).size,8);
  const safe = {
    'Dahua': /(^|\.)dahuasecurity\.com$/,
    'Hikvision': /(^|\.)(hikvision\.com|hikvisioneurope\.com)$/,
    'Risco': /(^|\.)riscogroup\.com$/,
    'EZVIZ': /(^|\.)ezviz\.com$/,
    'TP-Link': /(^|\.)tp-link\.com$/,
    'Ubiquiti': /(^|\.)ui\.com$/
  };
  for (const [brand,host] of Object.entries(safe)) {
    const found = items.filter(x=>x.marca===brand&&x.id.includes('-catalogo-'));
    assert(found.length>40,brand);
    for(const entry of found){
      assert(entry.modelo&&entry.tipo&&entry.categoria,entry.id);
      for(const [k,v] of Object.entries(entry.documentos)){
        assert(!['manual','instalacion','ficha','firmware'].includes(k),entry.id);
        const url=new URL(v); assert(url.protocol==='https:'&&host.test(url.hostname),v);
      }
    }
  }
  for(const entry of JSON.parse(fs.readFileSync('manuales.json','utf8'))){
    const effective=w.data.getById(entry.id);
    for(const [key,val] of Object.entries(entry.documentos))
      assert.equal(effective.documentos[key],val,entry.id);
  }
  w.app.cacheDOM(); w.app.bindEvents(); w.app.populateFilters();
  w.app.navigate('view-search');
  const results=w.document.getElementById('search-results');
  assert.equal(results.querySelectorAll('.item-card').length,60);
  results.querySelector('button').click();
  assert.equal(results.querySelectorAll('.item-card').length,120);
  w.document.getElementById('filter-brand').value='EZVIZ';
  w.document.getElementById('secondary-search').value='EP7';
  w.app.renderSearch();
  assert(results.querySelectorAll('.item-card').length>0);
  await w.app.openDetail(w.data.search('EP7','','EZVIZ')[0].id);
  assert(w.document.querySelector('#view-detail a[href*="support.ezviz.com"]'));
  assert.equal(w.document.querySelectorAll('#view-detail .offline-btn').length,0);
  await w.app.openDetail('ezviz-hp7');
  assert.equal(w.document.querySelectorAll('#view-detail .offline-btn').length,Object.values(JSON.parse(fs.readFileSync('manuales.json','utf8')).find(x=>x.id==='ezviz-hp7').documentos).filter(Boolean).length);
  assert(w.document.querySelector('#view-detail a[href*="support.ezviz.com"]'));
  console.log('PASS: 6 marcas, referencias únicas, enlaces oficiales, buscador paginado y PDF anteriores');
  w.close();
})().catch(err=>{console.error(err);process.exit(1);});

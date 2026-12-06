// Exercise the actual TypeScript modules without adding a test dependency.
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const resolve = Module._resolveFilename;
Module._resolveFilename = function (request, parent, ...args) {
  return resolve.call(this, request.startsWith('@/') ? path.join(root, 'src', request.slice(2)) : request, parent, ...args);
};
for (const ext of ['.ts', '.tsx']) require.extensions[ext] = (module, file) => {
  module._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText, file);
};
for (const key of Object.keys(process.env)) if (key.startsWith('NEXT_PUBLIC_FIREBASE_')) delete process.env[key];
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { cmsDefaults } = require('../src/lib/cms/defaults.ts');
const { validateContent, safeImageUrl } = require('../src/lib/cms/validation.ts');
const { textKey } = require('../src/lib/cms/text-key.ts');
const { resolveImage } = require('../src/lib/cms/images.ts');
const { estimateCost } = require('../src/lib/pricing.ts');
const { SiteContentContext, CmsText, ManagedHome } = require('../src/lib/cms/context.tsx');
const { Img } = require('../src/components/Img.tsx');
const { WorkStrip, GrandEntriesSection, PackagesPreview, TestimonialsSection } = require('../src/components/home/sections.tsx');
const { Hero } = require('../src/components/home/Hero.tsx');
const ServicesPage = require('../src/app/(site)/services/content-view.tsx').default;
const ServicePage = require('../src/app/(site)/services/[slug]/content-view.tsx').default;
const EventPage = require('../src/app/(site)/events/[slug]/content-view.tsx').default;
const { createBooking } = require('../src/lib/static-actions.ts');
const copy = () => JSON.parse(JSON.stringify(cmsDefaults));
const render = (node, data = copy()) => renderToStaticMarkup(React.createElement(SiteContentContext.Provider, { value: { data, loading: false, error: '', preview: false } }, node));

test('defaults are serializable and valid, comfortably below document limit', () => {
  assert.equal(validateContent(copy()).home.length, 17);
  assert.ok(Buffer.byteLength(JSON.stringify(cmsDefaults)) < 150000);
});
test('dangerous image URLs and invalid nested image links are rejected', () => {
  for (const url of ['javascript:alert(1)', 'data:image/png;base64,abc', 'http://insecure.test/p.png', '//evil.test/a.png', '/images/../secret', 'https://user:password@example.com/x']) assert.equal(safeImageUrl(url), false, url);
  assert.equal(safeImageUrl('https://example.com/photo.jpg?w=800'), true);
  const data = copy(); data.content.serviceDetails['wedding-decorations'].gallery[0] = 'javascript:alert(1)';
  assert.throws(() => validateContent(data), /HTTPS/);
});
test('routes, IDs and booking options remain safe', () => {
  let data = copy(); data.catalog.coreServices[0].slug = 'broken-link'; assert.throws(() => validateContent(data), /IDs/);
  data = copy(); data.content.seedEvents[0].slug = 'broken-event'; assert.throws(() => validateContent(data), /slugs/);
  data = copy(); data.catalog.timeSlots = []; assert.throws(() => validateContent(data), /at least one/);
  data = copy(); data.navigation[0].href = 'javascript:alert(1)'; assert.throws(() => validateContent(data), /HTTPS/);
});
test('invalid number, color, duplicate section and excessive document size fail validation', () => {
  let data = copy(); data.catalog.addons[0].price = -1; assert.throws(() => validateContent(data));
  data = copy(); data.design.primary = 'url(javascript:x)'; assert.throws(() => validateContent(data));
  data = copy(); data.home[0] = data.home[1]; assert.throws(() => validateContent(data));
  data = copy(); data.text = Object.fromEntries(Array.from({length:80}, (_,i) => [String(i),'x'.repeat(11000)])); assert.throws(() => validateContent(data), /too large/);
});
test('prototype-like fields cannot enter imported content', () => {
  const data = copy(); Object.defineProperty(data, '__proto__', {value: {polluted:true}, enumerable:true});
  assert.throws(() => validateContent(data), /Unsupported/);
});
test('text overrides preserve surrounding spacing and escape markup', () => {
  const data = copy(); data.text[textKey('Hello')] = '<script>alert(1)</script>';
  const html = render(React.createElement(CmsText, null, ' Hello '), data);
  assert.equal(html, ' &lt;script&gt;alert(1)&lt;/script&gt; ');
});
test('image replacements work for thumbnails and resized lightbox versions', () => {
  const source = 'https://images.pexels.com/photos/123/a.jpg?w=700';
  const map = {[source]: 'https://example.com/replacement.webp'};
  assert.equal(resolveImage(source.replace('700','1800'), map), map[source]);
  const data = copy(); data.images['/images/home-team-cutout.webp'] = map[source];
  assert.match(render(React.createElement(Img, { src:'/images/home-team-cutout.webp', alt:'Team' }),data), /replacement.webp/);
});
test('homepage order and visibility follow admin settings', () => {
  const data = copy(); data.home = [...data.home].reverse(); data.home.find(s=>s.id==='hero').visible=false;
  const html = render(React.createElement(ManagedHome, { sections: {hero:'HERO',work:'GALLERY',call:'CALL'} }),data);
  assert.ok(!html.includes('HERO')); assert.ok(html.indexOf('CALL') < html.indexOf('GALLERY'));
});
test('hero uses edited business name, retains transparent portrait and no removed service block', () => {
  const data = copy(); data.site.name = 'Dream Test Business';
  const html=render(React.createElement(Hero,{rating:4.8,reviewCount:12}),data);
  assert.match(html,/Dream Test Business/); assert.match(html,/home-team-cutout.webp/); assert.ok(!html.includes('Everything you need'));
});
test('work gallery has larger three-column layout and editable records', () => {
  const data=copy(); data.work[0].label='Updated Gallery'; data.work[0].src='https://example.com/gallery.webp';
  const html=render(React.createElement(WorkStrip),data);
  assert.match(html,/lg:grid-cols-3/); assert.match(html,/aspect-\[4\/3\]/); assert.match(html,/Updated Gallery/); assert.match(html,/gallery.webp/);
});
test('edited services and detail text appear on listing and existing detail route',()=>{
  const data=copy(); data.catalog.coreServices[0].name='Updated Wedding'; data.content.serviceDetails['wedding-decorations'].tagline='New detailed service tagline';
  assert.match(render(React.createElement(ServicesPage),data), /Updated Wedding/);
  assert.match(render(React.createElement(ServicePage,{slug:'wedding-decorations'}),data), /New detailed service tagline/);
});
test('event stories use edited content on their existing routes',()=>{
  const data=copy(); data.content.seedEvents[0].title='Updated Event Story';
  assert.match(render(React.createElement(EventPage,{slug:data.content.seedEvents[0].slug}),data), /Updated Event Story/);
});
test('entry cards and estimator share authoritative add-on prices',()=>{
  const data=copy(); data.catalog.addons.find(a=>a.id==='fog-entry').price=12345;
  const html=render(React.createElement(GrandEntriesSection),data);
  assert.match(html,/12,345/);
  const input={eventType:'birthday',guests:150,venueType:'indoor',level:'simple',services:[],addons:['fog-entry']};
  const before=estimateCost(input,cmsDefaults.catalog), after=estimateCost(input,data.catalog);
  assert.equal(after.total-before.total,12345-4999);
});
test('package cards and testimonials tolerate empty optional lists',()=>{
  const data=copy(); data.content.packageGroups.forEach(g=>g.packages=[]); data.content.seedReviews=[];
  assert.doesNotThrow(()=>render(React.createElement(PackagesPreview),data));
  assert.doesNotThrow(()=>render(React.createElement(TestimonialsSection,{reviews:[],average:0,total:0}),data));
});
test('new bookings store edited estimate and edited time options; previous records stay untouched',async()=>{
  const data=copy();data.catalog.timeSlots=['New morning slot']; data.catalog.addons[0].price=12000;
  const store={};global.window={localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v}};
  const input={name:'Test Customer',phone:'9876543210',eventType:'birthday',eventDate:new Date(Date.now()+7*86400000).toISOString().slice(0,10),timeSlot:'New morning slot',level:'simple',guests:150,services:[],addons:['fog-entry']};
  const expected=estimateCost({...input,venueType:'indoor'},data.catalog);
  const result=await createBooking(input,data.catalog);assert.equal(result.ok,true);assert.equal(result.total,expected.total);
  const saved=JSON.parse(store.dd_bookings_v1)[0];assert.equal(saved.timeSlot,'New morning slot');assert.equal(saved.estimate,expected.total);
  data.catalog.addons[0].price=50000;assert.equal(JSON.parse(store.dd_bookings_v1)[0].estimate,expected.total);
  delete global.window;
});


test('work cards match the six supplied photos, in order, with existing layout unchanged', () => {
  const cards = cmsDefaults.work;
  assert.deepEqual(cards.map(c=>c.label), ['Birthday','Bridal Entry','Outdoor Birthday','Indoor Birthday','Baby Fog Entry','Photo Shoot']);
  for (const c of cards) {
    assert.ok(fs.existsSync(path.join(root,'public',c.src)),c.src);
    assert.ok(c.cat === 'all' || cmsDefaults.catalog.galleryCategories.some(category => category.value === c.cat));
  }
  const html = render(React.createElement(WorkStrip));
  assert.equal((html.match(/class="group flex flex-col items-center"/g)||[]).length,6);
  assert.match(html,/lg:grid-cols-3/);
  assert.match(html,/aspect-\[4\/3\]/);
  for (const c of cards) assert.ok(html.includes(c.src));
});

test('older untouched CMS work cards receive the update without changing other content', () => {
  const data=copy();
  const catalog=require('../src/lib/catalog.ts');
  data.work=[
    {label:'Wedding',src:'/images/wedding-stage.jpg',cat:'wedding'},
    {label:'Birthday',src:catalog.coreServices[2].image,cat:'birthday'},
    {label:'Party Plot',src:'/images/party-plot.jpg',cat:'party-plot'},
    {label:'Entry',src:catalog.coreServices[4].image,cat:'entry'},
    {label:'Indoor',src:'/images/balloon-heart.jpg',cat:'indoor'},
    {label:'Outdoor',src:catalog.coreServices[7].image,cat:'outdoor'},
  ];
  data.site.name='Keep this edited business name';
  const result=validateContent(data);
  assert.deepEqual(result.work,cmsDefaults.work);
  assert.equal(result.site.name,'Keep this edited business name');
  assert.equal(data.work[0].label,'Wedding'); // no mutation of saved content
  data.work[0].label='My custom wedding card';
  assert.equal(validateContent(data).work[0].label,'My custom wedding card');
});

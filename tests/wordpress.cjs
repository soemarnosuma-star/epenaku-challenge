const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:true});
 const p=await b.newPage({viewport:{width:1365,height:768}});
 try{
  const base='https://sumarnork.wordpress.com/';
  p.setDefaultTimeout(20000);
  p.on('console',m=>{if(m.type()==='error')console.log('BROWSER_CONSOLE:',m.text().slice(0,220))});
  const home=await p.goto(base,{waitUntil:'domcontentloaded',timeout:45000});
  console.log('HOME_HTTP',home?.status(),'URL',p.url());
  assert.equal(home.status(),200,'Home page must be publicly reachable');
  const search=p.locator('.wp-block-search__input');
  const n=await search.count();
  console.log('HOME_SEARCH_FIELDS',n);
  assert.ok(n>=1,'Search field missing on homepage');
  await search.first().fill('zzqxepnaku-no-results-20261128');
  await search.first().press('Enter');
  await p.waitForLoadState('domcontentloaded');
  console.log('SEARCH_URL',p.url(),'TITLE',await p.title());
  assert.ok(p.url().includes('s='),'Search did not submit keyword');
  await p.getByText('Belum menemukan topik yang Anda cari?',{exact:false}).waitFor();
  const href=await p.getByRole('link',{name:/Usulkan topik artikel/i}).first().getAttribute('href');
  console.log('NO_RESULTS_LINK',href);
  assert.ok(href.includes('/usulkan-topik/'),'No-results CTA wrong URL');
  const suggest=await p.goto(base+'usulkan-topik/',{waitUntil:'domcontentloaded'});
  console.log('SUGGEST_HTTP',suggest?.status());
  assert.equal(suggest.status(),200);
  const forms=await p.locator('form').count();
  const inputs=await p.locator('input').count();
  console.log('SUGGEST_PAGE_FORMS',forms,'INPUTS',inputs);
  assert.ok(forms>=1,'No form detected on suggestion page');
  assert.ok(await p.getByText('Kata kunci atau topik yang dicari',{exact:false}).count()>0,'Topic field not visible');
  console.log('PASS WordPress search/no-results/suggestion form (no actual submission made)');
 } finally {await b.close()}
})().catch(e=>{console.error('FAIL WordPress integration:',e.message);process.exit(1)});
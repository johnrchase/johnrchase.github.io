// Run with Playwright available to Node; TOOLKIT_BROWSER may select installed Chrome.
const fs=require('fs'),path=require('path'),http=require('http'),assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
  const root=__dirname,server=http.createServer((req,res)=>{
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname),file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
    if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
    fs.readFile(file,(error,data)=>{if(error){res.writeHead(404).end();return;}res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2'})[path.extname(file)]||'application/octet-stream');res.end(data);});
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const browser=await chromium.launch({headless:true,...(process.env.TOOLKIT_BROWSER?{executablePath:process.env.TOOLKIT_BROWSER}:{})});
  try{
    const origin='http://127.0.0.1:'+server.address().port,context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'no-preference'}),page=await context.newPage(),errors=[];
    page.setDefaultTimeout(8000);context.on('page',p=>p.on('pageerror',error=>errors.push(error.message)));page.on('pageerror',error=>errors.push(error.message));page.on('dialog',dialog=>dialog.accept());
    const wav=Buffer.alloc(44+22050*2);wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(22050,24);wav.writeUInt32LE(44100,28);wav.writeUInt16LE(2,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(wav.length-44,40);for(let i=0;i<22050;i++)wav.writeInt16LE(Math.round(1000*Math.sin(i*2*Math.PI*220/22050)),44+i*2);
    await context.route('**/mp3-royaltyfree/**',route=>route.fulfill({status:200,contentType:'audio/wav',body:wav}));
    await page.goto(origin+'/?class=Scoring%20test&items=Avery%0ABlair%0ACasey%0ADrew%0AEmery%0AFrankie&grp=3');await page.waitForSelector('#scoringPanel');
for(const selector of ['#nameDisplayControls .btn','.shared-header-common .font-tools .btn','.header-appearance-cluster button:visible']){const boxes=await page.locator(selector).evaluateAll(ns=>ns.map(n=>n.getBoundingClientRect().toJSON()));for(let i=1;i<boxes.length;i++)assert(Math.abs(boxes[i].left-boxes[i-1].right)<.6,selector);}assert(await page.locator('#tkHelpButton').evaluate(n=>n.previousElementSibling.classList.contains('volume-control')));await page.setViewportSize({width:390,height:844});assert(await page.locator('#weatherButton').isVisible());assert(await page.locator('#volumeButton').isVisible());assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);await context.close();console.log('PASS gapless name/font/appearance groups, Volume before Help, mobile visibility and fit');}finally{await browser.close();server.closeAllConnections();server.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
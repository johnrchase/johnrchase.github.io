const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const sandbox={window:{}};vm.createContext(sandbox);vm.runInContext(fs.readFileSync(__dirname+'/daily-content.js','utf8'),sandbox);
const catalog=sandbox.window.TTT_DAILY_CONTENT;
for(const kind of ['jokes','quotes','facts'])test(kind+': 100 distinct classroom entries with stable IDs and complete fields',()=>{
  const entries=catalog[kind];assert.equal(entries.length,100);assert.equal(new Set(entries.map(i=>i.id)).size,100);
  assert.equal(new Set(entries.map(i=>i.text.toLowerCase().replace(/[^\p{L}\p{N}]/gu,''))).size,100);
  for(const entry of entries){assert(entry.id&&entry.text.trim()&&entry.text.length<=500);if(kind==='jokes')assert(entry.answer?.trim());else{assert(entry.credit?.trim());assert.equal(new URL(entry.source).protocol,'https:');}}
});
test('original selections still resolve; quotes remain secular excerpts',()=>{
  for(const [kind,id]of [['jokes','joke-coffee'],['quotes','quote-perseverance'],['quotes','quote-visible'],['facts','fact-hearts']])assert(catalog[kind].some(i=>i.id===id));
  for(const entry of catalog.quotes)assert(!/\b(god|christ|prayer|heaven|divine|hell)\b/i.test(entry.text),entry.text);
});

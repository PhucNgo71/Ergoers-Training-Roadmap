const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');let stored=null,answers=[],now='2026-10-12T10:00:00Z';class Clock extends Date{constructor(...args){super(...(args.length?args:[now]))}static now(){return Date.parse(now)}}
const nodes={app:{innerHTML:''},notice:{textContent:''},academyQuiz:{}};const context=vm.createContext({location:{hash:''},document:{getElementById:id=>nodes[id]||{}},localStorage:{getItem:()=>stored,setItem:(k,v)=>stored=v},Date:Clock,structuredClone,FormData:class{get(name){return String(answers[Number(name.slice(1))])}}});
Object.assign(context.document,{documentElement:{},addEventListener(){},querySelectorAll(){return [];}});
context.window={addEventListener(){}};
context.Element=class{};
context.MutationObserver=class{observe(){}};
vm.runInContext(fs.readFileSync('web/ergo-ui.js','utf8'),context);
const main=fs.readFileSync('web/index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];function load(){for(const n of ['costing-content.js','product-costing-tool.js','operation-content.js','operation-lean.js','culture-content.js','market-content.js','pm-content.js','product-content.js','product-expansion.js','assessment-bank.js','learning-visual.js','academy-assessment.js','progress-overview.js'])vm.runInContext(fs.readFileSync('web/'+n,'utf8'),context);vm.runInContext(main,context)}load();vm.runInContext("state.people=[{id:'qa',name:'Academy QA',attempts:[]}];state.active='qa'",context);
assert.equal(vm.runInContext('learningCount(person())',context),0);vm.runInContext('academyTest()',context);assert.equal(nodes.academyQuiz.onsubmit,undefined);
for(const i of [0,2,4]){vm.runInContext(`lesson(${i});finishLearning(${i})`,context)}assert.equal(vm.runInContext('learningCount(person())',context),3);vm.runInContext('academyTest()',context);assert.equal(nodes.academyQuiz.onsubmit,undefined);
vm.runInContext('lesson(5);finishLearning(5)',context);assert.equal(vm.runInContext('learningCount(person())',context),4);
// A deterministic random source lets the fixture answer the actual chosen questions.
context.Math=Object.assign(Object.create(Math),{random:()=>.999});const chosen=vm.runInContext('academyQuestions(person())',context);assert.equal(chosen.length,20);assert.equal(new Set(chosen.map(q=>q.sourceModule)).size,4);assert.deepEqual(Array.from(new Set(chosen.map(q=>q.sourceModule))).sort(),[0,2,4,5]);assert.equal(new Set(chosen.map(q=>q.sourceModule+':'+q.prompt)).size,20);
for(const count of [13,14]){answers=chosen.map((q,n)=>n<count?q.answer:(q.answer+1)%q.options.length);vm.runInContext('academyTest()',context);nodes.academyQuiz.onsubmit({preventDefault(){}});assert.equal(vm.runInContext('person().academyAttempts.at(-1).score',context),count*5);assert.equal(!!vm.runInContext('academyPass(person())',context),count===14)}
const saved=JSON.parse(stored);assert.equal(saved.people[0].learningCompleted[5],new Date(now).toISOString());assert.equal(saved.people[0].academyAttempts.length,2);
nodes.academyQuiz.onsubmit=null;vm.runInContext("academyTest('retest')",context);assert.equal(nodes.academyQuiz.onsubmit,null);now='2027-04-12T10:00:00Z';answers=chosen.map((q,n)=>n<14?q.answer:(q.answer+1)%q.options.length);vm.runInContext("academyTest('retest')",context);nodes.academyQuiz.onsubmit({preventDefault(){}});assert.ok(vm.runInContext('academyRetestPass(person())',context));assert.equal(vm.runInContext('learningCount(person())',context),4);
let seed=7;context.Math.random=()=>{seed=seed*16807%2147483647;return seed/2147483647};const sets=[];for(let n=0;n<3;n++){const qs=vm.runInContext('academyQuestions(person())',context);assert.equal(qs.length,20);assert.ok(qs.every(q=>[0,2,4,5].includes(q.sourceModule)));sets.push(qs.map(q=>q.prompt).join('|'))}assert.ok(new Set(sets).size>1);
console.log('PASSED: Finished records, 3/6 blocked, any 4/6 unlocked, 20 balanced random questions from finished courses only, 13/20 fails, 14/20 passes, saved history, six-month retest, varying draws.');


assert.ok(vm.runInContext('productCostingTool()',context).includes('costing.html'));

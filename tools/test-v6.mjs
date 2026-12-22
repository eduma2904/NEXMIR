import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const app=read('app.js'),html=read('index.dev.html'),prod=read('index.html'),css=read('nexmir_v6.css'),visual=read('nexmir_v6.js');
const scheduler=app.slice(app.indexOf('function formatDueInterval('),app.indexOf('function showReviewCard('));
const rate=app.slice(app.indexOf('let reps=old?',app.indexOf('async function rateCard(')),app.indexOf(' const next=new Date',app.indexOf('async function rateCard(')));
const preview=vm.runInNewContext(scheduler+';reviewSchedulePreview');
const calculate=new Function('old','q',rate+';return nextMs');
let cases=0;
for(const old of [null,...[0,1,2,3,12].flatMap(repetitions=>[0,1,6,25].flatMap(interval_days=>[1.3,2.5,3.2].map(ease_factor=>({repetitions,interval_days,ease_factor}))))]){
 for(let q=1;q<=4;q++){assert.equal(preview(old)[q].ms,calculate(old,q));assert.ok(preview(old)[q].label);cases++}
}
assert.doesNotMatch(html,/data-view="focus"|src="focus\.js|id="view-focus"/);
assert.match(html,/study_engine\.js/);assert.match(html,/nexmir_v6\.js/);
assert.match(app,/\(\$\{sched\[4\]\.label\}\)/);
for(const mode of ['complete','compact','immersive'])assert.ok(visual.includes(mode)&&css.includes(mode));
for(const name of ['cardDialog','questionDialog','simDialog'])assert.ok(html.includes('id="'+name+'"')&&visual.includes(name));
assert.match(visual,/nxReadingPrefs/);assert.match(read('plan_catalog.js'),/nxReadingPrefs/);
for(const m of prod.matchAll(/(?:src|href)="([^"?]+\.(?:js|css|svg))(?:\?[^"]*)?"/g)){if(!m[1].startsWith('http'))assert.ok(fs.existsSync(path.join(root,m[1])),m[1])}
assert.match(read('study_engine.js'),/nexmir_submit_answer/);
assert.match(read('study_engine.js'),/tickBankTiming\(\);tickOtherQuestionTiming\(\)/);
console.log('V6: '+cases+' previsiones coinciden con la programación real; rutas, bundles y controles comprobados.');

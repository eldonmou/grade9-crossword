/* Append-only attempts: stable IDs prevent duplicate uploads and preserve concurrent practice. */
(function(root){
const DAY=86400000, intervals=[1,3,7,14,30];
function uid(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),(n,i)=>{if(i===6)n=n&15|64;if(i===8)n=n&63|128;return n.toString(16).padStart(2,'0')}).join('').replace(/^(........)(....)(....)(....)(............)$/,'$1-$2-$3-$4-$5')}
function merge(...logs){const out=new Map();for(const log of logs)for(const e of log||[])if(e&&typeof e.id==='string'&&typeof e.word==='string'&&['attempt','legacy','puzzle'].includes(e.kind)&&Number.isFinite(e.at))out.set(e.id,e);return [...out.values()].sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id))}
function migrate(history){return Object.entries(history||{}).map(([word,h])=>({id:uid(),word,kind:'legacy',at:0,baseline:h}))}
function derive(events){const out={};for(const e of merge(events)){if(e.kind==='puzzle')continue;let h=out[e.word]||{seen:0,correct:0,streak:0,needs:false,next:0};if(e.kind==='legacy'){let b=e.baseline||{};h.seen+=Number(b.seen)||0;h.correct+=Number(b.correct)||0;h.streak=Number(b.streak)||0;h.needs=!!b.needs;h.next=Number(b.next)||0;}else{h.seen++;if(e.independent){h.correct++;h.streak++;h.needs=false;h.next=e.at+intervals[Math.min(h.streak-1,4)]*DAY}else{h.streak=0;h.needs=true;h.next=e.at}}out[e.word]=h}return out}
function report(events,days,now=Date.now()){let cutoff=days?now-days*DAY:0;let recent=merge(events).filter(e=>e.kind==='attempt'&&e.at>=cutoff);return {recent,unique:new Set(recent.map(e=>e.word)).size,independent:recent.filter(e=>e.independent).length,seconds:recent.reduce((s,e)=>s+(Number(e.seconds)||0),0),history:derive(events),legacy:events.some(e=>e.kind==='legacy')}}
function puzzles(events){return merge(events).filter(e=>e.kind==='puzzle')}
function day(t){const d=new Date(t);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function streak(events,now=Date.now()){const dates=new Set(events.filter(e=>e.kind==='attempt'&&e.at>0).map(e=>day(e.at)));const d=new Date(now);if(!dates.has(day(+d)))d.setDate(d.getDate()-1);let n=0;while(dates.has(day(+d))){n++;d.setDate(d.getDate()-1)}return n}
root.TrailProgress={uid,merge,migrate,derive,report,puzzles,streak,day};})(globalThis);

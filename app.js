/* TOEIC 990 Mastery v1.3.0 */
(()=>{'use strict';
const D=window.TOEIC_DATA, ITEMS=D.items, BY=new Map(ITEMS.map(x=>[x.id,x]));
const CATS=[
 {k:'p1',n:'Part 1 写真描写',ls:true},{k:'p2',n:'Part 2 応答',ls:true},{k:'p3',n:'Part 3 会話',ls:true},{k:'p4',n:'Part 4 説明文',ls:true},
 {k:'subj',n:'仮定法',p5:true},{k:'tense',n:'時制の一致',p5:true},{k:'inv',n:'倒置',p5:true},
 {k:'prep',n:'語法',p5:true},{k:'agr',n:'一致・品詞',p5:true},{k:'verbal',n:'準動詞',p5:true},{k:'conn',n:'接続詞・関係詞',p5:true},{k:'voc',n:'語彙',p5:true},{k:'p6',n:'Part 6 長文穴埋め'},{k:'p7s',n:'Part 7 単一文書'},{k:'p7',n:'Part 7 複数文書'},{k:'wd',n:'単語',wd:true}];
const QS=ITEMS.filter(x=>x.cat!=='wd'),WD=ITEMS.filter(x=>x.cat==='wd');
const CAT=Object.fromEntries(CATS.map(c=>[c.k,c]));
const KEY='toeic990_v1', SB_URL='https://aehbotfddveisdpufksb.supabase.co', SB_KEY='sb_publishable_Ys364v3KM_Oc1loOo550uQ_QPrx2RB9', TABLE='toeic_device_progress';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

/* ---------- store ---------- */
function uid(){return (crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2))}
function load(){let s=null;try{s=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
 s=s&&typeof s==='object'?s:{};s.deviceId=s.deviceId||uid();s.attempts=Array.isArray(s.attempts)?s.attempts:[];s.resetAt=+s.resetAt||0;s.remote=s.remote||{};s.ses=s.ses&&typeof s.ses==='object'?s.ses:{};return s}
let S=load();
function save(push=true){S.updatedAt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(push)Sync.schedule()}
function resetAt(){let r=S.resetAt;for(const row of Object.values(S.remote))r=Math.max(r,+row.resetAt||0);return r}
function allAttempts(){const r=resetAt(),seen=new Set(),out=[];
 const add=(dev,a)=>{if(!a||!BY.has(a.id)||a.at<=r)return;const k=dev+'|'+a.at+'|'+a.id;if(seen.has(k))return;seen.add(k);out.push(a)};
 S.attempts.forEach(a=>add(S.deviceId,a));for(const[dev,row]of Object.entries(S.remote))if(dev!==S.deviceId)(row.attempts||[]).forEach(a=>add(dev,a));
 return out.sort((a,b)=>a.at-b.at)}
function stats(){const per=new Map(ITEMS.map(x=>[x.id,[]]));const all=allAttempts();all.forEach(a=>per.get(a.id).push(a));
 const st={},now=Date.now();for(const[id,H]of per){const h=H.map(a=>a.ok),n=h.length;let k=0;while(k<n&&h[n-1-k])k++;
  const lastAt=n?H[n-1].at:0; // 復習の間隔：誤答=すぐ、連続正解1回=翌日、2回=7日、3回=21日、4回以上=60日
  st[id]={n,ok:h.filter(Boolean).length,last:n?h[n-1]:null,mastered:k>=2,due:n>0&&(!k||now>=lastAt+[0,18*36e5,6.7*864e5,20.7*864e5,59.7*864e5][Math.min(k,4)])}}return {st,all}}
/* ---------- 途中のセッション（端末をまたいで再開） ----------
   S.ses[id]={id,t,ids,i,order,log,picked,mode,cat,title}。終わったものは {id,t,end:1} */
const LS=id=>!!CAT[BY.get(id).cat].ls,dayOf=t=>{const d=new Date(t);return Math.floor((t-d.getTimezoneOffset()*6e4)/864e5)},today=()=>dayOf(Date.now());
function sessions(){const m=new Map(),r=resetAt();const put=x=>{if(x&&x.id&&x.t>r&&(!m.has(x.id)||x.t>m.get(x.id).t))m.set(x.id,x)};
 Object.values(S.ses).forEach(put);for(const[dev,row]of Object.entries(S.remote))if(dev!==S.deviceId)Object.values(row.ses||{}).forEach(put);
 return [...m.values()].filter(x=>!x.end&&x.ids&&x.ids.every(i=>BY.has(i))).sort((a,b)=>b.t-a.t)}
function keep(s,push=true){s.t=Date.now();S.ses[s.id]=s;save(push)}
function endSes(id){S.ses[id]={id,t:Date.now(),end:1};const d=Date.now()-30*864e5;for(const[k,x]of Object.entries(S.ses))if(x.end&&x.t<d)delete S.ses[k];
 Object.values(S.ses).filter(x=>!x.end).sort((a,b)=>b.t-a.t).slice(6).forEach(x=>{S.ses[x.id]={id:x.id,t:Date.now(),end:1}});save()}

/* ---------- view routing ---------- */
const VIEWS=['home','drill','strategy','roadmap','record'];
function show(v){if(!VIEWS.includes(v))v='home';$$('.view').forEach(s=>s.hidden=s.dataset.view!==v);$$('#nav a').forEach(a=>{const on=a.dataset.view===v;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 if(v!=='drill'){hush();leave()}if(v==='strategy')wire();if(v==='home')renderHome();if(v==='record')renderRecord();if(v!=='drill')Q.res=false;if(v==='drill'&&!Q.session&&!Q.res)renderDrill();window.scrollTo({top:0})}
/* 画面を離れたら、いまの問題を保存して閉じる */
function leave(){document.body.classList.remove('in-ses');const s=Q.session;if(!s)return;Q.session=null;clearInterval(Q.timer);if(s.log.length&&s.i<s.ids.length)keep(s);else endSes(s.id)}
window.addEventListener('hashchange',()=>show(location.hash.slice(1)));

/* ---------- home ---------- */
const fmtT=t=>{const d=new Date(t);return `${d.getMonth()+1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`};
const sesRow=x=>`<div class="pz"><div><strong>${esc(x.title)}</strong><span>${x.log.length} / ${x.ids.length}問に解答・正解 ${x.log.filter(r=>r.ok).length}・${fmtT(x.t)}</span></div><button class="icon-btn" type="button" data-drop="${x.id}" aria-label="${esc(x.title)}の途中の記録を消す">×</button><button class="btn" type="button" data-resume="${x.id}">再開</button></div>`;
const at1=x=>x.picked!==null?Math.min(x.i+2,x.ids.length):x.i+1;
function week(all){const day=t=>{const d=new Date(t);return Math.floor((t-d.getTimezoneOffset()*6e4)/864e5)},t=day(Date.now()),c=Array(7).fill(0);all.forEach(a=>{const d=t-day(a.at);if(d>=0&&d<7)c[6-d]++});const m=Math.max(10,...c);
 return `<div class="wk">${c.map((n,i)=>`<div><b>${n||''}</b><i class="${i===6?'td':''}" style="height:${Math.max(3,Math.round(n/m*64))}px"></i><span>${i===6?'今日':'日月火水木金土'[new Date(Date.now()-(6-i)*864e5).getDay()]}</span></div>`).join('')}</div>`}
/* 今日のメニュー：復習 → 文法・語彙 → リスニング → 長文。どのパートを出すかは、解いた数が少ない順・正答率が低い順で決める */
function menu(){const {st,all}=stats(),d=today();const M={d,...(S.menu&&S.menu.d===d?S.menu:{})};for(const[k,r]of Object.entries(S.remote))if(k!==S.deviceId&&r.menu&&r.menu.d===d)Object.assign(M,r.menu);
 const units=(f,n)=>{const g=new Map();ITEMS.filter(f).forEach(x=>{const k=x.passageId||x.id;(g.get(k)||g.set(k,[]).get(k)).push(x)});const rank=x=>{const s=st[x.id];return s.last===false?0:s.due?1:!s.n?2:!s.mastered?3:4};
  const out=[];for(const[,a]of shuffle([...g.values()]).map(a=>[Math.min(...a.map(rank)),a]).sort((a,b)=>a[0]-b[0])){if(out.length>=n)break;out.push(...a.map(x=>x.id))}return out};
 const low=ks=>ks.map(k=>{const xs=ITEMS.filter(x=>x.cat===k),h=all.filter(a=>BY.get(a.id).cat===k),r=h.slice(-20);return[k,h.length/xs.length,r.length?r.filter(a=>a.ok).length/r.length:0]}).sort((a,b)=>Math.floor(a[1]*2)-Math.floor(b[1]*2)||a[2]-b[2])[0][0];
 const due=QS.filter(x=>st[x.id].due),lk=low(['p1','p2','p3','p4']),rk=low(['p6','p7s','p7']),wn=WD.filter(x=>!st[x.id].n).length,wd=WD.filter(x=>st[x.id].due).length;
 const steps=[
  {k:'A',t:due.length?`復習 ${Math.min(due.length,10)}問`:"復習",s:due.length?`間違えた問題と、忘れるころの問題（全部で${due.length}問）`:all.length?'今日の復習は終わり':'解いた問題が、翌日からここに戻ってくる',m:5,done:M.A||(!due.length&&all.length>0),wait:!due.length,go:()=>['復習',units(x=>x.cat!=='wd'&&st[x.id].due,10)]},
  {k:'W',t:wn+wd?`単語 ${Math.min(20,wn+wd)}語`:'単語',s:wd?`復習 ${Math.min(20,wd)}語${wd<20&&wn?`・新しい単語 ${Math.min(20-wd,wn)}語`:''}`:wn?`新しい単語（残り${wn}語）`:'今日の復習は終わり',m:4,done:M.W||(!wn&&!wd),go:()=>['単語',units(x=>x.cat==='wd'&&(st[x.id].due||!st[x.id].n),20)]},
  {k:'B',t:'文法・語彙 10問',s:'Part 5型。1問20秒が目安',m:5,done:M.B,go:()=>['文法・語彙',units(x=>CAT[x.cat].p5,10)]},
  {k:'C',t:'リスニング',s:`${CAT[lk].n}${lk==='p1'||lk==='p2'?' 10問':' 2セット'}。解いたら台本で聞き直す`,m:10,done:M.C,go:()=>['リスニング・'+CAT[lk].n,units(x=>x.cat===lk,lk==='p1'||lk==='p2'?10:6)]},
  {k:'D',t:'長文 1文書',s:CAT[rk].n,m:8,done:M.D,go:()=>['長文・'+CAT[rk].n,units(x=>x.cat===rk,1)]}];
 return{steps,next:steps.find(x=>!x.done&&!x.wait)}}
function startStep(k){const x=menu().steps.find(z=>z.k===k);if(!x)return;const[title,ids]=x.go();if(!ids.length)return note('いま出せる問題がありません');begin({title:'今日のメニュー：'+title,ids,step:k})}
/* 実力チェック：全パートから52問。解説は最後にまとめて出す */
function startCheck(){const g=(c,n)=>{const m=new Map();ITEMS.filter(x=>x.cat===c).forEach(x=>{const k=x.passageId||x.id;(m.get(k)||m.set(k,[]).get(k)).push(x.id)});return shuffle([...m.values()]).slice(0,n).flat()};
 const one=pid=>ITEMS.filter(x=>x.passageId===pid).map(x=>x.id);const dp=shuffle(['p7-02','p7-03','p7-04','p7-05'])[0],sg=shuffle(SETS('p7s').filter(a=>a.length===3))[0];
 begin({title:'実力チェック',test:1,ids:[...g('p1',4),...g('p2',8),...g('p3',2),...g('p4',2),...shuffle(CATS.filter(c=>c.p5).flatMap(c=>g(c.k,2))),...g('p6',1),...sg,...one(dp)]})}
function SETS(c){const m=new Map();ITEMS.filter(x=>x.cat===c).forEach(x=>{const k=x.passageId||x.id;(m.get(k)||m.set(k,[]).get(k)).push(x.id)});return[...m.values()]}
/* ハーフ模試：本番の半分（Listening 50問・Reading 50問）。Reading は本番と同じ速さになる37分30秒で打ち切る。解いた回数が少ない問題から選ぶ */
const MOCK_RC=2250;
function startMock(){const {st}=stats();const seen=a=>Math.max(...a.map(i=>st[i].n));const by=(c,f=()=>true)=>shuffle(SETS(c).filter(f)).sort((a,b)=>seen(a)-seen(b));
 const fit=(L,n)=>{for(let t=0;t<400;t++){const o=[];let s=0;for(const a of(t?shuffle(L):L))if(s+a.length<=n){o.push(a);s+=a.length}if(s===n)return o.flat()}return L.flat().slice(0,n)};
 const p5=shuffle(QS.filter(x=>CAT[x.cat].p5)).sort((a,b)=>st[a.id].n-st[b.id].n),pick5=[],q={};for(const x of p5){if(pick5.length>=15)break;if((q[x.cat]||0)>=(x.cat==='voc'?4:2))continue;q[x.cat]=(q[x.cat]||0)+1;pick5.push(x.id)}
 begin({title:'ハーフ模試',test:1,mock:1,rem:MOCK_RC,ids:[...by('p1').slice(0,3).flat(),...by('p2').slice(0,14).flat(),...by('p3').slice(0,6).flat(),...by('p4').slice(0,5).flat(),...shuffle(pick5),...by('p6').slice(0,2).flat(),...fit(by('p7s'),17),...by('p7',a=>a.length===5).slice(0,2).flat()]})}
const checks=()=>{const m=new Map();[S.checks||[],...Object.entries(S.remote).filter(([k])=>k!==S.deviceId).map(([,r])=>r.checks||[])].flat().forEach(c=>{if(c&&c.t>resetAt())m.set(c.t,c)});return[...m.values()].sort((a,b)=>a.t-b.t)};
const PART={p1:'Part 1',p2:'Part 2',p3:'Part 3',p4:'Part 4',p5:'Part 5',p6:'Part 6',p7:'Part 7'},partOf=id=>{const c=BY.get(id).cat;return CAT[c].p5?'p5':c==='p7s'?'p7':c};
const partBars=by=>`<div class="pb">${Object.keys(PART).filter(k=>by[k]).map(k=>{const[a,b]=by[k],pc=Math.round(a/b*100);return `<div><span>${PART[k]}</span><i><em class="${pc<60?'lo':pc<85?'mi':''}" style="width:${pc}%"></em></i><b>${a}/${b}</b></div>`}).join('')}</div>`;
const lr=by=>{const f=ks=>{let a=0,b=0;ks.forEach(k=>{if(by[k]){a+=by[k][0];b+=by[k][1]}});return b?Math.round(a/b*100):0};return[f(['p1','p2','p3','p4']),f(['p5','p6','p7'])]};
function renderHome(){const {st,all}=stats();const m=QS.filter(x=>st[x.id].mastered).length,ss=sessions(),M=menu(),ck=checks(),lc=ck[ck.length-1];
 $('#masterNum').textContent=m;$('#masterBar').style.width=(m/QS.length*100)+'%';
 $('#catChips').innerHTML=CATS.map(c=>{const xs=ITEMS.filter(x=>x.cat===c.k),d=xs.filter(x=>st[x.id].mastered).length;return `<button type="button" class="chip ${d===xs.length?'done':''}" data-gocat="${c.k}">${esc(c.n)} ${d}/${xs.length}</button>`}).join('');
 const first=!lc&&!ss.length;
 $('#homeStart').textContent=ss.length?`続きから：${ss[0].title}（${at1(ss[0])} / ${ss[0].ids.length}問目）`:first?'実力チェックを始める（約30分）':M.next?`${M.next.t.replace(/ \d+問$/,'')}を始める`:'もう10問解く';
 $('#homeNew').hidden=!first;$('#homeNew').textContent='先に今日のメニューへ';
 $('#homeLead').textContent=ss.length?'前回の続きから始められます':first?'まず、いまの実力を測る':M.next?'今日のメニュー':'今日の分は終わりました';
 $('#homeHint').textContent=first?'全パートから52問。どこを伸ばすかが分かり、毎日のメニューに反映される。途中で中断しても続きから解ける。':M.next?`残り約${M.steps.filter(x=>!x.done&&!x.wait).reduce((a,x)=>a+x.m,0)}分`:'また明日。復習の問題が自動で用意される。';
 $('#menuList').innerHTML=M.steps.map((x,i)=>`<li class="${x.done?'done':''}"><span class="c">${x.done?'✓':i+1}</span><div><strong>${esc(x.t)}</strong><span>${esc(x.s)}</span></div>${x.done||x.wait?'':`<button class="btn" type="button" data-step="${x.k}">始める</button>`}</li>`).join('');
 $('#sesCard').hidden=!ss.length;$('#sesList').innerHTML=ss.map(sesRow).join('');
 const pv=ck[ck.length-2],df=k=>{if(!pv)return'';const d=lr(lc.by)[k]-lr(pv.by)[k];return ` <small class="${d<0?'dn':'up'}">${d>0?'+':''}${d}</small>`};
 const tb=`<div class="btn-row"><button class="btn" type="button" data-act="check">実力チェック（52問・約30分）</button><button class="btn" type="button" data-act="mock">ハーフ模試（100問・約1時間）</button></div>`;
 $('#checkBox').innerHTML=lc?`<p class="lr"><span>Listening <b>${lr(lc.by)[0]}%</b>${df(0)}</span><span>Reading <b>${lr(lc.by)[1]}%</b>${df(1)}</span></p>${partBars(lc.by)}<p class="muted sm">${fmtT(lc.t)} の${lc.m?'ハーフ模試':'実力チェック'}の正答率${pv?'。小さい数字は前回との差':''}。スコアの換算ではない。</p>${tb}`:`<p class="muted">まだ測っていません。Listening と Reading の正答率をパート別に出します。</p>${tb}`;
 $('#weekBox').innerHTML=week(all);}

/* ---------- drill ---------- */
const Q={mode:'smart',cat:'all',session:null,timer:0};
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const MODE={smart:'おすすめ10問',all:'全問',wrong:'誤答のみ'};
function pick(){const {st}=stats();let pool=ITEMS.filter(x=>Q.cat==='all'?!CAT[x.cat].ls&&x.cat!=='wd':x.cat===Q.cat);const lim=Q.cat==='wd'?20:10;
 if(Q.mode==='wrong')return pool.filter(x=>st[x.id].last===false).map(x=>x.id);
 if(Q.mode==='all')return pool.map(x=>x.id);
 // 文書問題は、同じ文書の設問をまとめて1組として選ぶ
 const g=new Map();pool.forEach(x=>{const k=x.passageId||x.id;(g.get(k)||g.set(k,[]).get(k)).push(x)});
 const rank=x=>{const s=st[x.id];return s.last===false?0:s.due?1:!s.n?2:!s.mastered?3:4};
 const units=shuffle([...g.values()]).map(a=>[Math.min(...a.map(rank)),a]).sort((a,b)=>a[0]-b[0]);
 const out=[];let psg=0;for(const[,a]of units){if(out.length>=lim)break;if(a[0].passageId){if(Q.cat==='all'&&psg++)continue;if(out.length+a.length>13)continue}out.push(...a.map(x=>x.id))}
 return out}
function startSession(){const ids=pick();if(!ids.length){Q.session=null;return renderDrill()}
 begin({title:(Q.cat==='all'?'':CAT[Q.cat].n+'・')+(Q.cat==='wd'&&Q.mode==='smart'?'20語':MODE[Q.mode]),mode:Q.mode,cat:Q.cat,ids})}
function begin(o){leave();Q.session={id:uid(),t:Date.now(),mode:'smart',cat:'all',i:0,picked:null,order:o.ids.map(id=>shuffle(BY.get(id).opts.map((_,i)=>i))),log:[],...o};if(location.hash!=='#drill')location.hash='drill';show('drill');renderDrill()}
function resumeSession(id){const x=sessions().find(s=>s.id===id);if(!x){note('この続きは、ほかの端末で終わっています');return refresh()}
 const s=JSON.parse(JSON.stringify(x));if(s.picked!==null&&s.i+1<s.ids.length){s.i++;s.picked=null}delete s.said;delete s.heard;Q.session=s;Q.mode=s.mode||'smart';Q.cat=s.cat||'all';keep(s);if(location.hash==='#drill')renderDrill();else{location.hash='drill';renderDrill()}}
let nT=0;function note(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(nT);nT=setTimeout(()=>e.hidden=true,2600)}
/* 音声：端末の読み上げ機能。効果音のような声が混ざる端末があるので、人の声だけを名前で選ぶ */
const TTS='speechSynthesis'in window;const VF=['Samantha','Microsoft Aria','Microsoft Jenny','Karen','Google UK English Female','Ava','Allison','Zoe','Serena','Kate','Microsoft Sonia','Microsoft Natasha','Google US English','Susan','Moira','Tessa','Microsoft Zira','Microsoft Hazel','Shelley','Sandy','Flo'],VM=['Daniel','Microsoft Guy','Alex','Google UK English Male','Tom','Evan','Aaron','Nathan','Arthur','Oliver','Gordon','Microsoft Ryan','Microsoft Andrew','Microsoft Brian','Microsoft David','Microsoft Mark','Rishi','Reed','Eddy','Rocko'];
let VO={f:[],m:[],any:[]};const loadV=()=>{const a=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));const by=L=>{const o=[];for(const n of L){const v=a.find(v=>v.name===n||v.name.startsWith(n+' ')||v.name.startsWith(n+'('));if(v&&!o.includes(v)&&!(n==='Google US English'&&v.name!==n))o.push(v)}return o};
 VO.f=by(VF);VO.m=by(VM);VO.any=VO.f.concat(VO.m);if(!VO.any.length)VO.any=a.filter(v=>!/albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|grand|ささやき|オルガン|スーパースター|トリノイド|ベル|道化|震え/i.test(v.name))};
if(TTS){loadV();speechSynthesis.addEventListener?.('voiceschanged',loadV)}
let run=0,keepU=[];function hush(){run++;if(TTS)speechSynthesis.cancel();$$('.ln.on').forEach(e=>e.classList.remove('on'));playing(false)}
const playing=on=>$$('[data-act=say]').forEach(b=>{b.dataset.on=on?'1':'';b.textContent=on?'止める':(b.dataset.t||'もう一度聞く')});
const RATE=()=>S.rate||1;
function say(list,onLine){if(!TTS)return;hush();if(!VO.any.length)loadV();const id=run;keepU=[];speechSynthesis.resume();playing(true);
 list.forEach(([t,k='f1',i],n)=>{const u=new SpeechSynthesisUtterance(t),g=k[0],P=VO[g];let v=P.length?P[(+k[1]-1)%P.length]:VO.any[0];if(v){u.voice=v;u.lang=v.lang}else u.lang='en-US';if(!P.length)u.pitch=g==='f'?1.18:.82;else if(P.length===1&&k[1]==='2')u.pitch=g==='f'?1.2:.85;u.rate=.95*RATE();
  u.onstart=()=>{if(id===run&&onLine)onLine(i)};u.onend=u.onerror=()=>{if(id===run&&n===list.length-1){playing(false);if(onLine)onLine(null)}};keepU.push(u);speechSynthesis.speak(u)})}
const AU=pid=>D.audio&&D.audio[pid];
const mark=i=>$$('.ln').forEach((e,k)=>e.classList.toggle('on',k===i));
function lines(pid){const a=AU(pid);return a.lines.map(([w,t],i)=>[t,a.who[w],i])}
const plain=x=>x.ex.replace(/\*/g,'');
function speak(s){const x=BY.get(s.ids[s.i]),ord=s.order[s.i];if(x.cat==='wd')return say(s.picked===null?[[x.q,'f1']]:[[x.q,'f1'],[plain(x),'m1']]);if(AU(x.passageId))return say(lines(x.passageId),mark);
 const o=x.cat==='p1'?['f1','f1']:s.i%2?['m1','f1']:['f1','m1'];say([...(x.cat==='p1'?[]:[[x.q,o[0]]]),...ord.map((k,i)=>['ABCD'[i]+'. '+x.opts[k],o[1]])])}
function audioPanel(x,s,open){const a=AU(x.passageId);return `<div class="aud"><p class="muted sm">${x.cat==='p3'?`会話${Object.keys(a.who).length===3?'（3人）':''}`:'説明文'}${open?`：${esc(a.title)}`:''}</p><div class="aud-c">${s.test&&s.heard&&s.heard[x.passageId]?'<span class="muted sm">本番と同じく、流れるのは1回だけ</span>':'<button class="btn primary" type="button" data-act="say" data-t="音声を聞く">音声を聞く</button>'}${s.test?'':rateSeg()}</div>
 ${a.g?`<div class="gr"><h4>${esc(a.g[0])}</h4><table>${a.g[1].map((r,i)=>`<tr>${r.map(c=>i?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div>`:''}
 ${open?`<div class="scr"><p class="muted sm">行を押すと、その文だけ流れる。</p>${a.lines.map(([w,t,ja],i)=>`<button type="button" class="ln" data-ln="${i}"><b>${Object.keys(a.who).length>1?({W:'女性',M:'男性',A:'アマラ'})[w]||w:''}</b><span>${esc(t)}<small>${esc(ja)}</small></span></button>`).join('')}${HOW}</div>`:s.test?'':'<p class="muted sm">台本は、この音声の設問をすべて答えると開く。先に設問を読んでから聞く。</p>'}</div>`}
const HOW='<div class="how"><strong>解いたあとの練習</strong><ol><li>台本を見ながら、もう一度通して聞く</li><li>聞き取れなかった行だけを、分かるまで押して聞く</li><li>音声のすぐ後を追って、3回声に出す</li></ol></div>';
const rateSeg=()=>`<div class="seg rate" role="group" aria-label="速さ">${[[.8,'ゆっくり'],[1,'標準'],[1.15,'速い']].map(([v,t])=>`<button type="button" data-rate="${v}" aria-pressed="${RATE()===v}">${t}</button>`).join('')}</div>`;
function segs(){
 $$('#modeSeg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===Q.mode)));
 $('#catSeg').innerHTML=[{k:'all',n:'すべての分野'},...CATS].map(c=>`<button type="button" data-cat="${c.k}" aria-pressed="${Q.cat===c.k}">${esc(c.n)}</button>`).join('');}
function passageHtml(pid){const P=D.passages[pid];if(!P)return '';
 return `<div class="psg" tabindex="0" aria-label="問題文書">`+P.map(d=>{const[title,meta,...body]=d;return `<div class="doc"><h4>${esc(title)}</h4><div class="meta">${esc(meta)}</div>${body.map(t=>`<p>${esc(t)}</p>`).join('')}</div>`}).join('')+`</div>`}
const mmss=s=>{s=Math.ceil(s);return `${s/60|0}:${String(s%60).padStart(2,'0')}`};
function renderDrill(){Q.res=false;$('#view-drill').classList.remove('res');segs();const card=$('#drillCard');clearInterval(Q.timer);const s=Q.session;const on=!!(s&&s.i<s.ids.length);$('#view-drill').classList.toggle('in-session',on);document.body.classList.toggle('in-ses',on);
 if(!s){const n=pick().length,ss=sessions();
  const {st}=stats();card.innerHTML=`<div class="d-body"><div class="st-g"><div>${ss.length?`<div><h2 class="h">途中のドリル</h2>${ss.map(sesRow).join('')}</div>`:''}<div class="empty">${n?`<p><strong>${n}${Q.cat==='wd'?'語':'問'}</strong>を出題します。</p><p class="sm">${Q.cat!=='all'&&CAT[Q.cat].ls?'始めると音声が流れます。イヤホンか、音を出せる場所で。':Q.cat==='wd'&&Q.mode==='smart'?'忘れるころの単語と、新しい単語を混ぜて出します。覚えた単語は、翌日・7日後・21日後・60日後に戻ります。':Q.mode==='smart'?'誤答 → 復習の時期が来た問題 → 未着手 の順に選びます。':Q.mode==='wrong'?'直近で間違えた問題だけを出します。':'範囲内の全問を出します。途中で中断しても、続きから再開できます。'}</p>`:`<p>${Q.mode==='wrong'?'誤答はありません。':'該当する問題がありません。'}</p>`}
  ${n?'<button class="btn primary lg" type="button" data-act="start" style="margin-top:14px">始める</button>':''}</div></div><div><h2 class="h">分野ごとの進み</h2><div class="cps">${CATS.map(c=>{const xs=ITEMS.filter(x=>x.cat===c.k),m=xs.filter(x=>st[x.id].mastered).length;return `<button type="button" class="cp" data-gocat="${c.k}"><b>${esc(c.n)}</b><span>${m} / ${xs.length}</span><i><em style="width:${Math.round(m/xs.length*100)}%"></em></i></button>`}).join('')}</div></div></div></div>`;return}
 if(s.i>=s.ids.length)return renderResult(card,s);
 const id=s.ids[s.i],x=BY.get(id),ord=s.order[s.i],c=CAT[x.cat],done=s.picked!==null,okN=s.log.filter(r=>r.ok).length,p2=x.cat==='p2'||x.cat==='p1',wd=x.cat==='wd',exh=wd?esc(x.ex).replace(/\*([^*]+)\*/,'<b>$1</b>'):'',au=AU(x.passageId),lastQ=!s.ids[s.i+1]||BY.get(s.ids[s.i+1]).passageId!==x.passageId,LT='ABCD';
 let h=`<div class="d-head"><span class="d-t">${esc(s.title)}</span><span class="d-count">${s.i+1} / ${s.ids.length}</span><span class="d-prog"><i style="width:${s.i/s.ids.length*100}%"></i></span><span class="d-score">${s.test?'結果は最後に':'正解 '+okN}</span></div><div class="d-grid ${x.passageId?'has-psg':''}">`;
 if(x.passageId)h+=`<div class="d-psg ${au&&done&&lastQ?'open':''}">${au?audioPanel(x,s,done&&lastQ):passageHtml(x.passageId)}</div>`;
 h+=`<div class="d-body"><div class="d-tags"><span class="tag">${esc(c.n)}</span>${c.p5?'<span class="tag gray">Part 5 型</span>':''}${wd?`<span class="tag gray">${esc(x.topic)}</span>`:''}${c.p5&&!done&&!s.mock?'<span class="timer" id="timer">0秒 / 目安20秒</span>':''}${s.mock&&!c.ls?`<span class="timer" id="rem">残り ${mmss(s.rem)}</span>`:''}</div>`;
 if(x.svg)h+=`<div class="p1">${x.svg}</div>`;
 h+=p2&&!done?`<div class="hear"><div class="aud-c">${s.test&&s.heard&&s.heard[id]?'<span class="muted sm">本番と同じく、流れるのは1回だけ</span>':'<button class="btn primary" type="button" data-act="say">もう一度聞く</button>'}${s.test?'':rateSeg()}</div><p class="muted sm">${TTS?(x.cat==='p1'?'絵を見て、流れる4つの英文から合うものを選ぶ。':'質問と3つの応答が流れる。')+(s.test?'':'本番は1回だけなので、まず1回で選ぶ。'):'この端末では音声を出せません。英文を読んで選びます。'}</p>${TTS||x.cat==='p1'?'':`<p class="qtxt">${esc(x.q)}</p>`}</div>`:x.cat==='p1'?'':wd?`<div class="wd"><p class="w"><strong lang="en">${esc(x.q)}</strong><span>${esc(x.pos)}</span>${TTS?`<button class="btn" type="button" data-act="say" data-t="聞く">聞く</button>`:''}</p><p class="ex" lang="en">${exh}</p>${done?`<p class="tr">${esc(x.tr)}</p>`:''}</div>`:`<div class="qtxt">${esc(x.q).replace(/___/g,'<span class="blank" aria-label="空所"></span>')}</div>`;
 h+=`<div class="opts ${p2&&!done&&TTS?'abc n'+x.opts.length:''}" role="group" aria-label="選択肢">`+ord.map((oi,pos)=>{let cl='opt';if(done){if(oi===x.answer)cl+=' right';else if(pos===s.picked)cl+=' wrong';else cl+=' dim'}
  return `<button type="button" class="${cl}" data-pos="${pos}" ${done?'disabled':''}><span class="l">${LT[pos]}</span><span>${p2&&!done&&TTS?'':esc(x.opts[oi])}</span></button>`}).join('')+`</div>`;
 if(done){const ok=ord[s.picked]===x.answer,ap=LT[ord.indexOf(x.answer)];
  h+=`<div class="exp ${ok?'y':'n'}" role="status"><div class="v">${ok?'正解':'不正解 — 正解は '+ap}</div>${wd?`<b lang="en">${esc(x.q)}</b>：${esc(x.exp)}`:`${esc(x.exp)}<br><span class="pt">論点：${esc(x.topic)}</span>`}</div>`;
  h+=`<div class="d-foot"><button class="btn primary" type="button" data-act="next" id="nextBtn">${s.i+1>=s.ids.length?'結果を見る':'次の問題'}</button>${p2&&TTS?'<button class="btn" type="button" data-act="say">もう一度聞く</button>':''}<button class="btn" type="button" data-act="quit">中断して保存</button><span class="kbd">Enter で次へ</span></div>`}
 else h+=`<div class="d-foot"><button class="btn" type="button" data-act="quit">中断して保存</button><span class="kbd">1〜${x.opts.length} で選択</span></div>`;
 h+=`</div><aside class="d-side"><h3>この回の問題</h3><div class="qmap">${s.ids.map((_,i)=>`<span class="${s.log[i]?(s.log[i].ok?'y':'n'):''} ${i===s.i?'cu':''}">${i+1}</span>`).join('')}</div><h3>分野</h3><ul class="d-cats">${Object.entries(s.ids.reduce((m,k)=>{const z=BY.get(k).cat;m[z]=(m[z]||0)+1;return m},{})).map(([k,n])=>`<li><span>${esc(CAT[k].n)}</span><b>${n}問</b></li>`).join('')}</ul></aside>`;
 card.innerHTML=h+'</div>';
 if(!done){s.qt0=Date.now();const key=au?x.passageId:p2||wd?id:null;if(key&&s.said!==key){s.said=key;speak(s);(s.heard=s.heard||{})[key]=1}if(s.mock&&!c.ls){let t0=Date.now();Q.timer=setInterval(()=>{const n=Date.now(),d=(n-t0)/1000;t0=n;s.rem=Math.max(0,s.rem-Math.min(d,5));const e=$('#rem');if(e){e.textContent='残り '+mmss(s.rem);e.classList.toggle('over',s.rem<300)}if(s.rem<=0){clearInterval(Q.timer);s.out=s.ids.slice(s.i);s.i=s.ids.length;renderDrill();note('時間切れです。残りは不正解として数えます')}},500)}else if(c.p5){const t=$('#timer');Q.timer=setInterval(()=>{const sec=Math.floor((Date.now()-s.qt0)/1000);if(t){t.textContent=`${sec}秒 / 目安20秒`;t.classList.toggle('over',sec>20)}},500)}}
 else $('#nextBtn')?.focus({preventScroll:true});
 if(TTS&&speechSynthesis.speaking)playing(true)}
function answer(pos){const s=Q.session;if(!s||s.picked!==null)return;const x=BY.get(s.ids[s.i]),ok=s.order[s.i][pos]===x.answer;
 s.picked=pos;const a={id:x.id,ok,at:Date.now(),ms:Date.now()-(s.qt0||Date.now())};s.log.push({...a,cat:x.cat,pos});S.attempts.push(a);if(!(AU(x.passageId)&&BY.get(s.ids[s.i+1])?.passageId===x.passageId))hush();if(s.test)return next();keep(s);renderDrill();if(x.cat==='wd')speak(s)}
function testResult(card,s){const by={};s.log.forEach(r=>{const k=partOf(r.id);(by[k]=by[k]||[0,0])[1]++;if(r.ok)by[k][0]++});(s.out||[]).forEach(i=>{const k=partOf(i);(by[k]=by[k]||[0,0])[1]++});const[l,r]=lr(by);S.checks=(S.checks||[]).concat({t:Date.now(),by,...(s.mock?{m:1}:{})}).slice(-20);const pace=s.mock?[['p5',20],['p6',30],['p7',63]].map(([k,g])=>{const L=s.log.filter(a=>partOf(a.id)===k);return L.length?`<li>${PART[k]}：平均 <b>${Math.round(L.reduce((a,b)=>a+Math.min(b.ms,6e5),0)/L.length/1000)}秒</b>（目安 ${g}秒）</li>`:''}).join(''):'';
 const weak=Object.entries(by).map(([k,[a,b]])=>[k,a/b]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(a=>PART[a[0]]),bad=s.log.map((r,i)=>[r,i]).filter(a=>!a[0].ok);
 card.innerHTML=`<div class="d-body"><div class="st-g"><div><p class="muted sm">${s.mock?'ハーフ模試':'実力チェック'}の結果</p><p class="lr big"><span>Listening <b>${l}%</b></span><span>Reading <b>${r}%</b></span></p><p><strong>先に伸ばすのは ${weak.join('・')}。</strong>今日のメニューは、正答率が低いパートを優先して出す。</p>${s.mock?`<p>Reading は${s.out&&s.out.length?`<strong>${s.out.length}問を残して時間切れ</strong>`:`残り ${mmss(s.rem)} で完了`}。</p><ul class="plain">${pace}</ul>`:''}<p class="muted sm">自作の問題での正答率なので、本番のスコアには換算できない。</p><div class="d-foot"><button class="btn primary" type="button" data-act="home">今日のメニューへ</button></div></div><div><h2 class="h">パート別</h2>${partBars(by)}</div></div>
 <div><h2 class="h">間違えた問題（${bad.length}問）</h2>${bad.map(([r,i])=>{const x=BY.get(r.id),a=AU(x.passageId);return `<details class="bx"><summary><span class="tag">${esc(CAT[x.cat].n)}</span>${x.cat==='p1'?esc(x.opts[x.answer]):esc(x.q)}</summary><div>${x.svg?`<div class="p1">${x.svg}</div>`:''}${a?`<p class="sm">${a.lines.map(q=>esc(q[1])).join(' ')}</p>`:''}<p>あなたの答え：${esc(x.opts[s.order[i][r.pos]])}<br><strong>正解：${esc(x.opts[x.answer])}</strong></p><p class="sm">${esc(x.exp)}</p></div></details>`}).join('')||'<p class="muted">全問正解。</p>'}</div></div>`}
function renderResult(card,s){Q.res=true;$('#view-drill').classList.add('res'); // 同期が動いても、結果の画面を消さない
 document.body.classList.remove('in-ses');if(s.step){const d=today();S.menu=S.menu&&S.menu.d===d?S.menu:{d};S.menu[s.step]=1}if(s.test){testResult(card,s);Q.session=null;endSes(s.id);return}const nx=s.step?menu().next:null;const ok=s.log.filter(r=>r.ok).length,tot=s.log.length,by={};
 s.log.forEach(r=>{(by[r.cat]=by[r.cat]||{o:0,t:0});by[r.cat].t++;if(r.ok)by[r.cat].o++});
 const rows=Object.entries(by).map(([k,v])=>{const pc=Math.round(v.o/v.t*100);const tag=pc>=90?'<span class="pill ok">維持</span>':pc>=60?'<span class="pill warn">補強</span>':'<span class="pill bad">要再構築</span>';return `<div class="rr"><span>${esc(CAT[k].n)}</span><span>${v.o}/${v.t}</span><span>${tag}</span></div>`}).join('');
 card.innerHTML=`<div class="d-body"><div><p class="muted sm">結果</p><div class="res-big">${ok} / ${tot}</div><p class="muted sm">正答率 ${tot?Math.round(ok/tot*100):0}%。満点を狙うなら全分野で90%以上が前提。</p></div>
 <div class="rows"><div class="rr h"><span>分野</span><span>正答</span><span>判定</span></div>${rows}</div>
 <p class="sm muted">間違えた問題は「誤答のみ」で解き直せます。直近2回連続で正解すると消し込まれます。</p>
 <div class="d-foot">${s.step?(nx?`<button class="btn primary" type="button" data-step="${nx.k}">次のメニューへ：${esc(nx.t)}</button>`:'<strong>今日のメニューは終わりました。</strong>'):'<button class="btn primary" type="button" data-act="again">次の10問</button>'}<button class="btn" type="button" data-act="wrongs">間違えた問題を解き直す</button><button class="btn" type="button" data-act="home">ホームへ</button></div></div>`;
 Q.session=null;endSes(s.id)}
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;
 if(b.closest('#modeSeg')&&b.dataset.mode){Q.mode=b.dataset.mode;leave();return renderDrill()}
 if(b.dataset.resume)return resumeSession(b.dataset.resume);
 if(b.dataset.drop){if(b.dataset.sure){endSes(b.dataset.drop);refresh();return}b.dataset.sure=1;b.textContent='消す';b.classList.add('sure');setTimeout(()=>{if(document.contains(b)){delete b.dataset.sure;b.textContent='×';b.classList.remove('sure')}},3500);return}
 if(b.dataset.gocat){Q.cat=b.dataset.gocat;Q.mode='smart';leave();if(location.hash==='#drill')renderDrill();else location.hash='drill';return}
 if(b.closest('#catSeg')&&b.dataset.cat){Q.cat=b.dataset.cat;leave();return renderDrill()}
 if(b.classList.contains('opt')&&!b.disabled)return answer(+b.dataset.pos);
 const act=b.dataset.act;
 if(act==='start'||act==='again'){if(act==='again')Q.mode='smart';return startSession()}
 if(act==='wrongs'){Q.mode='wrong';Q.cat='all';return startSession()}
 if(b.dataset.step)return startStep(b.dataset.step);
 if(act==='check')return startCheck();
 if(act==='mock')return startMock();
 if(act==='say'){if(b.dataset.on)return hush();const s=Q.session,x=BY.get(s.ids[s.i]);(s.heard=s.heard||{})[AU(x.passageId)?x.passageId:x.id]=1;speak(s);if(s.test)renderDrill();return}
 if(b.dataset.ln){const pid=BY.get(Q.session.ids[Q.session.i]).passageId,i=+b.dataset.ln;return say([lines(pid)[i]],mark)}
 if(b.dataset.rate){S.rate=+b.dataset.rate;save(false);$$('[data-rate]').forEach(e=>e.setAttribute('aria-pressed',String(e===b)));if(TTS&&speechSynthesis.speaking)speak(Q.session);return}
 if(act==='next')return next();
 if(act==='quit'){const n=Q.session.log.length;leave();note(n?'ここまで保存しました。続きから再開できます':'まだ解いていないので、保存する内容はありません');location.hash='home';return}
 if(act==='home'){location.hash='home';return}
 if(b.id==='homeStart'){const ss=sessions();if(ss.length)return resumeSession(ss[0].id);if(!checks().length)return startCheck();const n=menu().next;if(n)return startStep(n.k);Q.mode='smart';Q.cat='all';return startSession()}
 if(b.id==='homeNew'){const n=menu().next;return n&&startStep(n.k)}
 if(b.closest('#stratSeg')&&b.dataset.s){$$('#stratSeg button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('.strat').forEach(x=>x.hidden=x.dataset.s!==b.dataset.s);return}
});
document.addEventListener('keydown',e=>{if($('#view-drill').hidden||e.target.matches('input,textarea'))return;const s=Q.session;if(!s)return;
 if(s.picked===null&&/^[1-4]$/.test(e.key)&&+e.key<=BY.get(s.ids[s.i]).opts.length){e.preventDefault();answer(+e.key-1)}
 else if(s.picked!==null&&e.key==='Enter'&&document.activeElement?.dataset?.act!=='quit'){e.preventDefault();next()}});
function next(){const s=Q.session;if(BY.get(s.ids[s.i+1])?.passageId!==BY.get(s.ids[s.i]).passageId||!BY.get(s.ids[s.i]).passageId)hush();s.i++;s.picked=null;if(s.i<s.ids.length)keep(s);renderDrill();window.scrollTo({top:0})}
addEventListener('pagehide',()=>{const s=Q.session;if(s&&s.log.length&&s.i<s.ids.length)keep(s,false)});

/* ---------- static content ---------- */
function wire(){const ck=checks(),c=ck[ck.length-1],e=$('#diagL');if(!e)return;if(c){const[l]=lr(c.by);e.innerHTML=`<td><b>Listening</b></td><td class="num">${l}%</td><td><span class="pill ${l<60?'bad':l<85?'warn':'ok'}">${l<60?'要強化':l<85?'補強':'維持'}</span></td><td>実力チェック（${fmtT(c.t)}）の正答率。パート別はホームで見られる。</td>`}}
const PARTS=[
 [1,'写真描写',6,'受動態・現在完了の聞き分けと紛らわしい語の引っかけ（is being loaded / has been loaded）。','人がいない絵で being が聞こえたら疑う。間違えた英文は、行を押して書き取る。'],
 [2,'応答問題',25,'間接応答。WH疑問文に「分からない」「担当者に聞いて」で返す型。満点阻害の最大要因。','間接応答だけを集めて反復する。答えたあと、質問と正解を続けて声に出す。'],
 [3,'会話',39,'意図問題と図表参照。3人会話での話者追跡。','先に設問を読む。解いたら台本を開き、根拠の行を押して3回まねる。'],
 [4,'説明文',30,'固有名詞・数値の多い業務連絡。言い換え（paraphrase）の追跡。','Part 3 と同じ。話が切り替わる語（Unfortunately / However / Finally）で身構える。'],
 [5,'短文穴埋め',30,'最大の穴。仮定法、時制の一致、倒置、準動詞、語法・前置詞、一致。','誤答を論点名で記録し、同じ論点を連続正解するまで潰す。',true],
 [6,'長文穴埋め',16,'根拠が空所より後ろに出る。加えて文挿入問題（1セット1問）。','空所で止まらず、段落末まで読んでから戻る手順を固定する。'],
 [7,'読解',54,'複数文書参照（DP 2文書・TP 3文書）のクロス参照問題。実測で落とした箇所。単一文書では、文の位置・意図・NOT 問題。','複数文書は、どの文書を掛け合わせたかを毎問書き出す。単一文書は、根拠の1文を指で示してから選ぶ。',true]];
$('#partsList').innerHTML=PARTS.map(([n,name,q,risk,train,focus])=>`<div class="part ${focus?'focus':''}"><div class="part-top"><span class="part-no">${n}</span><span class="part-name">${name}</span><span class="part-q">${q}問</span></div><span class="lbl">満点を阻む論点</span><p>${esc(risk)}</p><span class="lbl">訓練法</span><p>${esc(train)}</p><button class="btn" type="button" data-gocat="${n===5?'all':'p'+n}">このパートを解く</button></div>`).join('');
const TL=[
 ['Month 0','測定','現在地の確定','このアプリの実力チェックで弱いパートを出す。そのうえで公式テストを1回受け、本番のスコアを確かめる。'],
 ['Month 1–3','文法の穴埋めと単語400','R 400','仮定法・時制の一致・倒置・準動詞・語法。範囲は有限なので最初に潰す。単語は1日20語で、約3週間で一巡する。'],
 ['Month 2–6','Listening の底上げ','L 430','Part 1 はディクテーション、Part 2 は間接応答の型集め、Part 3・4 はリーズニング。文法と並行。'],
 ['Month 6–9','複数文書参照','R 450','DP・TP だけを抽出して訓練。毎問「どの文書とどの文書を掛け合わせたか」を書き出す。'],
 ['Month 9–12','高負荷模試','860 突破','月に1回、このアプリのハーフ模試。受験の1〜2か月前からは公式問題集の200問を時間内で解く（復習を含めて1回約3時間）。860 を超えたら、990 を追うかを判断する。'],
 ['Month 12+','満点領域','990','860 から 990 は別競技。語彙の上積み、Part 2 間接応答の全型網羅、Listening の1問も落とさない精度。さらに数百時間。',true]];
$('#timeline').innerHTML=TL.map(([m,h,g,p,late])=>`<li class="${late?'late':''}"><div class="tl-top"><span class="tl-m">${m}</span><span class="tl-h">${h}</span><span class="tl-g">目標 ${g}</span></div><p>${esc(p)}</p></li>`).join('');

/* ---------- record ---------- */
function renderRecord(){const {st,all}=stats();const ok=all.filter(a=>a.ok).length,m=QS.filter(x=>st[x.id].mastered).length,wm=WD.filter(x=>st[x.id].mastered).length;
 $('#statsBox').innerHTML=`<div class="stat-grid"><div class="stat"><b>${all.length}</b><span>解答数</span></div><div class="stat"><b>${all.length?Math.round(ok/all.length*100):0}%</b><span>正答率</span></div><div class="stat"><b>${m}/${QS.length}</b><span>消し込み（問題）</span></div><div class="stat"><b>${wm}/${WD.length}</b><span>覚えた単語</span></div></div>`;
 $('#catTable').innerHTML=`<div class="rows"><div class="rr h"><span>分野</span><span>消し込み</span><span>直近の誤答</span></div>`+CATS.map(c=>{const xs=ITEMS.filter(x=>x.cat===c.k);return `<div class="rr"><span>${esc(c.n)}</span><span>${xs.filter(x=>st[x.id].mastered).length}/${xs.length}</span><span>${xs.filter(x=>st[x.id].last===false).length}問</span></div>`}).join('')+`</div>`;
 Sync.render()}
$('#exportBtn').addEventListener('click',()=>{const blob=new Blob([JSON.stringify({app:'toeic990',v:1,exportedAt:new Date().toISOString(),resetAt:resetAt(),attempts:allAttempts()},null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='toeic990-record.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)});
$('#importFile').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());if(j.app!=='toeic990'||!Array.isArray(j.attempts))throw 0;const have=new Set(S.attempts.map(a=>a.at+'|'+a.id));let n=0;j.attempts.forEach(a=>{if(BY.has(a.id)&&typeof a.at==='number'&&!have.has(a.at+'|'+a.id)){S.attempts.push({id:a.id,ok:!!a.ok,at:a.at,ms:+a.ms||0});n++}});save();$('#dataMsg').textContent=`${n}件を読み込みました。`;renderRecord()}catch(_){$('#dataMsg').textContent='このファイルは読み込めません。'}e.target.value=''});
$('#resetBtn').addEventListener('click',()=>{$('#resetConfirm').hidden=false});
$('#resetNo').addEventListener('click',()=>{$('#resetConfirm').hidden=true});
$('#resetYes').addEventListener('click',()=>{S.attempts=[];S.ses={};S.menu=null;S.checks=[];S.resetAt=Date.now();save();$('#resetConfirm').hidden=true;$('#dataMsg').textContent='記録をリセットしました。';renderRecord()});

/* ---------- theme ---------- */
const THEMES=['system','dark','light'];
function applyTheme(){const t=S.theme||'system';if(t==='system')document.documentElement.removeAttribute('data-theme');else document.documentElement.dataset.theme=t;$('#themeBtn').title='テーマ：'+({system:'端末に合わせる',dark:'ダーク',light:'ライト'})[t]}
$('#themeBtn').addEventListener('click',()=>{S.theme=THEMES[(THEMES.indexOf(S.theme||'system')+1)%3];save(false);early();applyTheme();sizeUI()});
/* 文字の大きさ・明るさは端末ごと。描画前に読めるよう別キーにも置く */
function early(){try{localStorage.setItem('toeic_theme',S.theme||'system');localStorage.setItem('toeic_size',S.size||'m')}catch(e){}}
function sizeUI(){const z=S.size||'m';z==='m'?document.documentElement.removeAttribute('data-size'):document.documentElement.setAttribute('data-size',z);$$('#sizeSeg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.size===z)));$$('#themeSeg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===(S.theme||'system'))))}
$('#sizeSeg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.size=b.dataset.size;save(false);early();sizeUI()});
$('#themeSeg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.theme=b.dataset.theme;save(false);early();applyTheme();sizeUI()});

/* ---------- sync (Supabase, one row per device) ---------- */
const Sync={client:null,user:null,state:'local',msg:'',t:0,busy:false,
 setDot(){const d=$('#syncDot');d.className='sync-dot'+(this.state==='on'?' on':this.state==='err'?' err':'');d.textContent=this.state==='on'?'同期中':this.state==='err'?'同期エラー':'端末内'},
 async init(){for(let i=0;i<40&&!window.supabase;i++)await new Promise(r=>setTimeout(r,150));
  if(!window.supabase){this.msg='同期ライブラリを読み込めません（オフライン）。記録は端末内に保存されています。';return this.render()}
  this.client=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
  const {data}=await this.client.auth.getSession();this.user=data.session?.user||null;
  this.client.auth.onAuthStateChange((_e,sess)=>{const u=sess?.user||null;const changed=(u&&u.id)!==(this.user&&this.user.id);this.user=u;if(changed){if(u)this.pull(true);else{this.state='local';S.remote={};save(false);this.setDot();this.render();refresh()}}});
  if(this.user)await this.pull(true);else this.render()},
 schedule(){if(!this.user)return;clearTimeout(this.t);this.t=setTimeout(()=>this.push(),1200)},
 async push(){if(!this.user||!this.client)return;const payload={attempts:S.attempts.slice(-12000),ses:S.ses,menu:S.menu||null,checks:S.checks||[],resetAt:S.resetAt,updatedAt:S.updatedAt||Date.now()};
  const {error}=await this.client.from(TABLE).upsert({user_id:this.user.id,device_id:S.deviceId,payload,updated_at:new Date().toISOString()},{onConflict:'user_id,device_id'});
  if(error){this.state='err';this.msg='送信に失敗：'+error.message}else{this.state='on';this.msg='最終同期 '+new Date().toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit'})}this.setDot();this.render()},
 async pull(andPush){if(!this.user||!this.client||this.busy)return;this.busy=true;
  const {data,error}=await this.client.from(TABLE).select('device_id,payload,updated_at');this.busy=false;
  if(error){this.state='err';this.msg=/relation|does not exist|schema cache/i.test(error.message)?'同期用テーブルが未作成です（supabase/toeic_device_progress.sql を実行）。':'受信に失敗：'+error.message;this.setDot();return this.render()}
  S.remote={};(data||[]).forEach(r=>{if(r.device_id!==S.deviceId)S.remote[r.device_id]={attempts:r.payload?.attempts||[],ses:r.payload?.ses||{},menu:r.payload?.menu||null,checks:r.payload?.checks||[],resetAt:+r.payload?.resetAt||0}});
  const r=resetAt();if(r>S.resetAt){S.resetAt=r;S.attempts=S.attempts.filter(a=>a.at>r)}
  save(false);this.state='on';this.msg='最終同期 '+new Date().toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit'})+`・端末 ${(data||[]).length+((data||[]).some(r=>r.device_id===S.deviceId)?0:1)}台`;this.setDot();refresh();if(andPush)this.push();else this.render()},
 render(){const box=$('#syncBox');if(!box)return;
  if(!this.client){box.innerHTML=`<p class="muted">${esc(this.msg||'同期ライブラリを読み込み中…')}</p>`;return}
  if(!this.user){box.innerHTML=`<form class="form" id="loginForm"><p class="muted sm">DLS（運転免許アプリ）と同じアカウントでログインします。</p><label class="field">メールアドレス<input type="email" id="lgEmail" autocomplete="username" required></label><label class="field">パスワード<input type="password" id="lgPass" autocomplete="current-password" required></label><div class="btn-row"><button class="btn primary" type="submit">ログイン</button></div><p class="muted sm" id="lgMsg">${esc(this.msg)}</p></form>`;
   $('#loginForm').addEventListener('submit',async e=>{e.preventDefault();$('#lgMsg').textContent='ログイン中…';const {error}=await this.client.auth.signInWithPassword({email:$('#lgEmail').value.trim(),password:$('#lgPass').value});if(error)$('#lgMsg').textContent='ログインできません：'+error.message});return}
  box.innerHTML=`<p><strong>${esc(this.user.email||'ログイン中')}</strong></p><p class="muted sm">${esc(this.msg)}</p><div class="btn-row"><button class="btn" type="button" id="syncNow">今すぐ同期</button><button class="btn" type="button" id="signOut">ログアウト</button></div>`;
  $('#syncNow').addEventListener('click',()=>this.pull(true));$('#signOut').addEventListener('click',()=>this.client.auth.signOut())}};
function refresh(){if(!$('#view-home').hidden)renderHome();if(!$('#view-record').hidden)renderRecord();if(!$('#view-drill').hidden&&!Q.session&&!Q.res)renderDrill()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')Sync.pull(false)});
setInterval(()=>{if(document.visibilityState==='visible')Sync.pull(false)},90000);

/* ---------- boot ---------- */
early();applyTheme();sizeUI();$$('.nItems').forEach(e=>e.textContent=QS.length);show(location.hash.slice(1)||'home');Sync.setDot();Sync.init();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
window.TOEIC_APP={stats,Q,S:()=>S,sessions,pick,startSession,BY,Sync,menu,checks,startCheck,startStep,begin,VO:()=>VO};
})();

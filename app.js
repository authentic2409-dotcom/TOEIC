/* TOEIC 990 Mastery v1.1.0 */
(()=>{'use strict';
const D=window.TOEIC_DATA, ITEMS=D.items, BY=new Map(ITEMS.map(x=>[x.id,x]));
const CATS=[
 {k:'subj',n:'仮定法',p5:true},{k:'tense',n:'時制の一致',p5:true},{k:'inv',n:'倒置',p5:true},
 {k:'prep',n:'語法',p5:true},{k:'agr',n:'一致・品詞',p5:true},{k:'verbal',n:'準動詞',p5:true},{k:'conn',n:'接続詞・関係詞',p5:true},{k:'voc',n:'語彙',p5:true},{k:'p2',n:'Part 2 応答（音声）'},{k:'p6',n:'Part 6 文挿入'},{k:'p7',n:'Part 7 複数文書'}];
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
function sessions(){const m=new Map(),r=resetAt();const put=x=>{if(x&&x.id&&x.t>r&&(!m.has(x.id)||x.t>m.get(x.id).t))m.set(x.id,x)};
 Object.values(S.ses).forEach(put);for(const[dev,row]of Object.entries(S.remote))if(dev!==S.deviceId)Object.values(row.ses||{}).forEach(put);
 return [...m.values()].filter(x=>!x.end&&x.ids&&x.ids.every(i=>BY.has(i))).sort((a,b)=>b.t-a.t)}
function keep(s,push=true){s.t=Date.now();S.ses[s.id]=s;save(push)}
function endSes(id){S.ses[id]={id,t:Date.now(),end:1};const d=Date.now()-30*864e5;for(const[k,x]of Object.entries(S.ses))if(x.end&&x.t<d)delete S.ses[k];
 Object.values(S.ses).filter(x=>!x.end).sort((a,b)=>b.t-a.t).slice(6).forEach(x=>{S.ses[x.id]={id:x.id,t:Date.now(),end:1}});save()}

/* ---------- view routing ---------- */
const VIEWS=['home','drill','strategy','roadmap','record'];
function show(v){if(!VIEWS.includes(v))v='home';$$('.view').forEach(s=>s.hidden=s.dataset.view!==v);$$('#nav a').forEach(a=>{const on=a.dataset.view===v;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 if(v!=='drill'){hush();leave()}if(v==='home')renderHome();if(v==='record')renderRecord();if(v==='drill'&&!Q.session)renderDrill();window.scrollTo({top:0})}
/* 画面を離れたら、いまの問題を保存して閉じる */
function leave(){document.body.classList.remove('in-ses');const s=Q.session;if(!s)return;Q.session=null;clearInterval(Q.timer);if(s.log.length&&s.i<s.ids.length)keep(s);else endSes(s.id)}
window.addEventListener('hashchange',()=>show(location.hash.slice(1)));

/* ---------- home ---------- */
const fmtT=t=>{const d=new Date(t);return `${d.getMonth()+1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`};
const sesRow=x=>`<div class="pz"><div><strong>${esc(x.title)}</strong><span>${x.log.length} / ${x.ids.length}問に解答・正解 ${x.log.filter(r=>r.ok).length}・${fmtT(x.t)}</span></div><button class="icon-btn" type="button" data-drop="${x.id}" aria-label="${esc(x.title)}の途中の記録を消す">×</button><button class="btn" type="button" data-resume="${x.id}">再開</button></div>`;
const at1=x=>x.picked!==null?Math.min(x.i+2,x.ids.length):x.i+1;
function week(all){const day=t=>{const d=new Date(t);return Math.floor((t-d.getTimezoneOffset()*6e4)/864e5)},t=day(Date.now()),c=Array(7).fill(0);all.forEach(a=>{const d=t-day(a.at);if(d>=0&&d<7)c[6-d]++});const m=Math.max(10,...c);
 return `<div class="wk">${c.map((n,i)=>`<div><b>${n||''}</b><i class="${i===6?'td':''}" style="height:${Math.max(3,Math.round(n/m*64))}px"></i><span>${i===6?'今日':'日月火水木金土'[new Date(Date.now()-(6-i)*864e5).getDay()]}</span></div>`).join('')}</div>`}
function renderHome(){const {st,all}=stats();const m=ITEMS.filter(x=>st[x.id].mastered).length,ss=sessions();
 $('#masterNum').textContent=m;$('#masterBar').style.width=(m/ITEMS.length*100)+'%';
 $('#catChips').innerHTML=CATS.map(c=>{const xs=ITEMS.filter(x=>x.cat===c.k),d=xs.filter(x=>st[x.id].mastered).length;return `<button type="button" class="chip ${d===xs.length?'done':''}" data-gocat="${c.k}">${esc(c.n)} ${d}/${xs.length}</button>`}).join('');
 const main=ITEMS.filter(x=>x.cat!=='p2'),due=main.filter(x=>st[x.id].due).length,unseen=main.filter(x=>!st[x.id].n).length;
 $('#homeStart').textContent=ss.length?`続きから：${ss[0].title}（${at1(ss[0])} / ${ss[0].ids.length}問目）`:'今日のドリルを始める';
 $('#homeNew').hidden=!ss.length;
 $('#homeHint').textContent=`復習 ${due}問・未着手 ${unseen}問の順に10問を出します`;
 $('#sesCard').hidden=!ss.length;$('#sesList').innerHTML=ss.map(sesRow).join('');
 $('#weekBox').innerHTML=week(all);}

/* ---------- drill ---------- */
const Q={mode:'smart',cat:'all',session:null,timer:0};
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const MODE={smart:'おすすめ10問',all:'全問',wrong:'誤答のみ'};
function pick(){const {st}=stats();let pool=ITEMS.filter(x=>Q.cat==='all'?x.cat!=='p2':x.cat===Q.cat);
 if(Q.mode==='wrong')return pool.filter(x=>st[x.id].last===false).map(x=>x.id);
 if(Q.mode==='all')return pool.map(x=>x.id);
 // 文書問題は、同じ文書の設問をまとめて1組として選ぶ
 const g=new Map();pool.forEach(x=>{const k=x.passageId||x.id;(g.get(k)||g.set(k,[]).get(k)).push(x)});
 const rank=x=>{const s=st[x.id];return s.last===false?0:s.due?1:!s.n?2:!s.mastered?3:4};
 const units=shuffle([...g.values()]).map(a=>[Math.min(...a.map(rank)),a]).sort((a,b)=>a[0]-b[0]);
 const out=[];let psg=0;for(const[,a]of units){if(out.length>=10)break;if(a[0].passageId){if(Q.cat==='all'&&psg++)continue;if(out.length+a.length>13)continue}out.push(...a.map(x=>x.id))}
 return out}
function startSession(){const ids=pick();if(!ids.length){Q.session=null;return renderDrill()}
 Q.session={id:uid(),t:Date.now(),title:(Q.cat==='all'?'':CAT[Q.cat].n+'・')+MODE[Q.mode],mode:Q.mode,cat:Q.cat,ids,i:0,picked:null,order:ids.map(id=>shuffle(BY.get(id).opts.map((_,i)=>i))),log:[]};renderDrill()}
function resumeSession(id){const x=sessions().find(s=>s.id===id);if(!x){note('この続きは、ほかの端末で終わっています');return refresh()}
 const s=JSON.parse(JSON.stringify(x));if(s.picked!==null&&s.i+1<s.ids.length){s.i++;s.picked=null}delete s.said;Q.session=s;Q.mode=s.mode||'smart';Q.cat=s.cat||'all';keep(s);if(location.hash==='#drill')renderDrill();else{location.hash='drill';renderDrill()}}
let nT=0;function note(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(nT);nT=setTimeout(()=>e.hidden=true,2600)}
/* Part 2：端末の読み上げ機能で音声を出す */
const TTS='speechSynthesis'in window;let vs=[];const loadV=()=>{vs=speechSynthesis.getVoices().filter(v=>/^en[-_](US|GB|AU|CA)/i.test(v.lang))};if(TTS){loadV();speechSynthesis.addEventListener?.('voiceschanged',loadV)}
function hush(){if(TTS)speechSynthesis.cancel()}
function speak(s){if(!TTS)return;hush();if(!vs.length)loadV();const x=BY.get(s.ids[s.i]),ord=s.order[s.i];const v=vs.length?[vs[(s.i*2)%vs.length],vs[(s.i*2+1)%vs.length]]:[];
 const say=(t,k)=>{const u=new SpeechSynthesisUtterance(t);if(v[k])u.voice=v[k];u.lang=v[k]?.lang||'en-US';u.rate=.96;speechSynthesis.speak(u)};
 say(x.q,0);ord.forEach((o,i)=>say('ABC'[i]+'. '+x.opts[o],1))}
function segs(){
 $$('#modeSeg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===Q.mode)));
 $('#catSeg').innerHTML=[{k:'all',n:'すべての分野'},...CATS].map(c=>`<button type="button" data-cat="${c.k}" aria-pressed="${Q.cat===c.k}">${esc(c.n)}</button>`).join('');}
function passageHtml(pid){const P=D.passages[pid];if(!P)return '';
 return `<div class="psg" tabindex="0" aria-label="問題文書">`+P.map(d=>{const[title,meta,...body]=d;return `<div class="doc"><h4>${esc(title)}</h4><div class="meta">${esc(meta)}</div>${body.map(t=>`<p>${esc(t)}</p>`).join('')}</div>`}).join('')+`</div>`}
function renderDrill(){segs();const card=$('#drillCard');clearInterval(Q.timer);const s=Q.session;const on=!!(s&&s.i<s.ids.length);$('#view-drill').classList.toggle('in-session',on);document.body.classList.toggle('in-ses',on);
 if(!s){const n=pick().length,ss=sessions();
  const {st}=stats();card.innerHTML=`<div class="d-body"><div class="st-g"><div>${ss.length?`<div><h2 class="h">途中のドリル</h2>${ss.map(sesRow).join('')}</div>`:''}<div class="empty">${n?`<p><strong>${n}問</strong>を出題します。</p><p class="sm">${Q.cat==='p2'?'音声が流れます。イヤホンか、音を出せる場所で。':Q.mode==='smart'?'誤答 → 復習の時期が来た問題 → 未着手 の順に選びます。':Q.mode==='wrong'?'直近で間違えた問題だけを出します。':'範囲内の全問を出します。途中で中断しても、続きから再開できます。'}</p>`:`<p>${Q.mode==='wrong'?'誤答はありません。':'該当する問題がありません。'}</p>`}
  ${n?'<button class="btn primary lg" type="button" data-act="start" style="margin-top:14px">始める</button>':''}</div></div><div><h2 class="h">分野ごとの進み</h2><div class="cps">${CATS.map(c=>{const xs=ITEMS.filter(x=>x.cat===c.k),m=xs.filter(x=>st[x.id].mastered).length;return `<button type="button" class="cp" data-gocat="${c.k}"><b>${esc(c.n)}</b><span>${m} / ${xs.length}</span><i><em style="width:${Math.round(m/xs.length*100)}%"></em></i></button>`}).join('')}</div></div></div></div>`;return}
 if(s.i>=s.ids.length)return renderResult(card,s);
 const id=s.ids[s.i],x=BY.get(id),ord=s.order[s.i],c=CAT[x.cat],done=s.picked!==null,okN=s.log.filter(r=>r.ok).length,p2=x.cat==='p2',LT='ABCD';
 let h=`<div class="d-head"><span class="d-count">${s.i+1} / ${s.ids.length}</span><span class="d-prog"><i style="width:${s.i/s.ids.length*100}%"></i></span><span class="d-score">正解 ${okN}</span></div><div class="d-grid ${x.passageId?'has-psg':''}">`;
 if(x.passageId)h+=`<div class="d-psg">${passageHtml(x.passageId)}</div>`;
 h+=`<div class="d-body"><div class="d-tags"><span class="tag">${esc(c.n)}</span>${c.p5?'<span class="tag gray">Part 5 型</span>':''}${c.p5&&!done?'<span class="timer" id="timer">0秒 / 目安20秒</span>':''}</div>`;
 h+=p2&&!done?`<div class="hear"><button class="btn primary" type="button" data-act="say">もう一度聞く</button><p class="muted sm">${TTS?'質問と3つの応答が流れます。本番は1回だけなので、まず1回で選びます。':'この端末では音声を出せません。英文を読んで選びます。'}</p>${TTS?'':`<p class="qtxt">${esc(x.q)}</p>`}</div>`:`<div class="qtxt">${esc(x.q).replace(/___/g,'<span class="blank" aria-label="空所"></span>')}</div>`;
 h+=`<div class="opts ${p2&&!done&&TTS?'abc':''}" role="group" aria-label="選択肢">`+ord.map((oi,pos)=>{let cl='opt';if(done){if(oi===x.answer)cl+=' right';else if(pos===s.picked)cl+=' wrong';else cl+=' dim'}
  return `<button type="button" class="${cl}" data-pos="${pos}" ${done?'disabled':''}><span class="l">${LT[pos]}</span><span>${p2&&!done&&TTS?'':esc(x.opts[oi])}</span></button>`}).join('')+`</div>`;
 if(done){const ok=ord[s.picked]===x.answer,ap=LT[ord.indexOf(x.answer)];
  h+=`<div class="exp ${ok?'y':'n'}" role="status"><div class="v">${ok?'正解':'不正解 — 正解は '+ap}</div>${esc(x.exp)}<br><span class="pt">論点：${esc(x.topic)}</span></div>`;
  h+=`<div class="d-foot"><button class="btn primary" type="button" data-act="next" id="nextBtn">${s.i+1>=s.ids.length?'結果を見る':'次の問題'}</button>${p2&&TTS?'<button class="btn" type="button" data-act="say">もう一度聞く</button>':''}<button class="btn" type="button" data-act="quit">中断して保存</button><span class="kbd">Enter で次へ</span></div>`}
 else h+=`<div class="d-foot"><button class="btn" type="button" data-act="quit">中断して保存</button><span class="kbd">1〜${x.opts.length} で選択</span></div>`;
 h+=`</div><aside class="d-side"><h3>この回の問題</h3><div class="qmap">${s.ids.map((_,i)=>`<span class="${s.log[i]?(s.log[i].ok?'y':'n'):''} ${i===s.i?'cu':''}">${i+1}</span>`).join('')}</div><h3>分野</h3><ul class="d-cats">${Object.entries(s.ids.reduce((m,k)=>{const z=BY.get(k).cat;m[z]=(m[z]||0)+1;return m},{})).map(([k,n])=>`<li><span>${esc(CAT[k].n)}</span><b>${n}問</b></li>`).join('')}</ul></aside>`;
 card.innerHTML=h+'</div>';
 if(!done){s.qt0=Date.now();if(p2&&s.said!==s.i){s.said=s.i;speak(s)}if(c.p5){const t=$('#timer');Q.timer=setInterval(()=>{const sec=Math.floor((Date.now()-s.qt0)/1000);if(t){t.textContent=`${sec}秒 / 目安20秒`;t.classList.toggle('over',sec>20)}},500)}}
 else $('#nextBtn')?.focus({preventScroll:true});}
function answer(pos){const s=Q.session;if(!s||s.picked!==null)return;const x=BY.get(s.ids[s.i]),ok=s.order[s.i][pos]===x.answer;
 s.picked=pos;const a={id:x.id,ok,at:Date.now(),ms:Date.now()-(s.qt0||Date.now())};s.log.push({...a,cat:x.cat});S.attempts.push(a);hush();keep(s);renderDrill()}
function renderResult(card,s){const ok=s.log.filter(r=>r.ok).length,tot=s.log.length,by={};
 s.log.forEach(r=>{(by[r.cat]=by[r.cat]||{o:0,t:0});by[r.cat].t++;if(r.ok)by[r.cat].o++});
 const rows=Object.entries(by).map(([k,v])=>{const pc=Math.round(v.o/v.t*100);const tag=pc>=90?'<span class="pill ok">維持</span>':pc>=60?'<span class="pill warn">補強</span>':'<span class="pill bad">要再構築</span>';return `<div class="rr"><span>${esc(CAT[k].n)}</span><span>${v.o}/${v.t}</span><span>${tag}</span></div>`}).join('');
 card.innerHTML=`<div class="d-body"><div><p class="muted sm">結果</p><div class="res-big">${ok} / ${tot}</div><p class="muted sm">正答率 ${tot?Math.round(ok/tot*100):0}%。満点を狙うなら全分野で90%以上が前提。</p></div>
 <div class="rows"><div class="rr h"><span>分野</span><span>正答</span><span>判定</span></div>${rows}</div>
 <p class="sm muted">間違えた問題は「誤答のみ」で解き直せます。直近2回連続で正解すると消し込まれます。</p>
 <div class="d-foot"><button class="btn primary" type="button" data-act="again">次の10問</button><button class="btn" type="button" data-act="wrongs">間違えた問題を解き直す</button><button class="btn" type="button" data-act="home">ホームへ</button></div></div>`;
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
 if(act==='say')return speak(Q.session);
 if(act==='next')return next();
 if(act==='quit'){const n=Q.session.log.length;leave();note(n?'ここまで保存しました。続きから再開できます':'まだ解いていないので、保存する内容はありません');location.hash='home';return}
 if(act==='home'){location.hash='home';return}
 if(b.id==='homeStart'){const ss=sessions();if(ss.length)return resumeSession(ss[0].id)}
 if(b.id==='homeStart'||b.id==='homeNew'){Q.mode='smart';Q.cat='all';location.hash='drill';startSession();return}
 if(b.closest('#stratSeg')&&b.dataset.s){$$('#stratSeg button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('.strat').forEach(x=>x.hidden=x.dataset.s!==b.dataset.s);return}
});
document.addEventListener('keydown',e=>{if($('#view-drill').hidden||e.target.matches('input,textarea'))return;const s=Q.session;if(!s)return;
 if(s.picked===null&&/^[1-4]$/.test(e.key)&&+e.key<=BY.get(s.ids[s.i]).opts.length){e.preventDefault();answer(+e.key-1)}
 else if(s.picked!==null&&e.key==='Enter'&&document.activeElement?.dataset?.act!=='quit'){e.preventDefault();next()}});
function next(){const s=Q.session;s.i++;s.picked=null;if(s.i<s.ids.length)keep(s);renderDrill();window.scrollTo({top:0})}
addEventListener('pagehide',()=>{const s=Q.session;if(s&&s.log.length&&s.i<s.ids.length)keep(s,false)});

/* ---------- static content ---------- */
const PARTS=[
 [1,'写真描写',6,'受動態・現在完了の聞き分けと紛らわしい語の引っかけ（is being loaded / has been loaded）。','ディクテーション。全文を書き取り、細部の聞き取りを磨く。'],
 [2,'応答問題',25,'間接応答。WH疑問文に「分からない」「担当者に聞いて」で返す型。満点阻害の最大要因。','間接応答だけを集めて反復し、直球の応答を期待する癖を壊す。'],
 [3,'会話',39,'意図問題と図表参照。3人会話での話者追跡。','リーズニング。正解した問題も含め、全問で根拠を言語化する。'],
 [4,'説明文',30,'固有名詞・数値の多い業務連絡。言い換え（paraphrase）の追跡。','リーズニング（Part 3 と同じ）。'],
 [5,'短文穴埋め',30,'最大の穴。仮定法、時制の一致、倒置、準動詞、語法・前置詞、一致。','誤答を論点名で記録し、同じ論点を連続正解するまで潰す。',true],
 [6,'長文穴埋め',16,'根拠が空所より後ろに出る。加えて文挿入問題（1セット1問）。','空所で止まらず、段落末まで読んでから戻る手順を固定する。'],
 [7,'読解',54,'複数文書参照（DP 2文書・TP 3文書）のクロス参照問題。実測で落とした箇所。','DP/TP だけを抽出し、どの文書を掛け合わせたかを毎問書き出す。',true]];
$('#partsList').innerHTML=PARTS.map(([n,name,q,risk,train,focus])=>`<div class="part ${focus?'focus':''}"><div class="part-top"><span class="part-no">${n}</span><span class="part-name">${name}</span><span class="part-q">${q}問</span></div><span class="lbl">満点を阻む論点</span><p>${esc(risk)}</p><span class="lbl">訓練法</span><p>${esc(train)}</p></div>`).join('');
const TL=[
 ['Month 0','測定','現在地の確定','公式テストを1回受ける。Listening の実数が出るまで、以降の配分は全部仮説。飛ばすと残り11ヶ月の設計が崩れる。'],
 ['Month 1–3','文法の穴埋め','R 400','仮定法・時制の一致・倒置・準動詞・語法。範囲は有限なので最初に潰す。このアプリのドリルが教材。'],
 ['Month 2–6','Listening の底上げ','L 430','Part 1 はディクテーション、Part 2 は間接応答の型集め、Part 3・4 はリーズニング。文法と並行。'],
 ['Month 6–9','複数文書参照','R 450','DP・TP だけを抽出して訓練。毎問「どの文書とどの文書を掛け合わせたか」を書き出す。'],
 ['Month 9–12','高負荷模試','860 突破','200問を時間内で解き、精密採点と復習（1回約3時間）。860 を超えたら、990 を追うかを判断する。'],
 ['Month 12+','満点領域','990','860 から 990 は別競技。語彙の上積み、Part 2 間接応答の全型網羅、Listening の1問も落とさない精度。さらに数百時間。',true]];
$('#timeline').innerHTML=TL.map(([m,h,g,p,late])=>`<li class="${late?'late':''}"><div class="tl-top"><span class="tl-m">${m}</span><span class="tl-h">${h}</span><span class="tl-g">目標 ${g}</span></div><p>${esc(p)}</p></li>`).join('');

/* ---------- record ---------- */
function renderRecord(){const {st,all}=stats();const ok=all.filter(a=>a.ok).length,m=ITEMS.filter(x=>st[x.id].mastered).length;
 $('#statsBox').innerHTML=`<div class="stat-grid"><div class="stat"><b>${all.length}</b><span>解答数</span></div><div class="stat"><b>${all.length?Math.round(ok/all.length*100):0}%</b><span>正答率</span></div><div class="stat"><b>${m}/${ITEMS.length}</b><span>消し込み</span></div></div>`;
 $('#catTable').innerHTML=`<div class="rows"><div class="rr h"><span>分野</span><span>消し込み</span><span>直近の誤答</span></div>`+CATS.map(c=>{const xs=ITEMS.filter(x=>x.cat===c.k);return `<div class="rr"><span>${esc(c.n)}</span><span>${xs.filter(x=>st[x.id].mastered).length}/${xs.length}</span><span>${xs.filter(x=>st[x.id].last===false).length}問</span></div>`}).join('')+`</div>`;
 Sync.render()}
$('#exportBtn').addEventListener('click',()=>{const blob=new Blob([JSON.stringify({app:'toeic990',v:1,exportedAt:new Date().toISOString(),resetAt:resetAt(),attempts:allAttempts()},null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='toeic990-record.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)});
$('#importFile').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());if(j.app!=='toeic990'||!Array.isArray(j.attempts))throw 0;const have=new Set(S.attempts.map(a=>a.at+'|'+a.id));let n=0;j.attempts.forEach(a=>{if(BY.has(a.id)&&typeof a.at==='number'&&!have.has(a.at+'|'+a.id)){S.attempts.push({id:a.id,ok:!!a.ok,at:a.at,ms:+a.ms||0});n++}});save();$('#dataMsg').textContent=`${n}件を読み込みました。`;renderRecord()}catch(_){$('#dataMsg').textContent='このファイルは読み込めません。'}e.target.value=''});
$('#resetBtn').addEventListener('click',()=>{$('#resetConfirm').hidden=false});
$('#resetNo').addEventListener('click',()=>{$('#resetConfirm').hidden=true});
$('#resetYes').addEventListener('click',()=>{S.attempts=[];S.ses={};S.resetAt=Date.now();save();$('#resetConfirm').hidden=true;$('#dataMsg').textContent='記録をリセットしました。';renderRecord()});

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
 async push(){if(!this.user||!this.client)return;const payload={attempts:S.attempts.slice(-5000),ses:S.ses,resetAt:S.resetAt,updatedAt:S.updatedAt||Date.now()};
  const {error}=await this.client.from(TABLE).upsert({user_id:this.user.id,device_id:S.deviceId,payload,updated_at:new Date().toISOString()},{onConflict:'user_id,device_id'});
  if(error){this.state='err';this.msg='送信に失敗：'+error.message}else{this.state='on';this.msg='最終同期 '+new Date().toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit'})}this.setDot();this.render()},
 async pull(andPush){if(!this.user||!this.client||this.busy)return;this.busy=true;
  const {data,error}=await this.client.from(TABLE).select('device_id,payload,updated_at');this.busy=false;
  if(error){this.state='err';this.msg=/relation|does not exist|schema cache/i.test(error.message)?'同期用テーブルが未作成です（supabase/toeic_device_progress.sql を実行）。':'受信に失敗：'+error.message;this.setDot();return this.render()}
  S.remote={};(data||[]).forEach(r=>{if(r.device_id!==S.deviceId)S.remote[r.device_id]={attempts:r.payload?.attempts||[],ses:r.payload?.ses||{},resetAt:+r.payload?.resetAt||0}});
  const r=resetAt();if(r>S.resetAt){S.resetAt=r;S.attempts=S.attempts.filter(a=>a.at>r)}
  save(false);this.state='on';this.msg='最終同期 '+new Date().toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit'})+`・端末 ${(data||[]).length+((data||[]).some(r=>r.device_id===S.deviceId)?0:1)}台`;this.setDot();refresh();if(andPush)this.push();else this.render()},
 render(){const box=$('#syncBox');if(!box)return;
  if(!this.client){box.innerHTML=`<p class="muted">${esc(this.msg||'同期ライブラリを読み込み中…')}</p>`;return}
  if(!this.user){box.innerHTML=`<form class="form" id="loginForm"><p class="muted sm">DLS（運転免許アプリ）と同じアカウントでログインします。</p><label class="field">メールアドレス<input type="email" id="lgEmail" autocomplete="username" required></label><label class="field">パスワード<input type="password" id="lgPass" autocomplete="current-password" required></label><div class="btn-row"><button class="btn primary" type="submit">ログイン</button></div><p class="muted sm" id="lgMsg">${esc(this.msg)}</p></form>`;
   $('#loginForm').addEventListener('submit',async e=>{e.preventDefault();$('#lgMsg').textContent='ログイン中…';const {error}=await this.client.auth.signInWithPassword({email:$('#lgEmail').value.trim(),password:$('#lgPass').value});if(error)$('#lgMsg').textContent='ログインできません：'+error.message});return}
  box.innerHTML=`<p><strong>${esc(this.user.email||'ログイン中')}</strong></p><p class="muted sm">${esc(this.msg)}</p><div class="btn-row"><button class="btn" type="button" id="syncNow">今すぐ同期</button><button class="btn" type="button" id="signOut">ログアウト</button></div>`;
  $('#syncNow').addEventListener('click',()=>this.pull(true));$('#signOut').addEventListener('click',()=>this.client.auth.signOut())}};
function refresh(){if(!$('#view-home').hidden)renderHome();if(!$('#view-record').hidden)renderRecord();if(!$('#view-drill').hidden&&!Q.session)renderDrill()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')Sync.pull(false)});
setInterval(()=>{if(document.visibilityState==='visible')Sync.pull(false)},90000);

/* ---------- boot ---------- */
early();applyTheme();sizeUI();$$('.nItems').forEach(e=>e.textContent=ITEMS.length);show(location.hash.slice(1)||'home');Sync.setDot();Sync.init();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
window.TOEIC_APP={stats,Q,S:()=>S,sessions,pick,startSession,BY,Sync};
})();

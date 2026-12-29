/* TOEIC 990 Mastery v1.0.0 */
(()=>{'use strict';
const D=window.TOEIC_DATA, ITEMS=D.items, BY=new Map(ITEMS.map(x=>[x.id,x]));
const CATS=[
 {k:'subj',n:'仮定法',p5:true},{k:'tense',n:'時制の一致',p5:true},{k:'inv',n:'倒置',p5:true},
 {k:'prep',n:'語法',p5:true},{k:'agr',n:'一致・品詞',p5:true},{k:'p6',n:'Part 6 文挿入'},{k:'p7',n:'Part 7 複数文書'}];
const CAT=Object.fromEntries(CATS.map(c=>[c.k,c]));
const KEY='toeic990_v1', SB_URL='https://aehbotfddveisdpufksb.supabase.co', SB_KEY='sb_publishable_Ys364v3KM_Oc1loOo550uQ_QPrx2RB9', TABLE='toeic_device_progress';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

/* ---------- store ---------- */
function uid(){return (crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2))}
function load(){let s=null;try{s=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
 s=s&&typeof s==='object'?s:{};s.deviceId=s.deviceId||uid();s.attempts=Array.isArray(s.attempts)?s.attempts:[];s.resetAt=+s.resetAt||0;s.remote=s.remote||{};return s}
let S=load();
function save(push=true){S.updatedAt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(push)Sync.schedule()}
function resetAt(){let r=S.resetAt;for(const row of Object.values(S.remote))r=Math.max(r,+row.resetAt||0);return r}
function allAttempts(){const r=resetAt(),seen=new Set(),out=[];
 const add=(dev,a)=>{if(!a||!BY.has(a.id)||a.at<=r)return;const k=dev+'|'+a.at+'|'+a.id;if(seen.has(k))return;seen.add(k);out.push(a)};
 S.attempts.forEach(a=>add(S.deviceId,a));for(const[dev,row]of Object.entries(S.remote))if(dev!==S.deviceId)(row.attempts||[]).forEach(a=>add(dev,a));
 return out.sort((a,b)=>a.at-b.at)}
function stats(){const per=new Map(ITEMS.map(x=>[x.id,[]]));const all=allAttempts();all.forEach(a=>per.get(a.id).push(a.ok));
 const st={};for(const[id,h]of per){const n=h.length;st[id]={n,ok:h.filter(Boolean).length,last:n?h[n-1]:null,mastered:n>=2&&h[n-1]&&h[n-2]}}return {st,all}}

/* ---------- view routing ---------- */
const VIEWS=['home','drill','strategy','roadmap','record'];
function show(v){if(!VIEWS.includes(v))v='home';$$('.view').forEach(s=>s.hidden=s.dataset.view!==v);$$('#nav a').forEach(a=>{const on=a.dataset.view===v;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 if(v==='home')renderHome();if(v==='record')renderRecord();if(v==='drill'&&!Q.session)renderDrill();window.scrollTo({top:0})}
window.addEventListener('hashchange',()=>show(location.hash.slice(1)));

/* ---------- home ---------- */
function renderHome(){const {st}=stats();const m=ITEMS.filter(x=>st[x.id].mastered).length;
 $('#masterNum').textContent=m;$('#masterBar').style.width=(m/ITEMS.length*100)+'%';
 $('#catChips').innerHTML=CATS.map(c=>{const xs=ITEMS.filter(x=>x.cat===c.k),d=xs.filter(x=>st[x.id].mastered).length;return `<span class="chip ${d===xs.length?'done':''}">${esc(c.n)} ${d}/${xs.length}</span>`}).join('');
 const wrong=ITEMS.filter(x=>st[x.id].last===false).length,unseen=ITEMS.filter(x=>!st[x.id].n).length;
 $('#homeHint').textContent=m===ITEMS.length?'全論点を消し込み済み。復習として10問を出します':`誤答 ${wrong}問・未着手 ${unseen}問を優先して10問を出します`;}

/* ---------- drill ---------- */
const Q={mode:'smart',cat:'all',session:null,timer:0};
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function pick(){const {st}=stats();let pool=ITEMS.filter(x=>Q.cat==='all'||x.cat===Q.cat);
 if(Q.mode==='wrong')pool=pool.filter(x=>st[x.id].last===false);
 if(Q.mode==='all')return pool.map(x=>x.id);
 if(Q.mode==='wrong')return pool.map(x=>x.id);
 const rank=x=>{const s=st[x.id];return s.last===false?0:!s.n?1:!s.mastered?2:3};
 const sorted=shuffle(pool).sort((a,b)=>rank(a)-rank(b));const ids=sorted.slice(0,10).map(x=>x.id);
 // keep passage questions together, in passage order
 return ids.sort((a,b)=>{const A=BY.get(a),B=BY.get(b);if(A.passageId&&A.passageId===B.passageId)return ITEMS.indexOf(A)-ITEMS.indexOf(B);return 0})}
function startSession(){const ids=pick();if(!ids.length){Q.session=null;return renderDrill()}
 Q.session={ids,i:0,picked:null,order:ids.map(id=>shuffle([0,1,2,3])),log:[],t0:Date.now()};renderDrill()}
function segs(){
 $$('#modeSeg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===Q.mode)));
 $('#catSeg').innerHTML=[{k:'all',n:'すべての分野'},...CATS].map(c=>`<button type="button" data-cat="${c.k}" aria-pressed="${Q.cat===c.k}">${esc(c.n)}</button>`).join('');}
function passageHtml(pid){const P=D.passages[pid];if(!P)return '';
 return `<div class="psg" tabindex="0" aria-label="問題文書">`+P.map(d=>{const[title,meta,...body]=d;return `<div class="doc"><h4>${esc(title)}</h4><div class="meta">${esc(meta)}</div>${body.map(t=>`<p>${esc(t)}</p>`).join('')}</div>`}).join('')+`</div>`}
function renderDrill(){segs();const card=$('#drillCard');clearInterval(Q.timer);const s=Q.session;$('#view-drill').classList.toggle('in-session',!!(s&&s.i<s.ids.length));
 if(!s){const {st}=stats();const n=pick().length;
  card.innerHTML=`<div class="d-body"><div class="empty">${n?`<p><strong>${n}問</strong>を出題します。</p><p class="sm">${Q.mode==='smart'?'誤答 → 未着手 → 未消化 の順に優先します。':Q.mode==='wrong'?'直近で間違えた問題だけを出します。':'範囲内の全問を出します。'}</p>`:`<p>${Q.mode==='wrong'?'誤答はありません。':'該当する問題がありません。'}</p>`}</div><div class="d-foot" style="justify-content:center"><button class="btn primary lg" type="button" data-act="start" ${n?'':'disabled'}>始める</button></div></div>`;return}
 if(s.i>=s.ids.length)return renderResult(card,s);
 const id=s.ids[s.i],x=BY.get(id),ord=s.order[s.i],c=CAT[x.cat],done=s.picked!==null,okN=s.log.filter(r=>r.ok).length;
 let h=`<div class="d-head"><span class="d-count">${s.i+1} / ${s.ids.length}</span><span class="d-prog"><i style="width:${s.i/s.ids.length*100}%"></i></span><span class="d-score">正解 ${okN}</span></div><div class="d-body">`;
 h+=`<div class="d-tags"><span class="tag">${esc(c.n)}</span>${c.p5?'<span class="tag gray">Part 5 型</span>':''}${c.p5&&!done?'<span class="timer" id="timer">0秒 / 目安20秒</span>':''}</div>`;
 if(x.passageId)h+=passageHtml(x.passageId);
 h+=`<div class="qtxt">${esc(x.q).replace(/___/g,'<span class="blank" aria-label="空所"></span>')}</div><div class="opts" role="group" aria-label="選択肢">`;
 h+=ord.map((oi,pos)=>{let cl='opt';if(done){if(oi===x.answer)cl+=' right';else if(pos===s.picked)cl+=' wrong';else cl+=' dim'}
  return `<button type="button" class="${cl}" data-pos="${pos}" ${done?'disabled':''}><span class="l">${'ABCD'[pos]}</span><span>${esc(x.opts[oi])}</span></button>`}).join('')+`</div>`;
 if(done){const ok=ord[s.picked]===x.answer,ap='ABCD'[ord.indexOf(x.answer)];
  h+=`<div class="exp ${ok?'y':'n'}" role="status"><div class="v">${ok?'正解':'不正解 — 正解は '+ap}</div>${esc(x.exp)}<br><span class="pt">論点：${esc(x.topic)}</span></div>`;
  h+=`<div class="d-foot"><button class="btn primary" type="button" data-act="next" id="nextBtn">${s.i+1>=s.ids.length?'結果を見る':'次の問題'}</button><button class="btn" type="button" data-act="quit">中断する</button><span class="kbd">Enter で次へ</span></div>`}
 else h+=`<div class="d-foot"><button class="btn" type="button" data-act="quit">中断する</button><span class="kbd">1〜4 で選択</span></div>`;
 card.innerHTML=h+'</div>';
 if(!done){s.qt0=Date.now();if(c.p5){const t=$('#timer');Q.timer=setInterval(()=>{const sec=Math.floor((Date.now()-s.qt0)/1000);if(t){t.textContent=`${sec}秒 / 目安20秒`;t.classList.toggle('over',sec>20)}},500)}}
 else $('#nextBtn')?.focus({preventScroll:true});}
function answer(pos){const s=Q.session;if(!s||s.picked!==null)return;const x=BY.get(s.ids[s.i]),ok=s.order[s.i][pos]===x.answer;
 s.picked=pos;const a={id:x.id,ok,at:Date.now(),ms:Date.now()-(s.qt0||Date.now())};s.log.push({...a,cat:x.cat});S.attempts.push(a);save();renderDrill()}
function renderResult(card,s){const ok=s.log.filter(r=>r.ok).length,tot=s.log.length,by={};
 s.log.forEach(r=>{(by[r.cat]=by[r.cat]||{o:0,t:0});by[r.cat].t++;if(r.ok)by[r.cat].o++});
 const rows=Object.entries(by).map(([k,v])=>{const pc=Math.round(v.o/v.t*100);const tag=pc>=90?'<span class="pill ok">維持</span>':pc>=60?'<span class="pill warn">補強</span>':'<span class="pill bad">要再構築</span>';return `<div class="rr"><span>${esc(CAT[k].n)}</span><span>${v.o}/${v.t}</span><span>${tag}</span></div>`}).join('');
 card.innerHTML=`<div class="d-body"><div><p class="muted sm">結果</p><div class="res-big">${ok} / ${tot}</div><p class="muted sm">正答率 ${tot?Math.round(ok/tot*100):0}%。満点を狙うなら全分野で90%以上が前提。</p></div>
 <div class="rows"><div class="rr h"><span>分野</span><span>正答</span><span>判定</span></div>${rows}</div>
 <p class="sm muted">間違えた問題は「誤答のみ」で解き直せます。直近2回連続で正解すると消し込まれます。</p>
 <div class="d-foot"><button class="btn primary" type="button" data-act="again">次の10問</button><button class="btn" type="button" data-act="wrongs">誤答だけ解き直す</button><button class="btn" type="button" data-act="home">ホームへ</button></div></div>`;
 Q.session=null}
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;
 if(b.closest('#modeSeg')&&b.dataset.mode){Q.mode=b.dataset.mode;Q.session=null;return renderDrill()}
 if(b.closest('#catSeg')&&b.dataset.cat){Q.cat=b.dataset.cat;Q.session=null;return renderDrill()}
 if(b.classList.contains('opt')&&!b.disabled)return answer(+b.dataset.pos);
 const act=b.dataset.act;
 if(act==='start'||act==='again'){if(act==='again')Q.mode='smart';return startSession()}
 if(act==='wrongs'){Q.mode='wrong';Q.cat='all';return startSession()}
 if(act==='next'){Q.session.i++;Q.session.picked=null;return renderDrill()}
 if(act==='quit'){Q.session=null;return renderDrill()}
 if(act==='home'){location.hash='home';return}
 if(b.id==='homeStart'){Q.mode='smart';Q.cat='all';location.hash='drill';startSession();return}
 if(b.closest('#stratSeg')&&b.dataset.s){$$('#stratSeg button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('.strat').forEach(x=>x.hidden=x.dataset.s!==b.dataset.s);return}
});
document.addEventListener('keydown',e=>{if($('#view-drill').hidden||e.target.matches('input,textarea'))return;const s=Q.session;if(!s)return;
 if(s.picked===null&&/^[1-4]$/.test(e.key)){e.preventDefault();answer(+e.key-1)}
 else if(s.picked!==null&&e.key==='Enter'&&document.activeElement?.dataset?.act!=='quit'){e.preventDefault();s.i++;s.picked=null;renderDrill()}});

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
$('#resetYes').addEventListener('click',()=>{S.attempts=[];S.resetAt=Date.now();save();$('#resetConfirm').hidden=true;$('#dataMsg').textContent='記録をリセットしました。';renderRecord()});

/* ---------- theme ---------- */
const THEMES=['system','dark','light'];
function applyTheme(){const t=S.theme||'system';if(t==='system')document.documentElement.removeAttribute('data-theme');else document.documentElement.dataset.theme=t;$('#themeBtn').title='テーマ：'+({system:'端末に合わせる',dark:'ダーク',light:'ライト'})[t]}
$('#themeBtn').addEventListener('click',()=>{S.theme=THEMES[(THEMES.indexOf(S.theme||'system')+1)%3];save(false);applyTheme()});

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
 async push(){if(!this.user||!this.client)return;const payload={attempts:S.attempts.slice(-5000),resetAt:S.resetAt,updatedAt:S.updatedAt||Date.now()};
  const {error}=await this.client.from(TABLE).upsert({user_id:this.user.id,device_id:S.deviceId,payload,updated_at:new Date().toISOString()},{onConflict:'user_id,device_id'});
  if(error){this.state='err';this.msg='送信に失敗：'+error.message}else{this.state='on';this.msg='最終同期 '+new Date().toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit'})}this.setDot();this.render()},
 async pull(andPush){if(!this.user||!this.client||this.busy)return;this.busy=true;
  const {data,error}=await this.client.from(TABLE).select('device_id,payload,updated_at');this.busy=false;
  if(error){this.state='err';this.msg=/relation|does not exist|schema cache/i.test(error.message)?'同期用テーブルが未作成です（supabase/toeic_device_progress.sql を実行）。':'受信に失敗：'+error.message;this.setDot();return this.render()}
  S.remote={};(data||[]).forEach(r=>{if(r.device_id!==S.deviceId)S.remote[r.device_id]={attempts:r.payload?.attempts||[],resetAt:+r.payload?.resetAt||0}});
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
applyTheme();show(location.hash.slice(1)||'home');Sync.setDot();Sync.init();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
window.TOEIC_APP={stats,Q,S:()=>S};
})();

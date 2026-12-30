/* v1.3.0 追加問題（自作）。正解は先頭（表示のときに並べ替える） */
(()=>{const D=window.TOEIC_DATA,pad=n=>String(n).padStart(2,'0'),n={};D.items.forEach(x=>{n[x.cat]=(n[x.cat]||0)+1});
const id=(cat,base)=>(base||cat)+'-'+pad(n[cat]=(n[cat]||0)+1);
const add=(cat,L)=>L.forEach(([topic,q,opts,exp])=>D.items.push({id:id(cat),cat,topic,q,opts,answer:0,exp}));

/* ---------- Part 5 型（難度高め） ---------- */
add('subj',[
['Had の倒置（受動）','___ the payment been received on time, the order would have been shipped the same day.',['Had','If','Should','Were'],'If the payment had been received の倒置。後ろに been received（過去分詞）が残るので Had。'],
['insistence that＋原形','The committee\'s insistence that the data ___ independently verified delayed the report.',['be','is','was','has been'],'insist / insistence that の後は動詞の原形。名詞の形でも同じ。'],
['were to do','If the board ___ to approve the merger, the two firms would combine their research divisions.',['were','is','will','has'],'If S were to do＝仮に〜するとしたら。帰結節の would と対応する。'],
['But for ～（過去）','But for the quick action of the night staff, the damage ___ far worse.',['would have been','will be','had been','is'],'But for X＝Xがなかったら。過去の事実に反する仮定なので would have＋過去分詞。'],
['as if＋were','Mr. Vance acts as if he ___ the owner of the building, although he is only a tenant.',['were','be','being','will be'],'事実に反することを as if の後で言うときは仮定法過去。主語が he でも were。'],
['Should の倒置（原形）','Should the printer ___ again, contact the technical support desk immediately.',['malfunction','malfunctions','malfunctioned','malfunctioning'],'Should S＋原形＝If S should do。should の後なので、三人称単数でも原形。']]);
add('tense',[
['未来完了','By the end of this quarter, the firm ___ more than forty new consultants.',['will have hired','has hired','hired','hires'],'By the end of this quarter＝未来の期限までに終わっている。未来完了。'],
['時制の一致（would）','The contractor assured us that the work ___ by the time we returned from the trade show.',['would be finished','will be finished','has been finished','finishes'],'assured が過去なので、that の中の未来は would。'],
['ever since＋現在完了','Ever since it was introduced, the loyalty program ___ thousands of new members.',['has attracted','attracts','attracted','will attract'],'Ever since（〜して以来ずっと）が現在完了を求める。'],
['現在進行形（undergo）','The museum\'s east wing ___ renovation and will not reopen until May.',['is undergoing','undergoes','had undergone','underwent'],'will not reopen until May から、いま工事中だと分かる。'],
['過去完了の受動','The invoice ___ twice before the error was finally noticed.',['had been reviewed','has been reviewed','is reviewed','reviews'],'気づいた時点（was noticed）より前の出来事なので過去完了。請求書は確認されるもの＝受動。']]);
add('inv',[
['Little の倒置','Little ___ the staff realize how much the merger would change their work.',['did','had','were','was'],'Little（ほとんど〜ない）が文頭に出ると倒置。後ろが原形 realize なので did。'],
['On no account の倒置','On no account ___ confidential files be taken out of the office.',['should','do','are','have'],'On no account＝決して〜ない。後ろの be taken（原形）に合うのは助動詞 should。'],
['Nowhere の倒置','Nowhere ___ the need for better training more obvious than in the service department.',['is','does','has','it is'],'補語 more obvious があるので be 動詞。否定語の後は「be＋主語」の順。'],
['場所の句＋be＋主語','Among the items discussed ___ the proposed changes to the travel policy.',['were','was','being','has'],'主語は後ろの the proposed changes（複数）。Among … は主語ではない。'],
['Only when の倒置','Only when all invoices have been settled ___ the account be closed.',['can','it can','has','does'],'Only when 節が文頭に出ると、主節が倒置する。後ろの be closed は原形なので can。']]);
add('prep',[
['assign A to B','The newly hired engineers will be assigned ___ projects according to their experience.',['to','for','with','on'],'be assigned to＝〜に割り当てられる。'],
['regardless of','The outdoor event will take place ___ of the weather.',['regardless','despite','instead','because'],'regardless of＝〜に関係なく。despite は of を伴わない。'],
['fall short of','Sales of the device fell short ___ the company\'s expectations.',['of','to','from','with'],'fall short of＝〜に届かない。'],
['attribute A to B','The company attributes its growth ___ strong demand in Southeast Asia.',['to','for','with','by'],'attribute A to B＝AをBのおかげ（せい）だと考える。'],
['on behalf of','___ behalf of the entire staff, I would like to thank you for your support.',['On','At','For','By'],'on behalf of＝〜を代表して、〜に代わって。'],
['approval by','The merger is subject to approval ___ the regulatory authorities.',['by','at','to','in'],'approval by X＝Xによる承認。subject to＝〜を条件とする。'],
['on the premises','Smoking is prohibited anywhere ___ the premises.',['on','at','by','to'],'on the premises＝敷地内・建物内で。premises は常に複数形。'],
['owing to','The seminar was moved to the auditorium ___ to the large number of registrants.',['owing','because','instead','according'],'owing to＝〜が原因で。because は of を、according to は「〜によれば」。'],
['in charge of','Ms. Osei has been in charge ___ overseas sales since 2019.',['of','for','with','on'],'in charge of＝〜を担当して。responsible for と混同しない。'],
['be accompanied by','All visitors must be accompanied ___ a member of staff.',['by','from','to','for'],'be accompanied by＝〜が付き添う。'],
['be protected by','The manual is protected ___ copyright and may not be reproduced.',['by','from','to','at'],'protected by＝〜によって守られている。protected from は「〜から守られている」。']]);
add('agr',[
['比較級を強める副詞','The new filing system has proved to be ___ more efficient than the previous one.',['significantly','significant','significance','signify'],'比較級 more efficient を修飾するのは副詞。'],
['名詞の前の形容詞','The architect presented three ___ designs, each with its own advantages.',['distinctive','distinctively','distinction','distinguish'],'名詞 designs を修飾する形容詞。distinctive＝ほかと違う特徴のある。'],
['名詞の前の形容詞','Please submit your expense report, including all ___ receipts, by Friday.',['relevant','relevance','relevantly','relevancy'],'名詞 receipts の前なので形容詞。relevant＝関係のある。'],
['所有格＋形容詞＋名詞','The company\'s rapid ___ into Asian markets surprised its competitors.',['expansion','expand','expansive','expanded'],'rapid（形容詞）の後に、文の主語になる名詞が入る。'],
['so＋副詞＋過去分詞','The instructions were so ___ written that even beginners could assemble the shelf.',['clearly','clear','clearer','clarity'],'過去分詞 written を修飾するのは副詞。'],
['Each of＋複数名詞','Each of the branches ___ its own budget for local advertising.',['has','have','are having','having'],'主語は Each（単数）。branches に引きずられない。its も単数の目印。'],
['Neither of＋複数名詞','Neither of the proposals ___ the environmental impact of the project.',['addresses','address','addressing','to address'],'Neither（どちらも〜ない）は単数扱い。address＝〜を取り上げる。'],
['close / closely','The manager asked the team to work more ___ with the design department.',['closely','close','closeness','closed'],'work を修飾する副詞。work closely with＝〜と緊密に協力する。'],
['名詞の前の形容詞','The survey was conducted by an ___ research firm.',['independent','independently','independence','independents'],'research firm を修飾する形容詞。冠詞 an も手がかり。'],
['-ly で終わる形容詞','The technician explained the procedure in a ___ manner.',['friendly','friend','friends','friendship'],'friendly は -ly で終わるが形容詞。manner を修飾する。costly / timely / orderly も同じ。']]);
add('verbal',[
['後置修飾（受動）','The documents ___ to the contract must be signed by both parties.',['attached','attaching','attach','attachment'],'「契約書に添付された書類」。書類は添付されるもの＝過去分詞。'],
['前置詞＋動名詞＋目的語','The manager stressed the importance of ___ safety checks before each shift.',['performing','perform','performed','performance'],'of の後で、しかも目的語 safety checks を取るので動名詞。'],
['分詞構文（結果）','The shuttle service was discontinued, ___ many commuters without a convenient alternative.',['leaving','left','leaves','to be left'],'前の文全体の結果を述べる分詞構文。「その結果〜を…の状態にした」。'],
['after＋being＋過去分詞','The shop reopened last week after ___ closed for repairs for two months.',['being','been','be','to be'],'前置詞 after の後なので動名詞。店は閉められていた＝being closed。'],
['advise O to do の受動','Passengers are advised ___ at the airport at least two hours before departure.',['to arrive','arriving','arrive','arrived'],'be advised to do＝〜するよう勧められる。'],
['分詞構文（受動）','___ by the positive reviews, the publisher printed an additional 10,000 copies.',['Encouraged','Encouraging','Encourage','Encouragement'],'主語 the publisher は「励まされた」側なので過去分詞。']]);
add('conn',[
['while（対比）','___ the two candidates are equally qualified, Ms. Abe has more international experience.',['While','Despite','During','Unless'],'節と節をつなぐ接続詞で、対比を表す While。Despite / During は前置詞。'],
['after＋節','Applicants will be contacted only ___ their references have been checked.',['after','afterward','following','next'],'後ろに主語＋動詞があるので接続詞。following は前置詞、afterward は副詞。'],
['非制限用法の which','The hotel, ___ was built in the 1920s, has recently been restored.',['which','that','where','it'],'カンマの後に that は使えない。was built の主語になるので where も不可。'],
['the reason why','The report explains the reasons ___ the factory was relocated.',['why','which','what','whose'],'後ろは完全な文。先行詞 reasons には関係副詞 why。'],
['provided that','___ that the weather improves, the ceremony will be held in the garden.',['Provided','Except','Despite','Besides'],'Provided that＝〜という条件で（if に近い）。'],
['not only … but also','Not only the managers ___ also the interns were invited to the reception.',['but','and','or','nor'],'not only A but also B＝AだけでなくBも。'],
['consequently','The software is easy to learn; ___, few employees need formal training.',['consequently','nevertheless','otherwise','although'],'前が原因、後ろが結果。セミコロンの後に置けるのは副詞なので although は不可。']]);
add('voc',[
['allocate','The city council voted to ___ funds for the restoration of the old library.',['allocate','comply','reside','persist'],'allocate funds＝資金を割り当てる。'],
['temporarily','Because of the storm, all flights were ___ suspended.',['temporarily','previously','mutually','fluently'],'temporarily suspended＝一時的に運休した。'],
['viable','The plan was rejected because it was not financially ___.',['viable','liable','audible','edible'],'financially viable＝採算が取れる。liable は「責任がある」。'],
['eliminate','The new guidelines are intended to ___ any confusion about the refund policy.',['eliminate','illustrate','contaminate','designate'],'eliminate confusion＝混乱をなくす。'],
['waive','The airline will ___ the baggage fee for members of its rewards program.',['waive','wave','weave','weigh'],'waive a fee＝料金を免除する。Part 7 でも頻出。'],
['informative','The keynote speaker\'s remarks were brief but ___.',['informative','talkative','consecutive','lucrative'],'「短いが、ためになった」。lucrative は「もうかる」。'],
['tentative','The two departments have reached a ___ agreement on the project schedule.',['tentative','spacious','vacant','drowsy'],'tentative agreement＝仮の合意。'],
['resolve','The store manager is authorized to ___ disputes with customers.',['resolve','revolve','dissolve','involve'],'resolve a dispute＝もめごとを解決する。'],
['complete a form','Please ___ the enclosed form and return it by mail.',['complete','compete','compile','complicate'],'complete a form＝用紙に記入する（fill out と同じ）。'],
['innovative','The company is known for its ___ approach to product design.',['innovative','adjacent','overdue','perishable'],'innovative＝革新的な。overdue は「期限を過ぎた」。'],
['serve as','Mr. Tan will ___ as interim director until a successor is found.',['serve','hold','conduct','occupy'],'serve as＝〜を務める。interim＝暫定の。'],
['within walking distance','The apartment is within walking ___ of the station.',['distance','length','range','width'],'within walking distance of＝〜から歩いて行ける所に。'],
['affect / effect','The rise in material costs will inevitably ___ our profit margins.',['affect','effect','afford','infect'],'影響を与える、は動詞 affect。effect は主に名詞。'],
['commence','The guided tour is scheduled to ___ at the main entrance at 10 A.M.',['commence','commend','comment','command'],'commence＝始まる（begin の硬い言い方）。commend は「ほめる」。'],
['typically','Orders placed before noon are ___ shipped on the same day.',['typically','tightly','narrowly','verbally'],'typically＝通常は。']]);

/* ---------- Part 2 ---------- */
add('p2',[
['Yes / No 疑問文（未定）','Have you decided on a venue for the awards dinner?',['We are still comparing quotes.','Yes, it was delicious.','The award for best design.'],'「見積もりを比べているところ」＝まだ決めていない。'],
['When（問い返し）','When is the new security system going to be installed?',['Didn\'t the contractor call you?','At every entrance.','It was quite secure.'],'「業者から電話がなかった？」。security / secure が引っかけ。'],
['Who（前提の訂正）','Who is responsible for updating the client list?',['It\'s handled automatically now.','About three hundred clients.','The latest date.'],'担当者はいない、と前提をくずす応答。'],
['平叙文（提案で応じる）','The train to Nagoya has been delayed by an hour.',['Let\'s work in the café until then.','An hourly wage.','He trained in Nagoya.'],'遅れたことを受けて、次の行動を提案する。'],
['否定疑問文','Shouldn\'t we bring extra copies of the contract?',['Everyone will have it on a tablet.','A contact lens.','Extra large, please.'],'「全員タブレットで見る」＝持って行かなくてよい。contract / contact が引っかけ。'],
['How did ～ go?','How did the interview with the marketing candidate go?',['She starts next Monday.','By taxi, I think.','The market was crowded.'],'「来週から働く」＝採用した、うまくいった。How を手段と取り違えさせる選択肢がある。'],
['Where（未完成）','Where can I find the quarterly figures?',['I haven\'t finished compiling them.','A quarter past nine.','He is an important figure.'],'場所ではなく「まだまとめ終わっていない」。'],
['選択疑問文（第三の答え）','Would you like to join us for lunch, or are you still tied up?',['Give me ten more minutes.','A blue tie.','The lunch menu, please.'],'「あと10分待って」＝行くが、まだ手が離せない。be tied up＝忙しい。'],
['Why（情報の場所）','Why is the parking lot closed this morning?',['There\'s a notice on the gate.','It\'s close to the park.','A lot of people.'],'理由は掲示を見てほしい、という応答。close の別の意味が引っかけ。'],
['付加疑問文','You\'ve worked with this supplier before, haven\'t you?',['Only once, and that was years ago.','Office supplies.','Before lunch.'],'Yes / No を省いて程度を答える。'],
['否定疑問文（できない理由）','Can\'t the delivery be moved to the afternoon?',['The warehouse closes at noon today.','He moved to a larger apartment.','A dozen boxes.'],'「倉庫は正午に閉まる」＝動かせない。'],
['Which（問い返し）','Which of these two logos do you prefer?',['Weren\'t there supposed to be three?','I prefer tea.','Two dollars each.'],'「3つあるはずでは？」と前提を確かめる。'],
['平叙文（原因を告げる）','I can\'t seem to log in to the expense system.',['It\'s down for maintenance.','It was too expensive.','A wooden log.'],'be down＝（システムが）止まっている。expense / expensive が引っかけ。'],
['How often（担当外）','How often do you back up these files?',['That\'s Ms. Ito\'s job.','At the back of the room.','By e-mail.'],'「自分の担当ではない」という応答。'],
['Do we have ～?（未確定）','Do we have enough chairs for tomorrow\'s seminar?',['Registration doesn\'t close until tonight.','He chairs the committee.','It was quite informative.'],'参加人数がまだ決まらないので分からない、という意味。chair の動詞が引っかけ。'],
['What（条件の確認）','What\'s the fastest way to get to the convention center?',['Are you leaving right now?','For three days.','Yes, very fast.'],'出発の時刻で答えが変わるので問い返す。'],
['受動の完了','Has the budget for the renovation been approved?',['The board meets on Thursday.','A new carpet.','It\'s approximately ten meters.'],'「取締役会は木曜」＝まだ承認されていない。approved / approximately が引っかけ。'],
['Let\'s ～（済んでいる）','Let\'s ask the landlord to fix the air conditioner.',['I sent a request this morning.','It\'s a fixed price.','The land is for sale.'],'提案に「もう頼んだ」と答える。'],
['選択疑問文（不明）','Is the client expecting a printed proposal or just a file?',['She didn\'t specify.','A filing cabinet.','Yes, we expect rain.'],'specify＝具体的に言う。どちらとも言われていない。'],
['Could I ～?（別の方法）','Could I borrow your copy of the employee handbook?',['It\'s available on the intranet.','Two copies of the key.','He was employed last year.'],'貸す・貸さないではなく、社内サイトで見られると教える。']]);

/* ---------- Part 6 ---------- */
const psg=(pid,cat,docs,qs)=>{D.passages[pid]=docs;qs.forEach(([topic,q,opts,exp])=>D.items.push({id:id(cat),cat,topic,q,opts,answer:0,exp,passageId:pid}))};
psg('p6-05','p6',[['社内通知','To: All Employees ／ From: Human Resources ／ Subject: Remote Work Policy','Beginning July 1, employees who have completed their first year with the company will be (1)___ to work remotely up to two days a week.','Requests must be approved by a direct supervisor. (2)___, each department must ensure that at least half of its staff is in the office on any given day.','(3)___. Those who need a second monitor may borrow one from the IT department.','We will review the policy in December and make changes (4)___ necessary.']],[
['be eligible to do','(1) の空所に入るもの',['eligible','possible','capable','probable'],'人を主語にして「〜する資格がある」は be eligible to do。possible は人を主語にできず、capable は of を取る。'],
['つなぎ言葉（追加）','(2) の空所に入るもの',['In addition','For example','Instead','Otherwise'],'承認の条件に、もう1つ条件（半数は出社）を加えている。'],
['文挿入','(3) の空所に入る文',['The company will provide a laptop and a headset to each remote worker.','The office will be closed on July 4.','Supervisors will be chosen by the end of June.','The cafeteria has introduced a new menu.'],'次の文が「2台目のモニターが必要な人は」と続くので、支給される機器の話が入る。'],
['where necessary','(4) の空所に入るもの',['where','which','whom','that'],'where necessary＝必要な箇所で。where it is necessary の省略。']]);
psg('p6-06','p6',[['記事','Northfield Gazette ／ March 8','Residents of Northfield will soon have a new way to get around. Next Monday, the city (1)___ a bicycle-sharing program with 200 bicycles at 25 stations.','Users can unlock a bicycle with a smartphone app. The first 30 minutes are free, (2)___ each additional half hour costs one dollar.','(3)___. In a survey last year, 70 percent of respondents said that they would ride more often if bicycles were easier to access.','If the program proves (4)___, the number of stations will be doubled next year.']],[
['時制（記事の日付）','(1) の空所に入るもの',['will launch','launched','has launched','launching'],'will soon have と Next Monday から、これからのこと。'],
['while（対比）','(2) の空所に入るもの',['while','despite','during','whose'],'「最初の30分は無料、一方で追加は有料」。後ろに主語＋動詞があるので接続詞。'],
['文挿入','(3) の空所に入る文',['City officials expect strong demand.','The bicycles are painted green and white.','Helmets are sold at most sports stores.','The app was designed by local students.'],'次の文の調査結果（もっと乗りたい人が7割）が、需要が多いと見る根拠になる。'],
['prove＋形容詞','(4) の空所に入るもの',['successful','successfully','success','succeed'],'prove＋形容詞＝〜だと分かる。']]);

/* ---------- Part 7 単一文書 ---------- */
const sp=(k,docs,qs)=>psg('p7s-'+k,'p7s',docs,qs);
sp('01',[['チャット','Text-message chain','Rita Cho (8:42 A.M.)  I\'m at the print shop. They say the banners won\'t be ready until noon.','Leo Grant (8:44 A.M.)  The doors open at one. That\'s cutting it close.','Rita Cho (8:45 A.M.)  Should I wait here, or come back and help set up the booth?','Leo Grant (8:47 A.M.)  Stay there. Amir and I can handle the booth. Could you also pick up the brochures we ordered?','Rita Cho (8:48 A.M.)  Already in the car.']],[
['意図','At 8:44 A.M., what does Mr. Grant most likely mean when he writes, "That\'s cutting it close"?',['There will be little time left before the event.','The banners should be made smaller.','The print shop is located nearby.','The event should be shortened.'],'正午にできて、1時に開場する。cut it close＝時間ぎりぎりになる。'],
['推測','What is indicated about the brochures?',['Ms. Cho has already collected them.','They contain an error.','They will be ready at noon.','Amir is bringing them.'],'「パンフレットも受け取って」に Already in the car（もう車の中）と答えている。']]);
sp('02',[['広告','Bright Path Movers','Moving your office? Bright Path Movers has relocated more than 900 businesses since 2004. We pack on Friday evening and have you ready to work on Monday morning.','Every quote includes packing materials and insurance. Storage is available at an additional charge. We do not transport hazardous materials.','Book a move for January or February, our quietest months, and receive 15 percent off. Call for a free on-site estimate.']],[
['推測','What is suggested about Bright Path Movers?',['It usually moves offices on weekends.','It has recently opened for business.','It offers free storage.','It serves only large companies.'],'金曜の夕方に梱包し、月曜の朝には仕事ができる＝週末に運ぶ。保管は有料。'],
['詳細','How can customers receive a discount?',['By moving during a particular period','By recommending the company to others','By packing their own items','By requesting an estimate online'],'1月か2月の引っ越しなら15％引き。']]);
sp('03',[['メール','To: Gregor Falk ／ From: Nina Abbott, Stellar Catering ／ Date: April 3 ／ Subject: Your event','Dear Mr. Falk, Thank you for choosing Stellar Catering for your firm\'s anniversary on May 9. — [1] — I have attached a revised menu that reflects the changes you asked for on the phone.','As you requested, the salmon has been replaced with grilled chicken. — [2] — Because strawberries will be out of season, our chef suggests a lemon tart instead. Please let me know if this is acceptable.','We will need the final number of guests by April 25. — [3] — After that date, we can still add guests, but we cannot reduce the total.','Our team will arrive at 3 P.M. to set up. — [4] — Could you tell me whom we should contact at the building on that day?']],[
['目的','Why did Ms. Abbott write the e-mail?',['To follow up on changes to a menu','To apologize for a late delivery','To request payment for an event','To invite a client to a tasting'],'電話で頼まれた変更を反映したメニューを送り、確認を求めている。'],
['詳細','What is indicated about the number of guests?',['It cannot be lowered after April 25.','It has not changed since last year.','It must be under fifty.','It will be decided by the chef.'],'After that date … we cannot reduce the total の言い換え。'],
['文の位置','In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "However, there is one item we would like to change ourselves."',['[2]','[1]','[3]','[4]'],'「依頼どおり変えた。ただし、こちらから変えたいものが1つある」→ いちごの代わりにレモンタルト、と続く。']]);
sp('04',[['記事','Trade Winds Weekly ／ August 21','Shipping firm Corvane announced on Tuesday that it will replace half of its delivery vans in Leeds with electric cargo bicycles by next summer. The decision follows a six-month trial in which the bicycles completed city-center routes 20 percent faster than vans.','"Our drivers were spending up to a quarter of their day looking for parking," said operations director Helen Marsh. "On a bicycle, that time simply disappears."','Each bicycle can carry about 125 kilograms, so larger parcels will still travel by van. Corvane has no plans to cut staff; drivers who switch to bicycles will receive paid training. If the change goes well, the company will consider similar programs in Bristol and Cardiff.']],[
['理由','Why is Corvane making the change?',['Bicycles proved quicker in the city center.','Fuel prices have risen sharply.','The city has banned delivery vans.','Customers asked for it.'],'試験運用で、自転車のほうが市中心部の配達が20％速かった。'],
['詳細','What does Ms. Marsh mention?',['A problem that drivers had with parking','The cost of training new staff','A complaint from local residents','The weight limit of a bicycle'],'「1日の最大4分の1を駐車場所探しに使っていた」。重量は記事の文であって、彼女の発言ではない。'],
['推測','What is indicated about the company\'s drivers?',['They will not lose their jobs.','They must buy their own bicycles.','They will be transferred to Bristol.','They prefer to drive vans.'],'no plans to cut staff＝人員削減の予定はない、の言い換え。']]);
sp('05',[['お知らせ','Hillcrest Public Library','The library\'s main entrance on Oak Street will be closed from June 10 through June 21 while the steps are rebuilt. During this time, please use the side entrance on Vine Street, next to the children\'s garden.','The book-return box will be moved to the parking lot. Items may also be returned at any other branch. No late fees will be charged for items due during this period.','Story Hour and evening lectures will take place as usual. The computer room, however, can be reached only from the main hall and will therefore be unavailable.']],[
['目的','What is the purpose of the notice?',['To explain temporary arrangements during construction','To announce the opening of a new branch','To ask for donations for a garden','To introduce a new system of late fees'],'階段の工事中に使う入口や、返却の方法を知らせている。'],
['NOT 問題','What will NOT be available from June 10 to June 21?',['The computer room','Evening lectures','The book-return box','Story Hour'],'返却箱は駐車場に移るだけ。使えないのはパソコン室。'],
['推測','What is suggested about a book that is due on June 15?',['It can be returned late without a charge.','It must be returned to the main hall.','It cannot be returned until June 22.','It can be renewed only online.'],'期間中に期限が来る本に延滞料はかからない。']]);
sp('06',[['手紙','Aldine Appliances ／ October 2','Dear Ms. Whitlock, We have examined the dishwasher that you sent to us on September 19. Our technicians found that the leak was caused by a cracked hose, which is covered by the two-year warranty.','The hose has been replaced, and the machine was tested for 48 hours without any further problem. Your dishwasher will be delivered to your home on October 8 between 9 A.M. and noon. There is no charge for the repair or the delivery.','During the inspection, we also noticed that the filter was heavily clogged. This is not a defect, but it can shorten the life of the motor. We recommend cleaning the filter at least once a month. Instructions can be found on page 14 of your owner\'s manual.']],[
['詳細','What caused the problem with the dishwasher?',['A damaged hose','A faulty motor','A dirty filter','An incorrect installation'],'水漏れの原因はホースのひび。フィルターの詰まりは、点検で見つかった別の件。'],
['推測','What is suggested about Ms. Whitlock\'s dishwasher?',['It was purchased less than two years ago.','It has been repaired before.','It will be replaced with a new model.','It must be picked up in person.'],'2年保証の対象で無料修理＝買ってから2年たっていない。'],
['詳細','What is Ms. Whitlock advised to do?',['Clean a part regularly','Order a new manual','Extend her warranty','Test the machine for 48 hours'],'月に1回以上フィルターを掃除するよう勧めている。']]);
sp('07',[['オンラインチャット','Online chat discussion','Marta Silva (2:05 P.M.)  Quick update on the Fairmont project. The client has approved the lobby design, but they want the lighting plan by this Friday.','Jun Nakata (2:07 P.M.)  This Friday? I thought we had until the end of the month.','Marta Silva (2:08 P.M.)  So did I. Their electrical contractor became available sooner than expected.','Derek Hobbs (2:10 P.M.)  I can finish the drawings by Thursday if someone takes over my site visit tomorrow.','Jun Nakata (2:11 P.M.)  I\'ll be in that area anyway. What time?','Derek Hobbs (2:12 P.M.)  Ten. The address is in the shared calendar. Thanks, Jun.','Marta Silva (2:14 P.M.)  Great. Derek, please send me the drawings before you share them with the client. I\'d like to check the budget figures first.']],[
['理由','Why has the deadline been moved up?',['A contractor can start earlier than planned.','The client rejected the first design.','A staff member will be on leave.','The budget has been reduced.'],'電気工事の業者が、予定より早く動けるようになった。'],
['意図','At 2:11 P.M., what does Mr. Nakata mean when he writes, "I\'ll be in that area anyway"?',['He is willing to make a site visit.','He cannot attend a meeting.','He knows where the client lives.','He would like to share a taxi.'],'「誰かが現場訪問を代わってくれれば」への返事。続けて時刻を聞いている。'],
['詳細','What does Ms. Silva want to do before the client receives the drawings?',['Review some cost information','Visit the electrical contractor','Change the lobby design','Update the shared calendar'],'check the budget figures の言い換え。']]);
sp('08',[['ウェブページ','Calder Business Institute ／ Evening Courses','Negotiation Skills (Mondays, 6:30–8:30 P.M., eight weeks): Learn how to prepare for and lead negotiations. Taught by Dr. Simone Beck, author of The Quiet Deal. $480','Financial Statements for Managers (Tuesdays, 7:00–9:00 P.M., six weeks): No accounting background is needed. Participants should bring a laptop. $390','Presenting in English (Thursdays, 6:00–8:00 P.M., ten weeks): For nonnative speakers at an intermediate level or higher. A short interview is required before registration. $550','All courses begin in the week of September 9. Students who enroll in two or more courses receive $60 off the total. A certificate is awarded to those who attend at least 80 percent of classes.']],[
['詳細','What must people do before registering for Presenting in English?',['Take part in an interview','Purchase a textbook','Complete another course','Submit a recording'],'A short interview is required before registration.'],
['推測','What is indicated about Dr. Beck?',['She has written a book.','She teaches two courses.','She is an accountant.','She founded the institute.'],'author of The Quiet Deal＝本の著者。'],
['計算','How much would a student pay in total for Negotiation Skills and Financial Statements for Managers?',['$810','$870','$750','$930'],'480＋390＝870。2講座以上なので60ドル引きで810ドル。'],
['詳細','What is required to receive a certificate?',['Attending most of the classes','Passing a final examination','Enrolling in two courses','Paying an extra fee'],'80％以上の出席。']]);
sp('09',[['社内文書','To: Sales Staff ／ From: Ingrid Thorsen, Sales Director ／ Date: November 4 ／ Subject: Travel Expenses','Our travel costs rose by 30 percent last quarter, largely because many flights were booked only a day or two before departure. To address this, the following rules will take effect on December 1.','First, flights must be booked at least ten days in advance. Exceptions require my written approval. Second, hotel rooms will be reimbursed up to $160 per night, except in New York and London, where the limit is $230.','I recognize that client meetings are sometimes arranged at short notice. In such cases, please consider whether a video call would serve the same purpose. Receipts should still be submitted within two weeks of each trip.']],[
['理由','According to the memo, why did travel costs increase?',['Flights were not booked early enough.','More trips were made to New York.','Hotel prices rose by 30 percent.','Receipts were submitted late.'],'出発の1〜2日前の予約が多かった。30％は旅費全体の増加で、ホテル代ではない。'],
['推測','What can be inferred about the rule on receipts?',['It is not changing.','It will take effect on December 1.','It applies only to flights.','It requires written approval.'],'still（これまでどおり）が根拠。'],
['語彙','In the memo, the word "recognize" is closest in meaning to',['acknowledge','identify','reward','remember'],'ここでは「〜だと承知している」。人を見分ける identify ではない。']]);
sp('10',[['記事','Harbor City Business Journal ／ February 17 ／ A Second Life for Lindgren Glass','When Astrid Lindgren took over her family\'s glass factory nine years ago, it was losing money on almost every item it made. Supermarkets, once its largest customers, had switched to cheaper imported jars. — [1] —','Rather than compete on price, Ms. Lindgren decided to abandon jars altogether. She invited a group of young designers to spend a summer at the factory, offering them free use of its furnaces in exchange for the rights to whatever they created. — [2] — The resulting collection of lamps won an award in Milan and sold out within weeks.','Today, lamps and other lighting products account for 80 percent of the company\'s revenue, and the workforce has grown from 35 to 120. — [3] — The summer program continues as well, although it now attracts some 400 applicants for its twelve places.','Growth has brought problems of its own. The factory\'s furnaces run around the clock, and customers often wait four months for an order. Ms. Lindgren has turned down offers from investors who wanted to move production abroad. — [4] — "People buy our lamps because of where and how they are made," she says. Instead, she plans to add a second furnace hall next door, which is expected to open in the autumn of next year.']],[
['主題','What is the article mainly about?',['How a company successfully changed its business','How to apply for a design program','Why imported glass is inexpensive','The opening of a factory overseas'],'びんをやめて照明に切り替え、立ち直った会社の話。'],
['詳細','What did the designers give the company in return for using its furnaces?',['The rights to their work','A share of their profits','Free training for its staff','A list of potential buyers'],'in exchange for the rights to whatever they created.'],
['推測','What is suggested about the summer program?',['Only a small number of applicants are accepted.','It is no longer offered.','It takes place in Milan.','Participants must pay a fee.'],'12人の枠に約400人が応募する。'],
['理由','Why did Ms. Lindgren reject the investors\' offers?',['She wants production to remain where it is.','She plans to retire soon.','She has enough customers abroad.','She believes the price was too low.'],'「どこで、どう作られるか」で買われているので、海外へ移したくない。'],
['文の位置','In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "By then, the company had only three months of cash left."',['[1]','[2]','[3]','[4]'],'By then は「引き継いだ9年前」を指す。赤字と顧客離れの後に続く。']]);

/* 旧設問の英語化（本番の設問は英語） */
const by=Object.fromEntries(D.items.map(x=>[x.id,x]));
Object.assign(by['p7-01'],{q:'What rent did Ms. Ogawa most likely quote to the prospective tenant?',opts:['The rate that applied before the revision','¥18,000 per tsubo','¥14,500 per tsubo','A rate to be decided in September'],answer:0});
Object.assign(by['p7-02'],{q:'Why would Ms. Ogawa need the owner\'s approval?',opts:['The free rent requested exceeds the permitted period.','The lease term is longer than five years.','The seventh floor is not yet available.','The marketing materials have not been updated.'],answer:0});
Object.assign(by['p7-03'],{q:'According to the first document, what is expected to happen in September?',opts:['An elevator project will be completed.','The rent schedule will be revised again.','The concession policy will expire.','New marketing materials will be issued.'],answer:0});
by['inv-03'].opts=['may','it may','did','has'];
})();

/* v1.2.0 Part 1・3・4（自作）。台本 lines=[話し手, 英文, 和訳]。設問の正解は先頭（表示のときに並べ替える） */
(()=>{const D=window.TOEIC_DATA;D.audio={};const pad=n=>String(n).padStart(2,'0');const c={p1:0,p3:0,p4:0};
const set=(cat,title,who,lines,qs,g)=>{const pid=cat+'-s'+pad(Object.keys(D.audio).filter(k=>k.startsWith(cat)).length+1);D.audio[pid]={cat,title,who,lines,g};qs.forEach(([topic,q,opts,exp])=>D.items.push({id:cat+'-'+pad(++c[cat]),cat,topic,q,opts,answer:0,exp,passageId:pid}))};
const C=(...a)=>set('p3',...a),T=(...a)=>set('p4',...a);

/* ---------- Part 3 会話 ---------- */
C('会議の資料',{W:'f1',M:'m1'},[
['W','Hi, Marcus. Are the handouts ready for the two o\'clock client meeting?','マーカス、2時のお客様との会議の資料はできていますか。'],
['M','Not yet. The color printer on this floor has been out of order since this morning.','まだです。この階のカラープリンターが今朝から故障しています。'],
['W','Oh, no. The clients will be here in an hour. Could you use the one in the marketing department?','困りましたね。お客様は1時間後に来ます。マーケティング部のものを使えませんか。'],
['M','I already asked, but they are printing catalogs for the trade show until three.','もう頼みましたが、3時まで展示会のカタログを印刷しているそうです。'],
['W','In that case, let\'s send the file to the copy shop across the street. They usually finish small jobs in twenty minutes.','それなら、向かいのコピー店にファイルを送りましょう。小さな仕事ならたいてい20分で終わります。'],
['M','Good idea. I\'ll e-mail it to them right now and pick up the copies myself.','いいですね。すぐにメールで送って、自分で受け取りに行きます。']],[
['問題点','What problem does the man mention?',['A machine is not working.','A meeting has been canceled.','Some clients arrived early.','A file has been lost.'],'printer … has been out of order を A machine is not working と言い換えている。'],
['理由','Why can\'t the man use the printer in the marketing department?',['It is being used for another job.','It has run out of ink.','It is being repaired.','It has been moved to another floor.'],'they are printing catalogs … until three＝別の仕事で使用中。故障しているのは自分の階のほう。'],
['次の行動','What will the man do next?',['Send a document','Call the clients','Go to a trade show','Repair a printer'],'最後の I\'ll e-mail it to them right now。次の行動は最後の発言に出る。']]);
C('配達の遅れ',{M:'m2',W:'f1'},[
['M','Good morning. This is Kevin Doyle from Brightwell Flooring. I\'m calling about the carpet you ordered for your lobby.','おはようございます。ブライトウェル床材のケビン・ドイルです。ロビー用にご注文のカーペットの件でお電話しました。'],
['W','Yes, hello. We\'re expecting it on Wednesday, right?','はい。水曜日に届く予定ですよね。'],
['M','That\'s the reason for my call. The color you selected is out of stock, so we won\'t receive it until the following Monday.','そのことでお電話しました。お選びの色が在庫切れで、入荷が翌週の月曜になります。'],
['W','Hmm. Our grand opening is that Friday. Would four days be enough to install it?','うーん。開店はその週の金曜です。4日で設置できますか。'],
['M','It normally takes two. And because of the delay, we won\'t charge you for installation.','通常は2日です。遅れのおわびに、設置料はいただきません。'],
['W','That\'s very kind. Then Monday will be fine. Could you send me the updated schedule by e-mail?','ご親切に。それなら月曜で大丈夫です。新しい予定をメールで送ってもらえますか。']],[
['電話の目的','Why is the man calling?',['To report a delay','To confirm a payment','To advertise a sale','To apply for a job'],'That\'s the reason for my call の直後に、在庫切れで入荷が遅れると述べている。'],
['申し出','What does the man offer?',['Free installation','A discount on carpet','An earlier delivery','A different color'],'we won\'t charge you for installation＝設置が無料。'],
['依頼','What does the woman ask the man to do?',['E-mail a schedule','Visit the lobby','Cancel an order','Call her on Friday'],'Could you send me the updated schedule by e-mail? 依頼は Could you … で出る。']]);
C('初日の社員（3人）',{W:'f1',M:'m1',A:'f2'},[
['W','Hi, Daniel. This is Amara. She joined the accounting team this morning.','ダニエル、こちらはアマラです。今朝、経理チームに入りました。'],
['M','Welcome, Amara. How is your first day going?','ようこそ、アマラ。初日はどうですか。'],
['A','Very well, thanks. Everyone has been helpful. But I still can\'t log in to the expense system.','順調です。みなさん親切です。ただ、経費システムにまだログインできません。'],
['M','New accounts are usually activated by noon. If it still doesn\'t work after lunch, call me at extension 40.','新しいアカウントはたいてい正午までに使えるようになります。昼食後も駄目なら内線40に電話してください。'],
['W','Thanks, Daniel. Amara, the orientation starts in ten minutes, so we should head to the third floor.','ありがとう、ダニエル。アマラ、10分後に説明会が始まるので、3階へ行きましょう。'],
['A','OK. Should I bring my laptop?','はい。ノートパソコンは要りますか。'],
['W','You won\'t need it. Everything will be handed out there.','要りません。必要なものは向こうで配られます。']],[
['人物','What is mentioned about Amara?',['She is a new employee.','She works in technical support.','She is leaving the company.','She trained Daniel.'],'She joined the accounting team this morning。初日だと分かる。'],
['問題点','What problem does Amara have?',['She cannot access a system.','She lost her ID card.','She is late for lunch.','Her laptop is broken.'],'can\'t log in to the expense system の言い換え。laptop は「持って行くか」の話で、壊れてはいない。'],
['次の行動','What will the women do next?',['Attend an orientation','Have lunch','Move to a new office','Call the help desk'],'the orientation starts in ten minutes, so we should head to the third floor。']]);
C('商品の評判',{M:'m1',W:'f2'},[
['M','Did you see the reviews for our new coffee maker? Most customers love the design.','新しいコーヒーメーカーの評価を見ましたか。デザインはほとんどのお客様に好評です。'],
['W','I did. But several of them said the lid is hard to remove.','見ました。ただ、ふたが外しにくいという人が何人かいました。'],
['M','I noticed that, too. The design team says it will be fixed in the next model.','私も気づきました。設計チームは、次の機種で直すと言っています。'],
['W','The next model is a year away.','次の機種は1年先ですよ。'],
['M','You\'re right. Maybe we could offer replacement lids to people who ask for them.','そうですね。希望する人に交換用のふたを送るのはどうでしょう。'],
['W','That would help. Let\'s work out how much it would cost before the managers\' meeting on Thursday.','それは助かります。木曜の管理職会議までに、いくらかかるか計算しましょう。'],
['M','I\'ll contact the factory this afternoon and get a quote.','今日の午後、工場に連絡して見積もりをもらいます。']],[
['主題','What are the speakers mainly discussing?',['Customer feedback on a product','An advertising campaign','A store opening','The results of a sale'],'最初の reviews for our new coffee maker が話題。review＝customer feedback。'],
['意図問題','What does the woman imply when she says, "The next model is a year away"?',['A solution is needed sooner.','A schedule contains a mistake.','She is looking forward to a product.','The design team works quickly.'],'「次の機種で直す」への返事。1年も待てない、という意味。直後に男性がすぐできる対策を出している。'],
['次の行動','What will the man do this afternoon?',['Ask for a cost estimate','Attend a meeting','Repair a coffee maker','Write some reviews'],'get a quote＝見積もりをもらう＝ask for a cost estimate。']]);
C('研修の部屋（図表）',{W:'f1',M:'m2'},[
['W','Omar, I\'m booking a room for the sales training next Tuesday. Is sixteen seats enough?','オマール、来週火曜の営業研修の部屋を予約しています。16席で足りますか。'],
['M','It was last week, but the Osaka office is sending ten more people. We\'ll have twenty-four altogether.','先週はそれで足りましたが、大阪から10人増えます。全部で24人です。'],
['W','Then we need something larger. The biggest room is already taken that day, though.','ではもっと大きい部屋が要りますね。ただ、いちばん大きい部屋はその日は埋まっています。'],
['M','The next size down should be fine. Does it have a projector?','その次の大きさで大丈夫です。プロジェクターはありますか。'],
['W','Yes, but the screen is small. I can borrow a larger one from the design team.','あります。ただ画面が小さいので、設計チームから大きいものを借ります。'],
['M','Thanks. And could you order lunch for everyone? Some of them are coming a long way.','助かります。全員分の昼食も注文してもらえますか。遠くから来る人もいるので。']],[
['行事の目的','What is the purpose of the event?',['To train sales staff','To hire new workers','To launch a product','To welcome some clients'],'冒頭の the sales training。'],
['図表問題','Look at the graphic. Which room will the woman most likely reserve?',['Cedar','Ash','Birch','Dogwood'],'24人なので16席の Birch では足りない。いちばん大きい Dogwood は埋まっている。その次の30席＝Cedar。'],
['依頼','What does the man ask the woman to do?',['Arrange a meal','Buy a projector','Call the Osaka office','Change the date'],'could you order lunch for everyone? の言い換え。']],
['Conference Rooms',[['Room','Seats'],['Ash','8'],['Birch','16'],['Cedar','30'],['Dogwood','60']]]);
C('部屋探し',{M:'m1',W:'f2'},[
['M','Hi, I saw your listing for the two-bedroom apartment on Elm Street. Is it still available?','エルム通りの寝室2つの部屋の広告を見ました。まだ空いていますか。'],
['W','It is. The current tenant is moving out at the end of this month, so you could move in from the tenth of next month.','空いています。今の入居者が月末に出るので、来月10日から入れます。'],
['M','That works for me. My new job starts on the fifteenth. Is parking included?','ちょうどいいです。新しい仕事が15日からなので。駐車場は付いていますか。'],
['W','One space is included in the rent. A second one is an extra sixty dollars a month.','1台分は家賃に含まれます。2台目は月60ドルです。'],
['M','One is plenty. When can I see the apartment?','1台で十分です。いつ見られますか。'],
['W','I\'m showing it to another person tomorrow at four. Could you come at five?','明日4時に別の方を案内します。5時に来られますか。'],
['M','I can. Should I bring anything?','行けます。何か持って行くものはありますか。'],
['W','Just a photo ID. If you decide to apply, we\'ll need proof of income later.','写真付きの身分証だけです。申し込むと決めたら、後で収入の証明が要ります。']],[
['職業','Who most likely is the woman?',['A rental agent','A new tenant','A parking attendant','A job interviewer'],'your listing、showing it to another person から、部屋を貸す側の担当者。'],
['詳細','What does the man say about parking?',['He needs only one space.','It is too expensive.','He will pay for a second space.','He does not have a car.'],'One is plenty＝1台分で十分。'],
['詳細（ひっかけ）','What should the man bring tomorrow?',['Identification','Proof of income','A signed contract','A deposit'],'明日は photo ID だけ。proof of income は申し込むと決めた後なので引っかけ。']]);
C('乗り継ぎ',{W:'f2',M:'m2'},[
['W','Excuse me. My flight to Denver has been delayed, and I\'m worried about my connection to Boise.','すみません。デンバー行きが遅れていて、ボイシーへの乗り継ぎが心配です。'],
['M','Let me check. You\'ll land at three forty, and the Boise flight leaves at four oh five from a different terminal. That\'s very tight.','確認します。到着が3時40分、ボイシー行きは4時5分に別のターミナルから出ます。かなり厳しいですね。'],
['W','Is there a later one?','もっと遅い便はありますか。'],
['M','There\'s one at seven twenty with a few seats left. I can move you to that flight at no charge.','7時20分の便に少し空きがあります。無料で変更できます。'],
['W','Please do. My suitcase has samples for tomorrow\'s presentation. Will it come with me?','お願いします。明日の発表の見本がスーツケースに入っています。荷物も同じ便に載りますか。'],
['M','Yes, your bag will be transferred automatically. And here is a voucher for dinner at the airport.','はい、荷物は自動で移されます。こちらは空港での夕食券です。'],
['W','Thank you. I\'d better call my colleague in Boise. He was going to pick me up.','ありがとうございます。ボイシーの同僚に電話しないと。迎えに来てくれる予定だったので。']],[
['心配ごと','What is the woman concerned about?',['Missing a connecting flight','Losing her passport','Paying an extra fee','Forgetting her samples'],'I\'m worried about my connection to Boise。'],
['渡したもの','What does the man give the woman?',['A meal voucher','A new suitcase','A seat upgrade','A map of the terminal'],'here is a voucher for dinner の言い換え。'],
['次の行動','What will the woman probably do next?',['Contact a coworker','Give a presentation','Pick up her suitcase','Change terminals'],'I\'d better call my colleague。colleague＝coworker。']]);
C('横断幕の注文（図表）',{W:'f1',M:'m1'},[
['W','Print House, this is Naomi. How can I help you?','プリントハウスのナオミです。ご用件をどうぞ。'],
['M','Hi, this is Leo from the city library. We\'d like a banner for our book fair. It will hang over the main entrance.','市立図書館のレオです。ブックフェア用の横断幕をお願いします。正面入口の上に掛けます。'],
['W','How wide is the entrance?','入口の幅はどのくらいですか。'],
['M','About three meters. We were thinking of the extra large, but our budget is a hundred dollars.','3メートルほどです。特大を考えていましたが、予算が100ドルです。'],
['W','The one just below that is two and a half meters wide. It would fit nicely, and it\'s within your budget.','その1つ下は幅2.5メートルです。ちょうど収まりますし、予算内です。'],
['M','Great. We\'ll take it. When would it be ready? The fair opens on Saturday.','いいですね。それにします。いつできますか。フェアは土曜からです。'],
['W','If you send us the artwork by tomorrow, you can pick it up on Thursday.','明日までに絵柄を送っていただければ、木曜に受け取れます。'],
['M','Perfect. I\'ll have our designer send it tonight.','完璧です。今夜デザイナーに送ってもらいます。']],[
['行事','What event is the man preparing for?',['A book fair','A library opening','A city parade','An art exhibition'],'a banner for our book fair。'],
['図表問題','Look at the graphic. How much will the man pay?',['$90','$40','$65','$120'],'「特大の1つ下」＝Large。表で Large は90ドル。予算100ドルとも合う。'],
['期限のあるもの','What does the woman need by tomorrow?',['Some artwork','A payment','The size of the entrance','A list of books'],'If you send us the artwork by tomorrow。']],
['Banner Prices',[['Size','Price'],['Small','$40'],['Medium','$65'],['Large','$90'],['Extra large','$120']]]);

/* ---------- Part 4 説明文 ---------- */
T('留守番電話',{S:'m1'},[
['S','Hello, Ms. Alvarez. This is Grant from Lakeside Dental Clinic. I\'m calling about your appointment on Thursday at ten.','アルバレス様、レイクサイド歯科のグラントです。木曜10時のご予約の件でお電話しました。'],
['S','Unfortunately, Dr. Kim will be away that day.','あいにく、キム先生がその日は不在です。'],
['S','We can offer you the same time with Dr. Patel, or you can see Dr. Kim next Monday.','同じ時間にパテル先生が診るか、来週月曜にキム先生が診ることができます。'],
['S','Please call us back by tomorrow afternoon to let us know which you prefer.','どちらがよいか、明日の午後までに折り返しお電話ください。'],
['S','Also, we have moved to the second floor of the same building, so please use the elevator by the pharmacy.','また、同じ建物の2階に移りました。薬局の横のエレベーターをお使いください。']],[
['目的','Why is the speaker calling?',['To change an appointment','To ask for a payment','To confirm an address','To introduce a new service'],'担当医が不在なので、医師か日時を変える必要がある。'],
['依頼','What should the listener do by tomorrow?',['Return a call','Visit a pharmacy','Send a form','Meet Dr. Kim'],'Please call us back by tomorrow afternoon。'],
['変化','What has recently changed?',['The clinic\'s location in a building','The clinic\'s phone number','The clinic\'s opening hours','The clinic\'s owner'],'we have moved to the second floor of the same building。']]);
T('店内放送',{S:'f1'},[
['S','Attention, shoppers. Our annual winter sale starts today, and all coats and boots are 30 percent off.','ご来店の皆様。毎年恒例の冬のセールが本日始まり、コートとブーツが全品30％引きです。'],
['S','Members of our rewards program receive an additional 10 percent discount.','会員の方はさらに10％引きになります。'],
['S','If you are not a member yet, you can sign up at the customer service desk near the east entrance.','まだ会員でない方は、東口近くのサービスカウンターで登録できます。'],
['S','Please note that the store will close one hour early tonight, at eight, so that our staff can count the inventory.','本日は棚卸しのため、1時間早い8時に閉店します。'],
['S','We will be open again at our usual time tomorrow morning.','明日の朝は通常どおり開店します。']],[
['割引の対象','What items are being discounted?',['Winter clothing','Sports equipment','Kitchen goods','Office furniture'],'coats and boots をまとめて winter clothing と言い換えている。'],
['方法','How can listeners receive an additional discount?',['By joining a program','By spending more money','By using a coupon','By shopping online'],'会員はさらに10％引き。まだの人は登録できる。'],
['理由','Why will the store close early?',['To check its stock','To hold a staff party','To repair an entrance','To prepare for bad weather'],'count the inventory＝在庫を数える＝check its stock。']]);
T('会議の終わり',{S:'m2'},[
['S','Before we finish, I have some news about the Westfield project. The client has approved our design, and construction will begin in May.','終わる前に、ウェストフィールド計画の知らせです。お客様が設計を承認し、5月に工事が始まります。'],
['S','I know many of you worked late for weeks to finish the drawings. I haven\'t forgotten that.','多くの人が何週間も遅くまで残って図面を仕上げてくれました。それは忘れていません。'],
['S','So on Friday, lunch is on the company, and everyone can leave at three.','そこで金曜は会社が昼食を出し、全員3時に帰れます。'],
['S','There is one more thing. The client wants to see samples of the floor tiles before the end of the month.','もう1つ。お客様が月末までに床タイルの見本を見たいそうです。'],
['S','Nadia, could you contact our suppliers and ask what they can send us?','ナディア、仕入れ先に連絡して、何を送れるか聞いてもらえますか。']],[
['知らせの内容','What good news does the speaker share?',['A design was accepted.','A building was completed.','A budget was increased.','A new employee was hired.'],'The client has approved our design。approve＝accept。'],
['意図問題','Why does the speaker say, "I haven\'t forgotten that"?',['To show that he will reward the staff','To correct a mistake in a drawing','To remind the listeners of a deadline','To explain why he was late'],'直後の So on Friday で、昼食と早い帰宅というお礼が続く。'],
['依頼','What is Nadia asked to do?',['Contact some suppliers','Order lunch','Revise a drawing','Visit a client'],'could you contact our suppliers。']]);
T('美術館の案内',{S:'f2'},[
['S','Welcome to the Harmon Glass Museum. My name is Sofia, and I\'ll be your guide this morning.','ハーモンガラス美術館へようこそ。今朝の案内役のソフィアです。'],
['S','We\'ll begin on the top floor, where you can see glass made more than two thousand years ago.','最上階から始めます。2千年以上前に作られたガラスが見られます。'],
['S','Then we\'ll go down to the workshop to watch an artist make a vase. The workshop is very hot, so you may want to leave your jackets in the lockers.','その後、工房へ下りて、作家が花びんを作るところを見ます。工房はとても暑いので、上着はロッカーに置くとよいでしょう。'],
['S','Photography is allowed everywhere except on the top floor, because some of the pieces there are on loan.','撮影は最上階以外ならどこでもできます。最上階には借りている作品があるためです。'],
['S','The tour ends at the gift shop, where you can get 15 percent off by showing your tour ticket.','見学は売店で終わります。見学券を見せると15％引きになります。']],[
['順番','Where will the tour begin?',['On the top floor','In the workshop','At the gift shop','By the lockers'],'We\'ll begin on the top floor。場所が4つ出るので、順番の語に注意する。'],
['理由','Why does the speaker suggest leaving jackets in the lockers?',['A room is hot.','The lockers are free.','Some pieces are fragile.','Rain is expected.'],'The workshop is very hot。'],
['方法','How can listeners get a discount?',['By showing a ticket','By buying a vase','By taking a photograph','By joining a class'],'by showing your tour ticket。']]);
T('予定の変更（図表）',{S:'m1'},[
['S','Good morning, and welcome to the Small Business Workshop. I have to announce a change to today\'s schedule.','おはようございます。小規模事業者向け講習会へようこそ。今日の予定に変更があります。'],
['S','Ms. Tanaka, who was going to speak at ten forty-five, is on a delayed train, so she will switch places with the last speaker of the day.','10時45分に話す予定だった田中さんの電車が遅れています。そこで、最後の講師と順番を入れ替えます。'],
['S','All the other sessions will take place as printed.','ほかの講座は印刷された予定どおりです。'],
['S','Lunch will be served in the garden at noon, and vegetarian dishes will be marked with a green label.','昼食は正午に庭で出ます。ベジタリアン向けの料理には緑の札が付いています。'],
['S','Finally, please fill out the survey in your folder before you leave. We use your comments to plan next year\'s event.','最後に、お帰りの前にフォルダーの中のアンケートにご記入ください。来年の企画に役立てます。']],[
['理由','Why was the schedule changed?',['A speaker will arrive late.','A room is unavailable.','Lunch will be delayed.','Too many people registered.'],'is on a delayed train＝講師の到着が遅れる。'],
['図表問題','Look at the graphic. What session will now be held at 10:45?',['Public Speaking','Writing Proposals','Managing Budgets','Leading Teams'],'10:45 の講師が最後の講師と入れ替わる。最後（2:30）は Public Speaking。元の Managing Budgets が引っかけ。'],
['依頼','What are listeners asked to do before leaving?',['Complete a survey','Return a folder','Buy a ticket','Clean the garden'],'fill out the survey の言い換え。']],
['Today\'s Schedule',[['Time','Session'],['9:30','Writing Proposals'],['10:45','Managing Budgets'],['1:00','Leading Teams'],['2:30','Public Speaking']]]);
T('広告',{S:'f1'},[
['S','Are you tired of spending your weekends cleaning the office? Let Clearview do it for you.','週末にオフィスを掃除するのに疲れていませんか。クリアビューにお任せください。'],
['S','For more than fifteen years, we have cleaned offices, clinics, and shops across the city.','15年以上、市内の事務所や診療所、店舗を清掃してきました。'],
['S','What makes us different is that we work at night, so your business never has to stop.','他社との違いは夜に作業することです。お仕事を止める必要がありません。'],
['S','Call before the end of June, and your first cleaning is free.','6月末までにお電話いただくと、初回は無料です。'],
['S','Visit our Web site to read comments from our customers, or call 555-0177 for a free estimate.','お客様の声はウェブサイトでご覧ください。無料の見積もりは555-0177まで。']],[
['広告の内容','What is being advertised?',['A cleaning service','An office building','A medical clinic','A weekend course'],'we have cleaned offices, clinics, and shops。'],
['特徴','According to the speaker, what makes the company different?',['Its working hours','Its low prices','Its number of branches','Its special products'],'What makes us different is that we work at night＝働く時間帯。'],
['特典','What will listeners receive if they call by the end of June?',['A free cleaning','A product sample','A discount coupon','A customer magazine'],'your first cleaning is free。無料見積もりは時期に関係なく受けられる。']]);
T('地域のニュース',{S:'m2'},[
['S','And now for local business news. Dalton Bakery announced today that it will close its shop on King Street after forty years.','続いて地域の経済ニュースです。ダルトンベーカリーは、40年続いたキング通りの店を閉めると発表しました。'],
['S','The building is being sold, and the new owner plans to turn it into apartments.','建物が売却され、新しい所有者が集合住宅にする予定です。'],
['S','But fans of Dalton\'s apple bread don\'t need to worry. The bakery will reopen in September in the Riverside Mall, in a space twice as large.','でもアップルブレッドのファンは心配いりません。9月にリバーサイドモールの2倍の広さの場所で再開します。'],
['S','The owner, Helen Dalton, says the new shop will have a café with thirty seats.','店主のヘレン・ダルトンさんによると、新店には30席のカフェができます。'],
['S','She is also looking for ten new workers. Interested listeners can apply on the bakery\'s Web site from next Monday.','新しい従業員も10人募集します。希望者は来週月曜から店のウェブサイトで応募できます。']],[
['理由','Why will the shop on King Street close?',['The building is being sold.','The owner is retiring.','Sales have fallen.','The street is being repaired.'],'The building is being sold がそのまま答え。'],
['詳細','What is indicated about the new shop?',['It will be larger than the old one.','It will open next Monday.','It will sell only bread.','It will be in an apartment building.'],'a space twice as large。next Monday は応募の開始日なので引っかけ。'],
['できること','What can listeners do from next Monday?',['Apply for a job','Visit a café','Order bread online','Reserve a table'],'looking for ten new workers と apply on the Web site をつなげる。']]);
T('在庫の連絡（図表）',{S:'f2'},[
['S','Hi, team. This is Vera from the warehouse. I\'m calling about the safety equipment for the new construction site.','みなさん、倉庫のベラです。新しい工事現場の安全用品の件で電話しました。'],
['S','I\'ve just checked the list, and we have enough of almost everything.','いま一覧を確認しました。ほとんどの品は足りています。'],
['S','But the site manager needs fifty of each item, so one of them has to be ordered right away.','ただ、現場の責任者は各品50個ずつ必要なので、1つだけすぐに注文しなければなりません。'],
['S','It takes about ten days to arrive. Raj, you have the supplier\'s catalog, so can you take care of that today?','届くまで10日ほどかかります。ラージ、仕入れ先のカタログを持っていますよね。今日お願いできますか。'],
['S','I\'m in meetings until three. Send me a text message if there\'s a problem.','私は3時まで会議です。問題があれば文字のメッセージを送ってください。']],[
['用途','What is the equipment for?',['A construction site','A sports event','A trade show','A fire drill'],'the safety equipment for the new construction site。'],
['図表問題','Look at the graphic. What item needs to be ordered?',['Helmets','Gloves','Vests','Goggles'],'各50個が必要。表で50を下回るのは35個の Helmets だけ。'],
['連絡方法','How should listeners contact the speaker if there is a problem?',['By text message','By e-mail','By telephone','In person'],'Send me a text message if there\'s a problem。会議中なので電話には出られない。']],
['Equipment in Stock',[['Item','Quantity'],['Gloves','420'],['Helmets','35'],['Vests','180'],['Goggles','240']]]);

/* ---------- Part 1（本番は写真。ここは自作のイラスト） ---------- */
const K={skin:'#e8b48f',hair:'#3a2c25',blue:'#3b7cc4',red:'#c9503f',green:'#3f9268',yel:'#e5b43a',wood:'#b98452',dark:'#33414c',mid:'#8896a1',lt:'#d8e0e6',wall:'#eef2f0',floor:'#d9d3c7',sky:'#d3e8f5',sea:'#7fb5d1'};
const L=(d,c,w=12)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,B=(x,y,w,h,f,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,O=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const head=(x,y,long)=>(long?`<path d="M${x-21} ${y+24}V${y-4}a21 21 0 0 1 42 0v28z" fill="${K.hair}"/>`:'')+O(x,y,18,K.skin)+`<path d="M${x-19} ${y-1}a19 19 0 0 1 38 0q-10 -11 -19 -9t-19 9z" fill="${K.hair}"/>`;
const stand=(x,y,c,arms,long,pants=K.dark)=>L(`M${x-9} ${y+86}L${x-11} ${y+158}M${x+9} ${y+86}L${x+11} ${y+158}`,pants,15)+`<rect x="${x-23}" y="${y+22}" width="46" height="72" rx="15" fill="${c}"/>`+arms+head(x,y,long);
const S=(b,bg=K.wall,fl=K.floor)=>`<svg viewBox="0 0 640 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="問題のイラスト"><rect width="640" height="380" rx="14" fill="${bg}"/>${fl?`<path d="M0 290H640V366a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14z" fill="${fl}"/>`:''}${b}</svg>`;
const box=(x,y,w=74,h=54)=>B(x,y,w,h,K.wood)+B(x+w/2-7,y,14,h,'#d9b184',0)+`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="none" stroke="#8d6239" stroke-width="2"/>`;
const bike=x=>`<g transform="translate(${x} 0)">`+`<circle cx="0" cy="268" r="36" fill="none" stroke="${K.dark}" stroke-width="6"/><circle cx="96" cy="268" r="36" fill="none" stroke="${K.dark}" stroke-width="6"/>`+L('M0 268L30 214H80L48 268H0M30 214L48 268M80 214L96 268M76 200L80 214',K.red,6)+L('M20 206H40M66 198H88',K.dark,7)+'</g>';
const P1=[
['進行中の動作',S(B(150,170,14,104,K.mid)+B(150,262,96,14,K.mid)+B(192,276,12,54,K.dark)+B(166,328,64,9,K.dark)+L('M216 254H288V334M210 254H276V334',K.dark,17)+`<rect x="186" y="156" width="54" height="106" rx="18" fill="${K.blue}"/>`+head(214,130)+B(236,214,300,13,K.wood)+B(512,227,14,117,'#8d6239')+B(384,128,120,74,K.dark,6)+B(391,135,106,58,'#9fc4dd',3)+B(434,200,20,14,K.dark)+B(296,206,76,8,K.mid)+L('M222 178L262 206L316 200',K.blue,14)+O(320,200,8,K.skin)),
['A man is typing on a keyboard.','A man is closing a laptop computer.','A man is standing by a window.','A man is writing on a notepad.'],'両手がキーボードの上にある。座っているので standing は違う。'],
['受動態の完了（have been＋過去分詞）',S(L('M452 110V318',K.dark,9)+B(238,318,220,11,K.dark)+O(276,340,15,K.dark)+O(420,340,15,K.dark)+box(252,262)+box(330,262)+box(270,206)+box(348,206)+box(306,150)),
['Some boxes have been stacked on a cart.','Some boxes are being loaded onto a cart.','A cart is being pushed down a hallway.','Some boxes have been opened.'],'人がいないので、are being loaded や is being pushed は使えない。「積まれた状態」は have been stacked。'],
['物の配置',S(`<ellipse cx="320" cy="236" rx="150" ry="44" fill="${K.wood}"/>`+B(308,270,24,76,'#8d6239')+[[130,190],[466,190]].map(([x,y])=>B(x,y,44,70,K.blue,8)+B(x-4,y+66,52,14,'#2f649f')+L(`M${x+2} ${y+82}V${y+140}M${x+42} ${y+82}V${y+140}`,K.dark,6)).join('')+[[238,128],[358,128]].map(([x,y])=>B(x,y,44,60,K.blue,8)).join('')),
['Some chairs have been placed around a table.','Some people are seated at a table.','Some chairs are being carried outside.','Some documents have been spread on a table.'],'人も書類もない。いすがテーブルの周りに置かれている状態だけが正しい。'],
['lean against',S(B(250,40,330,254,'#d99b76',0)+[0,1,2,3,4,5].map(i=>`<path d="M250 ${82+i*42}H580" stroke="#c78661" stroke-width="3"/>`).join('')+B(430,100,90,80,'#bcd9ea')+`<rect x="430" y="100" width="90" height="80" fill="none" stroke="#fff" stroke-width="7"/>`+L('M190 338L300 74M232 338L342 74',K.yel,9)+[0,1,2,3,4,5].map(i=>L(`M${204+i*17} ${304-i*41}H${246+i*17}`,K.yel,7)).join(''),K.sky,'#b9c9a5'),
['A ladder is leaning against a building.','A man is climbing a ladder.','A wall is being painted.','A ladder is lying on the ground.'],'はしごは建物に立てかけてある。人がいないので climbing と being painted は違う。'],
['人の状態',S(B(452,96,12,232,K.mid)+B(424,70,68,48,K.blue,6)+`<text x="458" y="101" font-size="20" font-weight="800" fill="#fff" text-anchor="middle">BUS</text>`+stand(214,160,K.red,L('M194 198L188 246M234 198L240 246',K.red,13),true)+stand(316,152,K.green,L('M296 190L290 240M336 190L342 238',K.green,13))+B(334,236,34,38,K.dark,5)+B(0,346,640,34,'#79848d',0),K.sky,'#c4c9cd'),
['Some people are waiting at a bus stop.','Some people are boarding a bus.','Some people are crossing a street.','Some people are looking at a map.'],'バスの姿はなく、2人が標識のそばに立っている。'],
['reach for',S(B(330,46,230,282,'#a87444')+[0,1,2].map(i=>B(342,58+i*90,206,78,'#8a5c33')).join('')+[0,1,2].map(r=>[K.red,K.blue,K.yel,K.green,K.lt,K.blue,K.red].map((c,i)=>B(350+i*(r===0?30:27),(r===0?72:70)+r*90,18,r===0?64:66,c,2)).join('')).join('')+stand(272,150,K.green,L('M292 188L330 146L352 106',K.green,14)+O(355,101,9,K.skin)+L('M252 188L246 240',K.green,13),true)),
['A woman is reaching for a book.','A woman is reading a book.','A woman is dusting some shelves.','A woman is packing books into a box.'],'本棚の上の本に手を伸ばしている。まだ読んではいない。'],
['受動態（状態）',S(B(0,170,640,210,K.sea,0)+B(0,300,640,80,K.wood,0)+[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*84} 300V380" stroke="#97683c" stroke-width="4"/>`).join('')+[[60,K.red],[250,'#fff'],[440,K.blue]].map(([x,c])=>`<path d="M${x} 232H${x+140}L${x+116} 278H${x+22}z" fill="${c}" stroke="${K.dark}" stroke-width="3"/>`+B(x+44,200,50,32,K.lt)+L(`M${x+128} 240L${x+146} 300`,K.dark,4)+B(x+138,286,16,26,K.dark)).join(''),K.sky,null),
['Some boats are tied to a dock.','Some boats are sailing across a lake.','Some people are getting off a boat.','A boat is being painted.'],'3そうともロープで桟橋につながれている。be tied to＝〜につながれている。'],
['物の配置',S(B(170,40,300,210,'#c3e0f0',0)+`<path d="M320 40V250M170 145H470" stroke="#fff" stroke-width="9"/><rect x="170" y="40" width="300" height="210" fill="none" stroke="#fff" stroke-width="13"/>`+B(146,250,348,16,'#fff')+[208,320,432].map((x,i)=>`<path d="M${x-22} 212H${x+22}L${x+15} 250H${x-15}z" fill="${K.red}"/>`+[-18,0,18].map(d=>`<ellipse cx="${x+d}" cy="${188-Math.abs(d)*-.4-(d?0:12)}" rx="11" ry="25" fill="${K.green}" transform="rotate(${d*1.3} ${x+d} 200)"/>`).join('')).join('')),
['Some potted plants have been placed on a windowsill.','Some plants are being watered.','A window has been left open.','Some flowers are being put in a vase.'],'窓は閉まっている。人がいないので being watered と being put は違う。'],
['parked in a row',S([110,290,470].map(bike).join('')+B(60,304,520,8,K.mid)+B(0,60,640,120,'#d8c4ae',0)+B(80,80,90,100,'#a9c7d8')+B(280,80,90,100,'#a9c7d8')+B(480,80,90,100,'#a9c7d8'),K.wall,'#c4c9cd'),
['Some bicycles are parked in a row.','Some people are riding bicycles.','Some bicycles are being repaired.','Some bicycles are lying on the ground.'],'自転車が3台並んで立っている。in a row＝1列に。'],
['進行中の動作',S([0,1,2].map(r=>B(330,60+r*78,290,10,K.mid)+[0,1,2,3,4,5].map(i=>B(342+i*46,(26+r*78),30,34,[K.red,K.yel,K.green,K.blue][(i+r)%4],4)).join('')).join('')+B(612,40,10,250,K.mid)+L('M196 196H336L320 270H222z',K.dark,6)+`<path d="M200 200H332L318 266H226z" fill="${K.lt}"/>`+B(236,176,34,34,K.green)+B(276,168,30,42,K.yel)+L('M222 270L232 312H318',K.dark,6)+O(240,326,12,K.dark)+O(310,326,12,K.dark)+stand(142,150,K.blue,L('M156 190L180 214L200 200',K.blue,14)+O(202,199,9,K.skin))),
['A man is pushing a shopping cart.','A man is paying for some groceries.','A man is putting items on a shelf.','A man is carrying a basket.'],'両手でカートを押している。棚は背景にあるだけ。'],
['point at',S(B(300,44,270,176,'#fff',6)+`<rect x="300" y="44" width="270" height="176" rx="6" fill="none" stroke="${K.dark}" stroke-width="6"/>`+[[330,150,50],[380,120,80],[430,136,64],[480,86,114]].map(([x,y,h],i)=>B(x,y,32,h,[K.blue,K.green,K.yel,K.red][i],2)).join('')+stand(232,140,K.red,L('M252 178L288 160L322 140',K.red,14)+O(326,138,8,K.skin)+L('M212 178L206 232',K.red,13),true)+[360,450,540].map(x=>`<path d="M${x-40} 380v-30a40 34 0 0 1 80 0v30z" fill="${K.dark}"/>`+O(x,300,22,K.hair)).join('')),
['A woman is pointing at a chart.','A woman is handing out some papers.','A screen is being taken down.','The audience is leaving the room.'],'グラフを指さしている。聞き手は座っている。'],
['現在の状態（物が主語）',S([150,440].map(x=>L(`M${x} 120V340`,K.dark,7)+`<path d="M${x-120} 140Q${x} 30 ${x+120} 140z" fill="${K.red}"/><path d="M${x-40} 140Q${x} 30 ${x+40} 140z" fill="#fff"/>`+`<ellipse cx="${x}" cy="252" rx="78" ry="17" fill="${K.wood}"/>`+B(x-116,270,34,10,K.blue)+L(`M${x-112} 282V336M${x-86} 282V336M${x-116} 270V222`,K.dark,5)+B(x+82,270,34,10,K.blue)+L(`M${x+86} 282V336M${x+112} 282V336M${x+116} 270V222`,K.dark,5)).join(''),K.sky,'#cfc6b4'),
['Umbrellas are shading some tables.','Umbrellas are being folded.','Some customers are being served.','Some tables have been stacked against a wall.'],'傘は開いたままで、人はいない。物が主語でも現在進行形（are shading）で状態を表せる。']
];
P1.forEach(([topic,svg,opts,exp])=>D.items.push({id:'p1-'+pad(++c.p1),cat:'p1',topic,q:'絵の内容に合う英文を選ぶ。',svg,opts,answer:0,exp}));
})();

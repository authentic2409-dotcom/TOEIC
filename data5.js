/* v1.3.0 Part 3・4 追加（自作）。台本 lines=[話し手, 英文, 和訳]。設問の正解は先頭（表示のときに並べ替える） */
(()=>{const D=window.TOEIC_DATA;const pad=n=>String(n).padStart(2,'0');const c={p3:0,p4:0};D.items.forEach(x=>{if(x.cat in c)c[x.cat]++});
const set=(cat,title,who,lines,qs,g)=>{const pid=cat+'-s'+pad(Object.keys(D.audio).filter(k=>k.startsWith(cat)).length+1);D.audio[pid]={cat,title,who,lines,g};qs.forEach(([topic,q,opts,exp])=>D.items.push({id:cat+'-'+pad(++c[cat]),cat,topic,q,opts,answer:0,exp,passageId:pid}))};
const C=(...a)=>set('p3',...a),T=(...a)=>set('p4',...a);

/* ---------- Part 3 会話 ---------- */
C('オフィス探し',{W:'f2',M:'m1'},[
['W','Good morning, Mr. Adler. I understand you\'re looking for office space for about twenty people.','おはようございます、アドラーさん。20人ほどのオフィスをお探しだと伺っています。'],
['M','That\'s right. Our lease ends in March, so we need to move in by the end of February.','そうです。賃貸契約が3月で終わるので、2月末までに入居する必要があります。'],
['W','Here are the units still available in the Morton Building. What matters most to you?','モートン・ビルでまだ空いている区画がこちらです。何を一番重視されますか。'],
['M','We need at least 150 square meters, but our budget is four thousand dollars a month at most.','最低150平方メートルは必要ですが、予算は月4,000ドルが上限です。'],
['W','Then there\'s only one that fits. Would you like to see it this afternoon?','それなら、合うのは1つだけですね。今日の午後にご覧になりますか。'],
['M','I\'d prefer tomorrow. My business partner returns from Boston tonight, and I\'d like her to come along.','明日のほうがいいです。共同経営者が今夜ボストンから戻るので、一緒に来てもらいたいのです。']],[
['理由','Why does the man need a new office?',['His current lease is ending.','His company is merging with another.','His building is being sold.','He wants a shorter commute.'],'Our lease ends in March と言っている。'],
['図表参照','Look at the graphic. Which unit will the man most likely view?',['Unit 5C','Unit 3A','Unit 7B','Unit 9D'],'150㎡以上（5C か 7B）で、月4,000ドル以下（7B は4,600）＝5C。条件を2つとも当てはめる。'],
['理由','Why does the man want to wait until tomorrow?',['A colleague will be able to join him.','He has a flight to Boston.','The unit is being cleaned.','The woman is unavailable today.'],'今夜戻る共同経営者を連れて行きたい。Boston は彼女がいた場所で、彼が行くのではない。']],
['Morton Building: Available Units',[['Unit','Size','Monthly rent'],['3A','120 m²','$3,100'],['5C','160 m²','$3,900'],['7B','180 m²','$4,600'],['9D','140 m²','$3,700']]]);

C('参加者の少ない研修',{M:'m2',W:'f1'},[
['M','Dana, did you see that only six people have signed up for the data security workshop?','デイナ、データ保護の研修に6人しか申し込んでいないのを見ましたか。'],
['W','I know. We booked a room for thirty, and the trainer is coming all the way from Denver.','知っています。30人用の部屋を取ったし、講師ははるばるデンバーから来るのに。'],
['M','Do you think people forgot about it?','みんな忘れているのでしょうか。'],
['W','It\'s the end of the fiscal year. Everyone in accounting is working late as it is.','年度末ですから。経理の人は、ただでさえ残業しています。'],
['M','Maybe we should offer it in May instead.','代わりに5月に開くほうがいいかもしれませんね。'],
['W','The trainer\'s fee is nonrefundable, though. What if we record the session and let people watch it when they have time?','でも、講師料は返金されません。録画して、時間のあるときに見てもらうのはどうでしょう。'],
['M','That could work. I\'ll ask the trainer whether she\'s comfortable with that.','それならいけそうです。講師に、それでよいか聞いてみます。']],[
['問題点','What problem are the speakers discussing?',['Low enrollment in a workshop','The high cost of a room','A delay in a trainer\'s flight','A loss of customer data'],'30人用の部屋に、申し込みは6人。'],
['意図問題','What does the woman imply when she says, "It\'s the end of the fiscal year"?',['Employees are too busy to attend.','The training budget has been spent.','A report must be submitted soon.','A new policy will take effect.'],'直後に「経理はただでさえ残業している」と言っている。忘れたのではなく、忙しいから。'],
['次の行動','What will the man do next?',['Contact the trainer','Reserve a smaller room','Send out a reminder','Ask for a refund'],'録画してよいかを講師に聞く。']]);

C('商品の箱',{M:'m1',W:'f1',Lena:'f2'},[
['M','Thanks for coming, both of you. The sample boxes for the tea sets arrived this morning.','二人とも来てくれてありがとう。ティーセットの箱の見本が今朝届きました。'],
['W','They look elegant, but the lid comes off too easily. Customers who order online won\'t be happy.','上品ですが、ふたが簡単に外れてしまいます。通販のお客様は喜ばないでしょう。'],
['Lena','I noticed that, too. We could add a paper band around the box. It costs only a few cents.','私も気づきました。箱に紙の帯を巻くのはどうでしょう。数セントしかかかりません。'],
['M','Would that delay the launch? The boxes have to be at the factory by the tenth.','それで発売が遅れませんか。箱は10日までに工場に届いていないといけません。'],
['Lena','Not if we order the bands from the same printer. I can get a quote by tomorrow.','同じ印刷会社に帯を頼めば遅れません。明日までに見積もりを取れます。'],
['W','And while you\'re at it, ask them about recycled paper. Several retailers have been requesting it.','ついでに、再生紙のことも聞いてください。いくつかの小売店から要望が来ています。']],[
['主題','What is the conversation mainly about?',['Packaging for a product','A change in store hours','A new line of furniture','The location of a factory'],'ティーセットの箱の見本について話している。'],
['共通の懸念','What concern do the women share?',['A lid does not stay closed.','A color is too bright.','A price is too high.','A label is difficult to read.'],'1人目の指摘に、2人目が I noticed that, too と同意している。3人の会話では、誰が同意したかを追う。'],
['次の行動','What does Lena say she can do by tomorrow?',['Obtain a price estimate','Visit a factory','Contact some retailers','Design a new box'],'get a quote＝見積もりを取る。']]);

C('夕食会の人数変更',{W:'f1',M:'m2'},[
['W','Harborview Hotel, events desk. How can I help you?','ハーバービュー・ホテル、宴会係です。ご用件を伺います。'],
['M','Hi, this is Victor Lund from Aldrin Pharmaceuticals. We reserved your Garden Room for a dinner on the eighteenth, but our guest list has grown from forty to sixty-five.','アルドリン製薬のビクター・ルンドです。18日の夕食会にガーデンルームを予約しましたが、参加者が40人から65人に増えました。'],
['W','I\'m afraid the Garden Room holds fifty at most. The ballroom is free that evening, although it\'s more expensive.','あいにくガーデンルームは50人が上限です。その晩は大広間が空いていますが、料金は高くなります。'],
['M','How much more are we talking about?','いくら高くなりますか。'],
['W','Normally six hundred dollars, but since you\'ve already paid a deposit, I could reduce that by half.','通常は600ドルですが、すでに内金をいただいているので、半額にできます。'],
['M','That\'s generous. I still need my director\'s approval, though. Can you hold the ballroom until Wednesday?','ありがたいです。ただ、部長の承認が要ります。水曜まで大広間を押さえておいてもらえますか。'],
['W','Certainly. I\'ll e-mail you a revised contract so that you have the figures in front of you.','かしこまりました。金額をご確認いただけるよう、改訂した契約書をメールでお送りします。']],[
['電話の目的','Why is the man calling?',['To report a change in the number of guests','To cancel a reservation','To complain about a room','To ask about a menu'],'参加者が40人から65人に増えたことを伝えている。'],
['計算','How much extra will the man\'s company pay if it uses the ballroom?',['$300','$600','$150','$65'],'通常600ドルの差額を半額にする、と言っている。'],
['申し出','What does the woman say she will send?',['A revised contract','A list of nearby hotels','A receipt for a deposit','A floor plan'],'I\'ll e-mail you a revised contract.']]);

C('届かないタイル',{M:'m1',W:'f2'},[
['M','Priya, the ceramic tiles for the Eastgate project still haven\'t been delivered. The installers are scheduled for Monday.','プリヤ、イーストゲートの現場のタイルがまだ届いていません。施工業者は月曜に来る予定です。'],
['W','I just got off the phone with the supplier. The shipment is stuck at customs because one form was missing.','いま仕入先と電話で話したところです。書類が1枚足りず、税関で止まっています。'],
['M','How long will it take to clear?','通るまでにどのくらいかかりますか。'],
['W','They\'ve resubmitted the form, but it could be a week. We might ask the installers to start with the painting instead.','書類は出し直しましたが、1週間かかるかもしれません。代わりに塗装から始めてもらうのはどうでしょう。'],
['M','They\'re a tile crew. They don\'t paint.','彼らはタイル職人です。塗装はしません。'],
['W','Right. Then I\'ll see if the Westgate site can use them on Monday. They were asking for extra hands.','そうですね。では、月曜はウエストゲートの現場で使えないか聞いてみます。人手を欲しがっていました。'],
['M','Good idea. I\'ll let the property owner know that the opening date isn\'t affected.','いいですね。開業日に影響はないと、私から物件の所有者に伝えます。']],[
['原因','What caused the delay?',['A document was not included.','A truck broke down.','An order was canceled.','A supplier went out of business.'],'one form was missing の言い換え。'],
['意図問題','Why does the man say, "They\'re a tile crew"?',['To reject a suggestion','To praise some workers','To correct a schedule','To explain a high cost'],'「塗装から始めてもらう」という提案に対し、専門外だから無理だと返している。'],
['次の行動','What will the woman most likely do next?',['Contact another work site','Order different materials','Call the property owner','Fill out a customs form'],'ウエストゲートの現場に、職人を使えるか聞く。所有者に連絡するのは男性。']]);

C('海外転勤',{W:'f1',M:'m1'},[
['W','Ken, congratulations on the transfer to Singapore. When do you leave?','ケン、シンガポール転勤おめでとう。いつ出発ですか。'],
['M','Thanks. The first week of July, if my work permit comes through in time.','ありがとう。就労許可が間に合えば、7月の第1週です。'],
['W','Who\'s taking over the Henderson account?','ヘンダーソン社の担当は誰が引き継ぐのですか。'],
['M','Officially, it hasn\'t been announced. But I\'ve been asked to spend next week going through the files with Olivia.','正式にはまだ発表されていません。でも、来週はオリビアと資料を確認するように言われています。'],
['W','She\'ll be great. By the way, do you still need someone to rent your apartment?','彼女なら大丈夫ですね。ところで、アパートを借りてくれる人はまだ探していますか。'],
['M','Actually, my cousin is moving in. What I do need is advice on shipping. You moved overseas two years ago, didn\'t you?','実は、いとこが住むことになりました。必要なのは、荷物の送り方の助言です。2年前に海外へ引っ越しましたよね。'],
['W','Yes, and I\'d use the same company again. I\'ll forward you their contact details after lunch.','ええ、また頼むなら同じ会社にします。昼食のあとで連絡先を転送しますね。']],[
['詳細','What could affect the date of the man\'s departure?',['The arrival of a work permit','The sale of an apartment','A client\'s schedule','A family event'],'if my work permit comes through in time が条件。'],
['推測','What does the man suggest about Olivia?',['She will take over one of his clients.','She will move to Singapore.','She will rent his apartment.','She was hired recently.'],'「正式には未発表。でも来週は彼女と資料を確認する」＝後任になると示している。'],
['次の行動','What will the woman give the man?',['Information about a moving company','A key to an apartment','A set of client files','Advice on applying for a visa'],'2年前に使った運送会社の連絡先を送る。']]);

C('講演の順番',{W:'f2',M:'m2'},[
['W','Paul, have you seen the final program for Thursday\'s conference? There\'s been a change.','ポール、木曜の会議の最終プログラムを見ましたか。変更がありました。'],
['M','No, I\'ve only got last week\'s version. Is my talk still in the same slot?','いいえ、先週の版しか持っていません。私の講演は同じ時間のままですか。'],
['W','Yours is, but Dr. Banerjee\'s flight gets in late, so she\'s swapping with the speaker right after lunch.','あなたはそのままです。でも、バナジー博士の飛行機の到着が遅いので、昼食直後の人と入れ替わります。'],
['M','So Dr. Banerjee will talk at one thirty? That overlaps with the meeting I have with our distributor.','では、バナジー博士は1時半ですか。販売代理店との打ち合わせと重なってしまいます。'],
['W','The session will be streamed, so you can watch it later. Could you do me a favor, though? The printed programs are already at the front desk, and someone has to put a correction slip in each one.','配信されるので、あとで見られますよ。それより、お願いがあります。印刷したプログラムがもう受付にあって、誰かが訂正の紙を1枚ずつ挟まないといけません。'],
['M','Sure. I have some time before lunch.','いいですよ。昼食の前なら時間があります。']],[
['図表参照','Look at the graphic. Who will now speak at 9:30 A.M.?',['Mei Tanaka','Dr. Banerjee','Paul Stein','Luis Ortega'],'9:30 のバナジー博士と、昼食直後（1:30）の Mei Tanaka が入れ替わる。表は変更前のもの。'],
['理由','Why will the man miss Dr. Banerjee\'s talk?',['He has another appointment.','His flight arrives late.','He will be giving a speech.','The room is already full.'],'販売代理店との打ち合わせと重なる。飛行機が遅いのは博士のほう。'],
['依頼','What does the woman ask the man to do?',['Insert notices into some programs','Set up some streaming equipment','Greet guests at the front desk','Print a new version of a schedule'],'put a correction slip in each one の言い換え。']],
['Conference Program (Draft)',[['Time','Speaker'],['9:30 A.M.','Dr. Banerjee'],['11:00 A.M.','Paul Stein'],['1:30 P.M.','Mei Tanaka'],['3:00 P.M.','Luis Ortega']]]);

/* ---------- Part 4 説明文 ---------- */
T('歯科からの電話',{M:'m2'},[
['M','Hello, Ms. Carver. This is Owen from Pike Street Dental. I\'m calling about your appointment this Thursday at two.','カーバー様、パイク通り歯科のオーウェンです。今週木曜2時のご予約の件でお電話しました。'],
['M','Dr. Hale has been asked to speak at a conference, so she won\'t be in the office that day.','ヘイル先生が学会で講演することになり、その日は不在です。'],
['M','We can offer you the same time next Tuesday, or you can see Dr. Moss this Thursday instead.','来週火曜の同じ時間か、今週木曜にモス先生の診察をお選びいただけます。'],
['M','Either way, please bring your new insurance card, since our records still show the old one.','どちらの場合も、新しい保険証をお持ちください。こちらの記録は古いもののままです。'],
['M','Our office closes early today, so if you can\'t reach us by phone, you can make the change on our website.','本日は早めに閉まりますので、電話がつながらない場合は、ウェブサイトで変更できます。']],[
['電話の目的','Why is the speaker calling?',['To reschedule an appointment','To confirm a payment','To introduce a new dentist','To request a medical record'],'担当の先生が不在になるので、別の日か別の先生を案内している。'],
['依頼','What is the listener asked to bring?',['An insurance card','A referral letter','A completed form','A parking ticket'],'please bring your new insurance card.'],
['詳細','What does the speaker say about the office?',['It will close earlier than usual today.','It has moved to a new location.','It is hiring a receptionist.','It will be open on weekends.'],'Our office closes early today.']]);

T('顧客調査の結果',{W:'f1'},[
['W','Before we finish, I\'d like to go over the results of the customer survey.','終わる前に、顧客調査の結果を確認します。'],
['W','As you can see on this chart, most of our scores improved compared with last year. There is one exception, though, and I think we all know the reason.','この表のとおり、ほとんどの点数は昨年より上がりました。ただ、例外が1つあり、理由はみんな分かっていると思います。'],
['W','Since we moved our call center in April, customers have been waiting much longer to speak with someone.','4月にコールセンターを移してから、お客様が担当者と話せるまでの時間がずっと長くなりました。'],
['W','So, starting next month, we\'ll add ten agents on weekday evenings.','そこで来月から、平日の夕方に担当者を10人増やします。'],
['W','I know some of you suggested an automated phone system. We tried that at our Denver branch, and I\'d rather not repeat the experience.','自動音声の案内を提案してくれた人もいました。デンバー支店で試しましたが、あの経験は繰り返したくありません。']],[
['図表参照','Look at the graphic. What was the score of the category that declined?',['61%','78%','85%','92%'],'下がった理由は、コールセンターの待ち時間＝Customer support。表でその行を読む。'],
['対策','What does the speaker say will happen next month?',['More staff will be available in the evening.','A call center will be moved.','Prices will be reduced.','A new survey will be sent out.'],'add ten agents on weekday evenings の言い換え。'],
['意図問題','What does the speaker mean when she says, "I\'d rather not repeat the experience"?',['An automated system did not work well.','A branch was closed too early.','A survey took too much time.','A training session was boring.'],'デンバー支店で自動音声を試して、うまくいかなかったことを示す。']],
['Customer Satisfaction',[['Category','Score'],['Product quality','92%'],['Delivery speed','85%'],['Price','78%'],['Customer support','61%']]]);

T('製紙工場の見学',{W:'f2'},[
['W','Welcome to the Norwood Paper Mill. My name is Irene, and I\'ll be your guide for the next ninety minutes.','ノーウッド製紙工場へようこそ。これから90分ご案内するアイリーンです。'],
['W','The mill opened in 1911, and for decades it made paper for newspapers. Today, nearly everything we produce is packaging for food companies.','工場は1911年に開業し、何十年も新聞用紙を作っていました。いまは、ほぼすべてが食品会社向けの包装材です。'],
['W','We\'ll begin on the second floor, where you can watch the paper being dried. Photography is allowed everywhere except in the research laboratory.','まず2階で、紙を乾かすところを見ていただきます。撮影は、研究室を除くすべての場所でできます。'],
['W','Some areas are quite loud, so please take a pair of ear protectors from the box beside me.','かなり音が大きい場所があるので、横の箱から耳当てをお取りください。'],
['W','And if you bought a combination ticket, keep it with you. It also gets you into the town museum until Sunday.','共通券をお持ちの方は、なくさないでください。日曜まで町の博物館にも入れます。']],[
['詳細','What does the mill mainly produce now?',['Food packaging','Newspaper paper','Office supplies','Art materials'],'新聞用紙は昔の話（for decades it made …）。Today の後が答え。'],
['依頼','What are the listeners asked to take?',['Ear protection','A map of the building','A name badge','A sample of paper'],'音が大きいので ear protectors を取るように言っている。'],
['詳細','What is mentioned about the combination ticket?',['It can be used at another place.','It includes a free meal.','It is available only on Sundays.','It must be returned after the tour.'],'日曜まで町の博物館にも入れる。']]);

T('請求書ソフトの広告',{M:'m1'},[
['M','Are invoices piling up on your desk? With LedgerLine, small businesses can create, send, and track invoices from a single screen.','机に請求書がたまっていませんか。LedgerLine なら、小さな会社でも請求書の作成・送付・管理が1つの画面でできます。'],
['M','Unlike other programs, LedgerLine reminds your customers automatically when a payment is late, so you don\'t have to.','ほかのソフトと違い、支払いが遅れるとお客様へ自動で督促するので、ご自分でする必要がありません。'],
['M','In fact, our users report getting paid an average of nine days sooner.','実際、利用者は平均で9日早く入金されていると報告しています。'],
['M','Worried about learning new software? Every new account comes with a free one-hour session with one of our specialists.','新しいソフトを覚えるのが心配ですか。新規のお客様には、専門の担当者による1時間の無料講習が付きます。'],
['M','And if you sign up before the end of March, the first three months are half price.','さらに3月末までに申し込むと、最初の3か月は半額です。']],[
['主題','What is being advertised?',['Billing software','An accounting course','Office furniture','A delivery service'],'請求書（invoices）を作って送るソフト。'],
['特長','According to the speaker, what makes the product different from others?',['It sends payment reminders automatically.','It can be used without the Internet.','It works in several languages.','It includes free storage.'],'Unlike other programs の直後が答え。'],
['詳細','What do all new customers receive?',['A training session','A printed manual','A free month of service','A discount on hardware'],'free one-hour session with one of our specialists。半額は3月末までの申し込みだけ。']]);

T('地域の経済ニュース',{M:'m2'},[
['M','This is Martin Cole with the local business report. After months of debate, the city council voted last night to turn the former Bexley textile factory into a covered market.','地域経済ニュース、マーティン・コールです。数か月の議論の末、市議会は昨夜、旧ベクスリー織物工場を屋内市場にすることを決めました。'],
['M','The plan calls for space for about sixty vendors, along with a small concert hall. Supporters say the market will bring visitors back to the east side.','計画では、約60の出店区画と小さな音楽ホールが入ります。賛成派は、市の東側に人が戻ると話しています。'],
['M','Some residents, however, are worried about parking, since the site has room for only eighty cars.','一方、敷地に80台しか止められないため、駐車を心配する住民もいます。'],
['M','The mayor says a shuttle bus from Central Station would solve the problem, but funding for that service has yet to be approved.','市長は、中央駅からの送迎バスで解決できると言いますが、その予算はまだ承認されていません。'],
['M','Construction is expected to begin in the fall. Coming up next, the weekend weather.','工事は秋に始まる見込みです。続いて、週末の天気です。']],[
['詳細','What was decided last night?',['A former factory will become a market.','A concert hall will be torn down.','A new train station will be built.','A tax on vendors will be raised.'],'turn the former … factory into a covered market.'],
['懸念','What are some residents concerned about?',['A lack of parking spaces','Noise from concerts','An increase in rent','Damage to a historic building'],'however の後。80台しか止められない。'],
['推測','What is indicated about the shuttle bus?',['Money for it has not been approved.','It will begin running in the fall.','It will be operated by vendors.','It already stops at the site.'],'has yet to be approved＝まだ承認されていない。']]);

T('求人広告の書き方',{W:'f1'},[
['W','Thanks for joining this webinar on writing better job advertisements. I\'m Carla Reyes, and I spent twelve years as a recruiter before starting my own consulting firm.','求人広告の書き方のオンライン講座へようこそ。カーラ・レイエスです。採用担当を12年務めたあと、コンサルティング会社を始めました。'],
['W','Let me show you two postings for the same position. The first one lists twenty-two requirements.','同じ職種の求人を2つお見せします。1つ目には、応募条件が22個並んでいます。'],
['W','How many of you meet all the requirements for the job you have now? Exactly. When companies ask for everything, good candidates don\'t apply.','いまの仕事の応募条件を、すべて満たしている方は何人いますか。そうですよね。会社が何もかも求めると、良い人材は応募しません。'],
['W','The second posting lists only five, and it received three times as many applications.','2つ目は5個だけで、応募は3倍ありました。'],
['W','In a moment, I\'ll put you in small groups, and each group will shorten a real advertisement. If you have questions along the way, please type them in the chat box.','このあと小さなグループに分かれ、各グループで実際の広告を短くしてもらいます。途中の質問は、チャット欄に書いてください。']],[
['聞き手','Who most likely are the listeners?',['People who hire staff','People who are looking for jobs','Newspaper reporters','Software developers'],'求人広告を「書く」側の人たち。応募する側ではない。'],
['意図問題','Why does the speaker say, "How many of you meet all the requirements for the job you have now"?',['To show that long lists are unrealistic','To find out who needs training','To check who is attending','To praise the listeners\' experience'],'「そうですよね」と続け、条件を並べすぎると良い人が応募しないと説明している。'],
['次の行動','What will the listeners do next?',['Revise an advertisement in groups','Watch a short video','Write to an applicant','Take a break'],'each group will shorten a real advertisement の言い換え。']]);
/* 誤答の差し替え：正解だけが長いと、読まずに（聞かずに）当たってしまうため、長さをそろえる。順番は元の誤答の並び */
const W={
'p2-01':['About twenty pages, printed in full color.','On the front desk, next to the telephone.'],
'p2-02':['At the downtown office, on the second floor.','Yes, I read it on the train this morning.'],
'p2-03':['They weigh around ten kilograms each, I think.','No, I took the bus because it was raining.'],
'p2-04':['In conference room B, across from the elevator.','It will last for about an hour tomorrow.'],
'p2-05':['Every three months, starting from January.','Yes, it has been a very useful plan.'],
'p2-06':['It was a great sale at the department store.','He reports directly to Ms. Hall.'],
'p2-07':['Yes, I would like that very much.','We met at a conference last year.'],
'p2-08':['A new color printer for the office.','They are listed in alphabetical order.'],
'p2-09':['A cup of coffee and a sandwich, please.','The second door on the left.'],
'p2-10':['A table for four near the window, please.','He moved to Kyoto last spring.'],
'p2-11':['Because she was late for the reception.','It was received yesterday afternoon.'],
'p2-12':['There are five projects in total this year.','He works in room 5 on Mondays.'],
'p2-13':['No, I\'m not tired at all this evening.','It was June 5, 1998, I believe.'],
'p2-14':['They stayed for three nights last month.','Yes, there is one at the airport.'],
'p2-15':['The next train departs from platform six.','That sounds fair to both of us.'],
'p2-16':['It might rain later this afternoon.','He left on the early flight to Osaka.'],
'p2-17':['It is very close to the central station.','Take two tablets a day after meals.'],
'p2-18':['The bag has a handle on both sides.','Yes, she wants one for her office.'],
'p2-19':['I opened an account there two years ago.','It closes at three on weekdays, doesn\'t it?'],
'p2-20':['Yes, we should be very careful.','I took it from the drawer in your desk.'],
'p2-22':['Please send it by express mail next time.','It goes to the second warehouse on the right.'],
'p2-23':['It is about two meters long and one meter wide.','It took me a while to find the photograph.'],
'p2-25':['A telephone extension on the third floor.','It needs a new battery, doesn\'t it?'],
'p2-26':['You can find it under a plastic cover.','The night shift starts at ten o\'clock.'],
'p2-27':['There is a candle on the third shelf.','She thinks so, too, but I don\'t know why.'],
'p2-28':['It starts at seven thirty in the evening.','You are welcome to take one of these.'],
'p2-29':['You can put it on top of the bookshelf over there.','It is a very comfortable chair for conferences.'],
'p2-30':['The train schedule has changed again.','I talked to him about an hour ago.'],
'p2-31':['Yes, the dinner was absolutely delicious.','She won the award for best design.'],
'p2-32':['There is one at every entrance.','It was quite a secure position, I think.'],
'p2-34':['It is paid as an hourly wage.','He was trained in Nagoya for a year.'],
'p2-35':['She wears contact lenses at work.','I would like an extra large one, please.'],
'p2-37':['It is already a quarter past nine.','He is an important figure in the industry.'],
'p2-39':['It is very close to the city park.','A lot of people came this morning.'],
'p2-40':['We ordered some office supplies again.','I usually do it before lunch.'],
'p2-41':['He moved to a larger apartment in May.','There were a dozen boxes in total.'],
'p2-42':['I prefer tea to coffee in the morning.','They cost two dollars each.'],
'p2-43':['It was too expensive for our team.','A log cabin near the lake.'],
'p2-45':['He chairs the committee on safety standards.','Yes, last week\'s seminar was quite informative.'],
'p2-46':['It lasted for three days last year.','Yes, she is a very fast driver.'],
'p2-48':['No, they only sell at a fixed price.','The land next door is for sale.'],
'p2-50':['Two copies of the front door key.','He was employed here until last year.'],
'p1-04':['A man is climbing a ladder to the roof.','A worker is painting the side of a wall.','A ladder is lying on the ground.'],
'p1-08':['Some potted plants are being watered in a garden.','A window has been left open to let in fresh air.','Some flowers are being put in a vase.'],
'p6-02':['The rotating format will be reviewed again by the committee at the end of the fiscal year.','Several properties were removed from the portfolio during the last cycle.','Inspection costs are allocated to individual property budgets.'],
'p6-07':['The reception desk in the west lobby opens at 8:30 every morning.','The stairs were repainted earlier this year.','Tenants may now pay their rent online.'],
'p6-11':['The chairs in this collection are available in four colors and two different sizes this season.','Our showroom in the city center will be closed for renovation until the end of August.','Your payment has not yet been received by our accounting department.'],
'p6-15':['Kestrel Foods was founded in 1988 by two farmers from Gunma.','Frozen vegetables are easy to store.','The Gunma plant will be closed next year.'],
'p6-19':['The main office will be closed on July 4 in observance of the national holiday.','Supervisors for the new teams will be chosen by the end of June.','The cafeteria has introduced a new menu.'],
'p7-01':['The rate listed for the ground floor','The rate listed for floors two to five','A rate that will be decided in September'],
'p7-02':['The lease term is longer than the owner allows.','The seventh floor is not available until September.','The marketing materials have not been updated.'],
'p7-13':['It was developed by a team at Harlow Logistics.','It is used only in the Osaka office.','It will be replaced with a new one in November.'],
'p7-21':['To complain about noise from a renovation','To cancel a client visit','To request more boxes'],
'p7-22':['Reserve Room 604 for two consecutive days','Return to the third floor for the meeting','Move the visit to Stage 1'],
'p7s-01':['The banners should be made much smaller.','The print shop is located near the event hall.','The event should be shortened by an hour.'],
'p7s-02':['They contain several printing errors.','They will not be ready until noon.','Amir is going to bring them.'],
'p7s-08':['Fuel prices have risen sharply in recent years.','The city has banned delivery vans.','Customers asked for faster service.'],
'p7s-09':['The cost of training drivers to ride bicycles','A complaint from local residents','The weight limit of a cargo bicycle'],
'p7s-11':['To announce the opening of a new branch library','To ask for donations for a children\'s garden','To introduce a new system for charging late fees'],
'p7s-17':['The client rejected the first lobby design.','A staff member will be on leave next week.','The budget for the project has been reduced.'],
'p7s-27':['How students can apply for a summer design program','Why imported glass is less expensive','The opening of a glass factory overseas'],
'p7s-29':['It is no longer offered to young designers.','It takes place in a city other than Harbor City.','Participants must pay a fee to use the furnaces.'],
'p7s-30':['She plans to retire in the near future.','She already has enough customers abroad.','She believes the price was too low.'],
'p3-10':['An advertising campaign for a store','The opening of a new store','The results of a holiday sale'],
'p3-34':['To cancel a reservation for a dinner','To complain about the size of a room','To ask about the items on a menu'],
'p3-41':['She will move to Singapore with him.','She will rent his apartment in July.','She was hired only a few weeks ago.'],
'p4-03':['The phone number of the clinic','The opening hours of the clinic','The name of the clinic\'s owner'],
'p4-27':['It has moved to a new location nearby.','It is hiring a new receptionist.','It will be open on weekends from now on.'],
'p4-29':['A call center will be moved to a new city.','Prices of some products will be reduced.','A new survey will be sent out.'],
'p4-30':['A branch office was closed too early.','A customer survey took too much time.','A training session was not useful.'],
'p4-42':['Watch a short video about interviews','Write a letter to an applicant','Take a short break']
};
const BYID=new Map(D.items.map(x=>[x.id,x]));for(const[k,w]of Object.entries(W)){const x=BYID.get(k);let i=0;x.opts=x.opts.map((o,j)=>j===x.answer?o:w[i++])}
})();

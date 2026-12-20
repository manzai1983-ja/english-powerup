const fs=require('fs');
const rows=fs.readFileSync('gm3.txt','utf8').split('\n').map(l=>l.split('\t'));
const items=[];let lastNo=null;
for(const r of rows){const pg=+r[0];if(pg>=25)continue;let en=(r[1]||'').trim(),ja=(r[2]||'').trim();
 if(!en||/文法問題集/.test(en))continue;
 let no=null,rel='';const m=en.match(/^(\d{1,4})\s+(.*)$/);
 if(m){no=+m[1];en=m[2];lastNo=no;}else{const mm=en.match(/^(≒|←→|=)\s*(.*)$/);if(mm){rel=mm[1];en=mm[2];}no=lastNo;}
 let note='';const k=ja.indexOf('※');if(k>=0){note=ja.slice(k+1).trim();ja=ja.slice(0,k).trim();}
 const ek=en.indexOf('※');if(ek>=0){note=(en.slice(ek+1).trim()+' '+note).trim();en=en.slice(0,ek).trim();}
 if(!ja&&/^\(/.test(en)){}
 items.push({no,en,ja,note,rel});}
// dedupe identical
const seen={};const out=[];for(const it of items){const key=it.no+'|'+it.en+'|'+it.ja;if(seen[key])continue;seen[key]=1;out.push(it);}
// ---- 手直し（2026-11-16 ユーザー指摘） ----
function fix(no,en,f){const it=out.find(i=>i.no===no&&i.en===en);if(!it)throw new Error('fix not found '+no+' '+en);f(it);}
// No.22: メモの each other は誤り。問題文は any other ＋単数名詞
fix(22,'each other',it=>{it.en='any other ＋単数名詞';it.ja='他のどの（～よりも）';it.note='比較級＋than any other＋単数名詞で「他のどの～よりも」＝最上級の意味。each other（お互い）は代名詞なので名詞の前に置けない';});
// No.93: coincide / proceed / agree with は No.92（negotiate with）の with 仲間。No.93 の文には無い
['coincide with A','proceed with A','agree with A'].forEach(e=>fix(93,e,it=>{it.no=92;}));
out.push({no:93,en:'adopt',ja:'（計画・方針など）を採用する',note:'',rel:''});
out.push({no:93,en:'unless S V',ja:'SがVしない限り',note:'',rel:''});
// No.24: verify の意味を追加
out.splice(out.findIndex(i=>i.no===24),0,{no:24,en:'verify that S V',ja:'SがVであることを確認する（裏付ける）',note:'verify＝（調べて）正しいと確かめる・立証する',rel:''});
// ---- 手直し（2026-11-22 ユーザー指摘・誤字脱字チェック） ----
out.forEach(i=>{i.k0=i.no+'|'+i.en+'|'+i.ja;});   // 元のキー（記録の引き継ぎ用）
function add(no,en,ja,note){out.push({no,en,ja,note:note||'',rel:''});}
function del(no,en){const k=out.findIndex(i=>i.no===no&&i.en===en);if(k<0)throw new Error('del not found '+no+' '+en);out.splice(k,1);}
function setJa(no,en,ja){fix(no,en,it=>{it.ja=ja;});}
function setEn(no,en,en2,ja){fix(no,en,it=>{it.en=en2;if(ja)it.ja=ja;});}
// ユーザー指定
add(12,'course option','履修科目');
add(14,'demand for A','Aの需要');
setEn(16,'improvement toward A','toward the end of the year','年末に向けて');
add(20,'be expected to V','Vすると期待される');
setEn(25,'profitability','reach profitability','黒字化する');
setEn(32,'be leaV-ing','be leaving A','Aを去る予定である');fix(32,'be leaving A',it=>{it.note='現在進行形で近い未来の予定を表す';});
add(51,'every word and phrase','一語一句');
fix(70,'whoever',it=>{it.note='whoever ＝ anyone who（is は要らない）。この文の Anyone interested in ～ は Anyone (who is) interested の who is が省略された形';});
add(70,'anyone interested in A','Aに興味がある人は誰でも','Anyone (who is) interested の who is が省略された形');
fix(75,'conclude',it=>{it.no=349;it.en='conclude that S V';it.ja='SがVだと結論づける';it.note='conclude には「締めくくる」の意味もある';});
add(77,'strategic partnership agreement','戦略的提携契約');
add(89,'challenge','課題');
add(98,'previous engagement','先約');
setEn(101,'deliberation','have been in deliberations','討議を続ける');
add(102,'for years to come','今後何年も');
add(104,'engage in discussions','議論する');
add(106,'for decades','何十年間も');
add(110,'consumer electronics','家電');
add(117,'restoration work','修復工事');
setJa(145,'compliment A for V-ing','VしたことでAを称賛する');
setJa(150,'financial aid','奨学金');
fix(164,'since then',it=>{it.no=261;it.en='since（＝since then）';it.note='副詞の since。has since been expanded＝その後拡張された';});
setEn(174,'Institute School','Independent School','私立学校');
setEn(252,'be not always','not always');
add(275,'as much as','〜と同じくらい、〜の限りでは、〜ではあるけれど','この問題の選択肢');
add(275,'in the event of A','万が一Aが起きたら','この問題の選択肢');
add(292,'application','申請書');
del(342,'cause delays in the delivery');
add(347,'be publicized','宣伝される');
add(351,'instructions','手順');
// 誤字脱字・明らかな誤り
setJa(10,'managed to V','なんとかVする、思いがけずVする');
setJa(13,'reliable','信頼できる');
setJa(107,'state','州');
setJa(113,'A be drawn to B','AはBに引きつけられる');
setJa(114,'strengthen','～を強化する');
fix(121,'obtain a loan to A of B from C',it=>{it.ja='CからAへのBの貸し出しを取り付ける';});
setJa(121,'be instrumental in V-ing','Vするのに貢献する');
setEn(132,'interact with','interact with A','Aと交流する');
setEn(133,"break people's dependance on A","break people's dependence on A");
setEn(82,'have A with them at all time','have A with them at all times');
setEn(100,'for five consequtive years','for five consecutive years');
setEn(183,'inquire','inquiry','問い合わせ');
setJa(183,'warranty form','保証書');
setEn(183,'email address provided A','e-mail address provided on A');
setJa(212,'sign up A for B','AをBに申し込ませる（登録する）');
setJa(213,'have A done','Aを～してもらう');
setJa(213,'have A do','Aに～してもらう（させる）');
setJa(254,'valued at A','Aと評価された');
setEn(277,'manage relationship','manage the relationships between A and B','AとBの関係を取り持つ');
fix(302,'accept old equipments',it=>{it.en='accept old equipment';it.note='equipment は不可算名詞なので s は付かない';});
setEn(304,'with the exception','with the exception of A','Aを除いて');
setEn(307,'so as','so as to V','Vするように（目的）');
setEn(312,'room divider','room divider','間仕切り');
setJa(349,'relocate the business','事業所を移転する');
setEn(358,'whether submitted electrically or by mail','whether submitted electronically or by mail');
setEn(360,'process with A','proceed with A','Aを進める');
setEn(369,'pass registration','pass legislation');
setEn(372,'for most indivisuals','for most individuals');
setJa(373,'conceal','～を隠す');
setJa(375,'prevent A from V-ing','AがVするのを防ぐ');
setEn(385,'toward A to B','forward A to B','AをBに転送する');
fix(421,'with care',it=>{it.ja='注意して（＝carefully）';});
setEn(421,'scrap','scrape','こすること、擦り傷');
setJa(422,'take on X','（戦略など）を取り入れる');
setJa(424,'was supposed to V','Vするはずだった');
setJa(424,'be supposed to V','Vすることになっている');
setEn(456,'later for','later','のちに');
setEn(458,'withstanding','withstand','～に耐える');
setJa(460,'brightly','明るく');
setEn(465,'manufacturers specifications',"manufacturer's specifications");
setEn(480,'assume A that S V','assure A that S V','AにSがVすると保証する');
setEn(484,'place emphasis A','place emphasis on A');
setJa(488,'excessive request','過度な要求');
fix(513,'firmly',it=>{it.note='副詞。↓と連動';});
setEn(513,'so not <形容詞> as to V','not so <副詞> as to V','Vするほど<副詞>ではなく');
setEn(513,'so <形容詞> as to V','so <副詞> as to V','Vするほど<副詞>に');
setEn(515,'planing','planning');
setEn(523,'meet a low','meet local laws','地域の法律を満たす');
setJa(567,'only A','Aだけ');
setEn(583,'undergo a training','undergo training');
setJa(589,'hold A accountable','Aに責任を負わせる');
setJa(597,'notably','特に、著しく');
setJa(603,'would V','Vしたものだ');
fix(641,'each of the <複数名詞>',it=>{it.ja='それぞれの<複数名詞>';it.note='単数扱い';});
setJa(647,'promote A to B','AをBに昇進させる');
setJa(661,'make advances','進歩する');
setJa(663,'adjacent','隣接した');
setJa(695,'practically every morning','ほぼ毎朝');
setEn(706,'provide A of B','provide A for B');
setEn(708,'apploximately <数詞(five to seven)>','approximately <数詞(five to seven)>');
setJa(743,'ventilate','～を換気する');
setEn(744,'absent is anticipated','a brief absence is anticipated','短い不在が見込まれる');
setJa(754,'underestimate','過小評価する');
fix(770,'relocate',it=>{it.note='自動詞・他動詞の両方';});
setJa(799,'fast','速く');
setEn(852,'company owned','company-owned');
setEn(877,'stronger customer','stronger customer demand','高まる顧客需要');
setEn(879,'consequent','consequently','その結果');
del(899,'medal wear');   // Medalwear は店名
setJa(899,'astound','～を愕然とさせる');
setJa(903,'secretary','書記、秘書');
setEn(904,'must be filed in','must be filled in','記入されなければならない');
setEn(917,'hardly create new job','hardly create new jobs');
setEn(917,'create few new job','create few new jobs');
setEn(919,'happier V-ing A than V-ing B','be happier V-ing A than V-ing B','BするよりAするほうがよい');
setEn(920,'demanding on A','depending on A','Aによって');
setJa(939,'likely','有望な、見込みのある');
setJa(956,'stock is limited','在庫に限りがある');
setJa(971,'declare A B','AをBだと宣言する');
setJa(980,'Whether A or B','AであろうとBであろうと');
setEn(996,'work very closely A','work very closely with A');
setJa(1004,'universal','普遍的な');
setJa(1017,'contention','議論、主張');
setEn(1039,'study','practices','慣行、慣習');
// ---- 手直し（2026-11-29 ユーザー指定） ----
setJa(181,'obtain loans','融資を受ける');
add(182,'noticeable','目に見えて');
setJa(191,'near A','Aの近くに');
add(197,'in determining A','Aを決めるにあたり');
add(200,'have an opening for A','Aを募集する');
setEn(213,'have A done','have A V-ed');
setEn(213,'have A do','have A V');
del(224,'Largely');   // 例文224に無い。No.39（largely 主に）で出題済み
add(257,'research findings','研究結果');
add(258,'accommodate international flights','国際線を受け入れる');
setEn(273,'meet','meet the requirements','要件を満たす');
setEn(273,'eligibility requirement','eligibility requirements','必要資格の要件');
add(278,'thorough examination','徹底的な検討');
setEn(282,'by ○ %','by A %');
setJa(285,'seasonal','四季限定の、旬の');
setJa(300,'upon','～した途端に、～の上に、～に際して、～次第で、迫って');
setJa(305,'exclusive','高級な、会員制の');
del(313,'add a touch of');
add(314,'enclosed','同封の');
add(320,'driveway','私道');
setJa(332,'such as ours','当社のような');
add(339,'undergo','～を受ける');
setEn(342,'cause a delay','cause delays');
fix(345,'reliably',it=>{it.no=344;});
add(348,'considered','見なされる');
add(349,'existing','既存の');
add(349,'renovating the facility','施設を改装する');
setJa(351,'step-by-step','段階的に');
setJa(352,'only weeks away','あと残り数週間しかない');
add(357,'inner city','都心部');
setJa(358,'subscription','購読');
add(413,'intensive','集中した');
add(414,'on the day of A','Aの当日');
setEn(461,'be influencing in A','be influencing A');
add(484,'Compared with A, <比較級>','Aに比べてより<比較級>だ');
setEn(422,'take on X','take on A');
add(428,'retailer','店舗');
add(444,'A was expected','Aが予想される');
setEn(519,'than anticipated','Far more A than anticipated','予想をはるかに超える数のA');
add(525,'online','オンラインで');
setEn(454,'affix to a box','affix A to B','AをBに貼り付ける');
setEn(463,'ever since','ever since the day S V','SがVして以来ずっと');
setJa(464,'more','追加のもの');
fix(472,'exemplify',it=>{it.ja='例証する、体現する';it.k0='';});  // 例証する は同じキーで引き継ぎ、体現する は新規
setJa(477,'research','研究');
setJa(481,'growth initiative','成長戦略');
// ---- 手直し（2026-12-05 ユーザー指定） ----
add(492,'forcing A to V','AはVせざるを得ない');
add(518,'ensure quality','品質を確保する');
add(531,'take a course','講座を受ける');
add(533,'conference organizers','会議の主催者');
setJa(534,'keep A informed about B','AにBを周知徹底する');
fix(543,'email address you have provided',it=>{it.no=544;});
del(547,'conscientious');
setJa(549,'halt','停止する');
setEn(566,'by oneself',"on one's own",'独力で');
out.push({no:566,en:'by oneself',ja:'独力で',note:'',rel:'='});
fix(570,'nation',it=>{it.no=569;});
fix(570,'nationality',it=>{it.no=569;});
setJa(583,'undergo training','研修を受ける');
setJa(584,'deliver','（報告、演説など）を行う');
add(602,'on hand','待機する');
add(627,'consistent','一貫した');
add(627,'the very end','最後の最後');
setJa(639,'for the summer','夏の間');
// ---- 手直し（2026-12-20 ユーザー指定） ----
add(642,'deliberately','意図的に');   // ユーザー表記は No.6（例文642に deliberately）
add(651,'apply a cream','クリームを塗る');
del(655,'miniature');
add(655,'traveling exhibit','巡回展');
setEn(663,'adjacent','adjacent to A','Aに隣接した');
setJa(681,'be sure to V','必ずVする');   // ユーザー表記は No.682（例文681に be sure to）
fix(684,'nevertheless',it=>{it.no=683;});
fix(691,'high degree',it=>{it.no=692;it.en='high degree of A';it.ja='高度なA';});
fix(739,'throughout',it=>{it.ja='～のいたる所に、（期間・場所の）全体に';it.k0='';});   // ユーザー表記は No.694（例文694に throughout は無く、739にある）
add(705,'be known for V-ing','Vすることで知られている');
add(739,'observe the sign','表示を守る');
add(753,'additional charge','追加料金');
out.forEach(i=>{i.note=i.note.replace(/不加算/g,'不可算').replace(/加算/g,'可算');});   // 加算→可算 の誤字
// 2つ以上の意味は別の問題に分ける（括弧の中の「、」では切らない）
function splitJa(ja){const ps=[];let d=0,b='';for(const c of ja){if('（(<＜['.includes(c))d++;if('）)>＞]'.includes(c))d--;if(d===0&&(c==='、'||c==='，')){ps.push(b);b='';}else b+=c;}ps.push(b);return ps.map(s=>s.trim()).filter(Boolean);}
const whole=out.map(i=>Object.assign({},i));whole.sort((a,b)=>a.no-b.no);
const split=[];for(const it of out){const ps=splitJa(it.ja);if(ps.length<2){split.push(it);continue;}ps.forEach((p,k)=>split.push(Object.assign({},it,{ja:p,sib:(k+1)+'/'+ps.length})));}
const before=out.length;out.length=0;split.forEach(i=>out.push(i));console.log('split',before,'->',out.length);
out.sort((a,b)=>a.no-b.no);
const knock={};fs.readFileSync('knock.txt','utf8').trim().split('\n').forEach(l=>{const i=l.indexOf('|');knock[+l.slice(0,i)]=l.slice(i+1).trim();});
const miss=out.filter(it=>!knock[it.no]).map(it=>it.no);
console.log('items',out.length,'missingEx',miss.length,miss.slice(0,20));
console.log(out.filter(it=>!it.ja).map(it=>it.no+' '+it.en));
const usedNos=new Set(out.map(i=>i.no));const kn={};usedNos.forEach(n=>{if(knock[n])kn[n]=knock[n];});
const jaAll={};fs.readFileSync('ja.txt','utf8').trim().split(/\r?\n/).forEach(l=>{const i=l.indexOf('|');jaAll[+l.slice(0,i)]=l.slice(i+1).trim();});
const kj={};Object.keys(kn).forEach(n=>{if(jaAll[n])kj[n]=jaAll[n];else console.log('no ja',n);});
fs.writeFileSync('gdata.json',JSON.stringify({items:out.map(i=>{const k=i.no+'|'+i.en+'|'+i.ja;return [i.no,i.en,i.ja,i.note,i.rel,(i.k0&&i.k0!==k)?i.k0:'',i.sib||''];}),knock:kn,knockJa:kj}));
const src=fs.readFileSync('grammar.src.html','utf8');if(src.indexOf('/*DATA*/null')<0)throw new Error('no DATA slot');
fs.writeFileSync('../../grammar.html',src.replace('/*DATA*/null',()=>fs.readFileSync('gdata.json','utf8')));console.log('wrote grammar.html');
if(fs.existsSync('answers.src.html')){fs.writeFileSync('../../grammar-answers.html',fs.readFileSync('answers.src.html','utf8').replace('/*DATA*/null',()=>fs.readFileSync('gdata.json','utf8')));console.log('wrote grammar-answers.html');}
console.log('bytes',fs.statSync('gdata.json').size);
// ---- 前置詞ドリル（prep.html）：前置詞の入った語句（2語以上）を、前置詞だけ空欄にして出す ----
const PREPS=new Set('about above across after against along among around at before behind below beneath beside besides between beyond by despite down during except for from in inside into like near of off on onto opposite out outside over since through throughout to toward towards under underneath until up upon with within without'.split(' '));
const PH2=/^(a|b|c|s|v|x|o|sv|one's|oneself|v-ing|v原形)$/i;
function prepItems(){
  const res=[];
  for(const it of whole){
    if(!it.ja||(it.no===261&&/^since（/.test(it.en)))continue;
    const parts=it.en.split(/(\s+|[（）()＝=,、\[\]\/]|<[^>]*>)/).filter(p=>p!==''&&p!==undefined);
    const words=parts.map((p,i)=>({p,i})).filter(o=>/^[A-Za-z][A-Za-z'’-]*$/.test(o.p));
    if(words.length<2)continue;
    const blanks=[];
    words.forEach((o,k)=>{const w=o.p.toLowerCase();if(!PREPS.has(w))return;
      if(w==='to'){const nx=(words[k+1]||{}).p||'';const pv=((words[k-1]||{}).p||'').toLowerCase();if(/^(ensure|blame|delay|come|retire|handle|be)$/i.test(nx)||(!nx&&pv==='likely')||pv==='only')return;if(/^(V|do|V原形)$/.test(nx)||/^V原形/.test(nx))return;const raw=parts.slice(o.i+1).join('').trim();if(/^V(?![-a-z])/.test(raw))return;}
      blanks.push(o.i);});
    if(!blanks.length)continue;
    // 例文の中の同じ前置詞を探して空欄にする（語句の他の語のすぐ近くのもの）
    const ex=(knock[it.no]||'').replace(/\[|\]/g,'');const toks=[];let m;const re=/[A-Za-z]+(?:['’][a-z]+)?/g;while((m=re.exec(ex)))toks.push({w:m[0],s:m.index,e:m.index+m[0].length});
    const content=words.filter(o=>!PREPS.has(o.p.toLowerCase())&&!PH2.test(o.p)&&o.p.length>=3).map(o=>o.p.toLowerCase().replace(/[^a-z]/g,'')).map(w=>w.length>5?w.slice(0,w.length-2):w.slice(0,4));
    const anchors=toks.map((t,i)=>content.some(c=>t.w.toLowerCase().startsWith(c))?i:-1).filter(i=>i>=0);
    const used=new Set();const exBl=[];let last=-1;
    blanks.forEach((pi,k)=>{const w=parts[pi].toLowerCase();
      const occ=toks.map((t,i)=>t.w.toLowerCase()===w?i:-1).filter(i=>i>=0&&!used.has(i));
      let pick=-1;
      if(anchors.length){let bd=99;occ.forEach(i=>{const d=Math.min(Math.min(...anchors.map(a=>Math.abs(a-i)))+(i<last?3:0),last>=0&&i>last?i-last:99);if(d<bd&&d<=6){bd=d;pick=i;}});}
      else if(occ.length===1)pick=occ[0];
      if(pick>=0){used.add(pick);last=pick;exBl.push([toks[pick].s,toks[pick].e,k]);}});
    exBl.sort((a,b)=>b[0]-a[0]);let exs=ex;exBl.forEach(([s,e,k])=>{exs=exs.slice(0,s)+'{{'+k+'|'+exs.slice(s,e)+'}}'+exs.slice(e);});
    res.push([it.no,parts,blanks,it.ja,it.note,exs,it.rel||'']);
  }
  return res;
}
const pdata0=prepItems();
console.log('prep items',pdata0.length,'with ex blank',pdata0.filter(r=>/\{\{/.test(r[5])).length);
// ---- 例文の前置詞すべて（2026-11-29）：意味ドリルの例文に出てくる前置詞を全部空欄にして、例文ごとに1問 ----
// 前置詞と同じ形でも前置詞でないもの（不定詞の to、接続詞の before/after/since/until、句動詞の out/up/down/off など）は外す
const SPREPS=new Set([...PREPS,'per','via','regarding','concerning','excluding','including','amid','following']);
// to のあとが動詞の原形なら不定詞
const TO_VERB=new Set('accept accommodate acquaint add address advance allow alleviate announce appeal appear appoint arrange arrive ask assess assign assist attend attract avoid be become better blame book break bring build cancel carry cause chair collect come comment commute complete connect consider contact continue create cut decide deliver demonstrate design develop discuss distribute do drive e-mail ease eat educate encourage enhance ensure enter establish evoke exceed expand extend fall fill find fix gain get give handle have help hire identify include increase inform interview join keep launch learn lease limit look maintain make meet minimize move observe offer open park participate pass pay perform post prefer present produce provide publish purchase pursue rank reach read rebuild receive reduce refrain register rely remain remedy remove renew renovate report resign resolve restock restore restrict resume retire retrieve return run save secure sell send share sign speak specify spread stay step submit supplement survive take undergo undertake update use visit wear work function ventilate more damage'.split(' '));
// 個別に外す位置（問題番号:例文を空白で区切った何語目）：副詞・句動詞・接続詞の用法
const SEXCL=new Set(('9:8 11:3 11:17 40:17 54:11 71:7 80:3 108:8 118:3 118:19 157:19 167:12 186:13 196:10 199:12 212:6 212:7 237:5 251:11 261:10 263:3 298:7 304:14 358:3 358:10 363:1 386:7 403:3 415:15 436:16 464:5 465:5 '+
  '519:10 521:10 528:18 535:5 535:14 540:13 543:6 561:10 584:6 642:13 651:11 668:10 674:9 685:13 690:0 730:0 756:0 763:9 812:11 817:6 903:11 915:0 918:11 939:16 1047:19').split(' '));
function sentPrepItems(){
  const res=[];let nb=0;const cnt={};
  const nos=[...new Set(whole.filter(it=>it.ja).map(it=>it.no))].sort((a,b)=>a-b);
  for(const no of nos){
    const ex=(knock[no]||'').replace(/\[|\]/g,'');if(!ex)continue;
    const ws=ex.split(/(\s+)/);let wi=-1,k=0;
    const out=ws.map(seg=>{
      if(/^\s*$/.test(seg))return seg;
      wi++;const m=seg.match(/^([^A-Za-z]*)([A-Za-z]+)([^A-Za-z]*)$/);if(!m)return seg;
      const w=m[2].toLowerCase();if(!SPREPS.has(w)||SEXCL.has(no+':'+wi))return seg;
      if(w==='to'){
        const nx=(ws.filter(s=>!/^\s*$/.test(s))[wi+1]||'').replace(/[^A-Za-z-]/g,'').toLowerCase();
        const pv=(ws.filter(s=>!/^\s*$/.test(s))[wi-1]||'').replace(/[^A-Za-z]/g,'').toLowerCase();
        if(TO_VERB.has(nx)&&!(nx==='work'&&/^(get|report)$/.test(pv)))return seg;
      }
      cnt[w]=(cnt[w]||0)+1;
      return m[1]+'{{'+(k++)+'|'+m[2]+'}}'+m[3];
    });
    if(!k)continue;nb+=k;
    res.push([no,[],Array.from({length:k},(_,i)=>i),'','',out.join(''),'','s']);
  }
  console.log('sentence prep items',res.length,'blanks',nb);
  console.log(Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]).map(w=>w+' '+cnt[w]).join(', '));
  return res;
}
const pdata=pdata0.concat(sentPrepItems()).map((r,i)=>[r,i]).sort((a,b)=>a[0][0]-b[0][0]||a[1]-b[1]).map(x=>x[0]);
fs.writeFileSync('pdata.json',JSON.stringify({items:pdata,knockJa:kj}));
if(fs.existsSync('prep.src.html')){const ps=fs.readFileSync('prep.src.html','utf8');fs.writeFileSync('../../prep.html',ps.replace('/*DATA*/null',()=>fs.readFileSync('pdata.json','utf8')));console.log('wrote prep.html');}

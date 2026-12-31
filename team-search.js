// סרגל חיפוש אחד לדף הצוות, לדף של חני ולדף הקיצורים (חן, 31.12.26: "סרגל שמוצא הכל, לא רק קיצורים").
// כרטיסים, תרשים הזרימה וקיצורים נקראים ישר מהדפים, כך שכל תוספת נכנסת לבד. עמודי אתר ומוצרים: PAGES למטה (רק קישורים ציבוריים).
(function(){
  var W='https://www.talkwithkids.co.il/',G='https://hen-kalimian.github.io/';
  var PAGES=[
    ['דף החוברות להורדה (פרטים, התחייבות וחתימה)',G+'workbook-embed/bekalut/','חוברת חוברות חוברות עבודה להדפסה הורדה להוריד צבע צבעוני שחור לבן אותיות בקלות מספרים בקלות מודעות פונולוגית ושפה חתימה התחייבות pdf'],
    ['דף נחיתה: הכשרה',W+'teach','הכשרה תוכנית נשות חינוך וטיפול גננות מורות'],
    ['דף מכירה: הכשרה',W+'sale1','הכשרה מחיר תשלום רכישה 14790 14,790'],
    ['הדרכה חינמית: הכשרה',W+'teachtutorial','הכשרה וובינר הקלטה הרצאה'],
    ['סילבוס: הכשרה',W+'syllabus','הכשרה תוכן התוכנית שיעורים נושאים'],
    ['טופס התאמה: הכשרה',W+'form1','הכשרה שאלון בדיקת התאמה'],
    ['שיחת ייעוץ: הכשרה',W+'call1','הכשרה פגישה טלפון השארת פרטים'],
    ['שאלון: איזו אשת חינוך את',W+'ask','הכשרה אפיון'],
    ['קיצורי ההכשרה',G+'talkwithkids-training-links/','הכשרה קישורים משתתפות'],
    ["דף נחיתה: הכנה לכיתה א'",W+'course','הכנה תוכנית קורס אותיות קריאה'],
    ["דף מכירה: הכנה לכיתה א'",W+'sale','הכנה מחיר תשלום רכישה 5790 5,790'],
    ["הדרכה חינמית: הכנה לכיתה א'",W+'free-tutorial','הכנה הורים וובינר הקלטה הרצאה'],
    ["סילבוס: הכנה לכיתה א'",W+'coursesyllabus','הכנה תוכן התוכנית שיעורים נושאים'],
    ["טופס התאמה: הכנה לכיתה א'",W+'form','הכנה שאלון בדיקת התאמה'],
    ["שיחת ייעוץ: הכנה לכיתה א'",W+'call','הכנה פגישה טלפון השארת פרטים'],
    ["קיצורי ההכנה לכיתה א'",G+'talkwithkids-prep-links/','הכנה קישורים הורים'],
    ["מבדק חינם לפני כיתה א'",W+'freetest','מבדק בדיקה מוכנות הכנה משחקים חינמי'],
    ['משחקים לדוגמה',W+'letters1','משחק משחקים ניסיון טעימה הכנה'],
    ['החנות והקורסים',W+'myshop','חנות מוצרים ערכות ערכה קנייה רכישה מחירים'],
    ['אותיות בקלות',W+'letters','תוכנית קורס לימוד אותיות'],
    ['קוראים בקלות',W+'read','תוכנית קורס לימוד קריאה ניקוד'],
    ['מספרים בקלות',W+'numbers','תוכנית קורס חשבון ספרות'],
    ['מדברים בקלות: תוכנית לפעוטות',W+'toddler','פעוטות פעוט שפה דיבור'],
    ["הכנה חברתית ורגשית לכיתה א'",W+'emotional','קורס רגשי חברתי ביטחון עצמי הורים'],
    ['הספר: האותיות הסודיות של גיא',W+'book','ספר גיא מתנה ילדים'],
    ['הספר כמתנת ועד הורים',W+'vaad','ספר ועד גן מתנה סיום כמות'],
    ['ערכת הקריאה הראשונה שלי',W+'product-page/reading-pyramids','ערכה פירמידות דפי קריאה ספרונים קוראים בקלות מוצר'],
    ['המיפוי הדיגיטלי',W+'mapping-tool','מיפוי כלי אבחון מבדק נשות חינוך וטיפול'],
    ['מועדון האימהות',W+'mom','מועדון אמהות מנוי הרצאות'],
    ['פורטל מועדון האימהות',W+'mom-club','מועדון אמהות כניסה תכנים הקלטות'],
    ['כניסה למשחקים ולאפליקציה: הכנה',W+'welcome','אפליקציה התחברות כניסה משתמש סיסמה הורים'],
    ['כניסה למשחקים ולאפליקציה: הכשרה',W+'welcome1','אפליקציה התחברות כניסה משתמש סיסמה משתתפות'],
    ['איך נכנסים לתוכנית',W+'how','כניסה התחברות סיסמה עזרה הסבר לקוחה לא מצליחה להיכנס'],
    ['סדנאות לאנשי חינוך וטיפול',W+'sadna','סדנה סדנת אוטיזם תתח טאצאט סיפורים חברתיים טייני טפ'],
    ['הרצאה לגננות',W+'הרצאה-לגננות','הרצאות גננת גן'],
    ['אבחון וטיפול קלינאית תקשורת',W+'diagnosis','אבחון טיפול קליניקה פגישה קלינאית'],
    ['קביעת תור אונליין לקליניקה',W+'book-online','תור פגישה אבחון טיפול קליניקה'],
    ['הקליניקה בראשון לציון',W+'myplace','כתובת הגעה מיקום קליניקה'],
    ['חוות דעת',W+'חוות-דעת','המלצות המלצה ביקורות לקוחות מספרות'],
    ['אודות חן',W+'about','מי זו חן קלימיאן ניסיון'],
    ['הבלוג',W+'bloging','פוסטים מאמרים'],
    ['הפודקאסט',W+'podcast','פודקאסט פרקים'],
    ['ביטול עסקה והחזר כספי',W+'cancellation','ביטול ביטולים לבטל החזר זיכוי'],
    ['תנאי שימוש',W+'termsofuse','תקנון תנאים'],
    ['מדיניות פרטיות',W+'privacy-policy','פרטיות'],
    ['צור קשר',W+'contact','טלפון מייל יצירת קשר']
  ];
  var CARD_WORDS=[[/card-later/,'חיוב עתידי שמירת כרטיס אשראי מקדמה דחיית תשלום תאריך קארדקום סליקה'],[/spreadsheets/,'אקסל excel גיליון גוגל שיטס טבלה משלוחים מעקב'],[/\/document\//,'תסריט תסריטי מכירה שיחה שיחת מכירה מסמך התנגדויות מה אומרים בטלפון חיוג'],[/cardcom/,'תשלום תשלומים אשראי כרטיס קארדקום סליקה לסלוק גבייה'],[/orders/,'הזמנה הזמנות טוני שלח'],[/tapuz/,'משלוח משלוחים תפוז שליח'],[/ah-la/,'ליד לידים וואטסאפ הודעות אח לעסק'],[/flow\.html/,'תהליך שלבים לקוחה השאירה פרטים מה עושים']];
  var FIN={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};
  function norm(s){return String(s||'').toLowerCase().replace(/[\u0591-\u05C7]/g,'').replace(/[׳״'"`’‘“”]/g,'').replace(/(\d),(?=\d{3})/g,'$1').replace(/[^\u05d0-\u05eaa-z0-9]+/g,' ').trim();}
  function stem(w){w=w.replace(/[ךםןףץ]/g,function(c){return FIN[c];});if(w.length>4)w=w.replace(/^[הולבמש](?=.{3})/,'');if(w.length>4)w=w.replace(/(ימ|ות|יות|ית)$/,'');if(w.length>3)w=w.replace(/[תה]$/,'');return w;}
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;}
  function entry(kind,title,sub,o){o=o||{};var h=norm(title+' '+(sub||'')+' '+(o.words||''));return {kind:kind,title:title,sub:sub||'',url:o.url,copy:o.copy,image:o.image,linkCopy:o.linkCopy,t:norm(title),h:h,hs:h.split(' ').map(stem).join(' '),hw:' '+h};}
  function score(e,words){var s=0;for(var i=0;i<words.length;i++){var w=words[i],st=stem(w);if((' '+e.t).indexOf(' '+w)>-1)s+=6;else if(new RegExp(' [הולב]'+w).test(' '+e.t))s+=5;else if(e.t.indexOf(w)>-1)s+=4;else if(e.hw.indexOf(' '+w)>-1)s+=3;else if(e.h.indexOf(w)>-1)s+=2;else if(st.length>2&&(' '+e.hs).indexOf(' '+st)>-1)s+=1;else return 0;}return s;}
  function cards(doc,sel){return [].slice.call(doc.querySelectorAll(sel)).map(function(a){
    var box=a.closest('.group,.sect'),g=box&&box.querySelector('.group-title'),l=a.querySelector('.label'),chip=a.querySelector('.chip'),href=a.getAttribute('href')||'',x='';
    CARD_WORDS.forEach(function(c){if(c[0].test(href))x+=' '+c[1];});
    var title=l?l.cloneNode(true):a.cloneNode(true),ch=title.querySelector('.chip');if(ch)ch.remove();
    var sub=(g?g.textContent.replace(/\(.*\)/,'').trim():'')+(chip?' | '+chip.textContent:'');
    return entry('link',title.textContent.trim(),sub,{url:href,words:x,linkCopy:/^https?:/.test(href)&&/cardcom/.test(href)});});}
  function texts(items){return items.map(function(i){return entry('text',i.cmd,i.text,{copy:i.image?'':i.text,image:i.image,words:i.keywords});});}
  function flow(doc){return [].slice.call(doc.querySelectorAll('.branch')).map(function(b){return entry('flow',b.querySelector('h3').textContent,b.querySelector('.go').textContent.replace(/\s+/g,' ').trim(),{url:'flow.html',words:'תרשים זרימה תהליך מה עושים אוטומציה '+b.textContent});});}
  function page(u){return fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(t){return new DOMParser().parseFromString(t,'text/html');});}
  var TITLES={link:'קישורים וכלים',text:'טקסטים מוכנים להעתקה',flow:'מה עושים (תרשים הזרימה)',msg:'הודעות לקבוצות הוואטסאפ',site:'עמודים באתר ומוצרים'};
  var css='.ts input{display:block;box-sizing:border-box;width:100%;padding:13px 16px;border:1.5px solid #dbe4ea;border-radius:14px;background:#fff;font:400 16px "Open Sans",Rubik,sans-serif;color:#1e2a31}.ts input:focus{outline:3px solid #FDE1EA;border-color:#D14175}.ts{margin-bottom:18px}.ts-t{font:700 14px Rubik,sans-serif;color:#B8236B;margin:16px 2px 8px}.ts-r{display:flex;align-items:center;gap:10px;background:#fff;border:1.5px solid #F8D3DF;border-radius:14px;padding:11px 14px;margin-bottom:8px;text-align:right}.ts-b{flex:1;min-width:0;color:inherit;text-decoration:none}.ts-n{display:block;font:600 15.5px/1.35 Rubik,sans-serif;color:#1e2a31}a.ts-b .ts-n{color:#B8236B}.ts-s{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:13px;line-height:1.5;color:#5b626a;margin-top:2px;overflow-wrap:anywhere}.ts-r img{width:64px;border-radius:6px;display:block;margin-top:6px}.ts-c{flex:none;min-height:40px;border:0;border-radius:99px;background:#FDE1EA;color:#B8236B;font:600 13.5px Rubik,sans-serif;padding:8px 14px;cursor:pointer}.ts-c.ok{background:#DDF3EA;color:#23704f}.ts-0{text-align:center;color:#5b626a;padding:18px 0}';
  window.teamSearch=function(o){
    var box=document.getElementById('team-search'),st=el('style');st.textContent=css;document.head.appendChild(st);
    box.className='ts';var q=o.input||box.appendChild(el('input'));if(!o.input){q.type='search';q.id='q';q.autocomplete='off';q.placeholder=o.placeholder;q.setAttribute('aria-label','חיפוש');}
    var out=box.appendChild(el('div'));out.setAttribute('aria-live','polite');var D=[],hidden=[].slice.call(document.querySelectorAll(o.hide||'#none-such'));
    function add(l){var seen={};D.forEach(function(e){if(e.url&&e.kind!=='flow')seen[e.url.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'')]=1;});l.forEach(function(e){var k=e.url&&e.kind!=='flow'?e.url.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,''):'';if(k&&seen[k])return;if(k)seen[k]=1;D.push(e);});if(q.value)draw();}
    function copy(t,b){var old=b.textContent;function ok(){b.textContent='הועתק';b.classList.add('ok');setTimeout(function(){b.textContent=old;b.classList.remove('ok');},1600);}function alt(){var a=el('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove();ok();}
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,alt);else alt();}
    function row(e){var r=el('div','ts-r'),u=e.url||(e.kind==='text'&&e.image?e.image:''),b=el(u?'a':'div','ts-b');if(u){b.href=u;if(!/^(flow|index|shortcuts|hani)\.html/.test(u)){b.target='_blank';b.rel='noopener';}}
      b.appendChild(el('span','ts-n',e.title));if(e.sub)b.appendChild(el('span','ts-s',e.sub));if(e.image){var im=el('img');im.src=e.image;im.alt='';b.appendChild(im);}r.appendChild(b);
      var t=e.copy||((e.kind==='site'||e.linkCopy)&&e.url);if(t){var c=el('button','ts-c',e.copy?'העתקה':'העתקת קישור');c.type='button';c.onclick=function(){copy(t,c);};r.appendChild(c);}
      else if(e.image){var ci=el('button','ts-c','העתקה');ci.type='button';ci.setAttribute('aria-label','העתקת התמונה '+e.title);ci.onclick=function(){function end(x,ok){ci.textContent=x;if(ok)ci.classList.add('ok');setTimeout(function(){ci.textContent='העתקה';ci.classList.remove('ok');},ok?1600:3000);}ci.textContent='רגע...';copyImage(e.image).then(function(){end('הועתק',true);},function(){end('לחצי על התמונה');});};r.appendChild(ci);}
      return r;}
    function draw(){var words=norm(q.value).split(' ').filter(Boolean);out.textContent='';hidden.forEach(function(h){h.style.display=words.length?'none':'';});if(!words.length)return;
      var hit=D.map(function(e){return {e:e,s:score(e,words)};}).filter(function(x){return x.s;}),part=false;
      if(!hit.length&&words.length>1){part=true;hit=D.map(function(e){return {e:e,s:words.reduce(function(a,w){return a+(w.length>1?score(e,[w]):0);},0)};}).filter(function(x){return x.s>2;}).sort(function(a,b){return b.s-a.s;}).slice(0,12);}
      if(!hit.length){if(!o.quiet)out.appendChild(el('div','ts-0','לא נמצאה תוצאה. נסי מילה אחרת.'));if(o.onDraw)o.onDraw(0);return;}
      if(part)out.appendChild(el('div','ts-0','לא נמצאה תוצאה לכל המילים יחד. הנה מה שהכי קרוב:'));
      var by={};hit.forEach(function(x){(by[x.e.kind]=by[x.e.kind]||[]).push(x);});
      Object.keys(by).sort(function(a,b){function m(k){return Math.max.apply(0,by[k].map(function(x){return x.s;}));}return m(b)-m(a);}).forEach(function(k){out.appendChild(el('div','ts-t',TITLES[k]+' ('+by[k].length+')'));by[k].sort(function(a,b){return b.s-a.s;}).forEach(function(x){out.appendChild(row(x.e));});});
      if(o.onDraw)o.onDraw(hit.length);}
    q.addEventListener('input',draw);
    if(o.cards)add(cards(document,o.cards));
    if(!o.noTexts)add(texts(ITEMS));if(o.texts)add(texts(o.texts));
    if(o.meet){var m=document.getElementById('nm-title');add([entry('link',m.textContent,'9:30-11:30, שיבת ציון 49, ראשון לציון | היומן המשותף',{url:document.querySelector('.nm-btn').href,words:'פגישה פגישות ישיבה ישיבות ישיבת צוות יומן לוח מתי'})]);}
    if(!o.meet)add([entry('link','הפגישה הבאה של הצוות','התאריך והיומן המשותף, בדף הצוות',{url:'index.html',words:'פגישה פגישות ישיבה ישיבות יומן מתי'})]);
    if(o.index)page('index.html').then(function(d){add(cards(d,'.group .card'));},function(){}).then(rest);else rest();
    function rest(){add(PAGES.map(function(p){return entry('site',p[0],'',{url:p[1],words:p[2]});}));page('flow.html').then(function(d){add(flow(d));},function(){});}
    if(o.messages)fetch(o.messages+'messages.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){var t=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jerusalem'}).format(new Date()),N={prep:"הכנה לכיתה א' ולימוד קריאה",wednesday:'תוכנית ההכשרה'};
      var up=(j.messages||[]).filter(function(m){return m.forDate>=t;}).sort(function(a,b){return a.forDate.localeCompare(b.forDate);}),days=[];up.forEach(function(m){if(days.indexOf(m.forDate)<0)days.push(m.forDate);});days=days.slice(0,5);
      add(up.filter(function(m){return days.indexOf(m.forDate)>-1;}).map(function(m){return entry('msg',(N[m.kind]||'מועדון האימהות')+', '+m.forDate.split('-').reverse().slice(0,2).join('.')+(m.approved?'':' (ממתינה לאישור של חן, אל תעתיקי עדיין)'),m.text,{copy:m.approved?m.text:'',words:'הודעה הודעות קבוצה וואטסאפ'});}));},function(){});
    draw();
  };
})();

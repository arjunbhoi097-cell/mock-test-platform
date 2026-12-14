/* ==========================================================================
   REAL WORLD - GOVT JOB DASHBOARD  (rw_govt_job_DONT_DELETE.js)
   Loaded from student.html with:  <script src="rw_govt_job_DONT_DELETE.js"></script>
   PART 1 : GOVT JOB  (exam dashboard, exam pages, Daily Question,
            Current Affairs, Prepare by Subject)
   DEMO = true  -> sample items are shown where admin has added nothing.
   Set DEMO = false when real content is ready.
   ========================================================================== */
(function(){
 "use strict";
 var DEMO = true;

 /* ---------- helpers ---------- */
 function $(i){return document.getElementById(i);}
 function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
 function R(){return "gj~"+Array.prototype.slice.call(arguments).filter(function(x){return x!==""&&x!=null;}).map(function(x){return encodeURIComponent(x);}).join("~");}
 function U(n){return "calc(var(--u)*"+n+")";}
 function pad2(n){return n<10?"0"+n:""+n;}
 function ymd(d){return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate());}
 function today(){return ymd(new Date());}
 function addDays(n){var d=new Date();d.setDate(d.getDate()+n);return d;}
 var DN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],MN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 function niceDate(s){var p=(s||"").split("-");if(p.length<3)return s||"";return Number(p[2])+" "+MN[Number(p[1])-1]+" "+p[0];}
 function toast(m){
  var t=$("gjToast");
  if(!t){t=document.createElement("div");t.id="gjToast";t.setAttribute("style","position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:9200;max-width:86vw;padding:9px 16px;border-radius:99px;background:#062f37;color:#fff;border:1.5px solid #ffd45a;font:700 13px system-ui,sans-serif;text-align:center;display:none");document.body.appendChild(t);}
  t.textContent=m;t.style.display="block";clearTimeout(t._t);t._t=setTimeout(function(){t.style.display="none";},1800);
 }

 /* ---------- data (exams) ---------- */
 var SJ={gs:["General Studies","🏛️"],gk:["Gujarat GK","🗺️"],maths:["Maths","➗"],rsn:["Reasoning","🧠"],guj:["Gujarati","📖"],eng:["English","🔤"],comp:["Computer","🖥️"],law:["Law · Constitution","⚖️"],cd:["Child Development","🧒"],evs:["EVS · Science","🔬"],sm:["Subject Method","📘"],apt:["Aptitude","🧮"],ess:["Essay","📜"],pan:["Panchayat Acts","🏘️"]};
 var GRP=["Gujarat State Services","Police","Teaching"];
 var ONE=[["main","Exam","📝",""]];
 var PS2=[["written","Written Exam","📝","MCQ · Written"],["physical","Physical Test","🏃","દોડ · ઊંચાઈ · કૂદ"]];
 var EX=[
  {id:"gpsc",n:"GPSC",sub:"Class 1-2",ic:"🏛️",col:"#ffb300",g:0,top:1,st:[["prelims","Prelims","📝","MCQ · Screening"],["mains","Mains","✍️","Written · Essay"],["interview","Interview","🎤","Personality Test"]],sj:["gs","gk","guj","eng","maths","rsn"]},
  {id:"gsssb",n:"GSSSB",sub:"Class-3",ic:"🗂️",col:"#ffd54f",g:0,top:1,st:ONE,sj:["gs","gk","maths","rsn","guj","eng","comp"]},
  {id:"gpssb",n:"GPSSB",sub:"Panchayat",ic:"🏘️",col:"#66e08a",g:0,st:ONE,sj:["gs","gk","pan","maths","rsn","guj","eng"]},
  {id:"cce_prelim",n:"CCE Prelim",sub:"CBRT",ic:"🖥️",col:"#4fc3f7",g:0,top:1,st:ONE,sj:["gs","gk","maths","rsn","guj","eng","comp"]},
  {id:"cce_cbrt",n:"CCE Mains",sub:"CBRT",ic:"💻",col:"#4db6ac",g:0,st:ONE,sj:["gs","gk","maths","rsn","guj","eng","comp"]},
  {id:"cce_written",n:"CCE Mains",sub:"Written",ic:"✍️",col:"#ba68c8",g:0,st:ONE,sj:["ess","guj","eng","gs"]},
  {id:"psi",n:"PSI",sub:"Sub-Inspector",ic:"👮",col:"#4fc3f7",g:1,top:1,st:PS2,sj:["law","gs","gk","maths","rsn","guj","eng"]},
  {id:"constable",n:"Constable",sub:"LRD",ic:"🚓",col:"#ff8a65",g:1,top:1,st:PS2,sj:["law","gs","gk","maths","rsn","guj","eng"]},
  {id:"tet1",n:"TET-1",sub:"Class 1-5",ic:"🎓",col:"#f06292",g:2,top:1,st:ONE,sj:["cd","guj","eng","maths","evs"]},
  {id:"tet2",n:"TET-2",sub:"Class 6-8",ic:"📚",col:"#aed581",g:2,st:ONE,sj:["cd","guj","eng","maths","evs"]},
  {id:"tats",n:"TAT-S",sub:"Secondary",ic:"🧑‍🏫",col:"#ffd54f",g:2,st:ONE,sj:["sm","apt","eng","guj","gs"]},
  {id:"tathss",n:"TAT-HS",sub:"Higher Sec.",ic:"👩‍🏫",col:"#4db6ac",g:2,st:ONE,sj:["sm","apt","eng","guj","gs"]}
 ];
 function exOf(id){for(var i=0;i<EX.length;i++)if(EX[i].id===id)return EX[i];return null;}
 var EXD={gpsc:ymd(addDays(45))}; /* demo exam dates (admin overrides) */

 /* ---------- backgrounds ---------- */
 var BGF={daily:"gj_daily_bg.webp",current:"gj_current_bg.webp",gs:"gj_gs_bg.webp",maths:"gj_maths_bg.webp",rsn:"gj_reasoning_bg.webp",guj:"gj_gujarati_bg.webp",eng:"gj_english_bg.webp",omr:"gj_omr_bg.webp",writing:"gj_writing_bg.webp",old:"gj_oldpapers_bg.webp"};
 var BGR={gpsc:.275,gsssb:.29,gpssb:.295,cce_prelim:.295,cce_cbrt:.295,cce_written:.295,psi:.295,constable:.295,tet1:.31,tet2:.31,tats:.345,tathss:.315,daily:.255,current:.265,gs:.27,maths:.285,rsn:.28,guj:.28,eng:.29,omr:.375,writing:.365,old:.35};
 function bgFile(k){return BGF[k]||("gj_"+k+"_bg.webp");}

 /* ---------- cloud items ---------- */
 var GJ=[],GJT=0,GJP=null;
 function load(cb,force){
  if(typeof db==="undefined"||!db){cb();return;}
  var now=Date.now();
  if(!force&&GJT&&now-GJT<45000){cb();return;}
  if(GJP){GJP.push(cb);return;}
  GJP=[cb];
  var n=2;
  function fin(){if(--n)return;GJT=Date.now();var p=GJP;GJP=null;p.forEach(function(f){try{f();}catch(e){}});}
  try{
   db.collection("content").where("dash","==","govt").get().then(function(s){var a=[];s.forEach(function(d){var x=d.data();x.id=d.id;a.push(x);});GJ=a;fin();}).catch(function(){fin();});
  }catch(e){fin();}
  try{
   db.collection("tests").get().then(function(s){var a=[];s.forEach(function(d){a.push(d.data());});try{localStorage.setItem("rwTestsAll",JSON.stringify(a));}catch(e){}fin();}).catch(function(){fin();});
  }catch(e){fin();}
 }
 function items(place){
  var a=GJ.filter(function(x){return x.type==="gj"&&x.place===place;});
  a.sort(function(p,q){return((p.order||0)-(q.order||0))||((q.createdAt||0)-(p.createdAt||0));});
  return a;
 }
 function kids(prefix){ /* distinct next segment under a place prefix (admin-added) */
  var o={},out=[];
  GJ.forEach(function(x){if(x.type==="gj"&&x.place&&x.place.indexOf(prefix+"/")===0){var k=x.place.slice(prefix.length+1).split("/")[0];if(k&&!o[k]){o[k]=1;out.push(k);}}});
  return out;
 }
 function liveText(){var a=GJ.filter(function(x){return x.type==="gjlive";});a.sort(function(p,q){return(q.createdAt||0)-(p.createdAt||0);});return a.length?a[0].title:"";}
 function examDate(id){
  var a=GJ.filter(function(x){return x.type==="gjdate"&&x.place===id;});a.sort(function(p,q){return(q.createdAt||0)-(p.createdAt||0);});
  return a.length?a[0].date:(DEMO?EXD[id]:"");
 }
 function tests(place){
  var all=[];try{all=window.getTests?getTests():[];}catch(e){}
  var o=[];all.forEach(function(t,i){if(t.subject==="gj:"+place)o.push({t:t,i:i});});return o;
 }

 /* ---------- link helpers ---------- */
 function ytId(u){var m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{6,})/);return m?m[1]:"";}
 function drId(u){var m=u.match(/drive\.google\.com\/file\/d\/([\w-]+)/)||u.match(/drive\.google\.com\/(?:open|uc)\?(?:.*&)?id=([\w-]+)/);return m?m[1]:"";}
 function btns(x){
  var u=(x.url||"").trim(),y=ytId(u),d=drId(u),h="";
  if(!u)return '<span class="gjMute">ટૂંક સમયમાં</span>';
  var tl=esc(x.title||"");
  if(y)return '<button type="button" class="gjP" data-sv="https://www.youtube.com/embed/'+y+'?rel=0" data-n="'+tl+'">▶ જુઓ</button>';
  if(d)return '<button type="button" class="gjP" data-sv="https://drive.google.com/file/d/'+d+'/preview" data-n="'+tl+'">👁 જુઓ</button><a class="gjQ" target="_blank" rel="noopener" href="https://drive.google.com/uc?export=download&id='+d+'">⬇</a>';
  return '<a class="gjP" target="_blank" rel="noopener" href="'+esc(u)+'">↗ ખોલો</a>';
 }
 var ICON={pdf:"📄",video:"🎥",image:"🖼️",test:"📝",link:"🔗",note:"📝"};
 function itemsHTML(place,ph){
  var a=items(place),t=tests(place),h="";
  t.forEach(function(o){h+='<div class="gjI"><div class="gjIt"><b>📝 '+esc(o.t.name)+'</b><small>'+(o.t.totalQuestions||"")+' પ્રશ્ન · '+(o.t.time||"")+' મિનિટ</small></div><div class="gjA"><button type="button" class="gjP" data-st="'+o.i+'">▶ ટેસ્ટ</button></div></div>';});
  a.forEach(function(x){
   h+='<div class="gjI"><div class="gjIt"><b>'+(ICON[x.kind||x.ftype]||"📄")+" "+esc(x.title)+'</b><small>'+(x.date?niceDate(x.date):"")+'</small></div><div class="gjA">'+btns(x)+'</div></div>';
  });
  if(!a.length&&!t.length){
   if(DEMO){(ph||["નમૂનો 1","નમૂનો 2","નમૂનો 3"]).forEach(function(n){h+='<div class="gjI demo" data-demo="1"><div class="gjIt"><b>'+esc(n)+'</b><small>નમૂનો · અસલી ફાઇલ એડમિન મૂકશે</small></div><div class="gjA"><span class="gjMute">નમૂનો</span></div></div>';});}
   else h+='<div class="gjE">હજી કંઈ મૂક્યું નથી.</div>';
  }
  return h;
 }

 /* ---------- ui blocks ---------- */
 function sec(t){return '<div class="gjS">'+t+'</div>';}
 function card(ic,t,s,go,pro){return '<div class="gjC" data-go="'+go+'"><i>'+ic+'</i><div><b>'+t+(pro?'<span class="gjPro">PRO</span>':'')+'</b>'+(s?'<small>'+s+'</small>':'')+'</div><u>›</u></div>';}
 function row(t,go,s){return '<div class="gjR" data-go="'+go+'"><b>'+t+'</b>'+(s?'<small>'+s+'</small>':'')+'<u>›</u></div>';}
 function grid(a,cols){var h='<div class="gjG g'+(cols||3)+'">';a.forEach(function(x){h+='<div class="gjB" data-go="'+x[2]+'"><b>'+x[0]+'</b>'+(x[1]?'<small>'+x[1]+'</small>':'')+'</div>';});return h+'</div>';}
 function tabs(a,cur){var h='<div class="gjTb">';a.forEach(function(x){h+='<div class="'+(x[0]===cur?'on':'')+'" data-go="'+x[2]+'">'+x[1]+'</div>';});return h+'</div>';}
 function dateStrip(base,cur){ /* base: array of route parts before the date */
  var h='<div class="gjD">',i,d;
  for(i=4;i>=0;i--){d=addDays(-i);var s=ymd(d);h+='<div class="'+(s===cur?'on':'')+'" data-go="'+R.apply(null,base.concat([s]))+'"><b>'+d.getDate()+'</b><small>'+(i===0?"આજે":DN[d.getDay()])+'</small></div>';}
  h+='</div><label class="gjCal">📅 બીજી તારીખ પસંદ કરો<input type="date" value="'+cur+'" max="'+today()+'" data-base="'+esc(base.join("~"))+'"></label>';
  return h+sec(niceDate(cur));
 }
 function curDate(v){return(v&&/^\d{4}-\d{2}-\d{2}$/.test(v))?v:today();}

 /* ===================== PAGE BUILDERS ===================== */
 /* result: {sub, bg, body, timer, ch} */

 /* ---- exams ---- */
 var INFO4=[["elig","Eligibility"],["notif","Notifications"],["cutoff","Cut-off"],["strat","Strategy"]];
 function small4(e){var h='<div class="gjSm">';INFO4.forEach(function(x){h+='<div data-go="'+R("ex",e.id,"all",x[0])+'">'+x[1]+'</div>';});return h+'</div>';}
 function cardsFor(e,s){
  var c=[["syl","📋","Syllabus & Pattern","Exam pattern · Subjects","i"],["notes","📚","Notes · Books","Subject wise","s"],["video","🎥","Video Lectures","Subject wise","s"],["papers","📄","Previous Papers","Year wise","y"],["mock","📝","Mock Tests","Full Mock · Subject wise","m"],["daily","🎯","Daily Practice","Daily MCQ","dq"],["cur","📰","Current Affairs","Daily · Monthly","ca"]];
  function ins(k,x){c.splice(k,0,x);}
  var id=e.id;
  if(id==="gpsc"&&s==="mains"){c=[c[0],c[1],c[2],c[3],["aw","✍️","Answer Writing","Daily answer practice","i",1],c[4],c[6]];}
  else if(id==="gpsc"&&s==="interview"){c=[c[0],c[1],["guide","🎤","Interview Guide","Tips · Questions","i",1],["mi","👥","Mock Interview","Practice sessions","i",1],c[6]];}
  else if(id==="gsssb"){ins(5,["subt","🎯","Subject Tests","Topic wise MCQ","s"]);}
  else if(id==="gpssb"){ins(5,["pan","🏘️","Panchayat Acts","Rules · Acts","i"]);ins(6,["gk","🗺️","Gujarat GK","Gujarat special","i"]);}
  else if(id==="cce_cbrt"){ins(5,["cbrt","🖥️","CBRT Mock","Computer based test","i"]);}
  else if(id==="cce_written"){ins(5,["hw","✍️","Handwriting Review","Upload · Get feedback","i",1]);}
  else if((id==="psi"||id==="constable")&&s==="physical"){c=[["guide","🏃","Physical Test Guide","દોડ · ઊંચાઈ · કૂદ","i"],["plan","📅","Practice Plan","Week by week","i"],["vid","🎥","Videos","Exercise videos","i"],["tips","🥗","Diet · Fitness Tips","Daily routine","i"]];}
  else if(id==="psi"||id==="constable"){ins(5,["law","⚖️","Law · Constitution","IPC · CrPC","i"]);}
  else if(id==="tet1"||id==="tet2"){ins(5,["cd","🧒","Child Development","Pedagogy","i"]);ins(6,["lang","🗣️","Language","Gujarati · English","i"]);}
  else if(id==="tats"||id==="tathss"){ins(5,["sm","📘","Subject Method","Teaching method","i"]);ins(6,["apt","🧮","Aptitude","Reasoning · Aptitude","i"]);}
  return c;
 }
 var YEARS=["2025","2024","2023","2022","2021","2020","2019"];
 function pageEx(p){
  var e=exOf(p[0]);if(!e)return{sub:"",bg:"gpsc",body:'<div class="gjE">પરીક્ષા મળી નથી.</div>'};
  var stg=p[1],cardk=p[2],a=p[3],b=p[4],bg=e.id,h="";
  var multi=e.st.length>1;
  /* exam home */
  if(!stg){
   if(multi){
        e.st.forEach(function(s){h+=card(s[2],s[1],s[3],R("ex",e.id,s[0]),0);});
    h+=small4(e);
    return{sub:e.n+" "+e.sub,bg:bg,body:h,timer:e.id,ch:70,root:1};
   }
   stg=e.st[0][0];
  }
  /* info pages from small buttons */
  if(stg==="all"){
   var nm={elig:"Eligibility",notif:"Notifications",cutoff:"Cut-off",strat:"Strategy"}[cardk]||"Info";
   return{sub:e.n+" · "+nm,bg:bg,body:itemsHTML("ex/"+e.id+"/all/"+cardk,[nm+" · નમૂનો 1",nm+" · નમૂનો 2"])};
  }
  var cs=cardsFor(e,stg),stName=(e.st.filter(function(x){return x[0]===stg;})[0]||["","",""])[1];
  var lab=e.n+(multi?" · "+stName:"");
  if(!cardk){
   cs.forEach(function(c){
    var go=c[4]==="dq"?R("dq"):c[4]==="ca"?R("ca"):R("ex",e.id,stg,c[0]);
    h+=card(c[1],c[2],c[3],go,c[5]);
   });
   if(!multi)h+=small4(e);
   return{sub:lab,bg:bg,body:h,timer:e.id,ch:cs.length>8?44:cs.length>7?50:54,many:cs.length>8?1:0,root:!multi?1:0};
  }
  var c0=cs.filter(function(x){return x[0]===cardk;})[0]||[cardk,"","","","i"];
  var base="ex/"+e.id+"/"+stg+"/"+cardk,t=c0[2];
  if(c0[4]==="i")return{sub:lab+" · "+t,bg:bg,body:itemsHTML(base,[t+" · નમૂનો 1",t+" · નમૂનો 2"])};
  if(c0[4]==="s"){
   if(!a){e.sj.forEach(function(k){h+=card(SJ[k][1],SJ[k][0],"",R("ex",e.id,stg,cardk,k),0);});return{sub:lab+" · "+t,bg:bg,body:h,ch:50};}
   return{sub:lab+" · "+t+" · "+SJ[a][0],bg:bg,body:itemsHTML(base+"/"+a,[SJ[a][0]+" · Chapter 1",SJ[a][0]+" · Chapter 2",SJ[a][0]+" · Chapter 3"])};
  }
  if(c0[4]==="y"){
   if(!a){var ys=YEARS.slice();kids(base).forEach(function(k){if(ys.indexOf(k)<0)ys.unshift(k);});ys.sort().reverse();ys.forEach(function(y){h+=row(y,R("ex",e.id,stg,cardk,y));});return{sub:lab+" · "+t,bg:bg,body:h};}
   return{sub:lab+" · "+t+" · "+a,bg:bg,body:itemsHTML(base+"/"+a,["પેપર PDF · "+a,"Answer Key · "+a,"ઓનલાઇન ટેસ્ટ · "+a,"વિડિયો સોલ્યુશન · "+a])};
  }
  if(c0[4]==="m"){
   if(!a){
    h+=card("🏆","Full Mock","બધા વિષય ભેગા",R("ex",e.id,stg,cardk,"full"),0);
    if(stg==="mains")h+=card("🏆","Mains Full Mock","પૂરો સમય",R("ex",e.id,stg,cardk,"mfull"),1);
    h+=sec("વિષય મુજબ");
    e.sj.forEach(function(k){h+=row(SJ[k][1]+" "+SJ[k][0],R("ex",e.id,stg,cardk,k));});
    return{sub:lab+" · "+t,bg:bg,body:h};
   }
   var nm2=a==="full"?"Full Mock":a==="mfull"?"Mains Full Mock":SJ[a][0];
   return{sub:lab+" · "+t+" · "+nm2,bg:bg,body:itemsHTML(base+"/"+a,[nm2+" 1",nm2+" 2",nm2+" 3"])};
  }
  return{sub:lab,bg:bg,body:'<div class="gjE">—</div>'};
 }

 /* ---- Daily Question ---- */
 function pageDq(p){
  if(!p[0])return{sub:"Daily Question",bg:"daily",body:card("📝","MCQ","આજના 10 પ્રશ્ન · ટેસ્ટ લો",R("dq","mcq"),0)+card("✍️","Mains Question","આજનો પ્રશ્ન · જવાબ લખો",R("dq","mains"),0),ch:78,root:1};
  var k=p[0],d=curDate(p[1]),nm=k==="mcq"?"MCQ":"Mains Question";
  var h=dateStrip(["dq",k],d)+itemsHTML("dq/"+k+"/"+d,k==="mcq"?["આજના 10 પ્રશ્ન · MCQ ટેસ્ટ"]:["આજનો Mains પ્રશ્ન","આદર્શ જવાબ"]);
  return{sub:"Daily Question · "+nm,bg:"daily",body:h};
 }

 /* ---- Current Affairs ---- */
 var PAP=[["Gujarati Papers",[["gs","Gujarat<br>Samachar"],["sandesh","Sandesh"],["db","Divya<br>Bhaskar"]]],["English / Govt",[["ie","Indian<br>Express"],["hindu","The<br>Hindu"],["pib","PIB"]]],["માસિક · પાક્ષિક",[["yojana","Yojana"],["kuru","Kurukshetra"],["gmag","Gujarat<br>Magazine"]]]];
 function papName(k){var n=k;PAP.forEach(function(g){g[1].forEach(function(x){if(x[0]===k)n=x[1].replace("<br>"," ");});});return n;}
 function papList(kind){var h="";PAP.forEach(function(g){h+=sec(g[0]);h+=grid(g[1].map(function(x){return[x[1],"",R("ca",kind,x[0])];}),3);});return h;}
 function pageCa(p){
  var k=p[0],a=p[1],b=p[2];
  if(!k){
   var h='<div class="gjT3"><div data-go="'+R("ca","cards")+'"><i>🃏</i><b>Cards</b><small>ટૂંકા મુદ્દા</small></div><div data-go="'+R("ca","image")+'"><i>🖼️</i><b>Image</b><small>છાપાનાં પેજ</small></div><div data-go="'+R("ca","cuttings")+'"><i>✂️</i><b>Cuttings</b><small>મહત્વના સમાચાર</small></div></div>';
   h+=sec("📄 PDF")+grid([["Weekly<br>PDF","7 દિવસ",R("ca","pdf","weekly")],["Fortnightly<br>PDF","15 દિવસ",R("ca","pdf","fort")],["Monthly<br>PDF","30 દિવસ",R("ca","pdf","monthly")]],3);
   h+='<div class="gjWide" data-go="'+R("ca","test")+'">📝 આજના Current પ્રશ્નોની ટેસ્ટ</div>';
   PAP.forEach(function(g){h+=sec(g[0]);h+=grid(g[1].map(function(x){return[x[1],"",R("ca","paper",x[0])];}),3);});
   return{sub:"Current Affairs",bg:"current",body:h,main:1,root:1};
  }
  if(k==="cards"){var d=curDate(a);return{sub:"Current Affairs · Cards",bg:"current",body:dateStrip(["ca","cards"],d)+itemsHTML("ca/cards/"+d,["આજના મુખ્ય મુદ્દા · કાર્ડ 1","કાર્ડ 2","કાર્ડ 3"])};}
  if(k==="test"){var d2=curDate(a);return{sub:"આજના Current પ્રશ્નોની ટેસ્ટ",bg:"current",body:dateStrip(["ca","test"],d2)+itemsHTML("ca/test/"+d2,["Current Affairs ટેસ્ટ · "+niceDate(d2)])};}
  if(k==="pdf"){
   var nm={weekly:"Weekly PDF",fort:"Fortnightly PDF",monthly:"Monthly PDF"}[a]||"PDF";
   return{sub:"Current Affairs · "+nm,bg:"current",body:itemsHTML("ca/pdf/"+a,a==="weekly"?["8 – 14 Dec "+new Date().getFullYear(),"1 – 7 Dec "+new Date().getFullYear()]:a==="fort"?["1 – 15 Dec "+new Date().getFullYear(),"16 – 30 Nov "+new Date().getFullYear()]:["Dec "+new Date().getFullYear(),"Nov "+new Date().getFullYear()])};
  }
  if(k==="image"||k==="cuttings"){
   var T=k==="image"?"Image":"Cuttings";
   if(!a)return{sub:"Current Affairs · "+T,bg:"current",body:papList(k)};
   var d3=curDate(b);
   return{sub:T+" · "+papName(a),bg:"current",body:dateStrip(["ca",k,a],d3)+itemsHTML("ca/"+k+"/"+a+"/"+d3,k==="image"?["પેજ 1","પેજ 2","પેજ 3"]:["કટિંગ 1","કટિંગ 2","કટિંગ 3"])};
  }
  if(k==="paper"){
   var d4=curDate(b);
   var h2=dateStrip(["ca","paper",a],d4);
   h2+=card("🖼️","Image","ન્યૂઝપેપર પેજ · ફોટો",R("ca","image",a,d4),0)+card("📄","PDF","આખું ન્યૂઝપેપર",R("ca","pdfd",a,d4),0)+card("📝","આજના Current પ્રશ્નોની ટેસ્ટ","આ છાપા પરથી MCQ",R("ca","ptest",a,d4),0);
   return{sub:papName(a),bg:"current",body:h2};
  }
  if(k==="pdfd"||k==="ptest"){var d5=curDate(b);return{sub:papName(a)+" · "+(k==="pdfd"?"PDF":"ટેસ્ટ"),bg:"current",body:'<div class="gjSub2">'+niceDate(d5)+'</div>'+itemsHTML("ca/"+k+"/"+a+"/"+d5,[k==="pdfd"?"આખું ન્યૂઝપેપર PDF":"આ છાપા પરથી ટેસ્ટ"])};}
  return{sub:"Current Affairs",bg:"current",body:'<div class="gjE">—</div>'};
 }

 /* ---- Prepare by Subject ---- */
 var PSJ={gs:["General Studies"],maths:["Maths"],rsn:["Reasoning"],guj:["Gujarati"],eng:["English"]};
 var CH={
  maths:["સંખ્યા પદ્ધતિ","ટકાવારી","નફો-નુકસાન","ગુણોત્તર અને પ્રમાણ","સરેરાશ","સાદું-ચક્રવૃદ્ધિ વ્યાજ","સમય અને કામ","સમય, ઝડપ, અંતર","ક્ષેત્રફળ અને ઘનફળ","ડેટા ઇન્ટરપ્રિટેશન"],
  rsn:["શ્રેણી (Number Series)","કોડિંગ-ડિકોડિંગ","લોહીના સંબંધ","દિશા અને અંતર","સિલોજિઝમ","બેઠક વ્યવસ્થા","ઘડિયાળ અને કેલેન્ડર","સામ્યતા · વિસંગત"],
  guj:["સંધિ","સમાસ","અલંકાર","છંદ","કહેવતો","રૂઢિપ્રયોગ","પર્યાયવાચી · વિરુદ્ધાર્થી","શબ્દસમૂહ માટે એક શબ્દ","જોડણી અને વિરામચિહ્ન","કૃદંત · વાક્યરચના"],
  eng:["Tenses","Articles & Prepositions","Active-Passive Voice","Direct-Indirect Speech","Synonyms · Antonyms","Idioms & Phrases","One Word Substitution","Error Spotting","Fill in the Blanks","Comprehension"],
  hist:["સિંધુ ખીણ સંસ્કૃતિ","વૈદિક કાળ","મૌર્ય અને ગુપ્ત યુગ","સલ્તનત અને મુઘલ કાળ","બ્રિટિશ શાસન","સ્વાતંત્ર્ય સંગ્રામ","ગુજરાતનો ઇતિહાસ"],
  geo:["ભારતની ભૂગોળ","ગુજરાતની ભૂગોળ","વિશ્વની ભૂગોળ","નદીઓ · પર્વતો","ખનીજ · ઉદ્યોગ"],
  pol:["બંધારણની રૂપરેખા","મૂળભૂત અધિકારો","સંસદ અને રાજ્ય સરકાર","ન્યાયતંત્ર","પંચાયતી રાજ"],
  eco:["ભારતીય અર્થતંત્ર","બેંકિંગ","બજેટ · કરવેરા","ગરીબી · બેરોજગારી"],
  sci:["ભૌતિક વિજ્ઞાન","રસાયણ વિજ્ઞાન","જીવ વિજ્ઞાન","માનવ શરીર","ટેકનોલોજી"],
  env:["પરિસ્થિતિકી","પ્રદૂષણ","જૈવ વિવિધતા","પર્યાવરણ કાયદા"]
 };
 var GSS=[["hist","ઇતિહાસ","📜"],["geo","ભૂગોળ","🌍"],["pol","રાજ્યશાસ્ત્ર","⚖️"],["eco","અર્થશાસ્ત્ર","💰"],["sci","વિજ્ઞાન","🔬"],["env","પર્યાવરણ","🌿"]];
 function chBtns(sj){ /* buttons inside a chapter */
  var a=[["notes","📝",sj==="maths"?"નોટ્સ · સૂત્રો":"નોટ્સ",sj==="maths"?"બધાં સૂત્રો એક જગ્યાએ":"નિયમો · ટૂંકા મુદ્દા"]];
  if(sj==="maths"||sj==="rsn")a.push(["trick","⚡","શોર્ટકટ ટ્રિક","ફટાફટ ઉકેલ"]);
  if(sj==="gs")a.unshift(["book","📚","પુસ્તક","પ્રકરણનું પુસ્તક"]);
  else a.push(["ex","✏️","ઉદાહરણ",sj==="maths"?"સ્ટેપ મુજબ દાખલા":"સમજૂતી સાથે"]);
  a.push(["video","🎥","વિડિયો","પ્રકરણ મુજબ"]);a.push(["mcq","🎯","પ્રેક્ટિસ MCQ","પ્રકરણ ટેસ્ટ"]);
  return a;
 }
 var OMR_T={prelims:"Prelims Mock",mains:"Mains Mock"};
 function pagePs(p){
  var k=p[0];
  if(!k)return{sub:"",bg:"gs",body:""};
  if(PSJ[k]){
   var nm=PSJ[k][0],bgk=k,a=p[1],b=p[2],c=p[3];
   if(k==="gs"){
    if(!a){var h="";GSS.forEach(function(x){h+=card(x[2],x[1],"",R("ps","gs",x[0]),0);});return{sub:nm,bg:bgk,body:h,ch:52,root:1};}
    var g=GSS.filter(function(x){return x[0]===a;})[0]||GSS[0];
    if(!b){var h1="",cl=(CH[a]||[]).slice();kids("ps/gs/"+a).forEach(function(x){if(cl.indexOf(x)<0)cl.push(x);});cl.forEach(function(x,i){h1+=row((i+1)+" · "+x,R("ps","gs",a,x));});return{sub:nm+" · "+g[1],bg:bgk,body:h1};}
    if(!c){var h2="";chBtns("gs").forEach(function(x){h2+=card(x[1],x[2],x[3],R("ps","gs",a,b,x[0]),0);});return{sub:g[1]+" · "+b,bg:bgk,body:h2,ch:52};}
    return{sub:b+" · "+(chBtns("gs").filter(function(x){return x[0]===c;})[0]||[0,0,c])[2],bg:bgk,body:itemsHTML("ps/gs/"+a+"/"+b+"/"+c,[b+" · નમૂનો 1",b+" · નમૂનો 2"])};
   }
   if(!a){var h3="",cl2=(CH[k]||[]).slice();kids("ps/"+k).forEach(function(x){if(cl2.indexOf(x)<0)cl2.push(x);});
    if(k==="rsn")h3+='<div class="gjTb"><div class="on">Verbal</div><div data-go="'+R("ps","rsn","_nv")+'">Non-Verbal</div></div>';
    cl2.forEach(function(x,i){h3+=row((i+1)+" · "+x,R("ps",k,x));});return{sub:nm+" · પ્રકરણ",bg:bgk,body:h3};}
   if(a==="_nv"){var nv=["આકૃતિ શ્રેણી","અરીસો · પાણીની છબી","કાગળ કાપવો","ક્યુબ અને ડાઇસ","એમ્બેડેડ ફિગર"],h4='<div class="gjTb"><div data-go="'+R("ps","rsn")+'">Verbal</div><div class="on">Non-Verbal</div></div>';nv.forEach(function(x,i){h4+=row((i+1)+" · "+x,R("ps",k,x));});return{sub:nm+" · Non-Verbal",bg:bgk,body:h4};}
   if(!b){var h5="";chBtns(k).forEach(function(x){h5+=card(x[1],x[2],x[3],R("ps",k,a,x[0]),0);});return{sub:nm+" · "+a,bg:bgk,body:h5,ch:56};}
   var bn=(chBtns(k).filter(function(x){return x[0]===b;})[0]||[0,0,b])[2];
   return{sub:a+" · "+bn,bg:bgk,body:itemsHTML("ps/"+k+"/"+a+"/"+b,[a+" · નમૂનો 1",a+" · નમૂનો 2"])};
  }
  /* OMR / CBRT mock */
  if(k==="omr"){
   var st=p[1],mode=p[2]||"omr",tile=p[3];
   if(!st)return{sub:"OMR · CBRT Mock",bg:"omr",body:card("📄","Prelims Mock","OMR · CBRT · MCQ",R("ps","omr","prelims"),0)+card("🖥️","Mains Mock","CBRT · MCQ પેપર",R("ps","omr","mains"),0),ch:78,root:1};
   var T=OMR_T[st]||"Mock";
   if(!tile){
    var h6=tabs([["omr","📄 OMR",R("ps","omr",st,"omr")],["cbrt","🖥️ CBRT",R("ps","omr",st,"cbrt")]],mode);
    var pre=st==="prelims";
    h6+=sec("🏆 ફુલ મોક ટેસ્ટ")+row(pre?"Full Mock 1 · 200 પ્રશ્ન":"Mains Mock 1 · CBRT",R("ps","omr",st,mode,"f1"))+row(pre?"Full Mock 2 · 200 પ્રશ્ન":"Mains Mock 2 · CBRT",R("ps","omr",st,mode,"f2"))+row(pre?"Full Mock 3":"Mains Mock 3",R("ps","omr",st,mode,"f3"));
    h6+=sec(pre?"📚 વિષય મુજબ":"📚 પેપર મુજબ");
    h6+=grid((pre?[["GS"],["Maths"],["Reasoning"],["Gujarati"],["English"],["Computer"]]:[["Paper 1<br>GS"],["Paper 2<br>Gujarati"],["Paper 3<br>English"],["Paper 4<br>Maths · Reasoning"]]).map(function(x){return[x[0],"",R("ps","omr",st,mode,x[0].replace(/<br>.*/,"").replace(/\s/g,"_"))];}),3);
    h6+=sec("🎓 પરીક્ષા મુજબ")+grid((pre?[["GPSC<br>Prelims"],["GSSSB"],["PSI · LRD"]]:[["CCE<br>Mains CBRT"],["GPSC<br>Mains"]]).map(function(x){return[x[0],"",R("ps","omr",st,mode,"ex_"+x[0].replace(/<br>.*/,"").replace(/\s/g,"_"))];}),3);
    return{sub:T,bg:"omr",body:h6,ch:46};
   }
   return{sub:T+" · "+(mode==="omr"?"OMR":"CBRT")+" · "+tile.replace(/_/g," "),bg:"omr",body:itemsHTML("ps/omr/"+st+"/"+mode+"/"+tile,[tile.replace(/_/g," ")+" 1",tile.replace(/_/g," ")+" 2"])};
  }
  if(k==="writing"){
   var w=p[1],WL=[["essay","📜","નિબંધ","ગુજરાતી · English"],["gsm","📝","GS Mains પ્રશ્નો","150 · 250 શબ્દો"],["letter","✉️","પત્ર · અહેવાલ · સારાંશ","ગુજરાતી લેખન"],["trans","🔁","અનુવાદ","ગુજરાતી ⇄ English"],["full","🏆","Full Mains Mock","બધા પેપર · પૂરો સમય",1]];
   if(!w){var h7="";WL.forEach(function(x){h7+=card(x[1],x[2],x[3],R("ps","writing",x[0]),x[4]);});return{sub:"Writing · Mains Mock",bg:"writing",body:h7,ch:60,root:1};}
   var wn=(WL.filter(function(x){return x[0]===w;})[0]||[0,0,w])[2];
   return{sub:"Writing · "+wn,bg:"writing",body:'<div class="gjNote">પ્રશ્ન વાંચો, સમય મર્યાદામાં જવાબ લખો અથવા લખેલા જવાબનો ફોટો જમા કરો.</div>'+itemsHTML("ps/writing/"+w,[wn+" · પ્રશ્ન 1",wn+" · પ્રશ્ન 2"])};
  }
  if(k==="old"){
   var s2=p[1],e2=p[2],y2=p[3];
   if(!s2)return{sub:"Old Papers",bg:"old",body:card("📄","Prelims","MCQ પેપર · વર્ષ મુજબ",R("ps","old","prelims"),0)+card("✍️","Mains","લેખન · MCQ પેપર · વર્ષ મુજબ",R("ps","old","mains"),0),ch:78,root:1};
   var pr=s2==="prelims";
   if(!e2){
    var ee=pr?["gpsc","gsssb","gpssb","cce_prelim","psi","constable","tet1","tet2","tats","tathss"]:["gpsc","cce_cbrt","cce_written","psi"];
    return{sub:"Old Papers · "+(pr?"Prelims":"Mains"),bg:"old",body:grid(ee.map(function(i){var o=exOf(i);return[o.n+"<br>"+o.sub,"",R("ps","old",s2,i)];}),2)};
   }
   var ex2=exOf(e2),bs="ps/old/"+s2+"/"+e2;
   if(!y2){var ys=YEARS.slice();kids(bs).forEach(function(x){if(ys.indexOf(x)<0)ys.unshift(x);});ys.sort().reverse();var h8="";ys.forEach(function(y){h8+=row(y+(pr?" · Prelims":" · Mains"),R("ps","old",s2,e2,y));});return{sub:ex2.n+" "+ex2.sub+" · વર્ષ",bg:"old",body:h8};}
   return{sub:ex2.n+" · "+y2,bg:"old",body:itemsHTML(bs+"/"+y2,["પેપર PDF · "+y2,"Answer Key · "+y2,"ઓનલાઇન ટેસ્ટ · "+y2,"વિડિયો સોલ્યુશન · "+y2])};
  }
  return{sub:"",bg:"gs",body:'<div class="gjE">—</div>'};
 }

 /* ===================== PAGE SHELL ===================== */
 var CSS="#dashboard #student-gj.rwPg{max-width:none!important;margin:0!important;width:100%!important;border-radius:0!important;background-color:#0a2a6e;background-repeat:no-repeat!important;background-size:cover!important;background-position:center top!important;background-attachment:fixed!important;font-size:"+U(16)+";padding-left:"+U(8)+"!important;padding-right:"+U(8)+"!important;padding-bottom:"+U(84)+"!important;color:#14305c}"+
 "#student-gj .gjBk{position:absolute;left:"+U(8)+";top:"+U(8)+";z-index:3;width:"+U(34)+";height:"+U(34)+";border-radius:50%;border:"+U(1.5)+" solid #d9a93a;background:rgba(10,30,70,.78);color:#ffe9a8;font-size:"+U(22)+";line-height:1;display:flex;align-items:center;justify-content:center;padding:0}"+
 "#student-gj .gjSub{margin:0 0 "+U(8)+";text-align:center;font-weight:800;font-size:"+U(16)+";color:#3a2300;background:linear-gradient(#e8bf55,#b8860b);border-radius:"+U(10)+";padding:"+U(5)+" "+U(10)+";box-shadow:0 1px 4px #0004}"+
 "#student-gj .gjTm{text-align:center;margin:"+U(-2)+" 0 "+U(8)+"}#student-gj .gjTm span{display:inline-block;background:linear-gradient(#7a1420,#5a0d17);color:#ffe9a8;border:"+U(1.5)+" solid #d9a93a;border-radius:"+U(20)+";padding:"+U(3)+" "+U(14)+";font-size:"+U(12.5)+";font-weight:800;box-shadow:0 2px 6px #0004}"+
 "#student-gj .gjC{display:flex;align-items:center;gap:"+U(12)+";background:#fff;border:"+U(2)+" solid #d9a93a;border-radius:"+U(16)+";padding:0 "+U(14)+";height:var(--ch,"+U(58)+");margin:0 0 "+U(12)+";box-shadow:0 2px 6px rgba(0,0,0,.25);cursor:pointer}"+
 "#student-gj .gjC i{font-style:normal;font-size:"+U(27)+"}#student-gj .gjC>div{flex:1;min-width:0}#student-gj .gjC b{display:block;font-size:"+U(19)+";line-height:1.05}#student-gj .gjC small{display:block;line-height:1.1;font-size:"+U(13)+";color:#667}#student-gj .gjC u{text-decoration:none;color:#b8860b;font-size:"+U(22)+"}"+
 "#student-gj .gjPro{display:inline-block;margin-left:"+U(6)+";background:#d9a93a;color:#3a2300;font-size:"+U(9.5)+";font-weight:800;border-radius:"+U(6)+";padding:1px "+U(6)+";vertical-align:middle}"+
 "#student-gj .gjR{display:flex;align-items:center;gap:"+U(8)+";background:#fff;border:1px solid #d9a93a;border-radius:"+U(12)+";padding:"+U(12)+" "+U(13)+";margin:0 0 "+U(7)+";font-size:"+U(19.5)+";font-weight:700;cursor:pointer}#student-gj .gjR b{flex:1}#student-gj .gjR small{color:#667;font-size:"+U(11)+"}#student-gj .gjR u{text-decoration:none;color:#b8860b;font-size:"+U(18)+"}"+
 "#student-gj .gjS{margin:"+U(6)+" 0 "+U(5)+";padding:"+U(3)+" "+U(12)+";border-radius:"+U(10)+";background:linear-gradient(#d9a93a,#b8860b);color:#3a2300;font-weight:800;font-size:"+U(12.5)+"}"+
 "#student-gj .gjG{display:grid;gap:"+U(12)+";margin:0 0 "+U(4)+"}#student-gj .g3{grid-template-columns:repeat(3,1fr)}#student-gj .g2{grid-template-columns:repeat(2,1fr)}"+
 "#student-gj .gjB{background:#fff;border:"+U(2)+" solid #d9a93a;border-radius:"+U(13)+";padding:"+U(7)+" "+U(4)+";text-align:center;font-weight:800;font-size:"+U(18.5)+";min-height:"+U(50)+";display:flex;flex-direction:column;justify-content:center;box-shadow:0 2px 5px rgba(0,0,0,.2);cursor:pointer;line-height:1.2}#student-gj .gjB small{font-weight:600;font-size:"+U(11)+";color:#667;margin-top:2px}"+
 "#student-gj .gjSm{display:flex;gap:"+U(6)+";margin:0;position:fixed;left:"+U(8)+";right:"+U(8)+";z-index:5}#student-gj .gjSm div{flex:1;background:#14305c;color:#ffe9a8;border-radius:"+U(10)+";height:"+U(42)+";display:flex;align-items:center;justify-content:center;font-size:"+U(17)+";font-weight:800;cursor:pointer;text-align:center}"+
 "#student-gj .gjTb{display:flex;gap:"+U(8)+";margin:0 0 "+U(8)+"}#student-gj .gjTb div{flex:1;text-align:center;padding:"+U(9)+" 0;border-radius:"+U(12)+";font-weight:800;font-size:"+U(15.5)+";background:#0a2a6e;border:"+U(2)+" solid #d9a93a;color:#ffe9a8;cursor:pointer}#student-gj .gjTb .on{background:#d9a93a;color:#3a2300}"+
 "#student-gj .gjD{display:flex;gap:"+U(7)+";margin:0 0 "+U(6)+"}#student-gj .gjD div{flex:1;background:#fff;border-radius:"+U(11)+";text-align:center;padding:"+U(6)+" 0;border:1px solid #d9a93a;cursor:pointer}#student-gj .gjD b{display:block;font-size:"+U(16)+"}#student-gj .gjD small{font-size:"+U(10)+";color:#777}#student-gj .gjD .on{background:#d9a93a;color:#3a2300}"+
 "#student-gj .gjCal{position:relative;display:block;background:#fff;border:"+U(2)+" solid #d9a93a;border-radius:"+U(12)+";text-align:center;font-weight:800;font-size:"+U(13)+";padding:"+U(9)+" 0;margin:0 0 "+U(6)+";overflow:hidden}#student-gj .gjCal input{position:absolute;inset:0;opacity:0;width:100%;height:100%}"+
 "#student-gj .gjI{display:flex;align-items:center;gap:"+U(8)+";background:#fff;border:1px solid #d9a93a;border-radius:"+U(12)+";padding:"+U(10)+" "+U(12)+";margin:0 0 "+U(7)+"}#student-gj .gjIt{flex:1;min-width:0}#student-gj .gjIt b{display:block;font-size:"+U(16)+"}#student-gj .gjIt small{display:block;font-size:"+U(11.5)+";color:#778}#student-gj .gjA{display:flex;gap:"+U(6)+";flex:none}#student-gj .gjI.demo{opacity:.82;border-style:dashed}"+
 "#student-gj .gjP,#student-gj .gjQ{border:0;border-radius:"+U(10)+";background:#0b3a95;color:#fff;font-weight:800;font-size:"+U(13.5)+";padding:"+U(8)+" "+U(11)+";text-decoration:none;cursor:pointer}#student-gj .gjQ{background:#d9a93a;color:#3a2300}#student-gj .gjMute{font-size:"+U(11)+";color:#8a7a45;font-weight:700}"+
 "#student-gj .gjE{text-align:center;color:#fff;padding:"+U(20)+" 0;font-weight:700}#student-gj .gjNote{background:#fff7dc;border:1px solid #d9a93a;border-radius:"+U(10)+";padding:"+U(9)+" "+U(11)+";font-size:"+U(12.5)+";margin:0 0 "+U(8)+"}#student-gj .gjSub2{text-align:center;font-weight:800;margin:0 0 "+U(6)+"}"+
 "#student-gj .gjT3{display:flex;gap:"+U(8)+";margin:0 0 "+U(6)+"}#student-gj .gjT3 div{flex:1;background:#fff;border:"+U(2)+" solid #d9a93a;border-radius:"+U(16)+";text-align:center;padding:"+U(7)+" 2px "+U(6)+";box-shadow:0 3px 7px rgba(0,0,0,.25);cursor:pointer}#student-gj .gjT3 i{display:block;font-style:normal;font-size:"+U(24)+"}#student-gj .gjT3 b{display:block;font-size:"+U(15.5)+"}#student-gj .gjT3 small{font-size:"+U(10)+";color:#667}"+
 "#student-gj .gjWide{background:linear-gradient(#ee3a3a,#a51212);color:#fff;text-align:center;font-weight:800;font-size:"+U(15.5)+";border-radius:"+U(13)+";border:"+U(2)+" solid #f3a;padding:"+U(8)+" 0;margin:"+U(4)+" 0 "+U(2)+";box-shadow:0 2px 6px rgba(0,0,0,.3);cursor:pointer}"+
 "#rwGv .gl{display:none}#rwGv.all .gl{display:block;flex:0 0 100%;font-size:calc(var(--u)*11);font-weight:800;color:#ffd75a;margin:calc(var(--u)*3) 0 0}#rwGv:not(.all) .mx{display:none}";
 function injectCss(){if($("gjCss"))return;var s=document.createElement("style");s.id="gjCss";s.textContent=CSS;document.head.appendChild(s);}

 function gjEl(){
  var el=$("student-gj");if(el)return el;
  var d=$("dashboard");if(!d)return null;
  injectCss();
  el=document.createElement("div");el.id="student-gj";el.className="rwPg hidden";d.appendChild(el);
  el.addEventListener("click",function(ev){
   var t=ev.target,q;
   if(t.closest("input[type=date]"))return;
   if((q=t.closest(".gjBk"))){history.back();return;}
   if((q=t.closest("[data-go]"))&&el.contains(q)){showStudentSection(q.getAttribute("data-go"));return;}
   if((q=t.closest("[data-sv]"))&&el.contains(q)){if(window.rwOpenView)rwOpenView(q.getAttribute("data-sv"),q.getAttribute("data-n"));return;}
   if((q=t.closest("[data-st]"))&&el.contains(q)){try{startExam(Number(q.getAttribute("data-st")));}catch(e){toast("ટેસ્ટ ખુલી નહીં");}return;}
   if((q=t.closest("[data-demo]"))&&el.contains(q)){toast("નમૂનો — અસલી ફાઇલ એડમિન મૂકશે");return;}
  });
  el.addEventListener("change",function(ev){
   var i=ev.target;
   if(i&&i.type==="date"&&i.value){var b=(i.getAttribute("data-base")||"").split("~").map(function(x){return decodeURIComponent(x);});showStudentSection(R.apply(null,b.concat([i.value])));}
  });
  return el;
 }
 function bgShift(){var sc=Math.max(window.innerWidth/819,window.innerHeight/1920);return Math.max(0,Math.min(115,Math.floor(1920*sc-window.innerHeight)));}
  function bgPos(k){var f=BGR[k]||.29,sc=Math.max(window.innerWidth/819,window.innerHeight/1920),ov=Math.floor(1920*sc-window.innerHeight);return Math.max(0,Math.min(ov,Math.round(f*1920*sc-150*sc/.503)));}
  function padTop(k,many){var f=BGR[k]||.29,sc=Math.max(window.innerWidth/819,window.innerHeight/1920);return Math.max(24*window.innerWidth/412,Math.round(f*1920*sc-bgPos(k)-(many?30:50)*sc/.503));}
 function draw(sec){
  var el=gjEl();if(!el)return;
  var p=sec.split("~").slice(1).map(function(x){try{return decodeURIComponent(x);}catch(e){return x;}});
  var r;
  try{
   if(p[0]==="ex")r=pageEx(p.slice(1));
   else if(p[0]==="dq")r=pageDq(p.slice(1));
   else if(p[0]==="ca")r=pageCa(p.slice(1));
   else if(p[0]==="ps")r=pagePs(p.slice(1));
   else r={sub:"",bg:"gpsc",body:'<div class="gjE">—</div>'};
  }catch(err){r={sub:"",bg:"gpsc",body:'<div class="gjE">પેજ ખુલ્યું નહીં.</div>'};}
  var bgk=r.bg;
  el.style.backgroundImage='url("'+bgFile(bgk)+'")';
  el.style.setProperty("background-position","center -"+bgPos(bgk)+"px","important");
  el.style.setProperty("padding-top",padTop(bgk,r.many)+"px","important");
  var tm="";
  if(r.timer){var ed=examDate(r.timer);if(ed){var dl=Math.ceil((new Date(ed+"T23:59:59").getTime()-Date.now())/86400000);if(dl>=0)tm='<div class="gjTm"><span>⏳ પરીક્ષાને '+dl+' દિવસ બાકી</span></div>';}}
  el.style.setProperty("--ch",r.ch?U(r.many?44:Math.max(48,Math.min((r.ch||60)-2,58))):U(52));
  el.innerHTML='<button type="button" class="gjBk">‹</button>'+tm+''+r.body;
  function lay(){var k=window.innerWidth/412,sm=el.querySelector('.gjSm'),n=$('jnvNav');if(!sm)return;if(n){var rc=n.getBoundingClientRect();if(rc.height>0)sm.style.bottom=Math.max(0,window.innerHeight-rc.top+30*k)+'px';}
   var cs=el.querySelectorAll('.gjC');if(cs.length<3)return;var st=sm.getBoundingClientRect().top,t0=cs[0].getBoundingClientRect().top+($("dashboard")?$("dashboard").scrollTop:0)+(el.scrollTop||0),nn=cs.length,g=(nn>8?10:nn>7?13:16)*k,h=(st-6*k-t0-g*(nn-1))/nn;if(!(h>0))return;var tight=h<38*k;h=Math.max(38*k,Math.min(h,80*k));el.style.setProperty('padding-bottom',tight?(window.innerHeight-st+12*k)+'px':'','important');
   for(var q=0;q<nn;q++){cs[q].style.height=h+'px';cs[q].style.marginBottom=(q<nn-1?g:0)+'px';var b=cs[q].querySelector('b'),s2=cs[q].querySelector('small');if(b)b.style.fontSize=Math.max(18*k,Math.min(h*.43,28*k))+'px';if(s2)s2.style.fontSize=Math.max(12.5*k,Math.min(h*.24,17*k))+'px';}}
  window.__gjLay=lay;if(!window.__gjRs){window.__gjRs=1;window.addEventListener('resize',function(){var e2=gjEl();if(e2&&!e2.classList.contains('hidden')&&window.__gjLay)setTimeout(window.__gjLay,60);});}
  lay();[50,200,500,1000].forEach(function(t){setTimeout(function(){if(!el.classList.contains('hidden'))lay();},t);});

 }
 function show(sec){
  var el=gjEl(),d=$("dashboard");if(!el)return;
  el.classList.remove("hidden");if(d){d.classList.add("rwpg");d.scrollTop=0;}
  draw(sec);
  function top(){try{window.scrollTo(0,0);var se=document.scrollingElement;if(se)se.scrollTop=0;document.body.scrollTop=0;}catch(e){}if(d)d.scrollTop=0;el.scrollTop=0;}
  top();try{requestAnimationFrame(top);}catch(e){}[60,150,300,600,1000].forEach(function(t){setTimeout(top,t);});
  load(function(){if(!el.classList.contains("hidden")){draw(sec);top();}},false);
 }
 var RS0=window.renderStudentSection;
 window.renderStudentSection=function(sec){
  var isG=typeof sec==="string"&&sec.indexOf("gj~")===0,el=$("student-gj");
  if(el&&!isG)el.classList.add("hidden");
  RS0.apply(this,arguments);
  if(isG)show(sec);
 };

 /* ===================== GOVT DASHBOARD (home) ===================== */
 var RG0=window.rwGv;
 window.rwGv=function(on){
  if(RG0)RG0.apply(this,arguments);
  if(!on)return;
  var gw=$("rwGv");if(!gw)return;
  injectCss();
  function ex(e){return '<button type="button" class="ex'+(e.top?'':' mx')+'" style="--k:'+e.col+'" data-gj="'+R("ex",e.id)+'"><i>'+e.ic+'</i><b>'+e.n+'</b><small>'+e.sub+'</small><em>'+(e.st.length>1?e.st.length+" Stages":"Open")+'</em></button>';}
  function sb(ic,nm,go){return '<button type="button" class="sb" data-gj="'+go+'"><i>'+ic+'</i>'+nm+'</button>';}
  var gx="",lastG=-1;
  EX.forEach(function(e){if(e.g!==lastG){gx+='<div class="gl">'+GRP[e.g]+'</div>';lastG=e.g;}gx+=ex(e);});
  var lv=liveText()||(DEMO?"New Recruitment: Talati 2026 · Apply now ›":"");
  gw.innerHTML='<div class="gh">🎯 Choose Your Exam<span data-all="1">View all ›</span></div><div class="gx">'+gx+'</div>'+
   (lv?'<button type="button" class="lv" data-gj="news"><b>LIVE</b><span id="gjLive">'+esc(lv)+'</span></button>':'')+
   '<div class="gh">⚡ Today\'s Practice</div><div class="tw"><button type="button" class="tc t1" data-gj="'+R("dq")+'">❓ Daily Question<small>(MCQ / Mains)</small></button><button type="button" class="tc t2" data-gj="'+R("ca")+'">📰 Current Affairs<small>(Cards · Image · PDF)</small></button></div>'+
   '<div class="gh">📚 Prepare by Subject</div><div class="sg">'+
   sb("🏛️","General<br>Studies",R("ps","gs"))+sb("➗","Maths",R("ps","maths"))+sb("🧠","Reasoning",R("ps","rsn"))+sb("📖","Gujarati",R("ps","guj"))+
   sb("🔤","English",R("ps","eng"))+sb("🖥️","OMR · CBRT<br>Mock Test",R("ps","omr"))+sb("✍️","Writing · Mains<br>Mock Test",R("ps","writing"))+sb("📑","Old Papers<br>MCQ · Mains",R("ps","old"))+'</div>';
  gw.classList.remove("all");
  if(!gw._gj){
   gw._gj=1;
   gw.addEventListener("click",function(ev){
    var a=ev.target.closest?ev.target.closest("[data-all]"):null;
    if(a){var on2=gw.classList.toggle("all");a.textContent=on2?"Show less ‹":"View all ›";return;}
    var b=ev.target.closest?ev.target.closest("[data-gj]"):null;
    if(b&&gw.contains(b)){var g=b.getAttribute("data-gj");showStudentSection(g);}
   });
  }
  load(function(){var l=$("gjLive");var t=liveText();if(l&&t)l.textContent=t;},false);
 };
})();

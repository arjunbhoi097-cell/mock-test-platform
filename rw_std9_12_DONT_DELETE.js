/* =====================================================================
   REAL WORLD · ધોરણ 9 · 10 · 11 · 12  (student dashboard pages)
   File: rw_std9_12_DONT_DELETE.js   — આ ફાઇલ ડિલીટ ન કરો
   student.html માં </body> પહેલાં (JEE-NEET ની લાઇન પછી) આ એક લાઇન મૂકો:
     <script src="rw_std9_12_DONT_DELETE.js"></script>
   DEMO = true  → એડમિન કંઈ ન મૂકે ત્યાં સુધી "નમૂનો" દેખાય. પછી false કરો.
   એડમિન: content, dash = std9 | std10 | std11 | std12, type = "jn", place:
     <dash>/<વિષય>/<books|notes>            (વિષય પેજ)
     <dash>/<video|mcq|written|mains|mock|revision|practical>/<વિષય>
     <dash>/papers/<વિષય>/<વર્ષ>
   વિષય: std9,10 = maths|science|english|social ; std11,12 = physics|chemistry|maths|biology
   ટેસ્ટ: subject = "st:" + place
   ===================================================================== */
(function(){
 "use strict";
 var DEMO = true;

 function $(i){return document.getElementById(i);}
 function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
 function R(){return "st~"+Array.prototype.slice.call(arguments).filter(function(x){return x!==""&&x!=null;}).map(function(x){return encodeURIComponent(x);}).join("~");}
 function U(n){return "calc(var(--u)*"+n+")";}
 function pad2(n){return n<10?"0"+n:""+n;}
 function ymd(d){return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate());}
 function today(){return ymd(new Date());}
 function addDays(n){var d=new Date();d.setDate(d.getDate()+n);return d;}
 var DN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],MN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 function niceDate(s){var p=(s||"").split("-");if(p.length<3)return s||"";return Number(p[2])+" "+MN[Number(p[1])-1]+" "+p[0];}
 function toast(m){
  var t=$("stToast");
  if(!t){t=document.createElement("div");t.id="stToast";t.setAttribute("style","position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:9200;max-width:86vw;padding:9px 16px;border-radius:99px;background:#062f37;color:#fff;border:1.5px solid #ffd45a;font:700 13px system-ui,sans-serif;text-align:center;display:none");document.body.appendChild(t);}
  t.textContent=m;t.style.display="block";clearTimeout(t._t);t._t=setTimeout(function(){t.style.display="none";},1800);
 }



 /* ---------- backgrounds ---------- */
 var W=1080,H=2400,F=.284;
 var SUBJ9={maths:["📐","ગણિત"],science:["🔬","વિજ્ઞાન"],english:["🔤","અંગ્રેજી"],social:["🌍","સામાજિક વિજ્ઞાન"]};
 var SUBJ11={physics:["⚛️","ફિઝિક્સ"],chemistry:["🧪","કેમેસ્ટ્રી"],maths:["📐","ગણિત"],biology:["🧬","બાયોલોજી"]};
 var PRAC=["physics","chemistry","biology"];
 var KIND={
  video:["🎬","વિડિયો લેક્ચર"],mcq:["📑","પ્રકરણ MCQ"],written:["✍️","લેખન કૌશલ્ય ટેસ્ટ"],mains:["✍️","Mains / Written"],
  mock:["📝","ફુલ મોક ટેસ્ટ"],revision:["🧮","સૂત્ર રિવિઝન"],practical:["🔬","Practical"],papers:["📚","જૂના પેપર"]
 };
 var YEARS=["2025","2024","2023","2022","2021","2020"];
 function isLow(n){return n==="std9"||n==="std10";}
 function subjOf(n){return isLow(n)?SUBJ9:SUBJ11;}
 function bgFor(n,k){
  var key=k==="mcq"?"practice_mcq":k;
  return {file:n+"_"+key+"_bg.webp",f:F};
 }

 /* ---------- cloud items ---------- */
 var JN={},JNT={},JNP={};
 function load(d,cb,force){
  if(typeof db==="undefined"||!db){cb();return;}
  var now=Date.now();
  if(!force&&JNT[d]&&now-JNT[d]<45000){cb();return;}
  if(JNP[d]){JNP[d].push(cb);return;}
  JNP[d]=[cb];
  var n=2;
  function fin(){if(--n)return;JNT[d]=Date.now();var p=JNP[d];JNP[d]=null;p.forEach(function(f){try{f();}catch(e){}});}
  try{
   db.collection("content").where("dash","==",d).get().then(function(s){var a=[];s.forEach(function(x){var o=x.data();o.id=x.id;a.push(o);});JN[d]=a;fin();}).catch(function(){fin();});
  }catch(e){fin();}
  try{
   db.collection("tests").get().then(function(s){var a=[];s.forEach(function(x){a.push(x.data());});try{localStorage.setItem("rwTestsAll",JSON.stringify(a));}catch(e){}fin();}).catch(function(){fin();});
  }catch(e){fin();}
 }
 function items(d,place){
  var a=(JN[d]||[]).filter(function(x){return x.type==="jn"&&x.place===place;});
  a.sort(function(p,q){return((p.order||0)-(q.order||0))||((q.createdAt||0)-(p.createdAt||0));});
  return a;
 }
 function kids(d,prefix){
  var o={},out=[];
  (JN[d]||[]).forEach(function(x){if(x.type==="jn"&&x.place&&x.place.indexOf(prefix+"/")===0){var k=x.place.slice(prefix.length+1).split("/")[0];if(k&&!o[k]){o[k]=1;out.push(k);}}});
  return out;
 }
 function tests(d,place){
  var all=[];try{all=window.getTests?getTests():[];}catch(e){}
  var o=[];all.forEach(function(t,i){if(t.subject==="st:"+place)o.push({t:t,i:i});});return o;
 }
 /* ---------- link helpers ---------- */
 function ytId(u){var m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{6,})/);return m?m[1]:"";}
 function drId(u){var m=u.match(/drive\.google\.com\/file\/d\/([\w-]+)/)||u.match(/drive\.google\.com\/(?:open|uc)\?(?:.*&)?id=([\w-]+)/);return m?m[1]:"";}
 function btns(x){
  var u=(x.url||"").trim(),y=ytId(u),dr=drId(u);
  if(!u)return '<span class="jnMute">ટૂંક સમયમાં</span>';
  var tl=esc(x.title||"");
  if(y)return '<button type="button" class="jnP" data-sv="https://www.youtube.com/embed/'+y+'?rel=0" data-n="'+tl+'">▶ જુઓ</button>';
  if(dr)return '<button type="button" class="jnP" data-sv="https://drive.google.com/file/d/'+dr+'/preview" data-n="'+tl+'">👁 જુઓ</button><a class="jnQ" target="_blank" rel="noopener" href="https://drive.google.com/uc?export=download&id='+dr+'">⬇</a>';
  return '<a class="jnP" target="_blank" rel="noopener" href="'+esc(u)+'">↗ ખોલો</a>';
 }
 var ICON={pdf:"📄",video:"🎥",image:"🖼️",test:"📝",link:"🔗",note:"📝"};
 function itemsHTML(d,place,ph){
  var a=items(d,place),t=tests(d,place),h="";
  t.forEach(function(o){h+='<div class="jnI"><div class="jnIt"><b>📝 '+esc(o.t.name)+'</b><small>'+(o.t.totalQuestions||"")+' પ્રશ્ન · '+(o.t.time||"")+' મિનિટ</small></div><div class="jnA"><button type="button" class="jnP" data-st="'+o.i+'">▶ ટેસ્ટ</button></div></div>';});
  a.forEach(function(x){
   h+='<div class="jnI"><div class="jnIt"><b>'+(ICON[x.kind||x.ftype]||"📄")+" "+esc(x.title)+'</b><small>'+(x.date?niceDate(x.date):"")+'</small></div><div class="jnA">'+btns(x)+'</div></div>';
  });
  if(!a.length&&!t.length){
   if(DEMO){(ph||["નમૂનો 1","નમૂનો 2","નમૂનો 3"]).forEach(function(n){h+='<div class="jnI demo" data-demo="1"><div class="jnIt"><b>'+esc(n)+'</b><small>નમૂનો · અસલી ફાઇલ એડમિન મૂકશે</small></div><div class="jnA"><span class="jnMute">નમૂનો</span></div></div>';});}
   else h+='<div class="jnE">હજી કંઈ મૂક્યું નથી.</div>';
  }
  return h;
 }

 /* ---------- ui blocks ---------- */
 function sec(t){return '<div class="jnS">'+t+'</div>';}
 function card(ic,t,s,go){return '<div class="jnC" data-go="'+go+'"><i>'+ic+'</i><div><b>'+t+'</b>'+(s?'<small>'+s+'</small>':'')+'</div><u>›</u></div>';}
 function row(t,go,s){return '<div class="jnR" data-go="'+go+'"><b>'+t+'</b>'+(s?'<small>'+s+'</small>':'')+'<u>›</u></div>';}


 /* ===================== PAGES ===================== */
 var CH={
  maths:["સંખ્યા પદ્ધતિ","બહુપદી","યામ ભૂમિતિ","રેખાઓ અને ખૂણા","ત્રિકોણ"],
  science:["આપણી આસપાસનું દ્રવ્ય","પરમાણુ અને અણુ","કોષ: જીવનનો પાયો","ગતિ","ધ્વનિ"],
  english:["Grammar","Reading Comprehension","Writing Skills","Poem","Prose"],
  social:["ભારતનો ઇતિહાસ","ભૂગોળ","લોકશાહી","અર્થશાસ્ત્ર","પર્યાવરણ"],
  physics:["ગતિ","બળ અને ગતિના નિયમો","કાર્ય અને ઊર્જા","પ્રકાશ","વિદ્યુત"],
  chemistry:["તત્વોનું વર્ગીકરણ","રાસાયણિક બંધન","એસિડ અને બેઝ","કાર્બન સંયોજનો","દ્રાવણ"],
  biology:["કોષ","વનસ્પતિ સૃષ્ટિ","પ્રાણી સૃષ્ટિ","આનુવંશિકતા","માનવ શરીર"]
 };
 function demoRows(kind,sn,key){
  var a=[],i,ch=CH[key]||[];
  var lab={books:"પુસ્તક",notes:"નોટ્સ",video:"વિડિયો લેક્ચર",mcq:"MCQ ટેસ્ટ",written:"લેખન ટેસ્ટ",mains:"Mains ટેસ્ટ",mock:"મોક ટેસ્ટ",revision:"સૂત્ર રિવિઝન",practical:"પ્રયોગ"}[kind]||"નમૂનો";
  if(kind==="mock"){for(i=1;i<=3;i++)a.push(sn+" · "+lab+" "+i);return a;}
  if(kind==="books"){return[sn+" · GSEB પાઠ્યપુસ્તક",sn+" · સંદર્ભ પુસ્તક",sn+" · સૂત્ર પુસ્તિકા"];}
  for(i=0;i<5;i++)a.push((ch[i]||("પ્રકરણ "+(i+1)))+" · "+lab);
  return a;
 }
 function pageSt(p){
  var n=p[0],pg=p[1],S=subjOf(n),h="",std=n.replace("std","");
  var tag="ધોરણ "+std;
  if(!pg)pg=Object.keys(S)[0];
  /* વિષય પેજ: પુસ્તકો / નોટ્સ */
  if(S[pg]){
   var kk=p[2];
   if(!kk){
    h+=card("📚","પુસ્તકો","PDF · E-Books",R(n,pg,"books"))+card("📝","નોટ્સ","પ્રકરણ મુજબ નોટ્સ",R(n,pg,"notes"));
    return{bg:bgFor(n,pg),body:h};
   }
   var nm=kk==="books"?"પુસ્તકો":"નોટ્સ";
   return{bg:bgFor(n,pg),body:sec(S[pg][0]+" "+S[pg][1]+" · "+nm)+itemsHTML(n,n+"/"+pg+"/"+kk,demoRows(kk,S[pg][1],pg))};
  }
  var K=KIND[pg]?pg:"video",s=p[2],ks=KIND[K];
  var subs=Object.keys(S);
  if(K==="practical")subs=PRAC;
  if(K==="revision"&&!isLow(n))K="video";
  if(!s){
   subs.forEach(function(x){h+=card(S[x][0],S[x][1],"ખોલો",R(n,K,x));});
   return{bg:bgFor(n,K),body:h};
  }
  if(!S[s])s=subs[0];
  if(K==="papers"){
   var y=p[3];
   if(!y){
    var ys=YEARS.slice();kids(n,n+"/papers/"+s).forEach(function(x){if(ys.indexOf(x)<0)ys.unshift(x);});ys.sort().reverse();
    ys.forEach(function(v){h+=row((isLow(n)?"પેપર ":"Board પેપર ")+v,R(n,"papers",s,v),"Answer Key");});
    return{bg:bgFor(n,K),body:sec(S[s][0]+" "+S[s][1]+" · જૂના પેપર")+h};
   }
   return{bg:bgFor(n,K),body:sec("📄 "+S[s][1]+" · "+y)+itemsHTML(n,n+"/papers/"+s+"/"+y,["પેપર PDF · "+y,"Answer Key · "+y,"ઓનલાઇન ટેસ્ટ · "+y,"વિડિયો સોલ્યુશન · "+y])};
  }
  return{bg:bgFor(n,K),body:sec(S[s][0]+" "+S[s][1]+" · "+ks[1])+itemsHTML(n,n+"/"+K+"/"+s,demoRows(K,S[s][1],s))};
 }

 /* ===================== PAGE SHELL ===================== */
 var CSS="#dashboard #student-st.rwPg{max-width:none!important;margin:0!important;width:100%!important;border-radius:0!important;background-color:#cfe6ff;background-repeat:no-repeat!important;background-size:cover!important;background-position:center top!important;background-attachment:fixed!important;font-size:"+U(16)+";padding-bottom:"+U(100)+"!important;color:#14305c}"+
 "#student-st .jnBk{position:absolute;left:"+U(8)+";top:"+U(8)+";z-index:3;width:"+U(34)+";height:"+U(34)+";border-radius:50%;border:"+U(1.5)+" solid #d9a93a;background:rgba(10,30,70,.78);color:#ffe9a8;font-size:"+U(22)+";line-height:1;display:flex;align-items:center;justify-content:center;padding:0}"+
 "#student-st .jnTm{text-align:center;margin:0 0 "+U(6)+"}#student-st .jnTm span{display:inline-block;background:linear-gradient(#7a1420,#5a0d17);color:#ffe9a8;border:"+U(1.5)+" solid #d9a93a;border-radius:"+U(20)+";padding:"+U(3)+" "+U(14)+";font-size:"+U(13)+";font-weight:800}"+
 "#student-st .jnC{display:flex;align-items:center;gap:"+U(12)+";background:#fff;border:"+U(2)+" solid #d9a93a;border-radius:"+U(16)+";padding:0 "+U(14)+";height:"+U(58)+";margin:0 0 "+U(11)+";box-shadow:0 2px 6px rgba(0,0,0,.22);cursor:pointer}"+
 "#student-st .jnC i{font-style:normal;font-size:"+U(27)+"}#student-st .jnC>div{flex:1;min-width:0}#student-st .jnC b{display:block;font-size:"+U(19)+";line-height:1.1}#student-st .jnC small{display:block;line-height:1.15;font-size:"+U(13)+";color:#667}#student-st .jnC u{text-decoration:none;color:#b8860b;font-size:"+U(22)+"}"+
 "#student-st .jnR{display:flex;align-items:center;gap:"+U(8)+";background:#fff;border:1px solid #d9a93a;border-radius:"+U(12)+";padding:"+U(12)+" "+U(13)+";margin:0 0 "+U(8)+";font-size:"+U(18.5)+";font-weight:700;cursor:pointer}#student-st .jnR b{flex:1}#student-st .jnR small{color:#667;font-size:"+U(11)+"}#student-st .jnR u{text-decoration:none;color:#b8860b;font-size:"+U(18)+"}"+
 "#student-st .jnS{margin:"+U(6)+" 0 "+U(6)+";padding:"+U(4)+" "+U(12)+";border-radius:"+U(10)+";background:linear-gradient(#d9a93a,#b8860b);color:#3a2300;font-weight:800;font-size:"+U(14)+"}"+
 "#student-st .jnD{display:flex;gap:"+U(7)+";margin:0 0 "+U(6)+"}#student-st .jnD div{flex:1;background:#fff;border-radius:"+U(11)+";text-align:center;padding:"+U(6)+" 0;border:1px solid #d9a93a;cursor:pointer}#student-st .jnD b{display:block;font-size:"+U(16)+"}#student-st .jnD small{font-size:"+U(10)+";color:#777}#student-st .jnD .on{background:#d9a93a;color:#3a2300}"+
 "#student-st .jnCal{position:relative;display:block;background:#fff;border:"+U(2)+" solid #d9a93a;border-radius:"+U(12)+";text-align:center;font-weight:800;font-size:"+U(13)+";padding:"+U(9)+" 0;margin:0 0 "+U(6)+";overflow:hidden}#student-st .jnCal input{position:absolute;inset:0;opacity:0;width:100%;height:100%}"+
 "#student-st .jnI{display:flex;align-items:center;gap:"+U(8)+";background:#fff;border:1px solid #d9a93a;border-radius:"+U(12)+";padding:"+U(10)+" "+U(12)+";margin:0 0 "+U(7)+"}#student-st .jnIt{flex:1;min-width:0}#student-st .jnIt b{display:block;font-size:"+U(16)+"}#student-st .jnIt small{display:block;font-size:"+U(11.5)+";color:#778}#student-st .jnA{display:flex;gap:"+U(6)+";flex:none;align-items:center}#student-st .jnI.demo{opacity:1;border-style:dashed}#student-st .jnSc{font-size:"+U(16)+";color:#0b3a95}"+
 "#student-st .jnP,#student-st .jnQ{border:0;border-radius:"+U(10)+";background:#0b3a95;color:#fff;font-weight:800;font-size:"+U(13.5)+";padding:"+U(8)+" "+U(11)+";text-decoration:none;cursor:pointer}#student-st .jnQ{background:#d9a93a;color:#3a2300}#student-st .jnMute{font-size:"+U(11)+";color:#8a7a45;font-weight:700}"+
 "#student-st .jnE{text-align:center;color:#14305c;padding:"+U(20)+" 0;font-weight:700}#student-st .jnNote{background:#fff7dc;border:1px solid #d9a93a;border-radius:"+U(10)+";padding:"+U(8)+" "+U(11)+";font-size:"+U(12.5)+";margin:0 0 "+U(8)+"}"+
 "#student-st .jnSts{display:flex;gap:"+U(8)+";margin:0 0 "+U(8)+"}#student-st .jnSt{flex:1;background:#fff;border:"+U(2)+" solid #d9a93a;border-radius:"+U(14)+";text-align:center;padding:"+U(7)+" 2px;box-shadow:0 2px 6px rgba(0,0,0,.2)}#student-st .jnSt i{display:block;font-style:normal;font-size:"+U(22)+"}#student-st .jnSt b{display:block;font-size:"+U(20)+"}#student-st .jnSt small{font-size:"+U(11)+";color:#667}";
 function injectCss(){if($("stCss"))return;var s=document.createElement("style");s.id="stCss";s.textContent=CSS;document.head.appendChild(s);}

 function stEl(){
  var el=$("student-st");if(el)return el;
  var d=$("dashboard");if(!d)return null;
  injectCss();
  el=document.createElement("div");el.id="student-st";el.className="rwPg hidden";d.appendChild(el);
  el.addEventListener("click",function(ev){
   var t=ev.target,q;
   if(t.closest("input[type=date]"))return;
   if((q=t.closest(".jnBk"))){history.back();return;}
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
function padTop(b){
  var sc=Math.max(window.innerWidth/W,window.innerHeight/H);
  return Math.round(b.f*H*sc+6*window.innerWidth/412);
 }
 var CURR="";
 function draw(sec){
  var el=stEl();if(!el)return;
  var p=sec.split("~").slice(1).map(function(x){try{return decodeURIComponent(x);}catch(e){return x;}});
  var r;
  try{r=pageSt(p);}catch(err){r={bg:{file:"std9_maths_bg.webp",f:F},body:'<div class="jnE">પેજ ખુલ્યું નહીં.</div>'};}
  var b=r.bg;
  el.style.backgroundImage='url("'+b.file+'")';
  var sd=Math.round(.045*window.innerWidth);
  el.style.setProperty("padding-top",padTop(b)+"px","important");
  el.style.setProperty("padding-left",sd+"px","important");
  el.style.setProperty("padding-right",sd+"px","important");
  el.innerHTML='<button type="button" class="jnBk">‹</button>'+r.body;
  lay(el,b);[60,250,600].forEach(function(t){setTimeout(function(){if(!el.classList.contains("hidden"))lay(el,b);},t);});
 }
 function lay(el,b){
  var k=window.innerWidth/412,all=[].slice.call(el.children).filter(function(c){return c.classList&&!c.classList.contains("jnBk");});
  var cs=all.filter(function(c){return c.classList.contains("jnC")||c.classList.contains("jnR")||c.classList.contains("jnI");});
  if(cs.length<2)return;
  var oth=all.filter(function(c){return cs.indexOf(c)<0;}),fixed=0;
  oth.forEach(function(c){var cst=getComputedStyle(c);fixed+=c.getBoundingClientRect().height+(parseFloat(cst.marginTop)||0)+(parseFloat(cst.marginBottom)||0);});
  var nv=$("jnvNav"),nt=nv?nv.getBoundingClientRect().top:window.innerHeight-70*k;
  var d=$("dashboard"),sy=(d?d.scrollTop:0)+(el.scrollTop||0);
  var top0=parseFloat(el.style.paddingTop)||0,bt=el.getBoundingClientRect().top+sy;
  var t0=bt+top0,n=cs.length,g=8*k,h=(nt-10*k-t0-fixed-g*n)/n;
  if(!(h>0))return;
  var tight=h<44*k;h=Math.max(44*k,Math.min(h,(n<=4?88:74)*k));
  el.style.setProperty("padding-bottom",tight?Math.round(window.innerHeight-nt+14*k)+"px":Math.round(100*k)+"px","important");
  cs.forEach(function(c){
   c.style.setProperty("height",h+"px","important");c.style.setProperty("margin","0 0 "+g+"px","important");c.style.setProperty("padding-top","0","important");c.style.setProperty("padding-bottom","0","important");c.style.setProperty("box-sizing","border-box","important");
   var bb=c.querySelector("b");if(bb)bb.style.fontSize=Math.max(15*k,Math.min(h*.34,21*k))+"px";
   var sm=c.querySelector("small");if(sm)sm.style.fontSize=Math.max(10.5*k,Math.min(h*.2,13.5*k))+"px";
  });
 }
 window.addEventListener("resize",function(){var e=$("student-st");if(e&&!e.classList.contains("hidden")){var sc=(e.getAttribute("data-sec")||"");try{lay(e);}catch(x){}}});
 function show(sec){
  var el=stEl(),d=$("dashboard");if(!el)return;
  el.classList.remove("hidden");if(d){d.classList.add("rwpg");d.scrollTop=0;}
  draw(sec);
  function top(){try{window.scrollTo(0,0);var se=document.scrollingElement;if(se)se.scrollTop=0;document.body.scrollTop=0;}catch(e){}if(d)d.scrollTop=0;el.scrollTop=0;}
  top();try{requestAnimationFrame(top);}catch(e){}[60,150,300,600].forEach(function(t){setTimeout(top,t);});
  var dd=(sec.split("~")[1]||"");load(dd,function(){if(!el.classList.contains("hidden")){draw(sec);top();}},false);
 }
 var RS0=window.renderStudentSection;
 window.renderStudentSection=function(sec){
  var isJ=typeof sec==="string"&&sec.indexOf("st~")===0,el=$("student-st");
  if(el&&!isJ)el.classList.add("hidden");
  if(RS0)RS0.apply(this,arguments);
  if(isJ)show(sec);
 };



 /* ===================== HOME TILE → નવા પેજ ===================== */
 var CUR="";
 var TH0=window.rwTheme;
 if(TH0)window.rwTheme=function(th){CUR=th;return TH0.apply(this,arguments);};
 var LOW={"ગણિત":"maths","વિજ્ઞાન":"science","અંગ્રેજી":"english","સામાજિક વિજ્ઞાન":"social","વિડિયો લેક્ચર્સ":"video","પ્રકરણ પ્રેક્ટિસ":"mcq","લેખન કૌશલ્ય ટેસ્ટ":"written","મોક ટેસ્ટ":"mock","સૂત્ર રિવિઝન":"revision","જૂના પેપર":"papers"};
 var HIGH={"Physics":"physics","Chemistry":"chemistry","Maths":"maths","Biology":"biology","Video Lectures":"video","Practical":"practical","Mock Test":"mock","Old Papers":"papers","Board Papers":"papers"};
 window.addEventListener("click",function(e){
  if(!/^std(9|10|11|12)$/.test(CUR))return;
  var b=e.target.closest?e.target.closest("#jnvHome .t"):null;if(!b)return;
  var tx=b.querySelector("div:not(.ic)"),nm=tx&&tx.childNodes[0]?tx.childNodes[0].textContent.trim():"",full=tx?tx.textContent:"";
  var k=(isLow(CUR)?LOW:HIGH)[nm];
  if(!isLow(CUR)&&nm==="Chapter Practice")k=/Mains|Written/.test(full)?"mains":"mcq";
  if(!k)return;
  e.stopImmediatePropagation();e.preventDefault();
  showStudentSection(R(CUR,k));
 },true);
})();

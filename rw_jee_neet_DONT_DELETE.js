/* =====================================================================
   REAL WORLD · JEE / NEET  (student dashboard pages)
   File: rw_jee_neet_DONT_DELETE.js   — આ ફાઇલ ડિલીટ ન કરો
   student.html માં </body> પહેલાં (JNV-NMMS ની લાઇન પછી) આ એક લાઇન મૂકો:
     <script src="rw_jee_neet_DONT_DELETE.js"></script>
   DEMO = true  → એડમિન કંઈ ન મૂકે ત્યાં સુધી "નમૂનો" દેખાય. પછી false કરો.
   એડમિન place keys (content, dash="jeeneet", type="jn"):
     jeeneet/<physics|chemistry|maths|biology>/<books|notes|videos|mock>
     jeeneet/mock/<jee|neet>
   ટેસ્ટ: subject = "je:" + place (ઉપરની જ key)
   ===================================================================== */
(function(){
 "use strict";
 var DEMO = true;

 function $(i){return document.getElementById(i);}
 function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
 function R(){return "je~"+Array.prototype.slice.call(arguments).filter(function(x){return x!==""&&x!=null;}).map(function(x){return encodeURIComponent(x);}).join("~");}
 function U(n){return "calc(var(--u)*"+n+")";}
 function pad2(n){return n<10?"0"+n:""+n;}
 function ymd(d){return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate());}
 function today(){return ymd(new Date());}
 function addDays(n){var d=new Date();d.setDate(d.getDate()+n);return d;}
 var DN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],MN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 function niceDate(s){var p=(s||"").split("-");if(p.length<3)return s||"";return Number(p[2])+" "+MN[Number(p[1])-1]+" "+p[0];}
 function toast(m){
  var t=$("jeToast");
  if(!t){t=document.createElement("div");t.id="jeToast";t.setAttribute("style","position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:9200;max-width:86vw;padding:9px 16px;border-radius:99px;background:#062f37;color:#fff;border:1.5px solid #ffd45a;font:700 13px system-ui,sans-serif;text-align:center;display:none");document.body.appendChild(t);}
  t.textContent=m;t.style.display="block";clearTimeout(t._t);t._t=setTimeout(function(){t.style.display="none";},1800);
 }


 /* ---------- backgrounds ---------- f = ટાઇટલ પૂરું થવાનો ભાગ */
 var W=1080,H=2400,BG={};
 var SUBJ={
  physics:["Physics","⚛️","JEE + NEET · Common",["Mechanics","Electrodynamics","Optics","Thermodynamics","Modern Physics"]],
  chemistry:["Chemistry","🧪","JEE + NEET · Common",["Physical","Organic","Inorganic"]],
  maths:["Mathematics","➗","JEE Main",["Algebra","Calculus","Coordinate Geometry","Trigonometry","Vectors & 3D"]],
  biology:["Biology","🧬","NEET",["Botany","Zoology","Human Physiology","Genetics"]]
 };
 var SK=["physics","chemistry","maths","biology"];
 var KD={books:["📚","Books","પુસ્તકો · PDF",.255],notes:["📝","Notes","ચેપ્ટર મુજબ નોટ્સ",.245],videos:["🎬","Video Lectures","ટોપિક મુજબ વિડિયો",.285],mock:["🎯","Mock Test","ચેપ્ટર અને વિષય ટેસ્ટ",.245]};
 var KK=["books","notes","videos","mock"];
 SK.forEach(function(s){
  BG[s]={file:"jeeneet_"+s+"_bg.webp",f:.265};
  KK.forEach(function(k){BG[s+"/"+k]={file:"jn_"+s+"_"+k+"_bg.webp",f:KD[k][3]};});
 });
 BG["mock/jee"]={file:"jeeneet_mock_jee_bg.webp",f:.265};
 BG["mock/neet"]={file:"jeeneet_mock_neet_bg.webp",f:.265};

 /* ---------- cloud items ---------- */
 var JN={jeeneet:[]},JNT=0,JNP=null;
 function load(cb,force){
  if(typeof db==="undefined"||!db){cb();return;}
  var now=Date.now();
  if(!force&&JNT&&now-JNT<45000){cb();return;}
  if(JNP){JNP.push(cb);return;}
  JNP=[cb];
  var n=2;
  function fin(){if(--n)return;JNT=Date.now();var p=JNP;JNP=null;p.forEach(function(f){try{f();}catch(e){}});}
  try{
   db.collection("content").where("dash","==","jeeneet").get().then(function(s){var a=[];s.forEach(function(x){var o=x.data();o.id=x.id;a.push(o);});JN.jeeneet=a;fin();}).catch(function(){fin();});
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
 function tests(d,place){
  var all=[];try{all=window.getTests?getTests():[];}catch(e){}
  var o=[];all.forEach(function(t,i){if(t.subject==="je:"+place)o.push({t:t,i:i});});return o;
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
 var D="jeeneet";
 function demoNames(s,k){
  var S=SUBJ[s],c=S[3],n=S[0];
  if(k==="mock")return[n+" · Chapter Test 1",n+" · Chapter Test 2",n+" · Chapter Test 3",n+" · Subject Test"];
  if(k==="books")return[n+" · NCERT Book",n+" · Reference Book",n+" · Formula Book",n+" · Previous Year Book"];
  return c.slice(0,5).map(function(x){return x+" · "+(k==="videos"?"Lecture":"Notes");});
 }
 function pageJe(p){
  var a=p[0];
  if(a==="mock"){
   var e=p[1]==="neet"?"neet":"jee";
   var nm=e==="neet"?"NEET":"JEE Main";
   var ph=[nm+" Full Mock 1",nm+" Full Mock 2",nm+" Full Mock 3",nm+" Full Mock 4",nm+" Full Mock 5"];
   return{bg:"mock/"+e,body:sec("🏆 "+nm+" · Full Mock Test")+itemsHTML(D,"jeeneet/mock/"+e,ph)};
  }
  var s=SUBJ[a]?a:"physics",k=p[1];
  if(!k){
   var h="";KK.forEach(function(x){h+=card(KD[x][0],KD[x][1],KD[x][2],R(s,x));});
   return{bg:s,body:h};
  }
  if(!KD[k])k="books";
  return{bg:s+"/"+k,body:sec(SUBJ[s][1]+" "+SUBJ[s][0]+" · "+KD[k][1])+itemsHTML(D,"jeeneet/"+s+"/"+k,demoNames(s,k))};
 }

 /* ===================== PAGE SHELL ===================== */
 var CSS="#dashboard #student-je.rwPg{max-width:none!important;margin:0!important;width:100%!important;border-radius:0!important;background-color:#cfe6ff;background-repeat:no-repeat!important;background-size:cover!important;background-position:center top!important;background-attachment:fixed!important;font-size:"+U(16)+";padding-bottom:"+U(100)+"!important;color:#14305c}"+
 "#student-je .jnBk{position:absolute;left:"+U(8)+";top:"+U(8)+";z-index:3;width:"+U(34)+";height:"+U(34)+";border-radius:50%;border:"+U(1.5)+" solid #d9a93a;background:rgba(10,30,70,.78);color:#ffe9a8;font-size:"+U(22)+";line-height:1;display:flex;align-items:center;justify-content:center;padding:0}"+
 "#student-je .jnTm{text-align:center;margin:0 0 "+U(6)+"}#student-je .jnTm span{display:inline-block;background:linear-gradient(#7a1420,#5a0d17);color:#ffe9a8;border:"+U(1.5)+" solid #d9a93a;border-radius:"+U(20)+";padding:"+U(3)+" "+U(14)+";font-size:"+U(13)+";font-weight:800}"+
 "#student-je .jnC{display:flex;align-items:center;gap:"+U(12)+";background:#fff;border:"+U(2)+" solid #d9a93a;border-radius:"+U(16)+";padding:0 "+U(14)+";height:"+U(58)+";margin:0 0 "+U(11)+";box-shadow:0 2px 6px rgba(0,0,0,.22);cursor:pointer}"+
 "#student-je .jnC i{font-style:normal;font-size:"+U(27)+"}#student-je .jnC>div{flex:1;min-width:0}#student-je .jnC b{display:block;font-size:"+U(19)+";line-height:1.1}#student-je .jnC small{display:block;line-height:1.15;font-size:"+U(13)+";color:#667}#student-je .jnC u{text-decoration:none;color:#b8860b;font-size:"+U(22)+"}"+
 "#student-je .jnR{display:flex;align-items:center;gap:"+U(8)+";background:#fff;border:1px solid #d9a93a;border-radius:"+U(12)+";padding:"+U(12)+" "+U(13)+";margin:0 0 "+U(8)+";font-size:"+U(18.5)+";font-weight:700;cursor:pointer}#student-je .jnR b{flex:1}#student-je .jnR small{color:#667;font-size:"+U(11)+"}#student-je .jnR u{text-decoration:none;color:#b8860b;font-size:"+U(18)+"}"+
 "#student-je .jnS{margin:"+U(6)+" 0 "+U(6)+";padding:"+U(4)+" "+U(12)+";border-radius:"+U(10)+";background:linear-gradient(#d9a93a,#b8860b);color:#3a2300;font-weight:800;font-size:"+U(14)+"}"+
 "#student-je .jnD{display:flex;gap:"+U(7)+";margin:0 0 "+U(6)+"}#student-je .jnD div{flex:1;background:#fff;border-radius:"+U(11)+";text-align:center;padding:"+U(6)+" 0;border:1px solid #d9a93a;cursor:pointer}#student-je .jnD b{display:block;font-size:"+U(16)+"}#student-je .jnD small{font-size:"+U(10)+";color:#777}#student-je .jnD .on{background:#d9a93a;color:#3a2300}"+
 "#student-je .jnCal{position:relative;display:block;background:#fff;border:"+U(2)+" solid #d9a93a;border-radius:"+U(12)+";text-align:center;font-weight:800;font-size:"+U(13)+";padding:"+U(9)+" 0;margin:0 0 "+U(6)+";overflow:hidden}#student-je .jnCal input{position:absolute;inset:0;opacity:0;width:100%;height:100%}"+
 "#student-je .jnI{display:flex;align-items:center;gap:"+U(8)+";background:#fff;border:1px solid #d9a93a;border-radius:"+U(12)+";padding:"+U(10)+" "+U(12)+";margin:0 0 "+U(7)+"}#student-je .jnIt{flex:1;min-width:0}#student-je .jnIt b{display:block;font-size:"+U(16)+"}#student-je .jnIt small{display:block;font-size:"+U(11.5)+";color:#778}#student-je .jnA{display:flex;gap:"+U(6)+";flex:none;align-items:center}#student-je .jnI.demo{opacity:1;border-style:dashed}#student-je .jnSc{font-size:"+U(16)+";color:#0b3a95}"+
 "#student-je .jnP,#student-je .jnQ{border:0;border-radius:"+U(10)+";background:#0b3a95;color:#fff;font-weight:800;font-size:"+U(13.5)+";padding:"+U(8)+" "+U(11)+";text-decoration:none;cursor:pointer}#student-je .jnQ{background:#d9a93a;color:#3a2300}#student-je .jnMute{font-size:"+U(11)+";color:#8a7a45;font-weight:700}"+
 "#student-je .jnE{text-align:center;color:#14305c;padding:"+U(20)+" 0;font-weight:700}#student-je .jnNote{background:#fff7dc;border:1px solid #d9a93a;border-radius:"+U(10)+";padding:"+U(8)+" "+U(11)+";font-size:"+U(12.5)+";margin:0 0 "+U(8)+"}"+
 "#student-je .jnSts{display:flex;gap:"+U(8)+";margin:0 0 "+U(8)+"}#student-je .jnSt{flex:1;background:#fff;border:"+U(2)+" solid #d9a93a;border-radius:"+U(14)+";text-align:center;padding:"+U(7)+" 2px;box-shadow:0 2px 6px rgba(0,0,0,.2)}#student-je .jnSt i{display:block;font-style:normal;font-size:"+U(22)+"}#student-je .jnSt b{display:block;font-size:"+U(20)+"}#student-je .jnSt small{font-size:"+U(11)+";color:#667}";
 function injectCss(){if($("jeCss"))return;var s=document.createElement("style");s.id="jeCss";s.textContent=CSS;document.head.appendChild(s);}

 function jeEl(){
  var el=$("student-je");if(el)return el;
  var d=$("dashboard");if(!d)return null;
  injectCss();
  el=document.createElement("div");el.id="student-je";el.className="rwPg hidden";d.appendChild(el);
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
 function draw(sec){
  var el=jeEl();if(!el)return;
  var p=sec.split("~").slice(1).map(function(x){try{return decodeURIComponent(x);}catch(e){return x;}});
  var r;
  try{r=pageJe(p);}catch(err){r={bg:"physics",body:'<div class="jnE">પેજ ખુલ્યું નહીં.</div>'};}
  var b=BG[r.bg]||BG.physics;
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
  if(cs.length<3)return;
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
 window.addEventListener("resize",function(){var e=$("student-je");if(e&&!e.classList.contains("hidden")){var sc=(e.getAttribute("data-sec")||"");try{lay(e);}catch(x){}}});
 window.addEventListener("resize",function(){var e=$("student-je");if(e&&!e.classList.contains("hidden")){var sc=(e.getAttribute("data-sec")||"");try{lay(e);}catch(x){}}});
 function show(sec){
  var el=jeEl(),d=$("dashboard");if(!el)return;
  el.classList.remove("hidden");if(d){d.classList.add("rwpg");d.scrollTop=0;}
  draw(sec);
  function top(){try{window.scrollTo(0,0);var se=document.scrollingElement;if(se)se.scrollTop=0;document.body.scrollTop=0;}catch(e){}if(d)d.scrollTop=0;el.scrollTop=0;}
  top();try{requestAnimationFrame(top);}catch(e){}[60,150,300,600].forEach(function(t){setTimeout(top,t);});
  load(function(){if(!el.classList.contains("hidden")){draw(sec);top();}},false);
 }
 var RS0=window.renderStudentSection;
 window.renderStudentSection=function(sec){
  var isJ=typeof sec==="string"&&sec.indexOf("je~")===0,el=$("student-je");
  if(el&&!isJ)el.classList.add("hidden");
  if(RS0)RS0.apply(this,arguments);
  if(isJ)show(sec);
 };



 /* ===================== HOME (JEE/NEET) બટન → નવા પેજ ===================== */
 var CUR="";
 var TH0=window.rwTheme;
 if(TH0)window.rwTheme=function(th){CUR=th;return TH0.apply(this,arguments);};
 var CLS={p:"physics",c:"chemistry",m:"maths",b:"biology"};
 window.addEventListener("click",function(e){
  if(CUR!=="jeeneet")return;
  var t=e.target,b=t.closest?t.closest("#rwJ button, #rwJ h4"):null;if(!b)return;
  var box=b.closest(".sb"),go="";
  if(b.classList.contains("fm")){
   var st=b.closest(".st"),tx=st?st.textContent:"";
   go=R("mock",/NEET/.test(tx)&&!/JEE/.test(tx)?"neet":"jee");
  }else if(box){
   var s="";for(var c in CLS){if(box.classList.contains(c))s=CLS[c];}
   if(!s)return;
   if(b.tagName==="H4")go=R(s);
   else{var tt=b.textContent;go=R(s,/Books/.test(tt)?"books":/Notes/.test(tt)?"notes":/Video/.test(tt)?"videos":"mock");}
  }
  if(!go)return;
  e.stopImmediatePropagation();e.preventDefault();
  showStudentSection(go);
 },true);
})();

/* =====================================================================
   REAL WORLD · JNV + NMMS  (student dashboard pages)
   File: rw_jnv_nmms_DONT_DELETE.js   — આ ફાઇલ ડિલીટ ન કરો
   student.html માં </body> પહેલાં આ એક લાઇન મૂકો:
     <script src="rw_jnv_nmms_DONT_DELETE.js"></script>
   DEMO = true  → એડમિન કંઈ ન મૂકે ત્યાં સુધી "નમૂનો" દેખાય. પછી false કરો.
   ===================================================================== */
(function(){
 "use strict";
 var DEMO = true;

 /* ---------- helpers ---------- */
 function $(i){return document.getElementById(i);}
 function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
 function R(){return "jn~"+Array.prototype.slice.call(arguments).filter(function(x){return x!==""&&x!=null;}).map(function(x){return encodeURIComponent(x);}).join("~");}
 function U(n){return "calc(var(--u)*"+n+")";}
 function pad2(n){return n<10?"0"+n:""+n;}
 function ymd(d){return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate());}
 function today(){return ymd(new Date());}
 function addDays(n){var d=new Date();d.setDate(d.getDate()+n);return d;}
 var DN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],MN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 function niceDate(s){var p=(s||"").split("-");if(p.length<3)return s||"";return Number(p[2])+" "+MN[Number(p[1])-1]+" "+p[0];}
 function toast(m){
  var t=$("jnToast");
  if(!t){t=document.createElement("div");t.id="jnToast";t.setAttribute("style","position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:9200;max-width:86vw;padding:9px 16px;border-radius:99px;background:#062f37;color:#fff;border:1.5px solid #ffd45a;font:700 13px system-ui,sans-serif;text-align:center;display:none");document.body.appendChild(t);}
  t.textContent=m;t.style.display="block";clearTimeout(t._t);t._t=setTimeout(function(){t.style.display="none";},1800);
 }

 /* ---------- backgrounds ----------
    f = ટાઇટલ/ઓવલ શરૂ થવાનો ભાગ (ઇમેજની ઊંચાઈનો અંશ), w/h = ઇમેજનું માપ
    s = બાજુમાં છોડવાની જગ્યા (સ્ક્રીન પહોળાઈનો અંશ) */
 var BG={
  "jnv/papers":  {file:"rw_bg_papers_v1_94.webp",  w:819,h:1920,f:.345,s:.17},
  "jnv/progress":{file:"rw_bg_progress_v1_94.webp",w:819,h:1920,f:.345,s:.17},
  "jnv/rank":    {file:"rw_bg_rank_v1_94.webp",    w:819,h:1920,f:.345,s:.17},
  "jnv/form":    {file:"rw_bg_form_v1_94.webp",    w:819,h:1920,f:.345,s:.17},
  "nmms/study":  {file:"rw_nmms_study_v1_94.webp", w:841,h:1870,f:.235,s:.03},
  "nmms/video":  {file:"rw_nmms_video_v1_94.webp", w:841,h:1870,f:.235,s:.03},
  "nmms/daily":  {file:"rw_nmms_daily_v1_94.webp", w:841,h:1870,f:.255,s:.03},
  "nmms/mat":    {file:"rw_nmms_mat_v1_94.webp",   w:841,h:1870,f:.255,s:.03},
  "nmms/gnit":   {file:"rw_nmms_gnit_v1_94.webp",  w:841,h:1870,f:.255,s:.03},
  "nmms/sci":    {file:"rw_nmms_sci_v1_94.webp",   w:841,h:1870,f:.255,s:.03},
  "nmms/soc":    {file:"rw_nmms_soc_v1_94.webp",   w:841,h:1870,f:.255,s:.03},
  "nmms/papers": {file:"rw_nmms_papers_v1_94.webp",w:841,h:1870,f:.255,s:.03},
  "nmms/mock":   {file:"rw_nmms_mock_v1_94.webp",  w:841,h:1870,f:.255,s:.03},
  "nmms/rank":   {file:"rw_nmms_rank_v1_94.webp",  w:841,h:1870,f:.255,s:.03}
 };

 /* ---------- cloud items ---------- */
 var JN={jnv:[],nmms:[],_adm:[]},JNT=0,JNP=null;
 function load(cb,force){
  if(typeof db==="undefined"||!db){cb();return;}
  var now=Date.now();
  if(!force&&JNT&&now-JNT<45000){cb();return;}
  if(JNP){JNP.push(cb);return;}
  JNP=[cb];
  var n=4;
  function fin(){if(--n)return;JNT=Date.now();try{applyMeta();}catch(e){}var p=JNP;JNP=null;p.forEach(function(f){try{f();}catch(e){}});}
  ["jnv","nmms","_adm"].forEach(function(d){
   try{
    db.collection("content").where("dash","==",d).get().then(function(s){var a=[];s.forEach(function(x){var o=x.data();o.id=x.id;a.push(o);});JN[d]=a;fin();}).catch(function(){fin();});
   }catch(e){fin();}
  });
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
 function ranks(d){var a=(JN[d]||[]).filter(function(x){return x.type==="jnrank";});a.sort(function(p,q){return(Number(p.order)||999)-(Number(q.order)||999);});return a;}
 function dateOf(d,key){
  var a=(JN[d]||[]).filter(function(x){return x.type==="jndate"&&x.place===key;});a.sort(function(p,q){return(q.createdAt||0)-(p.createdAt||0);});
  if(a.length)return a[0].date;
  return DEMO?DEMOD[key]||"":"";
 }
 var DEMOD={start:ymd(addDays(-10)),end:ymd(addDays(20)),admit:ymd(addDays(45)),exam:ymd(addDays(60))};
 function tests(d,place){
  var all=[];try{all=window.getTests?getTests():[];}catch(e){}
  var o=[];all.forEach(function(t,i){if(t.subject==="jn:"+d+"/"+place)o.push({t:t,i:i});});return o;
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
 function dateStrip(base,cur){
  var h='<div class="jnD">',i,d;
  for(i=4;i>=0;i--){d=addDays(-i);var s=ymd(d);h+='<div class="'+(s===cur?'on':'')+'" data-go="'+R.apply(null,base.concat([s]))+'"><b>'+d.getDate()+'</b><small>'+(i===0?"આજે":DN[d.getDay()])+'</small></div>';}
  h+='</div><label class="jnCal">📅 બીજી તારીખ પસંદ કરો<input type="date" value="'+cur+'" max="'+today()+'" data-base="'+esc(base.join("~"))+'"></label>';
  return h+sec(niceDate(cur));
 }
 function curDate(v){return(v&&/^\d{4}-\d{2}-\d{2}$/.test(v))?v:today();}
 function stat(ic,n,l){return '<div class="jnSt"><i>'+ic+'</i><b>'+n+'</b><small>'+l+'</small></div>';}

 /* ===================== NMMS data ===================== */
 var NS={mat:["માનસિક ક્ષમતા (MAT)","🧠","MAT · 90 પ્રશ્ન"],gnit:["ગણિત","➕","SAT · 20 પ્રશ્ન"],sci:["વિજ્ઞાન","🔬","SAT · 35 પ્રશ્ન"],soc:["સામાજિક વિજ્ઞાન","🌍","SAT · 35 પ્રશ્ન"]};
 var NSK=["mat","gnit","sci","soc"];
 var SUBSEC=[["notes","📚","નોટ્સ · PDF","પ્રકરણ મુજબ"],["video","🎥","વિડિયો લેક્ચર","ટોપિક મુજબ"],["practice","✍️","પ્રેક્ટિસ MCQ","ઉદાહરણ અને પ્રશ્નો"],["trick","⚡","શોર્ટ ટ્રિક્સ","ઝડપી ઉકેલ"],["paper","📄","જૂનાં પ્રશ્નો","ગયા વર્ષના"],["test","📝","ટેસ્ટ","વિષય મુજબ"]];
 var YEARS=["2025","2024","2023","2022","2021","2020"];

 /* ===================== PAGES ===================== */
 /* result: {bg, body} */
 function pageJnv(p){
  var pg=p[0],d="jnv";
  if(pg==="papers"){
   var y=p[1];
   if(!y){var ys=YEARS.slice();kids(d,"jnv/papers").forEach(function(x){if(ys.indexOf(x)<0)ys.unshift(x);});ys.sort().reverse();var h="";ys.forEach(function(v){h+=row("પેપર "+v,R(d,"papers",v),"Answer Key");});return{bg:"jnv/papers",body:h};}
   return{bg:"jnv/papers",body:sec("📄 પેપર "+esc(y))+itemsHTML(d,"jnv/papers/"+y,["પેપર PDF · "+y,"Answer Key · "+y,"ઓનલાઇન ટેસ્ટ · "+y,"વિડિયો સોલ્યુશન · "+y])};
  }
  if(pg==="progress"){
   var rs=[];try{rs=JSON.parse(localStorage.getItem("rwStudentResults")||"[]");}catch(e){}
   var demo=false;
   if(!rs.length&&DEMO){demo=true;rs=[{test:"ફુલ મોક ટેસ્ટ 1",score:"54",total:80,correct:60,wrong:12,skipped:8,date:niceDate(ymd(addDays(-6)))},{test:"માનસિક ક્ષમતા ટેસ્ટ 3",score:"31",total:40,correct:33,wrong:5,skipped:2,date:niceDate(ymd(addDays(-3)))},{test:"રોજની પ્રેક્ટિસ",score:"8",total:10,correct:8,wrong:2,skipped:0,date:niceDate(ymd(addDays(-1)))}];}
   var n=rs.length,sum=0,best=0;rs.forEach(function(x){var pc=x.total?Math.round(Number(x.score)/Number(x.total)*100):0;sum+=pc;if(pc>best)best=pc;});
   var h2='<div class="jnSts">'+stat("📝",n,"ટેસ્ટ આપી")+stat("📊",(n?Math.round(sum/n):0)+"%","સરેરાશ")+stat("🏅",best+"%","શ્રેષ્ઠ")+'</div>';
   if(demo)h2+='<div class="jnNote">નમૂનો — ટેસ્ટ આપ્યા પછી તમારું સાચું પરિણામ અહીં દેખાશે.</div>';
   h2+=sec("🕘 તાજેતરના પરિણામ");
   rs.slice().reverse().slice(0,8).forEach(function(x){h2+='<div class="jnI'+(demo?' demo':'')+'"><div class="jnIt"><b>📝 '+esc(x.test)+'</b><small>સાચા '+esc(x.correct)+' · ખોટા '+esc(x.wrong)+' · છોડેલા '+esc(x.skipped)+' · '+esc(x.date||"")+'</small></div><div class="jnA"><b class="jnSc">'+esc(x.score)+'/'+esc(x.total)+'</b></div></div>';});
   return{bg:"jnv/progress",body:h2};
  }
  if(pg==="rank")return rankPage(d,"jnv/rank");
  if(pg==="form"){
   var K=[["start","📝","ફોર્મ શરૂ"],["end","⏰","ફોર્મની છેલ્લી તારીખ"],["admit","🎫","પ્રવેશપત્ર"],["exam","🏫","પરીક્ષા તારીખ"]],h3="",ex=dateOf(d,"exam"),tm="";
   if(ex){var dl=Math.ceil((new Date(ex+"T23:59:59").getTime()-Date.now())/86400000);if(dl>=0)tm='<div class="jnTm"><span>⏳ પરીક્ષાને '+dl+' દિવસ બાકી</span></div>';}
   K.forEach(function(k){var dt=dateOf(d,k[0]);h3+='<div class="jnI'+(DEMO&&!dateMine(d,k[0])?' demo':'')+'"><div class="jnIt"><b>'+k[1]+" "+k[2]+'</b></div><div class="jnA"><b class="jnSc">'+(dt?niceDate(dt):"જાહેર થશે")+'</b></div></div>';});
   h3+=sec("📢 ફોર્મ · જાહેરાત")+itemsHTML(d,"jnv/form",["અરજી કરવાની લિંક","જાહેરાત PDF","સૂચનાઓ"]);
   return{bg:"jnv/form",body:tm+h3};
  }
  if(/^c\d+$/.test(pg)){
   var cm=metaOf("jnv/"+pg);
   if(!cm||cm.hidden)return{bg:"jnv/papers",plain:1,body:'<div class="jnE">આ વિભાગ હવે ઉપલબ્ધ નથી.</div>'};
   return{bg:"jnv/papers",plain:1,body:sec((cm.icon||"📁")+" "+esc(cm.title||""))+itemsHTML(d,"jnv/"+pg,[])};
  }
  return{bg:"jnv/papers",body:'<div class="jnE">—</div>'};
 }
 /* ---------- એડમિને બદલેલાં નામ / છુપાવેલા / નવા વિભાગ (JNV હોમ) ---------- */
 var TILE={mental:"c1",arith:"c2",lang:"c3",mock:"c4",papers:"c5",daily:"c6",progress:"c7",rank:"c8",form:"c9"};
 function metaOf(p){var a=JN._adm||[];for(var i=0;i<a.length;i++)if(a[i].path===p)return a[i];return null;}
 function applyMeta(){
  var home=$("jnvHome");if(!home)return;
  Object.keys(TILE).forEach(function(k){
   var t=home.querySelector(".t."+TILE[k]);if(!t)return;
   var m=metaOf("jnv/"+k);
   t.style.display=(m&&m.hidden)?"none":"";
   if(m){
    var ic=t.querySelector(".ic");if(ic&&m.icon)ic.textContent=m.icon;
    var tx=t.querySelector("div:not(.ic)");
    if(tx&&m.title&&tx.childNodes[0]&&tx.childNodes[0].nodeType===3)tx.childNodes[0].textContent=m.title;
   }
  });
  var go=home.querySelector(".go2");
  if(go){var mt=metaOf("jnv/today");go.style.display=(mt&&mt.hidden)?"none":"";var sp=go.querySelector(".gm span");if(sp&&mt&&mt.title)sp.textContent="▶ "+mt.title;}
  var jg=home.querySelector(".jg");
  if(jg){
   [].slice.call(jg.querySelectorAll("[data-jnc]")).forEach(function(e){e.parentNode.removeChild(e);});
   (JN._adm||[]).filter(function(x){return x.custom&&x.parent==="jnv"&&!x.hidden;}).sort(function(p,q){return(p.createdAt||0)-(q.createdAt||0);}).forEach(function(m,i){
    var b=document.createElement("button");b.type="button";b.className="t c"+(((i+4)%8)+1);b.setAttribute("data-jnc",m.key);
    b.innerHTML='<div class="ic">'+esc(m.icon||"📁")+'</div><div>'+esc(m.title||"")+'</div>';
    jg.appendChild(b);
   });
  }
 }
 function dateMine(d,key){return(JN[d]||[]).some(function(x){return x.type==="jndate"&&x.place===key;});}
 function rankPage(d,bg){
  var a=ranks(d),h="",demo=false;
  if(!a.length&&DEMO){demo=true;a=[["રાહુલ પટેલ","78"],["ખુશી શાહ","76"],["મીત દેસાઈ","74"],["જિયા પરમાર","71"],["ધ્રુવ ઠાકોર","69"]].map(function(x,i){return{title:x[0],score:x[1],order:i+1};});}
  h+=sec("🏆 ટોપ વિદ્યાર્થીઓ")+(demo?'<div class="jnNote">નમૂનો — એડમિન રેન્ક યાદી મૂકશે ત્યારે અસલી નામ દેખાશે.</div>':'');
  a.slice(0,10).forEach(function(x,i){var m=["🥇","🥈","🥉"][i]||("#"+(Number(x.order)||i+1));h+='<div class="jnI'+(demo?' demo':'')+'"><div class="jnIt"><b>'+m+" "+esc(x.title)+'</b></div><div class="jnA"><b class="jnSc">'+esc(x.score||"")+'</b></div></div>';});
  return{bg:bg,body:h};
 }
 function pageNmms(p){
  var d="nmms",pg=p[0];
  if(pg==="study"||pg==="video"){
   var s=p[1],lab=pg==="study"?"અભ્યાસ સામગ્રી":"વિડિયો લેક્ચર";
   if(!s){var h="";NSK.forEach(function(k){h+=card(NS[k][1],NS[k][0],pg==="study"?"નોટ્સ · PDF":"ટોપિક મુજબ",R(d,pg,k));});return{bg:"nmms/"+pg,body:h};}
   return{bg:"nmms/"+pg,body:sec(NS[s][1]+" "+NS[s][0]+" · "+lab)+itemsHTML(d,"nmms/"+pg+"/"+s,[NS[s][0]+" · નમૂનો 1",NS[s][0]+" · નમૂનો 2",NS[s][0]+" · નમૂનો 3"])};
  }
  if(pg==="daily"){
   var s2=p[1],dt=curDate(p[2]);
   if(!s2){var h2="";NSK.forEach(function(k){h2+=card(NS[k][1],NS[k][0],"રોજના 10 પ્રશ્ન",R(d,"daily",k));});return{bg:"nmms/daily",body:h2};}
   return{bg:"nmms/daily",body:dateStrip([d,"daily",s2],dt)+itemsHTML(d,"nmms/daily/"+s2+"/"+dt,["આજના 10 પ્રશ્ન · "+NS[s2][0],"Answer Key"])};
  }
  if(NS[pg]){
   var sec2=p[1];
   if(!sec2){var h3="";SUBSEC.forEach(function(x){h3+=card(x[1],x[2],x[3],R(d,pg,x[0]));});return{bg:"nmms/"+pg,body:h3};}
   var sn=(SUBSEC.filter(function(x){return x[0]===sec2;})[0]||[0,0,sec2])[2];
   return{bg:"nmms/"+pg,body:sec(NS[pg][1]+" "+NS[pg][0]+" · "+sn)+itemsHTML(d,"nmms/"+pg+"/"+sec2,[sn+" · નમૂનો 1",sn+" · નમૂનો 2"])};
  }
  if(pg==="papers"){
   var y=p[1];
   if(!y){var ys=YEARS.slice();kids(d,"nmms/papers").forEach(function(x){if(ys.indexOf(x)<0)ys.unshift(x);});ys.sort().reverse();var h4="";ys.forEach(function(v){h4+=row("NMMS પેપર "+v,R(d,"papers",v),"MAT · SAT");});return{bg:"nmms/papers",body:h4};}
   return{bg:"nmms/papers",body:sec("📄 પેપર "+esc(y))+itemsHTML(d,"nmms/papers/"+y,["MAT + SAT પેપર PDF · "+y,"Answer Key · "+y,"ઓનલાઇન ટેસ્ટ · "+y])};
  }
  if(pg==="mock"){
   var m=p[1];
   if(!m)return{bg:"nmms/mock",body:card("🏆","ફુલ મોક ટેસ્ટ","MAT + SAT · 180 પ્રશ્ન",R(d,"mock","full"))+card("🧠","MAT મોક","90 પ્રશ્ન · 90 મિનિટ",R(d,"mock","mat"))+card("📘","SAT મોક","90 પ્રશ્ન · 90 મિનિટ",R(d,"mock","sat"))};
   var mn={full:"ફુલ મોક ટેસ્ટ",mat:"MAT મોક",sat:"SAT મોક"}[m]||m;
   return{bg:"nmms/mock",body:sec("📝 "+mn)+itemsHTML(d,"nmms/mock/"+m,[mn+" 1",mn+" 2",mn+" 3"])};
  }
  if(pg==="rank"){
   var rp=rankPage(d,"nmms/rank");
   var rs=[];try{rs=JSON.parse(localStorage.getItem("rwStudentResults")||"[]");}catch(e){}
   var n=rs.length,sum=0;rs.forEach(function(x){sum+=x.total?Math.round(Number(x.score)/Number(x.total)*100):0;});
   return{bg:"nmms/rank",body:'<div class="jnSts">'+stat("📝",n,"ટેસ્ટ આપી")+stat("📊",(n?Math.round(sum/n):0)+"%","સરેરાશ")+'</div>'+rp.body};
  }
  return{bg:"nmms/mock",body:'<div class="jnE">—</div>'};
 }

 /* ===================== PAGE SHELL ===================== */
 var CSS="#dashboard #student-jn.rwPg{max-width:none!important;margin:0!important;width:100%!important;border-radius:0!important;background-color:#cfe6ff;background-repeat:no-repeat!important;background-size:cover!important;background-position:center top!important;background-attachment:fixed!important;font-size:"+U(16)+";padding-bottom:"+U(100)+"!important;color:#14305c}"+
 "#student-jn .jnBk{position:absolute;left:"+U(8)+";top:"+U(8)+";z-index:3;width:"+U(34)+";height:"+U(34)+";border-radius:50%;border:"+U(1.5)+" solid #d9a93a;background:rgba(10,30,70,.78);color:#ffe9a8;font-size:"+U(22)+";line-height:1;display:flex;align-items:center;justify-content:center;padding:0}"+
 "#student-jn .jnTm{text-align:center;margin:0 0 "+U(6)+"}#student-jn .jnTm span{display:inline-block;background:linear-gradient(#7a1420,#5a0d17);color:#ffe9a8;border:"+U(1.5)+" solid #d9a93a;border-radius:"+U(20)+";padding:"+U(3)+" "+U(14)+";font-size:"+U(13)+";font-weight:800}"+
 "#student-jn .jnC{display:flex;align-items:center;gap:"+U(12)+";background:#fff;border:"+U(2)+" solid #d9a93a;border-radius:"+U(16)+";padding:0 "+U(14)+";height:"+U(58)+";margin:0 0 "+U(11)+";box-shadow:0 2px 6px rgba(0,0,0,.22);cursor:pointer}"+
 "#student-jn .jnC i{font-style:normal;font-size:"+U(27)+"}#student-jn .jnC>div{flex:1;min-width:0}#student-jn .jnC b{display:block;font-size:"+U(19)+";line-height:1.1}#student-jn .jnC small{display:block;line-height:1.15;font-size:"+U(13)+";color:#667}#student-jn .jnC u{text-decoration:none;color:#b8860b;font-size:"+U(22)+"}"+
 "#student-jn .jnR{display:flex;align-items:center;gap:"+U(8)+";background:#fff;border:1px solid #d9a93a;border-radius:"+U(12)+";padding:"+U(12)+" "+U(13)+";margin:0 0 "+U(8)+";font-size:"+U(18.5)+";font-weight:700;cursor:pointer}#student-jn .jnR b{flex:1}#student-jn .jnR small{color:#667;font-size:"+U(11)+"}#student-jn .jnR u{text-decoration:none;color:#b8860b;font-size:"+U(18)+"}"+
 "#student-jn .jnS{margin:"+U(6)+" 0 "+U(6)+";padding:"+U(4)+" "+U(12)+";border-radius:"+U(10)+";background:linear-gradient(#d9a93a,#b8860b);color:#3a2300;font-weight:800;font-size:"+U(14)+"}"+
 "#student-jn .jnD{display:flex;gap:"+U(7)+";margin:0 0 "+U(6)+"}#student-jn .jnD div{flex:1;background:#fff;border-radius:"+U(11)+";text-align:center;padding:"+U(6)+" 0;border:1px solid #d9a93a;cursor:pointer}#student-jn .jnD b{display:block;font-size:"+U(16)+"}#student-jn .jnD small{font-size:"+U(10)+";color:#777}#student-jn .jnD .on{background:#d9a93a;color:#3a2300}"+
 "#student-jn .jnCal{position:relative;display:block;background:#fff;border:"+U(2)+" solid #d9a93a;border-radius:"+U(12)+";text-align:center;font-weight:800;font-size:"+U(13)+";padding:"+U(9)+" 0;margin:0 0 "+U(6)+";overflow:hidden}#student-jn .jnCal input{position:absolute;inset:0;opacity:0;width:100%;height:100%}"+
 "#student-jn .jnI{display:flex;align-items:center;gap:"+U(8)+";background:#fff;border:1px solid #d9a93a;border-radius:"+U(12)+";padding:"+U(10)+" "+U(12)+";margin:0 0 "+U(7)+"}#student-jn .jnIt{flex:1;min-width:0}#student-jn .jnIt b{display:block;font-size:"+U(16)+"}#student-jn .jnIt small{display:block;font-size:"+U(11.5)+";color:#778}#student-jn .jnA{display:flex;gap:"+U(6)+";flex:none;align-items:center}#student-jn .jnI.demo{opacity:.85;border-style:dashed}#student-jn .jnSc{font-size:"+U(16)+";color:#0b3a95}"+
 "#student-jn .jnP,#student-jn .jnQ{border:0;border-radius:"+U(10)+";background:#0b3a95;color:#fff;font-weight:800;font-size:"+U(13.5)+";padding:"+U(8)+" "+U(11)+";text-decoration:none;cursor:pointer}#student-jn .jnQ{background:#d9a93a;color:#3a2300}#student-jn .jnMute{font-size:"+U(11)+";color:#8a7a45;font-weight:700}"+
 "#student-jn .jnE{text-align:center;color:#14305c;padding:"+U(20)+" 0;font-weight:700}#student-jn .jnNote{background:#fff7dc;border:1px solid #d9a93a;border-radius:"+U(10)+";padding:"+U(8)+" "+U(11)+";font-size:"+U(12.5)+";margin:0 0 "+U(8)+"}"+
 "#student-jn .jnSts{display:flex;gap:"+U(8)+";margin:0 0 "+U(8)+"}#student-jn .jnSt{flex:1;background:#fff;border:"+U(2)+" solid #d9a93a;border-radius:"+U(14)+";text-align:center;padding:"+U(7)+" 2px;box-shadow:0 2px 6px rgba(0,0,0,.2)}#student-jn .jnSt i{display:block;font-style:normal;font-size:"+U(22)+"}#student-jn .jnSt b{display:block;font-size:"+U(20)+"}#student-jn .jnSt small{font-size:"+U(11)+";color:#667}";
 function injectCss(){if($("jnCss"))return;var s=document.createElement("style");s.id="jnCss";s.textContent=CSS;document.head.appendChild(s);}

 function jnEl(){
  var el=$("student-jn");if(el)return el;
  var d=$("dashboard");if(!d)return null;
  injectCss();
  el=document.createElement("div");el.id="student-jn";el.className="rwPg hidden";d.appendChild(el);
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
  var sc=Math.max(window.innerWidth/b.w,window.innerHeight/b.h);
  return Math.round(b.f*b.h*sc+6*window.innerWidth/412);
 }
 function draw(sec){
  var el=jnEl();if(!el)return;
  var p=sec.split("~").slice(1).map(function(x){try{return decodeURIComponent(x);}catch(e){return x;}});
  var r;
  try{
   if(p[0]==="jnv")r=pageJnv(p.slice(1));
   else if(p[0]==="nmms")r=pageNmms(p.slice(1));
   else r={bg:"jnv/papers",body:'<div class="jnE">—</div>'};
  }catch(err){r={bg:"jnv/papers",body:'<div class="jnE">પેજ ખુલ્યું નહીં.</div>'};}
  var b=BG[r.bg]||BG["jnv/papers"];
  el.style.backgroundImage='url("'+b.file+'")';
  var sd=Math.round(b.s*window.innerWidth);
  el.style.setProperty("padding-top",padTop(b)+"px","important");
  el.style.setProperty("padding-left",sd+"px","important");
  el.style.setProperty("padding-right",sd+"px","important");
  if(r.plain){el.style.backgroundImage="linear-gradient(#fff3c4,#ffd45a)";el.style.setProperty("min-height","100dvh","important");el.style.setProperty("padding-bottom",Math.round(110*window.innerWidth/412)+"px","important");el.style.setProperty("padding-top",Math.round(60*window.innerWidth/412)+"px","important");el.style.setProperty("padding-left",Math.round(.05*window.innerWidth)+"px","important");el.style.setProperty("padding-right",Math.round(.05*window.innerWidth)+"px","important");}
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
  var tight=h<44*k;h=Math.max(44*k,Math.min(h,74*k));
  el.style.setProperty("padding-bottom",tight?Math.round(window.innerHeight-nt+14*k)+"px":Math.round(100*k)+"px","important");
  cs.forEach(function(c){
   c.style.setProperty("height",h+"px","important");c.style.setProperty("margin","0 0 "+g+"px","important");c.style.setProperty("padding-top","0","important");c.style.setProperty("padding-bottom","0","important");c.style.setProperty("box-sizing","border-box","important");
   var bb=c.querySelector("b");if(bb)bb.style.fontSize=Math.max(15*k,Math.min(h*.34,21*k))+"px";
   var sm=c.querySelector("small");if(sm)sm.style.fontSize=Math.max(10.5*k,Math.min(h*.2,13.5*k))+"px";
  });
 }
 window.addEventListener("resize",function(){var e=$("student-jn");if(e&&!e.classList.contains("hidden")){var sc=(e.getAttribute("data-sec")||"");try{lay(e);}catch(x){}}});
 function show(sec){
  var el=jnEl(),d=$("dashboard");if(!el)return;
  el.classList.remove("hidden");if(d){d.classList.add("rwpg");d.scrollTop=0;}
  draw(sec);
  function top(){try{window.scrollTo(0,0);var se=document.scrollingElement;if(se)se.scrollTop=0;document.body.scrollTop=0;}catch(e){}if(d)d.scrollTop=0;el.scrollTop=0;}
  top();try{requestAnimationFrame(top);}catch(e){}[60,150,300,600].forEach(function(t){setTimeout(top,t);});
  load(function(){if(!el.classList.contains("hidden")){draw(sec);top();}},false);
 }
 var RS0=window.renderStudentSection;
 window.renderStudentSection=function(sec){
  var isJ=typeof sec==="string"&&sec.indexOf("jn~")===0,el=$("student-jn");
  if(el&&!isJ)el.classList.add("hidden");
  if(RS0)RS0.apply(this,arguments);
  if(isJ)show(sec);
 };


 /* ===================== JNV વિષય પેજ (માનસિક ક્ષમતા · અંકગણિત · ભાષા): ટાઇટલ દેખાય, સ્ક્રોલ વગર ===================== */
 function fixSubj(){
  var el=$("student-subj");if(!el||el.classList.contains("hidden"))return;
  var bgi=el.style.backgroundImage||"";if(bgi.indexOf("rw_bg_")<0)return;
  var k=window.innerWidth/412,sc=Math.max(window.innerWidth/819,window.innerHeight/1920);
  el.style.setProperty("padding-top",Math.round(.272*1920*sc+4*k)+"px","important");
  el.style.setProperty("padding-bottom",Math.round(100*k)+"px","important");
  el.style.setProperty("background-position","center top","important");
  var bk=el.querySelector(".sBack");if(bk){bk.style.position="absolute";bk.style.left=(8*k)+"px";bk.style.top=(8*k)+"px";bk.style.margin="0";bk.style.padding=(7*k)+"px "+(12*k)+"px";bk.style.fontSize=(14*k)+"px";bk.style.zIndex="3";}
  var cs=[].slice.call(el.children).filter(function(c){return c.classList&&c.classList.contains("sR");});
  if(cs.length<3)return;
  var nv=$("jnvNav"),nt=nv?nv.getBoundingClientRect().top:window.innerHeight-70*k;
  var d=$("dashboard"),sy=(d?d.scrollTop:0)+(el.scrollTop||0);
  var t0=cs[0].getBoundingClientRect().top+sy,n=cs.length,g=7*k;
  var h=(nt-8*k-t0-g*(n-1))/n;if(!(h>0))return;
  var tight=h<46*k;h=Math.max(46*k,Math.min(h,90*k));
  if(tight)el.style.setProperty("padding-bottom",Math.round(window.innerHeight-nt+16*k+100*k*0)+"px","important");
  cs.forEach(function(c,i){
   c.style.setProperty("height",h+"px","important");c.style.setProperty("margin","0 0 "+(i<n-1?g:0)+"px","important");c.style.setProperty("padding","0 "+(12*k)+"px","important");c.style.setProperty("box-sizing","border-box","important");c.style.setProperty("border","2px solid #d9a93a","important");c.style.setProperty("border-radius",(16*k)+"px","important");c.style.setProperty("box-shadow","0 2px 6px rgba(0,0,0,.22)","important");
   var ic=c.querySelector(".sI");if(ic){var w=Math.min(h*.74,60*k);ic.style.setProperty("width",w+"px","important");ic.style.setProperty("height",w+"px","important");ic.style.setProperty("font-size",(w*.55)+"px","important");}
   var b=c.querySelector(".sT b");if(b)b.style.setProperty("font-size",Math.max(17*k,Math.min(h*.34,24*k))+"px","important");
   var sm=c.querySelector(".sT em");if(sm)sm.style.setProperty("font-size",Math.max(12*k,Math.min(h*.2,16*k))+"px","important");
   var sg=c.querySelector(".sT small");if(sg)sg.style.setProperty("display","none","important");
   var cn=c.querySelector(".sC");if(cn){cn.style.setProperty("font-size",(Math.min(h*.3,20*k))+"px","important");cn.style.setProperty("padding",(3*k)+"px "+(10*k)+"px","important");}
  });
 }
 var SO=null;
 function watchSubj(){
  var el=$("student-subj");if(!el||el._jnW)return;el._jnW=1;
  try{SO=new MutationObserver(function(){if(el._jnB)return;el._jnB=1;setTimeout(function(){try{fixSubj();}catch(e){}el._jnB=0;},30);});SO.observe(el,{childList:true});}catch(e){}
 }
 window.addEventListener("resize",function(){setTimeout(fixSubj,80);});
 var RS1=window.renderStudentSection;
 window.renderStudentSection=function(sec){
  RS1.apply(this,arguments);
  if(typeof sec==="string"&&sec.indexOf("subj~")===0){watchSubj();[0,60,200,500,1000].forEach(function(t){setTimeout(function(){try{fixSubj();}catch(e){}},t);});}
 };

 /* ===================== HOME TILES → નવા પેજ ===================== */
 var CUR="";
 var TH0=window.rwTheme;
 if(TH0)window.rwTheme=function(th){CUR=th;var rr=TH0.apply(this,arguments);try{applyMeta();load(function(){applyMeta();},false);}catch(e){}return rr;};
 window.addEventListener("click",function(e){var b=e.target.closest?e.target.closest("#jnvHome [data-jnc]"):null;if(!b)return;e.stopImmediatePropagation();e.preventDefault();showStudentSection(R("jnv",b.getAttribute("data-jnc")));},true);
 var MAP={
  jnv:{"ગયા વર્ષનાં પેપર":"papers","મારી પ્રગતિ":"progress","રેન્ક":"rank","ફોર્મ અને પરીક્ષાની તારીખ":"form"},
  nmms:{"અભ્યાસ સામગ્રી":"study","વિડિયો લેક્ચર":"video","રોજની પ્રેક્ટિસ":"daily","માનસિક ક્ષમતા":"mat","ગણિત":"gnit","વિજ્ઞાન":"sci","સામાજિક વિજ્ઞાન":"soc","ગયા વર્ષનાં પેપર":"papers","ફુલ મોક ટેસ્ટ":"mock","પ્રગતિ અને રેન્ક":"rank"}
 };
 window.addEventListener("click",function(e){
  var m=MAP[CUR];if(!m)return;
  var b=e.target.closest?e.target.closest("#jnvHome .t"):null;if(!b)return;
  var tx=b.querySelector("div:not(.ic)"),nm=tx&&tx.childNodes[0]?tx.childNodes[0].textContent.trim():"",k=m[nm];
  if(!k)return;
  e.stopImmediatePropagation();e.preventDefault();
  showStudentSection(R(CUR,k));
 },true);
})();

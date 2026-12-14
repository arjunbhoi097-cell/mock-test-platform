/* REAL WORLD · Admin theme + dashboard choice screen + section manager — DO NOT DELETE
   admin.html: put before </body>, ABOVE the other admin files:
   <script src="rw_admin_theme_DONT_DELETE.js"></script>
   Images needed (same folder as admin.html): rw_admin_open_bg.webp , rw_admin_nav_strip.webp */
(function(){
 "use strict";
 if(window.RWADM)return;
 var A=window.RWADM={dash:{},meta:[],stack:[],data:[],ddash:"",hid:false,md:null};
 A.reg=function(c){A.dash[c.key]=c;try{if(A.visible())draw();}catch(e){}};
 var DEF=[
  {k:"jnv",ic:"🏛️",t:"JNV Class 6",s:"Papers · Subjects · Dates · Rank"},
  {k:"nmms",ic:"🎓",t:"NMMS",s:"Scholarship · 10 sections"},
  {k:"std910",ic:"📕",t:"Class 9 · 10",s:"GSEB · All subjects"},
  {k:"std1112",ic:"🔬",t:"Class 11 · 12",s:"Science · Board"},
  {k:"jeeneet",ic:"🧬",t:"JEE / NEET",s:"Physics · Chemistry · Maths · Bio"},
  {k:"govt",ic:"💼",t:"Govt Job",s:"Exam wise"},
  {k:"old",ic:"🛠",t:"Old Admin",s:"Tests · Students · Results"}
 ];
 var COLS=["#ffb703","#ff9f1c","#ffc233","#ff8c1a","#ffd45a","#ff7b00"];
 var YEARS=["2025","2024","2023","2022","2021","2020","2019"];
 var ST={edit:null,year:"",spec:null};
 var LIST=[];

 /* ---------- helpers ---------- */
 function $(i){return document.getElementById(i);}
 function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
 function DB(){try{return window.db||(typeof db!=="undefined"?db:null)||firebase.firestore();}catch(e){return null;}}
 function col(){var d=DB();return d?d.collection("content"):null;}
 function isAdmin(){try{if(typeof requireAdmin==="function")return !!requireAdmin();}catch(e){}return true;}
 function say(m){alert(m);}
 function pad2(n){return n<10?"0"+n:""+n;}
 var BUSY=false;
 function once(f){if(BUSY)return;BUSY=true;setTimeout(function(){BUSY=false;},900);f();}
 function toast(m){var t=$("rwToast");if(!t){t=document.createElement("div");t.id="rwToast";document.body.appendChild(t);}t.textContent=m;t.style.display="block";clearTimeout(t._t);t._t=setTimeout(function(){t.style.display="none";},1800);}
 function ytId(u){return /(?:youtu\.be\/|youtube\.com\/)/i.test(u||"");}
 function kindOf(u){if(!u)return "note";if(ytId(u))return "video";if(/\.pdf(\?|#|$)|drive\.google\.com/i.test(u))return "pdf";return "link";}
 var KI={pdf:"📄",video:"🎥",link:"🔗",note:"📝"};

 /* ---------- CSS ---------- */
 var CSS=[
 /* old admin pages — white / orange / yellow / gold */
 "body{background:linear-gradient(#fff8e6,#ffe7b0) fixed!important;color:#5a2d00!important}",
 "header{background:linear-gradient(100deg,#ffd45a,#ff9f1c)!important;border-bottom:3px solid #fff!important}",
 ".brand,.brand span{color:#5a2d00!important;font-family:Georgia,serif}header small{color:#7a4a10!important}",
 ".admin-chip{background:#fff!important;color:#5a2d00!important;border:2px solid #e0a800!important}",
 "nav{background:#fff!important;border-right:2px solid #ff9f1c!important}",
 ".nav-label{color:#c26a00!important}nav button{color:#5a2d00!important}",
 "nav button:hover,nav button.active{background:linear-gradient(#ffd45a,#ff9f1c)!important;color:#5a2d00!important}",
 "main{padding-bottom:120px!important}h1,h2,h3{color:#8a4b00!important}.small{color:#7a5a20!important}",
 ".card,.question,.test-row,.stat{background:#fff!important;color:#5a2d00!important;border:2px solid #ff9f1c!important;box-shadow:0 4px 14px rgba(255,159,28,.3)!important}",
 ".card h1,.card h2,.card h3,.card .small{color:#8a4b00!important}",
 ".stat{background:linear-gradient(#fff3c4,#ffd45a)!important}.stat b{color:#5a2d00!important}",
 "label{color:#8a4b00!important}",
 "input,select,textarea{background:#fffaf0!important;color:#5a2d00!important;border:2px solid #ffb703!important}",
 "button.action{background:linear-gradient(#ffd45a,#ff9f1c)!important;color:#5a2d00!important;border:2px solid #fff!important}",
 "button.secondary{background:#fff3c4!important;color:#5a2d00!important}button.danger{background:#e63946!important;color:#fff!important}button.green{background:linear-gradient(#2fae4b,#1b7a30)!important;color:#fff!important}",
 "a{color:#c26a00!important}",
 /* login */
 "#loginScreen{background:#ffe7b0 url(rw_admin_open_bg.webp) center top/cover no-repeat!important}",
 "#loginScreen:before{content:'';position:absolute;inset:0;background:rgba(255,248,230,.45)}",
 "#loginScreen .login-card{position:relative;background:#fff!important;border:3px solid #ff9f1c!important;box-shadow:0 0 26px rgba(255,159,28,.6)!important;color:#5a2d00!important}",
 "#loginScreen .login-card h2,#loginScreen .brand,#loginScreen .brand span{color:#5a2d00!important}#loginScreen label,#loginScreen .small{color:#8a4b00!important}",
 "#loginScreen .action{background:linear-gradient(#ffd45a,#ff9f1c)!important;color:#5a2d00!important;width:100%}",
 "#loginError{color:#b00020!important;font-weight:800!important;background:#fff0f0;border-radius:8px;padding:4px 8px}#loginError:empty{display:none}",
 /* bottom bar */
 "#rwSword{position:fixed;left:50%;transform:translateX(-50%);width:100%;max-width:560px;bottom:0;height:clamp(64px,20.5vw,86px);z-index:2600;background:#fff3c4 url(rw_admin_nav_strip.webp) center/100% 100% no-repeat;display:none;align-items:center;gap:8px;padding:0 clamp(26px,7.5vw,44px);box-shadow:0 -4px 14px rgba(0,0,0,.35)}",
 "body.rwDeep #rwSword{display:none!important}",
 "#rwSword button{flex:1;min-width:0;white-space:nowrap;overflow:hidden;padding:clamp(6px,2vw,9px) 0;border-radius:22px;border:2px solid #e0a800;background:rgba(255,255,255,.95);color:#5a2d00;font-weight:800;font-size:clamp(11px,3.3vw,13px);box-shadow:0 0 10px rgba(255,200,60,.7);cursor:pointer}",
 "#rwSword button.on{background:linear-gradient(#ffe27a,#ff9f1c)}",
 /* choice + section manager */
 "#rwNav{position:fixed;inset:0;z-index:2500;display:none;overflow:auto;-webkit-overflow-scrolling:touch;background:#c97a12 url(rw_admin_open_bg.webp) center top/cover no-repeat;font-family:system-ui,sans-serif;color:#5a2d00}",
 "#rwIn{max-width:560px;margin:0 auto;padding:0 14px 110px}body.rwDeep #rwIn{padding-bottom:40px}",
 "#rwNav .bar{position:sticky;top:0;z-index:3;margin:0 -14px 12px;background:linear-gradient(#ffd45a,#ff9f1c);border-bottom:3px solid #fff;padding:10px 12px;display:flex;align-items:center;gap:10px;font-weight:800;font-size:19px;color:#5a2d00}",
 "#rwNav .bk{width:42px;height:42px;flex:none;border-radius:50%;border:0;background:#fff;color:#5a2d00;font-size:20px;font-weight:800}",
 "#rwNav .plq{text-align:center;margin:14px 0 12px}#rwNav .plq span{display:inline-block;background:linear-gradient(#ffe27a,#e0a800);color:#4a2400;border:2px solid #fff;border-radius:14px;padding:8px 16px;font-weight:800;font-size:17px;box-shadow:0 2px 8px rgba(0,0,0,.4)}",
 "#rwNav .rc{display:flex;align-items:center;gap:10px;background:#fff;color:#5a2d00;border:3px solid #ff9f1c;border-radius:18px;padding:9px 10px;min-height:70px;margin:0 0 10px;box-shadow:0 3px 10px rgba(0,0,0,.45);cursor:pointer}",
 "#rwNav .rc.hd{opacity:.8;border-style:dashed;cursor:default}",
 "#rwNav .rc .ib{width:46px;height:46px;flex:none;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:25px}",
 "#rwNav .rc .tx{flex:1;min-width:0;font-weight:800;font-size:clamp(15px,4.4vw,18px);line-height:1.2}#rwNav .rc .tx small{display:block;font-weight:600;color:#7a5a20;font-size:clamp(11.5px,3.2vw,13px);margin-top:2px}",
 "#rwNav .bt{flex:none;border:0;border-radius:11px;min-width:44px;height:44px;padding:0 8px;font-size:19px;font-weight:800;cursor:pointer}#rwNav .bt.ed{background:#ffb703;color:#5a2d00}#rwNav .bt.dl{background:#e63946;color:#fff}#rwNav .bt.rs{background:#2fae4b;color:#fff}#rwNav .bt.mv{background:#fff3c4;color:#5a2d00;border:1px solid #e0a800;min-width:38px;font-size:15px}#rwNav .bt.rs{font-size:14px;min-width:80px}",
 "#rwNav .add,#rwNav .sv{display:block;width:100%;border:3px solid #fff;border-radius:16px;background:linear-gradient(#2fae4b,#1b7a30);color:#fff;font-weight:800;font-size:18px;padding:15px;margin:4px 0 10px;box-shadow:0 3px 10px rgba(0,0,0,.45)}",
 "#rwNav .hdl{display:block;text-align:center;color:#fff;font-weight:800;font-size:13px;margin:6px 0;text-shadow:0 1px 4px #000;cursor:pointer}",
 "#rwNav .pn{background:rgba(255,255,255,.96);border:3px solid #ff9f1c;border-radius:16px;padding:10px 12px 12px;margin:0 0 10px}",
 "#rwNav .cap{background:linear-gradient(#ffd45a,#ff9f1c);color:#5a2d00;font-weight:800;font-size:15px;padding:6px 10px;margin:0 -4px 6px;border-radius:9px}",
 "#rwNav .cap2{color:#fff;font-weight:800;font-size:13px;margin:10px 2px 6px;text-shadow:0 1px 4px #000}",
 "#rwNav label{display:block;margin:10px 0 4px;font-size:14px;color:#8a4b00;font-weight:800}",
 "#rwNav input,#rwNav select,#rwNav textarea{display:block;width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:2px solid #ffb703;font-size:16px;background:#fffaf0;color:#5a2d00}",
 "#rwNav textarea{min-height:90px;font-family:inherit}",
 "#rwNav .cn{display:block;width:100%;margin:4px 0 8px;padding:13px;font-size:16px;border:0;border-radius:12px;background:#888;color:#fff;font-weight:800}",
 "#rwNav .chips{margin:2px 0 6px}#rwNav .chip{display:inline-block;background:#fff;color:#5a2d00;border:2px solid #ffb703;border-radius:22px;padding:9px 16px;font-size:15px;font-weight:800;margin:3px 4px 0 0;cursor:pointer}#rwNav .chip.on{background:#ffd45a}",
 "#rwNav .nt{background:#fff;color:#5a2d00;border:2px solid #ffb703;border-radius:12px;padding:10px 12px;font-size:13.5px;font-weight:700;margin:0 0 10px}",
 "#rwNav .row{display:flex;align-items:center;gap:6px;background:#fff;color:#5a2d00;border:2px solid #ff9f1c;border-radius:14px;padding:8px;margin:0 0 9px;font-weight:800;font-size:15px}",
 "#rwNav .row .tx{flex:1;min-width:0}#rwNav .row .tx b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rwNav .row small{display:block;font-weight:600;color:#7a5a20;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
 "#rwNav details{margin-top:10px}#rwNav summary{font-weight:800;font-size:13px;color:#8a4b00;cursor:pointer}",
 "#rwMd{position:fixed;inset:0;z-index:99995;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;padding:20px;font-family:system-ui,sans-serif}",
 "#rwMd .bx{width:100%;max-width:360px;background:#fff;color:#5a2d00;border:3px solid #ff9f1c;border-radius:18px;padding:16px;box-shadow:0 0 30px rgba(0,0,0,.7)}",
 "#rwMd h3{margin:0 0 6px;font-size:20px;color:#5a2d00!important}#rwMd p{margin:8px 0;font-size:13.5px;font-weight:600}",
 "#rwMd label{display:block;margin:10px 0 4px;font-size:14px;font-weight:800;color:#8a4b00}",
 "#rwMd input{display:block;width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:2px solid #ffb703;font-size:17px;background:#fffaf0;color:#5a2d00}",
 "#rwMd .bs{display:flex;gap:8px;margin-top:14px}#rwMd .bs button{flex:1;border:0;border-radius:12px;padding:14px;font-weight:800;color:#fff;font-size:17px}",
 "#rwToast{position:fixed;left:50%;bottom:100px;transform:translateX(-50%);z-index:100000;background:#1b7a30;color:#fff;border:2px solid #fff;border-radius:22px;padding:10px 18px;font:800 15px system-ui,sans-serif;display:none}"
 ].join("\n");
 function css(){if($("rwThemeCss"))return;var s=document.createElement("style");s.id="rwThemeCss";s.textContent=CSS;document.head.appendChild(s);}
 css();

 /* ---------- meta (rename / hide / custom sections) ---------- */
 function loadMeta(cb){
  var c=col();if(!c){cb&&cb();return;}
  c.where("dash","==","_adm").get().then(function(s){var a=[];s.forEach(function(x){var o=x.data();o.id=x.id;a.push(o);});A.meta=a;cb&&cb();}).catch(function(e){say("Load error: "+e.message);cb&&cb();});
 }
 function metaOf(p){return A.meta.filter(function(m){return m.path===p;})[0];}
 function upsert(p,f){
  var m=metaOf(p);
  if(m)return col().doc(m.id).update(f);
  var d={dash:"_adm",type:"jnsec",path:p,createdAt:Date.now()};for(var k in f)d[k]=f[k];
  return col().add(d);
 }
 function join(p,k){return p?p+"/"+k:k;}
 function kidsOf(path,base){
  var a=(base||[]).map(function(n){
   var o={},k;for(k in n)o[k]=n[k];
   o._p=join(path,n.k);var m=metaOf(o._p);o._m=m;
   if(m){if(m.title)o.t=m.title;if(m.icon)o.ic=m.icon;o._hidden=!!m.hidden;}
   if(!path&&A.dash[n.k]){o.kids=A.dash[n.k].kids;o.reg=1;}
   return o;
  });
  A.meta.filter(function(m){return m.custom&&(m.parent||"")===path;}).sort(function(p,q){return(p.createdAt||0)-(q.createdAt||0);}).forEach(function(m){
   a.push({k:m.key,t:m.title,ic:m.icon||"📁",_p:m.path,_m:m,_custom:1,_hidden:!!m.hidden,leaf:path?"custom":null,kids:path?null:[],container:!path});
  });
  return a;
 }

 /* ---------- overlay ---------- */
 function ov(){
  var o=$("rwNav");if(o)return o;
  o=document.createElement("div");o.id="rwNav";o.innerHTML='<div id="rwIn"></div>';document.body.appendChild(o);
  var m=document.createElement("div");m.id="rwMd";document.body.appendChild(m);
  o.addEventListener("click",onClick);m.addEventListener("click",onModal);
  document.addEventListener("change",function(ev){var i=ev.target;if(i&&i.id==="fYear"){ST.year=i.value;ST.edit=null;draw();}});
  return o;
 }
 A.visible=function(){var o=$("rwNav");return !!o&&o.style.display==="block";};
 A.open=function(){ov().style.display="block";fit();A.stack=[{n:{home:1,_p:""}}];A.hid=false;ST.edit=null;loadMeta(function(){draw();ov().scrollTop=0;});};
 A.hide=function(){var o=$("rwNav");if(o)o.style.display="none";document.body.classList.remove("rwDeep");};
 function top(){return A.stack[A.stack.length-1];}
 function root(){return $("rwIn");}
 function bar(n){return '<div class="bar"><button class="bk" data-a="bk">‹</button><span>'+(n.ic||"")+" "+esc(n.t||"")+'</span></div>';}
 function dashOf(n){var r=(n._p||"").split("/")[0];return A.dash[r]?A.dash[r].dash:r;}

 /* ---------- list screens ---------- */
 function listHTML(path,base){
  LIST=kidsOf(path,base);
  var home=!path,h="",hid=0;
  LIST.forEach(function(n,i){
   if(n._hidden){hid++;return;}
   var s=n.s;if(!s&&n.kids&&n.kids.length)s=n.kids.length+" sections";
   h+='<div class="rc" data-a="go" data-i="'+i+'"><span class="ib" style="background:'+COLS[i%COLS.length]+'">'+esc(n.ic||"📁")+'</span><div class="tx">'+esc(n.t)+(s?'<small>'+esc(s)+'</small>':'')+'</div><button class="bt ed" data-a="rn" data-i="'+i+'">✏️</button><button class="bt dl" data-a="dl" data-i="'+i+'">🗑</button></div>';
  });
  h+='<button class="add" data-a="add">＋ Add New '+(home?"Dashboard":"Section")+'</button>';
  if(hid){
   h+='<span class="hdl" data-a="hv">👁 Hidden ('+hid+') — tap to '+(A.hid?"close":"Restore")+'</span>';
   if(A.hid)LIST.forEach(function(n,i){if(n._hidden)h+='<div class="rc hd"><span class="ib" style="background:#ddd">'+esc(n.ic||"📁")+'</span><div class="tx">'+esc(n.t)+'<small>Hidden from students</small></div><button class="bt rs" data-a="rs" data-i="'+i+'">↩ Restore</button></div>';});
  }
  return h;
 }

 /* ---------- data for leaf pages ---------- */
 function loadData(dash,cb){
  var c=col();if(!c){cb();return;}
  c.where("dash","==",dash).get().then(function(s){var a=[];s.forEach(function(x){var o=x.data();o.id=x.id;a.push(o);});A.data=a;A.ddash=dash;cb();}).catch(function(e){say("Load error: "+e.message);cb();});
 }
 function byId(id){return A.data.filter(function(x){return x.id===id;})[0];}
 function ordJ(x){return Number(x.order)||0;}
 function ordS(x){return x.order==null||x.order===""?999999:Number(x.order);}
 function sortJ(a){return a.sort(function(p,q){return(ordJ(p)-ordJ(q))||((q.createdAt||0)-(p.createdAt||0));});}
 function sortS(a){return a.sort(function(p,q){return(ordS(p)-ordS(q))||((q.createdAt||0)-(p.createdAt||0));});}
 function reload(){loadData(A.ddash,draw);}

 function rowHTML(x,i,n){
  var u=x.url||"";
  return '<div class="row"><span style="font-size:20px">'+(KI[x.kind]||(x.section==="video"?"🎥":"📄"))+'</span><div class="tx"><b>'+esc(x.title||"")+'</b><small>'+esc((x.topic?x.topic+" · ":"")+u)+'</small></div>'+
   '<button class="bt mv" data-a="up" data-id="'+x.id+'">▲</button><button class="bt mv" data-a="dn" data-id="'+x.id+'">▼</button>'+
   '<button class="bt ed" data-a="ed" data-id="'+x.id+'">✏️</button><button class="bt dl" data-a="rm" data-id="'+x.id+'">🗑</button></div>';
 }
 /* spec: {t:"jn"|"subj", place|subject+section} */
 function specList(sp){
  if(sp.t==="subj")return sortS(A.data.filter(function(x){return x.type==="subj"&&x.subject===sp.subject&&x.section===sp.section;}));
  return sortJ(A.data.filter(function(x){return x.type==="jn"&&x.place===sp.place;}));
 }
 function itemsPage(sp){
  ST.spec=sp;
  var e=ST.edit?byId(ST.edit):null,a=specList(sp),h='<div class="pn"><div class="cap">'+(e?"✏️ Edit item":"＋ Add Item")+'</div>';
  if(sp.t==="subj"){
   var tp={};a.forEach(function(x){if(x.topic)tp[x.topic]=1;});
   h+='<label>Topic / Chapter (optional)</label><input id="fTopic" list="fTopics" value="'+esc(e?e.topic:"")+'" placeholder="e.g. Number series"><datalist id="fTopics">'+Object.keys(tp).map(function(k){return '<option value="'+esc(k)+'">';}).join("")+'</datalist>';
  }
  h+='<label>Title</label><input id="fTitle" value="'+esc(e?e.title:"")+'" placeholder="e.g. Chapter 1 · Notes">';
  h+='<label>Link (Drive / YouTube) — type is detected automatically</label><input id="fUrl" value="'+esc(e?e.url:"")+'" placeholder="https://…">';
  if(sp.t==="subj")h+='<label>Short info (optional)</label><input id="fText" value="'+esc(e?e.text:"")+'">';
  h+='<label>Order (small number shows first · optional)</label><input id="fOrd" type="number" value="'+esc(e&&e.order!=null&&e.order!==""?e.order:"")+'" placeholder="1">';
  h+='<button class="sv" data-a="sv">'+(e?"✅ Update":"✅ Save")+'</button>'+(e?'<button class="cn" data-a="cn">Cancel</button>':'');
  if(!e)h+='<details><summary>＋ Add many at once</summary><label>One per line:  Title | link</label><textarea id="fBulk" placeholder="Chapter 1 | https://…&#10;Chapter 2 | https://…"></textarea><button class="sv" data-a="bulk" style="margin-top:8px">✅ Add all</button></details>';
  h+='</div><div class="cap2">Items ('+a.length+')</div>';
  h+=a.length?a.map(rowHTML).join(""):'<div class="nt">Nothing added yet. (Students see a sample until you add content.)</div>';
  return h;
 }
 function docBase(sp){return sp.t==="subj"?{dash:A.ddash,type:"subj",subject:sp.subject,section:sp.section,targets:["all"]}:{dash:A.ddash,type:"jn",place:sp.place};}
 function okUrl(u){return !u||/^https?:\/\//i.test(u);}
 function saveItem(){
  if(!isAdmin())return;var sp=ST.spec,t=$("fTitle").value.trim(),u=$("fUrl").value.trim(),o=$("fOrd").value;
  if(!t){say("Enter a title.");return;}if(!okUrl(u)){say("Link must start with https://");return;}
  var d=docBase(sp);d.title=t;d.url=u;d.kind=kindOf(u);d.order=o===""?(sp.t==="subj"?null:0):Number(o);
  if(sp.t==="subj"){d.topic=$("fTopic").value.trim().replace(/\s+/g," ");d.text=$("fText").value.trim();}
  var p;if(ST.edit)p=col().doc(ST.edit).update(d);else{d.createdAt=Date.now();p=col().add(d);}
  p.then(function(){ST.edit=null;toast("✅ Saved");reload();}).catch(function(x){say("Save error: "+x.message);});
 }
 function bulkItems(){
  if(!isAdmin())return;var sp=ST.spec,ls=($("fBulk").value||"").split("\n").map(function(s){return s.trim();}).filter(Boolean);
  if(!ls.length){say("Paste at least one line.");return;}
  var jobs=[],bad=0,now=Date.now();
  ls.forEach(function(l,i){
   var p=l.split("|"),t=p[0].trim(),u=(p[1]||"").trim();
   if(!t||!okUrl(u)){bad++;return;}
   var d=docBase(sp);d.title=t;d.url=u;d.kind=kindOf(u);d.order=i+1;d.createdAt=now+i;
   if(sp.t==="subj"){d.topic="";d.text="";}
   jobs.push(col().add(d));
  });
  Promise.all(jobs).then(function(){toast("✅ "+jobs.length+" added"+(bad?" · "+bad+" skipped":""));reload();}).catch(function(x){say("Save error: "+x.message);});
 }
 function moveItem(id,dir){
  if(!isAdmin())return;var sp=ST.spec,a=specList(sp),i=a.map(function(x){return x.id;}).indexOf(id),j=i+dir;
  if(i<0||j<0||j>=a.length)return;
  var t=a[i];a[i]=a[j];a[j]=t;
  Promise.all(a.map(function(x,k){return Number(x.order)===k+1?null:col().doc(x.id).update({order:k+1});}).filter(Boolean)).then(reload).catch(function(x){say("Error: "+x.message);});
 }
 function delDoc(id){
  if(!isAdmin())return;
  openMd({mode:"cf",t:"🗑 Delete this item?",p:"This cannot be undone.",ok:function(){col().doc(id).delete().then(function(){ST.edit=null;toast("✅ Deleted");reload();}).catch(function(e){say("Delete error: "+e.message);});}});
 }

 function chips(a,on,act){return '<div class="chips">'+a.map(function(x){return '<span class="chip'+(x[0]===on?" on":"")+'" data-a="'+act+'" data-v="'+esc(x[0])+'">'+esc(x[1])+'</span>';}).join("")+'</div>';}

 function leafHTML(n){
  var l=n.leaf,h="";
  if(l==="subjsec")return itemsPage({t:"subj",subject:n.subject,section:n.section});
  if(l==="items")return itemsPage({t:"jn",place:n.place});
  if(l==="custom")return itemsPage({t:"jn",place:n._p});
  if(l==="years"){
   var ys=YEARS.slice();A.data.forEach(function(x){if(x.type==="jn"&&x.place&&x.place.indexOf(n.prefix+"/")===0){var y=x.place.slice(n.prefix.length+1).split("/")[0];if(y&&ys.indexOf(y)<0)ys.push(y);}});
   ys.sort().reverse();if(!ST.year)ST.year=ys[0];if(ys.indexOf(ST.year)<0)ys.unshift(ST.year);
   h+='<div class="pn"><div class="cap">Select year</div>'+chips(ys.map(function(y){return[y,y];}).concat([["__new","＋ New year"]]),ST.year,"yr")+'</div>';
   return h+itemsPage({t:"jn",place:n.prefix+"/"+ST.year});
  }
  if(l==="dates"){
   h+='<div class="pn"><div class="cap">📅 Dates</div>';
   n.dates.forEach(function(d){var o=A.data.filter(function(x){return x.type==="jndate"&&x.place===d[0];}).sort(function(a,b){return(b.createdAt||0)-(a.createdAt||0);})[0];h+='<label>'+d[1]+" "+d[2]+'</label><input type="date" class="aDt" data-k="'+d[0]+'" value="'+esc(o?o.date:"")+'">';});
   h+='<button class="sv" data-a="svd" style="margin-top:12px">✅ Save dates</button><div class="nt" style="margin:0">Students see the days left to the exam automatically.</div></div>';
   return h+itemsPage({t:"jn",place:n.place});
  }
  if(l==="rank")return rankPage();
  var t=n.info||"Nothing for the admin to do on this page.";
  h='<div class="nt">'+esc(t)+'</div>';
  if(n.test)h+='<button class="add" data-a="ct">➕ Open Create Test</button>';
  return h;
 }
 function ranks(){return A.data.filter(function(x){return x.type==="jnrank";}).sort(function(p,q){return(Number(p.order)||999)-(Number(q.order)||999);});}
 function rankPage(){
  var e=ST.edit?byId(ST.edit):null,a=ranks(),h='<div class="pn"><div class="cap">'+(e?"✏️ Edit":"＋ Add Rank")+'</div>';
  h+='<label>Student name</label><input id="rName" value="'+esc(e?e.title:"")+'"><label>Marks</label><input id="rScore" value="'+esc(e?e.score:"")+'"><label>Rank (1, 2, 3…)</label><input id="rRank" type="number" value="'+esc(e?e.order:(a.length+1))+'">';
  h+='<button class="sv" data-a="svr">'+(e?"✅ Update":"✅ Save")+'</button>'+(e?'<button class="cn" data-a="cn">Cancel</button>':'');
  if(!e)h+='<details><summary>＋ Add many at once</summary><label>One per line:  Name, Marks  (rank follows the order)</label><textarea id="rBulk" placeholder="Ravi Patel, 72&#10;Neha Shah, 70"></textarea><button class="sv" data-a="rbulk" style="margin-top:8px">✅ Add all</button></details>';
  h+='</div><div class="cap2">Rank list ('+a.length+')</div>';
  h+=a.length?a.map(function(x){return '<div class="row"><b>#'+esc(x.order)+'</b><div class="tx"><b>'+esc(x.title)+'</b><small>'+esc(x.score)+' marks</small></div><button class="bt ed" data-a="ed" data-id="'+x.id+'">✏️</button><button class="bt dl" data-a="rm" data-id="'+x.id+'">🗑</button></div>';}).join(""):'<div class="nt">No ranks yet.</div>';
  return h;
 }
 function saveRank(){
  if(!isAdmin())return;var t=$("rName").value.trim(),s=$("rScore").value.trim(),k=$("rRank").value;
  if(!t||k===""){say("Enter name and rank.");return;}
  var d={dash:A.ddash,type:"jnrank",title:t,score:s,order:Number(k)},p;
  if(ST.edit)p=col().doc(ST.edit).update(d);else{d.createdAt=Date.now();p=col().add(d);}
  p.then(function(){ST.edit=null;toast("✅ Saved");reload();}).catch(function(x){say("Save error: "+x.message);});
 }
 function bulkRank(){
  if(!isAdmin())return;var ls=($("rBulk").value||"").split("\n").map(function(s){return s.trim();}).filter(Boolean),k=ranks().length,now=Date.now(),jobs=[];
  ls.forEach(function(l,i){var p=l.split(",");var t=p[0].trim();if(!t)return;jobs.push(col().add({dash:A.ddash,type:"jnrank",title:t,score:(p[1]||"").trim(),order:k+jobs.length+1,createdAt:now+i}));});
  if(!jobs.length){say("Paste at least one line.");return;}
  Promise.all(jobs).then(function(){toast("✅ "+jobs.length+" added");reload();}).catch(function(x){say("Save error: "+x.message);});
 }
 function saveDates(){
  if(!isAdmin())return;
  var ins=[].slice.call(document.querySelectorAll("#rwNav .aDt")).filter(function(i){return i.value;});
  Promise.all(ins.map(function(i){
   var k=i.getAttribute("data-k"),o=A.data.filter(function(x){return x.type==="jndate"&&x.place===k;})[0];
   return o?col().doc(o.id).update({date:i.value,createdAt:Date.now()}):col().add({dash:A.ddash,type:"jndate",place:k,date:i.value,createdAt:Date.now()});
  })).then(function(){toast("✅ Dates saved");reload();}).catch(function(x){say("Save error: "+x.message);});
 }

 /* ---------- draw ---------- */
 function draw(){
  var r=root();if(!r)return;
  var n=top().n,h="";
  document.body.classList.toggle("rwDeep",A.stack.length>1);
  if(n.home)h='<div class="plq"><span>Which dashboard do you want to manage?</span></div>'+listHTML("",DEF);
  else if(n.kids||n.container)h=bar(n)+listHTML(n._p,n.kids||[]);
  else h=bar(n)+leafHTML(n);
  r.innerHTML=h;
 }
 function push(n){
  A.stack.push({n:n});ST.edit=null;ST.year="";A.hid=false;ov().scrollTop=0;
  if(n.kids||n.container){draw();return;}
  var d=dashOf(n);loadData(d,draw);
 }
 function pop(){if(A.stack.length>1){A.stack.pop();ST.edit=null;A.hid=false;draw();ov().scrollTop=0;}}

 /* ---------- modal ---------- */
 function openMd(o){
  A.md=o;var m=$("rwMd"),h='<div class="bx"><h3>'+o.t+'</h3>';
  if(o.mode==="fm")h+='<label>Name</label><input id="mName" value="'+esc(o.name||"")+'" placeholder="Section name"><label>Icon (emoji)</label><input id="mIcon" value="'+esc(o.icon||"")+'" placeholder="📁">';
  else h+='<p>'+o.p+'</p>';
  h+='<div class="bs"><button style="background:#888" data-a="mcl">Cancel</button><button style="background:'+(o.mode==="cf"?"#e63946":"#2fae4b")+'" data-a="mok">'+(o.mode==="cf"?"🗑 Delete":"✅ Save")+'</button></div></div>';
  m.innerHTML=h;m.style.display="flex";
 }
 function closeMd(){var m=$("rwMd");if(m)m.style.display="none";A.md=null;}
 function onModal(ev){
  var q=ev.target.closest("[data-a]");if(!q)return;var a=q.getAttribute("data-a"),o=A.md;
  if(a==="mcl"){closeMd();return;}
  if(a==="mok"&&o){
   if(o.mode==="fm"){var nm=$("mName").value.trim(),ic=$("mIcon").value.trim();if(!nm){say("Enter a name.");return;}closeMd();once(function(){o.ok(nm,ic);});}
   else{closeMd();once(o.ok);}
  }
 }
 function metaDone(){toast("✅ Saved");loadMeta(draw);}
 function metaErr(e){say("Error: "+e.message);}

 /* ---------- clicks ---------- */
 function onClick(ev){
  var q=ev.target.closest("[data-a]");if(!q)return;
  var a=q.getAttribute("data-a"),n=top().n,i=q.getAttribute("data-i"),nd=i!=null?LIST[Number(i)]:null,id=q.getAttribute("data-id");
  if(a==="bk")pop();
  else if(a==="go"&&nd){
   if(!n._p&&nd.k==="old"){A.hide();try{showPage("overview");}catch(e){}return;}
   if(!n._p&&!nd.reg&&!nd._custom){toast(nd.t+" admin file is not added yet.");return;}
   push(nd);
  }
  else if(a==="hv"){A.hid=!A.hid;draw();}
  else if(a==="rs"&&nd){if(!isAdmin())return;upsert(nd._p,{hidden:false}).then(metaDone).catch(metaErr);}
  else if(a==="rn"&&nd){openMd({mode:"fm",t:"✏️ Rename",name:nd.t,icon:nd.ic,ok:function(nm,ic){if(!isAdmin())return;(nd._m&&nd._custom?col().doc(nd._m.id).update({title:nm,icon:ic}):upsert(nd._p,{title:nm,icon:ic})).then(metaDone).catch(metaErr);}});}
  else if(a==="dl"&&nd){
   var cu=!!nd._custom;
   openMd({mode:"cf",t:"🗑 Delete “"+esc(nd.t)+"”?",p:cu?"This section you added will be deleted.":"The section will be hidden from students. Files inside are kept safely — you can <b>Restore</b> it anytime.",ok:function(){if(!isAdmin())return;(cu?col().doc(nd._m.id).delete():upsert(nd._p,{hidden:true})).then(metaDone).catch(metaErr);}});
  }
  else if(a==="add"){
   var path=n.home?"":n._p;
   openMd({mode:"fm",t:"＋ Add New "+(n.home?"Dashboard":"Section"),name:"",icon:"📁",ok:function(nm,ic){if(!isAdmin())return;var k="c"+Date.now();col().add({dash:"_adm",type:"jnsec",path:join(path,k),parent:path,key:k,custom:true,title:nm,icon:ic||"📁",createdAt:Date.now()}).then(metaDone).catch(metaErr);}});
  }
  else if(a==="sv")once(saveItem);
  else if(a==="bulk")once(bulkItems);
  else if(a==="svr")once(saveRank);
  else if(a==="rbulk")once(bulkRank);
  else if(a==="svd")once(saveDates);
  else if(a==="cn"){ST.edit=null;draw();}
  else if(a==="ed"){ST.edit=id;draw();ov().scrollTop=0;}
  else if(a==="rm")delDoc(id);
  else if(a==="up")moveItem(id,-1);
  else if(a==="dn")moveItem(id,1);
  else if(a==="yr"){var v=q.getAttribute("data-v");if(v==="__new"){var y=prompt("Enter new year (e.g. 2026):");if(y&&/^\d{4}$/.test(y.trim()))ST.year=y.trim();else return;}else ST.year=v;ST.edit=null;draw();}
  else if(a==="ct"){A.hide();try{clearCreator();showPage("create");}catch(e){}}
 }

 /* ---------- bottom bar + auto-open after login ---------- */
 function nav(){
  if($("rwSword"))return;
  var d=document.createElement("div");d.id="rwSword";
  d.innerHTML='<button data-p="home" class="on">🏠 Home</button><button data-p="manage">🗂 Manage</button><button data-p="settings">⚙ Settings</button>';
  document.body.appendChild(d);
  d.addEventListener("click",function(e){
   var b=e.target.closest("button");if(!b)return;var p=b.getAttribute("data-p");
   [].forEach.call(d.querySelectorAll("button"),function(z){z.classList.toggle("on",z===b);});
   if(p==="home"){A.open();return;}
   A.hide();
   try{var t=document.querySelector('nav button[onclick*="\''+p+'\'"]');showPage(p,t||undefined);}catch(x){}
  });
 }
 function fit(){var o=$("rwNav"),h=document.querySelector("header");if(!o)return;var t=h?Math.round(h.getBoundingClientRect().bottom):0;o.style.top=Math.max(0,t)+"px";
  /* phone in "Desktop site" mode: scale everything up so letters and buttons stay big */
  var sw=Math.min(screen.width||412,screen.height||900),iw=window.innerWidth,z=(sw<=700&&iw>sw*1.25)?iw/Math.max(sw,360):1,r=$("rwIn");
  if(r){if(z>1){r.style.zoom=z;r.style.maxWidth="none";r.style.width=(iw/z)+"px";}else{r.style.zoom="";r.style.maxWidth="";r.style.width="";}}
  var m=document.querySelector("#rwMd .bx");if(m)m.style.zoom=z>1?z:"";}
 var AUTO=false;
 function tick(){
  var ok=false,a=$("appArea"),d=$("rwSword");
  try{ok=!!currentAdmin;}catch(e){}
  var show=ok&&a&&a.style.display!=="none";
  if(d)d.style.display=show?"flex":"none";
  fit();
  if(show&&!AUTO){AUTO=true;A.open();}
  if(!show&&AUTO){AUTO=false;A.hide();}
 }
 function init(){ov();nav();setInterval(tick,500);}
 if(document.body)init();else document.addEventListener("DOMContentLoaded",init);
})();

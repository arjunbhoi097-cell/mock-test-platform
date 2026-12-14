/* REAL WORLD · એડમિન · JNV કન્ટેન્ટ — આ ફાઇલ ડિલીટ ન કરો
   admin.html માં </body> પહેલાં: <script src="rw_admin_jnv_DONT_DELETE.js"></script> */
(function(){
 "use strict";
 var CFG={"dash": "jnv", "icon": "🏛️", "label": "JNV કન્ટેન્ટ", "tree": {"t": "🏛️ JNV · પેજ પસંદ કરો", "kids": [{"t": "માનસિક ક્ષમતા", "s": "6 વિભાગ", "ic": "🧠", "kids": [{"t": "અભ્યાસ સામગ્રી", "s": "PDF · E-Books · Notes", "ic": "📚", "leaf": "subjsec", "subject": "mental", "section": "material"}, {"t": "ઉદાહરણ અને પ્રેક્ટિસ", "s": "Solved Examples", "ic": "✍️", "leaf": "subjsec", "subject": "mental", "section": "practice"}, {"t": "વિડિયો લેક્ચર", "s": "ટોપિક મુજબ", "ic": "🎥", "leaf": "subjsec", "subject": "mental", "section": "video"}, {"t": "શોર્ટ ટ્રિક્સ", "s": "ઝડપી ઉકેલ", "ic": "⚡", "leaf": "subjsec", "subject": "mental", "section": "trick"}, {"t": "જૂનાં પેપરના પ્રશ્નો", "s": "Previous Year", "ic": "📄", "leaf": "subjsec", "subject": "mental", "section": "paper"}, {"t": "મોક ટેસ્ટ", "s": "ટેસ્ટ વિભાગમાંથી", "ic": "📝", "leaf": "auto"}]}, {"t": "અંકગણિત", "s": "6 વિભાગ", "ic": "➕", "kids": [{"t": "અભ્યાસ સામગ્રી", "s": "PDF · E-Books · Notes", "ic": "📚", "leaf": "subjsec", "subject": "arith", "section": "material"}, {"t": "ઉદાહરણ અને પ્રેક્ટિસ", "s": "Solved Examples", "ic": "✍️", "leaf": "subjsec", "subject": "arith", "section": "practice"}, {"t": "વિડિયો લેક્ચર", "s": "ટોપિક મુજબ", "ic": "🎥", "leaf": "subjsec", "subject": "arith", "section": "video"}, {"t": "શોર્ટ ટ્રિક્સ", "s": "ઝડપી ઉકેલ", "ic": "⚡", "leaf": "subjsec", "subject": "arith", "section": "trick"}, {"t": "જૂનાં પેપરના પ્રશ્નો", "s": "Previous Year", "ic": "📄", "leaf": "subjsec", "subject": "arith", "section": "paper"}, {"t": "મોક ટેસ્ટ", "s": "ટેસ્ટ વિભાગમાંથી", "ic": "📝", "leaf": "auto"}]}, {"t": "ભાષા", "s": "6 વિભાગ", "ic": "📖", "kids": [{"t": "અભ્યાસ સામગ્રી", "s": "PDF · E-Books · Notes", "ic": "📚", "leaf": "subjsec", "subject": "lang", "section": "material"}, {"t": "ઉદાહરણ અને પ્રેક્ટિસ", "s": "Solved Examples", "ic": "✍️", "leaf": "subjsec", "subject": "lang", "section": "practice"}, {"t": "વિડિયો લેક્ચર", "s": "ટોપિક મુજબ", "ic": "🎥", "leaf": "subjsec", "subject": "lang", "section": "video"}, {"t": "શોર્ટ ટ્રિક્સ", "s": "ઝડપી ઉકેલ", "ic": "⚡", "leaf": "subjsec", "subject": "lang", "section": "trick"}, {"t": "જૂનાં પેપરના પ્રશ્નો", "s": "Previous Year", "ic": "📄", "leaf": "subjsec", "subject": "lang", "section": "paper"}, {"t": "મોક ટેસ્ટ", "s": "ટેસ્ટ વિભાગમાંથી", "ic": "📝", "leaf": "auto"}]}, {"t": "ગયા વર્ષનાં પેપર", "s": "વર્ષ મુજબ PDF / વિડિયો", "ic": "📄", "leaf": "years", "prefix": "jnv/papers", "years": ["2025", "2024", "2023", "2022", "2021", "2020"]}, {"t": "ફોર્મ અને પરીક્ષાની તારીખ", "s": "4 તારીખ + જાહેરાત", "ic": "📅", "leaf": "dates", "place": "jnv/form", "dates": [["start", "📝", "ફોર્મ શરૂ"], ["end", "⏰", "ફોર્મની છેલ્લી તારીખ"], ["admit", "🎫", "પ્રવેશપત્ર"], ["exam", "🏫", "પરીક્ષા તારીખ"]]}, {"t": "રેન્ક", "s": "નામ · માર્ક · રેન્ક", "ic": "🏆", "leaf": "rank"}, {"t": "મારી પ્રગતિ", "s": "આપમેળે — એડમિને કંઈ નથી કરવાનું", "ic": "📊", "leaf": "auto"}, {"t": "ફુલ મોક ટેસ્ટ", "s": "ટેસ્ટ વિભાગમાંથી (પ્રકાર: ફુલ મોક)", "ic": "🏆", "leaf": "auto", "info": "ટેસ્ટ બનાવતી વખતે પ્રકાર 'ફુલ મોક ટેસ્ટ' અને વિષય પસંદ કરો — બાળકોને આપમેળે દેખાશે."}, {"t": "રોજની પ્રેક્ટિસ", "s": "ટેસ્ટ વિભાગમાંથી (પ્રકાર: રોજની પ્રેક્ટિસ)", "ic": "🎯", "leaf": "auto", "info": "ટેસ્ટ બનાવતી વખતે પ્રકાર 'રોજની પ્રેક્ટિસ' અને વિષય પસંદ કરો — બાળકોને આપમેળે દેખાશે."}]}};
 function $(i){return document.getElementById(i);}
 function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
 function DB(){try{return window.db||(typeof db!=="undefined"?db:null)||firebase.firestore();}catch(e){return null;}}
 function isAdmin(){try{if(typeof requireAdmin==="function")return !!requireAdmin();}catch(e){}return true;}
 function pad2(n){return n<10?"0"+n:""+n;}
 function today(){var d=new Date();return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate());}
 var KINDS=[["pdf","📄 PDF"],["video","🎥 વિડિયો"],["link","🔗 લિંક"],["note","📝 નોટ"]];
 var DATA=[],STACK=[],ST={kind:"pdf",edit:null,year:"",sub:"",date:today()};
 var CSS="#rwAdm{position:fixed;inset:0;z-index:99990;background:#0f1b3d;color:#fff;font:15px system-ui,sans-serif;overflow:auto;display:none}"+
 "#rwAdm .bar{position:sticky;top:0;z-index:2;background:#162a5c;border-bottom:2px solid #d9a93a;padding:12px 14px;font-weight:800;font-size:17px;display:flex;gap:10px;align-items:center}"+
 "#rwAdm .bk{background:#d9a93a;color:#2a1c00;border:0;border-radius:50%;width:32px;height:32px;font-size:20px;font-weight:800}"+
 "#rwAdm .x{margin-left:auto;background:#d62828;color:#fff;border:0;border-radius:8px;padding:6px 10px;font-weight:800}"+
 "#rwAdm .c{margin:9px 12px;background:#fff;color:#14305c;border:2px solid #d9a93a;border-radius:14px;padding:12px;display:flex;gap:10px;align-items:center;font-weight:800;cursor:pointer}"+
 "#rwAdm .c small{display:block;font-weight:600;color:#667;font-size:12px}#rwAdm .c u{margin-left:auto;text-decoration:none;color:#b8860b;font-size:22px}#rwAdm .c.g{background:#eaf7ea;border-color:#4caf50;cursor:default}"+
 "#rwAdm .cap{background:#d9a93a;color:#2a1c00;font-weight:800;font-size:13px;padding:6px 12px;margin:12px 12px 6px;border-radius:9px}"+
 "#rwAdm .ch{margin:4px 12px}#rwAdm .chip{display:inline-block;background:#fff;color:#14305c;border:1.5px solid #d9a93a;border-radius:20px;padding:7px 13px;font-size:13px;font-weight:800;margin:3px 4px 0 0;cursor:pointer}#rwAdm .chip.on{background:#d9a93a;color:#2a1c00}"+
 "#rwAdm label{display:block;margin:10px 12px 3px;font-size:12px;color:#ffe9a8;font-weight:700}"+
 "#rwAdm input,#rwAdm select{display:block;width:calc(100% - 24px);margin:0 12px;padding:10px;border-radius:9px;border:1.5px solid #d9a93a;font-size:15px;background:#fff;color:#14305c}"+
 "#rwAdm .sv{display:block;width:calc(100% - 24px);margin:14px 12px 4px;padding:13px;border:0;border-radius:12px;background:linear-gradient(#28a745,#1b7a30);color:#fff;font-size:16px;font-weight:800}"+
 "#rwAdm .cn{display:block;width:calc(100% - 24px);margin:6px 12px;padding:10px;border:0;border-radius:12px;background:#555;color:#fff;font-weight:800}"+
 "#rwAdm .row{margin:7px 12px;background:#fff;color:#14305c;border-radius:11px;padding:9px 10px;display:flex;align-items:center;gap:8px;font-weight:800;font-size:14px}"+
 "#rwAdm .row div{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}#rwAdm .row small{display:block;font-weight:600;color:#778;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
 "#rwAdm .ed{background:#0b3a95;color:#fff;border:0;border-radius:8px;padding:7px 10px;font-weight:800}#rwAdm .dl{background:#d62828;color:#fff;border:0;border-radius:8px;padding:7px 10px;font-weight:800}"+
 "#rwAdm .nt{margin:10px 12px;background:#fff7dc;color:#4a3500;border-radius:10px;padding:9px 11px;font-size:13px;font-weight:700}"+
 "#rwDock{position:fixed;right:10px;bottom:76px;z-index:99980;display:flex;flex-direction:column;gap:8px}#rwDock button{background:linear-gradient(#e0a800,#b8860b);color:#2a1c00;border:2px solid #fff;border-radius:22px;padding:10px 14px;font-weight:800;font-size:14px;box-shadow:0 3px 10px rgba(0,0,0,.4)}";
 function css(){if($("rwAdmCss"))return;var s=document.createElement("style");s.id="rwAdmCss";s.textContent=CSS;document.head.appendChild(s);}
 function ov(){var o=$("rwAdm_"+CFG.dash);if(o)return o;css();o=document.createElement("div");o.id="rwAdm_"+CFG.dash;o.className="rwAdmO";o.setAttribute("style","position:fixed;inset:0;z-index:99990;background:#0f1b3d;color:#fff;font:15px system-ui,sans-serif;overflow:auto;display:none");o.innerHTML='<div id="rwAdm" style="position:static;display:block;inset:auto;overflow:visible"></div>';document.body.appendChild(o);return o;}
 function root(){ov();return $("rwAdm_"+CFG.dash).firstChild;}
 function col(){var d=DB();return d?d.collection("content"):null;}
 function load(cb){var c=col();if(!c){cb();return;}c.where("dash","==",CFG.dash).get().then(function(s){var a=[];s.forEach(function(x){var o=x.data();o.id=x.id;a.push(o);});DATA=a;cb();}).catch(function(e){alert("લોડ ભૂલ: "+e.message);cb();});}
 function items(place){var a=DATA.filter(function(x){return x.type==="jn"&&x.place===place;});a.sort(function(p,q){return((p.order||0)-(q.order||0))||((q.createdAt||0)-(p.createdAt||0));});return a;}
 function kids(prefix){var o={},out=[];DATA.forEach(function(x){if(x.type==="jn"&&x.place&&x.place.indexOf(prefix+"/")===0){var k=x.place.slice(prefix.length+1).split("/")[0];if(k&&!o[k]){o[k]=1;out.push(k);}}});return out;}
 function cur(){return STACK[STACK.length-1];}
 function open(){ov().style.display="block";STACK=[{n:CFG.tree}];ST.edit=null;load(draw);}
 function close(){ov().style.display="none";}
 function push(n){STACK.push({n:n});ST.edit=null;ST.year="";ST.sub="";ST.date=today();draw();}
 function pop(){if(STACK.length>1){STACK.pop();ST.edit=null;draw();}else close();}
 function bar(t){return '<div class="bar"><button class="bk" data-a="bk">‹</button><span>'+t+'</span><button class="x" data-a="cl">✕</button></div>';}
 function card(n,i){return '<div class="c'+(n.leaf==="auto"?" g":"")+'" data-a="go" data-i="'+i+'"><span style="font-size:24px">'+(n.ic||"📁")+'</span><div>'+esc(n.t)+(n.s?'<small>'+esc(n.s)+'</small>':'')+'</div>'+(n.leaf==="auto"?'':'<u>›</u>')+'</div>';}
 function chips(a,on,act){return '<div class="ch">'+a.map(function(x){return '<span class="chip'+(x[0]===on?" on":"")+'" data-a="'+act+'" data-v="'+esc(x[0])+'">'+esc(x[1])+'</span>';}).join("")+'</div>';}
 function rowHTML(x,sub){return '<div class="row"><span style="font-size:20px">'+(x.kind==="video"?"🎥":x.kind==="note"?"📝":x.kind==="link"?"🔗":"📄")+'</span><div>'+esc(x.title||"")+'<small>'+esc(sub||x.url||"")+'</small></div><button class="ed" data-a="ed" data-id="'+x.id+'">✏️</button><button class="dl" data-a="dl" data-id="'+x.id+'">🗑</button></div>';}
 /* ---- item editor (title/url/kind/order) ---- */
 function editor(place,opt){
  opt=opt||{};
  var e=ST.edit?DATA.filter(function(x){return x.id===ST.edit;})[0]:null;
  var k=e?(e.kind||"pdf"):ST.kind;
  var h='<div class="cap">'+(e?"✏️ ફેરફાર કરો":"＋ નવું ઉમેરો")+'</div>'+chips(KINDS,k,"kd");
  h+='<label>નામ</label><input id="aTitle" value="'+esc(e?e.title:"")+'" placeholder="'+esc(opt.ph||"જેમ કે: પ્રકરણ 1 · નોટ્સ")+'">';
  h+='<label>લિંક (Drive / YouTube)</label><input id="aUrl" value="'+esc(e?e.url:"")+'" placeholder="https://…">';
  h+='<label>ક્રમ (નાનો નંબર પહેલાં દેખાય · વૈકલ્પિક)</label><input id="aOrd" type="number" value="'+esc(e&&e.order!=null?e.order:"")+'" placeholder="1">';
  h+='<button class="sv" data-a="sv" data-p="'+esc(place)+'">'+(e?"✅ અપડેટ":"✅ Save")+'</button>'+(e?'<button class="cn" data-a="cn">રદ</button>':'');
  var a=items(place);
  h+='<div class="cap">મૂકેલું ('+a.length+')</div>';
  h+=a.length?a.map(function(x){return rowHTML(x,x.url);}).join(""):'<div class="nt">હજી કંઈ મૂક્યું નથી. (બાળકોને હમણાં "નમૂનો" દેખાય છે)</div>';
  return h;
 }

 function subjItems(n){var a=DATA.filter(function(x){return x.type==="subj"&&x.subject===n.subject&&x.section===n.section;});a.sort(function(p,q){var oa=p.order==null||p.order===""?999999:Number(p.order),ob=q.order==null||q.order===""?999999:Number(q.order);return(oa-ob)||((q.createdAt||0)-(p.createdAt||0));});return a;}
 function subjEditor(n){
  var e=ST.edit?DATA.filter(function(x){return x.id===ST.edit;})[0]:null,h="",a=subjItems(n),tp={};
  a.forEach(function(x){if(x.topic)tp[x.topic]=1;});
  h+='<div class="cap">'+(e?"✏️ ફેરફાર કરો":"＋ નવું ઉમેરો")+'</div>';
  h+='<label>ટોપિક / પ્રકરણ (વૈકલ્પિક — એક જ ટોપિકનું ભેગું દેખાય)</label><input id="sTopic" list="sTopics" value="'+esc(e?e.topic:"")+'" placeholder="જેમ કે: સંખ્યાશ્રેણી"><datalist id="sTopics">'+Object.keys(tp).map(function(k){return '<option value="'+esc(k)+'">';}).join("")+'</datalist>';
  h+='<label>નામ</label><input id="sTitle" value="'+esc(e?e.title:"")+'" placeholder="જેમ કે: પ્રકરણ 1 · નોટ્સ">';
  h+='<label>લિંક (Drive / YouTube)</label><input id="sUrl" value="'+esc(e?e.url:"")+'" placeholder="https://…">';
  h+='<label>ટૂંકી માહિતી (વૈકલ્પિક)</label><input id="sText" value="'+esc(e?e.text:"")+'">';
  h+='<label>ક્રમ (નાનો નંબર પહેલાં · વૈકલ્પિક)</label><input id="sOrd" type="number" value="'+esc(e&&e.order!=null&&e.order!==""?e.order:"")+'">';
  h+='<button class="sv" data-a="svs">'+(e?"✅ અપડેટ":"✅ Save")+'</button>'+(e?'<button class="cn" data-a="cn">રદ</button>':'');
  h+='<div class="cap">મૂકેલું ('+a.length+')</div>';
  h+=a.length?a.map(function(x){return '<div class="row"><span style="font-size:20px">'+(n.section==="video"?"🎥":"📄")+'</span><div>'+esc(x.title||x.q||"")+'<small>'+esc((x.topic?x.topic+" · ":"")+(x.url||(x.q?"પ્રશ્ન (MCQ)":"")))+'</small></div>'+(x.q?'':'<button class="ed" data-a="ed" data-id="'+x.id+'">✏️</button>')+'<button class="dl" data-a="dl" data-id="'+x.id+'">🗑</button></div>';}).join(""):'<div class="nt">હજી કંઈ મૂક્યું નથી.</div>';
  return h;
 }
 function saveSubj(n){
  if(!isAdmin())return;
  var t=$("sTitle").value.trim(),u=$("sUrl").value.trim(),o=$("sOrd").value;
  if(!t){say("નામ લખો.");return;}
  if(!okUrl(u)){say("લિંક https:// થી શરૂ થવી જોઈએ.");return;}
  var d={dash:CFG.dash,type:"subj",subject:n.subject,section:n.section,topic:$("sTopic").value.trim().replace(/\s+/g," "),title:t,url:u,text:$("sText").value.trim(),order:o===""?null:Number(o),targets:["all"]};
  var p=ST.edit?col().doc(ST.edit).update(d):(d.createdAt=Date.now(),col().add(d));
  p.then(function(){ST.edit=null;toast("✅ સેવ થયું");load(draw);}).catch(function(x){say("Save Error: "+x.message);});
 }
 function leafBody(n){
  if(n.leaf==="subjsec")return subjEditor(n);
  var h="",p;
  if(n.leaf==="items"){return editor(n.place,n);}
  if(n.leaf==="years"){
   var ys=(n.years||[]).slice();kids(n.prefix).forEach(function(x){if(ys.indexOf(x)<0)ys.push(x);});ys.sort().reverse();
   if(!ST.year||ys.indexOf(ST.year)<0&&ST.year!=="__"+ST.year)ST.year=ST.year||ys[0];
   h+='<div class="cap">વર્ષ પસંદ કરો</div>'+chips(ys.map(function(y){return[y,y];}).concat([["__new","＋ નવું વર્ષ"]]),ST.year,"yr");
   return h+editor(n.prefix+"/"+ST.year,n);
  }
  if(n.leaf==="subdate"){
   var subs=n.subs;if(!ST.sub)ST.sub=subs[0][0];
   h+='<div class="cap">વિષય</div>'+chips(subs,ST.sub,"sb");
   h+='<label>📅 તારીખ</label><input id="aDate" type="date" value="'+esc(ST.date)+'" data-a="dt">';
   return h+editor(n.prefix+"/"+ST.sub+"/"+ST.date,n);
  }
  if(n.leaf==="dates"){
   h+='<div class="cap">📅 તારીખો</div>';
   n.dates.forEach(function(d){var o=DATA.filter(function(x){return x.type==="jndate"&&x.place===d[0];}).sort(function(a,b){return(b.createdAt||0)-(a.createdAt||0);})[0];h+='<label>'+d[1]+" "+d[2]+'</label><input type="date" class="aDt" data-k="'+d[0]+'" value="'+esc(o?o.date:"")+'">';});
   h+='<button class="sv" data-a="svd">✅ તારીખો Save</button><div class="nt">બાળકોને પરીક્ષાને કેટલા દિવસ બાકી છે તે આપમેળે દેખાશે.</div>';
   return h+editor(n.place,{ph:"જેમ કે: અરજી કરવાની લિંક"});
  }
  if(n.leaf==="rank"){
   var e=ST.edit?DATA.filter(function(x){return x.id===ST.edit;})[0]:null;
   h+='<div class="cap">'+(e?"✏️ ફેરફાર":"＋ રેન્ક ઉમેરો")+'</div><label>બાળકનું નામ</label><input id="rName" value="'+esc(e?e.title:"")+'"><label>માર્ક</label><input id="rScore" value="'+esc(e?e.score:"")+'"><label>રેન્ક (1,2,3…)</label><input id="rRank" type="number" value="'+esc(e?e.order:"")+'">';
   h+='<button class="sv" data-a="svr">'+(e?"✅ અપડેટ":"✅ Save")+'</button>'+(e?'<button class="cn" data-a="cn">રદ</button>':'');
   var a=DATA.filter(function(x){return x.type==="jnrank";}).sort(function(p,q){return(Number(p.order)||999)-(Number(q.order)||999);});
   h+='<div class="cap">રેન્ક યાદી ('+a.length+')</div>'+(a.length?a.map(function(x){return '<div class="row"><span>#'+esc(x.order)+'</span><div>'+esc(x.title)+'<small>'+esc(x.score)+' માર્ક</small></div><button class="ed" data-a="ed" data-id="'+x.id+'">✏️</button><button class="dl" data-a="dl" data-id="'+x.id+'">🗑</button></div>';}).join(""):'<div class="nt">હજી રેન્ક નથી.</div>');
   return h;
  }
  return '<div class="nt">'+esc(n.info||"આ પેજમાં એડમિને કંઈ કરવાનું નથી.")+'</div>';
 }
 function draw(){
  var r=root(),n=cur().n,h="";
  if(n.kids){h=bar(esc(n.t))+n.kids.map(function(k,i){return card(k,i);}).join("");}
  else h=bar((n.ic||"")+" "+esc(n.t))+leafBody(n);
  r.innerHTML=h;
 }
 var BUSY=false;
 function toast(m){var t=$("rwAdmToast");if(!t){t=document.createElement("div");t.id="rwAdmToast";t.setAttribute("style","position:fixed;left:50%;bottom:30px;transform:translateX(-50%);z-index:100000;background:#1b7a30;color:#fff;border:2px solid #fff;border-radius:22px;padding:10px 18px;font:800 15px system-ui,sans-serif;display:none");document.body.appendChild(t);}t.textContent=m;t.style.display="block";clearTimeout(t._t);t._t=setTimeout(function(){t.style.display="none";},1600);}
 function say(m){alert(m);}
 function okUrl(u){return !u||/^https?:\/\//i.test(u);}
 function saveItem(place){
  if(!isAdmin())return;
  var t=$("aTitle").value.trim(),u=$("aUrl").value.trim(),o=$("aOrd").value;
  if(!t){say("નામ લખો.");return;}
  if(!okUrl(u)){say("લિંક https:// થી શરૂ થવી જોઈએ.");return;}
  var e=ST.edit,d={dash:CFG.dash,type:"jn",place:place,title:t,url:u,kind:ST.kind,order:o===""?0:Number(o)};
  if(e){var ex=DATA.filter(function(x){return x.id===e;})[0];d.kind=ST.kind;
   col().doc(e).update(d).then(function(){ST.edit=null;toast("✅ સેવ થયું");load(draw);}).catch(function(x){say("Save Error: "+x.message);});
  }else{d.createdAt=Date.now();col().add(d).then(function(){toast("✅ સેવ થયું");load(draw);}).catch(function(x){say("Save Error: "+x.message);});}
 }
 function saveDates(){
  if(!isAdmin())return;
  var ins=[].slice.call(document.querySelectorAll("#rwAdm_"+CFG.dash+" .aDt")),n=0,errs=0;
  var jobs=ins.filter(function(i){return i.value;}).map(function(i){
   var k=i.getAttribute("data-k"),o=DATA.filter(function(x){return x.type==="jndate"&&x.place===k;})[0];
   return o?col().doc(o.id).update({date:i.value,createdAt:Date.now()}):col().add({dash:CFG.dash,type:"jndate",place:k,date:i.value,createdAt:Date.now()});
  });
  Promise.all(jobs).then(function(){say("તારીખો સેવ થઈ ✅");load(draw);}).catch(function(x){say("Save Error: "+x.message);});
 }
 function saveRank(){
  if(!isAdmin())return;
  var t=$("rName").value.trim(),s=$("rScore").value.trim(),k=$("rRank").value;
  if(!t||k===""){say("નામ અને રેન્ક લખો.");return;}
  var d={dash:CFG.dash,type:"jnrank",title:t,score:s,order:Number(k)};
  var p=ST.edit?col().doc(ST.edit).update(d):(d.createdAt=Date.now(),col().add(d));
  p.then(function(){ST.edit=null;toast("✅ સેવ થયું");load(draw);}).catch(function(x){say("Save Error: "+x.message);});
 }
 function onClick(ev){
  var o=$("rwAdm_"+CFG.dash);var q=ev.target.closest("[data-a]");if(!q||!o||!o.contains(q))return;
  var a=q.getAttribute("data-a"),n=cur().n;
  if(a==="bk")pop();
  else if(a==="cl")close();
  else if(a==="go")push(n.kids[Number(q.getAttribute("data-i"))]);
  else if(a==="kd"){var mk={"pdf":1,"video":1,"link":1,"note":1};ST.kind=q.getAttribute("data-v");var t=$("aTitle"),u=$("aUrl"),od=$("aOrd"),sv=[t&&t.value,u&&u.value,od&&od.value];draw();if($("aTitle")){$("aTitle").value=sv[0]||"";$("aUrl").value=sv[1]||"";$("aOrd").value=sv[2]||"";}}
  else if(a==="yr"){var v=q.getAttribute("data-v");if(v==="__new"){var y=prompt("નવું વર્ષ લખો (જેમ કે 2026):");if(y&&/^\d{4}$/.test(y.trim()))ST.year=y.trim();else return;}else ST.year=v;ST.edit=null;draw();}
  else if(a==="sb"){ST.sub=q.getAttribute("data-v");ST.edit=null;draw();}
  else if(a==="sv"){if(BUSY)return;BUSY=true;setTimeout(function(){BUSY=false;},900);saveItem(q.getAttribute("data-p"));}
  else if(a==="svd")saveDates();
  else if(a==="svs"){if(BUSY)return;BUSY=true;setTimeout(function(){BUSY=false;},900);saveSubj(n);}
  else if(a==="svr")saveRank();
  else if(a==="cn"){ST.edit=null;draw();}
  else if(a==="ed"){ST.edit=q.getAttribute("data-id");var x=DATA.filter(function(z){return z.id===ST.edit;})[0];if(x&&x.kind)ST.kind=x.kind;draw();var oo=ov();oo.scrollTop=0;}
  else if(a==="dl"){if(!isAdmin())return;if(!confirm("આ Delete કરવું છે?"))return;col().doc(q.getAttribute("data-id")).delete().then(function(){ST.edit=null;toast("✅ સેવ થયું");load(draw);}).catch(function(e){say("Delete Error: "+e.message);});}
 }
 function init(){
  css();
  var dock=$("rwDock");if(!dock){dock=document.createElement("div");dock.id="rwDock";document.body.appendChild(dock);}
  if($("rwDockB_"+CFG.dash))return;
  var b=document.createElement("button");b.id="rwDockB_"+CFG.dash;b.type="button";b.textContent=CFG.icon+" "+CFG.label;b.onclick=open;dock.appendChild(b);
  ov();document.addEventListener("click",onClick);
  if(!window.__rwDockT){window.__rwDockT=setInterval(function(){var dk=$("rwDock");if(!dk)return;var ok=false;try{ok=!!currentAdmin;}catch(e){ok=true;}dk.style.display=ok?"flex":"none";},600);}
  document.addEventListener("change",function(ev){var i=ev.target;if(i&&i.id==="aDate"&&i.value){ST.date=i.value;ST.edit=null;draw();}});
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

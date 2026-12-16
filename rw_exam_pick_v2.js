/* REAL WORLD - Govt Job: ek ke vadhare exam pasand karo, pachi te j exam dekhay.
   rw_govt_job_DONT_DELETE (..).js pachi load thay chhe ane window.rwGv ne wrap kare chhe. */
(function(){
 var pickMode=false;
 function $(i){return document.getElementById(i);}
 function key(){var n="";try{n=localStorage.getItem("rwStudent")||"";}catch(e){}return "rwGjExam_"+n;}
 function getSel(){try{return (localStorage.getItem(key())||"").split(",").filter(Boolean);}catch(e){return [];}}
 function setSel(a){try{if(a&&a.length)localStorage.setItem(key(),a.join(","));else localStorage.removeItem(key());}catch(e){}}
 function idOf(b){var g=b&&b.getAttribute&&b.getAttribute("data-gj")||"";var m=g.match(/^gj~ex~([^~]+)$/);return m?decodeURIComponent(m[1]):"";}
 function css(){
  if($("rwPickCss"))return;
  var s=document.createElement("style");s.id="rwPickCss";
  s.textContent="#rwGv .ex.rwSel{outline:calc(var(--u)*2.5) solid #ffd75a;outline-offset:calc(var(--u)*-2)}"+
   "#rwGv .ex.rwTick::after{content:'✔';position:absolute;top:calc(var(--u)*3);right:calc(var(--u)*5);background:#1fa24a;color:#fff;border-radius:50%;width:calc(var(--u)*18);height:calc(var(--u)*18);line-height:calc(var(--u)*18);text-align:center;font-size:calc(var(--u)*11);font-weight:900}"+
   "#rwGv .ex{position:relative}"+
   "#rwGv .rwChg{background:linear-gradient(#fff,#e6eefc);color:#0a2a74!important;border:calc(var(--u)*1.5) solid #ffd75a;border-radius:99px;padding:calc(var(--u)*4) calc(var(--u)*11);font-size:calc(var(--u)*11)!important;font-weight:800;cursor:pointer}"+
   "#rwGv .rwSave{background:linear-gradient(#2fbf5b,#17843a);color:#fff!important;border-color:#fff}"+
   "#rwGv .rwHint{font-size:calc(var(--u)*10);color:#fff3c4;font-weight:700;padding:calc(var(--u)*4) calc(var(--u)*8)}";
  document.head.appendChild(s);
 }
 function apply(){
  var gw=$("rwGv");if(!gw)return;
  css();
  var sel=getSel(),gh=gw.querySelector(".gh"),gx=gw.querySelector(".gx");
  var btns=gw.querySelectorAll(".ex"),i,id;
  var old=gw.querySelector(".rwHint");if(old)old.remove();
  for(i=0;i<btns.length;i++){btns[i].classList.remove("rwSel","rwTick");btns[i].style.display="";}
  var sp=gh?gh.querySelector("span"):null;
  if(pickMode){
   gw.classList.add("all");
   for(i=0;i<btns.length;i++){id=idOf(btns[i]);if(sel.indexOf(id)>=0)btns[i].classList.add("rwTick","rwSel");}
   if(gh){gh.firstChild.nodeValue="🎯 Select Exams";}
   if(sp){sp.removeAttribute("data-all");sp.removeAttribute("data-chg");sp.setAttribute("data-save","1");sp.className="rwChg rwSave";sp.textContent="✔ Save ("+sel.length+")";}
   if(gx){var h=document.createElement("div");h.className="rwHint";h.textContent="જેટલી જોઈએ તેટલી પરીક્ષા દબાવો ✔ પછી Save દબાવો";gx.parentNode.insertBefore(h,gx);}
   return;
  }
  if(!sel.length)return;
  var shown=0;
  for(i=0;i<btns.length;i++){id=idOf(btns[i]);if(sel.indexOf(id)>=0){btns[i].classList.add("rwSel");shown++;}else btns[i].style.display="none";}
  if(!shown){setSel([]);for(i=0;i<btns.length;i++)btns[i].style.display="";return;}
  gw.classList.remove("all");
  var gl=gw.querySelectorAll(".gl");for(i=0;i<gl.length;i++)gl[i].style.display="none";
  if(gh){gh.firstChild.nodeValue="🎯 My Exams";}
  if(sp){sp.removeAttribute("data-all");sp.removeAttribute("data-save");sp.setAttribute("data-chg","1");sp.className="rwChg";sp.textContent="🔄 Exam બદલો";}
 }
 var RG1=window.rwGv;
 window.rwGv=function(on){
  if(RG1)RG1.apply(this,arguments);
  if(!on)return;
  try{apply();}catch(e){}
  var gw=$("rwGv");
  if(gw&&!gw._pick){
   gw._pick=1;
   gw.addEventListener("click",function(ev){
    var t=ev.target;if(!t||!t.closest)return;
    var c=t.closest("[data-chg]"),s=t.closest("[data-save]");
    if(c&&gw.contains(c)){ev.stopPropagation();ev.preventDefault();pickMode=true;apply();return;}
    if(s&&gw.contains(s)){ev.stopPropagation();ev.preventDefault();pickMode=false;window.rwGv(true);return;}
    var b=t.closest(".ex");
    if(b&&gw.contains(b)){
     var id=idOf(b);if(!id)return;
     if(pickMode){ev.stopPropagation();ev.preventDefault();
      var a=getSel(),k=a.indexOf(id);if(k>=0)a.splice(k,1);else a.push(id);setSel(a);apply();return;}
     var a2=getSel();if(a2.indexOf(id)<0){a2.push(id);setSel(a2);}
    }
   },true);
  }
 };
})();

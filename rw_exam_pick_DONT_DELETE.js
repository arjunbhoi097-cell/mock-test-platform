/* REAL WORLD - Govt Job: ek vaar exam pasand karo, pachi te j exam dekhay.
   Aa file rw_govt_job_DONT_DELETE (..).js pachi load thay chhe ane window.rwGv ne upar thi wrap kare chhe. */
(function(){
 function $(i){return document.getElementById(i);}
 function key(){var n="";try{n=localStorage.getItem("rwStudent")||"";}catch(e){}return "rwGjExam_"+n;}
 function getSel(){try{return localStorage.getItem(key())||"";}catch(e){return "";}}
 function setSel(v){try{if(v)localStorage.setItem(key(),v);else localStorage.removeItem(key());}catch(e){}}
 function idOf(b){var g=b&&b.getAttribute&&b.getAttribute("data-gj")||"";var m=g.match(/^gj~ex~([^~]+)$/);return m?decodeURIComponent(m[1]):"";}
 function css(){
  if($("rwPickCss"))return;
  var s=document.createElement("style");s.id="rwPickCss";
  s.textContent="#rwGv .ex.rwSel{display:block!important;width:calc(var(--u)*150)}"+
   "#rwGv .gx.rwOne{overflow:visible}"+
   "#rwGv .rwChg{background:linear-gradient(#fff,#e6eefc);color:#0a2a74!important;border:calc(var(--u)*1.5) solid #ffd75a;border-radius:99px;padding:calc(var(--u)*4) calc(var(--u)*11);font-size:calc(var(--u)*11)!important;font-weight:800;cursor:pointer}"+
   "#rwGv .rwMy{font-size:calc(var(--u)*10);color:#cfe0ff;font-weight:700;align-self:center;margin-left:calc(var(--u)*10);line-height:1.3}";
  document.head.appendChild(s);
 }
 function apply(){
  var gw=$("rwGv");if(!gw)return;
  css();
  var id=getSel(),gx=gw.querySelector(".gx"),gh=gw.querySelector(".gh");
  var btns=gw.querySelectorAll(".ex"),found=null;
  for(var i=0;i<btns.length;i++){btns[i].classList.remove("rwSel");if(idOf(btns[i])===id&&id)found=btns[i];}
  if(gx)gx.classList.remove("rwOne");
  if(!found){ /* kai pasand nathi: badhu dekhay */
   if(id)setSel("");
   return;
  }
  gw.classList.remove("all");
  for(i=0;i<btns.length;i++){if(btns[i]!==found)btns[i].style.display="none";else btns[i].style.display="";}
  var gl=gw.querySelectorAll(".gl");for(i=0;i<gl.length;i++)gl[i].style.display="none";
  found.classList.add("rwSel");
  if(gx){gx.classList.add("rwOne");
   if(!gx.querySelector(".rwMy")){var m=document.createElement("div");m.className="rwMy";m.innerHTML="તમારી પરીક્ષા ✔<br>બીજી પરીક્ષા જોવા<br>👉 બદલો દબાવો";gx.appendChild(m);}}
  if(gh){gh.firstChild.nodeValue="🎯 My Exam";var sp=gh.querySelector("span");
   if(sp){sp.removeAttribute("data-all");sp.setAttribute("data-chg","1");sp.className="rwChg";sp.textContent="🔄 Exam બદલો";}}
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
    var c=t.closest("[data-chg]");
    if(c&&gw.contains(c)){ev.stopPropagation();ev.preventDefault();setSel("");
     var bs=gw.querySelectorAll(".ex");for(var i=0;i<bs.length;i++){bs[i].style.display="";bs[i].classList.remove("rwSel");}
     window.rwGv(true);return;}
    var b=t.closest(".ex");
    if(b&&gw.contains(b)){var id=idOf(b);if(id)setSel(id);}
   },true);
  }
 };
})();

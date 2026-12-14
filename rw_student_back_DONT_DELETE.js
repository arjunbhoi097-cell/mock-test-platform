/* REAL WORLD · Student · Back button = "Exit?" question — DO NOT DELETE
   student.html: put as the LAST script, just before </body>:
   <script src="rw_student_back_DONT_DELETE.js"></script> */
(function(){
 "use strict";
 if(window.__rwBack)return;window.__rwBack=1;
 var SK="rwGuardSet",steps=0,open=false,leaving=false;
 function has(){try{return sessionStorage.getItem(SK)==="1";}catch(e){return false;}}
 function logged(){try{return !!localStorage.getItem("rwStudent");}catch(e){return false;}}

 /* one extra history entry at the very bottom, so the Back button can be caught */
 try{
  if(!has()&&!(history.state&&history.state.rwGuard)){
   var cur=history.state;
   history.replaceState({rwGuard:1},"",location.href);
   history.pushState(cur||{rwApp:true,route:{page:"dashboard",section:"home"}},"",location.href);
   sessionStorage.setItem(SK,"1");
  }
 }catch(e){}

 /* the question box */
 function box(){
  var b=document.getElementById("rwExitBox");if(b)return b;
  b=document.createElement("div");b.id="rwExitBox";
  b.style.cssText="position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;padding:22px;font-family:system-ui,sans-serif";
  b.innerHTML='<div style="width:100%;max-width:340px;background:#fff;border:3px solid #e0a800;border-radius:20px;padding:20px;text-align:center;box-shadow:0 0 30px rgba(0,0,0,.6)">'+
   '<div style="font-size:42px">🚪</div>'+
   '<div style="font-size:20px;font-weight:800;color:#0a2a6e;margin:6px 0">Exit REAL WORLD?</div>'+
   '<div style="font-size:14px;color:#555;margin-bottom:16px">શું તમે બહાર નીકળવા માંગો છો?</div>'+
   '<div style="display:flex;gap:10px"><button id="rwExNo" style="flex:1;padding:14px;border:0;border-radius:14px;background:#e8eefb;color:#0a2a6e;font-size:17px;font-weight:800">Cancel</button>'+
   '<button id="rwExYes" style="flex:1;padding:14px;border:0;border-radius:14px;background:linear-gradient(#ffd45a,#ff9f1c);color:#3a2000;font-size:17px;font-weight:800">OK</button></div></div>';
  document.body.appendChild(b);
  b.querySelector("#rwExNo").onclick=function(){open=false;b.style.display="none";};
  b.querySelector("#rwExYes").onclick=function(){
   open=false;b.style.display="none";leaving=true;
   try{history.go(-steps);}catch(e){}
   setTimeout(function(){leaving=false;},1200);   /* still here (installed app)? stay */
  };
  return b;
 }
 function ask(n){
  steps=n;
  if(open)return;
  open=true;box().style.display="flex";
 }

 /* Back pressed on the very first screen → ask instead of leaving */
 window.addEventListener("popstate",function(ev){
  if(leaving)return;
  var st=ev.state;
  var g=!!(st&&st.rwGuard),a=!!(st&&st.rwAuth&&logged());
  if(!g&&!a)return;                       /* normal in-app Back: leave it alone */
  ev.stopImmediatePropagation();
  ask(g?2:((st.d||0)+3));
  try{history.forward();}catch(e){}       /* stay on the same screen behind the question */
 },true);
})();

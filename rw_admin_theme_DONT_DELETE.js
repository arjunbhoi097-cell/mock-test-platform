/* REAL WORLD · એડમિન થીમ (રાજસી લાલ-સોનેરી) — આ ફાઇલ ડિલીટ ન કરો
   admin.html માં </body> પહેલાં (બીજી એડમિન ફાઇલોની ઉપર): <script src="rw_admin_theme_DONT_DELETE.js"></script>
   જરૂરી ચિત્રો (admin.html ની બાજુમાં): rw_admin_open_bg.webp , rw_admin_nav_strip.webp */
(function(){
 "use strict";
 var G="#f5c542",G2="#ffe27a",M="#5a0d12",M2="#3d070d",R="#8b1118",CR="#fff3d6";
 var css=[
 "body{background:radial-gradient(circle at 50% 0,#7a1018,"+M2+" 70%) fixed!important;color:"+CR+"!important}",
 "header{background:linear-gradient(100deg,"+R+","+M+")!important;border-bottom:3px solid "+G+"!important}",
 ".brand,.brand span{color:"+G+"!important;font-family:Georgia,serif}header small{color:#ffe9c8!important}",
 ".admin-chip{background:linear-gradient("+G2+",#e0a800)!important;color:#4a0a10!important;border:2px solid #fff3c0!important}",
 "nav{background:linear-gradient(180deg,"+M+","+M2+")!important;border-right:2px solid "+G+"!important}",
 ".nav-label{color:"+G+"!important}nav button{color:"+CR+"!important}",
 "nav button:hover,nav button.active{background:linear-gradient("+G2+",#e0a800)!important;color:#4a0a10!important}",
 "main{padding-bottom:120px!important}h1,h2,h3,.small{color:"+G2+"!important}",
 ".card,.question,.test-row,.stat{background:"+CR+"!important;color:#4a0a10!important;border:2px solid "+G+"!important;box-shadow:0 6px 18px rgba(0,0,0,.45)!important}",
 ".card h1,.card h2,.card h3,.card .small,.stat,.stat b{color:#6b1118!important}",
 ".stat{background:linear-gradient("+G2+",#e0a800)!important;color:#4a0a10!important}.stat b{color:#4a0a10!important}",
 "label{color:"+G2+"!important}.card label{color:#6b1118!important}",
 "input,select,textarea{background:#fff8e6!important;color:#4a0a10!important;border:2px solid #d9a93a!important}",
 "button.action{background:linear-gradient("+G2+",#e0a800)!important;color:#4a0a10!important;border:2px solid #fff3c0!important}",
 "button.secondary{background:linear-gradient(#e7c8c8,#c98a8a)!important;color:#4a0a10!important}button.danger{background:#c41212!important;color:#fff!important}button.green{background:linear-gradient(#2fae4b,#1b7a30)!important;color:#fff!important}",
 "a{color:#8b1118!important}",
 "#loginScreen{background:#3d070d url(rw_admin_open_bg.webp) center top/cover no-repeat!important}",
 "#loginScreen:before{content:'';position:absolute;inset:0;background:rgba(40,4,8,.74);backdrop-filter:blur(3px)}",
 "#loginScreen .login-card{position:relative;background:linear-gradient(#7a1018,"+M2+")!important;border:3px solid "+G+"!important;box-shadow:0 0 26px rgba(255,200,60,.5)!important;color:"+CR+"!important}",
 "#loginScreen .login-card h2,#loginScreen .brand,#loginScreen .brand span{color:"+G+"!important;font-family:Georgia,serif}#loginScreen label,#loginScreen .small{color:#ffe9c8!important}",
 "#loginScreen .action{background:linear-gradient("+G2+",#e0a800)!important;color:#4a0a10!important;width:100%}",
 "#rwSword{position:fixed;left:50%;transform:translateX(-50%);width:100%;max-width:560px;bottom:0;height:clamp(64px,20.5vw,86px);z-index:2000;background:"+M2+" url(rw_admin_nav_strip.webp) center/100% 100% no-repeat;display:none;align-items:center;gap:8px;padding:0 clamp(26px,7.5vw,44px);box-shadow:0 -6px 18px rgba(0,0,0,.5)}",
 "#rwSword button{flex:1;min-width:0;white-space:nowrap;overflow:hidden;padding:clamp(6px,2vw,9px) 0;border-radius:22px;border:2px solid "+G+";background:rgba(80,8,14,.88);color:#ffe9a8;font-weight:800;font-size:clamp(11px,3.3vw,13px);box-shadow:0 0 10px rgba(255,200,60,.6);cursor:pointer}",
 "#rwSword button.on{background:linear-gradient("+G2+",#e0a800);color:#4a0a10}",
 "#rwAdm_jnv,#rwAdm_nmms,#rwAdm_std,#rwAdm_jeeneet,#rwAdm_govt{background:radial-gradient(circle at 50% 0,#7a1018,"+M2+" 70%)!important}",
 ".rwAdmO .bar{background:linear-gradient(#8b1118,"+M+")!important;border-bottom:3px solid "+G+"!important;color:"+G2+"!important}",
 ".rwAdmO .bk{background:"+G+"!important}.rwAdmO .cap{background:linear-gradient("+G2+",#d9a93a)!important;color:#4a0a10!important}",
 ".rwAdmO .c,.rwAdmO .row{background:"+CR+"!important;border-color:"+G+"!important;color:#4a0a10!important}.rwAdmO .c small,.rwAdmO .row small{color:#8a5a2a!important}",
 ".rwAdmO .chip{background:"+CR+"!important;color:#4a0a10!important;border-color:#d9a93a!important}.rwAdmO .chip.on{background:"+G+"!important}",
 ".rwAdmO label{color:"+G2+"!important}.rwAdmO input,.rwAdmO select{background:#fff8e6!important;color:#4a0a10!important}",
 ".rwAdmO .nt{background:#fff3d6!important;color:#4a0a10!important}",
 "#rwDock{bottom:100px!important}"
 ].join("\n");
 var st=document.createElement("style");st.id="rwThemeCss";st.textContent=css;document.head.appendChild(st);
 function nav(){
  if(document.getElementById("rwSword"))return;
  var d=document.createElement("div");d.id="rwSword";
  d.innerHTML='<button data-p="overview">🏠 Home</button><button data-p="manage">🗂 Manage</button><button data-p="settings">⚙ Settings</button>';
  document.body.appendChild(d);
  d.addEventListener("click",function(e){
   var b=e.target.closest("button");if(!b)return;
   var p=b.getAttribute("data-p");
   try{var t=document.querySelector('nav button[onclick*="\''+p+'\'"]');showPage(p,t||undefined);}catch(x){}
   [].forEach.call(d.querySelectorAll("button"),function(z){z.classList.toggle("on",z===b);});
  });
  d.querySelector("button").classList.add("on");
 }
 function tick(){
  var a=document.getElementById("appArea"),d=document.getElementById("rwSword");
  var show=false;try{show=!!currentAdmin&&a&&a.style.display!=="none";}catch(e){}
  if(d)d.style.display=show?"flex":"none";
 }
 function init(){nav();setInterval(tick,500);}
 if(document.body)init();else document.addEventListener("DOMContentLoaded",init);
})();

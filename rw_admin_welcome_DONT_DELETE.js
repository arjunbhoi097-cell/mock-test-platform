/* REAL WORLD · એડમિન સ્વાગત સ્ક્રીન (4 સેકન્ડ) — આ ફાઇલ ડિલીટ ન કરો
   admin.html માં </head> કે <body> ની તરત પછી (બધી script ની ઉપર) મૂકો:
     <script src="rw_admin_welcome_DONT_DELETE.js"></script>
   બેકગ્રાઉન્ડ: rw_admin_open_bg.webp હોય તો એ, ન હોય તો real_world_opening_v2.webp */
(function(){
 "use strict";
 var SHOW_MS=4000;
 function greet(){var h=new Date().getHours();return h<5?"શુભ રાત્રિ":h<12?"સુપ્રભાત":h<16?"શુભ બપોર":h<20?"શુભ સંધ્યા":"શુભ રાત્રિ";}
 var css="#rwWel{position:fixed;inset:0;z-index:2147483000;background:#3d070d center top/cover no-repeat;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:0 24px 7vh;color:#fff;font-family:system-ui,'Noto Sans Gujarati',sans-serif;opacity:1;transition:opacity .6s ease}"+
 "#rwWel.out{opacity:0;pointer-events:none}"+
 "#rwWel:before{content:'';position:absolute;left:0;right:0;bottom:0;height:9vh;background:linear-gradient(transparent,rgba(40,4,8,.7))}"+
 "#rwWel>*{position:relative;animation:rwUp .8s ease both}"+
 "#rwWel .g{font-size:clamp(15px,4.4vw,20px);font-weight:800;color:#ffe9a8;text-shadow:0 2px 6px #000;animation-delay:.2s}"+
 "#rwWel .t{margin:6px 0 4px;font:800 clamp(27px,8.4vw,40px) Georgia,serif;color:#ffd45a;text-shadow:0 3px 10px #000,0 0 18px #ff9a3c;text-align:center;animation-delay:.45s}"+
 "#rwWel .p{background:linear-gradient(#fff,#dfe7ff);color:#12306b;border:2px solid #d9a93a;border-radius:20px;font-weight:800;font-size:clamp(13px,3.8vw,17px);padding:6px 20px;box-shadow:0 0 16px #ffd45a;animation-delay:.7s}"+
 "#rwWel .s{margin-top:12px;font-size:clamp(14px,4vw,18px);font-weight:700;text-align:center;text-shadow:0 2px 6px #000;animation-delay:.95s}"+
 "#rwWel .b{margin-top:0;border:1px solid #ffd45a;width:min(240px,62vw);height:8px;border-radius:8px;background:rgba(255,255,255,.25);overflow:hidden;animation-delay:1.1s}"+
 "#rwWel .b i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffd45a,#ff8a3c);border-radius:8px;animation:rwBar "+(SHOW_MS-900)+"ms linear 1s forwards}"+
 "@keyframes rwUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}@keyframes rwBar{to{width:100%}}";
 function go(){
  if(document.getElementById("rwWel"))return;
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  var d=document.createElement("div");d.id="rwWel";
  d.innerHTML='<div class="b"><i></i></div>';
  var im=new Image();im.onload=function(){d.style.backgroundImage='url("rw_admin_open_bg.webp")';};im.onerror=function(){d.style.backgroundImage='url("real_world_opening_v2.webp")';};im.src="rw_admin_open_bg.webp";
  d.style.backgroundImage='url("real_world_opening_v2.webp")';
  document.body.appendChild(d);
  setTimeout(function(){d.classList.add("out");setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},700);},SHOW_MS);
 }
 if(document.body)go();else document.addEventListener("DOMContentLoaded",go);
})();

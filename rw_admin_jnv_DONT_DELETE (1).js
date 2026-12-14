/* REAL WORLD · Admin · JNV Class 6 — DO NOT DELETE
   admin.html: put before </body>, BELOW rw_admin_theme_DONT_DELETE.js:
   <script src="rw_admin_jnv_DONT_DELETE.js"></script> */
(function(){
 "use strict";
 function sub(sj){return [
  {k:"material",t:"Study Material",ic:"📘",s:"PDF · E-Books · Notes",leaf:"subjsec",subject:sj,section:"material"},
  {k:"practice",t:"Practice",ic:"✍️",s:"Solved examples",leaf:"subjsec",subject:sj,section:"practice"},
  {k:"video",t:"Videos",ic:"🎬",s:"Topic wise",leaf:"subjsec",subject:sj,section:"video"},
  {k:"trick",t:"Tricks",ic:"💡",s:"Quick methods",leaf:"subjsec",subject:sj,section:"trick"},
  {k:"paper",t:"Papers",ic:"📄",s:"Previous year questions",leaf:"subjsec",subject:sj,section:"paper"},
  {k:"test",t:"Online Test",ic:"📝",s:"From Create Test",leaf:"auto",test:1,info:"Tests are made in Create Test and shown here to students automatically."}
 ];}
 var KIDS=[
  {k:"mental",t:"Mental Ability",ic:"🧠",s:"40 Q · 6 sections",kids:sub("mental")},
  {k:"arith",t:"Arithmetic",ic:"➕",s:"20 Q · 6 sections",kids:sub("arith")},
  {k:"lang",t:"Language",ic:"📖",s:"20 Q · 6 sections",kids:sub("lang")},
  {k:"mock",t:"Full Mock Test",ic:"📝",s:"80 Q · tests",leaf:"auto",test:1,info:"Full mock tests (80 questions) are made in Create Test. Students see them here automatically."},
  {k:"papers",t:"Previous Year Papers",ic:"📚",s:"By year",leaf:"years",prefix:"jnv/papers"},
  {k:"daily",t:"Daily Practice",ic:"🎯",s:"10 Q daily",leaf:"auto",test:1,info:"Daily practice (10 questions) is made in Create Test."},
  {k:"progress",t:"My Progress",ic:"📊",s:"Auto · view only",leaf:"auto",info:"Students' own progress is calculated automatically from their test results. Nothing to add here."},
  {k:"rank",t:"Rank",ic:"🏆",s:"Name · Score",leaf:"rank"},
  {k:"form",t:"Form & Exam Dates",ic:"📅",s:"Dates · Notices",leaf:"dates",place:"jnv/form",dates:[["start","📝","Form starts"],["end","⏰","Form last date"],["admit","🎫","Admit card"],["exam","🏫","Exam date"]]},
  {k:"today",t:"Today's 10 Questions",ic:"▶️",s:"Top button",leaf:"auto",test:1,info:"The Today's 10 Questions button uses the daily practice tests made in Create Test."}
 ];
 function go(){if(!window.RWADM){setTimeout(go,200);return;}window.RWADM.reg({key:"jnv",dash:"jnv",kids:KIDS});}
 go();
})();

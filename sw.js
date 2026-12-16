// REAL WORLD service worker: network first, cache only as offline fallback
var C='rw-v1';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET'||r.url.indexOf(self.location.origin)!==0)return;
  e.respondWith(fetch(r).then(function(res){
    var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp);}).catch(function(){});
    return res;
  }).catch(function(){return caches.match(r);}));
});

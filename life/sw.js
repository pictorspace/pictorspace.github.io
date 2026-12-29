self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.delete('life-planner-1').then(()=>self.registration.unregister()).then(()=>self.clients.matchAll({type:'window'})).then(w=>w.forEach(c=>c.navigate(c.url))))});

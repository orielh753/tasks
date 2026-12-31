self.addEventListener('install',e=>self.skipWaiting());
// v3: always load the newest app page, and refresh open windows once after an update
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim().then(()=>self.clients.matchAll({type:'window'})).then(l=>Promise.all(l.map(c=>c.navigate(c.url).catch(()=>{})))).catch(()=>{})));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method==='GET'&&(r.mode==='navigate'||/\/(index\.html)?(\?.*)?$/.test(new URL(r.url).pathname+new URL(r.url).search))){e.respondWith(fetch(r.url,{cache:'no-store',credentials:'same-origin'}).catch(()=>fetch(r)))}});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'משימות הצוות',body:e.data?e.data.text():''}}
e.waitUntil(self.registration.showNotification(d.title||'משימות הצוות',{body:d.body||'',icon:'icon.svg',badge:'icon.svg',dir:'rtl',lang:'he',
  silent:false,vibrate:[300,120,300,120,300],renotify:true,tag:'tm-'+Date.now(),requireInteraction:true,timestamp:Date.now()}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():self.clients.openWindow('./')))});

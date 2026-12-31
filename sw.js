self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'משימות הצוות',body:e.data?e.data.text():''}}
e.waitUntil(self.registration.showNotification(d.title||'משימות הצוות',{body:d.body||'',icon:'icon.svg',badge:'icon.svg',dir:'rtl',lang:'he',
  silent:false,vibrate:[300,120,300,120,300],renotify:true,tag:'tm-'+Date.now(),requireInteraction:true,timestamp:Date.now()}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():self.clients.openWindow('./')))});

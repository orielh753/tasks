self.addEventListener('install',e=>self.skipWaiting());
// v5: safe version - no request interception
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'משימות הצוות',body:e.data?e.data.text():''}}
e.waitUntil(self.registration.showNotification(d.title||'משימות הצוות',{body:d.body||'',icon:'icon.svg',badge:'icon.svg',dir:'rtl',lang:'he',
  silent:false,vibrate:[300,120,300,120,300],renotify:true,tag:'tm-'+Date.now(),requireInteraction:true,timestamp:Date.now()}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const b=e.notification.body||'';const m=/(\d{1,2})\/(\d{1,2})/.exec(b);const url=(b.indexOf('📅')>=0&&m)?'./?wk='+m[1]+'-'+m[2]:'./?go=week';
e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{if(l.length){const c=l[0];return c.navigate(url).then(x=>(x||c).focus()).catch(()=>c.focus())}return self.clients.openWindow(url)}))});

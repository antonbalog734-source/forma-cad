(() => {
 const by=id=>document.getElementById(id),badge=by('installInfo'),action=by('doInstall'),state=by('state'),menu=by('appMenu')
 let promptInstall,ready=false
 function update(){
 const running=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true
 badge.textContent=ready?(navigator.onLine?'✓ Offline pripravené':'✓ Bez internetu'):'Inštalácia'
 action.hidden=!promptInstall||running
 by('instr').hidden=running
 if(ready)state.textContent='Súbory aplikácie sú uložené v tomto zariadení. Projekty si ukladaj tlačidlom Uložiť.'
 }
 badge.onclick=()=>{update();menu.showModal()}
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptInstall=e;update()})
 action.onclick=async()=>{if(!promptInstall)return;let event=promptInstall;promptInstall=null;menu.close();await event.prompt();update()}
 addEventListener('appinstalled',()=>{promptInstall=null;update()})
 addEventListener('online',update);addEventListener('offline',update)
 update()
 if(!('serviceWorker' in navigator)||!isSecureContext||location.protocol==='file:'){state.textContent='Pre inštaláciu otvor adresu GitHub Pages v podporovanom prehliadači.';return}
 navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(async reg=>{
 const c=new MessageChannel()
 c.port1.onmessage=e=>{ready=e.data===true;update();if(!ready)state.textContent='Offline kópia nie je úplná. Obnov stránku s pripojením.'}
 reg.active.postMessage('check',[c.port2])
 }).catch(()=>{state.textContent='Offline príprava zlyhala. Skús obnoviť stránku s pripojením a skontroluj súbory na GitHube.'})
})()

(function(){
  var frame=document.getElementById('game');
  var load=document.getElementById('load');
  function showLoad(on){ if(load) load.hidden=!on; }
  function openGame(path){
    document.body.classList.add('playing');
    frame.removeAttribute('srcdoc');
    showLoad(true);
    var cached=('caches' in window)?caches.match(path).catch(function(){return null}):Promise.resolve(null);
    cached.then(function(hit){
      if(hit){return hit.text().then(function(t){frame.srcdoc=t;}).catch(function(){frame.src=path;});}
      frame.src=path;
    });
  }
  function closeGame(){
    document.body.classList.remove('playing');
    frame.removeAttribute('srcdoc');
    frame.removeAttribute('src');
    showLoad(false);
  }
  frame.addEventListener('load',function(){showLoad(false);});
  function route(){
    var h=location.hash;
    if(h==='#mona')openGame('/alaab/');
    else if(h==='#bayan')openGame('/bayan/');
    else if(h==='#quiz')openGame('quiz.html');
    else closeGame();
  }
  Array.prototype.forEach.call(document.querySelectorAll('a.card'),function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      history.pushState({g:a.getAttribute('href')},'',a.getAttribute('href'));
      route();
    });
  });
  window.addEventListener('popstate',route);
  route();
  if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(function(){});}
  var btn=document.getElementById('install'),def=null;
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();def=e;btn.hidden=false;});
  btn.addEventListener('click',function(){if(!def)return;def.prompt();def=null;btn.hidden=true;});
  window.addEventListener('appinstalled',function(){btn.hidden=true;});
  var net=document.getElementById('net');
  function upd(){var off=!navigator.onLine;net.textContent=off?'شغّال من غير نت ✓':'';net.classList.toggle('on',off);}
  window.addEventListener('online',upd);window.addEventListener('offline',upd);upd();
})();

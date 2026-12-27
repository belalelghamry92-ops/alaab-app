(function(){
  var frame=document.getElementById('game');
  function openGame(path){
    document.body.classList.add('playing');
    fetch(path,{cache:'force-cache'}).then(function(r){return r.text()}).then(function(html){
      frame.srcdoc=html;
    }).catch(function(){ frame.src=path; });
  }
  function closeGame(){
    document.body.classList.remove('playing');
    frame.removeAttribute('srcdoc');
  }
  function route(){
    var h=location.hash;
    if(h==='#mona')openGame('/alaab/');
    else if(h==='#bayan')openGame('/bayan/');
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

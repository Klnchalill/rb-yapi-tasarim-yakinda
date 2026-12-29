// Hero: kaydırdıkça ilerleyen kare dizisi. Hareket azaltılmışsa kareler alt alta, durağan kalır.
(function(){
  var sira=document.querySelector('.sira');
  if(!sira||!matchMedia('(prefers-reduced-motion: no-preference)').matches)return;
  var kareler=[].slice.call(sira.querySelectorAll('.kare'));
  var n=kareler.length, cetvel=sira.querySelector('.cetvel'), bekliyor=false;
  sira.style.setProperty('--n',n);
  kareler.forEach(function(){cetvel.appendChild(document.createElement('i'))});
  var cizgiler=cetvel.children;
  sira.classList.add('canli');
  function sik(x){return x<0?0:x>1?1:x}
  function yumusak(x){x=sik(x);return x*x*(3-2*x)}
  function ciz(){
    bekliyor=false;
    var r=sira.getBoundingClientRect(), toplam=r.height-innerHeight;
    var p=sik(-r.top/toplam)*n;
    var etkin=Math.min(n-1,Math.floor(p));
    kareler.forEach(function(k,i){
      var l=p-i;
      var gorunur=i===0?l<1.02:(l>-0.3&&(l<1.02||i===n-1));
      k.style.visibility=gorunur?'visible':'hidden';
      cizgiler[i].className=i===etkin?'acik':'';
      if(!gorunur)return;
      k.style.opacity=i===0?1:yumusak((l+0.3)/0.3);
      k.querySelector('img').style.transform='scale('+(1+0.16*sik((l+0.3)/1.3))+')';
      var gir=i===0?1:yumusak((l-0.12)/0.22);
      var cik=i===n-1?1:1-yumusak((l-0.62)/0.2);
      var y=Math.min(gir,cik);
      k.querySelector('.yazi').style.opacity=y;
      k.querySelector('.perde').style.opacity=i===0?0:0.5*y;
    });
  }
  addEventListener('scroll',function(){if(!bekliyor){bekliyor=true;requestAnimationFrame(ciz)}},{passive:true});
  addEventListener('resize',ciz);
  ciz();
})();

// Projeler: tür süzgeci ve "Daha fazla yükle"
(function(){
  var izgara=document.querySelector('[data-izgara]');
  if(!izgara)return;
  var ADIM=6, gosterilen=ADIM, tur='tumu';
  var kartlar=[].slice.call(izgara.querySelectorAll('.kart'));
  var dugmeler=[].slice.call(document.querySelectorAll('.suzgec button'));
  var dahasi=document.querySelector('[data-dahasi]'), durum=document.querySelector('[data-durum]');
  function uygula(){
    var uyan=kartlar.filter(function(k){return tur==='tumu'||k.dataset.tur===tur});
    kartlar.forEach(function(k){k.hidden=true});
    uyan.slice(0,gosterilen).forEach(function(k){k.hidden=false});
    var acik=Math.min(gosterilen,uyan.length);
    durum.textContent=uyan.length+' projeden '+acik+' tanesi gösteriliyor';
    dahasi.hidden=acik>=uyan.length;
  }
  dugmeler.forEach(function(d){
    var sayi=d.dataset.tur==='tumu'?kartlar.length:kartlar.filter(function(k){return k.dataset.tur===d.dataset.tur}).length;
    d.querySelector('span').textContent=sayi;
    d.addEventListener('click',function(){
      tur=d.dataset.tur; gosterilen=ADIM;
      dugmeler.forEach(function(x){x.setAttribute('aria-pressed',x===d)});
      uygula();
    });
  });
  dahasi.addEventListener('click',function(){
    var onceki=gosterilen; gosterilen+=ADIM; uygula();
    var yeni=kartlar.filter(function(k){return !k.hidden})[onceki];
    if(yeni)yeni.querySelector('a').focus();
  });
  uygula();
})();

// Hizmetler: satırlar sırayla açılır; üzerine gelinen ya da tıklanan satır öne geçer
(function(){
  var l=document.querySelector('.v1-liste'); if(!l)return;
  var s=[].slice.call(l.children),i=0,t=null,az=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function sec(k){i=k;s.forEach(function(x,j){x.classList.toggle('acik',j===k);x.querySelector('button').setAttribute('aria-expanded',j===k)})}
  function bas(){if(az||t)return;t=setInterval(function(){sec((i+1)%s.length)},2600)}
  function dur(){clearInterval(t);t=null}
  ['pointerenter','focusin'].forEach(function(o){l.addEventListener(o,dur)});
  ['pointerleave','focusout'].forEach(function(o){l.addEventListener(o,bas)});
  s.forEach(function(x,j){
    x.addEventListener('pointerenter',function(){sec(j)});
    x.querySelector('button').addEventListener('click',function(){sec(j)});
    x.querySelector('button').addEventListener('focus',function(){sec(j)});
  });
  bas();
})();

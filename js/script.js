(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var it='<span>Sweet</span><svg><use href="#pn"/></svg><span>Spicy</span><svg><use href="#ch"/></svg><span>Tangy</span><svg><use href="#dr"/></svg>';
$('#mq').innerHTML=it.repeat(8);
var io=null;
if('IntersectionObserver' in window){
 io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -6% 0px'});
 $$('.rv').forEach(function(el){io.observe(el)});
}else{$$('.rv').forEach(function(el){el.classList.add('in')})}
/* parallax + scroll: cached geometry, one rAF, compositor-only writes */
var root=document.documentElement,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,low=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=2;
if(!fine||low)root.classList.add('lite');
var lite=root.classList.contains('lite');
var mx=0,my=0,px=$$('.px'),bt=$('#bottle'),hero=$('#hero'),story=$('#story'),pin=$('.pin',story),pg=$('#pg'),fab=$('#fab'),ord=$('#order'),tk=0,vh=innerHeight,maxS=1,sTop=0,sRange=1,oTop=0,lastI=-1,fabOn=null,lastY=0,dirUp=false,hideT;
function measure(){var y=scrollY;vh=innerHeight;maxS=Math.max(1,root.scrollHeight-vh);sTop=story.getBoundingClientRect().top+y;sRange=Math.max(1,story.offsetHeight-pin.offsetHeight);oTop=ord.getBoundingClientRect().top+y}
function frame(){tk=0;var y=scrollY,dy=y-lastY;if(dy>6)dirUp=false;else if(dy<-6)dirUp=true;lastY=y;
pg.style.transform='scaleX('+Math.max(0,Math.min(1,y/maxS))+')';
if(!rm&&y<vh*1.5){px.forEach(function(e){var d=+e.dataset.d;e.style.transform='translate3d('+(mx*d*26)+'px,'+(my*d*26-y*d*.08)+'px,0)'});bt.style.transform='translate3d('+(mx*6)+'px,'+(-y*.05)+'px,0) rotateY('+(mx*22)+'deg) rotateX('+(-my*12)+'deg)'}
var i=Math.floor(Math.max(0,Math.min(.999,(y-sTop)/sRange))*3);if(i!==lastI){lastI=i;story.dataset.i=i}
var inS=y>sTop-vh*.6&&y<sTop+sRange+vh*.4,on=dirUp&&y>vh*.9&&!inS&&oTop-y>vh*.5;if(on!==fabOn){fabOn=on;fab.classList.toggle('on',on)}if(on&&dy){clearTimeout(hideT);hideT=setTimeout(function(){fabOn=false;fab.classList.remove('on')},2400)}}
function req(){if(!tk){tk=1;requestAnimationFrame(frame)}}
function remeasure(){measure();req()}
measure();frame();
addEventListener('scroll',req,{passive:true});addEventListener('resize',remeasure);addEventListener('load',remeasure);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(remeasure);
if('ResizeObserver' in window)new ResizeObserver(remeasure).observe(document.body);
var gl=$('#glow');
if(fine)addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;gl.style.opacity=1;gl.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)';req()},{passive:true});
if(!rm){for(var k=0,N=lite?7:22;k<N;k++){var s=2+Math.random()*4,m=document.createElement('span');m.className='em';m.style.cssText='left:'+Math.random()*100+'%;width:'+s+'px;height:'+s+'px;animation-duration:'+(7+Math.random()*8)+'s;animation-delay:'+(Math.random()*8)+'s';hero.appendChild(m)}}
/* pause looping animations that are off screen */
if('IntersectionObserver' in window){var po=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('paused',!e.isIntersecting)})},{rootMargin:'120px 0px'});[hero,$('.strip')].concat($$('.deco'),$$('.ingredient-art')).forEach(function(el){po.observe(el)})}
var NM=['Joshua Aquino','Leoniel Lloyd Barnido','Benedict Cabahug','Teodoro Cagol','Sean Casing','Jave Lawrence Gonzales','Sylph Eleanor Mandin','Mike Angelo Muñez','Jake Lester Ragot','Vhikfaustine Peligrino','Reynaldo Villegas','Kobvince G. Alecer'],cr=$('#crew');
NM.forEach(function(n,i){var li=document.createElement('li'),a=document.createElement('i'),b=document.createElement('b'),w=n.split(' ');a.textContent=w[0][0]+w[w.length-1][0];b.textContent=n;li.style.setProperty('--i',i);li.appendChild(a);li.appendChild(b);cr.appendChild(li)});if(io){io.observe(cr)}else{cr.classList.add('in')}
/* magnetic buttons */
$$('.btn').forEach(function(b){b.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse'||rm)return;var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.35)+'px)'});b.addEventListener('pointerleave',function(){b.style.transform=''})});
/* heat */
var chi='<svg viewBox="-4 -2 128 64"><use href="#cg"/></svg>';
var H=[{s:90,t:55,p:20,n:1,l:'#f6c744',x:'Gentle warmth. Great for salads and anyone who wants the pineapple up front.'},{s:70,t:75,p:55,n:2,l:'#f2a81b',x:'The balanced bottle. Sweet first, a tangy middle, and a warm kick that lingers.'},{s:50,t:80,p:95,n:3,l:'#e8731a',x:'Shake the bottle so the chili comes up. Dip, pour and expect sweat.'}];
function heat(i){var d=H[i];$$('.seg button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.h==i)});
[['s','bs','vs'],['t','bt','vt'],['p','bp','vp']].forEach(function(k){$('#'+k[1]).style.width=d[k[0]]+'%';$('#'+k[2]).textContent=d[k[0]]+'%'});
$('#chilis').innerHTML=chi.repeat(d.n);$('#heatTxt').textContent=d.x;document.documentElement.style.setProperty('--liq',d.l)}
$$('.seg button').forEach(function(b){b.addEventListener('click',function(){heat(+b.dataset.h)})});
if('IntersectionObserver' in window){var hio=new IntersectionObserver(function(e){if(e[0].isIntersecting){heat(1);hio.disconnect()}},{threshold:.3});hio.observe($('#heat'))}else{heat(1)}
/* pairings */
var P=[['🍢','Inihaw','Smoky grilled pork and chicken get a sweet glaze from the pineapple and a bite from the chili.'],['🥟','Lumpia','Crispy and rich. A quick dip cuts the oil and wakes up every bite.'],['🐟','Fried fish','Tangy vinegar is the classic partner for daing and tilapia. The pineapple rounds it out.'],['🍜','Pancit','A few drops over noodles add a brightness that soy sauce alone cannot.'],['🥩','Lechon','Rich, fatty roast pork loves acid. The sweetness plays right along with the crackling.']];
var ch=$('.chips');
P.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.innerHTML='<span class="ce" aria-hidden="true">'+p[0]+'</span><span>'+p[1]+'</span>';b.onclick=function(){pick(i)};ch.appendChild(b)});
function pick(i){var p=P[i];$$('button',ch).forEach(function(b,j){b.setAttribute('aria-selected',i==j)});$('#pairOut').innerHTML='<div class="big">'+p[0]+'</div><div><h3>'+p[1]+'</h3><p>'+p[2]+'</p></div>'}
pick(0);
/* freshness */
var a=new Date(2026,8,28),z=new Date(2027,3,7),n=new Date();
var pct=Math.max(0,Math.min(100,(n-a)/(z-a)*100)),left=Math.ceil((z-n)/864e5);
$('#fresh').textContent=left>0?'A bottle made on Sep 28 has about '+left+' days of best-quality time left today.':'The best-before date for the Sep 28 batch has passed. Ask for a fresh batch.';
if('IntersectionObserver' in window){var fio=new IntersectionObserver(function(e){if(e[0].isIntersecting){$('#tr').style.width=pct+'%';$('.track').setAttribute('aria-valuenow',Math.round(pct));fio.disconnect()}},{threshold:.5});fio.observe($('.track'))}else{$('#tr').style.width=pct+'%';$('.track').setAttribute('aria-valuenow',Math.round(pct))}
/* order */
var q=1;function up(){var o=$('#q');o.textContent=q;o.classList.remove('b');void o.offsetWidth;o.classList.add('b');$('#tot').textContent='₱'+(q*65)}
$('#mn').onclick=function(){q=Math.max(1,q-1);up()};$('#pl').onclick=function(){q=Math.min(99,q+1);up()};
$('#cp').onclick=function(){var nm=$('#nm').value.trim()||'a customer';
var t='Hi Piña Anghang! This is '+nm+'. I would like to order '+q+' bottle'+(q>1?'s':'')+' (275 ml) for ₱'+(q*65)+'.';
var ok=function(){$('#msg').textContent='Copied. Now paste it in your message.'},no=function(){$('#msg').textContent=t};
if(navigator.clipboard && window.isSecureContext){navigator.clipboard.writeText(t).then(ok,no)}else{var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){no()}ta.remove()}};
})();

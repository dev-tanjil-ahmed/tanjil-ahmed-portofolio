(function(){
var hd=document.getElementById('hd');
addEventListener('scroll',function(){hd.classList.toggle('s',scrollY>40)},{passive:true});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
var g=document.getElementById('glow'),p=document.getElementById('plane'),mx=innerWidth/2,my=innerHeight/2;
addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;g.style.transform='translate('+mx+'px,'+my+'px)';p.style.transform='translate('+(mx+14)+'px,'+(my+14)+'px) rotate(20deg)'});
var c=document.getElementById('fx'),x=c.getContext('2d'),W,H,ps=[];
function rs(){W=c.width=innerWidth;H=c.height=innerHeight;ps=[];for(var i=0;i<70;i++)ps.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,v:Math.random()*.4+.1,a:Math.random()})}
rs();addEventListener('resize',rs);
(function f(){x.clearRect(0,0,W,H);ps.forEach(function(q){q.y-=q.v;q.a+=.02;if(q.y<0){q.y=H;q.x=Math.random()*W}x.globalAlpha=.4+.6*Math.abs(Math.sin(q.a));x.fillStyle='#d28bff';x.beginPath();x.arc(q.x,q.y,q.r,0,6.3);x.fill()});requestAnimationFrame(f)})();
})();

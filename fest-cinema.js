/* Cinematic festival intro. Nepali festivals: Nepal flag colours. UAE and international: UAE flag colours. */
(function(){
var F=window.FEST;if(!F)return;var k=F[0];if(k==='christmas'||/[?&]call=1/.test(location.search))return;
var np=/^(tamu|maghe|lhosar|shivaratri|holi|nepalnew|buddha|teej|constitution|dashain|tihar|chhath)$/.test(k);
var C=np?['#ff2a55','#3d7bff','#ffffff']:['#ff3b4e','#14c46c','#ffffff'];
var SKY=np?['#000719','#06205a','#5a0d28']:['#010302','#052016','#3a0c12'];
var FLAG=np?['#dc143c','#003893','#ffffff','#dc143c']:['#ef3340','#00843d','#ffffff','#000000'];
var fire=/newyear|nepalnew|etihad|tihar|dashain|constitution/.test(k),moonK=/ramadan|fitr|adha|hijri|mawlid|shivaratri/.test(k);
var R=Math.random,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function play(){
 if(document.getElementById('cine'))return;
 var now=new Date(),y=now.getFullYear()+(now.getMonth()===11?1:0),A='',B='';
 if(k==='newyear'){A=String(y-1);B=String(y)}else if(k==='nepalnew'){A=String(y+56);B=String(y+57)}
 var o=document.createElement('div');o.id='cine';o.setAttribute('role','dialog');o.setAttribute('aria-label',F[3]);
 o.innerHTML='<style>#cine{position:fixed;inset:0;z-index:20500;background:#000;overflow:hidden;transition:opacity .9s;color:#fff;text-align:center}#cine canvas{position:absolute;inset:0;width:100%;height:100%}#cine .t{position:absolute;left:16px;right:16px;top:52%;opacity:0;transform:translateY(24px) scale(.96);transition:1.4s cubic-bezier(.2,.8,.2,1);text-shadow:0 2px 18px #000}#cine .t.on{opacity:1;transform:none}#cine h1{font:700 clamp(30px,8vw,68px)/1.25 Georgia,serif;margin:0;color:#fff}#cine p{font-size:clamp(14px,3.8vw,20px);margin:8px 0}#cine .fl{display:flex;width:150px;height:6px;margin:12px auto;border-radius:3px;overflow:hidden;box-shadow:0 0 14px #fff6}#cine .fl i{flex:1}#cine button{position:absolute;bottom:calc(18px + env(safe-area-inset-bottom,0px));padding:10px 18px;border-radius:24px;border:1px solid #fff8;background:#0008;color:#fff;font-weight:700;font-size:14px}</style><canvas></canvas><canvas></canvas><canvas></canvas><div class="t"><h1></h1><p></p><div class="fl">'+FLAG.map(function(c){return '<i style="background:'+c+'"></i>'}).join('')+'</div><p class="cd"></p></div><button class="s" style="left:16px">🔈 Sound</button><button class="x" style="right:16px">Skip ›</button>';
 document.body.appendChild(o);
 var cv=o.querySelectorAll('canvas'),bg=cv[0].getContext('2d'),fx=cv[1].getContext('2d'),tx=cv[2].getContext('2d'),title=o.querySelector('.t');
 o.querySelector('h1').textContent=F[3]+(B?' '+B:'');o.querySelector('p').textContent=window.FESTSUB||F[4];
 var W,H,D=Math.min(devicePixelRatio||1,2),P=[],S=[],K=[],flash=0,t0=performance.now(),stage=0,next=0,closed=false,ac=null,raf;
 function moon(g,x,y,r){g.save();g.shadowColor='#fff';g.shadowBlur=30;g.fillStyle='#f4f1e6';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.shadowBlur=0;if(moonK){g.fillStyle=SKY[0];g.beginPath();g.arc(x+r*.45,y-r*.2,r*.9,0,7);g.fill()}g.restore()}
 function scene(){
  var g=bg,hz=H*.82,s=g.createLinearGradient(0,0,0,hz);s.addColorStop(0,SKY[0]);s.addColorStop(.65,SKY[1]);s.addColorStop(1,SKY[2]);g.fillStyle=s;g.fillRect(0,0,W,H);
  for(var i=0;i<150;i++){g.fillStyle='rgba(255,255,255,'+R()*.7+')';g.fillRect(R()*W,R()*hz*.7,R()*1.6,R()*1.6)}
  moon(g,W*.84,H*.11,Math.min(W,H)*.035);
  if(np){[['#1b2c55',.26,7],['#0b132b',.15,9]].forEach(function(m){var pts=[[0,hz]],j;for(j=0;j<=m[2];j++)pts.push([W*j/m[2],hz-H*m[1]*(j%2?1:.45)*(.75+R()*.5)]);pts.push([W,hz]);g.fillStyle=m[0];g.beginPath();pts.forEach(function(p){g.lineTo(p[0],p[1])});g.fill();
    for(j=2;j<pts.length-2;j+=2){var a=pts[j-1],p=pts[j],b=pts[j+1],f=.3;if(p[1]<a[1]&&p[1]<b[1]){g.fillStyle='#dfe8ff99';g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]+(b[0]-p[0])*f,p[1]+(b[1]-p[1])*f);g.lineTo(p[0],p[1]+(b[1]-p[1])*.18);g.lineTo(p[0]+(a[0]-p[0])*f,p[1]+(a[1]-p[1])*f);g.fill()}}})}
  else{var x=0;while(x<W){var w=14+R()*34,h=H*(.04+R()*.15);tower(x,w,h);x+=w+2}
   var cx=W*.18,top=H*.36;g.fillStyle='#050b0a';g.beginPath();[[-30,0],[-20,.3],[-15,.3],[-11,.55],[-7,.55],[-4,.8],[-1,.82],[0,1],[1,.82],[5,.72],[8,.5],[13,.48],[17,.24],[23,.22],[30,0]].forEach(function(p){g.lineTo(cx+p[0],hz-(hz-top)*p[1])});g.fill();
   for(var yy=top+30;yy<hz;yy+=7){g.fillStyle='rgba(255,226,160,'+R()*.8+')';g.fillRect(cx-2+R()*4,yy,2,2)}}
  function tower(x,w,h){g.fillStyle='#07100e';g.fillRect(x,hz-h,w,h);for(var a=x+3;a<x+w-3;a+=6)for(var b=hz-h+5;b<hz-4;b+=8)if(R()<.3){g.fillStyle='#ffdc96aa';g.fillRect(a,b,2,3)}}
  var wg=g.createLinearGradient(0,hz,0,H);wg.addColorStop(0,SKY[1]);wg.addColorStop(1,'#000');g.fillStyle=wg;g.fillRect(0,hz,W,H-hz);
  for(i=0;i<160;i++){g.fillStyle=C[i%3];g.globalAlpha=R()*.35;g.fillRect(R()*W,hz+R()*(H-hz),6+R()*26,1.2)}g.globalAlpha=1;
 }
 function points(text){var c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d'),fs=Math.min(W*.34,H*.24);g.font='900 '+fs+'px Arial Black,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,W/2,H*.33,W*.92);
  var d=g.getImageData(0,0,W,H).data,out=[],st=Math.max(3,Math.round(fs/34));for(var y=0;y<H;y+=st)for(var x=0;x<W;x+=st)if(d[(y*W+x)*4+3]>128)out.push([x,y]);return out}
 function form(text){var T=points(text);T.sort(function(){return R()-.5});while(P.length<T.length)P.push({x:W*R(),y:H*(.8+R()*.3),vx:0,vy:0});P.length=T.length;
  P.forEach(function(p,i){p.tx=T[i][0];p.ty=T[i][1];p.c=C[p.ty<H*.3?0:p.ty<H*.36?2:1]})}
 function size(){W=o.clientWidth;H=o.clientHeight;[].forEach.call(cv,function(c){c.width=W*D;c.height=H*D;c.getContext('2d').setTransform(D,0,0,D,0,0)});scene();if(A)form(stage>1?B:A)}
 function boom(){if(!ac)return;var n=ac.sampleRate*1.4,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0),i;for(i=0;i<n;i++)d[i]=(R()*2-1)*Math.pow(1-i/n,3);var s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=350+R()*500;g.gain.value=.7;s.connect(f);f.connect(g);g.connect(ac.destination);s.start()}
 function burst(x,y){var c=C[R()*3|0],n=W<600?80:140,ring=R()<.25;for(var i=0;i<n;i++){var a=i/n*6.283+R()*.1,v=(ring?4:Math.sqrt(R())*5)+.3;S.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,d:.008+R()*.01,c:c})}flash=.22;boom()}
 function close(){if(closed)return;closed=true;o.style.opacity=0;setTimeout(function(){cancelAnimationFrame(raf);removeEventListener('resize',size);o.remove();if(ac)ac.close()},900)}
 o.querySelector('.x').onclick=close;
 o.querySelector('.s').onclick=function(){if(ac){ac.close();ac=null;this.textContent='🔈 Sound'}else{ac=new(window.AudioContext||window.webkitAudioContext)();this.textContent='🔊 Sound on';boom()}};
 addEventListener('resize',size);size();
 var fall=[];for(var i=0;i<70;i++)fall.push([R(),R(),1.5+R()*3,R()*6]);
 function frame(ms){
  var t=(ms-t0)/1000;if(still)t=8;
  if(A){if(stage===0&&t>3.4){stage=1;P.forEach(function(p){var a=R()*6.283,v=4+R()*14;p.vx=Math.cos(a)*v;p.vy=Math.sin(a)*v});flash=.5;boom()}
   if(stage===1&&t>4.6){stage=2;form(B);if(still)P.forEach(function(p){p.x=p.tx;p.y=p.ty})}}
  var show=A?6:1.2;if(t>show)title.classList.add('on');
  if(fire&&!still){if(t>next&&(!A||t>5.6||t<3)){next=t+(t>5.6?.25+R()*.4:1);K.push({x:W*(.1+R()*.8),y:H*.82,ty:H*(.08+R()*.35),c:C[R()*3|0]})}}
  if(stage===2&&t>5.7){stage=3;for(var j=0;j<4;j++)burst(W*(.15+j*.23),H*(.14+R()*.2))}
  fx.globalCompositeOperation='destination-out';fx.fillStyle='rgba(0,0,0,.17)';fx.fillRect(0,0,W,H);fx.globalCompositeOperation='lighter';
  K=K.filter(function(r){r.y-=H*.012;fx.fillStyle=r.c;fx.fillRect(r.x+(R()-.5)*2,r.y,2.5,9);if(r.y<=r.ty){burst(r.x,r.y);return false}return true});
  S=S.filter(function(p){var ox=p.x,oy=p.y;p.x+=p.vx;p.y+=p.vy;p.vx*=.968;p.vy=p.vy*.968+.045;p.l-=p.d;if(p.l<=0)return false;fx.globalAlpha=p.l*(p.l<.35&&R()<.4?.15:1);fx.strokeStyle=p.c;fx.lineWidth=2;fx.beginPath();fx.moveTo(ox,oy);fx.lineTo(p.x,p.y);fx.stroke();return true});fx.globalAlpha=1;
  tx.clearRect(0,0,W,H);
  if(flash>.01){tx.fillStyle='rgba(255,255,255,'+flash*.35+')';tx.fillRect(0,0,W,H);flash*=.9}
  tx.globalCompositeOperation='lighter';
  if(!fire)fall.forEach(function(q){q[1]+=.0012;q[3]+=.02;if(q[1]>1)q[1]=0;tx.fillStyle=C[(q[2]*10|0)%3];tx.globalAlpha=.75;tx.beginPath();tx.ellipse(q[0]*W+Math.sin(q[3])*20,q[1]*H,q[2]*1.6,q[2]*.8,q[3],0,7);tx.fill()});
  P.forEach(function(p){if(stage!==1){p.vx=(p.vx+(p.tx-p.x)*.018)*.86;p.vy=(p.vy+(p.ty-p.y)*.018)*.86}else{p.vx*=.95;p.vy*=.95}p.x+=p.vx;p.y+=p.vy;
   tx.fillStyle=p.c;tx.globalAlpha=.18;tx.fillRect(p.x-3,p.y-3,7,7);tx.globalAlpha=.75+R()*.25;tx.fillRect(p.x-1,p.y-1,2.6,2.6)});
  tx.globalAlpha=1;tx.globalCompositeOperation='source-over';
  if(k==='newyear'){var left=new Date(y,0,1)-new Date(),cd=o.querySelector('.cd');cd.textContent=left>0?[left/36e5|0,left/6e4%60|0,left/1e3%60|0].map(function(v){return (v<10?'0':'')+v}).join(' : '):''}
  if(t>16&&!still)close();
  if(!still&&!closed)raf=requestAnimationFrame(frame)}
 raf=requestAnimationFrame(frame);
}
play();var was=!!USER;setInterval(function(){var n=!!USER;if(n&&!was)play();was=n},300);
})();

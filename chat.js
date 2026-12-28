/* Messenger: chat + 1-to-1 audio/video call */
(function(){
var tok,me,who,C=[],M=[],last=0,cur=null,open=false,pc,stream,peer,offer,busy=false,seen=0,timer,find='',count=0;
var st=document.createElement('style');
st.textContent='#cb{position:fixed;right:14px;bottom:80px;z-index:10000;width:56px;height:56px;border-radius:50%;border:0;background:#0b5d32;color:#fff;font-size:24px}#cb b{position:absolute;top:-4px;right:-4px;background:#e03131;border-radius:9px;font-size:12px;padding:1px 6px}#cp,#cc{position:fixed;inset:0;z-index:10001;background:#fff;color:#111;display:flex;flex-direction:column;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}#cp[hidden],#cc[hidden]{display:none}#cb,#nvs [data-v="scard"]{display:none!important}#cq{margin:8px;padding:12px;font-size:16px;border:1px solid #bbb;border-radius:10px}#nc b{background:#e03131;border-radius:9px;font-size:12px;padding:1px 7px;margin-left:8px}.ch{display:flex;gap:8px;align-items:center;padding:10px;background:#0b5d32;color:#fff}.ch span{flex:1;font-weight:700}#cp button,#cc button{border:0;border-radius:8px;padding:10px 12px;font-size:16px}.cl{flex:1;overflow:auto;padding:10px}.cr{padding:14px;border-bottom:1px solid #ddd}.cm{max-width:78%;width:fit-content;padding:8px 12px;border-radius:14px;margin:4px 0;background:#eee;overflow-wrap:anywhere;white-space:pre-wrap}.cm.me{margin-left:auto;background:#d3f0dd}.cf{display:flex;gap:8px;padding:8px}.cf input{flex:1;font-size:16px;padding:10px;min-width:0}#cc{background:#10151c;color:#fff;align-items:center;justify-content:center;gap:12px;z-index:10002}#cr{width:100%;max-height:60%}#cl{width:110px;border-radius:8px}';
document.head.appendChild(st);
document.body.insertAdjacentHTML('beforeend','<button id="cb" hidden>💬<b hidden></b></button><div id="cp" hidden></div><div id="cc" hidden><h2 id="cn"></h2><video id="cr" autoplay playsinline></video><video id="cl" autoplay playsinline muted></video><div><button id="ca">✅ Accept</button> <button id="ce">📵 End</button></div></div>');
var q=function(i){return document.getElementById(i)},esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return '&#'+c.charCodeAt(0)+';'})};
var rpc=function(f,b){return sb('/rest/v1/rpc/'+f,{method:'POST',body:JSON.stringify(b)})};
var name=function(n){var c=C.find(function(x){return x.no===n});return c?c.name:(n===0?'Admin':'Emp '+n)};
var send=function(to,k,body){return rpc('chat_send',{t:tok,p_to:to,p_kind:k,p_body:body})};

function nav(){
 var n=q('nvs');if(!n)return;var el=q('nc');
 if(!el){if(!n.firstChild)return;el=document.createElement('div');el.id='nc';el.className='nv';el.innerHTML='<span class="ni"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span><span class="nt">Chat<b hidden></b></span>';
  el.onclick=function(e){e.stopPropagation();if(!tok)return alert('Chat is not ready. Log out and log in again.');var side=q('side');if(side&&innerWidth<800)side.classList.remove('on','open');open=true;cur=null;find='';q('cp').hidden=false;draw();poll()};
  n.insertBefore(el,n.querySelector('[data-v="lo"]'))}
 var b=el.querySelector('b');if(b&&b.hidden!==!count)b.hidden=!count;if(b&&b.textContent!==String(count))b.textContent=count;
}
new MutationObserver(nav).observe(document.getElementById('nvs')||document.body,{childList:true,subtree:true});
async function login(){
 if(!USER){tok=null;who=null;q('cb').hidden=q('cp').hidden=true;if(pc)stop();return}
 var id=USER.role+USER.no;if(tok&&who===id)return;
 if(USER.role==='admin'){tok=await rpc('chat_admin_token',{});me=0}
 else{if(!window.BDP)return;tok=await rpc('chat_login',window.BDP);me=window.BDP.p_no}
 if(!tok)return;who=id;M=[];last=0;cur=null;C=await rpc('chat_contacts',{t:tok});
 seen=+localStorage.getItem('cs'+me)||0;q('cb').hidden=false;
}
async function poll(){
 clearTimeout(timer);
 try{await login();if(tok){
  var r=await rpc('chat_poll',{t:tok,p_after:last});
  for(var m of r){last=Math.max(last,m.id);if(m.kind==='msg')M.push(m);else await signal(m)}
  if(r.length)draw();
 }}catch(e){if(/expired/i.test(e.message))tok=null}
 timer=setTimeout(poll,open||pc?2000:5000);
}
function draw(){
 if(open&&cur!==null){M.forEach(function(m){if(m.from_no===cur)seen=Math.max(seen,m.id)});localStorage.setItem('cs'+me,seen)}
 var unread=M.filter(function(m){return m.from_no!==me&&m.id>seen}),x;count=unread.length;nav();
 if(!open)return;var p=q('cp'),typing=document.activeElement&&document.activeElement.id==='cq',old=q('ci'),txt=old?old.value:'',focus=old&&document.activeElement===old;
 if(cur===null){
  var lastId=function(n){for(var i=M.length-1;i>=0;i--)if(M[i].from_no===n||M[i].to_no===n)return M[i].id;return 0};
  p.innerHTML='<div class="ch"><span>Messenger</span><button data-a="x">✕</button></div><input id="cq" placeholder="🔍 Search name…"><div class="cl">'+C.slice().sort(function(a,b){return lastId(b.no)-lastId(a.no)||String(a.name).localeCompare(b.name)}).map(function(c){return '<div class="cr" data-n="'+c.no+'">👤 '+esc(c.name)+(unread.some(function(m){return m.from_no===c.no})?' 🔴':'')+'</div>'}).join('')+'</div>';
  var s=q('cq');s.value=find;s.oninput=function(){find=s.value;filter()};filter();if(typing)s.focus();
 }else{
  p.innerHTML='<div class="ch"><button data-a="b">←</button><span>'+esc(name(cur))+'</span><button data-a="au">📞</button><button data-a="vi">🎥</button></div><div class="cl">'+M.filter(function(m){return m.from_no===cur||m.to_no===cur}).map(function(m){return '<div class="cm'+(m.from_no===me?' me':'')+'">'+esc(m.body)+'</div>'}).join('')+'</div><div class="cf"><input id="ci" maxlength="2000" placeholder="Message…"><button data-a="s">➤</button></div>';
  q('ci').value=txt;if(focus)q('ci').focus();p.querySelector('.cl').scrollTop=1e9;
 }
}
function filter(){var t=find.trim().toLowerCase();q('cp').querySelectorAll('.cr').forEach(function(d){d.style.display=d.textContent.toLowerCase().indexOf(t)<0?'none':''})}
async function sendMsg(){var i=q('ci'),v=i.value.trim();if(!v)return;i.value='';try{await send(cur,'msg',v);poll()}catch(e){i.value=v}}
q('cb').onclick=function(){open=true;q('cp').hidden=false;draw();poll()};
q('cp').onclick=function(e){
 var r=e.target.closest('[data-n]'),a=e.target.dataset.a;
 if(r){cur=+r.dataset.n;draw()}
 if(a==='x'){open=false;q('cp').hidden=true}
 if(a==='b'){cur=null;draw()}
 if(a==='s')sendMsg();
 if(a==='au'||a==='vi')call(cur,a==='vi');
};
q('cp').onkeydown=function(e){if(e.key==='Enter'&&e.target.id==='ci')sendMsg()};

function screen(t,incoming){q('cc').hidden=false;q('cn').textContent=t;q('ca').hidden=!incoming}
async function setup(video){
 stream=await navigator.mediaDevices.getUserMedia({audio:true,video:video});
 q('cl').srcObject=stream;q('cl').hidden=!video;
 pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]});
 stream.getTracks().forEach(function(t){pc.addTrack(t,stream)});
 pc.ontrack=function(e){q('cr').srcObject=e.streams[0]};
 pc.onconnectionstatechange=function(){if(!pc)return;if(pc.connectionState==='connected')screen(name(peer));if(pc.connectionState==='failed'){alert('Call could not connect on this network.');hang()}};
}
function gathered(){return new Promise(function(ok){if(pc.iceGatheringState==='complete')return ok();pc.onicegatheringstatechange=function(){if(pc.iceGatheringState==='complete')ok()};setTimeout(ok,2500)})}
async function call(to,video){
 if(busy)return;busy=true;peer=to;screen('Calling '+name(to)+'…');
 try{await setup(video);await pc.setLocalDescription(await pc.createOffer());await gathered();
  if(!busy)return;await send(to,'offer',JSON.stringify({video:video,sdp:pc.localDescription}));poll()}
 catch(e){alert('Call failed. Allow microphone/camera.');stop()}
}
async function signal(m){
 if(m.kind==='offer'){if(busy)return send(m.from_no,'end','busy');busy=true;peer=m.from_no;offer=JSON.parse(m.body);screen((offer.video?'🎥 ':'📞 ')+name(peer)+' is calling…',true);if(navigator.vibrate)navigator.vibrate([500,300,500])}
 else if(m.from_no!==peer||!busy)return;
 else if(m.kind==='answer'&&pc)await pc.setRemoteDescription(JSON.parse(m.body));
 else if(m.kind==='end')stop();
}
q('ca').onclick=async function(){
 q('ca').hidden=true;
 try{await setup(offer.video);await pc.setRemoteDescription(offer.sdp);await pc.setLocalDescription(await pc.createAnswer());await gathered();await send(peer,'answer',JSON.stringify(pc.localDescription));screen('Connecting…')}
 catch(e){alert('Call failed. Allow microphone/camera.');hang()}
};
function stop(){if(pc)pc.close();if(stream)stream.getTracks().forEach(function(t){t.stop()});pc=stream=null;busy=false;q('cr').srcObject=q('cl').srcObject=null;q('cc').hidden=true}
function hang(){if(busy&&tok)send(peer,'end','x').catch(function(){});stop()}
q('ce').onclick=hang;
poll();
})();

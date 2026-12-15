const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const menuBtn=$('#menuBtn'),panel=$('#menuPanel');
if(menuBtn){menuBtn.addEventListener('click',()=>{const open=panel.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open);menuBtn.textContent=open?'Close':'Menu';});}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const VERDICTS=window.VERDICTS||[],RINGS=window.RINGS||[],TRAITS=window.TRAITS||{};
function serialData(n){const h=hashStr('agentgraph-'+n);let acc=0,verdict=VERDICTS[0];for(const v of VERDICTS){acc+=v.size;if(n<=acc){verdict=v;break}}
 const ring=RINGS[h%RINGS.length];const pick=a=>a[(h>>3)%a.length];
 return{n,verdict:ring?verdict:verdict,ring,cut:pick(TRAITS.cut||['Clean']),glow:pick(TRAITS.glow||['Lime']),voice:pick(TRAITS.voice||['Calm']),power:40+(h%961)}}
const checkBtn=$('#checkBtn');
if(checkBtn){checkBtn.addEventListener('click',()=>{const a=($('#wallet').value||'').trim().toLowerCase();const out=$('#checkOut');
 if(!/^0x[0-9a-f]{40}$/.test(a)){out.innerHTML='<b>Enter a valid wallet address.</b><p>Format: 0x plus 40 hex characters.</p>';return}
 const n=1+(hashStr(a)%3333),d=serialData(n);
 out.innerHTML=`<b>Facet Nº ${n} · ${d.verdict.name}</b><p>Ring: ${d.ring.name}. Cut: ${d.cut}. Glow: ${d.glow}. Voice: ${d.voice}. Signal power ${d.power}.</p><p>Preview only. No seat promised. Holder snapshot decides free WL allocation.</p>`;});}
const regBody=$('#regBody');
if(regBody){const q=$('#regQ'),f=$('#regFilter'),sort=$('#regSort'),count=$('#regCount');
 function render(){let rows=[];for(let n=1;n<=3333;n++)rows.push(serialData(n));
  const term=(q.value||'').toLowerCase();rows=rows.filter(d=>(!f.value||d.verdict.name===f.value)&&(!term||String(d.n).includes(term)||d.ring.name.toLowerCase().includes(term)));
  if(sort.value==='power')rows.sort((a,b)=>b.power-a.power);else rows.sort((a,b)=>a.n-b.n);
  count.textContent=rows.length.toLocaleString('en-US')+' serial slots shown, first 60 rendered.';
  regBody.innerHTML=rows.slice(0,60).map(d=>`<tr><td>${d.n}</td><td>${d.verdict.name}</td><td>${d.ring.name}</td><td>${d.power}</td><td>Unminted</td></tr>`).join('');}
 [q,f,sort].forEach(el=>el&&el.addEventListener('input',render));render();}
const calcBtn=$('#calcBtn');
if(calcBtn){calcBtn.addEventListener('click',()=>{const bal=parseFloat($('#bal').value||'0'),thr=parseFloat($('#thr').value||'0');const out=$('#calcOut');
 if(!(thr>0)){out.innerHTML='<b>Threshold still TBD.</b><p>Enter a planning threshold to run arithmetic. Final threshold publishes before snapshot.</p>';return}
 const seats=Math.floor(bal/thr);out.innerHTML=`<b>${seats} planning seat${seats===1?'':'s'}</b><p>Planning arithmetic only. Allocation size and cap publish before snapshot. No seat promised.</p>`;});}
const swapBtn=$('#swapBtn');
if(swapBtn){swapBtn.addEventListener('click',()=>{const a=($('#tokenAddr').value||'').trim();const out=$('#swapOut');
 out.innerHTML='<b>Pool soon. No official $GRAPH pool yet.</b><p>Any contract claiming official status before launch announcement deserves suspicion. Verify through agentgraph.fun and official X.</p>';});}
const clock=$('#sealClock');
if(clock){function tick(){const now=new Date(),next=new Date(now);next.setUTCHours(7,0,0,0);if(next<=now)next.setUTCDate(next.getUTCDate()+1);
 const s=Math.floor((next-now)/1000),h=String(Math.floor(s/3600)).padStart(2,'0'),m=String(Math.floor(s%3600/60)).padStart(2,'0'),sec=String(s%60).padStart(2,'0');
 clock.textContent=`Next planned seal 07:00 UTC · ${h}:${m}:${sec}`;}tick();setInterval(tick,1000);}

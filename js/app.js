
document.querySelectorAll('.reveal').forEach(function(el){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in')}})},{threshold:.12}).observe(el)});
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
var cb=document.getElementById('checkBtn');
if(cb)cb.onclick=function(){var w=document.getElementById('wallet').value.trim().toLowerCase(),out=document.getElementById('checkOut');
 if(!/^0x[0-9a-f]{40}$/.test(w)){out.innerHTML='<b>Address reads invalid.</b><p>Paste a full EVM wallet address, 0x plus 40 hex characters.</p>';return}
 var h=hash(w),serial=h%3333+1,acc=0,verdict=window.VERDICTS[0];
 for(var i=0;i<window.VERDICTS.length;i++){acc+=window.VERDICTS[i].size;if(serial<=acc){verdict=window.VERDICTS[i];break}}
 var ring=window.RINGS[h%12],power=40+h%61;
 out.innerHTML='<b>Facet Nº '+serial.toLocaleString()+' · '+verdict.name+'</b><p>'+ring.name+' · '+window.TRAITS.cut[h%5]+' · '+window.TRAITS.glow[(h>>3)%4]+' · '+window.TRAITS.voice[(h>>5)%4]+'</p><p>Signal power '+power+'/100. Preview only, snapshot after token launch decides free NFT allocation.</p>'};
var regBody=document.getElementById('regBody');
function renderReg(){if(!regBody)return;var q=(document.getElementById('regQ').value||'').toLowerCase(),f=document.getElementById('regFilter').value,sort=document.getElementById('regSort').value,rows=[];
 for(var s=1;s<=3333;s++){var acc=0,v=window.VERDICTS[0];for(var i=0;i<4;i++){acc+=window.VERDICTS[i].size;if(s<=acc){v=window.VERDICTS[i];break}}
  var ring=window.RINGS[s%12],power=40+(hash('facet'+s)%61);
  if(f&&v.name!==f)continue;if(q&&String(s).indexOf(q)<0&&ring.name.toLowerCase().indexOf(q)<0&&v.name.toLowerCase().indexOf(q)<0)continue;
  rows.push([s,v.name,ring.name,power])}
 if(sort==='power')rows.sort(function(a,b){return b[3]-a[3]});
 document.getElementById('regCount').textContent=rows.length.toLocaleString()+' slots shown, all unminted.';
 regBody.innerHTML=rows.slice(0,120).map(function(r){return '<tr><td>'+r[0].toLocaleString()+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td><td>Unminted</td></tr>'}).join('')}
if(regBody){['regQ','regFilter','regSort'].forEach(function(id){document.getElementById(id).addEventListener('input',renderReg)});renderReg()}
var sb=document.getElementById('swapBtn');
if(sb)sb.onclick=function(){var a=document.getElementById('tokenAddr').value.trim(),out=document.getElementById('swapOut');
 var official='0x32bF4b4402aAFfF0ab0CC07469DBDC966daD6e38';out.innerHTML=(a.toLowerCase()===official.toLowerCase()?'<b>Official $GRAPH contract.</b><p>'+official+' trades live on Hookit, Ink.</p>':'<b>Unofficial address.</b><p>Official $GRAPH contract is '+official+'. Distrust lookalikes.</p>')};

import * as fs from 'fs';
const table:Record<string,[number,number[]]>={'1':[0,[10]],'20':[1,[8,9,10]],'27':[1,[9]],'30':[0,[10]],'31':[1,[9]],'32':[1,[8,9]],'33':[1,[9]],'34':[0,[9]],'39':[0,[6,7,8,9,10,11]],'40':[1,[9]],'41':[1,[9]],'44':[1,[9,10]],'45':[0,[8]],'46':[1,[7,8,9]],'47':[0,[8]],'48':[0,[9]],'49':[1,[6,7,8,9,10,11]],'51':[1,[8,9]],'52':[0,[10]],'55':[1,[10,11]],'56':[0,[9]],'60':[1,[8,9,10]],'61':[1,[9]],'64':[1,[8,9,10]],'65':[0,[8]],'66':[1,[8,9]],'81':[1,[9,10]],'82':[1,[8,9,10]],'84':[1,[9,10]],'86':[1,[10,11]],'90':[1,[10]],'91':[1,[10]],'92':[1,[9,10]],'94':[1,[9]],'212':[1,[9]],'234':[1,[8,10]],'254':[1,[9]],'351':[0,[9]],'353':[1,[7,8,9]],'380':[1,[9]],'420':[0,[9]],'852':[0,[8]],'886':[1,[8,9]],'966':[1,[9]],'971':[1,[8,9]],'972':[1,[8,9]]};
function norm /* normalize */(line:string):string{
  let s=line.replace(/\r$/,'');
  const m=s.match(/[A-Za-z#]/);
  if(m){ const tail=s.slice(m.index); if(!/^(x|ext\.?|extension|#)[ \t]*\d{1,6}[ \t]*$/i.test(tail)) return 'INVALID'; s=s.slice(0,m.index); }
  if(/[^0-9+ \t\-.\/()]/.test(s)) return 'INVALID';
  const plus=(s.match(/\+/g)||[]).length; if(plus>1) return 'INVALID';
  if(plus===1 && /\d/.test(s.slice(0,s.indexOf('+')))) return 'INVALID';
  const digits=s.replace(/\D/g,''); if(!digits) return 'INVALID';
  let rest:string;
  if(plus===1) rest=digits;
  else if(digits.startsWith('00')) rest=digits.slice(2);
  else if(digits.startsWith('011')) rest=digits.slice(3);
  else if(digits.startsWith('0')) return 'INVALID';
  else if(digits.length===10 && digits[0]>='2' && digits[0]<='9') return '+1'+digits;
  else rest=digits;
  let code=''; for(const len of [3,2,1]){ const c=rest.slice(0,len); if(table[c]){code=c;break;} }
  if(!code) return 'INVALID';
  let nat=rest.slice(code.length);
  const [trunk,lens]=table[code];
  if(trunk===1 && nat.startsWith('0')) nat=nat.slice(1);
  if(!lens.includes(nat.length)) return 'INVALID';
  if(nat.startsWith('0') && code!=='39') return 'INVALID';
  if(code==='1' && (nat[0]<'2'||nat[0]>'9')) return 'INVALID';
  return '+'+code+nat;
}
const inp=fs.readdirSync('/input').find(f=>f.endsWith('.in'))!;
let text=fs.readFileSync('/input/'+inp,'utf8');
if(text.charCodeAt(0)===0xFEFF) text=text.slice(1);
const lines=text.split('\n'); if(lines.length&&lines[lines.length-1]==='') lines.pop();
fs.mkdirSync('/output',{recursive:true});
fs.writeFileSync('/output/'+inp.replace(/\.in$/,'.out'), lines.map(norm).join('\n')+'\n');

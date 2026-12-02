import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const G=v=>typeof v?.e=='string',F=x=>isFinite(x)?x:J('#NUM!'),J=c=>{throw c;};
const H=-2.2091616e12,T0=new Date(0);
const D=(y,m,d)=>(T0.setUTCFullYear(y,m-1,d)-H)/864e5;
const C=z=>{T0.setTime(H+z*864e5);return[T0.getUTCFullYear(),T0.getUTCMonth()+1,T0.getUTCDate()];};
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=(v,m)=>v===+v?v:v==null?0:typeof v=='boolean'?+v:(m=R.exec(v))?+m[1]/(m[2]?100:1):J('#VALUE!');
const T=v=>typeof v=='string'?v:v==null?'':G(v)?J(v.e):v===+v?''+ +v.toPrecision(15):v?'TRUE':'FALSE';
const B=v=>typeof v=='boolean'?v:v==null?0:v===+v?v!==0:(v=v.toUpperCase())=='TRUE'?1:v=='FALSE'?0:J('#VALUE!');
const K=v=>v===+v?0:typeof v=='string'?1:2;
const Y=(a,b)=>{a=a==null?[0,'',false][K(b)]:a;b=b==null?[0,'',false][K(a)]:b;const x=K(a),y=K(b);if(x!==y)return x-y;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);};
const U=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||G(x)||K(x)!==K(v))continue;const o=Y(x,v);if(!t){if(!o)return k;}else if(t*o<=0)f=k;else break;}return f;};
const X=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)(?![\w.(])|(\w[\w.]*)|([<>=]+|[-+*/^&%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const AC={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
function Q(s){
  const t=[];let m,i=0;
  X.lastIndex=0;
  while(m=X.exec(s))t.push(m);
  const o=v=>t[i]?.[5]===v;
  const bn=(n,w)=>()=>{let a=n();while(w.includes(t[i]?.[5]))a=[7,t[i++][5],a,n()];return a;};
  const pr=()=>{
    const x=t[i++];
    if(x[1])return[0,+x[1]];
    if(x[2])return[0,x[2].slice(1,-1).replace(/""/g,'"')];
    if(x[3]){
      const y=x[3].replace(/\$/g,'').split(':'),A=at(y[0]),B=y[1]?at(y[1]):A;
      return y[1]?[2,Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]:[1,A[0],A[1],A[0],A[1]];}
    if(x[4]){
      const w=x[4].toUpperCase();
      if(o('(')){
        i++;
        const a=[];
        for(;!o(')');o(',')&&i++)a.push(ex());
        i++;
        return[6,w,a];}
      return w=='TRUE'||w=='FALSE'?[0,w=='TRUE']:[3,w];}
    const e=ex();return i++,e;};
  const un=()=>o('-')||o('+')?[4,t[i++][5],un()]:pr();
  const pc=()=>{let a=un();for(;o('%');i++)a=[5,a];return a;};
  const ex=bn(bn(bn(bn(bn(pc,'^'),'*/'),'+-'),'&'),'<>=<=');
  return ex();}
function wb(s){
  const m=[],d=[];
  for(const l of s.split('\n')){
    if(!l)continue;
    const[r,k]=l.split('\t'),[g,h]=at(r),f=k[0]=='=';
    const z={r,c:g,y:h,f,A:f?Q(k.slice(1)):null,v:f?undefined:k[0]=="'"?k.slice(1):k=='TRUE'?true:k=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(k)?+k:k};
    m[h*32+g]=z;
    if(f)d.push(z);}
  const nm=(t,a,b)=>{
    if(t[0]===1){a.push(t);return;}
    if(t[0]===2){b.push(t);return;}
    for(const x of t)if(x&&x.map)for(const y of(x[0]===+x[0]?[x]:x))nm(y,a,b);};
  for(const f of d){
    const a=[],b=[];nm(f.A,a,b);
    const u=[];
    for(const t of a){const x=m[t[2]*32+t[1]];x?.f&&u.push(x);}
    for(const q of b)for(const x of d)if(x.c>=q[1]&&x.c<=q[3]&&x.y>=q[2]&&x.y<=q[4])u.push(x);
    f.d=u;}
  const cc=new Set();
  const R=(f,t,s)=>f===t||!s.has(f)&&s.add(f)&&f.d.some(q=>R(q,t,s));
  for(const f of d)if(f.d.some(q=>R(q,f,new Set)))cc.add(f);
  const vl=(c,r)=>{
    const x=m[r*32+c];
    if(!x)return null;
    if(cc.has(x))J('#CIRC!');
    if(x.v==null){try{x.v=ev(x.A)??0;}catch(e){x.v={e};}}
    if(G(x.v))J(x.v.e);
    return x.v;};
  const rc=n=>n[0]&&n[0]<3&&n.slice(1);
  const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){try{o.push(vl(c,r));}catch(e){o.push({e});}}return o;};
  const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cs(q))G(v)?J(v.e):v===+v&&o.push(v);}else o.push(N(ev(x)));}return o;};
  const Z=n=>Math.trunc(N(ev(n)));
  const sd=(a,l)=>{const t=T(ev(a[0]));const n=a[1]?Z(a[1]):1;if(n<0)J('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n);};
  const pt=(a,k)=>{const n=Z(a[0]);if(n<61||n>2958465)J('#NUM!');return C(n)[k];};
  const sm=x=>x.reduce((s,q)=>s+q,0);
  const A={
    SUM:a=>F(sm(ns(a))),
    AVERAGE:a=>{const x=ns(a);return x.length?F(sm(x)/x.length):J('#DIV/0!');},
    MIN:a=>{const x=ns(a);return x.length?Math.min(...x):0;},
    MAX:a=>{const x=ns(a);return x.length?Math.max(...x):0;},
    COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))v===+v&&n++;}else{let v;try{v=ev(x);if(v!=null){N(v);n++;}}catch(e){}}}return n;},
    IF:([c,t,e])=>B(ev(c))?ev(t):e?ev(e):false,
    VLOOKUP:([v,t,c,x],y=ev(v),q=rc(t))=>{if(y==null)J('#N/A');if(!q)J('#VALUE!');const n=Z(c),p=!x||B(ev(x));if(n<1)J('#VALUE!');if(n>q[2]-q[0]+1)J('#REF!');const k=U(y,cs([q[0],q[1],q[0],q[3]]),+p);return k<0?J('#N/A'):vl(q[0]+n-1,q[1]+k);},
    INDEX:([t,r,c],q=rc(t))=>{if(!q)J('#VALUE!');let n=Z(r),m=c?Z(c):1;if(!c&&q[1]==q[3]&&q[2]>q[0])m=n,n=1;if(n<1||m<1)J('#VALUE!');if(n>q[3]-q[1]+1||m>q[2]-q[0]+1)J('#REF!');return vl(q[0]+m-1,q[1]+n-1);},
    MATCH:([v,t,x],y=ev(v),q=rc(t))=>{if(y==null)J('#N/A');if(!q)J('#VALUE!');let s=x?Math.sign(Z(x)):1;if(q[1]!=q[3]&&q[0]!=q[2])J('#N/A');const k=U(y,cs(q),s);return k<0?J('#N/A'):k+1;},
    CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)])s+=T(v);}return s;},
    LEFT:a=>sd(a,1),
    RIGHT:a=>sd(a,0),
    LEN:([x])=>T(ev(x)).length,
    DATE:([y,m,d],a=Z(y),b=Z(m),c=Z(d))=>{const s=D(a,b,c);return a<1900||a>9999||s<61||s>2958465?J('#NUM!'):s;},
    YEAR:a=>pt(a,0),
    MONTH:a=>pt(a,1),
    DAY:a=>pt(a,2),};
  const W={
    '+':(a,b)=>F(a+b),'-':(a,b)=>F(a-b),'*':(a,b)=>F(a*b),
    '/':(a,b)=>b?F(a/b):J('#DIV/0!'),
    '^':(a,b)=>a?F(Math.pow(a,b)):b<0?J('#DIV/0!'):b?0:J('#NUM!'),
    '&':(a,b)=>T(a)+T(b),
    '=':(a,b)=>!Y(a,b),'<>':(a,b)=>!!Y(a,b),'<':(a,b)=>Y(a,b)<0,'>':(a,b)=>Y(a,b)>0,'<=':(a,b)=>Y(a,b)<=0,'>=':(a,b)=>Y(a,b)>=0,};
  const ev=n=>{
    const[k,a,b,c]=n;
    if(k===6){const r=AC[a];if(r&&(b.length<(r/10|0)||b.length>r%10))J('#VALUE!');return(A[a]||J('#NAME?'))(b);}
    return k===0?a:k===1?vl(a,b):k===2?J('#VALUE!'):k===3?J('#NAME?'):k===4?a=='+'?ev(b):-N(ev(b)):k===5?N(ev(a))/100:'+-*/^'.includes(a)?W[a](N(ev(b)),N(ev(c))):W[a](ev(b),ev(c));};
  const fm=v=>v==null?'0':v===+v?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE';
  return d.map(x=>{let v;try{v=fm(vl(x.c,x.y));}catch(e){v=e;}return x.r+'\t'+v+'\n';}).join('');}
for(const id of fs.readdirSync(I)){
  fs.mkdirSync(O+'/'+id);
  fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}

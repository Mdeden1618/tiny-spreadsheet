(t)=>{
let q,w;
const E=c=>{throw c};
const I=Array.isArray;
const f=v=>Number.isFinite(v)?v:E('#NUM!');
const V=x=>I(x)?x[0]==x[2]&&x[1]==x[3]?G(x[0],x[1]):E('#VALUE!'):x;
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{v=V(v);return typeof v=='string'?(q=R.exec(v))?q[2]?+q[1]/100:+q[1]:E('#VALUE!'):+v};
const T=v=>{v=V(v);return typeof v=='string'?v:v==null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):String(v==0?0:Number(v.toPrecision(15)))};
const B=v=>{v=V(v);return typeof v=='boolean'?v:v==null?!1:typeof v=='number'?v!=0:(w=v.toUpperCase())=='TRUE'?!0:w=='FALSE'?!1:E('#VALUE!')};
const O=(a,b)=>{
a=V(a);b=V(b);
if(a==null)a=b==null?0:[0,'',!1][K(b)];
if(b==null)b=[0,'',!1][K(a)];
const x=K(a),y=K(b);
if(x!=y)return x<y?-1:1;
if(x==1){a=a.toLowerCase();b=b.toLowerCase()}
return a<b?-1:a>b?1:0;
};
const Y=(o,a,b)=>{
a=N(a);b=N(b);
if(o=='/')return b?f(a/b):E('#DIV/0!');
if(o=='^'){
if(!a)return b==0?E('#NUM!'):b<0?E('#DIV/0!'):0;
return f(Math.pow(a,b));
}
return f(o=='+'?a+b:o=='-'?a-b:a*b);
};
const J=(a,b)=>T(a)+T(b);
const C=(o,a,b)=>{const d=O(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0};
const D=(y,m,d)=>{const z=Date.UTC(y,m-1,d);return (z+2209075200000)/864e5+(z>=-2203891200000?1:0)};
const Y2=n=>{const d=new Date((n-1)*864e5-2209075200000);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
const G=(x,y)=>{
const c=A.get(y*32+x);
if(!c)return null;
if(!c.f)return c.v;
if(cr.has(c))E('#CIRC!');
if(c.v!==undefined)return c.v;
let v=V(eval(c.js));
if(v==null)v=0;
c.v=v;
return v;
};
const U=a=>{
const o=[];
for(const x of a){
const z=x();
if(I(z)){for(let r=z[1];r<=z[3];r++)for(let b=z[0];b<=z[2];b++){const v=G(b,r);if(typeof v=='number')o.push(v)}}
else o.push(N(z));
}
return o;
};
const L=(v,l,z)=>{
let g=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x==null||K(x)!=K(v))continue;
const d=O(x,v);
if(z==0){if(d==0)return k}
else if(z==1?d<=0:d>=0)g=k;
else break;
}
return g;
};
const S=z=>{
const o=[];
for(let r=z[1];r<=z[3];r++)for(let b=z[0];b<=z[2];b++){let v;try{v=G(b,r)}catch(e){v=null}o.push(v)}
return o;
};
function sd(a,l){
const z=T(a[0]());
if(l==2)return z.length;
const n=a.length==2?Math.trunc(N(a[1]())):1;
if(n<0)E('#VALUE!');
return l?z.slice(0,n):n==0?'':z.slice(-n);
}
function pt(a,k){
let n=Math.floor(N(a[0]()));
if(n<61||n>2958465)E('#NUM!');
return Y2(n)[k];
}
const H={
SUM:a=>f(U(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=U(a);return x.length?f(x.reduce((s,v)=>s+v,0)/x.length):E('#DIV/0!')},
MIN:a=>{const x=U(a);return x.length?Math.min(...x):0},
MAX:a=>{const x=U(a);return x.length?Math.max(...x):0},
COUNT:a=>{
let n=0;
for(const x of a){
let z;
try{z=x()}catch(e){continue}
if(I(z)){for(const v of S(z))if(typeof v=='number')n++}
else if(typeof z=='number'||typeof z=='boolean')n++;
else if(typeof z=='string')try{N(z);n++}catch(e){}
}
return n;
},
CONCAT:a=>{
let s='';
for(const x of a){
const z=x();
if(I(z))for(let r=z[1];r<=z[3];r++)for(let b=z[0];b<=z[2];b++)s+=T(G(b,r));
else s+=T(z);
}
return s;
},
VLOOKUP:a=>{
const v=V(a[0]());
if(v==null)E('#N/A');
const z=a[1]();
if(!I(z))E('#VALUE!');
let o=Math.trunc(N(a[2]()));
let h=a.length==4?B(a[3]()):!0;
if(o<1)E('#VALUE!');
if(o>z[2]-z[0]+1)E('#REF!');
const k=L(v,S([z[0],z[1],z[0],z[3]]),h?1:0);
if(k<0)E('#N/A');
return G(z[0]+o-1,z[1]+k);
},
INDEX:a=>{
const z=a[0]();
if(!I(z))E('#VALUE!');
let r=Math.trunc(N(a[1]()));
let o=1;
if(a.length==3)o=Math.trunc(N(a[2]()));
else if(z[1]==z[3]&&z[2]>z[0]){o=r;r=1}
if(r<1||o<1)E('#VALUE!');
if(r>z[3]-z[1]+1||o>z[2]-z[0]+1)E('#REF!');
return G(z[0]+o-1,z[1]+r-1);
},
MATCH:a=>{
const v=V(a[0]());
if(v==null)E('#N/A');
const z=a[1]();
if(!I(z))E('#VALUE!');
let t=1;
if(a.length==3)t=Math.sign(Math.trunc(N(a[2]())));
if(z[1]!=z[3]&&z[0]!=z[2])E('#N/A');
const k=L(v,S(z),t);
return k<0?E('#N/A'):k+1;
},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>sd(a,2),
DATE:a=>{
const z=[];
for(const x of a)z.push(Math.trunc(N(x())));
if(z[0]<1900||z[0]>9999)E('#NUM!');
const s=D(z[0],z[1],z[2]);
return s<61||s>2958465?E('#NUM!'):s;
},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
const Q2=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){
const z=[];
const rf=[];
let at=0;
while(at<s.length){
if(/^\s*$/.test(s.slice(at)))break;
Q2.lastIndex=at;
const d=Q2.exec(s);
if(!d)E('#VALUE!');
at=Q2.lastIndex;
if(d[1]!==undefined)z.push(+d[1]);
else if(d[2]!==undefined)z.push(d[2].slice(1,-1).replaceAll('""','"'));
else if(d[3]!==undefined)z.push(['r',d[3].replaceAll('$','')]);
else if(d[4]!==undefined)z.push(['w',d[4].toUpperCase()]);
else z.push(['o',d[5]]);
}
let i=0;
const io=v=>z[i]!==undefined&&z[i][0]=='o'&&z[i][1]==v;
const ex=v=>{if(!io(v))E('#VALUE!');i++};
const bn=(nx,os,em)=>()=>{
let a=nx();
while(z[i]!==undefined&&z[i][0]=='o'&&os.includes(z[i][1])){
const o=z[i++][1];
const b=nx();
a=em(o,a,b);
}
return a;
};
const cf=s2=>[s2.charCodeAt(0)-64,+s2.slice(1)];
const un=()=>{
if(io('-')||io('+')){
const o=z[i++][1];
const a=un();
return o=='+'?a:'(-N('+a+'))';
}
return pr();
};
const pc=()=>{
let a=un();
while(io('%')){i++;a='(N('+a+')/100)'}
return a;
};
const pr=()=>{
const d=z[i++];
if(d===undefined)E('#VALUE!');
if(typeof d=='number')return String(d);
if(typeof d=='string')return JSON.stringify(d);
if(d[0]=='r'){
const ps=d[1].split(':');
if(ps.length==1){
const a=cf(ps[0]);
rf.push([a[0],a[1],a[0],a[1]]);
return '['+a[0]+','+a[1]+','+a[0]+','+a[1]+']';
}
const a=cf(ps[0]),b=cf(ps[1]);
const bb=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
rf.push(bb);
return '['+bb[0]+','+bb[1]+','+bb[2]+','+bb[3]+']';
}
if(d[0]=='w'){
if(io('(')){
i++;
const as=[];
if(!io(')')){as.push(cm());while(io(',')){i++;as.push(cm())}}
ex(')');
const n2=d[1];
if(n2=='IF')return '(B('+as[0]+')?'+as[1]+':'+(as.length==3?as[2]:'!1')+')';
if(!H[n2])return 'E(\'#NAME?\')';
return 'H.'+n2+'(['+as.map(a2=>'()=>'+a2).join(',')+'])';
}
if(d[1]=='TRUE')return '!0';
if(d[1]=='FALSE')return '!1';
return 'E(\'#NAME?\')';
}
if(d[0]=='o'&&d[1]=='('){
const a2=cm();
ex(')');
return '('+a2+')';
}
E('#VALUE!');
};
const pw=bn(pc,['^'],(o,a,b)=>'Y(\'^\','+a+','+b+')');
const pd=bn(pw,['*','/'],(o,a,b)=>'Y(\''+o+'\','+a+','+b+')');
const sm=bn(pd,['+','-'],(o,a,b)=>'Y(\''+o+'\','+a+','+b+')');
const cc=bn(sm,['&'],(o,a,b)=>'J('+a+','+b+')');
const cm=bn(cc,['=','<>','<','>','<=','>='],(o,a,b)=>'C(\''+o+'\','+a+','+b+')');
const tr=cm();
if(z[i]!==undefined)E('#VALUE!');
return[tr,rf];
}
const A=new Map();
const O2=[];
function cf2(v){
if(v[0]=="'")return v.slice(1);
if(v=='TRUE')return true;
if(v=='FALSE')return false;
if(/^-?\d+(\.\d+)?$/.test(v))return Number(v);
return v;
}
for(const line of t.split('\n')){
if(!line)continue;
const x=line.indexOf('\t');
const r=line.slice(0,x);
const v=line.slice(x+1);
const b=r.charCodeAt(0)-64,n=+r.slice(1);
const cell={c:b,r:n};
if(v[0]=='='){
cell.f=1;
const pr2=P(v.slice(1));
cell.js=pr2[0];
cell.refs=pr2[1];
O2.push(cell);
}else{
cell.f=0;
cell.v=cf2(v);
}
A.set(n*32+b,cell);
}
const fs=new Map();
for(const f of O2)fs.set(f.r*32+f.c,f);
const ex2=f=>{
const o=[];
for(const z of f.refs)for(let r=z[1];r<=z[3];r++)for(let b=z[0];b<=z[2];b++){const g=fs.get(r*32+b);if(g)o.push(g)}
return o;
};
const cr=new Set();
for(const f of O2){
const sn=new Set();
const st=ex2(f);
let fd=false;
while(st.length){
const w2=st.pop();
if(w2==f){fd=true;break}
if(sn.has(w2))continue;
sn.add(w2);
for(const g of ex2(w2))st.push(g);
}
if(fd)cr.add(f);
}
const fm=v=>{
if(typeof v=='boolean')return v?'TRUE':'FALSE';
if(typeof v=='string')return JSON.stringify(v);
if(v==null)return '0';
return String(v==0?0:v);
};
return O2.map(cell=>{
let v,er=0;
try{v=G(cell.c,cell.r)}catch(e){v=typeof e=='string'&&e[0]=='#'?e:'#VALUE!';er=1}
return String.fromCharCode(64+cell.c)+cell.r+'\t'+(er?v:fm(v))+'\n';
}).join('');
};

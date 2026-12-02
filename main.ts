import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs'
const e=s=>({e:s}),D0=e('#DIV/0!'),VA=e('#VALUE!'),RF=e('#REF!'),NM=e('#NAME?'),NA=e('#N/A'),NU=e('#NUM!'),CI=e('#CIRC!'),TR='TRUE',FA='FALSE',
q=v=>!!v?.e,ty=v=>typeof v,tn=v=>ty(v)[0]=='n',ts=v=>ty(v)[0]=='s',tb=v=>ty(v)[0]=='b',th=x=>{throw x},
N=v=>{if(q(v))th(v);if(tn(v))return v;if(tb(v))return v?1:0;if(v===null)return 0;const m=/^([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)\s*(%)?$/i.exec(v.trim());if(!m)th(VA);return+m[1]/(m[4]?100:1)},
T=v=>{if(q(v))th(v);return ts(v)?v:v===null?'':tb(v)?v?TR:FA:+v.toPrecision(15)+''},
B=v=>{if(q(v))th(v);if(tb(v))return v;if(tn(v))return v!==0;if(v===null)return false;const u=v.toLowerCase();if(/^(true|false)$/.test(u))return u=='true';th(VA)},
I=v=>Math.trunc(N(v)),C=v=>tn(v)?0:ts(v)?1:2,
M=(a,b)=>{if(a===null)a=tn(b)?0:ts(b)?'':false;if(b===null)b=tn(a)?0:ts(a)?'':false;const x=C(a),y=C(b);if(x!==y)return x<y?-1:1;if(x===0)return Math.sign(a-b);if(x===2)return(a?1:0)-(b?1:0);const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0},
DU=Date.UTC,EP=DU(1899,11,30),PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},RR=/^\$?([A-Za-z])\$?([1-9]\d*)$/,cc=s=>s.toUpperCase().charCodeAt(0)-64,
P=src=>{
const tk=[],re=/\s*(?:("(?:[^"]|"")*")|((?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)|([A-Za-z$][\w$]*)|(<=|>=|<>|.))/gi,
pk=()=>tk[p]||['o',''],io=v=>pk()[0]=='o'&&pk()[1]==v,
ex=min=>{let l=sg();while(pk()[0]=='o'&&PR[o=pk()[1]]>=min){p++;l=['b',o,l,ex(PR[o]+1)]}return l},
sg=()=>{if(io('-')||io('+')){p++;return[tk[p-1][1],sg()]}let n=pr();while(io('%')){p++;n=['%',n]}return n},
pr=()=>{const t=tk[p++]
if(t[0]=='n'||t[0]=='s')return['v',t[1]]
if(t[0]=='o'&&t[1]=='('){const x=ex(0);p++;return x}
if(t[0]=='w'){
if(io('(')){p++;const a=[];while(!io(')')){a.push(ex(0));if(io(','))p++}p++;return['f',t[1].toUpperCase(),a]}
const mm=RR.exec(t[1])
if(mm){const c=cc(mm[1]),r=+mm[2];if(io(':')){p++;const m2=RR.exec(tk[p++][1]),c2=cc(m2[1]),r2=+m2[2];return['r',c<c2?c:c2,r<r2?r:r2,c<c2?c2:c,r<r2?r2:r]}return['@',c,r]}
const u=t[1].toUpperCase();return u==TR?['v',true]:u==FA?['v',false]:['#']
}
return['#']
}
let m,p=0,o;while(m=re.exec(src)){const g=m[1]?1:m[2]?2:m[3]?3:4;tk.push([' snwo'[g],g==1?m[1].slice(1,-1).replaceAll('""','"'):g==2?+m[2]:m[g]])}
return ex(0)
},
K=(c,r)=>c*1000+r,
W=text=>{
const cs=new Map(),fs=new Map(),ord=[]
for(const line of text.split('\n')){if(!line)continue;const[ref,ct]=line.split('\t'),c=cc(ref[0]),r=+ref.slice(1),k=K(c,r)
if(ct[0]=='='){const f=[ref,P(ct.slice(1)),c,r];fs.set(k,f);ord.push(f)}
else cs.set(k,ct[0]=="'"?ct.slice(1):ct==TR?true:ct==FA?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct)}
const ed=new Map(),cyc=new Set(),
walk=(x,out)=>{if(!Array.isArray(x))return;if(x[0]=='@'){const k=K(x[1],x[2]);if(fs.has(k))out.add(k);return}if(x[0]=='r'){for(let r=x[2];r<=x[4];r++)for(let c=x[1];c<=x[3];c++){const k=K(c,r);if(fs.has(k))out.add(k)}return}for(const y of x)walk(y,out)},
reach=(a,b,s)=>a===b||[...ed.get(a)].some(y=>!s.has(y)&&(s.add(y),reach(y,b,s)))
for(const[k,f]of fs){const s=new Set();walk(f[1],s);ed.set(k,s)}
for(const k of fs.keys())if([...ed.get(k)].some(y=>reach(y,k,new Set())))cyc.add(k)
const memo=new Map(),
G=(c,r)=>{const k=K(c,r);if(cyc.has(k))return CI;if(memo.has(k))return memo.get(k);const f=fs.get(k);if(!f)return cs.get(k)??null;memo.set(k,CI);try{memo.set(k,E(f[1]))}catch(x){if(!q(x)||ty(x.e)!='string')th(x);memo.set(k,x)}return memo.get(k)},
isR=n=>n[0]=='@'||n[0]=='r',rect=n=>n[0]=='@'?[n[1],n[2],n[1],n[2]]:n.slice(1),
cells=n=>{const[c1,r1,c2,r2]=rect(n),o=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(G(c,r));return o},
lk=(v,list,tp)=>{const cv=C(v);let f=-1,i=-1;for(const x of list){i++;if(x===null||q(x)||C(x)!==cv)continue;const c=M(x,v);if(!tp){if(!c)return i}else if(tp>0?c>0:c<0)break;else f=i}return f},
ge=x=>{const v=E(x);if(q(v))th(v);return v},
gv=x=>{const v=ge(x);if(v===null)th(NA);return v},
sb=s=>s<61||s>2958465,
E=n=>{
switch(n[0]){
case'v':return n[1]
case'#':th(NM)
case'@':return G(n[1],n[2])
case'r':th(VA)
case'+':return E(n[1])
case'-':{const r=-N(E(n[1]));return isFinite(r)?r||0:NU}
case'%':{const r=N(E(n[1]))/100;return isFinite(r)?r:NU}
case'b':{const o=n[1]
if(o=='&')return T(E(n[2]))+T(E(n[3]))
if(PR[o]==1){const c=M(ge(n[2]),ge(n[3]));return o=='='?!c:o=='<>'?!!c:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const a=N(E(n[2])),b=N(E(n[3])),x=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?b===0?th(D0):a/b:a===0?b===0?th(NU):b<0?th(D0):0:a**b
return isFinite(x)?x:NU}
case'f':return F(n)
}
},
F=n=>{const[,name,a]=n,L=a.length,ar=(lo,hi)=>L<lo||L>hi?th(VA):0
switch(name){
case'SUM':case'AVERAGE':case'MIN':case'MAX':{
const vs=[]
for(const x of a){if(isR(x)){for(const v of cells(x)){if(q(v))th(v);if(tn(v))vs.push(v)}}else vs.push(N(E(x)))}
if(name[1]=='I')return vs.length?Math.min(...vs):0
if(name[1]=='A')return vs.length?Math.max(...vs):0
let s=0;for(const y of vs){s+=y;if(!isFinite(s))th(NU)}
return name[1]=='U'?s:vs.length?s/vs.length:D0
}
case'COUNT':{let c=0;for(const x of a){if(isR(x)){for(const v of cells(x))if(tn(v))c++}else{try{const v=E(x);c+=tn(v)||tb(v)||ts(v)?(N(v),1):0}catch{}}}return c}
case'CONCAT':{let s='';for(const x of a){if(isR(x)){for(const v of cells(x))s+=T(v)}else s+=T(E(x))}return s}
case'IF':ar(2,3);return B(E(a[0]))?E(a[1]):L>2?E(a[2]):false
case'VLOOKUP':{ar(3,4);const v=gv(a[0]);if(!isR(a[1]))th(VA);const col=I(E(a[2])),ap=L>3?B(E(a[3])):true,[c1,r1,c2,r2]=rect(a[1]);if(col<1)th(VA);if(col>c2-c1+1)th(RF);const i=lk(v,cells(['r',c1,r1,c1,r2]),ap?1:0);if(i<0)th(NA);return G(c1+col-1,r1+i)}
case'INDEX':{ar(2,3);if(!isR(a[0]))th(VA);const[c1,r1,c2,r2]=rect(a[0]),h=r2-r1+1,w=c2-c1+1,n1=I(E(a[1])),hw=h===1&&w>1,row=L===3||!hw?n1:1,col=L===3?I(E(a[2])):hw?n1:1;if(row<1||col<1)th(VA);if(row>h||col>w)th(RF);return G(c1+col-1,r1+row-1)}
case'MATCH':{ar(2,3);const v=gv(a[0]);if(!isR(a[1]))th(VA);const tp=L>2?Math.sign(I(E(a[2]))):1,[c1,r1,c2,r2]=rect(a[1]);if(r2>r1&&c2>c1)th(NA);const i=lk(v,cells(a[1]),tp);if(i<0)th(NA);return i+1}
case'LEFT':case'RIGHT':{ar(1,2);const s=T(E(a[0])),n=L>1?I(E(a[1])):1;if(n<0)th(VA);return name[0]=='L'?s.slice(0,n):s.slice(-n||s.length)}
case'LEN':ar(1,1);return T(E(a[0])).length
case'DATE':{ar(3,3);const[y,m,d]=a.map(x=>I(E(x)));if(y<1900||y>9999)th(NU);const s=(DU(y,m-1,d)-EP)/864e5;if(sb(s))th(NU);return s}
case'YEAR':case'MONTH':case'DAY':{ar(1,1);const s=Math.floor(N(E(a[0])));if(sb(s))th(NU);const dt=new Date(EP+s*864e5);return[dt.getUTCFullYear(),dt.getUTCMonth()+1,dt.getUTCDate()][name[0]=='Y'?0:name[0]=='M'?1:2]}
}
th(NM)
},
fmt=v=>q(v)?v.e:tb(v)?v?TR:FA:ts(v)?JSON.stringify(v):v===null?'0':v+''
return ord.map(f=>`${f[0]}\t${fmt(G(f[2],f[3]))}\n`).join('')
},
IN=process.env.MAKEFUN_INPUT_DIR||'/input',OU=process.env.MAKEFUN_OUTPUT_DIR||'/output'
for(const id of rd(IN)){const d=`${OU}/${id}`;mk(d,{recursive:true});wf(d+'/values.txt',W(rf(`${IN}/${id}/workbook.txt`,'utf8')))}

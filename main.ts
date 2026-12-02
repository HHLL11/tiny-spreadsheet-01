import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs'
const e=s=>({e:s}),D0=e('#DIV/0!'),VA=e('#VALUE!'),RF=e('#REF!'),NM=e('#NAME?'),NA=e('#N/A'),NU=e('#NUM!'),CI=e('#CIRC!'),TR='TRUE',FA='FALSE',
q=v=>!!v?.e,tn=v=>v===+v,ts=v=>v===v+'',tb=v=>v===!0||v===!1,th=x=>{throw x},
N=v=>q(v)?th(v):tn(v)?v:tb(v)?v?1:0:v===null?0:(m=>m?+m[1]/(m[4]?100:1):th(VA))(/^([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)\s*(%)?$/i.exec(v.trim())),
T=v=>q(v)?th(v):ts(v)?v:v===null?'':tb(v)?v?TR:FA:+v.toPrecision(15)+'',
B=v=>q(v)?th(v):tb(v)?v:tn(v)?v!==0:v===null?false:(u=>/^(true|false)$/.test(u)?u=='true':th(VA))(v.toLowerCase()),
I=v=>Math.trunc(N(v)),C=v=>tn(v)?0:ts(v)?1:2,
M=(a,b)=>{if(a===null)a=[0,'',false][C(b)];if(b===null)b=[0,'',false][C(a)];const x=C(a),y=C(b);return x-y||(x==1?(a.toLowerCase()<b.toLowerCase()?-1:a.toLowerCase()>b.toLowerCase()?1:0):a-b)},
DU=Date.UTC,EP=DU(1899,11,30),PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},
A=(f,g2,o)=>{const a=N(f()),b=N(g2());const x=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?b===0?th(D0):a/b:a===0?b===0?th(NU):b<0?th(D0):0:a**b;return isFinite(x)?x:NU},
K=(f,g2,o)=>{const a=f();if(q(a))th(a);const b=g2();if(q(b))th(b);const c=M(a,b);return o=='='?!c:o=='<>'?!!c:(o[0]=='<'?c:-c)<0||o[1]=='='&&!c},
U=(f,d)=>{const r=N(f())/d;return isFinite(r)?r||0:NU},
R=(a,b,c,d)=>({r:[a,b,c,d]}),RR=/^\$?([A-Za-z])\$?([1-9]\d*)$/,NM2=['th(NM)',null],
W=text=>{
const cs=new Map(),fs=new Map(),ord=[],memo=new Map(),ed=new Map(),cyc=new Set(),
g=(c,r)=>{const k=c*1000+r;if(cyc.has(k))return CI;const mv=memo.get(k);if(mv!==undefined)return mv;const f=fs.get(k);if(!f)return cs.get(k)??null;memo.set(k,CI);try{memo.set(k,f())}catch(x){if(!ts(x?.e))th(x);memo.set(k,x)}return memo.get(k)},
cells=t=>{const o=[];for(let r=t[1];r<=t[3];r++)for(let c=t[0];c<=t[2];c++)o.push(g(c,r));return o},
lk=(v,list,tp)=>{const cv=C(v);let f=-1,i=-1;for(const x of list){i++;if(x===null||q(x)||C(x)!==cv)continue;const c=M(x,v);if(!tp){if(!c)return i}else if(c>0)break;else f=i}return f},
gv=t=>{const v=t();if(q(v))th(v);if(v===null)th(NA);return v},
sb=s=>s<61||s>2958465,
each=(a,fc,fv=fc)=>{for(const t of a){const v=t();if(v?.r){for(const x of cells(v.r))fc(x)}else fv(v)}},
SF=(a,m)=>{const vs=[];each(a,v=>{if(q(v))th(v);if(tn(v))vs.push(v)},v=>vs.push(N(v)));if(m>1)return vs.length?m==2?Math.min(...vs):Math.max(...vs):0;let s=0;for(const y of vs){s+=y;if(!isFinite(s))th(NU)}return m?vs.length?s/vs.length:D0:s},
LR=(a,l)=>{const s=T(a[0]()),n=a[1]?I(a[1]()):1;if(n<0)th(VA);return l?s.slice(0,n):s.slice(-n||s.length)},
YM=(t,i)=>{const s=Math.floor(N(t()));if(sb(s))th(NU);const d=new Date(EP+s*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][i]},
tb2=t=>{const v=t();if(!v?.r)th(VA);return v.r},
F=(i,...a)=>{
if(i<4)return SF(a,i)
if(i==4){let c=0;for(const t of a){let v;try{v=t()}catch{continue}if(v?.r){for(const x of cells(v.r))if(tn(x))c++}else if(tn(v)||tb(v)||ts(v))try{N(v);c++}catch{}}return c}
if(i==5){let s='';each(a,v=>s+=T(v));return s}
if(i==6)return B(a[0]())?a[1]():a[2]?a[2]():false
if(i==7){const v=gv(a[0]),[c1,r1,c2,r2]=tb2(a[1]),col=I(a[2]()),ap=a[3]?B(a[3]()):true;if(col<1)th(VA);if(col>c2-c1+1)th(RF);const j=lk(v,cells([c1,r1,c1,r2]),ap?1:0);if(j<0)th(NA);return g(c1+col-1,r1+j)}
if(i==8){const[c1,r1,c2,r2]=tb2(a[0]),h=r2-r1+1,w=c2-c1+1,n1=I(a[1]()),hw=h===1&&w>1,row=a[2]||!hw?n1:1,col=a[2]?I(a[2]()):hw?n1:1;if(row<1||col<1)th(VA);if(row>h||col>w)th(RF);return g(c1+col-1,r1+row-1)}
if(i==9){const v=gv(a[0]),t=tb2(a[1]),tp=a[2]?I(a[2]()):1;if(t[3]>t[1]&&t[2]>t[0])th(NA);const j=lk(v,cells(t),tp);if(j<0)th(NA);return j+1}
if(i<12)return LR(a,i==10)
if(i==12)return T(a[0]()).length
if(i==13){const[y,m,d]=a.map(t=>I(t()));if(y<1900||y>9999)th(NU);const s=(DU(y,m-1,d)-EP)/864e5;if(sb(s))th(NU);return s}
return YM(a[0],i-14)
},
P=src=>{
const tk=[],re=/\s*(?:("[^"]*")|(\d+\.?\d*|\.\d+)|([\w$]+)|(<[=>]?|>=?|.))/g,refs=[]
let m,p=0,o;while(m=re.exec(src)){const g3=m[1]?1:m[2]?2:m[3]?3:4;tk.push([' snwo'[g3],g3==1?m[1].slice(1,-1):m[g3]])}
const pk=()=>tk[p]||['o',''],io=v=>pk()[0]=='o'&&pk()[1]==v,
ex=min=>{let l,rf3,t=pk()
if(t[0]=='o'&&'+-'.includes(t[1])){p++;const x=ex(6)[0];l=t[1]=='-'?`U(()=>${x},-1)`:`(${x})`;rf3=null}
else{[l,rf3]=pr();while(io('%')){p++;l=`U(()=>${l},100)`;rf3=null}}
while((t=pk())[0]=='o'&&PR[o=t[1]]>=min){p++;const op=o,r=ex(PR[op]+1)[0];l=op=='&'?`T(${l})+T(${r})`:`${PR[op]==1?'K':'A'}(()=>${l},()=>${r},'${op}')`;rf3=null}
return[l,rf3]},
pr=()=>{const t=tk[p++]||['o','']
if(t[0]=='n')return[+t[1],null]
if(t[0]=='s')return[`'${t[1]}'`,null]
if(t[1]=='('){const x=ex(0);p++;return x}
if(t[0]=='w'){
const u=t[1].toUpperCase(),fi='SUM AVERAGE MIN MAX COUNT CONCAT IF VLOOKUP INDEX MATCH LEFT RIGHT LEN DATE YEAR MONTH DAY'.split(' ').indexOf(u)
if(io('(')){p++;const a=[];while(!io(')')){a.push(ex(0));if(io(','))p++}p++
if(fi<0)return NM2
const ta=fi==8?0:1,args=a.map(([code,rf3],j)=>fi>6&&fi<10&&j==ta?rf3?`()=>R(${rf3})`:'()=>0':fi==6||fi>9?`()=>${code}`:rf3?`()=>R(${rf3})`:`()=>${code}`)
return[`F(${fi},${args.join(',')})`,null]}
const mm=RR.exec(t[1])
if(mm){const c=mm[1].charCodeAt(0)%32,r=+mm[2]
if(io(':')){p++;const m2=RR.exec(tk[p++][1]),c2=m2[1].charCodeAt(0)%32,r2=+m2[2],rf3=`${c<c2?c:c2},${r<r2?r:r2},${c<c2?c2:c},${r<r2?r2:r}`;refs.push(rf3.split(',').map(Number));return['th(VA)',rf3]}
refs.push([c,r,c,r]);return[`g(${c},${r})`,`${c},${r},${c},${r}`]}
return[u==TR?'true':u==FA?'false':'th(NM)',null]
}
return NM2
}
return[eval(`()=>${ex(0)[0]}`),refs]
},
fmt=v=>q(v)?v.e:tb(v)?v?TR:FA:ts(v)?JSON.stringify(v):v===null?'0':v+''
for(const line of text.split('\n'))if(line){const[ref,ct]=line.split('\t'),c=ref.charCodeAt(0)%32,r=+ref.slice(1),k=c*1000+r
if(ct[0]=='='){const[fn,refs]=P(ct.slice(1));fs.set(k,fn);ed.set(k,refs);ord.push([ref,c,r])}
else cs.set(k,ct[0]=="'"?ct.slice(1):ct==TR||ct==FA?ct==TR:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct)}
const succ=(k,f)=>ed.get(k).some(([a,b,c,d])=>{for(let r=b;r<=d;r++)for(let cc=a;cc<=c;cc++)if(fs.has(cc*1000+r)&&f(cc*1000+r))return 1}),
reach=(a,b,s)=>a===b||succ(a,kk=>!s.has(kk)&&(s.add(kk),reach(kk,b,s)))
for(const k of fs.keys())if(succ(k,kk=>reach(kk,k,new Set())))cyc.add(k)
return ord.map(([ref,c,r])=>`${ref}\t${fmt(g(c,r))}\n`).join('')
},
IN=process.env.A||'/input',OU=process.env.B||'/output'
for(const id of rd(IN)){const d=`${OU}/${id}`;mk(d,{recursive:true});wf(d+'/values.txt',W(rf(`${IN}/${id}/workbook.txt`,'utf8')))}

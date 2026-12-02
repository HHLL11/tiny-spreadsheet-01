import*as S from'node:fs'
const D0='#DIV/0!',VA='#VALUE!',RF='#REF!',NM='#NAME?',NA='#N/A',NU='#NUM!',CI='#CIRC!',TR='TRUE',FA='FALSE',tn=v=>v===+v,ts=v=>v===v+'',tb=v=>v===!0||v===!1,q=v=>ts(v)&&v[0]=='#',th=x=>{throw x},
N=v=>q(v)?th(v):tn(v)?v:tb(v)?+v:v===null?0:(m=>m?+m[1]/(m[3]?100:1):th(VA))(/^([+-]?(\d+\.?\d*|\.\d+))(%)?$/.exec(v.trim())),
T=v=>q(v)?th(v):ts(v)?v:v===null?'':tb(v)?v?TR:FA:+v.toPrecision(15)+'',
B=v=>q(v)?th(v):tb(v)?v:tn(v)?!!v:v===null?false:/^t/i.test(v)?true:/^f/i.test(v)?false:th(VA),
I=v=>Math.trunc(N(v)),C=v=>tn(v)?0:ts(v)?1:2,
M=(a,b)=>{a??=[0,'',false][C(b)];b??=[0,'',false][C(a)];const x=C(a),y=C(b);return x-y||(x==1?(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0):a-b)},
DU=Date.UTC,EP=DU(1899,11,30),PR=o=>o=='&'?2:o=='+'||o=='-'?3:o=='*'||o=='/'?4:o=='^'?5:'=<>'.includes(o[0])?1:-1,
FN='SUM AVERAGE MIN MAX COUNT CONCAT IF VLOOKUP INDEX MATCH LEFT RIGHT LEN DATE YEAR MONTH DAY'.split(' '),RR=/^\$?([A-Z])\$?([1-9]\d*)$/,
W=text=>{
const cs={},fs={},memo={},ST=[],
g=(c,r)=>{const k=c*1000+r;if(k in memo)return memo[k];const f=fs[k];if(!f)return cs[k]??null;if(ST.includes(k))return CI;ST.push(k);try{memo[k]=P(f[1])}catch(x){if(!q(x))th(x);memo[k]=x}ST.pop();return memo[k]},
lk=(v,t,tp)=>{const cv=C(v);let f=-1,i=-1;for(let r=t[1];r<=t[3];r++)for(let c=t[0];c<=t[2];c++){i++;const x=g(c,r);if(x===null||q(x)||C(x)!==cv)continue;const cc=M(x,v);if(!tp){if(!cc)return i}else if(cc>0)return f;else f=i}return f},
ev=(a,f)=>{for(const[v,rf]of a)if(rf){for(let r=rf[1];r<=rf[3];r++)for(let c=rf[0];c<=rf[2];c++)f(g(c,r),1,c*1000+r)}else f(v,0)},
F=(i,a)=>{
if(i<4){const vs=[];let fe;ev(a,(v,r,k)=>r?q(v)?ST.includes(k)?th(CI):fe??=v:tn(v)&&vs.push(v):vs.push(N(v)));fe&&th(fe)
if(i>1)return vs.length?i==2?Math.min(...vs):Math.max(...vs):0
let s=0;for(const y of vs)s+=y;return i?vs.length?s/vs.length:D0:s}
if(i==4){let c=0;ev(a,(v,r)=>{if(r)tn(v)&&c++;else try{N(v),v!==null&&c++}catch{}});return c}
if(i==5){let s='';ev(a,v=>s+=T(v));return s}
if(i==7){const[c1,r1,c2,r2]=a[1][1],col=I(a[2][0]);col>c2-c1+1&&th(RF);const j=lk(a[0][0],[c1,r1,c1,r2],a[3]?B(a[3][0]):1);j<0&&th(NA);return g(c1+col-1,r1+j)}
if(i==8){const[c1,r1,c2,r2]=a[0][1],row=I(a[1][0]),col=a[2]?I(a[2][0]):1;row<1&&th(VA);row>r2-r1+1&&th(RF);return g(c1+col-1,r1+row-1)}
if(i==9){const j=lk(a[0][0],a[1][1],a[2]?I(a[2][0]):1);j<0&&th(NA);return j+1}
if(i<12){const s=T(a[0][0]),n=a[1]?I(a[1][0]):1;return i==10?s.slice(0,n):s.slice(-n||s.length)}
if(i==12)return T(a[0][0]).length
if(i==13){const y=I(a[0][0]);y<1900&&th(NU);return(DU(y,I(a[1][0])-1,I(a[2][0]))-EP)/864e5}
const d=new Date(EP+N(a[0][0])*864e5);return i==14?d.getUTCFullYear():i==15?d.getUTCMonth()+1:d.getUTCDate()
},
P=src=>{
const tk=src.split(/(\s+|"(?:[^"]*)"|\d+\.?\d*|\.\d+|[\w$]+|<=|>=|<>|.)/).filter(x=>x&&x.trim());let p=0,o
const pk=()=>tk[p]||'',io=v=>pk()==v,rg=rf=>rf&&rf[0]+rf[1]<rf[2]+rf[3],
skip=()=>{let d=0;while(p<tk.length){const t2=tk[p];d+=t2=='('?1:t2==')'?-1:0;if(d<0||t2==','&&!d)break;p++}},
ex=min=>{let l,rf
if(io('-')){p++;const[x,xf]=ex(6);rg(xf)&&th(VA);l=-N(x)||0}
else{[l,rf]=pr();while(io('%')){p++;rg(rf)&&th(VA);l=N(l)/100;rf=null}}
while(PR(o=pk())>=min){p++;const op=o;rg(rf)&&th(VA)
if(op=='&'){l=T(l);const[r]=ex(PR(op)+1);l+=T(r)}
else if(PR(op)==1){q(l)&&th(l);const[r]=ex(PR(op)+1);q(r)&&th(r);const c=M(l,r);l=op=='='?!c:op=='<>'?!!c:(op[0]=='<'?c:-c)<0||op[1]=='='&&!c}
else{const a=N(l),[r]=ex(PR(op)+1),b=N(r);op=='/'&&!b&&th(D0);if(op=='^'&&!a)l=b?b<0?th(D0):0:th(NU);else{const x=op=='^'?a**b:eval(`a${op}b`);l=isFinite(x)?x:NU}}
rf=null}
return[l,rf]},
pr=()=>{const t=tk[p++]||''
if(t[0]=='"')return[t.slice(1,-1),null]
if(t[0]>='0'&&t[0]<='9'||t[0]=='.')return[+t,null]
if(t=='('){const x=ex(0);p++;return x}
if(t[0]>='A'||t[0]=='$'){
if(io('(')){p++;const fi=FN.indexOf(t)
if(fi<0){do{skip()}while(io(',')&&p++);p++;return[NM,null]}
if(fi==6){const[c]=ex(0);p++;const s1=p;skip();p++;const s2=p;skip();const e2=p;p=B(c)?s1:s2;const[v]=ex(0);p=e2+1;return[v,null]}
const a=[];while(!io(')')){a.push(ex(0));io(',')&&p++}p++;return[F(fi,a),null]}
const mm=RR.exec(t)
if(mm){const c=mm[1].charCodeAt()%32,r=+mm[2]
if(io(':')){p++;const m2=RR.exec(tk[p++]),c2=m2[1].charCodeAt()%32,r2=+m2[2];return[null,[c,r,c2,r2]]}
return[g(c,r),[c,r,c,r]]}
return[t==TR?true:t==FA?false:NM,null]}
return[NM,null]
}
const[v,rf]=ex(0);rg(rf)&&th(VA);return v
},
fmt=v=>q(v)?v:tb(v)?v?TR:FA:ts(v)?JSON.stringify(v):v??'0'
for(const line of text.split('\n'))if(line){const[ref,ct]=line.split('\t'),c=ref.charCodeAt()%32,r=+ref.slice(1),k=c*1000+r
if(ct[0]=='=')fs[k]=[ref,ct.slice(1)]
else cs[k]=ct[0]=="'"?ct.slice(1):ct==TR||ct==FA?ct==TR:ct==+ct?+ct:ct}
return Object.keys(fs).map(k=>`${fs[k][0]}\t${fmt(g(k/1000|0,k%1000))}\n`).join('')
}
for(const id of S.readdirSync('/input')){const d=`/output/${id}`;S.mkdirSync(d,{recursive:true});S.writeFileSync(d+'/values.txt',W(S.readFileSync(`/input/${id}/workbook.txt`,'utf8')))}

import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
const I='/input',O='/output',isE=v=>AA(v),ty=v=>v==null?9:typeof v=='number'?0:typeof v=='string'?1:2,{min,max,floor:fl,trunc}=Math,AA=Array.isArray,EC=['#VALUE!','#NUM!','#N/A','#NAME?','#REF!','#DIV/0!','#CIRC!'],th=i=>{throw[EC[i]]},ck=v=>{if(isE(v))throw v;return v},num=x=>{if(!isFinite(x))th(1);return x||0},tn=v=>{ck(v);let t=ty(v);if(t==0)return v;if(t==2)return v?1:0;if(t==9)return 0;let s=v.trim();if(!/^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?%?$/i.test(s))th(0);return num(parseFloat(s)/(s.endsWith('%')?100:1))},tt=v=>{ck(v);let t=ty(v);return t==1?v:t==9?'':t==2?v?'TRUE':'FALSE':String(Number(v.toPrecision(15)))},tb=v=>{ck(v);let t=ty(v);if(t==2)return v;if(t==0)return v!=0;if(t==9)return false;let s=v.toLowerCase();return s=='true'?true:s=='false'?false:th(0)},ti=v=>trunc(tn(v)),cmp=(a,b)=>{ck(a);ck(b);if(a==null&&b==null)return 0;a??=ty(b)==0?0:ty(b)==1?'':false;b??=ty(a)==0?0:ty(a)==1?'':false;let u=ty(a),w=ty(b);if(u!=w)return u<w?-1:1;if(u==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const ps=s=>{s=s.replace(/"([^"]|"")*"|[ \t]/g,m=>m[0]=='"'?m:'');let i=0;const rx=re=>re.exec(s.slice(i)),ra=()=>{let m=rx(/^\$?([A-Za-z])\$?(\d+)/);return!m||/[\w.(]/.test(s[i+m[0].length]||'')?null:[m[1].charCodeAt(0)%32-1,+m[2],m[0].length]},ex=mp=>{let a;
if(s[i]=='-'||s[i]=='+')a=[5,s[i++],ex(6)];
else{let c=s[i],m;
if(c=='('){i++;a=ex(0);i++}
else if(c=='"'){m=rx(/^"((?:[^"]|"")*)"/);i+=m[0].length;a=[0,m[1].replace(/""/g,'"')]}
else if(c>='0'&&c<='9'){m=rx(/^\d+(\.\d+)?/);i+=m[0].length;a=[0,+m[0]]}
else{let r=ra();
if(r){i+=r[2];if(s[i]==':'){i++;let q=ra();i+=q[2];a=[2,min(r[0],q[0]),min(r[1],q[1]),max(r[0],q[0]),max(r[1],q[1])]}else a=[1,r[0],r[1]]}
else{m=rx(/^[A-Za-z_][\w.]*/);
if(m){let up=m[0].toUpperCase(),j=i+m[0].length;
if(s[j]=='('){i=j+1;a=[];while(s[i]!=')'){a.push(ex(0));if(s[i]==',')i++}i++;a=[3,up,a]}
else{i+=m[0].length;a=up=='TRUE'||up=='FALSE'?[0,up=='TRUE']:[7]}}
else{i++;a=[7]}}}}
for(;;){if(s[i]=='%'){i++;a=[6,a];continue}
let m=rx(/^(<>|<=|>=|=|<|>|&|\+|-|\*|\/|\^)/);if(!m)return a;let o=m[1],p=o=='^'?5:'*/'.includes(o)?4:'+-'.includes(o)?3:o=='&'?2:1;
if(p<mp)return a;i+=o.length;a=[4,o,a,ex(p+1)]}};
return ex(0)};
let CS,MM,CR,rn=(c,r)=>String.fromCharCode(65+c)+r,rt=a=>a[0]==1?[a[1],a[2],a[1],a[2]]:a[0]==2?a.slice(1):null,cv=ref=>{let c=CS[ref];if(c===undefined)return null;if(!AA(c))return c;if(CR[ref])return[EC[6]];if(ref in MM)return MM[ref];let v;try{v=ev(c)}catch(x){if(!isE(x))throw x;v=x}MM[ref]=v;return v},lk=(v,l,t)=>{let b=-1;for(let k in l){let x=l[k][0];if(x==null||isE(x)||ty(x)!=ty(v))continue;let c=cmp(x,v);if(t==0){if(c==0)return +k}else if(t==1){if(c<=0)b=k;else break}else if(c>=0)b=k;else break}return b<0?b:+b},ev=a=>{let t=a[0];if(t==0)return ty(a[1])==0?num(a[1]):a[1];if(t==7)th(3);if(t==1)return cv(rn(a[1],a[2]));if(t==2)th(0);if(t==6)return num(tn(ev(a[1]))/100);if(t==5)return a[1]=='+'?ev(a[2]):num(-tn(ev(a[2])));if(t==3)return ec(a[1],a[2]);
let op=a[1],x=ck(ev(a[2]));
if('+-*/^'.includes(op)){x=tn(x);let y=tn(ev(a[3]));if(op=='/'&&y==0||op=='^'&&x==0&&y<0)th(5);if(op=='^'&&x==0&&y==0)th(1);return num(op=='+'?x+y:op=='-'?x-y:op=='*'?x*y:op=='/'?x/y:x**y)}
let y=ev(a[3]);if(op=='&')return tt(x)+tt(y);let c=cmp(x,y);return op=='='?c==0:op=='<>'?c!=0:op=='<'?c<0:op=='>'?c>0:op=='<='?c<=0:c>=0};
function*av(x){let rc=rt(x);if(rc){for(let r=rc[1];r<=rc[3];r++)for(let c=rc[0];c<=rc[2];c++)yield[cv(rn(c,r)),1]}else yield[ev(x),0]}
const AR={SUM:19,AVERAGE:19,MIN:19,MAX:19,COUNT:19,CONCAT:19,IF:23,INDEX:23,MATCH:23,VLOOKUP:34,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11},ec=(n,a)=>{let ar=AR[n];if(!ar)th(3);if(a.length<fl(ar/10)||a.length>ar%10)th(0);
if(ar==19){let sum=0,cnt=0,mn=1/0,mx=-1/0,str='';const take=x=>{sum+=x;cnt++;mn=min(mn,x);mx=max(mx,x)};
for(let x of a)try{for(let[v,r]of av(x)){
if(n[2]=='U')cnt+=r?ty(v)==0:ty(v)==0||ty(v)==2||ty(v)==1&&(tn(v),1);
else if(n[3]=='C')str+=tt(v);
else if(r){ck(v);if(ty(v)==0)take(v)}
else take(tn(v))}}catch(x){if(n[2]!='U'||!isE(x))throw x}
if(n[2]=='U')return cnt;if(n[3]=='C')return str;if(n[0]=='S')return num(sum);if(n[0]=='A'){if(!cnt)th(5);return num(sum/cnt)}return cnt?n[1]=='I'?mn:mx:0}
if(n=='IF')return tb(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false;
if(n[0]=='L'||n[0]=='R'){let s=tt(ev(a[0]));if(n=='LEN')return s.length;let k=a[1]?ti(ev(a[1])):1;if(k<0)th(0);return n[0]=='L'?s.slice(0,k):s.slice(max(0,s.length-k))}
if(n=='DATE'){let q=a.map(x=>ti(ev(x)));if(q[0]<1900||q[0]>9999)th(1);let s=Date.UTC(q[0],q[1]-1,1)/864e5+25569+q[2]-1;if(!(s>=61&&s<=2958465))th(1);return s}
if('YEAR MONTH DAY'.includes(n)){let s=fl(tn(ev(a[0])));if(s<61||s>2958465)th(1);let d=new Date((s-25569)*864e5).toISOString(),i=n[0]=='Y'?0:n[0]=='M'?5:8;return +d.slice(i,i+(i?2:4))}
if(n[0]=='I'){let rc=rt(a[0]);if(!rc)th(0);let w=rc[2]-rc[0]+1,h=rc[3]-rc[1]+1,r=ti(ev(a[1])),c;
if(a[2])c=ti(ev(a[2]));else if(h==1&&w>1){c=r;r=1}else c=1;
if(r<1||c<1)th(0);if(r>h||c>w)th(4);return cv(rn(rc[0]+c-1,rc[1]+r-1))}
let val=ck(ev(a[0]));if(val==null)th(2);let rc=rt(a[1]);if(!rc)th(0);let w=rc[2]-rc[0]+1,h=rc[3]-rc[1]+1;
if(n[0]=='M'){let t=a[2]?ti(ev(a[2])):1;t=t>0?1:t<0?-1:0;if(w>1&&h>1)th(2);let k=lk(val,[...av(a[1])],t);if(k<0)th(2);return k+1}
let col=ti(ev(a[2])),ap=a[3]?tb(ev(a[3])):true;if(col<1)th(0);if(col>w)th(4);
let k=lk(val,[...av([2,rc[0],rc[1],rc[0],rc[3]])],ap?1:0);if(k<0)th(2);return cv(rn(rc[0]+col-1,rc[1]+k))};
for(let id of rd(I)){CS={};MM={};CR={};let F=[];
for(let line of rf(I+'/'+id+'/workbook.txt','utf8').split('\n').filter(Boolean)){let[ref,b]=line.split('\t');
if(b[0]=='='){CS[ref]=ps(b.slice(1));F.push(ref)}
else CS[ref]=b[0]=="'"?b.slice(1):b=='TRUE'||b=='FALSE'?b=='TRUE':/^-?\d+(\.\d+)?$/.test(b)?+b:b}
let AD={};
for(let ref of F){let out={};const walk=a=>{if(!AA(a))return;
if(a[0]==1){let q=rn(a[1],a[2]);if(AA(CS[q]))out[q]=1;return}
if(a[0]==2){for(let q of F){let c=q.charCodeAt(0)-65,r=+q.slice(1);if(c>=a[1]&&c<=a[3]&&r>=a[2]&&r<=a[4])out[q]=1}return}
for(let x of a)walk(x)};walk(CS[ref]);AD[ref]=Object.keys(out)}
for(let ref of F){let seen={},st=[...AD[ref]];while(st.length){let q=st.pop();if(q==ref){CR[ref]=1;break}if(seen[q])continue;seen[q]=1;st.push(...AD[q])}}
mk(O+'/'+id,{recursive:true});
wf(O+'/'+id+'/values.txt',F.map(r=>{let v=cv(r);return r+'\t'+(v==null?'0':isE(v)?v[0]:ty(v)==2?v?'TRUE':'FALSE':ty(v)==0?String(v||0):JSON.stringify(v))+'\n'}).join(''));
}

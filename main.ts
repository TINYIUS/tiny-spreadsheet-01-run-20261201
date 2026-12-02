import*as f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',
MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const K=
/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([^\W\d]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt()-64,
+s.slice(1)];
const{min:M,max:X}=Math;
const E=v=>v?.e!=null,
W=x=>x*0==0?x:v4,
H=v=>E(v)?v:Math.trunc(v);
const[v0,v1,v2,v3,v4,v5,v6]=
'#VALUE!|#N/A|#REF!|#DIV/0!|#NUM!|#NAME?|#CIRC!'.split('|').map(c=>({e:c}));
const T=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m,Y;
const N=v=>
v==null?0:v*1===v?v:E(v)?v:v===!!v?+v:(m=T.exec(v))?m[2]?+m[1]/100:+m[1]:v0;
const S=v=>
''+v===v?v:v==null?'':E(v)?v:v===!!v?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const U=v=>
v===!!v?v:E(v)?v:v==null?0:v*1===v?v:(v=v.toUpperCase())=='TRUE'?1:v=='FALSE'?0:v0;
const G=v=>
v*1===v?0:''+v===v?1:2;
const C=(a,l,h)=>
a.length<l|a.length>h;
const Z=(a,b)=>
a==null?[0,'',false][G(b)]:a;
const Q=(a,b)=>{a=Z(a,b);
b=Z(b,a);const x=G(a),y=G(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const L=(v,l,t)=>{let f=-1;
for(let k=0;k<l.length;k++){const x=l[k];if(x==null|E(x)|G(x)^G(v))continue;const o=Q(x,v);if(!t&o==0)return k;if(t&&t*o<=0)f=k;else if(t)break}return f};
function q(s){const t=[];let i=0;K.lastIndex=0;Y=[];for(let e;e=K.exec(s);)t.push(e);const o=v=>t[i]?.[5]==v,b=(n,p)=>()=>{let a=n();while(p.includes(t[i]?.[5]))a=[6,t[i++][5],a,n()];return a},r=()=>{const e=t[i++];if(e[1])return[0,+e[1]];if(e[2])return[0,e[2].slice(1,-1).replaceAll('""','"')];if(e[3]){const[a,c=a]=e[3].replaceAll('$','').split(':').map(A),g=[M(a[0],c[0]),M(a[1],c[1]),X(a[0],c[0]),X(a[1],c[1])];Y.push(g);return[1,g,a==c]}if(e[4]){const w=e[4].toUpperCase(),a=[];if(!o('('))return ({TRUE:[0,true],FALSE:[0,false]}[w]||[2,w]);for(i++;!o(')');o(',')&&i++)a.push(d());i++;return[3,w,a]}const x=d();return i++,x},u=()=>(o('-')|o('+')?[4,t[i++][5],u()]:r()),p=()=>{let a=u();for(;o('%');i++)a=[5,a];return a},d=b(b(b(b(b(p,'^'),'*/'),'+-'),'&'),'<=<>=');return d()}
function w(a){const m=new Map(),o=[];for(const l of a.split('\n')){if(!l)continue;const[f,v]=l.split('\t'),[c,r]=A(f),x={c,r,s:f};if(v[0]=='='){x.a=q(v.slice(1));x.p=Y;x.f=1;o.push(x)}else x.v=v[0]=="'"?v.slice(1):v=='TRUE'?true:v=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(v)?+v:v;m.set(r*32+c,x)}
for(const f of o)f.d=new Set(o.filter(e=>f.p.some(t=>e.c>=t[0]&e.c<=t[2]&e.r>=t[1]&e.r<=t[3])))
const y=new Set(),
v=(f,x,s)=>{for(const j of x.d)if(j==f||!s.has(j)&&v(f,j,s.add(j)))return 1;return 0};
for(const f of o)if(v(f,f,new Set([f])))y.add(f);
const g=(c,r)=>{const x=m.get(r*32+c);
return!x?null:!x.f?x.v:y.has(x)?v6:x.v??(x.v=e(x.a)??0)};
const r=n=>n[0]==1?n[1]:null;
const V=q=>{const o=[];
for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const R=a=>
a.reduce((x,y)=>x+y,0);
const n=a=>{const o=[];
for(const x of a){const q=r(x);if(q)for(const v of V(q)){if(E(v))return v;if(v*1===v)o.push(v)}else{const v=N(e(x));if(E(v))return v;o.push(v)}}return o};
const s=(a,l)=>{if(C(a,1,2))return v0;
const t=S(e(a[0]));if(E(t))return t;const n=a[1]?D(a[1]):1;if(E(n))return n;if(n<0)return v0;return l?t.slice(0,n):n?t.slice(-n):''};
const t=(a,k)=>{if(C(a,1,1))return v0;
let n=D(a[0]);if(E(n))return n;if(n<61|n>2958465)return v4;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const D=x=>
H(N(e(x)));
const F=f=>a=>{const s=n(a);
return E(s)?s:f(s)};
const J={SUM:F(s=>W(R(s))),AVERAGE:F(s=>s.length?W(R(s)/s.length):v3),MIN:F(s=>s.length?M(...s):0),MAX:F(s=>s.length?X(...s):0),COUNT:a=>{let t=0;for(const x of a){const q=r(x);if(q){for(const v of V(q))if(v*1===v)t++;continue}const v=e(x);if(v*1===v|v===!!v|''+v===v&!E(N(v)))t++}return t},IF:a=>{if(C(a,2,3))return v0;const c=U(e(a[0]));if(E(c))return c;return c?e(a[1]):a[2]?e(a[2]):false},VLOOKUP:a=>{if(C(a,3,4))return v0;const v=e(a[0]);if(E(v))return v;if(v==null)return v1;const q=r(a[1]);if(!q)return v0;const c=D(a[2]);if(E(c))return c;const p=a[3]?U(e(a[3])):1;if(E(p))return p;if(c<1)return v0;if(c>q[2]-q[0]+1)return v2;const k=L(v,V([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?v1:g(q[0]+c-1,q[1]+k)},INDEX:a=>{if(C(a,2,3))return v0;const q=r(a[0]);if(!q)return v0;let t=D(a[1]);if(E(t))return t;let c=a[2]?D(a[2]):1;if(E(c))return c;if(!a[2]&q[1]==q[3]&q[2]>q[0]){c=t;t=1}if(t<1|c<1)return v0;if(t>q[3]-q[1]+1|c>q[2]-q[0]+1)return v2;return g(q[0]+c-1,q[1]+t-1)},MATCH:a=>{if(C(a,2,3))return v0;const v=e(a[0]);if(E(v))return v;if(v==null)return v1;const q=r(a[1]);if(!q)return v0;let t=a[2]?D(a[2]):1;if(E(t))return t;if(q[1]!=q[3]&q[0]!=q[2])return v1;const k=L(v,V(q),t);return k<0?v1:k+1},CONCAT:a=>{let s='';for(const x of a){const q=r(x);for(const v of q?V(q):[e(x)]){const t=S(v);if(E(t))return t;s+=t}}return s},LEFT:a=>s(a,1),RIGHT:a=>s(a,0),LEN:a=>{if(C(a,1,1))return v0;const t=S(e(a[0]));return E(t)?t:t.length},DATE:a=>{if(C(a,3,3))return v0;const p=a.map(D),v=p.find(E);if(v)return v;const[y,m,d]=p;if(y<1900|y>9999)return v4;const o=y*12+(m-1),u=o/12|0,x=Date.UTC(u,o%12,d)/864e5+25569;return x<61|x>2958465?v4:x},YEAR:a=>t(a,0),MONTH:a=>t(a,1),DAY:a=>t(a,2)};
function e(n){const k=n[0];
if(k==0)return n[1];if(k==1)return n[2]?g(n[1][0],n[1][1]):v0;if(k==2)return v5;if(k==4){if(n[1]=='+')return e(n[2]);const x=N(e(n[2]));return E(x)?x:-x||0}if(k==5){const x=N(e(n[1]));return E(x)?x:x/100}if(k==3)return J[n[1]]?J[n[1]](n[2]):v5;return b(n[1],e(n[2]),e(n[3]))}
function b(o,a,c){if(o=='&'){const s=S(a);
if(E(s))return s;const t=S(c);return E(t)?t:s+t}if('<=>'.includes(o[0])){if(E(a))return a;if(E(c))return c;const x=Q(a,c);return{'=':!x,'<>':!!x,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o]}const x=N(a);if(E(x))return x;const y=N(c);if(E(y))return y;if(o=='/')return y==0?v3:W(x/y);if(o!='^')return W(o=='+'?x+y:o=='-'?x-y:x*y);if(x==0)return y==0?v4:y<0?v3:0;return(a=x**y)==a?W(a):v4}
const z=v=>
E(v)?v.e:''+v===v?JSON.stringify(v):v===!!v?v?'TRUE':'FALSE':v==null?'0':''+v;
return o.map(x=>x.s+'\t'+z(g(x.c,x.r))+'\n').join('')}
for(const i of f.readdirSync(I)){const o=O+'/'+i;
f.mkdirSync(o,{recursive:!0});f.writeFileSync(o+'/values.txt',w(f.readFileSync(I+'/'+i+'/workbook.txt','utf8')))}

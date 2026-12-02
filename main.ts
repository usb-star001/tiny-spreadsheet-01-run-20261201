f=require('fs')
let S,j,g,D,M,Y,U=Math.trunc,E=Date.UTC(1899,11,30)
J=c=>{throw{e:c}}
I=v=>v&&typeof v=='object'
W=v=>typeof v=='number'?0:typeof v=='string'?1:2
K=(c,r)=>c*1e3+r
T=a=>a[0]=='r'?[a[1]/1e3|0,a[1]%1e3,a[1]/1e3|0,a[1]%1e3]:a.slice(1)
N=v=>{if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v==null)return 0;if(!/^\s*[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?\s*$/.test(v))J('#VALUE!');let t=v.trim();return t.endsWith('%')?+t.slice(0,-1)/100:+t}
X=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+Number(v.toPrecision(15))
B=v=>typeof v=='boolean'?v:typeof v=='number'?v!=0:v==null?!1:(v=v.toLowerCase())=='true'?!0:v=='false'?!1:J('#VALUE!')
C=(a,b)=>{if(a==null)a=!W(b)?0:W(b)==1?'':!1;if(b==null)b=!W(a)?0:W(a)==1?'':!1;let x=W(a),y=W(b);if(x!=y)return x<y?-1:1;if(!x)return a<b?-1:a>b?1:0;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return x==1?a<b?-1:a>b?1:0:a==b?0:a?1:-1}
H=/^\$?([A-Z])\$?(\d+)/
function e(d){let l=n();for(;;){let m=/^(<=|>=|<>|=|<|>|&|\+|-|\*|\/|\^)/.exec(S.slice(j));if(!m)break;let o=m[0],q=o=='^'?4:o=='*'||o=='/'?3:o=='+'||o=='-'?2:o=='&'?1:0;if(q<d)break;j+=o.length;l=['b',o,l,e(q+1)]}return l}
function n(){let c=S[j];if(c=='-'||c=='+'){j++;return['u',c,n()]}let x=p();for(;;){if(S[j]=='%'){j++;x=['p',x]}else break}return x}
function p(){let c=S[j],m;if(c>='0'&&c<='9'){m=/^\d+(\.\d+)?/.exec(S.slice(j));j+=m[0].length;return['n',+m[0]]}if(c=='"'){m=/^"((?:[^"]|"")*)"/.exec(S.slice(j));j+=m[0].length;return['s',m[1].replaceAll('""','"')]}if(c=='('){j++;let x=e(0);if(S[j]==')')j++;return x}if(m=/^([A-Z]+)\(/.exec(S.slice(j))){j+=m[0].length;let a=[];if(S[j]!=')')for(;;){a.push(e(0));if(S[j]==','){j++;continue}break}if(S[j]==')')j++;return['c',m[1],a]}if(m=H.exec(S.slice(j))){j+=m[0].length;let o=m[1].charCodeAt(0)-65,r=+m[2];if(S[j]==':'){j++;let s=H.exec(S.slice(j));if(s){j+=s[0].length;let d=s[1].charCodeAt(0)-65,v=+s[2],x1=Math.min(o,d),x2=Math.max(o,d),y1=Math.min(r,v),y2=Math.max(r,v);for(let a=y1;a<=y2;a++)for(let b=x1;b<=x2;b++)g.push(K(b,a));return['R',x1,y1,x2,y2]}}g.push(K(o,r));return['r',K(o,r)]}if(m=/^(TRUE|FALSE)(?![A-Z])/.exec(S.slice(j))){j+=m[0].length;return['t',m[1]=='TRUE']}return['e','#NAME?']}
function P(s){S=s;j=0;g=[];return[e(0),g]}
function G(k){if(M.has(k))return M.get(k);let c=D.get(k),v;if(c===undefined)v=null;else if(c.a){if(Y.has(k))v={e:'#CIRC!'};else{try{v=V(c.a)}catch(r){v=r}}}else v=c.v;M.set(k,v);return v}
function R(a){let[c1,r1,c2,r2]=T(a),o=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(K(c,r));return o}
function V(n){let t=n[0];if(t=='n'||t=='s'||t=='t')return n[1];if(t=='e')J(n[1]);if(t=='r'){let v=G(n[1]);if(I(v))throw v;return v}if(t=='R')J('#VALUE!');if(t=='u')return n[1]=='+'?V(n[2]):-N(V(n[2]))||0;if(t=='p')return N(V(n[1]))/100;if(t=='b')return O(n);return F(n[1],n[2])}
function O(n){let o=n[1],l=V(n[2]),r=V(n[3]);if(o=='&')return X(l)+X(r);if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){let c=C(l,r);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}let a=N(l),b=N(r),x;if(o=='+')x=a+b;else if(o=='-')x=a-b;else if(o=='*')x=a*b;else if(o=='/'){if(!b)J('#DIV/0!');x=a/b}else{if(!a&&!b)J('#NUM!');if(!a&&b<0)J('#DIV/0!');x=Math.pow(a,b)}if(!isFinite(x))J('#NUM!');return x||0}
function L(v,ks,t){let b=-1;for(let i=0;i<ks.length;i++){let c=G(ks[i]);if(c==null||I(c))continue;if(typeof c!=typeof v)continue;let d=C(c,v);if(!t){if(!d)return i}else{if(t>0?d>0:d<0)break;b=i}}return t?b:-1}
function F(m,a){
if(m=='IF'){let b=B(V(a[0]));return b?V(a[1]):a.length>2?V(a[2]):!1}
if(m=='SUM'||m=='AVERAGE'||m=='MIN'||m=='MAX'||m=='COUNT'||m=='CONCAT'){let s=0,q=0,l=1/0,u=-1/0,o='',w=m=='COUNT',x=m=='CONCAT',A=v=>{s+=v;q++;l=v<l?v:l;u=v>u?v:u};for(let y of a){if(y[0]=='r'||y[0]=='R'){for(let k of R(y)){let v=G(k);if(I(v)){if(w)continue;throw v}if(w){if(typeof v=='number')q++;continue}if(x){o+=X(v);continue}if(typeof v=='number')A(v)}}else{let v;if(w){try{v=V(y)}catch(e){continue}}else v=V(y);if(w){if(typeof v=='number'||typeof v=='boolean')q++;else if(typeof v=='string'){try{N(v);q++}catch(e){}}continue}if(x){o+=X(v);continue}A(N(v))}}if(m=='SUM'){if(!isFinite(s))J('#NUM!');return s||0}if(m=='AVERAGE'){if(!q)J('#DIV/0!');if(!isFinite(s))J('#NUM!');return s/q}if(m=='MIN')return q?l:0;if(m=='MAX')return q?u:0;if(m=='COUNT')return q;return o}
if(m=='VLOOKUP'){let v=V(a[0]);if(v==null)J('#N/A');let t=a[1];if(t[0]!='r'&&t[0]!='R')J('#VALUE!');let c=U(N(V(a[2]))),p=!0;if(a.length>3)p=B(V(a[3]));if(c<1)J('#VALUE!');let[d,e,f,h]=T(t);if(c>f-d+1)J('#REF!');let i=L(v,R(['R',d,e,d,h]),p?1:0);if(i<0)J('#N/A');return G(K(d+c-1,e+i))}
if(m=='INDEX'){let t=a[0];if(t[0]!='r'&&t[0]!='R')J('#VALUE!');let[c1,r1,c2,r2]=T(t),h=r2-r1+1,w=c2-c1+1,r,o;if(a.length==2){let k=U(N(V(a[1])));if(h==1&&w>1){o=k;r=1}else{r=k;o=1}}else{r=U(N(V(a[1])));o=U(N(V(a[2])))}if(r<1)J('#VALUE!');if(r>h)J('#REF!');if(o<1)J('#VALUE!');if(o>w)J('#REF!');return G(K(c1+o-1,r1+r-1))}
if(m=='MATCH'){let v=V(a[0]);if(v==null)J('#N/A');let t=a[1];if(t[0]!='r'&&t[0]!='R')J('#VALUE!');let y=1;if(a.length>2){let k=U(N(V(a[2])));y=k>0?1:k<0?-1:0}let[c1,r1,c2,r2]=T(t);if(r2-r1>0&&c2-c1>0)J('#N/A');let p=L(v,R(t),y);if(p<0)J('#N/A');return p+1}
if(m=='LEFT'||m=='RIGHT'){let s=X(V(a[0])),n=1;if(a.length>1)n=U(N(V(a[1])));if(n<0)J('#VALUE!');return m=='LEFT'?s.slice(0,n):s.slice(s.length-n)}
if(m=='LEN')return X(V(a[0])).length
if(m=='DATE'){let y=U(N(V(a[0]))),o=U(N(V(a[1]))),d=U(N(V(a[2])));if(y<1900||y>9999)J('#NUM!');let s=Math.round((Date.UTC(y,o-1,d)-E)/864e5);if(s<61||s>2958465)J('#NUM!');return s}
if(m=='YEAR'||m=='MONTH'||m=='DAY'){let s=Math.floor(N(V(a[0])));if(s<61||s>2958465)J('#NUM!');let d=new Date(E+s*864e5);return m=='YEAR'?d.getUTCFullYear():m=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
J('#NAME?')}
Z=v=>v==null?'0':I(v)?v.e:typeof v=='number'?isFinite(v)?String(v||0):'#NUM!':typeof v=='boolean'?v?'TRUE':'FALSE':JSON.stringify(v)
for(let id of f.readdirSync('/input').sort()){let t=f.readFileSync('/input/'+id+'/workbook.txt','utf8');D=new Map;M=new Map;let Q=[];for(let l of t.split('\n')){if(l.endsWith('\r'))l=l.slice(0,-1);if(!l)continue;let x=l.indexOf('\t'),r=l.slice(0,x),c=l.slice(x+1),u=r.charCodeAt(0)-65,v=+r.slice(1),k=K(u,v);if(c[0]=='='){let p=P(c.slice(1));D.set(k,{a:p[0],g:p[1]});Q.push([r,k])}else D.set(k,{v:c[0]=="'"?c.slice(1):c=='TRUE'?!0:c=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(c)?+c:c})}Y=new Set;for(let q of Q){let k=q[1],s=[...D.get(k).g],n=new Set;while(s.length){let x=s.pop();if(x==k){Y.add(k);break}if(n.has(x))continue;n.add(x);let d=D.get(x);if(d&&d.g)for(let y of d.g)s.push(y)}}let o=Q.map(q=>q[0]+'\t'+Z(G(q[1]))).join('\n')+'\n';f.mkdirSync('/output/'+id,{recursive:!0});f.writeFileSync('/output/'+id+'/values.txt',o)}

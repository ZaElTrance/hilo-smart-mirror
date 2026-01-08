var bt=Object.defineProperty;var Le=e=>{throw TypeError(e)};var xt=(e,t,s)=>t in e?bt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var h=(e,t,s)=>xt(e,typeof t!="symbol"?t+"":t,s),Me=(e,t,s)=>t.has(e)||Le("Cannot "+s);var o=(e,t,s)=>(Me(e,t,"read from private field"),s?s.call(e):t.get(e)),m=(e,t,s)=>t.has(e)?Le("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,s),f=(e,t,s,i)=>(Me(e,t,"write to private field"),i?i.call(e,s):t.set(e,s),s),g=(e,t,s)=>(Me(e,t,"access private method"),s);var $e=(e,t,s,i)=>({set _(r){f(e,t,r,s)},get _(){return o(e,t,i)}});var He=(e,t,s)=>(i,r)=>{let a=-1;return n(0);async function n(c){if(c<=a)throw new Error("next() called multiple times");a=c;let d,l=!1,p;if(e[c]?(p=e[c][0][0],i.req.routeIndex=c):p=c===e.length&&r||void 0,p)try{d=await p(i,()=>n(c+1))}catch(u){if(u instanceof Error&&t)i.error=u,d=await t(u,i),l=!0;else throw u}else i.finalized===!1&&s&&(d=await s(i));return d&&(i.finalized===!1||l)&&(i.res=d),i}},wt=Symbol(),Ct=async(e,t=Object.create(null))=>{const{all:s=!1,dot:i=!1}=t,a=(e instanceof it?e.raw.headers:e.headers).get("Content-Type");return a!=null&&a.startsWith("multipart/form-data")||a!=null&&a.startsWith("application/x-www-form-urlencoded")?Et(e,{all:s,dot:i}):{}};async function Et(e,t){const s=await e.formData();return s?St(s,t):{}}function St(e,t){const s=Object.create(null);return e.forEach((i,r)=>{t.all||r.endsWith("[]")?At(s,r,i):s[r]=i}),t.dot&&Object.entries(s).forEach(([i,r])=>{i.includes(".")&&(Dt(s,i,r),delete s[i])}),s}var At=(e,t,s)=>{e[t]!==void 0?Array.isArray(e[t])?e[t].push(s):e[t]=[e[t],s]:t.endsWith("[]")?e[t]=[s]:e[t]=s},Dt=(e,t,s)=>{let i=e;const r=t.split(".");r.forEach((a,n)=>{n===r.length-1?i[a]=s:((!i[a]||typeof i[a]!="object"||Array.isArray(i[a])||i[a]instanceof File)&&(i[a]=Object.create(null)),i=i[a])})},Xe=e=>{const t=e.split("/");return t[0]===""&&t.shift(),t},Rt=e=>{const{groups:t,path:s}=It(e),i=Xe(s);return kt(i,t)},It=e=>{const t=[];return e=e.replace(/\{[^}]+\}/g,(s,i)=>{const r=`@${i}`;return t.push([r,s]),r}),{groups:t,path:e}},kt=(e,t)=>{for(let s=t.length-1;s>=0;s--){const[i]=t[s];for(let r=e.length-1;r>=0;r--)if(e[r].includes(i)){e[r]=e[r].replace(i,t[s][1]);break}}return e},Ae={},Ft=(e,t)=>{if(e==="*")return"*";const s=e.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);if(s){const i=`${e}#${t}`;return Ae[i]||(s[2]?Ae[i]=t&&t[0]!==":"&&t[0]!=="*"?[i,s[1],new RegExp(`^${s[2]}(?=/${t})`)]:[e,s[1],new RegExp(`^${s[2]}$`)]:Ae[i]=[e,s[1],!0]),Ae[i]}return null},Be=(e,t)=>{try{return t(e)}catch{return e.replace(/(?:%[0-9A-Fa-f]{2})+/g,s=>{try{return t(s)}catch{return s}})}},jt=e=>Be(e,decodeURI),Qe=e=>{const t=e.url,s=t.indexOf("/",t.indexOf(":")+4);let i=s;for(;i<t.length;i++){const r=t.charCodeAt(i);if(r===37){const a=t.indexOf("?",i),n=t.slice(s,a===-1?void 0:a);return jt(n.includes("%25")?n.replace(/%25/g,"%2525"):n)}else if(r===63)break}return t.slice(s,i)},Ot=e=>{const t=Qe(e);return t.length>1&&t.at(-1)==="/"?t.slice(0,-1):t},ie=(e,t,...s)=>(s.length&&(t=ie(t,...s)),`${(e==null?void 0:e[0])==="/"?"":"/"}${e}${t==="/"?"":`${(e==null?void 0:e.at(-1))==="/"?"":"/"}${(t==null?void 0:t[0])==="/"?t.slice(1):t}`}`),et=e=>{if(e.charCodeAt(e.length-1)!==63||!e.includes(":"))return null;const t=e.split("/"),s=[];let i="";return t.forEach(r=>{if(r!==""&&!/\:/.test(r))i+="/"+r;else if(/\:/.test(r))if(/\?/.test(r)){s.length===0&&i===""?s.push("/"):s.push(i);const a=r.replace("?","");i+="/"+a,s.push(i)}else i+="/"+r}),s.filter((r,a,n)=>n.indexOf(r)===a)},Te=e=>/[%+]/.test(e)?(e.indexOf("+")!==-1&&(e=e.replace(/\+/g," ")),e.indexOf("%")!==-1?Be(e,st):e):e,tt=(e,t,s)=>{let i;if(!s&&t&&!/[%+]/.test(t)){let n=e.indexOf("?",8);if(n===-1)return;for(e.startsWith(t,n+1)||(n=e.indexOf(`&${t}`,n+1));n!==-1;){const c=e.charCodeAt(n+t.length+1);if(c===61){const d=n+t.length+2,l=e.indexOf("&",d);return Te(e.slice(d,l===-1?void 0:l))}else if(c==38||isNaN(c))return"";n=e.indexOf(`&${t}`,n+1)}if(i=/[%+]/.test(e),!i)return}const r={};i??(i=/[%+]/.test(e));let a=e.indexOf("?",8);for(;a!==-1;){const n=e.indexOf("&",a+1);let c=e.indexOf("=",a);c>n&&n!==-1&&(c=-1);let d=e.slice(a+1,c===-1?n===-1?void 0:n:c);if(i&&(d=Te(d)),a=n,d==="")continue;let l;c===-1?l="":(l=e.slice(c+1,n===-1?void 0:n),i&&(l=Te(l))),s?(r[d]&&Array.isArray(r[d])||(r[d]=[]),r[d].push(l)):r[d]??(r[d]=l)}return t?r[t]:r},Mt=tt,Tt=(e,t)=>tt(e,t,!0),st=decodeURIComponent,Ue=e=>Be(e,st),ne,I,L,rt,at,_e,U,We,it=(We=class{constructor(e,t="/",s=[[]]){m(this,L);h(this,"raw");m(this,ne);m(this,I);h(this,"routeIndex",0);h(this,"path");h(this,"bodyCache",{});m(this,U,e=>{const{bodyCache:t,raw:s}=this,i=t[e];if(i)return i;const r=Object.keys(t)[0];return r?t[r].then(a=>(r==="json"&&(a=JSON.stringify(a)),new Response(a)[e]())):t[e]=s[e]()});this.raw=e,this.path=t,f(this,I,s),f(this,ne,{})}param(e){return e?g(this,L,rt).call(this,e):g(this,L,at).call(this)}query(e){return Mt(this.url,e)}queries(e){return Tt(this.url,e)}header(e){if(e)return this.raw.headers.get(e)??void 0;const t={};return this.raw.headers.forEach((s,i)=>{t[i]=s}),t}async parseBody(e){var t;return(t=this.bodyCache).parsedBody??(t.parsedBody=await Ct(this,e))}json(){return o(this,U).call(this,"text").then(e=>JSON.parse(e))}text(){return o(this,U).call(this,"text")}arrayBuffer(){return o(this,U).call(this,"arrayBuffer")}blob(){return o(this,U).call(this,"blob")}formData(){return o(this,U).call(this,"formData")}addValidatedData(e,t){o(this,ne)[e]=t}valid(e){return o(this,ne)[e]}get url(){return this.raw.url}get method(){return this.raw.method}get[wt](){return o(this,I)}get matchedRoutes(){return o(this,I)[0].map(([[,e]])=>e)}get routePath(){return o(this,I)[0].map(([[,e]])=>e)[this.routeIndex].path}},ne=new WeakMap,I=new WeakMap,L=new WeakSet,rt=function(e){const t=o(this,I)[0][this.routeIndex][1][e],s=g(this,L,_e).call(this,t);return s&&/\%/.test(s)?Ue(s):s},at=function(){const e={},t=Object.keys(o(this,I)[0][this.routeIndex][1]);for(const s of t){const i=g(this,L,_e).call(this,o(this,I)[0][this.routeIndex][1][s]);i!==void 0&&(e[s]=/\%/.test(i)?Ue(i):i)}return e},_e=function(e){return o(this,I)[1]?o(this,I)[1][e]:e},U=new WeakMap,We),Pt={Stringify:1},nt=async(e,t,s,i,r)=>{typeof e=="object"&&!(e instanceof String)&&(e instanceof Promise||(e=e.toString()),e instanceof Promise&&(e=await e));const a=e.callbacks;return a!=null&&a.length?(r?r[0]+=e:r=[e],Promise.all(a.map(c=>c({phase:t,buffer:r,context:i}))).then(c=>Promise.all(c.filter(Boolean).map(d=>nt(d,t,!1,i,r))).then(()=>r[0]))):Promise.resolve(e)},_t="text/plain; charset=UTF-8",Pe=(e,t)=>({"Content-Type":e,...t}),ge,ye,P,oe,_,R,be,le,de,J,xe,we,N,re,Ve,Bt=(Ve=class{constructor(e,t){m(this,N);m(this,ge);m(this,ye);h(this,"env",{});m(this,P);h(this,"finalized",!1);h(this,"error");m(this,oe);m(this,_);m(this,R);m(this,be);m(this,le);m(this,de);m(this,J);m(this,xe);m(this,we);h(this,"render",(...e)=>(o(this,le)??f(this,le,t=>this.html(t)),o(this,le).call(this,...e)));h(this,"setLayout",e=>f(this,be,e));h(this,"getLayout",()=>o(this,be));h(this,"setRenderer",e=>{f(this,le,e)});h(this,"header",(e,t,s)=>{this.finalized&&f(this,R,new Response(o(this,R).body,o(this,R)));const i=o(this,R)?o(this,R).headers:o(this,J)??f(this,J,new Headers);t===void 0?i.delete(e):s!=null&&s.append?i.append(e,t):i.set(e,t)});h(this,"status",e=>{f(this,oe,e)});h(this,"set",(e,t)=>{o(this,P)??f(this,P,new Map),o(this,P).set(e,t)});h(this,"get",e=>o(this,P)?o(this,P).get(e):void 0);h(this,"newResponse",(...e)=>g(this,N,re).call(this,...e));h(this,"body",(e,t,s)=>g(this,N,re).call(this,e,t,s));h(this,"text",(e,t,s)=>!o(this,J)&&!o(this,oe)&&!t&&!s&&!this.finalized?new Response(e):g(this,N,re).call(this,e,t,Pe(_t,s)));h(this,"json",(e,t,s)=>g(this,N,re).call(this,JSON.stringify(e),t,Pe("application/json",s)));h(this,"html",(e,t,s)=>{const i=r=>g(this,N,re).call(this,r,t,Pe("text/html; charset=UTF-8",s));return typeof e=="object"?nt(e,Pt.Stringify,!1,{}).then(i):i(e)});h(this,"redirect",(e,t)=>{const s=String(e);return this.header("Location",/[^\x00-\xFF]/.test(s)?encodeURI(s):s),this.newResponse(null,t??302)});h(this,"notFound",()=>(o(this,de)??f(this,de,()=>new Response),o(this,de).call(this,this)));f(this,ge,e),t&&(f(this,_,t.executionCtx),this.env=t.env,f(this,de,t.notFoundHandler),f(this,we,t.path),f(this,xe,t.matchResult))}get req(){return o(this,ye)??f(this,ye,new it(o(this,ge),o(this,we),o(this,xe))),o(this,ye)}get event(){if(o(this,_)&&"respondWith"in o(this,_))return o(this,_);throw Error("This context has no FetchEvent")}get executionCtx(){if(o(this,_))return o(this,_);throw Error("This context has no ExecutionContext")}get res(){return o(this,R)||f(this,R,new Response(null,{headers:o(this,J)??f(this,J,new Headers)}))}set res(e){if(o(this,R)&&e){e=new Response(e.body,e);for(const[t,s]of o(this,R).headers.entries())if(t!=="content-type")if(t==="set-cookie"){const i=o(this,R).headers.getSetCookie();e.headers.delete("set-cookie");for(const r of i)e.headers.append("set-cookie",r)}else e.headers.set(t,s)}f(this,R,e),this.finalized=!0}get var(){return o(this,P)?Object.fromEntries(o(this,P)):{}}},ge=new WeakMap,ye=new WeakMap,P=new WeakMap,oe=new WeakMap,_=new WeakMap,R=new WeakMap,be=new WeakMap,le=new WeakMap,de=new WeakMap,J=new WeakMap,xe=new WeakMap,we=new WeakMap,N=new WeakSet,re=function(e,t,s){const i=o(this,R)?new Headers(o(this,R).headers):o(this,J)??new Headers;if(typeof t=="object"&&"headers"in t){const a=t.headers instanceof Headers?t.headers:new Headers(t.headers);for(const[n,c]of a)n.toLowerCase()==="set-cookie"?i.append(n,c):i.set(n,c)}if(s)for(const[a,n]of Object.entries(s))if(typeof n=="string")i.set(a,n);else{i.delete(a);for(const c of n)i.append(a,c)}const r=typeof t=="number"?t:(t==null?void 0:t.status)??o(this,oe);return new Response(e,{status:r,headers:i})},Ve),w="ALL",zt="all",Lt=["get","post","put","delete","options","patch"],ot="Can not add a route since the matcher is already built.",lt=class extends Error{},$t="__COMPOSED_HANDLER",Ht=e=>e.text("404 Not Found",404),Ne=(e,t)=>{if("getResponse"in e){const s=e.getResponse();return t.newResponse(s.body,s)}return console.error(e),t.text("Internal Server Error",500)},k,C,dt,F,K,De,Re,ce,Ut=(ce=class{constructor(t={}){m(this,C);h(this,"get");h(this,"post");h(this,"put");h(this,"delete");h(this,"options");h(this,"patch");h(this,"all");h(this,"on");h(this,"use");h(this,"router");h(this,"getPath");h(this,"_basePath","/");m(this,k,"/");h(this,"routes",[]);m(this,F,Ht);h(this,"errorHandler",Ne);h(this,"onError",t=>(this.errorHandler=t,this));h(this,"notFound",t=>(f(this,F,t),this));h(this,"fetch",(t,...s)=>g(this,C,Re).call(this,t,s[1],s[0],t.method));h(this,"request",(t,s,i,r)=>t instanceof Request?this.fetch(s?new Request(t,s):t,i,r):(t=t.toString(),this.fetch(new Request(/^https?:\/\//.test(t)?t:`http://localhost${ie("/",t)}`,s),i,r)));h(this,"fire",()=>{addEventListener("fetch",t=>{t.respondWith(g(this,C,Re).call(this,t.request,t,void 0,t.request.method))})});[...Lt,zt].forEach(a=>{this[a]=(n,...c)=>(typeof n=="string"?f(this,k,n):g(this,C,K).call(this,a,o(this,k),n),c.forEach(d=>{g(this,C,K).call(this,a,o(this,k),d)}),this)}),this.on=(a,n,...c)=>{for(const d of[n].flat()){f(this,k,d);for(const l of[a].flat())c.map(p=>{g(this,C,K).call(this,l.toUpperCase(),o(this,k),p)})}return this},this.use=(a,...n)=>(typeof a=="string"?f(this,k,a):(f(this,k,"*"),n.unshift(a)),n.forEach(c=>{g(this,C,K).call(this,w,o(this,k),c)}),this);const{strict:i,...r}=t;Object.assign(this,r),this.getPath=i??!0?t.getPath??Qe:Ot}route(t,s){const i=this.basePath(t);return s.routes.map(r=>{var n;let a;s.errorHandler===Ne?a=r.handler:(a=async(c,d)=>(await He([],s.errorHandler)(c,()=>r.handler(c,d))).res,a[$t]=r.handler),g(n=i,C,K).call(n,r.method,r.path,a)}),this}basePath(t){const s=g(this,C,dt).call(this);return s._basePath=ie(this._basePath,t),s}mount(t,s,i){let r,a;i&&(typeof i=="function"?a=i:(a=i.optionHandler,i.replaceRequest===!1?r=d=>d:r=i.replaceRequest));const n=a?d=>{const l=a(d);return Array.isArray(l)?l:[l]}:d=>{let l;try{l=d.executionCtx}catch{}return[d.env,l]};r||(r=(()=>{const d=ie(this._basePath,t),l=d==="/"?0:d.length;return p=>{const u=new URL(p.url);return u.pathname=u.pathname.slice(l)||"/",new Request(u,p)}})());const c=async(d,l)=>{const p=await s(r(d.req.raw),...n(d));if(p)return p;await l()};return g(this,C,K).call(this,w,ie(t,"*"),c),this}},k=new WeakMap,C=new WeakSet,dt=function(){const t=new ce({router:this.router,getPath:this.getPath});return t.errorHandler=this.errorHandler,f(t,F,o(this,F)),t.routes=this.routes,t},F=new WeakMap,K=function(t,s,i){t=t.toUpperCase(),s=ie(this._basePath,s);const r={basePath:this._basePath,path:s,method:t,handler:i};this.router.add(t,s,[i,r]),this.routes.push(r)},De=function(t,s){if(t instanceof Error)return this.errorHandler(t,s);throw t},Re=function(t,s,i,r){if(r==="HEAD")return(async()=>new Response(null,await g(this,C,Re).call(this,t,s,i,"GET")))();const a=this.getPath(t,{env:i}),n=this.router.match(r,a),c=new Bt(t,{path:a,matchResult:n,env:i,executionCtx:s,notFoundHandler:o(this,F)});if(n[0].length===1){let l;try{l=n[0][0][0][0](c,async()=>{c.res=await o(this,F).call(this,c)})}catch(p){return g(this,C,De).call(this,p,c)}return l instanceof Promise?l.then(p=>p||(c.finalized?c.res:o(this,F).call(this,c))).catch(p=>g(this,C,De).call(this,p,c)):l??o(this,F).call(this,c)}const d=He(n[0],this.errorHandler,o(this,F));return(async()=>{try{const l=await d(c);if(!l.finalized)throw new Error("Context is not finalized. Did you forget to return a Response object or `await next()`?");return l.res}catch(l){return g(this,C,De).call(this,l,c)}})()},ce),ct=[];function Nt(e,t){const s=this.buildAllMatchers(),i=((r,a)=>{const n=s[r]||s[w],c=n[2][a];if(c)return c;const d=a.match(n[0]);if(!d)return[[],ct];const l=d.indexOf("",1);return[n[1][l],d]});return this.match=i,i(e,t)}var ke="[^/]+",me=".*",ve="(?:|/.*)",ae=Symbol(),qt=new Set(".\\+*[^]$()");function Gt(e,t){return e.length===1?t.length===1?e<t?-1:1:-1:t.length===1||e===me||e===ve?1:t===me||t===ve?-1:e===ke?1:t===ke?-1:e.length===t.length?e<t?-1:1:t.length-e.length}var Z,X,j,te,Wt=(te=class{constructor(){m(this,Z);m(this,X);m(this,j,Object.create(null))}insert(t,s,i,r,a){if(t.length===0){if(o(this,Z)!==void 0)throw ae;if(a)return;f(this,Z,s);return}const[n,...c]=t,d=n==="*"?c.length===0?["","",me]:["","",ke]:n==="/*"?["","",ve]:n.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);let l;if(d){const p=d[1];let u=d[2]||ke;if(p&&d[2]&&(u===".*"||(u=u.replace(/^\((?!\?:)(?=[^)]+\)$)/,"(?:"),/\((?!\?:)/.test(u))))throw ae;if(l=o(this,j)[u],!l){if(Object.keys(o(this,j)).some(v=>v!==me&&v!==ve))throw ae;if(a)return;l=o(this,j)[u]=new te,p!==""&&f(l,X,r.varIndex++)}!a&&p!==""&&i.push([p,o(l,X)])}else if(l=o(this,j)[n],!l){if(Object.keys(o(this,j)).some(p=>p.length>1&&p!==me&&p!==ve))throw ae;if(a)return;l=o(this,j)[n]=new te}l.insert(c,s,i,r,a)}buildRegExpStr(){const s=Object.keys(o(this,j)).sort(Gt).map(i=>{const r=o(this,j)[i];return(typeof o(r,X)=="number"?`(${i})@${o(r,X)}`:qt.has(i)?`\\${i}`:i)+r.buildRegExpStr()});return typeof o(this,Z)=="number"&&s.unshift(`#${o(this,Z)}`),s.length===0?"":s.length===1?s[0]:"(?:"+s.join("|")+")"}},Z=new WeakMap,X=new WeakMap,j=new WeakMap,te),Fe,Ce,Ke,Vt=(Ke=class{constructor(){m(this,Fe,{varIndex:0});m(this,Ce,new Wt)}insert(e,t,s){const i=[],r=[];for(let n=0;;){let c=!1;if(e=e.replace(/\{[^}]+\}/g,d=>{const l=`@\\${n}`;return r[n]=[l,d],n++,c=!0,l}),!c)break}const a=e.match(/(?::[^\/]+)|(?:\/\*$)|./g)||[];for(let n=r.length-1;n>=0;n--){const[c]=r[n];for(let d=a.length-1;d>=0;d--)if(a[d].indexOf(c)!==-1){a[d]=a[d].replace(c,r[n][1]);break}}return o(this,Ce).insert(a,t,i,o(this,Fe),s),i}buildRegExp(){let e=o(this,Ce).buildRegExpStr();if(e==="")return[/^$/,[],[]];let t=0;const s=[],i=[];return e=e.replace(/#(\d+)|@(\d+)|\.\*\$/g,(r,a,n)=>a!==void 0?(s[++t]=Number(a),"$()"):(n!==void 0&&(i[Number(n)]=++t),"")),[new RegExp(`^${e}`),s,i]}},Fe=new WeakMap,Ce=new WeakMap,Ke),Kt=[/^$/,[],Object.create(null)],Ie=Object.create(null);function pt(e){return Ie[e]??(Ie[e]=new RegExp(e==="*"?"":`^${e.replace(/\/\*$|([.\\+*[^\]$()])/g,(t,s)=>s?`\\${s}`:"(?:|/.*)")}$`))}function Yt(){Ie=Object.create(null)}function Jt(e){var l;const t=new Vt,s=[];if(e.length===0)return Kt;const i=e.map(p=>[!/\*|\/:/.test(p[0]),...p]).sort(([p,u],[v,b])=>p?1:v?-1:u.length-b.length),r=Object.create(null);for(let p=0,u=-1,v=i.length;p<v;p++){const[b,E,O]=i[p];b?r[E]=[O.map(([S])=>[S,Object.create(null)]),ct]:u++;let y;try{y=t.insert(E,u,b)}catch(S){throw S===ae?new lt(E):S}b||(s[u]=O.map(([S,$])=>{const Ee=Object.create(null);for($-=1;$>=0;$--){const[Se,M]=y[$];Ee[Se]=M}return[S,Ee]}))}const[a,n,c]=t.buildRegExp();for(let p=0,u=s.length;p<u;p++)for(let v=0,b=s[p].length;v<b;v++){const E=(l=s[p][v])==null?void 0:l[1];if(!E)continue;const O=Object.keys(E);for(let y=0,S=O.length;y<S;y++)E[O[y]]=c[E[O[y]]]}const d=[];for(const p in n)d[p]=s[n[p]];return[a,d,r]}function se(e,t){if(e){for(const s of Object.keys(e).sort((i,r)=>r.length-i.length))if(pt(s).test(t))return[...e[s]]}}var q,G,je,ut,Ye,Zt=(Ye=class{constructor(){m(this,je);h(this,"name","RegExpRouter");m(this,q);m(this,G);h(this,"match",Nt);f(this,q,{[w]:Object.create(null)}),f(this,G,{[w]:Object.create(null)})}add(e,t,s){var c;const i=o(this,q),r=o(this,G);if(!i||!r)throw new Error(ot);i[e]||[i,r].forEach(d=>{d[e]=Object.create(null),Object.keys(d[w]).forEach(l=>{d[e][l]=[...d[w][l]]})}),t==="/*"&&(t="*");const a=(t.match(/\/:/g)||[]).length;if(/\*$/.test(t)){const d=pt(t);e===w?Object.keys(i).forEach(l=>{var p;(p=i[l])[t]||(p[t]=se(i[l],t)||se(i[w],t)||[])}):(c=i[e])[t]||(c[t]=se(i[e],t)||se(i[w],t)||[]),Object.keys(i).forEach(l=>{(e===w||e===l)&&Object.keys(i[l]).forEach(p=>{d.test(p)&&i[l][p].push([s,a])})}),Object.keys(r).forEach(l=>{(e===w||e===l)&&Object.keys(r[l]).forEach(p=>d.test(p)&&r[l][p].push([s,a]))});return}const n=et(t)||[t];for(let d=0,l=n.length;d<l;d++){const p=n[d];Object.keys(r).forEach(u=>{var v;(e===w||e===u)&&((v=r[u])[p]||(v[p]=[...se(i[u],p)||se(i[w],p)||[]]),r[u][p].push([s,a-l+d+1]))})}}buildAllMatchers(){const e=Object.create(null);return Object.keys(o(this,G)).concat(Object.keys(o(this,q))).forEach(t=>{e[t]||(e[t]=g(this,je,ut).call(this,t))}),f(this,q,f(this,G,void 0)),Yt(),e}},q=new WeakMap,G=new WeakMap,je=new WeakSet,ut=function(e){const t=[];let s=e===w;return[o(this,q),o(this,G)].forEach(i=>{const r=i[e]?Object.keys(i[e]).map(a=>[a,i[e][a]]):[];r.length!==0?(s||(s=!0),t.push(...r)):e!==w&&t.push(...Object.keys(i[w]).map(a=>[a,i[w][a]]))}),s?Jt(t):null},Ye),W,B,Je,Xt=(Je=class{constructor(e){h(this,"name","SmartRouter");m(this,W,[]);m(this,B,[]);f(this,W,e.routers)}add(e,t,s){if(!o(this,B))throw new Error(ot);o(this,B).push([e,t,s])}match(e,t){if(!o(this,B))throw new Error("Fatal error");const s=o(this,W),i=o(this,B),r=s.length;let a=0,n;for(;a<r;a++){const c=s[a];try{for(let d=0,l=i.length;d<l;d++)c.add(...i[d]);n=c.match(e,t)}catch(d){if(d instanceof lt)continue;throw d}this.match=c.match.bind(c),f(this,W,[c]),f(this,B,void 0);break}if(a===r)throw new Error("Fatal error");return this.name=`SmartRouter + ${this.activeRouter.name}`,n}get activeRouter(){if(o(this,B)||o(this,W).length!==1)throw new Error("No active router has been determined yet.");return o(this,W)[0]}},W=new WeakMap,B=new WeakMap,Je),he=Object.create(null),V,D,Q,pe,A,z,Y,ue,Qt=(ue=class{constructor(t,s,i){m(this,z);m(this,V);m(this,D);m(this,Q);m(this,pe,0);m(this,A,he);if(f(this,D,i||Object.create(null)),f(this,V,[]),t&&s){const r=Object.create(null);r[t]={handler:s,possibleKeys:[],score:0},f(this,V,[r])}f(this,Q,[])}insert(t,s,i){f(this,pe,++$e(this,pe)._);let r=this;const a=Rt(s),n=[];for(let c=0,d=a.length;c<d;c++){const l=a[c],p=a[c+1],u=Ft(l,p),v=Array.isArray(u)?u[0]:l;if(v in o(r,D)){r=o(r,D)[v],u&&n.push(u[1]);continue}o(r,D)[v]=new ue,u&&(o(r,Q).push(u),n.push(u[1])),r=o(r,D)[v]}return o(r,V).push({[t]:{handler:i,possibleKeys:n.filter((c,d,l)=>l.indexOf(c)===d),score:o(this,pe)}}),r}search(t,s){var d;const i=[];f(this,A,he);let a=[this];const n=Xe(s),c=[];for(let l=0,p=n.length;l<p;l++){const u=n[l],v=l===p-1,b=[];for(let E=0,O=a.length;E<O;E++){const y=a[E],S=o(y,D)[u];S&&(f(S,A,o(y,A)),v?(o(S,D)["*"]&&i.push(...g(this,z,Y).call(this,o(S,D)["*"],t,o(y,A))),i.push(...g(this,z,Y).call(this,S,t,o(y,A)))):b.push(S));for(let $=0,Ee=o(y,Q).length;$<Ee;$++){const Se=o(y,Q)[$],M=o(y,A)===he?{}:{...o(y,A)};if(Se==="*"){const H=o(y,D)["*"];H&&(i.push(...g(this,z,Y).call(this,H,t,o(y,A))),f(H,A,M),b.push(H));continue}const[gt,ze,fe]=Se;if(!u&&!(fe instanceof RegExp))continue;const T=o(y,D)[gt],yt=n.slice(l).join("/");if(fe instanceof RegExp){const H=fe.exec(yt);if(H){if(M[ze]=H[0],i.push(...g(this,z,Y).call(this,T,t,o(y,A),M)),Object.keys(o(T,D)).length){f(T,A,M);const Oe=((d=H[0].match(/\//))==null?void 0:d.length)??0;(c[Oe]||(c[Oe]=[])).push(T)}continue}}(fe===!0||fe.test(u))&&(M[ze]=u,v?(i.push(...g(this,z,Y).call(this,T,t,M,o(y,A))),o(T,D)["*"]&&i.push(...g(this,z,Y).call(this,o(T,D)["*"],t,M,o(y,A)))):(f(T,A,M),b.push(T)))}}a=b.concat(c.shift()??[])}return i.length>1&&i.sort((l,p)=>l.score-p.score),[i.map(({handler:l,params:p})=>[l,p])]}},V=new WeakMap,D=new WeakMap,Q=new WeakMap,pe=new WeakMap,A=new WeakMap,z=new WeakSet,Y=function(t,s,i,r){const a=[];for(let n=0,c=o(t,V).length;n<c;n++){const d=o(t,V)[n],l=d[s]||d[w],p={};if(l!==void 0&&(l.params=Object.create(null),a.push(l),i!==he||r&&r!==he))for(let u=0,v=l.possibleKeys.length;u<v;u++){const b=l.possibleKeys[u],E=p[l.score];l.params[b]=r!=null&&r[b]&&!E?r[b]:i[b]??(r==null?void 0:r[b]),p[l.score]=!0}}return a},ue),ee,Ze,es=(Ze=class{constructor(){h(this,"name","TrieRouter");m(this,ee);f(this,ee,new Qt)}add(e,t,s){const i=et(t);if(i){for(let r=0,a=i.length;r<a;r++)o(this,ee).insert(e,i[r],s);return}o(this,ee).insert(e,t,s)}match(e,t){return o(this,ee).search(e,t)}},ee=new WeakMap,Ze),ft=class extends Ut{constructor(e={}){super(e),this.router=e.router??new Xt({routers:[new Zt,new es]})}},ts=e=>{const s={...{origin:"*",allowMethods:["GET","HEAD","PUT","POST","DELETE","PATCH"],allowHeaders:[],exposeHeaders:[]},...e},i=(a=>typeof a=="string"?a==="*"?()=>a:n=>a===n?n:null:typeof a=="function"?a:n=>a.includes(n)?n:null)(s.origin),r=(a=>typeof a=="function"?a:Array.isArray(a)?()=>a:()=>[])(s.allowMethods);return async function(n,c){var p;function d(u,v){n.res.headers.set(u,v)}const l=await i(n.req.header("origin")||"",n);if(l&&d("Access-Control-Allow-Origin",l),s.credentials&&d("Access-Control-Allow-Credentials","true"),(p=s.exposeHeaders)!=null&&p.length&&d("Access-Control-Expose-Headers",s.exposeHeaders.join(",")),n.req.method==="OPTIONS"){s.origin!=="*"&&d("Vary","Origin"),s.maxAge!=null&&d("Access-Control-Max-Age",s.maxAge.toString());const u=await r(n.req.header("origin")||"",n);u.length&&d("Access-Control-Allow-Methods",u.join(","));let v=s.allowHeaders;if(!(v!=null&&v.length)){const b=n.req.header("Access-Control-Request-Headers");b&&(v=b.split(/\s*,\s*/))}return v!=null&&v.length&&(d("Access-Control-Allow-Headers",v.join(",")),n.res.headers.append("Vary","Access-Control-Request-Headers")),n.res.headers.delete("Content-Length"),n.res.headers.delete("Content-Type"),new Response(null,{headers:n.res.headers,status:204,statusText:"No Content"})}await c(),s.origin!=="*"&&n.header("Vary","Origin",{append:!0})}},ss=/^\s*(?:text\/(?!event-stream(?:[;\s]|$))[^;\s]+|application\/(?:javascript|json|xml|xml-dtd|ecmascript|dart|postscript|rtf|tar|toml|vnd\.dart|vnd\.ms-fontobject|vnd\.ms-opentype|wasm|x-httpd-php|x-javascript|x-ns-proxy-autoconfig|x-sh|x-tar|x-virtualbox-hdd|x-virtualbox-ova|x-virtualbox-ovf|x-virtualbox-vbox|x-virtualbox-vdi|x-virtualbox-vhd|x-virtualbox-vmdk|x-www-form-urlencoded)|font\/(?:otf|ttf)|image\/(?:bmp|vnd\.adobe\.photoshop|vnd\.microsoft\.icon|vnd\.ms-dds|x-icon|x-ms-bmp)|message\/rfc822|model\/gltf-binary|x-shader\/x-fragment|x-shader\/x-vertex|[^;\s]+?\+(?:json|text|xml|yaml))(?:[;\s]|$)/i,qe=(e,t=rs)=>{const s=/\.([a-zA-Z0-9]+?)$/,i=e.match(s);if(!i)return;let r=t[i[1]];return r&&r.startsWith("text")&&(r+="; charset=utf-8"),r},is={aac:"audio/aac",avi:"video/x-msvideo",avif:"image/avif",av1:"video/av1",bin:"application/octet-stream",bmp:"image/bmp",css:"text/css",csv:"text/csv",eot:"application/vnd.ms-fontobject",epub:"application/epub+zip",gif:"image/gif",gz:"application/gzip",htm:"text/html",html:"text/html",ico:"image/x-icon",ics:"text/calendar",jpeg:"image/jpeg",jpg:"image/jpeg",js:"text/javascript",json:"application/json",jsonld:"application/ld+json",map:"application/json",mid:"audio/x-midi",midi:"audio/x-midi",mjs:"text/javascript",mp3:"audio/mpeg",mp4:"video/mp4",mpeg:"video/mpeg",oga:"audio/ogg",ogv:"video/ogg",ogx:"application/ogg",opus:"audio/opus",otf:"font/otf",pdf:"application/pdf",png:"image/png",rtf:"application/rtf",svg:"image/svg+xml",tif:"image/tiff",tiff:"image/tiff",ts:"video/mp2t",ttf:"font/ttf",txt:"text/plain",wasm:"application/wasm",webm:"video/webm",weba:"audio/webm",webmanifest:"application/manifest+json",webp:"image/webp",woff:"font/woff",woff2:"font/woff2",xhtml:"application/xhtml+xml",xml:"application/xml",zip:"application/zip","3gp":"video/3gpp","3g2":"video/3gpp2",gltf:"model/gltf+json",glb:"model/gltf-binary"},rs=is,as=(...e)=>{let t=e.filter(r=>r!=="").join("/");t=t.replace(new RegExp("(?<=\\/)\\/+","g"),"");const s=t.split("/"),i=[];for(const r of s)r===".."&&i.length>0&&i.at(-1)!==".."?i.pop():r!=="."&&i.push(r);return i.join("/")||"."},ht={br:".br",zstd:".zst",gzip:".gz"},ns=Object.keys(ht),os="index.html",ls=e=>{const t=e.root??"./",s=e.path,i=e.join??as;return async(r,a)=>{var p,u,v,b;if(r.finalized)return a();let n;if(e.path)n=e.path;else try{if(n=decodeURIComponent(r.req.path),/(?:^|[\/\\])\.\.(?:$|[\/\\])/.test(n))throw new Error}catch{return await((p=e.onNotFound)==null?void 0:p.call(e,r.req.path,r)),a()}let c=i(t,!s&&e.rewriteRequestPath?e.rewriteRequestPath(n):n);e.isDir&&await e.isDir(c)&&(c=i(c,os));const d=e.getContent;let l=await d(c,r);if(l instanceof Response)return r.newResponse(l.body,l);if(l){const E=e.mimes&&qe(c,e.mimes)||qe(c);if(r.header("Content-Type",E||"application/octet-stream"),e.precompressed&&(!E||ss.test(E))){const O=new Set((u=r.req.header("Accept-Encoding"))==null?void 0:u.split(",").map(y=>y.trim()));for(const y of ns){if(!O.has(y))continue;const S=await d(c+ht[y],r);if(S){l=S,r.header("Content-Encoding",y),r.header("Vary","Accept-Encoding",{append:!0});break}}}return await((v=e.onFound)==null?void 0:v.call(e,c,r)),r.body(l)}await((b=e.onNotFound)==null?void 0:b.call(e,c,r)),await a()}},ds=async(e,t)=>{let s;t&&t.manifest?typeof t.manifest=="string"?s=JSON.parse(t.manifest):s=t.manifest:typeof __STATIC_CONTENT_MANIFEST=="string"?s=JSON.parse(__STATIC_CONTENT_MANIFEST):s=__STATIC_CONTENT_MANIFEST;let i;t&&t.namespace?i=t.namespace:i=__STATIC_CONTENT;const r=s[e]||e;if(!r)return null;const a=await i.get(r,{type:"stream"});return a||null},cs=e=>async function(s,i){return ls({...e,getContent:async a=>ds(a,{manifest:e.manifest,namespace:e.namespace?e.namespace:s.env?s.env.__STATIC_CONTENT:void 0})})(s,i)},ps=e=>cs(e);const x=new ft;x.use("/api/*",ts());x.use("/static/*",ps({root:"./public"}));x.get("/api/guest/:room",async e=>{const{DB:t}=e.env,s=e.req.param("room");try{const i=await t.prepare(`
      SELECT * FROM guests 
      WHERE room_number = ? 
      AND date(check_out) >= date('now')
      ORDER BY check_in DESC LIMIT 1
    `).bind(s).first();return i?e.json(i):e.json({error:"Guest not found"},404)}catch{return e.json({error:"Database error"},500)}});x.get("/api/services",async e=>{const{DB:t}=e.env,s=e.req.query("category");e.req.query("time");try{let i="SELECT * FROM services WHERE is_active = 1";const r=[];s&&s!=="all"&&(i+=" AND category = ?",r.push(s)),i+=" ORDER BY category, name_fr";const a=r.length>0?t.prepare(i).bind(...r):t.prepare(i),{results:n}=await a.all();return e.json(n||[])}catch{return e.json({error:"Database error"},500)}});x.post("/api/orders",async e=>{const{DB:t}=e.env,{guest_id:s,service_id:i,quantity:r,special_requests:a}=await e.req.json();try{const n=await t.prepare(`
      SELECT price FROM services WHERE id = ?
    `).bind(i).first();if(!n)return e.json({error:"Service not found"},404);const c=n.price*(r||1),d=await t.prepare(`
      INSERT INTO orders (guest_id, service_id, quantity, total_price, status, special_requests)
      VALUES (?, ?, ?, ?, 'pending', ?)
    `).bind(s,i,r||1,c,a||null).run();return await t.prepare(`
      INSERT INTO interactions (guest_id, service_id, action_type, time_of_day)
      VALUES (?, ?, 'order', ?)
    `).bind(s,i,mt()).run(),e.json({success:!0,order_id:d.meta.last_row_id,total_price:c})}catch(n){return console.error("Order error:",n),e.json({error:"Failed to create order"},500)}});x.post("/api/interactions",async e=>{const{DB:t}=e.env,{guest_id:s,service_id:i,action_type:r}=await e.req.json();try{return await t.prepare(`
      INSERT INTO interactions (guest_id, service_id, action_type, time_of_day)
      VALUES (?, ?, ?, ?)
    `).bind(s,i||null,r,mt()).run(),e.json({success:!0})}catch{return e.json({error:"Failed to log interaction"},500)}});x.get("/api/admin/stats",async e=>{const{DB:t}=e.env;try{const s=await t.prepare(`
      SELECT COUNT(*) as count FROM interactions
    `).first(),i=await t.prepare(`
      SELECT COUNT(*) as count FROM orders
    `).first(),r=await t.prepare(`
      SELECT SUM(total_price) as total FROM orders WHERE status IN ('completed', 'pending')
    `).first(),a=s.count>0?(i.count/s.count*100).toFixed(2):0,n=i.count>0?(r.total/i.count).toFixed(2):0;return e.json({total_interactions:s.count||0,total_orders:i.count||0,total_revenue:r.total||0,conversion_rate:parseFloat(a),avg_order_value:parseFloat(n)})}catch(s){return console.error("Stats error:",s),e.json({error:"Failed to fetch stats"},500)}});x.get("/api/admin/top-services",async e=>{const{DB:t}=e.env;try{const{results:s}=await t.prepare(`
      SELECT 
        s.id,
        s.name_fr,
        s.category,
        s.price,
        COUNT(o.id) as order_count,
        SUM(o.total_price) as revenue
      FROM services s
      LEFT JOIN orders o ON s.id = o.service_id
      WHERE s.is_active = 1
      GROUP BY s.id
      ORDER BY order_count DESC, revenue DESC
      LIMIT 10
    `).all();return e.json(s||[])}catch{return e.json({error:"Failed to fetch top services"},500)}});x.get("/api/admin/orders-by-time",async e=>{const{DB:t}=e.env;try{const{results:s}=await t.prepare(`
      SELECT 
        time_of_day,
        COUNT(*) as count
      FROM interactions
      WHERE action_type = 'order'
      GROUP BY time_of_day
      ORDER BY 
        CASE time_of_day
          WHEN 'morning' THEN 1
          WHEN 'afternoon' THEN 2
          WHEN 'evening' THEN 3
          WHEN 'night' THEN 4
        END
    `).all();return e.json(s||[])}catch{return e.json({error:"Failed to fetch orders by time"},500)}});x.get("/api/admin/recent-orders",async e=>{const{DB:t}=e.env;try{const{results:s}=await t.prepare(`
      SELECT 
        o.id,
        o.ordered_at,
        o.total_price,
        o.status,
        g.room_number,
        g.first_name,
        g.last_name,
        s.name_fr as service_name
      FROM orders o
      JOIN guests g ON o.guest_id = g.id
      JOIN services s ON o.service_id = s.id
      ORDER BY o.ordered_at DESC
      LIMIT 20
    `).all();return e.json(s||[])}catch{return e.json({error:"Failed to fetch recent orders"},500)}});x.get("/api/admin/daily-kpis",async e=>{const{DB:t}=e.env;try{const{results:s}=await t.prepare(`
      SELECT * FROM daily_kpis
      ORDER BY date DESC
      LIMIT 30
    `).all();return e.json(s||[])}catch{return e.json({error:"Failed to fetch daily KPIs"},500)}});x.get("/mirror/:room",e=>{const t=e.req.param("room");return e.html(`
    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Hilo Smart Mirror - Chambre ${t}</title>
        <script src="https://cdn.tailwindcss.com"><\/script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <style>
          body { 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            font-family: 'Inter', system-ui, sans-serif;
          }
          .glass {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
          }
          .service-card {
            transition: all 0.3s ease;
            cursor: pointer;
          }
          .service-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          }
        </style>
    </head>
    <body class="min-h-screen p-8">
        <div class="max-w-6xl mx-auto">
            <!-- Header -->
            <div class="glass rounded-3xl p-6 mb-6 text-white">
                <div class="flex items-center justify-between">
                    <div>
                        <h1 class="text-4xl font-bold mb-2">
                            <i class="fas fa-sparkles mr-3"></i>
                            Bienvenue <span id="guest-name"></span>
                        </h1>
                        <p class="text-lg opacity-90">
                            Chambre <span class="font-bold">${t}</span> • 
                            <span id="current-time"></span>
                        </p>
                    </div>
                    <div class="text-right">
                        <p class="text-sm opacity-75">Check-out</p>
                        <p class="text-xl font-bold" id="checkout-date"></p>
                    </div>
                </div>
            </div>

            <!-- Category Filters -->
            <div class="glass rounded-2xl p-4 mb-6">
                <div class="flex gap-3 overflow-x-auto">
                    <button onclick="filterCategory('all')" class="category-btn bg-white text-purple-700 px-6 py-3 rounded-xl font-semibold whitespace-nowrap">
                        <i class="fas fa-th-large mr-2"></i>Tous
                    </button>
                    <button onclick="filterCategory('food')" class="category-btn text-white px-6 py-3 rounded-xl font-semibold whitespace-nowrap hover:bg-white hover:bg-opacity-20">
                        <i class="fas fa-utensils mr-2"></i>Restauration
                    </button>
                    <button onclick="filterCategory('wellness')" class="category-btn text-white px-6 py-3 rounded-xl font-semibold whitespace-nowrap hover:bg-white hover:bg-opacity-20">
                        <i class="fas fa-spa mr-2"></i>Bien-être
                    </button>
                    <button onclick="filterCategory('facilities')" class="category-btn text-white px-6 py-3 rounded-xl font-semibold whitespace-nowrap hover:bg-white hover:bg-opacity-20">
                        <i class="fas fa-concierge-bell mr-2"></i>Services
                    </button>
                    <button onclick="filterCategory('info')" class="category-btn text-white px-6 py-3 rounded-xl font-semibold whitespace-nowrap hover:bg-white hover:bg-opacity-20">
                        <i class="fas fa-info-circle mr-2"></i>Informations
                    </button>
                </div>
            </div>

            <!-- Services Grid -->
            <div id="services-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Services will be loaded here -->
            </div>
        </div>

        <!-- Order Modal -->
        <div id="order-modal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div class="bg-white rounded-3xl p-8 max-w-md w-full">
                <h2 class="text-2xl font-bold mb-4" id="modal-title"></h2>
                <p class="text-gray-600 mb-4" id="modal-description"></p>
                <p class="text-3xl font-bold text-purple-700 mb-6" id="modal-price"></p>
                
                <label class="block mb-4">
                    <span class="text-gray-700 font-semibold">Quantité</span>
                    <input type="number" id="quantity" value="1" min="1" class="mt-1 block w-full rounded-lg border-gray-300 p-3">
                </label>
                
                <label class="block mb-6">
                    <span class="text-gray-700 font-semibold">Instructions spéciales</span>
                    <textarea id="special-requests" rows="3" class="mt-1 block w-full rounded-lg border-gray-300 p-3" placeholder="Allergies, préférences..."></textarea>
                </label>
                
                <div class="flex gap-3">
                    <button onclick="closeModal()" class="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl font-semibold hover:bg-gray-300">
                        Annuler
                    </button>
                    <button onclick="confirmOrder()" class="flex-1 bg-purple-700 text-white py-3 rounded-xl font-semibold hover:bg-purple-800">
                        Commander
                    </button>
                </div>
            </div>
        </div>

        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"><\/script>
        <script>
          let currentGuest = null;
          let currentServices = [];
          let selectedService = null;
          const roomNumber = '${t}';

          // Initialize
          async function init() {
            await loadGuest();
            await loadServices('all');
            updateTime();
            setInterval(updateTime, 1000);
          }

          // Load guest data
          async function loadGuest() {
            try {
              const response = await axios.get(\`/api/guest/\${roomNumber}\`);
              currentGuest = response.data;
              document.getElementById('guest-name').textContent = currentGuest.first_name;
              document.getElementById('checkout-date').textContent = 
                new Date(currentGuest.check_out).toLocaleDateString('fr-FR');
            } catch (error) {
              console.error('Error loading guest:', error);
            }
          }

          // Load services
          async function loadServices(category) {
            try {
              const response = await axios.get(\`/api/services?category=\${category}\`);
              currentServices = response.data;
              renderServices();
            } catch (error) {
              console.error('Error loading services:', error);
            }
          }

          // Render services
          function renderServices() {
            const grid = document.getElementById('services-grid');
            grid.innerHTML = currentServices.map(service => \`
              <div class="service-card glass rounded-2xl p-6 text-white" onclick="openOrder(\${service.id})">
                <div class="text-5xl mb-4">
                  <i class="fas \${service.icon}"></i>
                </div>
                <h3 class="text-xl font-bold mb-2">\${service.name_fr}</h3>
                <p class="text-sm opacity-80 mb-4">\${service.description_fr || ''}</p>
                <div class="flex items-center justify-between">
                  <span class="text-2xl font-bold">\${service.price > 0 ? service.price.toFixed(2) + ' $' : 'Gratuit'}</span>
                  <i class="fas fa-arrow-right text-xl"></i>
                </div>
              </div>
            \`).join('');
          }

          // Filter category
          function filterCategory(category) {
            // Update button styles
            document.querySelectorAll('.category-btn').forEach(btn => {
              btn.classList.remove('bg-white', 'text-purple-700');
              btn.classList.add('text-white');
            });
            event.target.closest('button').classList.add('bg-white', 'text-purple-700');
            event.target.closest('button').classList.remove('text-white');
            
            loadServices(category);
            
            // Log interaction
            if (currentGuest) {
              axios.post('/api/interactions', {
                guest_id: currentGuest.id,
                action_type: 'view',
                service_id: null
              });
            }
          }

          // Open order modal
          function openOrder(serviceId) {
            selectedService = currentServices.find(s => s.id === serviceId);
            if (!selectedService) return;

            document.getElementById('modal-title').textContent = selectedService.name_fr;
            document.getElementById('modal-description').textContent = selectedService.description_fr || '';
            document.getElementById('modal-price').textContent = 
              selectedService.price > 0 ? selectedService.price.toFixed(2) + ' $' : 'Gratuit';
            document.getElementById('order-modal').classList.remove('hidden');
            
            // Log interaction
            if (currentGuest) {
              axios.post('/api/interactions', {
                guest_id: currentGuest.id,
                service_id: serviceId,
                action_type: 'click'
              });
            }
          }

          // Close modal
          function closeModal() {
            document.getElementById('order-modal').classList.add('hidden');
            document.getElementById('quantity').value = 1;
            document.getElementById('special-requests').value = '';
          }

          // Confirm order
          async function confirmOrder() {
            if (!currentGuest || !selectedService) return;

            const quantity = parseInt(document.getElementById('quantity').value);
            const specialRequests = document.getElementById('special-requests').value;

            try {
              await axios.post('/api/orders', {
                guest_id: currentGuest.id,
                service_id: selectedService.id,
                quantity: quantity,
                special_requests: specialRequests
              });

              alert('✅ Commande confirmée! Nous vous servons dans quelques instants.');
              closeModal();
            } catch (error) {
              alert('❌ Erreur lors de la commande. Veuillez réessayer.');
              console.error('Order error:', error);
            }
          }

          // Update time
          function updateTime() {
            const now = new Date();
            document.getElementById('current-time').textContent = 
              now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
          }

          init();
        <\/script>
    </body>
    </html>
  `)});x.get("/admin",e=>e.html(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hilo Smart Mirror - Login Admin</title>
    <link rel="stylesheet" href="/static/admin.css">
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
</head>
<body>
    <div class="login-container">
        <div class="login-card">
            <div style="margin-bottom: 24px;">
                <h2 style="color: #003D7A; margin-bottom: 8px;">Best Western</h2>
                <h1 style="font-size: 24px; margin-bottom: 8px;">Hilo Smart Mirror</h1>
                <p style="color: #666666; font-size: 14px;">Dashboard Administrateur</p>
            </div>

            <div id="error-message" class="error-message hidden"></div>

            <form id="login-form" class="login-form">
                <div class="form-group">
                    <label for="username">Nom d'utilisateur</label>
                    <input type="text" id="username" name="username" class="form-control" required autofocus>
                </div>

                <div class="form-group">
                    <label for="password">Mot de passe</label>
                    <input type="password" id="password" name="password" class="form-control" required>
                </div>

                <div class="form-group" style="flex-direction: row; align-items: center; gap: 8px;">
                    <input type="checkbox" id="remember" name="remember" style="width: auto;">
                    <label for="remember" style="margin: 0; font-weight: normal;">Se souvenir de moi</label>
                </div>

                <button type="submit" class="btn btn-primary" style="width: 100%;">
                    <i class="fas fa-sign-in-alt"></i>
                    Se connecter
                </button>
            </form>

            <div style="margin-top: 24px; text-align: center; font-size: 12px; color: #666666;">
                <p><strong>Pour démo:</strong> admin / admin</p>
            </div>
        </div>
    </div>

    <script>
        // Login logic
        document.getElementById('login-form').addEventListener('submit', async (e) => {
            e.preventDefault();

            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const errorDiv = document.getElementById('error-message');

            // Clear previous errors
            errorDiv.classList.add('hidden');
            errorDiv.textContent = '';

            try {
                // Fetch users from JSON
                const response = await fetch('/static/data/users.json');
                const data = await response.json();

                // Find user
                const user = data.users.find(u => 
                    u.username === username && u.password === password && u.status === 'active'
                );

                if (user) {
                    // Success - Store user in sessionStorage
                    sessionStorage.setItem('currentUser', JSON.stringify(user));
                    
                    // Redirect to dashboard
                    window.location.href = '/admin/dashboard';
                } else {
                    // Failed - Show error
                    errorDiv.textContent = '❌ Identifiants invalides ou compte inactif';
                    errorDiv.classList.remove('hidden');
                }
            } catch (error) {
                console.error('Login error:', error);
                errorDiv.textContent = '❌ Erreur de connexion. Veuillez réessayer.';
                errorDiv.classList.remove('hidden');
            }
        });

        // Check if already logged in
        const currentUser = sessionStorage.getItem('currentUser');
        if (currentUser) {
            window.location.href = '/admin/dashboard';
        }
    <\/script>
</body>
</html>
  `));x.get("/admin/dashboard",e=>e.html(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - Hilo Smart Mirror Admin</title>
    <link rel="stylesheet" href="/static/admin.css">
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"><\/script>
</head>
<body>
    <!-- Header -->
    <header class="dashboard-header">
        <div class="logo-container">
            <div style="display: flex; align-items: center; gap: 16px;">
                <h2 style="color: #003D7A; margin: 0;">Best Western</h2>
                <div class="divider"></div>
                <span class="powered-by">Hilo Smart Mirror Analytics</span>
            </div>
        </div>
        <div class="user-menu">
            <div class="user-info">
                <div class="user-name" id="user-name">Marie Leblanc</div>
                <div class="user-role" id="user-role">Directrice Générale</div>
            </div>
            <button class="btn btn-sm btn-secondary" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i>
                Déconnexion
            </button>
        </div>
    </header>

    <!-- Sidebar -->
    <nav class="sidebar">
        <ul class="sidebar-nav">
            <li>
                <a href="/admin/dashboard" class="active">
                    <i class="fas fa-home"></i>
                    <span>Vue d'ensemble</span>
                </a>
            </li>
            <li>
                <a href="/admin/roi">
                    <i class="fas fa-dollar-sign"></i>
                    <span>ROI & Revenus</span>
                </a>
            </li>
            <li>
                <a href="/admin/analytics">
                    <i class="fas fa-chart-line"></i>
                    <span>Analytics Clients</span>
                </a>
            </li>
            <li>
                <a href="/admin/services">
                    <i class="fas fa-concierge-bell"></i>
                    <span>Services Populaires</span>
                </a>
            </li>
            <li>
                <a href="/admin/satisfaction">
                    <i class="fas fa-star"></i>
                    <span>Satisfaction Client</span>
                </a>
            </li>
            <li>
                <a href="/admin/predictions">
                    <i class="fas fa-brain"></i>
                    <span>Prédictions & ML</span>
                </a>
            </li>
            <li>
                <a href="/admin/mirrors">
                    <i class="fas fa-tablet-alt"></i>
                    <span>Statut Miroirs</span>
                </a>
            </li>
            <li>
                <a href="/admin/users">
                    <i class="fas fa-users"></i>
                    <span>Utilisateurs</span>
                </a>
            </li>
            <li>
                <a href="/admin/settings">
                    <i class="fas fa-cog"></i>
                    <span>Paramètres</span>
                </a>
            </li>
        </ul>
    </nav>

    <!-- Main Content -->
    <main class="main-content">
        <h1>Vue d'ensemble</h1>

        <!-- Filtres de période -->
        <div class="filter-bar">
            <div class="filter-group">
                <label>Période</label>
                <select class="form-control" id="period-filter">
                    <option value="24h">Dernières 24h</option>
                    <option value="7d">7 derniers jours</option>
                    <option value="30d" selected>30 derniers jours</option>
                    <option value="custom">Personnalisé</option>
                </select>
            </div>
        </div>

        <!-- KPI Cards -->
        <div class="kpi-grid">
            <!-- KPI 1: Revenus -->
            <div class="kpi-card">
                <div class="kpi-header">
                    <div class="kpi-icon blue">
                        <i class="fas fa-dollar-sign"></i>
                    </div>
                </div>
                <div class="kpi-value" id="kpi-revenue">52 000 $</div>
                <div class="kpi-label">Revenus Totaux (30j)</div>
                <div class="kpi-trend positive">
                    <i class="fas fa-arrow-up"></i>
                    <span>+12% vs période précédente</span>
                </div>
            </div>

            <!-- KPI 2: Utilisation -->
            <div class="kpi-card">
                <div class="kpi-header">
                    <div class="kpi-icon gold">
                        <i class="fas fa-chart-line"></i>
                    </div>
                </div>
                <div class="kpi-value" id="kpi-utilization">65%</div>
                <div class="kpi-label">Taux d'Utilisation</div>
                <div class="kpi-trend positive">
                    <i class="fas fa-arrow-up"></i>
                    <span>+5% vs période précédente</span>
                </div>
            </div>

            <!-- KPI 3: Commandes -->
            <div class="kpi-card">
                <div class="kpi-header">
                    <div class="kpi-icon green">
                        <i class="fas fa-shopping-cart"></i>
                    </div>
                </div>
                <div class="kpi-value" id="kpi-orders">2 910</div>
                <div class="kpi-label">Interactions Totales</div>
                <div class="kpi-trend positive">
                    <i class="fas fa-arrow-up"></i>
                    <span>+8% vs période précédente</span>
                </div>
            </div>

            <!-- KPI 4: Satisfaction -->
            <div class="kpi-card">
                <div class="kpi-header">
                    <div class="kpi-icon orange">
                        <i class="fas fa-star"></i>
                    </div>
                </div>
                <div class="kpi-value" id="kpi-satisfaction">4.3/5</div>
                <div class="kpi-label">Satisfaction Moyenne</div>
                <div class="kpi-trend positive">
                    <i class="fas fa-arrow-up"></i>
                    <span>+0.2 vs période précédente</span>
                </div>
            </div>
        </div>

        <!-- Statut des Miroirs (NOUVEAU) -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">
                    <i class="fas fa-tablet-alt"></i>
                    Statut des Miroirs (Temps Réel)
                </h2>
                <a href="/admin/mirrors" class="btn btn-sm btn-primary">Voir tous les miroirs →</a>
            </div>
            <div class="card-body">
                <div class="kpi-grid" style="grid-template-columns: repeat(3, 1fr);">
                    <div style="text-align: center; padding: 24px;">
                        <div style="font-size: 48px; color: #28A745; margin-bottom: 8px;">
                            <i class="fas fa-circle"></i>
                        </div>
                        <div style="font-size: 32px; font-weight: bold; color: #003D7A;" id="mirrors-active">97</div>
                        <div style="font-size: 14px; color: #666666;">Actifs (65%)</div>
                    </div>
                    <div style="text-align: center; padding: 24px;">
                        <div style="font-size: 48px; color: #666666; margin-bottom: 8px;">
                            <i class="fas fa-circle"></i>
                        </div>
                        <div style="font-size: 32px; font-weight: bold; color: #003D7A;" id="mirrors-inactive">50</div>
                        <div style="font-size: 14px; color: #666666;">Inactifs (33%)</div>
                    </div>
                    <div style="text-align: center; padding: 24px;">
                        <div style="font-size: 48px; color: #FFA500; margin-bottom: 8px;">
                            <i class="fas fa-circle"></i>
                        </div>
                        <div style="font-size: 32px; font-weight: bold; color: #003D7A;" id="mirrors-maintenance">3</div>
                        <div style="font-size: 14px; color: #666666;">Maintenance (2%)</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Graphique: Revenus 30 jours -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">
                    <i class="fas fa-chart-area"></i>
                    Évolution des Revenus (30 derniers jours)
                </h2>
            </div>
            <div class="card-body">
                <div class="chart-container">
                    <canvas id="revenueChart"></canvas>
                </div>
            </div>
        </div>

        <!-- Graphique: Revenus par Catégorie -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">
                    <i class="fas fa-chart-pie"></i>
                    Répartition des Revenus par Catégorie
                </h2>
            </div>
            <div class="card-body">
                <div class="chart-container">
                    <canvas id="categoryChart"></canvas>
                </div>
            </div>
        </div>
    </main>

    <script src="/static/dashboard.js"><\/script>
</body>
</html>
  `));x.get("/",e=>e.html(`
    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Hilo Smart Mirror - Best Western</title>
        <link rel="stylesheet" href="/static/admin.css">
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <style>
            body {
                font-family: Arial, Helvetica, sans-serif;
                background: linear-gradient(135deg, #003D7A 0%, #0078D4 100%);
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 24px;
                margin: 0;
            }
            .home-container {
                max-width: 1200px;
                width: 100%;
                background: white;
                border-radius: 12px;
                box-shadow: 0 8px 32px rgba(0, 61, 122, 0.2);
                overflow: hidden;
            }
            .home-header {
                background: #003D7A;
                padding: 48px 32px;
                text-align: center;
                color: white;
            }
            .home-header h1 {
                font-size: 48px;
                font-weight: bold;
                margin: 0 0 16px 0;
                color: white;
            }
            .home-header .subtitle {
                font-size: 20px;
                color: #FFB81C;
                font-weight: 600;
            }
            .home-header .description {
                font-size: 16px;
                color: rgba(255, 255, 255, 0.9);
                margin-top: 12px;
            }
            .home-body {
                padding: 48px 32px;
            }
            .demo-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                gap: 24px;
                margin-bottom: 48px;
            }
            .demo-card {
                background: white;
                border: 2px solid #E0E0E0;
                border-radius: 8px;
                padding: 32px;
                text-align: center;
                transition: all 0.3s ease;
                text-decoration: none;
                color: inherit;
            }
            .demo-card:hover {
                border-color: #003D7A;
                box-shadow: 0 4px 16px rgba(0, 61, 122, 0.15);
                transform: translateY(-4px);
            }
            .demo-card .icon {
                font-size: 48px;
                margin-bottom: 16px;
            }
            .demo-card.client .icon {
                color: #0078D4;
            }
            .demo-card.admin .icon {
                color: #FFB81C;
            }
            .demo-card h2 {
                font-size: 24px;
                font-weight: bold;
                color: #003D7A;
                margin: 0 0 12px 0;
            }
            .demo-card p {
                font-size: 14px;
                color: #666666;
                margin: 0 0 24px 0;
                line-height: 1.6;
            }
            .demo-card .btn {
                display: inline-block;
                background: #003D7A;
                color: white;
                padding: 12px 24px;
                border-radius: 4px;
                font-weight: 600;
                font-size: 14px;
                text-decoration: none;
                transition: background 0.3s ease;
            }
            .demo-card .btn:hover {
                background: #0078D4;
            }
            .demo-card.admin .btn {
                background: #FFB81C;
                color: #003D7A;
            }
            .demo-card.admin .btn:hover {
                background: #FFA000;
            }
            .rooms-section {
                background: #F5F5F5;
                border-radius: 8px;
                padding: 32px;
            }
            .rooms-section h3 {
                font-size: 20px;
                font-weight: bold;
                color: #003D7A;
                margin: 0 0 24px 0;
                text-align: center;
            }
            .rooms-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
                gap: 16px;
            }
            .room-card {
                background: white;
                border: 1px solid #E0E0E0;
                border-radius: 8px;
                padding: 20px;
                text-align: center;
                text-decoration: none;
                color: inherit;
                transition: all 0.3s ease;
            }
            .room-card:hover {
                border-color: #003D7A;
                box-shadow: 0 2px 8px rgba(0, 61, 122, 0.1);
            }
            .room-card .icon {
                font-size: 32px;
                color: #003D7A;
                margin-bottom: 8px;
            }
            .room-card .room-number {
                font-size: 16px;
                font-weight: bold;
                color: #003D7A;
                margin: 4px 0;
            }
            .room-card .guest-name {
                font-size: 12px;
                color: #666666;
            }
            .home-footer {
                text-align: center;
                padding: 24px;
                color: #666666;
                font-size: 14px;
                border-top: 1px solid #E0E0E0;
            }
        </style>
    </head>
    <body>
        <div class="home-container">
            <!-- Header -->
            <div class="home-header">
                <h1>Best Western</h1>
                <div class="subtitle">Hilo Smart Mirror Analytics</div>
                <div class="description">Solution intelligente pour hôtels de luxe</div>
            </div>

            <!-- Body -->
            <div class="home-body">
                <!-- Demo Cards -->
                <div class="demo-grid">
                    <a href="/mirror/301" class="demo-card client">
                        <div class="icon">
                            <i class="fas fa-user-circle"></i>
                        </div>
                        <h2>Interface Client</h2>
                        <p>Expérience immersive pour vos clients depuis leur chambre d'hôtel</p>
                        <span class="btn">
                            Voir la démo <i class="fas fa-arrow-right"></i>
                        </span>
                    </a>

                    <a href="/admin" class="demo-card admin">
                        <div class="icon">
                            <i class="fas fa-chart-line"></i>
                        </div>
                        <h2>Dashboard Administrateur</h2>
                        <p>Analytics, KPIs et insights en temps réel pour optimiser vos revenus</p>
                        <span class="btn">
                            Accéder au dashboard <i class="fas fa-arrow-right"></i>
                        </span>
                    </a>
                </div>

                <!-- Chambres de démonstration -->
                <div class="rooms-section">
                    <h3>
                        <i class="fas fa-bed"></i>
                        Chambres de démonstration
                    </h3>
                    <div class="rooms-grid">
                        <a href="/mirror/301" class="room-card">
                            <div class="icon"><i class="fas fa-door-open"></i></div>
                            <div class="room-number">Chambre 301</div>
                            <div class="guest-name">Sophie Martin</div>
                        </a>
                        <a href="/mirror/302" class="room-card">
                            <div class="icon"><i class="fas fa-door-open"></i></div>
                            <div class="room-number">Chambre 302</div>
                            <div class="guest-name">John Smith</div>
                        </a>
                        <a href="/mirror/405" class="room-card">
                            <div class="icon"><i class="fas fa-door-open"></i></div>
                            <div class="room-number">Chambre 405</div>
                            <div class="guest-name">David Johnson</div>
                        </a>
                        <a href="/mirror/501" class="room-card">
                            <div class="icon"><i class="fas fa-door-open"></i></div>
                            <div class="room-number">Chambre 501</div>
                            <div class="guest-name">Michael Brown</div>
                        </a>
                    </div>
                </div>
            </div>

            <!-- Footer -->
            <div class="home-footer">
                <i class="fas fa-info-circle"></i>
                Mockup fonctionnel avec données fictives • Hilo Smart Mirror © 2026
            </div>
        </div>
    </body>
    </html>
  `));x.get("/admin/roi",e=>e.html(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ROI & Revenus - Hilo Smart Mirror Admin</title>
    <link rel="stylesheet" href="/static/admin.css">
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"><\/script>
</head>
<body>
    <!-- Header -->
    <header class="dashboard-header">
        <div class="logo-container">
            <div style="display: flex; align-items: center; gap: 16px;">
                <h2 style="color: #003D7A; margin: 0;">Best Western</h2>
                <div class="divider"></div>
                <span class="powered-by">Hilo Smart Mirror Analytics</span>
            </div>
        </div>
        <div class="user-menu">
            <div class="user-info">
                <div class="user-name" id="user-name">Marie Leblanc</div>
                <div class="user-role" id="user-role">Directrice Générale</div>
            </div>
            <button class="btn btn-sm btn-secondary" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i>
                Déconnexion
            </button>
        </div>
    </header>

    <!-- Sidebar -->
    <nav class="sidebar">
        <ul class="sidebar-nav">
            <li>
                <a href="/admin/dashboard">
                    <i class="fas fa-home"></i>
                    <span>Vue d'ensemble</span>
                </a>
            </li>
            <li>
                <a href="/admin/roi" class="active">
                    <i class="fas fa-dollar-sign"></i>
                    <span>ROI & Revenus</span>
                </a>
            </li>
            <li>
                <a href="/admin/analytics">
                    <i class="fas fa-chart-line"></i>
                    <span>Analytics Clients</span>
                </a>
            </li>
            <li>
                <a href="/admin/services">
                    <i class="fas fa-concierge-bell"></i>
                    <span>Services Populaires</span>
                </a>
            </li>
            <li>
                <a href="/admin/satisfaction">
                    <i class="fas fa-star"></i>
                    <span>Satisfaction Client</span>
                </a>
            </li>
            <li>
                <a href="/admin/predictions">
                    <i class="fas fa-brain"></i>
                    <span>Prédictions & ML</span>
                </a>
            </li>
            <li>
                <a href="/admin/mirrors">
                    <i class="fas fa-tablet-alt"></i>
                    <span>Statut Miroirs</span>
                </a>
            </li>
            <li>
                <a href="/admin/users">
                    <i class="fas fa-users"></i>
                    <span>Utilisateurs</span>
                </a>
            </li>
            <li>
                <a href="/admin/settings">
                    <i class="fas fa-cog"></i>
                    <span>Paramètres</span>
                </a>
            </li>
        </ul>
    </nav>

    <!-- Main Content -->
    <main class="main-content">
        <h1>ROI & Revenus</h1>

        <!-- Filtres de période -->
        <div class="filter-bar">
            <div class="filter-group">
                <label>Période</label>
                <select class="form-control" id="period-filter-roi">
                    <option value="24h">Dernières 24h</option>
                    <option value="7d">7 derniers jours</option>
                    <option value="30d" selected>30 derniers jours</option>
                    <option value="custom">Personnalisé</option>
                </select>
            </div>
        </div>

        <!-- Carte: Comparaison Avant/Après -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">
                    <i class="fas fa-balance-scale"></i>
                    Comparaison Avant/Après Hilo Smart Mirror
                </h2>
            </div>
            <div class="card-body">
                <div class="kpi-grid" style="grid-template-columns: repeat(3, 1fr);">
                    <div style="text-align: center; padding: 24px; background: #F5F5F5; border-radius: 8px;">
                        <div style="font-size: 14px; color: #666666; margin-bottom: 8px;">AVANT (sans miroir)</div>
                        <div style="font-size: 36px; font-weight: bold; color: #DC3545;" id="revenue-before">38 000 $</div>
                        <div style="font-size: 12px; color: #666666;">Revenus période</div>
                    </div>
                    <div style="text-align: center; padding: 24px;">
                        <div style="font-size: 14px; color: #666666; margin-bottom: 8px;">DIFFÉRENCE</div>
                        <div style="font-size: 48px; font-weight: bold; color: #28A745;" id="revenue-diff">
                            +14 000 $
                        </div>
                        <div style="font-size: 16px; color: #28A745; font-weight: 600;" id="revenue-percent">
                            <i class="fas fa-arrow-up"></i> +36.8%
                        </div>
                    </div>
                    <div style="text-align: center; padding: 24px; background: #E8F5E9; border-radius: 8px;">
                        <div style="font-size: 14px; color: #666666; margin-bottom: 8px;">APRÈS (avec miroir)</div>
                        <div style="font-size: 36px; font-weight: bold; color: #28A745;" id="revenue-after">52 000 $</div>
                        <div style="font-size: 12px; color: #666666;">Revenus période</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Carte: ROI Gauge -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">
                    <i class="fas fa-tachometer-alt"></i>
                    Retour sur Investissement (ROI)
                </h2>
            </div>
            <div class="card-body">
                <div style="text-align: center; padding: 32px;">
                    <div style="font-size: 72px; font-weight: bold; color: #28A745; margin-bottom: 16px;" id="roi-value">
                        36.8%
                    </div>
                    <div style="font-size: 18px; color: #666666; margin-bottom: 24px;">
                        Augmentation des revenus avec Hilo Smart Mirror
                    </div>
                    <div class="kpi-grid" style="grid-template-columns: repeat(3, 1fr); max-width: 800px; margin: 0 auto;">
                        <div>
                            <div style="font-size: 24px; font-weight: bold; color: #003D7A;">150</div>
                            <div style="font-size: 14px; color: #666666;">Miroirs déployés</div>
                        </div>
                        <div>
                            <div style="font-size: 24px; font-weight: bold; color: #003D7A;" id="total-interactions">2 910</div>
                            <div style="font-size: 14px; color: #666666;">Interactions totales</div>
                        </div>
                        <div>
                            <div style="font-size: 24px; font-weight: bold; color: #003D7A;" id="revenue-per-room">18 $</div>
                            <div style="font-size: 14px; color: #666666;">Revenu/chambre/jour</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Graphique: Revenus par Catégorie (Bar) -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">
                    <i class="fas fa-chart-bar"></i>
                    Revenus par Catégorie de Service
                </h2>
            </div>
            <div class="card-body">
                <div class="chart-container">
                    <canvas id="revenueByCategoryBarChart"></canvas>
                </div>
            </div>
        </div>

        <!-- Graphique: Évolution des Revenus (Area) -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">
                    <i class="fas fa-chart-area"></i>
                    Évolution des Revenus (30 derniers jours)
                </h2>
            </div>
            <div class="card-body">
                <div class="chart-container">
                    <canvas id="revenueEvolutionChart"></canvas>
                </div>
            </div>
        </div>
    </main>

    <script>
    // Auth check
    function checkAuth() {
        const currentUser = sessionStorage.getItem('currentUser');
        if (!currentUser) {
            window.location.href = '/login.html';
            return null;
        }
        return JSON.parse(currentUser);
    }

    function logout() {
        sessionStorage.removeItem('currentUser');
        window.location.href = '/login.html';
    }

    // Load user info
    function loadUserInfo() {
        const user = checkAuth();
        if (user) {
            document.getElementById('user-name').textContent = user.full_name;
            document.getElementById('user-role').textContent = user.position;
        }
    }

    // Chart colors
    const chartColors = {
        primary: '#003D7A',
        secondary: '#0078D4',
        accent: '#FFB81C',
        success: '#28A745',
        warning: '#FFA500',
        danger: '#DC3545',
        neutral: '#E0E0E0'
    };

    // Global Chart.js defaults
    Chart.defaults.font.family = 'Arial, Helvetica, sans-serif';
    Chart.defaults.font.size = 14;
    Chart.defaults.color = '#333333';

    let currentCharts = {
        categoryBar: null,
        evolution: null
    };

    let currentPeriod = '30d';

    // Load analytics data
    async function loadROIData(period = '30d') {
        try {
            const fileMap = {
                '24h': 'analytics-24h.json',
                '7d': 'analytics-7d.json',
                '30d': 'analytics-30d.json',
                'custom': 'analytics-30d.json'
            };
            
            const filename = fileMap[period] || 'analytics-30d.json';
            const response = await fetch(\`/static/data/\${filename}\`);
            const data = await response.json();
            
            // Update KPIs
            const totalRevenue = data.overview.total_revenue;
            const revenueBefore = Math.round(totalRevenue * 0.73); // 38000 for 52000
            const revenueDiff = totalRevenue - revenueBefore;
            const percentIncrease = ((revenueDiff / revenueBefore) * 100).toFixed(1);
            
            document.getElementById('revenue-before').textContent = revenueBefore.toLocaleString('fr-CA') + ' $';
            document.getElementById('revenue-after').textContent = totalRevenue.toLocaleString('fr-CA') + ' $';
            document.getElementById('revenue-diff').textContent = '+' + revenueDiff.toLocaleString('fr-CA') + ' $';
            document.getElementById('revenue-percent').innerHTML = \`<i class="fas fa-arrow-up"></i> +\${percentIncrease}%\`;
            document.getElementById('roi-value').textContent = percentIncrease + '%';
            document.getElementById('total-interactions').textContent = data.overview.total_interactions.toLocaleString('fr-CA');
            
            // Calculate revenue per room per day
            const days = period === '24h' ? 1 : (period === '7d' ? 7 : 30);
            const revenuePerRoomPerDay = Math.round(totalRevenue / 150 / days);
            document.getElementById('revenue-per-room').textContent = revenuePerRoomPerDay + ' $';
            
            // Destroy old charts
            if (currentCharts.categoryBar) currentCharts.categoryBar.destroy();
            if (currentCharts.evolution) currentCharts.evolution.destroy();
            
            // Create charts
            currentCharts.categoryBar = createCategoryBarChart(data.revenue_by_category);
            currentCharts.evolution = createEvolutionChart(data.revenue_evolution);
            
        } catch (error) {
            console.error('Error loading ROI data:', error);
        }
    }

    // Create Revenue by Category Bar Chart
    function createCategoryBarChart(categoryData) {
        const ctx = document.getElementById('revenueByCategoryBarChart');
        
        return new Chart(ctx, {
            type: 'bar',
            data: {
                labels: categoryData.map(c => c.category),
                datasets: [{
                    label: 'Revenus (CAD)',
                    data: categoryData.map(c => c.revenue),
                    backgroundColor: [
                        chartColors.primary,
                        chartColors.secondary,
                        chartColors.accent,
                        chartColors.success,
                        chartColors.warning,
                        chartColors.neutral
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        callbacks: {
                            label: function(context) {
                                const value = context.parsed.y;
                                const percentage = categoryData[context.dataIndex].percentage;
                                const orders = categoryData[context.dataIndex].orders;
                                return [
                                    \`Revenus: \${value.toLocaleString('fr-CA')} $\`,
                                    \`Part: \${percentage}%\`,
                                    \`Commandes: \${orders}\`
                                ];
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value.toLocaleString('fr-CA') + ' $';
                            }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Create Revenue Evolution Area Chart
    function createEvolutionChart(revenueData) {
        const ctx = document.getElementById('revenueEvolutionChart');
        
        return new Chart(ctx, {
            type: 'line',
            data: {
                labels: revenueData.map(d => \`Jour \${d.day}\`),
                datasets: [{
                    label: 'Revenus (CAD)',
                    data: revenueData.map(d => d.revenue),
                    borderColor: chartColors.primary,
                    backgroundColor: 'rgba(0, 61, 122, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 3,
                    pointHoverRadius: 6,
                    pointBackgroundColor: chartColors.primary,
                    pointBorderColor: '#FFFFFF',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'bottom'
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        callbacks: {
                            label: function(context) {
                                return 'Revenus: ' + context.parsed.y.toLocaleString('fr-CA') + ' $';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value.toLocaleString('fr-CA') + ' $';
                            }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Setup period filter
    function setupPeriodFilter() {
        const periodFilter = document.getElementById('period-filter-roi');
        
        periodFilter.addEventListener('change', async (e) => {
            currentPeriod = e.target.value;
            await loadROIData(currentPeriod);
        });
    }

    // Init
    document.addEventListener('DOMContentLoaded', () => {
        loadUserInfo();
        setupPeriodFilter();
        loadROIData(currentPeriod);
    });
    <\/script>
</body>
</html>
  `));x.get("/admin/analytics",e=>e.html(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Analytics Clients - Hilo Smart Mirror Admin</title>
    <link rel="stylesheet" href="/static/admin.css">
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"><\/script>
    <style>
        .heatmap-container {
            overflow-x: auto;
            padding: 16px;
        }
        .heatmap-grid {
            display: grid;
            grid-template-columns: 60px repeat(24, 40px);
            gap: 2px;
            font-size: 12px;
        }
        .heatmap-cell {
            width: 40px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 4px;
            font-weight: 600;
        }
        .heatmap-label {
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            color: #003D7A;
        }
        .table-container {
            overflow-x: auto;
        }
        table {
            width: 100%;
            border-collapse: collapse;
        }
        table thead {
            background: #003D7A;
            color: white;
        }
        table th {
            padding: 12px;
            text-align: left;
            font-weight: 600;
        }
        table td {
            padding: 12px;
            border-bottom: 1px solid #E0E0E0;
        }
        table tbody tr:hover {
            background: #F5F5F5;
        }
    </style>
</head>
<body>
    <!-- Header -->
    <header class="dashboard-header">
        <div class="logo-container">
            <div style="display: flex; align-items: center; gap: 16px;">
                <h2 style="color: #003D7A; margin: 0;">Best Western</h2>
                <div class="divider"></div>
                <span class="powered-by">Hilo Smart Mirror Analytics</span>
            </div>
        </div>
        <div class="user-menu">
            <div class="user-info">
                <div class="user-name" id="user-name">Marie Leblanc</div>
                <div class="user-role" id="user-role">Directrice Générale</div>
            </div>
            <button class="btn btn-sm btn-secondary" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i>
                Déconnexion
            </button>
        </div>
    </header>

    <!-- Sidebar -->
    <nav class="sidebar">
        <ul class="sidebar-nav">
            <li>
                <a href="/admin/dashboard">
                    <i class="fas fa-home"></i>
                    <span>Vue d'ensemble</span>
                </a>
            </li>
            <li>
                <a href="/admin/roi">
                    <i class="fas fa-dollar-sign"></i>
                    <span>ROI & Revenus</span>
                </a>
            </li>
            <li>
                <a href="/admin/analytics" class="active">
                    <i class="fas fa-chart-line"></i>
                    <span>Analytics Clients</span>
                </a>
            </li>
            <li>
                <a href="/admin/services">
                    <i class="fas fa-concierge-bell"></i>
                    <span>Services Populaires</span>
                </a>
            </li>
            <li>
                <a href="/admin/satisfaction">
                    <i class="fas fa-star"></i>
                    <span>Satisfaction Client</span>
                </a>
            </li>
            <li>
                <a href="/admin/predictions">
                    <i class="fas fa-brain"></i>
                    <span>Prédictions & ML</span>
                </a>
            </li>
            <li>
                <a href="/admin/mirrors">
                    <i class="fas fa-tablet-alt"></i>
                    <span>Statut Miroirs</span>
                </a>
            </li>
            <li>
                <a href="/admin/users">
                    <i class="fas fa-users"></i>
                    <span>Utilisateurs</span>
                </a>
            </li>
            <li>
                <a href="/admin/settings">
                    <i class="fas fa-cog"></i>
                    <span>Paramètres</span>
                </a>
            </li>
        </ul>
    </nav>

    <!-- Main Content -->
    <main class="main-content">
        <h1>Analytics Clients</h1>

        <!-- Graphique: Répartition des Personas (Pie) -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">
                    <i class="fas fa-user-friends"></i>
                    Répartition des 5 Personas
                </h2>
            </div>
            <div class="card-body">
                <div class="chart-container" style="max-height: 400px;">
                    <canvas id="personasChart"></canvas>
                </div>
            </div>
        </div>

        <!-- Heatmap: Utilisation par Heure/Jour -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">
                    <i class="fas fa-th"></i>
                    Heatmap: Utilisation par Heure/Jour
                </h2>
            </div>
            <div class="card-body">
                <div class="heatmap-container" id="heatmap-container"></div>
            </div>
        </div>

        <!-- Table: Top 10 Clients -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">
                    <i class="fas fa-trophy"></i>
                    Top 10 Clients (Revenus)
                </h2>
            </div>
            <div class="card-body">
                <div class="table-container">
                    <table id="top-clients-table">
                        <thead>
                            <tr>
                                <th>Rang</th>
                                <th>Chambre</th>
                                <th>Persona</th>
                                <th>Interactions</th>
                                <th>Revenus</th>
                                <th>Durée Séjour</th>
                            </tr>
                        </thead>
                        <tbody id="top-clients-tbody">
                            <!-- Populated by JS -->
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </main>

    <script>
    // Auth check
    function checkAuth() {
        const currentUser = sessionStorage.getItem('currentUser');
        if (!currentUser) {
            window.location.href = '/login.html';
            return null;
        }
        return JSON.parse(currentUser);
    }

    function logout() {
        sessionStorage.removeItem('currentUser');
        window.location.href = '/login.html';
    }

    // Load user info
    function loadUserInfo() {
        const user = checkAuth();
        if (user) {
            document.getElementById('user-name').textContent = user.full_name;
            document.getElementById('user-role').textContent = user.position;
        }
    }

    // Chart colors
    const chartColors = {
        primary: '#003D7A',
        secondary: '#0078D4',
        accent: '#FFB81C',
        success: '#28A745',
        warning: '#FFA500',
        danger: '#DC3545',
        neutral: '#E0E0E0'
    };

    // Global Chart.js defaults
    Chart.defaults.font.family = 'Arial, Helvetica, sans-serif';
    Chart.defaults.font.size = 14;
    Chart.defaults.color = '#333333';

    // Load analytics data
    async function loadAnalyticsClientsData() {
        try {
            // Load personas from analytics-30d.json
            const response1 = await fetch('/static/data/analytics-30d.json');
            const data1 = await response1.json();
            
            // Load heatmap and top clients
            const response2 = await fetch('/static/data/analytics-clients.json');
            const data2 = await response2.json();
            
            // Create visualizations
            createPersonasChart(data1.personas);
            createHeatmap(data2.heatmap);
            populateTopClientsTable(data2.top_clients);
            
        } catch (error) {
            console.error('Error loading analytics clients data:', error);
        }
    }

    // Create Personas Pie Chart
    function createPersonasChart(personasData) {
        const ctx = document.getElementById('personasChart');
        
        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: personasData.map(p => p.name),
                datasets: [{
                    data: personasData.map(p => p.percentage),
                    backgroundColor: personasData.map(p => p.color),
                    borderWidth: 2,
                    borderColor: '#FFFFFF'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'right',
                        labels: {
                            padding: 15,
                            font: { size: 14 },
                            generateLabels: function(chart) {
                                const data = chart.data;
                                return data.labels.map((label, i) => {
                                    const percentage = data.datasets[0].data[i];
                                    const count = personasData[i].count;
                                    return {
                                        text: \`\${label}: \${percentage}% (\${count} clients/jour)\`,
                                        fillStyle: data.datasets[0].backgroundColor[i],
                                        hidden: false,
                                        index: i
                                    };
                                });
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        callbacks: {
                            label: function(context) {
                                const label = context.label;
                                const percentage = context.parsed;
                                const persona = personasData[context.dataIndex];
                                return [
                                    \`\${label}: \${percentage}%\`,
                                    \`Clients: \${persona.count}/jour\`,
                                    \`Revenu moyen: \${persona.avg_revenue} $/séjour\`,
                                    \`Satisfaction: \${persona.satisfaction}/5\`
                                ];
                            }
                        }
                    }
                }
            }
        });
    }

    // Create Heatmap
    function createHeatmap(heatmapData) {
        const container = document.getElementById('heatmap-container');
        
        let html = '<div class="heatmap-grid">';
        
        // Header row (empty corner + hours)
        html += '<div class="heatmap-label"></div>';
        for (let hour = 0; hour < 24; hour++) {
            html += \`<div class="heatmap-label">\${hour}h</div>\`;
        }
        
        // Data rows
        heatmapData.days.forEach((day, dayIdx) => {
            html += \`<div class="heatmap-label">\${day}</div>\`;
            
            heatmapData.data[dayIdx].forEach(value => {
                const intensity = Math.min(value / 65, 1); // Normalize to 0-1
                const bgColor = getHeatmapColor(intensity);
                const textColor = intensity > 0.5 ? '#FFFFFF' : '#003D7A';
                
                html += \`<div class="heatmap-cell" style="background-color: \${bgColor}; color: \${textColor};">\${value}</div>\`;
            });
        });
        
        html += '</div>';
        container.innerHTML = html;
    }

    // Get heatmap color based on intensity
    function getHeatmapColor(intensity) {
        // Blue gradient: light blue → dark blue
        const r = Math.round(0 + (173 - 0) * (1 - intensity));
        const g = Math.round(61 + (216 - 61) * (1 - intensity));
        const b = Math.round(122 + (230 - 122) * (1 - intensity));
        return \`rgb(\${r}, \${g}, \${b})\`;
    }

    // Populate Top Clients Table
    function populateTopClientsTable(topClients) {
        const tbody = document.getElementById('top-clients-tbody');
        
        let html = '';
        topClients.forEach((client, idx) => {
            html += \`
                <tr>
                    <td><strong>#\${idx + 1}</strong></td>
                    <td><strong>\${client.room}</strong></td>
                    <td>\${client.persona}</td>
                    <td>\${client.interactions}</td>
                    <td><strong>\${client.revenue} $</strong></td>
                    <td>\${client.stay_days} jours</td>
                </tr>
            \`;
        });
        
        tbody.innerHTML = html;
    }

    // Init
    document.addEventListener('DOMContentLoaded', () => {
        loadUserInfo();
        loadAnalyticsClientsData();
    });
    <\/script>
</body>
</html>
  `));x.get("/admin/services",e=>e.html(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Services Populaires - Hilo Smart Mirror Admin</title>
    <link rel="stylesheet" href="/static/admin.css">
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
</head>
<body>
    <header class="dashboard-header">
        <div class="logo-container">
            <div style="display: flex; align-items: center; gap: 16px;">
                <h2 style="color: #003D7A; margin: 0;">Best Western</h2>
                <div class="divider"></div>
                <span class="powered-by">Hilo Smart Mirror Analytics</span>
            </div>
        </div>
        <div class="user-menu">
            <div class="user-info">
                <div class="user-name" id="user-name">Marie Leblanc</div>
                <div class="user-role" id="user-role">Directrice Générale</div>
            </div>
            <button class="btn btn-sm btn-secondary" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i>
                Déconnexion
            </button>
        </div>
    </header>
    <nav class="sidebar">
        <ul class="sidebar-nav">
            <li><a href="/admin/dashboard"><i class="fas fa-home"></i><span>Vue d'ensemble</span></a></li>
            <li><a href="/admin/roi"><i class="fas fa-dollar-sign"></i><span>ROI & Revenus</span></a></li>
            <li><a href="/admin/analytics"><i class="fas fa-chart-line"></i><span>Analytics Clients</span></a></li>
            <li><a href="/admin/services" class="active"><i class="fas fa-concierge-bell"></i><span>Services Populaires</span></a></li>
            <li><a href="/admin/satisfaction"><i class="fas fa-star"></i><span>Satisfaction Client</span></a></li>
            <li><a href="/admin/predictions"><i class="fas fa-brain"></i><span>Prédictions & ML</span></a></li>
            <li><a href="/admin/mirrors"><i class="fas fa-tablet-alt"></i><span>Statut Miroirs</span></a></li>
            <li><a href="/admin/users"><i class="fas fa-users"></i><span>Utilisateurs</span></a></li>
            <li><a href="/admin/settings"><i class="fas fa-cog"></i><span>Paramètres</span></a></li>
        </ul>
    </nav>
    <main class="main-content">
        <h1>Services Populaires</h1>

        <!-- Filtres de période -->
        <div class="filter-bar">
            <div class="filter-group">
                <label>Période</label>
                <select class="form-control" id="period-filter-services">
                    <option value="24h">Dernières 24h</option>
                    <option value="7d">7 derniers jours</option>
                    <option value="30d" selected>30 derniers jours</option>
                    <option value="custom">Personnalisé</option>
                </select>
            </div>
        </div>

        <!-- KPI Cards Summary -->
        <div class="kpi-grid" style="grid-template-columns: repeat(4, 1fr); margin-bottom: 24px;">
            <div class="kpi-card">
                <div class="kpi-icon" style="background: rgba(0, 61, 122, 0.1);">
                    <i class="fas fa-concierge-bell" style="color: #003D7A;"></i>
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Total Commandes</div>
                    <div class="kpi-value" id="total-orders">1,265</div>
                </div>
            </div>
            <div class="kpi-card">
                <div class="kpi-icon" style="background: rgba(40, 167, 69, 0.1);">
                    <i class="fas fa-dollar-sign" style="color: #28A745;"></i>
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Revenus Totaux</div>
                    <div class="kpi-value" id="total-revenue">31,972 $</div>
                </div>
            </div>
            <div class="kpi-card">
                <div class="kpi-icon" style="background: rgba(255, 184, 28, 0.1);">
                    <i class="fas fa-utensils" style="color: #FFB81C;"></i>
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Top Catégorie</div>
                    <div class="kpi-value" style="font-size: 20px;">Food & Beverage</div>
                </div>
            </div>
            <div class="kpi-card">
                <div class="kpi-icon" style="background: rgba(0, 120, 212, 0.1);">
                    <i class="fas fa-chart-line" style="color: #0078D4;"></i>
                </div>
                <div class="kpi-content">
                    <div class="kpi-label">Panier Moyen</div>
                    <div class="kpi-value" id="avg-basket">25.3 $</div>
                </div>
            </div>
        </div>

        <!-- Graphique: Top 10 par Commandes -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">
                    <i class="fas fa-shopping-cart"></i>
                    Top 10 Services par Nombre de Commandes
                </h2>
            </div>
            <div class="card-body">
                <div class="chart-container" style="height: 500px;">
                    <canvas id="ordersChart"></canvas>
                </div>
            </div>
        </div>

        <!-- Graphique: Top 10 par Revenus -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">
                    <i class="fas fa-dollar-sign"></i>
                    Top 10 Services par Revenus Générés
                </h2>
            </div>
            <div class="card-body">
                <div class="chart-container" style="height: 500px;">
                    <canvas id="revenueChart"></canvas>
                </div>
            </div>
        </div>

        <!-- Table détaillée -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">
                    <i class="fas fa-table"></i>
                    Tableau Détaillé des Services
                </h2>
            </div>
            <div class="card-body">
                <div style="overflow-x: auto;">
                    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                        <thead style="background: #003D7A; color: white;">
                            <tr>
                                <th style="padding: 12px; text-align: left;">Rang</th>
                                <th style="padding: 12px; text-align: left;">Service</th>
                                <th style="padding: 12px; text-align: left;">Catégorie</th>
                                <th style="padding: 12px; text-align: right;">Commandes</th>
                                <th style="padding: 12px; text-align: right;">Revenus</th>
                                <th style="padding: 12px; text-align: right;">Prix Moyen</th>
                            </tr>
                        </thead>
                        <tbody id="services-table-body" style="background: white;">
                            <tr>
                                <td colspan="6" style="text-align: center; padding: 24px; color: #666;">Chargement...</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </main>
    
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"><\/script>
    <script>
    function logout() {
        sessionStorage.removeItem('currentUser');
        window.location.href = '/login.html';
    }
    
    function loadUserInfo() {
        const currentUser = sessionStorage.getItem('currentUser');
        if (!currentUser) {
            window.location.href = '/login.html';
            return;
        }
        const user = JSON.parse(currentUser);
        document.getElementById('user-name').textContent = user.full_name;
        document.getElementById('user-role').textContent = user.position;
    }

    // Chart colors
    const chartColors = {
        primary: '#003D7A',
        secondary: '#0078D4',
        accent: '#FFB81C',
        success: '#28A745',
        warning: '#FFA500',
        danger: '#DC3545'
    };

    let currentCharts = {
        orders: null,
        revenue: null
    };

    let currentPeriod = '30d';

    // Load services data
    async function loadServicesData(period = '30d') {
        try {
            const fileMap = {
                '24h': 'services-24h.json',
                '7d': 'services-7d.json',
                '30d': 'services-30d.json',
                'custom': 'services-30d.json'
            };
            
            const filename = fileMap[period] || 'services-30d.json';
            const response = await fetch(\`/static/data/\${filename}\`);
            const data = await response.json();
            
            // Destroy old charts
            if (currentCharts.orders) currentCharts.orders.destroy();
            if (currentCharts.revenue) currentCharts.revenue.destroy();
            
            // Create new charts
            currentCharts.orders = createOrdersChart(data.top_services);
            currentCharts.revenue = createRevenueChart(data.top_services);
            populateServicesTable(data.top_services);
            updateKPIs(data.top_services);
            
        } catch (error) {
            console.error('Error loading services data:', error);
        }
    }

    function updateKPIs(services) {
        const totalOrders = services.reduce((sum, s) => sum + s.orders, 0);
        const totalRevenue = services.reduce((sum, s) => sum + s.revenue, 0);
        const avgBasket = totalRevenue / totalOrders;
        
        document.getElementById('total-orders').textContent = totalOrders.toLocaleString('fr-CA');
        document.getElementById('total-revenue').textContent = totalRevenue.toLocaleString('fr-CA') + ' $';
        document.getElementById('avg-basket').textContent = avgBasket.toFixed(1) + ' $';
    }

    // Chart 1: Top 10 by Orders
    function createOrdersChart(services) {
        const ctx = document.getElementById('ordersChart');
        
        const categoryColors = {
            'Food & Beverage': chartColors.primary,
            'Business Services': chartColors.accent,
            'Fitness & Wellness': chartColors.success,
            'Hotel Services': chartColors.secondary,
            'Retail': chartColors.warning
        };
        
        return new Chart(ctx, {
            type: 'bar',
            data: {
                labels: services.map(s => s.name),
                datasets: [{
                    label: 'Nombre de Commandes',
                    data: services.map(s => s.orders),
                    backgroundColor: services.map(s => categoryColors[s.category]),
                    borderWidth: 0
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        callbacks: {
                            label: function(context) {
                                const service = services[context.dataIndex];
                                return [
                                    \`Commandes: \${service.orders}\`,
                                    \`Catégorie: \${service.category}\`
                                ];
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Nombre de Commandes',
                            font: { size: 14, weight: 'bold' }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    y: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Chart 2: Top 10 by Revenue (exclude free services)
    function createRevenueChart(services) {
        const ctx = document.getElementById('revenueChart');
        
        // Filter out free services and sort by revenue
        const paidServices = services
            .filter(s => s.revenue > 0)
            .sort((a, b) => b.revenue - a.revenue);
        
        const categoryColors = {
            'Food & Beverage': chartColors.primary,
            'Business Services': chartColors.accent,
            'Fitness & Wellness': chartColors.success,
            'Hotel Services': chartColors.secondary,
            'Retail': chartColors.warning
        };
        
        return new Chart(ctx, {
            type: 'bar',
            data: {
                labels: paidServices.map(s => s.name),
                datasets: [{
                    label: 'Revenus (CAD)',
                    data: paidServices.map(s => s.revenue),
                    backgroundColor: chartColors.success,
                    borderWidth: 0
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        callbacks: {
                            label: function(context) {
                                const service = paidServices[context.dataIndex];
                                return [
                                    \`Revenus: \${service.revenue.toLocaleString('fr-CA')} $\`,
                                    \`Commandes: \${service.orders}\`,
                                    \`Prix moyen: \${service.avg_price} $\`
                                ];
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Revenus (CAD)',
                            font: { size: 14, weight: 'bold' }
                        },
                        ticks: {
                            callback: function(value) {
                                return value.toLocaleString('fr-CA') + ' $';
                            }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    y: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Populate table
    function populateServicesTable(services) {
        const tbody = document.getElementById('services-table-body');
        
        const html = services.map((service, index) => {
            const isFree = service.revenue === 0;
            return \`
                <tr style="border-bottom: 1px solid #ddd; \${index % 2 === 0 ? 'background: #f9f9f9;' : ''}">
                    <td style="padding: 12px; font-weight: 600; color: #003D7A;">\${index + 1}</td>
                    <td style="padding: 12px; font-weight: 600;">
                        <i class="fas fa-\${service.icon}" style="color: #666; margin-right: 8px;"></i>
                        \${service.name}
                    </td>
                    <td style="padding: 12px; color: #666;">
                        <span style="background: #f0f0f0; padding: 4px 8px; border-radius: 4px; font-size: 12px;">
                            \${service.category}
                        </span>
                    </td>
                    <td style="padding: 12px; text-align: right; font-weight: 600;">\${service.orders}</td>
                    <td style="padding: 12px; text-align: right; font-weight: 600; color: \${isFree ? '#666' : '#28A745'};">
                        \${isFree ? 'Gratuit' : service.revenue.toLocaleString('fr-CA') + ' $'}
                    </td>
                    <td style="padding: 12px; text-align: right; color: #666;">
                        \${isFree ? '-' : service.avg_price + ' $'}
                    </td>
                </tr>
            \`;
        }).join('');
        
        tbody.innerHTML = html;
    }

    // Setup period filter
    function setupPeriodFilter() {
        const periodFilter = document.getElementById('period-filter-services');
        
        periodFilter.addEventListener('change', async (e) => {
            currentPeriod = e.target.value;
            await loadServicesData(currentPeriod);
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        loadUserInfo();
        setupPeriodFilter();
        loadServicesData(currentPeriod);
    });
    <\/script>
</body>
</html>
  `));x.get("/admin/satisfaction",e=>e.html(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Satisfaction Client - Hilo Smart Mirror Admin</title>
    <link rel="stylesheet" href="/static/admin.css">
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"><\/script>
</head>
<body>
    <header class="dashboard-header">
        <div class="logo-container">
            <div style="display: flex; align-items: center; gap: 16px;">
                <h2 style="color: #003D7A; margin: 0;">Best Western</h2>
                <div class="divider"></div>
                <span class="powered-by">Hilo Smart Mirror Analytics</span>
            </div>
        </div>
        <div class="user-menu">
            <div class="user-info">
                <div class="user-name" id="user-name">Marie Leblanc</div>
                <div class="user-role" id="user-role">Directrice Générale</div>
            </div>
            <button class="btn btn-sm btn-secondary" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i>
                Déconnexion
            </button>
        </div>
    </header>
    <nav class="sidebar">
        <ul class="sidebar-nav">
            <li><a href="/admin/dashboard"><i class="fas fa-home"></i><span>Vue d'ensemble</span></a></li>
            <li><a href="/admin/roi"><i class="fas fa-dollar-sign"></i><span>ROI & Revenus</span></a></li>
            <li><a href="/admin/analytics"><i class="fas fa-chart-line"></i><span>Analytics Clients</span></a></li>
            <li><a href="/admin/services"><i class="fas fa-concierge-bell"></i><span>Services Populaires</span></a></li>
            <li><a href="/admin/satisfaction" class="active"><i class="fas fa-star"></i><span>Satisfaction Client</span></a></li>
            <li><a href="/admin/predictions"><i class="fas fa-brain"></i><span>Prédictions & ML</span></a></li>
            <li><a href="/admin/mirrors"><i class="fas fa-tablet-alt"></i><span>Statut Miroirs</span></a></li>
            <li><a href="/admin/users"><i class="fas fa-users"></i><span>Utilisateurs</span></a></li>
            <li><a href="/admin/settings"><i class="fas fa-cog"></i><span>Paramètres</span></a></li>
        </ul>
    </nav>
    <main class="main-content">
        <h1>Satisfaction Client</h1>
        
        <!-- KPIs Header -->
        <div class="card">
            <div class="card-body" style="text-align: center; padding: 32px;">
                <div style="font-size: 64px; font-weight: bold; color: #28A745; margin-bottom: 8px;" id="average-rating">4.3/5</div>
                <div style="font-size: 20px; color: #666666; margin-bottom: 24px;">Satisfaction Moyenne (30 jours)</div>
                <div class="kpi-grid" style="grid-template-columns: repeat(3, 1fr); max-width: 800px; margin: 0 auto;">
                    <div>
                        <div style="font-size: 24px; font-weight: bold; color: #003D7A;" id="total-reviews">57</div>
                        <div style="font-size: 14px; color: #666666;">Commentaires Clients</div>
                    </div>
                    <div>
                        <div style="font-size: 24px; font-weight: bold; color: #28A745;">+0.2</div>
                        <div style="font-size: 14px; color: #666666;">vs période précédente</div>
                    </div>
                    <div>
                        <div style="font-size: 24px; font-weight: bold; color: #003D7A;" id="response-rate">92%</div>
                        <div style="font-size: 14px; color: #666666;">Taux de réponse</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Rating Distribution Chart -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">Distribution des Notes</h2>
            </div>
            <div class="card-body">
                <canvas id="ratingChart" height="80"></canvas>
            </div>
        </div>

        <!-- Filters and Comments -->
        <div class="card">
            <div class="card-header" style="display: flex; justify-content: space-between; align-items: center;">
                <h2 class="card-title">Commentaires Clients (57)</h2>
                <div style="display: flex; gap: 12px; align-items: center;">
                    <label for="rating-filter" style="font-size: 14px; color: #666666;">Filtrer par note :</label>
                    <select id="rating-filter" class="form-control" style="width: 150px;">
                        <option value="all">Toutes les notes</option>
                        <option value="5">⭐⭐⭐⭐⭐ (5)</option>
                        <option value="4">⭐⭐⭐⭐ (4)</option>
                        <option value="3">⭐⭐⭐ (3)</option>
                        <option value="2">⭐⭐ (2)</option>
                        <option value="1">⭐ (1)</option>
                    </select>
                </div>
            </div>
            <div class="card-body">
                <div id="comments-container" style="display: flex; flex-direction: column; gap: 16px;">
                    <!-- Comments will be loaded here -->
                </div>
                <div id="no-comments" style="display: none; text-align: center; padding: 48px; color: #666666;">
                    <i class="fas fa-inbox" style="font-size: 48px; margin-bottom: 16px; opacity: 0.3;"></i>
                    <p>Aucun commentaire pour ce filtre.</p>
                </div>
            </div>
        </div>
    </main>
    
    <script>
    const chartColors = {
        primary: '#003D7A',
        secondary: '#0078D4',
        accent: '#FFB81C',
        success: '#28A745',
        warning: '#FFA500',
        danger: '#DC3545'
    };

    Chart.defaults.font.family = 'Arial, Helvetica, sans-serif';
    Chart.defaults.font.size = 14;
    Chart.defaults.color = '#333333';

    let allComments = [];
    let ratingChart = null;

    function logout() {
        sessionStorage.removeItem('currentUser');
        window.location.href = '/login.html';
    }

    function loadUserInfo() {
        const currentUser = sessionStorage.getItem('currentUser');
        if (!currentUser) {
            window.location.href = '/login.html';
            return;
        }
        const user = JSON.parse(currentUser);
        document.getElementById('user-name').textContent = user.full_name;
        document.getElementById('user-role').textContent = user.position;
    }

    function getStarRating(rating) {
        return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
    }

    function getRatingColor(rating) {
        if (rating >= 5) return chartColors.success;
        if (rating >= 4) return chartColors.accent;
        if (rating >= 3) return '#FFA500';
        if (rating >= 2) return '#FF8C00';
        return chartColors.danger;
    }

    function createRatingChart(distribution) {
        const ctx = document.getElementById('ratingChart');
        
        if (ratingChart) {
            ratingChart.destroy();
        }

        ratingChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['5 étoiles', '4 étoiles', '3 étoiles', '2 étoiles', '1 étoile'],
                datasets: [{
                    label: 'Nombre de commentaires',
                    data: [distribution['5'], distribution['4'], distribution['3'], distribution['2'], distribution['1']],
                    backgroundColor: [
                        chartColors.success,
                        chartColors.accent,
                        '#FFA500',
                        '#FF8C00',
                        chartColors.danger
                    ],
                    borderRadius: 4,
                    maxBarThickness: 60
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        titleFont: { size: 14, weight: 'bold' },
                        bodyFont: { size: 13 },
                        callbacks: {
                            label: function(context) {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((context.parsed.y / total) * 100).toFixed(1);
                                return \`\${context.parsed.y} commentaires (\${percentage}%)\`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 5,
                            font: { size: 12 }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: { size: 12 }
                        }
                    }
                }
            }
        });
    }

    function renderComments(comments) {
        const container = document.getElementById('comments-container');
        const noComments = document.getElementById('no-comments');

        if (comments.length === 0) {
            container.style.display = 'none';
            noComments.style.display = 'block';
            return;
        }

        container.style.display = 'flex';
        noComments.style.display = 'none';

        container.innerHTML = comments.map(comment => \`
            <div style="border: 1px solid #E0E0E0; border-radius: 8px; padding: 20px; background: #FFFFFF;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                    <div style="flex: 1;">
                        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 8px;">
                            <span style="font-size: 20px;">\${getStarRating(comment.rating)}</span>
                            <span style="font-weight: bold; color: \${getRatingColor(comment.rating)}; font-size: 18px;">\${comment.rating}/5</span>
                        </div>
                        <div style="font-weight: 600; font-size: 16px; color: #003D7A; margin-bottom: 4px;">
                            \${comment.guest_name} - Chambre \${comment.room}
                        </div>
                        <div style="font-size: 13px; color: #666666; display: flex; gap: 16px;">
                            <span><i class="fas fa-user-tag"></i> \${comment.persona}</span>
                            <span><i class="fas fa-concierge-bell"></i> \${comment.service_used}</span>
                            <span><i class="fas fa-calendar"></i> \${new Date(comment.date).toLocaleDateString('fr-CA')}</span>
                        </div>
                    </div>
                    <div style="text-align: right; min-width: 80px;">
                        <div style="font-size: 12px; color: #999999; margin-bottom: 4px;">
                            <i class="fas fa-thumbs-up"></i> \${comment.helpful_count} utiles
                        </div>
                    </div>
                </div>
                <div style="color: #333333; line-height: 1.6; font-size: 15px; padding-top: 12px; border-top: 1px solid #F0F0F0;">
                    "\${comment.comment}"
                </div>
            </div>
        \`).join('');
    }

    function filterComments(rating) {
        if (rating === 'all') {
            renderComments(allComments);
        } else {
            const filtered = allComments.filter(c => c.rating === parseInt(rating));
            renderComments(filtered);
        }
    }

    async function loadSatisfactionData() {
        try {
            const response = await fetch('/static/data/satisfaction-comments.json');
            const data = await response.json();

            // Update KPIs
            document.getElementById('average-rating').textContent = \`\${data.stats.average_rating}/5\`;
            document.getElementById('total-reviews').textContent = data.stats.total_reviews;
            document.getElementById('response-rate').textContent = \`\${data.stats.response_rate}%\`;

            // Create rating chart
            createRatingChart(data.stats.rating_distribution);

            // Store comments
            allComments = data.comments;

            // Render all comments initially
            renderComments(allComments);

            // Setup filter
            document.getElementById('rating-filter').addEventListener('change', (e) => {
                filterComments(e.target.value);
            });

        } catch (error) {
            console.error('Error loading satisfaction data:', error);
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        loadUserInfo();
        loadSatisfactionData();
    });
    <\/script>
</body>
</html>
  `));x.get("/admin/predictions",e=>e.html(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Prédictions & ML - Hilo Smart Mirror Admin</title>
    <link rel="stylesheet" href="/static/admin.css">
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
</head>
<body>
    <header class="dashboard-header">
        <div class="logo-container">
            <div style="display: flex; align-items: center; gap: 16px;">
                <h2 style="color: #003D7A; margin: 0;">Best Western</h2>
                <div class="divider"></div>
                <span class="powered-by">Hilo Smart Mirror Analytics</span>
            </div>
        </div>
        <div class="user-menu">
            <div class="user-info">
                <div class="user-name" id="user-name">Marie Leblanc</div>
                <div class="user-role" id="user-role">Directrice Générale</div>
            </div>
            <button class="btn btn-sm btn-secondary" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i>
                Déconnexion
            </button>
        </div>
    </header>
    <nav class="sidebar">
        <ul class="sidebar-nav">
            <li><a href="/admin/dashboard"><i class="fas fa-home"></i><span>Vue d'ensemble</span></a></li>
            <li><a href="/admin/roi"><i class="fas fa-dollar-sign"></i><span>ROI & Revenus</span></a></li>
            <li><a href="/admin/analytics"><i class="fas fa-chart-line"></i><span>Analytics Clients</span></a></li>
            <li><a href="/admin/services"><i class="fas fa-concierge-bell"></i><span>Services Populaires</span></a></li>
            <li><a href="/admin/satisfaction"><i class="fas fa-star"></i><span>Satisfaction Client</span></a></li>
            <li><a href="/admin/predictions" class="active"><i class="fas fa-brain"></i><span>Prédictions & ML</span></a></li>
            <li><a href="/admin/mirrors"><i class="fas fa-tablet-alt"></i><span>Statut Miroirs</span></a></li>
            <li><a href="/admin/users"><i class="fas fa-users"></i><span>Utilisateurs</span></a></li>
            <li><a href="/admin/settings"><i class="fas fa-cog"></i><span>Paramètres</span></a></li>
        </ul>
    </nav>
    <main class="main-content">
        <h1>Prédictions & Machine Learning</h1>
        <div class="card">
            <div class="card-body" style="text-align: center; padding: 48px;">
                <i class="fas fa-brain" style="font-size: 72px; color: #003D7A; margin-bottom: 24px;"></i>
                <div style="font-size: 32px; font-weight: bold; color: #003D7A; margin-bottom: 12px;">31 Recommandations ML</div>
                <div style="font-size: 18px; color: #666666; margin-bottom: 32px;">Potentiel de revenus: +28 500 $ / mois</div>
                <div class="kpi-grid" style="grid-template-columns: repeat(4, 1fr); max-width: 900px; margin: 0 auto;">
                    <div>
                        <div style="font-size: 20px; font-weight: bold; color: #DC3545;">11</div>
                        <div style="font-size: 14px; color: #666666;">Priorité Haute</div>
                    </div>
                    <div>
                        <div style="font-size: 20px; font-weight: bold; color: #FFA500;">14</div>
                        <div style="font-size: 14px; color: #666666;">Priorité Moyenne</div>
                    </div>
                    <div>
                        <div style="font-size: 20px; font-weight: bold; color: #666666;">6</div>
                        <div style="font-size: 14px; color: #666666;">Priorité Basse</div>
                    </div>
                    <div>
                        <div style="font-size: 20px; font-weight: bold; color: #003D7A;">80.5%</div>
                        <div style="font-size: 14px; color: #666666;">Confiance Moyenne</div>
                    </div>
                </div>
            </div>
        </div>
    </main>
    <script>
    function logout() {
        sessionStorage.removeItem('currentUser');
        window.location.href = '/login.html';
    }
    function loadUserInfo() {
        const currentUser = sessionStorage.getItem('currentUser');
        if (!currentUser) {
            window.location.href = '/login.html';
            return;
        }
        const user = JSON.parse(currentUser);
        document.getElementById('user-name').textContent = user.full_name;
        document.getElementById('user-role').textContent = user.position;
    }
    document.addEventListener('DOMContentLoaded', loadUserInfo);
    <\/script>
</body>
</html>
  `));x.get("/admin/mirrors",e=>e.html(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Statut Miroirs - Hilo Smart Mirror Admin</title>
    <link rel="stylesheet" href="/static/admin.css">
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
</head>
<body>
    <header class="dashboard-header">
        <div class="logo-container">
            <div style="display: flex; align-items: center; gap: 16px;">
                <h2 style="color: #003D7A; margin: 0;">Best Western</h2>
                <div class="divider"></div>
                <span class="powered-by">Hilo Smart Mirror Analytics</span>
            </div>
        </div>
        <div class="user-menu">
            <div class="user-info">
                <div class="user-name" id="user-name">Marie Leblanc</div>
                <div class="user-role" id="user-role">Directrice Générale</div>
            </div>
            <button class="btn btn-sm btn-secondary" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i>
                Déconnexion
            </button>
        </div>
    </header>
    <nav class="sidebar">
        <ul class="sidebar-nav">
            <li><a href="/admin/dashboard"><i class="fas fa-home"></i><span>Vue d'ensemble</span></a></li>
            <li><a href="/admin/roi"><i class="fas fa-dollar-sign"></i><span>ROI & Revenus</span></a></li>
            <li><a href="/admin/analytics"><i class="fas fa-chart-line"></i><span>Analytics Clients</span></a></li>
            <li><a href="/admin/services"><i class="fas fa-concierge-bell"></i><span>Services Populaires</span></a></li>
            <li><a href="/admin/satisfaction"><i class="fas fa-star"></i><span>Satisfaction Client</span></a></li>
            <li><a href="/admin/predictions"><i class="fas fa-brain"></i><span>Prédictions & ML</span></a></li>
            <li><a href="/admin/mirrors" class="active"><i class="fas fa-tablet-alt"></i><span>Statut Miroirs</span></a></li>
            <li><a href="/admin/users"><i class="fas fa-users"></i><span>Utilisateurs</span></a></li>
            <li><a href="/admin/settings"><i class="fas fa-cog"></i><span>Paramètres</span></a></li>
        </ul>
    </nav>
    <main class="main-content">
        <h1>Statut des Miroirs (Temps Réel)</h1>
        <div class="kpi-grid" style="grid-template-columns: repeat(3, 1fr);">
            <div style="text-align: center; padding: 32px; background: #E8F5E9; border-radius: 8px;">
                <div style="font-size: 56px; color: #28A745; margin-bottom: 16px;"><i class="fas fa-circle"></i></div>
                <div style="font-size: 42px; font-weight: bold; color: #003D7A; margin-bottom: 8px;">97</div>
                <div style="font-size: 18px; color: #666666; margin-bottom: 4px;">Actifs</div>
                <div style="font-size: 16px; font-weight: 600; color: #28A745;">65% du parc</div>
            </div>
            <div style="text-align: center; padding: 32px; background: #F5F5F5; border-radius: 8px;">
                <div style="font-size: 56px; color: #666666; margin-bottom: 16px;"><i class="fas fa-circle"></i></div>
                <div style="font-size: 42px; font-weight: bold; color: #003D7A; margin-bottom: 8px;">50</div>
                <div style="font-size: 18px; color: #666666; margin-bottom: 4px;">Inactifs</div>
                <div style="font-size: 16px; font-weight: 600; color: #666666;">33% du parc</div>
            </div>
            <div style="text-align: center; padding: 32px; background: #FFF3E0; border-radius: 8px;">
                <div style="font-size: 56px; color: #FFA500; margin-bottom: 16px;"><i class="fas fa-circle"></i></div>
                <div style="font-size: 42px; font-weight: bold; color: #003D7A; margin-bottom: 8px;">3</div>
                <div style="font-size: 18px; color: #666666; margin-bottom: 4px;">Maintenance</div>
                <div style="font-size: 16px; font-weight: 600; color: #FFA500;">2% du parc</div>
            </div>
        </div>
        <div class="card" style="margin-top: 24px;">
            <div class="card-header">
                <h2 class="card-title"><i class="fas fa-list"></i> 150 Miroirs Total</h2>
                <button class="btn btn-sm btn-primary" onclick="toggleMirrorList()">
                    <span id="toggle-text">Voir Liste Complète</span>
                </button>
            </div>
            <div id="mirror-list-container" style="display: none;">
                <div class="card-body">
                    <div style="margin-bottom: 16px; display: flex; gap: 16px; align-items: center;">
                        <input type="text" id="search-mirror" placeholder="Rechercher par chambre, IP, device ID..." style="flex: 1; padding: 8px 12px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;">
                        <select id="filter-status" style="padding: 8px 12px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;">
                            <option value="all">Tous les statuts</option>
                            <option value="active">Actifs uniquement</option>
                            <option value="inactive">Inactifs uniquement</option>
                            <option value="maintenance">Maintenance uniquement</option>
                        </select>
                    </div>
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                            <thead style="background: #003D7A; color: white;">
                                <tr>
                                    <th style="padding: 12px; text-align: left;">Chambre</th>
                                    <th style="padding: 12px; text-align: left;">Device ID</th>
                                    <th style="padding: 12px; text-align: left;">IP</th>
                                    <th style="padding: 12px; text-align: center;">Statut</th>
                                    <th style="padding: 12px; text-align: right;">Interactions</th>
                                    <th style="padding: 12px; text-align: right;">Revenus</th>
                                    <th style="padding: 12px; text-align: left;">Firmware</th>
                                    <th style="padding: 12px; text-align: left;">Dernier Ping</th>
                                </tr>
                            </thead>
                            <tbody id="mirror-table-body" style="background: white;">
                                <tr>
                                    <td colspan="8" style="text-align: center; padding: 24px; color: #666;">Chargement des données...</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div id="mirror-count" style="margin-top: 16px; text-align: center; color: #666; font-size: 14px;">
                        Affichage de 0 miroirs sur 150
                    </div>
                </div>
            </div>
        </div>
    </main>
    <script>
    let allMirrors = [];
    let listVisible = false;

    function logout() {
        sessionStorage.removeItem('currentUser');
        window.location.href = '/login.html';
    }
    
    function loadUserInfo() {
        const currentUser = sessionStorage.getItem('currentUser');
        if (!currentUser) {
            window.location.href = '/login.html';
            return;
        }
        const user = JSON.parse(currentUser);
        document.getElementById('user-name').textContent = user.full_name;
        document.getElementById('user-role').textContent = user.position;
    }

    async function loadMirrors() {
        try {
            const response = await fetch('/static/data/mirrors.json');
            allMirrors = await response.json();
            renderMirrors(allMirrors);
        } catch (error) {
            console.error('Erreur chargement miroirs:', error);
            document.getElementById('mirror-table-body').innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 24px; color: #DC3545;">Erreur de chargement des données</td></tr>';
        }
    }

    function toggleMirrorList() {
        listVisible = !listVisible;
        const container = document.getElementById('mirror-list-container');
        const toggleText = document.getElementById('toggle-text');
        
        if (listVisible) {
            container.style.display = 'block';
            toggleText.textContent = 'Masquer Liste';
            if (allMirrors.length === 0) {
                loadMirrors();
            }
        } else {
            container.style.display = 'none';
            toggleText.textContent = 'Voir Liste Complète';
        }
    }

    function getStatusBadge(status) {
        const badges = {
            active: '<span style="background: #28A745; color: white; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600;">Actif</span>',
            inactive: '<span style="background: #666666; color: white; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600;">Inactif</span>',
            maintenance: '<span style="background: #FFA500; color: white; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600;">Maintenance</span>'
        };
        return badges[status] || status;
    }

    function formatDate(dateStr) {
        if (!dateStr) return '-';
        const date = new Date(dateStr);
        return date.toLocaleString('fr-CA', { 
            year: 'numeric', 
            month: '2-digit', 
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    function renderMirrors(mirrors) {
        const tbody = document.getElementById('mirror-table-body');
        const countDiv = document.getElementById('mirror-count');
        
        if (mirrors.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 24px; color: #666;">Aucun miroir trouvé</td></tr>';
            countDiv.textContent = 'Affichage de 0 miroirs sur 150';
            return;
        }

        const html = mirrors.map((mirror, index) => \`
            <tr style="border-bottom: 1px solid #ddd; \${index % 2 === 0 ? 'background: #f9f9f9;' : ''}">
                <td style="padding: 12px; font-weight: 600;">\${mirror.room_number}</td>
                <td style="padding: 12px; color: #666; font-family: monospace; font-size: 12px;">\${mirror.device_id}</td>
                <td style="padding: 12px; color: #666; font-family: monospace; font-size: 12px;">\${mirror.ip_address}</td>
                <td style="padding: 12px; text-align: center;">\${getStatusBadge(mirror.status)}</td>
                <td style="padding: 12px; text-align: right;">\${mirror.total_interactions}</td>
                <td style="padding: 12px; text-align: right; font-weight: 600;">\${mirror.total_revenue} $</td>
                <td style="padding: 12px; color: #666;">\${mirror.firmware_version}</td>
                <td style="padding: 12px; color: #666; font-size: 12px;">\${formatDate(mirror.last_ping)}</td>
            </tr>
        \`).join('');
        
        tbody.innerHTML = html;
        countDiv.textContent = \`Affichage de \${mirrors.length} miroirs sur 150\`;
    }

    function filterMirrors() {
        const searchTerm = document.getElementById('search-mirror').value.toLowerCase();
        const statusFilter = document.getElementById('filter-status').value;
        
        let filtered = allMirrors;
        
        // Filter by status
        if (statusFilter !== 'all') {
            filtered = filtered.filter(m => m.status === statusFilter);
        }
        
        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(m => 
                m.room_number.toString().includes(searchTerm) ||
                m.device_id.toLowerCase().includes(searchTerm) ||
                m.ip_address.includes(searchTerm)
            );
        }
        
        renderMirrors(filtered);
    }

    document.addEventListener('DOMContentLoaded', () => {
        loadUserInfo();
        
        // Add event listeners for search and filter
        document.getElementById('search-mirror').addEventListener('input', filterMirrors);
        document.getElementById('filter-status').addEventListener('change', filterMirrors);
    });
    <\/script>
</body>
</html>
  `));x.get("/admin/users",e=>e.html(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Utilisateurs - Hilo Smart Mirror Admin</title>
    <link rel="stylesheet" href="/static/admin.css">
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
</head>
<body>
    <header class="dashboard-header">
        <div class="logo-container">
            <div style="display: flex; align-items: center; gap: 16px;">
                <h2 style="color: #003D7A; margin: 0;">Best Western</h2>
                <div class="divider"></div>
                <span class="powered-by">Hilo Smart Mirror Analytics</span>
            </div>
        </div>
        <div class="user-menu">
            <div class="user-info">
                <div class="user-name" id="user-name">Marie Leblanc</div>
                <div class="user-role" id="user-role">Directrice Générale</div>
            </div>
            <button class="btn btn-sm btn-secondary" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i>
                Déconnexion
            </button>
        </div>
    </header>
    <nav class="sidebar">
        <ul class="sidebar-nav">
            <li><a href="/admin/dashboard"><i class="fas fa-home"></i><span>Vue d'ensemble</span></a></li>
            <li><a href="/admin/roi"><i class="fas fa-dollar-sign"></i><span>ROI & Revenus</span></a></li>
            <li><a href="/admin/analytics"><i class="fas fa-chart-line"></i><span>Analytics Clients</span></a></li>
            <li><a href="/admin/services"><i class="fas fa-concierge-bell"></i><span>Services Populaires</span></a></li>
            <li><a href="/admin/satisfaction"><i class="fas fa-star"></i><span>Satisfaction Client</span></a></li>
            <li><a href="/admin/predictions"><i class="fas fa-brain"></i><span>Prédictions & ML</span></a></li>
            <li><a href="/admin/mirrors"><i class="fas fa-tablet-alt"></i><span>Statut Miroirs</span></a></li>
            <li><a href="/admin/users" class="active"><i class="fas fa-users"></i><span>Utilisateurs</span></a></li>
            <li><a href="/admin/settings"><i class="fas fa-cog"></i><span>Paramètres</span></a></li>
        </ul>
    </nav>
    <main class="main-content">
        <h1>Gestion des Utilisateurs Admin</h1>
        <div class="card">
            <div class="card-body" style="text-align: center; padding: 48px;">
                <i class="fas fa-users" style="font-size: 72px; color: #003D7A; margin-bottom: 24px;"></i>
                <div style="font-size: 32px; font-weight: bold; color: #003D7A; margin-bottom: 12px;">8 Utilisateurs Admin</div>
                <div style="font-size: 18px; color: #666666; margin-bottom: 32px;">Accès au dashboard administrateur</div>
                <div class="kpi-grid" style="grid-template-columns: repeat(4, 1fr); max-width: 800px; margin: 0 auto;">
                    <div>
                        <div style="font-size: 20px; font-weight: bold; color: #003D7A;">1</div>
                        <div style="font-size: 14px; color: #666666;">Super Admin</div>
                    </div>
                    <div>
                        <div style="font-size: 20px; font-weight: bold; color: #003D7A;">3</div>
                        <div style="font-size: 14px; color: #666666;">Admin</div>
                    </div>
                    <div>
                        <div style="font-size: 20px; font-weight: bold; color: #003D7A;">4</div>
                        <div style="font-size: 14px; color: #666666;">Manager</div>
                    </div>
                    <div>
                        <div style="font-size: 20px; font-weight: bold; color: #28A745;">7</div>
                        <div style="font-size: 14px; color: #666666;">Actifs</div>
                    </div>
                </div>
            </div>
        </div>
    </main>
    <script>
    function logout() {
        sessionStorage.removeItem('currentUser');
        window.location.href = '/login.html';
    }
    function loadUserInfo() {
        const currentUser = sessionStorage.getItem('currentUser');
        if (!currentUser) {
            window.location.href = '/login.html';
            return;
        }
        const user = JSON.parse(currentUser);
        document.getElementById('user-name').textContent = user.full_name;
        document.getElementById('user-role').textContent = user.position;
    }
    document.addEventListener('DOMContentLoaded', loadUserInfo);
    <\/script>
</body>
</html>
  `));x.get("/admin/settings",e=>e.html(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Paramètres - Hilo Smart Mirror Admin</title>
    <link rel="stylesheet" href="/static/admin.css">
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
</head>
<body>
    <header class="dashboard-header">
        <div class="logo-container">
            <div style="display: flex; align-items: center; gap: 16px;">
                <h2 style="color: #003D7A; margin: 0;">Best Western</h2>
                <div class="divider"></div>
                <span class="powered-by">Hilo Smart Mirror Analytics</span>
            </div>
        </div>
        <div class="user-menu">
            <div class="user-info">
                <div class="user-name" id="user-name">Marie Leblanc</div>
                <div class="user-role" id="user-role">Directrice Générale</div>
            </div>
            <button class="btn btn-sm btn-secondary" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i>
                Déconnexion
            </button>
        </div>
    </header>
    <nav class="sidebar">
        <ul class="sidebar-nav">
            <li><a href="/admin/dashboard"><i class="fas fa-home"></i><span>Vue d'ensemble</span></a></li>
            <li><a href="/admin/roi"><i class="fas fa-dollar-sign"></i><span>ROI & Revenus</span></a></li>
            <li><a href="/admin/analytics"><i class="fas fa-chart-line"></i><span>Analytics Clients</span></a></li>
            <li><a href="/admin/services"><i class="fas fa-concierge-bell"></i><span>Services Populaires</span></a></li>
            <li><a href="/admin/satisfaction"><i class="fas fa-star"></i><span>Satisfaction Client</span></a></li>
            <li><a href="/admin/predictions"><i class="fas fa-brain"></i><span>Prédictions & ML</span></a></li>
            <li><a href="/admin/mirrors"><i class="fas fa-tablet-alt"></i><span>Statut Miroirs</span></a></li>
            <li><a href="/admin/users"><i class="fas fa-users"></i><span>Utilisateurs</span></a></li>
            <li><a href="/admin/settings" class="active"><i class="fas fa-cog"></i><span>Paramètres</span></a></li>
        </ul>
    </nav>
    <main class="main-content">
        <h1>Paramètres Système</h1>
        <div class="card">
            <div class="card-body" style="text-align: center; padding: 48px;">
                <i class="fas fa-cog" style="font-size: 72px; color: #003D7A; margin-bottom: 24px;"></i>
                <div style="font-size: 32px; font-weight: bold; color: #003D7A; margin-bottom: 12px;">Configuration Système</div>
                <div style="font-size: 18px; color: #666666; margin-bottom: 32px;">Gestion des paramètres globaux</div>
                <div class="kpi-grid" style="grid-template-columns: repeat(3, 1fr); max-width: 700px; margin: 0 auto;">
                    <div>
                        <div style="font-size: 20px; font-weight: bold; color: #003D7A;">v2.4.1</div>
                        <div style="font-size: 14px; color: #666666;">Version Firmware</div>
                    </div>
                    <div>
                        <div style="font-size: 20px; font-weight: bold; color: #28A745;">99.8%</div>
                        <div style="font-size: 14px; color: #666666;">Uptime</div>
                    </div>
                    <div>
                        <div style="font-size: 20px; font-weight: bold; color: #003D7A;">150</div>
                        <div style="font-size: 14px; color: #666666;">Devices Connectés</div>
                    </div>
                </div>
            </div>
        </div>
    </main>
    <script>
    function logout() {
        sessionStorage.removeItem('currentUser');
        window.location.href = '/login.html';
    }
    function loadUserInfo() {
        const currentUser = sessionStorage.getItem('currentUser');
        if (!currentUser) {
            window.location.href = '/login.html';
            return;
        }
        const user = JSON.parse(currentUser);
        document.getElementById('user-name').textContent = user.full_name;
        document.getElementById('user-role').textContent = user.position;
    }
    document.addEventListener('DOMContentLoaded', loadUserInfo);
    <\/script>
</body>
</html>
  `));function mt(){const e=new Date().getHours();return e>=5&&e<12?"morning":e>=12&&e<17?"afternoon":e>=17&&e<22?"evening":"night"}const Ge=new ft,us=Object.assign({"/src/index.tsx":x});let vt=!1;for(const[,e]of Object.entries(us))e&&(Ge.all("*",t=>{let s;try{s=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,s)}),Ge.notFound(t=>{let s;try{s=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,s)}),vt=!0);if(!vt)throw new Error("Can't import modules from ['/src/index.ts','/src/index.tsx','/app/server.ts']");export{Ge as default};

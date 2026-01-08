var yt=Object.defineProperty;var Le=e=>{throw TypeError(e)};var xt=(e,t,s)=>t in e?yt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var h=(e,t,s)=>xt(e,typeof t!="symbol"?t+"":t,s),Pe=(e,t,s)=>t.has(e)||Le("Cannot "+s);var o=(e,t,s)=>(Pe(e,t,"read from private field"),s?s.call(e):t.get(e)),m=(e,t,s)=>t.has(e)?Le("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,s),f=(e,t,s,i)=>(Pe(e,t,"write to private field"),i?i.call(e,s):t.set(e,s),s),g=(e,t,s)=>(Pe(e,t,"access private method"),s);var He=(e,t,s,i)=>({set _(a){f(e,t,a,s)},get _(){return o(e,t,i)}});var Be=(e,t,s)=>(i,a)=>{let r=-1;return n(0);async function n(d){if(d<=r)throw new Error("next() called multiple times");r=d;let c,l=!1,u;if(e[d]?(u=e[d][0][0],i.req.routeIndex=d):u=d===e.length&&a||void 0,u)try{c=await u(i,()=>n(d+1))}catch(p){if(p instanceof Error&&t)i.error=p,c=await t(p,i),l=!0;else throw p}else i.finalized===!1&&s&&(c=await s(i));return c&&(i.finalized===!1||l)&&(i.res=c),i}},wt=Symbol(),Ct=async(e,t=Object.create(null))=>{const{all:s=!1,dot:i=!1}=t,r=(e instanceof it?e.raw.headers:e.headers).get("Content-Type");return r!=null&&r.startsWith("multipart/form-data")||r!=null&&r.startsWith("application/x-www-form-urlencoded")?Et(e,{all:s,dot:i}):{}};async function Et(e,t){const s=await e.formData();return s?St(s,t):{}}function St(e,t){const s=Object.create(null);return e.forEach((i,a)=>{t.all||a.endsWith("[]")?At(s,a,i):s[a]=i}),t.dot&&Object.entries(s).forEach(([i,a])=>{i.includes(".")&&(Dt(s,i,a),delete s[i])}),s}var At=(e,t,s)=>{e[t]!==void 0?Array.isArray(e[t])?e[t].push(s):e[t]=[e[t],s]:t.endsWith("[]")?e[t]=[s]:e[t]=s},Dt=(e,t,s)=>{let i=e;const a=t.split(".");a.forEach((r,n)=>{n===a.length-1?i[r]=s:((!i[r]||typeof i[r]!="object"||Array.isArray(i[r])||i[r]instanceof File)&&(i[r]=Object.create(null)),i=i[r])})},Qe=e=>{const t=e.split("/");return t[0]===""&&t.shift(),t},Rt=e=>{const{groups:t,path:s}=It(e),i=Qe(s);return Ot(i,t)},It=e=>{const t=[];return e=e.replace(/\{[^}]+\}/g,(s,i)=>{const a=`@${i}`;return t.push([a,s]),a}),{groups:t,path:e}},Ot=(e,t)=>{for(let s=t.length-1;s>=0;s--){const[i]=t[s];for(let a=e.length-1;a>=0;a--)if(e[a].includes(i)){e[a]=e[a].replace(i,t[s][1]);break}}return e},Ae={},jt=(e,t)=>{if(e==="*")return"*";const s=e.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);if(s){const i=`${e}#${t}`;return Ae[i]||(s[2]?Ae[i]=t&&t[0]!==":"&&t[0]!=="*"?[i,s[1],new RegExp(`^${s[2]}(?=/${t})`)]:[e,s[1],new RegExp(`^${s[2]}$`)]:Ae[i]=[e,s[1],!0]),Ae[i]}return null},ze=(e,t)=>{try{return t(e)}catch{return e.replace(/(?:%[0-9A-Fa-f]{2})+/g,s=>{try{return t(s)}catch{return s}})}},kt=e=>ze(e,decodeURI),Ze=e=>{const t=e.url,s=t.indexOf("/",t.indexOf(":")+4);let i=s;for(;i<t.length;i++){const a=t.charCodeAt(i);if(a===37){const r=t.indexOf("?",i),n=t.slice(s,r===-1?void 0:r);return kt(n.includes("%25")?n.replace(/%25/g,"%2525"):n)}else if(a===63)break}return t.slice(s,i)},Mt=e=>{const t=Ze(e);return t.length>1&&t.at(-1)==="/"?t.slice(0,-1):t},ie=(e,t,...s)=>(s.length&&(t=ie(t,...s)),`${(e==null?void 0:e[0])==="/"?"":"/"}${e}${t==="/"?"":`${(e==null?void 0:e.at(-1))==="/"?"":"/"}${(t==null?void 0:t[0])==="/"?t.slice(1):t}`}`),et=e=>{if(e.charCodeAt(e.length-1)!==63||!e.includes(":"))return null;const t=e.split("/"),s=[];let i="";return t.forEach(a=>{if(a!==""&&!/\:/.test(a))i+="/"+a;else if(/\:/.test(a))if(/\?/.test(a)){s.length===0&&i===""?s.push("/"):s.push(i);const r=a.replace("?","");i+="/"+r,s.push(i)}else i+="/"+a}),s.filter((a,r,n)=>n.indexOf(a)===r)},Te=e=>/[%+]/.test(e)?(e.indexOf("+")!==-1&&(e=e.replace(/\+/g," ")),e.indexOf("%")!==-1?ze(e,st):e):e,tt=(e,t,s)=>{let i;if(!s&&t&&!/[%+]/.test(t)){let n=e.indexOf("?",8);if(n===-1)return;for(e.startsWith(t,n+1)||(n=e.indexOf(`&${t}`,n+1));n!==-1;){const d=e.charCodeAt(n+t.length+1);if(d===61){const c=n+t.length+2,l=e.indexOf("&",c);return Te(e.slice(c,l===-1?void 0:l))}else if(d==38||isNaN(d))return"";n=e.indexOf(`&${t}`,n+1)}if(i=/[%+]/.test(e),!i)return}const a={};i??(i=/[%+]/.test(e));let r=e.indexOf("?",8);for(;r!==-1;){const n=e.indexOf("&",r+1);let d=e.indexOf("=",r);d>n&&n!==-1&&(d=-1);let c=e.slice(r+1,d===-1?n===-1?void 0:n:d);if(i&&(c=Te(c)),r=n,c==="")continue;let l;d===-1?l="":(l=e.slice(d+1,n===-1?void 0:n),i&&(l=Te(l))),s?(a[c]&&Array.isArray(a[c])||(a[c]=[]),a[c].push(l)):a[c]??(a[c]=l)}return t?a[t]:a},Pt=tt,Tt=(e,t)=>tt(e,t,!0),st=decodeURIComponent,Ne=e=>ze(e,st),ne,I,L,at,rt,Fe,N,We,it=(We=class{constructor(e,t="/",s=[[]]){m(this,L);h(this,"raw");m(this,ne);m(this,I);h(this,"routeIndex",0);h(this,"path");h(this,"bodyCache",{});m(this,N,e=>{const{bodyCache:t,raw:s}=this,i=t[e];if(i)return i;const a=Object.keys(t)[0];return a?t[a].then(r=>(a==="json"&&(r=JSON.stringify(r)),new Response(r)[e]())):t[e]=s[e]()});this.raw=e,this.path=t,f(this,I,s),f(this,ne,{})}param(e){return e?g(this,L,at).call(this,e):g(this,L,rt).call(this)}query(e){return Pt(this.url,e)}queries(e){return Tt(this.url,e)}header(e){if(e)return this.raw.headers.get(e)??void 0;const t={};return this.raw.headers.forEach((s,i)=>{t[i]=s}),t}async parseBody(e){var t;return(t=this.bodyCache).parsedBody??(t.parsedBody=await Ct(this,e))}json(){return o(this,N).call(this,"text").then(e=>JSON.parse(e))}text(){return o(this,N).call(this,"text")}arrayBuffer(){return o(this,N).call(this,"arrayBuffer")}blob(){return o(this,N).call(this,"blob")}formData(){return o(this,N).call(this,"formData")}addValidatedData(e,t){o(this,ne)[e]=t}valid(e){return o(this,ne)[e]}get url(){return this.raw.url}get method(){return this.raw.method}get[wt](){return o(this,I)}get matchedRoutes(){return o(this,I)[0].map(([[,e]])=>e)}get routePath(){return o(this,I)[0].map(([[,e]])=>e)[this.routeIndex].path}},ne=new WeakMap,I=new WeakMap,L=new WeakSet,at=function(e){const t=o(this,I)[0][this.routeIndex][1][e],s=g(this,L,Fe).call(this,t);return s&&/\%/.test(s)?Ne(s):s},rt=function(){const e={},t=Object.keys(o(this,I)[0][this.routeIndex][1]);for(const s of t){const i=g(this,L,Fe).call(this,o(this,I)[0][this.routeIndex][1][s]);i!==void 0&&(e[s]=/\%/.test(i)?Ne(i):i)}return e},Fe=function(e){return o(this,I)[1]?o(this,I)[1][e]:e},N=new WeakMap,We),_t={Stringify:1},nt=async(e,t,s,i,a)=>{typeof e=="object"&&!(e instanceof String)&&(e instanceof Promise||(e=e.toString()),e instanceof Promise&&(e=await e));const r=e.callbacks;return r!=null&&r.length?(a?a[0]+=e:a=[e],Promise.all(r.map(d=>d({phase:t,buffer:a,context:i}))).then(d=>Promise.all(d.filter(Boolean).map(c=>nt(c,t,!1,i,a))).then(()=>a[0]))):Promise.resolve(e)},Ft="text/plain; charset=UTF-8",_e=(e,t)=>({"Content-Type":e,...t}),ge,be,_,oe,F,R,ye,le,ce,K,xe,we,$,ae,Ve,zt=(Ve=class{constructor(e,t){m(this,$);m(this,ge);m(this,be);h(this,"env",{});m(this,_);h(this,"finalized",!1);h(this,"error");m(this,oe);m(this,F);m(this,R);m(this,ye);m(this,le);m(this,ce);m(this,K);m(this,xe);m(this,we);h(this,"render",(...e)=>(o(this,le)??f(this,le,t=>this.html(t)),o(this,le).call(this,...e)));h(this,"setLayout",e=>f(this,ye,e));h(this,"getLayout",()=>o(this,ye));h(this,"setRenderer",e=>{f(this,le,e)});h(this,"header",(e,t,s)=>{this.finalized&&f(this,R,new Response(o(this,R).body,o(this,R)));const i=o(this,R)?o(this,R).headers:o(this,K)??f(this,K,new Headers);t===void 0?i.delete(e):s!=null&&s.append?i.append(e,t):i.set(e,t)});h(this,"status",e=>{f(this,oe,e)});h(this,"set",(e,t)=>{o(this,_)??f(this,_,new Map),o(this,_).set(e,t)});h(this,"get",e=>o(this,_)?o(this,_).get(e):void 0);h(this,"newResponse",(...e)=>g(this,$,ae).call(this,...e));h(this,"body",(e,t,s)=>g(this,$,ae).call(this,e,t,s));h(this,"text",(e,t,s)=>!o(this,K)&&!o(this,oe)&&!t&&!s&&!this.finalized?new Response(e):g(this,$,ae).call(this,e,t,_e(Ft,s)));h(this,"json",(e,t,s)=>g(this,$,ae).call(this,JSON.stringify(e),t,_e("application/json",s)));h(this,"html",(e,t,s)=>{const i=a=>g(this,$,ae).call(this,a,t,_e("text/html; charset=UTF-8",s));return typeof e=="object"?nt(e,_t.Stringify,!1,{}).then(i):i(e)});h(this,"redirect",(e,t)=>{const s=String(e);return this.header("Location",/[^\x00-\xFF]/.test(s)?encodeURI(s):s),this.newResponse(null,t??302)});h(this,"notFound",()=>(o(this,ce)??f(this,ce,()=>new Response),o(this,ce).call(this,this)));f(this,ge,e),t&&(f(this,F,t.executionCtx),this.env=t.env,f(this,ce,t.notFoundHandler),f(this,we,t.path),f(this,xe,t.matchResult))}get req(){return o(this,be)??f(this,be,new it(o(this,ge),o(this,we),o(this,xe))),o(this,be)}get event(){if(o(this,F)&&"respondWith"in o(this,F))return o(this,F);throw Error("This context has no FetchEvent")}get executionCtx(){if(o(this,F))return o(this,F);throw Error("This context has no ExecutionContext")}get res(){return o(this,R)||f(this,R,new Response(null,{headers:o(this,K)??f(this,K,new Headers)}))}set res(e){if(o(this,R)&&e){e=new Response(e.body,e);for(const[t,s]of o(this,R).headers.entries())if(t!=="content-type")if(t==="set-cookie"){const i=o(this,R).headers.getSetCookie();e.headers.delete("set-cookie");for(const a of i)e.headers.append("set-cookie",a)}else e.headers.set(t,s)}f(this,R,e),this.finalized=!0}get var(){return o(this,_)?Object.fromEntries(o(this,_)):{}}},ge=new WeakMap,be=new WeakMap,_=new WeakMap,oe=new WeakMap,F=new WeakMap,R=new WeakMap,ye=new WeakMap,le=new WeakMap,ce=new WeakMap,K=new WeakMap,xe=new WeakMap,we=new WeakMap,$=new WeakSet,ae=function(e,t,s){const i=o(this,R)?new Headers(o(this,R).headers):o(this,K)??new Headers;if(typeof t=="object"&&"headers"in t){const r=t.headers instanceof Headers?t.headers:new Headers(t.headers);for(const[n,d]of r)n.toLowerCase()==="set-cookie"?i.append(n,d):i.set(n,d)}if(s)for(const[r,n]of Object.entries(s))if(typeof n=="string")i.set(r,n);else{i.delete(r);for(const d of n)i.append(r,d)}const a=typeof t=="number"?t:(t==null?void 0:t.status)??o(this,oe);return new Response(e,{status:a,headers:i})},Ve),w="ALL",Ut="all",Lt=["get","post","put","delete","options","patch"],ot="Can not add a route since the matcher is already built.",lt=class extends Error{},Ht="__COMPOSED_HANDLER",Bt=e=>e.text("404 Not Found",404),$e=(e,t)=>{if("getResponse"in e){const s=e.getResponse();return t.newResponse(s.body,s)}return console.error(e),t.text("Internal Server Error",500)},O,C,ct,j,Y,De,Re,de,Nt=(de=class{constructor(t={}){m(this,C);h(this,"get");h(this,"post");h(this,"put");h(this,"delete");h(this,"options");h(this,"patch");h(this,"all");h(this,"on");h(this,"use");h(this,"router");h(this,"getPath");h(this,"_basePath","/");m(this,O,"/");h(this,"routes",[]);m(this,j,Bt);h(this,"errorHandler",$e);h(this,"onError",t=>(this.errorHandler=t,this));h(this,"notFound",t=>(f(this,j,t),this));h(this,"fetch",(t,...s)=>g(this,C,Re).call(this,t,s[1],s[0],t.method));h(this,"request",(t,s,i,a)=>t instanceof Request?this.fetch(s?new Request(t,s):t,i,a):(t=t.toString(),this.fetch(new Request(/^https?:\/\//.test(t)?t:`http://localhost${ie("/",t)}`,s),i,a)));h(this,"fire",()=>{addEventListener("fetch",t=>{t.respondWith(g(this,C,Re).call(this,t.request,t,void 0,t.request.method))})});[...Lt,Ut].forEach(r=>{this[r]=(n,...d)=>(typeof n=="string"?f(this,O,n):g(this,C,Y).call(this,r,o(this,O),n),d.forEach(c=>{g(this,C,Y).call(this,r,o(this,O),c)}),this)}),this.on=(r,n,...d)=>{for(const c of[n].flat()){f(this,O,c);for(const l of[r].flat())d.map(u=>{g(this,C,Y).call(this,l.toUpperCase(),o(this,O),u)})}return this},this.use=(r,...n)=>(typeof r=="string"?f(this,O,r):(f(this,O,"*"),n.unshift(r)),n.forEach(d=>{g(this,C,Y).call(this,w,o(this,O),d)}),this);const{strict:i,...a}=t;Object.assign(this,a),this.getPath=i??!0?t.getPath??Ze:Mt}route(t,s){const i=this.basePath(t);return s.routes.map(a=>{var n;let r;s.errorHandler===$e?r=a.handler:(r=async(d,c)=>(await Be([],s.errorHandler)(d,()=>a.handler(d,c))).res,r[Ht]=a.handler),g(n=i,C,Y).call(n,a.method,a.path,r)}),this}basePath(t){const s=g(this,C,ct).call(this);return s._basePath=ie(this._basePath,t),s}mount(t,s,i){let a,r;i&&(typeof i=="function"?r=i:(r=i.optionHandler,i.replaceRequest===!1?a=c=>c:a=i.replaceRequest));const n=r?c=>{const l=r(c);return Array.isArray(l)?l:[l]}:c=>{let l;try{l=c.executionCtx}catch{}return[c.env,l]};a||(a=(()=>{const c=ie(this._basePath,t),l=c==="/"?0:c.length;return u=>{const p=new URL(u.url);return p.pathname=p.pathname.slice(l)||"/",new Request(p,u)}})());const d=async(c,l)=>{const u=await s(a(c.req.raw),...n(c));if(u)return u;await l()};return g(this,C,Y).call(this,w,ie(t,"*"),d),this}},O=new WeakMap,C=new WeakSet,ct=function(){const t=new de({router:this.router,getPath:this.getPath});return t.errorHandler=this.errorHandler,f(t,j,o(this,j)),t.routes=this.routes,t},j=new WeakMap,Y=function(t,s,i){t=t.toUpperCase(),s=ie(this._basePath,s);const a={basePath:this._basePath,path:s,method:t,handler:i};this.router.add(t,s,[i,a]),this.routes.push(a)},De=function(t,s){if(t instanceof Error)return this.errorHandler(t,s);throw t},Re=function(t,s,i,a){if(a==="HEAD")return(async()=>new Response(null,await g(this,C,Re).call(this,t,s,i,"GET")))();const r=this.getPath(t,{env:i}),n=this.router.match(a,r),d=new zt(t,{path:r,matchResult:n,env:i,executionCtx:s,notFoundHandler:o(this,j)});if(n[0].length===1){let l;try{l=n[0][0][0][0](d,async()=>{d.res=await o(this,j).call(this,d)})}catch(u){return g(this,C,De).call(this,u,d)}return l instanceof Promise?l.then(u=>u||(d.finalized?d.res:o(this,j).call(this,d))).catch(u=>g(this,C,De).call(this,u,d)):l??o(this,j).call(this,d)}const c=Be(n[0],this.errorHandler,o(this,j));return(async()=>{try{const l=await c(d);if(!l.finalized)throw new Error("Context is not finalized. Did you forget to return a Response object or `await next()`?");return l.res}catch(l){return g(this,C,De).call(this,l,d)}})()},de),dt=[];function $t(e,t){const s=this.buildAllMatchers(),i=((a,r)=>{const n=s[a]||s[w],d=n[2][r];if(d)return d;const c=r.match(n[0]);if(!c)return[[],dt];const l=c.indexOf("",1);return[n[1][l],c]});return this.match=i,i(e,t)}var Oe="[^/]+",me=".*",ve="(?:|/.*)",re=Symbol(),qt=new Set(".\\+*[^]$()");function Gt(e,t){return e.length===1?t.length===1?e<t?-1:1:-1:t.length===1||e===me||e===ve?1:t===me||t===ve?-1:e===Oe?1:t===Oe?-1:e.length===t.length?e<t?-1:1:t.length-e.length}var X,Q,k,te,Wt=(te=class{constructor(){m(this,X);m(this,Q);m(this,k,Object.create(null))}insert(t,s,i,a,r){if(t.length===0){if(o(this,X)!==void 0)throw re;if(r)return;f(this,X,s);return}const[n,...d]=t,c=n==="*"?d.length===0?["","",me]:["","",Oe]:n==="/*"?["","",ve]:n.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);let l;if(c){const u=c[1];let p=c[2]||Oe;if(u&&c[2]&&(p===".*"||(p=p.replace(/^\((?!\?:)(?=[^)]+\)$)/,"(?:"),/\((?!\?:)/.test(p))))throw re;if(l=o(this,k)[p],!l){if(Object.keys(o(this,k)).some(v=>v!==me&&v!==ve))throw re;if(r)return;l=o(this,k)[p]=new te,u!==""&&f(l,Q,a.varIndex++)}!r&&u!==""&&i.push([u,o(l,Q)])}else if(l=o(this,k)[n],!l){if(Object.keys(o(this,k)).some(u=>u.length>1&&u!==me&&u!==ve))throw re;if(r)return;l=o(this,k)[n]=new te}l.insert(d,s,i,a,r)}buildRegExpStr(){const s=Object.keys(o(this,k)).sort(Gt).map(i=>{const a=o(this,k)[i];return(typeof o(a,Q)=="number"?`(${i})@${o(a,Q)}`:qt.has(i)?`\\${i}`:i)+a.buildRegExpStr()});return typeof o(this,X)=="number"&&s.unshift(`#${o(this,X)}`),s.length===0?"":s.length===1?s[0]:"(?:"+s.join("|")+")"}},X=new WeakMap,Q=new WeakMap,k=new WeakMap,te),je,Ce,Ye,Vt=(Ye=class{constructor(){m(this,je,{varIndex:0});m(this,Ce,new Wt)}insert(e,t,s){const i=[],a=[];for(let n=0;;){let d=!1;if(e=e.replace(/\{[^}]+\}/g,c=>{const l=`@\\${n}`;return a[n]=[l,c],n++,d=!0,l}),!d)break}const r=e.match(/(?::[^\/]+)|(?:\/\*$)|./g)||[];for(let n=a.length-1;n>=0;n--){const[d]=a[n];for(let c=r.length-1;c>=0;c--)if(r[c].indexOf(d)!==-1){r[c]=r[c].replace(d,a[n][1]);break}}return o(this,Ce).insert(r,t,i,o(this,je),s),i}buildRegExp(){let e=o(this,Ce).buildRegExpStr();if(e==="")return[/^$/,[],[]];let t=0;const s=[],i=[];return e=e.replace(/#(\d+)|@(\d+)|\.\*\$/g,(a,r,n)=>r!==void 0?(s[++t]=Number(r),"$()"):(n!==void 0&&(i[Number(n)]=++t),"")),[new RegExp(`^${e}`),s,i]}},je=new WeakMap,Ce=new WeakMap,Ye),Yt=[/^$/,[],Object.create(null)],Ie=Object.create(null);function ut(e){return Ie[e]??(Ie[e]=new RegExp(e==="*"?"":`^${e.replace(/\/\*$|([.\\+*[^\]$()])/g,(t,s)=>s?`\\${s}`:"(?:|/.*)")}$`))}function Jt(){Ie=Object.create(null)}function Kt(e){var l;const t=new Vt,s=[];if(e.length===0)return Yt;const i=e.map(u=>[!/\*|\/:/.test(u[0]),...u]).sort(([u,p],[v,y])=>u?1:v?-1:p.length-y.length),a=Object.create(null);for(let u=0,p=-1,v=i.length;u<v;u++){const[y,E,M]=i[u];y?a[E]=[M.map(([S])=>[S,Object.create(null)]),dt]:p++;let b;try{b=t.insert(E,p,y)}catch(S){throw S===re?new lt(E):S}y||(s[p]=M.map(([S,H])=>{const Ee=Object.create(null);for(H-=1;H>=0;H--){const[Se,P]=b[H];Ee[Se]=P}return[S,Ee]}))}const[r,n,d]=t.buildRegExp();for(let u=0,p=s.length;u<p;u++)for(let v=0,y=s[u].length;v<y;v++){const E=(l=s[u][v])==null?void 0:l[1];if(!E)continue;const M=Object.keys(E);for(let b=0,S=M.length;b<S;b++)E[M[b]]=d[E[M[b]]]}const c=[];for(const u in n)c[u]=s[n[u]];return[r,c,a]}function se(e,t){if(e){for(const s of Object.keys(e).sort((i,a)=>a.length-i.length))if(ut(s).test(t))return[...e[s]]}}var q,G,ke,pt,Je,Xt=(Je=class{constructor(){m(this,ke);h(this,"name","RegExpRouter");m(this,q);m(this,G);h(this,"match",$t);f(this,q,{[w]:Object.create(null)}),f(this,G,{[w]:Object.create(null)})}add(e,t,s){var d;const i=o(this,q),a=o(this,G);if(!i||!a)throw new Error(ot);i[e]||[i,a].forEach(c=>{c[e]=Object.create(null),Object.keys(c[w]).forEach(l=>{c[e][l]=[...c[w][l]]})}),t==="/*"&&(t="*");const r=(t.match(/\/:/g)||[]).length;if(/\*$/.test(t)){const c=ut(t);e===w?Object.keys(i).forEach(l=>{var u;(u=i[l])[t]||(u[t]=se(i[l],t)||se(i[w],t)||[])}):(d=i[e])[t]||(d[t]=se(i[e],t)||se(i[w],t)||[]),Object.keys(i).forEach(l=>{(e===w||e===l)&&Object.keys(i[l]).forEach(u=>{c.test(u)&&i[l][u].push([s,r])})}),Object.keys(a).forEach(l=>{(e===w||e===l)&&Object.keys(a[l]).forEach(u=>c.test(u)&&a[l][u].push([s,r]))});return}const n=et(t)||[t];for(let c=0,l=n.length;c<l;c++){const u=n[c];Object.keys(a).forEach(p=>{var v;(e===w||e===p)&&((v=a[p])[u]||(v[u]=[...se(i[p],u)||se(i[w],u)||[]]),a[p][u].push([s,r-l+c+1]))})}}buildAllMatchers(){const e=Object.create(null);return Object.keys(o(this,G)).concat(Object.keys(o(this,q))).forEach(t=>{e[t]||(e[t]=g(this,ke,pt).call(this,t))}),f(this,q,f(this,G,void 0)),Jt(),e}},q=new WeakMap,G=new WeakMap,ke=new WeakSet,pt=function(e){const t=[];let s=e===w;return[o(this,q),o(this,G)].forEach(i=>{const a=i[e]?Object.keys(i[e]).map(r=>[r,i[e][r]]):[];a.length!==0?(s||(s=!0),t.push(...a)):e!==w&&t.push(...Object.keys(i[w]).map(r=>[r,i[w][r]]))}),s?Kt(t):null},Je),W,z,Ke,Qt=(Ke=class{constructor(e){h(this,"name","SmartRouter");m(this,W,[]);m(this,z,[]);f(this,W,e.routers)}add(e,t,s){if(!o(this,z))throw new Error(ot);o(this,z).push([e,t,s])}match(e,t){if(!o(this,z))throw new Error("Fatal error");const s=o(this,W),i=o(this,z),a=s.length;let r=0,n;for(;r<a;r++){const d=s[r];try{for(let c=0,l=i.length;c<l;c++)d.add(...i[c]);n=d.match(e,t)}catch(c){if(c instanceof lt)continue;throw c}this.match=d.match.bind(d),f(this,W,[d]),f(this,z,void 0);break}if(r===a)throw new Error("Fatal error");return this.name=`SmartRouter + ${this.activeRouter.name}`,n}get activeRouter(){if(o(this,z)||o(this,W).length!==1)throw new Error("No active router has been determined yet.");return o(this,W)[0]}},W=new WeakMap,z=new WeakMap,Ke),he=Object.create(null),V,D,Z,ue,A,U,J,pe,Zt=(pe=class{constructor(t,s,i){m(this,U);m(this,V);m(this,D);m(this,Z);m(this,ue,0);m(this,A,he);if(f(this,D,i||Object.create(null)),f(this,V,[]),t&&s){const a=Object.create(null);a[t]={handler:s,possibleKeys:[],score:0},f(this,V,[a])}f(this,Z,[])}insert(t,s,i){f(this,ue,++He(this,ue)._);let a=this;const r=Rt(s),n=[];for(let d=0,c=r.length;d<c;d++){const l=r[d],u=r[d+1],p=jt(l,u),v=Array.isArray(p)?p[0]:l;if(v in o(a,D)){a=o(a,D)[v],p&&n.push(p[1]);continue}o(a,D)[v]=new pe,p&&(o(a,Z).push(p),n.push(p[1])),a=o(a,D)[v]}return o(a,V).push({[t]:{handler:i,possibleKeys:n.filter((d,c,l)=>l.indexOf(d)===c),score:o(this,ue)}}),a}search(t,s){var c;const i=[];f(this,A,he);let r=[this];const n=Qe(s),d=[];for(let l=0,u=n.length;l<u;l++){const p=n[l],v=l===u-1,y=[];for(let E=0,M=r.length;E<M;E++){const b=r[E],S=o(b,D)[p];S&&(f(S,A,o(b,A)),v?(o(S,D)["*"]&&i.push(...g(this,U,J).call(this,o(S,D)["*"],t,o(b,A))),i.push(...g(this,U,J).call(this,S,t,o(b,A)))):y.push(S));for(let H=0,Ee=o(b,Z).length;H<Ee;H++){const Se=o(b,Z)[H],P=o(b,A)===he?{}:{...o(b,A)};if(Se==="*"){const B=o(b,D)["*"];B&&(i.push(...g(this,U,J).call(this,B,t,o(b,A))),f(B,A,P),y.push(B));continue}const[gt,Ue,fe]=Se;if(!p&&!(fe instanceof RegExp))continue;const T=o(b,D)[gt],bt=n.slice(l).join("/");if(fe instanceof RegExp){const B=fe.exec(bt);if(B){if(P[Ue]=B[0],i.push(...g(this,U,J).call(this,T,t,o(b,A),P)),Object.keys(o(T,D)).length){f(T,A,P);const Me=((c=B[0].match(/\//))==null?void 0:c.length)??0;(d[Me]||(d[Me]=[])).push(T)}continue}}(fe===!0||fe.test(p))&&(P[Ue]=p,v?(i.push(...g(this,U,J).call(this,T,t,P,o(b,A))),o(T,D)["*"]&&i.push(...g(this,U,J).call(this,o(T,D)["*"],t,P,o(b,A)))):(f(T,A,P),y.push(T)))}}r=y.concat(d.shift()??[])}return i.length>1&&i.sort((l,u)=>l.score-u.score),[i.map(({handler:l,params:u})=>[l,u])]}},V=new WeakMap,D=new WeakMap,Z=new WeakMap,ue=new WeakMap,A=new WeakMap,U=new WeakSet,J=function(t,s,i,a){const r=[];for(let n=0,d=o(t,V).length;n<d;n++){const c=o(t,V)[n],l=c[s]||c[w],u={};if(l!==void 0&&(l.params=Object.create(null),r.push(l),i!==he||a&&a!==he))for(let p=0,v=l.possibleKeys.length;p<v;p++){const y=l.possibleKeys[p],E=u[l.score];l.params[y]=a!=null&&a[y]&&!E?a[y]:i[y]??(a==null?void 0:a[y]),u[l.score]=!0}}return r},pe),ee,Xe,es=(Xe=class{constructor(){h(this,"name","TrieRouter");m(this,ee);f(this,ee,new Zt)}add(e,t,s){const i=et(t);if(i){for(let a=0,r=i.length;a<r;a++)o(this,ee).insert(e,i[a],s);return}o(this,ee).insert(e,t,s)}match(e,t){return o(this,ee).search(e,t)}},ee=new WeakMap,Xe),ft=class extends Nt{constructor(e={}){super(e),this.router=e.router??new Qt({routers:[new Xt,new es]})}},ts=e=>{const s={...{origin:"*",allowMethods:["GET","HEAD","PUT","POST","DELETE","PATCH"],allowHeaders:[],exposeHeaders:[]},...e},i=(r=>typeof r=="string"?r==="*"?()=>r:n=>r===n?n:null:typeof r=="function"?r:n=>r.includes(n)?n:null)(s.origin),a=(r=>typeof r=="function"?r:Array.isArray(r)?()=>r:()=>[])(s.allowMethods);return async function(n,d){var u;function c(p,v){n.res.headers.set(p,v)}const l=await i(n.req.header("origin")||"",n);if(l&&c("Access-Control-Allow-Origin",l),s.credentials&&c("Access-Control-Allow-Credentials","true"),(u=s.exposeHeaders)!=null&&u.length&&c("Access-Control-Expose-Headers",s.exposeHeaders.join(",")),n.req.method==="OPTIONS"){s.origin!=="*"&&c("Vary","Origin"),s.maxAge!=null&&c("Access-Control-Max-Age",s.maxAge.toString());const p=await a(n.req.header("origin")||"",n);p.length&&c("Access-Control-Allow-Methods",p.join(","));let v=s.allowHeaders;if(!(v!=null&&v.length)){const y=n.req.header("Access-Control-Request-Headers");y&&(v=y.split(/\s*,\s*/))}return v!=null&&v.length&&(c("Access-Control-Allow-Headers",v.join(",")),n.res.headers.append("Vary","Access-Control-Request-Headers")),n.res.headers.delete("Content-Length"),n.res.headers.delete("Content-Type"),new Response(null,{headers:n.res.headers,status:204,statusText:"No Content"})}await d(),s.origin!=="*"&&n.header("Vary","Origin",{append:!0})}},ss=/^\s*(?:text\/(?!event-stream(?:[;\s]|$))[^;\s]+|application\/(?:javascript|json|xml|xml-dtd|ecmascript|dart|postscript|rtf|tar|toml|vnd\.dart|vnd\.ms-fontobject|vnd\.ms-opentype|wasm|x-httpd-php|x-javascript|x-ns-proxy-autoconfig|x-sh|x-tar|x-virtualbox-hdd|x-virtualbox-ova|x-virtualbox-ovf|x-virtualbox-vbox|x-virtualbox-vdi|x-virtualbox-vhd|x-virtualbox-vmdk|x-www-form-urlencoded)|font\/(?:otf|ttf)|image\/(?:bmp|vnd\.adobe\.photoshop|vnd\.microsoft\.icon|vnd\.ms-dds|x-icon|x-ms-bmp)|message\/rfc822|model\/gltf-binary|x-shader\/x-fragment|x-shader\/x-vertex|[^;\s]+?\+(?:json|text|xml|yaml))(?:[;\s]|$)/i,qe=(e,t=as)=>{const s=/\.([a-zA-Z0-9]+?)$/,i=e.match(s);if(!i)return;let a=t[i[1]];return a&&a.startsWith("text")&&(a+="; charset=utf-8"),a},is={aac:"audio/aac",avi:"video/x-msvideo",avif:"image/avif",av1:"video/av1",bin:"application/octet-stream",bmp:"image/bmp",css:"text/css",csv:"text/csv",eot:"application/vnd.ms-fontobject",epub:"application/epub+zip",gif:"image/gif",gz:"application/gzip",htm:"text/html",html:"text/html",ico:"image/x-icon",ics:"text/calendar",jpeg:"image/jpeg",jpg:"image/jpeg",js:"text/javascript",json:"application/json",jsonld:"application/ld+json",map:"application/json",mid:"audio/x-midi",midi:"audio/x-midi",mjs:"text/javascript",mp3:"audio/mpeg",mp4:"video/mp4",mpeg:"video/mpeg",oga:"audio/ogg",ogv:"video/ogg",ogx:"application/ogg",opus:"audio/opus",otf:"font/otf",pdf:"application/pdf",png:"image/png",rtf:"application/rtf",svg:"image/svg+xml",tif:"image/tiff",tiff:"image/tiff",ts:"video/mp2t",ttf:"font/ttf",txt:"text/plain",wasm:"application/wasm",webm:"video/webm",weba:"audio/webm",webmanifest:"application/manifest+json",webp:"image/webp",woff:"font/woff",woff2:"font/woff2",xhtml:"application/xhtml+xml",xml:"application/xml",zip:"application/zip","3gp":"video/3gpp","3g2":"video/3gpp2",gltf:"model/gltf+json",glb:"model/gltf-binary"},as=is,rs=(...e)=>{let t=e.filter(a=>a!=="").join("/");t=t.replace(new RegExp("(?<=\\/)\\/+","g"),"");const s=t.split("/"),i=[];for(const a of s)a===".."&&i.length>0&&i.at(-1)!==".."?i.pop():a!=="."&&i.push(a);return i.join("/")||"."},ht={br:".br",zstd:".zst",gzip:".gz"},ns=Object.keys(ht),os="index.html",ls=e=>{const t=e.root??"./",s=e.path,i=e.join??rs;return async(a,r)=>{var u,p,v,y;if(a.finalized)return r();let n;if(e.path)n=e.path;else try{if(n=decodeURIComponent(a.req.path),/(?:^|[\/\\])\.\.(?:$|[\/\\])/.test(n))throw new Error}catch{return await((u=e.onNotFound)==null?void 0:u.call(e,a.req.path,a)),r()}let d=i(t,!s&&e.rewriteRequestPath?e.rewriteRequestPath(n):n);e.isDir&&await e.isDir(d)&&(d=i(d,os));const c=e.getContent;let l=await c(d,a);if(l instanceof Response)return a.newResponse(l.body,l);if(l){const E=e.mimes&&qe(d,e.mimes)||qe(d);if(a.header("Content-Type",E||"application/octet-stream"),e.precompressed&&(!E||ss.test(E))){const M=new Set((p=a.req.header("Accept-Encoding"))==null?void 0:p.split(",").map(b=>b.trim()));for(const b of ns){if(!M.has(b))continue;const S=await c(d+ht[b],a);if(S){l=S,a.header("Content-Encoding",b),a.header("Vary","Accept-Encoding",{append:!0});break}}}return await((v=e.onFound)==null?void 0:v.call(e,d,a)),a.body(l)}await((y=e.onNotFound)==null?void 0:y.call(e,d,a)),await r()}},cs=async(e,t)=>{let s;t&&t.manifest?typeof t.manifest=="string"?s=JSON.parse(t.manifest):s=t.manifest:typeof __STATIC_CONTENT_MANIFEST=="string"?s=JSON.parse(__STATIC_CONTENT_MANIFEST):s=__STATIC_CONTENT_MANIFEST;let i;t&&t.namespace?i=t.namespace:i=__STATIC_CONTENT;const a=s[e]||e;if(!a)return null;const r=await i.get(a,{type:"stream"});return r||null},ds=e=>async function(s,i){return ls({...e,getContent:async r=>cs(r,{manifest:e.manifest,namespace:e.namespace?e.namespace:s.env?s.env.__STATIC_CONTENT:void 0})})(s,i)},us=e=>ds(e);const x=new ft;x.use("/api/*",ts());x.use("/static/*",us({root:"./public"}));x.get("/api/guest/:room",async e=>{const{DB:t}=e.env,s=e.req.param("room");try{const i=await t.prepare(`
      SELECT * FROM guests 
      WHERE room_number = ? 
      AND date(check_out) >= date('now')
      ORDER BY check_in DESC LIMIT 1
    `).bind(s).first();return i?e.json(i):e.json({error:"Guest not found"},404)}catch{return e.json({error:"Database error"},500)}});x.get("/api/services",async e=>{const{DB:t}=e.env,s=e.req.query("category");e.req.query("time");try{let i="SELECT * FROM services WHERE is_active = 1";const a=[];s&&s!=="all"&&(i+=" AND category = ?",a.push(s)),i+=" ORDER BY category, name_fr";const r=a.length>0?t.prepare(i).bind(...a):t.prepare(i),{results:n}=await r.all();return e.json(n||[])}catch{return e.json({error:"Database error"},500)}});x.post("/api/orders",async e=>{const{DB:t}=e.env,{guest_id:s,service_id:i,quantity:a,special_requests:r}=await e.req.json();try{const n=await t.prepare(`
      SELECT price FROM services WHERE id = ?
    `).bind(i).first();if(!n)return e.json({error:"Service not found"},404);const d=n.price*(a||1),c=await t.prepare(`
      INSERT INTO orders (guest_id, service_id, quantity, total_price, status, special_requests)
      VALUES (?, ?, ?, ?, 'pending', ?)
    `).bind(s,i,a||1,d,r||null).run();return await t.prepare(`
      INSERT INTO interactions (guest_id, service_id, action_type, time_of_day)
      VALUES (?, ?, 'order', ?)
    `).bind(s,i,mt()).run(),e.json({success:!0,order_id:c.meta.last_row_id,total_price:d})}catch(n){return console.error("Order error:",n),e.json({error:"Failed to create order"},500)}});x.post("/api/interactions",async e=>{const{DB:t}=e.env,{guest_id:s,service_id:i,action_type:a}=await e.req.json();try{return await t.prepare(`
      INSERT INTO interactions (guest_id, service_id, action_type, time_of_day)
      VALUES (?, ?, ?, ?)
    `).bind(s,i||null,a,mt()).run(),e.json({success:!0})}catch{return e.json({error:"Failed to log interaction"},500)}});x.get("/api/admin/stats",async e=>{const{DB:t}=e.env;try{const s=await t.prepare(`
      SELECT COUNT(*) as count FROM interactions
    `).first(),i=await t.prepare(`
      SELECT COUNT(*) as count FROM orders
    `).first(),a=await t.prepare(`
      SELECT SUM(total_price) as total FROM orders WHERE status IN ('completed', 'pending')
    `).first(),r=s.count>0?(i.count/s.count*100).toFixed(2):0,n=i.count>0?(a.total/i.count).toFixed(2):0;return e.json({total_interactions:s.count||0,total_orders:i.count||0,total_revenue:a.total||0,conversion_rate:parseFloat(r),avg_order_value:parseFloat(n)})}catch(s){return console.error("Stats error:",s),e.json({error:"Failed to fetch stats"},500)}});x.get("/api/admin/top-services",async e=>{const{DB:t}=e.env;try{const{results:s}=await t.prepare(`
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
                        <div style="font-size: 36px; font-weight: bold; color: #DC3545;">38 000 $</div>
                        <div style="font-size: 12px; color: #666666;">Revenus mensuels</div>
                    </div>
                    <div style="text-align: center; padding: 24px;">
                        <div style="font-size: 14px; color: #666666; margin-bottom: 8px;">DIFFÉRENCE</div>
                        <div style="font-size: 48px; font-weight: bold; color: #28A745;">
                            +14 000 $
                        </div>
                        <div style="font-size: 16px; color: #28A745; font-weight: 600;">
                            <i class="fas fa-arrow-up"></i> +36.8%
                        </div>
                    </div>
                    <div style="text-align: center; padding: 24px; background: #E8F5E9; border-radius: 8px;">
                        <div style="font-size: 14px; color: #666666; margin-bottom: 8px;">APRÈS (avec miroir)</div>
                        <div style="font-size: 36px; font-weight: bold; color: #28A745;">52 000 $</div>
                        <div style="font-size: 12px; color: #666666;">Revenus mensuels</div>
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
                    <div style="font-size: 72px; font-weight: bold; color: #28A745; margin-bottom: 16px;">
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
                            <div style="font-size: 24px; font-weight: bold; color: #003D7A;">2 910</div>
                            <div style="font-size: 14px; color: #666666;">Interactions/mois</div>
                        </div>
                        <div>
                            <div style="font-size: 24px; font-weight: bold; color: #003D7A;">18 $</div>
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
                labels: personasData.map(p => p.type),
                datasets: [{
                    data: personasData.map(p => p.percentage),
                    backgroundColor: [
                        chartColors.primary,
                        chartColors.secondary,
                        chartColors.accent,
                        chartColors.success,
                        chartColors.warning
                    ],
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
        <div class="card">
            <div class="card-body" style="text-align: center; padding: 48px;">
                <i class="fas fa-concierge-bell" style="font-size: 72px; color: #003D7A; margin-bottom: 24px;"></i>
                <div style="font-size: 32px; font-weight: bold; color: #003D7A; margin-bottom: 12px;">Top 10 Services</div>
                <div style="font-size: 18px; color: #666666;">Données disponibles - En construction</div>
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
  `));x.get("/admin/satisfaction",e=>e.html(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Satisfaction Client - Hilo Smart Mirror Admin</title>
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
            <li><a href="/admin/satisfaction" class="active"><i class="fas fa-star"></i><span>Satisfaction Client</span></a></li>
            <li><a href="/admin/predictions"><i class="fas fa-brain"></i><span>Prédictions & ML</span></a></li>
            <li><a href="/admin/mirrors"><i class="fas fa-tablet-alt"></i><span>Statut Miroirs</span></a></li>
            <li><a href="/admin/users"><i class="fas fa-users"></i><span>Utilisateurs</span></a></li>
            <li><a href="/admin/settings"><i class="fas fa-cog"></i><span>Paramètres</span></a></li>
        </ul>
    </nav>
    <main class="main-content">
        <h1>Satisfaction Client</h1>
        <div class="card">
            <div class="card-body" style="text-align: center; padding: 48px;">
                <div style="font-size: 72px; font-weight: bold; color: #28A745; margin-bottom: 16px;">4.3/5</div>
                <div style="font-size: 24px; color: #666666; margin-bottom: 32px;">Satisfaction Moyenne (30 jours)</div>
                <div class="kpi-grid" style="grid-template-columns: repeat(3, 1fr); max-width: 800px; margin: 0 auto;">
                    <div>
                        <div style="font-size: 20px; font-weight: bold; color: #003D7A;">2 910</div>
                        <div style="font-size: 14px; color: #666666;">Évaluations</div>
                    </div>
                    <div>
                        <div style="font-size: 20px; font-weight: bold; color: #28A745;">+0.2</div>
                        <div style="font-size: 14px; color: #666666;">vs période précédente</div>
                    </div>
                    <div>
                        <div style="font-size: 20px; font-weight: bold; color: #003D7A;">92%</div>
                        <div style="font-size: 14px; color: #666666;">Taux de réponse</div>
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
                <a href="#" class="btn btn-sm btn-primary">Voir Liste Complète</a>
            </div>
            <div class="card-body" style="text-align: center; padding: 32px;">
                <div style="font-size: 16px; color: #666666;">Données disponibles dans mirrors.json (150 entrées)</div>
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
  `));function mt(){const e=new Date().getHours();return e>=5&&e<12?"morning":e>=12&&e<17?"afternoon":e>=17&&e<22?"evening":"night"}const Ge=new ft,ps=Object.assign({"/src/index.tsx":x});let vt=!1;for(const[,e]of Object.entries(ps))e&&(Ge.all("*",t=>{let s;try{s=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,s)}),Ge.notFound(t=>{let s;try{s=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,s)}),vt=!0);if(!vt)throw new Error("Can't import modules from ['/src/index.ts','/src/index.tsx','/app/server.ts']");export{Ge as default};

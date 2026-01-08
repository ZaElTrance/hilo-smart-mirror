var yt=Object.defineProperty;var Oe=e=>{throw TypeError(e)};var bt=(e,t,i)=>t in e?yt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var m=(e,t,i)=>bt(e,typeof t!="symbol"?t+"":t,i),Me=(e,t,i)=>t.has(e)||Oe("Cannot "+i);var o=(e,t,i)=>(Me(e,t,"read from private field"),i?i.call(e):t.get(e)),h=(e,t,i)=>t.has(e)?Oe("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,i),f=(e,t,i,a)=>(Me(e,t,"write to private field"),a?a.call(e,i):t.set(e,i),i),g=(e,t,i)=>(Me(e,t,"access private method"),i);var Le=(e,t,i,a)=>({set _(s){f(e,t,s,i)},get _(){return o(e,t,a)}});var Ue=(e,t,i)=>(a,s)=>{let r=-1;return n(0);async function n(c){if(c<=r)throw new Error("next() called multiple times");r=c;let d,l=!1,p;if(e[c]?(p=e[c][0][0],a.req.routeIndex=c):p=c===e.length&&s||void 0,p)try{d=await p(a,()=>n(c+1))}catch(u){if(u instanceof Error&&t)a.error=u,d=await t(u,a),l=!0;else throw u}else a.finalized===!1&&i&&(d=await i(a));return d&&(a.finalized===!1||l)&&(a.res=d),a}},xt=Symbol(),Ct=async(e,t=Object.create(null))=>{const{all:i=!1,dot:a=!1}=t,r=(e instanceof at?e.raw.headers:e.headers).get("Content-Type");return r!=null&&r.startsWith("multipart/form-data")||r!=null&&r.startsWith("application/x-www-form-urlencoded")?wt(e,{all:i,dot:a}):{}};async function wt(e,t){const i=await e.formData();return i?Et(i,t):{}}function Et(e,t){const i=Object.create(null);return e.forEach((a,s)=>{t.all||s.endsWith("[]")?At(i,s,a):i[s]=a}),t.dot&&Object.entries(i).forEach(([a,s])=>{a.includes(".")&&(St(i,a,s),delete i[a])}),i}var At=(e,t,i)=>{e[t]!==void 0?Array.isArray(e[t])?e[t].push(i):e[t]=[e[t],i]:t.endsWith("[]")?e[t]=[i]:e[t]=i},St=(e,t,i)=>{let a=e;const s=t.split(".");s.forEach((r,n)=>{n===s.length-1?a[r]=i:((!a[r]||typeof a[r]!="object"||Array.isArray(a[r])||a[r]instanceof File)&&(a[r]=Object.create(null)),a=a[r])})},Xe=e=>{const t=e.split("/");return t[0]===""&&t.shift(),t},Ft=e=>{const{groups:t,path:i}=Dt(e),a=Xe(i);return kt(a,t)},Dt=e=>{const t=[];return e=e.replace(/\{[^}]+\}/g,(i,a)=>{const s=`@${a}`;return t.push([s,i]),s}),{groups:t,path:e}},kt=(e,t)=>{for(let i=t.length-1;i>=0;i--){const[a]=t[i];for(let s=e.length-1;s>=0;s--)if(e[s].includes(a)){e[s]=e[s].replace(a,t[i][1]);break}}return e},Se={},Rt=(e,t)=>{if(e==="*")return"*";const i=e.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);if(i){const a=`${e}#${t}`;return Se[a]||(i[2]?Se[a]=t&&t[0]!==":"&&t[0]!=="*"?[a,i[1],new RegExp(`^${i[2]}(?=/${t})`)]:[e,i[1],new RegExp(`^${i[2]}$`)]:Se[a]=[e,i[1],!0]),Se[a]}return null},Te=(e,t)=>{try{return t(e)}catch{return e.replace(/(?:%[0-9A-Fa-f]{2})+/g,i=>{try{return t(i)}catch{return i}})}},It=e=>Te(e,decodeURI),Qe=e=>{const t=e.url,i=t.indexOf("/",t.indexOf(":")+4);let a=i;for(;a<t.length;a++){const s=t.charCodeAt(a);if(s===37){const r=t.indexOf("?",a),n=t.slice(i,r===-1?void 0:r);return It(n.includes("%25")?n.replace(/%25/g,"%2525"):n)}else if(s===63)break}return t.slice(i,a)},_t=e=>{const t=Qe(e);return t.length>1&&t.at(-1)==="/"?t.slice(0,-1):t},ae=(e,t,...i)=>(i.length&&(t=ae(t,...i)),`${(e==null?void 0:e[0])==="/"?"":"/"}${e}${t==="/"?"":`${(e==null?void 0:e.at(-1))==="/"?"":"/"}${(t==null?void 0:t[0])==="/"?t.slice(1):t}`}`),et=e=>{if(e.charCodeAt(e.length-1)!==63||!e.includes(":"))return null;const t=e.split("/"),i=[];let a="";return t.forEach(s=>{if(s!==""&&!/\:/.test(s))a+="/"+s;else if(/\:/.test(s))if(/\?/.test(s)){i.length===0&&a===""?i.push("/"):i.push(a);const r=s.replace("?","");a+="/"+r,i.push(a)}else a+="/"+s}),i.filter((s,r,n)=>n.indexOf(s)===r)},Pe=e=>/[%+]/.test(e)?(e.indexOf("+")!==-1&&(e=e.replace(/\+/g," ")),e.indexOf("%")!==-1?Te(e,it):e):e,tt=(e,t,i)=>{let a;if(!i&&t&&!/[%+]/.test(t)){let n=e.indexOf("?",8);if(n===-1)return;for(e.startsWith(t,n+1)||(n=e.indexOf(`&${t}`,n+1));n!==-1;){const c=e.charCodeAt(n+t.length+1);if(c===61){const d=n+t.length+2,l=e.indexOf("&",d);return Pe(e.slice(d,l===-1?void 0:l))}else if(c==38||isNaN(c))return"";n=e.indexOf(`&${t}`,n+1)}if(a=/[%+]/.test(e),!a)return}const s={};a??(a=/[%+]/.test(e));let r=e.indexOf("?",8);for(;r!==-1;){const n=e.indexOf("&",r+1);let c=e.indexOf("=",r);c>n&&n!==-1&&(c=-1);let d=e.slice(r+1,c===-1?n===-1?void 0:n:c);if(a&&(d=Pe(d)),r=n,d==="")continue;let l;c===-1?l="":(l=e.slice(c+1,n===-1?void 0:n),a&&(l=Pe(l))),i?(s[d]&&Array.isArray(s[d])||(s[d]=[]),s[d].push(l)):s[d]??(s[d]=l)}return t?s[t]:s},jt=tt,Mt=(e,t)=>tt(e,t,!0),it=decodeURIComponent,He=e=>Te(e,it),ne,k,O,st,rt,$e,H,We,at=(We=class{constructor(e,t="/",i=[[]]){h(this,O);m(this,"raw");h(this,ne);h(this,k);m(this,"routeIndex",0);m(this,"path");m(this,"bodyCache",{});h(this,H,e=>{const{bodyCache:t,raw:i}=this,a=t[e];if(a)return a;const s=Object.keys(t)[0];return s?t[s].then(r=>(s==="json"&&(r=JSON.stringify(r)),new Response(r)[e]())):t[e]=i[e]()});this.raw=e,this.path=t,f(this,k,i),f(this,ne,{})}param(e){return e?g(this,O,st).call(this,e):g(this,O,rt).call(this)}query(e){return jt(this.url,e)}queries(e){return Mt(this.url,e)}header(e){if(e)return this.raw.headers.get(e)??void 0;const t={};return this.raw.headers.forEach((i,a)=>{t[a]=i}),t}async parseBody(e){var t;return(t=this.bodyCache).parsedBody??(t.parsedBody=await Ct(this,e))}json(){return o(this,H).call(this,"text").then(e=>JSON.parse(e))}text(){return o(this,H).call(this,"text")}arrayBuffer(){return o(this,H).call(this,"arrayBuffer")}blob(){return o(this,H).call(this,"blob")}formData(){return o(this,H).call(this,"formData")}addValidatedData(e,t){o(this,ne)[e]=t}valid(e){return o(this,ne)[e]}get url(){return this.raw.url}get method(){return this.raw.method}get[xt](){return o(this,k)}get matchedRoutes(){return o(this,k)[0].map(([[,e]])=>e)}get routePath(){return o(this,k)[0].map(([[,e]])=>e)[this.routeIndex].path}},ne=new WeakMap,k=new WeakMap,O=new WeakSet,st=function(e){const t=o(this,k)[0][this.routeIndex][1][e],i=g(this,O,$e).call(this,t);return i&&/\%/.test(i)?He(i):i},rt=function(){const e={},t=Object.keys(o(this,k)[0][this.routeIndex][1]);for(const i of t){const a=g(this,O,$e).call(this,o(this,k)[0][this.routeIndex][1][i]);a!==void 0&&(e[i]=/\%/.test(a)?He(a):a)}return e},$e=function(e){return o(this,k)[1]?o(this,k)[1][e]:e},H=new WeakMap,We),Pt={Stringify:1},nt=async(e,t,i,a,s)=>{typeof e=="object"&&!(e instanceof String)&&(e instanceof Promise||(e=e.toString()),e instanceof Promise&&(e=await e));const r=e.callbacks;return r!=null&&r.length?(s?s[0]+=e:s=[e],Promise.all(r.map(c=>c({phase:t,buffer:s,context:a}))).then(c=>Promise.all(c.filter(Boolean).map(d=>nt(d,t,!1,a,s))).then(()=>s[0]))):Promise.resolve(e)},zt="text/plain; charset=UTF-8",ze=(e,t)=>({"Content-Type":e,...t}),ge,ye,z,oe,$,D,be,le,de,Y,xe,Ce,N,se,Ve,$t=(Ve=class{constructor(e,t){h(this,N);h(this,ge);h(this,ye);m(this,"env",{});h(this,z);m(this,"finalized",!1);m(this,"error");h(this,oe);h(this,$);h(this,D);h(this,be);h(this,le);h(this,de);h(this,Y);h(this,xe);h(this,Ce);m(this,"render",(...e)=>(o(this,le)??f(this,le,t=>this.html(t)),o(this,le).call(this,...e)));m(this,"setLayout",e=>f(this,be,e));m(this,"getLayout",()=>o(this,be));m(this,"setRenderer",e=>{f(this,le,e)});m(this,"header",(e,t,i)=>{this.finalized&&f(this,D,new Response(o(this,D).body,o(this,D)));const a=o(this,D)?o(this,D).headers:o(this,Y)??f(this,Y,new Headers);t===void 0?a.delete(e):i!=null&&i.append?a.append(e,t):a.set(e,t)});m(this,"status",e=>{f(this,oe,e)});m(this,"set",(e,t)=>{o(this,z)??f(this,z,new Map),o(this,z).set(e,t)});m(this,"get",e=>o(this,z)?o(this,z).get(e):void 0);m(this,"newResponse",(...e)=>g(this,N,se).call(this,...e));m(this,"body",(e,t,i)=>g(this,N,se).call(this,e,t,i));m(this,"text",(e,t,i)=>!o(this,Y)&&!o(this,oe)&&!t&&!i&&!this.finalized?new Response(e):g(this,N,se).call(this,e,t,ze(zt,i)));m(this,"json",(e,t,i)=>g(this,N,se).call(this,JSON.stringify(e),t,ze("application/json",i)));m(this,"html",(e,t,i)=>{const a=s=>g(this,N,se).call(this,s,t,ze("text/html; charset=UTF-8",i));return typeof e=="object"?nt(e,Pt.Stringify,!1,{}).then(a):a(e)});m(this,"redirect",(e,t)=>{const i=String(e);return this.header("Location",/[^\x00-\xFF]/.test(i)?encodeURI(i):i),this.newResponse(null,t??302)});m(this,"notFound",()=>(o(this,de)??f(this,de,()=>new Response),o(this,de).call(this,this)));f(this,ge,e),t&&(f(this,$,t.executionCtx),this.env=t.env,f(this,de,t.notFoundHandler),f(this,Ce,t.path),f(this,xe,t.matchResult))}get req(){return o(this,ye)??f(this,ye,new at(o(this,ge),o(this,Ce),o(this,xe))),o(this,ye)}get event(){if(o(this,$)&&"respondWith"in o(this,$))return o(this,$);throw Error("This context has no FetchEvent")}get executionCtx(){if(o(this,$))return o(this,$);throw Error("This context has no ExecutionContext")}get res(){return o(this,D)||f(this,D,new Response(null,{headers:o(this,Y)??f(this,Y,new Headers)}))}set res(e){if(o(this,D)&&e){e=new Response(e.body,e);for(const[t,i]of o(this,D).headers.entries())if(t!=="content-type")if(t==="set-cookie"){const a=o(this,D).headers.getSetCookie();e.headers.delete("set-cookie");for(const s of a)e.headers.append("set-cookie",s)}else e.headers.set(t,i)}f(this,D,e),this.finalized=!0}get var(){return o(this,z)?Object.fromEntries(o(this,z)):{}}},ge=new WeakMap,ye=new WeakMap,z=new WeakMap,oe=new WeakMap,$=new WeakMap,D=new WeakMap,be=new WeakMap,le=new WeakMap,de=new WeakMap,Y=new WeakMap,xe=new WeakMap,Ce=new WeakMap,N=new WeakSet,se=function(e,t,i){const a=o(this,D)?new Headers(o(this,D).headers):o(this,Y)??new Headers;if(typeof t=="object"&&"headers"in t){const r=t.headers instanceof Headers?t.headers:new Headers(t.headers);for(const[n,c]of r)n.toLowerCase()==="set-cookie"?a.append(n,c):a.set(n,c)}if(i)for(const[r,n]of Object.entries(i))if(typeof n=="string")a.set(r,n);else{a.delete(r);for(const c of n)a.append(r,c)}const s=typeof t=="number"?t:(t==null?void 0:t.status)??o(this,oe);return new Response(e,{status:s,headers:a})},Ve),C="ALL",Tt="all",Bt=["get","post","put","delete","options","patch"],ot="Can not add a route since the matcher is already built.",lt=class extends Error{},Ot="__COMPOSED_HANDLER",Lt=e=>e.text("404 Not Found",404),Ne=(e,t)=>{if("getResponse"in e){const i=e.getResponse();return t.newResponse(i.body,i)}return console.error(e),t.text("Internal Server Error",500)},R,w,dt,I,K,Fe,De,ce,Ut=(ce=class{constructor(t={}){h(this,w);m(this,"get");m(this,"post");m(this,"put");m(this,"delete");m(this,"options");m(this,"patch");m(this,"all");m(this,"on");m(this,"use");m(this,"router");m(this,"getPath");m(this,"_basePath","/");h(this,R,"/");m(this,"routes",[]);h(this,I,Lt);m(this,"errorHandler",Ne);m(this,"onError",t=>(this.errorHandler=t,this));m(this,"notFound",t=>(f(this,I,t),this));m(this,"fetch",(t,...i)=>g(this,w,De).call(this,t,i[1],i[0],t.method));m(this,"request",(t,i,a,s)=>t instanceof Request?this.fetch(i?new Request(t,i):t,a,s):(t=t.toString(),this.fetch(new Request(/^https?:\/\//.test(t)?t:`http://localhost${ae("/",t)}`,i),a,s)));m(this,"fire",()=>{addEventListener("fetch",t=>{t.respondWith(g(this,w,De).call(this,t.request,t,void 0,t.request.method))})});[...Bt,Tt].forEach(r=>{this[r]=(n,...c)=>(typeof n=="string"?f(this,R,n):g(this,w,K).call(this,r,o(this,R),n),c.forEach(d=>{g(this,w,K).call(this,r,o(this,R),d)}),this)}),this.on=(r,n,...c)=>{for(const d of[n].flat()){f(this,R,d);for(const l of[r].flat())c.map(p=>{g(this,w,K).call(this,l.toUpperCase(),o(this,R),p)})}return this},this.use=(r,...n)=>(typeof r=="string"?f(this,R,r):(f(this,R,"*"),n.unshift(r)),n.forEach(c=>{g(this,w,K).call(this,C,o(this,R),c)}),this);const{strict:a,...s}=t;Object.assign(this,s),this.getPath=a??!0?t.getPath??Qe:_t}route(t,i){const a=this.basePath(t);return i.routes.map(s=>{var n;let r;i.errorHandler===Ne?r=s.handler:(r=async(c,d)=>(await Ue([],i.errorHandler)(c,()=>s.handler(c,d))).res,r[Ot]=s.handler),g(n=a,w,K).call(n,s.method,s.path,r)}),this}basePath(t){const i=g(this,w,dt).call(this);return i._basePath=ae(this._basePath,t),i}mount(t,i,a){let s,r;a&&(typeof a=="function"?r=a:(r=a.optionHandler,a.replaceRequest===!1?s=d=>d:s=a.replaceRequest));const n=r?d=>{const l=r(d);return Array.isArray(l)?l:[l]}:d=>{let l;try{l=d.executionCtx}catch{}return[d.env,l]};s||(s=(()=>{const d=ae(this._basePath,t),l=d==="/"?0:d.length;return p=>{const u=new URL(p.url);return u.pathname=u.pathname.slice(l)||"/",new Request(u,p)}})());const c=async(d,l)=>{const p=await i(s(d.req.raw),...n(d));if(p)return p;await l()};return g(this,w,K).call(this,C,ae(t,"*"),c),this}},R=new WeakMap,w=new WeakSet,dt=function(){const t=new ce({router:this.router,getPath:this.getPath});return t.errorHandler=this.errorHandler,f(t,I,o(this,I)),t.routes=this.routes,t},I=new WeakMap,K=function(t,i,a){t=t.toUpperCase(),i=ae(this._basePath,i);const s={basePath:this._basePath,path:i,method:t,handler:a};this.router.add(t,i,[a,s]),this.routes.push(s)},Fe=function(t,i){if(t instanceof Error)return this.errorHandler(t,i);throw t},De=function(t,i,a,s){if(s==="HEAD")return(async()=>new Response(null,await g(this,w,De).call(this,t,i,a,"GET")))();const r=this.getPath(t,{env:a}),n=this.router.match(s,r),c=new $t(t,{path:r,matchResult:n,env:a,executionCtx:i,notFoundHandler:o(this,I)});if(n[0].length===1){let l;try{l=n[0][0][0][0](c,async()=>{c.res=await o(this,I).call(this,c)})}catch(p){return g(this,w,Fe).call(this,p,c)}return l instanceof Promise?l.then(p=>p||(c.finalized?c.res:o(this,I).call(this,c))).catch(p=>g(this,w,Fe).call(this,p,c)):l??o(this,I).call(this,c)}const d=Ue(n[0],this.errorHandler,o(this,I));return(async()=>{try{const l=await d(c);if(!l.finalized)throw new Error("Context is not finalized. Did you forget to return a Response object or `await next()`?");return l.res}catch(l){return g(this,w,Fe).call(this,l,c)}})()},ce),ct=[];function Ht(e,t){const i=this.buildAllMatchers(),a=((s,r)=>{const n=i[s]||i[C],c=n[2][r];if(c)return c;const d=r.match(n[0]);if(!d)return[[],ct];const l=d.indexOf("",1);return[n[1][l],d]});return this.match=a,a(e,t)}var Re="[^/]+",he=".*",ve="(?:|/.*)",re=Symbol(),Nt=new Set(".\\+*[^]$()");function qt(e,t){return e.length===1?t.length===1?e<t?-1:1:-1:t.length===1||e===he||e===ve?1:t===he||t===ve?-1:e===Re?1:t===Re?-1:e.length===t.length?e<t?-1:1:t.length-e.length}var Z,X,_,te,Gt=(te=class{constructor(){h(this,Z);h(this,X);h(this,_,Object.create(null))}insert(t,i,a,s,r){if(t.length===0){if(o(this,Z)!==void 0)throw re;if(r)return;f(this,Z,i);return}const[n,...c]=t,d=n==="*"?c.length===0?["","",he]:["","",Re]:n==="/*"?["","",ve]:n.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);let l;if(d){const p=d[1];let u=d[2]||Re;if(p&&d[2]&&(u===".*"||(u=u.replace(/^\((?!\?:)(?=[^)]+\)$)/,"(?:"),/\((?!\?:)/.test(u))))throw re;if(l=o(this,_)[u],!l){if(Object.keys(o(this,_)).some(v=>v!==he&&v!==ve))throw re;if(r)return;l=o(this,_)[u]=new te,p!==""&&f(l,X,s.varIndex++)}!r&&p!==""&&a.push([p,o(l,X)])}else if(l=o(this,_)[n],!l){if(Object.keys(o(this,_)).some(p=>p.length>1&&p!==he&&p!==ve))throw re;if(r)return;l=o(this,_)[n]=new te}l.insert(c,i,a,s,r)}buildRegExpStr(){const i=Object.keys(o(this,_)).sort(qt).map(a=>{const s=o(this,_)[a];return(typeof o(s,X)=="number"?`(${a})@${o(s,X)}`:Nt.has(a)?`\\${a}`:a)+s.buildRegExpStr()});return typeof o(this,Z)=="number"&&i.unshift(`#${o(this,Z)}`),i.length===0?"":i.length===1?i[0]:"(?:"+i.join("|")+")"}},Z=new WeakMap,X=new WeakMap,_=new WeakMap,te),Ie,we,Ke,Wt=(Ke=class{constructor(){h(this,Ie,{varIndex:0});h(this,we,new Gt)}insert(e,t,i){const a=[],s=[];for(let n=0;;){let c=!1;if(e=e.replace(/\{[^}]+\}/g,d=>{const l=`@\\${n}`;return s[n]=[l,d],n++,c=!0,l}),!c)break}const r=e.match(/(?::[^\/]+)|(?:\/\*$)|./g)||[];for(let n=s.length-1;n>=0;n--){const[c]=s[n];for(let d=r.length-1;d>=0;d--)if(r[d].indexOf(c)!==-1){r[d]=r[d].replace(c,s[n][1]);break}}return o(this,we).insert(r,t,a,o(this,Ie),i),a}buildRegExp(){let e=o(this,we).buildRegExpStr();if(e==="")return[/^$/,[],[]];let t=0;const i=[],a=[];return e=e.replace(/#(\d+)|@(\d+)|\.\*\$/g,(s,r,n)=>r!==void 0?(i[++t]=Number(r),"$()"):(n!==void 0&&(a[Number(n)]=++t),"")),[new RegExp(`^${e}`),i,a]}},Ie=new WeakMap,we=new WeakMap,Ke),Vt=[/^$/,[],Object.create(null)],ke=Object.create(null);function pt(e){return ke[e]??(ke[e]=new RegExp(e==="*"?"":`^${e.replace(/\/\*$|([.\\+*[^\]$()])/g,(t,i)=>i?`\\${i}`:"(?:|/.*)")}$`))}function Kt(){ke=Object.create(null)}function Jt(e){var l;const t=new Wt,i=[];if(e.length===0)return Vt;const a=e.map(p=>[!/\*|\/:/.test(p[0]),...p]).sort(([p,u],[v,b])=>p?1:v?-1:u.length-b.length),s=Object.create(null);for(let p=0,u=-1,v=a.length;p<v;p++){const[b,E,j]=a[p];b?s[E]=[j.map(([A])=>[A,Object.create(null)]),ct]:u++;let y;try{y=t.insert(E,u,b)}catch(A){throw A===re?new lt(E):A}b||(i[u]=j.map(([A,L])=>{const Ee=Object.create(null);for(L-=1;L>=0;L--){const[Ae,M]=y[L];Ee[Ae]=M}return[A,Ee]}))}const[r,n,c]=t.buildRegExp();for(let p=0,u=i.length;p<u;p++)for(let v=0,b=i[p].length;v<b;v++){const E=(l=i[p][v])==null?void 0:l[1];if(!E)continue;const j=Object.keys(E);for(let y=0,A=j.length;y<A;y++)E[j[y]]=c[E[j[y]]]}const d=[];for(const p in n)d[p]=i[n[p]];return[r,d,s]}function ie(e,t){if(e){for(const i of Object.keys(e).sort((a,s)=>s.length-a.length))if(pt(i).test(t))return[...e[i]]}}var q,G,_e,ut,Je,Yt=(Je=class{constructor(){h(this,_e);m(this,"name","RegExpRouter");h(this,q);h(this,G);m(this,"match",Ht);f(this,q,{[C]:Object.create(null)}),f(this,G,{[C]:Object.create(null)})}add(e,t,i){var c;const a=o(this,q),s=o(this,G);if(!a||!s)throw new Error(ot);a[e]||[a,s].forEach(d=>{d[e]=Object.create(null),Object.keys(d[C]).forEach(l=>{d[e][l]=[...d[C][l]]})}),t==="/*"&&(t="*");const r=(t.match(/\/:/g)||[]).length;if(/\*$/.test(t)){const d=pt(t);e===C?Object.keys(a).forEach(l=>{var p;(p=a[l])[t]||(p[t]=ie(a[l],t)||ie(a[C],t)||[])}):(c=a[e])[t]||(c[t]=ie(a[e],t)||ie(a[C],t)||[]),Object.keys(a).forEach(l=>{(e===C||e===l)&&Object.keys(a[l]).forEach(p=>{d.test(p)&&a[l][p].push([i,r])})}),Object.keys(s).forEach(l=>{(e===C||e===l)&&Object.keys(s[l]).forEach(p=>d.test(p)&&s[l][p].push([i,r]))});return}const n=et(t)||[t];for(let d=0,l=n.length;d<l;d++){const p=n[d];Object.keys(s).forEach(u=>{var v;(e===C||e===u)&&((v=s[u])[p]||(v[p]=[...ie(a[u],p)||ie(a[C],p)||[]]),s[u][p].push([i,r-l+d+1]))})}}buildAllMatchers(){const e=Object.create(null);return Object.keys(o(this,G)).concat(Object.keys(o(this,q))).forEach(t=>{e[t]||(e[t]=g(this,_e,ut).call(this,t))}),f(this,q,f(this,G,void 0)),Kt(),e}},q=new WeakMap,G=new WeakMap,_e=new WeakSet,ut=function(e){const t=[];let i=e===C;return[o(this,q),o(this,G)].forEach(a=>{const s=a[e]?Object.keys(a[e]).map(r=>[r,a[e][r]]):[];s.length!==0?(i||(i=!0),t.push(...s)):e!==C&&t.push(...Object.keys(a[C]).map(r=>[r,a[C][r]]))}),i?Jt(t):null},Je),W,T,Ye,Zt=(Ye=class{constructor(e){m(this,"name","SmartRouter");h(this,W,[]);h(this,T,[]);f(this,W,e.routers)}add(e,t,i){if(!o(this,T))throw new Error(ot);o(this,T).push([e,t,i])}match(e,t){if(!o(this,T))throw new Error("Fatal error");const i=o(this,W),a=o(this,T),s=i.length;let r=0,n;for(;r<s;r++){const c=i[r];try{for(let d=0,l=a.length;d<l;d++)c.add(...a[d]);n=c.match(e,t)}catch(d){if(d instanceof lt)continue;throw d}this.match=c.match.bind(c),f(this,W,[c]),f(this,T,void 0);break}if(r===s)throw new Error("Fatal error");return this.name=`SmartRouter + ${this.activeRouter.name}`,n}get activeRouter(){if(o(this,T)||o(this,W).length!==1)throw new Error("No active router has been determined yet.");return o(this,W)[0]}},W=new WeakMap,T=new WeakMap,Ye),me=Object.create(null),V,F,Q,pe,S,B,J,ue,Xt=(ue=class{constructor(t,i,a){h(this,B);h(this,V);h(this,F);h(this,Q);h(this,pe,0);h(this,S,me);if(f(this,F,a||Object.create(null)),f(this,V,[]),t&&i){const s=Object.create(null);s[t]={handler:i,possibleKeys:[],score:0},f(this,V,[s])}f(this,Q,[])}insert(t,i,a){f(this,pe,++Le(this,pe)._);let s=this;const r=Ft(i),n=[];for(let c=0,d=r.length;c<d;c++){const l=r[c],p=r[c+1],u=Rt(l,p),v=Array.isArray(u)?u[0]:l;if(v in o(s,F)){s=o(s,F)[v],u&&n.push(u[1]);continue}o(s,F)[v]=new ue,u&&(o(s,Q).push(u),n.push(u[1])),s=o(s,F)[v]}return o(s,V).push({[t]:{handler:a,possibleKeys:n.filter((c,d,l)=>l.indexOf(c)===d),score:o(this,pe)}}),s}search(t,i){var d;const a=[];f(this,S,me);let r=[this];const n=Xe(i),c=[];for(let l=0,p=n.length;l<p;l++){const u=n[l],v=l===p-1,b=[];for(let E=0,j=r.length;E<j;E++){const y=r[E],A=o(y,F)[u];A&&(f(A,S,o(y,S)),v?(o(A,F)["*"]&&a.push(...g(this,B,J).call(this,o(A,F)["*"],t,o(y,S))),a.push(...g(this,B,J).call(this,A,t,o(y,S)))):b.push(A));for(let L=0,Ee=o(y,Q).length;L<Ee;L++){const Ae=o(y,Q)[L],M=o(y,S)===me?{}:{...o(y,S)};if(Ae==="*"){const U=o(y,F)["*"];U&&(a.push(...g(this,B,J).call(this,U,t,o(y,S))),f(U,S,M),b.push(U));continue}const[vt,Be,fe]=Ae;if(!u&&!(fe instanceof RegExp))continue;const P=o(y,F)[vt],gt=n.slice(l).join("/");if(fe instanceof RegExp){const U=fe.exec(gt);if(U){if(M[Be]=U[0],a.push(...g(this,B,J).call(this,P,t,o(y,S),M)),Object.keys(o(P,F)).length){f(P,S,M);const je=((d=U[0].match(/\//))==null?void 0:d.length)??0;(c[je]||(c[je]=[])).push(P)}continue}}(fe===!0||fe.test(u))&&(M[Be]=u,v?(a.push(...g(this,B,J).call(this,P,t,M,o(y,S))),o(P,F)["*"]&&a.push(...g(this,B,J).call(this,o(P,F)["*"],t,M,o(y,S)))):(f(P,S,M),b.push(P)))}}r=b.concat(c.shift()??[])}return a.length>1&&a.sort((l,p)=>l.score-p.score),[a.map(({handler:l,params:p})=>[l,p])]}},V=new WeakMap,F=new WeakMap,Q=new WeakMap,pe=new WeakMap,S=new WeakMap,B=new WeakSet,J=function(t,i,a,s){const r=[];for(let n=0,c=o(t,V).length;n<c;n++){const d=o(t,V)[n],l=d[i]||d[C],p={};if(l!==void 0&&(l.params=Object.create(null),r.push(l),a!==me||s&&s!==me))for(let u=0,v=l.possibleKeys.length;u<v;u++){const b=l.possibleKeys[u],E=p[l.score];l.params[b]=s!=null&&s[b]&&!E?s[b]:a[b]??(s==null?void 0:s[b]),p[l.score]=!0}}return r},ue),ee,Ze,Qt=(Ze=class{constructor(){m(this,"name","TrieRouter");h(this,ee);f(this,ee,new Xt)}add(e,t,i){const a=et(t);if(a){for(let s=0,r=a.length;s<r;s++)o(this,ee).insert(e,a[s],i);return}o(this,ee).insert(e,t,i)}match(e,t){return o(this,ee).search(e,t)}},ee=new WeakMap,Ze),ft=class extends Ut{constructor(e={}){super(e),this.router=e.router??new Zt({routers:[new Yt,new Qt]})}},ei=e=>{const i={...{origin:"*",allowMethods:["GET","HEAD","PUT","POST","DELETE","PATCH"],allowHeaders:[],exposeHeaders:[]},...e},a=(r=>typeof r=="string"?r==="*"?()=>r:n=>r===n?n:null:typeof r=="function"?r:n=>r.includes(n)?n:null)(i.origin),s=(r=>typeof r=="function"?r:Array.isArray(r)?()=>r:()=>[])(i.allowMethods);return async function(n,c){var p;function d(u,v){n.res.headers.set(u,v)}const l=await a(n.req.header("origin")||"",n);if(l&&d("Access-Control-Allow-Origin",l),i.credentials&&d("Access-Control-Allow-Credentials","true"),(p=i.exposeHeaders)!=null&&p.length&&d("Access-Control-Expose-Headers",i.exposeHeaders.join(",")),n.req.method==="OPTIONS"){i.origin!=="*"&&d("Vary","Origin"),i.maxAge!=null&&d("Access-Control-Max-Age",i.maxAge.toString());const u=await s(n.req.header("origin")||"",n);u.length&&d("Access-Control-Allow-Methods",u.join(","));let v=i.allowHeaders;if(!(v!=null&&v.length)){const b=n.req.header("Access-Control-Request-Headers");b&&(v=b.split(/\s*,\s*/))}return v!=null&&v.length&&(d("Access-Control-Allow-Headers",v.join(",")),n.res.headers.append("Vary","Access-Control-Request-Headers")),n.res.headers.delete("Content-Length"),n.res.headers.delete("Content-Type"),new Response(null,{headers:n.res.headers,status:204,statusText:"No Content"})}await c(),i.origin!=="*"&&n.header("Vary","Origin",{append:!0})}},ti=/^\s*(?:text\/(?!event-stream(?:[;\s]|$))[^;\s]+|application\/(?:javascript|json|xml|xml-dtd|ecmascript|dart|postscript|rtf|tar|toml|vnd\.dart|vnd\.ms-fontobject|vnd\.ms-opentype|wasm|x-httpd-php|x-javascript|x-ns-proxy-autoconfig|x-sh|x-tar|x-virtualbox-hdd|x-virtualbox-ova|x-virtualbox-ovf|x-virtualbox-vbox|x-virtualbox-vdi|x-virtualbox-vhd|x-virtualbox-vmdk|x-www-form-urlencoded)|font\/(?:otf|ttf)|image\/(?:bmp|vnd\.adobe\.photoshop|vnd\.microsoft\.icon|vnd\.ms-dds|x-icon|x-ms-bmp)|message\/rfc822|model\/gltf-binary|x-shader\/x-fragment|x-shader\/x-vertex|[^;\s]+?\+(?:json|text|xml|yaml))(?:[;\s]|$)/i,qe=(e,t=ai)=>{const i=/\.([a-zA-Z0-9]+?)$/,a=e.match(i);if(!a)return;let s=t[a[1]];return s&&s.startsWith("text")&&(s+="; charset=utf-8"),s},ii={aac:"audio/aac",avi:"video/x-msvideo",avif:"image/avif",av1:"video/av1",bin:"application/octet-stream",bmp:"image/bmp",css:"text/css",csv:"text/csv",eot:"application/vnd.ms-fontobject",epub:"application/epub+zip",gif:"image/gif",gz:"application/gzip",htm:"text/html",html:"text/html",ico:"image/x-icon",ics:"text/calendar",jpeg:"image/jpeg",jpg:"image/jpeg",js:"text/javascript",json:"application/json",jsonld:"application/ld+json",map:"application/json",mid:"audio/x-midi",midi:"audio/x-midi",mjs:"text/javascript",mp3:"audio/mpeg",mp4:"video/mp4",mpeg:"video/mpeg",oga:"audio/ogg",ogv:"video/ogg",ogx:"application/ogg",opus:"audio/opus",otf:"font/otf",pdf:"application/pdf",png:"image/png",rtf:"application/rtf",svg:"image/svg+xml",tif:"image/tiff",tiff:"image/tiff",ts:"video/mp2t",ttf:"font/ttf",txt:"text/plain",wasm:"application/wasm",webm:"video/webm",weba:"audio/webm",webmanifest:"application/manifest+json",webp:"image/webp",woff:"font/woff",woff2:"font/woff2",xhtml:"application/xhtml+xml",xml:"application/xml",zip:"application/zip","3gp":"video/3gpp","3g2":"video/3gpp2",gltf:"model/gltf+json",glb:"model/gltf-binary"},ai=ii,si=(...e)=>{let t=e.filter(s=>s!=="").join("/");t=t.replace(new RegExp("(?<=\\/)\\/+","g"),"");const i=t.split("/"),a=[];for(const s of i)s===".."&&a.length>0&&a.at(-1)!==".."?a.pop():s!=="."&&a.push(s);return a.join("/")||"."},mt={br:".br",zstd:".zst",gzip:".gz"},ri=Object.keys(mt),ni="index.html",oi=e=>{const t=e.root??"./",i=e.path,a=e.join??si;return async(s,r)=>{var p,u,v,b;if(s.finalized)return r();let n;if(e.path)n=e.path;else try{if(n=decodeURIComponent(s.req.path),/(?:^|[\/\\])\.\.(?:$|[\/\\])/.test(n))throw new Error}catch{return await((p=e.onNotFound)==null?void 0:p.call(e,s.req.path,s)),r()}let c=a(t,!i&&e.rewriteRequestPath?e.rewriteRequestPath(n):n);e.isDir&&await e.isDir(c)&&(c=a(c,ni));const d=e.getContent;let l=await d(c,s);if(l instanceof Response)return s.newResponse(l.body,l);if(l){const E=e.mimes&&qe(c,e.mimes)||qe(c);if(s.header("Content-Type",E||"application/octet-stream"),e.precompressed&&(!E||ti.test(E))){const j=new Set((u=s.req.header("Accept-Encoding"))==null?void 0:u.split(",").map(y=>y.trim()));for(const y of ri){if(!j.has(y))continue;const A=await d(c+mt[y],s);if(A){l=A,s.header("Content-Encoding",y),s.header("Vary","Accept-Encoding",{append:!0});break}}}return await((v=e.onFound)==null?void 0:v.call(e,c,s)),s.body(l)}await((b=e.onNotFound)==null?void 0:b.call(e,c,s)),await r()}},li=async(e,t)=>{let i;t&&t.manifest?typeof t.manifest=="string"?i=JSON.parse(t.manifest):i=t.manifest:typeof __STATIC_CONTENT_MANIFEST=="string"?i=JSON.parse(__STATIC_CONTENT_MANIFEST):i=__STATIC_CONTENT_MANIFEST;let a;t&&t.namespace?a=t.namespace:a=__STATIC_CONTENT;const s=i[e]||e;if(!s)return null;const r=await a.get(s,{type:"stream"});return r||null},di=e=>async function(i,a){return oi({...e,getContent:async r=>li(r,{manifest:e.manifest,namespace:e.namespace?e.namespace:i.env?i.env.__STATIC_CONTENT:void 0})})(i,a)},ci=e=>di(e);const x=new ft;x.use("/api/*",ei());x.use("/static/*",ci({root:"./public"}));x.get("/api/guest/:room",async e=>{const t=e.req.param("room"),i={301:{id:1,room_number:"301",first_name:"Jean",last_name:"Tremblay",email:"jean.tremblay@email.com",persona:"Voyageur d'Affaires",check_in:"2026-01-06",check_out:"2026-01-10",language:"fr"},405:{id:2,room_number:"405",first_name:"Marie-Claude",last_name:"Dubois",email:"mc.dubois@email.com",persona:"Famille",check_in:"2026-01-05",check_out:"2026-01-12",language:"fr"},512:{id:3,room_number:"512",first_name:"Pierre",last_name:"Gagnon",email:"pierre.gagnon@email.com",persona:"Touriste",check_in:"2026-01-07",check_out:"2026-01-09",language:"fr"}},a=i[t]||i[301];return e.json(a)});x.get("/api/services",async e=>{const t=e.req.query("category"),i=[{id:1,name_fr:"Room Service - Petit-déjeuner",description_fr:"Menu complet servi en chambre",category:"food",price:18,icon:"fa-coffee",is_active:1},{id:2,name_fr:"Room Service - Déjeuner",description_fr:"Plats chauds et froids",category:"food",price:22,icon:"fa-utensils",is_active:1},{id:3,name_fr:"Room Service - Dîner",description_fr:"Menu gastronomique",category:"food",price:28,icon:"fa-hamburger",is_active:1},{id:4,name_fr:"Bar/Bistro",description_fr:"Cocktails et snacks",category:"food",price:12,icon:"fa-wine-glass",is_active:1},{id:5,name_fr:"Restaurant On-Site",description_fr:"Table au restaurant",category:"food",price:25,icon:"fa-concierge-bell",is_active:1},{id:6,name_fr:"Centre de Fitness",description_fr:"Accès 24/7",category:"wellness",price:0,icon:"fa-dumbbell",is_active:1},{id:7,name_fr:"Spa & Massage",description_fr:"Soins relaxants",category:"wellness",price:80,icon:"fa-spa",is_active:1},{id:8,name_fr:"Piscine Intérieure",description_fr:"Chauffée toute l'année",category:"wellness",price:0,icon:"fa-swimming-pool",is_active:1},{id:9,name_fr:"Express Checkout",description_fr:"Départ rapide",category:"facilities",price:0,icon:"fa-door-open",is_active:1},{id:10,name_fr:"Salles de Réunion",description_fr:"Équipées & modernes",category:"facilities",price:150,icon:"fa-users",is_active:1},{id:11,name_fr:"Services d'Affaires",description_fr:"Impression, fax, scan",category:"facilities",price:5,icon:"fa-print",is_active:1},{id:12,name_fr:"Boutique Cadeaux",description_fr:"Souvenirs et essentiels",category:"facilities",price:0,icon:"fa-gift",is_active:1},{id:13,name_fr:"Informations Touristiques",description_fr:"Attractions locales",category:"info",price:0,icon:"fa-info-circle",is_active:1},{id:14,name_fr:"Transport & Taxi",description_fr:"Réservation taxi",category:"info",price:0,icon:"fa-taxi",is_active:1},{id:15,name_fr:"Météo & Actualités",description_fr:"Infos en temps réel",category:"info",price:0,icon:"fa-cloud-sun",is_active:1}],a=t&&t!=="all"?i.filter(s=>s.category===t):i;return e.json(a)});x.post("/api/orders",async e=>{const{guest_id:t,service_id:i,quantity:a,special_requests:s}=await e.req.json(),r=Math.floor(Math.random()*1e3)+1,n=25*(a||1);return e.json({success:!0,order_id:r,total_price:n,message:"Commande reçue avec succès"})});x.post("/api/interactions",async e=>{const{guest_id:t,service_id:i,action_type:a}=await e.req.json();return e.json({success:!0,logged:!0})});x.get("/api/admin/stats",async e=>{const{DB:t}=e.env;try{const i=await t.prepare(`
      SELECT COUNT(*) as count FROM interactions
    `).first(),a=await t.prepare(`
      SELECT COUNT(*) as count FROM orders
    `).first(),s=await t.prepare(`
      SELECT SUM(total_price) as total FROM orders WHERE status IN ('completed', 'pending')
    `).first(),r=i.count>0?(a.count/i.count*100).toFixed(2):0,n=a.count>0?(s.total/a.count).toFixed(2):0;return e.json({total_interactions:i.count||0,total_orders:a.count||0,total_revenue:s.total||0,conversion_rate:parseFloat(r),avg_order_value:parseFloat(n)})}catch(i){return console.error("Stats error:",i),e.json({error:"Failed to fetch stats"},500)}});x.get("/api/admin/top-services",async e=>{const{DB:t}=e.env;try{const{results:i}=await t.prepare(`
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
    `).all();return e.json(i||[])}catch{return e.json({error:"Failed to fetch top services"},500)}});x.get("/api/admin/orders-by-time",async e=>{const{DB:t}=e.env;try{const{results:i}=await t.prepare(`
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
    `).all();return e.json(i||[])}catch{return e.json({error:"Failed to fetch orders by time"},500)}});x.get("/api/admin/recent-orders",async e=>{const{DB:t}=e.env;try{const{results:i}=await t.prepare(`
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
    `).all();return e.json(i||[])}catch{return e.json({error:"Failed to fetch recent orders"},500)}});x.get("/api/admin/daily-kpis",async e=>{const{DB:t}=e.env;try{const{results:i}=await t.prepare(`
      SELECT * FROM daily_kpis
      ORDER BY date DESC
      LIMIT 30
    `).all();return e.json(i||[])}catch{return e.json({error:"Failed to fetch daily KPIs"},500)}});x.get("/mirror/:room",e=>{const t=e.req.param("room");return e.html(`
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
                <div class="description">Solution intelligente pour hôtels</div>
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
    <title>Prédictions & Machine Learning - Hilo Smart Mirror Admin</title>
    <link rel="stylesheet" href="/static/admin.css">
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"><\/script>
    <style>
        .ml-badge { display: inline-block; padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
        .ml-badge.critical { background: #FFEBEE; color: #C62828; }
        .ml-badge.high { background: #FFF3E0; color: #E65100; }
        .ml-badge.medium { background: #E3F2FD; color: #1565C0; }
        .ml-badge.low { background: #F5F5F5; color: #616161; }
        .rec-card { border: 1px solid #E0E0E0; border-radius: 8px; padding: 20px; margin-bottom: 16px; background: #FFFFFF; transition: all 0.2s; }
        .rec-card:hover { box-shadow: 0 4px 12px rgba(0,61,122,0.15); border-color: #003D7A; }
        .rec-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
        .rec-title { font-size: 17px; font-weight: 600; color: #003D7A; margin-bottom: 4px; }
        .rec-meta { display: flex; gap: 12px; align-items: center; font-size: 13px; color: #666666; }
        .rec-explanation { color: #333333; line-height: 1.6; font-size: 14px; margin-bottom: 12px; background: #F8F9FA; padding: 12px; border-radius: 4px; border-left: 3px solid #003D7A; }
        .rec-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 12px; border-top: 1px solid #F0F0F0; }
        .confidence-bar { height: 6px; background: #E0E0E0; border-radius: 3px; overflow: hidden; flex: 1; max-width: 100px; }
        .confidence-fill { height: 100%; background: linear-gradient(90deg, #28A745, #FFB81C, #DC3545); transition: width 0.3s; }
        .filter-tabs { display: flex; gap: 8px; margin-bottom: 24px; flex-wrap: wrap; }
        .filter-tab { padding: 8px 16px; border-radius: 20px; background: #F5F5F5; color: #666666; border: none; cursor: pointer; font-size: 14px; font-weight: 500; transition: all 0.2s; }
        .filter-tab.active { background: #003D7A; color: #FFFFFF; }
        .filter-tab:hover { background: #003D7A; color: #FFFFFF; }
    </style>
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
        <h1><i class="fas fa-brain" style="margin-right: 12px;"></i>Prédictions & Machine Learning</h1>
        
        <!-- ML Summary -->
        <div class="card">
            <div class="card-body" style="text-align: center; padding: 32px;">
                <div style="font-size: 48px; font-weight: bold; color: #003D7A; margin-bottom: 8px;" id="total-recs">31</div>
                <div style="font-size: 18px; color: #666666; margin-bottom: 24px;">Recommandations Machine Learning Actives</div>
                <div class="kpi-grid" style="grid-template-columns: repeat(4, 1fr); max-width: 1000px; margin: 0 auto;">
                    <div>
                        <div style="font-size: 32px; font-weight: bold; color: #28A745;" id="potential-revenue">+28 500 $</div>
                        <div style="font-size: 13px; color: #666666;">Potentiel Mensuel</div>
                    </div>
                    <div>
                        <div style="font-size: 32px; font-weight: bold; color: #003D7A;" id="avg-confidence">85.3%</div>
                        <div style="font-size: 13px; color: #666666;">Confiance Moyenne</div>
                    </div>
                    <div>
                        <div style="font-size: 32px; font-weight: bold; color: #FFB81C;" id="models-count">4</div>
                        <div style="font-size: 13px; color: #666666;">Modèles Actifs</div>
                    </div>
                    <div>
                        <div style="font-size: 32px; font-weight: bold; color: #0078D4;" id="dataset-size">125K</div>
                        <div style="font-size: 13px; color: #666666;">Points de Données</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Revenue Forecast Chart -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title"><i class="fas fa-chart-line"></i> Prévision Revenus (6 Mois)</h2>
            </div>
            <div class="card-body">
                <canvas id="forecastChart" height="80"></canvas>
            </div>
        </div>

        <!-- Churn Risk Alert -->
        <div class="card" style="border-left: 4px solid #DC3545;">
            <div class="card-header" style="background: #FFEBEE;">
                <h2 class="card-title" style="color: #C62828;"><i class="fas fa-exclamation-triangle"></i> Alertes Risque de Churn (Temps Réel)</h2>
            </div>
            <div class="card-body">
                <div id="churn-alerts"></div>
            </div>
        </div>

        <!-- Recommendation Filters -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title"><i class="fas fa-filter"></i> 31 Recommandations Stratégiques</h2>
            </div>
            <div class="card-body">
                <div class="filter-tabs">
                    <button class="filter-tab active" data-filter="all">Toutes (31)</button>
                    <button class="filter-tab" data-filter="Revenue Optimization">Revenue Optimization</button>
                    <button class="filter-tab" data-filter="Churn Prevention">Churn Prevention</button>
                    <button class="filter-tab" data-filter="Personalization">Personalization</button>
                    <button class="filter-tab" data-filter="Operational Efficiency">Operational Efficiency</button>
                    <button class="filter-tab" data-filter="Customer Experience">Customer Experience</button>
                    <button class="filter-tab" data-filter="Strategic Planning">Strategic Planning</button>
                </div>
                <div id="recommendations-container"></div>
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

    let allRecommendations = [];
    let forecastChart = null;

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

    function getPriorityBadge(priority) {
        const classes = {
            'Critique': 'critical',
            'Élevée': 'high',
            'Moyenne': 'medium',
            'Faible': 'low'
        };
        return \`<span class="ml-badge \${classes[priority]}">\${priority}</span>\`;
    }

    function formatCurrency(amount) {
        return new Intl.NumberFormat('fr-CA', { style: 'currency', currency: 'CAD', minimumFractionDigits: 0 }).format(amount);
    }

    function createForecastChart(forecastData) {
        const ctx = document.getElementById('forecastChart');
        
        if (forecastChart) {
            forecastChart.destroy();
        }

        const months = forecastData.map(d => d.month);
        const predictions = forecastData.map(d => d.predicted);
        const confidence = forecastData.map(d => d.confidence);

        forecastChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Revenus Prédits (CAD)',
                    data: predictions,
                    borderColor: chartColors.primary,
                    backgroundColor: 'rgba(0, 61, 122, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    pointBackgroundColor: chartColors.primary,
                    pointBorderColor: '#FFFFFF',
                    pointBorderWidth: 2
                }, {
                    label: 'Confiance (%)',
                    data: confidence,
                    borderColor: chartColors.accent,
                    backgroundColor: 'rgba(255, 184, 28, 0.1)',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    yAxisID: 'y1'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        titleFont: { size: 14, weight: 'bold' },
                        bodyFont: { size: 13 },
                        callbacks: {
                            label: function(context) {
                                if (context.datasetIndex === 0) {
                                    return 'Revenus: ' + formatCurrency(context.parsed.y);
                                } else {
                                    return 'Confiance: ' + context.parsed.y + '%';
                                }
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        position: 'left',
                        beginAtZero: false,
                        ticks: {
                            callback: function(value) {
                                return formatCurrency(value);
                            }
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    y1: {
                        type: 'linear',
                        position: 'right',
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        },
                        grid: {
                            display: false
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

    function renderChurnAlerts(churnData) {
        const container = document.getElementById('churn-alerts');
        container.innerHTML = churnData.high_risk_rooms.map(room => \`
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px; background: #FFF3E0; border-radius: 8px; margin-bottom: 12px; border-left: 4px solid #DC3545;">
                <div style="flex: 1;">
                    <div style="font-weight: 600; color: #C62828; font-size: 16px; margin-bottom: 4px;">
                        <i class="fas fa-bed"></i> Chambre \${room.room} - Risque Élevé
                    </div>
                    <div style="font-size: 13px; color: #666666; margin-bottom: 8px;">
                        <i class="fas fa-calendar-times"></i> Checkout prédit: \${new Date(room.predicted_checkout).toLocaleDateString('fr-CA')}
                    </div>
                    <div style="font-size: 14px; color: #333333;">
                        <i class="fas fa-info-circle"></i> \${room.reason}
                    </div>
                </div>
                <div style="text-align: center; min-width: 100px;">
                    <div style="font-size: 28px; font-weight: bold; color: #DC3545;">\${(room.risk_score * 100).toFixed(0)}%</div>
                    <div style="font-size: 12px; color: #666666;">Score Risque</div>
                </div>
            </div>
        \`).join('') + \`
        <div style="margin-top: 16px; padding: 12px; background: #E8F5E9; border-radius: 6px; border-left: 3px solid #28A745;">
            <div style="font-weight: 600; color: #2E7D32; margin-bottom: 8px;"><i class="fas fa-lightbulb"></i> Actions de Rétention Suggérées:</div>
            <ul style="margin: 0; padding-left: 20px; color: #333333;">
                \${churnData.retention_actions.map(action => \`<li style="margin-bottom: 4px;">\${action}</li>\`).join('')}
            </ul>
        </div>
        \`;
    }

    function renderRecommendations(recommendations) {
        const container = document.getElementById('recommendations-container');
        container.innerHTML = recommendations.map(rec => \`
            <div class="rec-card" data-category="\${rec.category}" data-priority="\${rec.priority}">
                <div class="rec-header">
                    <div style="flex: 1;">
                        <div class="rec-title">\${rec.id}. \${rec.title}</div>
                        <div class="rec-meta">
                            \${getPriorityBadge(rec.priority)}
                            <span><i class="fas fa-tag"></i> \${rec.category}</span>
                            <span><i class="fas fa-chart-bar"></i> Confiance: \${rec.confidence}%</span>
                        </div>
                    </div>
                    <div style="text-align: right; min-width: 120px;">
                        <div style="font-size: 20px; font-weight: bold; color: #28A745;">\${rec.potential_revenue > 0 ? formatCurrency(rec.potential_revenue) : 'N/A'}</div>
                        <div style="font-size: 12px; color: #666666;">Potentiel/mois</div>
                    </div>
                </div>
                <div class="rec-explanation">
                    <strong>Analyse IA:</strong> \${rec.explanation}
                </div>
                <div class="rec-footer">
                    <div style="flex: 1;">
                        <div style="font-size: 12px; color: #666666; margin-bottom: 4px;"><i class="fas fa-cogs"></i> Implémentation</div>
                        <div style="font-size: 13px; color: #333333;">\${rec.implementation}</div>
                    </div>
                    <div style="min-width: 150px; text-align: right;">
                        <div style="font-size: 11px; color: #666666; margin-bottom: 4px;">Modèle ML</div>
                        <div style="font-size: 12px; color: #003D7A; font-weight: 600;">\${rec.model.split('(')[0].trim()}</div>
                    </div>
                </div>
            </div>
        \`).join('');
    }

    function filterRecommendations(category) {
        const cards = document.querySelectorAll('.rec-card');
        cards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    async function loadMLData() {
        try {
            const response = await fetch('/static/data/ml-predictions.json');
            const data = await response.json();

            // Update summary KPIs
            document.getElementById('total-recs').textContent = data.summary.total_recommendations;
            document.getElementById('potential-revenue').textContent = formatCurrency(data.summary.potential_revenue_increase);
            document.getElementById('avg-confidence').textContent = data.summary.average_confidence.toFixed(1) + '%';
            document.getElementById('models-count').textContent = data.summary.models_used.length;
            document.getElementById('dataset-size').textContent = (data.summary.dataset_size / 1000).toFixed(0) + 'K';

            // Create forecast chart
            createForecastChart(data.revenue_forecast.predicted_6_months);

            // Render churn alerts
            renderChurnAlerts(data.churn_risk);

            // Store and render recommendations
            allRecommendations = data.recommendations;
            renderRecommendations(allRecommendations);

            // Setup filters
            document.querySelectorAll('.filter-tab').forEach(tab => {
                tab.addEventListener('click', (e) => {
                    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
                    e.target.classList.add('active');
                    filterRecommendations(e.target.dataset.filter);
                });
            });

        } catch (error) {
            console.error('Error loading ML predictions data:', error);
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        loadUserInfo();
        loadMLData();
    });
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
        <h1><i class="fas fa-users"></i> Gestion des Utilisateurs</h1>
        
        <!-- KPI Summary -->
        <div class="kpi-grid" style="grid-template-columns: repeat(5, 1fr);">
            <div class="card" style="padding: 24px; text-align: center;">
                <div style="font-size: 36px; font-weight: bold; color: #003D7A;" id="total-users">16</div>
                <div style="font-size: 14px; color: #666666;">Total Utilisateurs</div>
            </div>
            <div class="card" style="padding: 24px; text-align: center;">
                <div style="font-size: 36px; font-weight: bold; color: #28A745;" id="active-users">15</div>
                <div style="font-size: 14px; color: #666666;">Actifs</div>
            </div>
            <div class="card" style="padding: 24px; text-align: center;">
                <div style="font-size: 36px; font-weight: bold; color: #DC3545;" id="super-admins">1</div>
                <div style="font-size: 14px; color: #666666;">Super Admin</div>
            </div>
            <div class="card" style="padding: 24px; text-align: center;">
                <div style="font-size: 36px; font-weight: bold; color: #FFB81C;" id="admins">5</div>
                <div style="font-size: 14px; color: #666666;">Admins</div>
            </div>
            <div class="card" style="padding: 24px; text-align: center;">
                <div style="font-size: 36px; font-weight: bold; color: #0078D4;" id="managers">9</div>
                <div style="font-size: 14px; color: #666666;">Managers</div>
            </div>
        </div>

        <!-- Users Table -->
        <div class="card">
            <div class="card-header">
                <h2 class="card-title">Liste des Utilisateurs (16)</h2>
            </div>
            <div class="card-body" style="padding: 0;">
                <div style="overflow-x: auto;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <thead>
                            <tr style="background: #F8F9FA; border-bottom: 2px solid #E0E0E0;">
                                <th style="padding: 16px; text-align: left; font-weight: 600; color: #003D7A;">Nom Complet</th>
                                <th style="padding: 16px; text-align: left; font-weight: 600; color: #003D7A;">Poste</th>
                                <th style="padding: 16px; text-align: left; font-weight: 600; color: #003D7A;">Département</th>
                                <th style="padding: 16px; text-align: left; font-weight: 600; color: #003D7A;">Rôle</th>
                                <th style="padding: 16px; text-align: left; font-weight: 600; color: #003D7A;">Email</th>
                                <th style="padding: 16px; text-align: center; font-weight: 600; color: #003D7A;">Statut</th>
                                <th style="padding: 16px; text-align: center; font-weight: 600; color: #003D7A;">Dernier Login</th>
                            </tr>
                        </thead>
                        <tbody id="users-table-body">
                            <!-- Users will be loaded here -->
                        </tbody>
                    </table>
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

    function getRoleBadge(role) {
        const badges = {
            'Super Admin': { bg: '#FFEBEE', color: '#C62828', icon: 'crown' },
            'Admin': { bg: '#FFF3E0', color: '#E65100', icon: 'user-shield' },
            'Manager': { bg: '#E3F2FD', color: '#1565C0', icon: 'user-tie' },
            'Utilisateur': { bg: '#F5F5F5', color: '#616161', icon: 'user' }
        };
        const badge = badges[role] || badges['Utilisateur'];
        return \`<span style="display: inline-block; padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: 600; background: \${badge.bg}; color: \${badge.color};"><i class="fas fa-\${badge.icon}"></i> \${role}</span>\`;
    }

    function getStatusBadge(status) {
        if (status === 'Actif') {
            return \`<span style="display: inline-block; padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: 600; background: #E8F5E9; color: #2E7D32;"><i class="fas fa-circle"></i> Actif</span>\`;
        } else {
            return \`<span style="display: inline-block; padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: 600; background: #FFEBEE; color: #C62828;"><i class="fas fa-circle"></i> Inactif</span>\`;
        }
    }

    function formatDateTime(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleString('fr-CA', { 
            year: 'numeric', 
            month: '2-digit', 
            day: '2-digit', 
            hour: '2-digit', 
            minute: '2-digit' 
        });
    }

    async function loadUsers() {
        try {
            const response = await fetch('/static/data/users.json');
            const data = await response.json();

            // Update KPIs
            document.getElementById('total-users').textContent = data.stats.total_users;
            document.getElementById('active-users').textContent = data.stats.active_users;
            document.getElementById('super-admins').textContent = data.stats.by_role['Super Admin'];
            document.getElementById('admins').textContent = data.stats.by_role['Admin'];
            document.getElementById('managers').textContent = data.stats.by_role['Manager'];

            // Render users table
            const tbody = document.getElementById('users-table-body');
            tbody.innerHTML = data.users.map((user, index) => \`
                <tr style="border-bottom: 1px solid #F0F0F0; \${index % 2 === 0 ? 'background: #FAFAFA;' : 'background: #FFFFFF;'}">
                    <td style="padding: 16px;">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <div style="width: 40px; height: 40px; border-radius: 50%; background: \${user.status === 'Actif' ? '#003D7A' : '#999999'}; display: flex; align-items: center; justify-content: center; color: #FFFFFF; font-weight: 600; font-size: 14px;">
                                \${user.full_name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                                <div style="font-weight: 600; color: #003D7A; margin-bottom: 2px;">\${user.full_name}</div>
                                <div style="font-size: 12px; color: #666666;"><i class="fas fa-user"></i> \${user.username}</div>
                            </div>
                        </div>
                    </td>
                    <td style="padding: 16px;">
                        <div style="font-size: 14px; color: #333333;">\${user.position}</div>
                    </td>
                    <td style="padding: 16px;">
                        <div style="font-size: 14px; color: #666666;">\${user.department}</div>
                    </td>
                    <td style="padding: 16px;">
                        \${getRoleBadge(user.role)}
                    </td>
                    <td style="padding: 16px;">
                        <div style="font-size: 13px; color: #666666;"><i class="fas fa-envelope"></i> \${user.email}</div>
                        <div style="font-size: 12px; color: #999999; margin-top: 4px;"><i class="fas fa-phone"></i> \${user.phone}</div>
                    </td>
                    <td style="padding: 16px; text-align: center;">
                        \${getStatusBadge(user.status)}
                    </td>
                    <td style="padding: 16px; text-align: center;">
                        <div style="font-size: 13px; color: #666666;">\${formatDateTime(user.last_login)}</div>
                    </td>
                </tr>
            \`).join('');

        } catch (error) {
            console.error('Error loading users:', error);
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        loadUserInfo();
        loadUsers();
    });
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
  `));const Ge=new ft,pi=Object.assign({"/src/index.tsx":x});let ht=!1;for(const[,e]of Object.entries(pi))e&&(Ge.all("*",t=>{let i;try{i=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,i)}),Ge.notFound(t=>{let i;try{i=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,i)}),ht=!0);if(!ht)throw new Error("Can't import modules from ['/src/index.ts','/src/index.tsx','/app/server.ts']");export{Ge as default};

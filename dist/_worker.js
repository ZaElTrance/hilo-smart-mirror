var bt=Object.defineProperty;var $e=e=>{throw TypeError(e)};var yt=(e,t,r)=>t in e?bt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var p=(e,t,r)=>yt(e,typeof t!="symbol"?t+"":t,r),De=(e,t,r)=>t.has(e)||$e("Cannot "+r);var o=(e,t,r)=>(De(e,t,"read from private field"),r?r.call(e):t.get(e)),m=(e,t,r)=>t.has(e)?$e("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),f=(e,t,r,s)=>(De(e,t,"write to private field"),s?s.call(e,r):t.set(e,r),r),x=(e,t,r)=>(De(e,t,"access private method"),r);var ke=(e,t,r,s)=>({set _(n){f(e,t,n,r)},get _(){return o(e,t,s)}});var Be=(e,t,r)=>(s,n)=>{let a=-1;return i(0);async function i(d){if(d<=a)throw new Error("next() called multiple times");a=d;let l,c=!1,u;if(e[d]?(u=e[d][0][0],s.req.routeIndex=d):u=d===e.length&&n||void 0,u)try{l=await u(s,()=>i(d+1))}catch(h){if(h instanceof Error&&t)s.error=h,l=await t(h,s),c=!0;else throw h}else s.finalized===!1&&r&&(l=await r(s));return l&&(s.finalized===!1||c)&&(s.res=l),s}},wt=Symbol(),Et=async(e,t=Object.create(null))=>{const{all:r=!1,dot:s=!1}=t,a=(e instanceof st?e.raw.headers:e.headers).get("Content-Type");return a!=null&&a.startsWith("multipart/form-data")||a!=null&&a.startsWith("application/x-www-form-urlencoded")?Ct(e,{all:r,dot:s}):{}};async function Ct(e,t){const r=await e.formData();return r?Rt(r,t):{}}function Rt(e,t){const r=Object.create(null);return e.forEach((s,n)=>{t.all||n.endsWith("[]")?_t(r,n,s):r[n]=s}),t.dot&&Object.entries(r).forEach(([s,n])=>{s.includes(".")&&(St(r,s,n),delete r[s])}),r}var _t=(e,t,r)=>{e[t]!==void 0?Array.isArray(e[t])?e[t].push(r):e[t]=[e[t],r]:t.endsWith("[]")?e[t]=[r]:e[t]=r},St=(e,t,r)=>{let s=e;const n=t.split(".");n.forEach((a,i)=>{i===n.length-1?s[a]=r:((!s[a]||typeof s[a]!="object"||Array.isArray(s[a])||s[a]instanceof File)&&(s[a]=Object.create(null)),s=s[a])})},Qe=e=>{const t=e.split("/");return t[0]===""&&t.shift(),t},Ot=e=>{const{groups:t,path:r}=jt(e),s=Qe(r);return Tt(s,t)},jt=e=>{const t=[];return e=e.replace(/\{[^}]+\}/g,(r,s)=>{const n=`@${s}`;return t.push([n,r]),n}),{groups:t,path:e}},Tt=(e,t)=>{for(let r=t.length-1;r>=0;r--){const[s]=t[r];for(let n=e.length-1;n>=0;n--)if(e[n].includes(s)){e[n]=e[n].replace(s,t[r][1]);break}}return e},_e={},At=(e,t)=>{if(e==="*")return"*";const r=e.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);if(r){const s=`${e}#${t}`;return _e[s]||(r[2]?_e[s]=t&&t[0]!==":"&&t[0]!=="*"?[s,r[1],new RegExp(`^${r[2]}(?=/${t})`)]:[e,r[1],new RegExp(`^${r[2]}$`)]:_e[s]=[e,r[1],!0]),_e[s]}return null},Le=(e,t)=>{try{return t(e)}catch{return e.replace(/(?:%[0-9A-Fa-f]{2})+/g,r=>{try{return t(r)}catch{return r}})}},It=e=>Le(e,decodeURI),Ze=e=>{const t=e.url,r=t.indexOf("/",t.indexOf(":")+4);let s=r;for(;s<t.length;s++){const n=t.charCodeAt(s);if(n===37){const a=t.indexOf("?",s),i=t.slice(r,a===-1?void 0:a);return It(i.includes("%25")?i.replace(/%25/g,"%2525"):i)}else if(n===63)break}return t.slice(r,s)},Nt=e=>{const t=Ze(e);return t.length>1&&t.at(-1)==="/"?t.slice(0,-1):t},se=(e,t,...r)=>(r.length&&(t=se(t,...r)),`${(e==null?void 0:e[0])==="/"?"":"/"}${e}${t==="/"?"":`${(e==null?void 0:e.at(-1))==="/"?"":"/"}${(t==null?void 0:t[0])==="/"?t.slice(1):t}`}`),et=e=>{if(e.charCodeAt(e.length-1)!==63||!e.includes(":"))return null;const t=e.split("/"),r=[];let s="";return t.forEach(n=>{if(n!==""&&!/\:/.test(n))s+="/"+n;else if(/\:/.test(n))if(/\?/.test(n)){r.length===0&&s===""?r.push("/"):r.push(s);const a=n.replace("?","");s+="/"+a,r.push(s)}else s+="/"+n}),r.filter((n,a,i)=>i.indexOf(n)===a)},He=e=>/[%+]/.test(e)?(e.indexOf("+")!==-1&&(e=e.replace(/\+/g," ")),e.indexOf("%")!==-1?Le(e,rt):e):e,tt=(e,t,r)=>{let s;if(!r&&t&&!/[%+]/.test(t)){let i=e.indexOf("?",8);if(i===-1)return;for(e.startsWith(t,i+1)||(i=e.indexOf(`&${t}`,i+1));i!==-1;){const d=e.charCodeAt(i+t.length+1);if(d===61){const l=i+t.length+2,c=e.indexOf("&",l);return He(e.slice(l,c===-1?void 0:c))}else if(d==38||isNaN(d))return"";i=e.indexOf(`&${t}`,i+1)}if(s=/[%+]/.test(e),!s)return}const n={};s??(s=/[%+]/.test(e));let a=e.indexOf("?",8);for(;a!==-1;){const i=e.indexOf("&",a+1);let d=e.indexOf("=",a);d>i&&i!==-1&&(d=-1);let l=e.slice(a+1,d===-1?i===-1?void 0:i:d);if(s&&(l=He(l)),a=i,l==="")continue;let c;d===-1?c="":(c=e.slice(d+1,i===-1?void 0:i),s&&(c=He(c))),r?(n[l]&&Array.isArray(n[l])||(n[l]=[]),n[l].push(c)):n[l]??(n[l]=c)}return t?n[t]:n},Dt=tt,Ht=(e,t)=>tt(e,t,!0),rt=decodeURIComponent,qe=e=>Le(e,rt),ie,j,$,nt,at,Me,q,ze,st=(ze=class{constructor(e,t="/",r=[[]]){m(this,$);p(this,"raw");m(this,ie);m(this,j);p(this,"routeIndex",0);p(this,"path");p(this,"bodyCache",{});m(this,q,e=>{const{bodyCache:t,raw:r}=this,s=t[e];if(s)return s;const n=Object.keys(t)[0];return n?t[n].then(a=>(n==="json"&&(a=JSON.stringify(a)),new Response(a)[e]())):t[e]=r[e]()});this.raw=e,this.path=t,f(this,j,r),f(this,ie,{})}param(e){return e?x(this,$,nt).call(this,e):x(this,$,at).call(this)}query(e){return Dt(this.url,e)}queries(e){return Ht(this.url,e)}header(e){if(e)return this.raw.headers.get(e)??void 0;const t={};return this.raw.headers.forEach((r,s)=>{t[s]=r}),t}async parseBody(e){var t;return(t=this.bodyCache).parsedBody??(t.parsedBody=await Et(this,e))}json(){return o(this,q).call(this,"text").then(e=>JSON.parse(e))}text(){return o(this,q).call(this,"text")}arrayBuffer(){return o(this,q).call(this,"arrayBuffer")}blob(){return o(this,q).call(this,"blob")}formData(){return o(this,q).call(this,"formData")}addValidatedData(e,t){o(this,ie)[e]=t}valid(e){return o(this,ie)[e]}get url(){return this.raw.url}get method(){return this.raw.method}get[wt](){return o(this,j)}get matchedRoutes(){return o(this,j)[0].map(([[,e]])=>e)}get routePath(){return o(this,j)[0].map(([[,e]])=>e)[this.routeIndex].path}},ie=new WeakMap,j=new WeakMap,$=new WeakSet,nt=function(e){const t=o(this,j)[0][this.routeIndex][1][e],r=x(this,$,Me).call(this,t);return r&&/\%/.test(r)?qe(r):r},at=function(){const e={},t=Object.keys(o(this,j)[0][this.routeIndex][1]);for(const r of t){const s=x(this,$,Me).call(this,o(this,j)[0][this.routeIndex][1][r]);s!==void 0&&(e[r]=/\%/.test(s)?qe(s):s)}return e},Me=function(e){return o(this,j)[1]?o(this,j)[1][e]:e},q=new WeakMap,ze),Pt={Stringify:1},it=async(e,t,r,s,n)=>{typeof e=="object"&&!(e instanceof String)&&(e instanceof Promise||(e=e.toString()),e instanceof Promise&&(e=await e));const a=e.callbacks;return a!=null&&a.length?(n?n[0]+=e:n=[e],Promise.all(a.map(d=>d({phase:t,buffer:n,context:s}))).then(d=>Promise.all(d.filter(Boolean).map(l=>it(l,t,!1,s,n))).then(()=>n[0]))):Promise.resolve(e)},Mt="text/plain; charset=UTF-8",Pe=(e,t)=>({"Content-Type":e,...t}),xe,ve,P,oe,M,S,be,ce,le,J,ye,we,U,ne,Ve,Lt=(Ve=class{constructor(e,t){m(this,U);m(this,xe);m(this,ve);p(this,"env",{});m(this,P);p(this,"finalized",!1);p(this,"error");m(this,oe);m(this,M);m(this,S);m(this,be);m(this,ce);m(this,le);m(this,J);m(this,ye);m(this,we);p(this,"render",(...e)=>(o(this,ce)??f(this,ce,t=>this.html(t)),o(this,ce).call(this,...e)));p(this,"setLayout",e=>f(this,be,e));p(this,"getLayout",()=>o(this,be));p(this,"setRenderer",e=>{f(this,ce,e)});p(this,"header",(e,t,r)=>{this.finalized&&f(this,S,new Response(o(this,S).body,o(this,S)));const s=o(this,S)?o(this,S).headers:o(this,J)??f(this,J,new Headers);t===void 0?s.delete(e):r!=null&&r.append?s.append(e,t):s.set(e,t)});p(this,"status",e=>{f(this,oe,e)});p(this,"set",(e,t)=>{o(this,P)??f(this,P,new Map),o(this,P).set(e,t)});p(this,"get",e=>o(this,P)?o(this,P).get(e):void 0);p(this,"newResponse",(...e)=>x(this,U,ne).call(this,...e));p(this,"body",(e,t,r)=>x(this,U,ne).call(this,e,t,r));p(this,"text",(e,t,r)=>!o(this,J)&&!o(this,oe)&&!t&&!r&&!this.finalized?new Response(e):x(this,U,ne).call(this,e,t,Pe(Mt,r)));p(this,"json",(e,t,r)=>x(this,U,ne).call(this,JSON.stringify(e),t,Pe("application/json",r)));p(this,"html",(e,t,r)=>{const s=n=>x(this,U,ne).call(this,n,t,Pe("text/html; charset=UTF-8",r));return typeof e=="object"?it(e,Pt.Stringify,!1,{}).then(s):s(e)});p(this,"redirect",(e,t)=>{const r=String(e);return this.header("Location",/[^\x00-\xFF]/.test(r)?encodeURI(r):r),this.newResponse(null,t??302)});p(this,"notFound",()=>(o(this,le)??f(this,le,()=>new Response),o(this,le).call(this,this)));f(this,xe,e),t&&(f(this,M,t.executionCtx),this.env=t.env,f(this,le,t.notFoundHandler),f(this,we,t.path),f(this,ye,t.matchResult))}get req(){return o(this,ve)??f(this,ve,new st(o(this,xe),o(this,we),o(this,ye))),o(this,ve)}get event(){if(o(this,M)&&"respondWith"in o(this,M))return o(this,M);throw Error("This context has no FetchEvent")}get executionCtx(){if(o(this,M))return o(this,M);throw Error("This context has no ExecutionContext")}get res(){return o(this,S)||f(this,S,new Response(null,{headers:o(this,J)??f(this,J,new Headers)}))}set res(e){if(o(this,S)&&e){e=new Response(e.body,e);for(const[t,r]of o(this,S).headers.entries())if(t!=="content-type")if(t==="set-cookie"){const s=o(this,S).headers.getSetCookie();e.headers.delete("set-cookie");for(const n of s)e.headers.append("set-cookie",n)}else e.headers.set(t,r)}f(this,S,e),this.finalized=!0}get var(){return o(this,P)?Object.fromEntries(o(this,P)):{}}},xe=new WeakMap,ve=new WeakMap,P=new WeakMap,oe=new WeakMap,M=new WeakMap,S=new WeakMap,be=new WeakMap,ce=new WeakMap,le=new WeakMap,J=new WeakMap,ye=new WeakMap,we=new WeakMap,U=new WeakSet,ne=function(e,t,r){const s=o(this,S)?new Headers(o(this,S).headers):o(this,J)??new Headers;if(typeof t=="object"&&"headers"in t){const a=t.headers instanceof Headers?t.headers:new Headers(t.headers);for(const[i,d]of a)i.toLowerCase()==="set-cookie"?s.append(i,d):s.set(i,d)}if(r)for(const[a,i]of Object.entries(r))if(typeof i=="string")s.set(a,i);else{s.delete(a);for(const d of i)s.append(a,d)}const n=typeof t=="number"?t:(t==null?void 0:t.status)??o(this,oe);return new Response(e,{status:n,headers:s})},Ve),y="ALL",Ft="all",$t=["get","post","put","delete","options","patch"],ot="Can not add a route since the matcher is already built.",ct=class extends Error{},kt="__COMPOSED_HANDLER",Bt=e=>e.text("404 Not Found",404),Ue=(e,t)=>{if("getResponse"in e){const r=e.getResponse();return t.newResponse(r.body,r)}return console.error(e),t.text("Internal Server Error",500)},T,w,lt,A,K,Se,Oe,de,qt=(de=class{constructor(t={}){m(this,w);p(this,"get");p(this,"post");p(this,"put");p(this,"delete");p(this,"options");p(this,"patch");p(this,"all");p(this,"on");p(this,"use");p(this,"router");p(this,"getPath");p(this,"_basePath","/");m(this,T,"/");p(this,"routes",[]);m(this,A,Bt);p(this,"errorHandler",Ue);p(this,"onError",t=>(this.errorHandler=t,this));p(this,"notFound",t=>(f(this,A,t),this));p(this,"fetch",(t,...r)=>x(this,w,Oe).call(this,t,r[1],r[0],t.method));p(this,"request",(t,r,s,n)=>t instanceof Request?this.fetch(r?new Request(t,r):t,s,n):(t=t.toString(),this.fetch(new Request(/^https?:\/\//.test(t)?t:`http://localhost${se("/",t)}`,r),s,n)));p(this,"fire",()=>{addEventListener("fetch",t=>{t.respondWith(x(this,w,Oe).call(this,t.request,t,void 0,t.request.method))})});[...$t,Ft].forEach(a=>{this[a]=(i,...d)=>(typeof i=="string"?f(this,T,i):x(this,w,K).call(this,a,o(this,T),i),d.forEach(l=>{x(this,w,K).call(this,a,o(this,T),l)}),this)}),this.on=(a,i,...d)=>{for(const l of[i].flat()){f(this,T,l);for(const c of[a].flat())d.map(u=>{x(this,w,K).call(this,c.toUpperCase(),o(this,T),u)})}return this},this.use=(a,...i)=>(typeof a=="string"?f(this,T,a):(f(this,T,"*"),i.unshift(a)),i.forEach(d=>{x(this,w,K).call(this,y,o(this,T),d)}),this);const{strict:s,...n}=t;Object.assign(this,n),this.getPath=s??!0?t.getPath??Ze:Nt}route(t,r){const s=this.basePath(t);return r.routes.map(n=>{var i;let a;r.errorHandler===Ue?a=n.handler:(a=async(d,l)=>(await Be([],r.errorHandler)(d,()=>n.handler(d,l))).res,a[kt]=n.handler),x(i=s,w,K).call(i,n.method,n.path,a)}),this}basePath(t){const r=x(this,w,lt).call(this);return r._basePath=se(this._basePath,t),r}mount(t,r,s){let n,a;s&&(typeof s=="function"?a=s:(a=s.optionHandler,s.replaceRequest===!1?n=l=>l:n=s.replaceRequest));const i=a?l=>{const c=a(l);return Array.isArray(c)?c:[c]}:l=>{let c;try{c=l.executionCtx}catch{}return[l.env,c]};n||(n=(()=>{const l=se(this._basePath,t),c=l==="/"?0:l.length;return u=>{const h=new URL(u.url);return h.pathname=h.pathname.slice(c)||"/",new Request(h,u)}})());const d=async(l,c)=>{const u=await r(n(l.req.raw),...i(l));if(u)return u;await c()};return x(this,w,K).call(this,y,se(t,"*"),d),this}},T=new WeakMap,w=new WeakSet,lt=function(){const t=new de({router:this.router,getPath:this.getPath});return t.errorHandler=this.errorHandler,f(t,A,o(this,A)),t.routes=this.routes,t},A=new WeakMap,K=function(t,r,s){t=t.toUpperCase(),r=se(this._basePath,r);const n={basePath:this._basePath,path:r,method:t,handler:s};this.router.add(t,r,[s,n]),this.routes.push(n)},Se=function(t,r){if(t instanceof Error)return this.errorHandler(t,r);throw t},Oe=function(t,r,s,n){if(n==="HEAD")return(async()=>new Response(null,await x(this,w,Oe).call(this,t,r,s,"GET")))();const a=this.getPath(t,{env:s}),i=this.router.match(n,a),d=new Lt(t,{path:a,matchResult:i,env:s,executionCtx:r,notFoundHandler:o(this,A)});if(i[0].length===1){let c;try{c=i[0][0][0][0](d,async()=>{d.res=await o(this,A).call(this,d)})}catch(u){return x(this,w,Se).call(this,u,d)}return c instanceof Promise?c.then(u=>u||(d.finalized?d.res:o(this,A).call(this,d))).catch(u=>x(this,w,Se).call(this,u,d)):c??o(this,A).call(this,d)}const l=Be(i[0],this.errorHandler,o(this,A));return(async()=>{try{const c=await l(d);if(!c.finalized)throw new Error("Context is not finalized. Did you forget to return a Response object or `await next()`?");return c.res}catch(c){return x(this,w,Se).call(this,c,d)}})()},de),dt=[];function Ut(e,t){const r=this.buildAllMatchers(),s=((n,a)=>{const i=r[n]||r[y],d=i[2][a];if(d)return d;const l=a.match(i[0]);if(!l)return[[],dt];const c=l.indexOf("",1);return[i[1][c],l]});return this.match=s,s(e,t)}var Te="[^/]+",me=".*",ge="(?:|/.*)",ae=Symbol(),Gt=new Set(".\\+*[^]$()");function Wt(e,t){return e.length===1?t.length===1?e<t?-1:1:-1:t.length===1||e===me||e===ge?1:t===me||t===ge?-1:e===Te?1:t===Te?-1:e.length===t.length?e<t?-1:1:t.length-e.length}var X,Q,I,te,zt=(te=class{constructor(){m(this,X);m(this,Q);m(this,I,Object.create(null))}insert(t,r,s,n,a){if(t.length===0){if(o(this,X)!==void 0)throw ae;if(a)return;f(this,X,r);return}const[i,...d]=t,l=i==="*"?d.length===0?["","",me]:["","",Te]:i==="/*"?["","",ge]:i.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);let c;if(l){const u=l[1];let h=l[2]||Te;if(u&&l[2]&&(h===".*"||(h=h.replace(/^\((?!\?:)(?=[^)]+\)$)/,"(?:"),/\((?!\?:)/.test(h))))throw ae;if(c=o(this,I)[h],!c){if(Object.keys(o(this,I)).some(g=>g!==me&&g!==ge))throw ae;if(a)return;c=o(this,I)[h]=new te,u!==""&&f(c,Q,n.varIndex++)}!a&&u!==""&&s.push([u,o(c,Q)])}else if(c=o(this,I)[i],!c){if(Object.keys(o(this,I)).some(u=>u.length>1&&u!==me&&u!==ge))throw ae;if(a)return;c=o(this,I)[i]=new te}c.insert(d,r,s,n,a)}buildRegExpStr(){const r=Object.keys(o(this,I)).sort(Wt).map(s=>{const n=o(this,I)[s];return(typeof o(n,Q)=="number"?`(${s})@${o(n,Q)}`:Gt.has(s)?`\\${s}`:s)+n.buildRegExpStr()});return typeof o(this,X)=="number"&&r.unshift(`#${o(this,X)}`),r.length===0?"":r.length===1?r[0]:"(?:"+r.join("|")+")"}},X=new WeakMap,Q=new WeakMap,I=new WeakMap,te),Ae,Ee,Ke,Vt=(Ke=class{constructor(){m(this,Ae,{varIndex:0});m(this,Ee,new zt)}insert(e,t,r){const s=[],n=[];for(let i=0;;){let d=!1;if(e=e.replace(/\{[^}]+\}/g,l=>{const c=`@\\${i}`;return n[i]=[c,l],i++,d=!0,c}),!d)break}const a=e.match(/(?::[^\/]+)|(?:\/\*$)|./g)||[];for(let i=n.length-1;i>=0;i--){const[d]=n[i];for(let l=a.length-1;l>=0;l--)if(a[l].indexOf(d)!==-1){a[l]=a[l].replace(d,n[i][1]);break}}return o(this,Ee).insert(a,t,s,o(this,Ae),r),s}buildRegExp(){let e=o(this,Ee).buildRegExpStr();if(e==="")return[/^$/,[],[]];let t=0;const r=[],s=[];return e=e.replace(/#(\d+)|@(\d+)|\.\*\$/g,(n,a,i)=>a!==void 0?(r[++t]=Number(a),"$()"):(i!==void 0&&(s[Number(i)]=++t),"")),[new RegExp(`^${e}`),r,s]}},Ae=new WeakMap,Ee=new WeakMap,Ke),Kt=[/^$/,[],Object.create(null)],je=Object.create(null);function ut(e){return je[e]??(je[e]=new RegExp(e==="*"?"":`^${e.replace(/\/\*$|([.\\+*[^\]$()])/g,(t,r)=>r?`\\${r}`:"(?:|/.*)")}$`))}function Yt(){je=Object.create(null)}function Jt(e){var c;const t=new Vt,r=[];if(e.length===0)return Kt;const s=e.map(u=>[!/\*|\/:/.test(u[0]),...u]).sort(([u,h],[g,b])=>u?1:g?-1:h.length-b.length),n=Object.create(null);for(let u=0,h=-1,g=s.length;u<g;u++){const[b,E,N]=s[u];b?n[E]=[N.map(([C])=>[C,Object.create(null)]),dt]:h++;let v;try{v=t.insert(E,h,b)}catch(C){throw C===ae?new ct(E):C}b||(r[h]=N.map(([C,k])=>{const Ce=Object.create(null);for(k-=1;k>=0;k--){const[Re,D]=v[k];Ce[Re]=D}return[C,Ce]}))}const[a,i,d]=t.buildRegExp();for(let u=0,h=r.length;u<h;u++)for(let g=0,b=r[u].length;g<b;g++){const E=(c=r[u][g])==null?void 0:c[1];if(!E)continue;const N=Object.keys(E);for(let v=0,C=N.length;v<C;v++)E[N[v]]=d[E[N[v]]]}const l=[];for(const u in i)l[u]=r[i[u]];return[a,l,n]}function re(e,t){if(e){for(const r of Object.keys(e).sort((s,n)=>n.length-s.length))if(ut(r).test(t))return[...e[r]]}}var G,W,Ie,ht,Ye,Xt=(Ye=class{constructor(){m(this,Ie);p(this,"name","RegExpRouter");m(this,G);m(this,W);p(this,"match",Ut);f(this,G,{[y]:Object.create(null)}),f(this,W,{[y]:Object.create(null)})}add(e,t,r){var d;const s=o(this,G),n=o(this,W);if(!s||!n)throw new Error(ot);s[e]||[s,n].forEach(l=>{l[e]=Object.create(null),Object.keys(l[y]).forEach(c=>{l[e][c]=[...l[y][c]]})}),t==="/*"&&(t="*");const a=(t.match(/\/:/g)||[]).length;if(/\*$/.test(t)){const l=ut(t);e===y?Object.keys(s).forEach(c=>{var u;(u=s[c])[t]||(u[t]=re(s[c],t)||re(s[y],t)||[])}):(d=s[e])[t]||(d[t]=re(s[e],t)||re(s[y],t)||[]),Object.keys(s).forEach(c=>{(e===y||e===c)&&Object.keys(s[c]).forEach(u=>{l.test(u)&&s[c][u].push([r,a])})}),Object.keys(n).forEach(c=>{(e===y||e===c)&&Object.keys(n[c]).forEach(u=>l.test(u)&&n[c][u].push([r,a]))});return}const i=et(t)||[t];for(let l=0,c=i.length;l<c;l++){const u=i[l];Object.keys(n).forEach(h=>{var g;(e===y||e===h)&&((g=n[h])[u]||(g[u]=[...re(s[h],u)||re(s[y],u)||[]]),n[h][u].push([r,a-c+l+1]))})}}buildAllMatchers(){const e=Object.create(null);return Object.keys(o(this,W)).concat(Object.keys(o(this,G))).forEach(t=>{e[t]||(e[t]=x(this,Ie,ht).call(this,t))}),f(this,G,f(this,W,void 0)),Yt(),e}},G=new WeakMap,W=new WeakMap,Ie=new WeakSet,ht=function(e){const t=[];let r=e===y;return[o(this,G),o(this,W)].forEach(s=>{const n=s[e]?Object.keys(s[e]).map(a=>[a,s[e][a]]):[];n.length!==0?(r||(r=!0),t.push(...n)):e!==y&&t.push(...Object.keys(s[y]).map(a=>[a,s[y][a]]))}),r?Jt(t):null},Ye),z,L,Je,Qt=(Je=class{constructor(e){p(this,"name","SmartRouter");m(this,z,[]);m(this,L,[]);f(this,z,e.routers)}add(e,t,r){if(!o(this,L))throw new Error(ot);o(this,L).push([e,t,r])}match(e,t){if(!o(this,L))throw new Error("Fatal error");const r=o(this,z),s=o(this,L),n=r.length;let a=0,i;for(;a<n;a++){const d=r[a];try{for(let l=0,c=s.length;l<c;l++)d.add(...s[l]);i=d.match(e,t)}catch(l){if(l instanceof ct)continue;throw l}this.match=d.match.bind(d),f(this,z,[d]),f(this,L,void 0);break}if(a===n)throw new Error("Fatal error");return this.name=`SmartRouter + ${this.activeRouter.name}`,i}get activeRouter(){if(o(this,L)||o(this,z).length!==1)throw new Error("No active router has been determined yet.");return o(this,z)[0]}},z=new WeakMap,L=new WeakMap,Je),pe=Object.create(null),V,_,Z,ue,R,F,Y,he,Zt=(he=class{constructor(t,r,s){m(this,F);m(this,V);m(this,_);m(this,Z);m(this,ue,0);m(this,R,pe);if(f(this,_,s||Object.create(null)),f(this,V,[]),t&&r){const n=Object.create(null);n[t]={handler:r,possibleKeys:[],score:0},f(this,V,[n])}f(this,Z,[])}insert(t,r,s){f(this,ue,++ke(this,ue)._);let n=this;const a=Ot(r),i=[];for(let d=0,l=a.length;d<l;d++){const c=a[d],u=a[d+1],h=At(c,u),g=Array.isArray(h)?h[0]:c;if(g in o(n,_)){n=o(n,_)[g],h&&i.push(h[1]);continue}o(n,_)[g]=new he,h&&(o(n,Z).push(h),i.push(h[1])),n=o(n,_)[g]}return o(n,V).push({[t]:{handler:s,possibleKeys:i.filter((d,l,c)=>c.indexOf(d)===l),score:o(this,ue)}}),n}search(t,r){var l;const s=[];f(this,R,pe);let a=[this];const i=Qe(r),d=[];for(let c=0,u=i.length;c<u;c++){const h=i[c],g=c===u-1,b=[];for(let E=0,N=a.length;E<N;E++){const v=a[E],C=o(v,_)[h];C&&(f(C,R,o(v,R)),g?(o(C,_)["*"]&&s.push(...x(this,F,Y).call(this,o(C,_)["*"],t,o(v,R))),s.push(...x(this,F,Y).call(this,C,t,o(v,R)))):b.push(C));for(let k=0,Ce=o(v,Z).length;k<Ce;k++){const Re=o(v,Z)[k],D=o(v,R)===pe?{}:{...o(v,R)};if(Re==="*"){const B=o(v,_)["*"];B&&(s.push(...x(this,F,Y).call(this,B,t,o(v,R))),f(B,R,D),b.push(B));continue}const[xt,Fe,fe]=Re;if(!h&&!(fe instanceof RegExp))continue;const H=o(v,_)[xt],vt=i.slice(c).join("/");if(fe instanceof RegExp){const B=fe.exec(vt);if(B){if(D[Fe]=B[0],s.push(...x(this,F,Y).call(this,H,t,o(v,R),D)),Object.keys(o(H,_)).length){f(H,R,D);const Ne=((l=B[0].match(/\//))==null?void 0:l.length)??0;(d[Ne]||(d[Ne]=[])).push(H)}continue}}(fe===!0||fe.test(h))&&(D[Fe]=h,g?(s.push(...x(this,F,Y).call(this,H,t,D,o(v,R))),o(H,_)["*"]&&s.push(...x(this,F,Y).call(this,o(H,_)["*"],t,D,o(v,R)))):(f(H,R,D),b.push(H)))}}a=b.concat(d.shift()??[])}return s.length>1&&s.sort((c,u)=>c.score-u.score),[s.map(({handler:c,params:u})=>[c,u])]}},V=new WeakMap,_=new WeakMap,Z=new WeakMap,ue=new WeakMap,R=new WeakMap,F=new WeakSet,Y=function(t,r,s,n){const a=[];for(let i=0,d=o(t,V).length;i<d;i++){const l=o(t,V)[i],c=l[r]||l[y],u={};if(c!==void 0&&(c.params=Object.create(null),a.push(c),s!==pe||n&&n!==pe))for(let h=0,g=c.possibleKeys.length;h<g;h++){const b=c.possibleKeys[h],E=u[c.score];c.params[b]=n!=null&&n[b]&&!E?n[b]:s[b]??(n==null?void 0:n[b]),u[c.score]=!0}}return a},he),ee,Xe,er=(Xe=class{constructor(){p(this,"name","TrieRouter");m(this,ee);f(this,ee,new Zt)}add(e,t,r){const s=et(t);if(s){for(let n=0,a=s.length;n<a;n++)o(this,ee).insert(e,s[n],r);return}o(this,ee).insert(e,t,r)}match(e,t){return o(this,ee).search(e,t)}},ee=new WeakMap,Xe),ft=class extends qt{constructor(e={}){super(e),this.router=e.router??new Qt({routers:[new Xt,new er]})}},tr=e=>{const r={...{origin:"*",allowMethods:["GET","HEAD","PUT","POST","DELETE","PATCH"],allowHeaders:[],exposeHeaders:[]},...e},s=(a=>typeof a=="string"?a==="*"?()=>a:i=>a===i?i:null:typeof a=="function"?a:i=>a.includes(i)?i:null)(r.origin),n=(a=>typeof a=="function"?a:Array.isArray(a)?()=>a:()=>[])(r.allowMethods);return async function(i,d){var u;function l(h,g){i.res.headers.set(h,g)}const c=await s(i.req.header("origin")||"",i);if(c&&l("Access-Control-Allow-Origin",c),r.credentials&&l("Access-Control-Allow-Credentials","true"),(u=r.exposeHeaders)!=null&&u.length&&l("Access-Control-Expose-Headers",r.exposeHeaders.join(",")),i.req.method==="OPTIONS"){r.origin!=="*"&&l("Vary","Origin"),r.maxAge!=null&&l("Access-Control-Max-Age",r.maxAge.toString());const h=await n(i.req.header("origin")||"",i);h.length&&l("Access-Control-Allow-Methods",h.join(","));let g=r.allowHeaders;if(!(g!=null&&g.length)){const b=i.req.header("Access-Control-Request-Headers");b&&(g=b.split(/\s*,\s*/))}return g!=null&&g.length&&(l("Access-Control-Allow-Headers",g.join(",")),i.res.headers.append("Vary","Access-Control-Request-Headers")),i.res.headers.delete("Content-Length"),i.res.headers.delete("Content-Type"),new Response(null,{headers:i.res.headers,status:204,statusText:"No Content"})}await d(),r.origin!=="*"&&i.header("Vary","Origin",{append:!0})}},rr=/^\s*(?:text\/(?!event-stream(?:[;\s]|$))[^;\s]+|application\/(?:javascript|json|xml|xml-dtd|ecmascript|dart|postscript|rtf|tar|toml|vnd\.dart|vnd\.ms-fontobject|vnd\.ms-opentype|wasm|x-httpd-php|x-javascript|x-ns-proxy-autoconfig|x-sh|x-tar|x-virtualbox-hdd|x-virtualbox-ova|x-virtualbox-ovf|x-virtualbox-vbox|x-virtualbox-vdi|x-virtualbox-vhd|x-virtualbox-vmdk|x-www-form-urlencoded)|font\/(?:otf|ttf)|image\/(?:bmp|vnd\.adobe\.photoshop|vnd\.microsoft\.icon|vnd\.ms-dds|x-icon|x-ms-bmp)|message\/rfc822|model\/gltf-binary|x-shader\/x-fragment|x-shader\/x-vertex|[^;\s]+?\+(?:json|text|xml|yaml))(?:[;\s]|$)/i,Ge=(e,t=nr)=>{const r=/\.([a-zA-Z0-9]+?)$/,s=e.match(r);if(!s)return;let n=t[s[1]];return n&&n.startsWith("text")&&(n+="; charset=utf-8"),n},sr={aac:"audio/aac",avi:"video/x-msvideo",avif:"image/avif",av1:"video/av1",bin:"application/octet-stream",bmp:"image/bmp",css:"text/css",csv:"text/csv",eot:"application/vnd.ms-fontobject",epub:"application/epub+zip",gif:"image/gif",gz:"application/gzip",htm:"text/html",html:"text/html",ico:"image/x-icon",ics:"text/calendar",jpeg:"image/jpeg",jpg:"image/jpeg",js:"text/javascript",json:"application/json",jsonld:"application/ld+json",map:"application/json",mid:"audio/x-midi",midi:"audio/x-midi",mjs:"text/javascript",mp3:"audio/mpeg",mp4:"video/mp4",mpeg:"video/mpeg",oga:"audio/ogg",ogv:"video/ogg",ogx:"application/ogg",opus:"audio/opus",otf:"font/otf",pdf:"application/pdf",png:"image/png",rtf:"application/rtf",svg:"image/svg+xml",tif:"image/tiff",tiff:"image/tiff",ts:"video/mp2t",ttf:"font/ttf",txt:"text/plain",wasm:"application/wasm",webm:"video/webm",weba:"audio/webm",webmanifest:"application/manifest+json",webp:"image/webp",woff:"font/woff",woff2:"font/woff2",xhtml:"application/xhtml+xml",xml:"application/xml",zip:"application/zip","3gp":"video/3gpp","3g2":"video/3gpp2",gltf:"model/gltf+json",glb:"model/gltf-binary"},nr=sr,ar=(...e)=>{let t=e.filter(n=>n!=="").join("/");t=t.replace(new RegExp("(?<=\\/)\\/+","g"),"");const r=t.split("/"),s=[];for(const n of r)n===".."&&s.length>0&&s.at(-1)!==".."?s.pop():n!=="."&&s.push(n);return s.join("/")||"."},pt={br:".br",zstd:".zst",gzip:".gz"},ir=Object.keys(pt),or="index.html",cr=e=>{const t=e.root??"./",r=e.path,s=e.join??ar;return async(n,a)=>{var u,h,g,b;if(n.finalized)return a();let i;if(e.path)i=e.path;else try{if(i=decodeURIComponent(n.req.path),/(?:^|[\/\\])\.\.(?:$|[\/\\])/.test(i))throw new Error}catch{return await((u=e.onNotFound)==null?void 0:u.call(e,n.req.path,n)),a()}let d=s(t,!r&&e.rewriteRequestPath?e.rewriteRequestPath(i):i);e.isDir&&await e.isDir(d)&&(d=s(d,or));const l=e.getContent;let c=await l(d,n);if(c instanceof Response)return n.newResponse(c.body,c);if(c){const E=e.mimes&&Ge(d,e.mimes)||Ge(d);if(n.header("Content-Type",E||"application/octet-stream"),e.precompressed&&(!E||rr.test(E))){const N=new Set((h=n.req.header("Accept-Encoding"))==null?void 0:h.split(",").map(v=>v.trim()));for(const v of ir){if(!N.has(v))continue;const C=await l(d+pt[v],n);if(C){c=C,n.header("Content-Encoding",v),n.header("Vary","Accept-Encoding",{append:!0});break}}}return await((g=e.onFound)==null?void 0:g.call(e,d,n)),n.body(c)}await((b=e.onNotFound)==null?void 0:b.call(e,d,n)),await a()}},lr=async(e,t)=>{let r;t&&t.manifest?typeof t.manifest=="string"?r=JSON.parse(t.manifest):r=t.manifest:typeof __STATIC_CONTENT_MANIFEST=="string"?r=JSON.parse(__STATIC_CONTENT_MANIFEST):r=__STATIC_CONTENT_MANIFEST;let s;t&&t.namespace?s=t.namespace:s=__STATIC_CONTENT;const n=r[e]||e;if(!n)return null;const a=await s.get(n,{type:"stream"});return a||null},dr=e=>async function(r,s){return cr({...e,getContent:async a=>lr(a,{manifest:e.manifest,namespace:e.namespace?e.namespace:r.env?r.env.__STATIC_CONTENT:void 0})})(r,s)},ur=e=>dr(e);const O=new ft;O.use("/api/*",tr());O.use("/static/*",ur({root:"./public"}));O.get("/api/guest/:room",async e=>{const{DB:t}=e.env,r=e.req.param("room");try{const s=await t.prepare(`
      SELECT * FROM guests 
      WHERE room_number = ? 
      AND date(check_out) >= date('now')
      ORDER BY check_in DESC LIMIT 1
    `).bind(r).first();return s?e.json(s):e.json({error:"Guest not found"},404)}catch{return e.json({error:"Database error"},500)}});O.get("/api/services",async e=>{const{DB:t}=e.env,r=e.req.query("category");e.req.query("time");try{let s="SELECT * FROM services WHERE is_active = 1";const n=[];r&&r!=="all"&&(s+=" AND category = ?",n.push(r)),s+=" ORDER BY category, name_fr";const a=n.length>0?t.prepare(s).bind(...n):t.prepare(s),{results:i}=await a.all();return e.json(i||[])}catch{return e.json({error:"Database error"},500)}});O.post("/api/orders",async e=>{const{DB:t}=e.env,{guest_id:r,service_id:s,quantity:n,special_requests:a}=await e.req.json();try{const i=await t.prepare(`
      SELECT price FROM services WHERE id = ?
    `).bind(s).first();if(!i)return e.json({error:"Service not found"},404);const d=i.price*(n||1),l=await t.prepare(`
      INSERT INTO orders (guest_id, service_id, quantity, total_price, status, special_requests)
      VALUES (?, ?, ?, ?, 'pending', ?)
    `).bind(r,s,n||1,d,a||null).run();return await t.prepare(`
      INSERT INTO interactions (guest_id, service_id, action_type, time_of_day)
      VALUES (?, ?, 'order', ?)
    `).bind(r,s,mt()).run(),e.json({success:!0,order_id:l.meta.last_row_id,total_price:d})}catch(i){return console.error("Order error:",i),e.json({error:"Failed to create order"},500)}});O.post("/api/interactions",async e=>{const{DB:t}=e.env,{guest_id:r,service_id:s,action_type:n}=await e.req.json();try{return await t.prepare(`
      INSERT INTO interactions (guest_id, service_id, action_type, time_of_day)
      VALUES (?, ?, ?, ?)
    `).bind(r,s||null,n,mt()).run(),e.json({success:!0})}catch{return e.json({error:"Failed to log interaction"},500)}});O.get("/api/admin/stats",async e=>{const{DB:t}=e.env;try{const r=await t.prepare(`
      SELECT COUNT(*) as count FROM interactions
    `).first(),s=await t.prepare(`
      SELECT COUNT(*) as count FROM orders
    `).first(),n=await t.prepare(`
      SELECT SUM(total_price) as total FROM orders WHERE status IN ('completed', 'pending')
    `).first(),a=r.count>0?(s.count/r.count*100).toFixed(2):0,i=s.count>0?(n.total/s.count).toFixed(2):0;return e.json({total_interactions:r.count||0,total_orders:s.count||0,total_revenue:n.total||0,conversion_rate:parseFloat(a),avg_order_value:parseFloat(i)})}catch(r){return console.error("Stats error:",r),e.json({error:"Failed to fetch stats"},500)}});O.get("/api/admin/top-services",async e=>{const{DB:t}=e.env;try{const{results:r}=await t.prepare(`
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
    `).all();return e.json(r||[])}catch{return e.json({error:"Failed to fetch top services"},500)}});O.get("/api/admin/orders-by-time",async e=>{const{DB:t}=e.env;try{const{results:r}=await t.prepare(`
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
    `).all();return e.json(r||[])}catch{return e.json({error:"Failed to fetch orders by time"},500)}});O.get("/api/admin/recent-orders",async e=>{const{DB:t}=e.env;try{const{results:r}=await t.prepare(`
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
    `).all();return e.json(r||[])}catch{return e.json({error:"Failed to fetch recent orders"},500)}});O.get("/api/admin/daily-kpis",async e=>{const{DB:t}=e.env;try{const{results:r}=await t.prepare(`
      SELECT * FROM daily_kpis
      ORDER BY date DESC
      LIMIT 30
    `).all();return e.json(r||[])}catch{return e.json({error:"Failed to fetch daily KPIs"},500)}});O.get("/mirror/:room",e=>{const t=e.req.param("room");return e.html(`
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
  `)});O.get("/admin",e=>e.html(`
    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Hilo Admin Dashboard</title>
        <script src="https://cdn.tailwindcss.com"><\/script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <script src="https://cdn.jsdelivr.net/npm/chart.js"><\/script>
    </head>
    <body class="bg-gray-50">
        <div class="min-h-screen">
            <!-- Header -->
            <header class="bg-gradient-to-r from-purple-700 to-indigo-800 text-white shadow-lg">
                <div class="max-w-7xl mx-auto px-6 py-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <h1 class="text-3xl font-bold">
                                <i class="fas fa-chart-line mr-3"></i>
                                Hilo Smart Mirror
                            </h1>
                            <p class="text-purple-200 mt-1">Tableau de bord administrateur</p>
                        </div>
                        <div class="text-right">
                            <p class="text-sm text-purple-200">Mise à jour en temps réel</p>
                            <p class="text-lg font-bold" id="last-update"></p>
                        </div>
                    </div>
                </div>
            </header>

            <div class="max-w-7xl mx-auto px-6 py-8">
                <!-- KPI Cards -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <!-- Total Interactions -->
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <div class="flex items-center justify-between mb-4">
                            <div class="bg-blue-100 p-3 rounded-lg">
                                <i class="fas fa-mouse-pointer text-blue-600 text-2xl"></i>
                            </div>
                            <span class="text-3xl font-bold text-blue-600" id="total-interactions">-</span>
                        </div>
                        <h3 class="text-gray-600 font-semibold">Interactions totales</h3>
                    </div>

                    <!-- Total Orders -->
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <div class="flex items-center justify-between mb-4">
                            <div class="bg-green-100 p-3 rounded-lg">
                                <i class="fas fa-shopping-cart text-green-600 text-2xl"></i>
                            </div>
                            <span class="text-3xl font-bold text-green-600" id="total-orders">-</span>
                        </div>
                        <h3 class="text-gray-600 font-semibold">Commandes</h3>
                    </div>

                    <!-- Total Revenue -->
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <div class="flex items-center justify-between mb-4">
                            <div class="bg-purple-100 p-3 rounded-lg">
                                <i class="fas fa-dollar-sign text-purple-600 text-2xl"></i>
                            </div>
                            <span class="text-3xl font-bold text-purple-600" id="total-revenue">-</span>
                        </div>
                        <h3 class="text-gray-600 font-semibold">Revenus totaux</h3>
                    </div>

                    <!-- Conversion Rate -->
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <div class="flex items-center justify-between mb-4">
                            <div class="bg-orange-100 p-3 rounded-lg">
                                <i class="fas fa-percentage text-orange-600 text-2xl"></i>
                            </div>
                            <span class="text-3xl font-bold text-orange-600" id="conversion-rate">-</span>
                        </div>
                        <h3 class="text-gray-600 font-semibold">Taux de conversion</h3>
                    </div>
                </div>

                <!-- Charts Row -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <!-- Top Services -->
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <h2 class="text-xl font-bold text-gray-800 mb-4">
                            <i class="fas fa-trophy text-yellow-500 mr-2"></i>
                            Services les plus populaires
                        </h2>
                        <canvas id="top-services-chart"></canvas>
                    </div>

                    <!-- Orders by Time -->
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <h2 class="text-xl font-bold text-gray-800 mb-4">
                            <i class="fas fa-clock text-blue-500 mr-2"></i>
                            Commandes par période
                        </h2>
                        <canvas id="time-chart"></canvas>
                    </div>
                </div>

                <!-- Recent Orders Table -->
                <div class="bg-white rounded-xl shadow-md p-6">
                    <h2 class="text-xl font-bold text-gray-800 mb-4">
                        <i class="fas fa-receipt text-green-500 mr-2"></i>
                        Commandes récentes
                    </h2>
                    <div class="overflow-x-auto">
                        <table class="w-full">
                            <thead>
                                <tr class="border-b-2 border-gray-200">
                                    <th class="text-left py-3 px-4 font-semibold text-gray-700">Date/Heure</th>
                                    <th class="text-left py-3 px-4 font-semibold text-gray-700">Chambre</th>
                                    <th class="text-left py-3 px-4 font-semibold text-gray-700">Client</th>
                                    <th class="text-left py-3 px-4 font-semibold text-gray-700">Service</th>
                                    <th class="text-left py-3 px-4 font-semibold text-gray-700">Montant</th>
                                    <th class="text-left py-3 px-4 font-semibold text-gray-700">Statut</th>
                                </tr>
                            </thead>
                            <tbody id="orders-table-body">
                                <!-- Orders will be loaded here -->
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>

        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"><\/script>
        <script>
          let topServicesChart = null;
          let timeChart = null;

          async function loadDashboard() {
            await Promise.all([
              loadStats(),
              loadTopServices(),
              loadOrdersByTime(),
              loadRecentOrders()
            ]);
            updateLastUpdateTime();
          }

          async function loadStats() {
            try {
              const response = await axios.get('/api/admin/stats');
              const stats = response.data;
              
              document.getElementById('total-interactions').textContent = stats.total_interactions;
              document.getElementById('total-orders').textContent = stats.total_orders;
              document.getElementById('total-revenue').textContent = stats.total_revenue.toFixed(2) + ' $';
              document.getElementById('conversion-rate').textContent = stats.conversion_rate.toFixed(1) + '%';
            } catch (error) {
              console.error('Error loading stats:', error);
            }
          }

          async function loadTopServices() {
            try {
              const response = await axios.get('/api/admin/top-services');
              const services = response.data.slice(0, 8);
              
              const ctx = document.getElementById('top-services-chart');
              
              if (topServicesChart) {
                topServicesChart.destroy();
              }
              
              topServicesChart = new Chart(ctx, {
                type: 'bar',
                data: {
                  labels: services.map(s => s.name_fr),
                  datasets: [{
                    label: 'Commandes',
                    data: services.map(s => s.order_count),
                    backgroundColor: 'rgba(147, 51, 234, 0.7)',
                    borderColor: 'rgba(147, 51, 234, 1)',
                    borderWidth: 2
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  scales: {
                    y: {
                      beginAtZero: true,
                      ticks: { stepSize: 1 }
                    }
                  }
                }
              });
            } catch (error) {
              console.error('Error loading top services:', error);
            }
          }

          async function loadOrdersByTime() {
            try {
              const response = await axios.get('/api/admin/orders-by-time');
              const data = response.data;
              
              const timeLabels = {
                'morning': 'Matin',
                'afternoon': 'Après-midi',
                'evening': 'Soir',
                'night': 'Nuit'
              };
              
              const ctx = document.getElementById('time-chart');
              
              if (timeChart) {
                timeChart.destroy();
              }
              
              timeChart = new Chart(ctx, {
                type: 'doughnut',
                data: {
                  labels: data.map(d => timeLabels[d.time_of_day] || d.time_of_day),
                  datasets: [{
                    data: data.map(d => d.count),
                    backgroundColor: [
                      'rgba(59, 130, 246, 0.7)',
                      'rgba(34, 197, 94, 0.7)',
                      'rgba(249, 115, 22, 0.7)',
                      'rgba(139, 92, 246, 0.7)'
                    ],
                    borderColor: [
                      'rgba(59, 130, 246, 1)',
                      'rgba(34, 197, 94, 1)',
                      'rgba(249, 115, 22, 1)',
                      'rgba(139, 92, 246, 1)'
                    ],
                    borderWidth: 2
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true
                }
              });
            } catch (error) {
              console.error('Error loading orders by time:', error);
            }
          }

          async function loadRecentOrders() {
            try {
              const response = await axios.get('/api/admin/recent-orders');
              const orders = response.data;
              
              const tbody = document.getElementById('orders-table-body');
              tbody.innerHTML = orders.map(order => {
                const statusClass = order.status === 'completed' ? 'bg-green-100 text-green-800' : 
                                  order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                                  'bg-gray-100 text-gray-800';
                
                return \`
                  <tr class="border-b border-gray-100 hover:bg-gray-50">
                    <td class="py-3 px-4">\${new Date(order.ordered_at).toLocaleString('fr-FR')}</td>
                    <td class="py-3 px-4 font-semibold">\${order.room_number}</td>
                    <td class="py-3 px-4">\${order.first_name} \${order.last_name}</td>
                    <td class="py-3 px-4">\${order.service_name}</td>
                    <td class="py-3 px-4 font-bold">\${order.total_price.toFixed(2)} $</td>
                    <td class="py-3 px-4">
                      <span class="px-3 py-1 rounded-full text-sm font-semibold \${statusClass}">
                        \${order.status === 'completed' ? 'Complété' : order.status === 'pending' ? 'En cours' : order.status}
                      </span>
                    </td>
                  </tr>
                \`;
              }).join('');
            } catch (error) {
              console.error('Error loading recent orders:', error);
            }
          }

          function updateLastUpdateTime() {
            document.getElementById('last-update').textContent = 
              new Date().toLocaleTimeString('fr-FR');
          }

          // Auto-refresh every 30 seconds
          setInterval(loadDashboard, 30000);

          // Initial load
          loadDashboard();
        <\/script>
    </body>
    </html>
  `));O.get("/",e=>e.html(`
    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Hilo Smart Mirror - Demo</title>
        <script src="https://cdn.tailwindcss.com"><\/script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    </head>
    <body class="bg-gradient-to-br from-purple-700 via-indigo-800 to-blue-900 min-h-screen flex items-center justify-center p-6">
        <div class="max-w-4xl w-full bg-white rounded-3xl shadow-2xl p-12">
            <div class="text-center mb-12">
                <div class="text-6xl mb-6">
                    <i class="fas fa-sparkles text-purple-700"></i>
                </div>
                <h1 class="text-5xl font-bold text-gray-800 mb-4">Hilo Smart Mirror</h1>
                <p class="text-xl text-gray-600">Solution intelligente pour hôtels de luxe</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div class="bg-gradient-to-br from-purple-600 to-purple-700 text-white rounded-2xl p-8 hover:shadow-xl transition">
                    <i class="fas fa-user text-4xl mb-4"></i>
                    <h2 class="text-2xl font-bold mb-3">Interface Client</h2>
                    <p class="mb-6 opacity-90">Expérience immersive pour vos clients depuis leur chambre</p>
                    <a href="/mirror/301" class="inline-block bg-white text-purple-700 px-6 py-3 rounded-xl font-semibold hover:bg-opacity-90 transition">
                        Voir la démo <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>

                <div class="bg-gradient-to-br from-indigo-600 to-indigo-700 text-white rounded-2xl p-8 hover:shadow-xl transition">
                    <i class="fas fa-chart-line text-4xl mb-4"></i>
                    <h2 class="text-2xl font-bold mb-3">Dashboard Admin</h2>
                    <p class="mb-6 opacity-90">Analytics et KPIs en temps réel pour optimiser vos revenus</p>
                    <a href="/admin" class="inline-block bg-white text-indigo-700 px-6 py-3 rounded-xl font-semibold hover:bg-opacity-90 transition">
                        Accéder au dashboard <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>
            </div>

            <div class="bg-gray-50 rounded-2xl p-8">
                <h3 class="text-2xl font-bold text-gray-800 mb-6 text-center">
                    <i class="fas fa-star text-yellow-500 mr-2"></i>
                    Chambres de démonstration
                </h3>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <a href="/mirror/301" class="bg-white rounded-xl p-4 text-center hover:shadow-lg transition">
                        <i class="fas fa-bed text-purple-600 text-2xl mb-2"></i>
                        <p class="font-bold text-gray-800">Chambre 301</p>
                        <p class="text-sm text-gray-500">Sophie Martin</p>
                    </a>
                    <a href="/mirror/302" class="bg-white rounded-xl p-4 text-center hover:shadow-lg transition">
                        <i class="fas fa-bed text-purple-600 text-2xl mb-2"></i>
                        <p class="font-bold text-gray-800">Chambre 302</p>
                        <p class="text-sm text-gray-500">John Smith</p>
                    </a>
                    <a href="/mirror/405" class="bg-white rounded-xl p-4 text-center hover:shadow-lg transition">
                        <i class="fas fa-bed text-purple-600 text-2xl mb-2"></i>
                        <p class="font-bold text-gray-800">Chambre 405</p>
                        <p class="text-sm text-gray-500">David Johnson</p>
                    </a>
                    <a href="/mirror/501" class="bg-white rounded-xl p-4 text-center hover:shadow-lg transition">
                        <i class="fas fa-bed text-purple-600 text-2xl mb-2"></i>
                        <p class="font-bold text-gray-800">Chambre 501</p>
                        <p class="text-sm text-gray-500">Michael Brown</p>
                    </a>
                </div>
            </div>

            <div class="mt-8 text-center text-gray-500">
                <p class="text-sm">
                    <i class="fas fa-info-circle mr-2"></i>
                    Mockup fonctionnel avec données fictives • Hilo Smart Mirror © 2026
                </p>
            </div>
        </div>
    </body>
    </html>
  `));function mt(){const e=new Date().getHours();return e>=5&&e<12?"morning":e>=12&&e<17?"afternoon":e>=17&&e<22?"evening":"night"}const We=new ft,hr=Object.assign({"/src/index.tsx":O});let gt=!1;for(const[,e]of Object.entries(hr))e&&(We.all("*",t=>{let r;try{r=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,r)}),We.notFound(t=>{let r;try{r=t.executionCtx}catch{}return e.fetch(t.req.raw,t.env,r)}),gt=!0);if(!gt)throw new Error("Can't import modules from ['/src/index.ts','/src/index.tsx','/app/server.ts']");export{We as default};

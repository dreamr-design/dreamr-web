import{c as q,l as x,m as A,v as G,y as X}from"./chunk-ZSABXYOF.js";import"./chunk-RJIKTNRM.js";var Ae=function(e){let t=[],n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===55296&&r+1<e.length&&(e.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(e.charCodeAt(++r)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t},we=function(e){let t=[],n=0,r=0;for(;n<e.length;){let i=e[n++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){let o=e[n++];t[r++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=e[n++],s=e[n++],a=e[n++],l=((i&7)<<18|(o&63)<<12|(s&63)<<6|a&63)-65536;t[r++]=String.fromCharCode(55296+(l>>10)),t[r++]=String.fromCharCode(56320+(l&1023))}else{let o=e[n++],s=e[n++];t[r++]=String.fromCharCode((i&15)<<12|(o&63)<<6|s&63)}}return t.join("")},R={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();let n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<e.length;i+=3){let o=e[i],s=i+1<e.length,a=s?e[i+1]:0,l=i+2<e.length,c=l?e[i+2]:0,d=o>>2,f=(o&3)<<4|a>>4,y=(a&15)<<2|c>>6,k=c&63;l||(k=64,s||(y=64)),r.push(n[d],n[f],n[y],n[k])}return r.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(Ae(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):we(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();let n=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<e.length;){let o=n[e.charAt(i++)],a=i<e.length?n[e.charAt(i)]:0;++i;let c=i<e.length?n[e.charAt(i)]:64;++i;let f=i<e.length?n[e.charAt(i)]:64;if(++i,o==null||a==null||c==null||f==null)throw new O;let y=o<<2|a>>4;if(r.push(y),c!==64){let k=a<<4&240|c>>2;if(r.push(k),f!==64){let ke=c<<6&192|f;r.push(ke)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}},O=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}};var J=function(e){try{return R.decodeString(e,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};function Q(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var p=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}wrapCallback(t){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(n):t(n,r))}}};function M(){try{return typeof indexedDB=="object"}catch{return!1}}var Te="FirebaseError",P=class e extends Error{constructor(t,n,r){super(n),this.code=t,this.customData=r,this.name=Te,Object.setPrototypeOf(this,e.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,b.prototype.create)}},b=class{constructor(t,n,r){this.service=t,this.serviceName=n,this.errors=r}create(t,...n){let r=n[0]||{},i=`${this.service}/${t}`,o=this.errors[t],s=o?ve(o,r):"Error",a=`${this.serviceName}: ${s} (${i}).`;return new P(i,a,r)}};function ve(e,t){try{let n=0,r="";for(;n<e.length;){let i=e.indexOf("{$",n);if(i===-1){r+=e.substring(n);break}let o=e.indexOf("}",i+2);if(o===-1){r+=e.substring(n);break}let s=e.substring(i+2,o),a=t[s];r+=e.substring(n,i)+(a!=null?String(a):`<${s}?>`),n=o+1}return r}catch{return e}}function Y(e){return JSON.parse(e)}var Ce=function(e){let t={},n={},r={},i="";try{let o=e.split(".");t=Y(J(o[0])||""),n=Y(J(o[1])||""),i=o[2],r=n.d||{},delete n.d}catch{}return{header:t,claims:n,data:r,signature:i}};var Z=function(e){let t=Ce(e).claims;return typeof t=="object"&&t.hasOwnProperty("iat")?t.iat:null};var Se=1e3,Ie=2,De=14400*1e3,xe=.5;function ee(e,t=Se,n=Ie){let r=t*Math.pow(n,e),i=Math.round(xe*r*(Math.random()-.5)*2);return Math.min(De,r+i)}function te(e){return e&&e._delegate?e._delegate:e}var E=class{constructor(t,n,r){this.name=t,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}};var $=new Map,ce={activated:!1,tokenObservers:[]},Oe={initialized:!1,enabled:!1};function u(e){return $.get(e)||{...ce}}function Pe(e,t){return $.set(e,t),$.get(e)}function I(){return Oe}var L="https://content-firebaseappcheck.googleapis.com/v1",Re="exchangeRecaptchaV3Token",Me="exchangeRecaptchaEnterpriseToken",Ne="exchangeDebugToken",ne={RETRIAL_MIN_WAIT:30*1e3,RETRIAL_MAX_WAIT:960*1e3},Be=1440*60*1e3;var z=class{constructor(t,n,r,i,o){if(this.operation=t,this.retryPolicy=n,this.getWaitDuration=r,this.lowerBound=i,this.upperBound=o,this.pending=null,this.nextErrorWaitInterval=i,i>o)throw new Error("Proactive refresh lower bound greater than upper bound!")}start(){this.nextErrorWaitInterval=this.lowerBound,this.process(!0).catch(()=>{})}stop(){this.pending&&(this.pending.reject("cancelled"),this.pending=null)}isRunning(){return!!this.pending}async process(t){this.stop();try{this.pending=new p,this.pending.promise.catch(n=>{}),await $e(this.getNextRun(t)),this.pending.resolve(),await this.pending.promise,this.pending=new p,this.pending.promise.catch(n=>{}),await this.operation(),this.pending.resolve(),await this.pending.promise,this.process(!0).catch(()=>{})}catch(n){this.retryPolicy(n)?this.process(!1).catch(()=>{}):this.stop()}}getNextRun(t){if(t)return this.nextErrorWaitInterval=this.lowerBound,this.getWaitDuration();{let n=this.nextErrorWaitInterval;return this.nextErrorWaitInterval*=2,this.nextErrorWaitInterval>this.upperBound&&(this.nextErrorWaitInterval=this.upperBound),n}}};function $e(e){return new Promise(t=>{setTimeout(t,e)})}var ze={"already-initialized":"You have already called initializeAppCheck() for FirebaseApp {$appName} with different options. To avoid this error, call initializeAppCheck() with the same options as when it was originally called. This will return the already initialized instance.","use-before-activation":"App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. Call initializeAppCheck() before instantiating other Firebase services.","fetch-network-error":"Fetch failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.","fetch-parse-error":"Fetch client could not parse response. Original error: {$originalErrorMessage}.","fetch-status-error":"Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.","storage-open":"Error thrown when opening storage. Original error: {$originalErrorMessage}.","storage-get":"Error thrown when reading from storage. Original error: {$originalErrorMessage}.","storage-set":"Error thrown when writing to storage. Original error: {$originalErrorMessage}.","recaptcha-error":"ReCAPTCHA error.","initial-throttle":"{$httpStatus} error. Attempts allowed again after {$time}",throttled:"Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}"},h=new b("appCheck","AppCheck",ze);function v(e=!1){return e?self.grecaptcha?.enterprise:self.grecaptcha}function j(e){if(!u(e).activated)throw h.create("use-before-activation",{appName:e.name})}function H(e){let t=Math.round(e/1e3),n=Math.floor(t/(3600*24)),r=Math.floor((t-n*3600*24)/3600),i=Math.floor((t-n*3600*24-r*3600)/60),o=t-n*3600*24-r*3600-i*60,s="";return n&&(s+=w(n)+"d:"),r&&(s+=w(r)+"h:"),s+=w(i)+"m:"+w(o)+"s",s}function w(e){return e===0?"00":e>=10?e.toString():"0"+e}async function D({url:e,body:t},n){let r={"Content-Type":"application/json"},i=n.getImmediate({optional:!0});if(i){let f=await i.getHeartbeatsHeader();f&&(r["X-Firebase-Client"]=f)}let o={method:"POST",body:JSON.stringify(t),headers:r},s;try{s=await fetch(e,o)}catch(f){throw h.create("fetch-network-error",{originalErrorMessage:f?.message})}if(s.status!==200)throw h.create("fetch-status-error",{httpStatus:s.status});let a;try{a=await s.json()}catch(f){throw h.create("fetch-parse-error",{originalErrorMessage:f?.message})}let l=a.ttl.match(/^([\d.]+)(s)$/);if(!l||!l[2]||isNaN(Number(l[1])))throw h.create("fetch-parse-error",{originalErrorMessage:`ttl field (timeToLive) is not in standard Protobuf Duration format: ${a.ttl}`});let c=Number(l[1])*1e3,d=Date.now();return{token:a.token,expireTimeMillis:d+c,issuedAtTimeMillis:d}}function Fe(e,t){let{projectId:n,appId:r,apiKey:i}=e.options;return{url:`${L}/projects/${n}/apps/${r}:${Re}?key=${i}`,body:{recaptcha_v3_token:t}}}function Le(e,t){let{projectId:n,appId:r,apiKey:i}=e.options;return{url:`${L}/projects/${n}/apps/${r}:${Me}?key=${i}`,body:{recaptcha_enterprise_token:t}}}function le(e,t){let{projectId:n,appId:r,apiKey:i}=e.options;return{url:`${L}/projects/${n}/apps/${r}:${Ne}?key=${i}`,body:{debug_token:t}}}var je="firebase-app-check-database",He=1,_="firebase-app-check-store",ue="debug-token",T=null;function he(){return T||(T=new Promise((e,t)=>{try{let n=indexedDB.open(je,He);n.onsuccess=r=>{e(r.target.result)},n.onerror=r=>{t(h.create("storage-open",{originalErrorMessage:r.target.error?.message}))},n.onupgradeneeded=r=>{let i=r.target.result;r.oldVersion===0&&i.createObjectStore(_,{keyPath:"compositeKey"})}}catch(n){t(h.create("storage-open",{originalErrorMessage:n?.message}))}}),T)}function We(e){return de(pe(e))}function Ue(e,t){return fe(pe(e),t)}function Ke(e){return fe(ue,e)}function Ve(){return de(ue)}async function fe(e,t){let r=(await he()).transaction(_,"readwrite"),o=r.objectStore(_).put({compositeKey:e,value:t});return new Promise((s,a)=>{o.onsuccess=l=>{s()},r.onerror=l=>{a(h.create("storage-set",{originalErrorMessage:l.target.error?.message}))}})}async function de(e){let n=(await he()).transaction(_,"readonly"),i=n.objectStore(_).get(e);return new Promise((o,s)=>{i.onsuccess=a=>{let l=a.target.result;o(l?l.value:void 0)},n.onerror=a=>{s(h.create("storage-get",{originalErrorMessage:a.target.error?.message}))}})}function pe(e){return`${e.options.appId}-${e.name}`}var g=new q("@firebase/app-check");async function qe(e){if(M()){let t;try{t=await We(e)}catch(n){g.warn(`Failed to read token from IndexedDB. Error: ${n}`)}return t}}function N(e,t){return M()?Ue(e,t).catch(n=>{g.warn(`Failed to write token to IndexedDB. Error: ${n}`)}):Promise.resolve()}async function Ge(e){let t;try{t=await Ve()}catch{}if(t)return t;{let n=crypto.randomUUID(),r=`To use this token for app debugging, register it with your project.

Firebase App Check debug token: ${n}

`,i=e?.options.appId,o=e?.options.projectId;return o&&i?r+=`You can do so in the Firebase Console:
https://console.firebase.google.com/project/${o}/appcheck/apps?selectedAppId=${i}

Or using the Firebase CLI:
firebase appcheck:debugtokens:create ${n} --project ${o} --app ${i}

`:r+=`You will need to add it to your app's App Check settings in the Firebase Console for it to work.

`,r+=`Note: To keep your project secure, please revoke and delete this token using the
Firebase Console or the CLI (\`firebase appcheck:debugtokens:delete\`) when you finish debugging.

Warning: This debug token is a secret and should not be shared or uploaded to source code.

Debug Token Guide: https://firebase.google.com/docs/app-check/web/debug-provider
Firebase CLI install instructions: https://firebase.google.com/docs/cli
`,console.log(r),Ke(n).catch(s=>g.warn(`Failed to persist debug token to IndexedDB. Error: ${s}`)),n}}function W(){return I().enabled}async function U(){let e=I();if(e.enabled&&e.token)return e.token.promise;throw Error(`
            Can't get debug token in production mode.
        `)}function Xe(e){let t=Q(),n=I();if(n.initialized=!0,typeof t.FIREBASE_APPCHECK_DEBUG_TOKEN!="string"&&t.FIREBASE_APPCHECK_DEBUG_TOKEN!==!0)return;n.enabled=!0;let r=new p;n.token=r,typeof t.FIREBASE_APPCHECK_DEBUG_TOKEN=="string"?r.resolve(t.FIREBASE_APPCHECK_DEBUG_TOKEN):r.resolve(Ge(e))}var Je={error:"UNKNOWN_ERROR"};function Ye(e){return R.encodeString(JSON.stringify(e),!1)}async function C(e,t=!1,n=!1){let r=e.app;j(r);let i=u(r),o=i.token,s;if(o&&!m(o)&&(i.token=void 0,o=void 0),!o){let c=await i.cachedTokenPromise;c&&(m(c)?o=c:await N(r,void 0))}if(!t&&o&&m(o))return{token:o.token};let a=!1;if(W())try{let c=await U();i.exchangeTokenPromise||(i.exchangeTokenPromise=D(le(r,c),e.heartbeatServiceProvider).finally(()=>{i.exchangeTokenPromise=void 0}),a=!0);let d=await i.exchangeTokenPromise;return await N(r,d),i.token=d,{token:d.token}}catch(c){return c.code==="appCheck/throttled"||c.code==="appCheck/initial-throttle"?g.warn(c.message):n&&g.error(c),B(c)}try{i.exchangeTokenPromise||(i.exchangeTokenPromise=i.provider.getToken().finally(()=>{i.exchangeTokenPromise=void 0}),a=!0),o=await u(r).exchangeTokenPromise}catch(c){c.code==="appCheck/throttled"||c.code==="appCheck/initial-throttle"?g.warn(c.message):n&&g.error(c),s=c}let l;return o?s?m(o)?l={token:o.token,internalError:s}:l=B(s):(l={token:o.token},i.token=o,await N(r,o)):l=B(s),a&&me(r,l),l}async function ge(e){let t=e.app;j(t);let{provider:n}=u(t);if(W()){let r=await U(),i=le(t,r);i.body.limited_use=!0;let{token:o}=await D(i,e.heartbeatServiceProvider);return{token:o}}else{let{token:r}=await n.getToken(!0);return{token:r}}}function K(e,t,n,r){let{app:i}=e,o=u(i),s={next:n,error:r,type:t};if(o.tokenObservers=[...o.tokenObservers,s],o.token&&m(o.token)){let a=o.token;Promise.resolve().then(()=>{n({token:a.token}),re(e)}).catch(()=>{})}o.cachedTokenPromise.then(()=>re(e))}function V(e,t){let n=u(e),r=n.tokenObservers.filter(i=>i.next!==t);r.length===0&&n.tokenRefresher&&n.tokenRefresher.isRunning()&&n.tokenRefresher.stop(),n.tokenObservers=r}function re(e){let{app:t}=e,n=u(t),r=n.tokenRefresher;r||(r=Qe(e),n.tokenRefresher=r),!r.isRunning()&&n.isTokenAutoRefreshEnabled&&r.start()}function Qe(e){let{app:t}=e;return new z(async()=>{let n=u(t),r;if(n.token?r=await C(e,!0):r=await C(e),r.error)throw r.error;if(r.internalError)throw r.internalError},()=>!0,()=>{let n=u(t);if(n.token){let r=n.token.issuedAtTimeMillis+(n.token.expireTimeMillis-n.token.issuedAtTimeMillis)*.5+3e5,i=n.token.expireTimeMillis-300*1e3;return r=Math.min(r,i),Math.max(0,r-Date.now())}else return 0},ne.RETRIAL_MIN_WAIT,ne.RETRIAL_MAX_WAIT)}function me(e,t){let n=u(e).tokenObservers;for(let r of n)try{r.type==="EXTERNAL"&&t.error!=null?r.error(t.error):r.next(t)}catch{}}function m(e){return e.expireTimeMillis-Date.now()>0}function B(e){return{token:Ye(Je),error:e}}var F=class{constructor(t,n){this.app=t,this.heartbeatServiceProvider=n}_delete(){let{tokenObservers:t}=u(this.app);for(let n of t)V(this.app,n.next);return Promise.resolve()}};function Ze(e,t){return new F(e,t)}function et(e){return{getToken:t=>C(e,t),getLimitedUseToken:()=>ge(e),addTokenListener:t=>K(e,"INTERNAL",t),removeTokenListener:t=>V(e.app,t)}}var tt="@firebase/app-check",nt="0.13.1";var rt="https://www.google.com/recaptcha/api.js",it="https://www.google.com/recaptcha/enterprise.js";function ot(e,t){let n=new p,r=u(e);r.reCAPTCHAState={initialized:n};let i=be(e),o=v(!1);return o?S(e,t,o,i,n):ct(()=>{let s=v(!1);if(!s)throw new Error("no recaptcha");S(e,t,s,i,n)}),n.promise}function st(e,t){let n=new p,r=u(e);r.reCAPTCHAState={initialized:n};let i=be(e),o=v(!0);return o?S(e,t,o,i,n):lt(()=>{let s=v(!0);if(!s)throw new Error("no recaptcha");S(e,t,s,i,n)}),n.promise}function S(e,t,n,r,i){n.ready(()=>{at(e,t,n,r),i.resolve(n)})}function be(e){let t=`fire_app_check_${e.name}`,n=document.createElement("div");return n.id=t,n.style.display="none",document.body.appendChild(n),t}async function Ee(e){j(e);let n=await u(e).reCAPTCHAState.initialized.promise;return new Promise((r,i)=>{let o=u(e).reCAPTCHAState;n.ready(()=>{r(n.execute(o.widgetId,{action:"fire_app_check"}))})})}function at(e,t,n,r){let i=n.render(r,{sitekey:t,size:"invisible",callback:()=>{u(e).reCAPTCHAState.succeeded=!0},"error-callback":()=>{u(e).reCAPTCHAState.succeeded=!1}}),o=u(e);o.reCAPTCHAState={...o.reCAPTCHAState,widgetId:i}}function ct(e){let t=document.createElement("script");t.src=rt,t.onload=e,document.head.appendChild(t)}function lt(e){let t=document.createElement("script");t.src=it+"?render=explicit",t.onload=e,document.head.appendChild(t)}var ie=class e{constructor(t){this._siteKey=t,this._throttleData=null}async getToken(t=!1){ye(this._throttleData);let n=await Ee(this._app).catch(i=>{throw h.create("recaptcha-error")});if(!u(this._app).reCAPTCHAState?.succeeded)throw h.create("recaptcha-error");let r;try{let i=Fe(this._app,n);t&&(i.body.limited_use=!0),r=await D(i,this._heartbeatServiceProvider)}catch(i){throw i.code?.includes("fetch-status-error")?(this._throttleData=_e(Number(i.customData?.httpStatus),this._throttleData),h.create("initial-throttle",{time:H(this._throttleData.allowRequestsAfter-Date.now()),httpStatus:this._throttleData.httpStatus})):i}return this._throttleData=null,r}initialize(t){this._app=t,this._heartbeatServiceProvider=A(t,"heartbeat"),ot(t,this._siteKey).catch(()=>{})}isEqual(t){return t instanceof e?this._siteKey===t._siteKey:!1}},oe=class e{constructor(t){this._siteKey=t,this._throttleData=null}async getToken(t=!1){ye(this._throttleData);let n=await Ee(this._app).catch(i=>{throw h.create("recaptcha-error")});if(!u(this._app).reCAPTCHAState?.succeeded)throw h.create("recaptcha-error");let r;try{let i=Le(this._app,n);t&&(i.body.limited_use=!0),r=await D(i,this._heartbeatServiceProvider)}catch(i){throw i.code?.includes("fetch-status-error")?(this._throttleData=_e(Number(i.customData?.httpStatus),this._throttleData),h.create("initial-throttle",{time:H(this._throttleData.allowRequestsAfter-Date.now()),httpStatus:this._throttleData.httpStatus})):i}return this._throttleData=null,r}initialize(t){this._app=t,this._heartbeatServiceProvider=A(t,"heartbeat"),st(t,this._siteKey).catch(()=>{})}isEqual(t){return t instanceof e?this._siteKey===t._siteKey:!1}},se=class e{constructor(t){this._customProviderOptions=t}async getToken(){let t=await this._customProviderOptions.getToken(),n=Z(t.token),r=n!==null&&n<Date.now()&&n>0?n*1e3:Date.now();return{...t,issuedAtTimeMillis:r}}initialize(t){this._app=t}isEqual(t){return t instanceof e?this._customProviderOptions.getToken.toString()===t._customProviderOptions.getToken.toString():!1}};function _e(e,t){if(e===404||e===403)return{backoffCount:1,allowRequestsAfter:Date.now()+Be,httpStatus:e};{let n=t?t.backoffCount:0,r=ee(n,1e3,2);return{backoffCount:n+1,allowRequestsAfter:Date.now()+r,httpStatus:e}}}function ye(e){if(e&&Date.now()-e.allowRequestsAfter<=0)throw h.create("throttled",{time:H(e.allowRequestsAfter-Date.now()),httpStatus:e.httpStatus})}function wt(e=G(),t){e=te(e);let n=A(e,"app-check");if(I().initialized||Xe(e),W()&&U().then(i=>{console.log(`Firebase App Check debug token: ${i}`)}),n.isInitialized()){let i=n.getImmediate(),o=n.getOptions();if(o&&!!o.isTokenAutoRefreshEnabled==!!t.isTokenAutoRefreshEnabled&&o.provider?.isEqual(t.provider))return i;throw h.create("already-initialized",{appName:e.name})}let r=n.initialize({options:t});return ut(e,t.provider,t.isTokenAutoRefreshEnabled),u(e).isTokenAutoRefreshEnabled&&K(r,"INTERNAL",()=>{}),r}function ut(e,t,n=!1){let r=Pe(e,{...ce});r.activated=!0,r.provider=t,r.cachedTokenPromise=qe(e).then(i=>(i&&m(i)&&(r.token=i,me(e,{token:i.token})),i)),r.isTokenAutoRefreshEnabled=n&&e.automaticDataCollectionEnabled,!e.automaticDataCollectionEnabled&&n&&g.warn("`isTokenAutoRefreshEnabled` is true but `automaticDataCollectionEnabled` was set to false during `initializeApp()`. This blocks automatic token refresh."),r.provider.initialize(e)}function Tt(e,t){let n=e.app,r=u(n);r.tokenRefresher&&(t===!0?r.tokenRefresher.start():r.tokenRefresher.stop()),r.isTokenAutoRefreshEnabled=t}async function vt(e,t){let n=await C(e,t);if(n.error)throw n.error;if(n.internalError)throw n.internalError;return{token:n.token}}function Ct(e){return ge(e)}function St(e,t,n,r){let i=()=>{},o=()=>{};return t.next!=null?i=t.next.bind(t):i=t,t.error!=null?o=t.error.bind(t):n&&(o=n),K(e,"EXTERNAL",i,o),()=>V(e.app,i)}var ht="app-check",ae="app-check-internal";function ft(){x(new E(ht,e=>{let t=e.getProvider("app").getImmediate(),n=e.getProvider("heartbeat");return Ze(t,n)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider(ae).initialize()})),x(new E(ae,e=>{let t=e.getProvider("app-check").getImmediate();return et(t)},"PUBLIC").setInstantiationMode("EXPLICIT")),X(tt,nt)}ft();export{se as CustomProvider,oe as ReCaptchaEnterpriseProvider,ie as ReCaptchaV3Provider,Ct as getLimitedUseToken,vt as getToken,wt as initializeAppCheck,St as onTokenChanged,Tt as setTokenAutoRefreshEnabled};
/*! Bundled license information:

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/component/dist/esm/index.esm.js:
@firebase/component/dist/esm/index.esm.js:
@firebase/component/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app-check/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
//# sourceMappingURL=index.esm-DVR7VKF4.js.map

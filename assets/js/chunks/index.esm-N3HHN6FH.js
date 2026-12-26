import{d as v,e as T,l as m,m as C,v as L,y as w}from"./chunk-ZSABXYOF.js";import"./chunk-RJIKTNRM.js";var et="FirebaseError",k=class e extends Error{constructor(t,n,r){super(n),this.code=t,this.customData=r,this.name=et,Object.setPrototypeOf(this,e.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,O.prototype.create)}},O=class{constructor(t,n,r){this.service=t,this.serviceName=n,this.errors=r}create(t,...n){let r=n[0]||{},i=`${this.service}/${t}`,o=this.errors[t],s=o?tt(o,r):"Error",c=`${this.serviceName}: ${s} (${i}).`;return new k(i,c,r)}};function tt(e,t){try{let n=0,r="";for(;n<e.length;){let i=e.indexOf("{$",n);if(i===-1){r+=e.substring(n);break}let o=e.indexOf("}",i+2);if(o===-1){r+=e.substring(n);break}let s=e.substring(i+2,o),c=t[s];r+=e.substring(n,i)+(c!=null?String(c):`<${s}?>`),n=o+1}return r}catch{return e}}var qn=14400*1e3;var D=class{constructor(t,n,r){this.name=t,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}};var ie="@firebase/installations",$="0.6.24";var oe=1e4,se=`w:${$}`,ae="FIS_v2",nt="https://firebaseinstallations.googleapis.com/v1",rt=3600*1e3,it="installations",ot="Installations";var st={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},b=new O(it,ot,st);function ce(e){return e instanceof k&&e.code.includes("request-failed")}function fe({projectId:e}){return`${nt}/projects/${e}/installations`}function ue(e){return{token:e.token,requestStatus:2,expiresIn:ct(e.expiresIn),creationTime:Date.now()}}async function de(e,t){let r=(await t.json()).error;return b.create("request-failed",{requestName:e,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function le({apiKey:e}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":e})}function at(e,{refreshToken:t}){let n=le(e);return n.append("Authorization",ft(t)),n}async function he(e){let t=await e();return t.status>=500&&t.status<600?e():t}function ct(e){return Number(e.replace("s","000"))}function ft(e){return`${ae} ${e}`}async function ut({appConfig:e,heartbeatServiceProvider:t},{fid:n}){let r=fe(e),i=le(e),o=t.getImmediate({optional:!0});if(o){let a=await o.getHeartbeatsHeader();a&&i.append("x-firebase-client",a)}let s={fid:n,authVersion:ae,appId:e.appId,sdkVersion:se},c={method:"POST",headers:i,body:JSON.stringify(s)},u=await he(()=>fetch(r,c));if(u.ok){let a=await u.json();return{fid:a.fid||n,registrationStatus:2,refreshToken:a.refreshToken,authToken:ue(a.authToken)}}else throw await de("Create Installation",u)}function pe(e){return new Promise(t=>{setTimeout(t,e)})}function dt(e){return btoa(String.fromCharCode(...e)).replace(/\+/g,"-").replace(/\//g,"_")}var lt=/^[cdef][\w-]{21}$/,W="";function ht(){try{let e=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(e),e[0]=112+e[0]%16;let n=pt(e);return lt.test(n)?n:W}catch{return W}}function pt(e){return dt(e).substr(0,22)}function E(e){return`${e.appName}!${e.appId}`}var _=new Map;function ge(e,t){let n=E(e);be(n,t),yt(n,t)}function gt(e,t){ye();let n=E(e),r=_.get(n);r||(r=new Set,_.set(n,r)),r.add(t)}function bt(e,t){let n=E(e),r=_.get(n);r&&(r.delete(t),r.size===0&&_.delete(n),me())}function be(e,t){let n=_.get(e);if(n)for(let r of n)r(t)}function yt(e,t){let n=ye();n&&n.postMessage({key:e,fid:t}),me()}var g=null;function ye(){return!g&&"BroadcastChannel"in self&&(g=new BroadcastChannel("[Firebase] FID Change"),g.onmessage=e=>{be(e.data.key,e.data.fid)}),g}function me(){_.size===0&&g&&(g.close(),g=null)}var mt="firebase-installations-database",wt=1,y="firebase-installations-store",U=null;function V(){return U||(U=v(mt,wt,{upgrade:(e,t)=>{t===0&&e.createObjectStore(y)}})),U}async function P(e,t){let n=E(e),i=(await V()).transaction(y,"readwrite"),o=i.objectStore(y),s=await o.get(n);return await o.put(t,n),await i.done,(!s||s.fid!==t.fid)&&ge(e,t.fid),t}async function we(e){let t=E(e),r=(await V()).transaction(y,"readwrite");await r.objectStore(y).delete(t),await r.done}async function F(e,t){let n=E(e),i=(await V()).transaction(y,"readwrite"),o=i.objectStore(y),s=await o.get(n),c=t(s);return c===void 0?await o.delete(n):await o.put(c,n),await i.done,c&&(!s||s.fid!==c.fid)&&ge(e,c.fid),c}async function H(e){let t,n=await F(e.appConfig,r=>{let i=_t(r),o=Et(e,i);return t=o.registrationPromise,o.installationEntry});return n.fid===W?{installationEntry:await t}:{installationEntry:n,registrationPromise:t}}function _t(e){let t=e||{fid:ht(),registrationStatus:0};return _e(t)}function Et(e,t){if(t.registrationStatus===0){if(!navigator.onLine){let i=Promise.reject(b.create("app-offline"));return{installationEntry:t,registrationPromise:i}}let n={fid:t.fid,registrationStatus:1,registrationTime:Date.now()},r=It(e,n);return{installationEntry:n,registrationPromise:r}}else return t.registrationStatus===1?{installationEntry:t,registrationPromise:St(e)}:{installationEntry:t}}async function It(e,t){try{let n=await ut(e,t);return P(e.appConfig,n)}catch(n){throw ce(n)&&n.customData.serverCode===409?await we(e.appConfig):await P(e.appConfig,{fid:t.fid,registrationStatus:0}),n}}async function St(e){let t=await ne(e.appConfig);for(;t.registrationStatus===1;)await pe(100),t=await ne(e.appConfig);if(t.registrationStatus===0){let{installationEntry:n,registrationPromise:r}=await H(e);return r||n}return t}function ne(e){return F(e,t=>{if(!t)throw b.create("installation-not-found");return _e(t)})}function _e(e){return At(e)?{fid:e.fid,registrationStatus:0}:e}function At(e){return e.registrationStatus===1&&e.registrationTime+oe<Date.now()}async function vt({appConfig:e,heartbeatServiceProvider:t},n){let r=Tt(e,n),i=at(e,n),o=t.getImmediate({optional:!0});if(o){let a=await o.getHeartbeatsHeader();a&&i.append("x-firebase-client",a)}let s={installation:{sdkVersion:se,appId:e.appId}},c={method:"POST",headers:i,body:JSON.stringify(s)},u=await he(()=>fetch(r,c));if(u.ok){let a=await u.json();return ue(a)}else throw await de("Generate Auth Token",u)}function Tt(e,{fid:t}){return`${fe(e)}/${t}/authTokens:generate`}async function K(e,t=!1){let n,r=await F(e.appConfig,o=>{if(!Ee(o))throw b.create("not-registered");let s=o.authToken;if(!t&&Ot(s))return o;if(s.requestStatus===1)return n=Ct(e,t),o;{if(!navigator.onLine)throw b.create("app-offline");let c=Nt(o);return n=kt(e,c),c}});return n?await n:r.authToken}async function Ct(e,t){let n=await re(e.appConfig);for(;n.authToken.requestStatus===1;)await pe(100),n=await re(e.appConfig);let r=n.authToken;return r.requestStatus===0?K(e,t):r}function re(e){return F(e,t=>{if(!Ee(t))throw b.create("not-registered");let n=t.authToken;return xt(n)?{...t,authToken:{requestStatus:0}}:t})}async function kt(e,t){try{let n=await vt(e,t),r={...t,authToken:n};return await P(e.appConfig,r),n}catch(n){if(ce(n)&&(n.customData.serverCode===401||n.customData.serverCode===404))await we(e.appConfig);else{let r={...t,authToken:{requestStatus:0}};await P(e.appConfig,r)}throw n}}function Ee(e){return e!==void 0&&e.registrationStatus===2}function Ot(e){return e.requestStatus===2&&!Dt(e)}function Dt(e){let t=Date.now();return t<e.creationTime||e.creationTime+e.expiresIn<t+rt}function Nt(e){let t={requestStatus:1,requestTime:Date.now()};return{...e,authToken:t}}function xt(e){return e.requestStatus===1&&e.requestTime+oe<Date.now()}async function Mt(e){let t=e,{installationEntry:n,registrationPromise:r}=await H(t);return r?r.catch(console.error):K(t).catch(console.error),n.fid}async function Rt(e,t=!1){let n=e;return await Bt(n),(await K(n,t)).token}async function Bt(e){let{registrationPromise:t}=await H(e);t&&await t}function Ie(e,t){let{appConfig:n}=e;return gt(n,t),()=>{bt(n,t)}}function Pt(e){if(!e||!e.options)throw z("App Configuration");if(!e.name)throw z("App Name");let t=["projectId","apiKey","appId"];for(let n of t)if(!e.options[n])throw z(n);return{appName:e.name,projectId:e.options.projectId,apiKey:e.options.apiKey,appId:e.options.appId}}function z(e){return b.create("missing-app-config-values",{valueName:e})}var Se="installations",Ft="installations-internal",jt=e=>{let t=e.getProvider("app").getImmediate(),n=Pt(t),r=C(t,"heartbeat");return{app:t,appConfig:n,heartbeatServiceProvider:r,_delete:()=>Promise.resolve()}},Lt=e=>{let t=e.getProvider("app").getImmediate(),n=C(t,Se).getImmediate();return{getId:()=>Mt(n),getToken:i=>Rt(n,i)}};function Ut(){m(new D(Se,jt,"PUBLIC")),m(new D(Ft,Lt,"PRIVATE"))}Ut();w(ie,$);w(ie,$,"esm2020");function Ae(){try{return typeof indexedDB=="object"}catch{return!1}}function ve(){return new Promise((e,t)=>{try{let n=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),e(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{t(i.error?.message||"")}}catch(n){t(n)}})}function Te(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}var zt="FirebaseError",q=class e extends Error{constructor(t,n,r){super(n),this.code=t,this.customData=r,this.name=zt,Object.setPrototypeOf(this,e.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,N.prototype.create)}},N=class{constructor(t,n,r){this.service=t,this.serviceName=n,this.errors=r}create(t,...n){let r=n[0]||{},i=`${this.service}/${t}`,o=this.errors[t],s=o?Wt(o,r):"Error",c=`${this.serviceName}: ${s} (${i}).`;return new q(i,c,r)}};function Wt(e,t){try{let n=0,r="";for(;n<e.length;){let i=e.indexOf("{$",n);if(i===-1){r+=e.substring(n);break}let o=e.indexOf("}",i+2);if(o===-1){r+=e.substring(n);break}let s=e.substring(i+2,o),c=t[s];r+=e.substring(n,i)+(c!=null?String(c):`<${s}?>`),n=o+1}return r}catch{return e}}var sr=14400*1e3;function h(e){return e&&e._delegate?e._delegate:e}var x=class{constructor(t,n,r){this.name=t,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}};var $t="/firebase-messaging-sw.js",Vt="/firebase-cloud-messaging-push-scope",Le="BDOU99-h67HcA6JeFXHbSNMu7e2yNNu3RzoMj8TM4W88jITfq7ZmPvIM1Iv-4_l2LxQcYwhqby2xGpWwzjfAnG4",Ht="https://fcmregistrations.googleapis.com/v1",Ue="google.c.a.c_id",Kt="google.c.a.c_l",qt="google.c.a.ts",Gt="google.c.a.e",Ce=1e4,ke;(function(e){e[e.DATA_MESSAGE=1]="DATA_MESSAGE",e[e.DISPLAY_NOTIFICATION=3]="DISPLAY_NOTIFICATION"})(ke||(ke={}));var I;(function(e){e.PUSH_RECEIVED="push-received",e.NOTIFICATION_CLICKED="notification-clicked",e.FID_REGISTERED="fid-registered"})(I||(I={}));function d(e){let t=new Uint8Array(e);return btoa(String.fromCharCode(...t)).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_")}function ze(e){let t="=".repeat((4-e.length%4)%4),n=(e+t).replace(/\-/g,"+").replace(/_/g,"/"),r=atob(n),i=new Uint8Array(r.length);for(let o=0;o<r.length;++o)i[o]=r.charCodeAt(o);return i}var G="fcm_token_details_db",Jt=5,Oe="fcm_token_object_Store";async function Yt(e){if("databases"in indexedDB&&!(await indexedDB.databases()).map(o=>o.name).includes(G))return null;let t=null;return(await v(G,Jt,{upgrade:async(r,i,o,s)=>{if(i<2||!r.objectStoreNames.contains(Oe))return;let c=s.objectStore(Oe),u=await c.index("fcmSenderId").get(e);if(await c.clear(),!!u){if(i===2){let a=u;if(!a.auth||!a.p256dh||!a.endpoint)return;t={token:a.fcmToken,createTime:a.createTime??Date.now(),subscriptionOptions:{auth:a.auth,p256dh:a.p256dh,endpoint:a.endpoint,swScope:a.swScope,vapidKey:typeof a.vapidKey=="string"?a.vapidKey:d(a.vapidKey)}}}else if(i===3){let a=u;t={token:a.fcmToken,createTime:a.createTime,subscriptionOptions:{auth:d(a.auth),p256dh:d(a.p256dh),endpoint:a.endpoint,swScope:a.swScope,vapidKey:d(a.vapidKey)}}}else if(i===4){let a=u;t={token:a.fcmToken,createTime:a.createTime,subscriptionOptions:{auth:d(a.auth),p256dh:d(a.p256dh),endpoint:a.endpoint,swScope:a.swScope,vapidKey:d(a.vapidKey)}}}}}})).close(),await T(G),await T("fcm_vapid_details_db"),await T("undefined"),Xt(t)?t:null}function Xt(e){if(!e||!e.subscriptionOptions)return!1;let{subscriptionOptions:t}=e;return typeof e.createTime=="number"&&e.createTime>0&&typeof e.token=="string"&&e.token.length>0&&typeof t.auth=="string"&&t.auth.length>0&&typeof t.p256dh=="string"&&t.p256dh.length>0&&typeof t.endpoint=="string"&&t.endpoint.length>0&&typeof t.swScope=="string"&&t.swScope.length>0&&typeof t.vapidKey=="string"&&t.vapidKey.length>0}var Qt={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"only-available-in-window":"This method is available in a Window context.","only-available-in-sw":"This method is available in a service worker context.","permission-default":"The notification permission was not granted and dismissed instead.","permission-blocked":"The notification permission was not granted and blocked instead.","unsupported-browser":"This browser doesn't support the API's required to use the Firebase SDK.","indexed-db-unsupported":"This browser doesn't support indexedDb.open() (ex. Safari iFrame, Firefox Private Browsing, etc)","failed-service-worker-registration":"We are unable to register the default service worker. {$browserErrorMessage}","token-subscribe-failed":"A problem occurred while subscribing the user to FCM: {$errorInfo}","token-subscribe-no-token":"FCM returned no token when subscribing the user to push.","fid-registration-failed":"A problem occurred while creating an FCM registration via FID: {$errorInfo}","fid-unregister-failed":"A problem occurred while unregistering the FCM registration via FID: {$errorInfo}","fid-registration-idb-schema-unavailable":"Unable to read or persist FID registration metadata because the messaging IndexedDB schema is unavailable (for example, the database could not be upgraded to the latest version).","token-unsubscribe-failed":"A problem occurred while unsubscribing the user from FCM: {$errorInfo}","token-update-failed":"A problem occurred while updating the user from FCM: {$errorInfo}","token-update-no-token":"FCM returned no token when updating the user to push.","use-sw-after-get-token":"The useServiceWorker() method may only be called once and must be called before calling getToken() to ensure your service worker is used.","invalid-sw-registration":"The input to useServiceWorker() must be a ServiceWorkerRegistration.","invalid-bg-handler":"The input to setBackgroundMessageHandler() must be a function.","invalid-vapid-key":"The public VAPID key must be a string.","use-vapid-key-after-get-token":"The usePublicVapidKey() method may only be called once and must be called before calling getToken() to ensure your VAPID key is used.","invalid-on-registered-handler":"No onRegistered callback handler was provided or registered. Implement onRegistered() before register()."},f=new N("messaging","Messaging",Qt);var De="firebase-messaging-database",Ne=2,p="firebase-messaging-store",l="firebase-messaging-fid-registration-store",Zt={openDB:v,deleteDB:T},xe=Zt,M=null;function en(e,t,n){switch(t){case 0:if(e.createObjectStore(p),n===1)break;case 1:n===2&&e.createObjectStore(l)}}function Me(e){return{upgrade:(t,n)=>{en(t,n,e)},blocked:()=>{},blocking:(t,n,r)=>{M=null,r.target?.close()},terminated:()=>{M=null}}}function S(){return M||(M=xe.openDB(De,Ne,Me(2)).catch(()=>xe.openDB(De,Ne-1,Me(1)))),M}function We(e,t){return e.objectStoreNames.contains(t)}function Q(e){if(!We(e,l))throw f.create("fid-registration-idb-schema-unavailable")}async function $e(e){let t=A(e),r=await(await S()).transaction(p).objectStore(p).get(t);if(r)return r;{let i=await Yt(e.appConfig.senderId);if(i)return await Z(e,i),i}}async function Z(e,t){let n=A(e),r=await S(),i=[p],o=We(r,l);o&&i.push(l);let s=r.transaction(i,"readwrite");return await s.objectStore(p).put(t,n),o&&await s.objectStore(l).delete(n),await s.done,t}async function Ve(e){let t=A(e),r=(await S()).transaction(p,"readwrite");await r.objectStore(p).delete(t),await r.done}async function j(e){let t=A(e),n=await S();return Q(n),await n.transaction(l).objectStore(l).get(t)}async function tn(e,t){let n=A(e),r=await S();Q(r);let i=r.transaction([p,l],"readwrite");return await i.objectStore(l).put(t,n),await i.objectStore(p).delete(n),await i.done,t}async function He(e){let t=A(e),n=await S();Q(n);let r=n.transaction(l,"readwrite");await r.objectStore(l).delete(t),await r.done}function A({appConfig:e}){return e.appId}var Re="@firebase/messaging",Y="0.13.3";var nn=3,rn=1e3;async function on(e,t){let n=await B(e),r=ee(t,e.appConfig.appName,!1),i={method:"POST",headers:n,body:JSON.stringify(r)},o;try{o=await(await fetch(R(e.appConfig),i)).json()}catch(s){throw f.create("token-subscribe-failed",{errorInfo:s?.toString()})}if(o.error){let s=o.error.message;throw f.create("token-subscribe-failed",{errorInfo:s})}if(!o.token)throw f.create("token-subscribe-no-token");return o.token}async function sn(e,t){let n=await B(e),r=ee(t,e.appConfig.appName,!0),i={method:"POST",headers:n,body:JSON.stringify(r)},o;try{o=await un(()=>fetch(R(e.appConfig),i),nn,rn)}catch(u){throw f.create("fid-registration-failed",{errorInfo:u?.toString()})}if(o.ok)return{responseFid:await an(o)};let s;try{s=await o.json()}catch{throw f.create("fid-registration-failed",{errorInfo:o.statusText})}let c=s.error?.message??o.statusText;throw f.create("fid-registration-failed",{errorInfo:c})}async function Ke(e,t){let r={method:"DELETE",headers:await B(e)},i;try{i=await fetch(`${R(e.appConfig)}/${t}`,r)}catch(o){throw f.create("fid-unregister-failed",{errorInfo:o?.toString()})}if(!i.ok)try{throw(await i.json()).error?.message??i.statusText}catch(o){throw f.create("fid-unregister-failed",{errorInfo:typeof o=="string"&&o||i.statusText||o?.toString()})}}async function an(e){let t=await e.text();if(!t.trim())throw f.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response body is empty"});let n;try{n=JSON.parse(t)}catch{throw f.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response body is not valid JSON"})}let r=n.name;if(typeof r!="string"||r.length===0)throw f.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response did not include a non-empty name"});return cn(r)}var Be="/registrations/";function cn(e){let t=e.indexOf(Be);if(t!==-1){let n=e.slice(t+Be.length);if(n.length>0)return n}throw f.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response name is not a valid registration resource name"})}async function fn(e,t){let n=await B(e),r=ee(t.subscriptionOptions,e.appConfig.appName,!1),i={method:"PATCH",headers:n,body:JSON.stringify(r)},o;try{o=await(await fetch(`${R(e.appConfig)}/${t.token}`,i)).json()}catch(s){throw f.create("token-update-failed",{errorInfo:s?.toString()})}if(o.error){let s=o.error.message;throw f.create("token-update-failed",{errorInfo:s})}if(!o.token)throw f.create("token-update-no-token");return o.token}async function qe(e,t){let r={method:"DELETE",headers:await B(e)};try{let o=await(await fetch(`${R(e.appConfig)}/${t}`,r)).json();if(o.error){let s=o.error.message;throw f.create("token-unsubscribe-failed",{errorInfo:s})}}catch(i){throw f.create("token-unsubscribe-failed",{errorInfo:i?.toString()})}}async function un(e,t,n){let r;for(let i=0;i<t;i++)try{return await e()}catch(o){if(r=o,i<t-1){let s=n*Math.pow(2,i);await new Promise(c=>setTimeout(c,s))}}throw r}function R({projectId:e}){return`${Ht}/projects/${e}/registrations`}async function B({appConfig:e,installations:t}){let n=await t.getToken();return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":e.apiKey,"x-goog-firebase-installations-auth":`FIS ${n}`})}function dn(e,t){try{if(/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(e))return new URL(e).host}catch{}try{if(typeof self<"u"&&self.location?.href)return new URL(e,self.location.origin).host}catch{}return typeof self<"u"&&self.location?.host?self.location.host:t}function ee({p256dh:e,auth:t,endpoint:n,vapidKey:r,swScope:i},o,s){let c={web:{origin:dn(i,o),endpoint:n,auth:t,p256dh:e}};return s&&(c.fcm_sdk_version=Y),r!==Le&&(c.web.applicationPubKey=r),c}var ln=10080*60*1e3;async function hn(e){let t=await mn(e.swRegistration,e.vapidKey),n={vapidKey:e.vapidKey,swScope:e.swRegistration.scope,endpoint:t.endpoint,auth:d(t.getKey("auth")),p256dh:d(t.getKey("p256dh"))},r=await $e(e.firebaseDependencies);if(r){if(wn(r.subscriptionOptions,n))return Date.now()>=r.createTime+ln?yn(e,{token:r.token,createTime:Date.now(),subscriptionOptions:n}):r.token;try{await qe(e.firebaseDependencies,r.token)}catch(i){console.warn(i)}return Pe(e.firebaseDependencies,n)}else return Pe(e.firebaseDependencies,n)}async function pn(e,t){await qe(e.firebaseDependencies,t.token),await Ve(e.firebaseDependencies),await Ge(e.firebaseDependencies)}async function gn(e){let n=(await j(e.firebaseDependencies).catch(()=>{}))?.fid;n&&await Ke(e.firebaseDependencies,n),await Ge(e.firebaseDependencies),n&&En(e,n)}async function bn(e){let t=await $e(e.firebaseDependencies);t?await pn(e,t):await gn(e);let n=await e.swRegistration.pushManager.getSubscription();return n?n.unsubscribe():!0}async function yn(e,t){try{let n=await fn(e.firebaseDependencies,t),r={...t,token:n,createTime:Date.now()};return await Z(e.firebaseDependencies,r),n}catch(n){throw n}}async function Pe(e,t){let r={token:await on(e,t),createTime:Date.now(),subscriptionOptions:t};return await Z(e,r),r.token}async function mn(e,t){let n=await e.pushManager.getSubscription();return n||e.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:ze(t)})}function wn(e,t){let n=t.vapidKey===e.vapidKey,r=t.endpoint===e.endpoint,i=t.auth===e.auth,o=t.p256dh===e.p256dh;return n&&r&&i&&o}async function Ge(e){try{await He(e)}catch{}}function _n(e,t){let n=e.onRegisteredHandler;n&&(typeof n=="function"?n(t):n.next(t))}function En(e,t){let n=e.onUnregisteredHandler;n&&(typeof n=="function"?n(t):n.next(t))}async function Je(e){try{e.swRegistration=await navigator.serviceWorker.register($t,{scope:Vt}),e.swRegistration.update().catch(()=>{}),await In(e.swRegistration)}catch(t){throw f.create("failed-service-worker-registration",{browserErrorMessage:t?.message})}}async function In(e){return new Promise((t,n)=>{let r=setTimeout(()=>n(new Error(`Service worker not registered after ${Ce} ms`)),Ce),i=e.installing||e.waiting;e.active?(clearTimeout(r),t()):i?i.onstatechange=o=>{o.target?.state==="activated"&&(i.onstatechange=null,clearTimeout(r),t())}:(clearTimeout(r),n(new Error("No incoming service worker found.")))})}async function Ye(e,t){if(!t&&!e.swRegistration&&await Je(e),!(!t&&e.swRegistration)){if(!(t instanceof ServiceWorkerRegistration))throw f.create("invalid-sw-registration");e.swRegistration=t}}async function Xe(e,t){t?e.vapidKey=t:e.vapidKey||(e.vapidKey=Le)}var Fe=3;async function Sn(e,t){let n=await An(e.swRegistration,e.vapidKey),r={vapidKey:e.vapidKey,swScope:e.swRegistration.scope,endpoint:n.endpoint,auth:d(n.getKey("auth")),p256dh:d(n.getKey("p256dh"))},i=e.firebaseDependencies.installations;for(let o=0;o<Fe;o++){let{responseFid:s}=await sn(e.firebaseDependencies,r);if(s===t)return;o<Fe-1&&await i.getToken(!0)}throw f.create("fid-registration-failed",{errorInfo:"CreateRegistration response FID does not match Firebase Installation ID"})}async function An(e,t){let n=await e.pushManager.getSubscription();return n||e.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:ze(t)})}var vn=10080*60*1e3;async function te(e,t){if(!navigator)throw f.create("only-available-in-window");if(Notification.permission==="default"&&await Notification.requestPermission(),Notification.permission!=="granted")throw f.create("permission-blocked");if(!e.onRegisteredHandler)throw f.create("invalid-on-registered-handler");await Xe(e,t?.vapidKey),await Ye(e,t?.serviceWorkerRegistration);let n=e._registerNotifyChain.catch(()=>{});return e._registerNotifyChain=n.then(async()=>{let r=await e.firebaseDependencies.installations.getId(),i=await j(e.firebaseDependencies),o=Date.now();if((!i||i.fid!==r||o>=i.lastRegisterTime+vn)&&(await Sn(e,r),await tn(e.firebaseDependencies,{fid:r,lastRegisterTime:o,vapidKey:e.vapidKey})),!e.onRegisteredHandler)throw f.create("invalid-on-registered-handler");_n(e,r)}),e._registerNotifyChain}function Tn(e,t){return Ie(t,()=>{(async()=>!e.onRegisteredHandler||!await j(e.firebaseDependencies)||await te(e).catch(()=>{}))()})}function je(e){let t={from:e.from,collapseKey:e.collapse_key,messageId:e.fcmMessageId};return Cn(t,e),kn(t,e),On(t,e),t}function Cn(e,t){if(!t.notification)return;e.notification={};let n=t.notification.title;n&&(e.notification.title=n);let r=t.notification.body;r&&(e.notification.body=r);let i=t.notification.image;i&&(e.notification.image=i);let o=t.notification.icon;o&&(e.notification.icon=o)}function kn(e,t){t.data&&(e.data=t.data)}function On(e,t){if(!t.fcmOptions&&!t.notification?.click_action)return;e.fcmOptions={};let n=t.fcmOptions?.link??t.notification?.click_action;n&&(e.fcmOptions.link=n);let r=t.fcmOptions?.analytics_label;r&&(e.fcmOptions.analyticsLabel=r)}function Dn(e){return typeof e=="object"&&!!e&&Ue in e}function Nn(e){if(!e||!e.options)throw J("App Configuration Object");if(!e.name)throw J("App Name");let t=["projectId","apiKey","appId","messagingSenderId"],{options:n}=e;for(let r of t)if(!n[r])throw J(r);return{appName:e.name,projectId:n.projectId,apiKey:n.apiKey,appId:n.appId,senderId:n.messagingSenderId}}function J(e){return f.create("missing-app-config-values",{valueName:e})}var X=class{constructor(t,n,r){this.deliveryMetricsExportedToBigQueryEnabled=!1,this.onBackgroundMessageHandler=null,this.onMessageHandler=null,this.onRegisteredHandler=null,this.onUnregisteredHandler=null,this._registerNotifyChain=Promise.resolve(),this._fidChangeUnsubscribe=null,this.logEvents=[],this.logQueue={state:"stopped"};let i=Nn(t);this.firebaseDependencies={app:t,appConfig:i,installations:n,analyticsProvider:r}}_delete(){return this._fidChangeUnsubscribe&&(this._fidChangeUnsubscribe(),this._fidChangeUnsubscribe=null),this.logQueue.state==="scheduled"&&clearTimeout(this.logQueue.timerId),this.logQueue={state:"stopped"},Promise.resolve()}};async function Qe(e,t){if(!navigator)throw f.create("only-available-in-window");if(Notification.permission==="default"&&await Notification.requestPermission(),Notification.permission!=="granted")throw f.create("permission-blocked");return await Xe(e,t?.vapidKey),await Ye(e,t?.serviceWorkerRegistration),hn(e)}async function xn(e,t,n){let r=Mn(t);(await e.firebaseDependencies.analyticsProvider.get()).logEvent(r,{message_id:n[Ue],message_name:n[Kt],message_time:n[qt],message_device_time:Math.floor(Date.now()/1e3)})}function Mn(e){switch(e){case I.NOTIFICATION_CLICKED:return"notification_open";case I.PUSH_RECEIVED:return"notification_foreground";default:throw new Error}}async function Rn(e,t){let n=t.data;if(!n.isFirebaseMessaging)return;if(e.onMessageHandler&&n.messageType===I.PUSH_RECEIVED&&(typeof e.onMessageHandler=="function"?e.onMessageHandler(je(n)):e.onMessageHandler.next(je(n))),e.onRegisteredHandler&&n.messageType===I.FID_REGISTERED){let i=n.fid;typeof e.onRegisteredHandler=="function"?e.onRegisteredHandler(i):e.onRegisteredHandler.next(i)}let r=n.data;Dn(r)&&r[Gt]==="1"&&await xn(e,n.messageType,r)}var Bn=e=>{let t=new X(e.getProvider("app").getImmediate(),e.getProvider("installations-internal").getImmediate(),e.getProvider("analytics-internal"));return navigator.serviceWorker.addEventListener("message",n=>Rn(t,n)),t._fidChangeUnsubscribe=Tn(t,e.getProvider("installations").getImmediate()),t},Pn=e=>{let t=e.getProvider("messaging").getImmediate();return{getToken:r=>Qe(t,r),register:r=>te(t,r)}};function Fn(){m(new x("messaging",Bn,"PUBLIC")),m(new x("messaging-internal",Pn,"PRIVATE")),w(Re,Y),w(Re,Y,"esm2020")}async function jn(){try{await ve()}catch{return!1}return typeof window<"u"&&Ae()&&Te()&&"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window&&"fetch"in window&&ServiceWorkerRegistration.prototype.hasOwnProperty("showNotification")&&PushSubscription.prototype.hasOwnProperty("getKey")}async function Ln(e){if(!navigator)throw f.create("only-available-in-window");return e.swRegistration||await Je(e),bn(e)}function Un(e,t){if(!navigator)throw f.create("only-available-in-window");return e.onMessageHandler=t,()=>{e.onMessageHandler=null}}function zn(e,t){return e.onRegisteredHandler=t,()=>{e.onRegisteredHandler===t&&(e.onRegisteredHandler=null)}}function Wn(e,t){return e.onUnregisteredHandler=t,()=>{e.onUnregisteredHandler===t&&(e.onUnregisteredHandler=null)}}async function $n(e){if(!navigator)throw f.create("only-available-in-window");let n=(await j(e.firebaseDependencies).catch(()=>{}))?.fid??await e.firebaseDependencies.installations.getId();await Ke(e.firebaseDependencies,n);try{await He(e.firebaseDependencies)}catch{}try{await Ve(e.firebaseDependencies)}catch{}let r=e.onUnregisteredHandler;r&&(typeof r=="function"?r(n):r.next(n))}function br(e=L()){return jn().then(t=>{if(!t)throw f.create("unsupported-browser")},t=>{throw f.create("indexed-db-unsupported")}),C(h(e),"messaging").getImmediate()}async function yr(e,t){return e=h(e),Qe(e,t)}function mr(e){return e=h(e),Ln(e)}function wr(e,t){return e=h(e),Un(e,t)}async function _r(e,t){return e=h(e),te(e,t)}async function Er(e){return e=h(e),$n(e)}function Ir(e,t){return e=h(e),zn(e,t)}function Sr(e,t){return e=h(e),Wn(e,t)}Fn();export{mr as deleteToken,br as getMessaging,yr as getToken,jn as isSupported,wr as onMessage,Ir as onRegistered,Sr as onUnregistered,_r as register,Er as unregister};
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
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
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
@firebase/util/dist/index.esm.js:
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

@firebase/util/dist/index.esm.js:
@firebase/component/dist/esm/index.esm.js:
@firebase/component/dist/esm/index.esm.js:
@firebase/component/dist/esm/index.esm.js:
@firebase/installations/dist/esm/index.esm.js:
@firebase/installations/dist/esm/index.esm.js:
@firebase/util/dist/index.esm.js:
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

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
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
@firebase/util/dist/index.esm.js:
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

@firebase/installations/dist/esm/index.esm.js:
@firebase/installations/dist/esm/index.esm.js:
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

@firebase/messaging/dist/esm/index.esm.js:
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
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except
   * in compliance with the License. You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software distributed under the License
   * is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express
   * or implied. See the License for the specific language governing permissions and limitations under
   * the License.
   *)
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
   * Copyright 2026 Google LLC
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
//# sourceMappingURL=index.esm-N3HHN6FH.js.map

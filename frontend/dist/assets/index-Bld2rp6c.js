(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=n(i);fetch(i.href,a)}})();function rd(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var zo={exports:{}},kl={},Mo={exports:{}},A={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mr=Symbol.for("react.element"),ld=Symbol.for("react.portal"),id=Symbol.for("react.fragment"),ad=Symbol.for("react.strict_mode"),sd=Symbol.for("react.profiler"),od=Symbol.for("react.provider"),ud=Symbol.for("react.context"),cd=Symbol.for("react.forward_ref"),dd=Symbol.for("react.suspense"),fd=Symbol.for("react.memo"),pd=Symbol.for("react.lazy"),ds=Symbol.iterator;function md(e){return e===null||typeof e!="object"?null:(e=ds&&e[ds]||e["@@iterator"],typeof e=="function"?e:null)}var Lo={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Po=Object.assign,_o={};function Cn(e,t,n){this.props=e,this.context=t,this.refs=_o,this.updater=n||Lo}Cn.prototype.isReactComponent={};Cn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Cn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Io(){}Io.prototype=Cn.prototype;function la(e,t,n){this.props=e,this.context=t,this.refs=_o,this.updater=n||Lo}var ia=la.prototype=new Io;ia.constructor=la;Po(ia,Cn.prototype);ia.isPureReactComponent=!0;var fs=Array.isArray,To=Object.prototype.hasOwnProperty,aa={current:null},Do={key:!0,ref:!0,__self:!0,__source:!0};function Ro(e,t,n){var r,i={},a=null,s=null;if(t!=null)for(r in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(a=""+t.key),t)To.call(t,r)&&!Do.hasOwnProperty(r)&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var u=Array(o),d=0;d<o;d++)u[d]=arguments[d+2];i.children=u}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return{$$typeof:mr,type:e,key:a,ref:s,props:i,_owner:aa.current}}function hd(e,t){return{$$typeof:mr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function sa(e){return typeof e=="object"&&e!==null&&e.$$typeof===mr}function vd(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var ps=/\/+/g;function Fl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?vd(""+e.key):t.toString(36)}function Or(e,t,n,r,i){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(a){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case mr:case ld:s=!0}}if(s)return s=e,i=i(s),e=r===""?"."+Fl(s,0):r,fs(i)?(n="",e!=null&&(n=e.replace(ps,"$&/")+"/"),Or(i,t,n,"",function(d){return d})):i!=null&&(sa(i)&&(i=hd(i,n+(!i.key||s&&s.key===i.key?"":(""+i.key).replace(ps,"$&/")+"/")+e)),t.push(i)),1;if(s=0,r=r===""?".":r+":",fs(e))for(var o=0;o<e.length;o++){a=e[o];var u=r+Fl(a,o);s+=Or(a,t,n,u,i)}else if(u=md(e),typeof u=="function")for(e=u.call(e),o=0;!(a=e.next()).done;)a=a.value,u=r+Fl(a,o++),s+=Or(a,t,n,u,i);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function kr(e,t,n){if(e==null)return e;var r=[],i=0;return Or(e,r,"","",function(a){return t.call(n,a,i++)}),r}function gd(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ge={current:null},Fr={transition:null},xd={ReactCurrentDispatcher:ge,ReactCurrentBatchConfig:Fr,ReactCurrentOwner:aa};function Ao(){throw Error("act(...) is not supported in production builds of React.")}A.Children={map:kr,forEach:function(e,t,n){kr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return kr(e,function(){t++}),t},toArray:function(e){return kr(e,function(t){return t})||[]},only:function(e){if(!sa(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};A.Component=Cn;A.Fragment=id;A.Profiler=sd;A.PureComponent=la;A.StrictMode=ad;A.Suspense=dd;A.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=xd;A.act=Ao;A.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Po({},e.props),i=e.key,a=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,s=aa.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(u in t)To.call(t,u)&&!Do.hasOwnProperty(u)&&(r[u]=t[u]===void 0&&o!==void 0?o[u]:t[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){o=Array(u);for(var d=0;d<u;d++)o[d]=arguments[d+2];r.children=o}return{$$typeof:mr,type:e.type,key:i,ref:a,props:r,_owner:s}};A.createContext=function(e){return e={$$typeof:ud,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:od,_context:e},e.Consumer=e};A.createElement=Ro;A.createFactory=function(e){var t=Ro.bind(null,e);return t.type=e,t};A.createRef=function(){return{current:null}};A.forwardRef=function(e){return{$$typeof:cd,render:e}};A.isValidElement=sa;A.lazy=function(e){return{$$typeof:pd,_payload:{_status:-1,_result:e},_init:gd}};A.memo=function(e,t){return{$$typeof:fd,type:e,compare:t===void 0?null:t}};A.startTransition=function(e){var t=Fr.transition;Fr.transition={};try{e()}finally{Fr.transition=t}};A.unstable_act=Ao;A.useCallback=function(e,t){return ge.current.useCallback(e,t)};A.useContext=function(e){return ge.current.useContext(e)};A.useDebugValue=function(){};A.useDeferredValue=function(e){return ge.current.useDeferredValue(e)};A.useEffect=function(e,t){return ge.current.useEffect(e,t)};A.useId=function(){return ge.current.useId()};A.useImperativeHandle=function(e,t,n){return ge.current.useImperativeHandle(e,t,n)};A.useInsertionEffect=function(e,t){return ge.current.useInsertionEffect(e,t)};A.useLayoutEffect=function(e,t){return ge.current.useLayoutEffect(e,t)};A.useMemo=function(e,t){return ge.current.useMemo(e,t)};A.useReducer=function(e,t,n){return ge.current.useReducer(e,t,n)};A.useRef=function(e){return ge.current.useRef(e)};A.useState=function(e){return ge.current.useState(e)};A.useSyncExternalStore=function(e,t,n){return ge.current.useSyncExternalStore(e,t,n)};A.useTransition=function(){return ge.current.useTransition()};A.version="18.3.1";Mo.exports=A;var L=Mo.exports;const yd=rd(L);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kd=L,wd=Symbol.for("react.element"),jd=Symbol.for("react.fragment"),Nd=Object.prototype.hasOwnProperty,bd=kd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Sd={key:!0,ref:!0,__self:!0,__source:!0};function Oo(e,t,n){var r,i={},a=null,s=null;n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(s=t.ref);for(r in t)Nd.call(t,r)&&!Sd.hasOwnProperty(r)&&(i[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);return{$$typeof:wd,type:e,key:a,ref:s,props:i,_owner:bd.current}}kl.Fragment=jd;kl.jsx=Oo;kl.jsxs=Oo;zo.exports=kl;var l=zo.exports,di={},Fo={exports:{}},ze={},Bo={exports:{}},Uo={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(N,D){var P=N.length;N.push(D);e:for(;0<P;){var V=P-1>>>1,X=N[V];if(0<i(X,D))N[V]=D,N[P]=X,P=V;else break e}}function n(N){return N.length===0?null:N[0]}function r(N){if(N.length===0)return null;var D=N[0],P=N.pop();if(P!==D){N[0]=P;e:for(var V=0,X=N.length,_t=X>>>1;V<_t;){var Qe=2*(V+1)-1,Gt=N[Qe],qe=Qe+1,Xt=N[qe];if(0>i(Gt,P))qe<X&&0>i(Xt,Gt)?(N[V]=Xt,N[qe]=P,V=qe):(N[V]=Gt,N[Qe]=P,V=Qe);else if(qe<X&&0>i(Xt,P))N[V]=Xt,N[qe]=P,V=qe;else break e}}return D}function i(N,D){var P=N.sortIndex-D.sortIndex;return P!==0?P:N.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var s=Date,o=s.now();e.unstable_now=function(){return s.now()-o}}var u=[],d=[],m=1,c=null,h=3,k=!1,x=!1,v=!1,I=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,f=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(N){for(var D=n(d);D!==null;){if(D.callback===null)r(d);else if(D.startTime<=N)r(d),D.sortIndex=D.expirationTime,t(u,D);else break;D=n(d)}}function w(N){if(v=!1,g(N),!x)if(n(u)!==null)x=!0,me(b);else{var D=n(d);D!==null&&Le(w,D.startTime-N)}}function b(N,D){x=!1,v&&(v=!1,p(M),M=-1),k=!0;var P=h;try{for(g(D),c=n(u);c!==null&&(!(c.expirationTime>D)||N&&!ie());){var V=c.callback;if(typeof V=="function"){c.callback=null,h=c.priorityLevel;var X=V(c.expirationTime<=D);D=e.unstable_now(),typeof X=="function"?c.callback=X:c===n(u)&&r(u),g(D)}else r(u);c=n(u)}if(c!==null)var _t=!0;else{var Qe=n(d);Qe!==null&&Le(w,Qe.startTime-D),_t=!1}return _t}finally{c=null,h=P,k=!1}}var z=!1,C=null,M=-1,T=5,R=-1;function ie(){return!(e.unstable_now()-R<T)}function K(){if(C!==null){var N=e.unstable_now();R=N;var D=!0;try{D=C(!0,N)}finally{D?pe():(z=!1,C=null)}}else z=!1}var pe;if(typeof f=="function")pe=function(){f(K)};else if(typeof MessageChannel<"u"){var Oe=new MessageChannel,Yt=Oe.port2;Oe.port1.onmessage=K,pe=function(){Yt.postMessage(null)}}else pe=function(){I(K,0)};function me(N){C=N,z||(z=!0,pe())}function Le(N,D){M=I(function(){N(e.unstable_now())},D)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(N){N.callback=null},e.unstable_continueExecution=function(){x||k||(x=!0,me(b))},e.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<N?Math.floor(1e3/N):5},e.unstable_getCurrentPriorityLevel=function(){return h},e.unstable_getFirstCallbackNode=function(){return n(u)},e.unstable_next=function(N){switch(h){case 1:case 2:case 3:var D=3;break;default:D=h}var P=h;h=D;try{return N()}finally{h=P}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(N,D){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var P=h;h=N;try{return D()}finally{h=P}},e.unstable_scheduleCallback=function(N,D,P){var V=e.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?V+P:V):P=V,N){case 1:var X=-1;break;case 2:X=250;break;case 5:X=1073741823;break;case 4:X=1e4;break;default:X=5e3}return X=P+X,N={id:m++,callback:D,priorityLevel:N,startTime:P,expirationTime:X,sortIndex:-1},P>V?(N.sortIndex=P,t(d,N),n(u)===null&&N===n(d)&&(v?(p(M),M=-1):v=!0,Le(w,P-V))):(N.sortIndex=X,t(u,N),x||k||(x=!0,me(b))),N},e.unstable_shouldYield=ie,e.unstable_wrapCallback=function(N){var D=h;return function(){var P=h;h=D;try{return N.apply(this,arguments)}finally{h=P}}}})(Uo);Bo.exports=Uo;var Cd=Bo.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ed=L,Ee=Cd;function j(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var $o=new Set,Xn={};function qt(e,t){yn(e,t),yn(e+"Capture",t)}function yn(e,t){for(Xn[e]=t,e=0;e<t.length;e++)$o.add(t[e])}var lt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),fi=Object.prototype.hasOwnProperty,zd=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ms={},hs={};function Md(e){return fi.call(hs,e)?!0:fi.call(ms,e)?!1:zd.test(e)?hs[e]=!0:(ms[e]=!0,!1)}function Ld(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Pd(e,t,n,r){if(t===null||typeof t>"u"||Ld(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function xe(e,t,n,r,i,a,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=s}var oe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){oe[e]=new xe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];oe[t]=new xe(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){oe[e]=new xe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){oe[e]=new xe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){oe[e]=new xe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){oe[e]=new xe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){oe[e]=new xe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){oe[e]=new xe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){oe[e]=new xe(e,5,!1,e.toLowerCase(),null,!1,!1)});var oa=/[\-:]([a-z])/g;function ua(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(oa,ua);oe[t]=new xe(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(oa,ua);oe[t]=new xe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(oa,ua);oe[t]=new xe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){oe[e]=new xe(e,1,!1,e.toLowerCase(),null,!1,!1)});oe.xlinkHref=new xe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){oe[e]=new xe(e,1,!1,e.toLowerCase(),null,!0,!0)});function ca(e,t,n,r){var i=oe.hasOwnProperty(t)?oe[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Pd(t,n,i,r)&&(n=null),r||i===null?Md(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var ut=Ed.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,wr=Symbol.for("react.element"),en=Symbol.for("react.portal"),tn=Symbol.for("react.fragment"),da=Symbol.for("react.strict_mode"),pi=Symbol.for("react.profiler"),Ho=Symbol.for("react.provider"),Vo=Symbol.for("react.context"),fa=Symbol.for("react.forward_ref"),mi=Symbol.for("react.suspense"),hi=Symbol.for("react.suspense_list"),pa=Symbol.for("react.memo"),ft=Symbol.for("react.lazy"),Wo=Symbol.for("react.offscreen"),vs=Symbol.iterator;function Mn(e){return e===null||typeof e!="object"?null:(e=vs&&e[vs]||e["@@iterator"],typeof e=="function"?e:null)}var q=Object.assign,Bl;function On(e){if(Bl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Bl=t&&t[1]||""}return`
`+Bl+e}var Ul=!1;function $l(e,t){if(!e||Ul)return"";Ul=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var r=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){r=d}e.call(t.prototype)}else{try{throw Error()}catch(d){r=d}e()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var i=d.stack.split(`
`),a=r.stack.split(`
`),s=i.length-1,o=a.length-1;1<=s&&0<=o&&i[s]!==a[o];)o--;for(;1<=s&&0<=o;s--,o--)if(i[s]!==a[o]){if(s!==1||o!==1)do if(s--,o--,0>o||i[s]!==a[o]){var u=`
`+i[s].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=s&&0<=o);break}}}finally{Ul=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?On(e):""}function _d(e){switch(e.tag){case 5:return On(e.type);case 16:return On("Lazy");case 13:return On("Suspense");case 19:return On("SuspenseList");case 0:case 2:case 15:return e=$l(e.type,!1),e;case 11:return e=$l(e.type.render,!1),e;case 1:return e=$l(e.type,!0),e;default:return""}}function vi(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case tn:return"Fragment";case en:return"Portal";case pi:return"Profiler";case da:return"StrictMode";case mi:return"Suspense";case hi:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Vo:return(e.displayName||"Context")+".Consumer";case Ho:return(e._context.displayName||"Context")+".Provider";case fa:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case pa:return t=e.displayName||null,t!==null?t:vi(e.type)||"Memo";case ft:t=e._payload,e=e._init;try{return vi(e(t))}catch{}}return null}function Id(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return vi(t);case 8:return t===da?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Et(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Qo(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Td(e){var t=Qo(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(s){r=""+s,a.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function jr(e){e._valueTracker||(e._valueTracker=Td(e))}function qo(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Qo(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Gr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function gi(e,t){var n=t.checked;return q({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function gs(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Et(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Ko(e,t){t=t.checked,t!=null&&ca(e,"checked",t,!1)}function xi(e,t){Ko(e,t);var n=Et(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?yi(e,t.type,n):t.hasOwnProperty("defaultValue")&&yi(e,t.type,Et(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function xs(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function yi(e,t,n){(t!=="number"||Gr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Fn=Array.isArray;function pn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Et(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ki(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(j(91));return q({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ys(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(j(92));if(Fn(n)){if(1<n.length)throw Error(j(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Et(n)}}function Yo(e,t){var n=Et(t.value),r=Et(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function ks(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Go(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function wi(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Go(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Nr,Xo=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Nr=Nr||document.createElement("div"),Nr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Nr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Zn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var $n={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Dd=["Webkit","ms","Moz","O"];Object.keys($n).forEach(function(e){Dd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),$n[t]=$n[e]})});function Zo(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||$n.hasOwnProperty(e)&&$n[e]?(""+t).trim():t+"px"}function Jo(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=Zo(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var Rd=q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ji(e,t){if(t){if(Rd[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(j(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(j(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(j(61))}if(t.style!=null&&typeof t.style!="object")throw Error(j(62))}}function Ni(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bi=null;function ma(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Si=null,mn=null,hn=null;function ws(e){if(e=gr(e)){if(typeof Si!="function")throw Error(j(280));var t=e.stateNode;t&&(t=Sl(t),Si(e.stateNode,e.type,t))}}function eu(e){mn?hn?hn.push(e):hn=[e]:mn=e}function tu(){if(mn){var e=mn,t=hn;if(hn=mn=null,ws(e),t)for(e=0;e<t.length;e++)ws(t[e])}}function nu(e,t){return e(t)}function ru(){}var Hl=!1;function lu(e,t,n){if(Hl)return e(t,n);Hl=!0;try{return nu(e,t,n)}finally{Hl=!1,(mn!==null||hn!==null)&&(ru(),tu())}}function Jn(e,t){var n=e.stateNode;if(n===null)return null;var r=Sl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(j(231,t,typeof n));return n}var Ci=!1;if(lt)try{var Ln={};Object.defineProperty(Ln,"passive",{get:function(){Ci=!0}}),window.addEventListener("test",Ln,Ln),window.removeEventListener("test",Ln,Ln)}catch{Ci=!1}function Ad(e,t,n,r,i,a,s,o,u){var d=Array.prototype.slice.call(arguments,3);try{t.apply(n,d)}catch(m){this.onError(m)}}var Hn=!1,Xr=null,Zr=!1,Ei=null,Od={onError:function(e){Hn=!0,Xr=e}};function Fd(e,t,n,r,i,a,s,o,u){Hn=!1,Xr=null,Ad.apply(Od,arguments)}function Bd(e,t,n,r,i,a,s,o,u){if(Fd.apply(this,arguments),Hn){if(Hn){var d=Xr;Hn=!1,Xr=null}else throw Error(j(198));Zr||(Zr=!0,Ei=d)}}function Kt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function iu(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function js(e){if(Kt(e)!==e)throw Error(j(188))}function Ud(e){var t=e.alternate;if(!t){if(t=Kt(e),t===null)throw Error(j(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return js(i),e;if(a===r)return js(i),t;a=a.sibling}throw Error(j(188))}if(n.return!==r.return)n=i,r=a;else{for(var s=!1,o=i.child;o;){if(o===n){s=!0,n=i,r=a;break}if(o===r){s=!0,r=i,n=a;break}o=o.sibling}if(!s){for(o=a.child;o;){if(o===n){s=!0,n=a,r=i;break}if(o===r){s=!0,r=a,n=i;break}o=o.sibling}if(!s)throw Error(j(189))}}if(n.alternate!==r)throw Error(j(190))}if(n.tag!==3)throw Error(j(188));return n.stateNode.current===n?e:t}function au(e){return e=Ud(e),e!==null?su(e):null}function su(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=su(e);if(t!==null)return t;e=e.sibling}return null}var ou=Ee.unstable_scheduleCallback,Ns=Ee.unstable_cancelCallback,$d=Ee.unstable_shouldYield,Hd=Ee.unstable_requestPaint,G=Ee.unstable_now,Vd=Ee.unstable_getCurrentPriorityLevel,ha=Ee.unstable_ImmediatePriority,uu=Ee.unstable_UserBlockingPriority,Jr=Ee.unstable_NormalPriority,Wd=Ee.unstable_LowPriority,cu=Ee.unstable_IdlePriority,wl=null,Xe=null;function Qd(e){if(Xe&&typeof Xe.onCommitFiberRoot=="function")try{Xe.onCommitFiberRoot(wl,e,void 0,(e.current.flags&128)===128)}catch{}}var He=Math.clz32?Math.clz32:Yd,qd=Math.log,Kd=Math.LN2;function Yd(e){return e>>>=0,e===0?32:31-(qd(e)/Kd|0)|0}var br=64,Sr=4194304;function Bn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function el(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,a=e.pingedLanes,s=n&268435455;if(s!==0){var o=s&~i;o!==0?r=Bn(o):(a&=s,a!==0&&(r=Bn(a)))}else s=n&~i,s!==0?r=Bn(s):a!==0&&(r=Bn(a));if(r===0)return 0;if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,a=t&-t,i>=a||i===16&&(a&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-He(t),i=1<<n,r|=e[n],t&=~i;return r}function Gd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var s=31-He(a),o=1<<s,u=i[s];u===-1?(!(o&n)||o&r)&&(i[s]=Gd(o,t)):u<=t&&(e.expiredLanes|=o),a&=~o}}function zi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function du(){var e=br;return br<<=1,!(br&4194240)&&(br=64),e}function Vl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function hr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-He(t),e[t]=n}function Zd(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-He(n),a=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~a}}function va(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-He(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var F=0;function fu(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var pu,ga,mu,hu,vu,Mi=!1,Cr=[],yt=null,kt=null,wt=null,er=new Map,tr=new Map,mt=[],Jd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function bs(e,t){switch(e){case"focusin":case"focusout":yt=null;break;case"dragenter":case"dragleave":kt=null;break;case"mouseover":case"mouseout":wt=null;break;case"pointerover":case"pointerout":er.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":tr.delete(t.pointerId)}}function Pn(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=gr(t),t!==null&&ga(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function ef(e,t,n,r,i){switch(t){case"focusin":return yt=Pn(yt,e,t,n,r,i),!0;case"dragenter":return kt=Pn(kt,e,t,n,r,i),!0;case"mouseover":return wt=Pn(wt,e,t,n,r,i),!0;case"pointerover":var a=i.pointerId;return er.set(a,Pn(er.get(a)||null,e,t,n,r,i)),!0;case"gotpointercapture":return a=i.pointerId,tr.set(a,Pn(tr.get(a)||null,e,t,n,r,i)),!0}return!1}function gu(e){var t=Rt(e.target);if(t!==null){var n=Kt(t);if(n!==null){if(t=n.tag,t===13){if(t=iu(n),t!==null){e.blockedOn=t,vu(e.priority,function(){mu(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Br(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Li(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);bi=r,n.target.dispatchEvent(r),bi=null}else return t=gr(n),t!==null&&ga(t),e.blockedOn=n,!1;t.shift()}return!0}function Ss(e,t,n){Br(e)&&n.delete(t)}function tf(){Mi=!1,yt!==null&&Br(yt)&&(yt=null),kt!==null&&Br(kt)&&(kt=null),wt!==null&&Br(wt)&&(wt=null),er.forEach(Ss),tr.forEach(Ss)}function _n(e,t){e.blockedOn===t&&(e.blockedOn=null,Mi||(Mi=!0,Ee.unstable_scheduleCallback(Ee.unstable_NormalPriority,tf)))}function nr(e){function t(i){return _n(i,e)}if(0<Cr.length){_n(Cr[0],e);for(var n=1;n<Cr.length;n++){var r=Cr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(yt!==null&&_n(yt,e),kt!==null&&_n(kt,e),wt!==null&&_n(wt,e),er.forEach(t),tr.forEach(t),n=0;n<mt.length;n++)r=mt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<mt.length&&(n=mt[0],n.blockedOn===null);)gu(n),n.blockedOn===null&&mt.shift()}var vn=ut.ReactCurrentBatchConfig,tl=!0;function nf(e,t,n,r){var i=F,a=vn.transition;vn.transition=null;try{F=1,xa(e,t,n,r)}finally{F=i,vn.transition=a}}function rf(e,t,n,r){var i=F,a=vn.transition;vn.transition=null;try{F=4,xa(e,t,n,r)}finally{F=i,vn.transition=a}}function xa(e,t,n,r){if(tl){var i=Li(e,t,n,r);if(i===null)ei(e,t,r,nl,n),bs(e,r);else if(ef(i,e,t,n,r))r.stopPropagation();else if(bs(e,r),t&4&&-1<Jd.indexOf(e)){for(;i!==null;){var a=gr(i);if(a!==null&&pu(a),a=Li(e,t,n,r),a===null&&ei(e,t,r,nl,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else ei(e,t,r,null,n)}}var nl=null;function Li(e,t,n,r){if(nl=null,e=ma(r),e=Rt(e),e!==null)if(t=Kt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=iu(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return nl=e,null}function xu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Vd()){case ha:return 1;case uu:return 4;case Jr:case Wd:return 16;case cu:return 536870912;default:return 16}default:return 16}}var gt=null,ya=null,Ur=null;function yu(){if(Ur)return Ur;var e,t=ya,n=t.length,r,i="value"in gt?gt.value:gt.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var s=n-e;for(r=1;r<=s&&t[n-r]===i[a-r];r++);return Ur=i.slice(e,1<r?1-r:void 0)}function $r(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Er(){return!0}function Cs(){return!1}function Me(e){function t(n,r,i,a,s){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Er:Cs,this.isPropagationStopped=Cs,this}return q(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Er)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Er)},persist:function(){},isPersistent:Er}),t}var En={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ka=Me(En),vr=q({},En,{view:0,detail:0}),lf=Me(vr),Wl,Ql,In,jl=q({},vr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==In&&(In&&e.type==="mousemove"?(Wl=e.screenX-In.screenX,Ql=e.screenY-In.screenY):Ql=Wl=0,In=e),Wl)},movementY:function(e){return"movementY"in e?e.movementY:Ql}}),Es=Me(jl),af=q({},jl,{dataTransfer:0}),sf=Me(af),of=q({},vr,{relatedTarget:0}),ql=Me(of),uf=q({},En,{animationName:0,elapsedTime:0,pseudoElement:0}),cf=Me(uf),df=q({},En,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ff=Me(df),pf=q({},En,{data:0}),zs=Me(pf),mf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hf={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=vf[e])?!!t[e]:!1}function wa(){return gf}var xf=q({},vr,{key:function(e){if(e.key){var t=mf[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=$r(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?hf[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wa,charCode:function(e){return e.type==="keypress"?$r(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?$r(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),yf=Me(xf),kf=q({},jl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ms=Me(kf),wf=q({},vr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wa}),jf=Me(wf),Nf=q({},En,{propertyName:0,elapsedTime:0,pseudoElement:0}),bf=Me(Nf),Sf=q({},jl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Cf=Me(Sf),Ef=[9,13,27,32],ja=lt&&"CompositionEvent"in window,Vn=null;lt&&"documentMode"in document&&(Vn=document.documentMode);var zf=lt&&"TextEvent"in window&&!Vn,ku=lt&&(!ja||Vn&&8<Vn&&11>=Vn),Ls=" ",Ps=!1;function wu(e,t){switch(e){case"keyup":return Ef.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ju(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var nn=!1;function Mf(e,t){switch(e){case"compositionend":return ju(t);case"keypress":return t.which!==32?null:(Ps=!0,Ls);case"textInput":return e=t.data,e===Ls&&Ps?null:e;default:return null}}function Lf(e,t){if(nn)return e==="compositionend"||!ja&&wu(e,t)?(e=yu(),Ur=ya=gt=null,nn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ku&&t.locale!=="ko"?null:t.data;default:return null}}var Pf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _s(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Pf[e.type]:t==="textarea"}function Nu(e,t,n,r){eu(r),t=rl(t,"onChange"),0<t.length&&(n=new ka("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Wn=null,rr=null;function _f(e){Tu(e,0)}function Nl(e){var t=an(e);if(qo(t))return e}function If(e,t){if(e==="change")return t}var bu=!1;if(lt){var Kl;if(lt){var Yl="oninput"in document;if(!Yl){var Is=document.createElement("div");Is.setAttribute("oninput","return;"),Yl=typeof Is.oninput=="function"}Kl=Yl}else Kl=!1;bu=Kl&&(!document.documentMode||9<document.documentMode)}function Ts(){Wn&&(Wn.detachEvent("onpropertychange",Su),rr=Wn=null)}function Su(e){if(e.propertyName==="value"&&Nl(rr)){var t=[];Nu(t,rr,e,ma(e)),lu(_f,t)}}function Tf(e,t,n){e==="focusin"?(Ts(),Wn=t,rr=n,Wn.attachEvent("onpropertychange",Su)):e==="focusout"&&Ts()}function Df(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Nl(rr)}function Rf(e,t){if(e==="click")return Nl(t)}function Af(e,t){if(e==="input"||e==="change")return Nl(t)}function Of(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var We=typeof Object.is=="function"?Object.is:Of;function lr(e,t){if(We(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!fi.call(t,i)||!We(e[i],t[i]))return!1}return!0}function Ds(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Rs(e,t){var n=Ds(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ds(n)}}function Cu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Cu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Eu(){for(var e=window,t=Gr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Gr(e.document)}return t}function Na(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Ff(e){var t=Eu(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Cu(n.ownerDocument.documentElement,n)){if(r!==null&&Na(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,a=Math.min(r.start,i);r=r.end===void 0?a:Math.min(r.end,i),!e.extend&&a>r&&(i=r,r=a,a=i),i=Rs(n,a);var s=Rs(n,r);i&&s&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Bf=lt&&"documentMode"in document&&11>=document.documentMode,rn=null,Pi=null,Qn=null,_i=!1;function As(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;_i||rn==null||rn!==Gr(r)||(r=rn,"selectionStart"in r&&Na(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Qn&&lr(Qn,r)||(Qn=r,r=rl(Pi,"onSelect"),0<r.length&&(t=new ka("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=rn)))}function zr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var ln={animationend:zr("Animation","AnimationEnd"),animationiteration:zr("Animation","AnimationIteration"),animationstart:zr("Animation","AnimationStart"),transitionend:zr("Transition","TransitionEnd")},Gl={},zu={};lt&&(zu=document.createElement("div").style,"AnimationEvent"in window||(delete ln.animationend.animation,delete ln.animationiteration.animation,delete ln.animationstart.animation),"TransitionEvent"in window||delete ln.transitionend.transition);function bl(e){if(Gl[e])return Gl[e];if(!ln[e])return e;var t=ln[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in zu)return Gl[e]=t[n];return e}var Mu=bl("animationend"),Lu=bl("animationiteration"),Pu=bl("animationstart"),_u=bl("transitionend"),Iu=new Map,Os="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Mt(e,t){Iu.set(e,t),qt(t,[e])}for(var Xl=0;Xl<Os.length;Xl++){var Zl=Os[Xl],Uf=Zl.toLowerCase(),$f=Zl[0].toUpperCase()+Zl.slice(1);Mt(Uf,"on"+$f)}Mt(Mu,"onAnimationEnd");Mt(Lu,"onAnimationIteration");Mt(Pu,"onAnimationStart");Mt("dblclick","onDoubleClick");Mt("focusin","onFocus");Mt("focusout","onBlur");Mt(_u,"onTransitionEnd");yn("onMouseEnter",["mouseout","mouseover"]);yn("onMouseLeave",["mouseout","mouseover"]);yn("onPointerEnter",["pointerout","pointerover"]);yn("onPointerLeave",["pointerout","pointerover"]);qt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));qt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));qt("onBeforeInput",["compositionend","keypress","textInput","paste"]);qt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));qt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));qt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Un="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Hf=new Set("cancel close invalid load scroll toggle".split(" ").concat(Un));function Fs(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Bd(r,t,void 0,e),e.currentTarget=null}function Tu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var s=r.length-1;0<=s;s--){var o=r[s],u=o.instance,d=o.currentTarget;if(o=o.listener,u!==a&&i.isPropagationStopped())break e;Fs(i,o,d),a=u}else for(s=0;s<r.length;s++){if(o=r[s],u=o.instance,d=o.currentTarget,o=o.listener,u!==a&&i.isPropagationStopped())break e;Fs(i,o,d),a=u}}}if(Zr)throw e=Ei,Zr=!1,Ei=null,e}function U(e,t){var n=t[Ai];n===void 0&&(n=t[Ai]=new Set);var r=e+"__bubble";n.has(r)||(Du(t,e,2,!1),n.add(r))}function Jl(e,t,n){var r=0;t&&(r|=4),Du(n,e,r,t)}var Mr="_reactListening"+Math.random().toString(36).slice(2);function ir(e){if(!e[Mr]){e[Mr]=!0,$o.forEach(function(n){n!=="selectionchange"&&(Hf.has(n)||Jl(n,!1,e),Jl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Mr]||(t[Mr]=!0,Jl("selectionchange",!1,t))}}function Du(e,t,n,r){switch(xu(t)){case 1:var i=nf;break;case 4:i=rf;break;default:i=xa}n=i.bind(null,t,n,e),i=void 0,!Ci||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function ei(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var o=r.stateNode.containerInfo;if(o===i||o.nodeType===8&&o.parentNode===i)break;if(s===4)for(s=r.return;s!==null;){var u=s.tag;if((u===3||u===4)&&(u=s.stateNode.containerInfo,u===i||u.nodeType===8&&u.parentNode===i))return;s=s.return}for(;o!==null;){if(s=Rt(o),s===null)return;if(u=s.tag,u===5||u===6){r=a=s;continue e}o=o.parentNode}}r=r.return}lu(function(){var d=a,m=ma(n),c=[];e:{var h=Iu.get(e);if(h!==void 0){var k=ka,x=e;switch(e){case"keypress":if($r(n)===0)break e;case"keydown":case"keyup":k=yf;break;case"focusin":x="focus",k=ql;break;case"focusout":x="blur",k=ql;break;case"beforeblur":case"afterblur":k=ql;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=Es;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=sf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=jf;break;case Mu:case Lu:case Pu:k=cf;break;case _u:k=bf;break;case"scroll":k=lf;break;case"wheel":k=Cf;break;case"copy":case"cut":case"paste":k=ff;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=Ms}var v=(t&4)!==0,I=!v&&e==="scroll",p=v?h!==null?h+"Capture":null:h;v=[];for(var f=d,g;f!==null;){g=f;var w=g.stateNode;if(g.tag===5&&w!==null&&(g=w,p!==null&&(w=Jn(f,p),w!=null&&v.push(ar(f,w,g)))),I)break;f=f.return}0<v.length&&(h=new k(h,x,null,n,m),c.push({event:h,listeners:v}))}}if(!(t&7)){e:{if(h=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",h&&n!==bi&&(x=n.relatedTarget||n.fromElement)&&(Rt(x)||x[it]))break e;if((k||h)&&(h=m.window===m?m:(h=m.ownerDocument)?h.defaultView||h.parentWindow:window,k?(x=n.relatedTarget||n.toElement,k=d,x=x?Rt(x):null,x!==null&&(I=Kt(x),x!==I||x.tag!==5&&x.tag!==6)&&(x=null)):(k=null,x=d),k!==x)){if(v=Es,w="onMouseLeave",p="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(v=Ms,w="onPointerLeave",p="onPointerEnter",f="pointer"),I=k==null?h:an(k),g=x==null?h:an(x),h=new v(w,f+"leave",k,n,m),h.target=I,h.relatedTarget=g,w=null,Rt(m)===d&&(v=new v(p,f+"enter",x,n,m),v.target=g,v.relatedTarget=I,w=v),I=w,k&&x)t:{for(v=k,p=x,f=0,g=v;g;g=Jt(g))f++;for(g=0,w=p;w;w=Jt(w))g++;for(;0<f-g;)v=Jt(v),f--;for(;0<g-f;)p=Jt(p),g--;for(;f--;){if(v===p||p!==null&&v===p.alternate)break t;v=Jt(v),p=Jt(p)}v=null}else v=null;k!==null&&Bs(c,h,k,v,!1),x!==null&&I!==null&&Bs(c,I,x,v,!0)}}e:{if(h=d?an(d):window,k=h.nodeName&&h.nodeName.toLowerCase(),k==="select"||k==="input"&&h.type==="file")var b=If;else if(_s(h))if(bu)b=Af;else{b=Df;var z=Tf}else(k=h.nodeName)&&k.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(b=Rf);if(b&&(b=b(e,d))){Nu(c,b,n,m);break e}z&&z(e,h,d),e==="focusout"&&(z=h._wrapperState)&&z.controlled&&h.type==="number"&&yi(h,"number",h.value)}switch(z=d?an(d):window,e){case"focusin":(_s(z)||z.contentEditable==="true")&&(rn=z,Pi=d,Qn=null);break;case"focusout":Qn=Pi=rn=null;break;case"mousedown":_i=!0;break;case"contextmenu":case"mouseup":case"dragend":_i=!1,As(c,n,m);break;case"selectionchange":if(Bf)break;case"keydown":case"keyup":As(c,n,m)}var C;if(ja)e:{switch(e){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else nn?wu(e,n)&&(M="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(ku&&n.locale!=="ko"&&(nn||M!=="onCompositionStart"?M==="onCompositionEnd"&&nn&&(C=yu()):(gt=m,ya="value"in gt?gt.value:gt.textContent,nn=!0)),z=rl(d,M),0<z.length&&(M=new zs(M,e,null,n,m),c.push({event:M,listeners:z}),C?M.data=C:(C=ju(n),C!==null&&(M.data=C)))),(C=zf?Mf(e,n):Lf(e,n))&&(d=rl(d,"onBeforeInput"),0<d.length&&(m=new zs("onBeforeInput","beforeinput",null,n,m),c.push({event:m,listeners:d}),m.data=C))}Tu(c,t)})}function ar(e,t,n){return{instance:e,listener:t,currentTarget:n}}function rl(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=Jn(e,n),a!=null&&r.unshift(ar(e,a,i)),a=Jn(e,t),a!=null&&r.push(ar(e,a,i))),e=e.return}return r}function Jt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Bs(e,t,n,r,i){for(var a=t._reactName,s=[];n!==null&&n!==r;){var o=n,u=o.alternate,d=o.stateNode;if(u!==null&&u===r)break;o.tag===5&&d!==null&&(o=d,i?(u=Jn(n,a),u!=null&&s.unshift(ar(n,u,o))):i||(u=Jn(n,a),u!=null&&s.push(ar(n,u,o)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var Vf=/\r\n?/g,Wf=/\u0000|\uFFFD/g;function Us(e){return(typeof e=="string"?e:""+e).replace(Vf,`
`).replace(Wf,"")}function Lr(e,t,n){if(t=Us(t),Us(e)!==t&&n)throw Error(j(425))}function ll(){}var Ii=null,Ti=null;function Di(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ri=typeof setTimeout=="function"?setTimeout:void 0,Qf=typeof clearTimeout=="function"?clearTimeout:void 0,$s=typeof Promise=="function"?Promise:void 0,qf=typeof queueMicrotask=="function"?queueMicrotask:typeof $s<"u"?function(e){return $s.resolve(null).then(e).catch(Kf)}:Ri;function Kf(e){setTimeout(function(){throw e})}function ti(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),nr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);nr(t)}function jt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Hs(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var zn=Math.random().toString(36).slice(2),Ge="__reactFiber$"+zn,sr="__reactProps$"+zn,it="__reactContainer$"+zn,Ai="__reactEvents$"+zn,Yf="__reactListeners$"+zn,Gf="__reactHandles$"+zn;function Rt(e){var t=e[Ge];if(t)return t;for(var n=e.parentNode;n;){if(t=n[it]||n[Ge]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Hs(e);e!==null;){if(n=e[Ge])return n;e=Hs(e)}return t}e=n,n=e.parentNode}return null}function gr(e){return e=e[Ge]||e[it],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function an(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(j(33))}function Sl(e){return e[sr]||null}var Oi=[],sn=-1;function Lt(e){return{current:e}}function $(e){0>sn||(e.current=Oi[sn],Oi[sn]=null,sn--)}function B(e,t){sn++,Oi[sn]=e.current,e.current=t}var zt={},fe=Lt(zt),we=Lt(!1),$t=zt;function kn(e,t){var n=e.type.contextTypes;if(!n)return zt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in n)i[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function je(e){return e=e.childContextTypes,e!=null}function il(){$(we),$(fe)}function Vs(e,t,n){if(fe.current!==zt)throw Error(j(168));B(fe,t),B(we,n)}function Ru(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(j(108,Id(e)||"Unknown",i));return q({},n,r)}function al(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||zt,$t=fe.current,B(fe,e),B(we,we.current),!0}function Ws(e,t,n){var r=e.stateNode;if(!r)throw Error(j(169));n?(e=Ru(e,t,$t),r.__reactInternalMemoizedMergedChildContext=e,$(we),$(fe),B(fe,e)):$(we),B(we,n)}var et=null,Cl=!1,ni=!1;function Au(e){et===null?et=[e]:et.push(e)}function Xf(e){Cl=!0,Au(e)}function Pt(){if(!ni&&et!==null){ni=!0;var e=0,t=F;try{var n=et;for(F=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}et=null,Cl=!1}catch(i){throw et!==null&&(et=et.slice(e+1)),ou(ha,Pt),i}finally{F=t,ni=!1}}return null}var on=[],un=0,sl=null,ol=0,_e=[],Ie=0,Ht=null,tt=1,nt="";function Tt(e,t){on[un++]=ol,on[un++]=sl,sl=e,ol=t}function Ou(e,t,n){_e[Ie++]=tt,_e[Ie++]=nt,_e[Ie++]=Ht,Ht=e;var r=tt;e=nt;var i=32-He(r)-1;r&=~(1<<i),n+=1;var a=32-He(t)+i;if(30<a){var s=i-i%5;a=(r&(1<<s)-1).toString(32),r>>=s,i-=s,tt=1<<32-He(t)+i|n<<i|r,nt=a+e}else tt=1<<a|n<<i|r,nt=e}function ba(e){e.return!==null&&(Tt(e,1),Ou(e,1,0))}function Sa(e){for(;e===sl;)sl=on[--un],on[un]=null,ol=on[--un],on[un]=null;for(;e===Ht;)Ht=_e[--Ie],_e[Ie]=null,nt=_e[--Ie],_e[Ie]=null,tt=_e[--Ie],_e[Ie]=null}var Ce=null,Se=null,H=!1,$e=null;function Fu(e,t){var n=Te(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Qs(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ce=e,Se=jt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ce=e,Se=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Ht!==null?{id:tt,overflow:nt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Te(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ce=e,Se=null,!0):!1;default:return!1}}function Fi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Bi(e){if(H){var t=Se;if(t){var n=t;if(!Qs(e,t)){if(Fi(e))throw Error(j(418));t=jt(n.nextSibling);var r=Ce;t&&Qs(e,t)?Fu(r,n):(e.flags=e.flags&-4097|2,H=!1,Ce=e)}}else{if(Fi(e))throw Error(j(418));e.flags=e.flags&-4097|2,H=!1,Ce=e}}}function qs(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ce=e}function Pr(e){if(e!==Ce)return!1;if(!H)return qs(e),H=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Di(e.type,e.memoizedProps)),t&&(t=Se)){if(Fi(e))throw Bu(),Error(j(418));for(;t;)Fu(e,t),t=jt(t.nextSibling)}if(qs(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Se=jt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Se=null}}else Se=Ce?jt(e.stateNode.nextSibling):null;return!0}function Bu(){for(var e=Se;e;)e=jt(e.nextSibling)}function wn(){Se=Ce=null,H=!1}function Ca(e){$e===null?$e=[e]:$e.push(e)}var Zf=ut.ReactCurrentBatchConfig;function Tn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(j(309));var r=n.stateNode}if(!r)throw Error(j(147,e));var i=r,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(s){var o=i.refs;s===null?delete o[a]:o[a]=s},t._stringRef=a,t)}if(typeof e!="string")throw Error(j(284));if(!n._owner)throw Error(j(290,e))}return e}function _r(e,t){throw e=Object.prototype.toString.call(t),Error(j(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Ks(e){var t=e._init;return t(e._payload)}function Uu(e){function t(p,f){if(e){var g=p.deletions;g===null?(p.deletions=[f],p.flags|=16):g.push(f)}}function n(p,f){if(!e)return null;for(;f!==null;)t(p,f),f=f.sibling;return null}function r(p,f){for(p=new Map;f!==null;)f.key!==null?p.set(f.key,f):p.set(f.index,f),f=f.sibling;return p}function i(p,f){return p=Ct(p,f),p.index=0,p.sibling=null,p}function a(p,f,g){return p.index=g,e?(g=p.alternate,g!==null?(g=g.index,g<f?(p.flags|=2,f):g):(p.flags|=2,f)):(p.flags|=1048576,f)}function s(p){return e&&p.alternate===null&&(p.flags|=2),p}function o(p,f,g,w){return f===null||f.tag!==6?(f=ui(g,p.mode,w),f.return=p,f):(f=i(f,g),f.return=p,f)}function u(p,f,g,w){var b=g.type;return b===tn?m(p,f,g.props.children,w,g.key):f!==null&&(f.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===ft&&Ks(b)===f.type)?(w=i(f,g.props),w.ref=Tn(p,f,g),w.return=p,w):(w=Yr(g.type,g.key,g.props,null,p.mode,w),w.ref=Tn(p,f,g),w.return=p,w)}function d(p,f,g,w){return f===null||f.tag!==4||f.stateNode.containerInfo!==g.containerInfo||f.stateNode.implementation!==g.implementation?(f=ci(g,p.mode,w),f.return=p,f):(f=i(f,g.children||[]),f.return=p,f)}function m(p,f,g,w,b){return f===null||f.tag!==7?(f=Bt(g,p.mode,w,b),f.return=p,f):(f=i(f,g),f.return=p,f)}function c(p,f,g){if(typeof f=="string"&&f!==""||typeof f=="number")return f=ui(""+f,p.mode,g),f.return=p,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case wr:return g=Yr(f.type,f.key,f.props,null,p.mode,g),g.ref=Tn(p,null,f),g.return=p,g;case en:return f=ci(f,p.mode,g),f.return=p,f;case ft:var w=f._init;return c(p,w(f._payload),g)}if(Fn(f)||Mn(f))return f=Bt(f,p.mode,g,null),f.return=p,f;_r(p,f)}return null}function h(p,f,g,w){var b=f!==null?f.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return b!==null?null:o(p,f,""+g,w);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case wr:return g.key===b?u(p,f,g,w):null;case en:return g.key===b?d(p,f,g,w):null;case ft:return b=g._init,h(p,f,b(g._payload),w)}if(Fn(g)||Mn(g))return b!==null?null:m(p,f,g,w,null);_r(p,g)}return null}function k(p,f,g,w,b){if(typeof w=="string"&&w!==""||typeof w=="number")return p=p.get(g)||null,o(f,p,""+w,b);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case wr:return p=p.get(w.key===null?g:w.key)||null,u(f,p,w,b);case en:return p=p.get(w.key===null?g:w.key)||null,d(f,p,w,b);case ft:var z=w._init;return k(p,f,g,z(w._payload),b)}if(Fn(w)||Mn(w))return p=p.get(g)||null,m(f,p,w,b,null);_r(f,w)}return null}function x(p,f,g,w){for(var b=null,z=null,C=f,M=f=0,T=null;C!==null&&M<g.length;M++){C.index>M?(T=C,C=null):T=C.sibling;var R=h(p,C,g[M],w);if(R===null){C===null&&(C=T);break}e&&C&&R.alternate===null&&t(p,C),f=a(R,f,M),z===null?b=R:z.sibling=R,z=R,C=T}if(M===g.length)return n(p,C),H&&Tt(p,M),b;if(C===null){for(;M<g.length;M++)C=c(p,g[M],w),C!==null&&(f=a(C,f,M),z===null?b=C:z.sibling=C,z=C);return H&&Tt(p,M),b}for(C=r(p,C);M<g.length;M++)T=k(C,p,M,g[M],w),T!==null&&(e&&T.alternate!==null&&C.delete(T.key===null?M:T.key),f=a(T,f,M),z===null?b=T:z.sibling=T,z=T);return e&&C.forEach(function(ie){return t(p,ie)}),H&&Tt(p,M),b}function v(p,f,g,w){var b=Mn(g);if(typeof b!="function")throw Error(j(150));if(g=b.call(g),g==null)throw Error(j(151));for(var z=b=null,C=f,M=f=0,T=null,R=g.next();C!==null&&!R.done;M++,R=g.next()){C.index>M?(T=C,C=null):T=C.sibling;var ie=h(p,C,R.value,w);if(ie===null){C===null&&(C=T);break}e&&C&&ie.alternate===null&&t(p,C),f=a(ie,f,M),z===null?b=ie:z.sibling=ie,z=ie,C=T}if(R.done)return n(p,C),H&&Tt(p,M),b;if(C===null){for(;!R.done;M++,R=g.next())R=c(p,R.value,w),R!==null&&(f=a(R,f,M),z===null?b=R:z.sibling=R,z=R);return H&&Tt(p,M),b}for(C=r(p,C);!R.done;M++,R=g.next())R=k(C,p,M,R.value,w),R!==null&&(e&&R.alternate!==null&&C.delete(R.key===null?M:R.key),f=a(R,f,M),z===null?b=R:z.sibling=R,z=R);return e&&C.forEach(function(K){return t(p,K)}),H&&Tt(p,M),b}function I(p,f,g,w){if(typeof g=="object"&&g!==null&&g.type===tn&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case wr:e:{for(var b=g.key,z=f;z!==null;){if(z.key===b){if(b=g.type,b===tn){if(z.tag===7){n(p,z.sibling),f=i(z,g.props.children),f.return=p,p=f;break e}}else if(z.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===ft&&Ks(b)===z.type){n(p,z.sibling),f=i(z,g.props),f.ref=Tn(p,z,g),f.return=p,p=f;break e}n(p,z);break}else t(p,z);z=z.sibling}g.type===tn?(f=Bt(g.props.children,p.mode,w,g.key),f.return=p,p=f):(w=Yr(g.type,g.key,g.props,null,p.mode,w),w.ref=Tn(p,f,g),w.return=p,p=w)}return s(p);case en:e:{for(z=g.key;f!==null;){if(f.key===z)if(f.tag===4&&f.stateNode.containerInfo===g.containerInfo&&f.stateNode.implementation===g.implementation){n(p,f.sibling),f=i(f,g.children||[]),f.return=p,p=f;break e}else{n(p,f);break}else t(p,f);f=f.sibling}f=ci(g,p.mode,w),f.return=p,p=f}return s(p);case ft:return z=g._init,I(p,f,z(g._payload),w)}if(Fn(g))return x(p,f,g,w);if(Mn(g))return v(p,f,g,w);_r(p,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,f!==null&&f.tag===6?(n(p,f.sibling),f=i(f,g),f.return=p,p=f):(n(p,f),f=ui(g,p.mode,w),f.return=p,p=f),s(p)):n(p,f)}return I}var jn=Uu(!0),$u=Uu(!1),ul=Lt(null),cl=null,cn=null,Ea=null;function za(){Ea=cn=cl=null}function Ma(e){var t=ul.current;$(ul),e._currentValue=t}function Ui(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function gn(e,t){cl=e,Ea=cn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(ke=!0),e.firstContext=null)}function Re(e){var t=e._currentValue;if(Ea!==e)if(e={context:e,memoizedValue:t,next:null},cn===null){if(cl===null)throw Error(j(308));cn=e,cl.dependencies={lanes:0,firstContext:e}}else cn=cn.next=e;return t}var At=null;function La(e){At===null?At=[e]:At.push(e)}function Hu(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,La(t)):(n.next=i.next,i.next=n),t.interleaved=n,at(e,r)}function at(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var pt=!1;function Pa(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Vu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function rt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Nt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,O&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,at(e,n)}return i=r.interleaved,i===null?(t.next=t,La(r)):(t.next=i.next,i.next=t),r.interleaved=t,at(e,n)}function Hr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,va(e,n)}}function Ys(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?i=a=s:a=a.next=s,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function dl(e,t,n,r){var i=e.updateQueue;pt=!1;var a=i.firstBaseUpdate,s=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var u=o,d=u.next;u.next=null,s===null?a=d:s.next=d,s=u;var m=e.alternate;m!==null&&(m=m.updateQueue,o=m.lastBaseUpdate,o!==s&&(o===null?m.firstBaseUpdate=d:o.next=d,m.lastBaseUpdate=u))}if(a!==null){var c=i.baseState;s=0,m=d=u=null,o=a;do{var h=o.lane,k=o.eventTime;if((r&h)===h){m!==null&&(m=m.next={eventTime:k,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var x=e,v=o;switch(h=t,k=n,v.tag){case 1:if(x=v.payload,typeof x=="function"){c=x.call(k,c,h);break e}c=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=v.payload,h=typeof x=="function"?x.call(k,c,h):x,h==null)break e;c=q({},c,h);break e;case 2:pt=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,h=i.effects,h===null?i.effects=[o]:h.push(o))}else k={eventTime:k,lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},m===null?(d=m=k,u=c):m=m.next=k,s|=h;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;h=o,o=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);if(m===null&&(u=c),i.baseState=u,i.firstBaseUpdate=d,i.lastBaseUpdate=m,t=i.shared.interleaved,t!==null){i=t;do s|=i.lane,i=i.next;while(i!==t)}else a===null&&(i.shared.lanes=0);Wt|=s,e.lanes=s,e.memoizedState=c}}function Gs(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(j(191,i));i.call(r)}}}var xr={},Ze=Lt(xr),or=Lt(xr),ur=Lt(xr);function Ot(e){if(e===xr)throw Error(j(174));return e}function _a(e,t){switch(B(ur,t),B(or,e),B(Ze,xr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:wi(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=wi(t,e)}$(Ze),B(Ze,t)}function Nn(){$(Ze),$(or),$(ur)}function Wu(e){Ot(ur.current);var t=Ot(Ze.current),n=wi(t,e.type);t!==n&&(B(or,e),B(Ze,n))}function Ia(e){or.current===e&&($(Ze),$(or))}var W=Lt(0);function fl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ri=[];function Ta(){for(var e=0;e<ri.length;e++)ri[e]._workInProgressVersionPrimary=null;ri.length=0}var Vr=ut.ReactCurrentDispatcher,li=ut.ReactCurrentBatchConfig,Vt=0,Q=null,ee=null,re=null,pl=!1,qn=!1,cr=0,Jf=0;function ue(){throw Error(j(321))}function Da(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!We(e[n],t[n]))return!1;return!0}function Ra(e,t,n,r,i,a){if(Vt=a,Q=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Vr.current=e===null||e.memoizedState===null?rp:lp,e=n(r,i),qn){a=0;do{if(qn=!1,cr=0,25<=a)throw Error(j(301));a+=1,re=ee=null,t.updateQueue=null,Vr.current=ip,e=n(r,i)}while(qn)}if(Vr.current=ml,t=ee!==null&&ee.next!==null,Vt=0,re=ee=Q=null,pl=!1,t)throw Error(j(300));return e}function Aa(){var e=cr!==0;return cr=0,e}function Ye(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return re===null?Q.memoizedState=re=e:re=re.next=e,re}function Ae(){if(ee===null){var e=Q.alternate;e=e!==null?e.memoizedState:null}else e=ee.next;var t=re===null?Q.memoizedState:re.next;if(t!==null)re=t,ee=e;else{if(e===null)throw Error(j(310));ee=e,e={memoizedState:ee.memoizedState,baseState:ee.baseState,baseQueue:ee.baseQueue,queue:ee.queue,next:null},re===null?Q.memoizedState=re=e:re=re.next=e}return re}function dr(e,t){return typeof t=="function"?t(e):t}function ii(e){var t=Ae(),n=t.queue;if(n===null)throw Error(j(311));n.lastRenderedReducer=e;var r=ee,i=r.baseQueue,a=n.pending;if(a!==null){if(i!==null){var s=i.next;i.next=a.next,a.next=s}r.baseQueue=i=a,n.pending=null}if(i!==null){a=i.next,r=r.baseState;var o=s=null,u=null,d=a;do{var m=d.lane;if((Vt&m)===m)u!==null&&(u=u.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:e(r,d.action);else{var c={lane:m,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};u===null?(o=u=c,s=r):u=u.next=c,Q.lanes|=m,Wt|=m}d=d.next}while(d!==null&&d!==a);u===null?s=r:u.next=o,We(r,t.memoizedState)||(ke=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=u,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do a=i.lane,Q.lanes|=a,Wt|=a,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function ai(e){var t=Ae(),n=t.queue;if(n===null)throw Error(j(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do a=e(a,s.action),s=s.next;while(s!==i);We(a,t.memoizedState)||(ke=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function Qu(){}function qu(e,t){var n=Q,r=Ae(),i=t(),a=!We(r.memoizedState,i);if(a&&(r.memoizedState=i,ke=!0),r=r.queue,Oa(Gu.bind(null,n,r,e),[e]),r.getSnapshot!==t||a||re!==null&&re.memoizedState.tag&1){if(n.flags|=2048,fr(9,Yu.bind(null,n,r,i,t),void 0,null),le===null)throw Error(j(349));Vt&30||Ku(n,t,i)}return i}function Ku(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Q.updateQueue,t===null?(t={lastEffect:null,stores:null},Q.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Yu(e,t,n,r){t.value=n,t.getSnapshot=r,Xu(t)&&Zu(e)}function Gu(e,t,n){return n(function(){Xu(t)&&Zu(e)})}function Xu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!We(e,n)}catch{return!0}}function Zu(e){var t=at(e,1);t!==null&&Ve(t,e,1,-1)}function Xs(e){var t=Ye();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:dr,lastRenderedState:e},t.queue=e,e=e.dispatch=np.bind(null,Q,e),[t.memoizedState,e]}function fr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Q.updateQueue,t===null?(t={lastEffect:null,stores:null},Q.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Ju(){return Ae().memoizedState}function Wr(e,t,n,r){var i=Ye();Q.flags|=e,i.memoizedState=fr(1|t,n,void 0,r===void 0?null:r)}function El(e,t,n,r){var i=Ae();r=r===void 0?null:r;var a=void 0;if(ee!==null){var s=ee.memoizedState;if(a=s.destroy,r!==null&&Da(r,s.deps)){i.memoizedState=fr(t,n,a,r);return}}Q.flags|=e,i.memoizedState=fr(1|t,n,a,r)}function Zs(e,t){return Wr(8390656,8,e,t)}function Oa(e,t){return El(2048,8,e,t)}function ec(e,t){return El(4,2,e,t)}function tc(e,t){return El(4,4,e,t)}function nc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function rc(e,t,n){return n=n!=null?n.concat([e]):null,El(4,4,nc.bind(null,t,e),n)}function Fa(){}function lc(e,t){var n=Ae();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Da(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ic(e,t){var n=Ae();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Da(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function ac(e,t,n){return Vt&21?(We(n,t)||(n=du(),Q.lanes|=n,Wt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,ke=!0),e.memoizedState=n)}function ep(e,t){var n=F;F=n!==0&&4>n?n:4,e(!0);var r=li.transition;li.transition={};try{e(!1),t()}finally{F=n,li.transition=r}}function sc(){return Ae().memoizedState}function tp(e,t,n){var r=St(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},oc(e))uc(t,n);else if(n=Hu(e,t,n,r),n!==null){var i=ve();Ve(n,e,r,i),cc(n,t,r)}}function np(e,t,n){var r=St(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(oc(e))uc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var s=t.lastRenderedState,o=a(s,n);if(i.hasEagerState=!0,i.eagerState=o,We(o,s)){var u=t.interleaved;u===null?(i.next=i,La(t)):(i.next=u.next,u.next=i),t.interleaved=i;return}}catch{}finally{}n=Hu(e,t,i,r),n!==null&&(i=ve(),Ve(n,e,r,i),cc(n,t,r))}}function oc(e){var t=e.alternate;return e===Q||t!==null&&t===Q}function uc(e,t){qn=pl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function cc(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,va(e,n)}}var ml={readContext:Re,useCallback:ue,useContext:ue,useEffect:ue,useImperativeHandle:ue,useInsertionEffect:ue,useLayoutEffect:ue,useMemo:ue,useReducer:ue,useRef:ue,useState:ue,useDebugValue:ue,useDeferredValue:ue,useTransition:ue,useMutableSource:ue,useSyncExternalStore:ue,useId:ue,unstable_isNewReconciler:!1},rp={readContext:Re,useCallback:function(e,t){return Ye().memoizedState=[e,t===void 0?null:t],e},useContext:Re,useEffect:Zs,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Wr(4194308,4,nc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Wr(4194308,4,e,t)},useInsertionEffect:function(e,t){return Wr(4,2,e,t)},useMemo:function(e,t){var n=Ye();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ye();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=tp.bind(null,Q,e),[r.memoizedState,e]},useRef:function(e){var t=Ye();return e={current:e},t.memoizedState=e},useState:Xs,useDebugValue:Fa,useDeferredValue:function(e){return Ye().memoizedState=e},useTransition:function(){var e=Xs(!1),t=e[0];return e=ep.bind(null,e[1]),Ye().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Q,i=Ye();if(H){if(n===void 0)throw Error(j(407));n=n()}else{if(n=t(),le===null)throw Error(j(349));Vt&30||Ku(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,Zs(Gu.bind(null,r,a,e),[e]),r.flags|=2048,fr(9,Yu.bind(null,r,a,n,t),void 0,null),n},useId:function(){var e=Ye(),t=le.identifierPrefix;if(H){var n=nt,r=tt;n=(r&~(1<<32-He(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=cr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Jf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},lp={readContext:Re,useCallback:lc,useContext:Re,useEffect:Oa,useImperativeHandle:rc,useInsertionEffect:ec,useLayoutEffect:tc,useMemo:ic,useReducer:ii,useRef:Ju,useState:function(){return ii(dr)},useDebugValue:Fa,useDeferredValue:function(e){var t=Ae();return ac(t,ee.memoizedState,e)},useTransition:function(){var e=ii(dr)[0],t=Ae().memoizedState;return[e,t]},useMutableSource:Qu,useSyncExternalStore:qu,useId:sc,unstable_isNewReconciler:!1},ip={readContext:Re,useCallback:lc,useContext:Re,useEffect:Oa,useImperativeHandle:rc,useInsertionEffect:ec,useLayoutEffect:tc,useMemo:ic,useReducer:ai,useRef:Ju,useState:function(){return ai(dr)},useDebugValue:Fa,useDeferredValue:function(e){var t=Ae();return ee===null?t.memoizedState=e:ac(t,ee.memoizedState,e)},useTransition:function(){var e=ai(dr)[0],t=Ae().memoizedState;return[e,t]},useMutableSource:Qu,useSyncExternalStore:qu,useId:sc,unstable_isNewReconciler:!1};function Be(e,t){if(e&&e.defaultProps){t=q({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function $i(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:q({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var zl={isMounted:function(e){return(e=e._reactInternals)?Kt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ve(),i=St(e),a=rt(r,i);a.payload=t,n!=null&&(a.callback=n),t=Nt(e,a,i),t!==null&&(Ve(t,e,i,r),Hr(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ve(),i=St(e),a=rt(r,i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=Nt(e,a,i),t!==null&&(Ve(t,e,i,r),Hr(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ve(),r=St(e),i=rt(n,r);i.tag=2,t!=null&&(i.callback=t),t=Nt(e,i,r),t!==null&&(Ve(t,e,r,n),Hr(t,e,r))}};function Js(e,t,n,r,i,a,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,s):t.prototype&&t.prototype.isPureReactComponent?!lr(n,r)||!lr(i,a):!0}function dc(e,t,n){var r=!1,i=zt,a=t.contextType;return typeof a=="object"&&a!==null?a=Re(a):(i=je(t)?$t:fe.current,r=t.contextTypes,a=(r=r!=null)?kn(e,i):zt),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=zl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),t}function eo(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&zl.enqueueReplaceState(t,t.state,null)}function Hi(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},Pa(e);var a=t.contextType;typeof a=="object"&&a!==null?i.context=Re(a):(a=je(t)?$t:fe.current,i.context=kn(e,a)),i.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&($i(e,t,a,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&zl.enqueueReplaceState(i,i.state,null),dl(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function bn(e,t){try{var n="",r=t;do n+=_d(r),r=r.return;while(r);var i=n}catch(a){i=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:i,digest:null}}function si(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Vi(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var ap=typeof WeakMap=="function"?WeakMap:Map;function fc(e,t,n){n=rt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){vl||(vl=!0,ea=r),Vi(e,t)},n}function pc(e,t,n){n=rt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){Vi(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){Vi(e,t),typeof r!="function"&&(bt===null?bt=new Set([this]):bt.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function to(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new ap;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=kp.bind(null,e,t,n),t.then(e,e))}function no(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function ro(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=rt(-1,1),t.tag=2,Nt(n,t,1))),n.lanes|=1),e)}var sp=ut.ReactCurrentOwner,ke=!1;function he(e,t,n,r){t.child=e===null?$u(t,null,n,r):jn(t,e.child,n,r)}function lo(e,t,n,r,i){n=n.render;var a=t.ref;return gn(t,i),r=Ra(e,t,n,r,a,i),n=Aa(),e!==null&&!ke?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,st(e,t,i)):(H&&n&&ba(t),t.flags|=1,he(e,t,r,i),t.child)}function io(e,t,n,r,i){if(e===null){var a=n.type;return typeof a=="function"&&!qa(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,mc(e,t,a,r,i)):(e=Yr(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&i)){var s=a.memoizedProps;if(n=n.compare,n=n!==null?n:lr,n(s,r)&&e.ref===t.ref)return st(e,t,i)}return t.flags|=1,e=Ct(a,r),e.ref=t.ref,e.return=t,t.child=e}function mc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(lr(a,r)&&e.ref===t.ref)if(ke=!1,t.pendingProps=r=a,(e.lanes&i)!==0)e.flags&131072&&(ke=!0);else return t.lanes=e.lanes,st(e,t,i)}return Wi(e,t,n,r,i)}function hc(e,t,n){var r=t.pendingProps,i=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},B(fn,be),be|=n;else{if(!(n&1073741824))return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,B(fn,be),be|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:n,B(fn,be),be|=r}else a!==null?(r=a.baseLanes|n,t.memoizedState=null):r=n,B(fn,be),be|=r;return he(e,t,i,n),t.child}function vc(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Wi(e,t,n,r,i){var a=je(n)?$t:fe.current;return a=kn(t,a),gn(t,i),n=Ra(e,t,n,r,a,i),r=Aa(),e!==null&&!ke?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,st(e,t,i)):(H&&r&&ba(t),t.flags|=1,he(e,t,n,i),t.child)}function ao(e,t,n,r,i){if(je(n)){var a=!0;al(t)}else a=!1;if(gn(t,i),t.stateNode===null)Qr(e,t),dc(t,n,r),Hi(t,n,r,i),r=!0;else if(e===null){var s=t.stateNode,o=t.memoizedProps;s.props=o;var u=s.context,d=n.contextType;typeof d=="object"&&d!==null?d=Re(d):(d=je(n)?$t:fe.current,d=kn(t,d));var m=n.getDerivedStateFromProps,c=typeof m=="function"||typeof s.getSnapshotBeforeUpdate=="function";c||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==r||u!==d)&&eo(t,s,r,d),pt=!1;var h=t.memoizedState;s.state=h,dl(t,r,s,i),u=t.memoizedState,o!==r||h!==u||we.current||pt?(typeof m=="function"&&($i(t,n,m,r),u=t.memoizedState),(o=pt||Js(t,n,o,r,h,u,d))?(c||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),s.props=r,s.state=u,s.context=d,r=o):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{s=t.stateNode,Vu(e,t),o=t.memoizedProps,d=t.type===t.elementType?o:Be(t.type,o),s.props=d,c=t.pendingProps,h=s.context,u=n.contextType,typeof u=="object"&&u!==null?u=Re(u):(u=je(n)?$t:fe.current,u=kn(t,u));var k=n.getDerivedStateFromProps;(m=typeof k=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==c||h!==u)&&eo(t,s,r,u),pt=!1,h=t.memoizedState,s.state=h,dl(t,r,s,i);var x=t.memoizedState;o!==c||h!==x||we.current||pt?(typeof k=="function"&&($i(t,n,k,r),x=t.memoizedState),(d=pt||Js(t,n,d,r,h,x,u)||!1)?(m||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,x,u),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,x,u)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=x),s.props=r,s.state=x,s.context=u,r=d):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),r=!1)}return Qi(e,t,n,r,a,i)}function Qi(e,t,n,r,i,a){vc(e,t);var s=(t.flags&128)!==0;if(!r&&!s)return i&&Ws(t,n,!1),st(e,t,a);r=t.stateNode,sp.current=t;var o=s&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&s?(t.child=jn(t,e.child,null,a),t.child=jn(t,null,o,a)):he(e,t,o,a),t.memoizedState=r.state,i&&Ws(t,n,!0),t.child}function gc(e){var t=e.stateNode;t.pendingContext?Vs(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Vs(e,t.context,!1),_a(e,t.containerInfo)}function so(e,t,n,r,i){return wn(),Ca(i),t.flags|=256,he(e,t,n,r),t.child}var qi={dehydrated:null,treeContext:null,retryLane:0};function Ki(e){return{baseLanes:e,cachePool:null,transitions:null}}function xc(e,t,n){var r=t.pendingProps,i=W.current,a=!1,s=(t.flags&128)!==0,o;if((o=s)||(o=e!==null&&e.memoizedState===null?!1:(i&2)!==0),o?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),B(W,i&1),e===null)return Bi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=r.children,e=r.fallback,a?(r=t.mode,a=t.child,s={mode:"hidden",children:s},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=s):a=Pl(s,r,0,null),e=Bt(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Ki(n),t.memoizedState=qi,e):Ba(t,s));if(i=e.memoizedState,i!==null&&(o=i.dehydrated,o!==null))return op(e,t,s,r,o,i,n);if(a){a=r.fallback,s=t.mode,i=e.child,o=i.sibling;var u={mode:"hidden",children:r.children};return!(s&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=u,t.deletions=null):(r=Ct(i,u),r.subtreeFlags=i.subtreeFlags&14680064),o!==null?a=Ct(o,a):(a=Bt(a,s,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,s=e.child.memoizedState,s=s===null?Ki(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},a.memoizedState=s,a.childLanes=e.childLanes&~n,t.memoizedState=qi,r}return a=e.child,e=a.sibling,r=Ct(a,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Ba(e,t){return t=Pl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Ir(e,t,n,r){return r!==null&&Ca(r),jn(t,e.child,null,n),e=Ba(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function op(e,t,n,r,i,a,s){if(n)return t.flags&256?(t.flags&=-257,r=si(Error(j(422))),Ir(e,t,s,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=r.fallback,i=t.mode,r=Pl({mode:"visible",children:r.children},i,0,null),a=Bt(a,i,s,null),a.flags|=2,r.return=t,a.return=t,r.sibling=a,t.child=r,t.mode&1&&jn(t,e.child,null,s),t.child.memoizedState=Ki(s),t.memoizedState=qi,a);if(!(t.mode&1))return Ir(e,t,s,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var o=r.dgst;return r=o,a=Error(j(419)),r=si(a,r,void 0),Ir(e,t,s,r)}if(o=(s&e.childLanes)!==0,ke||o){if(r=le,r!==null){switch(s&-s){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|s)?0:i,i!==0&&i!==a.retryLane&&(a.retryLane=i,at(e,i),Ve(r,e,i,-1))}return Qa(),r=si(Error(j(421))),Ir(e,t,s,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=wp.bind(null,e),i._reactRetry=t,null):(e=a.treeContext,Se=jt(i.nextSibling),Ce=t,H=!0,$e=null,e!==null&&(_e[Ie++]=tt,_e[Ie++]=nt,_e[Ie++]=Ht,tt=e.id,nt=e.overflow,Ht=t),t=Ba(t,r.children),t.flags|=4096,t)}function oo(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ui(e.return,t,n)}function oi(e,t,n,r,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=i)}function yc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;if(he(e,t,r.children,n),r=W.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&oo(e,n,t);else if(e.tag===19)oo(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(B(W,r),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&fl(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),oi(t,!1,i,n,a);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&fl(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}oi(t,!0,n,null,a);break;case"together":oi(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Qr(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function st(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Wt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(j(153));if(t.child!==null){for(e=t.child,n=Ct(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ct(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function up(e,t,n){switch(t.tag){case 3:gc(t),wn();break;case 5:Wu(t);break;case 1:je(t.type)&&al(t);break;case 4:_a(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;B(ul,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(B(W,W.current&1),t.flags|=128,null):n&t.child.childLanes?xc(e,t,n):(B(W,W.current&1),e=st(e,t,n),e!==null?e.sibling:null);B(W,W.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return yc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),B(W,W.current),r)break;return null;case 22:case 23:return t.lanes=0,hc(e,t,n)}return st(e,t,n)}var kc,Yi,wc,jc;kc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Yi=function(){};wc=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,Ot(Ze.current);var a=null;switch(n){case"input":i=gi(e,i),r=gi(e,r),a=[];break;case"select":i=q({},i,{value:void 0}),r=q({},r,{value:void 0}),a=[];break;case"textarea":i=ki(e,i),r=ki(e,r),a=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ll)}ji(n,r);var s;n=null;for(d in i)if(!r.hasOwnProperty(d)&&i.hasOwnProperty(d)&&i[d]!=null)if(d==="style"){var o=i[d];for(s in o)o.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Xn.hasOwnProperty(d)?a||(a=[]):(a=a||[]).push(d,null));for(d in r){var u=r[d];if(o=i!=null?i[d]:void 0,r.hasOwnProperty(d)&&u!==o&&(u!=null||o!=null))if(d==="style")if(o){for(s in o)!o.hasOwnProperty(s)||u&&u.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in u)u.hasOwnProperty(s)&&o[s]!==u[s]&&(n||(n={}),n[s]=u[s])}else n||(a||(a=[]),a.push(d,n)),n=u;else d==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,o=o?o.__html:void 0,u!=null&&o!==u&&(a=a||[]).push(d,u)):d==="children"?typeof u!="string"&&typeof u!="number"||(a=a||[]).push(d,""+u):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Xn.hasOwnProperty(d)?(u!=null&&d==="onScroll"&&U("scroll",e),a||o===u||(a=[])):(a=a||[]).push(d,u))}n&&(a=a||[]).push("style",n);var d=a;(t.updateQueue=d)&&(t.flags|=4)}};jc=function(e,t,n,r){n!==r&&(t.flags|=4)};function Dn(e,t){if(!H)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ce(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function cp(e,t,n){var r=t.pendingProps;switch(Sa(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ce(t),null;case 1:return je(t.type)&&il(),ce(t),null;case 3:return r=t.stateNode,Nn(),$(we),$(fe),Ta(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Pr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,$e!==null&&(ra($e),$e=null))),Yi(e,t),ce(t),null;case 5:Ia(t);var i=Ot(ur.current);if(n=t.type,e!==null&&t.stateNode!=null)wc(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(j(166));return ce(t),null}if(e=Ot(Ze.current),Pr(t)){r=t.stateNode,n=t.type;var a=t.memoizedProps;switch(r[Ge]=t,r[sr]=a,e=(t.mode&1)!==0,n){case"dialog":U("cancel",r),U("close",r);break;case"iframe":case"object":case"embed":U("load",r);break;case"video":case"audio":for(i=0;i<Un.length;i++)U(Un[i],r);break;case"source":U("error",r);break;case"img":case"image":case"link":U("error",r),U("load",r);break;case"details":U("toggle",r);break;case"input":gs(r,a),U("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},U("invalid",r);break;case"textarea":ys(r,a),U("invalid",r)}ji(n,a),i=null;for(var s in a)if(a.hasOwnProperty(s)){var o=a[s];s==="children"?typeof o=="string"?r.textContent!==o&&(a.suppressHydrationWarning!==!0&&Lr(r.textContent,o,e),i=["children",o]):typeof o=="number"&&r.textContent!==""+o&&(a.suppressHydrationWarning!==!0&&Lr(r.textContent,o,e),i=["children",""+o]):Xn.hasOwnProperty(s)&&o!=null&&s==="onScroll"&&U("scroll",r)}switch(n){case"input":jr(r),xs(r,a,!0);break;case"textarea":jr(r),ks(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=ll)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{s=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Go(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(n,{is:r.is}):(e=s.createElement(n),n==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,n),e[Ge]=t,e[sr]=r,kc(e,t,!1,!1),t.stateNode=e;e:{switch(s=Ni(n,r),n){case"dialog":U("cancel",e),U("close",e),i=r;break;case"iframe":case"object":case"embed":U("load",e),i=r;break;case"video":case"audio":for(i=0;i<Un.length;i++)U(Un[i],e);i=r;break;case"source":U("error",e),i=r;break;case"img":case"image":case"link":U("error",e),U("load",e),i=r;break;case"details":U("toggle",e),i=r;break;case"input":gs(e,r),i=gi(e,r),U("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=q({},r,{value:void 0}),U("invalid",e);break;case"textarea":ys(e,r),i=ki(e,r),U("invalid",e);break;default:i=r}ji(n,i),o=i;for(a in o)if(o.hasOwnProperty(a)){var u=o[a];a==="style"?Jo(e,u):a==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&Xo(e,u)):a==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&Zn(e,u):typeof u=="number"&&Zn(e,""+u):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Xn.hasOwnProperty(a)?u!=null&&a==="onScroll"&&U("scroll",e):u!=null&&ca(e,a,u,s))}switch(n){case"input":jr(e),xs(e,r,!1);break;case"textarea":jr(e),ks(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Et(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?pn(e,!!r.multiple,a,!1):r.defaultValue!=null&&pn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=ll)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ce(t),null;case 6:if(e&&t.stateNode!=null)jc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(j(166));if(n=Ot(ur.current),Ot(Ze.current),Pr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ge]=t,(a=r.nodeValue!==n)&&(e=Ce,e!==null))switch(e.tag){case 3:Lr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Lr(r.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ge]=t,t.stateNode=r}return ce(t),null;case 13:if($(W),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(H&&Se!==null&&t.mode&1&&!(t.flags&128))Bu(),wn(),t.flags|=98560,a=!1;else if(a=Pr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(j(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(j(317));a[Ge]=t}else wn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ce(t),a=!1}else $e!==null&&(ra($e),$e=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||W.current&1?te===0&&(te=3):Qa())),t.updateQueue!==null&&(t.flags|=4),ce(t),null);case 4:return Nn(),Yi(e,t),e===null&&ir(t.stateNode.containerInfo),ce(t),null;case 10:return Ma(t.type._context),ce(t),null;case 17:return je(t.type)&&il(),ce(t),null;case 19:if($(W),a=t.memoizedState,a===null)return ce(t),null;if(r=(t.flags&128)!==0,s=a.rendering,s===null)if(r)Dn(a,!1);else{if(te!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=fl(e),s!==null){for(t.flags|=128,Dn(a,!1),r=s.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)a=n,e=r,a.flags&=14680066,s=a.alternate,s===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,e=s.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return B(W,W.current&1|2),t.child}e=e.sibling}a.tail!==null&&G()>Sn&&(t.flags|=128,r=!0,Dn(a,!1),t.lanes=4194304)}else{if(!r)if(e=fl(s),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Dn(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!H)return ce(t),null}else 2*G()-a.renderingStartTime>Sn&&n!==1073741824&&(t.flags|=128,r=!0,Dn(a,!1),t.lanes=4194304);a.isBackwards?(s.sibling=t.child,t.child=s):(n=a.last,n!==null?n.sibling=s:t.child=s,a.last=s)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=G(),t.sibling=null,n=W.current,B(W,r?n&1|2:n&1),t):(ce(t),null);case 22:case 23:return Wa(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?be&1073741824&&(ce(t),t.subtreeFlags&6&&(t.flags|=8192)):ce(t),null;case 24:return null;case 25:return null}throw Error(j(156,t.tag))}function dp(e,t){switch(Sa(t),t.tag){case 1:return je(t.type)&&il(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Nn(),$(we),$(fe),Ta(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Ia(t),null;case 13:if($(W),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(j(340));wn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return $(W),null;case 4:return Nn(),null;case 10:return Ma(t.type._context),null;case 22:case 23:return Wa(),null;case 24:return null;default:return null}}var Tr=!1,de=!1,fp=typeof WeakSet=="function"?WeakSet:Set,S=null;function dn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Y(e,t,r)}else n.current=null}function Gi(e,t,n){try{n()}catch(r){Y(e,t,r)}}var uo=!1;function pp(e,t){if(Ii=tl,e=Eu(),Na(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var s=0,o=-1,u=-1,d=0,m=0,c=e,h=null;t:for(;;){for(var k;c!==n||i!==0&&c.nodeType!==3||(o=s+i),c!==a||r!==0&&c.nodeType!==3||(u=s+r),c.nodeType===3&&(s+=c.nodeValue.length),(k=c.firstChild)!==null;)h=c,c=k;for(;;){if(c===e)break t;if(h===n&&++d===i&&(o=s),h===a&&++m===r&&(u=s),(k=c.nextSibling)!==null)break;c=h,h=c.parentNode}c=k}n=o===-1||u===-1?null:{start:o,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ti={focusedElem:e,selectionRange:n},tl=!1,S=t;S!==null;)if(t=S,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,S=e;else for(;S!==null;){t=S;try{var x=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var v=x.memoizedProps,I=x.memoizedState,p=t.stateNode,f=p.getSnapshotBeforeUpdate(t.elementType===t.type?v:Be(t.type,v),I);p.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var g=t.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(j(163))}}catch(w){Y(t,t.return,w)}if(e=t.sibling,e!==null){e.return=t.return,S=e;break}S=t.return}return x=uo,uo=!1,x}function Kn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&Gi(t,n,a)}i=i.next}while(i!==r)}}function Ml(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Xi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Nc(e){var t=e.alternate;t!==null&&(e.alternate=null,Nc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ge],delete t[sr],delete t[Ai],delete t[Yf],delete t[Gf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function bc(e){return e.tag===5||e.tag===3||e.tag===4}function co(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||bc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Zi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ll));else if(r!==4&&(e=e.child,e!==null))for(Zi(e,t,n),e=e.sibling;e!==null;)Zi(e,t,n),e=e.sibling}function Ji(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ji(e,t,n),e=e.sibling;e!==null;)Ji(e,t,n),e=e.sibling}var ae=null,Ue=!1;function ct(e,t,n){for(n=n.child;n!==null;)Sc(e,t,n),n=n.sibling}function Sc(e,t,n){if(Xe&&typeof Xe.onCommitFiberUnmount=="function")try{Xe.onCommitFiberUnmount(wl,n)}catch{}switch(n.tag){case 5:de||dn(n,t);case 6:var r=ae,i=Ue;ae=null,ct(e,t,n),ae=r,Ue=i,ae!==null&&(Ue?(e=ae,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ae.removeChild(n.stateNode));break;case 18:ae!==null&&(Ue?(e=ae,n=n.stateNode,e.nodeType===8?ti(e.parentNode,n):e.nodeType===1&&ti(e,n),nr(e)):ti(ae,n.stateNode));break;case 4:r=ae,i=Ue,ae=n.stateNode.containerInfo,Ue=!0,ct(e,t,n),ae=r,Ue=i;break;case 0:case 11:case 14:case 15:if(!de&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var a=i,s=a.destroy;a=a.tag,s!==void 0&&(a&2||a&4)&&Gi(n,t,s),i=i.next}while(i!==r)}ct(e,t,n);break;case 1:if(!de&&(dn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(o){Y(n,t,o)}ct(e,t,n);break;case 21:ct(e,t,n);break;case 22:n.mode&1?(de=(r=de)||n.memoizedState!==null,ct(e,t,n),de=r):ct(e,t,n);break;default:ct(e,t,n)}}function fo(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new fp),t.forEach(function(r){var i=jp.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function Fe(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var a=e,s=t,o=s;e:for(;o!==null;){switch(o.tag){case 5:ae=o.stateNode,Ue=!1;break e;case 3:ae=o.stateNode.containerInfo,Ue=!0;break e;case 4:ae=o.stateNode.containerInfo,Ue=!0;break e}o=o.return}if(ae===null)throw Error(j(160));Sc(a,s,i),ae=null,Ue=!1;var u=i.alternate;u!==null&&(u.return=null),i.return=null}catch(d){Y(i,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Cc(t,e),t=t.sibling}function Cc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Fe(t,e),Ke(e),r&4){try{Kn(3,e,e.return),Ml(3,e)}catch(v){Y(e,e.return,v)}try{Kn(5,e,e.return)}catch(v){Y(e,e.return,v)}}break;case 1:Fe(t,e),Ke(e),r&512&&n!==null&&dn(n,n.return);break;case 5:if(Fe(t,e),Ke(e),r&512&&n!==null&&dn(n,n.return),e.flags&32){var i=e.stateNode;try{Zn(i,"")}catch(v){Y(e,e.return,v)}}if(r&4&&(i=e.stateNode,i!=null)){var a=e.memoizedProps,s=n!==null?n.memoizedProps:a,o=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{o==="input"&&a.type==="radio"&&a.name!=null&&Ko(i,a),Ni(o,s);var d=Ni(o,a);for(s=0;s<u.length;s+=2){var m=u[s],c=u[s+1];m==="style"?Jo(i,c):m==="dangerouslySetInnerHTML"?Xo(i,c):m==="children"?Zn(i,c):ca(i,m,c,d)}switch(o){case"input":xi(i,a);break;case"textarea":Yo(i,a);break;case"select":var h=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!a.multiple;var k=a.value;k!=null?pn(i,!!a.multiple,k,!1):h!==!!a.multiple&&(a.defaultValue!=null?pn(i,!!a.multiple,a.defaultValue,!0):pn(i,!!a.multiple,a.multiple?[]:"",!1))}i[sr]=a}catch(v){Y(e,e.return,v)}}break;case 6:if(Fe(t,e),Ke(e),r&4){if(e.stateNode===null)throw Error(j(162));i=e.stateNode,a=e.memoizedProps;try{i.nodeValue=a}catch(v){Y(e,e.return,v)}}break;case 3:if(Fe(t,e),Ke(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{nr(t.containerInfo)}catch(v){Y(e,e.return,v)}break;case 4:Fe(t,e),Ke(e);break;case 13:Fe(t,e),Ke(e),i=e.child,i.flags&8192&&(a=i.memoizedState!==null,i.stateNode.isHidden=a,!a||i.alternate!==null&&i.alternate.memoizedState!==null||(Ha=G())),r&4&&fo(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(de=(d=de)||m,Fe(t,e),de=d):Fe(t,e),Ke(e),r&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!m&&e.mode&1)for(S=e,m=e.child;m!==null;){for(c=S=m;S!==null;){switch(h=S,k=h.child,h.tag){case 0:case 11:case 14:case 15:Kn(4,h,h.return);break;case 1:dn(h,h.return);var x=h.stateNode;if(typeof x.componentWillUnmount=="function"){r=h,n=h.return;try{t=r,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(v){Y(r,n,v)}}break;case 5:dn(h,h.return);break;case 22:if(h.memoizedState!==null){mo(c);continue}}k!==null?(k.return=h,S=k):mo(c)}m=m.sibling}e:for(m=null,c=e;;){if(c.tag===5){if(m===null){m=c;try{i=c.stateNode,d?(a=i.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(o=c.stateNode,u=c.memoizedProps.style,s=u!=null&&u.hasOwnProperty("display")?u.display:null,o.style.display=Zo("display",s))}catch(v){Y(e,e.return,v)}}}else if(c.tag===6){if(m===null)try{c.stateNode.nodeValue=d?"":c.memoizedProps}catch(v){Y(e,e.return,v)}}else if((c.tag!==22&&c.tag!==23||c.memoizedState===null||c===e)&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===e)break e;for(;c.sibling===null;){if(c.return===null||c.return===e)break e;m===c&&(m=null),c=c.return}m===c&&(m=null),c.sibling.return=c.return,c=c.sibling}}break;case 19:Fe(t,e),Ke(e),r&4&&fo(e);break;case 21:break;default:Fe(t,e),Ke(e)}}function Ke(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(bc(n)){var r=n;break e}n=n.return}throw Error(j(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Zn(i,""),r.flags&=-33);var a=co(e);Ji(e,a,i);break;case 3:case 4:var s=r.stateNode.containerInfo,o=co(e);Zi(e,o,s);break;default:throw Error(j(161))}}catch(u){Y(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function mp(e,t,n){S=e,Ec(e)}function Ec(e,t,n){for(var r=(e.mode&1)!==0;S!==null;){var i=S,a=i.child;if(i.tag===22&&r){var s=i.memoizedState!==null||Tr;if(!s){var o=i.alternate,u=o!==null&&o.memoizedState!==null||de;o=Tr;var d=de;if(Tr=s,(de=u)&&!d)for(S=i;S!==null;)s=S,u=s.child,s.tag===22&&s.memoizedState!==null?ho(i):u!==null?(u.return=s,S=u):ho(i);for(;a!==null;)S=a,Ec(a),a=a.sibling;S=i,Tr=o,de=d}po(e)}else i.subtreeFlags&8772&&a!==null?(a.return=i,S=a):po(e)}}function po(e){for(;S!==null;){var t=S;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:de||Ml(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!de)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:Be(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Gs(t,a,r);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Gs(t,s,n)}break;case 5:var o=t.stateNode;if(n===null&&t.flags&4){n=o;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var m=d.memoizedState;if(m!==null){var c=m.dehydrated;c!==null&&nr(c)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(j(163))}de||t.flags&512&&Xi(t)}catch(h){Y(t,t.return,h)}}if(t===e){S=null;break}if(n=t.sibling,n!==null){n.return=t.return,S=n;break}S=t.return}}function mo(e){for(;S!==null;){var t=S;if(t===e){S=null;break}var n=t.sibling;if(n!==null){n.return=t.return,S=n;break}S=t.return}}function ho(e){for(;S!==null;){var t=S;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Ml(4,t)}catch(u){Y(t,n,u)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(u){Y(t,i,u)}}var a=t.return;try{Xi(t)}catch(u){Y(t,a,u)}break;case 5:var s=t.return;try{Xi(t)}catch(u){Y(t,s,u)}}}catch(u){Y(t,t.return,u)}if(t===e){S=null;break}var o=t.sibling;if(o!==null){o.return=t.return,S=o;break}S=t.return}}var hp=Math.ceil,hl=ut.ReactCurrentDispatcher,Ua=ut.ReactCurrentOwner,De=ut.ReactCurrentBatchConfig,O=0,le=null,Z=null,se=0,be=0,fn=Lt(0),te=0,pr=null,Wt=0,Ll=0,$a=0,Yn=null,ye=null,Ha=0,Sn=1/0,Je=null,vl=!1,ea=null,bt=null,Dr=!1,xt=null,gl=0,Gn=0,ta=null,qr=-1,Kr=0;function ve(){return O&6?G():qr!==-1?qr:qr=G()}function St(e){return e.mode&1?O&2&&se!==0?se&-se:Zf.transition!==null?(Kr===0&&(Kr=du()),Kr):(e=F,e!==0||(e=window.event,e=e===void 0?16:xu(e.type)),e):1}function Ve(e,t,n,r){if(50<Gn)throw Gn=0,ta=null,Error(j(185));hr(e,n,r),(!(O&2)||e!==le)&&(e===le&&(!(O&2)&&(Ll|=n),te===4&&ht(e,se)),Ne(e,r),n===1&&O===0&&!(t.mode&1)&&(Sn=G()+500,Cl&&Pt()))}function Ne(e,t){var n=e.callbackNode;Xd(e,t);var r=el(e,e===le?se:0);if(r===0)n!==null&&Ns(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Ns(n),t===1)e.tag===0?Xf(vo.bind(null,e)):Au(vo.bind(null,e)),qf(function(){!(O&6)&&Pt()}),n=null;else{switch(fu(r)){case 1:n=ha;break;case 4:n=uu;break;case 16:n=Jr;break;case 536870912:n=cu;break;default:n=Jr}n=Dc(n,zc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function zc(e,t){if(qr=-1,Kr=0,O&6)throw Error(j(327));var n=e.callbackNode;if(xn()&&e.callbackNode!==n)return null;var r=el(e,e===le?se:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=xl(e,r);else{t=r;var i=O;O|=2;var a=Lc();(le!==e||se!==t)&&(Je=null,Sn=G()+500,Ft(e,t));do try{xp();break}catch(o){Mc(e,o)}while(!0);za(),hl.current=a,O=i,Z!==null?t=0:(le=null,se=0,t=te)}if(t!==0){if(t===2&&(i=zi(e),i!==0&&(r=i,t=na(e,i))),t===1)throw n=pr,Ft(e,0),ht(e,r),Ne(e,G()),n;if(t===6)ht(e,r);else{if(i=e.current.alternate,!(r&30)&&!vp(i)&&(t=xl(e,r),t===2&&(a=zi(e),a!==0&&(r=a,t=na(e,a))),t===1))throw n=pr,Ft(e,0),ht(e,r),Ne(e,G()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(j(345));case 2:Dt(e,ye,Je);break;case 3:if(ht(e,r),(r&130023424)===r&&(t=Ha+500-G(),10<t)){if(el(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){ve(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Ri(Dt.bind(null,e,ye,Je),t);break}Dt(e,ye,Je);break;case 4:if(ht(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var s=31-He(r);a=1<<s,s=t[s],s>i&&(i=s),r&=~a}if(r=i,r=G()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*hp(r/1960))-r,10<r){e.timeoutHandle=Ri(Dt.bind(null,e,ye,Je),r);break}Dt(e,ye,Je);break;case 5:Dt(e,ye,Je);break;default:throw Error(j(329))}}}return Ne(e,G()),e.callbackNode===n?zc.bind(null,e):null}function na(e,t){var n=Yn;return e.current.memoizedState.isDehydrated&&(Ft(e,t).flags|=256),e=xl(e,t),e!==2&&(t=ye,ye=n,t!==null&&ra(t)),e}function ra(e){ye===null?ye=e:ye.push.apply(ye,e)}function vp(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!We(a(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ht(e,t){for(t&=~$a,t&=~Ll,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-He(t),r=1<<n;e[n]=-1,t&=~r}}function vo(e){if(O&6)throw Error(j(327));xn();var t=el(e,0);if(!(t&1))return Ne(e,G()),null;var n=xl(e,t);if(e.tag!==0&&n===2){var r=zi(e);r!==0&&(t=r,n=na(e,r))}if(n===1)throw n=pr,Ft(e,0),ht(e,t),Ne(e,G()),n;if(n===6)throw Error(j(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Dt(e,ye,Je),Ne(e,G()),null}function Va(e,t){var n=O;O|=1;try{return e(t)}finally{O=n,O===0&&(Sn=G()+500,Cl&&Pt())}}function Qt(e){xt!==null&&xt.tag===0&&!(O&6)&&xn();var t=O;O|=1;var n=De.transition,r=F;try{if(De.transition=null,F=1,e)return e()}finally{F=r,De.transition=n,O=t,!(O&6)&&Pt()}}function Wa(){be=fn.current,$(fn)}function Ft(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Qf(n)),Z!==null)for(n=Z.return;n!==null;){var r=n;switch(Sa(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&il();break;case 3:Nn(),$(we),$(fe),Ta();break;case 5:Ia(r);break;case 4:Nn();break;case 13:$(W);break;case 19:$(W);break;case 10:Ma(r.type._context);break;case 22:case 23:Wa()}n=n.return}if(le=e,Z=e=Ct(e.current,null),se=be=t,te=0,pr=null,$a=Ll=Wt=0,ye=Yn=null,At!==null){for(t=0;t<At.length;t++)if(n=At[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,a=n.pending;if(a!==null){var s=a.next;a.next=i,r.next=s}n.pending=r}At=null}return e}function Mc(e,t){do{var n=Z;try{if(za(),Vr.current=ml,pl){for(var r=Q.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}pl=!1}if(Vt=0,re=ee=Q=null,qn=!1,cr=0,Ua.current=null,n===null||n.return===null){te=1,pr=t,Z=null;break}e:{var a=e,s=n.return,o=n,u=t;if(t=se,o.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var d=u,m=o,c=m.tag;if(!(m.mode&1)&&(c===0||c===11||c===15)){var h=m.alternate;h?(m.updateQueue=h.updateQueue,m.memoizedState=h.memoizedState,m.lanes=h.lanes):(m.updateQueue=null,m.memoizedState=null)}var k=no(s);if(k!==null){k.flags&=-257,ro(k,s,o,a,t),k.mode&1&&to(a,d,t),t=k,u=d;var x=t.updateQueue;if(x===null){var v=new Set;v.add(u),t.updateQueue=v}else x.add(u);break e}else{if(!(t&1)){to(a,d,t),Qa();break e}u=Error(j(426))}}else if(H&&o.mode&1){var I=no(s);if(I!==null){!(I.flags&65536)&&(I.flags|=256),ro(I,s,o,a,t),Ca(bn(u,o));break e}}a=u=bn(u,o),te!==4&&(te=2),Yn===null?Yn=[a]:Yn.push(a),a=s;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var p=fc(a,u,t);Ys(a,p);break e;case 1:o=u;var f=a.type,g=a.stateNode;if(!(a.flags&128)&&(typeof f.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(bt===null||!bt.has(g)))){a.flags|=65536,t&=-t,a.lanes|=t;var w=pc(a,o,t);Ys(a,w);break e}}a=a.return}while(a!==null)}_c(n)}catch(b){t=b,Z===n&&n!==null&&(Z=n=n.return);continue}break}while(!0)}function Lc(){var e=hl.current;return hl.current=ml,e===null?ml:e}function Qa(){(te===0||te===3||te===2)&&(te=4),le===null||!(Wt&268435455)&&!(Ll&268435455)||ht(le,se)}function xl(e,t){var n=O;O|=2;var r=Lc();(le!==e||se!==t)&&(Je=null,Ft(e,t));do try{gp();break}catch(i){Mc(e,i)}while(!0);if(za(),O=n,hl.current=r,Z!==null)throw Error(j(261));return le=null,se=0,te}function gp(){for(;Z!==null;)Pc(Z)}function xp(){for(;Z!==null&&!$d();)Pc(Z)}function Pc(e){var t=Tc(e.alternate,e,be);e.memoizedProps=e.pendingProps,t===null?_c(e):Z=t,Ua.current=null}function _c(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=dp(n,t),n!==null){n.flags&=32767,Z=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{te=6,Z=null;return}}else if(n=cp(n,t,be),n!==null){Z=n;return}if(t=t.sibling,t!==null){Z=t;return}Z=t=e}while(t!==null);te===0&&(te=5)}function Dt(e,t,n){var r=F,i=De.transition;try{De.transition=null,F=1,yp(e,t,n,r)}finally{De.transition=i,F=r}return null}function yp(e,t,n,r){do xn();while(xt!==null);if(O&6)throw Error(j(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(j(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(Zd(e,a),e===le&&(Z=le=null,se=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Dr||(Dr=!0,Dc(Jr,function(){return xn(),null})),a=(n.flags&15990)!==0,n.subtreeFlags&15990||a){a=De.transition,De.transition=null;var s=F;F=1;var o=O;O|=4,Ua.current=null,pp(e,n),Cc(n,e),Ff(Ti),tl=!!Ii,Ti=Ii=null,e.current=n,mp(n),Hd(),O=o,F=s,De.transition=a}else e.current=n;if(Dr&&(Dr=!1,xt=e,gl=i),a=e.pendingLanes,a===0&&(bt=null),Qd(n.stateNode),Ne(e,G()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(vl)throw vl=!1,e=ea,ea=null,e;return gl&1&&e.tag!==0&&xn(),a=e.pendingLanes,a&1?e===ta?Gn++:(Gn=0,ta=e):Gn=0,Pt(),null}function xn(){if(xt!==null){var e=fu(gl),t=De.transition,n=F;try{if(De.transition=null,F=16>e?16:e,xt===null)var r=!1;else{if(e=xt,xt=null,gl=0,O&6)throw Error(j(331));var i=O;for(O|=4,S=e.current;S!==null;){var a=S,s=a.child;if(S.flags&16){var o=a.deletions;if(o!==null){for(var u=0;u<o.length;u++){var d=o[u];for(S=d;S!==null;){var m=S;switch(m.tag){case 0:case 11:case 15:Kn(8,m,a)}var c=m.child;if(c!==null)c.return=m,S=c;else for(;S!==null;){m=S;var h=m.sibling,k=m.return;if(Nc(m),m===d){S=null;break}if(h!==null){h.return=k,S=h;break}S=k}}}var x=a.alternate;if(x!==null){var v=x.child;if(v!==null){x.child=null;do{var I=v.sibling;v.sibling=null,v=I}while(v!==null)}}S=a}}if(a.subtreeFlags&2064&&s!==null)s.return=a,S=s;else e:for(;S!==null;){if(a=S,a.flags&2048)switch(a.tag){case 0:case 11:case 15:Kn(9,a,a.return)}var p=a.sibling;if(p!==null){p.return=a.return,S=p;break e}S=a.return}}var f=e.current;for(S=f;S!==null;){s=S;var g=s.child;if(s.subtreeFlags&2064&&g!==null)g.return=s,S=g;else e:for(s=f;S!==null;){if(o=S,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Ml(9,o)}}catch(b){Y(o,o.return,b)}if(o===s){S=null;break e}var w=o.sibling;if(w!==null){w.return=o.return,S=w;break e}S=o.return}}if(O=i,Pt(),Xe&&typeof Xe.onPostCommitFiberRoot=="function")try{Xe.onPostCommitFiberRoot(wl,e)}catch{}r=!0}return r}finally{F=n,De.transition=t}}return!1}function go(e,t,n){t=bn(n,t),t=fc(e,t,1),e=Nt(e,t,1),t=ve(),e!==null&&(hr(e,1,t),Ne(e,t))}function Y(e,t,n){if(e.tag===3)go(e,e,n);else for(;t!==null;){if(t.tag===3){go(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(bt===null||!bt.has(r))){e=bn(n,e),e=pc(t,e,1),t=Nt(t,e,1),e=ve(),t!==null&&(hr(t,1,e),Ne(t,e));break}}t=t.return}}function kp(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=ve(),e.pingedLanes|=e.suspendedLanes&n,le===e&&(se&n)===n&&(te===4||te===3&&(se&130023424)===se&&500>G()-Ha?Ft(e,0):$a|=n),Ne(e,t)}function Ic(e,t){t===0&&(e.mode&1?(t=Sr,Sr<<=1,!(Sr&130023424)&&(Sr=4194304)):t=1);var n=ve();e=at(e,t),e!==null&&(hr(e,t,n),Ne(e,n))}function wp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Ic(e,n)}function jp(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(j(314))}r!==null&&r.delete(t),Ic(e,n)}var Tc;Tc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||we.current)ke=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return ke=!1,up(e,t,n);ke=!!(e.flags&131072)}else ke=!1,H&&t.flags&1048576&&Ou(t,ol,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Qr(e,t),e=t.pendingProps;var i=kn(t,fe.current);gn(t,n),i=Ra(null,t,r,e,i,n);var a=Aa();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,je(r)?(a=!0,al(t)):a=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Pa(t),i.updater=zl,t.stateNode=i,i._reactInternals=t,Hi(t,r,e,n),t=Qi(null,t,r,!0,a,n)):(t.tag=0,H&&a&&ba(t),he(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Qr(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=bp(r),e=Be(r,e),i){case 0:t=Wi(null,t,r,e,n);break e;case 1:t=ao(null,t,r,e,n);break e;case 11:t=lo(null,t,r,e,n);break e;case 14:t=io(null,t,r,Be(r.type,e),n);break e}throw Error(j(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Be(r,i),Wi(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Be(r,i),ao(e,t,r,i,n);case 3:e:{if(gc(t),e===null)throw Error(j(387));r=t.pendingProps,a=t.memoizedState,i=a.element,Vu(e,t),dl(t,r,null,n);var s=t.memoizedState;if(r=s.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){i=bn(Error(j(423)),t),t=so(e,t,r,n,i);break e}else if(r!==i){i=bn(Error(j(424)),t),t=so(e,t,r,n,i);break e}else for(Se=jt(t.stateNode.containerInfo.firstChild),Ce=t,H=!0,$e=null,n=$u(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(wn(),r===i){t=st(e,t,n);break e}he(e,t,r,n)}t=t.child}return t;case 5:return Wu(t),e===null&&Bi(t),r=t.type,i=t.pendingProps,a=e!==null?e.memoizedProps:null,s=i.children,Di(r,i)?s=null:a!==null&&Di(r,a)&&(t.flags|=32),vc(e,t),he(e,t,s,n),t.child;case 6:return e===null&&Bi(t),null;case 13:return xc(e,t,n);case 4:return _a(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=jn(t,null,r,n):he(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Be(r,i),lo(e,t,r,i,n);case 7:return he(e,t,t.pendingProps,n),t.child;case 8:return he(e,t,t.pendingProps.children,n),t.child;case 12:return he(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,a=t.memoizedProps,s=i.value,B(ul,r._currentValue),r._currentValue=s,a!==null)if(We(a.value,s)){if(a.children===i.children&&!we.current){t=st(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var o=a.dependencies;if(o!==null){s=a.child;for(var u=o.firstContext;u!==null;){if(u.context===r){if(a.tag===1){u=rt(-1,n&-n),u.tag=2;var d=a.updateQueue;if(d!==null){d=d.shared;var m=d.pending;m===null?u.next=u:(u.next=m.next,m.next=u),d.pending=u}}a.lanes|=n,u=a.alternate,u!==null&&(u.lanes|=n),Ui(a.return,n,t),o.lanes|=n;break}u=u.next}}else if(a.tag===10)s=a.type===t.type?null:a.child;else if(a.tag===18){if(s=a.return,s===null)throw Error(j(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Ui(s,n,t),s=a.sibling}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===t){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}he(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,gn(t,n),i=Re(i),r=r(i),t.flags|=1,he(e,t,r,n),t.child;case 14:return r=t.type,i=Be(r,t.pendingProps),i=Be(r.type,i),io(e,t,r,i,n);case 15:return mc(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Be(r,i),Qr(e,t),t.tag=1,je(r)?(e=!0,al(t)):e=!1,gn(t,n),dc(t,r,i),Hi(t,r,i,n),Qi(null,t,r,!0,e,n);case 19:return yc(e,t,n);case 22:return hc(e,t,n)}throw Error(j(156,t.tag))};function Dc(e,t){return ou(e,t)}function Np(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Te(e,t,n,r){return new Np(e,t,n,r)}function qa(e){return e=e.prototype,!(!e||!e.isReactComponent)}function bp(e){if(typeof e=="function")return qa(e)?1:0;if(e!=null){if(e=e.$$typeof,e===fa)return 11;if(e===pa)return 14}return 2}function Ct(e,t){var n=e.alternate;return n===null?(n=Te(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Yr(e,t,n,r,i,a){var s=2;if(r=e,typeof e=="function")qa(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case tn:return Bt(n.children,i,a,t);case da:s=8,i|=8;break;case pi:return e=Te(12,n,t,i|2),e.elementType=pi,e.lanes=a,e;case mi:return e=Te(13,n,t,i),e.elementType=mi,e.lanes=a,e;case hi:return e=Te(19,n,t,i),e.elementType=hi,e.lanes=a,e;case Wo:return Pl(n,i,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ho:s=10;break e;case Vo:s=9;break e;case fa:s=11;break e;case pa:s=14;break e;case ft:s=16,r=null;break e}throw Error(j(130,e==null?e:typeof e,""))}return t=Te(s,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function Bt(e,t,n,r){return e=Te(7,e,r,t),e.lanes=n,e}function Pl(e,t,n,r){return e=Te(22,e,r,t),e.elementType=Wo,e.lanes=n,e.stateNode={isHidden:!1},e}function ui(e,t,n){return e=Te(6,e,null,t),e.lanes=n,e}function ci(e,t,n){return t=Te(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Sp(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Vl(0),this.expirationTimes=Vl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Vl(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Ka(e,t,n,r,i,a,s,o,u){return e=new Sp(e,t,n,o,u),t===1?(t=1,a===!0&&(t|=8)):t=0,a=Te(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Pa(a),e}function Cp(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:en,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Rc(e){if(!e)return zt;e=e._reactInternals;e:{if(Kt(e)!==e||e.tag!==1)throw Error(j(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(je(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(j(171))}if(e.tag===1){var n=e.type;if(je(n))return Ru(e,n,t)}return t}function Ac(e,t,n,r,i,a,s,o,u){return e=Ka(n,r,!0,e,i,a,s,o,u),e.context=Rc(null),n=e.current,r=ve(),i=St(n),a=rt(r,i),a.callback=t??null,Nt(n,a,i),e.current.lanes=i,hr(e,i,r),Ne(e,r),e}function _l(e,t,n,r){var i=t.current,a=ve(),s=St(i);return n=Rc(n),t.context===null?t.context=n:t.pendingContext=n,t=rt(a,s),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Nt(i,t,s),e!==null&&(Ve(e,i,s,a),Hr(e,i,s)),s}function yl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function xo(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ya(e,t){xo(e,t),(e=e.alternate)&&xo(e,t)}function Ep(){return null}var Oc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ga(e){this._internalRoot=e}Il.prototype.render=Ga.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(j(409));_l(e,t,null,null)};Il.prototype.unmount=Ga.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Qt(function(){_l(null,e,null,null)}),t[it]=null}};function Il(e){this._internalRoot=e}Il.prototype.unstable_scheduleHydration=function(e){if(e){var t=hu();e={blockedOn:null,target:e,priority:t};for(var n=0;n<mt.length&&t!==0&&t<mt[n].priority;n++);mt.splice(n,0,e),n===0&&gu(e)}};function Xa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Tl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function yo(){}function zp(e,t,n,r,i){if(i){if(typeof r=="function"){var a=r;r=function(){var d=yl(s);a.call(d)}}var s=Ac(t,r,e,0,null,!1,!1,"",yo);return e._reactRootContainer=s,e[it]=s.current,ir(e.nodeType===8?e.parentNode:e),Qt(),s}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var o=r;r=function(){var d=yl(u);o.call(d)}}var u=Ka(e,0,!1,null,null,!1,!1,"",yo);return e._reactRootContainer=u,e[it]=u.current,ir(e.nodeType===8?e.parentNode:e),Qt(function(){_l(t,u,n,r)}),u}function Dl(e,t,n,r,i){var a=n._reactRootContainer;if(a){var s=a;if(typeof i=="function"){var o=i;i=function(){var u=yl(s);o.call(u)}}_l(t,s,e,i)}else s=zp(n,t,e,i,r);return yl(s)}pu=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Bn(t.pendingLanes);n!==0&&(va(t,n|1),Ne(t,G()),!(O&6)&&(Sn=G()+500,Pt()))}break;case 13:Qt(function(){var r=at(e,1);if(r!==null){var i=ve();Ve(r,e,1,i)}}),Ya(e,1)}};ga=function(e){if(e.tag===13){var t=at(e,134217728);if(t!==null){var n=ve();Ve(t,e,134217728,n)}Ya(e,134217728)}};mu=function(e){if(e.tag===13){var t=St(e),n=at(e,t);if(n!==null){var r=ve();Ve(n,e,t,r)}Ya(e,t)}};hu=function(){return F};vu=function(e,t){var n=F;try{return F=e,t()}finally{F=n}};Si=function(e,t,n){switch(t){case"input":if(xi(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=Sl(r);if(!i)throw Error(j(90));qo(r),xi(r,i)}}}break;case"textarea":Yo(e,n);break;case"select":t=n.value,t!=null&&pn(e,!!n.multiple,t,!1)}};nu=Va;ru=Qt;var Mp={usingClientEntryPoint:!1,Events:[gr,an,Sl,eu,tu,Va]},Rn={findFiberByHostInstance:Rt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Lp={bundleType:Rn.bundleType,version:Rn.version,rendererPackageName:Rn.rendererPackageName,rendererConfig:Rn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ut.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=au(e),e===null?null:e.stateNode},findFiberByHostInstance:Rn.findFiberByHostInstance||Ep,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Rr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Rr.isDisabled&&Rr.supportsFiber)try{wl=Rr.inject(Lp),Xe=Rr}catch{}}ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Mp;ze.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Xa(t))throw Error(j(200));return Cp(e,t,null,n)};ze.createRoot=function(e,t){if(!Xa(e))throw Error(j(299));var n=!1,r="",i=Oc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Ka(e,1,!1,null,null,n,!1,r,i),e[it]=t.current,ir(e.nodeType===8?e.parentNode:e),new Ga(t)};ze.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(j(188)):(e=Object.keys(e).join(","),Error(j(268,e)));return e=au(t),e=e===null?null:e.stateNode,e};ze.flushSync=function(e){return Qt(e)};ze.hydrate=function(e,t,n){if(!Tl(t))throw Error(j(200));return Dl(null,e,t,!0,n)};ze.hydrateRoot=function(e,t,n){if(!Xa(e))throw Error(j(405));var r=n!=null&&n.hydratedSources||null,i=!1,a="",s=Oc;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=Ac(t,null,e,1,n??null,i,!1,a,s),e[it]=t.current,ir(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new Il(t)};ze.render=function(e,t,n){if(!Tl(t))throw Error(j(200));return Dl(null,e,t,!1,n)};ze.unmountComponentAtNode=function(e){if(!Tl(e))throw Error(j(40));return e._reactRootContainer?(Qt(function(){Dl(null,null,e,!1,function(){e._reactRootContainer=null,e[it]=null})}),!0):!1};ze.unstable_batchedUpdates=Va;ze.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Tl(n))throw Error(j(200));if(e==null||e._reactInternals===void 0)throw Error(j(38));return Dl(e,t,n,!1,r)};ze.version="18.3.1-next-f1338f8080-20240426";function Fc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Fc)}catch(e){console.error(e)}}Fc(),Fo.exports=ze;var Pp=Fo.exports,ko=Pp;di.createRoot=ko.createRoot,di.hydrateRoot=ko.hydrateRoot;const wo=[{id:"B-1001",title:"Introduction to Algorithms (4th Ed)",author:"Thomas H. Cormen, Charles E. Leiserson",isbn:"978-0262046305",category:"Computer Science",totalCopies:15,availableCopies:9,location:"Floor 2, Shelf A-14",publishYear:2022,publisher:"MIT Press",rating:4.9,description:"Comprehensive guide to algorithms covering sorting, dynamic programming, graph algorithms, and computational complexity.",cover:"https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80"},{id:"B-1002",title:"Clean Code: A Handbook of Agile Software Craftsmanship",author:"Robert C. Martin",isbn:"978-0132350884",category:"Computer Science",totalCopies:12,availableCopies:4,location:"Floor 2, Shelf A-16",publishYear:2008,publisher:"Prentice Hall",rating:4.8,description:"Must-read guide on writing readable, maintainable, and refactored code with real-world case studies.",cover:"https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80"},{id:"B-1003",title:"Principles of Physics & Mechanics",author:"Raymond A. Serway, John W. Jewett",isbn:"978-1305952300",category:"Physics",totalCopies:20,availableCopies:14,location:"Floor 3, Shelf P-02",publishYear:2018,publisher:"Cengage Learning",rating:4.7,description:"Standard university physics textbook covering Newtonian mechanics, thermodynamics, and wave phenomena.",cover:"https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80"},{id:"B-1004",title:"Calculus: Early Transcendentals",author:"James Stewart",isbn:"978-1285741550",category:"Mathematics",totalCopies:18,availableCopies:11,location:"Floor 3, Shelf M-08",publishYear:2020,publisher:"Cengage Learning",rating:4.6,description:"In-depth exposition of differential, integral, and multivariable calculus with engineering applications.",cover:"https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=400&q=80"},{id:"B-1005",title:"Artificial Intelligence: A Modern Approach",author:"Stuart Russell, Peter Norvig",isbn:"978-0134610993",category:"Computer Science",totalCopies:10,availableCopies:2,location:"Floor 2, Shelf AI-01",publishYear:2020,publisher:"Pearson",rating:5,description:"The leading textbook in AI covering machine learning, neural networks, natural language processing, and robotics.",cover:"https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80"},{id:"B-1006",title:"Macroeconomics: Principles and Policy",author:"William J. Baumol, Alan S. Blinder",isbn:"978-1337792479",category:"Business & Economics",totalCopies:14,availableCopies:10,location:"Floor 1, Shelf B-05",publishYear:2019,publisher:"Cengage",rating:4.5,description:"Comprehensive introduction to macroeconomic theory, monetary policy, inflation, and global trade dynamics.",cover:"https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?auto=format&fit=crop&w=400&q=80"},{id:"B-1007",title:"Robbins & Cotran Pathologic Basis of Disease",author:"Vinay Kumar, Abul K. Abbas",isbn:"978-0323531139",category:"Medicine & Health",totalCopies:8,availableCopies:5,location:"Floor 4, Shelf MED-12",publishYear:2020,publisher:"Elsevier",rating:4.9,description:"Essential reference for medical pathology, cellular pathogenesis, and systemic disease processes.",cover:"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=400&q=80"},{id:"B-1008",title:"Constitutional Law: Cases & Materials",author:"Erwin Chemerinsky",isbn:"978-1543806687",category:"Law",totalCopies:9,availableCopies:7,location:"Floor 1, Shelf LAW-03",publishYear:2021,publisher:"Wolters Kluwer",rating:4.6,description:"Definitive guide on constitutional rights, judicial review, executive power, and landmark precedent cases.",cover:"https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=400&q=80"},{id:"B-1009",title:"To Kill a Mockingbird",author:"Harper Lee",isbn:"978-0060935467",category:"Literature",totalCopies:16,availableCopies:13,location:"Floor 1, Shelf LIT-09",publishYear:1960,publisher:"Harper Perennial",rating:4.9,description:"Classic American literary masterpiece addressing racial injustice, empathy, and moral courage in the South.",cover:"https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80"},{id:"B-1010",title:"Engineering Thermodynamics (5th Ed)",author:"P.K. Nag",isbn:"978-1259062568",category:"Engineering",totalCopies:22,availableCopies:18,location:"Floor 2, Shelf ENG-20",publishYear:2013,publisher:"McGraw-Hill",rating:4.7,description:"Fundamentals of thermodynamic cycles, heat transfer, energy systems, and entropy applications.",cover:"https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80"}],jo=[{id:"CAT-1",name:"Computer Science",code:"CS",bookCount:37,color:"#1976D2",icon:"Code"},{id:"CAT-2",name:"Engineering",code:"ENG",bookCount:22,color:"#0284C7",icon:"Cpu"},{id:"CAT-3",name:"Mathematics",code:"MATH",bookCount:18,color:"#7C3AED",icon:"Calculator"},{id:"CAT-4",name:"Physics",code:"PHYS",bookCount:20,color:"#10B981",icon:"Atom"},{id:"CAT-5",name:"Business & Economics",code:"BUS",bookCount:14,color:"#F59E0B",icon:"TrendingUp"},{id:"CAT-6",name:"Medicine & Health",code:"MED",bookCount:8,color:"#EF4444",icon:"Stethoscope"},{id:"CAT-7",name:"Law",code:"LAW",bookCount:9,color:"#D97706",icon:"Scale"},{id:"CAT-8",name:"Literature",code:"LIT",bookCount:16,color:"#059669",icon:"BookOpen"}],vt=[{id:"U-101",name:"Dr. Alexander Vance",email:"a.vance@university.edu",role:"Admin",department:"Library Administration",phone:"+1 (555) 019-2831",status:"Active",borrowedCount:0,maxLimit:10,avatar:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"},{id:"U-102",name:"Eleanor Martinez",email:"e.martinez@university.edu",role:"Librarian",department:"Circulation Services",phone:"+1 (555) 014-9922",status:"Active",borrowedCount:1,maxLimit:8,avatar:"https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80"},{id:"U-201",name:"Marcus Chen",studentId:"STU-2024-0891",email:"marcus.chen@student.edu",role:"Student",department:"Computer Science",phone:"+1 (555) 012-4433",status:"Active",borrowedCount:3,maxLimit:5,avatar:"https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80"},{id:"U-202",name:"Sophia Rodriguez",studentId:"STU-2023-1492",email:"sophia.r@student.edu",role:"Student",department:"Mechanical Engineering",phone:"+1 (555) 017-8821",status:"Active",borrowedCount:2,maxLimit:5,avatar:"https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"},{id:"U-203",name:"James Wilson",studentId:"STU-2024-0311",email:"j.wilson@student.edu",role:"Student",department:"Economics",phone:"+1 (555) 011-6677",status:"Active",borrowedCount:1,maxLimit:5,avatar:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"},{id:"U-204",name:"Emily Watson",studentId:"STU-2022-0045",email:"e.watson@student.edu",role:"Student",department:"Medicine",phone:"+1 (555) 016-3388",status:"Suspended",borrowedCount:4,maxLimit:5,avatar:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80"}],No=[{id:"REC-8901",bookId:"B-1002",bookTitle:"Clean Code: A Handbook of Agile Software Craftsmanship",bookIsbn:"978-0132350884",userId:"U-201",userName:"Marcus Chen",userEmail:"marcus.chen@student.edu",issueDate:"2026-07-05",dueDate:"2026-07-19",returnDate:null,status:"Overdue",fineAmount:2,issuedBy:"Eleanor Martinez"},{id:"REC-8902",bookId:"B-1005",bookTitle:"Artificial Intelligence: A Modern Approach",bookIsbn:"978-0134610993",userId:"U-202",userName:"Sophia Rodriguez",userEmail:"sophia.r@student.edu",issueDate:"2026-07-10",dueDate:"2026-07-24",returnDate:null,status:"Issued",fineAmount:0,issuedBy:"Eleanor Martinez"},{id:"REC-8903",bookId:"B-1001",bookTitle:"Introduction to Algorithms (4th Ed)",bookIsbn:"978-0262046305",userId:"U-201",userName:"Marcus Chen",userEmail:"marcus.chen@student.edu",issueDate:"2026-07-14",dueDate:"2026-07-28",returnDate:null,status:"Issued",fineAmount:0,issuedBy:"Eleanor Martinez"},{id:"REC-8904",bookId:"B-1004",bookTitle:"Calculus: Early Transcendentals",bookIsbn:"978-1285741550",userId:"U-203",userName:"James Wilson",userEmail:"j.wilson@student.edu",issueDate:"2026-06-15",dueDate:"2026-06-29",returnDate:"2026-06-28",status:"Returned",fineAmount:0,issuedBy:"Dr. Alexander Vance"},{id:"REC-8905",bookId:"B-1007",bookTitle:"Robbins & Cotran Pathologic Basis of Disease",bookIsbn:"978-0323531139",userId:"U-204",userName:"Emily Watson",userEmail:"e.watson@student.edu",issueDate:"2026-06-20",dueDate:"2026-07-04",returnDate:null,status:"Overdue",fineAmount:17,issuedBy:"Eleanor Martinez"}],bo=[{id:"NOTIF-1",title:"Overdue Book Alert",message:"Marcus Chen has an overdue book 'Clean Code' (2 days past due).",time:"10 minutes ago",type:"warning",read:!1},{id:"NOTIF-2",title:"New Book Added",message:"'Artificial Intelligence: A Modern Approach' added to CS catalog.",time:"2 hours ago",type:"info",read:!1},{id:"NOTIF-3",title:"Member Registration",message:"New student Marcus Chen (STU-2024-0891) registered successfully.",time:"1 day ago",type:"success",read:!0}],So={libraryName:"Aura University Central Library",maxBorrowDays:14,maxBooksPerStudent:5,dailyFineRate:1,currencySymbol:"$",emailNotifications:!0,overdueReminders:!0,theme:"light",autoRenewLimit:2};function It(e,t){try{const n=localStorage.getItem(`auralib_${e}`);return n?JSON.parse(n):t}catch(n){return console.error("LocalStorage error:",n),t}}function dt(e,t){try{localStorage.setItem(`auralib_${e}`,JSON.stringify(t))}catch(n){console.error("LocalStorage error:",n)}}function _p(){localStorage.removeItem("auralib_books"),localStorage.removeItem("auralib_categories"),localStorage.removeItem("auralib_users"),localStorage.removeItem("auralib_records"),localStorage.removeItem("auralib_notifications"),localStorage.removeItem("auralib_settings")}/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ip={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tp=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().trim(),E=(e,t)=>{const n=L.forwardRef(({color:r="currentColor",size:i=24,strokeWidth:a=2,absoluteStrokeWidth:s,className:o="",children:u,...d},m)=>L.createElement("svg",{ref:m,...Ip,width:i,height:i,stroke:r,strokeWidth:s?Number(a)*24/Number(i):a,className:["lucide",`lucide-${Tp(e)}`,o].join(" "),...d},[...t.map(([c,h])=>L.createElement(c,h)),...Array.isArray(u)?u:[u]]));return n.displayName=`${e}`,n};/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Za=E("AlertCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bc=E("AlertTriangle",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",key:"c3ski4"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dp=E("ArrowDownRight",[["path",{d:"m7 7 10 10",key:"1fmybs"}],["path",{d:"M17 7v10H7",key:"6fjiku"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ut=E("ArrowLeftRight",[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"siv7j2"}],["path",{d:"M20 17H4",key:"h6l3hr"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rp=E("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ja=E("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ap=E("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Op=E("Atom",[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["path",{d:"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z",key:"1l2ple"}],["path",{d:"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z",key:"1wam0m"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uc=E("Bell",[["path",{d:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",key:"1qo2s2"}],["path",{d:"M10.3 21a1.94 1.94 0 0 0 3.4 0",key:"qgo35s"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fp=E("BookCheck",[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20",key:"t4utmx"}],["path",{d:"m9 9.5 2 2 4-4",key:"1dth82"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ot=E("BookOpen",[["path",{d:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z",key:"vv98re"}],["path",{d:"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",key:"1cyq3y"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bp=E("Calculator",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Up=E("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $p=E("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const es=E("CheckCircle2",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $c=E("CheckCircle",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hp=E("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vp=E("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ts=E("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wp=E("Code",[["polyline",{points:"16 18 22 12 16 6",key:"z7tu5w"}],["polyline",{points:"8 6 2 12 8 18",key:"1eg1df"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qp=E("Command",[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3",key:"11bfej"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qp=E("Cpu",[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"9",y:"9",width:"6",height:"6",key:"o3kz5p"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kp=E("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yp=E("Filter",[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gp=E("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xp=E("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hc=E("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vc=E("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wc=E("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zp=E("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qc=E("Library",[["path",{d:"m16 6 4 14",key:"ji33uf"}],["path",{d:"M12 6v14",key:"1n7gus"}],["path",{d:"M8 8v12",key:"1gg7y9"}],["path",{d:"M4 4v16",key:"6qkkli"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jp=E("List",[["line",{x1:"8",x2:"21",y1:"6",y2:"6",key:"7ey8pc"}],["line",{x1:"8",x2:"21",y1:"12",y2:"12",key:"rjfblc"}],["line",{x1:"8",x2:"21",y1:"18",y2:"18",key:"c3b1m8"}],["line",{x1:"3",x2:"3.01",y1:"6",y2:"6",key:"1g7gq3"}],["line",{x1:"3",x2:"3.01",y1:"12",y2:"12",key:"1pjlvk"}],["line",{x1:"3",x2:"3.01",y1:"18",y2:"18",key:"28t2mc"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qc=E("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kc=E("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ns=E("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const em=E("MapPin",[["path",{d:"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z",key:"2oe9fu"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tm=E("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nm=E("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rs=E("PenLine",[["path",{d:"M12 20h9",key:"t2du7b"}],["path",{d:"M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z",key:"ymcmye"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yc=E("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rm=E("PlusCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"M12 8v8",key:"napkw2"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ls=E("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lm=E("Printer",[["polyline",{points:"6 9 6 2 18 2 18 9",key:"1306q4"}],["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["rect",{width:"12",height:"8",x:"6",y:"14",key:"5ipwut"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const is=E("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gc=E("Save",[["path",{d:"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z",key:"1owoqh"}],["polyline",{points:"17 21 17 13 7 13 7 21",key:"1md35c"}],["polyline",{points:"7 3 7 8 15 8",key:"8nz8an"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const im=E("Scale",[["path",{d:"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",key:"7g6ntu"}],["path",{d:"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",key:"ijws7r"}],["path",{d:"M7 21h10",key:"1b0cd5"}],["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2",key:"3gwbw2"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yr=E("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xc=E("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const as=E("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const am=E("Sliders",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sm=E("Star",[["polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",key:"8f66p6"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const om=E("Stethoscope",[["path",{d:"M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3",key:"1jd90r"}],["path",{d:"M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4",key:"126ukv"}],["circle",{cx:"20",cy:"10",r:"2",key:"ts1r5v"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const um=E("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rl=E("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zc=E("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Co=E("UserCheck",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jc=E("UserPlus",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ss=E("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Al=E("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ol=E("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function cm({activePage:e,setActivePage:t,sidebarOpen:n,setSidebarOpen:r,overdueCount:i=0,onLogout:a}){const s=[{id:"dashboard",label:"Dashboard",icon:Wc},{id:"books",label:"Books Catalog",icon:ot},{id:"categories",label:"Categories",icon:Vc},{id:"borrow",label:"Borrow Records",icon:Ut,badge:i>0?`${i} Overdue`:null,badgeType:"warning"},{id:"users",label:"Users & Members",icon:Al},{id:"profile",label:"Profile",icon:ss},{id:"settings",label:"Settings",icon:Xc}];return l.jsxs(l.Fragment,{children:[n&&l.jsx("div",{className:"sidebar-backdrop",onClick:()=>r(!1),style:{position:"fixed",inset:0,backgroundColor:"rgba(15, 23, 42, 0.5)",backdropFilter:"blur(4px)",zIndex:49}}),l.jsxs("aside",{className:`sidebar ${n?"open":""}`,children:[l.jsxs("div",{className:"sidebar-header",children:[l.jsxs("div",{className:"brand-logo",children:[l.jsx("div",{className:"brand-icon",children:l.jsx(Qc,{className:"w-6 h-6 text-white",size:24})}),l.jsxs("div",{className:"brand-info",children:[l.jsx("span",{className:"brand-title",children:"AuraLib"}),l.jsx("span",{className:"brand-subtitle",children:"University Library"})]})]}),l.jsx("button",{className:"mobile-close-btn",onClick:()=>r(!1),"aria-label":"Close sidebar",children:l.jsx(Ol,{size:20})})]}),l.jsxs("nav",{className:"sidebar-nav",children:[l.jsx("div",{className:"nav-group-label",children:"MAIN MENU"}),s.map(o=>{const u=o.icon,d=e===o.id;return l.jsxs("button",{className:`nav-item ${d?"active":""}`,onClick:()=>{t(o.id),r(!1)},children:[l.jsxs("div",{className:"nav-item-left",children:[l.jsx(u,{size:20,className:"nav-icon"}),l.jsx("span",{className:"nav-label",children:o.label})]}),o.badge?l.jsx("span",{className:`nav-badge badge-${o.badgeType}`,children:o.badge}):d&&l.jsx(Vp,{size:16,className:"active-indicator"})]},o.id)})]}),l.jsxs("div",{className:"sidebar-footer",children:[l.jsx("div",{className:"system-version",children:l.jsx("span",{children:"AuraLib v2.5 • Material UI"})}),l.jsxs("button",{className:"logout-btn",onClick:a,children:[l.jsx(Kc,{size:18}),l.jsx("span",{children:"Sign Out"})]})]})]}),l.jsx("style",{children:`
        .sidebar {
          width: var(--sidebar-width);
          background-color: var(--bg-sidebar);
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          height: 100vh;
          position: sticky;
          top: 0;
          z-index: 50;
          transition: transform var(--transition-normal);
        }

        .sidebar-header {
          height: var(--topbar-height);
          padding: 0 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-color);
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.875rem;
        }

        .brand-icon {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(25, 118, 210, 0.3);
        }

        .brand-info {
          display: flex;
          flex-direction: column;
        }

        .brand-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-main);
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .brand-subtitle {
          font-size: 0.7rem;
          font-weight: 500;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .mobile-close-btn {
          display: none;
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 0.5rem;
          border-radius: var(--radius-md);
        }

        .mobile-close-btn:hover {
          background-color: var(--bg-hover);
          color: var(--text-main);
        }

        .sidebar-nav {
          flex: 1;
          padding: 1.5rem 1rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 0.375rem;
        }

        .nav-group-label {
          font-size: 0.6875rem;
          font-weight: 700;
          color: var(--text-light);
          padding: 0.5rem 0.75rem;
          letter-spacing: 0.08em;
        }

        .nav-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          border: none;
          background: transparent;
          color: var(--text-muted);
          font-family: inherit;
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-fast);
          text-align: left;
        }

        .nav-item-left {
          display: flex;
          align-items: center;
          gap: 0.875rem;
        }

        .nav-icon {
          color: var(--text-muted);
          transition: color var(--transition-fast);
        }

        .nav-item:hover {
          background-color: var(--bg-hover);
          color: var(--text-main);
        }

        .nav-item:hover .nav-icon {
          color: var(--primary);
        }

        .nav-item.active {
          background-color: var(--primary-light);
          color: var(--primary-dark);
          font-weight: 600;
        }

        .nav-item.active .nav-icon {
          color: var(--primary);
        }

        .nav-badge {
          font-size: 0.6875rem;
          padding: 0.15rem 0.5rem;
          border-radius: var(--radius-full);
          font-weight: 700;
        }

        .nav-badge.badge-warning {
          background-color: var(--warning-light);
          color: var(--warning-text);
        }

        .active-indicator {
          color: var(--primary);
        }

        .sidebar-footer {
          padding: 1.25rem 1rem;
          border-top: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .system-version {
          font-size: 0.7rem;
          color: var(--text-light);
          text-align: center;
        }

        .logout-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.625rem;
          width: 100%;
          padding: 0.625rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background-color: var(--bg-surface);
          color: var(--danger-text);
          font-family: inherit;
          font-size: 0.84rem;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .logout-btn:hover {
          background-color: var(--danger-light);
          border-color: var(--danger-light);
        }

        @media (max-width: 1024px) {
          .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            transform: translateX(-100%);
            box-shadow: var(--shadow-xl);
          }

          .sidebar.open {
            transform: translateX(0);
          }

          .mobile-close-btn {
            display: block;
          }
        }
      `})]})}function dm({user:e,notifications:t,setNotifications:n,setSidebarOpen:r,onOpenSearch:i,setActivePage:a,onLogout:s}){const[o,u]=L.useState(!1),[d,m]=L.useState(!1),c=L.useRef(null),h=L.useRef(null),k=t.filter(p=>!p.read).length;L.useEffect(()=>{function p(f){c.current&&!c.current.contains(f.target)&&u(!1),h.current&&!h.current.contains(f.target)&&m(!1)}return document.addEventListener("mousedown",p),()=>document.removeEventListener("mousedown",p)},[]);const x=()=>{n(t.map(p=>({...p,read:!0})))},v=()=>{n([])},I=p=>{switch(p){case"warning":return l.jsx(Bc,{size:16,className:"text-amber-500"});case"success":return l.jsx($c,{size:16,className:"text-emerald-500"});default:return l.jsx(Hc,{size:16,className:"text-blue-500"})}};return l.jsxs("header",{className:"top-navbar",children:[l.jsxs("div",{className:"navbar-left",children:[l.jsx("button",{className:"mobile-toggle-btn",onClick:()=>r(p=>!p),"aria-label":"Toggle navigation sidebar",children:l.jsx(tm,{size:22})}),l.jsxs("div",{className:"search-bar-trigger",onClick:i,children:[l.jsx(yr,{size:18,className:"search-icon"}),l.jsx("span",{className:"search-placeholder",children:"Search books, students, ISBN, records..."}),l.jsxs("kbd",{className:"search-shortcut",children:[l.jsx(Qp,{size:11})," K"]})]})]}),l.jsxs("div",{className:"navbar-right",children:[l.jsxs("div",{className:"nav-popover-container",ref:c,children:[l.jsxs("button",{className:`nav-icon-btn ${o?"active":""}`,onClick:()=>u(!o),"aria-label":"Notifications",children:[l.jsx(Uc,{size:20}),k>0&&l.jsx("span",{className:"notif-badge-dot",children:k})]}),o&&l.jsxs("div",{className:"notif-dropdown mat-card fade-in",children:[l.jsxs("div",{className:"dropdown-header",children:[l.jsxs("div",{className:"flex-header",children:[l.jsx("h4",{children:"Notifications"}),k>0&&l.jsxs("span",{className:"badge badge-primary",children:[k," New"]})]}),l.jsxs("div",{className:"header-actions",children:[l.jsxs("button",{className:"text-action-btn",onClick:x,title:"Mark all read",children:[l.jsx(Hp,{size:14})," Read"]}),l.jsxs("button",{className:"text-action-btn danger",onClick:v,title:"Clear all",children:[l.jsx(Rl,{size:14})," Clear"]})]})]}),l.jsx("div",{className:"dropdown-list",children:t.length===0?l.jsx("div",{className:"empty-state-dropdown",children:l.jsx("p",{children:"No new notifications"})}):t.map(p=>l.jsxs("div",{className:`notif-item ${p.read?"":"unread"}`,children:[l.jsx("div",{className:"notif-type-icon",children:I(p.type)}),l.jsxs("div",{className:"notif-content",children:[l.jsx("div",{className:"notif-title",children:p.title}),l.jsx("div",{className:"notif-msg",children:p.message}),l.jsx("div",{className:"notif-time",children:p.time})]})]},p.id))})]})]}),l.jsxs("div",{className:"nav-popover-container",ref:h,children:[l.jsxs("button",{className:"profile-trigger-btn",onClick:()=>m(!d),children:[l.jsxs("div",{className:"avatar-wrapper",children:[l.jsx("img",{src:(e==null?void 0:e.avatar)||"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",alt:(e==null?void 0:e.name)||"User",className:"user-avatar-img"}),l.jsx("span",{className:"status-online-dot"})]}),l.jsxs("div",{className:"user-meta-desktop",children:[l.jsx("span",{className:"user-name",children:(e==null?void 0:e.name)||"Dr. Vance"}),l.jsx("span",{className:"user-role-badge",children:(e==null?void 0:e.role)||"Admin"})]})]}),d&&l.jsxs("div",{className:"profile-dropdown mat-card fade-in",children:[l.jsxs("div",{className:"profile-dropdown-user",children:[l.jsx("img",{src:(e==null?void 0:e.avatar)||"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",alt:e==null?void 0:e.name,className:"dropdown-avatar"}),l.jsxs("div",{children:[l.jsx("div",{className:"font-semibold text-sm",children:e==null?void 0:e.name}),l.jsx("div",{className:"text-xs text-muted",children:e==null?void 0:e.email}),l.jsx("span",{className:"badge badge-primary mt-1",children:e==null?void 0:e.department})]})]}),l.jsx("div",{className:"dropdown-divider"}),l.jsxs("button",{className:"dropdown-menu-item",onClick:()=>{a("profile"),m(!1)},children:[l.jsx(ss,{size:16})," My Profile"]}),l.jsxs("button",{className:"dropdown-menu-item",onClick:()=>{a("settings"),m(!1)},children:[l.jsx(Xc,{size:16})," System Settings"]}),l.jsx("div",{className:"dropdown-divider"}),l.jsxs("button",{className:"dropdown-menu-item danger",onClick:s,children:[l.jsx(Kc,{size:16})," Sign Out"]})]})]})]}),l.jsx("style",{children:`
        .top-navbar {
          height: var(--topbar-height);
          background-color: var(--bg-topbar);
          border-bottom: 1px solid var(--border-color);
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 40;
          box-shadow: var(--shadow-sm);
        }

        .navbar-left {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          flex: 1;
          max-width: 600px;
        }

        .mobile-toggle-btn {
          display: none;
          background: none;
          border: none;
          color: var(--text-main);
          padding: 0.5rem;
          border-radius: var(--radius-md);
          cursor: pointer;
        }

        .mobile-toggle-btn:hover {
          background-color: var(--bg-hover);
        }

        .search-bar-trigger {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          max-width: 460px;
          padding: 0.625rem 1rem;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-full);
          color: var(--text-muted);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .search-bar-trigger:hover {
          border-color: var(--primary);
          background-color: var(--bg-surface);
          box-shadow: var(--shadow-sm);
        }

        .search-icon {
          color: var(--text-muted);
        }

        .search-placeholder {
          font-size: 0.84rem;
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .search-shortcut {
          display: flex;
          align-items: center;
          gap: 2px;
          font-family: inherit;
          font-size: 0.7rem;
          font-weight: 700;
          background-color: var(--bg-surface);
          border: 1px solid var(--border-color);
          padding: 0.15rem 0.4rem;
          border-radius: var(--radius-sm);
          color: var(--text-muted);
        }

        .navbar-right {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .nav-popover-container {
          position: relative;
        }

        .nav-icon-btn {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background-color: var(--bg-surface);
          color: var(--text-main);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          position: relative;
          transition: all var(--transition-fast);
        }

        .nav-icon-btn:hover, .nav-icon-btn.active {
          background-color: var(--bg-hover);
          color: var(--primary);
          border-color: var(--primary-light);
        }

        .notif-badge-dot {
          position: absolute;
          top: -2px;
          right: -2px;
          background-color: var(--danger);
          color: white;
          font-size: 0.65rem;
          font-weight: 700;
          height: 18px;
          min-width: 18px;
          padding: 0 4px;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--bg-surface);
        }

        .notif-dropdown {
          position: absolute;
          right: 0;
          top: calc(100% + 10px);
          width: 360px;
          padding: 0;
          overflow: hidden;
          z-index: 100;
        }

        .dropdown-header {
          padding: 1rem;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          background-color: var(--bg-hover);
        }

        .flex-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .header-actions {
          display: flex;
          gap: 0.75rem;
        }

        .text-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          background: none;
          border: none;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--primary);
          cursor: pointer;
        }

        .text-action-btn.danger {
          color: var(--danger);
        }

        .dropdown-list {
          max-height: 320px;
          overflow-y: auto;
        }

        .empty-state-dropdown {
          padding: 2rem;
          text-align: center;
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        .notif-item {
          display: flex;
          gap: 0.75rem;
          padding: 0.875rem 1rem;
          border-bottom: 1px solid var(--border-color);
          transition: background-color var(--transition-fast);
        }

        .notif-item.unread {
          background-color: var(--primary-light);
        }

        .notif-item:hover {
          background-color: var(--bg-hover);
        }

        .notif-content {
          flex: 1;
        }

        .notif-title {
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--text-main);
        }

        .notif-msg {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 0.15rem;
        }

        .notif-time {
          font-size: 0.6875rem;
          color: var(--text-light);
          margin-top: 0.35rem;
        }

        .profile-trigger-btn {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.25rem;
          border-radius: var(--radius-full);
        }

        .avatar-wrapper {
          position: relative;
        }

        .user-avatar-img {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-full);
          object-fit: cover;
          border: 2px solid var(--primary-light);
        }

        .status-online-dot {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 10px;
          height: 10px;
          background-color: var(--success);
          border: 2px solid var(--bg-surface);
          border-radius: 50%;
        }

        .user-meta-desktop {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .user-name {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-main);
          line-height: 1.1;
        }

        .user-role-badge {
          font-size: 0.7rem;
          color: var(--primary);
          font-weight: 600;
        }

        .profile-dropdown {
          position: absolute;
          right: 0;
          top: calc(100% + 10px);
          width: 240px;
          padding: 0.75rem 0;
          z-index: 100;
        }

        .profile-dropdown-user {
          padding: 0.5rem 1rem 0.75rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .dropdown-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          object-fit: cover;
        }

        .dropdown-divider {
          height: 1px;
          background-color: var(--border-color);
          margin: 0.5rem 0;
        }

        .dropdown-menu-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          padding: 0.625rem 1rem;
          background: none;
          border: none;
          color: var(--text-main);
          font-family: inherit;
          font-size: 0.84rem;
          font-weight: 500;
          cursor: pointer;
          transition: background-color var(--transition-fast);
        }

        .dropdown-menu-item:hover {
          background-color: var(--bg-hover);
        }

        .dropdown-menu-item.danger {
          color: var(--danger);
        }

        .dropdown-menu-item.danger:hover {
          background-color: var(--danger-light);
        }

        @media (max-width: 1024px) {
          .top-navbar {
            padding: 0 1rem;
          }
          .mobile-toggle-btn {
            display: block;
          }
          .user-meta-desktop {
            display: none;
          }
          .search-placeholder {
            display: none;
          }
          .search-bar-trigger {
            width: auto;
            padding: 0.625rem;
          }
          .search-shortcut {
            display: none;
          }
        }
      `})]})}function fm({isOpen:e,onClose:t,books:n=[],users:r=[],records:i=[],onSelectResult:a}){const[s,o]=L.useState(""),u=L.useRef(null);if(L.useEffect(()=>{e?setTimeout(()=>{var x;return(x=u.current)==null?void 0:x.focus()},50):o("")},[e]),L.useEffect(()=>{const x=v=>{(v.metaKey||v.ctrlKey)&&v.key==="k"&&(v.preventDefault(),e?t():t(!0)),v.key==="Escape"&&e&&t()};return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[e,t]),!e)return null;const d=s.trim().toLowerCase(),m=d?n.filter(x=>x.title.toLowerCase().includes(d)||x.author.toLowerCase().includes(d)||x.isbn.includes(d)||x.category.toLowerCase().includes(d)).slice(0,4):[],c=d?r.filter(x=>x.name.toLowerCase().includes(d)||x.studentId&&x.studentId.toLowerCase().includes(d)||x.email.toLowerCase().includes(d)||x.department.toLowerCase().includes(d)).slice(0,3):[],h=d?i.filter(x=>x.id.toLowerCase().includes(d)||x.bookTitle.toLowerCase().includes(d)||x.userName.toLowerCase().includes(d)).slice(0,3):[],k=m.length+c.length+h.length;return l.jsxs("div",{className:"modal-overlay",onClick:t,children:[l.jsxs("div",{className:"global-search-modal mat-card fade-in",onClick:x=>x.stopPropagation(),children:[l.jsxs("div",{className:"search-modal-header",children:[l.jsx(yr,{size:22,className:"text-primary"}),l.jsx("input",{ref:u,type:"text",className:"search-input-field",placeholder:"Type to search books, students, ISBNs, borrow logs...",value:s,onChange:x=>o(x.target.value)}),l.jsx("button",{className:"close-btn",onClick:t,children:l.jsx(Ol,{size:20})})]}),l.jsxs("div",{className:"search-modal-body",children:[!d&&l.jsxs("div",{className:"search-hint",children:[l.jsx("p",{children:"Type keywords to search across the entire university database."}),l.jsxs("div",{className:"quick-tags",children:[l.jsx("span",{className:"tag",onClick:()=>o("Algorithms"),children:"Algorithms"}),l.jsx("span",{className:"tag",onClick:()=>o("Marcus"),children:"Marcus Chen"}),l.jsx("span",{className:"tag",onClick:()=>o("Overdue"),children:"Overdue"}),l.jsx("span",{className:"tag",onClick:()=>o("Computer Science"),children:"Computer Science"})]})]}),d&&k===0&&l.jsx("div",{className:"search-empty",children:l.jsxs("p",{children:['No matches found for "',l.jsx("strong",{children:s}),'"']})}),m.length>0&&l.jsxs("div",{className:"result-section",children:[l.jsxs("div",{className:"section-title",children:[l.jsx(ot,{size:16})," Books (",m.length,")"]}),l.jsx("div",{className:"result-list",children:m.map(x=>l.jsxs("div",{className:"result-item",onClick:()=>{a("books",x),t()},children:[l.jsxs("div",{className:"result-info",children:[l.jsx("div",{className:"title",children:x.title}),l.jsxs("div",{className:"sub",children:[x.author," • ISBN: ",x.isbn," • ",x.category]})]}),l.jsxs("span",{className:`badge ${x.availableCopies>0?"badge-success":"badge-danger"}`,children:[x.availableCopies," available"]})]},x.id))})]}),c.length>0&&l.jsxs("div",{className:"result-section",children:[l.jsxs("div",{className:"section-title",children:[l.jsx(Al,{size:16})," Members & Students (",c.length,")"]}),l.jsx("div",{className:"result-list",children:c.map(x=>l.jsxs("div",{className:"result-item",onClick:()=>{a("users",x),t()},children:[l.jsxs("div",{className:"result-info",children:[l.jsx("div",{className:"title",children:x.name}),l.jsxs("div",{className:"sub",children:[x.role," • ",x.department," • ",x.email]})]}),l.jsx(Ja,{size:16,className:"text-muted"})]},x.id))})]}),h.length>0&&l.jsxs("div",{className:"result-section",children:[l.jsxs("div",{className:"section-title",children:[l.jsx(Ut,{size:16})," Borrow Logs (",h.length,")"]}),l.jsx("div",{className:"result-list",children:h.map(x=>l.jsxs("div",{className:"result-item",onClick:()=>{a("borrow",x),t()},children:[l.jsxs("div",{className:"result-info",children:[l.jsx("div",{className:"title",children:x.bookTitle}),l.jsxs("div",{className:"sub",children:["Issued to: ",x.userName," • Due: ",x.dueDate]})]}),l.jsx("span",{className:`badge ${x.status==="Overdue"?"badge-danger":x.status==="Issued"?"badge-warning":"badge-success"}`,children:x.status})]},x.id))})]})]}),l.jsx("div",{className:"search-modal-footer",children:l.jsxs("span",{children:["Use ",l.jsx("strong",{children:"ESC"})," to close or click any result to navigate"]})})]}),l.jsx("style",{children:`
        .global-search-modal {
          width: 100%;
          max-width: 650px;
          padding: 0;
          overflow: hidden;
        }

        .search-modal-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.25rem;
          border-bottom: 1px solid var(--border-color);
          background-color: var(--bg-surface);
        }

        .search-input-field {
          flex: 1;
          border: none;
          outline: none;
          font-family: inherit;
          font-size: 1.05rem;
          color: var(--text-main);
          background: transparent;
        }

        .close-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 0.25rem;
          border-radius: var(--radius-sm);
        }

        .close-btn:hover {
          background-color: var(--bg-hover);
          color: var(--text-main);
        }

        .search-modal-body {
          max-height: 420px;
          overflow-y: auto;
          padding: 1rem 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .search-hint {
          text-align: center;
          padding: 1.5rem 0;
          color: var(--text-muted);
        }

        .quick-tags {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-top: 1rem;
        }

        .tag {
          font-size: 0.75rem;
          padding: 0.35rem 0.75rem;
          background-color: var(--bg-hover);
          border-radius: var(--radius-full);
          cursor: pointer;
          color: var(--primary);
          transition: background-color var(--transition-fast);
        }

        .tag:hover {
          background-color: var(--primary-light);
        }

        .search-empty {
          text-align: center;
          padding: 2rem 0;
          color: var(--text-muted);
        }

        .result-section {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .section-title {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          letter-spacing: 0.05em;
        }

        .result-list {
          display: flex;
          flex-direction: column;
          gap: 0.375rem;
        }

        .result-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1rem;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .result-item:hover {
          background-color: var(--primary-light);
          border-color: var(--primary);
        }

        .result-info .title {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-main);
        }

        .result-info .sub {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .search-modal-footer {
          padding: 0.75rem 1.25rem;
          background-color: var(--bg-app);
          border-top: 1px solid var(--border-color);
          font-size: 0.75rem;
          color: var(--text-muted);
          text-align: center;
        }
      `})]})}function An({isOpen:e,onClose:t,title:n,children:r,footer:i,maxWidth:a="560px"}){return L.useEffect(()=>{const s=o=>{o.key==="Escape"&&e&&t()};return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[e,t]),e?l.jsx("div",{className:"modal-overlay",onClick:t,children:l.jsxs("div",{className:"modal-content mat-card fade-in",style:{maxWidth:a},onClick:s=>s.stopPropagation(),children:[l.jsxs("div",{className:"modal-header",children:[l.jsx("h3",{children:n}),l.jsx("button",{className:"btn-icon btn-outline",onClick:t,"aria-label":"Close modal",children:l.jsx(Ol,{size:18})})]}),l.jsx("div",{className:"modal-body",children:r}),i&&l.jsx("div",{className:"modal-footer",children:i})]})}):null}function pm({toasts:e=[],onRemoveToast:t}){if(e.length===0)return null;const n=r=>{switch(r){case"success":return l.jsx($c,{size:18,className:"text-emerald-500"});case"warning":return l.jsx(Bc,{size:18,className:"text-amber-500"});case"danger":return l.jsx(Za,{size:18,className:"text-rose-500"});default:return l.jsx(Hc,{size:18,className:"text-blue-500"})}};return l.jsxs("div",{className:"toast-container",children:[e.map(r=>l.jsxs("div",{className:`toast-card toast-${r.type||"info"} fade-in`,children:[l.jsx("div",{className:"toast-icon",children:n(r.type)}),l.jsx("div",{className:"toast-message",children:r.message}),l.jsx("button",{className:"toast-close-btn",onClick:()=>t(r.id),children:l.jsx(Ol,{size:14})})]},r.id)),l.jsx("style",{children:`
        .toast-container {
          position: fixed;
          bottom: 1.5rem;
          right: 1.5rem;
          z-index: 2000;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          max-width: 380px;
          width: 100%;
          pointer-events: none;
        }

        .toast-card {
          pointer-events: auto;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.875rem 1.125rem;
          background-color: var(--bg-surface);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          border: 1px solid var(--border-color);
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-main);
        }

        .toast-card.toast-success { border-left: 4px solid var(--success); }
        .toast-card.toast-warning { border-left: 4px solid var(--warning); }
        .toast-card.toast-danger { border-left: 4px solid var(--danger); }
        .toast-card.toast-info { border-left: 4px solid var(--primary); }

        .toast-message {
          flex: 1;
        }

        .toast-close-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 0.25rem;
          border-radius: var(--radius-sm);
        }

        .toast-close-btn:hover {
          background-color: var(--bg-hover);
          color: var(--text-main);
        }
      `})]})}function mm({onLoginSuccess:e}){const[t,n]=L.useState("Admin"),[r,i]=L.useState("a.vance@university.edu"),[a,s]=L.useState("••••••••"),[o,u]=L.useState(!0),d=c=>{c.preventDefault();const h=vt.find(k=>k.role===t)||vt[0];e(h)},m=c=>{const h=vt.find(k=>k.role===c)||vt[0];n(h.role),i(h.email),e(h)};return l.jsxs("div",{className:"login-container",children:[l.jsxs("div",{className:"login-card mat-card fade-in",children:[l.jsxs("div",{className:"login-brand",children:[l.jsx("div",{className:"brand-logo-lg",children:l.jsx(Qc,{size:32})}),l.jsx("h2",{children:"AuraLib Portal"}),l.jsx("p",{children:"University Central Library Management System"})]}),l.jsx("div",{className:"role-selector",children:["Admin","Librarian","Student"].map(c=>l.jsx("button",{type:"button",className:`role-btn ${t===c?"active":""}`,onClick:()=>{n(c);const h=vt.find(k=>k.role===c);h&&i(h.email)},children:c},c))}),l.jsxs("form",{onSubmit:d,className:"login-form",children:[l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"University Email"}),l.jsxs("div",{className:"input-with-icon",children:[l.jsx(ns,{size:18,className:"input-icon-left"}),l.jsx("input",{type:"email",className:"input-field",required:!0,value:r,onChange:c=>i(c.target.value),placeholder:"username@university.edu"})]})]}),l.jsxs("div",{className:"input-group",children:[l.jsxs("div",{className:"label-row",children:[l.jsx("label",{className:"input-label",children:"Password"}),l.jsx("a",{href:"#forgot",onClick:c=>c.preventDefault(),className:"forgot-link",children:"Forgot password?"})]}),l.jsxs("div",{className:"input-with-icon",children:[l.jsx(qc,{size:18,className:"input-icon-left"}),l.jsx("input",{type:"password",className:"input-field",required:!0,value:a,onChange:c=>s(c.target.value),placeholder:"Enter password"})]})]}),l.jsx("div",{className:"form-options",children:l.jsxs("label",{className:"checkbox-label",children:[l.jsx("input",{type:"checkbox",checked:o,onChange:c=>u(c.target.checked)}),l.jsx("span",{children:"Keep me signed in"})]})}),l.jsxs("button",{type:"submit",className:"btn btn-primary btn-lg w-full",children:["Sign In to ",t," Portal ",l.jsx(Ja,{size:18})]})]}),l.jsx("div",{className:"login-divider",children:l.jsx("span",{children:"OR QUICK DEMO LOGIN"})}),l.jsxs("div",{className:"quick-login-grid",children:[l.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:()=>m("Admin"),children:[l.jsx(as,{size:14,className:"text-primary"})," Admin Preset"]}),l.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:()=>m("Librarian"),children:[l.jsx(Co,{size:14,className:"text-secondary"})," Librarian Preset"]}),l.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:()=>m("Student"),children:[l.jsx(Co,{size:14,className:"text-emerald-600"})," Student Preset"]})]})]}),l.jsx("style",{children:`
        .login-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%);
          padding: 1.5rem;
        }

        .login-card {
          width: 100%;
          max-width: 440px;
          padding: 2.5rem 2rem;
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-xl);
          background-color: var(--bg-surface);
        }

        .login-brand {
          text-align: center;
          margin-bottom: 2rem;
        }

        .brand-logo-lg {
          width: 60px;
          height: 60px;
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1rem auto;
          box-shadow: 0 8px 16px rgba(25, 118, 210, 0.25);
        }

        .login-brand h2 {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-main);
        }

        .login-brand p {
          font-size: 0.84rem;
          color: var(--text-muted);
          margin-top: 0.25rem;
        }

        .role-selector {
          display: flex;
          background-color: var(--bg-hover);
          padding: 0.25rem;
          border-radius: var(--radius-md);
          margin-bottom: 1.5rem;
        }

        .role-btn {
          flex: 1;
          padding: 0.5rem;
          border: none;
          background: transparent;
          font-family: inherit;
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--text-muted);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .role-btn.active {
          background-color: var(--bg-surface);
          color: var(--primary);
          box-shadow: var(--shadow-sm);
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .label-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .forgot-link {
          font-size: 0.75rem;
          color: var(--primary);
          text-decoration: none;
          font-weight: 500;
        }

        .forgot-link:hover {
          text-decoration: underline;
        }

        .form-options {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8125rem;
          color: var(--text-muted);
          cursor: pointer;
        }

        .w-full {
          width: 100%;
        }

        .login-divider {
          display: flex;
          align-items: center;
          text-align: center;
          margin: 1.75rem 0 1.25rem 0;
          color: var(--text-light);
          font-size: 0.6875rem;
          font-weight: 700;
          letter-spacing: 0.05em;
        }

        .login-divider::before, .login-divider::after {
          content: '';
          flex: 1;
          border-bottom: 1px solid var(--border-color);
        }

        .login-divider span {
          padding: 0 0.75rem;
        }

        .quick-login-grid {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
      `})]})}function Ar({title:e,value:t,icon:n,trend:r,trendLabel:i,color:a="primary",progress:s}){const o=r>0;return l.jsxs("div",{className:"stat-card mat-card mat-card-hover",children:[l.jsxs("div",{className:"stat-card-header",children:[l.jsxs("div",{children:[l.jsx("span",{className:"stat-title",children:e}),l.jsx("div",{className:"stat-value-container",children:l.jsx("h2",{className:"stat-value",children:t})})]}),l.jsx("div",{className:`stat-icon-badge color-${a}`,children:l.jsx(n,{size:24})})]}),(r!==void 0||s!==void 0)&&l.jsxs("div",{className:"stat-card-footer",children:[r!==void 0&&l.jsxs("div",{className:`trend-badge ${o?"positive":"negative"}`,children:[o?l.jsx(Ap,{size:14}):l.jsx(Dp,{size:14}),l.jsxs("span",{children:[Math.abs(r),"%"]})]}),i&&l.jsx("span",{className:"trend-label",children:i}),s!==void 0&&l.jsx("div",{className:"progress-bar-container",children:l.jsx("div",{className:`progress-bar-fill color-${a}`,style:{width:`${Math.min(100,Math.max(0,s))}%`}})})]}),l.jsx("style",{children:`
        .stat-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1rem;
          position: relative;
          overflow: hidden;
        }

        .stat-card-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .stat-title {
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .stat-value {
          font-size: 2rem;
          font-weight: 800;
          color: var(--text-main);
          margin-top: 0.25rem;
          line-height: 1;
          letter-spacing: -0.02em;
        }

        .stat-icon-badge {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-icon-badge.color-primary { background-color: var(--primary-light); color: var(--primary); }
        .stat-icon-badge.color-success { background-color: var(--success-light); color: var(--success-text); }
        .stat-icon-badge.color-warning { background-color: var(--warning-light); color: var(--warning-text); }
        .stat-icon-badge.color-info { background-color: var(--info-light); color: var(--secondary); }

        .stat-card-footer {
          display: flex;
          align-items: center;
          gap: 0.625rem;
          padding-top: 0.5rem;
          border-top: 1px solid var(--border-color);
        }

        .trend-badge {
          display: inline-flex;
          align-items: center;
          gap: 2px;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.15rem 0.4rem;
          border-radius: var(--radius-full);
        }

        .trend-badge.positive { background-color: var(--success-light); color: var(--success-text); }
        .trend-badge.negative { background-color: var(--danger-light); color: var(--danger-text); }

        .trend-label {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .progress-bar-container {
          flex: 1;
          height: 6px;
          background-color: var(--bg-hover);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width 0.6s ease-out;
        }

        .progress-bar-fill.color-primary { background-color: var(--primary); }
        .progress-bar-fill.color-success { background-color: var(--success); }
        .progress-bar-fill.color-warning { background-color: var(--warning); }
        .progress-bar-fill.color-info { background-color: var(--secondary); }
      `})]})}function hm({books:e=[],users:t=[],records:n=[],onQuickAction:r,onNavigate:i}){const a=e.reduce((v,I)=>v+(I.totalCopies||1),0),s=e.reduce((v,I)=>v+(I.availableCopies||0),0),o=a-s,u=t.filter(v=>v.role==="Student").length,d=n.filter(v=>v.status==="Overdue").length,m=n.slice(0,5),c={};e.forEach(v=>{c[v.category]=(c[v.category]||0)+v.totalCopies});const h=Object.entries(c).map(([v,I])=>({name:v,count:I})),k=[{month:"Jan",count:120},{month:"Feb",count:185},{month:"Mar",count:240},{month:"Apr",count:210},{month:"May",count:195},{month:"Jun",count:310},{month:"Jul",count:285}],x=Math.max(...k.map(v=>v.count));return l.jsxs("div",{className:"dashboard-page fade-in",children:[l.jsxs("div",{className:"page-header-row",children:[l.jsxs("div",{children:[l.jsx("h1",{className:"h1",children:"Library Dashboard"}),l.jsx("p",{className:"text-body",children:"Welcome back! Here is what's happening across the library system today."})]}),l.jsxs("div",{className:"header-actions",children:[l.jsxs("button",{className:"btn btn-outline btn-sm",onClick:()=>i("borrow"),children:[l.jsx(ts,{size:16})," View ",d," Overdue Alerts"]}),l.jsxs("button",{className:"btn btn-primary",onClick:()=>r("issue"),children:[l.jsx(Ut,{size:18})," Issue New Book"]})]})]}),l.jsxs("div",{className:"grid-4 mb-6",children:[l.jsx(Ar,{title:"Total Books",value:a,icon:ot,trend:12,trendLabel:"vs last month",color:"primary",progress:85}),l.jsx(Ar,{title:"Available Books",value:s,icon:Fp,trend:8,trendLabel:"ready to issue",color:"success",progress:Math.round(s/a*100)}),l.jsx(Ar,{title:"Borrowed Books",value:o,icon:Ut,trend:-3,trendLabel:"currently out",color:"warning",progress:Math.round(o/a*100)}),l.jsx(Ar,{title:"Total Students",value:u,icon:Al,trend:15,trendLabel:"active borrowers",color:"info",progress:92})]}),l.jsxs("div",{className:"quick-actions-card mat-card mb-6",children:[l.jsxs("div",{className:"card-header",children:[l.jsx("h3",{children:"Quick Actions"}),l.jsx("span",{className:"text-xs text-muted",children:"Instant workflows for library staff"})]}),l.jsxs("div",{className:"quick-buttons-grid",children:[l.jsxs("button",{className:"action-tile",onClick:()=>r("issue"),children:[l.jsx("div",{className:"tile-icon primary",children:l.jsx(Ut,{size:22})}),l.jsxs("div",{className:"tile-text",children:[l.jsx("span",{className:"tile-title",children:"Issue Book"}),l.jsx("span",{className:"tile-desc",children:"Assign book to student"})]})]}),l.jsxs("button",{className:"action-tile",onClick:()=>r("addBook"),children:[l.jsx("div",{className:"tile-icon success",children:l.jsx(rm,{size:22})}),l.jsxs("div",{className:"tile-text",children:[l.jsx("span",{className:"tile-title",children:"Add New Book"}),l.jsx("span",{className:"tile-desc",children:"Catalog new title"})]})]}),l.jsxs("button",{className:"action-tile",onClick:()=>r("addUser"),children:[l.jsx("div",{className:"tile-icon info",children:l.jsx(Jc,{size:22})}),l.jsxs("div",{className:"tile-text",children:[l.jsx("span",{className:"tile-title",children:"Register Member"}),l.jsx("span",{className:"tile-desc",children:"Add student or faculty"})]})]}),l.jsxs("button",{className:"action-tile",onClick:()=>r("returnBook"),children:[l.jsx("div",{className:"tile-icon warning",children:l.jsx(is,{size:22})}),l.jsxs("div",{className:"tile-text",children:[l.jsx("span",{className:"tile-title",children:"Quick Return"}),l.jsx("span",{className:"tile-desc",children:"Process returned copy"})]})]})]})]}),l.jsxs("div",{className:"grid-2 mb-6",children:[l.jsxs("div",{className:"mat-card chart-card",children:[l.jsxs("div",{className:"card-header",children:[l.jsxs("div",{children:[l.jsx("h3",{children:"Borrowing Trends"}),l.jsx("p",{className:"text-body text-xs",children:"Monthly total books checked out"})]}),l.jsxs("span",{className:"badge badge-primary",children:[l.jsx(Zc,{size:12})," +18.4%"]})]}),l.jsx("div",{className:"bar-chart-container",children:k.map(v=>{const I=Math.round(v.count/x*100);return l.jsxs("div",{className:"bar-column",children:[l.jsxs("div",{className:"bar-tooltip",children:[v.count," books"]}),l.jsx("div",{className:"bar-track",children:l.jsx("div",{className:"bar-fill",style:{height:`${I}%`}})}),l.jsx("span",{className:"bar-label",children:v.month})]},v.month)})})]}),l.jsxs("div",{className:"mat-card category-breakdown-card",children:[l.jsxs("div",{className:"card-header",children:[l.jsxs("div",{children:[l.jsx("h3",{children:"Popular Categories"}),l.jsx("p",{className:"text-body text-xs",children:"Book allocation across academic fields"})]}),l.jsx("button",{className:"text-action-btn",onClick:()=>i("categories"),children:"View All"})]}),l.jsx("div",{className:"category-progress-list",children:h.slice(0,5).map(v=>{const I=Math.round(v.count/a*100);return l.jsxs("div",{className:"cat-progress-item",children:[l.jsxs("div",{className:"cat-info",children:[l.jsx("span",{className:"cat-name",children:v.name}),l.jsxs("span",{className:"cat-count",children:[v.count," copies (",I,"%)"]})]}),l.jsx("div",{className:"progress-bar-container",children:l.jsx("div",{className:"progress-bar-fill color-primary",style:{width:`${I}%`}})})]},v.name)})})]})]}),l.jsxs("div",{className:"mat-card",children:[l.jsxs("div",{className:"card-header border-b",children:[l.jsxs("div",{children:[l.jsx("h3",{children:"Recent Borrow Activity"}),l.jsx("p",{className:"text-body text-xs",children:"Real-time circulation log"})]}),l.jsx("button",{className:"btn btn-outline btn-sm",onClick:()=>i("borrow"),children:"View All Records"})]}),l.jsx("div",{className:"table-container",children:l.jsxs("table",{className:"mat-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{children:"Record ID"}),l.jsx("th",{children:"Book Title"}),l.jsx("th",{children:"Student / Borrower"}),l.jsx("th",{children:"Issue Date"}),l.jsx("th",{children:"Due Date"}),l.jsx("th",{children:"Status"}),l.jsx("th",{style:{textAlign:"right"},children:"Actions"})]})}),l.jsx("tbody",{children:m.map(v=>l.jsxs("tr",{children:[l.jsx("td",{className:"font-semibold",children:v.id}),l.jsxs("td",{children:[l.jsx("div",{className:"font-semibold text-main",children:v.bookTitle}),l.jsxs("div",{className:"text-xs text-muted",children:["ISBN: ",v.bookIsbn]})]}),l.jsxs("td",{children:[l.jsx("div",{className:"font-medium",children:v.userName}),l.jsx("div",{className:"text-xs text-muted",children:v.userEmail})]}),l.jsx("td",{children:v.issueDate}),l.jsx("td",{children:v.dueDate}),l.jsx("td",{children:l.jsxs("span",{className:`badge ${v.status==="Overdue"?"badge-danger":v.status==="Issued"?"badge-warning":"badge-success"}`,children:[v.status==="Overdue"&&l.jsx(Za,{size:12}),v.status==="Returned"&&l.jsx(es,{size:12}),v.status]})}),l.jsx("td",{style:{textAlign:"right"},children:v.status!=="Returned"&&l.jsx("button",{className:"btn btn-secondary btn-sm",onClick:()=>r("returnRecord",v),children:"Return"})})]},v.id))})]})})]}),l.jsx("style",{children:`
        .page-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.75rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .mb-6 { margin-bottom: 1.5rem; }

        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 1rem;
        }

        .card-header.border-b {
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 1rem;
        }

        .quick-buttons-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }

        .action-tile {
          display: flex;
          align-items: center;
          gap: 0.875rem;
          padding: 1rem;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
          text-align: left;
        }

        .action-tile:hover {
          background-color: var(--bg-surface);
          border-color: var(--primary);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .tile-icon {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .tile-icon.primary { background: var(--primary-light); color: var(--primary); }
        .tile-icon.success { background: var(--success-light); color: var(--success-text); }
        .tile-icon.info { background: var(--info-light); color: var(--secondary); }
        .tile-icon.warning { background: var(--warning-light); color: var(--warning-text); }

        .tile-text {
          display: flex;
          flex-direction: column;
        }

        .tile-title {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-main);
        }

        .tile-desc {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .bar-chart-container {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          height: 180px;
          padding-top: 2rem;
          gap: 0.75rem;
        }

        .bar-column {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          height: 100%;
          position: relative;
        }

        .bar-track {
          flex: 1;
          width: 100%;
          max-width: 32px;
          background-color: var(--bg-hover);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: flex-end;
          overflow: hidden;
        }

        .bar-fill {
          width: 100%;
          background: linear-gradient(180deg, var(--primary) 0%, var(--primary-dark) 100%);
          border-radius: var(--radius-sm);
          transition: height 0.6s ease-out;
        }

        .bar-column:hover .bar-fill {
          background: var(--primary-hover);
        }

        .bar-tooltip {
          position: absolute;
          top: -24px;
          font-size: 0.6875rem;
          font-weight: 700;
          background-color: var(--text-main);
          color: var(--bg-surface);
          padding: 0.15rem 0.4rem;
          border-radius: var(--radius-sm);
          opacity: 0;
          transition: opacity var(--transition-fast);
          pointer-events: none;
          white-space: nowrap;
        }

        .bar-column:hover .bar-tooltip {
          opacity: 1;
        }

        .bar-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        .category-progress-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 0.5rem;
        }

        .cat-info {
          display: flex;
          justify-content: space-between;
          font-size: 0.8125rem;
          margin-bottom: 0.25rem;
        }

        .cat-name {
          font-weight: 600;
          color: var(--text-main);
        }

        .cat-count {
          color: var(--text-muted);
        }

        @media (max-width: 900px) {
          .quick-buttons-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `})]})}function vm({books:e=[],categories:t=[],onAddBook:n,onEditBook:r,onDeleteBook:i,onIssueBook:a}){const[s,o]=L.useState(""),[u,d]=L.useState("All"),[m,c]=L.useState("All"),[h,k]=L.useState("grid"),x=e.filter(v=>{const I=v.title.toLowerCase().includes(s.toLowerCase())||v.author.toLowerCase().includes(s.toLowerCase())||v.isbn.includes(s),p=u==="All"||v.category===u,f=m==="All"?!0:m==="Available"?v.availableCopies>0:v.availableCopies===0;return I&&p&&f});return l.jsxs("div",{className:"books-page fade-in",children:[l.jsxs("div",{className:"page-header-row",children:[l.jsxs("div",{children:[l.jsx("h1",{className:"h1",children:"Books Catalog"}),l.jsx("p",{className:"text-body",children:"Manage university library inventory, location tags, and issue copies."})]}),l.jsxs("button",{className:"btn btn-primary",onClick:n,children:[l.jsx(ls,{size:18})," Add New Book"]})]}),l.jsx("div",{className:"toolbar-card mat-card mb-6",children:l.jsxs("div",{className:"toolbar-row",children:[l.jsxs("div",{className:"input-with-icon search-input-wrapper",children:[l.jsx(yr,{size:18,className:"input-icon-left"}),l.jsx("input",{type:"text",className:"input-field",placeholder:"Search by title, author, or ISBN...",value:s,onChange:v=>o(v.target.value)})]}),l.jsxs("div",{className:"filters-group",children:[l.jsxs("div",{className:"select-wrapper",children:[l.jsx(Yp,{size:16,className:"select-icon"}),l.jsxs("select",{className:"input-field select-field",value:u,onChange:v=>d(v.target.value),children:[l.jsx("option",{value:"All",children:"All Categories"}),t.map(v=>l.jsx("option",{value:v.name,children:v.name},v.id))]})]}),l.jsxs("select",{className:"input-field select-field",value:m,onChange:v=>c(v.target.value),children:[l.jsx("option",{value:"All",children:"All Availability"}),l.jsx("option",{value:"Available",children:"Available Now"}),l.jsx("option",{value:"Out",children:"Fully Borrowed"})]}),l.jsxs("div",{className:"view-toggle-buttons",children:[l.jsx("button",{className:`toggle-btn ${h==="grid"?"active":""}`,onClick:()=>k("grid"),title:"Grid View",children:l.jsx(Zp,{size:18})}),l.jsx("button",{className:`toggle-btn ${h==="table"?"active":""}`,onClick:()=>k("table"),title:"Table View",children:l.jsx(Jp,{size:18})})]})]})]})}),x.length===0?l.jsxs("div",{className:"mat-card empty-state",children:[l.jsx(ot,{size:48,className:"text-muted mb-2"}),l.jsx("h3",{children:"No books found"}),l.jsx("p",{className:"text-body text-xs",children:"Try resetting your search query or filters."})]}):h==="grid"?l.jsx("div",{className:"grid-3 mb-6",children:x.map(v=>{const I=v.availableCopies>0;return l.jsxs("div",{className:"book-card mat-card mat-card-hover",children:[l.jsxs("div",{className:"book-cover-container",children:[l.jsx("img",{src:v.cover,alt:v.title,className:"book-cover-img",onError:p=>{p.target.src="https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80"}}),l.jsx("span",{className:`badge cover-badge ${I?"badge-success":"badge-danger"}`,children:I?`${v.availableCopies} Left`:"Out of Stock"})]}),l.jsxs("div",{className:"book-details",children:[l.jsxs("div",{className:"book-meta",children:[l.jsx("span",{className:"badge badge-primary",children:v.category}),v.rating&&l.jsxs("span",{className:"book-rating",children:[l.jsx(sm,{size:14,className:"fill-amber"})," ",v.rating]})]}),l.jsx("h3",{className:"book-title",title:v.title,children:v.title}),l.jsxs("p",{className:"book-author",children:["by ",v.author]}),l.jsxs("div",{className:"book-location",children:[l.jsx(em,{size:14})," ",l.jsx("span",{children:v.location||"Main Stacks"})]}),l.jsxs("div",{className:"book-stats-bar",children:[l.jsxs("div",{className:"stat",children:[l.jsx("span",{className:"label",children:"ISBN"}),l.jsx("span",{className:"val",children:v.isbn})]}),l.jsxs("div",{className:"stat",children:[l.jsx("span",{className:"label",children:"Total Copies"}),l.jsx("span",{className:"val",children:v.totalCopies})]})]}),l.jsxs("div",{className:"book-actions",children:[l.jsxs("button",{className:"btn btn-primary btn-sm flex-1",disabled:!I,onClick:()=>a(v),children:[l.jsx(Ut,{size:14})," Issue Book"]}),l.jsx("button",{className:"btn btn-outline btn-icon btn-sm",onClick:()=>r(v),title:"Edit book details",children:l.jsx(rs,{size:14})}),l.jsx("button",{className:"btn btn-outline btn-icon btn-sm text-danger",onClick:()=>i(v.id),title:"Delete book",children:l.jsx(Rl,{size:14})})]})]})]},v.id)})}):l.jsx("div",{className:"mat-card",children:l.jsx("div",{className:"table-container",children:l.jsxs("table",{className:"mat-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{children:"Book"}),l.jsx("th",{children:"Author"}),l.jsx("th",{children:"ISBN"}),l.jsx("th",{children:"Category"}),l.jsx("th",{children:"Location"}),l.jsx("th",{children:"Availability"}),l.jsx("th",{style:{textAlign:"right"},children:"Actions"})]})}),l.jsx("tbody",{children:x.map(v=>l.jsxs("tr",{children:[l.jsx("td",{children:l.jsxs("div",{className:"table-book-cell",children:[l.jsx("img",{src:v.cover,alt:"",className:"table-thumb"}),l.jsxs("div",{children:[l.jsx("div",{className:"font-semibold text-main",children:v.title}),l.jsxs("div",{className:"text-xs text-muted",children:["ID: ",v.id]})]})]})}),l.jsx("td",{children:v.author}),l.jsx("td",{className:"font-mono text-xs",children:v.isbn}),l.jsx("td",{children:l.jsx("span",{className:"badge badge-neutral",children:v.category})}),l.jsx("td",{children:v.location}),l.jsx("td",{children:l.jsxs("span",{className:`badge ${v.availableCopies>0?"badge-success":"badge-danger"}`,children:[v.availableCopies," / ",v.totalCopies," Copies"]})}),l.jsx("td",{style:{textAlign:"right"},children:l.jsxs("div",{className:"table-actions-group",children:[l.jsx("button",{className:"btn btn-secondary btn-sm",disabled:v.availableCopies===0,onClick:()=>a(v),children:"Issue"}),l.jsx("button",{className:"btn btn-outline btn-sm",onClick:()=>r(v),children:"Edit"}),l.jsx("button",{className:"btn btn-outline btn-sm text-danger",onClick:()=>i(v.id),children:"Delete"})]})})]},v.id))})]})})}),l.jsx("style",{children:`
        .toolbar-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .search-input-wrapper {
          flex: 1;
          min-width: 280px;
        }

        .filters-group {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .select-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .select-icon {
          position: absolute;
          left: 0.75rem;
          color: var(--text-muted);
          pointer-events: none;
        }

        .select-field {
          padding-left: 2.25rem;
          cursor: pointer;
        }

        .view-toggle-buttons {
          display: flex;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 2px;
        }

        .toggle-btn {
          padding: 0.4rem 0.6rem;
          background: none;
          border: none;
          color: var(--text-muted);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .toggle-btn.active {
          background-color: var(--bg-surface);
          color: var(--primary);
          box-shadow: var(--shadow-sm);
        }

        .empty-state {
          text-align: center;
          padding: 3rem 1.5rem;
        }

        .book-card {
          display: flex;
          flex-direction: column;
          padding: 0;
          overflow: hidden;
        }

        .book-cover-container {
          height: 180px;
          background-color: var(--bg-hover);
          position: relative;
          overflow: hidden;
        }

        .book-cover-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .book-card:hover .book-cover-img {
          transform: scale(1.05);
        }

        .cover-badge {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
        }

        .book-details {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .book-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }

        .book-rating {
          font-size: 0.75rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 2px;
          color: var(--text-main);
        }

        .fill-amber {
          fill: #F59E0B;
          color: #F59E0B;
        }

        .book-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-main);
          line-height: 1.3;
          margin-bottom: 0.25rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .book-author {
          font-size: 0.8125rem;
          color: var(--text-muted);
          margin-bottom: 0.75rem;
        }

        .book-location {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 1rem;
        }

        .book-stats-bar {
          display: flex;
          justify-content: space-between;
          background-color: var(--bg-app);
          padding: 0.5rem 0.75rem;
          border-radius: var(--radius-md);
          margin-bottom: 1rem;
          border: 1px solid var(--border-color);
        }

        .book-stats-bar .stat {
          display: flex;
          flex-direction: column;
        }

        .book-stats-bar .label {
          font-size: 0.65rem;
          color: var(--text-light);
          text-transform: uppercase;
        }

        .book-stats-bar .val {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .book-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: auto;
        }

        .flex-1 { flex: 1; }

        .table-book-cell {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .table-thumb {
          width: 36px;
          height: 48px;
          object-fit: cover;
          border-radius: var(--radius-sm);
        }

        .table-actions-group {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 0.5rem;
        }
      `})]})}function gm({categories:e=[],books:t=[],onAddCategory:n,onEditCategory:r,onDeleteCategory:i,onSelectCategory:a}){const s=o=>{switch(o){case"CS":return Wp;case"ENG":return qp;case"MATH":return Bp;case"PHYS":return Op;case"BUS":return Zc;case"MED":return om;case"LAW":return im;default:return ot}};return l.jsxs("div",{className:"categories-page fade-in",children:[l.jsxs("div",{className:"page-header-row",children:[l.jsxs("div",{children:[l.jsx("h1",{className:"h1",children:"Academic Categories"}),l.jsx("p",{className:"text-body",children:"Organize books by university departments and academic fields."})]}),l.jsxs("button",{className:"btn btn-primary",onClick:n,children:[l.jsx(ls,{size:18})," Add New Category"]})]}),l.jsx("div",{className:"grid-3 mb-6",children:e.map(o=>{const u=s(o.code),d=t.filter(c=>c.category===o.name).reduce((c,h)=>c+(h.totalCopies||0),0),m=t.filter(c=>c.category===o.name).reduce((c,h)=>c+(h.availableCopies||0),0);return l.jsxs("div",{className:"category-card mat-card mat-card-hover",children:[l.jsxs("div",{className:"cat-card-header",children:[l.jsx("div",{className:"cat-icon-badge",style:{backgroundColor:`${o.color}15`,color:o.color},children:l.jsx(u,{size:24})}),l.jsxs("div",{className:"cat-header-actions",children:[l.jsx("button",{className:"btn-icon btn-outline btn-sm",onClick:()=>r(o),children:l.jsx(rs,{size:14})}),l.jsx("button",{className:"btn-icon btn-outline btn-sm text-danger",onClick:()=>i(o.id),children:l.jsx(Rl,{size:14})})]})]}),l.jsxs("div",{className:"cat-card-body",children:[l.jsx("span",{className:"badge badge-neutral mb-1",children:o.code}),l.jsx("h3",{className:"cat-name",children:o.name}),l.jsx("p",{className:"text-xs text-muted mb-4",children:o.description||`Collection of academic references in ${o.name}.`}),l.jsxs("div",{className:"cat-stats-row",children:[l.jsxs("div",{className:"stat-item",children:[l.jsx("span",{className:"stat-label",children:"Total Titles"}),l.jsx("span",{className:"stat-val",children:t.filter(c=>c.category===o.name).length})]}),l.jsxs("div",{className:"stat-item",children:[l.jsx("span",{className:"stat-label",children:"Total Copies"}),l.jsx("span",{className:"stat-val",children:d})]}),l.jsxs("div",{className:"stat-item",children:[l.jsx("span",{className:"stat-label",children:"Available"}),l.jsx("span",{className:"stat-val text-emerald-600",children:m})]})]})]}),l.jsx("div",{className:"cat-card-footer",children:l.jsxs("button",{className:"browse-cat-btn",onClick:()=>a(o.name),children:[l.jsxs("span",{children:["Browse ",o.name," Books"]}),l.jsx(Ja,{size:16})]})})]},o.id)})}),l.jsx("style",{children:`
        .category-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.5rem;
          gap: 1rem;
        }

        .cat-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cat-icon-badge {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cat-header-actions {
          display: flex;
          gap: 0.35rem;
        }

        .cat-name {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-main);
          margin-top: 0.25rem;
        }

        .cat-stats-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.5rem;
          background-color: var(--bg-app);
          padding: 0.75rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
        }

        .stat-item {
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 0.65rem;
          color: var(--text-light);
          text-transform: uppercase;
        }

        .stat-val {
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .cat-card-footer {
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-color);
        }

        .browse-cat-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          background: none;
          border: none;
          color: var(--primary);
          font-family: inherit;
          font-size: 0.84rem;
          font-weight: 600;
          cursor: pointer;
          transition: gap var(--transition-fast);
        }

        .browse-cat-btn:hover {
          text-decoration: underline;
        }
      `})]})}function xm({records:e=[],onIssueNew:t,onReturnRecord:n,onRenewRecord:r,onPrintReceipt:i}){const[a,s]=L.useState(""),[o,u]=L.useState("All"),d=e.filter(c=>{const h=a.toLowerCase(),k=c.id.toLowerCase().includes(h)||c.bookTitle.toLowerCase().includes(h)||c.userName.toLowerCase().includes(h)||c.userEmail.toLowerCase().includes(h),x=o==="All"||c.status===o;return k&&x}),m=e.reduce((c,h)=>c+(h.fineAmount||0),0);return l.jsxs("div",{className:"borrow-records-page fade-in",children:[l.jsxs("div",{className:"page-header-row",children:[l.jsxs("div",{children:[l.jsx("h1",{className:"h1",children:"Borrow & Circulation Records"}),l.jsx("p",{className:"text-body",children:"Track issued books, return timelines, overdue notices, and fine balances."})]}),l.jsxs("button",{className:"btn btn-primary",onClick:t,children:[l.jsx(ls,{size:18})," Issue New Book"]})]}),l.jsxs("div",{className:"grid-3 mb-6",children:[l.jsxs("div",{className:"mat-card summary-card",children:[l.jsx("div",{className:"sum-icon text-amber-500",children:l.jsx(ts,{size:24})}),l.jsxs("div",{children:[l.jsx("div",{className:"text-xs text-muted font-semibold",children:"ACTIVE BORROWS"}),l.jsx("div",{className:"text-2xl font-bold",children:e.filter(c=>c.status==="Issued").length})]})]}),l.jsxs("div",{className:"mat-card summary-card",children:[l.jsx("div",{className:"sum-icon text-rose-500",children:l.jsx(Za,{size:24})}),l.jsxs("div",{children:[l.jsx("div",{className:"text-xs text-muted font-semibold",children:"OVERDUE BOOKS"}),l.jsx("div",{className:"text-2xl font-bold text-rose-600",children:e.filter(c=>c.status==="Overdue").length})]})]}),l.jsxs("div",{className:"mat-card summary-card",children:[l.jsx("div",{className:"sum-icon text-emerald-500",children:l.jsx(es,{size:24})}),l.jsxs("div",{children:[l.jsx("div",{className:"text-xs text-muted font-semibold",children:"ACCUMULATED FINES"}),l.jsxs("div",{className:"text-2xl font-bold text-emerald-600",children:["$",m.toFixed(2)]})]})]})]}),l.jsx("div",{className:"toolbar-card mat-card mb-6",children:l.jsxs("div",{className:"toolbar-row",children:[l.jsxs("div",{className:"input-with-icon search-input-wrapper",children:[l.jsx(yr,{size:18,className:"input-icon-left"}),l.jsx("input",{type:"text",className:"input-field",placeholder:"Search by student name, book title, record ID...",value:a,onChange:c=>s(c.target.value)})]}),l.jsx("div",{className:"status-pills",children:["All","Issued","Overdue","Returned"].map(c=>l.jsx("button",{className:`pill-btn ${o===c?"active":""}`,onClick:()=>u(c),children:c},c))})]})}),l.jsx("div",{className:"mat-card",children:l.jsx("div",{className:"table-container",children:l.jsxs("table",{className:"mat-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{children:"Record ID"}),l.jsx("th",{children:"Book Title"}),l.jsx("th",{children:"Borrower / Student"}),l.jsx("th",{children:"Issued On"}),l.jsx("th",{children:"Due Date"}),l.jsx("th",{children:"Status & Fine"}),l.jsx("th",{style:{textAlign:"right"},children:"Actions"})]})}),l.jsx("tbody",{children:d.length===0?l.jsx("tr",{children:l.jsx("td",{colSpan:"7",style:{textAlign:"center",padding:"3rem"},children:l.jsx("p",{className:"text-muted",children:"No circulation records match your criteria."})})}):d.map(c=>l.jsxs("tr",{children:[l.jsx("td",{className:"font-mono font-semibold",children:c.id}),l.jsxs("td",{children:[l.jsx("div",{className:"font-semibold text-main",children:c.bookTitle}),l.jsxs("div",{className:"text-xs text-muted",children:["ISBN: ",c.bookIsbn]})]}),l.jsxs("td",{children:[l.jsx("div",{className:"font-medium",children:c.userName}),l.jsx("div",{className:"text-xs text-muted",children:c.userEmail})]}),l.jsx("td",{children:c.issueDate}),l.jsx("td",{children:l.jsx("div",{className:c.status==="Overdue"?"text-rose-600 font-semibold":"",children:c.dueDate})}),l.jsx("td",{children:l.jsxs("div",{className:"flex flex-col",children:[l.jsx("span",{className:`badge ${c.status==="Overdue"?"badge-danger":c.status==="Issued"?"badge-warning":"badge-success"}`,children:c.status}),c.fineAmount>0&&l.jsxs("span",{className:"text-xs text-rose-600 font-bold mt-1",children:["Fine: $",c.fineAmount.toFixed(2)]})]})}),l.jsx("td",{style:{textAlign:"right"},children:l.jsxs("div",{className:"table-actions-group",children:[c.status!=="Returned"&&l.jsxs(l.Fragment,{children:[l.jsxs("button",{className:"btn btn-secondary btn-sm",onClick:()=>n(c),title:"Process book return",children:[l.jsx(is,{size:14})," Return"]}),l.jsxs("button",{className:"btn btn-outline btn-sm",onClick:()=>r(c),title:"Extend due date by 7 days",children:[l.jsx(Up,{size:14})," Renew"]})]}),l.jsx("button",{className:"btn btn-outline btn-icon btn-sm",onClick:()=>i(c),title:"Print receipt / receipt slip",children:l.jsx(lm,{size:14})})]})})]},c.id))})]})})}),l.jsx("style",{children:`
        .summary-card {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 1.25rem;
        }

        .sum-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          background-color: var(--bg-hover);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .status-pills {
          display: flex;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 2px;
        }

        .pill-btn {
          padding: 0.4rem 0.85rem;
          border: none;
          background: transparent;
          font-family: inherit;
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--text-muted);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .pill-btn.active {
          background-color: var(--bg-surface);
          color: var(--primary);
          box-shadow: var(--shadow-sm);
        }

        .font-mono {
          font-family: monospace;
        }
      `})]})}function ym({users:e=[],onAddUser:t,onEditUser:n,onDeleteUser:r,onViewHistory:i}){const[a,s]=L.useState(""),[o,u]=L.useState("All"),d=e.filter(m=>{const c=a.toLowerCase(),h=m.name.toLowerCase().includes(c)||m.email.toLowerCase().includes(c)||m.studentId&&m.studentId.toLowerCase().includes(c)||m.department.toLowerCase().includes(c),k=o==="All"||m.role===o;return h&&k});return l.jsxs("div",{className:"users-page fade-in",children:[l.jsxs("div",{className:"page-header-row",children:[l.jsxs("div",{children:[l.jsx("h1",{className:"h1",children:"Users & Members Directory"}),l.jsx("p",{className:"text-body",children:"Manage university students, faculty members, and library circulation staff."})]}),l.jsxs("button",{className:"btn btn-primary",onClick:t,children:[l.jsx(Jc,{size:18})," Register New Member"]})]}),l.jsx("div",{className:"toolbar-card mat-card mb-6",children:l.jsxs("div",{className:"toolbar-row",children:[l.jsxs("div",{className:"input-with-icon search-input-wrapper",children:[l.jsx(yr,{size:18,className:"input-icon-left"}),l.jsx("input",{type:"text",className:"input-field",placeholder:"Search by name, student ID, email, department...",value:a,onChange:m=>s(m.target.value)})]}),l.jsx("div",{className:"role-pills",children:["All","Student","Faculty","Librarian","Admin"].map(m=>l.jsx("button",{className:`pill-btn ${o===m?"active":""}`,onClick:()=>u(m),children:m},m))})]})}),l.jsx("div",{className:"grid-3 mb-6",children:d.map(m=>l.jsxs("div",{className:"user-card mat-card mat-card-hover",children:[l.jsxs("div",{className:"user-card-top",children:[l.jsxs("div",{className:"user-avatar-container",children:[l.jsx("img",{src:m.avatar,alt:m.name,className:"user-avatar-lg"}),l.jsx("span",{className:`status-dot ${m.status==="Active"?"active":"overdue"}`})]}),l.jsxs("div",{className:"user-actions",children:[l.jsx("button",{className:"btn-icon btn-outline btn-sm",onClick:()=>n(m),title:"Edit Member",children:l.jsx(rs,{size:14})}),l.jsx("button",{className:"btn-icon btn-outline btn-sm text-danger",onClick:()=>r(m.id),title:"Delete Member",children:l.jsx(Rl,{size:14})})]})]}),l.jsxs("div",{className:"user-info-body",children:[l.jsxs("div",{className:"user-role-line",children:[l.jsxs("span",{className:`badge ${m.role==="Admin"?"badge-primary":m.role==="Librarian"?"badge-info":"badge-neutral"}`,children:[m.role==="Admin"&&l.jsx(as,{size:12}),m.role==="Student"&&l.jsx(Gp,{size:12}),m.role]}),m.studentId&&l.jsx("span",{className:"font-mono text-xs text-muted",children:m.studentId})]}),l.jsx("h3",{className:"user-card-name",children:m.name}),l.jsx("p",{className:"user-dept",children:m.department}),l.jsxs("div",{className:"contact-details",children:[l.jsxs("div",{className:"contact-line",children:[l.jsx(ns,{size:14})," ",l.jsx("span",{children:m.email})]}),l.jsxs("div",{className:"contact-line",children:[l.jsx(Yc,{size:14})," ",l.jsx("span",{children:m.phone})]})]}),l.jsxs("div",{className:"borrow-allowance-bar",children:[l.jsxs("div",{className:"allowance-label",children:[l.jsx("span",{children:"Borrowed Books"}),l.jsxs("span",{className:"font-bold",children:[m.borrowedCount," / ",m.maxLimit||5]})]}),l.jsx("div",{className:"progress-bar-container",children:l.jsx("div",{className:"progress-bar-fill color-primary",style:{width:`${Math.min(100,(m.borrowedCount||0)/(m.maxLimit||5)*100)}%`}})})]})]}),l.jsx("div",{className:"user-card-footer",children:l.jsxs("button",{className:"btn btn-outline btn-sm w-full",onClick:()=>i(m),children:[l.jsx(ot,{size:14})," Borrowing History"]})})]},m.id))}),l.jsx("style",{children:`
        .role-pills {
          display: flex;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 2px;
        }

        .user-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.5rem;
          gap: 1rem;
        }

        .user-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .user-avatar-container {
          position: relative;
        }

        .user-avatar-lg {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--primary-light);
        }

        .user-avatar-container .status-dot {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 12px;
          height: 12px;
          border: 2px solid var(--bg-surface);
        }

        .user-actions {
          display: flex;
          gap: 0.35rem;
        }

        .user-role-line {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }

        .user-card-name {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .user-dept {
          font-size: 0.8125rem;
          color: var(--text-muted);
          margin-bottom: 0.875rem;
        }

        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          margin-bottom: 1rem;
        }

        .contact-line {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.78rem;
          color: var(--text-muted);
        }

        .borrow-allowance-bar {
          background-color: var(--bg-app);
          padding: 0.625rem 0.875rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
        }

        .allowance-label {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 0.35rem;
        }

        .user-card-footer {
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-color);
        }
      `})]})}function km({user:e,onUpdateUser:t,onShowToast:n}){const[r,i]=L.useState("personal"),[a,s]=L.useState({name:(e==null?void 0:e.name)||"Dr. Alexander Vance",email:(e==null?void 0:e.email)||"a.vance@university.edu",phone:(e==null?void 0:e.phone)||"+1 (555) 019-2831",department:(e==null?void 0:e.department)||"Library Administration",bio:"Chief Library Systems Administrator managing circulation policy, digital archives, and catalog integration."}),[o,u]=L.useState({current:"",newPass:"",confirm:""}),d=c=>{c.preventDefault(),t({...e,...a}),n("Profile information updated successfully!","success")},m=c=>{if(c.preventDefault(),o.newPass!==o.confirm){n("New passwords do not match!","danger");return}n("Password updated securely!","success"),u({current:"",newPass:"",confirm:""})};return l.jsxs("div",{className:"profile-page fade-in",children:[l.jsxs("div",{className:"profile-banner-card mat-card mb-6",children:[l.jsx("div",{className:"cover-bg"}),l.jsxs("div",{className:"profile-header-content",children:[l.jsxs("div",{className:"profile-avatar-box",children:[l.jsx("img",{src:e==null?void 0:e.avatar,alt:e==null?void 0:e.name,className:"profile-avatar-img"}),l.jsx("button",{className:"avatar-edit-btn",title:"Change Avatar",children:l.jsx($p,{size:14})})]}),l.jsxs("div",{className:"profile-info",children:[l.jsxs("div",{className:"name-role-row",children:[l.jsx("h2",{children:e==null?void 0:e.name}),l.jsx("span",{className:"badge badge-primary",children:e==null?void 0:e.role})]}),l.jsxs("p",{className:"text-body text-xs",children:[e==null?void 0:e.department," • University Library System"]}),l.jsxs("div",{className:"contact-pills",children:[l.jsxs("span",{children:[l.jsx(ns,{size:12})," ",e==null?void 0:e.email]}),l.jsxs("span",{children:[l.jsx(Yc,{size:12})," ",e==null?void 0:e.phone]})]})]}),l.jsxs("div",{className:"profile-stats-row",children:[l.jsxs("div",{className:"p-stat",children:[l.jsx("div",{className:"p-stat-icon",children:l.jsx(ot,{size:18})}),l.jsxs("div",{children:[l.jsx("div",{className:"text-lg font-bold",children:"148"}),l.jsx("div",{className:"text-xs text-muted",children:"Books Read"})]})]}),l.jsxs("div",{className:"p-stat",children:[l.jsx("div",{className:"p-stat-icon warning",children:l.jsx(ts,{size:18})}),l.jsxs("div",{children:[l.jsx("div",{className:"text-lg font-bold",children:(e==null?void 0:e.borrowedCount)||0}),l.jsx("div",{className:"text-xs text-muted",children:"Active Borrows"})]})]}),l.jsxs("div",{className:"p-stat",children:[l.jsx("div",{className:"p-stat-icon success",children:l.jsx(es,{size:18})}),l.jsxs("div",{children:[l.jsx("div",{className:"text-lg font-bold",children:"99.2%"}),l.jsx("div",{className:"text-xs text-muted",children:"On-Time Return"})]})]})]})]})]}),l.jsxs("div",{className:"profile-tabs-card mat-card",children:[l.jsxs("div",{className:"tabs-header",children:[l.jsxs("button",{className:`tab-btn ${r==="personal"?"active":""}`,onClick:()=>i("personal"),children:[l.jsx(ss,{size:16})," Personal Info"]}),l.jsxs("button",{className:`tab-btn ${r==="security"?"active":""}`,onClick:()=>i("security"),children:[l.jsx(qc,{size:16})," Security & Password"]}),l.jsxs("button",{className:`tab-btn ${r==="activity"?"active":""}`,onClick:()=>i("activity"),children:[l.jsx(Xp,{size:16})," System Activity Log"]})]}),l.jsxs("div",{className:"tab-content",children:[r==="personal"&&l.jsxs("form",{onSubmit:d,className:"personal-form",children:[l.jsxs("div",{className:"grid-2",children:[l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Full Name"}),l.jsx("input",{type:"text",className:"input-field",value:a.name,onChange:c=>s({...a,name:c.target.value})})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Email Address"}),l.jsx("input",{type:"email",className:"input-field",value:a.email,onChange:c=>s({...a,email:c.target.value})})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Phone Number"}),l.jsx("input",{type:"text",className:"input-field",value:a.phone,onChange:c=>s({...a,phone:c.target.value})})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Department / Unit"}),l.jsx("input",{type:"text",className:"input-field",value:a.department,onChange:c=>s({...a,department:c.target.value})})]})]}),l.jsxs("div",{className:"input-group mt-4",children:[l.jsx("label",{className:"input-label",children:"Biography / Description"}),l.jsx("textarea",{className:"input-field",rows:"4",value:a.bio,onChange:c=>s({...a,bio:c.target.value})})]}),l.jsx("div",{className:"flex-end mt-4",children:l.jsxs("button",{type:"submit",className:"btn btn-primary",children:[l.jsx(Gc,{size:16})," Save Profile Changes"]})})]}),r==="security"&&l.jsxs("form",{onSubmit:m,className:"security-form",children:[l.jsxs("div",{className:"input-group max-w-md mb-4",children:[l.jsx("label",{className:"input-label",children:"Current Password"}),l.jsx("input",{type:"password",className:"input-field",required:!0,placeholder:"••••••••",value:o.current,onChange:c=>u({...o,current:c.target.value})})]}),l.jsxs("div",{className:"input-group max-w-md mb-4",children:[l.jsx("label",{className:"input-label",children:"New Password"}),l.jsx("input",{type:"password",className:"input-field",required:!0,placeholder:"••••••••",value:o.newPass,onChange:c=>u({...o,newPass:c.target.value})})]}),l.jsxs("div",{className:"input-group max-w-md mb-4",children:[l.jsx("label",{className:"input-label",children:"Confirm New Password"}),l.jsx("input",{type:"password",className:"input-field",required:!0,placeholder:"••••••••",value:o.confirm,onChange:c=>u({...o,confirm:c.target.value})})]}),l.jsx("div",{className:"mt-6",children:l.jsxs("button",{type:"submit",className:"btn btn-primary",children:[l.jsx(as,{size:16})," Update Password"]})})]}),r==="activity"&&l.jsxs("div",{className:"activity-log-list",children:[l.jsxs("div",{className:"activity-item",children:[l.jsx("div",{className:"activity-dot"}),l.jsxs("div",{children:[l.jsx("div",{className:"font-semibold text-sm",children:"Issued Book 'Clean Code' to Marcus Chen"}),l.jsx("div",{className:"text-xs text-muted",children:"Today at 10:42 AM • IP: 192.168.1.45"})]})]}),l.jsxs("div",{className:"activity-item",children:[l.jsx("div",{className:"activity-dot"}),l.jsxs("div",{children:[l.jsx("div",{className:"font-semibold text-sm",children:"Updated System Fine Rules in Settings"}),l.jsx("div",{className:"text-xs text-muted",children:"Yesterday at 3:15 PM"})]})]}),l.jsxs("div",{className:"activity-item",children:[l.jsx("div",{className:"activity-dot"}),l.jsxs("div",{children:[l.jsx("div",{className:"font-semibold text-sm",children:"Registered New Student Sophia Rodriguez"}),l.jsx("div",{className:"text-xs text-muted",children:"July 18, 2026"})]})]})]})]})]}),l.jsx("style",{children:`
        .profile-banner-card {
          padding: 0;
          overflow: hidden;
        }

        .cover-bg {
          height: 120px;
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
        }

        .profile-header-content {
          padding: 0 2rem 1.5rem 2rem;
          display: flex;
          align-items: flex-end;
          gap: 1.5rem;
          margin-top: -40px;
          flex-wrap: wrap;
        }

        .profile-avatar-box {
          position: relative;
        }

        .profile-avatar-img {
          width: 96px;
          height: 96px;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid var(--bg-surface);
          box-shadow: var(--shadow-md);
        }

        .avatar-edit-btn {
          position: absolute;
          bottom: 4px;
          right: 4px;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background-color: var(--primary);
          color: white;
          border: 2px solid var(--bg-surface);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .profile-info {
          flex: 1;
        }

        .name-role-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .contact-pills {
          display: flex;
          gap: 1rem;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 0.35rem;
        }

        .contact-pills span {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .profile-stats-row {
          display: flex;
          gap: 1.25rem;
        }

        .p-stat {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background-color: var(--bg-app);
          padding: 0.625rem 1rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
        }

        .p-stat-icon {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          background-color: var(--primary-light);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .p-stat-icon.warning { background-color: var(--warning-light); color: var(--warning-text); }
        .p-stat-icon.success { background-color: var(--success-light); color: var(--success-text); }

        .tabs-header {
          display: flex;
          border-bottom: 1px solid var(--border-color);
          padding: 0 1.5rem;
        }

        .tab-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem 1.25rem;
          background: none;
          border: none;
          border-bottom: 2px solid transparent;
          font-family: inherit;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-muted);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .tab-btn:hover {
          color: var(--primary);
        }

        .tab-btn.active {
          color: var(--primary);
          border-bottom-color: var(--primary);
        }

        .tab-content {
          padding: 1.5rem;
        }

        .mt-4 { margin-top: 1rem; }
        .mt-6 { margin-top: 1.5rem; }
        .max-w-md { max-width: 400px; }
        .flex-end { display: flex; justify-content: flex-end; }

        .activity-log-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .activity-item {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .activity-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: var(--primary);
          margin-top: 4px;
        }
      `})]})}function wm({settings:e,onSaveSettings:t,onResetData:n,theme:r,setTheme:i,onShowToast:a}){const[s,o]=L.useState({...e}),u=c=>{const{name:h,value:k,type:x,checked:v}=c.target;o(I=>({...I,[h]:x==="checkbox"?v:k}))},d=c=>{c.preventDefault(),t(s),a("System settings saved successfully!","success")},m=()=>{const c="data:text/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(localStorage)),h=document.createElement("a");h.setAttribute("href",c),h.setAttribute("download",`auralib_backup_${new Date().toISOString().slice(0,10)}.json`),document.body.appendChild(h),h.click(),h.remove(),a("Library data exported as JSON!","info")};return l.jsxs("div",{className:"settings-page fade-in",children:[l.jsxs("div",{className:"page-header-row",children:[l.jsxs("div",{children:[l.jsx("h1",{className:"h1",children:"Library Configuration & Settings"}),l.jsx("p",{className:"text-body",children:"Control borrowing limits, fine calculation rates, notification policies, and system themes."})]}),l.jsxs("button",{type:"button",onClick:d,className:"btn btn-primary",children:[l.jsx(Gc,{size:18})," Save Settings"]})]}),l.jsxs("form",{onSubmit:d,className:"settings-grid grid-2 mb-6",children:[l.jsxs("div",{className:"mat-card",children:[l.jsx("div",{className:"card-header border-b",children:l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx(am,{size:20,className:"text-primary"}),l.jsx("h3",{children:"Circulation Policies"})]})}),l.jsxs("div",{className:"settings-form-body",children:[l.jsxs("div",{className:"input-group mb-4",children:[l.jsx("label",{className:"input-label",children:"University Library Name"}),l.jsx("input",{type:"text",name:"libraryName",className:"input-field",value:s.libraryName||"",onChange:u})]}),l.jsxs("div",{className:"input-group mb-4",children:[l.jsx("label",{className:"input-label",children:"Max Borrow Duration (Days)"}),l.jsx("input",{type:"number",name:"maxBorrowDays",className:"input-field",value:s.maxBorrowDays||14,onChange:u})]}),l.jsxs("div",{className:"input-group mb-4",children:[l.jsx("label",{className:"input-label",children:"Max Books per Student Limit"}),l.jsx("input",{type:"number",name:"maxBooksPerStudent",className:"input-field",value:s.maxBooksPerStudent||5,onChange:u})]}),l.jsxs("div",{className:"input-group mb-4",children:[l.jsx("label",{className:"input-label",children:"Overdue Fine Rate ($ per day)"}),l.jsx("input",{type:"number",step:"0.25",name:"dailyFineRate",className:"input-field",value:s.dailyFineRate||1,onChange:u})]})]})]}),l.jsxs("div",{className:"mat-card",children:[l.jsx("div",{className:"card-header border-b",children:l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx(Uc,{size:20,className:"text-primary"}),l.jsx("h3",{children:"Notifications & Preferences"})]})}),l.jsxs("div",{className:"settings-form-body",children:[l.jsxs("div",{className:"toggle-row mb-4",children:[l.jsxs("div",{children:[l.jsx("div",{className:"font-semibold text-sm",children:"Automated Overdue Email Alerts"}),l.jsx("div",{className:"text-xs text-muted",children:"Notify students 2 days prior to due date"})]}),l.jsxs("label",{className:"switch",children:[l.jsx("input",{type:"checkbox",name:"emailNotifications",checked:s.emailNotifications,onChange:u}),l.jsx("span",{className:"slider round"})]})]}),l.jsxs("div",{className:"toggle-row mb-4",children:[l.jsxs("div",{children:[l.jsx("div",{className:"font-semibold text-sm",children:"Overdue Fine Reminders"}),l.jsx("div",{className:"text-xs text-muted",children:"Send daily fine reminders for past-due books"})]}),l.jsxs("label",{className:"switch",children:[l.jsx("input",{type:"checkbox",name:"overdueReminders",checked:s.overdueReminders,onChange:u}),l.jsx("span",{className:"slider round"})]})]}),l.jsx("div",{className:"divider my-4"}),l.jsxs("div",{className:"theme-switcher-box",children:[l.jsx("div",{className:"font-semibold text-sm mb-2",children:"Appearance & Theme"}),l.jsxs("div",{className:"theme-options",children:[l.jsxs("button",{type:"button",className:`theme-btn ${r==="light"?"active":""}`,onClick:()=>i("light"),children:[l.jsx(um,{size:18})," Light Mode"]}),l.jsxs("button",{type:"button",className:`theme-btn ${r==="dark"?"active":""}`,onClick:()=>i("dark"),children:[l.jsx(nm,{size:18})," Dark Mode"]})]})]})]})]})]}),l.jsxs("div",{className:"mat-card",children:[l.jsx("div",{className:"card-header border-b",children:l.jsx("h3",{children:"Data Management & System Maintenance"})}),l.jsxs("div",{className:"data-management-row",children:[l.jsxs("div",{children:[l.jsx("div",{className:"font-semibold text-main",children:"Export Backup JSON"}),l.jsx("div",{className:"text-xs text-muted",children:"Download a complete snapshot of all books, students, and borrow logs."})]}),l.jsxs("button",{type:"button",className:"btn btn-outline",onClick:m,children:[l.jsx(Kp,{size:16})," Backup JSON"]})]}),l.jsxs("div",{className:"data-management-row danger-zone",children:[l.jsxs("div",{children:[l.jsx("div",{className:"font-semibold text-danger",children:"Reset to Default Demo Data"}),l.jsx("div",{className:"text-xs text-muted",children:"Restore initial sample catalog books, categories, and users."})]}),l.jsxs("button",{type:"button",className:"btn btn-danger",onClick:n,children:[l.jsx(is,{size:16})," Reset Demo Data"]})]})]}),l.jsx("style",{children:`
        .settings-form-body {
          padding-top: 0.5rem;
        }

        .toggle-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 0;
        }

        .switch {
          position: relative;
          display: inline-block;
          width: 44px;
          height: 24px;
        }

        .switch input { opacity: 0; width: 0; height: 0; }

        .slider {
          position: absolute;
          cursor: pointer;
          inset: 0;
          background-color: var(--border-color);
          transition: .3s;
          border-radius: 24px;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 18px;
          width: 18px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: .3s;
          border-radius: 50%;
        }

        input:checked + .slider {
          background-color: var(--primary);
        }

        input:checked + .slider:before {
          transform: translateX(20px);
        }

        .divider {
          height: 1px;
          background-color: var(--border-color);
        }

        .theme-options {
          display: flex;
          gap: 0.75rem;
        }

        .theme-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          font-family: inherit;
          font-size: 0.84rem;
          font-weight: 600;
          color: var(--text-main);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .theme-btn.active {
          background-color: var(--primary-light);
          border-color: var(--primary);
          color: var(--primary);
        }

        .data-management-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 0;
          border-bottom: 1px solid var(--border-color);
        }

        .data-management-row:last-child {
          border-bottom: none;
        }

        .danger-zone {
          padding-top: 1.25rem;
        }
      `})]})}function Eo({onNavigate:e}){return l.jsxs("div",{className:"not-found-page fade-in",children:[l.jsxs("div",{className:"not-found-card mat-card text-center",children:[l.jsxs("div",{className:"graphic-404",children:[l.jsx("div",{className:"icon-circle",children:l.jsx(ot,{size:48,className:"text-primary"})}),l.jsx("span",{className:"code-text",children:"404"})]}),l.jsx("h1",{className:"h1 mb-2",children:"Page Not Found"}),l.jsx("p",{className:"text-body max-w-md mx-auto mb-6",children:"The requested library resource or page path could not be found. It may have been relocated or deleted from the catalog."}),l.jsxs("button",{className:"btn btn-primary btn-lg mb-8",onClick:()=>e("dashboard"),children:[l.jsx(Rp,{size:18})," Back to Dashboard"]}),l.jsxs("div",{className:"quick-links-section",children:[l.jsx("div",{className:"text-xs text-muted font-semibold uppercase tracking-wider mb-3",children:"Quick Navigation Links"}),l.jsxs("div",{className:"quick-links-grid",children:[l.jsxs("button",{className:"link-tile",onClick:()=>e("dashboard"),children:[l.jsx(Wc,{size:18})," Dashboard"]}),l.jsxs("button",{className:"link-tile",onClick:()=>e("books"),children:[l.jsx(ot,{size:18})," Books Catalog"]}),l.jsxs("button",{className:"link-tile",onClick:()=>e("categories"),children:[l.jsx(Vc,{size:18})," Categories"]}),l.jsxs("button",{className:"link-tile",onClick:()=>e("borrow"),children:[l.jsx(Ut,{size:18})," Borrow Records"]}),l.jsxs("button",{className:"link-tile",onClick:()=>e("users"),children:[l.jsx(Al,{size:18})," Directory"]})]})]})]}),l.jsx("style",{children:`
        .not-found-page {
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1rem;
        }

        .not-found-card {
          width: 100%;
          max-width: 580px;
          padding: 3rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .graphic-404 {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }

        .icon-circle {
          width: 96px;
          height: 96px;
          border-radius: 50%;
          background-color: var(--primary-light);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 30px rgba(25, 118, 210, 0.2);
        }

        .code-text {
          font-size: 5rem;
          font-weight: 900;
          color: var(--border-color);
          position: absolute;
          z-index: 0;
          opacity: 0.4;
          letter-spacing: -0.05em;
          user-select: none;
        }

        .max-w-md { max-width: 440px; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-8 { margin-bottom: 2rem; }
        .mb-3 { margin-bottom: 0.75rem; }

        .quick-links-section {
          width: 100%;
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
        }

        .quick-links-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.5rem;
        }

        .link-tile {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.625rem;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          font-family: inherit;
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--text-main);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .link-tile:hover {
          background-color: var(--primary-light);
          border-color: var(--primary);
          color: var(--primary);
        }

        @media (max-width: 640px) {
          .quick-links-grid {
            grid-template-columns: 1fr;
          }
        }
      `})]})}function jm(){const[e,t]=L.useState("dashboard"),[n,r]=L.useState(!1),[i,a]=L.useState(!1),[s,o]=L.useState(()=>It("current_user",vt[0])),[u,d]=L.useState(()=>It("books",wo)),[m,c]=L.useState(()=>It("categories",jo)),[h,k]=L.useState(()=>It("users",vt)),[x,v]=L.useState(()=>It("records",No)),[I,p]=L.useState(()=>It("notifications",bo)),[f,g]=L.useState(()=>It("settings",So)),[w,b]=L.useState(()=>(f==null?void 0:f.theme)||"light"),[z,C]=L.useState([]),[M,T]=L.useState(null),[R,ie]=L.useState(null),[K,pe]=L.useState({title:"",author:"",isbn:"",category:"Computer Science",totalCopies:5,location:"Floor 2, Shelf A",cover:"",description:""}),[Oe,Yt]=L.useState({name:"",code:"",description:""}),[me,Le]=L.useState({name:"",studentId:"",email:"",role:"Student",department:"Computer Science",phone:""}),[N,D]=L.useState({userId:"",bookId:"",dueDate:""});L.useEffect(()=>{dt("books",u)},[u]),L.useEffect(()=>{dt("categories",m)},[m]),L.useEffect(()=>{dt("users",h)},[h]),L.useEffect(()=>{dt("records",x)},[x]),L.useEffect(()=>{dt("notifications",I)},[I]),L.useEffect(()=>{dt("settings",f)},[f]),L.useEffect(()=>{dt("current_user",s)},[s]),L.useEffect(()=>{document.documentElement.setAttribute("data-theme",w)},[w]);const P=(y,_="info")=>{const J=Date.now();C(Pe=>[...Pe,{id:J,message:y,type:_}]),setTimeout(()=>{C(Pe=>Pe.filter(ne=>ne.id!==J))},3500)},V=y=>{C(_=>_.filter(J=>J.id!==y))},X=y=>{o(y),t("dashboard"),P(`Welcome back, ${y.name}!`,"success")},_t=()=>{o(null),dt("current_user",null),t("login"),P("Signed out of library portal.","info")},Qe=(y,_)=>{var J,Pe,ne;if(y==="issue")D({userId:((J=h.find(Zt=>Zt.role==="Student"))==null?void 0:J.id)||"",bookId:((Pe=u.find(Zt=>Zt.availableCopies>0))==null?void 0:Pe.id)||"",dueDate:new Date(Date.now()+(f.maxBorrowDays||14)*864e5).toISOString().slice(0,10)}),T("issueBook");else if(y==="addBook")pe({title:"",author:"",isbn:"",category:((ne=m[0])==null?void 0:ne.name)||"Computer Science",totalCopies:5,location:"Floor 2, Shelf A-01",cover:"",description:""}),T("addBook");else if(y==="addUser")Le({name:"",studentId:`STU-2026-${Math.floor(1e3+Math.random()*9e3)}`,email:"",role:"Student",department:"Computer Science",phone:"+1 (555) 019-8877"}),T("addUser");else if(y==="returnBook"||y==="returnRecord"){const Zt=_||x.find(nd=>nd.status!=="Returned");Zt?qe(Zt):P("No active borrow records to return.","warning")}},Gt=y=>{y.preventDefault();const _=u.find(ne=>ne.id===N.bookId),J=h.find(ne=>ne.id===N.userId);if(!_||_.availableCopies<=0){P("Selected book is not available for circulation!","danger");return}if(!J){P("Please select a valid member!","danger");return}const Pe={id:`REC-${Math.floor(8e3+Math.random()*1e3)}`,bookId:_.id,bookTitle:_.title,bookIsbn:_.isbn,userId:J.id,userName:J.name,userEmail:J.email,issueDate:new Date().toISOString().slice(0,10),dueDate:N.dueDate,returnDate:null,status:"Issued",fineAmount:0,issuedBy:(s==null?void 0:s.name)||"Admin"};d(u.map(ne=>ne.id===_.id?{...ne,availableCopies:ne.availableCopies-1}:ne)),k(h.map(ne=>ne.id===J.id?{...ne,borrowedCount:(ne.borrowedCount||0)+1}:ne)),v([Pe,...x]),T(null),P(`Successfully issued '${_.title}' to ${J.name}!`,"success")},qe=y=>{v(x.map(_=>_.id===y.id?{..._,status:"Returned",returnDate:new Date().toISOString().slice(0,10)}:_)),d(u.map(_=>_.id===y.bookId?{..._,availableCopies:Math.min(_.totalCopies,_.availableCopies+1)}:_)),k(h.map(_=>_.id===y.userId?{..._,borrowedCount:Math.max(0,(_.borrowedCount||1)-1)}:_)),P(`Book return processed for record #${y.id}`,"success")},Xt=y=>{const _=new Date(y.dueDate);_.setDate(_.getDate()+7);const J=_.toISOString().slice(0,10);v(x.map(Pe=>Pe.id===y.id?{...Pe,dueDate:J,status:"Issued"}:Pe)),P(`Extended due date for #${y.id} to ${J}`,"info")},os=y=>{y.preventDefault();const _={id:`B-${Math.floor(1e3+Math.random()*9e3)}`,...K,totalCopies:parseInt(K.totalCopies)||1,availableCopies:parseInt(K.totalCopies)||1,rating:4.8,cover:K.cover||"https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80"};d([_,...u]),T(null),P(`Added '${_.title}' to catalog!`,"success")},us=y=>{y.preventDefault();const _={id:`CAT-${m.length+1}`,name:Oe.name,code:Oe.code||Oe.name.slice(0,3).toUpperCase(),description:Oe.description,color:"#1976D2"};c([...m,_]),T(null),P(`Category '${_.name}' created!`,"success")},cs=y=>{y.preventDefault();const _={id:`U-${Math.floor(200+Math.random()*800)}`,...me,status:"Active",borrowedCount:0,maxLimit:5,avatar:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"};k([...h,_]),T(null),P(`Registered member ${_.name}!`,"success")},ed=()=>{window.confirm("Are you sure you want to reset all library catalog data to factory defaults?")&&(_p(),d(wo),c(jo),k(vt),v(No),p(bo),g(So),P("Restored demo database to defaults.","info"))};if(!s||e==="login")return l.jsx(mm,{onLoginSuccess:X});const td=x.filter(y=>y.status==="Overdue").length;return l.jsxs("div",{className:"app-container",children:[l.jsx(cm,{activePage:e,setActivePage:t,sidebarOpen:n,setSidebarOpen:r,overdueCount:td,onLogout:_t}),l.jsxs("div",{className:"main-wrapper",children:[l.jsx(dm,{user:s,notifications:I,setNotifications:p,setSidebarOpen:r,onOpenSearch:()=>a(!0),setActivePage:t,onLogout:_t}),l.jsxs("main",{className:"page-content",children:[e==="dashboard"&&l.jsx(hm,{books:u,users:h,records:x,onQuickAction:Qe,onNavigate:t}),e==="books"&&l.jsx(vm,{books:u,categories:m,onAddBook:()=>{var y;pe({title:"",author:"",isbn:"",category:((y=m[0])==null?void 0:y.name)||"Computer Science",totalCopies:5,location:"Floor 2, Shelf A-01",cover:"",description:""}),T("addBook")},onEditBook:y=>{pe(y),ie(y),T("editBook")},onDeleteBook:y=>{d(u.filter(_=>_.id!==y)),P("Book removed from catalog.","warning")},onIssueBook:y=>{var _;D({userId:((_=h.find(J=>J.role==="Student"))==null?void 0:_.id)||"",bookId:y.id,dueDate:new Date(Date.now()+(f.maxBorrowDays||14)*864e5).toISOString().slice(0,10)}),T("issueBook")}}),e==="categories"&&l.jsx(gm,{categories:m,books:u,onAddCategory:()=>{Yt({name:"",code:"",description:""}),T("addCategory")},onEditCategory:y=>{Yt(y),ie(y),T("editCategory")},onDeleteCategory:y=>{c(m.filter(_=>_.id!==y)),P("Category removed.","warning")},onSelectCategory:y=>{t("books")}}),e==="borrow"&&l.jsx(xm,{records:x,onIssueNew:()=>Qe("issue"),onReturnRecord:qe,onRenewRecord:Xt,onPrintReceipt:y=>{ie(y),T("receipt")}}),e==="users"&&l.jsx(ym,{users:h,onAddUser:()=>{Le({name:"",studentId:`STU-2026-${Math.floor(1e3+Math.random()*9e3)}`,email:"",role:"Student",department:"Computer Science",phone:"+1 (555) 019-8877"}),T("addUser")},onEditUser:y=>{Le(y),ie(y),T("editUser")},onDeleteUser:y=>{k(h.filter(_=>_.id!==y)),P("User account removed.","warning")},onViewHistory:y=>{ie(y),T("userHistory")}}),e==="profile"&&l.jsx(km,{user:s,onUpdateUser:o,onShowToast:P}),e==="settings"&&l.jsx(wm,{settings:f,onSaveSettings:g,onResetData:ed,theme:w,setTheme:b,onShowToast:P}),e==="404"&&l.jsx(Eo,{onNavigate:t}),!["dashboard","books","categories","borrow","users","profile","settings","404"].includes(e)&&l.jsx(Eo,{onNavigate:t})]})]}),l.jsx(fm,{isOpen:i,onClose:()=>a(!1),books:u,users:h,records:x,onSelectResult:y=>{t(y),a(!1)}}),l.jsx(pm,{toasts:z,onRemoveToast:V}),l.jsx(An,{isOpen:M==="issueBook",onClose:()=>T(null),title:"Issue Book to Student",footer:l.jsxs(l.Fragment,{children:[l.jsx("button",{className:"btn btn-outline",onClick:()=>T(null),children:"Cancel"}),l.jsx("button",{className:"btn btn-primary",onClick:Gt,children:"Issue Book"})]}),children:l.jsxs("form",{onSubmit:Gt,className:"flex flex-col gap-4",children:[l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Select Book"}),l.jsx("select",{className:"input-field",value:N.bookId,onChange:y=>D({...N,bookId:y.target.value}),children:u.filter(y=>y.availableCopies>0).map(y=>l.jsxs("option",{value:y.id,children:[y.title," (",y.availableCopies," available)"]},y.id))})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Select Student / Member"}),l.jsx("select",{className:"input-field",value:N.userId,onChange:y=>D({...N,userId:y.target.value}),children:h.map(y=>l.jsxs("option",{value:y.id,children:[y.name," (",y.role," - ",y.department,")"]},y.id))})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Due Return Date"}),l.jsx("input",{type:"date",className:"input-field",value:N.dueDate,onChange:y=>D({...N,dueDate:y.target.value})})]})]})}),l.jsx(An,{isOpen:M==="addBook",onClose:()=>T(null),title:"Catalog New Book Title",footer:l.jsxs(l.Fragment,{children:[l.jsx("button",{className:"btn btn-outline",onClick:()=>T(null),children:"Cancel"}),l.jsx("button",{className:"btn btn-primary",onClick:os,children:"Save Book"})]}),children:l.jsxs("form",{onSubmit:os,className:"flex flex-col gap-3",children:[l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Book Title"}),l.jsx("input",{type:"text",required:!0,className:"input-field",value:K.title,onChange:y=>pe({...K,title:y.target.value})})]}),l.jsxs("div",{className:"grid-2",children:[l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Author(s)"}),l.jsx("input",{type:"text",required:!0,className:"input-field",value:K.author,onChange:y=>pe({...K,author:y.target.value})})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"ISBN Code"}),l.jsx("input",{type:"text",required:!0,className:"input-field",value:K.isbn,onChange:y=>pe({...K,isbn:y.target.value})})]})]}),l.jsxs("div",{className:"grid-2",children:[l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Academic Category"}),l.jsx("select",{className:"input-field",value:K.category,onChange:y=>pe({...K,category:y.target.value}),children:m.map(y=>l.jsx("option",{value:y.name,children:y.name},y.id))})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Total Inventory Copies"}),l.jsx("input",{type:"number",min:"1",className:"input-field",value:K.totalCopies,onChange:y=>pe({...K,totalCopies:y.target.value})})]})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Shelf Location Tag"}),l.jsx("input",{type:"text",className:"input-field",placeholder:"Floor 2, Shelf B-12",value:K.location,onChange:y=>pe({...K,location:y.target.value})})]})]})}),l.jsx(An,{isOpen:M==="addCategory",onClose:()=>T(null),title:"Add New Category",footer:l.jsxs(l.Fragment,{children:[l.jsx("button",{className:"btn btn-outline",onClick:()=>T(null),children:"Cancel"}),l.jsx("button",{className:"btn btn-primary",onClick:us,children:"Create Category"})]}),children:l.jsxs("form",{onSubmit:us,className:"flex flex-col gap-3",children:[l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Category Name"}),l.jsx("input",{type:"text",required:!0,className:"input-field",placeholder:"e.g., Artificial Intelligence",value:Oe.name,onChange:y=>Yt({...Oe,name:y.target.value})})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Short Code"}),l.jsx("input",{type:"text",required:!0,className:"input-field",placeholder:"AI",value:Oe.code,onChange:y=>Yt({...Oe,code:y.target.value})})]})]})}),l.jsx(An,{isOpen:M==="addUser",onClose:()=>T(null),title:"Register New University Member",footer:l.jsxs(l.Fragment,{children:[l.jsx("button",{className:"btn btn-outline",onClick:()=>T(null),children:"Cancel"}),l.jsx("button",{className:"btn btn-primary",onClick:cs,children:"Register User"})]}),children:l.jsxs("form",{onSubmit:cs,className:"flex flex-col gap-3",children:[l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Full Name"}),l.jsx("input",{type:"text",required:!0,className:"input-field",value:me.name,onChange:y=>Le({...me,name:y.target.value})})]}),l.jsxs("div",{className:"grid-2",children:[l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Email"}),l.jsx("input",{type:"email",required:!0,className:"input-field",value:me.email,onChange:y=>Le({...me,email:y.target.value})})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Role"}),l.jsxs("select",{className:"input-field",value:me.role,onChange:y=>Le({...me,role:y.target.value}),children:[l.jsx("option",{value:"Student",children:"Student"}),l.jsx("option",{value:"Faculty",children:"Faculty"}),l.jsx("option",{value:"Librarian",children:"Librarian"}),l.jsx("option",{value:"Admin",children:"Admin"})]})]})]}),l.jsxs("div",{className:"grid-2",children:[l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Department"}),l.jsx("input",{type:"text",className:"input-field",value:me.department,onChange:y=>Le({...me,department:y.target.value})})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Phone"}),l.jsx("input",{type:"text",className:"input-field",value:me.phone,onChange:y=>Le({...me,phone:y.target.value})})]})]})]})}),l.jsx(An,{isOpen:M==="receipt",onClose:()=>T(null),title:"Circulation Issue Receipt",footer:l.jsxs(l.Fragment,{children:[l.jsx("button",{className:"btn btn-outline",onClick:()=>window.print(),children:"Print Receipt"}),l.jsx("button",{className:"btn btn-primary",onClick:()=>T(null),children:"Close"})]}),children:R&&l.jsxs("div",{className:"receipt-slip font-mono",children:[l.jsxs("div",{className:"text-center mb-4",children:[l.jsx("h3",{className:"font-bold text-lg",children:"AURA UNIVERSITY LIBRARY"}),l.jsxs("p",{className:"text-xs text-muted",children:["Official Issue Receipt • #",R.id]})]}),l.jsx("div",{className:"divider my-2"}),l.jsxs("div",{className:"receipt-row",children:[l.jsx("span",{children:"Book Title:"})," ",l.jsx("span",{className:"font-bold",children:R.bookTitle})]}),l.jsxs("div",{className:"receipt-row",children:[l.jsx("span",{children:"ISBN:"})," ",l.jsx("span",{children:R.bookIsbn})]}),l.jsxs("div",{className:"receipt-row",children:[l.jsx("span",{children:"Issued To:"})," ",l.jsx("span",{className:"font-bold",children:R.userName})]}),l.jsxs("div",{className:"receipt-row",children:[l.jsx("span",{children:"Issue Date:"})," ",l.jsx("span",{children:R.issueDate})]}),l.jsxs("div",{className:"receipt-row",children:[l.jsx("span",{children:"Return Due Date:"})," ",l.jsx("span",{className:"font-bold text-primary",children:R.dueDate})]}),l.jsx("div",{className:"divider my-2"}),l.jsxs("div",{className:"barcode-simulation",children:["||| | |||| | ||||| ||| |||| || |",l.jsx("div",{className:"text-xs text-center mt-1",children:R.id})]})]})}),l.jsx("style",{children:`
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .gap-3 { gap: 0.75rem; }
        .gap-4 { gap: 1rem; }
        .my-2 { margin-top: 0.5rem; margin-bottom: 0.5rem; }

        .receipt-slip {
          background-color: var(--bg-app);
          padding: 1.5rem;
          border-radius: var(--radius-md);
          border: 1px dashed var(--border-color);
        }

        .receipt-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.84rem;
          margin-bottom: 0.35rem;
        }

        .barcode-simulation {
          text-align: center;
          font-family: monospace;
          letter-spacing: 4px;
          font-size: 1.25rem;
          margin-top: 1rem;
          color: var(--text-main);
        }
      `})]})}di.createRoot(document.getElementById("root")).render(l.jsx(yd.StrictMode,{children:l.jsx(jm,{})}));

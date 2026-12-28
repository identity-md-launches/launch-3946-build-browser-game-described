(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Dg={exports:{}},Yc={},Ug={exports:{}},at={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var za=Symbol.for("react.element"),oy=Symbol.for("react.portal"),ay=Symbol.for("react.fragment"),ly=Symbol.for("react.strict_mode"),cy=Symbol.for("react.profiler"),uy=Symbol.for("react.provider"),fy=Symbol.for("react.context"),hy=Symbol.for("react.forward_ref"),dy=Symbol.for("react.suspense"),py=Symbol.for("react.memo"),my=Symbol.for("react.lazy"),Hp=Symbol.iterator;function gy(n){return n===null||typeof n!="object"?null:(n=Hp&&n[Hp]||n["@@iterator"],typeof n=="function"?n:null)}var Og={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Fg=Object.assign,kg={};function _o(n,e,t){this.props=n,this.context=e,this.refs=kg,this.updater=t||Og}_o.prototype.isReactComponent={};_o.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};_o.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Bg(){}Bg.prototype=_o.prototype;function gd(n,e,t){this.props=n,this.context=e,this.refs=kg,this.updater=t||Og}var vd=gd.prototype=new Bg;vd.constructor=gd;Fg(vd,_o.prototype);vd.isPureReactComponent=!0;var Gp=Array.isArray,zg=Object.prototype.hasOwnProperty,_d={current:null},Hg={key:!0,ref:!0,__self:!0,__source:!0};function Gg(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)zg.call(e,i)&&!Hg.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:za,type:n,key:s,ref:o,props:r,_owner:_d.current}}function vy(n,e){return{$$typeof:za,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function xd(n){return typeof n=="object"&&n!==null&&n.$$typeof===za}function _y(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Vp=/\/+/g;function mu(n,e){return typeof n=="object"&&n!==null&&n.key!=null?_y(""+n.key):e.toString(36)}function Wl(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case za:case oy:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+mu(o,0):i,Gp(r)?(t="",n!=null&&(t=n.replace(Vp,"$&/")+"/"),Wl(r,e,t,"",function(c){return c})):r!=null&&(xd(r)&&(r=vy(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Vp,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Gp(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+mu(s,a);o+=Wl(s,e,t,l,r)}else if(l=gy(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+mu(s,a++),o+=Wl(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Ka(n,e,t){if(n==null)return n;var i=[],r=0;return Wl(n,i,"","",function(s){return e.call(t,s,r++)}),i}function xy(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Tn={current:null},Xl={transition:null},yy={ReactCurrentDispatcher:Tn,ReactCurrentBatchConfig:Xl,ReactCurrentOwner:_d};function Vg(){throw Error("act(...) is not supported in production builds of React.")}at.Children={map:Ka,forEach:function(n,e,t){Ka(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Ka(n,function(){e++}),e},toArray:function(n){return Ka(n,function(e){return e})||[]},only:function(n){if(!xd(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};at.Component=_o;at.Fragment=ay;at.Profiler=cy;at.PureComponent=gd;at.StrictMode=ly;at.Suspense=dy;at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=yy;at.act=Vg;at.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Fg({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=_d.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)zg.call(e,l)&&!Hg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:za,type:n.type,key:r,ref:s,props:i,_owner:o}};at.createContext=function(n){return n={$$typeof:fy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:uy,_context:n},n.Consumer=n};at.createElement=Gg;at.createFactory=function(n){var e=Gg.bind(null,n);return e.type=n,e};at.createRef=function(){return{current:null}};at.forwardRef=function(n){return{$$typeof:hy,render:n}};at.isValidElement=xd;at.lazy=function(n){return{$$typeof:my,_payload:{_status:-1,_result:n},_init:xy}};at.memo=function(n,e){return{$$typeof:py,type:n,compare:e===void 0?null:e}};at.startTransition=function(n){var e=Xl.transition;Xl.transition={};try{n()}finally{Xl.transition=e}};at.unstable_act=Vg;at.useCallback=function(n,e){return Tn.current.useCallback(n,e)};at.useContext=function(n){return Tn.current.useContext(n)};at.useDebugValue=function(){};at.useDeferredValue=function(n){return Tn.current.useDeferredValue(n)};at.useEffect=function(n,e){return Tn.current.useEffect(n,e)};at.useId=function(){return Tn.current.useId()};at.useImperativeHandle=function(n,e,t){return Tn.current.useImperativeHandle(n,e,t)};at.useInsertionEffect=function(n,e){return Tn.current.useInsertionEffect(n,e)};at.useLayoutEffect=function(n,e){return Tn.current.useLayoutEffect(n,e)};at.useMemo=function(n,e){return Tn.current.useMemo(n,e)};at.useReducer=function(n,e,t){return Tn.current.useReducer(n,e,t)};at.useRef=function(n){return Tn.current.useRef(n)};at.useState=function(n){return Tn.current.useState(n)};at.useSyncExternalStore=function(n,e,t){return Tn.current.useSyncExternalStore(n,e,t)};at.useTransition=function(){return Tn.current.useTransition()};at.version="18.3.1";Ug.exports=at;var jo=Ug.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sy=jo,My=Symbol.for("react.element"),Ey=Symbol.for("react.fragment"),wy=Object.prototype.hasOwnProperty,Ty=Sy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ay={key:!0,ref:!0,__self:!0,__source:!0};function Wg(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)wy.call(e,i)&&!Ay.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:My,type:n,key:s,ref:o,props:r,_owner:Ty.current}}Yc.Fragment=Ey;Yc.jsx=Wg;Yc.jsxs=Wg;Dg.exports=Yc;var Xg=Dg.exports;const ql={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Ry="arcade-sdk",Cy="arcade-host",qg=2,Tf=/^[a-z][a-z0-9-]{1,23}$/,Yg=4096;let Yl={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:ql,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Wp=!1,Af=new Set,Rf="",Cf=null,ea=!1,bf=null,Vo=!1,$l="",Wo=null;function Jr(n){window.parent!==window&&window.parent.postMessage({ns:Ry,v:qg,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==Cy||e.v!==qg||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Af=new Set(e.owned.filter(t=>typeof t=="string"&&Tf.test(t))),typeof e.saved=="string"&&e.saved.length<=Yg&&(Rf=e.saved),Vo=e.store===!0,$l=typeof e.coin=="string"&&Tf.test(e.coin)?e.coin:"",Wo==null||Wo(),Wo=null):e.type==="continue"&&ea&&Cf?(ea=!1,Cf()):e.type==="pause"&&bf&&bf())});function by(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Wo=()=>{window.clearTimeout(t),e()},Jr({type:"hello"})})}const un={ready(){Wp||(Wp=!0,Jr({type:"ready"}))},gameplayStart(){ea=!1,Jr({type:"gameplayStart"})},gameOver(n,e){ea=!e,Jr({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Yl=n},owns(n){return Af.has(n)},setOwnedForPreview(n){Af=new Set(n.filter(e=>Tf.test(e)))},onContinue(n){Cf=n},onPause(n){bf=n},hasStore(){return Vo},hasContinue(){return Vo&&$l!==""},openStore(){Vo&&Jr({type:"store"})},offerContinue(){Vo&&$l&&ea&&Jr({type:"store",item:$l})},loadSaved(){return Rf},save(n){n.length>Yg||(Rf=n,Jr({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Yl,stats:{...Yl.stats},camera:[...Yl.camera]}),writable:!1,configurable:!1});var $g={exports:{}},qn={},Kg={exports:{}},Zg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(B,D){var W=B.length;B.push(D);e:for(;0<W;){var K=W-1>>>1,de=B[K];if(0<r(de,D))B[K]=D,B[W]=de,W=K;else break e}}function t(B){return B.length===0?null:B[0]}function i(B){if(B.length===0)return null;var D=B[0],W=B.pop();if(W!==D){B[0]=W;e:for(var K=0,de=B.length,Re=de>>>1;K<Re;){var Y=2*(K+1)-1,he=B[Y],q=Y+1,ee=B[q];if(0>r(he,W))q<de&&0>r(ee,he)?(B[K]=ee,B[q]=W,K=q):(B[K]=he,B[Y]=W,K=Y);else if(q<de&&0>r(ee,W))B[K]=ee,B[q]=W,K=q;else break e}}return D}function r(B,D){var W=B.sortIndex-D.sortIndex;return W!==0?W:B.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,d=null,f=3,p=!1,m=!1,M=!1,g=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(B){for(var D=t(c);D!==null;){if(D.callback===null)i(c);else if(D.startTime<=B)i(c),D.sortIndex=D.expirationTime,e(l,D);else break;D=t(c)}}function y(B){if(M=!1,S(B),!m)if(t(l)!==null)m=!0,V(w);else{var D=t(c);D!==null&&F(y,D.startTime-B)}}function w(B,D){m=!1,M&&(M=!1,h(x),x=-1),p=!0;var W=f;try{for(S(D),d=t(l);d!==null&&(!(d.expirationTime>D)||B&&!P());){var K=d.callback;if(typeof K=="function"){d.callback=null,f=d.priorityLevel;var de=K(d.expirationTime<=D);D=n.unstable_now(),typeof de=="function"?d.callback=de:d===t(l)&&i(l),S(D)}else i(l);d=t(l)}if(d!==null)var Re=!0;else{var Y=t(c);Y!==null&&F(y,Y.startTime-D),Re=!1}return Re}finally{d=null,f=W,p=!1}}var A=!1,_=null,x=-1,b=5,T=-1;function P(){return!(n.unstable_now()-T<b)}function I(){if(_!==null){var B=n.unstable_now();T=B;var D=!0;try{D=_(!0,B)}finally{D?U():(A=!1,_=null)}}else A=!1}var U;if(typeof v=="function")U=function(){v(I)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,C=N.port2;N.port1.onmessage=I,U=function(){C.postMessage(null)}}else U=function(){g(I,0)};function V(B){_=B,A||(A=!0,U())}function F(B,D){x=g(function(){B(n.unstable_now())},D)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(B){B.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,V(w))},n.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<B?Math.floor(1e3/B):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(B){switch(f){case 1:case 2:case 3:var D=3;break;default:D=f}var W=f;f=D;try{return B()}finally{f=W}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(B,D){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var W=f;f=B;try{return D()}finally{f=W}},n.unstable_scheduleCallback=function(B,D,W){var K=n.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?K+W:K):W=K,B){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=W+de,B={id:u++,callback:D,priorityLevel:B,startTime:W,expirationTime:de,sortIndex:-1},W>K?(B.sortIndex=W,e(c,B),t(l)===null&&B===t(c)&&(M?(h(x),x=-1):M=!0,F(y,W-K))):(B.sortIndex=de,e(l,B),m||p||(m=!0,V(w))),B},n.unstable_shouldYield=P,n.unstable_wrapCallback=function(B){var D=f;return function(){var W=f;f=D;try{return B.apply(this,arguments)}finally{f=W}}}})(Zg);Kg.exports=Zg;var Py=Kg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ly=jo,Xn=Py;function ye(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Jg=new Set,da={};function gs(n,e){io(n,e),io(n+"Capture",e)}function io(n,e){for(da[n]=e,n=0;n<e.length;n++)Jg.add(e[n])}var sr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Pf=Object.prototype.hasOwnProperty,Ny=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Xp={},qp={};function Iy(n){return Pf.call(qp,n)?!0:Pf.call(Xp,n)?!1:Ny.test(n)?qp[n]=!0:(Xp[n]=!0,!1)}function Dy(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function Uy(n,e,t,i){if(e===null||typeof e>"u"||Dy(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function An(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var an={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){an[n]=new An(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];an[e]=new An(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){an[n]=new An(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){an[n]=new An(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){an[n]=new An(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){an[n]=new An(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){an[n]=new An(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){an[n]=new An(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){an[n]=new An(n,5,!1,n.toLowerCase(),null,!1,!1)});var yd=/[\-:]([a-z])/g;function Sd(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(yd,Sd);an[e]=new An(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(yd,Sd);an[e]=new An(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(yd,Sd);an[e]=new An(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){an[n]=new An(n,1,!1,n.toLowerCase(),null,!1,!1)});an.xlinkHref=new An("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){an[n]=new An(n,1,!1,n.toLowerCase(),null,!0,!0)});function Md(n,e,t,i){var r=an.hasOwnProperty(e)?an[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Uy(e,t,r,i)&&(t=null),i||r===null?Iy(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var cr=Ly.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Za=Symbol.for("react.element"),Os=Symbol.for("react.portal"),Fs=Symbol.for("react.fragment"),Ed=Symbol.for("react.strict_mode"),Lf=Symbol.for("react.profiler"),Qg=Symbol.for("react.provider"),jg=Symbol.for("react.context"),wd=Symbol.for("react.forward_ref"),Nf=Symbol.for("react.suspense"),If=Symbol.for("react.suspense_list"),Td=Symbol.for("react.memo"),vr=Symbol.for("react.lazy"),ev=Symbol.for("react.offscreen"),Yp=Symbol.iterator;function Ao(n){return n===null||typeof n!="object"?null:(n=Yp&&n[Yp]||n["@@iterator"],typeof n=="function"?n:null)}var Ft=Object.assign,gu;function Xo(n){if(gu===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);gu=e&&e[1]||""}return`
`+gu+n}var vu=!1;function _u(n,e){if(!n||vu)return"";vu=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{vu=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Xo(n):""}function Oy(n){switch(n.tag){case 5:return Xo(n.type);case 16:return Xo("Lazy");case 13:return Xo("Suspense");case 19:return Xo("SuspenseList");case 0:case 2:case 15:return n=_u(n.type,!1),n;case 11:return n=_u(n.type.render,!1),n;case 1:return n=_u(n.type,!0),n;default:return""}}function Df(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Fs:return"Fragment";case Os:return"Portal";case Lf:return"Profiler";case Ed:return"StrictMode";case Nf:return"Suspense";case If:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case jg:return(n.displayName||"Context")+".Consumer";case Qg:return(n._context.displayName||"Context")+".Provider";case wd:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Td:return e=n.displayName||null,e!==null?e:Df(n.type)||"Memo";case vr:e=n._payload,n=n._init;try{return Df(n(e))}catch{}}return null}function Fy(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Df(e);case 8:return e===Ed?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Or(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function tv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function ky(n){var e=tv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Ja(n){n._valueTracker||(n._valueTracker=ky(n))}function nv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=tv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function dc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Uf(n,e){var t=e.checked;return Ft({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function $p(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Or(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function iv(n,e){e=e.checked,e!=null&&Md(n,"checked",e,!1)}function Of(n,e){iv(n,e);var t=Or(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Ff(n,e.type,t):e.hasOwnProperty("defaultValue")&&Ff(n,e.type,Or(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Kp(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Ff(n,e,t){(e!=="number"||dc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var qo=Array.isArray;function Ks(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Or(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function kf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ye(91));return Ft({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Zp(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ye(92));if(qo(t)){if(1<t.length)throw Error(ye(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Or(t)}}function rv(n,e){var t=Or(e.value),i=Or(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Jp(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function sv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Bf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?sv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Qa,ov=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Qa=Qa||document.createElement("div"),Qa.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Qa.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function pa(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ta={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},By=["Webkit","ms","Moz","O"];Object.keys(ta).forEach(function(n){By.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),ta[e]=ta[n]})});function av(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||ta.hasOwnProperty(n)&&ta[n]?(""+e).trim():e+"px"}function lv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=av(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var zy=Ft({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function zf(n,e){if(e){if(zy[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ye(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ye(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ye(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ye(62))}}function Hf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gf=null;function Ad(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Vf=null,Zs=null,Js=null;function Qp(n){if(n=Va(n)){if(typeof Vf!="function")throw Error(ye(280));var e=n.stateNode;e&&(e=Qc(e),Vf(n.stateNode,n.type,e))}}function cv(n){Zs?Js?Js.push(n):Js=[n]:Zs=n}function uv(){if(Zs){var n=Zs,e=Js;if(Js=Zs=null,Qp(n),e)for(n=0;n<e.length;n++)Qp(e[n])}}function fv(n,e){return n(e)}function hv(){}var xu=!1;function dv(n,e,t){if(xu)return n(e,t);xu=!0;try{return fv(n,e,t)}finally{xu=!1,(Zs!==null||Js!==null)&&(hv(),uv())}}function ma(n,e){var t=n.stateNode;if(t===null)return null;var i=Qc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ye(231,e,typeof t));return t}var Wf=!1;if(sr)try{var Ro={};Object.defineProperty(Ro,"passive",{get:function(){Wf=!0}}),window.addEventListener("test",Ro,Ro),window.removeEventListener("test",Ro,Ro)}catch{Wf=!1}function Hy(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var na=!1,pc=null,mc=!1,Xf=null,Gy={onError:function(n){na=!0,pc=n}};function Vy(n,e,t,i,r,s,o,a,l){na=!1,pc=null,Hy.apply(Gy,arguments)}function Wy(n,e,t,i,r,s,o,a,l){if(Vy.apply(this,arguments),na){if(na){var c=pc;na=!1,pc=null}else throw Error(ye(198));mc||(mc=!0,Xf=c)}}function vs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function pv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function jp(n){if(vs(n)!==n)throw Error(ye(188))}function Xy(n){var e=n.alternate;if(!e){if(e=vs(n),e===null)throw Error(ye(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return jp(r),n;if(s===i)return jp(r),e;s=s.sibling}throw Error(ye(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(ye(189))}}if(t.alternate!==i)throw Error(ye(190))}if(t.tag!==3)throw Error(ye(188));return t.stateNode.current===t?n:e}function mv(n){return n=Xy(n),n!==null?gv(n):null}function gv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=gv(n);if(e!==null)return e;n=n.sibling}return null}var vv=Xn.unstable_scheduleCallback,em=Xn.unstable_cancelCallback,qy=Xn.unstable_shouldYield,Yy=Xn.unstable_requestPaint,Ht=Xn.unstable_now,$y=Xn.unstable_getCurrentPriorityLevel,Rd=Xn.unstable_ImmediatePriority,_v=Xn.unstable_UserBlockingPriority,gc=Xn.unstable_NormalPriority,Ky=Xn.unstable_LowPriority,xv=Xn.unstable_IdlePriority,$c=null,Pi=null;function Zy(n){if(Pi&&typeof Pi.onCommitFiberRoot=="function")try{Pi.onCommitFiberRoot($c,n,void 0,(n.current.flags&128)===128)}catch{}}var vi=Math.clz32?Math.clz32:jy,Jy=Math.log,Qy=Math.LN2;function jy(n){return n>>>=0,n===0?32:31-(Jy(n)/Qy|0)|0}var ja=64,el=4194304;function Yo(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function vc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Yo(a):(s&=o,s!==0&&(i=Yo(s)))}else o=t&~r,o!==0?i=Yo(o):s!==0&&(i=Yo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-vi(e),r=1<<t,i|=n[t],e&=~r;return i}function eS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function tS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-vi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=eS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function qf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function yv(){var n=ja;return ja<<=1,!(ja&4194240)&&(ja=64),n}function yu(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Ha(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-vi(e),n[e]=t}function nS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-vi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Cd(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-vi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var xt=0;function Sv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Mv,bd,Ev,wv,Tv,Yf=!1,tl=[],Rr=null,Cr=null,br=null,ga=new Map,va=new Map,yr=[],iS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function tm(n,e){switch(n){case"focusin":case"focusout":Rr=null;break;case"dragenter":case"dragleave":Cr=null;break;case"mouseover":case"mouseout":br=null;break;case"pointerover":case"pointerout":ga.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":va.delete(e.pointerId)}}function Co(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Va(e),e!==null&&bd(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function rS(n,e,t,i,r){switch(e){case"focusin":return Rr=Co(Rr,n,e,t,i,r),!0;case"dragenter":return Cr=Co(Cr,n,e,t,i,r),!0;case"mouseover":return br=Co(br,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return ga.set(s,Co(ga.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,va.set(s,Co(va.get(s)||null,n,e,t,i,r)),!0}return!1}function Av(n){var e=es(n.target);if(e!==null){var t=vs(e);if(t!==null){if(e=t.tag,e===13){if(e=pv(t),e!==null){n.blockedOn=e,Tv(n.priority,function(){Ev(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Kl(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=$f(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Gf=i,t.target.dispatchEvent(i),Gf=null}else return e=Va(t),e!==null&&bd(e),n.blockedOn=t,!1;e.shift()}return!0}function nm(n,e,t){Kl(n)&&t.delete(e)}function sS(){Yf=!1,Rr!==null&&Kl(Rr)&&(Rr=null),Cr!==null&&Kl(Cr)&&(Cr=null),br!==null&&Kl(br)&&(br=null),ga.forEach(nm),va.forEach(nm)}function bo(n,e){n.blockedOn===e&&(n.blockedOn=null,Yf||(Yf=!0,Xn.unstable_scheduleCallback(Xn.unstable_NormalPriority,sS)))}function _a(n){function e(r){return bo(r,n)}if(0<tl.length){bo(tl[0],n);for(var t=1;t<tl.length;t++){var i=tl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Rr!==null&&bo(Rr,n),Cr!==null&&bo(Cr,n),br!==null&&bo(br,n),ga.forEach(e),va.forEach(e),t=0;t<yr.length;t++)i=yr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<yr.length&&(t=yr[0],t.blockedOn===null);)Av(t),t.blockedOn===null&&yr.shift()}var Qs=cr.ReactCurrentBatchConfig,_c=!0;function oS(n,e,t,i){var r=xt,s=Qs.transition;Qs.transition=null;try{xt=1,Pd(n,e,t,i)}finally{xt=r,Qs.transition=s}}function aS(n,e,t,i){var r=xt,s=Qs.transition;Qs.transition=null;try{xt=4,Pd(n,e,t,i)}finally{xt=r,Qs.transition=s}}function Pd(n,e,t,i){if(_c){var r=$f(n,e,t,i);if(r===null)Pu(n,e,i,xc,t),tm(n,i);else if(rS(r,n,e,t,i))i.stopPropagation();else if(tm(n,i),e&4&&-1<iS.indexOf(n)){for(;r!==null;){var s=Va(r);if(s!==null&&Mv(s),s=$f(n,e,t,i),s===null&&Pu(n,e,i,xc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Pu(n,e,i,null,t)}}var xc=null;function $f(n,e,t,i){if(xc=null,n=Ad(i),n=es(n),n!==null)if(e=vs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=pv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return xc=n,null}function Rv(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($y()){case Rd:return 1;case _v:return 4;case gc:case Ky:return 16;case xv:return 536870912;default:return 16}default:return 16}}var Mr=null,Ld=null,Zl=null;function Cv(){if(Zl)return Zl;var n,e=Ld,t=e.length,i,r="value"in Mr?Mr.value:Mr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Zl=r.slice(n,1<i?1-i:void 0)}function Jl(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function nl(){return!0}function im(){return!1}function Yn(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?nl:im,this.isPropagationStopped=im,this}return Ft(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=nl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=nl)},persist:function(){},isPersistent:nl}),e}var xo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Nd=Yn(xo),Ga=Ft({},xo,{view:0,detail:0}),lS=Yn(Ga),Su,Mu,Po,Kc=Ft({},Ga,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Id,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Po&&(Po&&n.type==="mousemove"?(Su=n.screenX-Po.screenX,Mu=n.screenY-Po.screenY):Mu=Su=0,Po=n),Su)},movementY:function(n){return"movementY"in n?n.movementY:Mu}}),rm=Yn(Kc),cS=Ft({},Kc,{dataTransfer:0}),uS=Yn(cS),fS=Ft({},Ga,{relatedTarget:0}),Eu=Yn(fS),hS=Ft({},xo,{animationName:0,elapsedTime:0,pseudoElement:0}),dS=Yn(hS),pS=Ft({},xo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),mS=Yn(pS),gS=Ft({},xo,{data:0}),sm=Yn(gS),vS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_S={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=xS[n])?!!e[n]:!1}function Id(){return yS}var SS=Ft({},Ga,{key:function(n){if(n.key){var e=vS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Jl(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?_S[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Id,charCode:function(n){return n.type==="keypress"?Jl(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Jl(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),MS=Yn(SS),ES=Ft({},Kc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),om=Yn(ES),wS=Ft({},Ga,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Id}),TS=Yn(wS),AS=Ft({},xo,{propertyName:0,elapsedTime:0,pseudoElement:0}),RS=Yn(AS),CS=Ft({},Kc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),bS=Yn(CS),PS=[9,13,27,32],Dd=sr&&"CompositionEvent"in window,ia=null;sr&&"documentMode"in document&&(ia=document.documentMode);var LS=sr&&"TextEvent"in window&&!ia,bv=sr&&(!Dd||ia&&8<ia&&11>=ia),am=" ",lm=!1;function Pv(n,e){switch(n){case"keyup":return PS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Lv(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ks=!1;function NS(n,e){switch(n){case"compositionend":return Lv(e);case"keypress":return e.which!==32?null:(lm=!0,am);case"textInput":return n=e.data,n===am&&lm?null:n;default:return null}}function IS(n,e){if(ks)return n==="compositionend"||!Dd&&Pv(n,e)?(n=Cv(),Zl=Ld=Mr=null,ks=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return bv&&e.locale!=="ko"?null:e.data;default:return null}}var DS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function cm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!DS[n.type]:e==="textarea"}function Nv(n,e,t,i){cv(i),e=yc(e,"onChange"),0<e.length&&(t=new Nd("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ra=null,xa=null;function US(n){Vv(n,0)}function Zc(n){var e=Hs(n);if(nv(e))return n}function OS(n,e){if(n==="change")return e}var Iv=!1;if(sr){var wu;if(sr){var Tu="oninput"in document;if(!Tu){var um=document.createElement("div");um.setAttribute("oninput","return;"),Tu=typeof um.oninput=="function"}wu=Tu}else wu=!1;Iv=wu&&(!document.documentMode||9<document.documentMode)}function fm(){ra&&(ra.detachEvent("onpropertychange",Dv),xa=ra=null)}function Dv(n){if(n.propertyName==="value"&&Zc(xa)){var e=[];Nv(e,xa,n,Ad(n)),dv(US,e)}}function FS(n,e,t){n==="focusin"?(fm(),ra=e,xa=t,ra.attachEvent("onpropertychange",Dv)):n==="focusout"&&fm()}function kS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Zc(xa)}function BS(n,e){if(n==="click")return Zc(e)}function zS(n,e){if(n==="input"||n==="change")return Zc(e)}function HS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var yi=typeof Object.is=="function"?Object.is:HS;function ya(n,e){if(yi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Pf.call(e,r)||!yi(n[r],e[r]))return!1}return!0}function hm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function dm(n,e){var t=hm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=hm(t)}}function Uv(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Uv(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Ov(){for(var n=window,e=dc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=dc(n.document)}return e}function Ud(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function GS(n){var e=Ov(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Uv(t.ownerDocument.documentElement,t)){if(i!==null&&Ud(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=dm(t,s);var o=dm(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var VS=sr&&"documentMode"in document&&11>=document.documentMode,Bs=null,Kf=null,sa=null,Zf=!1;function pm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Zf||Bs==null||Bs!==dc(i)||(i=Bs,"selectionStart"in i&&Ud(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),sa&&ya(sa,i)||(sa=i,i=yc(Kf,"onSelect"),0<i.length&&(e=new Nd("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Bs)))}function il(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var zs={animationend:il("Animation","AnimationEnd"),animationiteration:il("Animation","AnimationIteration"),animationstart:il("Animation","AnimationStart"),transitionend:il("Transition","TransitionEnd")},Au={},Fv={};sr&&(Fv=document.createElement("div").style,"AnimationEvent"in window||(delete zs.animationend.animation,delete zs.animationiteration.animation,delete zs.animationstart.animation),"TransitionEvent"in window||delete zs.transitionend.transition);function Jc(n){if(Au[n])return Au[n];if(!zs[n])return n;var e=zs[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Fv)return Au[n]=e[t];return n}var kv=Jc("animationend"),Bv=Jc("animationiteration"),zv=Jc("animationstart"),Hv=Jc("transitionend"),Gv=new Map,mm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Br(n,e){Gv.set(n,e),gs(e,[n])}for(var Ru=0;Ru<mm.length;Ru++){var Cu=mm[Ru],WS=Cu.toLowerCase(),XS=Cu[0].toUpperCase()+Cu.slice(1);Br(WS,"on"+XS)}Br(kv,"onAnimationEnd");Br(Bv,"onAnimationIteration");Br(zv,"onAnimationStart");Br("dblclick","onDoubleClick");Br("focusin","onFocus");Br("focusout","onBlur");Br(Hv,"onTransitionEnd");io("onMouseEnter",["mouseout","mouseover"]);io("onMouseLeave",["mouseout","mouseover"]);io("onPointerEnter",["pointerout","pointerover"]);io("onPointerLeave",["pointerout","pointerover"]);gs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));gs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));gs("onBeforeInput",["compositionend","keypress","textInput","paste"]);gs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));gs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));gs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),qS=new Set("cancel close invalid load scroll toggle".split(" ").concat($o));function gm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,Wy(i,e,void 0,n),n.currentTarget=null}function Vv(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;gm(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;gm(r,a,c),s=l}}}if(mc)throw n=Xf,mc=!1,Xf=null,n}function Rt(n,e){var t=e[th];t===void 0&&(t=e[th]=new Set);var i=n+"__bubble";t.has(i)||(Wv(e,n,2,!1),t.add(i))}function bu(n,e,t){var i=0;e&&(i|=4),Wv(t,n,i,e)}var rl="_reactListening"+Math.random().toString(36).slice(2);function Sa(n){if(!n[rl]){n[rl]=!0,Jg.forEach(function(t){t!=="selectionchange"&&(qS.has(t)||bu(t,!1,n),bu(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[rl]||(e[rl]=!0,bu("selectionchange",!1,e))}}function Wv(n,e,t,i){switch(Rv(e)){case 1:var r=oS;break;case 4:r=aS;break;default:r=Pd}t=r.bind(null,e,t,n),r=void 0,!Wf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Pu(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=es(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}dv(function(){var c=s,u=Ad(t),d=[];e:{var f=Gv.get(n);if(f!==void 0){var p=Nd,m=n;switch(n){case"keypress":if(Jl(t)===0)break e;case"keydown":case"keyup":p=MS;break;case"focusin":m="focus",p=Eu;break;case"focusout":m="blur",p=Eu;break;case"beforeblur":case"afterblur":p=Eu;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=rm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=uS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=TS;break;case kv:case Bv:case zv:p=dS;break;case Hv:p=RS;break;case"scroll":p=lS;break;case"wheel":p=bS;break;case"copy":case"cut":case"paste":p=mS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=om}var M=(e&4)!==0,g=!M&&n==="scroll",h=M?f!==null?f+"Capture":null:f;M=[];for(var v=c,S;v!==null;){S=v;var y=S.stateNode;if(S.tag===5&&y!==null&&(S=y,h!==null&&(y=ma(v,h),y!=null&&M.push(Ma(v,y,S)))),g)break;v=v.return}0<M.length&&(f=new p(f,m,null,t,u),d.push({event:f,listeners:M}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==Gf&&(m=t.relatedTarget||t.fromElement)&&(es(m)||m[or]))break e;if((p||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=c,m=m?es(m):null,m!==null&&(g=vs(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=c),p!==m)){if(M=rm,y="onMouseLeave",h="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(M=om,y="onPointerLeave",h="onPointerEnter",v="pointer"),g=p==null?f:Hs(p),S=m==null?f:Hs(m),f=new M(y,v+"leave",p,t,u),f.target=g,f.relatedTarget=S,y=null,es(u)===c&&(M=new M(h,v+"enter",m,t,u),M.target=S,M.relatedTarget=g,y=M),g=y,p&&m)t:{for(M=p,h=m,v=0,S=M;S;S=xs(S))v++;for(S=0,y=h;y;y=xs(y))S++;for(;0<v-S;)M=xs(M),v--;for(;0<S-v;)h=xs(h),S--;for(;v--;){if(M===h||h!==null&&M===h.alternate)break t;M=xs(M),h=xs(h)}M=null}else M=null;p!==null&&vm(d,f,p,M,!1),m!==null&&g!==null&&vm(d,g,m,M,!0)}}e:{if(f=c?Hs(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var w=OS;else if(cm(f))if(Iv)w=zS;else{w=kS;var A=FS}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(w=BS);if(w&&(w=w(n,c))){Nv(d,w,t,u);break e}A&&A(n,f,c),n==="focusout"&&(A=f._wrapperState)&&A.controlled&&f.type==="number"&&Ff(f,"number",f.value)}switch(A=c?Hs(c):window,n){case"focusin":(cm(A)||A.contentEditable==="true")&&(Bs=A,Kf=c,sa=null);break;case"focusout":sa=Kf=Bs=null;break;case"mousedown":Zf=!0;break;case"contextmenu":case"mouseup":case"dragend":Zf=!1,pm(d,t,u);break;case"selectionchange":if(VS)break;case"keydown":case"keyup":pm(d,t,u)}var _;if(Dd)e:{switch(n){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else ks?Pv(n,t)&&(x="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(x="onCompositionStart");x&&(bv&&t.locale!=="ko"&&(ks||x!=="onCompositionStart"?x==="onCompositionEnd"&&ks&&(_=Cv()):(Mr=u,Ld="value"in Mr?Mr.value:Mr.textContent,ks=!0)),A=yc(c,x),0<A.length&&(x=new sm(x,n,null,t,u),d.push({event:x,listeners:A}),_?x.data=_:(_=Lv(t),_!==null&&(x.data=_)))),(_=LS?NS(n,t):IS(n,t))&&(c=yc(c,"onBeforeInput"),0<c.length&&(u=new sm("onBeforeInput","beforeinput",null,t,u),d.push({event:u,listeners:c}),u.data=_))}Vv(d,e)})}function Ma(n,e,t){return{instance:n,listener:e,currentTarget:t}}function yc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ma(n,t),s!=null&&i.unshift(Ma(n,s,r)),s=ma(n,e),s!=null&&i.push(Ma(n,s,r))),n=n.return}return i}function xs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function vm(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=ma(t,s),l!=null&&o.unshift(Ma(t,l,a))):r||(l=ma(t,s),l!=null&&o.push(Ma(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var YS=/\r\n?/g,$S=/\u0000|\uFFFD/g;function _m(n){return(typeof n=="string"?n:""+n).replace(YS,`
`).replace($S,"")}function sl(n,e,t){if(e=_m(e),_m(n)!==e&&t)throw Error(ye(425))}function Sc(){}var Jf=null,Qf=null;function jf(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var eh=typeof setTimeout=="function"?setTimeout:void 0,KS=typeof clearTimeout=="function"?clearTimeout:void 0,xm=typeof Promise=="function"?Promise:void 0,ZS=typeof queueMicrotask=="function"?queueMicrotask:typeof xm<"u"?function(n){return xm.resolve(null).then(n).catch(JS)}:eh;function JS(n){setTimeout(function(){throw n})}function Lu(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),_a(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);_a(e)}function Pr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function ym(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var yo=Math.random().toString(36).slice(2),Ri="__reactFiber$"+yo,Ea="__reactProps$"+yo,or="__reactContainer$"+yo,th="__reactEvents$"+yo,QS="__reactListeners$"+yo,jS="__reactHandles$"+yo;function es(n){var e=n[Ri];if(e)return e;for(var t=n.parentNode;t;){if(e=t[or]||t[Ri]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=ym(n);n!==null;){if(t=n[Ri])return t;n=ym(n)}return e}n=t,t=n.parentNode}return null}function Va(n){return n=n[Ri]||n[or],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Hs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ye(33))}function Qc(n){return n[Ea]||null}var nh=[],Gs=-1;function zr(n){return{current:n}}function bt(n){0>Gs||(n.current=nh[Gs],nh[Gs]=null,Gs--)}function At(n,e){Gs++,nh[Gs]=n.current,n.current=e}var Fr={},vn=zr(Fr),Nn=zr(!1),os=Fr;function ro(n,e){var t=n.type.contextTypes;if(!t)return Fr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function In(n){return n=n.childContextTypes,n!=null}function Mc(){bt(Nn),bt(vn)}function Sm(n,e,t){if(vn.current!==Fr)throw Error(ye(168));At(vn,e),At(Nn,t)}function Xv(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ye(108,Fy(n)||"Unknown",r));return Ft({},t,i)}function Ec(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Fr,os=vn.current,At(vn,n),At(Nn,Nn.current),!0}function Mm(n,e,t){var i=n.stateNode;if(!i)throw Error(ye(169));t?(n=Xv(n,e,os),i.__reactInternalMemoizedMergedChildContext=n,bt(Nn),bt(vn),At(vn,n)):bt(Nn),At(Nn,t)}var Ki=null,jc=!1,Nu=!1;function qv(n){Ki===null?Ki=[n]:Ki.push(n)}function eM(n){jc=!0,qv(n)}function Hr(){if(!Nu&&Ki!==null){Nu=!0;var n=0,e=xt;try{var t=Ki;for(xt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Ki=null,jc=!1}catch(r){throw Ki!==null&&(Ki=Ki.slice(n+1)),vv(Rd,Hr),r}finally{xt=e,Nu=!1}}return null}var Vs=[],Ws=0,wc=null,Tc=0,Zn=[],Jn=0,as=null,Qi=1,ji="";function Qr(n,e){Vs[Ws++]=Tc,Vs[Ws++]=wc,wc=n,Tc=e}function Yv(n,e,t){Zn[Jn++]=Qi,Zn[Jn++]=ji,Zn[Jn++]=as,as=n;var i=Qi;n=ji;var r=32-vi(i)-1;i&=~(1<<r),t+=1;var s=32-vi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Qi=1<<32-vi(e)+r|t<<r|i,ji=s+n}else Qi=1<<s|t<<r|i,ji=n}function Od(n){n.return!==null&&(Qr(n,1),Yv(n,1,0))}function Fd(n){for(;n===wc;)wc=Vs[--Ws],Vs[Ws]=null,Tc=Vs[--Ws],Vs[Ws]=null;for(;n===as;)as=Zn[--Jn],Zn[Jn]=null,ji=Zn[--Jn],Zn[Jn]=null,Qi=Zn[--Jn],Zn[Jn]=null}var Wn=null,Vn=null,Lt=!1,hi=null;function $v(n,e){var t=Qn(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Em(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Wn=n,Vn=Pr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Wn=n,Vn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=as!==null?{id:Qi,overflow:ji}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Qn(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Wn=n,Vn=null,!0):!1;default:return!1}}function ih(n){return(n.mode&1)!==0&&(n.flags&128)===0}function rh(n){if(Lt){var e=Vn;if(e){var t=e;if(!Em(n,e)){if(ih(n))throw Error(ye(418));e=Pr(t.nextSibling);var i=Wn;e&&Em(n,e)?$v(i,t):(n.flags=n.flags&-4097|2,Lt=!1,Wn=n)}}else{if(ih(n))throw Error(ye(418));n.flags=n.flags&-4097|2,Lt=!1,Wn=n}}}function wm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Wn=n}function ol(n){if(n!==Wn)return!1;if(!Lt)return wm(n),Lt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!jf(n.type,n.memoizedProps)),e&&(e=Vn)){if(ih(n))throw Kv(),Error(ye(418));for(;e;)$v(n,e),e=Pr(e.nextSibling)}if(wm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ye(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Vn=Pr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Vn=null}}else Vn=Wn?Pr(n.stateNode.nextSibling):null;return!0}function Kv(){for(var n=Vn;n;)n=Pr(n.nextSibling)}function so(){Vn=Wn=null,Lt=!1}function kd(n){hi===null?hi=[n]:hi.push(n)}var tM=cr.ReactCurrentBatchConfig;function Lo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ye(309));var i=t.stateNode}if(!i)throw Error(ye(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(ye(284));if(!t._owner)throw Error(ye(290,n))}return n}function al(n,e){throw n=Object.prototype.toString.call(e),Error(ye(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Tm(n){var e=n._init;return e(n._payload)}function Zv(n){function e(h,v){if(n){var S=h.deletions;S===null?(h.deletions=[v],h.flags|=16):S.push(v)}}function t(h,v){if(!n)return null;for(;v!==null;)e(h,v),v=v.sibling;return null}function i(h,v){for(h=new Map;v!==null;)v.key!==null?h.set(v.key,v):h.set(v.index,v),v=v.sibling;return h}function r(h,v){return h=Dr(h,v),h.index=0,h.sibling=null,h}function s(h,v,S){return h.index=S,n?(S=h.alternate,S!==null?(S=S.index,S<v?(h.flags|=2,v):S):(h.flags|=2,v)):(h.flags|=1048576,v)}function o(h){return n&&h.alternate===null&&(h.flags|=2),h}function a(h,v,S,y){return v===null||v.tag!==6?(v=Bu(S,h.mode,y),v.return=h,v):(v=r(v,S),v.return=h,v)}function l(h,v,S,y){var w=S.type;return w===Fs?u(h,v,S.props.children,y,S.key):v!==null&&(v.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===vr&&Tm(w)===v.type)?(y=r(v,S.props),y.ref=Lo(h,v,S),y.return=h,y):(y=rc(S.type,S.key,S.props,null,h.mode,y),y.ref=Lo(h,v,S),y.return=h,y)}function c(h,v,S,y){return v===null||v.tag!==4||v.stateNode.containerInfo!==S.containerInfo||v.stateNode.implementation!==S.implementation?(v=zu(S,h.mode,y),v.return=h,v):(v=r(v,S.children||[]),v.return=h,v)}function u(h,v,S,y,w){return v===null||v.tag!==7?(v=ss(S,h.mode,y,w),v.return=h,v):(v=r(v,S),v.return=h,v)}function d(h,v,S){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Bu(""+v,h.mode,S),v.return=h,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Za:return S=rc(v.type,v.key,v.props,null,h.mode,S),S.ref=Lo(h,null,v),S.return=h,S;case Os:return v=zu(v,h.mode,S),v.return=h,v;case vr:var y=v._init;return d(h,y(v._payload),S)}if(qo(v)||Ao(v))return v=ss(v,h.mode,S,null),v.return=h,v;al(h,v)}return null}function f(h,v,S,y){var w=v!==null?v.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return w!==null?null:a(h,v,""+S,y);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Za:return S.key===w?l(h,v,S,y):null;case Os:return S.key===w?c(h,v,S,y):null;case vr:return w=S._init,f(h,v,w(S._payload),y)}if(qo(S)||Ao(S))return w!==null?null:u(h,v,S,y,null);al(h,S)}return null}function p(h,v,S,y,w){if(typeof y=="string"&&y!==""||typeof y=="number")return h=h.get(S)||null,a(v,h,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Za:return h=h.get(y.key===null?S:y.key)||null,l(v,h,y,w);case Os:return h=h.get(y.key===null?S:y.key)||null,c(v,h,y,w);case vr:var A=y._init;return p(h,v,S,A(y._payload),w)}if(qo(y)||Ao(y))return h=h.get(S)||null,u(v,h,y,w,null);al(v,y)}return null}function m(h,v,S,y){for(var w=null,A=null,_=v,x=v=0,b=null;_!==null&&x<S.length;x++){_.index>x?(b=_,_=null):b=_.sibling;var T=f(h,_,S[x],y);if(T===null){_===null&&(_=b);break}n&&_&&T.alternate===null&&e(h,_),v=s(T,v,x),A===null?w=T:A.sibling=T,A=T,_=b}if(x===S.length)return t(h,_),Lt&&Qr(h,x),w;if(_===null){for(;x<S.length;x++)_=d(h,S[x],y),_!==null&&(v=s(_,v,x),A===null?w=_:A.sibling=_,A=_);return Lt&&Qr(h,x),w}for(_=i(h,_);x<S.length;x++)b=p(_,h,x,S[x],y),b!==null&&(n&&b.alternate!==null&&_.delete(b.key===null?x:b.key),v=s(b,v,x),A===null?w=b:A.sibling=b,A=b);return n&&_.forEach(function(P){return e(h,P)}),Lt&&Qr(h,x),w}function M(h,v,S,y){var w=Ao(S);if(typeof w!="function")throw Error(ye(150));if(S=w.call(S),S==null)throw Error(ye(151));for(var A=w=null,_=v,x=v=0,b=null,T=S.next();_!==null&&!T.done;x++,T=S.next()){_.index>x?(b=_,_=null):b=_.sibling;var P=f(h,_,T.value,y);if(P===null){_===null&&(_=b);break}n&&_&&P.alternate===null&&e(h,_),v=s(P,v,x),A===null?w=P:A.sibling=P,A=P,_=b}if(T.done)return t(h,_),Lt&&Qr(h,x),w;if(_===null){for(;!T.done;x++,T=S.next())T=d(h,T.value,y),T!==null&&(v=s(T,v,x),A===null?w=T:A.sibling=T,A=T);return Lt&&Qr(h,x),w}for(_=i(h,_);!T.done;x++,T=S.next())T=p(_,h,x,T.value,y),T!==null&&(n&&T.alternate!==null&&_.delete(T.key===null?x:T.key),v=s(T,v,x),A===null?w=T:A.sibling=T,A=T);return n&&_.forEach(function(I){return e(h,I)}),Lt&&Qr(h,x),w}function g(h,v,S,y){if(typeof S=="object"&&S!==null&&S.type===Fs&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Za:e:{for(var w=S.key,A=v;A!==null;){if(A.key===w){if(w=S.type,w===Fs){if(A.tag===7){t(h,A.sibling),v=r(A,S.props.children),v.return=h,h=v;break e}}else if(A.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===vr&&Tm(w)===A.type){t(h,A.sibling),v=r(A,S.props),v.ref=Lo(h,A,S),v.return=h,h=v;break e}t(h,A);break}else e(h,A);A=A.sibling}S.type===Fs?(v=ss(S.props.children,h.mode,y,S.key),v.return=h,h=v):(y=rc(S.type,S.key,S.props,null,h.mode,y),y.ref=Lo(h,v,S),y.return=h,h=y)}return o(h);case Os:e:{for(A=S.key;v!==null;){if(v.key===A)if(v.tag===4&&v.stateNode.containerInfo===S.containerInfo&&v.stateNode.implementation===S.implementation){t(h,v.sibling),v=r(v,S.children||[]),v.return=h,h=v;break e}else{t(h,v);break}else e(h,v);v=v.sibling}v=zu(S,h.mode,y),v.return=h,h=v}return o(h);case vr:return A=S._init,g(h,v,A(S._payload),y)}if(qo(S))return m(h,v,S,y);if(Ao(S))return M(h,v,S,y);al(h,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,v!==null&&v.tag===6?(t(h,v.sibling),v=r(v,S),v.return=h,h=v):(t(h,v),v=Bu(S,h.mode,y),v.return=h,h=v),o(h)):t(h,v)}return g}var oo=Zv(!0),Jv=Zv(!1),Ac=zr(null),Rc=null,Xs=null,Bd=null;function zd(){Bd=Xs=Rc=null}function Hd(n){var e=Ac.current;bt(Ac),n._currentValue=e}function sh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function js(n,e){Rc=n,Bd=Xs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Pn=!0),n.firstContext=null)}function ei(n){var e=n._currentValue;if(Bd!==n)if(n={context:n,memoizedValue:e,next:null},Xs===null){if(Rc===null)throw Error(ye(308));Xs=n,Rc.dependencies={lanes:0,firstContext:n}}else Xs=Xs.next=n;return e}var ts=null;function Gd(n){ts===null?ts=[n]:ts.push(n)}function Qv(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Gd(e)):(t.next=r.next,r.next=t),e.interleaved=t,ar(n,i)}function ar(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var _r=!1;function Vd(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function jv(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function tr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Lr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,dt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,ar(n,t)}return r=i.interleaved,r===null?(e.next=e,Gd(i)):(e.next=r.next,r.next=e),i.interleaved=e,ar(n,t)}function Ql(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Cd(n,t)}}function Am(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Cc(n,e,t,i){var r=n.updateQueue;_r=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;o=0,u=c=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,M=a;switch(f=e,p=t,M.tag){case 1:if(m=M.payload,typeof m=="function"){d=m.call(p,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=M.payload,f=typeof m=="function"?m.call(p,d,f):m,f==null)break e;d=Ft({},d,f);break e;case 2:_r=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=d):u=u.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(l=d),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);cs|=o,n.lanes=o,n.memoizedState=d}}function Rm(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(ye(191,r));r.call(i)}}}var Wa={},Li=zr(Wa),wa=zr(Wa),Ta=zr(Wa);function ns(n){if(n===Wa)throw Error(ye(174));return n}function Wd(n,e){switch(At(Ta,e),At(wa,n),At(Li,Wa),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Bf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Bf(e,n)}bt(Li),At(Li,e)}function ao(){bt(Li),bt(wa),bt(Ta)}function e_(n){ns(Ta.current);var e=ns(Li.current),t=Bf(e,n.type);e!==t&&(At(wa,n),At(Li,t))}function Xd(n){wa.current===n&&(bt(Li),bt(wa))}var It=zr(0);function bc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Iu=[];function qd(){for(var n=0;n<Iu.length;n++)Iu[n]._workInProgressVersionPrimary=null;Iu.length=0}var jl=cr.ReactCurrentDispatcher,Du=cr.ReactCurrentBatchConfig,ls=0,Ot=null,Yt=null,en=null,Pc=!1,oa=!1,Aa=0,nM=0;function fn(){throw Error(ye(321))}function Yd(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!yi(n[t],e[t]))return!1;return!0}function $d(n,e,t,i,r,s){if(ls=s,Ot=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,jl.current=n===null||n.memoizedState===null?oM:aM,n=t(i,r),oa){s=0;do{if(oa=!1,Aa=0,25<=s)throw Error(ye(301));s+=1,en=Yt=null,e.updateQueue=null,jl.current=lM,n=t(i,r)}while(oa)}if(jl.current=Lc,e=Yt!==null&&Yt.next!==null,ls=0,en=Yt=Ot=null,Pc=!1,e)throw Error(ye(300));return n}function Kd(){var n=Aa!==0;return Aa=0,n}function Ti(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?Ot.memoizedState=en=n:en=en.next=n,en}function ti(){if(Yt===null){var n=Ot.alternate;n=n!==null?n.memoizedState:null}else n=Yt.next;var e=en===null?Ot.memoizedState:en.next;if(e!==null)en=e,Yt=n;else{if(n===null)throw Error(ye(310));Yt=n,n={memoizedState:Yt.memoizedState,baseState:Yt.baseState,baseQueue:Yt.baseQueue,queue:Yt.queue,next:null},en===null?Ot.memoizedState=en=n:en=en.next=n}return en}function Ra(n,e){return typeof e=="function"?e(n):e}function Uu(n){var e=ti(),t=e.queue;if(t===null)throw Error(ye(311));t.lastRenderedReducer=n;var i=Yt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((ls&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var d={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=d,o=i):l=l.next=d,Ot.lanes|=u,cs|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,yi(i,e.memoizedState)||(Pn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ot.lanes|=s,cs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Ou(n){var e=ti(),t=e.queue;if(t===null)throw Error(ye(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);yi(s,e.memoizedState)||(Pn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function t_(){}function n_(n,e){var t=Ot,i=ti(),r=e(),s=!yi(i.memoizedState,r);if(s&&(i.memoizedState=r,Pn=!0),i=i.queue,Zd(s_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||en!==null&&en.memoizedState.tag&1){if(t.flags|=2048,Ca(9,r_.bind(null,t,i,r,e),void 0,null),tn===null)throw Error(ye(349));ls&30||i_(t,e,r)}return r}function i_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function r_(n,e,t,i){e.value=t,e.getSnapshot=i,o_(e)&&a_(n)}function s_(n,e,t){return t(function(){o_(e)&&a_(n)})}function o_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!yi(n,t)}catch{return!0}}function a_(n){var e=ar(n,1);e!==null&&_i(e,n,1,-1)}function Cm(n){var e=Ti();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:n},e.queue=n,n=n.dispatch=sM.bind(null,Ot,n),[e.memoizedState,n]}function Ca(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function l_(){return ti().memoizedState}function ec(n,e,t,i){var r=Ti();Ot.flags|=n,r.memoizedState=Ca(1|e,t,void 0,i===void 0?null:i)}function eu(n,e,t,i){var r=ti();i=i===void 0?null:i;var s=void 0;if(Yt!==null){var o=Yt.memoizedState;if(s=o.destroy,i!==null&&Yd(i,o.deps)){r.memoizedState=Ca(e,t,s,i);return}}Ot.flags|=n,r.memoizedState=Ca(1|e,t,s,i)}function bm(n,e){return ec(8390656,8,n,e)}function Zd(n,e){return eu(2048,8,n,e)}function c_(n,e){return eu(4,2,n,e)}function u_(n,e){return eu(4,4,n,e)}function f_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function h_(n,e,t){return t=t!=null?t.concat([n]):null,eu(4,4,f_.bind(null,e,n),t)}function Jd(){}function d_(n,e){var t=ti();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Yd(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function p_(n,e){var t=ti();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Yd(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function m_(n,e,t){return ls&21?(yi(t,e)||(t=yv(),Ot.lanes|=t,cs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Pn=!0),n.memoizedState=t)}function iM(n,e){var t=xt;xt=t!==0&&4>t?t:4,n(!0);var i=Du.transition;Du.transition={};try{n(!1),e()}finally{xt=t,Du.transition=i}}function g_(){return ti().memoizedState}function rM(n,e,t){var i=Ir(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},v_(n))__(e,t);else if(t=Qv(n,e,t,i),t!==null){var r=En();_i(t,n,i,r),x_(t,e,i)}}function sM(n,e,t){var i=Ir(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(v_(n))__(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,yi(a,o)){var l=e.interleaved;l===null?(r.next=r,Gd(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Qv(n,e,r,i),t!==null&&(r=En(),_i(t,n,i,r),x_(t,e,i))}}function v_(n){var e=n.alternate;return n===Ot||e!==null&&e===Ot}function __(n,e){oa=Pc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function x_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Cd(n,t)}}var Lc={readContext:ei,useCallback:fn,useContext:fn,useEffect:fn,useImperativeHandle:fn,useInsertionEffect:fn,useLayoutEffect:fn,useMemo:fn,useReducer:fn,useRef:fn,useState:fn,useDebugValue:fn,useDeferredValue:fn,useTransition:fn,useMutableSource:fn,useSyncExternalStore:fn,useId:fn,unstable_isNewReconciler:!1},oM={readContext:ei,useCallback:function(n,e){return Ti().memoizedState=[n,e===void 0?null:e],n},useContext:ei,useEffect:bm,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,ec(4194308,4,f_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return ec(4194308,4,n,e)},useInsertionEffect:function(n,e){return ec(4,2,n,e)},useMemo:function(n,e){var t=Ti();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Ti();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=rM.bind(null,Ot,n),[i.memoizedState,n]},useRef:function(n){var e=Ti();return n={current:n},e.memoizedState=n},useState:Cm,useDebugValue:Jd,useDeferredValue:function(n){return Ti().memoizedState=n},useTransition:function(){var n=Cm(!1),e=n[0];return n=iM.bind(null,n[1]),Ti().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ot,r=Ti();if(Lt){if(t===void 0)throw Error(ye(407));t=t()}else{if(t=e(),tn===null)throw Error(ye(349));ls&30||i_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,bm(s_.bind(null,i,s,n),[n]),i.flags|=2048,Ca(9,r_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Ti(),e=tn.identifierPrefix;if(Lt){var t=ji,i=Qi;t=(i&~(1<<32-vi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Aa++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=nM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},aM={readContext:ei,useCallback:d_,useContext:ei,useEffect:Zd,useImperativeHandle:h_,useInsertionEffect:c_,useLayoutEffect:u_,useMemo:p_,useReducer:Uu,useRef:l_,useState:function(){return Uu(Ra)},useDebugValue:Jd,useDeferredValue:function(n){var e=ti();return m_(e,Yt.memoizedState,n)},useTransition:function(){var n=Uu(Ra)[0],e=ti().memoizedState;return[n,e]},useMutableSource:t_,useSyncExternalStore:n_,useId:g_,unstable_isNewReconciler:!1},lM={readContext:ei,useCallback:d_,useContext:ei,useEffect:Zd,useImperativeHandle:h_,useInsertionEffect:c_,useLayoutEffect:u_,useMemo:p_,useReducer:Ou,useRef:l_,useState:function(){return Ou(Ra)},useDebugValue:Jd,useDeferredValue:function(n){var e=ti();return Yt===null?e.memoizedState=n:m_(e,Yt.memoizedState,n)},useTransition:function(){var n=Ou(Ra)[0],e=ti().memoizedState;return[n,e]},useMutableSource:t_,useSyncExternalStore:n_,useId:g_,unstable_isNewReconciler:!1};function ui(n,e){if(n&&n.defaultProps){e=Ft({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function oh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Ft({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var tu={isMounted:function(n){return(n=n._reactInternals)?vs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=En(),r=Ir(n),s=tr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Lr(n,s,r),e!==null&&(_i(e,n,r,i),Ql(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=En(),r=Ir(n),s=tr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Lr(n,s,r),e!==null&&(_i(e,n,r,i),Ql(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=En(),i=Ir(n),r=tr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Lr(n,r,i),e!==null&&(_i(e,n,i,t),Ql(e,n,i))}};function Pm(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!ya(t,i)||!ya(r,s):!0}function y_(n,e,t){var i=!1,r=Fr,s=e.contextType;return typeof s=="object"&&s!==null?s=ei(s):(r=In(e)?os:vn.current,i=e.contextTypes,s=(i=i!=null)?ro(n,r):Fr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=tu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Lm(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&tu.enqueueReplaceState(e,e.state,null)}function ah(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Vd(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ei(s):(s=In(e)?os:vn.current,r.context=ro(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(oh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&tu.enqueueReplaceState(r,r.state,null),Cc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function lo(n,e){try{var t="",i=e;do t+=Oy(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Fu(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function lh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var cM=typeof WeakMap=="function"?WeakMap:Map;function S_(n,e,t){t=tr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Ic||(Ic=!0,_h=i),lh(n,e)},t}function M_(n,e,t){t=tr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){lh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){lh(n,e),typeof i!="function"&&(Nr===null?Nr=new Set([this]):Nr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function Nm(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new cM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=EM.bind(null,n,e,t),e.then(n,n))}function Im(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Dm(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=tr(-1,1),e.tag=2,Lr(t,e,1))),t.lanes|=1),n)}var uM=cr.ReactCurrentOwner,Pn=!1;function Mn(n,e,t,i){e.child=n===null?Jv(e,null,t,i):oo(e,n.child,t,i)}function Um(n,e,t,i,r){t=t.render;var s=e.ref;return js(e,r),i=$d(n,e,t,i,s,r),t=Kd(),n!==null&&!Pn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,lr(n,e,r)):(Lt&&t&&Od(e),e.flags|=1,Mn(n,e,i,r),e.child)}function Om(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!sp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,E_(n,e,s,i,r)):(n=rc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:ya,t(o,i)&&n.ref===e.ref)return lr(n,e,r)}return e.flags|=1,n=Dr(s,i),n.ref=e.ref,n.return=e,e.child=n}function E_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(ya(s,i)&&n.ref===e.ref)if(Pn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Pn=!0);else return e.lanes=n.lanes,lr(n,e,r)}return ch(n,e,t,i,r)}function w_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},At(Ys,zn),zn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,At(Ys,zn),zn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,At(Ys,zn),zn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,At(Ys,zn),zn|=i;return Mn(n,e,r,t),e.child}function T_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function ch(n,e,t,i,r){var s=In(t)?os:vn.current;return s=ro(e,s),js(e,r),t=$d(n,e,t,i,s,r),i=Kd(),n!==null&&!Pn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,lr(n,e,r)):(Lt&&i&&Od(e),e.flags|=1,Mn(n,e,t,r),e.child)}function Fm(n,e,t,i,r){if(In(t)){var s=!0;Ec(e)}else s=!1;if(js(e,r),e.stateNode===null)tc(n,e),y_(e,t,i),ah(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=ei(c):(c=In(t)?os:vn.current,c=ro(e,c));var u=t.getDerivedStateFromProps,d=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&Lm(e,o,i,c),_r=!1;var f=e.memoizedState;o.state=f,Cc(e,i,o,r),l=e.memoizedState,a!==i||f!==l||Nn.current||_r?(typeof u=="function"&&(oh(e,t,u,i),l=e.memoizedState),(a=_r||Pm(e,t,a,i,f,l,c))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,jv(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:ui(e.type,a),o.props=c,d=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=ei(l):(l=In(t)?os:vn.current,l=ro(e,l));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||f!==l)&&Lm(e,o,i,l),_r=!1,f=e.memoizedState,o.state=f,Cc(e,i,o,r);var m=e.memoizedState;a!==d||f!==m||Nn.current||_r?(typeof p=="function"&&(oh(e,t,p,i),m=e.memoizedState),(c=_r||Pm(e,t,c,i,f,m,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return uh(n,e,t,i,s,r)}function uh(n,e,t,i,r,s){T_(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Mm(e,t,!1),lr(n,e,s);i=e.stateNode,uM.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=oo(e,n.child,null,s),e.child=oo(e,null,a,s)):Mn(n,e,a,s),e.memoizedState=i.state,r&&Mm(e,t,!0),e.child}function A_(n){var e=n.stateNode;e.pendingContext?Sm(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Sm(n,e.context,!1),Wd(n,e.containerInfo)}function km(n,e,t,i,r){return so(),kd(r),e.flags|=256,Mn(n,e,t,i),e.child}var fh={dehydrated:null,treeContext:null,retryLane:0};function hh(n){return{baseLanes:n,cachePool:null,transitions:null}}function R_(n,e,t){var i=e.pendingProps,r=It.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),At(It,r&1),n===null)return rh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=ru(o,i,0,null),n=ss(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=hh(t),e.memoizedState=fh,n):Qd(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return fM(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Dr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Dr(a,s):(s=ss(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?hh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=fh,i}return s=n.child,n=s.sibling,i=Dr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Qd(n,e){return e=ru({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function ll(n,e,t,i){return i!==null&&kd(i),oo(e,n.child,null,t),n=Qd(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function fM(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Fu(Error(ye(422))),ll(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=ru({mode:"visible",children:i.children},r,0,null),s=ss(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&oo(e,n.child,null,o),e.child.memoizedState=hh(o),e.memoizedState=fh,s);if(!(e.mode&1))return ll(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ye(419)),i=Fu(s,i,void 0),ll(n,e,o,i)}if(a=(o&n.childLanes)!==0,Pn||a){if(i=tn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,ar(n,r),_i(i,n,r,-1))}return rp(),i=Fu(Error(ye(421))),ll(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=wM.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Vn=Pr(r.nextSibling),Wn=e,Lt=!0,hi=null,n!==null&&(Zn[Jn++]=Qi,Zn[Jn++]=ji,Zn[Jn++]=as,Qi=n.id,ji=n.overflow,as=e),e=Qd(e,i.children),e.flags|=4096,e)}function Bm(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),sh(n.return,e,t)}function ku(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function C_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Mn(n,e,i.children,t),i=It.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Bm(n,t,e);else if(n.tag===19)Bm(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(At(It,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&bc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),ku(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&bc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}ku(e,!0,t,null,s);break;case"together":ku(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function tc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function lr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),cs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(ye(153));if(e.child!==null){for(n=e.child,t=Dr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Dr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function hM(n,e,t){switch(e.tag){case 3:A_(e),so();break;case 5:e_(e);break;case 1:In(e.type)&&Ec(e);break;case 4:Wd(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;At(Ac,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(At(It,It.current&1),e.flags|=128,null):t&e.child.childLanes?R_(n,e,t):(At(It,It.current&1),n=lr(n,e,t),n!==null?n.sibling:null);At(It,It.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return C_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),At(It,It.current),i)break;return null;case 22:case 23:return e.lanes=0,w_(n,e,t)}return lr(n,e,t)}var b_,dh,P_,L_;b_=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};dh=function(){};P_=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ns(Li.current);var s=null;switch(t){case"input":r=Uf(n,r),i=Uf(n,i),s=[];break;case"select":r=Ft({},r,{value:void 0}),i=Ft({},i,{value:void 0}),s=[];break;case"textarea":r=kf(n,r),i=kf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Sc)}zf(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(da.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(da.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Rt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};L_=function(n,e,t,i){t!==i&&(e.flags|=4)};function No(n,e){if(!Lt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function hn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function dM(n,e,t){var i=e.pendingProps;switch(Fd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return hn(e),null;case 1:return In(e.type)&&Mc(),hn(e),null;case 3:return i=e.stateNode,ao(),bt(Nn),bt(vn),qd(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(ol(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,hi!==null&&(Sh(hi),hi=null))),dh(n,e),hn(e),null;case 5:Xd(e);var r=ns(Ta.current);if(t=e.type,n!==null&&e.stateNode!=null)P_(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ye(166));return hn(e),null}if(n=ns(Li.current),ol(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Ri]=e,i[Ea]=s,n=(e.mode&1)!==0,t){case"dialog":Rt("cancel",i),Rt("close",i);break;case"iframe":case"object":case"embed":Rt("load",i);break;case"video":case"audio":for(r=0;r<$o.length;r++)Rt($o[r],i);break;case"source":Rt("error",i);break;case"img":case"image":case"link":Rt("error",i),Rt("load",i);break;case"details":Rt("toggle",i);break;case"input":$p(i,s),Rt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Rt("invalid",i);break;case"textarea":Zp(i,s),Rt("invalid",i)}zf(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&sl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&sl(i.textContent,a,n),r=["children",""+a]):da.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Rt("scroll",i)}switch(t){case"input":Ja(i),Kp(i,s,!0);break;case"textarea":Ja(i),Jp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Sc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=sv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Ri]=e,n[Ea]=i,b_(n,e,!1,!1),e.stateNode=n;e:{switch(o=Hf(t,i),t){case"dialog":Rt("cancel",n),Rt("close",n),r=i;break;case"iframe":case"object":case"embed":Rt("load",n),r=i;break;case"video":case"audio":for(r=0;r<$o.length;r++)Rt($o[r],n);r=i;break;case"source":Rt("error",n),r=i;break;case"img":case"image":case"link":Rt("error",n),Rt("load",n),r=i;break;case"details":Rt("toggle",n),r=i;break;case"input":$p(n,i),r=Uf(n,i),Rt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Ft({},i,{value:void 0}),Rt("invalid",n);break;case"textarea":Zp(n,i),r=kf(n,i),Rt("invalid",n);break;default:r=i}zf(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?lv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&ov(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&pa(n,l):typeof l=="number"&&pa(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(da.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Rt("scroll",n):l!=null&&Md(n,s,l,o))}switch(t){case"input":Ja(n),Kp(n,i,!1);break;case"textarea":Ja(n),Jp(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Or(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Ks(n,!!i.multiple,s,!1):i.defaultValue!=null&&Ks(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Sc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return hn(e),null;case 6:if(n&&e.stateNode!=null)L_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ye(166));if(t=ns(Ta.current),ns(Li.current),ol(e)){if(i=e.stateNode,t=e.memoizedProps,i[Ri]=e,(s=i.nodeValue!==t)&&(n=Wn,n!==null))switch(n.tag){case 3:sl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&sl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Ri]=e,e.stateNode=i}return hn(e),null;case 13:if(bt(It),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Lt&&Vn!==null&&e.mode&1&&!(e.flags&128))Kv(),so(),e.flags|=98560,s=!1;else if(s=ol(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(ye(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ye(317));s[Ri]=e}else so(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;hn(e),s=!1}else hi!==null&&(Sh(hi),hi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||It.current&1?$t===0&&($t=3):rp())),e.updateQueue!==null&&(e.flags|=4),hn(e),null);case 4:return ao(),dh(n,e),n===null&&Sa(e.stateNode.containerInfo),hn(e),null;case 10:return Hd(e.type._context),hn(e),null;case 17:return In(e.type)&&Mc(),hn(e),null;case 19:if(bt(It),s=e.memoizedState,s===null)return hn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)No(s,!1);else{if($t!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=bc(n),o!==null){for(e.flags|=128,No(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return At(It,It.current&1|2),e.child}n=n.sibling}s.tail!==null&&Ht()>co&&(e.flags|=128,i=!0,No(s,!1),e.lanes=4194304)}else{if(!i)if(n=bc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),No(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Lt)return hn(e),null}else 2*Ht()-s.renderingStartTime>co&&t!==1073741824&&(e.flags|=128,i=!0,No(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ht(),e.sibling=null,t=It.current,At(It,i?t&1|2:t&1),e):(hn(e),null);case 22:case 23:return ip(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?zn&1073741824&&(hn(e),e.subtreeFlags&6&&(e.flags|=8192)):hn(e),null;case 24:return null;case 25:return null}throw Error(ye(156,e.tag))}function pM(n,e){switch(Fd(e),e.tag){case 1:return In(e.type)&&Mc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ao(),bt(Nn),bt(vn),qd(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Xd(e),null;case 13:if(bt(It),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ye(340));so()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return bt(It),null;case 4:return ao(),null;case 10:return Hd(e.type._context),null;case 22:case 23:return ip(),null;case 24:return null;default:return null}}var cl=!1,mn=!1,mM=typeof WeakSet=="function"?WeakSet:Set,ke=null;function qs(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){kt(n,e,i)}else t.current=null}function ph(n,e,t){try{t()}catch(i){kt(n,e,i)}}var zm=!1;function gM(n,e){if(Jf=_c,n=Ov(),Ud(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,d=n,f=null;t:for(;;){for(var p;d!==t||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(l=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(p=d.firstChild)!==null;)f=d,d=p;for(;;){if(d===n)break t;if(f===t&&++c===r&&(a=o),f===s&&++u===i&&(l=o),(p=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Qf={focusedElem:n,selectionRange:t},_c=!1,ke=e;ke!==null;)if(e=ke,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,ke=n;else for(;ke!==null;){e=ke;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var M=m.memoizedProps,g=m.memoizedState,h=e.stateNode,v=h.getSnapshotBeforeUpdate(e.elementType===e.type?M:ui(e.type,M),g);h.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ye(163))}}catch(y){kt(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,ke=n;break}ke=e.return}return m=zm,zm=!1,m}function aa(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&ph(e,t,s)}r=r.next}while(r!==i)}}function nu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function mh(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function N_(n){var e=n.alternate;e!==null&&(n.alternate=null,N_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Ri],delete e[Ea],delete e[th],delete e[QS],delete e[jS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function I_(n){return n.tag===5||n.tag===3||n.tag===4}function Hm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||I_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function gh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Sc));else if(i!==4&&(n=n.child,n!==null))for(gh(n,e,t),n=n.sibling;n!==null;)gh(n,e,t),n=n.sibling}function vh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(vh(n,e,t),n=n.sibling;n!==null;)vh(n,e,t),n=n.sibling}var rn=null,fi=!1;function fr(n,e,t){for(t=t.child;t!==null;)D_(n,e,t),t=t.sibling}function D_(n,e,t){if(Pi&&typeof Pi.onCommitFiberUnmount=="function")try{Pi.onCommitFiberUnmount($c,t)}catch{}switch(t.tag){case 5:mn||qs(t,e);case 6:var i=rn,r=fi;rn=null,fr(n,e,t),rn=i,fi=r,rn!==null&&(fi?(n=rn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):rn.removeChild(t.stateNode));break;case 18:rn!==null&&(fi?(n=rn,t=t.stateNode,n.nodeType===8?Lu(n.parentNode,t):n.nodeType===1&&Lu(n,t),_a(n)):Lu(rn,t.stateNode));break;case 4:i=rn,r=fi,rn=t.stateNode.containerInfo,fi=!0,fr(n,e,t),rn=i,fi=r;break;case 0:case 11:case 14:case 15:if(!mn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&ph(t,e,o),r=r.next}while(r!==i)}fr(n,e,t);break;case 1:if(!mn&&(qs(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){kt(t,e,a)}fr(n,e,t);break;case 21:fr(n,e,t);break;case 22:t.mode&1?(mn=(i=mn)||t.memoizedState!==null,fr(n,e,t),mn=i):fr(n,e,t);break;default:fr(n,e,t)}}function Gm(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new mM),e.forEach(function(i){var r=TM.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function oi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:rn=a.stateNode,fi=!1;break e;case 3:rn=a.stateNode.containerInfo,fi=!0;break e;case 4:rn=a.stateNode.containerInfo,fi=!0;break e}a=a.return}if(rn===null)throw Error(ye(160));D_(s,o,r),rn=null,fi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){kt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)U_(e,n),e=e.sibling}function U_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(oi(e,n),Mi(n),i&4){try{aa(3,n,n.return),nu(3,n)}catch(M){kt(n,n.return,M)}try{aa(5,n,n.return)}catch(M){kt(n,n.return,M)}}break;case 1:oi(e,n),Mi(n),i&512&&t!==null&&qs(t,t.return);break;case 5:if(oi(e,n),Mi(n),i&512&&t!==null&&qs(t,t.return),n.flags&32){var r=n.stateNode;try{pa(r,"")}catch(M){kt(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&iv(r,s),Hf(a,o);var c=Hf(a,s);for(o=0;o<l.length;o+=2){var u=l[o],d=l[o+1];u==="style"?lv(r,d):u==="dangerouslySetInnerHTML"?ov(r,d):u==="children"?pa(r,d):Md(r,u,d,c)}switch(a){case"input":Of(r,s);break;case"textarea":rv(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Ks(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?Ks(r,!!s.multiple,s.defaultValue,!0):Ks(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ea]=s}catch(M){kt(n,n.return,M)}}break;case 6:if(oi(e,n),Mi(n),i&4){if(n.stateNode===null)throw Error(ye(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){kt(n,n.return,M)}}break;case 3:if(oi(e,n),Mi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{_a(e.containerInfo)}catch(M){kt(n,n.return,M)}break;case 4:oi(e,n),Mi(n);break;case 13:oi(e,n),Mi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(tp=Ht())),i&4&&Gm(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(mn=(c=mn)||u,oi(e,n),mn=c):oi(e,n),Mi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(ke=n,u=n.child;u!==null;){for(d=ke=u;ke!==null;){switch(f=ke,p=f.child,f.tag){case 0:case 11:case 14:case 15:aa(4,f,f.return);break;case 1:qs(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(M){kt(i,t,M)}}break;case 5:qs(f,f.return);break;case 22:if(f.memoizedState!==null){Wm(d);continue}}p!==null?(p.return=f,ke=p):Wm(d)}u=u.sibling}e:for(u=null,d=n;;){if(d.tag===5){if(u===null){u=d;try{r=d.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=av("display",o))}catch(M){kt(n,n.return,M)}}}else if(d.tag===6){if(u===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(M){kt(n,n.return,M)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;u===d&&(u=null),d=d.return}u===d&&(u=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:oi(e,n),Mi(n),i&4&&Gm(n);break;case 21:break;default:oi(e,n),Mi(n)}}function Mi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(I_(t)){var i=t;break e}t=t.return}throw Error(ye(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(pa(r,""),i.flags&=-33);var s=Hm(n);vh(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Hm(n);gh(n,a,o);break;default:throw Error(ye(161))}}catch(l){kt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function vM(n,e,t){ke=n,O_(n)}function O_(n,e,t){for(var i=(n.mode&1)!==0;ke!==null;){var r=ke,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||cl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||mn;a=cl;var c=mn;if(cl=o,(mn=l)&&!c)for(ke=r;ke!==null;)o=ke,l=o.child,o.tag===22&&o.memoizedState!==null?Xm(r):l!==null?(l.return=o,ke=l):Xm(r);for(;s!==null;)ke=s,O_(s),s=s.sibling;ke=r,cl=a,mn=c}Vm(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ke=s):Vm(n)}}function Vm(n){for(;ke!==null;){var e=ke;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:mn||nu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!mn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:ui(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Rm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Rm(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var d=u.dehydrated;d!==null&&_a(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ye(163))}mn||e.flags&512&&mh(e)}catch(f){kt(e,e.return,f)}}if(e===n){ke=null;break}if(t=e.sibling,t!==null){t.return=e.return,ke=t;break}ke=e.return}}function Wm(n){for(;ke!==null;){var e=ke;if(e===n){ke=null;break}var t=e.sibling;if(t!==null){t.return=e.return,ke=t;break}ke=e.return}}function Xm(n){for(;ke!==null;){var e=ke;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{nu(4,e)}catch(l){kt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){kt(e,r,l)}}var s=e.return;try{mh(e)}catch(l){kt(e,s,l)}break;case 5:var o=e.return;try{mh(e)}catch(l){kt(e,o,l)}}}catch(l){kt(e,e.return,l)}if(e===n){ke=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ke=a;break}ke=e.return}}var _M=Math.ceil,Nc=cr.ReactCurrentDispatcher,jd=cr.ReactCurrentOwner,jn=cr.ReactCurrentBatchConfig,dt=0,tn=null,qt=null,on=0,zn=0,Ys=zr(0),$t=0,ba=null,cs=0,iu=0,ep=0,la=null,bn=null,tp=0,co=1/0,$i=null,Ic=!1,_h=null,Nr=null,ul=!1,Er=null,Dc=0,ca=0,xh=null,nc=-1,ic=0;function En(){return dt&6?Ht():nc!==-1?nc:nc=Ht()}function Ir(n){return n.mode&1?dt&2&&on!==0?on&-on:tM.transition!==null?(ic===0&&(ic=yv()),ic):(n=xt,n!==0||(n=window.event,n=n===void 0?16:Rv(n.type)),n):1}function _i(n,e,t,i){if(50<ca)throw ca=0,xh=null,Error(ye(185));Ha(n,t,i),(!(dt&2)||n!==tn)&&(n===tn&&(!(dt&2)&&(iu|=t),$t===4&&Sr(n,on)),Dn(n,i),t===1&&dt===0&&!(e.mode&1)&&(co=Ht()+500,jc&&Hr()))}function Dn(n,e){var t=n.callbackNode;tS(n,e);var i=vc(n,n===tn?on:0);if(i===0)t!==null&&em(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&em(t),e===1)n.tag===0?eM(qm.bind(null,n)):qv(qm.bind(null,n)),ZS(function(){!(dt&6)&&Hr()}),t=null;else{switch(Sv(i)){case 1:t=Rd;break;case 4:t=_v;break;case 16:t=gc;break;case 536870912:t=xv;break;default:t=gc}t=W_(t,F_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function F_(n,e){if(nc=-1,ic=0,dt&6)throw Error(ye(327));var t=n.callbackNode;if(eo()&&n.callbackNode!==t)return null;var i=vc(n,n===tn?on:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Uc(n,i);else{e=i;var r=dt;dt|=2;var s=B_();(tn!==n||on!==e)&&($i=null,co=Ht()+500,rs(n,e));do try{SM();break}catch(a){k_(n,a)}while(!0);zd(),Nc.current=s,dt=r,qt!==null?e=0:(tn=null,on=0,e=$t)}if(e!==0){if(e===2&&(r=qf(n),r!==0&&(i=r,e=yh(n,r))),e===1)throw t=ba,rs(n,0),Sr(n,i),Dn(n,Ht()),t;if(e===6)Sr(n,i);else{if(r=n.current.alternate,!(i&30)&&!xM(r)&&(e=Uc(n,i),e===2&&(s=qf(n),s!==0&&(i=s,e=yh(n,s))),e===1))throw t=ba,rs(n,0),Sr(n,i),Dn(n,Ht()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(ye(345));case 2:jr(n,bn,$i);break;case 3:if(Sr(n,i),(i&130023424)===i&&(e=tp+500-Ht(),10<e)){if(vc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){En(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=eh(jr.bind(null,n,bn,$i),e);break}jr(n,bn,$i);break;case 4:if(Sr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-vi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Ht()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*_M(i/1960))-i,10<i){n.timeoutHandle=eh(jr.bind(null,n,bn,$i),i);break}jr(n,bn,$i);break;case 5:jr(n,bn,$i);break;default:throw Error(ye(329))}}}return Dn(n,Ht()),n.callbackNode===t?F_.bind(null,n):null}function yh(n,e){var t=la;return n.current.memoizedState.isDehydrated&&(rs(n,e).flags|=256),n=Uc(n,e),n!==2&&(e=bn,bn=t,e!==null&&Sh(e)),n}function Sh(n){bn===null?bn=n:bn.push.apply(bn,n)}function xM(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!yi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Sr(n,e){for(e&=~ep,e&=~iu,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-vi(e),i=1<<t;n[t]=-1,e&=~i}}function qm(n){if(dt&6)throw Error(ye(327));eo();var e=vc(n,0);if(!(e&1))return Dn(n,Ht()),null;var t=Uc(n,e);if(n.tag!==0&&t===2){var i=qf(n);i!==0&&(e=i,t=yh(n,i))}if(t===1)throw t=ba,rs(n,0),Sr(n,e),Dn(n,Ht()),t;if(t===6)throw Error(ye(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,jr(n,bn,$i),Dn(n,Ht()),null}function np(n,e){var t=dt;dt|=1;try{return n(e)}finally{dt=t,dt===0&&(co=Ht()+500,jc&&Hr())}}function us(n){Er!==null&&Er.tag===0&&!(dt&6)&&eo();var e=dt;dt|=1;var t=jn.transition,i=xt;try{if(jn.transition=null,xt=1,n)return n()}finally{xt=i,jn.transition=t,dt=e,!(dt&6)&&Hr()}}function ip(){zn=Ys.current,bt(Ys)}function rs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,KS(t)),qt!==null)for(t=qt.return;t!==null;){var i=t;switch(Fd(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Mc();break;case 3:ao(),bt(Nn),bt(vn),qd();break;case 5:Xd(i);break;case 4:ao();break;case 13:bt(It);break;case 19:bt(It);break;case 10:Hd(i.type._context);break;case 22:case 23:ip()}t=t.return}if(tn=n,qt=n=Dr(n.current,null),on=zn=e,$t=0,ba=null,ep=iu=cs=0,bn=la=null,ts!==null){for(e=0;e<ts.length;e++)if(t=ts[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}ts=null}return n}function k_(n,e){do{var t=qt;try{if(zd(),jl.current=Lc,Pc){for(var i=Ot.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Pc=!1}if(ls=0,en=Yt=Ot=null,oa=!1,Aa=0,jd.current=null,t===null||t.return===null){$t=1,ba=e,qt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=on,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,d=u.tag;if(!(u.mode&1)&&(d===0||d===11||d===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=Im(o);if(p!==null){p.flags&=-257,Dm(p,o,a,s,e),p.mode&1&&Nm(s,c,e),e=p,l=c;var m=e.updateQueue;if(m===null){var M=new Set;M.add(l),e.updateQueue=M}else m.add(l);break e}else{if(!(e&1)){Nm(s,c,e),rp();break e}l=Error(ye(426))}}else if(Lt&&a.mode&1){var g=Im(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),Dm(g,o,a,s,e),kd(lo(l,a));break e}}s=l=lo(l,a),$t!==4&&($t=2),la===null?la=[s]:la.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=S_(s,l,e);Am(s,h);break e;case 1:a=l;var v=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(Nr===null||!Nr.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=M_(s,a,e);Am(s,y);break e}}s=s.return}while(s!==null)}H_(t)}catch(w){e=w,qt===t&&t!==null&&(qt=t=t.return);continue}break}while(!0)}function B_(){var n=Nc.current;return Nc.current=Lc,n===null?Lc:n}function rp(){($t===0||$t===3||$t===2)&&($t=4),tn===null||!(cs&268435455)&&!(iu&268435455)||Sr(tn,on)}function Uc(n,e){var t=dt;dt|=2;var i=B_();(tn!==n||on!==e)&&($i=null,rs(n,e));do try{yM();break}catch(r){k_(n,r)}while(!0);if(zd(),dt=t,Nc.current=i,qt!==null)throw Error(ye(261));return tn=null,on=0,$t}function yM(){for(;qt!==null;)z_(qt)}function SM(){for(;qt!==null&&!qy();)z_(qt)}function z_(n){var e=V_(n.alternate,n,zn);n.memoizedProps=n.pendingProps,e===null?H_(n):qt=e,jd.current=null}function H_(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=pM(t,e),t!==null){t.flags&=32767,qt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{$t=6,qt=null;return}}else if(t=dM(t,e,zn),t!==null){qt=t;return}if(e=e.sibling,e!==null){qt=e;return}qt=e=n}while(e!==null);$t===0&&($t=5)}function jr(n,e,t){var i=xt,r=jn.transition;try{jn.transition=null,xt=1,MM(n,e,t,i)}finally{jn.transition=r,xt=i}return null}function MM(n,e,t,i){do eo();while(Er!==null);if(dt&6)throw Error(ye(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ye(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(nS(n,s),n===tn&&(qt=tn=null,on=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||ul||(ul=!0,W_(gc,function(){return eo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=jn.transition,jn.transition=null;var o=xt;xt=1;var a=dt;dt|=4,jd.current=null,gM(n,t),U_(t,n),GS(Qf),_c=!!Jf,Qf=Jf=null,n.current=t,vM(t),Yy(),dt=a,xt=o,jn.transition=s}else n.current=t;if(ul&&(ul=!1,Er=n,Dc=r),s=n.pendingLanes,s===0&&(Nr=null),Zy(t.stateNode),Dn(n,Ht()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Ic)throw Ic=!1,n=_h,_h=null,n;return Dc&1&&n.tag!==0&&eo(),s=n.pendingLanes,s&1?n===xh?ca++:(ca=0,xh=n):ca=0,Hr(),null}function eo(){if(Er!==null){var n=Sv(Dc),e=jn.transition,t=xt;try{if(jn.transition=null,xt=16>n?16:n,Er===null)var i=!1;else{if(n=Er,Er=null,Dc=0,dt&6)throw Error(ye(331));var r=dt;for(dt|=4,ke=n.current;ke!==null;){var s=ke,o=s.child;if(ke.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(ke=c;ke!==null;){var u=ke;switch(u.tag){case 0:case 11:case 15:aa(8,u,s)}var d=u.child;if(d!==null)d.return=u,ke=d;else for(;ke!==null;){u=ke;var f=u.sibling,p=u.return;if(N_(u),u===c){ke=null;break}if(f!==null){f.return=p,ke=f;break}ke=p}}}var m=s.alternate;if(m!==null){var M=m.child;if(M!==null){m.child=null;do{var g=M.sibling;M.sibling=null,M=g}while(M!==null)}}ke=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ke=o;else e:for(;ke!==null;){if(s=ke,s.flags&2048)switch(s.tag){case 0:case 11:case 15:aa(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,ke=h;break e}ke=s.return}}var v=n.current;for(ke=v;ke!==null;){o=ke;var S=o.child;if(o.subtreeFlags&2064&&S!==null)S.return=o,ke=S;else e:for(o=v;ke!==null;){if(a=ke,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:nu(9,a)}}catch(w){kt(a,a.return,w)}if(a===o){ke=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,ke=y;break e}ke=a.return}}if(dt=r,Hr(),Pi&&typeof Pi.onPostCommitFiberRoot=="function")try{Pi.onPostCommitFiberRoot($c,n)}catch{}i=!0}return i}finally{xt=t,jn.transition=e}}return!1}function Ym(n,e,t){e=lo(t,e),e=S_(n,e,1),n=Lr(n,e,1),e=En(),n!==null&&(Ha(n,1,e),Dn(n,e))}function kt(n,e,t){if(n.tag===3)Ym(n,n,t);else for(;e!==null;){if(e.tag===3){Ym(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Nr===null||!Nr.has(i))){n=lo(t,n),n=M_(e,n,1),e=Lr(e,n,1),n=En(),e!==null&&(Ha(e,1,n),Dn(e,n));break}}e=e.return}}function EM(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=En(),n.pingedLanes|=n.suspendedLanes&t,tn===n&&(on&t)===t&&($t===4||$t===3&&(on&130023424)===on&&500>Ht()-tp?rs(n,0):ep|=t),Dn(n,e)}function G_(n,e){e===0&&(n.mode&1?(e=el,el<<=1,!(el&130023424)&&(el=4194304)):e=1);var t=En();n=ar(n,e),n!==null&&(Ha(n,e,t),Dn(n,t))}function wM(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),G_(n,t)}function TM(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ye(314))}i!==null&&i.delete(e),G_(n,t)}var V_;V_=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Nn.current)Pn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Pn=!1,hM(n,e,t);Pn=!!(n.flags&131072)}else Pn=!1,Lt&&e.flags&1048576&&Yv(e,Tc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;tc(n,e),n=e.pendingProps;var r=ro(e,vn.current);js(e,t),r=$d(null,e,i,n,r,t);var s=Kd();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,In(i)?(s=!0,Ec(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Vd(e),r.updater=tu,e.stateNode=r,r._reactInternals=e,ah(e,i,n,t),e=uh(null,e,i,!0,s,t)):(e.tag=0,Lt&&s&&Od(e),Mn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(tc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=RM(i),n=ui(i,n),r){case 0:e=ch(null,e,i,n,t);break e;case 1:e=Fm(null,e,i,n,t);break e;case 11:e=Um(null,e,i,n,t);break e;case 14:e=Om(null,e,i,ui(i.type,n),t);break e}throw Error(ye(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ui(i,r),ch(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ui(i,r),Fm(n,e,i,r,t);case 3:e:{if(A_(e),n===null)throw Error(ye(387));i=e.pendingProps,s=e.memoizedState,r=s.element,jv(n,e),Cc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=lo(Error(ye(423)),e),e=km(n,e,i,t,r);break e}else if(i!==r){r=lo(Error(ye(424)),e),e=km(n,e,i,t,r);break e}else for(Vn=Pr(e.stateNode.containerInfo.firstChild),Wn=e,Lt=!0,hi=null,t=Jv(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(so(),i===r){e=lr(n,e,t);break e}Mn(n,e,i,t)}e=e.child}return e;case 5:return e_(e),n===null&&rh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,jf(i,r)?o=null:s!==null&&jf(i,s)&&(e.flags|=32),T_(n,e),Mn(n,e,o,t),e.child;case 6:return n===null&&rh(e),null;case 13:return R_(n,e,t);case 4:return Wd(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=oo(e,null,i,t):Mn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ui(i,r),Um(n,e,i,r,t);case 7:return Mn(n,e,e.pendingProps,t),e.child;case 8:return Mn(n,e,e.pendingProps.children,t),e.child;case 12:return Mn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,At(Ac,i._currentValue),i._currentValue=o,s!==null)if(yi(s.value,o)){if(s.children===r.children&&!Nn.current){e=lr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=tr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),sh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ye(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),sh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Mn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,js(e,t),r=ei(r),i=i(r),e.flags|=1,Mn(n,e,i,t),e.child;case 14:return i=e.type,r=ui(i,e.pendingProps),r=ui(i.type,r),Om(n,e,i,r,t);case 15:return E_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ui(i,r),tc(n,e),e.tag=1,In(i)?(n=!0,Ec(e)):n=!1,js(e,t),y_(e,i,r),ah(e,i,r,t),uh(null,e,i,!0,n,t);case 19:return C_(n,e,t);case 22:return w_(n,e,t)}throw Error(ye(156,e.tag))};function W_(n,e){return vv(n,e)}function AM(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(n,e,t,i){return new AM(n,e,t,i)}function sp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function RM(n){if(typeof n=="function")return sp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===wd)return 11;if(n===Td)return 14}return 2}function Dr(n,e){var t=n.alternate;return t===null?(t=Qn(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function rc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")sp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Fs:return ss(t.children,r,s,e);case Ed:o=8,r|=8;break;case Lf:return n=Qn(12,t,e,r|2),n.elementType=Lf,n.lanes=s,n;case Nf:return n=Qn(13,t,e,r),n.elementType=Nf,n.lanes=s,n;case If:return n=Qn(19,t,e,r),n.elementType=If,n.lanes=s,n;case ev:return ru(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Qg:o=10;break e;case jg:o=9;break e;case wd:o=11;break e;case Td:o=14;break e;case vr:o=16,i=null;break e}throw Error(ye(130,n==null?n:typeof n,""))}return e=Qn(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function ss(n,e,t,i){return n=Qn(7,n,i,e),n.lanes=t,n}function ru(n,e,t,i){return n=Qn(22,n,i,e),n.elementType=ev,n.lanes=t,n.stateNode={isHidden:!1},n}function Bu(n,e,t){return n=Qn(6,n,null,e),n.lanes=t,n}function zu(n,e,t){return e=Qn(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function CM(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=yu(0),this.expirationTimes=yu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function op(n,e,t,i,r,s,o,a,l){return n=new CM(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Qn(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Vd(s),n}function bM(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Os,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function X_(n){if(!n)return Fr;n=n._reactInternals;e:{if(vs(n)!==n||n.tag!==1)throw Error(ye(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(In(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ye(171))}if(n.tag===1){var t=n.type;if(In(t))return Xv(n,t,e)}return e}function q_(n,e,t,i,r,s,o,a,l){return n=op(t,i,!0,n,r,s,o,a,l),n.context=X_(null),t=n.current,i=En(),r=Ir(t),s=tr(i,r),s.callback=e??null,Lr(t,s,r),n.current.lanes=r,Ha(n,r,i),Dn(n,i),n}function su(n,e,t,i){var r=e.current,s=En(),o=Ir(r);return t=X_(t),e.context===null?e.context=t:e.pendingContext=t,e=tr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Lr(r,e,o),n!==null&&(_i(n,r,o,s),Ql(n,r,o)),o}function Oc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function $m(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function ap(n,e){$m(n,e),(n=n.alternate)&&$m(n,e)}function PM(){return null}var Y_=typeof reportError=="function"?reportError:function(n){console.error(n)};function lp(n){this._internalRoot=n}ou.prototype.render=lp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ye(409));su(n,e,null,null)};ou.prototype.unmount=lp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;us(function(){su(null,n,null,null)}),e[or]=null}};function ou(n){this._internalRoot=n}ou.prototype.unstable_scheduleHydration=function(n){if(n){var e=wv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<yr.length&&e!==0&&e<yr[t].priority;t++);yr.splice(t,0,n),t===0&&Av(n)}};function cp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function au(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Km(){}function LM(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Oc(o);s.call(c)}}var o=q_(e,i,n,0,null,!1,!1,"",Km);return n._reactRootContainer=o,n[or]=o.current,Sa(n.nodeType===8?n.parentNode:n),us(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Oc(l);a.call(c)}}var l=op(n,0,!1,null,null,!1,!1,"",Km);return n._reactRootContainer=l,n[or]=l.current,Sa(n.nodeType===8?n.parentNode:n),us(function(){su(e,l,t,i)}),l}function lu(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Oc(o);a.call(l)}}su(e,o,n,r)}else o=LM(t,e,n,r,i);return Oc(o)}Mv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Yo(e.pendingLanes);t!==0&&(Cd(e,t|1),Dn(e,Ht()),!(dt&6)&&(co=Ht()+500,Hr()))}break;case 13:us(function(){var i=ar(n,1);if(i!==null){var r=En();_i(i,n,1,r)}}),ap(n,1)}};bd=function(n){if(n.tag===13){var e=ar(n,134217728);if(e!==null){var t=En();_i(e,n,134217728,t)}ap(n,134217728)}};Ev=function(n){if(n.tag===13){var e=Ir(n),t=ar(n,e);if(t!==null){var i=En();_i(t,n,e,i)}ap(n,e)}};wv=function(){return xt};Tv=function(n,e){var t=xt;try{return xt=n,e()}finally{xt=t}};Vf=function(n,e,t){switch(e){case"input":if(Of(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Qc(i);if(!r)throw Error(ye(90));nv(i),Of(i,r)}}}break;case"textarea":rv(n,t);break;case"select":e=t.value,e!=null&&Ks(n,!!t.multiple,e,!1)}};fv=np;hv=us;var NM={usingClientEntryPoint:!1,Events:[Va,Hs,Qc,cv,uv,np]},Io={findFiberByHostInstance:es,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},IM={bundleType:Io.bundleType,version:Io.version,rendererPackageName:Io.rendererPackageName,rendererConfig:Io.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:cr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=mv(n),n===null?null:n.stateNode},findFiberByHostInstance:Io.findFiberByHostInstance||PM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fl.isDisabled&&fl.supportsFiber)try{$c=fl.inject(IM),Pi=fl}catch{}}qn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=NM;qn.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!cp(e))throw Error(ye(200));return bM(n,e,null,t)};qn.createRoot=function(n,e){if(!cp(n))throw Error(ye(299));var t=!1,i="",r=Y_;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=op(n,1,!1,null,null,t,!1,i,r),n[or]=e.current,Sa(n.nodeType===8?n.parentNode:n),new lp(e)};qn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ye(188)):(n=Object.keys(n).join(","),Error(ye(268,n)));return n=mv(e),n=n===null?null:n.stateNode,n};qn.flushSync=function(n){return us(n)};qn.hydrate=function(n,e,t){if(!au(e))throw Error(ye(200));return lu(null,n,e,!0,t)};qn.hydrateRoot=function(n,e,t){if(!cp(n))throw Error(ye(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Y_;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=q_(e,null,n,1,t??null,r,!1,s,o),n[or]=e.current,Sa(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new ou(e)};qn.render=function(n,e,t){if(!au(e))throw Error(ye(200));return lu(null,n,e,!1,t)};qn.unmountComponentAtNode=function(n){if(!au(n))throw Error(ye(40));return n._reactRootContainer?(us(function(){lu(null,null,n,!1,function(){n._reactRootContainer=null,n[or]=null})}),!0):!1};qn.unstable_batchedUpdates=np;qn.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!au(t))throw Error(ye(200));if(n==null||n._reactInternals===void 0)throw Error(ye(38));return lu(n,e,t,!1,i)};qn.version="18.3.1-next-f1338f8080-20240426";function $_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($_)}catch(n){console.error(n)}}$_(),$g.exports=qn;var DM=$g.exports,K_,Zm=DM;K_=Zm.createRoot,Zm.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const up="187",UM=0,Jm=1,OM=2,sc=1,Z_=2,Ko=3,fs=0,wn=1,Ci=2,to=0,ua=1,Qm=2,jm=3,e0=4,FM=5,Ds=100,kM=101,BM=102,zM=103,HM=104,GM=200,VM=201,WM=202,XM=203,J_=204,Q_=205,qM=206,YM=207,$M=208,KM=209,ZM=210,JM=211,QM=212,jM=213,e1=214,Mh=0,Eh=1,wh=2,Pa=3,Th=4,Ah=5,Rh=6,Ch=7,cu=0,t1=1,n1=2,nr=0,j_=1,ex=2,tx=3,fp=4,nx=5,ix=6,rx=7,sx=300,uo=301,La=302,Hu=303,Gu=304,fo=1e3,er=1001,bh=1002,sn=1003,i1=1004,hl=1005,Ln=1006,Vu=1007,wr=1008,Gn=1009,ox=1010,ax=1011,Na=1012,hp=1013,Di=1014,mi=1015,Ui=1016,dp=1017,pp=1018,ho=1020,lx=35902,cx=35899,ux=1021,fx=1022,bi=1023,kr=1026,Tr=1027,mp=1028,gp=1029,hs=1030,vp=1031,_p=1033,oc=33776,ac=33777,lc=33778,cc=33779,Ph=35840,Lh=35841,Nh=35842,Ih=35843,Dh=36196,Uh=37492,Oh=37496,Fh=37488,kh=37489,Fc=37490,Bh=37491,zh=37808,Hh=37809,Gh=37810,Vh=37811,Wh=37812,Xh=37813,qh=37814,Yh=37815,$h=37816,Kh=37817,Zh=37818,Jh=37819,Qh=37820,jh=37821,ed=36492,td=36494,nd=36495,id=36283,rd=36284,kc=36285,sd=36286,r1=3200,po=0,s1=1,Zi="",Cn="srgb",Bc="srgb-linear",zc="linear",_t="srgb",Wu=7680,o1=519,a1=512,l1=513,c1=514,hx=515,u1=516,f1=517,dx=518,px=519,h1=35044,t0="300 es",gi=2e3,Ia=2001;function d1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Hc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function p1(){const n=Hc("canvas");return n.style.display="block",n}const n0={};function i0(...n){const e="THREE."+n.shift();console.log(e,...n)}function mx(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=mx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function pt(...n){n=mx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function uc(...n){const e=n.join(" ");e in n0||(n0[e]=!0,Je(...n))}function m1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const g1={[Mh]:Mh,[wh]:Rh,[Th]:Th,[Pa]:Ah,[Eh]:Eh,[Rh]:wh,[Ch]:Ch,[Ah]:Pa};class _s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xu=Math.PI/180,od=180/Math.PI;function So(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function v1(n,e){return(n%e+e)%e}function qu(n,e,t){return(1-t)*n+t*e}function _1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function x1(n,e){if(e.constructor===Float32Array)return n;const t=xp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function y1(n,e){if(e.constructor===Float32Array)return n;const t=xp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Lp=class Lp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lp.prototype.isVector2=!0;let Pe=Lp;class Mo{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[o+0],p=s[o+1],m=s[o+2],M=s[o+3];if(d!==M||l!==f||c!==p||u!==m){let g=l*f+c*p+u*m+d*M;g<0&&(f=-f,p=-p,m=-m,M=-M,g=-g);let h=1-a;if(g<.9995){const v=Math.acos(g),S=Math.sin(v);h=Math.sin(h*v)/S,a=Math.sin(a*v)/S,l=l*h+f*a,c=c*h+p*a,u=u*h+m*a,d=d*h+M*a}else{l=l*h+f*a,c=c*h+p*a,u=u*h+m*a,d=d*h+M*a;const v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],f=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+u*d+l*p-c*f,e[t+1]=l*m+u*f+c*d-a*p,e[t+2]=c*m+u*p+a*f-l*d,e[t+3]=u*m-a*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),f=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d-f*p*m;break;case"YXZ":this._x=f*u*d+c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d+f*p*m;break;case"ZXY":this._x=f*u*d-c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d-f*p*m;break;case"ZYX":this._x=f*u*d-c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d+f*p*m;break;case"YZX":this._x=f*u*d+c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d-f*p*m;break;case"XZY":this._x=f*u*d-c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d+f*p*m;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Np=class Np{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(r0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(r0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yu.copy(this).projectOnVector(e),this.sub(Yu)}reflect(e){return this.sub(Yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Np.prototype.isVector3=!0;let G=Np;const Yu=new G,r0=new Mo,Ip=class Ip{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],m=i[8],M=r[0],g=r[3],h=r[6],v=r[1],S=r[4],y=r[7],w=r[2],A=r[5],_=r[8];return s[0]=o*M+a*v+l*w,s[3]=o*g+a*S+l*A,s[6]=o*h+a*y+l*_,s[1]=c*M+u*v+d*w,s[4]=c*g+u*S+d*A,s[7]=c*h+u*y+d*_,s[2]=f*M+p*v+m*w,s[5]=f*g+p*S+m*A,s[8]=f*h+p*y+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,p=c*s-o*l,m=t*d+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/m;return e[0]=d*M,e[1]=(r*c-u*i)*M,e[2]=(a*i-r*o)*M,e[3]=f*M,e[4]=(u*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=p*M,e[7]=(i*l-c*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return uc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($u.makeScale(e,t)),this}rotate(e){return uc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($u.makeRotation(-e)),this}translate(e,t){return uc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($u.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ip.prototype.isMatrix3=!0;let je=Ip;const $u=new je,s0=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),o0=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S1(){const n={enabled:!0,workingColorSpace:Bc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_t&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(r.r=no(r.r),r.g=no(r.g),r.b=no(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zi?zc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bc]:{primaries:e,whitePoint:i,transfer:zc,toXYZ:s0,fromXYZ:o0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:s0,fromXYZ:o0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),n}const ut=S1();function ir(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function no(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ys;class M1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ys===void 0&&(ys=Hc("canvas")),ys.width=e.width,ys.height=e.height;const r=ys.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ys}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Hc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ir(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ir(t[i]/255)*255):t[i]=ir(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let E1=0;class yp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=So(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ku(r[o].image)):s.push(Ku(r[o]))}else s=Ku(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ku(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?M1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let w1=0;const Zu=new G;class gn extends _s{constructor(e=gn.DEFAULT_IMAGE,t=gn.DEFAULT_MAPPING,i=er,r=er,s=Ln,o=wr,a=bi,l=Gn,c=gn.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=So(),this.name="",this.source=new yp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zu).x}get height(){return this.source.getSize(Zu).y}get depth(){return this.source.getSize(Zu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fo:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case bh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fo:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case bh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=sx;gn.DEFAULT_ANISOTROPY=1;const Dp=class Dp{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],m=l[9],M=l[2],g=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+M)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,y=(p+1)/2,w=(h+1)/2,A=(u+f)/4,_=(d+M)/4,x=(m+g)/4;return S>y&&S>w?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=A/i,s=_/i):y>w?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=A/r,s=x/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=x/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-M)*(d-M)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-M)/v,this.z=(f-u)/v,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dp.prototype.isVector4=!0;let Dt=Dp;class T1 extends _s{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new gn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new yp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ni extends T1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class gx extends gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class A1 extends gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const qc=class qc{constructor(e,t,i,r,s,o,a,l,c,u,d,f,p,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,f,p,m,M,g)}set(e,t,i,r,s,o,a,l,c,u,d,f,p,m,M,g){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=m,h[11]=M,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ss.setFromMatrixColumn(e,0).length(),s=1/Ss.setFromMatrixColumn(e,1).length(),o=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=o*u,p=o*d,m=a*u,M=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+m*c,t[5]=f-M*c,t[9]=-a*l,t[2]=M-f*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,p=l*d,m=c*u,M=c*d;t[0]=f+M*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-m,t[6]=M+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,p=l*d,m=c*u,M=c*d;t[0]=f-M*a,t[4]=-o*d,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*u,t[9]=M-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,p=o*d,m=a*u,M=a*d;t[0]=l*u,t[4]=m*c-p,t[8]=f*c+M,t[1]=l*d,t[5]=M*c+f,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,m=a*l,M=a*c;t[0]=l*u,t[4]=M-f*d,t[8]=m*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*d+m,t[10]=f-M*d}else if(e.order==="XZY"){const f=o*l,p=o*c,m=a*l,M=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+M,t[5]=o*u,t[9]=p*d-m,t[2]=m*d-p,t[6]=a*u,t[10]=M*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R1,e,C1)}lookAt(e,t,i){const r=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),hr.crossVectors(i,Fn),hr.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),hr.crossVectors(i,Fn)),hr.normalize(),dl.crossVectors(Fn,hr),r[0]=hr.x,r[4]=dl.x,r[8]=Fn.x,r[1]=hr.y,r[5]=dl.y,r[9]=Fn.y,r[2]=hr.z,r[6]=dl.z,r[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],m=i[2],M=i[6],g=i[10],h=i[14],v=i[3],S=i[7],y=i[11],w=i[15],A=r[0],_=r[4],x=r[8],b=r[12],T=r[1],P=r[5],I=r[9],U=r[13],N=r[2],C=r[6],V=r[10],F=r[14],B=r[3],D=r[7],W=r[11],K=r[15];return s[0]=o*A+a*T+l*N+c*B,s[4]=o*_+a*P+l*C+c*D,s[8]=o*x+a*I+l*V+c*W,s[12]=o*b+a*U+l*F+c*K,s[1]=u*A+d*T+f*N+p*B,s[5]=u*_+d*P+f*C+p*D,s[9]=u*x+d*I+f*V+p*W,s[13]=u*b+d*U+f*F+p*K,s[2]=m*A+M*T+g*N+h*B,s[6]=m*_+M*P+g*C+h*D,s[10]=m*x+M*I+g*V+h*W,s[14]=m*b+M*U+g*F+h*K,s[3]=v*A+S*T+y*N+w*B,s[7]=v*_+S*P+y*C+w*D,s[11]=v*x+S*I+y*V+w*W,s[15]=v*b+S*U+y*F+w*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],m=e[3],M=e[7],g=e[11],h=e[15],v=l*p-c*f,S=a*p-c*d,y=a*f-l*d,w=o*p-c*u,A=o*f-l*u,_=o*d-a*u;return t*(M*v-g*S+h*y)-i*(m*v-g*w+h*A)+r*(m*S-M*w+h*_)-s*(m*y-M*A+g*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],m=e[12],M=e[13],g=e[14],h=e[15],v=t*a-i*o,S=t*l-r*o,y=t*c-s*o,w=i*l-r*a,A=i*c-s*a,_=r*c-s*l,x=u*M-d*m,b=u*g-f*m,T=u*h-p*m,P=d*g-f*M,I=d*h-p*M,U=f*h-p*g,N=v*U-S*I+y*P+w*T-A*b+_*x;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/N;return e[0]=(a*U-l*I+c*P)*C,e[1]=(r*I-i*U-s*P)*C,e[2]=(M*_-g*A+h*w)*C,e[3]=(f*A-d*_-p*w)*C,e[4]=(l*T-o*U-c*b)*C,e[5]=(t*U-r*T+s*b)*C,e[6]=(g*y-m*_-h*S)*C,e[7]=(u*_-f*y+p*S)*C,e[8]=(o*I-a*T+c*x)*C,e[9]=(i*T-t*I-s*x)*C,e[10]=(m*A-M*y+h*v)*C,e[11]=(d*y-u*A-p*v)*C,e[12]=(a*b-o*P-l*x)*C,e[13]=(t*P-i*b+r*x)*C,e[14]=(M*S-m*w-g*v)*C,e[15]=(u*w-d*S+f*v)*C,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,p=s*u,m=s*d,M=o*u,g=o*d,h=a*d,v=l*c,S=l*u,y=l*d,w=i.x,A=i.y,_=i.z;return r[0]=(1-(M+h))*w,r[1]=(p+y)*w,r[2]=(m-S)*w,r[3]=0,r[4]=(p-y)*A,r[5]=(1-(f+h))*A,r[6]=(g+v)*A,r[7]=0,r[8]=(m+S)*_,r[9]=(g-v)*_,r[10]=(1-(f+M))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ss.set(r[0],r[1],r[2]).length();const a=Ss.set(r[4],r[5],r[6]).length(),l=Ss.set(r[8],r[9],r[10]).length();s<0&&(o=-o),ai.copy(this);const c=1/o,u=1/a,d=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=d,ai.elements[9]*=d,ai.elements[10]*=d,t.setFromRotationMatrix(ai),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=gi,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let m,M;if(l)m=s/(o-s),M=o*s/(o-s);else if(a===gi)m=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===Ia)m=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=gi,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,M;if(l)m=1/(o-s),M=o/(o-s);else if(a===gi)m=-2/(o-s),M=-(o+s)/(o-s);else if(a===Ia)m=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};qc.prototype.isMatrix4=!0;let Et=qc;const Ss=new G,ai=new Et,R1=new G(0,0,0),C1=new G(1,1,1),hr=new G,dl=new G,Fn=new G,a0=new Et,l0=new Mo;class Oi{constructor(e=0,t=0,i=0,r=Oi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return a0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(a0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return l0.setFromEuler(this),this.setFromQuaternion(l0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oi.DEFAULT_ORDER="XYZ";class vx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let b1=0;const c0=new G,Ms=new Mo,Gi=new Et,pl=new G,Do=new G,P1=new G,L1=new Mo,u0=new G(1,0,0),f0=new G(0,1,0),h0=new G(0,0,1),d0={type:"added"},N1={type:"removed"},Es={type:"childadded",child:null},Ju={type:"childremoved",child:null};class Kt extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new G,t=new Oi,i=new Mo,r=new G(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new je}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(u0,e)}rotateY(e){return this.rotateOnAxis(f0,e)}rotateZ(e){return this.rotateOnAxis(h0,e)}translateOnAxis(e,t){return c0.copy(e).applyQuaternion(this.quaternion),this.position.add(c0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(u0,e)}translateY(e){return this.translateOnAxis(f0,e)}translateZ(e){return this.translateOnAxis(h0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pl.copy(e):pl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Do,pl,this.up):Gi.lookAt(pl,Do,this.up),this.quaternion.setFromRotationMatrix(Gi),r&&(Gi.extractRotation(r.matrixWorld),Ms.setFromRotationMatrix(Gi),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(d0),Es.child=e,this.dispatchEvent(Es),Es.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(N1),Ju.child=e,this.dispatchEvent(Ju),Ju.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(d0),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,e,P1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,L1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Kt.DEFAULT_UP=new G(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class vt extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const I1={type:"move"};class Qu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,i),h=this._getHandJoint(c,M);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(I1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const _x={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},ml={h:0,s:0,l:0};function ju(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ut.workingColorSpace){if(e=v1(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ju(o,s,e+1/3),this.g=ju(o,s,e),this.b=ju(o,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=Cn){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){const i=_x[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return ut.workingToColorSpace(pn.copy(this),e),Math.round(ot(pn.r*255,0,255))*65536+Math.round(ot(pn.g*255,0,255))*256+Math.round(ot(pn.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(pn.copy(this),t);const i=pn.r,r=pn.g,s=pn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Cn){ut.workingToColorSpace(pn.copy(this),e);const t=pn.r,i=pn.g,r=pn.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(dr),this.setHSL(dr.h+e,dr.s+t,dr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(dr),e.getHSL(ml);const i=qu(dr.h,ml.h,t),r=qu(dr.s,ml.s,t),s=qu(dr.l,ml.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Ke;Ke.NAMES=_x;class Sp{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=i}clone(){return new Sp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Mp extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const li=new G,Vi=new G,ef=new G,Wi=new G,ws=new G,Ts=new G,p0=new G,tf=new G,nf=new G,rf=new G,sf=new Dt,of=new Dt,af=new Dt;class di{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),li.subVectors(e,t),r.cross(li);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){li.subVectors(r,t),Vi.subVectors(i,t),ef.subVectors(e,t);const o=li.dot(li),a=li.dot(Vi),l=li.dot(ef),c=Vi.dot(Vi),u=Vi.dot(ef),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,p=(c*l-a*u)*f,m=(o*u-a*l)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return sf.setScalar(0),of.setScalar(0),af.setScalar(0),sf.fromBufferAttribute(e,t),of.fromBufferAttribute(e,i),af.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(sf,s.x),o.addScaledVector(of,s.y),o.addScaledVector(af,s.z),o}static isFrontFacing(e,t,i,r){return li.subVectors(i,t),Vi.subVectors(e,t),li.cross(Vi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),li.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return di.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return di.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;ws.subVectors(r,i),Ts.subVectors(s,i),tf.subVectors(e,i);const l=ws.dot(tf),c=Ts.dot(tf);if(l<=0&&c<=0)return t.copy(i);nf.subVectors(e,r);const u=ws.dot(nf),d=Ts.dot(nf);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(ws,o);rf.subVectors(e,s);const p=ws.dot(rf),m=Ts.dot(rf);if(m>=0&&p<=m)return t.copy(s);const M=p*c-l*m;if(M<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Ts,a);const g=u*m-p*d;if(g<=0&&d-u>=0&&p-m>=0)return p0.subVectors(s,r),a=(d-u)/(d-u+(p-m)),t.copy(r).addScaledVector(p0,a);const h=1/(g+M+f);return o=M*h,a=f*h,t.copy(i).addScaledVector(ws,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gr{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ci):ci.fromBufferAttribute(s,o),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gl.copy(i.boundingBox)),gl.applyMatrix4(e.matrixWorld),this.union(gl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Uo),vl.subVectors(this.max,Uo),As.subVectors(e.a,Uo),Rs.subVectors(e.b,Uo),Cs.subVectors(e.c,Uo),pr.subVectors(Rs,As),mr.subVectors(Cs,Rs),qr.subVectors(As,Cs);let t=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-qr.z,qr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,qr.z,0,-qr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-qr.y,qr.x,0];return!lf(t,As,Rs,Cs,vl)||(t=[1,0,0,0,1,0,0,0,1],!lf(t,As,Rs,Cs,vl))?!1:(_l.crossVectors(pr,mr),t=[_l.x,_l.y,_l.z],lf(t,As,Rs,Cs,vl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Xi=[new G,new G,new G,new G,new G,new G,new G,new G],ci=new G,gl=new Gr,As=new G,Rs=new G,Cs=new G,pr=new G,mr=new G,qr=new G,Uo=new G,vl=new G,_l=new G,Yr=new G;function lf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Yr.fromArray(n,s);const a=r.x*Math.abs(Yr.x)+r.y*Math.abs(Yr.y)+r.z*Math.abs(Yr.z),l=e.dot(Yr),c=t.dot(Yr),u=i.dot(Yr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Xt=new G,xl=new Pe;let D1=0;class rr extends _s{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=h1,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=e!==void 0?xp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xl.fromBufferAttribute(this,t),xl.applyMatrix3(e),this.setXY(t,xl.x,xl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):x1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):y1(e,this.array)}}class xx extends rr{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class yx extends rr{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class yt extends rr{constructor(e,t,i){super(new Float32Array(e),t,i)}}const U1=new Gr,Oo=new G,cf=new G;class Xa{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):U1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);const t=Oo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Oo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(cf)),this.expandByPoint(Oo.copy(e.center).sub(cf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let O1=0;const Kn=new Et,uf=new Kt,bs=new G,kn=new Gr,Fo=new Gr,jt=new G;class Rn extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(d1(e)?yx:xx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return uf.lookAt(e),uf.updateMatrix(),this.applyMatrix4(uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];kn.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Fo.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(kn.min,Fo.min),kn.expandByPoint(jt),jt.addVectors(kn.max,Fo.max),kn.expandByPoint(jt)):(kn.expandByPoint(Fo.min),kn.expandByPoint(Fo.max))}kn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(jt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)jt.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(e,c),jt.add(bs)),r=Math.max(r,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new rr(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let b=0;b<i.count;b++)a[b]=new G,l[b]=new G;const u=new G,d=new G,f=new G,p=new Pe,m=new Pe,M=new Pe,g=new G,h=new G;function v(b,T,P){c[b]=c[T]=c[P]=1,u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,T),f.fromBufferAttribute(i,P),p.fromBufferAttribute(s,b),m.fromBufferAttribute(s,T),M.fromBufferAttribute(s,P),d.sub(u),f.sub(u),m.sub(p),M.sub(p);const I=1/(m.x*M.y-M.x*m.y);isFinite(I)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(f,-m.y).multiplyScalar(I),h.copy(f).multiplyScalar(m.x).addScaledVector(d,-M.x).multiplyScalar(I),a[b].add(g),a[T].add(g),a[P].add(g),l[b].add(h),l[T].add(h),l[P].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let b=0,T=S.length;b<T;++b){const P=S[b],I=P.start,U=P.count;for(let N=I,C=I+U;N<C;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new G,w=new G,A=new G,_=new G;function x(b){A.fromBufferAttribute(r,b),_.copy(A);const T=a[b];y.copy(T),y.sub(A.multiplyScalar(A.dot(T))).normalize(),w.crossVectors(_,T);const I=w.dot(l[b])<0?-1:1;o.setXYZW(b,y.x,y.y,y.z,I)}for(let b=0,T=i.count;b<T;++b)c[b]&&x(b);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new rr(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new G,s=new G,o=new G,a=new G,l=new G,c=new G,u=new G,d=new G;if(e)for(let f=0,p=e.count;f<p;f+=3){const m=e.getX(f+0),M=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let p=0,m=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*u;for(let h=0;h<u;h++)f[m++]=c[p++]}return new rr(f,u,d)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ff=new G,F1=new G,k1=new je;class xr{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ff.subVectors(i,t).cross(F1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(ff),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||k1.getNormalMatrix(e),r=this.coplanarPoint(ff).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let B1=0;class Vr extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=So(),this.name="",this.type="Material",this.blending=ua,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=J_,this.blendDst=Q_,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=o1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wu,this.stencilZFail=Wu,this.stencilZPass=Wu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const qi=new G,hf=new G,yl=new G,Sl=new G;class z1{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){hf.copy(e).add(t).multiplyScalar(.5),yl.copy(t).sub(e).normalize(),Sl.copy(this.origin).sub(hf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(yl),a=Sl.dot(this.direction),l=-Sl.dot(yl),c=Sl.lengthSq(),u=Math.abs(1-o*o);let d,f,p,m;if(u>0)if(d=o*l-a,f=o*a-l,m=s*u,d>=0)if(f>=-m)if(f<=m){const M=1/u;d*=M,f*=M,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(hf).addScaledVector(yl,f),p}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);const i=qi.dot(this.direction),r=qi.dot(qi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,f=e.y-o.y,p=e.z-o.z,m=t.x-o.x,M=t.y-o.y,g=t.z-o.z,h=i.x-o.x,v=i.y-o.y,S=i.z-o.z,y=Math.abs(l),w=Math.abs(c),A=Math.abs(u);let _,x,b,T,P,I,U,N,C,V,F,B;if(y>=w&&y>=A?(b=l,I=d,C=m,B=h,l>=0?(_=c,x=u,T=f,P=p,U=M,N=g,V=v,F=S):(_=u,x=c,T=p,P=f,U=g,N=M,V=S,F=v)):w>=A?(b=c,I=f,C=M,B=v,c>=0?(_=u,x=l,T=p,P=d,U=g,N=m,V=S,F=h):(_=l,x=u,T=d,P=p,U=m,N=g,V=h,F=S)):(b=u,I=p,C=g,B=S,u>=0?(_=l,x=c,T=d,P=f,U=m,N=M,V=h,F=v):(_=c,x=l,T=f,P=d,U=M,N=m,V=v,F=h)),b===0)return null;const D=_/b,W=x/b,K=1/b,de=T-D*I,Re=P-W*I,Y=U-D*C,he=N-W*C,q=V-D*B,ee=F-W*B,re=q*he-ee*Y,ve=de*ee-Re*q,We=Y*Re-he*de;if(r){if(re<0||ve<0||We<0)return null}else if((re<0||ve<0||We<0)&&(re>0||ve>0||We>0))return null;const Le=re+ve+We;if(Le===0)return null;const Xe=K*(re*I+ve*C+We*B);return(Le>0?Xe<0:Xe>0)?null:this.at(Xe/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qa extends Vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const m0=new Et,$r=new z1,Ml=new Xa,g0=new G,El=new G,wl=new G,Tl=new G,df=new G,Al=new G,v0=new G,Rl=new G;class Bt extends Kt{constructor(e=new Rn,t=new qa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Al.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],d=s[l];u!==0&&(df.fromBufferAttribute(d,e),o?Al.addScaledVector(df,u):Al.addScaledVector(df.sub(t),u))}t.add(Al)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(s),$r.copy(e.ray).recast(e.near),!(Ml.containsPoint($r.origin)===!1&&($r.intersectSphere(Ml,g0)===null||$r.origin.distanceToSquared(g0)>(e.far-e.near)**2))&&(m0.copy(s).invert(),$r.copy(e.ray).applyMatrix4(m0),!(i.boundingBox!==null&&$r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$r)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){const g=f[m],h=o[g.materialIndex],v=Math.max(g.start,p.start),S=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,w=S;y<w;y+=3){const A=a.getX(y),_=a.getX(y+1),x=a.getX(y+2);r=Cl(this,h,e,i,c,u,d,A,_,x),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let g=m,h=M;g<h;g+=3){const v=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);r=Cl(this,o,e,i,c,u,d,v,S,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,M=f.length;m<M;m++){const g=f[m],h=o[g.materialIndex],v=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,w=S;y<w;y+=3){const A=y,_=y+1,x=y+2;r=Cl(this,h,e,i,c,u,d,A,_,x),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let g=m,h=M;g<h;g+=3){const v=g,S=g+1,y=g+2;r=Cl(this,o,e,i,c,u,d,v,S,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function H1(n,e,t,i,r,s,o,a){let l;if(e.side===wn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===fs,a),l===null)return null;Rl.copy(a),Rl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Rl);return c<t.near||c>t.far?null:{distance:c,point:Rl.clone(),object:n}}function Cl(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,El),n.getVertexPosition(l,wl),n.getVertexPosition(c,Tl);const u=H1(n,e,t,i,El,wl,Tl,v0);if(u){const d=new G;di.getBarycoord(v0,El,wl,Tl,d),r&&(u.uv=di.getInterpolatedAttribute(r,a,l,c,d,new Pe)),s&&(u.uv1=di.getInterpolatedAttribute(s,a,l,c,d,new Pe)),o&&(u.normal=di.getInterpolatedAttribute(o,a,l,c,d,new G),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new G,materialIndex:0};di.getNormal(El,wl,Tl,f.normal),u.face=f,u.barycoord=d}return u}class Sx extends gn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=sn,u=sn,d,f){super(null,o,a,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _0 extends rr{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ps=new Et,x0=new Et,bl=[],y0=new Gr,G1=new Et,ko=new Bt,Bo=new Xa;class Ep extends Bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,G1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ps),y0.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(y0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ps),Bo.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(Bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(i),e.ray.intersectsSphere(Bo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ps),x0.multiplyMatrices(i,Ps),ko.matrixWorld=x0,ko.raycast(e,bl);for(let o=0,a=bl.length;o<a;o++){const l=bl[o];l.instanceId=s,l.object=this,t.push(l)}bl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sx(new Float32Array(r*this.count),r,this.count,mp,mi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Kr=new Xa,V1=new Pe(.5,.5),Pl=new G;class Da{constructor(e=new xr,t=new xr,i=new xr,r=new xr,s=new xr,o=new xr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],p=s[7],m=s[8],M=s[9],g=s[10],h=s[11],v=s[12],S=s[13],y=s[14],w=s[15];if(r[0].setComponents(c-o,p-u,h-m,w-v).normalize(),r[1].setComponents(c+o,p+u,h+m,w+v).normalize(),r[2].setComponents(c+a,p+d,h+M,w+S).normalize(),r[3].setComponents(c-a,p-d,h-M,w-S).normalize(),i)r[4].setComponents(l,f,g,y).normalize(),r[5].setComponents(c-l,p-f,h-g,w-y).normalize();else if(r[4].setComponents(c-l,p-f,h-g,w-y).normalize(),t===gi)r[5].setComponents(c+l,p+f,h+g,w+y).normalize();else if(t===Ia)r[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(e){Kr.center.set(0,0,0);const t=V1.distanceTo(e.center);return Kr.radius=.7071067811865476+t,Kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Pl.x=r.normal.x>0?e.max.x:e.min.x,Pl.y=r.normal.y>0?e.max.y:e.min.y,Pl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const S0=new Et;class wp{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];S0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Da),i[r].setFromProjectionMatrix(S0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Da),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new wp().copy(this)}}class Mx extends gn{constructor(e=[],t=uo,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ex extends gn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mo extends gn{constructor(e,t,i=Di,r,s,o,a=sn,l=sn,c,u=kr,d=1){if(u!==kr&&u!==Tr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class wx extends mo{constructor(e,t=Di,i=uo,r,s,o=sn,a=sn,l,c=kr){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Tx extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class rt extends Rn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],d=[];let f=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2));function m(M,g,h,v,S,y,w,A,_,x,b){const T=y/_,P=w/x,I=y/2,U=w/2,N=A/2,C=_+1,V=x+1;let F=0,B=0;const D=new G;for(let W=0;W<V;W++){const K=W*P-U;for(let de=0;de<C;de++){const Re=de*T-I;D[M]=Re*v,D[g]=K*S,D[h]=N,c.push(D.x,D.y,D.z),D[M]=0,D[g]=0,D[h]=A>0?1:-1,u.push(D.x,D.y,D.z),d.push(de/_),d.push(1-W/x),F+=1}}for(let W=0;W<x;W++)for(let K=0;K<_;K++){const de=f+K+C*W,Re=f+K+C*(W+1),Y=f+(K+1)+C*(W+1),he=f+(K+1)+C*W;l.push(de,Re,he),l.push(Re,Y,he),B+=6}a.addGroup(p,B,b),p+=B,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ur extends Rn{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=t/2,d=Math.PI/2*e,f=t,p=2*d+f,m=i*2+s,M=r+1,g=new G,h=new G;for(let v=0;v<=m;v++){let S=0,y=0,w=0,A=0;if(v<=i){const b=v/i,T=b*Math.PI/2;y=-u-e*Math.cos(T),w=e*Math.sin(T),A=-e*Math.cos(T),S=b*d}else if(v<=i+s){const b=(v-i)/s;y=-u+b*t,w=e,A=0,S=d+b*f}else{const b=(v-i-s)/i,T=b*Math.PI/2;y=u+e*Math.sin(T),w=e*Math.cos(T),A=e*Math.sin(T),S=d+f+b*d}const _=Math.max(0,Math.min(1,S/p));let x=0;v===0?x=.5/r:v===m&&(x=-.5/r);for(let b=0;b<=r;b++){const T=b/r,P=T*Math.PI*2,I=Math.sin(P),U=Math.cos(P);h.x=-w*U,h.y=y,h.z=w*I,a.push(h.x,h.y,h.z),g.set(-w*U,A,w*I),g.normalize(),l.push(g.x,g.y,g.z),c.push(T+x,_)}if(v>0){const b=(v-1)*M;for(let T=0;T<r;T++){const P=b+T,I=b+T+1,U=v*M+T,N=v*M+T+1;o.push(P,I,U),o.push(I,N,U)}}}this.setIndex(o),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Tp extends Rn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new G,u=new Pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=i+d/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(a,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class zt extends Rn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],f=[],p=[];let m=0;const M=[],g=i/2;let h=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(p,2));function v(){const y=new G,w=new G;let A=0;const _=(t-e)/i;for(let x=0;x<=s;x++){const b=[],T=x/s,P=T*(t-e)+e;for(let I=0;I<=r;I++){const U=I/r,N=U*l+a,C=Math.sin(N),V=Math.cos(N);w.x=P*C,w.y=-T*i+g,w.z=P*V,d.push(w.x,w.y,w.z),y.set(C,_,V).normalize(),f.push(y.x,y.y,y.z),p.push(U,1-T),b.push(m++)}M.push(b)}for(let x=0;x<r;x++)for(let b=0;b<s;b++){const T=M[b][x],P=M[b+1][x],I=M[b+1][x+1],U=M[b][x+1];(e>0||b!==0)&&(u.push(T,P,U),A+=3),(t>0||b!==s-1)&&(u.push(P,I,U),A+=3)}c.addGroup(h,A,0),h+=A}function S(y){const w=m,A=new Pe,_=new G;let x=0;const b=y===!0?e:t,T=y===!0?1:-1;for(let I=1;I<=r;I++)d.push(0,g*T,0),f.push(0,T,0),p.push(.5,.5),m++;const P=m;for(let I=0;I<=r;I++){const N=I/r*l+a,C=Math.cos(N),V=Math.sin(N);_.x=b*V,_.y=g*T,_.z=b*C,d.push(_.x,_.y,_.z),f.push(0,T,0),A.x=C*.5+.5,A.y=V*.5*T+.5,p.push(A.x,A.y),m++}for(let I=0;I<r;I++){const U=w+I,N=P+I;y===!0?u.push(N,N+1,U):u.push(N+1,N,U),x+=3}c.addGroup(h,x,y===!0?1:2),h+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ds extends zt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ds(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ki{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,p=(o-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Pe:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new G,r=[],s=[],o=[],a=new G,l=new Et;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new G)}s[0]=new G,o[0]=new G;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ot(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ot(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ap extends ki{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Pe){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class W1 extends Ap{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Rp(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,p*=u,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const M0=new G,E0=new G,pf=new Rp,mf=new Rp,gf=new Rp;class X1 extends ki{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new G){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(E0.subVectors(r[0],r[1]).add(r[0]),c=E0);const d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(M0.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=M0),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),p),M=Math.pow(d.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);M<1e-4&&(M=1),m<1e-4&&(m=M),g<1e-4&&(g=M),pf.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,m,M,g),mf.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,m,M,g),gf.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,m,M,g)}else this.curveType==="catmullrom"&&(pf.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),mf.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),gf.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(pf.calc(l),mf.calc(l),gf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new G().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function w0(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function q1(n,e){const t=1-n;return t*t*e}function Y1(n,e){return 2*(1-n)*n*e}function $1(n,e){return n*n*e}function fa(n,e,t,i){return q1(n,e)+Y1(n,t)+$1(n,i)}function K1(n,e){const t=1-n;return t*t*t*e}function Z1(n,e){const t=1-n;return 3*t*t*n*e}function J1(n,e){return 3*(1-n)*n*n*e}function Q1(n,e){return n*n*n*e}function ha(n,e,t,i,r){return K1(n,e)+Z1(n,t)+J1(n,i)+Q1(n,r)}class Ax extends ki{constructor(e=new Pe,t=new Pe,i=new Pe,r=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Pe){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ha(e,r.x,s.x,o.x,a.x),ha(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class j1 extends ki{constructor(e=new G,t=new G,i=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new G){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ha(e,r.x,s.x,o.x,a.x),ha(e,r.y,s.y,o.y,a.y),ha(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Rx extends ki{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eE extends ki{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cx extends ki{constructor(e=new Pe,t=new Pe,i=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Pe){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(fa(e,r.x,s.x,o.x),fa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tE extends ki{constructor(e=new G,t=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new G){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(fa(e,r.x,s.x,o.x),fa(e,r.y,s.y,o.y),fa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bx extends ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(w0(a,l.x,c.x,u.x,d.x),w0(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Pe().fromArray(r))}return this}}var ad=Object.freeze({__proto__:null,ArcCurve:W1,CatmullRomCurve3:X1,CubicBezierCurve:Ax,CubicBezierCurve3:j1,EllipseCurve:Ap,LineCurve:Rx,LineCurve3:eE,QuadraticBezierCurve:Cx,QuadraticBezierCurve3:tE,SplineCurve:bx});class nE extends ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ad[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new ad[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class T0 extends nE{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Rx(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Cx(this.currentPoint.clone(),new Pe(e,t),new Pe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Ax(this.currentPoint.clone(),new Pe(e,t),new Pe(i,r),new Pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new bx(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new Ap(e,t,i,r,s,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Cp extends T0{constructor(e){super(e),this.uuid=So(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new T0().fromJSON(r))}return this}}function iE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Px(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=lE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,d=l;for(let f=t;f<r;f+=t){const p=n[f],m=n[f+1];p<a&&(a=p),m<l&&(l=m),p>u&&(u=p),m>d&&(d=m)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Ua(s,o,t,a,l,c,0),o}function Px(n,e,t,i,r){let s;if(r===xE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=A0(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=A0(o/i|0,n[o],n[o+1],s);return s&&go(s,s.next)&&(Fa(s),s=s.next),s}function ps(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(go(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Fa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ua(n,e,t,i,r,s,o){if(!n)return;!o&&s&&dE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?sE(n,i,r,s):rE(n)){e.push(l.i,n.i,c.i),Fa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=oE(ps(n),e),Ua(n,e,t,i,r,s,2)):o===2&&aE(n,e,t,i,r,s):Ua(ps(n),e,t,i,r,s,1);break}}}function rE(n){const e=n.prev,t=n,i=n.next;if(Ut(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),d=Math.min(a,l,c),f=Math.max(r,s,o),p=Math.max(a,l,c);let m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Zo(r,a,s,l,o,c,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Ut(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,d=s.y,f=o.y,p=Math.min(a,l,c),m=Math.min(u,d,f),M=Math.max(a,l,c),g=Math.max(u,d,f),h=ld(p,m,e,t,i),v=ld(M,g,e,t,i);let S=n.prevZ,y=n.nextZ;for(;S&&S.z>=h&&y&&y.z<=v;){if(S.x>=p&&S.x<=M&&S.y>=m&&S.y<=g&&S!==r&&S!==o&&Zo(a,u,l,d,c,f,S.x,S.y)&&Ut(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=p&&y.x<=M&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&Zo(a,u,l,d,c,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=h;){if(S.x>=p&&S.x<=M&&S.y>=m&&S.y<=g&&S!==r&&S!==o&&Zo(a,u,l,d,c,f,S.x,S.y)&&Ut(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=M&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&Zo(a,u,l,d,c,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function oE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!go(i,r)&&Nx(i,t,t.next,r)&&Oa(i,r)&&Oa(r,i)&&(e.push(i.i,t.i,r.i),Fa(t),Fa(t.next),t=n=r),t=t.next}while(t!==n);return ps(t)}function aE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gE(o,a)){let l=Ix(o,a);o=ps(o,o.next),l=ps(l,l.next),Ua(o,e,t,i,r,s,0),Ua(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function lE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Px(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(mE(c))}r.sort(cE);for(let s=0;s<r.length;s++)t=uE(r[s],t);return t}function cE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function uE(n,e){const t=fE(n,e);if(!t)return e;const i=Ix(t,n);return ps(i,i.next),ps(t,t.next)}function fE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(go(n,t))return t;do{if(go(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Lx(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const d=Math.abs(r-t.y)/(i-t.x);Oa(t,n)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&hE(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function hE(n,e){return Ut(n.prev,n,e.prev)<0&&Ut(e.next,n,n.next)<0}function dE(n,e,t,i){let r=n;do r.z===0&&(r.z=ld(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,pE(r)}function pE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function ld(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function mE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Lx(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Zo(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Lx(n,e,t,i,r,s,o,a)}function gE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!vE(n,e)&&(Oa(n,e)&&Oa(e,n)&&_E(n,e)&&(Ut(n.prev,n,e.prev)||Ut(n,e.prev,e))||go(n,e)&&Ut(n.prev,n,n.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function go(n,e){return n.x===e.x&&n.y===e.y}function Nx(n,e,t,i){const r=Nl(Ut(n,e,t)),s=Nl(Ut(n,e,i)),o=Nl(Ut(t,i,n)),a=Nl(Ut(t,i,e));return!!(r!==s&&o!==a||r===0&&Ll(n,t,e)||s===0&&Ll(n,i,e)||o===0&&Ll(t,n,i)||a===0&&Ll(t,e,i))}function Ll(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Nl(n){return n>0?1:n<0?-1:0}function vE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Nx(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Oa(n,e){return Ut(n.prev,n,n.next)<0?Ut(n,e,n.next)>=0&&Ut(n,n.prev,e)>=0:Ut(n,e,n.prev)<0||Ut(n,n.next,e)<0}function _E(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ix(n,e){const t=cd(n.i,n.x,n.y),i=cd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function A0(n,e,t,i){const r=cd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Fa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function cd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class yE{static triangulate(e,t,i=2){return iE(e,t,i)}}class $s{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return $s.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];R0(e),C0(i,e);let o=e.length;t.forEach(R0);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,C0(i,t[l]);const a=yE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function R0(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function C0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ka extends Rn{constructor(e=new Cp([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new yt(r,3)),this.setAttribute("uv",new yt(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:SE;let S,y=!1,w,A,_,x;if(h){S=h.getSpacedPoints(u),y=!0,f=!1;const ae=h.isCatmullRomCurve3?h.closed:!1;w=h.computeFrenetFrames(u,ae),A=new G,_=new G,x=new G}f||(g=0,p=0,m=0,M=0);const b=a.extractPoints(c);let T=b.shape;const P=b.holes;if(!$s.isClockWise(T)){T=T.reverse();for(let ae=0,xe=P.length;ae<xe;ae++){const ie=P[ae];$s.isClockWise(ie)&&(P[ae]=ie.reverse())}}function U(ae){const ie=10000000000000001e-36;let j=ae[0];for(let pe=1;pe<=ae.length;pe++){const Fe=pe%ae.length,Ne=ae[Fe],Ze=Ne.x-j.x,Qe=Ne.y-j.y,st=Ze*Ze+Qe*Qe,H=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(j.x),Math.abs(j.y)),St=ie*H*H;if(st<=St){ae.splice(Fe,1),pe--;continue}j=Ne}}U(T),P.forEach(U);const N=P.length,C=T;for(let ae=0;ae<N;ae++){const xe=P[ae];T=T.concat(xe)}function V(ae,xe,ie){return xe||pt("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(xe,ie)}const F=T.length;function B(ae,xe,ie){let j,pe,Fe;const Ne=ae.x-xe.x,Ze=ae.y-xe.y,Qe=ie.x-ae.x,st=ie.y-ae.y,H=Ne*Ne+Ze*Ze,St=Ne*st-Ze*Qe;if(Math.abs(St)>Number.EPSILON){const Ye=Math.sqrt(H),ft=Math.sqrt(Qe*Qe+st*st),_e=xe.x-Ze/Ye,tt=xe.y+Ne/Ye,De=ie.x-st/ft,$e=ie.y+Qe/ft,L=((De-_e)*st-($e-tt)*Qe)/(Ne*st-Ze*Qe);j=_e+Ne*L-ae.x,pe=tt+Ze*L-ae.y;const E=j*j+pe*pe;if(E<=2)return new Pe(j,pe);Fe=Math.sqrt(E/2)}else{let Ye=!1;Ne>Number.EPSILON?Qe>Number.EPSILON&&(Ye=!0):Ne<-Number.EPSILON?Qe<-Number.EPSILON&&(Ye=!0):Math.sign(Ze)===Math.sign(st)&&(Ye=!0),Ye?(j=-Ze,pe=Ne,Fe=Math.sqrt(H)):(j=Ne,pe=Ze,Fe=Math.sqrt(H/2))}return new Pe(j/Fe,pe/Fe)}const D=[];for(let ae=0,xe=C.length,ie=xe-1,j=ae+1;ae<xe;ae++,ie++,j++)ie===xe&&(ie=0),j===xe&&(j=0),D[ae]=B(C[ae],C[ie],C[j]);const W=[];let K,de=D.concat();for(let ae=0,xe=N;ae<xe;ae++){const ie=P[ae];K=[];for(let j=0,pe=ie.length,Fe=pe-1,Ne=j+1;j<pe;j++,Fe++,Ne++)Fe===pe&&(Fe=0),Ne===pe&&(Ne=0),K[j]=B(ie[j],ie[Fe],ie[Ne]);W.push(K),de=de.concat(K)}let Re;if(g===0)Re=$s.triangulateShape(C,P);else{const ae=[],xe=[];for(let ie=0;ie<g;ie++){const j=ie/g,pe=p*Math.cos(j*Math.PI/2),Fe=m*Math.sin(j*Math.PI/2)+M;for(let Ne=0,Ze=C.length;Ne<Ze;Ne++){const Qe=V(C[Ne],D[Ne],Fe);ve(Qe.x,Qe.y,-pe),j===0&&ae.push(Qe)}for(let Ne=0,Ze=N;Ne<Ze;Ne++){const Qe=P[Ne];K=W[Ne];const st=[];for(let H=0,St=Qe.length;H<St;H++){const Ye=V(Qe[H],K[H],Fe);ve(Ye.x,Ye.y,-pe),j===0&&st.push(Ye)}j===0&&xe.push(st)}}Re=$s.triangulateShape(ae,xe)}const Y=Re.length,he=m+M;for(let ae=0;ae<F;ae++){const xe=f?V(T[ae],de[ae],he):T[ae];y?(_.copy(w.normals[0]).multiplyScalar(xe.x),A.copy(w.binormals[0]).multiplyScalar(xe.y),x.copy(S[0]).add(_).add(A),ve(x.x,x.y,x.z)):ve(xe.x,xe.y,0)}for(let ae=1;ae<=u;ae++)for(let xe=0;xe<F;xe++){const ie=f?V(T[xe],de[xe],he):T[xe];y?(_.copy(w.normals[ae]).multiplyScalar(ie.x),A.copy(w.binormals[ae]).multiplyScalar(ie.y),x.copy(S[ae]).add(_).add(A),ve(x.x,x.y,x.z)):ve(ie.x,ie.y,d/u*ae)}for(let ae=g-1;ae>=0;ae--){const xe=ae/g,ie=p*Math.cos(xe*Math.PI/2),j=m*Math.sin(xe*Math.PI/2)+M;for(let pe=0,Fe=C.length;pe<Fe;pe++){const Ne=V(C[pe],D[pe],j);ve(Ne.x,Ne.y,d+ie)}for(let pe=0,Fe=P.length;pe<Fe;pe++){const Ne=P[pe];K=W[pe];for(let Ze=0,Qe=Ne.length;Ze<Qe;Ze++){const st=V(Ne[Ze],K[Ze],j);y?ve(st.x,st.y+S[u-1].y,S[u-1].x+ie):ve(st.x,st.y,d+ie)}}}q(),ee();function q(){const ae=r.length/3;if(f){let xe=0,ie=F*xe;for(let j=0;j<Y;j++){const pe=Re[j];We(pe[2]+ie,pe[1]+ie,pe[0]+ie)}xe=u+g*2,ie=F*xe;for(let j=0;j<Y;j++){const pe=Re[j];We(pe[0]+ie,pe[1]+ie,pe[2]+ie)}}else{for(let xe=0;xe<Y;xe++){const ie=Re[xe];We(ie[2],ie[1],ie[0])}for(let xe=0;xe<Y;xe++){const ie=Re[xe];We(ie[0]+F*u,ie[1]+F*u,ie[2]+F*u)}}i.addGroup(ae,r.length/3-ae,0)}function ee(){const ae=r.length/3;let xe=0;re(C,xe),xe+=C.length;for(let ie=0,j=P.length;ie<j;ie++){const pe=P[ie];re(pe,xe),xe+=pe.length}i.addGroup(ae,r.length/3-ae,1)}function re(ae,xe){let ie=ae.length;for(;--ie>=0;){const j=ie;let pe=ie-1;pe<0&&(pe=ae.length-1);for(let Fe=0,Ne=u+g*2;Fe<Ne;Fe++){const Ze=F*Fe,Qe=F*(Fe+1),st=xe+j+Ze,H=xe+pe+Ze,St=xe+pe+Qe,Ye=xe+j+Qe;Le(st,H,St,Ye)}}}function ve(ae,xe,ie){l.push(ae),l.push(xe),l.push(ie)}function We(ae,xe,ie){Xe(ae),Xe(xe),Xe(ie);const j=r.length/3,pe=v.generateTopUV(i,r,j-3,j-2,j-1);ze(pe[0]),ze(pe[1]),ze(pe[2])}function Le(ae,xe,ie,j){Xe(ae),Xe(xe),Xe(j),Xe(xe),Xe(ie),Xe(j);const pe=r.length/3,Fe=v.generateSideWallUV(i,r,pe-6,pe-3,pe-2,pe-1);ze(Fe[0]),ze(Fe[1]),ze(Fe[3]),ze(Fe[1]),ze(Fe[2]),ze(Fe[3])}function Xe(ae){r.push(l[ae*3+0]),r.push(l[ae*3+1]),r.push(l[ae*3+2])}function ze(ae){s.push(ae.x),s.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ME(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ad[r.type]().fromJSON(r)),new ka(i,e.options)}}const SE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new Pe(s,o),new Pe(a,l),new Pe(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[r*3],p=e[r*3+1],m=e[r*3+2],M=e[s*3],g=e[s*3+1],h=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Pe(o,1-l),new Pe(c,1-d),new Pe(f,1-m),new Pe(M,1-h)]:[new Pe(a,1-l),new Pe(u,1-d),new Pe(p,1-m),new Pe(g,1-h)]}};function ME(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class pi extends Rn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=t/l,p=[],m=[],M=[],g=[];for(let h=0;h<u;h++){const v=h*f-o;for(let S=0;S<c;S++){const y=S*d-s;m.push(y,-v,0),M.push(0,0,1),g.push(S/a),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<a;v++){const S=v+c*h,y=v+c*(h+1),w=v+1+c*(h+1),A=v+1+c*h;p.push(S,y,A),p.push(y,w,A)}this.setIndex(p),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(M,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.width,e.height,e.widthSegments,e.heightSegments)}}class uu extends Rn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let d=e;const f=(t-e)/r,p=new G,m=new Pe;for(let M=0;M<=r;M++){for(let g=0;g<=i;g++){const h=s+g/i*o;p.x=d*Math.cos(h),p.y=d*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,u.push(m.x,m.y)}d+=f}for(let M=0;M<r;M++){const g=M*(i+1);for(let h=0;h<i;h++){const v=h+g,S=v,y=v+i+1,w=v+i+2,A=v+1;a.push(S,y,A),a.push(y,w,A)}}this.setIndex(a),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ct extends Rn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new G,f=new G,p=[],m=[],M=[],g=[];for(let h=0;h<=i;h++){const v=[],S=h/i,y=o+S*a,w=e*Math.cos(y),A=Math.sqrt(e*e-w*w);let _=0;h===0&&o===0?_=.5/t:h===i&&l===Math.PI&&(_=-.5/t);for(let x=0;x<=t;x++){const b=x/t,T=r+b*s;d.x=-A*Math.cos(T),d.y=w,d.z=A*Math.sin(T),m.push(d.x,d.y,d.z),f.copy(d).normalize(),M.push(f.x,f.y,f.z),g.push(b+_,1-S),v.push(c++)}u.push(v)}for(let h=0;h<i;h++)for(let v=0;v<t;v++){const S=u[h][v+1],y=u[h][v],w=u[h+1][v],A=u[h+1][v+1];(h!==0||o>0)&&p.push(S,y,A),(h!==i-1||l<Math.PI)&&p.push(y,w,A)}this.setIndex(p),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(M,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fu extends Rn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],d=[],f=new G,p=new G,m=new G;for(let M=0;M<=i;M++){const g=o+M/i*a;for(let h=0;h<=r;h++){const v=h/r*s;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(p,f).normalize(),u.push(m.x,m.y,m.z),d.push(h/r),d.push(M/i)}}for(let M=1;M<=i;M++)for(let g=1;g<=r;g++){const h=(r+1)*M+g-1,v=(r+1)*(M-1)+g-1,S=(r+1)*(M-1)+g,y=(r+1)*M+g;l.push(h,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function vo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(b0(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(b0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Sn(n){const e={};for(let t=0;t<n.length;t++){const i=vo(n[t]);for(const r in i)e[r]=i[r]}return e}function b0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function EE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Dx(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const wE={clone:vo,merge:Sn};var TE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,AE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ms extends Vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=TE,this.fragmentShader=AE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=EE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ke().setHex(r.value);break;case"v2":this.uniforms[i].value=new Pe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new G().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class RE extends ms{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Fi extends Vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class CE extends Vr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ke(16777215),this.specular=new Ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=cu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class P0 extends Vr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ke(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Ux extends Vr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=cu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bE extends Vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=r1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class PE extends Vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class hu extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ox extends hu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const vf=new Et,L0=new G,N0=new G;class Fx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Da,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;L0.setFromMatrixPosition(e.matrixWorld),t.position.copy(L0),N0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(N0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){vf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(vf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ia||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Il=new G,Dl=new Mo,Ei=new G;class kx extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Il,Dl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Dl,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Il,Dl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Dl,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const gr=new G,I0=new Pe,D0=new Pe;class Hn extends kx{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=od*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return od*2*Math.atan(Math.tan(Xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,I0,D0),t.subVectors(D0,I0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Xu*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class LE extends Fx{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}}class Bx extends hu{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new LE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class zx extends kx{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class NE extends Fx{constructor(){super(new zx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gc extends hu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new NE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ls=-90,Ns=1;class ud extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Hn(Ls,Ns,e,t);r.layers=this.layers,this.add(r);const s=new Hn(Ls,Ns,e,t);s.layers=this.layers,this.add(s);const o=new Hn(Ls,Ns,e,t);o.layers=this.layers,this.add(o);const a=new Hn(Ls,Ns,e,t);a.layers=this.layers,this.add(a);const l=new Hn(Ls,Ns,e,t);l.layers=this.layers,this.add(l);const c=new Hn(Ls,Ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class IE extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function U0(n,e,t,i){const r=DE(i);switch(t){case ux:return n*e;case mp:return n*e/r.components*r.byteLength;case gp:return n*e/r.components*r.byteLength;case hs:return n*e*2/r.components*r.byteLength;case vp:return n*e*2/r.components*r.byteLength;case fx:return n*e*3/r.components*r.byteLength;case bi:return n*e*4/r.components*r.byteLength;case _p:return n*e*4/r.components*r.byteLength;case oc:case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lc:case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lh:case Ih:return Math.max(n,16)*Math.max(e,8)/4;case Ph:case Nh:return Math.max(n,8)*Math.max(e,8)/2;case Dh:case Uh:case Fh:case kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oh:case Fc:case Bh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case qh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $h:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ed:case td:case nd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case id:case rd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case kc:case sd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function DE(n){switch(n){case Gn:case ox:return{byteLength:1,components:1};case Na:case ax:case Ui:return{byteLength:2,components:1};case dp:case pp:return{byteLength:2,components:4};case Di:case hp:case mi:return{byteLength:4,components:1};case lx:case cx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:up}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=up);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hx(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function UE(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<d.length;p++){const m=d[f],M=d[p];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++f,d[f]=M)}d.length=f+1;for(let p=0,m=d.length;p<m;p++){const M=d[p];n.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var OE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,kE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,HE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,GE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,VE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,XE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$E=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,KE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ZE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,JE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,QE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ew=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,sw=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ow=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,aw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fw="gl_FragColor = linearToOutputTexel( gl_FragColor );",hw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,pw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mw=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_w=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ew=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ww=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tw=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Aw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Rw=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Cw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lw=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Iw=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Dw=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Uw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ow=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fw=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,kw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ww=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xw=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$w=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kw=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jw=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Qw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,eT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,aT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,fT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_T=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,xT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,yT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ST=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ET=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,TT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,RT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,CT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,PT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,LT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,NT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,IT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,DT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const UT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,OT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,GT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,VT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,WT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,XT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$T=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,KT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ZT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,eA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,nA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,iA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,oA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,uA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:OE,alphahash_pars_fragment:FE,alphamap_fragment:kE,alphamap_pars_fragment:BE,alphatest_fragment:zE,alphatest_pars_fragment:HE,aomap_fragment:GE,aomap_pars_fragment:VE,batching_pars_vertex:WE,batching_vertex:XE,begin_vertex:qE,beginnormal_vertex:YE,bsdfs:$E,iridescence_fragment:KE,bumpmap_pars_fragment:ZE,clipping_planes_fragment:JE,clipping_planes_pars_fragment:QE,clipping_planes_pars_vertex:jE,clipping_planes_vertex:ew,color_fragment:tw,color_pars_fragment:nw,color_pars_vertex:iw,color_vertex:rw,common:sw,defaultnormal_vertex:ow,displacementmap_pars_vertex:aw,displacementmap_vertex:lw,emissivemap_fragment:cw,emissivemap_pars_fragment:uw,colorspace_fragment:fw,colorspace_pars_fragment:hw,envmap_fragment:dw,envmap_common_pars_fragment:pw,envmap_pars_fragment:mw,envmap_pars_vertex:gw,envmap_physical_pars_fragment:Rw,envmap_vertex:vw,fog_vertex:_w,fog_pars_vertex:xw,fog_fragment:yw,fog_pars_fragment:Sw,gradientmap_pars_fragment:Mw,lightmap_pars_fragment:Ew,lights_lambert_fragment:ww,lights_lambert_pars_fragment:Tw,lights_pars_begin:Aw,lights_toon_fragment:Cw,lights_toon_pars_fragment:bw,lights_phong_fragment:Pw,lights_phong_pars_fragment:Lw,lights_physical_fragment:Nw,lights_physical_pars_fragment:Iw,lights_fragment_begin:Dw,lights_fragment_maps:Uw,lights_fragment_end:Ow,lightprobes_pars_fragment:Fw,logdepthbuf_fragment:kw,logdepthbuf_pars_fragment:Bw,logdepthbuf_pars_vertex:zw,logdepthbuf_vertex:Hw,map_fragment:Gw,map_pars_fragment:Vw,map_particle_fragment:Ww,map_particle_pars_fragment:Xw,metalnessmap_fragment:qw,metalnessmap_pars_fragment:Yw,morphinstance_vertex:$w,morphcolor_vertex:Kw,morphnormal_vertex:Zw,morphtarget_pars_vertex:Jw,morphtarget_vertex:Qw,normal_fragment_begin:jw,normal_fragment_maps:eT,normal_pars_fragment:tT,normal_pars_vertex:nT,normal_vertex:iT,normalmap_pars_fragment:rT,clearcoat_normal_fragment_begin:sT,clearcoat_normal_fragment_maps:oT,clearcoat_pars_fragment:aT,iridescence_pars_fragment:lT,opaque_fragment:cT,packing:uT,premultiplied_alpha_fragment:fT,project_vertex:hT,dithering_fragment:dT,dithering_pars_fragment:pT,roughnessmap_fragment:mT,roughnessmap_pars_fragment:gT,shadowmap_pars_fragment:vT,shadowmap_pars_vertex:_T,shadowmap_vertex:xT,shadowmask_pars_fragment:yT,skinbase_vertex:ST,skinning_pars_vertex:MT,skinning_vertex:ET,skinnormal_vertex:wT,specularmap_fragment:TT,specularmap_pars_fragment:AT,tonemapping_fragment:RT,tonemapping_pars_fragment:CT,transmission_fragment:bT,transmission_pars_fragment:PT,uv_pars_fragment:LT,uv_pars_vertex:NT,uv_vertex:IT,worldpos_vertex:DT,background_vert:UT,background_frag:OT,backgroundCube_vert:FT,backgroundCube_frag:kT,cube_vert:BT,cube_frag:zT,depth_vert:HT,depth_frag:GT,distance_vert:VT,distance_frag:WT,equirect_vert:XT,equirect_frag:qT,linedashed_vert:YT,linedashed_frag:$T,meshbasic_vert:KT,meshbasic_frag:ZT,meshlambert_vert:JT,meshlambert_frag:QT,meshmatcap_vert:jT,meshmatcap_frag:eA,meshnormal_vert:tA,meshnormal_frag:nA,meshphong_vert:iA,meshphong_frag:rA,meshphysical_vert:sA,meshphysical_frag:oA,meshtoon_vert:aA,meshtoon_frag:lA,points_vert:cA,points_frag:uA,shadow_vert:fA,shadow_frag:hA,sprite_vert:dA,sprite_frag:pA},Ue={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Ai={basic:{uniforms:Sn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Sn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Sn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Sn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Sn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Ke(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Sn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Sn([Ue.points,Ue.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Sn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Sn([Ue.common,Ue.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Sn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Sn([Ue.sprite,Ue.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Sn([Ue.common,Ue.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Sn([Ue.lights,Ue.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Ai.physical={uniforms:Sn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Ul={r:0,b:0,g:0},mA=new Et,Gx=new je;Gx.set(-1,0,0,0,1,0,0,0,1);function gA(n,e,t,i,r,s){const o=new Ke(0);let a=r===!0?0:1,l,c,u=null,d=0,f=null;function p(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){const y=v.backgroundBlurriness>0;S=e.get(S,y)}return S}function m(v){let S=!1;const y=p(v);y===null?g(o,a):y&&y.isColor&&(g(y,1),S=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(v,S){const y=p(S);y&&y.isCubeTexture?(c===void 0&&(c=new Bt(new rt(1,1,1),new ms({name:"BackgroundCubeMaterial",uniforms:vo(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mA.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gx),c.material.toneMapped=ut.getTransfer(y.colorSpace)!==_t,(u!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Bt(new pi(2,2),new ms({name:"BackgroundMaterial",uniforms:vo(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ut.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,S){v.getRGB(Ul,Dx(n)),t.buffers.color.setClear(Ul.r,Ul.g,Ul.b,S,s)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:M,dispose:h}}function vA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(P,I,U,N,C){let V=!1;const F=d(P,N,U,I);s!==F&&(s=F,c(s.object)),V=p(P,N,U,C),V&&m(P,N,U,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(P,I,U,N),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function d(P,I,U,N){const C=N.wireframe===!0;let V=i[I.id];V===void 0&&(V={},i[I.id]=V);const F=P.isInstancedMesh===!0?P.id:0;let B=V[F];B===void 0&&(B={},V[F]=B);let D=B[U.id];D===void 0&&(D={},B[U.id]=D);let W=D[C];return W===void 0&&(W=f(l()),D[C]=W),W}function f(P){const I=[],U=[],N=[];for(let C=0;C<t;C++)I[C]=0,U[C]=0,N[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:N,object:P,attributes:{},index:null}}function p(P,I,U,N){const C=s.attributes,V=I.attributes;let F=0;const B=U.getAttributes();for(const D in B)if(B[D].location>=0){const K=C[D];let de=V[D];if(de===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(de=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(de=P.instanceColor)),K===void 0||K.attribute!==de||de&&K.data!==de.data)return!0;F++}return s.attributesNum!==F||s.index!==N}function m(P,I,U,N){const C={},V=I.attributes;let F=0;const B=U.getAttributes();for(const D in B)if(B[D].location>=0){let K=V[D];K===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));const de={};de.attribute=K,K&&K.data&&(de.data=K.data),C[D]=de,F++}s.attributes=C,s.attributesNum=F,s.index=N}function M(){const P=s.newAttributes;for(let I=0,U=P.length;I<U;I++)P[I]=0}function g(P){h(P,0)}function h(P,I){const U=s.newAttributes,N=s.enabledAttributes,C=s.attributeDivisors;U[P]=1,N[P]===0&&(n.enableVertexAttribArray(P),N[P]=1),C[P]!==I&&(n.vertexAttribDivisor(P,I),C[P]=I)}function v(){const P=s.newAttributes,I=s.enabledAttributes;for(let U=0,N=I.length;U<N;U++)I[U]!==P[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function S(P,I,U,N,C,V,F){F===!0?n.vertexAttribIPointer(P,I,U,C,V):n.vertexAttribPointer(P,I,U,N,C,V)}function y(P,I,U,N){M();const C=N.attributes,V=U.getAttributes(),F=I.defaultAttributeValues;for(const B in V){const D=V[B];if(D.location>=0){let W=C[B];if(W===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),W!==void 0){const K=W.normalized,de=W.itemSize,Re=e.get(W);if(Re===void 0)continue;const Y=Re.buffer,he=Re.type,q=Re.bytesPerElement,ee=he===n.INT||he===n.UNSIGNED_INT||W.gpuType===hp;if(W.isInterleavedBufferAttribute){const re=W.data,ve=re.isInterleavedBuffer===!0?re.stride:re.itemSize,We=W.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Le=0;Le<D.locationSize;Le++)h(D.location+Le,re.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Le=0;Le<D.locationSize;Le++)g(D.location+Le);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Le=0;Le<D.locationSize;Le++)S(D.location+Le,de/D.locationSize,he,K,ve*q,(We+de/D.locationSize*Le)*q,ee)}else{if(W.isInstancedBufferAttribute){for(let re=0;re<D.locationSize;re++)h(D.location+re,W.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let re=0;re<D.locationSize;re++)g(D.location+re);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let re=0;re<D.locationSize;re++)S(D.location+re,de/D.locationSize,he,K,de*q,de/D.locationSize*re*q,ee)}}else if(F!==void 0){const K=F[B];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(D.location,K);break;case 3:n.vertexAttrib3fv(D.location,K);break;case 4:n.vertexAttrib4fv(D.location,K);break;default:n.vertexAttrib1fv(D.location,K)}}}}v()}function w(){b();for(const P in i){const I=i[P];for(const U in I){const N=I[U];for(const C in N){const V=N[C];for(const F in V)u(V[F].object),delete V[F];delete N[C]}}delete i[P]}}function A(P){if(i[P.id]===void 0)return;const I=i[P.id];for(const U in I){const N=I[U];for(const C in N){const V=N[C];for(const F in V)u(V[F].object),delete V[F];delete N[C]}}delete i[P.id]}function _(P){for(const I in i){const U=i[I];for(const N in U){const C=U[N];if(C[P.id]===void 0)continue;const V=C[P.id];for(const F in V)u(V[F].object),delete V[F];delete C[P.id]}}}function x(P){for(const I in i){const U=i[I],N=P.isInstancedMesh===!0?P.id:0,C=U[N];if(C!==void 0){for(const V in C){const F=C[V];for(const B in F)u(F[B].object),delete F[B];delete C[V]}delete U[N],Object.keys(U).length===0&&delete i[I]}}}function b(){T(),o=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:g,disableUnusedAttributes:v}}function _A(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function xA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==bi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const x=_===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Gn&&_!==mi&&!x&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:w,samples:A}}function yA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new xr,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const m=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,h=n.get(d);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{const v=s?0:i,S=v*4;let y=h.clippingState||null;l.value=y,y=u(m,f,S,p);for(let w=0;w!==S;++w)y[w]=t[w];h.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,m){const M=d!==null?d.length:0;let g=null;if(M!==0){if(g=l.value,m!==!0||g===null){const h=p+M*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<h)&&(g=new Float32Array(h));for(let S=0,y=p;S!==M;++S,y+=4)o.copy(d[S]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}class bp extends Ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Mx(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new rt(5,5,5),s=new ms({name:"CubemapFromEquirect",uniforms:vo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:to});s.uniforms.tEquirect.value=t;const o=new Bt(r,s),a=t.minFilter;return t.minFilter===wr&&(t.minFilter=Ln),new ud(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const O0=256,SA=3,MA=20,Vx=256,Wx=16,EA=3,wA=new G,TA=new Ke;class Ba{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ud(1,10,null),this._boxMesh=new Bt(new rt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=wA}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(TA));const g=new ud(i,r,u);return g.position.copy(a),g.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=k0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(O0,_1(e))}_fromTexture(e,t){e.mapping===uo||e.mapping===La?this._setSize(e.image.length===0?O0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=F0(e,!1,!1),i=Math.log2(e)-SA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=F0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===uo||e.mapping===La?(this._cubemapMaterial===null&&(this._cubemapMaterial=B0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=k0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=AA(),this._integrationMaterial=RA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Wx);for(let o=0;o<=i;o++){const a=Ba.lodToRoughness(o,i);if(o>i-EA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Vx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=CA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function F0(n,e,t){return new bp(n,{minFilter:wr,generateMipmaps:e,type:Ui,colorSpace:Bc,depthBuffer:t})}function Ya(n,e,t){return new ms({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:wn,blending:to,depthTest:!1,depthWrite:!1})}function AA(){return Ya("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function RA(){return Ya("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function CA(){return Ya("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${MA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function k0(){return Ya("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function B0(){return Ya("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===Hu||p===Gu)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const M=new bp(m.height);return M.fromEquirectangularTexture(n,f),e.set(f,M),f.addEventListener("dispose",c),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,m=p===Hu||p===Gu,M=p===uo||p===La;if(m||M){let g=t.get(f);const h=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return i===null&&(i=new Ba(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const v=f.image;return m&&v&&v.height>0||M&&v&&l(v)?(i===null&&(i=new Ba(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,p){return p===Hu?f.mapping=uo:p===Gu&&(f.mapping=La),f}function l(f){let p=0;const m=6;for(let M=0;M<m;M++)f[M]!==void 0&&p++;return p===m}function c(f){const p=f.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function PA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&uc("WebGLRenderer: "+i+" extension not supported."),r}}}function LA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const M=s.get(m);M&&(e.remove(M),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function u(m){const M=m.attributes;for(const g in M)e.update(M[g],n.ARRAY_BUFFER)}function d(m){const M=m.index,g=m.attributes.position;let h=0;if(g===void 0)return;const v=M!==null?M.array.length:g.array.length/3-1,S=g.count>=65535?yx:xx,y=new S(Math.ceil(v/3)*6,1),w=y.array;if(M!==null){const _=M.array;h=M.version;for(let x=0,b=0;x<v;x+=3){const T=_[x+0],P=_[x+1],I=_[x+2];w[b++]=T,w[b++]=P,w[b++]=P,w[b++]=I,w[b++]=I,w[b++]=T}}else{h=g.version;for(let _=0,x=0;_<v;_+=3){const b=_+0,T=_+1,P=_+2;w[x++]=b,w[x++]=T,w[x++]=T,w[x++]=P,w[x++]=P,w[x++]=b}}y.version=h;const A=s.get(m);A&&e.remove(A),s.set(m,y)}function f(m){const M=s.get(m);if(M){const g=m.index;g!==null&&M.version<g.version&&d(m)}else d(m);return s.get(m)}function p(){for(const m in r){const M=r[m].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function NA(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*o),t.update(f,i,1)}function c(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,d*o,p),t.update(f,i,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,p);let M=0;for(let g=0;g<p;g++)M+=f[g];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function IA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:pt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function DA(n,e,t){const i=new WeakMap,r=new Dt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let T=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",T)};var p=T;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),M===!0&&(y=2),g===!0&&(y=3);let w=a.attributes.position.count*y,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*A*4*d),x=new gx(_,w,A,d);x.type=mi,x.needsUpdate=!0;const b=y*4;for(let P=0;P<d;P++){const I=h[P],U=v[P],N=S[P],C=w*A*4*P;for(let V=0;V<I.count;V++){const F=V*b;m===!0&&(r.fromBufferAttribute(I,V),_[C+F+0]=r.x,_[C+F+1]=r.y,_[C+F+2]=r.z,_[C+F+3]=0),M===!0&&(r.fromBufferAttribute(U,V),_[C+F+4]=r.x,_[C+F+5]=r.y,_[C+F+6]=r.z,_[C+F+7]=0),g===!0&&(r.fromBufferAttribute(N,V),_[C+F+8]=r.x,_[C+F+9]=r.y,_[C+F+10]=r.z,_[C+F+11]=N.itemSize===4?r.w:1)}}f={count:d,texture:x,size:new Pe(w,A)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const M=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function UA(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return f}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const OA={[j_]:"LINEAR_TONE_MAPPING",[ex]:"REINHARD_TONE_MAPPING",[tx]:"CINEON_TONE_MAPPING",[fp]:"ACES_FILMIC_TONE_MAPPING",[ix]:"AGX_TONE_MAPPING",[rx]:"NEUTRAL_TONE_MAPPING",[nx]:"CUSTOM_TONE_MAPPING"};function FA(n,e,t,i,r,s){const o=new Ni(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Rn;u.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new yt([0,2,0,0,2,0],2));const d=new RE({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Bt(u,d),p=new zx(-1,1,1,-1,0,1);let m=null,M=null,g=!1,h,v=null,S=[],y=!1;this.setSize=function(w,A){o.setSize(w,A),a!==null&&a.setSize(w,A),l!==null&&l.setSize(w,A);for(let _=0;_<S.length;_++){const x=S[_];x.setSize&&x.setSize(w,A)}},this.setEffects=function(w){S=w,y=S.length>0&&S[0].isRenderPass===!0;const A=o.width,_=o.height;S.length>0&&a===null&&(a=new Ni(A,_,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),l=new Ni(A,_,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));const x=r===!0&&S.some(b=>b.needsDepthTexture===!0);x!==(o.depthTexture!==null)&&(x===!0&&c===null&&(c=new mo(A,_),s===!0&&(c.format=Tr,c.type=ho)),o.dispose(),o.depthTexture=x?c:null,o.resolveDepthBuffer=x,o.storeMultisampledDepthBuffer=x);for(let b=0;b<S.length;b++){const T=S[b];T.setSize&&T.setSize(A,_),x&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(w,A){if(g||w.toneMapping===nr&&S.length===0)return!1;if(v=A,A!==null){const _=A.width,x=A.height;(o.width!==_||o.height!==x)&&this.setSize(_,x)}return y===!1&&w.setRenderTarget(o),h=w.toneMapping,w.toneMapping=nr,!0},this.hasRenderPass=function(){return y},this.end=function(w,A){w.toneMapping=h,g=!0;let _=o,x=a;for(let b=0;b<S.length;b++){const T=S[b];T.enabled!==!1&&(T.render(w,x,_,A),T.needsSwap!==!1&&(_=x,x=x===a?l:a))}if(m!==w.outputColorSpace||M!==w.toneMapping){m=w.outputColorSpace,M=w.toneMapping,d.defines={},ut.getTransfer(m)===_t&&(d.defines.SRGB_TRANSFER="");const b=OA[M];b&&(d.defines[b]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(v),w.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const Xx=new gn,qx=new mo(1,1),Yx=new wx(1),$x=new gx,Kx=new A1,Zx=new Mx,z0=[],H0=[],G0=new Float32Array(16),V0=new Float32Array(9),W0=new Float32Array(4);function Eo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=z0[r];if(s===void 0&&(s=new Float32Array(r),z0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function du(n,e){let t=H0[e];t===void 0&&(t=new Int32Array(e),H0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function kA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function BA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function zA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function HA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function GA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;W0.set(i),n.uniformMatrix2fv(this.addr,!1,W0),Jt(t,i)}}function VA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;V0.set(i),n.uniformMatrix3fv(this.addr,!1,V0),Jt(t,i)}}function WA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;G0.set(i),n.uniformMatrix4fv(this.addr,!1,G0),Jt(t,i)}}function XA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function qA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function YA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function $A(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function KA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ZA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function JA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function QA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function pu(n){return n.version===0&&(n.compareFunction=px,n.needsUpdate=!0),n}function jA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=pu(qx):s=Xx,t.setTexture2D(e||s,r)}function e2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Kx,r)}function t2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=pu(Yx):s=Zx,t.setTextureCube(e||s,r)}function n2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||$x,r)}function i2(n){switch(n){case 5126:return kA;case 35664:return BA;case 35665:return zA;case 35666:return HA;case 35674:return GA;case 35675:return VA;case 35676:return WA;case 5124:case 35670:return XA;case 35667:case 35671:return qA;case 35668:case 35672:return YA;case 35669:case 35673:return $A;case 5125:return KA;case 36294:return ZA;case 36295:return JA;case 36296:return QA;case 35678:case 36198:case 36298:case 36306:case 35682:return jA;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return n2}}function r2(n,e){n.uniform1fv(this.addr,e)}function s2(n,e){const t=Eo(e,this.size,2);n.uniform2fv(this.addr,t)}function o2(n,e){const t=Eo(e,this.size,3);n.uniform3fv(this.addr,t)}function a2(n,e){const t=Eo(e,this.size,4);n.uniform4fv(this.addr,t)}function l2(n,e){const t=Eo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function c2(n,e){const t=Eo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function u2(n,e){const t=Eo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function f2(n,e){n.uniform1iv(this.addr,e)}function h2(n,e){n.uniform2iv(this.addr,e)}function d2(n,e){n.uniform3iv(this.addr,e)}function p2(n,e){n.uniform4iv(this.addr,e)}function m2(n,e){n.uniform1uiv(this.addr,e)}function g2(n,e){n.uniform2uiv(this.addr,e)}function v2(n,e){n.uniform3uiv(this.addr,e)}function _2(n,e){n.uniform4uiv(this.addr,e)}function x2(n,e,t){const i=this.cache,r=e.length,s=du(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=pu(qx):o=Xx;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function y2(n,e,t){const i=this.cache,r=e.length,s=du(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Kx,s[o])}function S2(n,e,t){const i=this.cache,r=e.length,s=du(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=pu(Yx):o=Zx;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function M2(n,e,t){const i=this.cache,r=e.length,s=du(t,r);Zt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||$x,s[o])}function E2(n){switch(n){case 5126:return r2;case 35664:return s2;case 35665:return o2;case 35666:return a2;case 35674:return l2;case 35675:return c2;case 35676:return u2;case 5124:case 35670:return f2;case 35667:case 35671:return h2;case 35668:case 35672:return d2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return g2;case 36295:return v2;case 36296:return _2;case 35678:case 36198:case 36298:case 36306:case 35682:return x2;case 35679:case 36299:case 36307:return y2;case 35680:case 36300:case 36308:case 36293:return S2;case 36289:case 36303:case 36311:case 36292:return M2}}class w2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=i2(t.type)}}class T2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E2(t.type)}}class A2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const _f=/(\w+)(\])?(\[|\.)?/g;function X0(n,e){n.seq.push(e),n.map[e.id]=e}function R2(n,e,t){const i=n.name,r=i.length;for(_f.lastIndex=0;;){const s=_f.exec(i),o=_f.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){X0(t,c===void 0?new w2(a,n,e):new T2(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new A2(a),X0(t,d)),t=d}}}class fc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);R2(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function q0(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const C2=37297;let b2=0;function P2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Y0=new je;function L2(n){ut._getMatrix(Y0,ut.workingColorSpace,n);const e=`mat3( ${Y0.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case zc:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $0(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+P2(n.getShaderSource(e),a)}else return s}function N2(n,e){const t=L2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const I2={[j_]:"Linear",[ex]:"Reinhard",[tx]:"Cineon",[fp]:"ACESFilmic",[ix]:"AgX",[rx]:"Neutral",[nx]:"Custom"};function D2(n,e){const t=I2[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ol=new G;function U2(){ut.getLuminanceCoefficients(Ol);const n=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function F2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function k2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Jo(n){return n!==""}function K0(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Z0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const B2=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(n){return n.replace(B2,z2)}function z2(n,e){const t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fd(t)}const H2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J0(n){return n.replace(H2,G2)}function G2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Q0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const V2={[sc]:"SHADOWMAP_TYPE_PCF",[Ko]:"SHADOWMAP_TYPE_VSM"};function W2(n){return V2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const X2={[La]:"ENVMAP_MODE_REFRACTION"};function q2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":X2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Y2={[cu]:"ENVMAP_BLENDING_MULTIPLY",[t1]:"ENVMAP_BLENDING_MIX",[n1]:"ENVMAP_BLENDING_ADD"};function $2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Y2[n.combine]||"ENVMAP_BLENDING_NONE"}function K2(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=W2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=q2(t),d=$2(t),f=O2(t),p=F2(s),m=r.createProgram();let M,g,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Jo).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Jo).join(`
`),g.length>0&&(g+=`
`)):(M=[Q0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),g=[Q0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==nr?"#define TONE_MAPPING":"",t.toneMapping!==nr?it.tonemapping_pars_fragment:"",t.toneMapping!==nr?D2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,N2("linearToOutputTexel",t.outputColorSpace),U2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jo).join(`
`)),o=fd(o),o=K0(o,t),o=Z0(o,t),a=fd(a),a=K0(a,t),a=Z0(a,t),o=J0(o),a=J0(a),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===t0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===t0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=h+M+o,S=h+g+a,y=q0(r,r.VERTEX_SHADER,v),w=q0(r,r.FRAGMENT_SHADER,S);r.attachShader(m,y),r.attachShader(m,w),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function A(T){if(n.debug.checkShaderErrors){const P=r.getProgramInfoLog(m)||"",I=r.getShaderInfoLog(y)||"",U=r.getShaderInfoLog(w)||"",N=P.trim(),C=I.trim(),V=U.trim();let F=!0,B=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,y,w);else{const D=$0(r,y,"vertex"),W=$0(r,w,"fragment");pt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+D+`
`+W)}else N!==""?Je("WebGLProgram: Program Info Log:",N):(C===""||V==="")&&(B=!1);B&&(T.diagnostics={runnable:F,programLog:N,vertexShader:{log:C,prefix:M},fragmentShader:{log:V,prefix:g}})}r.deleteShader(y),r.deleteShader(w),_=new fc(r,m),x=k2(r,m)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(m,C2)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}let Z2=0;class J2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Q2(e),t.set(e,i)),i}}class Q2{constructor(e){this.id=Z2++,this.code=e,this.usedTimes=0}}function j2(n){return n===hs||n===Fc||n===kc}function eR(n,e,t,i,r,s){const o=new vx,a=new J2,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,x,b,T,P,I){const U=T.fog,N=P.geometry,C=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||C,V),B=f[_.type];let D=i.precision;_.precision!==null&&(D=i.getMaxPrecision(_.precision),D!==_.precision&&Je("WebGLProgram.getParameters:",_.precision,"not supported, using",D,"instead."));const W=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,K=W!==void 0?W.length:0;let de=0;N.morphAttributes.position!==void 0&&(de=1),N.morphAttributes.normal!==void 0&&(de=2),N.morphAttributes.color!==void 0&&(de=3);let Re,Y,he,q;if(B){const Me=Ai[B];Re=Me.vertexShader,Y=Me.fragmentShader}else{Re=_.vertexShader,Y=_.fragmentShader;const Me=a.getVertexShaderStage(_),nt=a.getFragmentShaderStage(_);a.update(_,Me,nt),he=Me.id,q=nt.id}const ee=n.getRenderTarget(),re=n.state.buffers.depth.getReversed(),ve=P.isInstancedMesh===!0,We=P.isBatchedMesh===!0,Le=!!_.map,Xe=!!_.matcap,ze=!!F,ae=ze&&F.isPMREMTexture===!0,xe=!!_.aoMap,ie=!!_.lightMap,j=!!_.bumpMap&&_.wireframe===!1,pe=!!_.normalMap,Fe=!!_.displacementMap,Ne=!!_.emissiveMap,Ze=!!_.metalnessMap,Qe=!!_.roughnessMap,st=_.anisotropy>0,H=_.clearcoat>0,St=_.diffuseRoughness>0,Ye=_.dispersion>0,ft=_.retroreflectivity>0,_e=_.iridescence>0,tt=_.sheen>0,De=_.transmission>0,$e=st&&!!_.anisotropyMap,L=H&&!!_.clearcoatMap,E=H&&!!_.clearcoatNormalMap,$=H&&!!_.clearcoatRoughnessMap,fe=St&&!!_.diffuseRoughnessMap,ce=_e&&!!_.iridescenceMap,we=_e&&!!_.iridescenceThicknessMap,Te=tt&&!!_.sheenColorMap,se=tt&&!!_.sheenRoughnessMap,le=!!_.specularMap,Se=!!_.specularColorMap,O=!!_.specularIntensityMap,oe=De&&!!_.transmissionMap,ne=De&&!!_.thicknessMap,Ae=!!_.gradientMap,Ee=!!_.alphaMap,k=_.alphaTest>0,Q=!!_.alphaHash,ue=!!_.extensions;let X=nr;_.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(X=n.toneMapping);const me=ae?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Be={shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:Re,fragmentShader:Y,defines:_.defines,customVertexShaderID:he,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:D,batching:We,batchingColor:We&&P._colorsTexture!==null,instancing:ve,instancingColor:ve&&P.instanceColor!==null,instancingMorph:ve&&P.morphTexture!==null,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Le,matcap:Xe,envMap:ze,envMapMode:ze&&F.mapping,envMapPMREM:ae,envMapMaxLod:ae?me.length-1:null,envMapSize:ae?me[0].width:null,aoMap:xe,lightMap:ie,bumpMap:j,normalMap:pe,displacementMap:Fe,emissiveMap:Ne,normalMapObjectSpace:pe&&_.normalMapType===s1,normalMapTangentSpace:pe&&_.normalMapType===po,packedNormalMap:pe&&_.normalMapType===po&&j2(_.normalMap.format),metalnessMap:Ze,roughnessMap:Qe,anisotropy:st,anisotropyMap:$e,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:St,diffuseRoughnessMap:fe,dispersion:Ye,retroreflection:ft,iridescence:_e,iridescenceMap:ce,iridescenceThicknessMap:we,sheen:tt,sheenColorMap:Te,sheenRoughnessMap:se,specularMap:le,specularColorMap:Se,specularIntensityMap:O,transmission:De,transmissionMap:oe,thicknessMap:ne,gradientMap:Ae,opaque:_.transparent===!1&&_.blending===ua&&_.alphaToCoverage===!1,alphaMap:Ee,alphaTest:k,alphaHash:Q,combine:_.combine,mapUv:Le&&p(_.map.channel),aoMapUv:xe&&p(_.aoMap.channel),lightMapUv:ie&&p(_.lightMap.channel),bumpMapUv:j&&p(_.bumpMap.channel),normalMapUv:pe&&p(_.normalMap.channel),displacementMapUv:Fe&&p(_.displacementMap.channel),emissiveMapUv:Ne&&p(_.emissiveMap.channel),metalnessMapUv:Ze&&p(_.metalnessMap.channel),roughnessMapUv:Qe&&p(_.roughnessMap.channel),anisotropyMapUv:$e&&p(_.anisotropyMap.channel),clearcoatMapUv:L&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(_.sheenRoughnessMap.channel),specularMapUv:le&&p(_.specularMap.channel),specularColorMapUv:Se&&p(_.specularColorMap.channel),specularIntensityMapUv:O&&p(_.specularIntensityMap.channel),transmissionMapUv:oe&&p(_.transmissionMap.channel),thicknessMapUv:ne&&p(_.thicknessMap.channel),alphaMapUv:Ee&&p(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(pe||st),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(Le||Ee),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:de,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:I.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:X,decodeVideoTexture:Le&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===_t,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ci,flipSided:_.side===wn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ue&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&_.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function M(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const b in _.defines)x.push(b),x.push(_.defines[b]);return _.isRawShaderMaterial===!1&&(g(x,_),h(x,_),x.push(n.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function g(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapPMREM),_.push(x.envMapMaxLod),_.push(x.envMapSize),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.diffuseRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.numLightProbeGrids),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function h(_,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){const x=f[_.type];let b;if(x){const T=Ai[x];b=wE.clone(T.uniforms)}else b=_.uniforms;return b}function S(_,x){let b=u.get(x);return b!==void 0?++b.usedTimes:(b=new K2(n,x,_,r),c.push(b),u.set(x,b)),b}function y(_){if(--_.usedTimes===0){const x=c.indexOf(_);c[x]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:A}}function tR(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function nR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function j0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function eg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,M,g,h){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:g,group:h},n[e]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=m,v.materialVariant=o(f),v.groupOrder=M,v.renderOrder=f.renderOrder,v.z=g,v.group=h),e++,v}function l(f,p,m,M,g,h,v){v.reversedDepth===!0&&(g=-g);const S=a(f,p,m,M,g,h);m.transmission>0?i.push(S):m.transparent===!0?r.push(S):t.push(S)}function c(f,p,m,M,g,h){const v=a(f,p,m,M,g,h);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function u(f,p){t.length>1&&t.sort(f||nR),i.length>1&&i.sort(p||j0),r.length>1&&r.sort(p||j0)}function d(){for(let f=e,p=n.length;f<p;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function iR(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new eg,n.set(i,[o])):r>=s.length?(o=new eg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function rR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ke};break;case"SpotLight":t={position:new G,direction:new G,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function sR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let oR=0;function aR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function lR(n){const e=new rR,t=sR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);const r=new G,s=new Et,o=new Et;function a(c){let u=0,d=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,m=0,M=0,g=0,h=0,v=0,S=0,y=0,w=0,A=0,_=0,x=0,b=0,T=0;c.sort(aR);for(let I=0,U=c.length;I<U;I++){const N=c[I],C=N.color,V=N.intensity,F=N.distance;let B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===hs?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=C.r*V,d+=C.g*V,f+=C.b*V;else if(N.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(N.sh.coefficients[D],V);T++}else if(N.isSunLight){const D=e.get(N);if(D.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const W=N.shadow,K=t.get(N);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[m]=K,i.sunShadowMap[m]=B;const de=W.getViewportCount();for(let Re=0;Re<de;Re++)i.sunShadowMatrix[M+Re]=W.getMatrix(Re),i.sunShadowCascade[M+Re]=W._cascadeData[Re];M+=de,m++}i.sun[p]=D,p++}else if(N.isDirectionalLight){const D=e.get(N);if(D.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const W=N.shadow,K=t.get(N);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,i.directionalShadow[g]=K,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=N.shadow.matrix,w++}i.directional[g]=D,g++}else if(N.isSpotLight){const D=e.get(N);D.position.setFromMatrixPosition(N.matrixWorld),D.color.copy(C).multiplyScalar(V),D.distance=F,D.coneCos=Math.cos(N.angle),D.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),D.decay=N.decay,i.spot[v]=D;const W=N.shadow;if(N.map&&(i.spotLightMap[x]=N.map,x++,W.updateMatrices(N),N.castShadow&&b++),i.spotLightMatrix[v]=W.matrix,N.castShadow){const K=t.get(N);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=B,_++}v++}else if(N.isRectAreaLight){const D=e.get(N);D.color.copy(C).multiplyScalar(V),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),i.rectArea[S]=D,S++}else if(N.isPointLight){const D=e.get(N);if(D.color.copy(N.color).multiplyScalar(N.intensity),D.distance=N.distance,D.decay=N.decay,N.castShadow){const W=N.shadow,K=t.get(N);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,i.pointShadow[h]=K,i.pointShadowMap[h]=B,i.pointShadowMatrix[h]=N.shadow.matrix,A++}i.point[h]=D,h++}else if(N.isHemisphereLight){const D=e.get(N);D.skyColor.copy(N.color).multiplyScalar(V),D.groundColor.copy(N.groundColor).multiplyScalar(V),i.hemi[y]=D,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const P=i.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==h||P.spotLength!==v||P.rectAreaLength!==S||P.hemiLength!==y||P.numSunShadows!==m||P.numDirectionalShadows!==w||P.numPointShadows!==A||P.numSpotShadows!==_||P.numSpotMaps!==x||P.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=S,i.point.length=h,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+x-b,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=T,P.sunLength=p,P.directionalLength=g,P.pointLength=h,P.spotLength=v,P.rectAreaLength=S,P.hemiLength=y,P.numSunShadows=m,P.numDirectionalShadows=w,P.numPointShadows=A,P.numSpotShadows=_,P.numSpotMaps=x,P.numLightProbes=T,i.version=oR++)}function l(c,u){let d=0,f=0,p=0,m=0,M=0,g=0;const h=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){const y=c[v];if(y.isSunLight){const w=i.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(h),d++}else if(y.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(h),f++}else if(y.isSpotLight){const w=i.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(h),w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(h),m++}else if(y.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(h),o.identity(),s.copy(y.matrixWorld),s.premultiply(h),o.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(h),p++}else if(y.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(h),g++}}}return{setup:a,setupView:l,state:i}}function tg(n){const e=new lR(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function cR(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new tg(n),e.set(r,[a])):s>=o.length?(a=new tg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const uR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hR=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],dR=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],ng=new Et,zo=new G,xf=new G;function pR(n,e,t){let i=new Da;const r=new Pe,s=new Pe,o=new Dt,a=new bE,l=new PE,c={},u=t.maxTextureSize,d={[fs]:wn,[wn]:fs,[Ci]:Ci},f=new ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:uR,fragmentShader:fR}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new Rn;m.setAttribute("position",new rr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Bt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let h=this.type;this.render=function(A,_,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Z_&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sc);const b=n.getRenderTarget(),T=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),I=n.state;I.setBlending(to),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=h!==this.type;U&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(C=>C.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,C=A.length;N<C;N++){const V=A[N],F=V.shadow;if(F===void 0){Je("WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const B=F.getFrameExtents();r.multiply(B),s.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/B.x),r.x=s.x*B.x,F.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/B.y),r.y=s.y*B.y,F.mapSize.y=s.y));const D=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=D,F.map===null||U===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ko){if(V.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Ni(r.x,r.y,{format:hs,type:Ui,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),F.map.texture.name=V.name+".shadowMap",F.map.depthTexture=new mo(r.x,r.y,mi),F.map.depthTexture.name=V.name+".shadowMapDepth",F.map.depthTexture.format=kr,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=sn,F.map.depthTexture.magFilter=sn}else V.isPointLight?(F.map=new bp(r.x),F.map.depthTexture=new wx(r.x,Di)):(F.map=new Ni(r.x,r.y),F.map.depthTexture=new mo(r.x,r.y,Di)),F.map.depthTexture.name=V.name+".shadowMap",F.map.depthTexture.format=kr,this.type===sc?(F.map.depthTexture.compareFunction=D?dx:hx,F.map.depthTexture.minFilter=Ln,F.map.depthTexture.magFilter=Ln):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=sn,F.map.depthTexture.magFilter=sn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);const W=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();V.isPointLight!==!0&&F.updateMatrices(V,x);const K=F.camera.layers.mask&4294967294?F.camera.layers:x.layers;for(let de=0;de<W;de++){const Re=F.getCamera(de);if(V.isPointLight){const Y=F.camera,he=F.matrix,q=V.distance||Y.far;q!==Y.far&&(Y.far=q,Y.updateProjectionMatrix()),zo.setFromMatrixPosition(V.matrixWorld),Y.position.copy(zo),xf.copy(Y.position),xf.add(hR[de]),Y.up.copy(dR[de]),Y.lookAt(xf),Y.updateMatrixWorld(),he.makeTranslation(-zo.x,-zo.y,-zo.z),ng.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),F._frustum.setFromProjectionMatrix(ng,Y.coordinateSystem,Y.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,de),n.clear();else{de===0&&(n.setRenderTarget(F.map),n.clear());const Y=F.getViewport(de);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),I.viewport(o)}i=F.getFrustum(de),y(_,x,Re,V,K,this.type)}F.isPointLightShadow!==!0&&this.type===Ko&&v(F,x),F.needsUpdate=!1}h=this.type,g.needsUpdate=!1,n.setRenderTarget(b,T,P)};function v(A,_){const x=e.update(M);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ni(r.x,r.y,{format:hs,type:Ui}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(_,null,x,f,M,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(_,null,x,p,M,null)}function S(A,_,x,b){let T=null;const P=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)T=P;else if(T=x.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const I=T.uuid,U=_.uuid;let N=c[I];N===void 0&&(N={},c[I]=N);let C=N[U];C===void 0&&(C=T.clone(),N[U]=C,_.addEventListener("dispose",w)),T=C}if(T.visible=_.visible,T.wireframe=_.wireframe,b===Ko?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:d[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,x.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const I=n.properties.get(T);I.light=x}return T}function y(A,_,x,b,T,P){if(A.visible===!1)return;if(A.layers.test(T)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===Ko)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);const N=e.update(A),C=A.material;if(Array.isArray(C)){const V=N.groups;for(let F=0,B=V.length;F<B;F++){const D=V[F],W=C[D.materialIndex];if(W&&W.visible){const K=S(A,W,b,P);A.onBeforeShadow(n,A,_,x,N,K,D),n.renderBufferDirect(x,null,N,K,A,D),A.onAfterShadow(n,A,_,x,N,K,D)}}}else if(C.visible){const V=S(A,C,b,P);A.onBeforeShadow(n,A,_,x,N,V,null),n.renderBufferDirect(x,null,N,V,A,null),A.onAfterShadow(n,A,_,x,N,V,null)}}const U=A.children;for(let N=0,C=U.length;N<C;N++)y(U[N],_,x,b,T,P)}function w(A){A.target.removeEventListener("dispose",w);for(const x in c){const b=c[x],T=A.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}function mR(n,e){function t(){let O=!1;const oe=new Dt;let ne=null;const Ae=new Dt(0,0,0,0);return{setMask:function(Ee){ne!==Ee&&!O&&(n.colorMask(Ee,Ee,Ee,Ee),ne=Ee)},setLocked:function(Ee){O=Ee},setClear:function(Ee,k,Q,ue,X){X===!0&&(Ee*=ue,k*=ue,Q*=ue),oe.set(Ee,k,Q,ue),Ae.equals(oe)===!1&&(n.clearColor(Ee,k,Q,ue),Ae.copy(oe))},reset:function(){O=!1,ne=null,Ae.set(-1,0,0,0)}}}function i(){let O=!1,oe=!1,ne=null,Ae=null,Ee=null;return{setReversed:function(k){if(oe!==k){const Q=e.get("EXT_clip_control");k?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),oe=k;const ue=Ee;Ee=null,this.setClear(ue)}},getReversed:function(){return oe},setTest:function(k){k?re(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(k){ne!==k&&!O&&(n.depthMask(k),ne=k)},setFunc:function(k){if(oe&&(k=g1[k]),Ae!==k){switch(k){case Mh:n.depthFunc(n.NEVER);break;case Eh:n.depthFunc(n.ALWAYS);break;case wh:n.depthFunc(n.LESS);break;case Pa:n.depthFunc(n.LEQUAL);break;case Th:n.depthFunc(n.EQUAL);break;case Ah:n.depthFunc(n.GEQUAL);break;case Rh:n.depthFunc(n.GREATER);break;case Ch:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=k}},setLocked:function(k){O=k},setClear:function(k){Ee!==k&&(Ee=k,oe&&(k=1-k),n.clearDepth(k))},reset:function(){O=!1,ne=null,Ae=null,Ee=null,oe=!1}}}function r(){let O=!1,oe=null,ne=null,Ae=null,Ee=null,k=null,Q=null,ue=null,X=null;return{setTest:function(me){O||(me?re(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(me){oe!==me&&!O&&(n.stencilMask(me),oe=me)},setFunc:function(me,Be,Me){(ne!==me||Ae!==Be||Ee!==Me)&&(n.stencilFunc(me,Be,Me),ne=me,Ae=Be,Ee=Me)},setOp:function(me,Be,Me){(k!==me||Q!==Be||ue!==Me)&&(n.stencilOp(me,Be,Me),k=me,Q=Be,ue=Me)},setLocked:function(me){O=me},setClear:function(me){X!==me&&(n.clearStencil(me),X=me)},reset:function(){O=!1,oe=null,ne=null,Ae=null,Ee=null,k=null,Q=null,ue=null,X=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},d={},f={},p=new WeakMap,m=[],M=null,g=!1,h=null,v=null,S=null,y=null,w=null,A=null,_=null,x=new Ke(0,0,0),b=0,T=!1,P=null,I=null,U=null,N=null,C=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,B=0;const D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(D)[1]),F=B>=1):D.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),F=B>=2);let W=null,K={};const de=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),Y=new Dt().fromArray(de),he=new Dt().fromArray(Re);function q(O,oe,ne,Ae){const Ee=new Uint8Array(4),k=n.createTexture();n.bindTexture(O,k),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Q=0;Q<ne;Q++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(oe+Q,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return k}const ee={};ee[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(n.DEPTH_TEST),o.setFunc(Pa),j(!1),pe(Jm),re(n.CULL_FACE),xe(to);function re(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function ve(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function We(O,oe){return f[O]!==oe?(n.bindFramebuffer(O,oe),f[O]=oe,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=oe),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function Le(O,oe){let ne=m,Ae=!1;if(O){ne=p.get(oe),ne===void 0&&(ne=[],p.set(oe,ne));const Ee=O.textures;if(ne.length!==Ee.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let k=0,Q=Ee.length;k<Q;k++)ne[k]=n.COLOR_ATTACHMENT0+k;ne.length=Ee.length,Ae=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(ne)}function Xe(O){return M!==O?(n.useProgram(O),M=O,!0):!1}const ze={[Ds]:n.FUNC_ADD,[kM]:n.FUNC_SUBTRACT,[BM]:n.FUNC_REVERSE_SUBTRACT};ze[zM]=n.MIN,ze[HM]=n.MAX;const ae={[GM]:n.ZERO,[VM]:n.ONE,[WM]:n.SRC_COLOR,[J_]:n.SRC_ALPHA,[ZM]:n.SRC_ALPHA_SATURATE,[$M]:n.DST_COLOR,[qM]:n.DST_ALPHA,[XM]:n.ONE_MINUS_SRC_COLOR,[Q_]:n.ONE_MINUS_SRC_ALPHA,[KM]:n.ONE_MINUS_DST_COLOR,[YM]:n.ONE_MINUS_DST_ALPHA,[JM]:n.CONSTANT_COLOR,[QM]:n.ONE_MINUS_CONSTANT_COLOR,[jM]:n.CONSTANT_ALPHA,[e1]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(O,oe,ne,Ae,Ee,k,Q,ue,X,me){if(O===to){g===!0&&(ve(n.BLEND),g=!1);return}if(g===!1&&(re(n.BLEND),g=!0),O!==FM){if(O!==h||me!==T){if((v!==Ds||w!==Ds)&&(n.blendEquation(n.FUNC_ADD),v=Ds,w=Ds),me)switch(O){case ua:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qm:n.blendFunc(n.ONE,n.ONE);break;case jm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case e0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pt("WebGLState: Invalid blending: ",O);break}else switch(O){case ua:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qm:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jm:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case e0:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",O);break}S=null,y=null,A=null,_=null,x.set(0,0,0),b=0,h=O,T=me}return}Ee=Ee||oe,k=k||ne,Q=Q||Ae,(oe!==v||Ee!==w)&&(n.blendEquationSeparate(ze[oe],ze[Ee]),v=oe,w=Ee),(ne!==S||Ae!==y||k!==A||Q!==_)&&(n.blendFuncSeparate(ae[ne],ae[Ae],ae[k],ae[Q]),S=ne,y=Ae,A=k,_=Q),(ue.equals(x)===!1||X!==b)&&(n.blendColor(ue.r,ue.g,ue.b,X),x.copy(ue),b=X),h=O,T=!1}function ie(O,oe){O.side===Ci?ve(n.CULL_FACE):re(n.CULL_FACE);let ne=O.side===wn;oe&&(ne=!ne),j(ne),O.blending===ua&&O.transparent===!1?xe(to):xe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const Ae=O.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ne(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(O){P!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),P=O)}function pe(O){O!==UM?(re(n.CULL_FACE),O!==I&&(O===Jm?n.cullFace(n.BACK):O===OM?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),I=O}function Fe(O){O!==U&&(F&&n.lineWidth(O),U=O)}function Ne(O,oe,ne){O?(re(n.POLYGON_OFFSET_FILL),(N!==oe||C!==ne)&&(N=oe,C=ne,o.getReversed()&&(oe=-oe,ne=-ne),n.polygonOffset(oe,ne))):ve(n.POLYGON_OFFSET_FILL)}function Ze(O){O?re(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function Qe(O){O===void 0&&(O=n.TEXTURE0+V-1),W!==O&&(n.activeTexture(O),W=O)}function st(O,oe,ne){ne===void 0&&(W===null?ne=n.TEXTURE0+V-1:ne=W);let Ae=K[ne];Ae===void 0&&(Ae={type:void 0,texture:void 0},K[ne]=Ae),(Ae.type!==O||Ae.texture!==oe)&&(W!==ne&&(n.activeTexture(ne),W=ne),n.bindTexture(O,oe||ee[O]),Ae.type=O,Ae.texture=oe)}function H(){const O=K[W];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function St(){try{n.compressedTexImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function Ye(){try{n.compressedTexImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function ft(){try{n.texSubImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function _e(){try{n.texSubImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function tt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function $e(){try{n.texStorage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function L(){try{n.texStorage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function E(){try{n.texImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function $(){try{n.texImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function fe(O){return d[O]!==void 0?d[O]:n.getParameter(O)}function ce(O,oe){d[O]!==oe&&(n.pixelStorei(O,oe),d[O]=oe)}function we(O){Y.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Y.copy(O))}function Te(O){he.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),he.copy(O))}function se(O,oe){let ne=c.get(oe);ne===void 0&&(ne=new WeakMap,c.set(oe,ne));let Ae=ne.get(O);Ae===void 0&&(Ae=n.getUniformBlockIndex(oe,O.name),n.uniformBlockBinding(oe,Ae,Ae),ne.set(O,Ae))}function le(O,oe,ne){const Ee=c.get(oe).get(O);l[Ee]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,ne),l[Ee]=ne)}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},W=null,K={},f={},l={},p=new WeakMap,m=[],M=null,g=!1,h=null,v=null,S=null,y=null,w=null,A=null,_=null,x=new Ke(0,0,0),b=0,T=!1,P=null,I=null,U=null,N=null,C=null,Y.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:re,disable:ve,bindFramebuffer:We,drawBuffers:Le,useProgram:Xe,setBlending:xe,setMaterial:ie,setFlipSided:j,setCullFace:pe,setLineWidth:Fe,setPolygonOffset:Ne,setScissorTest:Ze,activeTexture:Qe,bindTexture:st,unbindTexture:H,compressedTexImage2D:St,compressedTexImage3D:Ye,texImage2D:E,texImage3D:$,pixelStorei:ce,getParameter:fe,updateUBOMapping:se,uniformBlockBinding:le,texStorage2D:$e,texStorage3D:L,texSubImage2D:ft,texSubImage3D:_e,compressedTexSubImage2D:tt,compressedTexSubImage3D:De,scissor:we,viewport:Te,reset:Se}}function gR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,u=new WeakMap,d=new Set;let f;const p=new WeakMap,m=new Set,M=new FinalizationRegistry(L=>m.delete(L));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(L,E){return g?new OffscreenCanvas(L,E):Hc("canvas")}function v(L,E,$){let fe=1;const ce=$e(L);if((ce.width>$||ce.height>$)&&(fe=$/Math.max(ce.width,ce.height)),fe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const we=Math.floor(fe*ce.width),Te=Math.floor(fe*ce.height);f===void 0&&(f=h(we,Te));const se=E?h(we,Te):f;return se.width=we,se.height=Te,se.getContext("2d").drawImage(L,0,0,we,Te),Je("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+we+"x"+Te+")."),se}else return"data"in L&&Je("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),L;return L}function S(L){return L.generateMipmaps}function y(L){n.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(L,E,$,fe,ce,we=!1){if(L!==null){if(n[L]!==void 0)return n[L];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Te;fe&&(Te=e.get("EXT_texture_norm16"),Te||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=E;if(E===n.RED&&($===n.FLOAT&&(se=n.R32F),$===n.HALF_FLOAT&&(se=n.R16F),$===n.UNSIGNED_BYTE&&(se=n.R8),$===n.UNSIGNED_SHORT&&Te&&(se=Te.R16_EXT),$===n.SHORT&&Te&&(se=Te.R16_SNORM_EXT)),E===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.R8UI),$===n.UNSIGNED_SHORT&&(se=n.R16UI),$===n.UNSIGNED_INT&&(se=n.R32UI),$===n.BYTE&&(se=n.R8I),$===n.SHORT&&(se=n.R16I),$===n.INT&&(se=n.R32I)),E===n.RG&&($===n.FLOAT&&(se=n.RG32F),$===n.HALF_FLOAT&&(se=n.RG16F),$===n.UNSIGNED_BYTE&&(se=n.RG8),$===n.UNSIGNED_SHORT&&Te&&(se=Te.RG16_EXT),$===n.SHORT&&Te&&(se=Te.RG16_SNORM_EXT)),E===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RG8UI),$===n.UNSIGNED_SHORT&&(se=n.RG16UI),$===n.UNSIGNED_INT&&(se=n.RG32UI),$===n.BYTE&&(se=n.RG8I),$===n.SHORT&&(se=n.RG16I),$===n.INT&&(se=n.RG32I)),E===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RGB8UI),$===n.UNSIGNED_SHORT&&(se=n.RGB16UI),$===n.UNSIGNED_INT&&(se=n.RGB32UI),$===n.BYTE&&(se=n.RGB8I),$===n.SHORT&&(se=n.RGB16I),$===n.INT&&(se=n.RGB32I)),E===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),$===n.UNSIGNED_INT&&(se=n.RGBA32UI),$===n.BYTE&&(se=n.RGBA8I),$===n.SHORT&&(se=n.RGBA16I),$===n.INT&&(se=n.RGBA32I)),E===n.RGB&&($===n.UNSIGNED_SHORT&&Te&&(se=Te.RGB16_EXT),$===n.SHORT&&Te&&(se=Te.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),E===n.RGBA){const le=we?zc:ut.getTransfer(ce);$===n.FLOAT&&(se=n.RGBA32F),$===n.HALF_FLOAT&&(se=n.RGBA16F),$===n.UNSIGNED_BYTE&&(se=le===_t?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Te&&(se=Te.RGBA16_EXT),$===n.SHORT&&Te&&(se=Te.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(L,E){let $;return L?E===null||E===Di||E===ho?$=n.DEPTH24_STENCIL8:E===mi?$=n.DEPTH32F_STENCIL8:E===Na&&($=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Di||E===ho?$=n.DEPTH_COMPONENT24:E===mi?$=n.DEPTH_COMPONENT32F:E===Na&&($=n.DEPTH_COMPONENT16),$}function x(L,E){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==sn&&L.minFilter!==Ln?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function b(L){const E=new WeakRef(L);i.get(L).__ref=E,m.add(E),M.register(L,E,E)}function T(L){const E=i.get(L).__ref;E!==void 0&&(m.delete(E),M.unregister(E))}function P(L){U(L.target)}function I(L){N(L.target)}function U(L){L.removeEventListener("dispose",P),T(L),V(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&d.delete(L)}function N(L){L.removeEventListener("dispose",I),T(L),B(L)}function C(){for(const L of m){const E=L.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):U(E))}m.clear(),d.clear()}function V(L){const E=i.get(L);if(E.__webglInit===void 0)return;const $=L.source,fe=p.get($);if(fe){const ce=fe[E.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&F(L),Object.keys(fe).length===0&&p.delete($)}i.remove(L)}function F(L){const E=i.get(L);n.deleteTexture(E.__webglTexture);const $=L.source,fe=p.get($);delete fe[E.__cacheKey],o.memory.textures--}function B(L){const E=i.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();const $=L.depthTexture;if($&&$.renderTarget===L&&U($),L.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(E.__webglFramebuffer[ce]))for(let we=0;we<E.__webglFramebuffer[ce].length;we++)n.deleteFramebuffer(E.__webglFramebuffer[ce][we]);else n.deleteFramebuffer(E.__webglFramebuffer[ce]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ce])}else{if(Array.isArray(E.__webglFramebuffer))for(let ce=0;ce<E.__webglFramebuffer.length;ce++)n.deleteFramebuffer(E.__webglFramebuffer[ce]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ce=0;ce<E.__webglColorRenderbuffer.length;ce++)E.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ce]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const fe=L.textures;for(let ce=0,we=fe.length;ce<we;ce++){const Te=i.get(fe[ce]);Te.__webglTexture&&(n.deleteTexture(Te.__webglTexture),o.memory.textures--),i.remove(fe[ce])}i.remove(L)}let D=0;function W(){D=0}function K(){return D}function de(L){D=L}function Re(){const L=D;return L>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),D+=1,L}function Y(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function he(L,E){const $=i.get(L);if(L.isVideoTexture&&tt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){const fe=L.image;if(fe===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ie($,L,E);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+E)}function q(L,E){const $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){ie($,L,E);return}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+E)}function ee(L,E){const $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){ie($,L,E);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+E)}function re(L,E){const $=i.get(L);if(L.version>0&&$.__version!==L.version){j($,L,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+E)}const ve={[fo]:n.REPEAT,[er]:n.CLAMP_TO_EDGE,[bh]:n.MIRRORED_REPEAT},We={[sn]:n.NEAREST,[i1]:n.NEAREST_MIPMAP_NEAREST,[hl]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[Vu]:n.LINEAR_MIPMAP_NEAREST,[wr]:n.LINEAR_MIPMAP_LINEAR},Le={[a1]:n.NEVER,[px]:n.ALWAYS,[l1]:n.LESS,[hx]:n.LEQUAL,[c1]:n.EQUAL,[dx]:n.GEQUAL,[u1]:n.GREATER,[f1]:n.NOTEQUAL};function Xe(L,E){if(E.type===mi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ln||E.magFilter===Vu||E.magFilter===hl||E.magFilter===wr||E.minFilter===Ln||E.minFilter===Vu||E.minFilter===hl||E.minFilter===wr)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ve[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ve[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ve[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,We[E.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,We[E.minFilter]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Le[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===sn||E.minFilter!==hl&&E.minFilter!==wr||E.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ze(L,E){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",P),b(E));const fe=E.source;let ce=p.get(fe);ce===void 0&&(ce={},p.set(fe,ce));const we=Y(E);if(we!==L.__cacheKey){ce[we]===void 0&&(ce[we]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ce[we].usedTimes++;const Te=ce[L.__cacheKey];Te!==void 0&&(ce[L.__cacheKey].usedTimes--,Te.usedTimes===0&&F(E)),L.__cacheKey=we,L.__webglTexture=ce[we].texture}return $}function ae(L,E,$){return Math.floor(Math.floor(L/$)/E)}function xe(L,E,$,fe){const we=L.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,$,fe,E.data);else{we.sort((O,oe)=>O.start-oe.start);let Te=0;for(let O=1;O<we.length;O++){const oe=we[Te],ne=we[O],Ae=oe.start+oe.count,Ee=ae(ne.start,E.width,4),k=ae(oe.start,E.width,4);ne.start<=Ae+1&&Ee===k&&ae(ne.start+ne.count-1,E.width,4)===Ee?oe.count=Math.max(oe.count,ne.start+ne.count-oe.start):(++Te,we[Te]=ne)}we.length=Te+1;const se=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),Se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let O=0,oe=we.length;O<oe;O++){const ne=we[O],Ae=Math.floor(ne.start/4),Ee=Math.ceil(ne.count/4),k=Ae%E.width,Q=Math.floor(Ae/E.width),ue=Ee,X=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,k),t.pixelStorei(n.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(n.TEXTURE_2D,0,k,Q,ue,X,$,fe,E.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function ie(L,E,$){let fe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(fe=n.TEXTURE_3D);const ce=ze(L,E),we=E.source;t.bindTexture(fe,L.__webglTexture,n.TEXTURE0+$);const Te=i.get(we);if(we.version!==Te.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const X=ut.getPrimaries(ut.workingColorSpace),me=E.colorSpace===Zi?null:ut.getPrimaries(E.colorSpace),Be=E.colorSpace===Zi||X===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let le=v(E.image,!1,r.maxTextureSize);le=De(E,le);const Se=s.convert(E.format,E.colorSpace),O=s.convert(E.type);let oe=A(E.internalFormat,Se,O,E.normalized,E.colorSpace,E.isVideoTexture);Xe(fe,E);let ne;const Ae=E.mipmaps,Ee=E.isVideoTexture!==!0,k=Te.__version===void 0||ce===!0,Q=we.dataReady,ue=x(E,le);if(E.isDepthTexture)oe=_(E.format===Tr,E.type),k&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,oe,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,oe,le.width,le.height,0,Se,O,null));else if(E.isDataTexture)if(Ae.length>0){Ee&&k&&t.texStorage2D(n.TEXTURE_2D,ue,oe,Ae[0].width,Ae[0].height);for(let X=0,me=Ae.length;X<me;X++)ne=Ae[X],Ee?Q&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ne.width,ne.height,Se,O,ne.data):t.texImage2D(n.TEXTURE_2D,X,oe,ne.width,ne.height,0,Se,O,ne.data);E.generateMipmaps=!1}else Ee?(k&&t.texStorage2D(n.TEXTURE_2D,ue,oe,le.width,le.height),Q&&xe(E,le,Se,O)):t.texImage2D(n.TEXTURE_2D,0,oe,le.width,le.height,0,Se,O,le.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ee&&k&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,oe,Ae[0].width,Ae[0].height,le.depth);for(let X=0,me=Ae.length;X<me;X++)if(ne=Ae[X],E.format!==bi)if(Se!==null)if(Ee){if(Q)if(E.layerUpdates.size>0){const Be=U0(ne.width,ne.height,E.format,E.type);for(const Me of E.layerUpdates){const nt=ne.data.subarray(Me*Be/ne.data.BYTES_PER_ELEMENT,(Me+1)*Be/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,Me,ne.width,ne.height,1,Se,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,ne.width,ne.height,le.depth,Se,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,oe,ne.width,ne.height,le.depth,0,ne.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,ne.width,ne.height,le.depth,Se,O,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,oe,ne.width,ne.height,le.depth,0,Se,O,ne.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ee&&k&&t.texStorage2D(n.TEXTURE_2D,ue,oe,Ae[0].width,Ae[0].height);for(let X=0,me=Ae.length;X<me;X++)ne=Ae[X],E.format!==bi?Se!==null?Ee?Q&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,ne.width,ne.height,Se,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,X,oe,ne.width,ne.height,0,ne.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Q&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ne.width,ne.height,Se,O,ne.data):t.texImage2D(n.TEXTURE_2D,X,oe,ne.width,ne.height,0,Se,O,ne.data)}else if(E.isDataArrayTexture)if(Ee){if(k&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,oe,le.width,le.height,le.depth),Q)if(E.layerUpdates.size>0){const X=U0(le.width,le.height,E.format,E.type);for(const me of E.layerUpdates){const Be=le.data.subarray(me*X/le.data.BYTES_PER_ELEMENT,(me+1)*X/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,le.width,le.height,1,Se,O,Be)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Se,O,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,oe,le.width,le.height,le.depth,0,Se,O,le.data);else if(E.isData3DTexture)Ee?(k&&t.texStorage3D(n.TEXTURE_3D,ue,oe,le.width,le.height,le.depth),Q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Se,O,le.data)):t.texImage3D(n.TEXTURE_3D,0,oe,le.width,le.height,le.depth,0,Se,O,le.data);else if(E.isFramebufferTexture){if(k)if(Ee)t.texStorage2D(n.TEXTURE_2D,ue,oe,le.width,le.height);else{let X=le.width,me=le.height;for(let Be=0;Be<ue;Be++)t.texImage2D(n.TEXTURE_2D,Be,oe,X,me,0,Se,O,null),X>>=1,me>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){const X=n.canvas;if(X.hasAttribute("layoutsubtree")||X.setAttribute("layoutsubtree","true"),le.parentNode!==X){X.appendChild(le),d.add(E),X.onpaint=me=>{const Be=me.changedElements;for(const Me of d)Be.includes(Me.image)&&(Me.needsUpdate=!0)},X.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,le);else{const Be=n.RGBA,Me=n.RGBA,nt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Be,Me,nt,le)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Ee&&k){const X=$e(Ae[0]);t.texStorage2D(n.TEXTURE_2D,ue,oe,X.width,X.height)}for(let X=0,me=Ae.length;X<me;X++)ne=Ae[X],Ee?Q&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Se,O,ne):t.texImage2D(n.TEXTURE_2D,X,oe,Se,O,ne);E.generateMipmaps=!1}else if(Ee){if(k){const X=$e(le);t.texStorage2D(n.TEXTURE_2D,ue,oe,X.width,X.height)}Q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,O,le)}else t.texImage2D(n.TEXTURE_2D,0,oe,Se,O,le);S(E)&&E.mipmapsAutoUpdate===!0&&y(fe),Te.__version=we.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function j(L,E,$){if(E.image.length!==6)return;const fe=ze(L,E),ce=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+$);const we=i.get(ce);if(ce.version!==we.__version||fe===!0){t.activeTexture(n.TEXTURE0+$);const Te=ut.getPrimaries(ut.workingColorSpace),se=E.colorSpace===Zi?null:ut.getPrimaries(E.colorSpace),le=E.colorSpace===Zi||Te===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);const Se=E.isCompressedTexture||E.image[0].isCompressedTexture,O=E.image[0]&&E.image[0].isDataTexture,oe=[];for(let Me=0;Me<6;Me++)!Se&&!O?oe[Me]=v(E.image[Me],!0,r.maxCubemapSize):oe[Me]=O?E.image[Me].image:E.image[Me],oe[Me]=De(E,oe[Me]);const ne=oe[0],Ae=s.convert(E.format,E.colorSpace),Ee=s.convert(E.type);let k=A(E.internalFormat,Ae,Ee,E.normalized,E.colorSpace);const Q=E.isVideoTexture!==!0,ue=we.__version===void 0||fe===!0,X=ce.dataReady;let me=x(E,ne);Xe(n.TEXTURE_CUBE_MAP,E);let Be;if(E.isDepthTexture){if(k=_(E.format===Tr,E.type),ue)if(Q)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,k,ne.width,ne.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,k,ne.width,ne.height,0,Ae,Ee,null)}else if(Se){Q&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,k,ne.width,ne.height);for(let Me=0;Me<6;Me++){Be=oe[Me].mipmaps;for(let nt=0;nt<Be.length;nt++){const wt=Be[nt];E.format!==bi?Ae!==null?Q?X&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,0,0,wt.width,wt.height,Ae,wt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,k,wt.width,wt.height,0,wt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,0,0,wt.width,wt.height,Ae,Ee,wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,k,wt.width,wt.height,0,Ae,Ee,wt.data)}}}else{if(Be=E.mipmaps,Q&&ue){Be.length>0&&me++;const Me=$e(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,k,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(O){Q?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,oe[Me].width,oe[Me].height,Ae,Ee,oe[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,k,oe[Me].width,oe[Me].height,0,Ae,Ee,oe[Me].data);for(let nt=0;nt<Be.length;nt++){const Pt=Be[nt].image[Me].image;Q?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,0,0,Pt.width,Pt.height,Ae,Ee,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,k,Pt.width,Pt.height,0,Ae,Ee,Pt.data)}}else{Q?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Ae,Ee,oe[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,k,Ae,Ee,oe[Me]);for(let nt=0;nt<Be.length;nt++){const wt=Be[nt];Q?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,0,0,Ae,Ee,wt.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,k,Ae,Ee,wt.image[Me])}}}S(E)&&E.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),we.__version=ce.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function pe(L,E,$,fe,ce,we){const Te=s.convert($.format,$.colorSpace),se=s.convert($.type),le=A($.internalFormat,Te,se,$.normalized,$.colorSpace),Se=i.get(E),O=i.get($);if(O.__renderTarget=E,!Se.__hasExternalTextures){const oe=Math.max(1,E.width>>we),ne=Math.max(1,E.height>>we);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,we,le,oe,ne,E.depth,0,Te,se,null):t.texImage2D(ce,we,le,oe,ne,0,Te,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),_e(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ce,O.__webglTexture,0,ft(E)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,ce,O.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(L,E,$){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){const fe=E.depthTexture,ce=fe&&fe.isDepthTexture?fe.type:null,we=_(E.stencilBuffer,ce),Te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(E),we,E.width,E.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(E),we,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,we,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,L)}else{const fe=E.textures;for(let ce=0;ce<fe.length;ce++){const we=fe[ce],Te=s.convert(we.format,we.colorSpace),se=s.convert(we.type),le=A(we.internalFormat,Te,se,we.normalized,we.colorSpace);_e(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(E),le,E.width,E.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(E),le,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,le,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(L,E,$){const fe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ce=i.get(E.depthTexture);ce.__renderTarget=E;const we=fe?E.depthTexture.image[0]:E.depthTexture.image;(!ce.__webglTexture||we.width!==E.width||we.height!==E.height)&&(we.width=E.width,we.height=E.height,E.depthTexture.needsUpdate=!0),fe?re(E.depthTexture,0):he(E.depthTexture,0);const Te=ce.__webglTexture,se=ft(E),le=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,Se=E.depthTexture.format===Tr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===kr)_e(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,le,Te,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Se,le,Te,0);else if(E.depthTexture.format===Tr)_e(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,le,Te,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Se,le,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(L){const E=i.get(L),$=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const fe=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),fe){const ce=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,fe.removeEventListener("dispose",ce)};fe.addEventListener("dispose",ce),E.__depthDisposeCallback=ce}E.__boundDepthTexture=fe}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let fe=0;fe<6;fe++)Ne(E.__webglFramebuffer[fe],L,fe);else L.texture.mipmaps.length>0?Ne(E.__webglFramebuffer[0],L,0):Ne(E.__webglFramebuffer,L,0);else if($){E.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[fe]),E.__webglDepthbuffer[fe]===void 0)E.__webglDepthbuffer[fe]=n.createRenderbuffer(),Fe(E.__webglDepthbuffer[fe],L,!1);else{const ce=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=E.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,we)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Fe(E.__webglDepthbuffer,L,!1);else{const ce=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(L,E,$){const fe=i.get(L);E!==void 0&&pe(fe.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Ze(L)}function st(L){const E=L.texture,$=i.get(L),fe=i.get(E);L.addEventListener("dispose",I),b(L);const ce=L.textures,we=L.isWebGLCubeRenderTarget===!0,Te=ce.length>1;if(Te||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=E.version,o.memory.textures++),we){$.__webglFramebuffer=[];for(let se=0;se<6;se++)if(E.mipmaps.length>0){$.__webglFramebuffer[se]=[];for(let le=0;le<E.mipmaps.length;le++)$.__webglFramebuffer[se][le]=n.createFramebuffer()}else $.__webglFramebuffer[se]=n.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let se=0;se<E.mipmaps.length;se++)$.__webglFramebuffer[se]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Te)for(let se=0,le=ce.length;se<le;se++){const Se=i.get(ce[se]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&_e(L)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let se=0;se<ce.length;se++){const le=ce[se];$.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[se]);const Se=s.convert(le.format,le.colorSpace),O=s.convert(le.type),oe=A(le.internalFormat,Se,O,le.normalized,le.colorSpace,L.isXRRenderTarget===!0),ne=ft(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,oe,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,$.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,E);for(let se=0;se<6;se++)if(E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)pe($.__webglFramebuffer[se][le],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,le);else pe($.__webglFramebuffer[se],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);S(E)?y(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let se=0,le=ce.length;se<le;se++){const Se=ce[se],O=i.get(Se);let oe=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(oe=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,O.__webglTexture),Xe(oe,Se),pe($.__webglFramebuffer,L,Se,n.COLOR_ATTACHMENT0+se,oe,0),S(Se)&&y(oe)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(se=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,fe.__webglTexture),Xe(se,E),E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)pe($.__webglFramebuffer[le],L,E,n.COLOR_ATTACHMENT0,se,le);else pe($.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,se,0);S(E)?y(se):E.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ze(L)}function H(L){const E=L.textures;for(let $=0,fe=E.length;$<fe;$++){const ce=E[$];if(S(ce)&&ce.mipmapsAutoUpdate===!0){const we=w(L),Te=i.get(ce).__webglTexture;t.bindTexture(we,Te),y(we),t.unbindTexture()}}}const St=[];function Ye(L){if(L.samples>0){if(_e(L)===!1){const E=L.textures,$=L.width,fe=L.height;let ce=n.COLOR_BUFFER_BIT;const we=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(L),se=E.length>1;if(se)for(let Se=0;Se<E.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Se=0;Se<E.length;Se++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);const O=i.get(E[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,$,fe,0,0,$,fe,ce,n.NEAREST),l===!0&&(St.length=0,St.push(n.COLOR_ATTACHMENT0+Se),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&St.push(we),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let Se=0;Se<E.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);const O=i.get(E[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ft(L){return Math.min(r.maxSamples,L.samples)}function _e(L){const E=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function tt(L){const E=o.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function De(L,E){const $=L.colorSpace,fe=L.format,ce=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Bc&&$!==Zi&&(ut.getTransfer($)===_t?(fe!==bi||ce!==Gn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",$)),E}function $e(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Re,this.resetTextureUnits=W,this.getTextureUnits=K,this.setTextureUnits=de,this.setTexture2D=he,this.setTexture2DArray=q,this.setTexture3D=ee,this.setTextureCube=re,this.rebindTextures=Qe,this.setupRenderTarget=st,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=_e,this.dispose=C}function vR(n,e){function t(i,r=Zi){let s;const o=ut.getTransfer(r);if(i===Gn)return n.UNSIGNED_BYTE;if(i===dp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ox)return n.BYTE;if(i===ax)return n.SHORT;if(i===Na)return n.UNSIGNED_SHORT;if(i===hp)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===Ui)return n.HALF_FLOAT;if(i===ux)return n.ALPHA;if(i===fx)return n.RGB;if(i===bi)return n.RGBA;if(i===kr)return n.DEPTH_COMPONENT;if(i===Tr)return n.DEPTH_STENCIL;if(i===mp)return n.RED;if(i===gp)return n.RED_INTEGER;if(i===hs)return n.RG;if(i===vp)return n.RG_INTEGER;if(i===_p)return n.RGBA_INTEGER;if(i===oc||i===ac||i===lc||i===cc)if(o===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===oc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===oc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ac)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ph||i===Lh||i===Nh||i===Ih)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ph)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ih)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dh||i===Uh||i===Oh||i===Fh||i===kh||i===Fc||i===Bh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Dh||i===Uh)return o===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Oh)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fh)return s.COMPRESSED_R11_EAC;if(i===kh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Fc)return s.COMPRESSED_RG11_EAC;if(i===Bh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zh||i===Hh||i===Gh||i===Vh||i===Wh||i===Xh||i===qh||i===Yh||i===$h||i===Kh||i===Zh||i===Jh||i===Qh||i===jh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===zh)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hh)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gh)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vh)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wh)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xh)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qh)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yh)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$h)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kh)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zh)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jh)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qh)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jh)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ed||i===td||i===nd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ed)return o===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===td)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===id||i===rd||i===kc||i===sd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===id)return s.COMPRESSED_RED_RGTC1_EXT;if(i===rd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ho?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const _R=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class yR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Tx(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ms({vertexShader:_R,fragmentShader:xR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SR extends _s{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,m=null;const M=typeof XRWebGLBinding<"u",g=new yR,h={},v=t.getContextAttributes();let S=null,y=null;const w=[],A=[],_=new Pe;let x=null,b=null;const T=new Hn;T.viewport=new Dt;const P=new Hn;P.viewport=new Dt;const I=[T,P],U=new IE;let N=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let he=w[Y];return he===void 0&&(he=new Qu,w[Y]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Y){let he=w[Y];return he===void 0&&(he=new Qu,w[Y]=he),he.getGripSpace()},this.getHand=function(Y){let he=w[Y];return he===void 0&&(he=new Qu,w[Y]=he),he.getHandSpace()};function V(Y){const he=A.indexOf(Y.inputSource);if(he===-1)return;const q=w[he];q!==void 0&&(q.update(Y.inputSource,Y.frame,c||o),q.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",B);for(let Y=0;Y<w.length;Y++){const he=A[Y];he!==null&&(A[Y]=null,w[Y].disconnect(he))}N=null,C=null,g.reset();for(const Y in h)delete h[Y];if(e.setRenderTarget(S),p=null,f=null,d=null,r=null,y=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(_.width,_.height,!1),b!==null){const Y=b.camera;Y.fov=b.fov,Y.zoom=b.zoom,Y.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",F),r.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,ee=null,re=null;v.depth&&(re=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=v.stencil?Tr:kr,ee=v.stencil?ho:Di);const ve={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(ve),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ni(f.textureWidth,f.textureHeight,{format:bi,type:Gn,depthTexture:new mo(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,q),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ni(p.framebufferWidth,p.framebufferHeight,{format:bi,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Re.setContext(r),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(Y){for(let he=0;he<Y.removed.length;he++){const q=Y.removed[he],ee=A.indexOf(q);ee>=0&&(A[ee]=null,w[ee].disconnect(q))}for(let he=0;he<Y.added.length;he++){const q=Y.added[he];let ee=A.indexOf(q);if(ee===-1){for(let ve=0;ve<w.length;ve++)if(ve>=A.length){A.push(q),ee=ve;break}else if(A[ve]===null){A[ve]=q,ee=ve;break}if(ee===-1)break}const re=w[ee];re&&re.connect(q)}}function D(Y,he){he===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(he.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let he=Y.near,q=Y.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(q=g.depthFar)),U.near=P.near=T.near=he,U.far=P.far=T.far=q,(N!==U.near||C!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,C=U.far),U.layers.mask=Y.layers.mask|6,T.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;const ee=Y.parent,re=U.cameras;D(U,ee);for(let ve=0;ve<re.length;ve++)D(re[ve],ee);U.projectionMatrix.copy(T.projectionMatrix),U.projectionMatrixInverse.copy(T.projectionMatrixInverse),b===null&&Y.isPerspectiveCamera&&(b={camera:Y,fov:Y.fov,zoom:Y.zoom}),W(Y,U,ee)};function W(Y,he,q){q===null?Y.matrix.copy(he.matrixWorld):(Y.matrix.copy(q.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(he.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(he.projectionMatrix),Y.projectionMatrixInverse.copy(he.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=od*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(Y){return h[Y]};let K=null;function de(Y,he){if(u=he.getViewerPose(c||o),m=he,u!==null){const q=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ee=!1;q.length!==U.cameras.length&&(U.cameras.length=0,ee=!0);for(let Le=0;Le<q.length;Le++){const Xe=q[Le];let ze=null;if(p!==null)ze=p.getViewport(Xe);else{const xe=d.getViewSubImage(f,Xe);ze=xe.viewport,Le===0&&(e.setRenderTargetTextures(y,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(y))}let ae=I[Le];ae===void 0&&(ae=new Hn,ae.layers.enable(Le),ae.viewport=new Dt,I[Le]=ae),ae.matrix.fromArray(Xe.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Xe.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(ze.x,ze.y,ze.width,ze.height),Le===0&&(U.matrix.copy(ae.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ee===!0&&U.cameras.push(ae)}const re=r.enabledFeatures;if(re&&re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){d=i.getBinding();const Le=d.getDepthInformation(q[0]);Le&&Le.isValid&&Le.texture&&g.init(Le,r.renderState)}if(re&&re.includes("camera-access")&&M){e.state.unbindTexture(),d=i.getBinding();for(let Le=0;Le<q.length;Le++){const Xe=q[Le].camera;if(Xe){let ze=h[Xe];ze||(ze=new Tx,h[Xe]=ze);const ae=d.getCameraImage(Xe);ze.sourceTexture=ae}}}}for(let q=0;q<w.length;q++){const ee=A[q],re=w[q];ee!==null&&re!==void 0&&re.update(ee,he,c||o)}K&&K(Y,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),m=null}const Re=new Hx;Re.setAnimationLoop(de),this.setAnimationLoop=function(Y){K=Y},this.dispose=function(){}}}const MR=new Et,Jx=new je;Jx.set(-1,0,0,0,1,0,0,0,1);function ER(n,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,Dx(n)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function r(g,h,v,S,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(g,h):h.isMeshLambertMaterial?(s(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(g,h),d(g,h)):h.isMeshPhongMaterial?(s(g,h),u(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(g,h),f(g,h),h.isMeshPhysicalMaterial&&p(g,h,y)):h.isMeshMatcapMaterial?(s(g,h),m(g,h)):h.isMeshDepthMaterial?s(g,h):h.isMeshDistanceMaterial?(s(g,h),M(g,h)):h.isMeshNormalMaterial?s(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?l(g,h,v,S):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===wn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===wn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);const v=e.get(h),S=v.envMap,y=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(MR.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Jx),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,v,S){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*v,g.scale.value=S*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function d(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function f(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,v){g.ior.value=h.ior,h.diffuseRoughness>0&&(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===wn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,h){h.matcap&&(g.matcap.value=h.matcap)}function M(g,h){const v=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function wR(n,e,t,i){let r={},s={};function o(v,S){const y=S.program;i.uniformBlockBinding(v,y,r[v.id])}function a(v,S){let y=r[v.id];y===void 0&&(m(v),y=l(v),r[v.id]=y,v.addEventListener("dispose",g));const w=S.program;i.updateUBOMapping(v,w);const A=e.render.frame;s[v.id]!==A&&(c(v),s[v.id]=A)}function l(v){const S=n.createBuffer(),y=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){const S=r[v.id],y=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,_=y.length;A<_;A++){const x=y[A];if(Array.isArray(x))for(let b=0,T=x.length;b<T;b++)u(x[b],A,b,w);else u(x,A,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,S,y,w){if(f(v,S,y,w)===!0){const A=v.__offset,_=v.value;if(Array.isArray(_)){let x=0;for(let b=0;b<_.length;b++){const T=_[b],P=M(T,!0);d(T,v.__data,x),x+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,v.__data)}}function d(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function f(v,S,y,w){const A=v.value,_=S+"_"+y;if(Array.isArray(A)){w[_]===void 0&&(w[_]=[]);const x=w[_];let b=!1;for(let T=0;T<A.length;T++)p(A[T],x,T)===!0&&(b=!0);return b}return p(A,w,_)}function p(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{const w=S[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){const S=v.uniforms;let y=0;const w=16;for(let _=0,x=S.length;_<x;_++){const b=Array.isArray(S[_])?S[_]:[S[_]];for(let T=0,P=b.length;T<P;T++){const I=b[T],U=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(S[_])||Array.isArray(I.value);let C=y;for(let F=0,B=U.length;F<B;F++){const D=U[F],W=M(D,N),K=y%w,de=K%W.boundary,Re=K+de;y+=de,Re!==0&&w-Re<W.storage&&(y+=w-Re),F===0&&(C=y),y+=W.storage}const V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((y-C)/Float32Array.BYTES_PER_ELEMENT),I.__offset=C}}const A=y%w;return A>0&&(y+=w-A),v.__size=y,v.__cache={},this}function M(v,S){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){const S=v.target;S.removeEventListener("dispose",g),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function h(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:h}}const TR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wi=null;function AR(){return wi===null&&(wi=new Sx(TR,16,16,hs,Ui),wi.name="DFG_LUT",wi.minFilter=Ln,wi.magFilter=Ln,wi.wrapS=er,wi.wrapT=er,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}class RR{constructor(e={}){const{canvas:t=p1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Gn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const M=p,g=new Set([_p,vp,gp]),h=new Set([Gn,Di,Na,ho,dp,pp]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let w=null,A=null;const _=[],x=[];let b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let P=!1,I=null,U=null,N=null,C=null;this._outputColorSpace=Cn;let V=0,F=0,B=null,D=-1,W=null;const K=new Dt,de=new Dt;let Re=null;const Y=new Ke(0);let he=0,q=t.width,ee=t.height,re=1,ve=null,We=null;const Le=new Dt(0,0,q,ee),Xe=new Dt(0,0,q,ee);let ze=!1;const ae=new Da,xe=new wp;let ie=!1,j=!1;const pe=new Et,Fe=new G,Ne=new Dt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function st(){return B===null?re:1}let H=i;function St(R,z){return t.getContext(R,z)}let Ye,ft,_e,tt,De,$e,L,E,$,fe,ce,we,Te,se,le,Se,O,oe,ne,Ae,Ee,k,Q;try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${up}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Me,!1),H===null){const z="webgl2";if(H=St(z,R),H===null)throw St(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(R){throw t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),pt("WebGLRenderer: "+R.message),R}function ue(){Ye=new PA(H),Ye.init(),Ee=new vR(H,Ye),ft=new xA(H,Ye,e,Ee),_e=new mR(H,Ye),ft.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),U=H.createFramebuffer(),N=H.createFramebuffer(),C=H.createFramebuffer(),tt=new IA(H),De=new tR,$e=new gR(H,Ye,_e,De,ft,Ee,tt),L=new bA(T),E=new UE(H),k=new vA(H,E),$=new LA(H,E,tt,k),fe=new UA(H,$,E,k,tt),oe=new DA(H,ft,$e),le=new yA(De),ce=new eR(T,L,Ye,ft,k,le),we=new ER(T,De),Te=new iR,se=new cR(Ye),O=new gA(T,L,_e,fe,m,l),Se=new pR(T,fe,ft),Q=new wR(H,tt,ft,_e),ne=new _A(H,Ye,tt),Ae=new NA(H,Ye,tt),tt.programs=ce.programs,T.capabilities=ft,T.extensions=Ye,T.properties=De,T.renderLists=Te,T.shadowMap=Se,T.state=_e,T.info=tt}M!==Gn&&(b=new FA(M,t.width,t.height,a,r,s));const X=new SR(T,H);this.xr=X,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const R=Ye.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ye.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(R){R!==void 0&&(re=R,this.setSize(q,ee,!1))},this.getSize=function(R){return R.set(q,ee)},this.setSize=function(R,z,te=!0){if(X.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,ee=z,t.width=Math.floor(R*re),t.height=Math.floor(z*re),te===!0&&(t.style.width=R+"px",t.style.height=z+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(q*re,ee*re).floor()},this.setDrawingBufferSize=function(R,z,te){q=R,ee=z,re=te,t.width=Math.floor(R*te),t.height=Math.floor(z*te),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(M===Gn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(K)},this.getViewport=function(R){return R.copy(Le)},this.setViewport=function(R,z,te,Z){R.isVector4?Le.set(R.x,R.y,R.z,R.w):Le.set(R,z,te,Z),_e.viewport(K.copy(Le).multiplyScalar(st()).round())},this.getScissor=function(R){return R.copy(Xe)},this.setScissor=function(R,z,te,Z){R.isVector4?Xe.set(R.x,R.y,R.z,R.w):Xe.set(R,z,te,Z),_e.scissor(de.copy(Xe).multiplyScalar(st()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(R){_e.setScissorTest(ze=R)},this.setOpaqueSort=function(R){ve=R},this.setTransparentSort=function(R){We=R},this.getClearColor=function(R){return R.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,te=!0){let Z=0;if(R){let J=!1;if(B!==null){const be=B.texture.format;J=g.has(be)}if(J){const be=B.texture.type,He=h.has(be),Ce=O.getClearColor(),Oe=O.getClearAlpha(),qe=Ce.r,et=Ce.g,lt=Ce.b;He?(v[0]=qe,v[1]=et,v[2]=lt,v[3]=Oe,H.clearBufferuiv(H.COLOR,0,v)):(S[0]=qe,S[1]=et,S[2]=lt,S[3]=Oe,H.clearBufferiv(H.COLOR,0,S))}else Z|=H.COLOR_BUFFER_BIT}z&&(Z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),O.dispose(),Te.dispose(),se.dispose(),$e.dispose(),De.dispose(),L.dispose(),fe.dispose(),$.dispose(),k.dispose(),Q.dispose(),ce.dispose(),X.dispose(),X.removeEventListener("sessionstart",zi),X.removeEventListener("sessionend",Si),Vt.stop()};function me(R){R.preventDefault(),i0("WebGLRenderer: Context Lost."),P=!0}function Be(){i0("WebGLRenderer: Context Restored."),P=!1;const R=tt.autoReset,z=Se.enabled,te=Se.autoUpdate,Z=Se.needsUpdate,J=Se.type;ue(),tt.autoReset=R,Se.enabled=z,Se.autoUpdate=te,Se.needsUpdate=Z,Se.type=J}function Me(R){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function nt(R){const z=R.target;z.removeEventListener("dispose",nt),wt(z)}function wt(R){Pt(R),De.remove(R)}function Pt(R){const z=De.get(R).programs;z!==void 0&&(z.forEach(function(te){ce.releaseProgram(te)}),R.isShaderMaterial&&ce.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,te,Z,J,be){z===null&&(z=Ze);const He=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ce=iy(R,z,te,Z,J);_e.setMaterial(Z,He);let Oe=te.index,qe=1;if(Z.wireframe===!0){if(Oe=$.getWireframeAttribute(te),Oe===void 0)return;qe=2}const et=te.drawRange,lt=te.attributes.position;let Ge=et.start*qe,ct=(et.start+et.count)*qe;be!==null&&(Ge=Math.max(Ge,be.start*qe),ct=Math.min(ct,(be.start+be.count)*qe)),Oe!==null?(Ge=Math.max(Ge,0),ct=Math.min(ct,Oe.count)):lt!=null&&(Ge=Math.max(Ge,0),ct=Math.min(ct,lt.count));const Wt=ct-Ge;if(Wt<0||Wt===1/0)return;k.setup(J,Z,Ce,te,Oe);let Tt,Mt=ne;if(Oe!==null&&(Tt=E.get(Oe),Mt=Ae,Mt.setIndex(Tt)),J.isMesh)Z.wireframe===!0?(_e.setLineWidth(Z.wireframeLinewidth*st()),Mt.setMode(H.LINES)):Mt.setMode(H.TRIANGLES);else if(J.isLine){let ln=Z.linewidth;ln===void 0&&(ln=1),_e.setLineWidth(ln*st()),J.isLineSegments?Mt.setMode(H.LINES):J.isLineLoop?Mt.setMode(H.LINE_LOOP):Mt.setMode(H.LINE_STRIP)}else J.isPoints?Mt.setMode(H.POINTS):J.isSprite&&Mt.setMode(H.TRIANGLES);if(J.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Mt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const ln=J._multiDrawStarts,Ve=J._multiDrawCounts,xn=J._multiDrawCount,mt=Oe?E.get(Oe).bytesPerElement:1,Wr=De.get(Z).currentProgram.getUniforms();for(let cn=0;cn<xn;cn++)Wr.setValue(H,"_gl_DrawID",cn),Mt.render(ln[cn]/mt,Ve[cn])}else if(J.isInstancedMesh)Mt.renderInstances(Ge,Wt,J.count);else if(te.isInstancedBufferGeometry){const ln=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ve=Math.min(te.instanceCount,ln);Mt.renderInstances(Ge,Wt,Ve)}else Mt.render(Ge,Wt)};function Gt(R,z,te,Z){I!==null&&R.isNodeMaterial&&I.setObject(Z,R),ie===!0&&le.setState(R,te,!1),R.transparent===!0&&R.side===Ci&&R.forceSinglePass===!1?(R.side=wn,R.needsUpdate=!0,To(R,z,Z),R.side=fs,R.needsUpdate=!0,To(R,z,Z),R.side=Ci):To(R,z,Z)}this.compile=function(R,z,te=null){te===null&&(te=R),I!==null&&I.renderStart(R,z,te),A=se.get(te),A.init(z),x.push(A),te.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),R!==te&&R.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),j=this.localClippingEnabled,ie=le.init(this.clippingPlanes,j),ie===!0&&le.setGlobalState(this.clippingPlanes,z),I!==null&&Se.render(A.state.shadowsArray,te,z);const Z=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const be=J.material;if(be)if(Array.isArray(be))for(let He=0;He<be.length;He++){const Ce=be[He];Gt(Ce,te,z,J),Z.add(Ce)}else Gt(be,te,z,J),Z.add(be)}),A=x.pop(),I!==null&&I.renderEnd(),Z},this.compileAsync=function(R,z,te=null){const Z=this.compile(R,z,te);return new Promise(J=>{function be(){if(Z.forEach(function(He){const Oe=De.get(He).currentProgram;(Oe===void 0||Oe.isReady())&&Z.delete(He)}),Z.size===0){J(R);return}setTimeout(be,10)}Ye.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let _n=null;function Un(R){_n&&_n(R)}function zi(){Vt.stop()}function Si(){Vt.start()}const Vt=new Hx;Vt.setAnimationLoop(Un),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(R){_n=R,X.setAnimationLoop(R),R===null?Vt.stop():Vt.start()},X.addEventListener("sessionstart",zi),X.addEventListener("sessionend",Si),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(R,z);const te=X.enabled===!0&&X.isPresenting===!0,Z=b!==null&&(B===null||te)&&b.begin(T,B);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(z),z=X.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,z,B),A=se.get(R,x.length),A.init(z),A.state.textureUnits=$e.getTextureUnits(),x.push(A),pe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?xe.setFromArrayCamera(z):ae.setFromProjectionMatrix(pe,gi,z.reversedDepth),j=this.localClippingEnabled,ie=le.init(this.clippingPlanes,j),w=Te.get(R,_.length),w.init(),_.push(w),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){const He=T.xr.getDepthSensingMesh();He!==null&&On(He,z,-1/0,T.sortObjects)}On(R,z,0,T.sortObjects),w.finish(),I!==null&&I.updateLights(A.state.lightsArray),T.sortObjects===!0&&w.sort(ve,We),Qe=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Qe&&O.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),ie===!0&&le.beginShadows();const J=A.state.shadowsArray;if(Se.render(J,R,z),ie===!0&&le.endShadows(),(Z&&b.hasRenderPass())===!1){const He=w.opaque,Ce=w.transmissive;if(A.setupLights(),z.isArrayCamera){const Oe=z.cameras;if(Ce.length>0)for(let qe=0,et=Oe.length;qe<et;qe++){const lt=Oe[qe];$n(He,Ce,R,lt)}Qe&&O.render(R);for(let qe=0,et=Oe.length;qe<et;qe++){const lt=Oe[qe];ii(w,R,lt,lt.viewport)}}else Ce.length>0&&$n(He,Ce,R,z),Qe&&O.render(R),ii(w,R,z)}B!==null&&F===0&&($e.updateMultisampleRenderTarget(B),$e.updateRenderTargetMipmap(B)),Z&&b.end(T),R.isScene===!0&&R.onAfterRender(T,R,z),k.resetDefaultState(),D=-1,W=null,x.pop(),x.length>0?(A=x[x.length-1],$e.setTextureUnits(A.state.textureUnits),ie===!0&&le.setGlobalState(T.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,I!==null&&I.renderEnd()};function On(R,z,te,Z){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)te=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)A.pushLight(R),R.castShadow&&A.pushShadow(R);else if(R.isSprite){const He=z.isArrayCamera?xe:ae;if(!R.frustumCulled||R.intersectsFrustum(He)){Z&&Ne.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pe);const Ce=fe.update(R),Oe=R.material;Oe.visible&&w.push(R,Ce,Oe,te,Ne.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){const He=z.isArrayCamera?xe:ae;if(!R.frustumCulled||R.intersectsFrustum(He)){const Ce=fe.update(R),Oe=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ne.copy(R.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ne.copy(Ce.boundingSphere.center)),Ne.applyMatrix4(R.matrixWorld).applyMatrix4(pe)),Array.isArray(Oe)){const qe=Ce.groups;for(let et=0,lt=qe.length;et<lt;et++){const Ge=qe[et],ct=Oe[Ge.materialIndex];ct&&ct.visible&&w.push(R,Ce,ct,te,Ne.z,Ge,z)}}else Oe.visible&&w.push(R,Ce,Oe,te,Ne.z,null,z)}}}const be=R.children;for(let He=0,Ce=be.length;He<Ce;He++)On(be[He],z,te,Z)}function ii(R,z,te,Z){const{opaque:J,transmissive:be,transparent:He}=R;A.setupLightsView(te),ie===!0&&le.setGlobalState(T.clippingPlanes,te),Z&&_e.viewport(K.copy(Z)),J.length>0&&ri(J,z,te),be.length>0&&ri(be,z,te),He.length>0&&ri(He,z,te),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function $n(R,z,te,Z){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Z.id]===void 0){const Ge=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Z.id]=new Ni(1,1,{generateMipmaps:!0,type:Ge?Ui:Gn,minFilter:wr,samples:Math.max(4,ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const be=A.state.transmissionRenderTarget[Z.id],He=Z.viewport||K;be.setSize(He.z*T.transmissionResolutionScale,He.w*T.transmissionResolutionScale);const Ce=T.getRenderTarget(),Oe=T.getActiveCubeFace(),qe=T.getActiveMipmapLevel();T.setRenderTarget(be),T.getClearColor(Y),he=T.getClearAlpha(),he<1&&T.setClearColor(16777215,.5),T.clear(),Qe&&O.render(te);const et=T.toneMapping;T.toneMapping=nr;const lt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),A.setupLightsView(Z),ie===!0&&le.setGlobalState(T.clippingPlanes,Z),ri(R,te,Z),$e.updateMultisampleRenderTarget(be),$e.updateRenderTargetMipmap(be),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ct=0,Wt=z.length;ct<Wt;ct++){const Tt=z[ct],{object:Mt,geometry:ln,material:Ve,group:xn}=Tt;if(Ve.side===Ci&&Mt.layers.test(Z.layers)){const mt=Ve.side;Ve.side=wn,Ve.needsUpdate=!0,Up(Mt,te,Z,ln,Ve,xn),Ve.side=mt,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&($e.updateMultisampleRenderTarget(be),$e.updateRenderTargetMipmap(be))}T.setRenderTarget(Ce,Oe,qe),T.setClearColor(Y,he),lt!==void 0&&(Z.viewport=lt),T.toneMapping=et}function ri(R,z,te){const Z=z.isScene===!0?z.overrideMaterial:null;for(let J=0,be=R.length;J<be;J++){const He=R[J],{object:Ce,geometry:Oe,group:qe}=He;let et=He.material;et.allowOverride===!0&&Z!==null&&(et=Z),Ce.layers.test(te.layers)&&Up(Ce,z,te,Oe,et,qe)}}function Up(R,z,te,Z,J,be){I!==null&&J.isNodeMaterial&&I.setObject(R,J),R.onBeforeRender(T,z,te,Z,J,be),R.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(T,z,te,Z,R,be),J.transparent===!0&&J.side===Ci&&J.forceSinglePass===!1?(J.side=wn,J.needsUpdate=!0,T.renderBufferDirect(te,z,Z,J,R,be),J.side=fs,J.needsUpdate=!0,T.renderBufferDirect(te,z,Z,J,R,be),J.side=Ci):T.renderBufferDirect(te,z,Z,J,R,be),R.onAfterRender(T,z,te,Z,J,be)}function Op(R){let z=0;for(const te of R)te.texture!==null&&z++;return z}function To(R,z,te){z.isScene!==!0&&(z=Ze);const Z=De.get(R),J=A.state.lights,be=A.state.shadowsArray,He=J.state.version,Ce=ce.getParameters(R,J.state,be,z,te,A.state.lightProbeGridArray),Oe=ce.getProgramCacheKey(Ce);let qe=Z.programs;Z.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;const et=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Z.envMap=L.get(R.envMap||Z.environment,et),Z.envMapRotation=Z.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,qe===void 0&&(R.addEventListener("dispose",nt),qe=new Map,Z.programs=qe,Z.programVariants=new Map);let lt=qe.get(Oe);if(lt!==void 0){if(Z.currentProgram===lt&&Z.lightsStateVersion===He)return kp(R,Ce),lt}else Ce.uniforms=ce.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,te,Ce),R.onBeforeCompile(Ce,T),lt=ce.acquireProgram(Ce,Oe),qe.set(Oe,lt),Z.uniforms=Ce.uniforms;const Ge=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=le.uniform),kp(R,Ce),Z.needsLights=sy(R),Z.lightsStateVersion=He,Z.needsLights&&(Ge.ambientLightColor.value=J.state.ambient,Ge.lightProbe.value=J.state.probe,Ge.sunLights.value=J.state.sun,Ge.sunLightShadows.value=J.state.sunShadow,Ge.directionalLights.value=J.state.directional,Ge.directionalLightShadows.value=J.state.directionalShadow,Ge.spotLights.value=J.state.spot,Ge.spotLightShadows.value=J.state.spotShadow,Ge.rectAreaLights.value=J.state.rectArea,Ge.ltc_1.value=J.state.rectAreaLTC1,Ge.ltc_2.value=J.state.rectAreaLTC2,Ge.pointLights.value=J.state.point,Ge.pointLightShadows.value=J.state.pointShadow,Ge.hemisphereLights.value=J.state.hemi,Ge.sunShadowMatrix.value=J.state.sunShadowMatrix,Ge.sunShadowCascade.value=J.state.sunShadowCascade,Ge.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ge.spotLightMatrix.value=J.state.spotLightMatrix,Ge.spotLightMap.value=J.state.spotLightMap,Ge.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=Op(A.state.lightProbeGridArray),Z.currentProgram=lt,Z.uniformsList=null,lt}function ny(R,z,te,Z,J){const be=De.get(R),He=be.currentProgram.id+","+Z+","+J;let Ce=be.programVariants.get(He);return Ce===void 0?(Ce=To(R,z,te),be.programVariants.set(He,Ce)):(be.currentProgram=Ce,be.uniformsList=null,be.outputColorSpace=Z,be.toneMapping=J),Ce}function Fp(R){if(R.uniformsList===null){const z=R.currentProgram.getUniforms();R.uniformsList=fc.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function kp(R,z){const te=De.get(R);te.outputColorSpace=z.outputColorSpace,te.batching=z.batching,te.batchingColor=z.batchingColor,te.instancing=z.instancing,te.instancingColor=z.instancingColor,te.instancingMorph=z.instancingMorph,te.skinning=z.skinning,te.morphTargets=z.morphTargets,te.morphNormals=z.morphNormals,te.morphColors=z.morphColors,te.morphTargetsCount=z.morphTargetsCount,te.numClippingPlanes=z.numClippingPlanes,te.numIntersection=z.numClipIntersection,te.vertexAlphas=z.vertexAlphas,te.vertexTangents=z.vertexTangents,te.toneMapping=z.toneMapping}function iy(R,z,te,Z,J){z.isScene!==!0&&(z=Ze),$e.resetTextureUnits();const be=z.fog,He=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,Ce=B===null?T.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ut.workingColorSpace,Oe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,qe=L.get(Z.envMap||He,Oe),et=Z.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,lt=!!te.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ge=!!te.morphAttributes.position,ct=!!te.morphAttributes.normal,Wt=!!te.morphAttributes.color;let Tt=nr;Z.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Tt=T.toneMapping);const Mt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ln=Mt!==void 0?Mt.length:0,Ve=De.get(Z),xn=A.state.lights;if(ie===!0&&(j===!0||R!==W)){const Nt=R===W&&Z.id===D;le.setState(Z,R,Nt)}let mt=!1,Wr=!1;Z.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==xn.state.version||J.isBatchedMesh&&Ve.batching===!1||!J.isBatchedMesh&&Ve.batching===!0||J.isBatchedMesh&&Ve.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ve.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ve.instancing===!1||!J.isInstancedMesh&&Ve.instancing===!0||J.isSkinnedMesh&&Ve.skinning===!1||!J.isSkinnedMesh&&Ve.skinning===!0||J.isInstancedMesh&&Ve.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ve.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ve.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ve.instancingMorph===!1&&J.morphTexture!==null||Ve.envMap!==qe||Z.fog===!0&&Ve.fog!==be||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==le.numPlanes||Ve.numIntersection!==le.numIntersection)||Ve.vertexAlphas!==et||Ve.vertexTangents!==lt||Ve.morphTargets!==Ge||Ve.morphNormals!==ct||Ve.morphColors!==Wt||Ve.morphTargetsCount!==ln||Ve.numLightProbeGrids!==Op(A.state.lightProbeGridArray)?mt=!0:(Ve.outputColorSpace!==Ce||Ve.toneMapping!==Tt)&&(Wr=!0):(mt=!0,Ve.__version=Z.version);let cn=Ve.currentProgram;(mt===!0||Wr===!0)&&(cn=Wr===!0?ny(Z,z,J,Ce,Tt):To(Z,z,J),I&&Z.isNodeMaterial&&I.onUpdateProgram(Z,cn,Ve));let $a=!1,ur=!1,Xr=!1;const ht=cn.getUniforms(),nn=Ve.uniforms;if(_e.useProgram(cn.program)&&($a=!0,ur=!0,Xr=!0),Z.id!==D&&(D=Z.id,ur=!0),$a||W!==R){_e.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ht.setValue(H,"projectionMatrix",R.projectionMatrix),ht.setValue(H,"viewMatrix",R.matrixWorldInverse);const Qt=ht.map.cameraPosition;Qt!==void 0&&Qt.setValue(H,Fe.setFromMatrixPosition(R.matrixWorld)),ft.logarithmicDepthBuffer&&ht.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ht.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),W!==R&&(W=R,ur=!0,Xr=!0)}if(Ve.needsLights&&(xn.state.sunShadowMap.length>0&&ht.setValue(H,"sunShadowMap",xn.state.sunShadowMap,$e),xn.state.directionalShadowMap.length>0&&ht.setValue(H,"directionalShadowMap",xn.state.directionalShadowMap,$e),xn.state.spotShadowMap.length>0&&ht.setValue(H,"spotShadowMap",xn.state.spotShadowMap,$e),xn.state.pointShadowMap.length>0&&ht.setValue(H,"pointShadowMap",xn.state.pointShadowMap,$e)),J.isSkinnedMesh){ht.setOptional(H,J,"bindMatrix"),ht.setOptional(H,J,"bindMatrixInverse");const Nt=J.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),ht.setValue(H,"boneTexture",Nt.boneTexture,$e))}J.isBatchedMesh&&(ht.setOptional(H,J,"batchingTexture"),ht.setValue(H,"batchingTexture",J._matricesTexture,$e),ht.setOptional(H,J,"batchingIdTexture"),ht.setValue(H,"batchingIdTexture",J._indirectTexture,$e),ht.setOptional(H,J,"batchingColorTexture"),J._colorsTexture!==null&&ht.setValue(H,"batchingColorTexture",J._colorsTexture,$e));const si=te.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&oe.update(J,te,cn),(ur||Ve.receiveShadow!==J.receiveShadow)&&(Ve.receiveShadow=J.receiveShadow,ht.setValue(H,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(nn.envMapIntensity.value=z.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=AR()),ur){if(ht.setValue(H,"toneMappingExposure",T.toneMappingExposure),Ve.needsLights&&ry(nn,Xr),be&&Z.fog===!0&&we.refreshFogUniforms(nn,be),we.refreshMaterialUniforms(nn,Z,re,ee,A.state.transmissionRenderTarget[R.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){const Nt=y;let Qt=0;for(const Hi of A.state.lightProbeGridArray)Hi.texture!==null&&(Nt.textures[Qt]=Hi.texture,Nt.min[Qt]=Hi.boundingBox.min,Nt.max[Qt]=Hi.boundingBox.max,Nt.resolution[Qt]=Hi.resolution,Qt++);for(const Hi in Nt)Nt[Hi].length=Qt;nn.probesSH.value=Nt.textures,nn.probesMin.value=Nt.min,nn.probesMax.value=Nt.max,nn.probesResolution.value=Nt.resolution}fc.upload(H,Fp(Ve),nn,$e)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(fc.upload(H,Fp(Ve),nn,$e),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ht.setValue(H,"center",J.center),ht.setValue(H,"modelViewMatrix",J.modelViewMatrix),ht.setValue(H,"normalMatrix",J.normalMatrix),ht.setValue(H,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){const Nt=Z.uniformsGroups;for(let Qt=0,Hi=Nt.length;Qt<Hi;Qt++){const zp=Nt[Qt];Q.update(zp,cn),Q.bind(zp,cn)}}return cn}function ry(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function sy(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,z,te){const Z=De.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),De.get(R.texture).__webglTexture=z,De.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:te,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){const te=De.get(R);te.__webglFramebuffer=z,te.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,te=0){B=R,V=z,F=te;let Z=null,J=!1,be=!1;if(R){const Ce=De.get(R);if(Ce.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(H.FRAMEBUFFER,Ce.__webglFramebuffer),K.copy(R.viewport),de.copy(R.scissor),Re=R.scissorTest,_e.viewport(K),_e.scissor(de),_e.setScissorTest(Re),D=-1;return}else if(Ce.__webglFramebuffer===void 0)$e.setupRenderTarget(R);else if(Ce.__hasExternalTextures)$e.rebindTextures(R,De.get(R.texture).__webglTexture,De.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const et=R.depthTexture;if(Ce.__boundDepthTexture!==et){if(et!==null&&De.has(et)&&(R.width!==et.image.width||R.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(R)}}const Oe=R.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(be=!0);const qe=De.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qe[z])?Z=qe[z][te]:Z=qe[z],J=!0):R.samples>0&&$e.useMultisampledRTT(R)===!1?Z=De.get(R).__webglMultisampledFramebuffer:Array.isArray(qe)?Z=qe[te]:Z=qe,K.copy(R.viewport),de.copy(R.scissor),Re=R.scissorTest}else K.copy(Le).multiplyScalar(re).floor(),de.copy(Xe).multiplyScalar(re).floor(),Re=ze;if(te!==0&&(Z=U),_e.bindFramebuffer(H.FRAMEBUFFER,Z)&&_e.drawBuffers(R,Z),_e.viewport(K),_e.scissor(de),_e.setScissorTest(Re),J){const Ce=De.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ce.__webglTexture,te)}else if(be){const Ce=z;for(let Oe=0;Oe<R.textures.length;Oe++){const qe=De.get(R.textures[Oe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Oe,qe.__webglTexture,te,Ce)}}else if(R!==null&&te!==0){const Ce=De.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ce.__webglTexture,te)}D=-1};function Bp(R){const z=De.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=ft.textureFormatReadable(R.format),z.__typeReadable=ft.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,te,Z,J,be,He,Ce=0){if(!(R&&R.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=De.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){_e.bindFramebuffer(H.FRAMEBUFFER,Oe);try{const qe=R.textures[Ce],et=qe.format,lt=qe.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);const Ge=Bp(qe);if(Ge.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-Z&&te>=0&&te<=R.height-J&&H.readPixels(z,te,Z,J,Ee.convert(et),Ee.convert(lt),be)}finally{const qe=B!==null?De.get(B).__webglFramebuffer:null;_e.bindFramebuffer(H.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(R,z,te,Z,J,be,He,Ce=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=De.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(z>=0&&z<=R.width-Z&&te>=0&&te<=R.height-J){_e.bindFramebuffer(H.FRAMEBUFFER,Oe);const qe=R.textures[Ce],et=qe.format,lt=qe.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);const Ge=Bp(qe);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ct),H.bufferData(H.PIXEL_PACK_BUFFER,be.byteLength,H.STREAM_READ),H.readPixels(z,te,Z,J,Ee.convert(et),Ee.convert(lt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Wt=B!==null?De.get(B).__webglFramebuffer:null;_e.bindFramebuffer(H.FRAMEBUFFER,Wt);const Tt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await m1(H,Tt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ct),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,be),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ct),H.deleteSync(Tt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,te=0){const Z=Math.pow(2,-te),J=Math.floor(R.image.width*Z),be=Math.floor(R.image.height*Z),He=z!==null?z.x:0,Ce=z!==null?z.y:0;$e.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,te,0,0,He,Ce,J,be),_e.unbindTexture()},this.copyTextureToTexture=function(R,z,te=null,Z=null,J=0,be=0){let He,Ce,Oe,qe,et,lt,Ge,ct,Wt;const Tt=R.isCompressedTexture?R.mipmaps[be]:R.image;if(te!==null)He=te.max.x-te.min.x,Ce=te.max.y-te.min.y,Oe=te.isBox3?te.max.z-te.min.z:1,qe=te.min.x,et=te.min.y,lt=te.isBox3?te.min.z:0;else{const ht=Math.pow(2,-J);He=Math.floor(Tt.width*ht),Ce=Math.floor(Tt.height*ht),R.isDataArrayTexture?Oe=Tt.depth:R.isData3DTexture?Oe=Math.floor(Tt.depth*ht):Oe=1,qe=0,et=0,lt=0}Z!==null?(Ge=Z.x,ct=Z.y,Wt=Z.z):(Ge=0,ct=0,Wt=0);const Mt=Ee.convert(z.format),ln=Ee.convert(z.type);let Ve;z.isData3DTexture?($e.setTexture3D(z,0),Ve=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?($e.setTexture2DArray(z,0),Ve=H.TEXTURE_2D_ARRAY):($e.setTexture2D(z,0),Ve=H.TEXTURE_2D),_e.activeTexture(H.TEXTURE0),_e.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),_e.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),_e.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);const xn=_e.getParameter(H.UNPACK_ROW_LENGTH),mt=_e.getParameter(H.UNPACK_IMAGE_HEIGHT),Wr=_e.getParameter(H.UNPACK_SKIP_PIXELS),cn=_e.getParameter(H.UNPACK_SKIP_ROWS),$a=_e.getParameter(H.UNPACK_SKIP_IMAGES);_e.pixelStorei(H.UNPACK_ROW_LENGTH,Tt.width),_e.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Tt.height),_e.pixelStorei(H.UNPACK_SKIP_PIXELS,qe),_e.pixelStorei(H.UNPACK_SKIP_ROWS,et),_e.pixelStorei(H.UNPACK_SKIP_IMAGES,lt);const ur=R.isDataArrayTexture||R.isData3DTexture,Xr=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){const ht=De.get(R),nn=De.get(z),si=De.get(ht.__renderTarget),Nt=De.get(nn.__renderTarget);_e.bindFramebuffer(H.READ_FRAMEBUFFER,si.__webglFramebuffer),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Qt=0;Qt<Oe;Qt++)ur&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,De.get(R).__webglTexture,J,lt+Qt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,De.get(z).__webglTexture,be,Wt+Qt)),H.blitFramebuffer(qe,et,qe+He,et+Ce,Ge,ct,Ge+He,ct+Ce,H.DEPTH_BUFFER_BIT,H.NEAREST);_e.bindFramebuffer(H.READ_FRAMEBUFFER,null),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||De.has(R)){const ht=De.get(R),nn=De.get(z);_e.bindFramebuffer(H.READ_FRAMEBUFFER,N),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,C);for(let si=0;si<Oe;si++)ur?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ht.__webglTexture,J,lt+si):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ht.__webglTexture,J),Xr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,nn.__webglTexture,be,Wt+si):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,nn.__webglTexture,be),J!==0?H.blitFramebuffer(qe,et,qe+He,et+Ce,Ge,ct,Ge+He,ct+Ce,H.COLOR_BUFFER_BIT,H.NEAREST):Xr?H.copyTexSubImage3D(Ve,be,Ge,ct,Wt+si,qe,et,He,Ce):H.copyTexSubImage2D(Ve,be,Ge,ct,qe,et,He,Ce);_e.bindFramebuffer(H.READ_FRAMEBUFFER,null),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Xr?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Ve,be,Ge,ct,Wt,He,Ce,Oe,Mt,ln,Tt.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Ve,be,Ge,ct,Wt,He,Ce,Oe,Mt,Tt.data):H.texSubImage3D(Ve,be,Ge,ct,Wt,He,Ce,Oe,Mt,ln,Tt):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,be,Ge,ct,He,Ce,Mt,ln,Tt.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,be,Ge,ct,Tt.width,Tt.height,Mt,Tt.data):H.texSubImage2D(H.TEXTURE_2D,be,Ge,ct,He,Ce,Mt,ln,Tt);_e.pixelStorei(H.UNPACK_ROW_LENGTH,xn),_e.pixelStorei(H.UNPACK_IMAGE_HEIGHT,mt),_e.pixelStorei(H.UNPACK_SKIP_PIXELS,Wr),_e.pixelStorei(H.UNPACK_SKIP_ROWS,cn),_e.pixelStorei(H.UNPACK_SKIP_IMAGES,$a),be===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Ve),_e.unbindTexture()},this.initRenderTarget=function(R){De.get(R).__webglFramebuffer===void 0&&$e.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$e.setTextureCube(R,0):R.isData3DTexture?$e.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$e.setTexture2DArray(R,0):$e.setTexture2D(R,0),_e.unbindTexture()},this.resetState=function(){V=0,F=0,B=null,_e.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}const ig=n=>440*Math.pow(2,(n-69)/12),rg=[[38,65,69,72],[43,65,69,71],[36,64,67,71],[45,64,67,73]],CR=[[77,0,76,74,0,72,0,69],[71,0,0,74,77,0,76,0],[79,0,76,0,0,71,72,0],[76,0,73,0,69,0,70,0]],sg=[0,2,4,7,9,12,14,16,19,21,24];function bR(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-16,i.knee.value=10,i.ratio.value=7,i.attack.value=.003,i.release.value=.16;const r=e.createGain();r.gain.value=1.16,i.connect(r).connect(t);const s=e.createGain();s.gain.value=0,s.connect(i);const o=e.createGain();o.gain.value=.9,o.connect(i);const a=e.createBuffer(1,e.sampleRate,e.sampleRate),l=a.getChannelData(0);for(let x=0;x<l.length;x+=1)l[x]=Math.random()*2-1;const u=e.createBuffer(2,Math.floor(e.sampleRate*2.4),e.sampleRate);for(let x=0;x<2;x+=1){const b=u.getChannelData(x);for(let T=0;T<150;T+=1){const P=Math.floor(Math.random()*b.length),I=700+Math.random()*1100,U=.25+Math.random()*.6,N=Math.floor(e.sampleRate*.03);for(let C=0;C<N;C+=1){const V=C/e.sampleRate;b[(P+C)%b.length]+=(Math.random()*2-1)*(.5+.5*Math.sin(V*I*Math.PI*2))*Math.exp(-V*170)*U}}}const d=e.createGain();d.gain.value=0;const f=e.createBufferSource();f.buffer=u,f.loop=!0,f.connect(d).connect(i),f.start();const p=(x,b,T,P,I,U,N,C=.006)=>{const V=e.createOscillator(),F=e.createGain();V.type=b,V.frequency.setValueAtTime(T,I),P!==T&&V.frequency.exponentialRampToValueAtTime(Math.max(20,P),I+U),F.gain.setValueAtTime(1e-4,I),F.gain.exponentialRampToValueAtTime(N,I+C),F.gain.exponentialRampToValueAtTime(1e-4,I+U),V.connect(F).connect(x),V.start(I),V.stop(I+U+.04)},m=(x,b,T,P,I,U,N,C=.004,V=.9)=>{const F=e.createBufferSource();F.buffer=a,F.loop=!0;const B=e.createBiquadFilter();B.type=b,B.Q.value=V,B.frequency.setValueAtTime(T,I),P!==T&&B.frequency.exponentialRampToValueAtTime(P,I+U);const D=e.createGain();D.gain.setValueAtTime(1e-4,I),D.gain.exponentialRampToValueAtTime(N,I+C),D.gain.exponentialRampToValueAtTime(1e-4,I+U),F.connect(B).connect(D).connect(x),F.start(I,Math.random()*.9),F.stop(I+U+.04)},M=(x,b,T,P,I)=>{const U=e.createOscillator(),N=e.createGain(),C=e.createGain(),V=e.createOscillator(),F=e.createGain();U.type="triangle",U.frequency.setValueAtTime(b,x),U.frequency.linearRampToValueAtTime(T,x+P*.5),U.frequency.linearRampToValueAtTime(b*.94,x+P),V.frequency.value=26,F.gain.value=.42,C.gain.value=.58,V.connect(F).connect(C.gain),N.gain.setValueAtTime(1e-4,x),N.gain.exponentialRampToValueAtTime(I,x+.04),N.gain.setValueAtTime(I,x+P*.6),N.gain.exponentialRampToValueAtTime(1e-4,x+P),U.connect(C).connect(N).connect(o);for(const B of[U,V])B.start(x),B.stop(x+P+.05)},g=ig;let h=0,v=1,S=0,y=0,w=0,A=0;const _=(x,b)=>{const T=Math.floor(w/8)%rg.length,P=w%8,I=rg[T],U=C=>ig(C+h);if((P===0||P===3||P===4)&&p(s,"triangle",U(I[0]+(P===3?7:0)),U(I[0]+(P===3?7:0)),x,b*1.3,.34),P===1||P===4||P===6)for(let C=1;C<4;C+=1)p(s,"sine",U(I[C]),U(I[C]),x,b*1.1,.085);const N=CR[T][P];N&&p(s,"square",U(N),U(N),x,b*.9,.032,.012),m(s,"highpass",6500,6500,x,.05,P%2?.035:.075,.002),(P===2||P===6)&&m(s,"bandpass",1900,1500,x,.09,.12,.002),h>=1&&P%4===0&&p(s,"sine",140,44,x,.16,.5,.002),h>=3&&(P%4===2&&p(s,"sine",140,44,x,.14,.42,.002),P%2&&p(s,"sawtooth",U(I[0]+12),U(I[0]+12),x,b*.8,.075,.004)),h>=4&&P%4===0&&p(s,"sine",U(I[P?2:3]+12),U(I[P?3:1]+12),x,b*4,.11,.08),w+=1};return{update(x){const b=e.currentTime;if(h=x.quarter,x.quarter>=2&&x.applause>.5&&b>v){v=b+(3.4-x.quarter*.6)*(.6+Math.random());const T=1500+Math.random()*700;p(o,"sine",T*.7,T,b+.02,.16,.05,.03),p(o,"sine",T,T*.55,b+.2,.32,.06,.03)}for(s.gain.setTargetAtTime(x.music==="full"?.95-x.progress*.2:x.music==="soft"?.4:0,b,x.music==="off"?.03:.25),d.gain.setTargetAtTime(Math.pow(x.applause,1.3)*.75,b,.08),f.playbackRate.setTargetAtTime(.85+x.applause*.35+x.quarter*.07,b,.2),A<b-.3&&(A=b+.05);A<b+.14;){const T=60/(124+x.progress*66)/2;x.music!=="off"&&_(A,T),A+=T}},peck(x,b){const T=e.currentTime+.002;p(o,"sine",b?190:260,70,T,.09,.55,.001),m(o,"highpass",2200,5200,T+.01,.13,.3,.002);const P=g(65+sg[Math.min(sg.length-1,Math.max(0,x-1))]);p(o,"triangle",P,P*1.01,T+.02,.2,.2)},thud(){const x=e.currentTime+.002;p(o,"sine",150,60,x,.14,.6,.001),m(o,"lowpass",900,300,x,.1,.4,.002)},whiff(){const x=e.currentTime+.002;p(o,"triangle",520,330,x,.07,.34,.001),p(o,"sine",210,120,x,.09,.3,.001)},gasp(){const x=e.currentTime+.002;p(o,"sawtooth",330,92,x,.42,.17),p(o,"sawtooth",311,87,x,.42,.15),m(o,"bandpass",700,2600,x+.12,.45,.4,.3,1.6)},raise(x){const b=e.currentTime+.03;[0,4,7,12].forEach((T,P)=>p(o,"square",g(66+x*2+T),g(66+x*2+T),b+P*.055,.16,.075))},tick(){p(o,"square",1180,1180,e.currentTime+.002,.06,.12,.001)},door(){const x=e.currentTime+.18;p(o,"sawtooth",95,240,x,.5,.055,.15),p(o,"sine",90,45,x+.45,.2,.5,.002)},whoosh(){m(o,"bandpass",380,2100,e.currentTime+.25,.65,.5,.25,2)},bread(){const x=e.currentTime+.002;m(o,"lowpass",700,200,x,.2,.8,.003),p(o,"sine",130,55,x,.2,.6,.002),[0,.17,.32,.46,.6].forEach(b=>p(o,"sine",420,160,x+.45+b,.06,.3,.001))},coo(x,b){const T=e.currentTime+.01,P=(.94+Math.random()*.14)/Math.pow(b,1.1);M(T,330*P,370*P,.2,.3),M(T+.2,390*P,470*P,x?.42:.26,.42),x&&M(T+.66,340*P,350*P,.3,.32)},quarter(x){const b=e.currentTime+.01;p(o,"sawtooth",g(48+x*2),g(60+x*2),b,.24,.12);for(const T of[0,7,12,16])p(o,"sawtooth",g(60+x*2+T),g(60+x*2+T),b+.24,.5,.06,.01);p(o,"sine",120,42,b+.24,.4,.7,.002),m(o,"highpass",5200,3e3,b+.24,.8,.22,.003)},promote(){const x=e.currentTime+.05;[72,76,79,84].forEach((b,T)=>p(o,"triangle",g(b),g(b),x+T*.07,.3,.16))},combo(x){const b=e.currentTime+.002;p(o,"sine",170,48,b,.22,.7,.001);for(let T=0;T<x;T+=1)m(o,"highpass",2e3+T*700,6e3,b+T*.045,.1,.24,.002),p(o,"square",g(76+T*5),g(76+T*5),b+T*.045,.12,.05)},looms(){const x=e.currentTime+.002;for(const[b,T]of[31,32,31,32,31].entries())p(o,"sawtooth",g(T),g(T),x+b*.2,.19,.2,.01);p(o,"sine",70,34,x,1.1,.6,.01)},burst(){const x=e.currentTime+.002;p(o,"sine",150,30,x,.7,.8,.001),m(o,"lowpass",5200,260,x,.8,.7,.002),m(o,"highpass",2500,6500,x+.05,.6,.25,.02)},mumble(x){const b=e.currentTime+.12,T=Math.min(8,x.split(" ").length),P=e.createOscillator(),I=e.createBiquadFilter(),U=e.createGain();P.type="sawtooth",I.type="bandpass",I.Q.value=2.6,U.gain.setValueAtTime(1e-4,b);const N=120+Math.random()*110;let C=b;for(let V=0;V<T;V+=1){const F=.11+Math.random()*.1,B=N*(.88+Math.random()*.34)*(V===T-1?.82:1);P.frequency.setValueAtTime(B,C),P.frequency.linearRampToValueAtTime(B*(.9+Math.random()*.25),C+F),I.frequency.setValueAtTime(420,C),I.frequency.linearRampToValueAtTime(1150+Math.random()*500,C+F*.45),I.frequency.linearRampToValueAtTime(420,C+F),U.gain.linearRampToValueAtTime(.42,C+F*.3),U.gain.linearRampToValueAtTime(.02,C+F),C+=F+.02}U.gain.linearRampToValueAtTime(1e-4,C+.03),P.connect(I).connect(U).connect(o),P.start(b),P.stop(C+.06)},step(){y=1-y,p(o,"triangle",y?880:740,420,e.currentTime+.002,.035,.09,.001)},boing(x){const b=e.currentTime+.05;if(b<S)return;S=b+.3;const T=e.createOscillator(),P=e.createOscillator(),I=e.createGain(),U=e.createGain(),N=.28+x*.4;T.type="triangle",T.frequency.setValueAtTime(150+x*60,b),T.frequency.exponentialRampToValueAtTime(300+x*260,b+N),P.frequency.setValueAtTime(17,b),P.frequency.linearRampToValueAtTime(30,b+N),I.gain.setValueAtTime(30+x*80,b),I.gain.linearRampToValueAtTime(4,b+N),U.gain.setValueAtTime(1e-4,b),U.gain.exponentialRampToValueAtTime(.07+x*.13,b+.012),U.gain.exponentialRampToValueAtTime(1e-4,b+N),P.connect(I).connect(T.frequency),T.connect(U).connect(o);for(const C of[T,P])C.start(b),C.stop(b+N+.04)},gavel(){const x=e.currentTime+.002;for(const b of[0,.16])p(o,"sine",230,80,x+b,.13,.7,.001),m(o,"lowpass",2600,500,x+b,.07,.5,.001)},fanfare(){const x=e.currentTime+.3,b=[[60,0,.16],[64,.14,.16],[67,.28,.16],[72,.42,.9],[76,.42,.9],[79,.42,.9]];for(const[T,P,I]of b)p(o,"sawtooth",g(T),g(T),x+P,I,.1,.02),p(o,"square",g(T-12),g(T-12),x+P,I,.05,.02)}}}function PR(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Rn;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let f=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(d.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in d.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0;const d=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+u);u+=n[f].attributes.position.count}l.setIndex(d)}for(const u in s){const d=og(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in o){const d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){const p=[];for(let M=0;M<o[u].length;++M)p.push(o[u][M][f]);const m=og(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function og(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new rr(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let f=0,p=u.count;f<p;f++)for(let m=0;m<t;m++){const M=u.getComponent(f,m);a.setComponent(f+d,m,M)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}const Ii='"Arial Black", "Helvetica Neue", Impact, sans-serif';function wo(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ni(n){const e=n.getContext("2d");if(!e)throw new Error("No 2D canvas");return e}function Bi(n,e,t=0,i=0){const r=new Ex(n);return t>0&&(r.wrapS=fo,r.wrapT=fo,r.repeat.set(t,i)),r.colorSpace=e?Cn:Zi,r.anisotropy=4,r}function hd(n,e,t,i){const r=n.canvas2d(128,128),s=ni(r),o=wo(e);s.fillStyle="#808080",s.fillRect(0,0,128,128);for(let a=0;a<2600;a+=1){const l=Math.floor(70+o()*120);s.fillStyle=`rgba(${l},${l},${l},0.5)`,s.fillRect(o()*128,o()*128,1+o()*3,1+o()*2)}return Bi(r,!1,t,i)}function ag(n,e,t,i,r,s){const o=n.canvas2d(512,512),a=ni(o),l=wo(i);a.fillStyle=e,a.fillRect(0,0,512,512),a.strokeStyle=t;for(let c=0;c<90;c+=1){const u=l()*512,d=4+l()*12;a.globalAlpha=.08+l()*.2,a.lineWidth=1+l()*4,a.beginPath(),a.moveTo(u,0),a.bezierCurveTo(u+d,170,u-d,340,u,512),a.stroke()}return a.globalAlpha=1,Bi(o,!0,r,s)}function LR(n){const e=n.canvas2d(256,256),t=ni(e),i=wo(8);t.fillStyle="#2c5a63",t.fillRect(0,0,256,256),t.fillStyle="#3a727b";for(let r=0;r<4;r+=1)for(let s=0;s<4;s+=1)t.beginPath(),t.arc(s*64+(r%2?32:0)+16,r*64+32,9,0,Math.PI*2),t.fill();for(let r=0;r<5e3;r+=1)t.fillStyle=i()<.5?"rgba(0,0,0,0.12)":"rgba(255,255,255,0.07)",t.fillRect(i()*256,i()*256,2,2);return Bi(e,!0,7,7)}const Vc=4;function NR(n){const t=384*Vc,i=n.canvas2d(384,t),r=ni(i),s=wo(21),o=r.createLinearGradient(0,0,0,t);o.addColorStop(0,"#0c1030"),o.addColorStop(.3,"#1b2a66"),o.addColorStop(.55,"#4a8fd6"),o.addColorStop(.75,"#5fb6ea"),o.addColorStop(1,"#d9f0f7"),r.fillStyle=o,r.fillRect(0,0,384,t);for(let l=0;l<130;l+=1){const c=s()*384*1.6;r.fillStyle=`rgba(255,255,255,${1-c/(384*1.7)})`,r.fillRect(s()*384,c,2+s()*3,2+s()*3)}r.fillStyle="#f4efd8",r.beginPath(),r.arc(384*.6,384*.45,92,0,Math.PI*2),r.fill(),r.fillStyle="#d3cbb0";for(const[l,c,u]of[[.5,.36,20],[.7,.5,26],[.55,.58,13],[.72,.33,10]])r.beginPath(),r.arc(384*l,384*c,u,0,Math.PI*2),r.fill();r.fillStyle="rgba(255,255,255,0.9)";for(let l=0;l<9;l+=1){const c=s()*384,u=384*(1.9+s()*1.1);for(let d=0;d<4;d+=1)r.beginPath(),r.arc(c+d*26,u+d%2*-14,20+s()*12,0,Math.PI*2),r.fill()}for(let l=0;l<2;l+=1)for(let c=-10;c<384;c+=34+s()*22){const u=34+s()*26,d=90+s()*150-l*50;r.fillStyle=l?"#4b6a86":"#8fb0c6",r.fillRect(c,t-d,u,d),r.fillStyle=l?"#f7e29a":"#cfe2ee";for(let f=t-d+8;f<t-4;f+=14)for(let p=c+6;p<c+u-6;p+=11)s()<.6&&r.fillRect(p,f,5,7)}const a=Bi(i,!0);return a.repeat.set(1,1/Vc),a}function IR(n){const i=n.canvas2d(1600,480),r=ni(i),s=wo(77),o=r.createLinearGradient(0,0,0,480);o.addColorStop(0,"#0d0b33"),o.addColorStop(.6,"#3a1d78"),o.addColorStop(1,"#8c2f8f"),r.fillStyle=o,r.fillRect(0,0,1600,480);for(let l=0;l<520;l+=1){const c=.8+s()*s()*3.4;r.fillStyle=["#ffffff","#ffe9a8","#b9d8ff"][l%3],r.globalAlpha=.45+s()*.55,r.beginPath(),r.arc(s()*1600,s()*480,c,0,Math.PI*2),r.fill()}r.globalAlpha=1;for(const[l,c,u,d,f]of[[1050,330,46,0,1],[470,120,38,1,0]])r.fillStyle=d?"#4fd0c0":"#ff9d5c",r.beginPath(),r.arc(l,c,u,0,Math.PI*2),r.fill(),r.strokeStyle=f?"#ffe14a":"#ffffff",r.lineWidth=9,r.beginPath(),r.ellipse(l,c,u*1.8,u*.42,-.35,.35,Math.PI-.35),r.stroke();for(const[l,c,u,d]of[[640,330,1,-.3],[905,90,1.25,.35],[1290,170,.8,.2],[200,300,.8,-.2]]){r.save(),r.translate(l,c),r.rotate(d),r.scale(u,u);for(const[f,p]of[[1,0],[.82,1]])r.fillStyle=p?"#ffe3a8":"#b46a2c",r.beginPath(),r.ellipse(0,-14*f,40*f,28*f,0,0,Math.PI*2),r.fill(),r.fillRect(-31*f,-14*f,62*f,52*f);r.fillStyle="#17181c";for(const f of[-11,11])r.beginPath(),r.arc(f,2,3.4,0,Math.PI*2),r.fill();r.fillRect(-8,14,16,3),r.restore()}const a=Bi(i,!0);return a.wrapS=fo,a}function DR(n,e,t){const i=[];let r="";for(const s of e.split(" ")){const o=r?`${r} ${s}`:s;r&&n.measureText(o).width>t?(i.push(r),r=s):r=o}return r&&i.push(r),i}function lg(n,e,t,i){const r=n.canvas2d(256,336),s=ni(r);s.fillStyle=i?"#ffe27a":"#fffdf4",s.fillRect(0,0,256,336),s.fillStyle=i?"#c4321f":"#1f3b63",s.fillRect(0,0,256,46),s.fillStyle="#ffffff",s.textAlign="center",s.textBaseline="middle",s.font=`900 27px ${Ii}`,s.fillText(i?"BIG REPORT":`ITEM ${t}`,128,24,236),s.fillStyle="#17181c";let o=50,a=[];for(;o>22&&(s.font=`900 ${o}px ${Ii}`,a=DR(s,e,232),!(a.length*o*1.08<214&&a.every(l=>s.measureText(l).width<=234)));o-=3);a.forEach((l,c)=>s.fillText(l,128,166+(c-(a.length-1)/2)*o*1.08)),s.fillStyle="rgba(23,24,28,0.3)";for(let l=0;l<3;l+=1)s.fillRect(20,284+l*15,l===2?120:216,6);return Bi(r,!0)}function UR(n){const e=n.canvas2d(640,440),t=ni(e);return t.fillStyle="#ffe27a",t.fillRect(0,0,640,440),t.fillStyle="#c4321f",t.fillRect(0,0,640,92),t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ffffff",t.font=`900 58px ${Ii}`,t.fillText("ANNUAL REPORT",320,48,600),t.fillStyle="#17181c",t.font=`900 122px ${Ii}`,t.fillText("THE CEO IS",320,186,600),t.fillText("A PIGEON",320,326,600),Bi(e,!0)}function OR(n){const e=n.canvas2d(192,240),t=ni(e);t.fillStyle="#35513f",t.fillRect(0,0,192,240),t.fillStyle="#8c5222",t.beginPath(),t.ellipse(96,92,62,50,0,0,Math.PI*2),t.fill(),t.fillRect(48,90,96,86),t.fillStyle="#f1cf8d",t.beginPath(),t.ellipse(96,94,50,38,0,0,Math.PI*2),t.fill(),t.fillRect(58,92,76,74),t.fillStyle="#17181c";for(const i of[80,112])t.beginPath(),t.arc(i,112,5,0,Math.PI*2),t.fill();return t.fillRect(82,136,28,4),t.fillStyle="#e2b95a",t.fillRect(26,192,140,32),t.fillStyle="#17181c",t.font=`900 19px ${Ii}`,t.textAlign="center",t.textBaseline="middle",t.fillText("FOUNDER",96,209,130),Bi(e,!0)}function Qx(n,e,t,i,r,s){const o=n.canvas2d(r,s),a=ni(o);return a.fillStyle=t,a.fillRect(0,0,r,s),a.fillStyle=i,a.textAlign="center",a.textBaseline="middle",a.font=`900 ${Math.floor(s*.62)}px ${Ii}`,a.fillText(e,r/2,s*.54,r*.9),Bi(o,!0)}function FR(n){const e=n.canvas2d(128,128),t=ni(e),i=wo(5),r=t.createLinearGradient(0,0,0,128);r.addColorStop(0,"#5f6f86"),r.addColorStop(.35,"#1f9a78"),r.addColorStop(.65,"#8a4bb0"),r.addColorStop(1,"#74839a"),t.fillStyle=r,t.fillRect(0,0,128,128);for(let s=0;s<260;s+=1)t.fillStyle=i()<.5?"rgba(255,255,255,0.13)":"rgba(10,10,40,0.15)",t.beginPath(),t.arc(i()*128,i()*128,3+i()*4,0,Math.PI),t.fill();return Bi(e,!0)}function kR(n){const e=hd(n,3,3,3),t=hd(n,4,1,1),i=new Map,r=(s,o)=>{const a=i.get(s);if(a)return a;const l=new Fi(o);return i.set(s,l),l};return{cloth:s=>r(`c${s}`,{color:s,roughness:.92,bumpMap:e,bumpScale:1.2}),smooth:(s,o=.6)=>r(`s${s}-${o}`,{color:s,roughness:o,bumpMap:t,bumpScale:.35}),metal:s=>r(`m${s}`,{color:s,roughness:.3,metalness:.85,bumpMap:t,bumpScale:.2}),printed:(s,o=.8)=>new Fi({map:s,roughness:o,bumpMap:t,bumpScale:.25})}}function ge(n,e,t,i=0,r=0,s=0){const o=new Bt(e,t);return o.position.set(i,r,s),o.castShadow=!0,o.receiveShadow=!0,n.add(o),o}function xi(n,e=[]){const t=new Map;for(const i of n.children){if(!(i instanceof Bt)||i instanceof Ep||e.includes(i))continue;const r=i;if(Array.isArray(r.material))continue;const s=t.get(r.material);s?s.push(r):t.set(r.material,[r])}for(const[i,r]of t){if(r.length<2)continue;const s=r.map(a=>(a.updateMatrix(),(a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone()).applyMatrix4(a.matrix))),o=PR(s);ge(n,o,i).castShadow=r.some(a=>a.castShadow),n.remove(...r)}}const BR=new G(0,1,0),Fl=new G;function jx(n,e,t){Fl.subVectors(t,e);const i=Math.max(.001,Fl.length());n.position.copy(e).addScaledVector(Fl,.5),n.quaternion.setFromUnitVectors(BR,Fl.multiplyScalar(1/i)),n.scale.set(1,i,1)}const yf=512,cg=332,ug=1.62,fg=1.05,hg=[.12,.2,.17,.32,.4,.38,.6,.82];function zR(n,e,t,i,r,s){const o=n.canvas2d(yf,cg),a=ni(o),l=new Ex(o);l.colorSpace=Cn,l.anisotropy=4;const c=(U,N)=>{const C=(B,D)=>Math.sin(N*(7+B*1.3)+B*2.1)*D*U;a.fillStyle="#fffdf2",a.fillRect(0,0,yf,cg),a.strokeStyle="#cfd8dc",a.lineWidth=2,a.beginPath();for(let B=90;B<300;B+=42)a.moveTo(34,B+C(B,3)),a.lineTo(486,B+C(B+1,3));a.stroke(),a.fillStyle="#17181c",a.font=`900 42px ${Ii}`,a.textAlign="center",a.textBaseline="middle",a.fillText("COO PER QUARTER",yf/2,40+C(3,5),440),hg.forEach((B,D)=>{const W=Math.max(8,(B+C(D,.16))*215);a.fillStyle=D%2?"#2e9c8f":"#2a7f9d",a.fillRect(48+D*54,300-W,36,W)}),a.strokeStyle="#e3263a",a.lineWidth=13,a.lineJoin="round",a.lineCap="round",a.beginPath();let V=0,F=0;hg.forEach((B,D)=>{V=60+D*53,F=272-B*205+C(D+9,46),D?a.lineTo(V,F):a.moveTo(V,F)}),a.stroke(),a.fillStyle="#e3263a",a.beginPath(),a.moveTo(V+26,F-26),a.lineTo(V-30,F-16),a.lineTo(V+12,F+28),a.fill(),l.needsUpdate=!0};c(0,0);const u=new vt;u.position.set(i,r,s),e.add(u);const d=new vt;d.position.y=-ug,u.add(d);const f=t.smooth(8014372,.5);ge(d,new rt(3.75,2.5,.12),f),ge(d,new pi(3.5,2.27),t.printed(l),0,0,.07);for(const U of[-1,1]){const N=ge(d,new zt(.02,.02,1.2,6),t.smooth(15260864),U*.5,ug-.19,0);N.rotation.z=U*1.18}xi(d);const p=new vt;p.position.set(1.05,.3,.16),p.rotation.z=-.5;const m=t.smooth(14886458,.4),M=ge(p,new rt(.24,1,.14).translate(0,.5,0),m),g=ge(p,new ds(.42,.7,4).rotateY(Math.PI/4),m);g.scale.z=.4,d.add(p);const h=ge(e,new Ct(.09,12,10),t.metal(14202202),i,r,s+.05);h.castShadow=!1;let v=0,S=0,y=0,w=0,A=0,_=0,x=-1,b=1,T=0,P=0,I=0;return{knock(U,N){const C=n.reducedMotion?U*.2:U;b=Math.abs(S)>.4?Math.sign(S):-b,S+=b*(1.1+C*4.6),w+=1.5+C*5,N>=4&&!n.reducedMotion&&(P+=b*5.5)},reset(){v=0,S=0,y=0,w=0,x=-1,T=0,P=0,I=0,u.position.y=r,u.rotation.set(0,0,0),c(0,0)},drop(){x=0},update(U,N,C){A+=U;const V=n.reducedMotion?.2:1;S+=(-Math.sin(v)*34-S*(1.9-N*.9)+Math.sin(A*5.8)*N*11*V)*U,S=Math.max(-10,Math.min(10,S)),v+=S*U,Math.abs(v)>fg&&(v=Math.sign(v)*fg,S*=-.55),w+=(-y*90-w*4)*U,y+=w*U,u.rotation.z=v,u.rotation.x=Math.max(-.02,Math.abs(y)*.5)*-1,u.rotation.y=y*.35,u.position.z=s+Math.abs(Math.sin(u.rotation.x))*2.4+Math.abs(u.rotation.y)*1.6;const F=Math.round(T/(Math.PI*2))*Math.PI*2;P+=((F-T)*9-P*1.7)*U,P=Math.max(-15,Math.min(15,P)),T+=P*U,d.rotation.z=T,I+=((C>=3?1:0)-I)*Math.min(1,U*3.5);const B=I*(C>=4?2.3:1.9);p.visible=I>.02,p.scale.setScalar(.2+I*.8+Math.abs(y)*.3),M.scale.y=Math.max(.05,B),g.position.y=B+.3,x>=0&&(x+=U,u.position.y=Math.max(2.5,r-x*x*9)),_+=U,_>.07&&N>.01&&(_=0,c(N*V,A))}}}const Ar=40,Us=3,gt=1.5,Qo=2.35,Ho=-4.9,dg=7,kl=3.2,pg=-4.4,Zr=1.95,HR=-4,GR=-1.9,is=-3.3,hc=7.6,mg=3.4,dd=.95,gg=.95,vg=1,VR=.15,WR=.27,_g=.13,XR=9,qR=.2,YR=.8,$R=100,KR=[4,9,15,22,30,40],ZR=2.7,JR=1.9,Ji=[{from:0,caption:"Q1: ACT NORMAL",remark:'"Good morning, boss."',size:1,hats:0,page:1,shove:1,shoveChance:0},{from:8,caption:"Q2: BIGGER BIRD",remark:'"Has the CEO been to the gym?"',size:1.17,hats:1,page:1.1,shove:2,shoveChance:.35},{from:16,caption:"Q3: MORE HATS",remark:'"Two hats. Twice the leadership."',size:1.34,hats:2,page:1.2,shove:2,shoveChance:.6},{from:24,caption:"Q4: LINE GO UP",remark:'"The building is taking off. Bullish."',size:1.52,hats:3,page:1.3,shove:3,shoveChance:.75},{from:31.5,caption:"Q5 IS NOT REAL",remark:'"We are in space. Great quarter."',size:1.72,hats:5,page:1.4,shove:4,shoveChance:.9}];function QR(n){let e=0;return Ji.forEach((t,i)=>{n>=t.from&&(e=i)}),e}const xg=33.4,jR=1.1,Wc=18,e3=2.5,t3=.4,n3=10,ey=(n,e,t)=>n+(e-n)*Math.min(1,Math.max(0,t));function i3(n){return ey(1.4,.52,Math.pow(n/Ar,.75))}function r3(n){return ey(3,6.4,n/Ar)}function s3(n){let e=1;for(const t of KR)n>=t&&(e+=1);return e}const Yi=[{from:0,name:"Intern",verdict:"You kept the chair and got a lanyard. Nobody noticed you are a pigeon."},{from:1500,name:"Crumb Analyst",verdict:"The board loved your report on crumbs. Nobody asked why you ate it."},{from:5e3,name:"Middle Pigeonment",verdict:"You ate the agenda and called it a strategy. Everybody clapped."},{from:14e3,name:"Vice Pigeon",verdict:"They gave you a corner office. You asked for a ledge."},{from:31e3,name:"Chief Eggsecutive",verdict:"A standing ovation in zero gravity. Still nobody has noticed the beak."},{from:41500,name:"Supreme Coo",verdict:"They are building your statue. You already know what you will do to it."}];function o3(n){let e=0;return Yi.forEach((t,i)=>{n>=t.from&&(e=i)}),e}const a3=[14886458,16765503,3054735,4882400,16777215,15764144];class l3{constructor(e,t){this.kit=e,this.count=t,this.cursor=0,this.dummy=new Kt,this.colour=new Ke;const i=new Fi({color:16777215,roughness:.8,side:Ci});this.mesh=new Ep(new pi(.17,.12),i,t),this.mesh.frustumCulled=!1,this.at=new Float32Array(t*3),this.speed=new Float32Array(t*3),this.life=new Float32Array(t),this.spin=new Float32Array(t),this.colour.setHex(16777215),this.dummy.scale.setScalar(0),this.dummy.updateMatrix();for(let r=0;r<t;r+=1)this.mesh.setColorAt(r,this.colour),this.mesh.setMatrixAt(r,this.dummy.matrix)}burst(e,t,i,r,s,o=a3){const a=(this.kit.reducedMotion?.34:1)*(this.kit.quality==="low"?.4:this.kit.quality==="medium"?.75:1),l=Math.ceil(r*a);for(let c=0;c<l;c+=1){const u=this.cursor;this.cursor=(this.cursor+1)%this.count;const d=Math.random()*Math.PI*2,f=Math.random()*s;this.at[u*3]=e+Math.cos(d)*.3,this.at[u*3+1]=t+.1,this.at[u*3+2]=i+Math.sin(d)*.3,this.speed[u*3]=Math.cos(d)*f,this.speed[u*3+1]=s*(.6+Math.random()*.8),this.speed[u*3+2]=Math.sin(d)*f,this.life[u]=.9+Math.random()*.9,this.spin[u]=Math.random()*20-10,this.colour.setHex(o[Math.floor(Math.random()*o.length)]),this.mesh.setColorAt(u,this.colour)}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}update(e){for(let t=0;t<this.count;t+=1){if(this.life[t]<=0)continue;this.life[t]-=e;const i=Math.exp(-e*1.6);for(let o=0;o<3;o+=1)this.speed[t*3+o]*=i,this.at[t*3+o]+=this.speed[t*3+o]*e;this.speed[t*3+1]-=9*e;const r=Math.abs(this.at[t*3])<Qo?gt+.03:.03,s=this.at[t*3+1]<=r;s&&(this.at[t*3+1]=r,this.speed[t*3+1]=0,this.spin[t]*=.8),this.dummy.position.set(this.at[t*3],this.at[t*3+1],this.at[t*3+2]),s?this.dummy.rotation.set(-Math.PI/2,0,t):this.dummy.rotation.set(this.life[t]*this.spin[t],t,this.life[t]*this.spin[t]*.7),this.dummy.scale.setScalar(Math.max(0,Math.min(1,this.life[t]*3))),this.dummy.updateMatrix(),this.mesh.setMatrixAt(t,this.dummy.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}}const c3=[{suit:3428478,skin:15316111,hair:5913378,tie:15906354,style:"bald",glasses:!0,moustache:!0},{suit:8008536,skin:10183234,hair:1906454,tie:16050131,style:"bun",glasses:!0,moustache:!1},{suit:4156237,skin:15976870,hair:14210511,tie:14239535,style:"sides",glasses:!1,moustache:!0},{suit:4933216,skin:13208159,hair:2825236,tie:6013129,style:"tall",glasses:!1,moustache:!1},{suit:10115628,skin:15778978,hair:13128747,tie:3035023,style:"bob",glasses:!0,moustache:!1},{suit:3095112,skin:8079920,hair:1446417,tie:15237029,style:"flat",glasses:!1,moustache:!0}],u3=[[-3.45,-3.7],[3.45,-3.7],[-3.6,-1.5],[3.6,-1.5],[-3.75,.9],[3.75,.9]],f3=1.9;function h3(n,e){const t=e.smooth(16777215,.6),i=e.smooth(1381914,.4),r=e.smooth(5521994,.5),s=new G,o=new G,a=c3.map((l,c)=>{const[u,d]=u3[c],f=Math.sign(u),p=e.cloth(l.suit),m=e.smooth(l.skin,.65),M=e.cloth(l.hair),g=new vt;g.position.set(u+f*.35,0,d),g.rotation.y=-f*Math.PI/2,ge(g,new rt(1.25,1.9,.18),r,0,1.7,-.45),ge(g,new rt(1.2,.2,1.1),r,0,.85,0),ge(g,new zt(.1,.4,.8,10),r,0,.4,0),n.add(g);const h=new vt;h.position.set(u,0,d);const v=-f*Math.PI/2;h.rotation.y=v+f*.5,ge(h,new Ur(.52,.75,6,16),p,0,1.65,0).scale.z=.78;const S=ge(h,new ds(.2,.6,3),t,0,2.02,.34);S.rotation.set(-.12,0,Math.PI),S.scale.z=.4;const y=ge(h,new rt(.11,.55,.05),e.smooth(l.tie,.5),0,1.96,.43);y.rotation.x=-.1;const w=new vt;w.position.set(0,2.78,.05),h.add(w),ge(h,new zt(.15,.18,.3,12),m,0,2.38,.02),ge(w,new Ct(.42,22,18),m).scale.set(.92,1.08,.95),ge(w,new Ct(.075,10,8),m,0,-.03,.42);for(const I of[-1,1])ge(w,new Ct(.09,8,8),m,I*.39,-.02,0);const _=[];for(const I of[-1,1])ge(w,new Ct(.075,12,10),t,I*.15,.06,.35),ge(w,new Ct(.036,10,8),i,I*.15,.06,.415),_.push(ge(w,new rt(.17,.045,.05),M,I*.15,.2,.38)),l.glasses&&ge(w,new fu(.115,.018,6,18),i,I*.15,.06,.41);const x=ge(w,new Ct(.09,12,8),i,0,-.21,.35);x.scale.set(1,.4,.4),l.moustache&&ge(w,new Ur(.045,.2,4,8).rotateZ(Math.PI/2),M,0,-.13,.4);const b=(I,U,N,C)=>{const V=ge(w,new Ct(I,20,12,0,Math.PI*2,0,U),M,0,N,C);return V.rotation.x=-.35,V};if(l.style==="flat"&&b(.46,1.35,.03,-.02),l.style==="tall"&&(b(.46,1.3,.03,-.02),ge(w,new zt(.36,.3,.4,16),M,0,.55,-.04)),l.style==="bun"&&(b(.46,1.5,.03,-.03),ge(w,new Ct(.22,14,10),M,0,.58,-.12)),l.style==="bob"){b(.48,1.45,.03,-.03);for(const I of[-1,1])ge(w,new Ur(.14,.42,4,10),M,I*.4,-.14,-.08)}if(l.style==="sides"||l.style==="bald")for(const I of[-1,1])ge(w,new Ct(.17,12,10),M,I*.36,.1,-.12).scale.set(.6,1,1.2);xi(g),xi(h),xi(w,[..._,x]);const T=[],P=[];for(let I=0;I<2;I+=1){P.push(ge(h,new zt(.12,.15,1,10),p));const U=ge(h,new Ct(.17,12,10),m);U.scale.set(.6,1.1,1),T.push(U)}return n.add(h),{group:h,head:w,brows:_,mouth:x,hands:T,arms:P,face:v,phase:c*1.7,pace:.9+c%3*.12,reading:0,rise:0,side:f}});return{read(l){const c=a.filter(d=>d.side===(l<0?-1:1)),u=c.find(d=>d.reading<=0)??c[0];return u.reading=f3,new G(u.group.position.x-u.side*.95,gt+1.2,u.group.position.z+.3)},clapper(l){const c=l===0?a:a.filter(d=>d.side===l),u=c[Math.floor(Math.random()*c.length)];return new G(u.group.position.x,3.5+u.group.position.y,u.group.position.z)},reset(){for(const l of a)l.reading=0,l.rise=0},update(l,c){for(const u of a){u.reading=Math.max(0,u.reading-l);const d=u.reading>0,f=c.shocked||d?0:c.applause;u.phase+=l*u.pace*(5+f*24);const p=Math.max(0,c.mania-3),m=c.shocked?0:Math.max(c.standing?.55:0,Math.min(3,c.mania)*.18)+p*(.55+Math.sin(u.phase*.07+u.pace*9)*.3);u.rise+=(m-u.rise)*Math.min(1,l*7),u.group.position.y=u.rise+Math.abs(Math.sin(u.phase*.5))*(.1+c.mania*.05)*f,u.group.rotation.z=u.side*p*(c.shocked?0:.16+Math.sin(u.phase*.05+u.pace*5)*.14),u.head.scale.setScalar(1+c.mania*.07);const M=c.lookX-u.group.position.x,g=c.lookZ-u.group.position.z,h=Math.atan2(M,g)-u.group.rotation.y,v=Math.atan2(Math.sin(h),Math.cos(h)),S=Math.max(-1.1,Math.min(1.1,v));u.head.rotation.y+=(S-u.head.rotation.y)*Math.min(1,l*8),u.head.rotation.x=d?.12:Math.sin(u.phase*.5)*.09*f,u.head.rotation.z=Math.sin(u.phase*.25)*.12*f;const y=c.shocked||d;for(const _ of u.brows)_.position.y+=((y?.33:.2+f*.05)-_.position.y)*Math.min(1,l*14);u.mouth.scale.y+=((y?1.25:.3+f*.7)-u.mouth.scale.y)*Math.min(1,l*12);const w=f>.02,A=w?Math.abs(Math.sin(u.phase)):0;u.hands.forEach((_,x)=>{const b=x?1:-1;d?o.set(b*.42,2.45,.8):w?o.set(b*(.1+c.mania*.03+A*(.16+f*.4)),1.98+f*.45,.82):o.set(b*.42,gt+.14,.75);const T=1+c.mania*.4;_.scale.set(.6*T,1.1*T,T),_.position.lerp(o,w?Math.min(1,l*40):Math.min(1,l*12)),s.set(b*.5,2.08,.05),jx(u.arms[x],s,_.position)})}}}}const yg=.65,Go=.3,Sf=[[0,0],[-1.9,.4],[.7,1.5],[-.9,1.7],[-2.2,1.9]],Xc=[.75,-2.1];function d3(n,e,t,i,r){const s=t.smooth(1776932,.9),o=t.smooth(5978144,.5);ge(e,new rt(1.7,4.5,.06),s,i,2.25,r+.05).castShadow=!1;for(const D of[-1,1])ge(e,new rt(.2,4.7,.3),o,i+D*.95,2.35,r+.12);ge(e,new rt(2.1,.22,.3),o,i,4.62,r+.12);const a=ge(e,new rt(1.8,.42,.1),t.printed(Qx(n,"SECURITY","#e3263a","#ffffff",256,60)),i,5.02,r+.12),l=new vt;l.position.set(i+.85,0,r+.16),ge(l,new rt(1.7,4.5,.12),t.smooth(10118200,.5),-.85,2.25,0),ge(l,new Ct(.1,12,10),t.metal(14858586),-1.5,2.2,.12),e.add(l);const c=t.cloth(2375790),u=t.smooth(14262391,.65),d=t.smooth(1052948,.25),f=t.metal(15909194),p=new vt;ge(p,new Ur(.62,1.5,6,18),c,0,1.95,0).scale.z=.7,ge(p,new rt(1.1,.16,.95),d,0,1.45,0),ge(p,new zt(.13,.13,.06,6).rotateX(Math.PI/2),f,.28,2.5,.42);const m=new vt;m.position.set(0,3.4,.05),p.add(m),ge(m,new Ct(.42,20,16),u),ge(m,new rt(.72,.17,.12),d,0,.06,.37),ge(m,new Ur(.06,.34,4,8).rotateZ(Math.PI/2),t.cloth(2825236),0,-.17,.39),ge(m,new zt(.52,.44,.26,20),c,0,.38,0),ge(m,new zt(.46,.46,.05,20,1,!1,-Math.PI/2,Math.PI),d,0,.27,.16),xi(p),xi(m);const M=[],g=[];for(let D=0;D<2;D+=1)g.push(ge(p,new zt(.14,.17,1,10),c)),M.push(ge(p,new Ct(.19,12,10),u));e.add(p);const h=new Cp;h.moveTo(-.42,-.45),h.lineTo(.42,-.45),h.lineTo(.42,.1),h.bezierCurveTo(.68,.2,.55,.58,0,.58),h.bezierCurveTo(-.55,.58,-.68,.2,-.42,.1),h.closePath();const v=t.cloth(11035690),S=t.cloth(16769960),y=new ka(h,{depth:.2,bevelEnabled:!1}),w=new ka(h,{depth:.24,bevelEnabled:!1}),A=Sf.map(()=>{const D=new vt;return ge(D,y,v,0,0,-.1),ge(D,w,S,0,0,-.12).scale.set(.84,.84,1),e.add(D),D});let _=0,x=0,b=0,T=0,P=-1,I=1,U=1;const N=new G,C=new G(Xc[0],gt+.14,Xc[1]),V=new G,F=new G,B=new G;return{alert(D){_=D},throwBread(D,W){P=0,I=D,U=W},reset(){I=1,U=1,_=0,P=-1,b=0,T=0},landed(){return P>=Go+yg?C:null},update(D){P>=0&&(P+=D),x+=D;const W=n.reducedMotion?0:_*b;a.scale.setScalar(1+b*.06+Math.abs(Math.sin(x*5))*.07*W),a.rotation.z=Math.sin(x*10)*.05*W,b+=((_>0?1:0)-b)*Math.min(1,D*7),T+=((_>=2?1:_===1?.45:0)-T)*Math.min(1,D*6),l.rotation.y=b*1.95,p.visible=b>.03,p.position.set(i-.1-T*.2,0,r-.7+T*1.6),p.rotation.y=-.35,m.rotation.y=_===1?.35:0;const K=P<0?0:Math.min(1,P/Go),de=P<Go?0:Math.min(1,(P-Go)/.16);M.forEach((Y,he)=>{const q=he?1:-1;he===0?B.set(-.75,2.5+K*1.5-de*2,.6-K*.8+de*1.4):B.set(q*.62,1.55,.35),Y.position.copy(B),F.set(q*.58,2.6,0),jx(g[he],F,Y.position)});const Re=p.visible&&_>=2;Re&&(p.updateMatrixWorld(),N.copy(M[0].position),N.y+=.4,p.localToWorld(N)),A.forEach((Y,he)=>{const q=P-Go-he*.11;if(Y.visible=Re&&(he===0||he<U&&q>0),!Y.visible)return;if(q<0){Y.scale.setScalar(1),Y.position.copy(N),Y.rotation.set(0,0,.1);return}const ee=Math.min(1,q/yg);Y.scale.setScalar(1+(I-1)*ee),V.set(C.x+Sf[he][0],C.y+he*.01,C.z+Sf[he][1]),Y.position.lerpVectors(N,V,ee),Y.position.y+=Math.sin(ee*Math.PI)*2.2,Y.rotation.set(-Math.PI/2*ee-(1-ee)*7,0,ee*6.6+he*1.3*ee)})}}}const Sg=6,Mg=.34;class p3{constructor(e,t){this.kit=e,this.waves=[],this.light=new Bx(16771496,0,9,1.6),this.next=0,this.glow=0;const i=new uu(.8,1,44).rotateX(-Math.PI/2);for(let r=0;r<Sg;r+=1){const s=new qa({color:16777215,transparent:!0,opacity:0,depthWrite:!1}),o=new Bt(i,s);o.visible=!1,t.add(o),this.waves.push({mesh:o,material:s,age:Mg,size:1})}t.add(this.light)}hit(e,t,i,r,s){const o=this.waves[this.next];this.next=(this.next+1)%Sg,o.age=0,o.size=i,o.material.color.setHex(r),o.mesh.position.set(e,gt+.11+this.next*.004,t),this.light.position.set(e,gt+.9,t+.6),this.light.color.setHex(r),this.glow=Math.max(this.glow,s*(this.kit.reducedMotion?.25:1))}update(e){for(const t of this.waves){t.age+=e;const i=t.age/Mg;t.mesh.visible=i<1,!(i>=1)&&(t.mesh.scale.setScalar(t.size*(.5+1.9*(1-Math.pow(1-i,2)))),t.material.opacity=.9*(1-i))}this.glow*=Math.exp(-e*5),this.light.intensity=this.glow}}const ty=26,pd=4,Bl=(n,e,t)=>Math.min(t,Math.max(e,n));class m3{constructor(e,t=Math.random){this.events=e,this.random=t,this.stage="waiting",this.time=0,this.stageTime=0,this.score=0,this.pecked=0,this.misses=0,this.streak=0,this.bestStreak=0,this.multiplier=1,this.applause=0,this.wobble=0,this.x=0,this.z=is,this.vx=0,this.vz=0,this.beakX=0,this.beakZ=is+dd,this.quarter=0,this.size=1,this.rank=0,this.papers=[],this.dealIn=0,this.dealt=0,this.lastX=0,this.recover=0,this.buffer=0,this.annual="due";for(let i=0;i<ty;i+=1)this.papers.push({slot:i,live:!1,item:0,pecks:1,report:!1,annual:!1,scale:1,x:0,z:0,fromX:0,toX:0,speed:0,spin:0,turn:0,knock:0})}start(){this.stage="meeting",this.time=0,this.stageTime=0,this.score=0,this.pecked=0,this.misses=0,this.streak=0,this.bestStreak=0,this.multiplier=1,this.applause=0,this.wobble=0,this.x=0,this.z=is,this.vx=0,this.vz=0,this.dealIn=.25,this.dealt=0,this.lastX=0,this.recover=0,this.buffer=0,this.quarter=0,this.size=1,this.rank=0,this.annual="due";for(const e of this.papers)e.live=!1}update(e,t){if(this.stageTime+=e,this.stage==="meeting"){this.time=Math.min(Ar,this.time+e);const i=QR(this.time);i!==this.quarter&&(this.quarter=i,this.events.quarter(i)),this.size+=(Ji[i].size-this.size)*Math.min(1,e*5),this.walk(e,t),this.deal(e),this.slide(e),this.stage==="meeting"&&this.peck(e,t),this.stage==="meeting"&&this.time>=Ar&&(this.enter("bow"),this.applause=1,this.events.adjourned())}else this.stage==="bread"?this.stageTime>=ZR&&(this.enter("over"),this.events.finished(!1)):this.stage==="bow"&&this.stageTime>=JR&&(this.enter("over"),this.events.finished(!0))}next(){let e=null;for(const t of this.papers)t.live&&(!e||this.eta(t)<this.eta(e))&&(e=t);return e}get beak(){return dd*this.size}hot(){return this.papers.some(e=>this.under(e))}under(e){if(!e.live||!e.annual&&Math.abs(e.x-this.x)>gg*this.size)return!1;const t=e.z-this.z-this.beak;return t<=vg*this.size&&t>=-1.15*this.size}eta(e){return(e.z-pg)/e.speed}enter(e){this.stage=e,this.stageTime=0,this.vx=0,this.vz=0}walk(e,t){const i=1-Math.exp(-e*18);this.vx+=(t.move.x*hc-this.vx)*i,this.vz+=(-t.move.y*hc*.7-this.vz)*i,this.x=Bl(this.x+this.vx*e+t.look.x*mg,-Zr,Zr),this.z=Bl(this.z+this.vz*e-t.look.y*mg*.8,HR,GR)}deal(e){if(this.annual==="due"&&this.time>=xg){this.annual="here",this.place(0,0,"annual");return}if(this.annual==="here"||this.annual==="due"&&this.time>=xg-jR||(this.dealIn-=e,this.dealIn>0))return;const t=Ji[this.quarter],i=i3(this.time),r=this.time>XR&&this.random()<qR,s=!r&&this.random()<t.shoveChance?2+Math.floor(this.random()*(t.shove-1)):1,o=Math.min(Zr*2,hc*i*.55),a=Math.max(-Zr,this.lastX-o),l=Math.min(Zr,this.lastX+o);let c=this.dealt===0?0:a+this.random()*(l-a);this.dealt===1&&(c=this.random()<.5?-1.4:1.4);const u=this.random()<.5?-1:1;for(let d=0;d<s;d+=1)this.place(Bl(c+(s>1?(d%2?1:-1)*u*.5*t.page:0),-Zr,Zr),d*.34,r?"report":"page");this.lastX=c,this.dealIn=i+(r?.3:0)+(s-1)*.12}place(e,t,i){const r=this.papers.find(o=>!o.live);if(!r)return;const s=i==="annual"?0:1;r.live=!0,r.item=this.quarter*pd+this.dealt%pd,r.report=i==="report",r.annual=i==="annual",r.scale=i==="annual"?1:Ji[this.quarter].page,r.pecks=i==="annual"?Wc:i==="report"?this.quarter>=3?3:2:1,r.fromX=e*.45,r.toX=e,r.x=r.fromX,r.z=kl+t,r.speed=i==="annual"?e3:r3(this.time)*(i==="report"?.86:1),r.turn=(this.random()-.5)*.5*s,r.spin=(this.random()-.5)*.35*s,r.knock=0,this.dealt+=1,this.events.dealt(r)}slide(e){for(const t of this.papers){if(!t.live)continue;t.knock>0?t.knock-=e:t.z-=t.speed*e;const i=Bl((kl-t.z)/(kl-is),0,1);if(t.x=t.fromX+(t.toX-t.fromX)*i,t.turn+=t.spin*e,!(t.z>pg)&&(t.live=!1,t.annual&&(this.annual="done",this.dealIn=.5),this.misses+=1,this.streak=0,this.multiplier=1,this.applause*=.35,this.wobble*=.5,this.events.read(t,this.misses),this.misses>=Us)){this.enter("bread"),this.applause=0,this.events.lured();return}}}peck(e,t){if(this.recover-=e,this.buffer-=e,(t.pressed("primary")||t.pressed("jump"))&&(this.buffer=_g),!(this.buffer>0||t.held("primary")||t.held("jump"))||this.recover>0)return;const r=this.papers.filter(l=>this.under(l));if(this.beakX=this.x,this.beakZ=this.z+this.beak,!r.length){if(this.buffer>0&&this.buffer-e>0&&this.soon())return;this.buffer=0,this.recover=WR,this.events.whiffed();return}this.buffer=0,this.recover=VR;const s={x:this.beakX,z:this.beakZ,points:0,finished:0,annual:null};for(const l of r){l.pecks-=1;const c=l.pecks<=0;let u=1;l.annual?u=c?n3:.5:l.report&&c&&(u=2),s.points+=$R*this.multiplier*u,l.annual&&(s.annual=l),c?(l.live=!1,s.finished+=1,this.pecked+=1,this.streak+=1,l.annual&&(this.annual="done",this.dealIn=.35)):(l.z=Math.min(kl,l.z+(l.annual?t3:YR*.5)),l.knock=l.annual?.04:.1),this.events.pecked(l,c)}r.length===1&&!r[0].annual&&(s.x=r[0].x,s.z=r[0].z),this.score+=s.points,this.bestStreak=Math.max(this.bestStreak,this.streak),this.applause=Math.min(1,this.applause+.045+.02*(1-this.applause)),this.wobble=Math.min(1,this.wobble+.035),this.events.struck(s);const o=s3(this.streak);o>this.multiplier&&(this.multiplier=o,this.events.raised(o));const a=o3(this.score);a>this.rank&&(this.rank=a,this.events.promoted(a))}soon(){const e=this.z+this.beak+vg*this.size;return this.papers.some(t=>t.live&&(t.annual||Math.abs(t.x-this.x)<=gg*this.size)&&t.z>e&&t.z<e+t.speed*_g)}}const g3="#17181c",v3=.75;class _3{constructor(e,t){this.kit=e,this.camera=t,this.shouts=[],this.banners=[],this.spot=new G,this.dirty=!1,this.ctx=ni(e.hud.canvas)}shout(e,t,i,r,s,o=1,a=.8,l="",c=0){const u=l?this.shouts.findIndex(d=>d.tag===l):-1;u>=0&&this.shouts.splice(u,1),this.shouts.length>7&&this.shouts.shift(),this.shouts.push({text:e,at:new G(t,i,r),age:0,life:a,size:o,colour:s,tilt:(Math.random()-.5)*.24,tag:l,lean:c})}carry(e,t,i){const r=this.shouts.find(s=>s.tag===e);r&&r.at.set(t,r.at.y,i)}banner(e,t,i=1.5,r=!1,s=1){r?this.banners.length=0:this.banners.length>1&&this.banners.pop(),this.banners.push({text:e,colour:t,life:i,age:0,size:s})}clear(){this.shouts.length=0,this.banners.length=0,this.dirty&&this.ctx.clearRect(0,0,this.kit.hud.canvas.width,this.kit.hud.canvas.height),this.dirty=!1}draw(e,t,i){const{ctx:r}=this,s=this.kit.hud.layout();r.clearRect(0,0,s.width,s.height),this.dirty=!0;const{free:o}=s,a=Math.max(20,Math.min(46,Math.min(o.right-o.left,(o.bottom-o.top)*1.3)*.075)),l=this.headline(e,a);i>0&&this.word(String(i),o.left+(o.right-o.left)*(s.shape==="upright"?.5:.84),l+a*1.5,a*2.4,"#ffe14a",0,1);for(let c=this.shouts.length-1;c>=0;c-=1){const u=this.shouts[c];if(u.age+=e,u.age>=u.life){this.shouts.splice(c,1);continue}const d=u.age/u.life,f=this.kit.reducedMotion?1:d<.14?.5+d/.14*.72:1.22-Math.min(1,(d-.14)/.12)*.22,p=this.project(u.at.x,u.at.y+(this.kit.reducedMotion?.3:d*.9),u.at.z,s.width,s.height);this.word(u.text,p.x,p.y,a*u.size*f,u.colour,u.tilt,d>.75?(1-d)*4:1,u.lean)}if(t&&this.project(t.x,t.y,t.z,s.width,s.height).y<o.bottom){const c=this.project(t.x,t.y,t.z+.8,s.width,s.height).y+a*1.1,u=c+a<o.bottom,d=this.project(t.x,t.y,t.z-(u?0:.8),s.width,s.height);this.word(t.text,d.x,u?c:d.y-a*(t.hot?1.3:.9),a*(t.hot?1.35:.95),t.hot?"#ffe14a":"#ffffff",0,1)}}headline(e,t){const{free:i}=this.kit.hud.layout(),r=this.banners[0];if(!r)return i.top;if(r.age+=e,r.age>=r.life||this.banners.length>1&&r.age>v3)return this.banners.shift(),i.top;const{ctx:s}=this,o=i.right-i.left-24,a=M=>(s.font=`900 100px ${Ii}`,s.measureText(M).width/100+.3);let l=[r.text];if(r.size>=1&&o/a(r.text)<t*1.9&&r.text.includes(" ")){const M=r.text.split(" ");let g=1/0;for(let h=1;h<M.length;h+=1){const v=[M.slice(0,h).join(" "),M.slice(h).join(" ")],S=Math.max(a(v[0]),a(v[1]));S<g&&(g=S,l=v)}}const c=Math.min(t*2.3*r.size,o/Math.max(...l.map(a)),(i.bottom-i.top)*.2),u=r.age,d=this.kit.reducedMotion,f=d?1:u<.12?1.7-u/.12*.75:.95+Math.min(1,(u-.12)/.1)*.05,p=r.life-u,m=d?0:Math.max(0,1-p/.16)*c;return l.forEach((M,g)=>this.word(M,(i.left+i.right)/2,i.top+c*(.8+g*1.08)-m,c*f,r.colour,d?0:g?.022:-.022,Math.min(1,u/.06,p/.16))),i.top+c*(.5+l.length*1.05)}project(e,t,i,r,s){return this.spot.set(e,t,i).project(this.camera),this.spot.set((this.spot.x*.5+.5)*r,(.5-this.spot.y*.5)*s,0),this.spot}word(e,t,i,r,s,o,a,l=0){const{ctx:c}=this,{free:u}=this.kit.hud.layout(),d=8;c.font=`900 ${Math.round(r)}px ${Ii}`;let f=c.measureText(e).width+r*.3;const p=u.right-u.left-d*2;let m=r;f>p&&(m=r*p/f,f=p,c.font=`900 ${Math.floor(m)}px ${Ii}`);const M=f/2*Math.cos(o)+m/2*Math.abs(Math.sin(o)),g=m*.62+f/2*Math.abs(Math.sin(o));if(g*2>u.bottom-u.top)return;const h=Math.max(u.left+d+M,Math.min(u.right-d-M,t+l*M)),v=Math.max(u.top+g,Math.min(u.bottom-g,i));c.save(),c.globalAlpha=Math.max(0,Math.min(1,a)),c.translate(h,v),c.rotate(o),c.textAlign="center",c.textBaseline="middle",c.lineJoin="round",c.lineWidth=m*.26,c.strokeStyle=g3,c.strokeText(e,0,0),c.fillStyle=s,c.fillText(e,0,0),c.restore()}}const x3=["IS THE CEO A BIRD?","CEO HAS NO HANDS","EGG FOUND IN CHAIR","FEATHERS IN PRINTER","WHO BOUGHT 9 TONS OF SEED?","CEO ATE MY LUNCH","COO IS NOT A SPEECH","WHO DID THIS TO MY CAR?","CEO IS GETTING BIGGER","CEO AFRAID OF A CAT","WHY TWO HATS?","STATUE BUDGET","THAT IS NOT A NOSE","IT IS ON THE TABLE","WHY ARE WE FLYING?","BIRD BIRD BIRD","IT IS A PIGEON","PLEASE READ THIS","LOOK UP, KAREN","PIGEON!!!"],y3=["BIRD REPORT","SEED SPENDING","HAT AUDIT","EGG FORECAST","BIRD REPORT 2"];function S3(n,e,t){const i=[],r=[];x3.forEach((g,h)=>i.push(t.printed(lg(n,g,h+1,!1)))),y3.forEach((g,h)=>r.push(t.printed(lg(n,g,h+1,!0))));const s=t.printed(UR(n)),o=t.smooth(16183778,.85),a=t.smooth(16764746,.7),l=new rt(1.12,.03,1.46),c=new rt(1.2,.26,1.56),u=new rt(4.5,1,3.1).translate(0,.5,.82),d=[];for(let g=0;g<ty;g+=1){const h=ge(e,l,[o,o,i[0],o,o,o]);h.visible=!1,d.push(h)}const f=new qa({color:16777215,transparent:!0,opacity:.5,depthWrite:!1}),p=new Bt(new uu(.62,.74,40).rotateX(-Math.PI/2),f);e.add(p);const m=[];let M=0;return{show(g){const h=d[g.slot],v=g.report?a:o,S=Math.floor(g.item/pd),y=g.annual?s:g.report?r[S]:i[g.item];h.geometry=g.annual?u:g.report?c:l,h.material=[v,v,y,v,v,v],h.scale.setScalar(g.scale)},lift(g,h){const v=ge(e,d[g.slot].geometry,d[g.slot].material);v.scale.setScalar(g.annual?.4:g.scale),m.push({mesh:v,from:new G(g.x,gt+.05,g.z),to:h,age:0,side:Math.sign(h.x)})},reset(){for(const g of m)e.remove(g.mesh);m.length=0;for(const g of d)g.visible=!1},update(g,h,v){M+=g;for(const y of h){const w=d[y.slot];if(w.visible=y.live,!y.live)continue;const A=y.knock>0?Math.sin(y.knock*60)*.12:0,_=y.annual?.01:(y.report?.14:.03)*y.scale+y.slot*.003;w.position.set(y.x+A,gt+_+Math.abs(A),y.z),y.annual&&w.scale.set(1,.12+.75*y.pecks/Wc,1),w.rotation.y=y.turn+A}for(let y=m.length-1;y>=0;y-=1){const w=m[y];if(w.age+=g,w.age>1.95){e.remove(w.mesh),m.splice(y,1);continue}const A=1-Math.pow(1-Math.min(1,w.age/.3),3);w.mesh.position.lerpVectors(w.from,w.to,A),w.mesh.rotation.set(A*1.15,0,A*-w.side*.35)}p.visible=v.visible,p.position.set(v.x,gt+.05,v.z);const S=n.reducedMotion?1:1+Math.sin(M*16)*.06;p.scale.setScalar(v.size*(v.hot?1.18*S:1)),f.color.setHex(v.hot?16769354:16777215),f.opacity=v.hot?1:.38}}}const M3=.24,zl=.33,Hl=2.2,E3=.8;function w3(n,e){const t=e.cloth(9412789),i=e.cloth(12174803),r=e.cloth(3950167),s=e.smooth(15754362,.55),o=e.smooth(16777215,.6),a=e.smooth(4868690,.4),l=e.smooth(16742938,.25),c=e.smooth(1052948,.15),u=e.smooth(14886458,.5),d=new Fi({map:FR(n),roughness:.35,metalness:.35}),f=new vt,p=new vt;f.add(p);const m=[];for(const ie of[-1,1]){const j=new vt;j.position.set(ie*.24,.5,0),ge(j,new zt(.05,.055,.5,8),s,0,-.25,0);for(const pe of[-.5,0,.5]){const Fe=ge(j,new Ur(.035,.22,3,6).rotateX(Math.PI/2),s,Math.sin(pe)*.13,-.47,.12);Fe.rotation.y=pe}p.add(j),m.push(j)}const M=new vt;M.position.set(0,.5,0),p.add(M);const g=ge(M,new Ct(.62,24,18),t,0,.42,-.08);g.scale.set(.95,.88,1.2),g.rotation.x=-.35,ge(M,new Ct(.5,22,16),i,0,.5,.3).scale.set(.98,1,.8);const v=ge(M,new rt(.5,.07,.8),r,0,.18,-.95);v.rotation.x=.2;const S=[];for(const ie of[-1,1]){const j=new vt;j.position.set(ie*.55,.66,.02),ge(j,new Ct(.5,16,12),i,ie*.03,-.18,-.2).scale.set(.2,.7,1.2);for(const Fe of[-.32,-.55]){const Ne=ge(j,new rt(.06,.5,.1),r,ie*.1,-.2,Fe);Ne.rotation.x=.35}M.add(j),S.push(j)}const y=new vt;y.position.set(0,.72,.26),M.add(y);const w=ge(y,new zt(.22,.4,.72,20),d,0,.26,.02);w.rotation.x=.08,ge(y,new zt(.32,.41,.17,20),o,0,.16,.03);for(const ie of[-1,1]){const j=ge(y,new ds(.14,.26,3),o,ie*.13,.08,.4);j.rotation.set(.15,0,Math.PI+ie*.45),j.scale.z=.3}const A=new vt;A.position.set(0,.1,.47),y.add(A);const _=ge(A,new zt(.12,.07,.17,4).rotateY(Math.PI/4),u,0,0,0);_.scale.z=.6;const x=new Cp;x.moveTo(-.07,0),x.lineTo(.07,0),x.lineTo(.18,-.62),x.lineTo(0,-.82),x.lineTo(-.18,-.62),x.closePath();const b=ge(A,new ka(x,{depth:.04,bevelEnabled:!1}),u,0,-.06,.02);b.rotation.x=-.12;const T=new vt;T.position.set(0,.72,.06),y.add(T),ge(T,new Ct(.33,22,18),e.cloth(7307416),0,.06,0);const P=ge(T,new ds(.1,.36,10).rotateX(Math.PI/2),a,0,-.01,.44);P.scale.y=.8,ge(T,new Ct(.09,12,10),o,0,.07,.31).scale.set(1.2,.7,.8);const I=[];for(const ie of[-1,1]){const j=new vt;j.position.set(ie*.22,.13,.2),j.rotation.y=ie*.62,ge(j,new Ct(.125,16,12),o).scale.z=.6,ge(j,new Ct(.1,16,12),l,0,0,.035).scale.z=.6,ge(j,new Ct(.05,12,10),c,0,0,.085).scale.z=.6,T.add(j),I.push(j)}const U=e.cloth(2761784),N=[u,e.smooth(16764735,.5),e.smooth(3054735,.5)],C=[],V=new vt;V.position.set(0,Hl,.32),p.add(V);for(let ie=0;ie<5;ie+=1){const j=new vt;j.position.set(0,ie?zl:0,0),ge(j,new zt(.36,.36,.045,24),U,0,.02,0),ge(j,new zt(.25,.22,zl-.02,24),U,0,zl/2+.02,0),ge(j,new zt(.238,.23,.09,24),N[ie%N.length],0,.1,0),xi(j),j.scale.setScalar(.001),(ie?C[ie-1]:V).add(j),C.push(j)}const F=new vt;ge(F,new rt(.74,.05,.06),c,0,.06,0);for(const ie of[-1,1])ge(F,new rt(.3,.17,.06),c,ie*.2,-.02,0),ge(F,new rt(.07,.05,.065),o,ie*.2-.07,.02,.005);xi(F),T.add(F);for(const ie of[M,y,A,T,...m,...S,...I])xi(ie);let B=1,D=0,W=0,K=2,de=0,Re=0,Y=0,he=0,q=0,ee=0,re=0,ve=0,We=0,Le=0,Xe=0,ze=0;const ae=new G,xe=C.map(()=>0);return{group:f,peck(){B=0,Re+=5,ee+=(Math.random()<.5?-1:1)*2.4,ze+=n.reducedMotion?2:7,n.reducedMotion||(We=3)},update(ie,j){W+=ie,B=Math.min(1,B+ie/M3);const pe=Math.hypot(j.vx,j.vz);D+=ie*pe*1.7;const Fe=Math.min(1,pe/2.5),Ne=B<.3?1-Math.pow(1-B/.3,2):1-Math.pow((B-.3)/.7,1.6);M.rotation.x=Ne*.82-j.pride*.1*(1-Ne),y.rotation.x=Ne*.62,T.rotation.x=Ne*.18,y.scale.y=1+Ne*.25,ze+=(-Xe*420-ze*15)*ie,Xe=Math.max(-.22,Math.min(.22,Xe+ze*ie)),p.scale.set(1+Xe*.7,1-Xe,1+Xe*.7);const Ze=Math.sin(W*2.4)*.012;M.scale.setScalar(1+Ze+j.pride*.07);const Qe=D-Math.floor(D),st=Qe<.7?Qe/.7:1-(Qe-.7)/.3;T.position.z=.06+(.12-st*.24)*Fe,T.rotation.y=Fe>.1?0:Math.round(Math.sin(W*.9)*1.4)*.22*(1-Ne),T.rotation.z=Fe>.1?0:Math.round(Math.sin(W*.53+1))*.14*(1-Ne),m.forEach((_e,tt)=>{const De=D*Math.PI*2+tt*Math.PI;_e.rotation.x=Math.sin(De)*.55*Fe,_e.position.y=.5+Math.max(0,Math.cos(De))*.08*Fe}),he+=(j.vx*.05-he)*Math.min(1,ie*12),p.rotation.z=Math.sin(D*Math.PI*2)*.1*Fe-he*.5,p.rotation.y=he*1.6,Re+=(-de*160-Re*9-(j.vx-Y)*3)*ie,de=Math.max(-1.1,Math.min(1.1,de+Re*ie)),Y=j.vx,A.rotation.z=de,A.rotation.x=-Ne*1.2;const H=j.smitten?.5+Math.sin(W*38)*.5:Ne*.45;S.forEach((_e,tt)=>{_e.rotation.z=(tt?1:-1)*H}),K-=ie,K<-.1&&(K=1.4+Math.random()*2.5);const St=j.smitten?1.55:1;for(const _e of I)_e.scale.set(St,K<0&&!j.smitten?.1:St,St);ee+=(-q*130-ee*5-(j.vx-re)*1.6)*ie,re=j.vx,q=Math.max(-.4,Math.min(.4,q+ee*ie)),T.updateWorldMatrix(!0,!1),p.worldToLocal(T.localToWorld(ae.set(0,.06,0))),ae.y+=.26;const Ye=n.reducedMotion?ae.y:Math.max(ae.y,Hl-.12);We-=24*ie,V.position.y=Math.min(Hl+E3,V.position.y+We*ie),V.position.y<=Ye&&(We<-1.5&&(Le=1),V.position.y=Ye,We=0);const ft=1-Math.exp(-ie*(n.reducedMotion?60:Ne>.1?2.5:24));V.position.x+=(ae.x-V.position.x)*ft,V.position.z+=(ae.z-V.position.z)*ft,Le=Math.max(0,Le-ie*7),V.scale.set(1+Le*.16,1-Le*.22,1+Le*.16),C.forEach((_e,tt)=>{xe[tt]=Math.max(0,Math.min(1,xe[tt]+(tt<j.hats?ie*3.2:-ie*8)));const De=xe[tt];_e.scale.setScalar(Math.max(.001,De+Math.sin(De*Math.PI)*.45)),_e.visible=De>0,_e.rotation.z=q*.45+Math.sin(W*3.1+tt*.9)*.022*tt,tt&&(_e.position.y=zl+Math.max(0,V.position.y-Hl)*.22)}),ve+=((j.shades&&!j.smitten?1:0)-ve)*Math.min(1,ie*6),F.visible=ve>.02,F.position.set(0,.15+(1-ve)*.9,.36),F.scale.setScalar(.3+ve*.85),f.scale.setScalar(j.size),f.position.set(j.x,j.y,j.z)}}}class T3 extends Mp{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new rt;e.deleteAttribute("uv");const t=new Fi({side:wn}),i=new Fi,r=new Bx(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new Bt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new Ep(e,i,6),a=new Kt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new Bt(e,Is(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new Bt(e,Is(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new Bt(e,Is(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const d=new Bt(e,Is(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const f=new Bt(e,Is(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const p=new Bt(e,Is(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Is(n){return new Ux({color:0,emissive:16777215,emissiveIntensity:n})}const Bn=-7.2,Eg={x:-.25,y:5.32},A3=3.15;function R3(n,e,t){e.background=new Ke(15326403),e.fog=new Sp(15326403,22,60);const i=new Ba(n.renderer);e.environment=i.fromScene(new T3,.04).texture,e.environmentIntensity=.2,i.dispose();const r=new Ox(16774366,7166538,1.15);e.add(r);const s=new Gc(16773330,2.6);s.position.set(-5,12,6),s.target.position.set(0,1,-2.5),s.castShadow=n.quality!=="low";const o=n.quality==="high"?2048:1024;s.shadow.mapSize.set(o,o),s.shadow.camera.left=-8,s.shadow.camera.right=8,s.shadow.camera.top=8,s.shadow.camera.bottom=-8,s.shadow.camera.far=30,s.shadow.normalBias=.03,e.add(s,s.target);const a=new Gc(16770767,.95);a.position.set(4,7,14),e.add(a);const l=ge(e,new pi(40,30).rotateX(-Math.PI/2),t.printed(LR(n),.95),0,0,2);l.castShadow=!1;const c=new Fi({color:15776092,roughness:.9,bumpMap:hd(n,11,12,5),bumpScale:.8});ge(e,new pi(40,14),c,0,7,Bn).castShadow=!1;const u=t.printed(ag(n,"#8a5630","#4a2a14",4,8,1),.55);ge(e,new rt(40,2.1,.12),u,0,1.05,Bn+.02),ge(e,new rt(40,.16,.24),t.smooth(5978144,.5),0,2.15,Bn+.06);const d=IR(n),f=new Fi({color:0,emissive:16777215,emissiveMap:d,emissiveIntensity:.95,roughness:1,transparent:!0,opacity:0,depthWrite:!1}),p=ge(new vt,new pi(40,12),f,0,8.2,Bn+.02);p.castShadow=!1,p.receiveShadow=!1;const m=dg-Ho,M=(dg+Ho)/2,g=t.printed(ag(n,"#a8623a","#5c2f18",9,1,3),.32);ge(e,new rt(Qo*2,.2,m),g,0,gt-.1,M);const h=t.smooth(5909784,.4);for(const D of[-1,1])ge(e,new rt(.12,.26,m+.1),h,D*Qo,gt-.11,M);ge(e,new rt(Qo*2+.12,.26,.12),h,0,gt-.11,Ho),ge(e,new rt(Qo*2-.55,.012,m-.5),t.cloth(3111516),0,gt+.004,M).castShadow=!1;for(const D of[-3.6,2])ge(e,new rt(2.4,gt-.2,.9),h,0,(gt-.2)/2,D);const S=[[-2.08,-2.6,16777215],[2.08,-.5,15906354],[-2.08,-.4,14886458],[2.08,-2.7,6013129]].map(([D,W,K],de)=>{const Re=new vt;return Re.position.set(D,gt,W),ge(Re,new zt(.15,.12,.3,16),t.smooth(K,.35),0,.15,0),ge(Re,new zt(.125,.125,.02,14),t.smooth(3809040,.2),0,.3,0),ge(Re,new fu(.09,.026,6,14),t.smooth(K,.35),Math.sign(D)*.19,.15,0),xi(Re),e.add(Re),{mug:Re,up:0,speed:0,tip:de%2?1:-1}}),y=t.smooth(7221048,.45);ge(e,new rt(1.7,2.7,.3),y,0,1.75,Ho-.75);for(const D of[-1,1])ge(e,new Ct(.13,12,10),t.metal(14858586),D*.75,3.15,Ho-.75);const w=t.smooth(16774882,.6),A=NR(n);ge(e,new pi(3.3,3.1),new qa({map:A}),-4.75,4.3,Bn+.05).castShadow=!1;for(const D of[2.7,5.9])ge(e,new rt(3.7,.2,.25),w,-4.75,D,Bn+.1);for(const D of[-6.45,-4.75,-3.05])ge(e,new rt(.16,3.3,.22),w,D,4.3,Bn+.1);const _=new vt;_.position.set(5.9,5.45,Bn+.12),ge(_,new rt(1.75,2.15,.14),t.metal(14198334),0,-1.05,0),ge(_,new pi(1.5,1.88),t.printed(OR(n)),0,-1.05,.09).castShadow=!1,e.add(_),ge(e,new rt(4.4,.62,.12),t.printed(Qx(n,"PIGEON CEO","#1f3b63","#ffe9b8",640,90)),.35,5.76,Bn+.08);const x=t.smooth(4098634,.6);ge(e,new zt(.45,.34,.8,16),t.smooth(13787194,.7),7.9,.4,Bn+1.1);for(let D=0;D<9;D+=1)ge(e,new ds(.16,2.1,5),x,7.9+Math.cos(D*2.4)*.35,1.7,Bn+1.1+Math.sin(D*2.4)*.35).rotation.set(Math.sin(D*2.4)*.5,0,-Math.cos(D*2.4)*.5);xi(e),e.add(p);const b=new Ke(16774366),T=new Ke(16734780),P=[15776092,16098894,16224863,15760006,9068496].map(D=>new Ke(D)),I=new Ke(16773330),U=new Ke(12166399);let N=0,C=0,V=0,F=0,B=0;return{alarm(){N=n.reducedMotion?.35:1},thump(D){const W=n.reducedMotion?D*.25:D;for(const K of S)K.speed=(1.5+Math.random()*1.6)*W*Math.max(.2,1-K.up*1.1),K.tip*=-1;B+=(F>0?1:-1)*W*1.5},update(D,W){V+=D;for(const Y of S)Y.speed-=17*D,Y.up+=Y.speed*D,Y.up<=0&&(Y.up=0,Y.speed=Y.speed<-1.2?Y.speed*-.4:0),Y.mug.position.y=gt+Y.up,Y.mug.rotation.z=Y.up*1.3*Y.tip;B+=(-F*40-B*1.4)*D,F=Math.max(-.7,Math.min(.7,F+B*D)),_.rotation.z=F;const K=n.quality!=="low";s.castShadow!==K&&(s.castShadow=K),N=Math.max(0,N-D*1.6),r.color.lerpColors(b,T,N);const de=Math.max(0,Math.min(1,(W-2)/2));C+=(de-C)*Math.min(1,D*.9);const Re=Math.min(3,Math.floor(W));c.color.lerpColors(P[Re],P[Re+1],Math.min(1,W-Re)),f.opacity=Math.max(0,Math.min(1,(C-.58)/.3)),p.visible=f.opacity>.01,n.reducedMotion||(d.offset.x+=D*.012*C),U.setHSL(.74+(n.reducedMotion?0:Math.sin(V*.9)*.13),.85,.8),A.offset.y=C*(Vc-1)/Vc,r.color.lerp(U,C*.45*(1-N)),s.color.copy(I).lerp(U,C*.55).lerp(T,N*.6)}}}const wg=["DENIED!","SHREDDED!","NEXT ITEM!","NO COMMENT!","OVERRULED!","COO!","FILED!","REJECTED!"],Tg=['"Not one word. Genius."','"Such vision."','"Finally, a leader."','"Bold. Very bold."','"The silence says it all."','"Give this CEO a raise."'],Ag=["","","DOUBLE PECK!","TRIPLE PECK!","MEGA PECK!","ILLEGAL PECK!"],Rg=['"Hang on. This says the CEO is a bird."','"Is that... a beak? Get security."','"Pigeon! Throw the bread!"'],Cg=["TOK!","THAT IS A TABLE!","JUST WOOD!","MISSED!"],bg=[16777215,16183778,16777215,13489892],C3=[5221978,7128694,3903305,15332824],b3=[16764746,16777215,16769658,12857887],Mf=.95;function P3(n){const e=new Mp,t=new Hn(42,16/9,.1,80);n.renderer.toneMappingExposure=1.04;const i=kR(n),r=R3(n,e,i),s=zR(n,e,i,Eg.x,Eg.y,Bn+.2),o=d3(n,e,i,A3,Bn),a=h3(e,i),l=S3(n,e,i),c=w3(n,i);e.add(c.group);const u=new l3(n,460);e.add(u.mesh);const d=new p3(n,e),f=new _3(n,t),p=bR(n);let m=0,M=0,g=0,h=!1,v=0,S=3,y=0,w=0,A=0,_=0,x=-1,b=0,T=0;const P={x:0,z:is,vx:0,vz:0},I=(q,ee)=>{n.hud.say(q,ee),p.mumble(q)};let U=1;const N=(q,ee,re,ve)=>{U=C.x>0?-1:1,f.shout(q,C.x+U*Mf*C.size,gt+.75*C.size,C.z+.4,ee,re,ve,"peck",U)},C=new m3({dealt(q){l.show(q),q.annual&&(p.looms(),f.banner("PECK IT TO BITS!","#ff6a55",1.8,!0),I('"At last. The annual report."',2.6))},pecked(q,ee){const re=q.annual||q.report?b3:bg;q.annual?u.burst(C.beakX,gt+.5,C.beakZ,ee?120:14,ee?9:6,re):ee?u.burst(q.x,gt,q.z,q.report?30:16,(q.report?5.5:4.2)*(.8+C.size*.2),re):u.burst(q.x,gt,q.z,6,3,re)},struck(q){const{finished:ee,points:re,annual:ve}=q,{quarter:We,size:Le}=C,Xe=n.reducedMotion;if(c.peck(),d.hit(q.x,q.z,Le*(ee>1||ve?1.5:1),ee?16771496:16760906,7+We*2+ee*2),s.knock(C.wobble,We),p.boing(C.wobble),r.thump(.7+We*.16+(ee>1||ve?.4:0)),Xe||(m=Math.max(m,.06+We*.02+(ee>1||ve?.1:0)),A=Math.min(1,A+.25+We*.1+(ee>1?.3:0))),ve){ee?(p.burst(),p.coo(!0,Le),Xe||(m=.4),f.banner("REPORT DESTROYED!","#ffffff",1.4,!0),I('"I was not going to read it anyway."',2.4)):(p.peck(Wc-ve.pecks,!0),U=C.x>0?-1:1,f.shout(String(ve.pecks),C.x+U*Mf*C.size,gt+1.6,C.z+1,"#ffffff",1.3+(1-ve.pecks/Wc)*.9,.3,"peck",U));return}if(!ee){p.thud(),N("AGAIN!","#ffe14a",.95,.45);return}if(p.peck(C.streak,re>=C.multiplier*200),ee>1)p.combo(ee),N(Ag[Math.min(Ag.length-1,ee)],"#8ff0c8",1.2+ee*.12,.8);else{const ze=C.pecked%6===0;N(ze?"COO!!":C.pecked%2?wg[Math.floor(Math.random()*wg.length)]:`+${re}`,ze?"#8ff0c8":"#ffffff",(ze?1.25:.95)+We*.08,.6)}if(We>=3)for(const ze of[-3.3,3.3])u.burst(ze,gt+1.6,-4+Math.random()*5,5,6,C3);C.pecked%6===0&&p.coo(!1,Le),C.time>g&&C.pecked>3&&(g=C.time+7,I(Tg[Math.floor(Math.random()*Tg.length)],2.4))},quarter(q){f.banner(Ji[q].caption,"#ffe14a",1.7,!0),I(Ji[q].remark,2.8),r.thump(1.4),g=C.time+5,p.quarter(q),p.coo(!0,Ji[q].size),u.burst(C.x,gt+1.5,C.z,40,7),d.hit(C.x,C.z,2.6,16769354,22),n.reducedMotion||(m=.3,A=1)},promoted(q){p.promote(),f.banner(`${Yi[q].name.toUpperCase()}!`,"#8ff0c8",1.3,!1,.8)},whiffed(){c.peck(),p.whiff(),r.thump(.45),N(Cg[Math.floor(Math.random()*Cg.length)],"#c9d3e0",.8,.45),d.hit(C.beakX,C.beakZ,.55*C.size,9214120,0)},read(q,ee){const re=a.read(q.toX);l.lift(q,re),p.gasp(),p.door(),r.alarm(),r.thump(.9),o.alert(ee),n.reducedMotion||(m=.22),ee>=Us?(f.clear(),f.banner("IT IS A PIGEON!","#ff6a55",1.2,!0)):f.shout(ee===1?"THEY READ IT!":"LAST CHANCE!",re.x*.8,re.y+1.1,re.z,"#ff6a55",1.25,1.5),I(Rg[Math.min(Rg.length,ee)-1],2.6),g=C.time+4},raised(q){p.raise(q),f.banner(`APPLAUSE x${q}`,"#ffffff",.95,!1,.62)},lured(){o.throwBread(C.size,C.quarter+1),p.whoosh(),h=!1},adjourned(){p.gavel(),p.fanfare(),p.coo(!0,C.size),s.drop();for(const q of C.papers)q.live&&(q.live=!1,u.burst(q.x,gt,q.z,10,4,bg));for(const q of[-1.8,0,1.8])u.burst(q,gt+.6,-3,55,8);f.banner("MEETING ADJOURNED!","#ffe14a",1.8,!0)},finished(q){f.clear();const ee=Yi[C.rank].name,re=C.rank+1<Yi.length?Yi[C.rank+1]:null;n.end({won:q,title:q?ee:`Former ${ee}`,reason:q?Yi[C.rank].verdict:"Three papers got read. Security threw bread, and you are only a pigeon.",results:[{label:"Papers pecked",value:String(C.pecked)},{label:"Best streak",value:String(C.bestStreak)},{label:"Papers read",value:`${C.misses} of ${Us}`},{label:"Time in charge",value:`${Math.floor(C.time)} s`},...re?[{label:`To ${re.name}`,value:`+${re.from-C.score}`}]:[]]})}}),V=q=>{const{hud:ee}=n,re=Math.ceil(Ar-C.time);ee.counter("score","Score",String(C.score)),ee.counter("time","Time",`${re}`),ee.counter("applause","Applause",`x${C.multiplier}`),ee.meter("disguise","Disguise",1-C.misses/Us);const ve=q==="touch"?"Slide to move. Tap Peck.":q==="gamepad"?"Move: left stick. Peck: A.":"Move: mouse or A D. Peck: click or Space.";ee.objective(C.time<6?ve:"Let no human read a paper");const We=C.rank+1<Yi.length?Yi[C.rank+1]:null;x!==C.rank&&(x=C.rank,ee.meter("rank","",null));const Le=Yi[C.rank].from;ee.meter("rank",We?`Next: ${We.name}`:"Supreme Coo",We?(C.score-Le)/(We.from-Le):1),re<=5&&re!==M&&C.stage==="meeting"&&p.tick(),M=re},F=(q,ee)=>{w+=q;const{stage:re}=C,ve=re==="bread"||re==="over"&&C.misses>=Us;_+=((re==="waiting"?0:C.quarter)-_)*Math.min(1,q*3);const We=re==="bow"||re==="over"&&!ve;let{x:Le,z:Xe}=C;const ze=o.landed();if(ve&&ze){h||(h=!0,p.bread(),u.burst(ze.x,gt,ze.z,14+C.quarter*12,3.5+C.quarter,[16769960,11035690]),f.banner("BREAD!!","#ffd98a",1.4,!0));const pe=Xc[0]-C.x,Fe=Xc[1]-dd*C.size-.15-C.z,Ne=Math.hypot(pe,Fe);if(Ne>.05){const Ze=Math.min(Ne,q*9)/Ne;C.x+=pe*Ze,C.z+=Fe*Ze,Le=C.x,Xe=C.z}else v-=q,v<=0&&(v=.24,c.peck(),u.burst(ze.x,gt,ze.z,3,2.2,[16769960]))}if(We){const pe=Math.min(1,q*4);C.x-=C.x*pe,C.z+=(is-C.z)*pe,Le=C.x,Xe=C.z}if(q>0){const pe=1-Math.exp(-q*20);P.vx+=(Math.max(-12,Math.min(12,(Le-P.x)/q))-P.vx)*pe,P.vz+=(Math.max(-12,Math.min(12,(Xe-P.z)/q))-P.vz)*pe,P.x=Le,P.z=Xe,ee&&(T+=Math.min(9,Math.hypot(P.vx,P.vz))*q*1.7),T>=.5&&(T=0,p.step())}const{vx:ae,vz:xe}=P;if(ee){f.carry("peck",Le+U*Mf*C.size,Xe+.4),b-=q;const pe=We?1:C.applause;if(b<=0&&pe>.2&&!ve){b=1.15-pe*.8;const Fe=a.clapper(Math.abs(C.x)>.5?-Math.sign(C.x):0);f.shout(We?"BRAVO!":C.quarter>=3&&Math.random()<.3?"WOOO!":"CLAP!",Fe.x,Fe.y,Fe.z,"#ffe9b8",.62+pe*.2,.42,Fe.x<0?"clap left":"clap right")}}y=We?Math.abs(Math.sin(w*7))*.35:0,c.update(q,{x:Le,y:gt+y,z:Xe,vx:ae,vz:xe,pride:We?1:C.applause,smitten:ve,size:C.size,hats:Ji[C.quarter].hats,shades:C.quarter>=3}),a.update(q,{applause:re==="waiting"?.12:We?1:C.applause,mania:_,lookX:Le,lookZ:Xe+.3,standing:We,shocked:ve}),s.update(q,re==="waiting"?.12:C.wobble,C.quarter),o.update(q),r.update(q,_),u.update(q),d.update(q);const ie=C.hot();l.update(q,C.papers,{x:C.x,z:C.z+C.beak,size:C.size,hot:ie,visible:ee&&re==="meeting"}),We&&Math.random()<q*5&&u.burst((Math.random()-.5)*5,gt+3.6,-4+Math.random()*3,7,2.5),p.update({progress:re==="waiting"?0:C.time/Ar,quarter:re==="waiting"?0:C.quarter,applause:ve?0:We?ee?1:.45:re==="waiting"?.05:C.applause*.85+.05,music:ve&&ee?"off":ee&&re==="meeting"?"full":"soft"}),m=Math.max(0,m-q*.7),A=Math.max(0,A-q*5);const j=C.size-1;t.fov=K+j*9-A*1.3,t.updateProjectionMatrix(),t.position.copy(B),t.position.y+=j*1.4,m>0&&(t.position.x+=Math.sin(w*71)*m*.5,t.position.y+=Math.sin(w*57)*m*.4),W.copy(D),W.y+=j*.9,t.lookAt(W),de+=((ee?0:1)-de)*(n.reducedMotion?1:1-Math.exp(-q*7)),t.rotateY(Re*de),t.rotateX(Y*de),!n.reducedMotion&&_>2&&t.rotateZ(Math.sin(w*1.7)*.028*(_-2)*(1-de))},B=new G,D=new G,W=new G;let K=42,de=1,Re=0,Y=0;const he=(q,ee)=>{const re=q/Math.max(1,ee),ve=Math.min(1,Math.max(0,(1.5-re)/1.04));K=42+ve*20,B.set(0,6.2+ve*2.3,6+ve*.9),D.set(0,2.45+ve*.25,-3.6),Y=-.42*ve,Re=(1-ve)*(ee<=500?.36:.2)};return he(16,9),{scene:e,camera:t,start(){C.start(),l.reset(),a.reset(),o.reset(),s.reset(),f.clear(),f.banner(Ji[0].caption,"#ffe14a",1.6,!0),x=-1,A=0,m=0,M=0,g=5,h=!1,v=0,b=0,T=0,P.x=0,P.z=is,p.gavel(),p.coo(!1,1)},update(q,ee){if(C.update(q,ee),C.stage==="over")return;V(ee.device),F(q,!0);const re=C.stage==="meeting"&&C.pecked<3?C.next():null,ve=ee.device==="touch"?"TAP PECK!":ee.device==="gamepad"?"PRESS A!":"CLICK!",We=re!==null&&C.under(re),Le=Math.ceil(Ar-C.time);f.draw(q,re?{text:We?ve:"PECK ME",x:re.x,y:gt,z:re.z,hot:We}:null,C.stage==="meeting"&&Le<=5?Le:0)},idle(q){S-=q,S<=0&&(S=5+Math.random()*5,C.stage==="waiting"&&(c.peck(),p.coo(!0,1))),F(q,!1)},snapshot(){const q=C.stage==="meeting"?C.next():null;return{score:C.score,progress:C.time/Ar,health:Math.max(0,1-C.misses/Us),stats:{streak:C.streak,multiplier:C.multiplier,applause:Math.round(C.applause*100)/100,wobble:Math.round(C.wobble*100)/100,pecked:C.pecked,missed:C.misses,speed:hc,pigeonX:Math.round(C.x*100)/100,pigeonZ:Math.round(C.z*100)/100,nextPaperX:q?Math.round(q.toX*100)/100:0,canPeck:C.hot()?1:0,quarter:C.quarter+1,size:Math.round(C.size*100)/100,rank:C.rank+1}}},resize:he}}const L3={title:"Pigeon CEO",tagline:"You are a pigeon. Nobody has noticed.",briefing:"Peck the agenda papers before a human reads one. Miss three and security throws bread. Last 40 seconds and get ranked, Intern to Supreme Coo.",theme:{accent:"#ffcf3f",ink:"#fff8e6",surface:"#1f3b63"},actions:{primary:"Peck"},setup:P3},N3=["primary","secondary","jump","dash","use"],Pg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Lg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Gl={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},I3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Ef=56,D3=.16;class U3{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Ef);this.stickVector={x:s/a*(l/Ef),y:-o/a*(l/Ef)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)Gl[m]&&a.add(Gl[m]);for(const m of this.tapped)Gl[m]&&a.add(Gl[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const m of l){if(!m||!m.connected)continue;const M=w=>Math.abs(m.axes[w]??0)>D3?m.axes[w]:0,g=M(0),h=M(1),v=M(2),S=M(3);let y=g!==0||h!==0||v!==0||S!==0;i+=g,r-=h,s+=v*2.6*e,o-=S*1.8*e;for(const[w,A]of Object.entries(I3))(f=m.buttons[Number(w)])!=null&&f.pressed&&(a.add(A),y=!0);(p=m.buttons[9])!=null&&p.pressed&&(c=!0),y&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:o*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const O3=[],wf={items:O3},Ng=wf==null?void 0:wf.items,Pp=(Array.isArray(Ng)?Ng:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),F3=new Set(Pp.map(n=>n.id)),Ig=Pp.some(n=>n.kind==="coin"),Vl={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},k3={low:1,medium:1.5,high:2},B3={low:1e6,medium:16e5,high:16e5},md=new Set,yn=n=>(n&&md.size<4e3&&md.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...md],writable:!1,configurable:!1});function Ie(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function z3(n,e){var Ee;await by();let t={...Vl},i={},r=0;try{const k=JSON.parse(un.loadSaved()||"{}");if(k&&typeof k=="object"){const Q=k.settings||{};t={volume:typeof Q.volume=="number"?Math.min(1,Math.max(0,Q.volume)):Vl.volume,sensitivity:typeof Q.sensitivity=="number"?Math.min(3,Math.max(.2,Q.sensitivity)):Vl.sensitivity,invertY:Q.invertY===!0,quality:["low","medium","high"].includes(Q.quality)?Q.quality:Vl.quality,reducedMotion:typeof Q.reducedMotion=="boolean"?Q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},k.store&&typeof k.store=="object"&&(i=k.store),typeof k.best=="number"&&Number.isFinite(k.best)&&(r=Math.max(0,Math.floor(k.best)))}}catch{}const s=()=>un.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Ie("canvas",{id:"toki-view",tabindex:0}),u=Ie("canvas",{id:"toki-hud-canvas"}),d=Ie("div",{class:"toki-objective"}),f=Ie("div",{class:"toki-meters"}),p=Ie("div",{class:"toki-counters"}),m=Ie("div",{class:"toki-say",role:"status"}),M=Ie("div",{class:"toki-crosshair",hidden:!0}),g=Ie("div",{class:"toki-say-room"},[m]),h=Ie("div",{id:"toki-hud"},[d,f,p,g,M]),v=Ie("div",{class:"toki-safe"}),S=Ie("div",{class:"toki-stick",hidden:!0},[Ie("div",{class:"toki-knob"})]),y=Ie("div",{class:"toki-touch-buttons",hidden:!0}),w=Ie("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Qe()}),A=Ie("div",{id:"toki-screen",hidden:!0}),_=Ie("div",{id:"toki-shell"},[c,u,h,S,y,w,A,v]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const x=new RR({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});x.shadowMap.enabled=t.quality!=="low",x.shadowMap.type=Z_,x.toneMapping=fp,x.info.autoReset=!1;let b=1,T=0,P=!1;const I=()=>{const k=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Q=Math.sqrt(B3[t.quality]/k),ue=Math.min(window.devicePixelRatio||1,k3[t.quality],Q)*b;Math.abs(ue-x.getPixelRatio())>.01&&x.setPixelRatio(ue)};I();const U=new AudioContext,N=U.createGain(),C=U.createAnalyser();C.fftSize=512,N.gain.value=t.volume,N.connect(C),C.connect(U.destination);const V=new Float32Array(C.fftSize);let F=0;const B=new Map,D=new Map;let W=0,K=null,de=!1;const Re=[],Y=()=>{const k=_.getBoundingClientRect(),Q=e.clientWidth||1,ue=e.clientHeight||1,X=$n=>{const ri=$n.getBoundingClientRect();return ri.width<1||ri.height<1?null:Object.freeze({left:Math.floor(ri.left-k.left),top:Math.floor(ri.top-k.top),right:Math.ceil(ri.right-k.left),bottom:Math.ceil(ri.bottom-k.top)})},me=window.getComputedStyle(v),Be=$n=>Math.max(0,Math.round(parseFloat($n)||0)),Me=Object.freeze({top:Be(me.paddingTop),right:Be(me.paddingRight),bottom:Be(me.paddingBottom),left:Be(me.paddingLeft)}),nt=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),wt=X(d),Pt=X(f),Gt=X(p),_n=X(g),Un=X(y),zi=X(w);let Si=Me.left,Vt=Me.top,On=Q-Me.right,ii=ue-Me.bottom;for(const $n of[wt,zi,Gt,Pt,_n])$n&&($n.top+$n.bottom<ue?Vt=Math.max(Vt,$n.bottom):ii=Math.min(ii,$n.top));return Un&&Un.top<ii&&Un.bottom>Vt&&((Un.left-Si)*(ii-Vt)>=(On-Si)*(Un.top-Vt)?On=Math.min(On,Un.left):ii=Un.top),On=Math.max(Si,On),ii=Math.max(Vt,ii),Object.freeze({width:Q,height:ue,shape:nt==="upright"||nt==="short"?nt:"wide",touch:!w.hidden,inset:Me,objective:wt,meters:Pt,counters:Gt,say:_n,actions:Un,pause:zi,free:Object.freeze({left:Si,top:Vt,right:On,bottom:ii})})},he={layout(){return K??(K=Y())},onLayout(k){typeof k=="function"&&Re.length<8&&Re.push(k)},objective(k){d.textContent!==k&&(K=null),d.textContent=yn(k),d.hidden=!k},meter(k,Q,ue){let X=B.get(k);if(ue===null){X==null||X.row.remove(),B.delete(k),K=null;return}if(!X){K=null;const me=Ie("div",{class:"toki-meter-fill"}),Be=Ie("div",{class:"toki-meter"},[Ie("span",{text:yn(Q)}),Ie("div",{class:"toki-meter-track"},[me])]);f.append(Be),X={row:Be,fill:me},B.set(k,X)}X.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ue))*100)}%`},counter(k,Q,ue){let X=D.get(k);if(ue===null){X==null||X.row.remove(),D.delete(k),K=null;return}if(!X){K=null;const me=Ie("strong"),Be=Ie("div",{class:"toki-counter"},[Ie("span",{text:yn(Q)}),me]);p.append(Be),X={row:Be,value:me},D.set(k,X)}X.value.textContent!==ue&&((X.value.textContent||"").length!==ue.length&&(K=null),X.value.textContent=yn(ue))},say(k,Q=4){m.textContent=yn(k),m.hidden=!k,K=null,window.clearTimeout(W),k&&(W=window.setTimeout(()=>{m.hidden=!0,K=null},Q*1e3))},crosshair(k){M.hidden=!k},canvas:u},q=()=>{var k;he.objective("");for(const Q of[...B.keys()])he.meter(Q,"",null);for(const Q of[...D.keys()])he.counter(Q,"",null);he.say(""),he.crosshair(!1),(k=u.getContext("2d"))==null||k.clearRect(0,0,u.width,u.height)};let ee=a?"preview":"title",re=!1,ve={title:"",reason:"",results:[],newBest:!1};const We=(k,Q)=>typeof k=="string"||typeof k=="number"?String(k).replace(/\s+/g," ").trim().slice(0,Q):"",Le={renderer:x,audio:{ctx:U,out:N},hud:he,owns:k=>F3.has(k)&&un.owns(k),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(k,Q){const ue=document.createElement("canvas");return ue.width=Math.max(1,Math.min(4096,Math.floor(k))),ue.height=Math.max(1,Math.min(4096,Math.floor(Q))),ue},end(k){if(ee!=="playing")return;ee="ended",re=!!(k!=null&&k.won),ze.releaseAll(),ie();const Q=Math.max(0,Math.floor(j.snapshot().score||0)),ue=(Array.isArray(k==null?void 0:k.results)?k.results:[]).slice(0,6).map(me=>({label:We(me==null?void 0:me.label,24),value:We(me==null?void 0:me.value,24)})).filter(me=>me.label&&me.value),X=Q>r;X&&(r=Q,s()),ve={title:We(k==null?void 0:k.title,40),reason:We(k==null?void 0:k.reason,160),results:ue,newBest:X},un.gameOver(Q,re),fe("ended")},store:{get:k=>i[k],set(k,Q){k.length>32||Object.keys(i).length>=16&&!(k in i)||(i[k]=typeof Q=="string"?Q.slice(0,120):Q,s())}}};if(a){const k=(o.get("preview")||"").split(",").filter(Boolean);un.setOwnedForPreview(k),h.hidden=!0;const Q=new Mp;Q.background=new Ke(1645345),Q.add(new Ox(14673663,2105898,1.1));const ue=new Gc(16777215,2.4);ue.position.set(3,5,4),ue.castShadow=!0,Q.add(ue);const X=new Gc(10467327,1.2);X.position.set(-4,2,-3),Q.add(X);const me=new Bt(new Tp(1.6,48),new Fi({color:2369070,roughness:.9}));me.rotation.x=-Math.PI/2,me.receiveShadow=!0,Q.add(me);const Be=n.preview?n.preview(Le,k):new vt,Me=new Gr().setFromObject(Be),nt=Me.getSize(new G),wt=Me.getCenter(new G),Pt=1.5/Math.max(nt.x,nt.y,nt.z,.001),Gt=new vt;Be.position.sub(wt),Gt.add(Be),Gt.scale.setScalar(Pt),Gt.position.y=nt.y*Pt/2+.02,Q.add(Gt);const _n=new Hn(38,1,.1,50);_n.position.set(2.1,1.5,2.6),_n.lookAt(0,.7,0);const Un=()=>{const Vt=e.clientWidth||1,On=e.clientHeight||1;x.setSize(Vt,On,!1),_n.aspect=Vt/On,_n.updateProjectionMatrix()};new ResizeObserver(Un).observe(e),Un();let zi=0;const Si=Vt=>{l||(Gt.rotation.y=Vt*6e-4),x.info.reset(),x.render(Q,_n),zi+=1,un.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:zi,runSeconds:0,fps:0,triangles:x.info.render.triangles,drawCalls:x.info.render.calls,shadows:!0,look:ql,audioPeak:0,camera:[_n.position.x,_n.position.y,_n.position.z],yaw:0,pitch:0,device:"keyboard"}),zi===3&&un.ready(),window.requestAnimationFrame(Si)};window.requestAnimationFrame(Si);return}const Xe=N3.filter(k=>typeof n.actions[k]=="string"),ze=new U3({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ee==="playing"?Qe():ee==="paused"&&Ye==="pause"&&st()},onTouch:()=>{ft=!0,_e()},onStick:k=>{S.hidden=!k,k&&(S.style.left=`${k.x}px`,S.style.top=`${k.y}px`,S.firstElementChild.style.transform=`translate(${k.dx}px, ${k.dy}px)`)}});for(const k of Xe){const Q=Ie("button",{type:"button",class:`toki-touch toki-touch-${k}`,text:yn(n.actions[k])}),ue=X=>me=>{me.preventDefault(),ze.setTouchAction(k,X)};Q.addEventListener("pointerdown",ue(!0));for(const X of["pointerup","pointercancel","pointerleave"])Q.addEventListener(X,ue(!1));y.append(Q)}let ae=!1;const xe=()=>{var k;if(ze.device==="keyboard")try{const Q=c.requestPointerLock();(k=Q==null?void 0:Q.catch)==null||k.call(Q,()=>{})}catch{}},ie=()=>{document.pointerLockElement&&document.exitPointerLock(),ae=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?ae=!0:ae&&ee==="playing"&&(ae=!1,Qe())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ee==="playing"&&Qe()}),c.addEventListener("pointerdown",k=>{window.focus(),ee==="playing"&&k.pointerType==="mouse"&&xe()});const j=n.setup(Le),pe={};for(const k of n.options||[])pe[k.id]=((Ee=k.choices[0])==null?void 0:Ee.id)??"";let Fe=0,Ne=0;const Ze=()=>{q(),ze.releaseAll(),j.start({...pe}),Fe=0,Ne=0,F=0,ee="playing",fe(null),U.resume(),un.gameplayStart(),xe(),P=!1,T=0},Qe=()=>{ee==="playing"&&(ee="paused",ze.releaseAll(),ie(),U.suspend(),fe("pause"))},st=()=>{ee==="paused"&&(ee="playing",fe(null),U.resume(),xe())},H=()=>{q(),ee="title",U.resume(),fe("title")};un.onPause(()=>Qe()),un.onContinue(()=>{ee!=="ended"||re||!Ig||!j.resume||(ze.releaseAll(),j.resume(),ee="playing",fe(null),U.resume())}),window.addEventListener("keydown",k=>{k.code!=="Enter"||k.repeat||Ye!=="title"&&Ye!=="ended"&&Ye!=="pause"||(k.preventDefault(),Ye==="pause"?st():Ze())});const St=k=>{var Q;k&&(window.parent===window||(Q=navigator.userActivation)!=null&&Q.hasBeenActive)&&k.focus({preventScroll:!0})};let Ye=null,ft=!1;function _e(){const k=ft&&Ye===null;y.hidden===k&&(K=null,de=!0),y.hidden=!k,w.hidden=!k}let tt="title";const De=(k,Q,ue,X=!1)=>Ie("button",{id:k,type:"button",class:X?"toki-button toki-primary":"toki-button",text:Q,onclick:ue}),$e=(k,Q,ue,X)=>Ie("div",{class:"toki-field"},[Ie("span",{class:"toki-label",text:k}),Ie("div",{class:"toki-segmented",role:"group","aria-label":k},Q.map(me=>Ie("button",{type:"button",class:"toki-segment","aria-pressed":String(ue()===me.id),text:me.label,onclick:()=>{X(me.id),fe(Ye)}})))]),L=(k,Q,ue,X,me,Be)=>{const Me=Ie("input",{type:"range",min:Q,max:ue,step:X,value:me,"aria-label":k,oninput:()=>{Be(Number(Me.value)),s()}});return Ie("label",{class:"toki-field"},[Ie("span",{class:"toki-label",text:k}),Me])},E=(k,Q,ue)=>{const X=Ie("input",{type:"checkbox","aria-label":k,oninput:()=>{ue(X.checked),s()}});return X.checked=Q,Ie("label",{class:"toki-field toki-toggle"},[Ie("span",{class:"toki-label",text:k}),X])},$=()=>Pp.length>0&&un.hasStore()?De("toki-store","Store",()=>un.openStore()):null;function fe(k){if(Ye=k,_e(),A.hidden=k===null,A.dataset.screen=k??"",h.hidden=ee!=="playing"&&ee!=="paused",K=null,k===null){A.replaceChildren(),St(c);return}let Q;if(k==="title")Q=Ie("div",{class:"toki-panel toki-title"},[Ie("h1",{text:yn(n.title)}),Ie("p",{class:"toki-tagline",text:yn(n.tagline)}),Ie("p",{class:"toki-briefing",text:yn(n.briefing)}),...(n.options||[]).map(ue=>$e(yn(ue.label),ue.choices.map(X=>({id:X.id,label:yn(X.label)})),()=>pe[ue.id],X=>{pe[ue.id]=X})),Ie("div",{class:"toki-row"},[De("toki-play","Play",Ze,!0),$(),De("toki-settings","Settings",()=>{tt="title",fe("settings")}),De("toki-controls","Controls",()=>{tt="title",fe("controls")})])]);else if(k==="pause")Q=Ie("div",{class:"toki-panel"},[Ie("h2",{text:"Paused"}),Ie("div",{class:"toki-column"},[De("toki-resume","Resume",st,!0),$(),De("toki-settings","Settings",()=>{tt="pause",fe("settings")}),De("toki-controls","Controls",()=>{tt="pause",fe("controls")}),De("toki-restart","Restart",Ze),De("toki-title","Quit to title",H)])]);else if(k==="ended"){const ue=Math.max(0,Math.floor(j.snapshot().score||0)),X=me=>me.toLocaleString("en-US");Q=Ie("div",{class:`toki-panel toki-ended ${re?"toki-won":"toki-lost"}`},[Ie("p",{class:"toki-tagline",text:re?"Run complete":"Run over"}),Ie("h2",{text:yn(ve.title)||(re?"You made it":"Not this time")}),ve.reason?Ie("p",{class:"toki-briefing",text:yn(ve.reason)}):null,Ie("div",{class:"toki-scoreline"},[Ie("div",{class:"toki-score"},[Ie("span",{class:"toki-label",text:"Score"}),Ie("strong",{text:X(ue)})]),Ie("div",{class:"toki-score toki-best"},[Ie("span",{class:"toki-label",text:ve.newBest?"New best":"Best"}),Ie("strong",{text:X(Math.max(r,ue))})])]),ve.results.length?Ie("dl",{class:"toki-results"},ve.results.flatMap(me=>[Ie("dt",{text:yn(me.label)}),Ie("dd",{text:yn(me.value)})])):null,Ie("div",{class:"toki-row"},[De("toki-again","Play again",Ze,!0),!re&&Ig&&j.resume&&un.hasContinue()?De("toki-continue","Continue",()=>un.offerContinue()):null,$(),De("toki-title","Title",H)])])}else if(k==="settings")Q=Ie("div",{class:"toki-panel"},[Ie("h2",{text:"Settings"}),L("Volume",0,1,.05,t.volume,ue=>{t.volume=ue,N.gain.value=ue}),L("Look sensitivity",.2,3,.1,t.sensitivity,ue=>{t.sensitivity=ue}),E("Invert look up and down",t.invertY,ue=>{t.invertY=ue}),$e("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,ue=>{t.quality=ue,x.shadowMap.enabled=ue!=="low",b=1,P=!1,T=0,I(),s()}),E("Reduce motion",t.reducedMotion,ue=>{t.reducedMotion=ue}),Ie("div",{class:"toki-row"},[De("toki-back","Back",()=>fe(tt),!0)])]);else{const ue=[["Move",Pg[0][1],"Left stick"],["Look",Pg[1][1],"Right stick"],...Xe.map(X=>[n.actions[X],Lg[X].keyboard,Lg[X].controller]),["Pause","Esc or P","Start"]];Q=Ie("div",{class:"toki-panel"},[Ie("h2",{text:"Controls"}),Ie("table",{class:"toki-table"},[Ie("thead",{},[Ie("tr",{},[Ie("th",{text:""}),Ie("th",{text:"Keyboard and mouse"}),Ie("th",{text:"Controller"})])]),Ie("tbody",{},ue.map(([X,me,Be])=>Ie("tr",{},[Ie("th",{text:X}),Ie("td",{text:me}),Ie("td",{text:Be})])))]),Ie("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ie("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ie("div",{class:"toki-row"},[De("toki-back","Back",()=>fe(tt),!0)])])}A.replaceChildren(Q),A.scrollTop=0,St(Q.querySelector(".toki-primary"))}const ce=()=>{var ue;const k=e.clientWidth||1,Q=e.clientHeight||1;I(),x.setSize(k,Q,!1),j.camera.aspect=k/Q,j.camera.updateProjectionMatrix(),u.width=k,u.height=Q,K=null,de=!0,(ue=j.resize)==null||ue.call(j,k,Q)};new ResizeObserver(ce).observe(e),ce();const we=new G,Te=new G;let se=ql;const le=()=>{const k=j.scene,Q={...ql,environment:k.environment!==null,fog:k.fog!==null,post:typeof j.render=="function"};return k.traverseVisible(ue=>{if(ue instanceof hu){Q.lights+=1,ue.castShadow&&(Q.shadowLights+=1);return}if(!(ue instanceof Bt))return;Q.meshes+=1,ue.castShadow&&(Q.casters+=1);const X=Array.isArray(ue.material)?ue.material[0]:ue.material;X&&(X instanceof Fi?(Q.lit+=1,(X.map||X.bumpMap||X.normalMap||X.roughnessMap)&&(Q.textured+=1),(X.bumpMap||X.normalMap)&&(Q.relief+=1),(Q.environment||X.envMap)&&(Q.reflecting+=1)):X instanceof Ux||X instanceof CE||X instanceof P0?(Q.lit+=1,(X.map||X.bumpMap||X.normalMap)&&(Q.textured+=1),(X.bumpMap||X.normalMap)&&(Q.relief+=1),!(X instanceof P0)&&X.envMap&&(Q.reflecting+=1)):X instanceof qa?Q.unlit+=1:Q.custom+=1)}),Q},Se=[];let O=performance.now(),oe=0,ne=0;const Ae=k=>{var wt;const Q=(k-O)/1e3;O=k;const ue=Math.min(Math.max(Q,0),1/20);if(ne+=1,de){de=!1;const Pt=he.layout();for(const Gt of Re)Gt(Pt)}ee==="playing"?(ze.beginFrame(ue),j.update(ue,ze),Fe+=1,Ne+=ue):(ee==="title"||ee==="ended")&&((wt=j.idle)==null||wt.call(j,ue)),x.info.reset(),j.render?j.render(x):x.render(j.scene,j.camera);const X=Q>.25;ee!=="paused"&&!X&&(Se.push(Q),Se.length>90&&Se.shift());const me=Se.reduce((Pt,Gt)=>Pt+Gt,0)/Math.max(1,Se.length),Be=me>0?1/me:0;if(ne%6===0&&U.state==="running"){C.getFloatTimeDomainData(V);let Pt=0;for(let Gt=0;Gt<V.length;Gt+=1)Pt+=V[Gt]*V[Gt];F=Math.max(F,Math.sqrt(Pt/V.length))}if(X)oe=0;else if(ee!=="paused"&&Se.length>=45&&!P){if(T>0)Be<T*1.1&&(P=!0,b=1,I(),Se.length=0),T=0,oe=0;else if(oe=Be<50?oe+Q:0,oe>1.5&&b>.5){const Pt=b===1;Pt&&(T=Be),b=Math.max(.5,b*(Pt?.7:.85)),I(),oe=0,Se.length=0}}(ne===2||ne%60===0)&&(se=le());const Me=j.snapshot();j.camera.getWorldPosition(Te),j.camera.getWorldDirection(we);const nt={phase:ee,score:Math.max(0,Math.floor(Me.score||0)),progress:Math.min(1,Math.max(0,Me.progress||0)),health:Math.min(1,Math.max(0,Me.health??1)),stats:Me.stats||{},tick:Fe,runSeconds:Ne,fps:Be,triangles:x.info.render.triangles,drawCalls:x.info.render.calls,shadows:x.shadowMap.enabled,look:se,audioPeak:F,camera:[Te.x,Te.y,Te.z],yaw:Math.atan2(we.x,we.z),pitch:Math.asin(Math.max(-1,Math.min(1,we.y))),device:ze.device};un.report(nt),ne===2&&un.ready(),window.requestAnimationFrame(Ae)};fe("title"),window.requestAnimationFrame(Ae)}function H3(){const n=jo.useRef(null),e=jo.useRef(!1);return jo.useEffect(()=>{e.current||!n.current||(e.current=!0,z3(L3,n.current))},[]),Xg.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}K_(document.getElementById("root")).render(Xg.jsx(H3,{}));

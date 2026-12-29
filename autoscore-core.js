/* dartsaktuell Autoscoring-Kern (Scheibe finden, Darts erkennen). Aus dem Dart-Code der dartsaktuell-App übersetzt: dart compile js -O2 tool/autoscore_web.dart. Läuft nur im Browser, das Kamerabild verlässt das Gerät nicht. */
(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.hB(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.d(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.dE(b)
return new t(c,this)}:function(){if(t===null)t=A.dE(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.dE(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
dI(a,b,c,d){return{i:a,p:b,e:c,x:d}},
dF(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.dG==null){A.hs()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.f(A.e7("Return interceptor for "+A.q(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.cS
if(p==null)p=$.cS=A.d2(o)
q=r[p]}if(q!=null)return q
q=A.hx(a)
if(q!=null)return q
if(typeof a=="function")return B.P
t=Object.getPrototypeOf(a)
if(t==null)return B.u
if(t===Object.prototype)return B.u
if(typeof r=="function"){p=$.cS
if(p==null)p=$.cS=A.d2(o)
Object.defineProperty(r,p,{value:B.l,enumerable:false,writable:true,configurable:true})
return B.l}return B.l},
dY(a,b){if(a<0||a>4294967295)throw A.f(A.Y(a,0,4294967295,"length",null))
return J.f8(new Array(a),b)},
dZ(a,b){if(a<0)throw A.f(A.ay("Length must be a non-negative integer: "+a))
return A.d(new Array(a),b.h("k<0>"))},
bD(a,b){if(a<0)throw A.f(A.ay("Length must be a non-negative integer: "+a))
return A.d(new Array(a),b.h("k<0>"))},
f8(a,b){var t=A.d(a,b.h("k<0>"))
t.$flags=1
return t},
f9(a,b){var t=u._
return J.eQ(t.a(a),t.a(b))},
aw(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.aV.prototype
return J.bF.prototype}if(typeof a=="string")return J.aD.prototype
if(a==null)return J.aW.prototype
if(typeof a=="boolean")return J.bE.prototype
if(Array.isArray(a))return J.k.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ad.prototype
if(typeof a=="symbol")return J.aZ.prototype
if(typeof a=="bigint")return J.aX.prototype
return a}if(a instanceof A.i)return a
return J.dF(a)},
d1(a){if(typeof a=="string")return J.aD.prototype
if(a==null)return a
if(Array.isArray(a))return J.k.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ad.prototype
if(typeof a=="symbol")return J.aZ.prototype
if(typeof a=="bigint")return J.aX.prototype
return a}if(a instanceof A.i)return a
return J.dF(a)},
aM(a){if(a==null)return a
if(Array.isArray(a))return J.k.prototype
if(typeof a!="object"){if(typeof a=="function")return J.ad.prototype
if(typeof a=="symbol")return J.aZ.prototype
if(typeof a=="bigint")return J.aX.prototype
return a}if(a instanceof A.i)return a
return J.dF(a)},
hn(a){if(typeof a=="number")return J.aC.prototype
if(typeof a=="string")return J.aD.prototype
if(a==null)return a
if(!(a instanceof A.i))return J.aG.prototype
return a},
aj(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aw(a).M(a,b)},
eO(a,b){if(typeof b==="number")if(Array.isArray(a)||A.hv(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.aM(a).u(a,b)},
eP(a,b,c){return J.aM(a).n(a,b,c)},
eQ(a,b){return J.hn(a).O(a,b)},
dk(a,b){return J.aM(a).E(a,b)},
Q(a){return J.aw(a).gv(a)},
eR(a){return J.d1(a).gF(a)},
aO(a){return J.aM(a).gC(a)},
a9(a){return J.d1(a).gl(a)},
eS(a){return J.aw(a).gH(a)},
eT(a,b,c){return J.aM(a).R(a,b,c)},
eU(a,b,c,d,e){return J.aM(a).I(a,b,c,d,e)},
dl(a,b){return J.aM(a).J(a,b)},
aP(a){return J.aw(a).k(a)},
bB:function bB(){},
bE:function bE(){},
aW:function aW(){},
aY:function aY(){},
ae:function ae(){},
bK:function bK(){},
aG:function aG(){},
ad:function ad(){},
aX:function aX(){},
aZ:function aZ(){},
k:function k(a){this.$ti=a},
bC:function bC(){},
cz:function cz(a){this.$ti=a},
aQ:function aQ(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aC:function aC(){},
aV:function aV(){},
bF:function bF(){},
aD:function aD(){}},A={dq:function dq(){},
dn(a,b,c){if(u.O.b(a))return new A.bc(a,b.h("@<0>").B(c).h("bc<1,2>"))
return new A.al(a,b.h("@<0>").B(c).h("al<1,2>"))},
fa(a){return new A.bG("Field '"+a+"' has not been initialized.")},
a7(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
cK(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
eE(a,b,c){return a},
dH(a){var t,s
for(t=$.K.length,s=0;s<t;++s)if(a===$.K[s])return!0
return!1},
b9(a,b,c,d){A.T(b,"start")
if(c!=null){A.T(c,"end")
if(b>c)A.dj(A.Y(b,0,c,"start",null))}return new A.b8(a,b,c,d.h("b8<0>"))},
fd(a,b,c,d){if(u.O.b(a))return new A.am(a,b,c.h("@<0>").B(d).h("am<1,2>"))
return new A.a5(a,b,c.h("@<0>").B(d).h("a5<1,2>"))},
e5(a,b,c){var t="count"
if(u.O.b(a)){A.bY(b,t,u.S)
A.T(b,t)
return new A.aA(a,b,c.h("aA<0>"))}A.bY(b,t,u.S)
A.T(b,t)
return new A.a6(a,b,c.h("a6<0>"))},
cy(){return new A.b7("No element")},
dX(){return new A.b7("Too few elements")},
ah:function ah(){},
aR:function aR(a,b){this.a=a
this.$ti=b},
al:function al(a,b){this.a=a
this.$ti=b},
bc:function bc(a,b){this.a=a
this.$ti=b},
bb:function bb(){},
aS:function aS(a,b){this.a=a
this.$ti=b},
bG:function bG(a){this.a=a},
cI:function cI(){},
j:function j(){},
x:function x(){},
b8:function b8(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
a3:function a3(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
a5:function a5(a,b,c){this.a=a
this.b=b
this.$ti=c},
am:function am(a,b,c){this.a=a
this.b=b
this.$ti=c},
b1:function b1(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
S:function S(a,b,c){this.a=a
this.b=b
this.$ti=c},
ar:function ar(a,b,c){this.a=a
this.b=b
this.$ti=c},
ba:function ba(a,b,c){this.a=a
this.b=b
this.$ti=c},
a6:function a6(a,b,c){this.a=a
this.b=b
this.$ti=c},
aA:function aA(a,b,c){this.a=a
this.b=b
this.$ti=c},
b6:function b6(a,b,c){this.a=a
this.b=b
this.$ti=c},
an:function an(a){this.$ti=a},
aU:function aU(a){this.$ti=a},
R:function R(){},
bs:function bs(){},
eL(a){var t=A.eK(a)
if(t!=null)return t
return"minified:"+a},
hv(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.da.b(a)},
q(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.aP(a)
return t},
bL(a){var t,s=$.e1
if(s==null)s=$.e1=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
bM(a){var t,s,r,q
if(a instanceof A.i)return A.J(A.P(a),null)
t=J.aw(a)
if(t===B.O||t===B.Q||u.cr.b(a)){s=B.o(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.J(A.P(a),null)},
e2(a){var t,s,r
if(a==null||typeof a=="number"||A.cZ(a))return J.aP(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aa)return a.k(0)
if(a instanceof A.V)return a.aE(!0)
t=$.eN()
for(s=0;s<1;++s){r=t[s].bl(a)
if(r!=null)return r}return"Instance of '"+A.bM(a)+"'"},
ff(){return Date.now()},
fg(){var t,s
if($.cF!==0)return
$.cF=1000
if(typeof window=="undefined")return
t=window
if(t==null)return
if(!!t.dartUseDateNowForTicks)return
s=t.performance
if(s==null)return
if(typeof s.now!="function")return
$.cF=1e6
$.dt=new A.cE(s)},
hq(a){throw A.f(A.eD(a))},
a(a,b){if(a==null)J.a9(a)
throw A.f(A.d_(a,b))},
d_(a,b){var t,s="index"
if(!A.ew(b))return new A.ak(!0,b,s,null)
t=J.a9(a)
if(b<0||b>=t)return A.cv(b,t,a,s)
return A.e3(b,s)},
hk(a,b,c){if(a>c)return A.Y(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.Y(b,a,c,"end",null)
return new A.ak(!0,b,"end",null)},
eD(a){return new A.ak(!0,a,null,null)},
f(a){return A.w(a,new Error())},
w(a,b){var t
if(a==null)a=new A.cL()
b.dartException=a
t=A.hC
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
hC(){return J.aP(this.dartException)},
dj(a,b){throw A.w(a,b==null?new Error():b)},
p(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.dj(A.fP(a,b,c),t)},
fP(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.bR("'"+t+"': Cannot "+p+" "+m+l+o)},
t(a){throw A.f(A.W(a))},
di(a){if(a==null)return J.Q(a)
if(typeof a=="object")return A.bL(a)
return J.Q(a)},
hm(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.n(0,a[t],a[s])}return b},
fY(a,b,c,d,e,f){u.Z.a(a)
switch(A.o(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.f(new A.cR("Unsupported number of arguments for wrapped closure"))},
hh(a,b){var t=a.$identity
if(!!t)return t
t=A.hi(a,b)
a.$identity=t
return t},
hi(a,b){var t
switch(b){case 0:t=a.$0
break
case 1:t=a.$1
break
case 2:t=a.$2
break
case 3:t=a.$3
break
case 4:t=a.$4
break
default:t=null}if(t!=null)return t.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.fY)},
f4(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.bO().constructor.prototype):Object.create(new A.az(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.dT(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.f0(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.dT(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
f0(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.f("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.eZ)}throw A.f("Error in functionType of tearoff")},
f1(a,b,c,d){var t=A.dR
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
dT(a,b,c,d){if(c)return A.f3(a,b,d)
return A.f1(b.length,d,a,b)},
f2(a,b,c,d){var t=A.dR,s=A.f_
switch(b?-1:a){case 0:throw A.f(new A.cH("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
f3(a,b,c){var t,s
if($.dP==null)$.dP=A.dO("interceptor")
if($.dQ==null)$.dQ=A.dO("receiver")
t=b.length
s=A.f2(t,c,a,b)
return s},
dE(a){return A.f4(a)},
eZ(a,b){return A.br(v.typeUniverse,A.P(a.a),b)},
dR(a){return a.a},
f_(a){return a.b},
dO(a){var t,s,r,q=new A.az("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.f(A.ay("Field name "+a+" not found."))},
d2(a){return v.getIsolateTag(a)},
hJ(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
hx(a){var t,s,r,q,p,o=A.cY($.eG.$1(a)),n=$.d0[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.d6[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.ep($.eC.$2(a,o))
if(r!=null){n=$.d0[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.d6[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.dh(t)
$.d0[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.d6[o]=t
return t}if(q==="-"){p=A.dh(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.eH(a,t)
if(q==="*")throw A.f(A.e7(o))
if(v.leafTags[o]===true){p=A.dh(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.eH(a,t)},
eH(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.dI(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
dh(a){return J.dI(a,!1,null,!!a.$ia1)},
hz(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.dh(t)
else return J.dI(t,c,null,null)},
hs(){if(!0===$.dG)return
$.dG=!0
A.ht()},
ht(){var t,s,r,q,p,o,n,m
$.d0=Object.create(null)
$.d6=Object.create(null)
A.hr()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.eI.$1(p)
if(o!=null){n=A.hz(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
hr(){var t,s,r,q,p,o,n=B.A()
n=A.aL(B.B,A.aL(B.C,A.aL(B.n,A.aL(B.n,A.aL(B.D,A.aL(B.E,A.aL(B.F(B.o),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.eG=new A.d3(q)
$.eC=new A.d4(p)
$.eI=new A.d5(o)},
aL(a,b){return a(b)||b},
ft(a,b){var t,s
for(t=0;t<a.length;++t){s=a[t]
if(!(t<b.length))return A.a(b,t)
if(!J.aj(s,b[t]))return!1}return!0},
hj(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
n:function n(a,b){this.a=a
this.b=b},
G:function G(a,b,c){this.a=a
this.b=b
this.c=c},
bm:function bm(a){this.a=a},
cE:function cE(a){this.a=a},
b5:function b5(){},
aa:function aa(){},
by:function by(){},
bz:function bz(){},
bQ:function bQ(){},
bO:function bO(){},
az:function az(a,b){this.a=a
this.b=b},
cH:function cH(a){this.a=a},
ap:function ap(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
cA:function cA(a){this.a=a},
cB:function cB(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
b_:function b_(a,b){this.a=a
this.$ti=b},
a2:function a2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
d3:function d3(a){this.a=a},
d4:function d4(a){this.a=a},
d5:function d5(a){this.a=a},
V:function V(){},
aH:function aH(){},
aI:function aI(){},
aJ:function aJ(){},
I(a){return a},
bt(a,b,c){if(a>>>0!==a||a>=c)throw A.f(A.d_(b,a))},
fO(a,b,c){var t
if(!(a>>>0!==a))t=b>>>0!==b||a>b||b>c
else t=!0
if(t)throw A.f(A.hk(a,b,c))
return b},
b4:function b4(){},
E:function E(){},
ag:function ag(){},
b3:function b3(){},
bH:function bH(){},
b2:function b2(){},
bI:function bI(){},
bJ:function bJ(){},
F:function F(){},
bi:function bi(){},
bj:function bj(){},
bk:function bk(){},
bl:function bl(){},
dw(a,b){var t=b.c
return t==null?b.c=A.bp(a,"dU",[b.x]):t},
e4(a){var t=a.w
if(t===6||t===7)return A.e4(a.x)
return t===11||t===12},
fh(a){return a.as},
hA(a,b){var t,s=b.length
for(t=0;t<s;++t)if(!a[t].b(b[t]))return!1
return!0},
bu(a){return A.cV(v.typeUniverse,a,!1)},
au(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.au(a0,t,a2,a3)
if(s===t)return a1
return A.eg(a0,s,!0)
case 7:t=a1.x
s=A.au(a0,t,a2,a3)
if(s===t)return a1
return A.ef(a0,s,!0)
case 8:r=a1.y
q=A.aK(a0,r,a2,a3)
if(q===r)return a1
return A.bp(a0,a1.x,q)
case 9:p=a1.x
o=A.au(a0,p,a2,a3)
n=a1.y
m=A.aK(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.dy(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.aK(a0,k,a2,a3)
if(j===k)return a1
return A.eh(a0,l,j)
case 11:i=a1.x
h=A.au(a0,i,a2,a3)
g=a1.y
f=A.hd(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.ee(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.aK(a0,e,a2,a3)
p=a1.x
o=A.au(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.dz(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.f(A.bx("Attempted to substitute unexpected RTI kind "+a))}},
aK(a,b,c,d){var t,s,r,q,p=b.length,o=A.cW(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.au(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
he(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.cW(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.au(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
hd(a,b,c,d){var t,s=b.a,r=A.aK(a,s,c,d),q=b.b,p=A.aK(a,q,c,d),o=b.c,n=A.he(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.bS()
t.a=r
t.b=p
t.c=n
return t},
d(a,b){a[v.arrayRti]=b
return a},
eF(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.hp(t)
return a.$S()}return null},
hu(a,b){var t
if(A.e4(b))if(a instanceof A.aa){t=A.eF(a)
if(t!=null)return t}return A.P(a)},
P(a){if(a instanceof A.i)return A.z(a)
if(Array.isArray(a))return A.H(a)
return A.dC(J.aw(a))},
H(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
z(a){var t=a.$ti
return t!=null?t:A.dC(a)},
dC(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.fW(a,t)},
fW(a,b){var t=a instanceof A.aa?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.fB(v.typeUniverse,t.name)
b.$ccache=s
return s},
hp(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.cV(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
ho(a){return A.av(A.z(a))},
dD(a){var t
if(a instanceof A.V)return A.hl(a.$r,a.a0())
t=a instanceof A.aa?A.eF(a):null
if(t!=null)return t
if(u.bW.b(a))return J.eS(a).a
if(Array.isArray(a))return A.H(a)
return A.P(a)},
av(a){var t=a.r
return t==null?a.r=new A.cU(a):t},
hl(a,b){var t,s,r=b,q=r.length
if(q===0)return u.F
if(0>=q)return A.a(r,0)
t=A.br(v.typeUniverse,A.dD(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.a(r,s)
t=A.ej(v.typeUniverse,t,A.dD(r[s]))}return A.br(v.typeUniverse,t,a)},
bv(a){return A.av(A.cV(v.typeUniverse,a,!1))},
fV(a){var t=this
t.b=A.hc(t)
return t.b(a)},
hc(a){var t,s,r,q,p
if(a===u.K)return A.h3
if(A.ax(a))return A.h7
t=a.w
if(t===6)return A.fT
if(t===1)return A.ey
if(t===7)return A.fZ
s=A.hb(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.ax)){a.f="$i"+r
if(r==="l")return A.h1
if(a===u.m)return A.h0
return A.h6}}else if(t===10){q=A.hj(a.x,a.y)
p=q==null?A.ey:q
return p==null?A.eo(p):p}return A.fR},
hb(a){if(a.w===8){if(a===u.S)return A.ew
if(a===u.i||a===u.o)return A.h2
if(a===u.N)return A.h5
if(a===u.y)return A.cZ}return null},
fU(a){var t=this,s=A.fQ
if(A.ax(t))s=A.fJ
else if(t===u.K)s=A.eo
else if(A.aN(t)){s=A.fS
if(t===u.a3)s=A.fG
else if(t===u.aD)s=A.ep
else if(t===u.u)s=A.fE
else if(t===u.ae)s=A.en
else if(t===u.I)s=A.fF
else if(t===u.aQ)s=A.fI}else if(t===u.S)s=A.o
else if(t===u.N)s=A.cY
else if(t===u.y)s=A.fD
else if(t===u.o)s=A.em
else if(t===u.i)s=A.y
else if(t===u.m)s=A.fH
t.a=s
return t.a(a)},
fR(a){var t=this
if(a==null)return A.aN(t)
return A.hw(v.typeUniverse,A.hu(a,t),t)},
fT(a){if(a==null)return!0
return this.x.b(a)},
h6(a){var t,s=this
if(a==null)return A.aN(s)
t=s.f
if(a instanceof A.i)return!!a[t]
return!!J.aw(a)[t]},
h1(a){var t,s=this
if(a==null)return A.aN(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.i)return!!a[t]
return!!J.aw(a)[t]},
h0(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.i)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
ex(a){if(typeof a=="object"){if(a instanceof A.i)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
fQ(a){var t=this
if(a==null){if(A.aN(t))return a}else if(t.b(a))return a
throw A.w(A.er(a,t),new Error())},
fS(a){var t=this
if(a==null||t.b(a))return a
throw A.w(A.er(a,t),new Error())},
er(a,b){return new A.bV("TypeError: "+A.e8(a,A.J(b,null)))},
e8(a,b){return A.cq(a)+": type '"+A.J(A.dD(a),null)+"' is not a subtype of type '"+b+"'"},
O(a,b){return new A.bV("TypeError: "+A.e8(a,b))},
fZ(a){var t=this
return t.x.b(a)||A.dw(v.typeUniverse,t).b(a)},
h3(a){return a!=null},
eo(a){if(a!=null)return a
throw A.w(A.O(a,"Object"),new Error())},
h7(a){return!0},
fJ(a){return a},
ey(a){return!1},
cZ(a){return!0===a||!1===a},
fD(a){if(!0===a)return!0
if(!1===a)return!1
throw A.w(A.O(a,"bool"),new Error())},
fE(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.w(A.O(a,"bool?"),new Error())},
y(a){if(typeof a=="number")return a
throw A.w(A.O(a,"double"),new Error())},
fF(a){if(typeof a=="number")return a
if(a==null)return a
throw A.w(A.O(a,"double?"),new Error())},
ew(a){return typeof a=="number"&&Math.floor(a)===a},
o(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.w(A.O(a,"int"),new Error())},
fG(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.w(A.O(a,"int?"),new Error())},
h2(a){return typeof a=="number"},
em(a){if(typeof a=="number")return a
throw A.w(A.O(a,"num"),new Error())},
en(a){if(typeof a=="number")return a
if(a==null)return a
throw A.w(A.O(a,"num?"),new Error())},
h5(a){return typeof a=="string"},
cY(a){if(typeof a=="string")return a
throw A.w(A.O(a,"String"),new Error())},
ep(a){if(typeof a=="string")return a
if(a==null)return a
throw A.w(A.O(a,"String?"),new Error())},
fH(a){if(A.ex(a))return a
throw A.w(A.O(a,"JSObject"),new Error())},
fI(a){if(a==null)return a
if(A.ex(a))return a
throw A.w(A.O(a,"JSObject?"),new Error())},
eB(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.J(a[r],b)
return t},
ha(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.eB(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.J(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
es(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.d([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.i(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.a(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.J(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.J(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.J(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.J(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.J(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
J(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.J(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.J(a.x,b)+">"
if(m===8){q=A.hf(a.x)
p=a.y
return p.length>0?q+("<"+A.eB(p,b)+">"):q}if(m===10)return A.ha(a,b)
if(m===11)return A.es(a,b,null)
if(m===12)return A.es(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.a(b,o)
return b[o]}return"?"},
hf(a){var t=A.eK(a)
if(t!=null)return t
return"minified:"+a},
fC(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
fB(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.cV(a,b,!1)
else if(typeof n=="number"){t=n
s=A.bq(a,5,"#")
r=A.cW(t)
for(q=0;q<t;++q)r[q]=s
p=A.bp(a,b,r)
o[b]=p
return p}else return n},
fA(a,b){return A.ek(a.tR,b)},
fz(a,b){return A.ek(a.eT,b)},
cV(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.ei(a,null,b,!1)
s.set(b,t)
return t},
br(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.ei(a,b,c,!0)
r.set(c,s)
return s},
ej(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.dy(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
ei(a,b,c,d){return A.fr(A.fl(a,b,c,d))},
ai(a,b){b.a=A.fU
b.b=A.fV
return b},
bq(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.U(null,null)
t.w=b
t.as=c
s=A.ai(a,t)
a.eC.set(c,s)
return s},
eg(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.fx(a,b,s,c)
a.eC.set(s,t)
return t},
fx(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.ax(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.aN(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.U(null,null)
r.w=6
r.x=b
r.as=c
return A.ai(a,r)},
ef(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.fv(a,b,s,c)
a.eC.set(s,t)
return t},
fv(a,b,c,d){var t,s
if(d){t=b.w
if(A.ax(b)||b===u.K)return b
else if(t===1)return A.bp(a,"dU",[b])
else if(b===u.P||b===u.T)return u.bc}s=new A.U(null,null)
s.w=7
s.x=b
s.as=c
return A.ai(a,s)},
fy(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.U(null,null)
t.w=13
t.x=b
t.as=r
s=A.ai(a,t)
a.eC.set(r,s)
return s},
bo(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
fu(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
bp(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.bo(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.U(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.ai(a,s)
a.eC.set(q,r)
return r},
dy(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.bo(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.U(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.ai(a,p)
a.eC.set(r,o)
return o},
eh(a,b,c){var t,s,r="+"+(b+"("+A.bo(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.U(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.ai(a,t)
a.eC.set(r,s)
return s},
ee(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.bo(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.bo(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.fu(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.U(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.ai(a,q)
a.eC.set(s,p)
return p},
dz(a,b,c,d){var t,s=b.as+("<"+A.bo(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.fw(a,b,c,s,d)
a.eC.set(s,t)
return t},
fw(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.cW(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.au(a,b,s,0)
n=A.aK(a,c,s,0)
return A.dz(a,o,n,c!==n)}}m=new A.U(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.ai(a,m)},
fl(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
fr(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.fn(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.ec(a,s,m,l,!1)
else if(r===46)s=A.ec(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.at(a.u,a.e,l.pop()))
break
case 94:l.push(A.fy(a.u,l.pop()))
break
case 35:l.push(A.bq(a.u,5,"#"))
break
case 64:l.push(A.bq(a.u,2,"@"))
break
case 126:l.push(A.bq(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.fp(a,l)
break
case 38:A.fo(a,l)
break
case 63:q=a.u
l.push(A.eg(q,A.at(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.ef(q,A.at(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.fm(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.ed(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.fs(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.at(a.u,a.e,n)},
fn(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
ec(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.fC(t,p.x)[q]
if(o==null)A.dj('No "'+q+'" in "'+A.fh(p)+'"')
d.push(A.br(t,p,o))}else d.push(q)
return n},
fp(a,b){var t,s=a.u,r=A.eb(a,b),q=b.pop()
if(typeof q=="string")b.push(A.bp(s,q,r))
else{t=A.at(s,a.e,q)
switch(t.w){case 11:b.push(A.dz(s,t,r,a.n))
break
default:b.push(A.dy(s,t,r))
break}}},
fm(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.eb(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.at(q,a.e,p)
r=new A.bS()
r.a=t
r.b=o
r.c=n
b.push(A.ee(q,s,r))
return
case-4:b.push(A.eh(q,b.pop(),t))
return
default:throw A.f(A.bx("Unexpected state under `()`: "+A.q(p)))}},
fo(a,b){var t=b.pop()
if(0===t){b.push(A.bq(a.u,1,"0&"))
return}if(1===t){b.push(A.bq(a.u,4,"1&"))
return}throw A.f(A.bx("Unexpected extended operation "+A.q(t)))},
eb(a,b){var t=b.splice(a.p)
A.ed(a.u,a.e,t)
a.p=b.pop()
return t},
at(a,b,c){if(typeof c=="string")return A.bp(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.fq(a,b,c)}else return c},
ed(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.at(a,b,c[t])},
fs(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.at(a,b,c[t])},
fq(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.f(A.bx("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.f(A.bx("Bad index "+c+" for "+b.k(0)))},
hw(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.r(a,b,null,c,null)
s.set(c,t)}return t},
r(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.ax(d))return!0
t=b.w
if(t===4)return!0
if(A.ax(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.r(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.r(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.r(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.r(a,b.x,c,d,e))return!1
return A.r(a,A.dw(a,b),c,d,e)}if(t===6)return A.r(a,q,c,d,e)&&A.r(a,b.x,c,d,e)
if(r===7){if(A.r(a,b,c,d.x,e))return!0
return A.r(a,b,c,A.dw(a,d),e)}if(r===6)return A.r(a,b,c,q,e)||A.r(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.cY)return!0
if(r===12){if(b===u.g)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.r(a,k,c,j,e)||!A.r(a,j,e,k,c))return!1}return A.ev(a,b.x,c,d.x,e)}if(r===11){if(b===u.g)return!0
if(q)return!1
return A.ev(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.h_(a,b,c,d,e)}if(p&&r===10)return A.h4(a,b,c,d,e)
return!1},
ev(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.r(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.r(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.r(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.r(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.r(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
h_(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.br(a,b,s[p])
return A.el(a,q,null,c,d.y,e)}return A.el(a,b.y,null,c,d.y,e)},
el(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.r(a,b[t],d,e[t],f))return!1
return!0},
h4(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.r(a,s[t],c,r[t],e))return!1
return!0},
aN(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.ax(a))if(t!==6)s=t===7&&A.aN(a.x)
return s},
ax(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
ek(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
cW(a){return a>0?new Array(a):v.typeUniverse.sEA},
U:function U(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
bS:function bS(){this.c=this.b=this.a=null},
cU:function cU(a){this.a=a},
cQ:function cQ(){},
bV:function bV(a){this.a=a},
e9(a,b){var t=a[b]
return t===a?null:t},
ea(a,b,c){if(c==null)a[b]=a
else a[b]=c},
fj(){var t=Object.create(null)
A.ea(t,"<non-identifier-key>",t)
delete t["<non-identifier-key>"]
return t},
dr(a,b,c){return b.h("@<0>").B(c).h("e_<1,2>").a(A.hm(a,new A.ap(b.h("@<0>").B(c).h("ap<1,2>"))))},
cC(a,b){return new A.ap(a.h("@<0>").B(b).h("ap<1,2>"))},
fb(a){return new A.bh(a.h("bh<0>"))},
dx(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
fk(a,b,c){var t=new A.as(a,b,c.h("as<0>"))
t.c=a.e
return t},
e0(a){var t,s
if(A.dH(a))return"{...}"
t=new A.bP("")
try{s={}
B.a.i($.K,a)
t.a+="{"
s.a=!0
a.a3(0,new A.cD(s,t))
t.a+="}"}finally{if(0>=$.K.length)return A.a($.K,-1)
$.K.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
bd:function bd(){},
bg:function bg(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
be:function be(a,b){this.a=a
this.$ti=b},
bf:function bf(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bh:function bh(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bT:function bT(a){this.a=a
this.b=null},
as:function as(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
m:function m(){},
af:function af(){},
cD:function cD(a,b){this.a=a
this.b=b},
aF:function aF(){},
bn:function bn(){},
b0(a,b,c,d){var t,s=c?J.dZ(a,d):J.dY(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
fc(a,b,c){var t,s,r=A.d([],c.h("k<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.t)(a),++s)B.a.i(r,c.a(a[s]))
r.$flags=1
return r},
a4(a,b){var t,s
if(Array.isArray(a))return A.d(a.slice(0),b.h("k<0>"))
t=A.d([],b.h("k<0>"))
for(s=J.aO(a);s.m();)B.a.i(t,s.gq())
return t},
e6(a,b,c){var t=J.aO(b)
if(!t.m())return a
if(c.length===0){do a+=A.q(t.gq())
while(t.m())}else{a+=A.q(t.gq())
while(t.m())a=a+c+A.q(t.gq())}return a},
cq(a){if(typeof a=="number"||A.cZ(a)||a==null)return J.aP(a)
if(typeof a=="string")return JSON.stringify(a)
return A.e2(a)},
bx(a){return new A.bZ(a)},
ay(a){return new A.ak(!1,null,null,a)},
bY(a,b,c){return a},
e3(a,b){return new A.bN(null,null,!0,a,b,"Value not in range")},
Y(a,b,c,d,e){return new A.bN(b,c,!0,a,d,"Invalid value")},
du(a,b,c){if(0>a||a>c)throw A.f(A.Y(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.f(A.Y(b,a,c,"end",null))
return b}return c},
T(a,b){if(a<0)throw A.f(A.Y(a,0,null,b,null))
return a},
cv(a,b,c,d){return new A.cu(b,!0,a,d,"Index out of range")},
cO(a){return new A.bR(a)},
e7(a){return new A.cN(a)},
fi(a){return new A.b7(a)},
W(a){return new A.ck(a)},
f7(a,b,c){var t,s
if(A.dH(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.d([],u.s)
B.a.i($.K,a)
try{A.h8(a,t)}finally{if(0>=$.K.length)return A.a($.K,-1)
$.K.pop()}s=A.e6(b,u.R.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
dp(a,b,c){var t,s
if(A.dH(a))return b+"..."+c
t=new A.bP(b)
B.a.i($.K,a)
try{s=t
s.a=A.e6(s.a,a,", ")}finally{if(0>=$.K.length)return A.a($.K,-1)
$.K.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
h8(a,b){var t,s,r,q,p,o,n,m=a.gC(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.m())return
t=A.q(m.gq())
B.a.i(b,t)
l+=t.length+2;++k}if(!m.m()){if(k<=5)return
if(0>=b.length)return A.a(b,-1)
s=b.pop()
if(0>=b.length)return A.a(b,-1)
r=b.pop()}else{q=m.gq();++k
if(!m.m()){if(k<=4){B.a.i(b,A.q(q))
return}s=A.q(q)
if(0>=b.length)return A.a(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gq();++k
for(;m.m();q=p,p=o){o=m.gq();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2;--k}B.a.i(b,"...")
return}}r=A.q(q)
s=A.q(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.i(b,n)
B.a.i(b,r)
B.a.i(b,s)},
ds(a,b,c,d){var t
if(B.e===c){t=B.b.gv(a)
b=J.Q(b)
return A.cK(A.a7(A.a7($.bX(),t),b))}if(B.e===d){t=B.b.gv(a)
b=J.Q(b)
c=J.Q(c)
return A.cK(A.a7(A.a7(A.a7($.bX(),t),b),c))}t=B.b.gv(a)
b=J.Q(b)
c=J.Q(c)
d=J.Q(d)
d=A.cK(A.a7(A.a7(A.a7(A.a7($.bX(),t),b),c),d))
return d},
fe(a){var t,s,r=$.bX()
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.t)(a),++s)r=A.a7(r,J.Q(a[s]))
return A.cK(r)},
cP:function cP(){},
cp:function cp(){},
bZ:function bZ(a){this.a=a},
cL:function cL(){},
ak:function ak(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bN:function bN(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
cu:function cu(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
bR:function bR(a){this.a=a},
cN:function cN(a){this.a=a},
b7:function b7(a){this.a=a},
ck:function ck(a){this.a=a},
cR:function cR(a){this.a=a},
e:function e(){},
aq:function aq(){},
i:function i(){},
cJ:function cJ(){this.b=this.a=0},
bP:function bP(a){this.a=a},
dB(a){var t
if(typeof a=="function")throw A.f(A.ay("Attempting to rewrap a JS function."))
t=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.fK,a)
t[$.bw()]=a
return t},
et(a){var t
if(typeof a=="function")throw A.f(A.ay("Attempting to rewrap a JS function."))
t=function(b,c){return function(d,e,f){return b(c,d,e,f,arguments.length)}}(A.fM,a)
t[$.bw()]=a
return t},
eu(a){var t
if(typeof a=="function")throw A.f(A.ay("Attempting to rewrap a JS function."))
t=function(b,c){return function(d,e,f,g){return b(c,d,e,f,g,arguments.length)}}(A.fN,a)
t[$.bw()]=a
return t},
fK(a,b,c){u.Z.a(a)
if(A.o(c)>=1)return a.$1(b)
return a.$0()},
fL(a,b,c,d){u.Z.a(a)
A.o(d)
if(d>=2)return a.$2(b,c)
if(d===1)return a.$1(b)
return a.$0()},
fM(a,b,c,d,e){u.Z.a(a)
A.o(e)
if(e>=3)return a.$3(b,c,d)
if(e===2)return a.$2(b,c)
if(e===1)return a.$1(b)
return a.$0()},
fN(a,b,c,d,e,f){u.Z.a(a)
A.o(f)
if(f>=4)return a.$4(b,c,d,e)
if(f===3)return a.$3(b,c,d)
if(f===2)return a.$2(b,c)
if(f===1)return a.$1(b)
return a.$0()},
eA(a){var t=!0
if(a!=null)if(!A.cZ(a))if(typeof a!="number")if(typeof a!="string")if(!u.U.b(a))if(!u.bX.b(a))if(!u.k.b(a))if(!u.B.b(a))t=u.q.b(a)
return t},
d7(a){if(A.eA(a))return a
return new A.d8(new A.bg(u.A)).$1(a)},
d8:function d8(a){this.a=a},
eX(k8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4=null,k5=1e9,k6={},k7=new A.cJ()
$.dK()
t=$.dt.$0()
k7.a=t
k7.b=null
s=k8.a
r=k8.b
q=A.dN(k8)
p=A.dm(q,s,r,1)
if(p.length===0)p=A.dm(q,s,r,2)
if(p.length===0)p=A.dm(q,s,r,3)
if(p.length===0)return new A.Z(k4,B.v,k4,99,0,0,0,k7.gP())
o=B.a.gak(p)
for(t=p.length,n=t,m=k4,l=-1,k=0;k<n;h===t||(0,A.t)(p),++k,n=h){j=p[k]
for(i=0;h=p.length,i<h;p.length===n||(0,A.t)(p),++i){g=p[i]
if(g===j)continue
h=g.Q
h===$&&A.h()
f=j.Q
f===$&&A.h()
e=h.c/f.c
d=Math.sqrt(Math.pow(h.a-f.a,2)+Math.pow(g.Q.b-j.Q.b,2))
if(e>0.5&&e<0.75&&d<0.2*j.Q.c&&j.as+g.as>l){l=j.as+g.as
m=g
o=j}}}t=o.Q
t===$&&A.h()
if(m==null)c=k4
else{n=m.Q
n===$&&A.h()
c=n}n=t.c
if(n<0.09*Math.min(s,r))return new A.Z(k4,B.w,t,99,0,0,0,k7.gP())
b=k6.a=t.a
a=k6.b=t.b
h=c!=null
if(h){f=c.a
a0=c.b
f=k6.a=b-(b-f)/16947*27556
a0=k6.b=a-(a-a0)/16947*27556}else{a0=a
f=b}a1=A.eV(q,s,r,f,a0,t)
f=a1!=null
if(f){k6.a=a1.a
k6.b=a1.b}a2=J.bD(720,u.E)
for(a3=0;a3<720;++a3)a2[a3]=new A.bU()
a4=h?c.c/n:0.62
for(n=q.length,h=u.a,a0=k8.c,a5=a0.length,a6=u.D,a7=0,a8=0,a9=0,b0=0;b0<720;++b0){b1=b0*2*3.141592653589793/720
b2=Math.cos(b1)
b3=Math.sin(b1)
b4=t.bf(k6.a,k6.b,b2,b3)
if(b4==null||b4<8)continue
b5=A.d([],a6)
for(b6=0.3*b4,b7=1.3*b4,b8=(b0&15)===0,b9=0.75*b4,c0=0.95*b4,c1=k4,c2=0;b6<=b7;b6+=0.5){c3=B.c.p(k6.a+b2*b6)
c4=B.c.p(k6.b+b3*b6)
if(c3<0||c4<0||c3>=s||c4>=r)break
c5=c4*s+c3
if(!(c5>=0&&c5<n))return A.a(q,c5)
c6=q[c5]
if(c6!==0){if(c1==null){c1=A.d([b6,b6,0,0],h)
B.a.i(b5,c1)}B.a.n(c1,1,b6)
c7=c1.length
if(c6===1){if(2>=c7)return A.a(c1,2)
B.a.n(c1,2,c1[2]+1)}else{if(3>=c7)return A.a(c1,3)
B.a.n(c1,3,c1[3]+1)}c2=0}else if(c1!=null){++c2
if(c2>2)c1=k4}if(b8&&b6>b9&&b6<c0){c8=c5*3
if(!(c8<a5))return A.a(a0,c8)
c5=a0[c8]
c7=c8+1
if(!(c7<a5))return A.a(a0,c7)
c7=a0[c7]
c9=c8+2
if(!(c9<a5))return A.a(a0,c9)
a8+=c5*77+c7*150+a0[c9]*29>>>8;++a9}}for(b7=b5.length,b8=0.2*b4,b9=0.015*b4,c0=0.13*b4,d0=k5,d1=k4,k=0;k<b7;++k){j=b5[k]
c5=j.length
if(0>=c5)return A.a(j,0)
c7=j[0]
if(1>=c5)return A.a(j,1)
c5=j[1]
d2=c5-c7+0.5
d3=Math.abs((c7+c5)/2-b4)
if(d3<b8&&d2>b9&&d2<c0&&d3<d0){d0=d3
d1=j}}for(b8=0.15*b4,b9=a4*b4,c5=0.01*b4,d4=k5,d5=k4,k=0;k<b7;++k){j=b5[k]
if(j===d1)continue
c7=j.length
if(0>=c7)return A.a(j,0)
c9=j[0]
if(1>=c7)return A.a(j,1)
c7=j[1]
d2=c7-c9+0.5
d6=Math.abs((c9+c7)/2-b9)
if(d6<b8&&d2>c5&&d2<c0&&d6<d4){d4=d6
d5=j}}if(!(b0<a2.length))return A.a(a2,b0)
d7=a2[b0]
if(d1!=null){b7=d1.length
if(0>=b7)return A.a(d1,0)
d7.a=d1[0]-0.25
if(1>=b7)return A.a(d1,1)
d7.b=d1[1]+0.25
if(2>=b7)return A.a(d1,2)
b8=d1[2]
if(3>=b7)return A.a(d1,3)
b7=d1[3]
d7.e=b8>=b7?1:2
if(Math.abs(b8-b7)<(b8+b7)*0.4)d7.e=0;++a7}if(d5!=null){b7=d5.length
if(0>=b7)return A.a(d5,0)
d7.c=d5[0]-0.25
if(1>=b7)return A.a(d5,1)
d7.d=d5[1]+0.25
if(2>=b7)return A.a(d5,2)
b8=d5[2]
if(3>=b7)return A.a(d5,3)
b7=d5[3]
d7.f=b8>=b7?1:2
if(Math.abs(b8-b7)<(b8+b7)*0.4)d7.f=0}}d8=a7/720
d9=a9>0?a8/a9:0
if(d8<0.35){n=A.dM(t,s,r)
if(n==null)n=B.x
return new A.Z(k4,n,t,99,0,d8,d9,k7.gP())}e0=new A.cf(k6)
n=u.G
e1=A.d([],n)
for(h=[0,1],a0=u.y,k=0;k<2;++k){e2=h[k]
e3=new Int8Array(720)
e4=new Float64Array(720)
for(a5=e2===1,a6=e2===0,b7=a2.length,b0=0;b0<720;++b0){if(!(b0<b7))return A.a(a2,b0)
j=a2[b0]
if(a6&&j.e!==0){e3[b0]=j.e
e4[b0]=(j.a+j.b)/2}else if(a5&&j.f!==0){e3[b0]=j.f
e4[b0]=(j.c+j.d)/2}}e5=new Int8Array(720)
for(b0=0;b0<720;++b0){for(e6=0,e7=0,d=-2;d<=2;++d){c6=e3[B.b.j(b0+d+720,720)]
if(c6===1)++e6
if(c6===2)++e7}a5=e3[b0]
if(a5===0)a5=0
else if(e6>e7)a5=1
else if(e7>e6)a5=2
e5[b0]=a5}b0=0
for(;;){if(!(b0<720)){e8=-1
break}if(e5[b0]!==0){e8=b0
break}++b0}if(e8<0)continue
e9=e5[e8]
f0=A.d([],n)
for(f1=e8,f2=1;f2<=720;++f2){b0=B.b.j(e8+f2,720)
c6=e5[b0]
if(c6===0)continue
if(c6!==e9){if(B.b.j(b0-f1+720,720)<=8){if(!(f1>=0&&f1<720))return A.a(e4,f1)
f3=e0.$2(f1,e4[f1])
f4=f3.a
f5=f3.b
f6=e0.$2(b0,e4[b0])
c3=(f4+f6.a)/2
c4=(f5+f6.b)/2
B.a.i(f0,new A.a8(t.aI(c3,c4),c6,c3,c4,e2))}e9=c6}f1=b0}a5=f0.length
f7=A.b0(a5,!0,!1,a0)
for(f8=0;a6=f0.length,f8<a6;f8=g0){f9=f0[f8]
g0=f8+1
g1=f0[g0%a6]
if(a6>1&&Math.abs(A.dA(Math.atan2(f9.d-k6.b,f9.c-k6.a),Math.atan2(g1.d-k6.b,g1.c-k6.a)))<0.02617993877991494){B.a.n(f7,f8,!1)
B.a.n(f7,g0%f0.length,!1)}}for(f8=0;f8<f0.length;++f8){if(!(f8<a5))return A.a(f7,f8)
if(f7[f8])B.a.i(e1,f0[f8])}}if(e1.length<8){n=A.dM(t,s,r)
if(n==null)n=d9<45?B.y:B.f
return new A.Z(k4,n,t,99,0,d8,d9,k7.gP())}g2=new A.cg(e1)
g3=new Float64Array(720)
for(g4=0,f8=0;f8<720;++f8){B.h.n(g3,f8,g2.$1(f8*0.5))
g5=g3[f8]
if(g5>g4)g4=g5}g6=new A.cc(e1)
g7=new A.ce(k6,e1,a1)
for(n=0.8*g4,g8=k4,g9=-1e9,f8=0;f8<720;++f8){f2=g3[f8]
if(f2<n)continue
if(f2<g3[(f8+1)%720]||f2<g3[(f8+719)%720])continue
h0=f8*0.5
g6.$1(h0)
h1=g7.$0()
h2=h1==null?k4:A.dS(h1,s,r)
if(h2!=null){h=h2.f
if(1>=h.length)return A.a(h,1)
h3=-h[1]-1.5*Math.abs(h[0])}else{h4=t.aJ(-90+h0)
h3=-Math.abs(A.dA(Math.atan2(h4.b-a,h4.a-b),Math.atan2(-1,0)))}if(h3>g9+1e-9){g9=h3
g8=h0}}if(g8==null)return new A.Z(k4,B.f,t,99,0,d8,d9,k7.gP())
g6.$1(g8)
for(n=u.f,h=u.n,h5=k4,h6=0;h6<3;++h6,h5=i1){h7=A.d([],n)
h8=A.d([],n)
h9=A.d([],h)
for(a0=e1.length,k=0;k<e1.length;e1.length===a0||(0,A.t)(e1),++k){i0=e1[k]
a5=i0.f
if(a5<0)continue
g1=(9+18*a5)*3.141592653589793/180
j=i0.e===0?166:103
B.a.i(h7,new A.n(j*Math.sin(g1),j*Math.cos(g1)))
B.a.i(h8,new A.n(i0.c,i0.d))
B.a.i(h9,1)}if(f){B.a.i(h7,B.k)
B.a.i(h8,new A.n(k6.a,k6.b))
B.a.i(h9,2)}if(h7.length<6)break
i1=A.cs(h7,h8,h9)
if(i1==null)break
i2=i1.L()
for(a0=e1.length,k=0;k<e1.length;e1.length===a0||(0,A.t)(e1),++k){i0=e1[k]
i3=i2.t(i0.c,i0.d)
f9=Math.atan2(i3.a,i3.b)*180/3.141592653589793
i4=f9<0?f9+360:f9
i5=B.b.j(B.b.j(B.c.p((i4-9)/18),20)+20,20)
c3=B.c.j(i4-(9+18*i5)+180,360)
if(Math.abs((c3<0?c3+360:c3)-180)<4.5){a5=B.b.j(B.b.j(i5+1,20),2)===0?1:2
a5=a5===i0.b}else a5=!1
i0.f=a5?i5:-1}}if(h5==null)return new A.Z(k4,B.f,t,99,0,d8,d9,k7.gP())
i6=A.d([],u.C)
for(b0=0;b0<720;++b0){if(!(b0<a2.length))return A.a(a2,b0)
j=a2[b0]
if(j.e!==0){i7=e0.$2(b0,j.b)
f4=i7.a
f5=i7.b
i8=e0.$2(b0,j.a)
i9=i8.a
j0=i8.b
B.a.i(i6,new A.G(f4,f5,169.4))
B.a.i(i6,new A.G(i9,j0,162.6))}if(j.f!==0){j1=e0.$2(b0,j.d)
f4=j1.a
f5=j1.b
j2=e0.$2(b0,j.c)
i9=j2.a
j0=j2.b
B.a.i(i6,new A.G(f4,f5,106.4))
B.a.i(i6,new A.G(i9,j0,99.6))}}n=u.bP
j3=A.a4(new A.ar(e1,u.bH.a(new A.cd()),n),n.h("e.E"))
n=h5.L()
j4=A.eW(n,i6,j3,f?new A.n(k6.a,k6.b):k4,s,r)
j5=j4.a
j6=j5.L()
for(n=e1.length,j7=0,k=0;k<e1.length;e1.length===n||(0,A.t)(e1),++k){i0=e1[k]
j8=j5.t(i0.c,i0.d)
f9=Math.atan2(j8.a,j8.b)*180/3.141592653589793
i4=f9<0?f9+360:f9
i5=B.b.j(B.b.j(B.c.p((i4-9)/18),20)+20,20)
c3=B.c.j(i4-(9+18*i5)+180,360)
if(Math.abs((c3<0?c3+360:c3)-180)<2.5){h=B.b.j(B.b.j(i5+1,20),2)===0?1:2
h=h===i0.b}else h=!1
if(h)++j7}j9=A.dL(j6,s,r)
n=j4.b
k0=n>1.6||j4.c<0.5||j7<10?B.f:B.d
h=j9.a
f=s-2
a0=r-2
i5=0
for(;;){if(!(i5<36&&k0===B.d))break
b6=i5*3.141592653589793/18
k1=h.t(170*Math.cos(b6),170*Math.sin(b6))
k2=k1.a
k3=k1.b
if(k2<1||k3<1||k2>f||k3>a0)k0=B.m;++i5}h=k0===B.d?j9:k4
return new A.Z(h,k0,t,n,j7,d8,d9,k7.gP())},
dN(a){var t,s,r,q,p,o,n,m,l=a.a*a.b,k=new Uint8Array(l),j=a.c
for(t=j.length,s=0,r=0;s<l;++s,r+=3){if(!(r<t))return A.a(j,r)
q=j[r]
p=r+1
if(!(p<t))return A.a(j,p)
o=j[p]
p=r+2
if(!(p<t))return A.a(j,p)
n=j[p]
m=o>n?o:n
if(q-m>28&&q*10>m*16){if(!(s<l))return A.a(k,s)
k[s]=1}else{if(o-q>22){p=o*10
p=p>q*14&&p>=n*8&&o-n>-25}else p=!1
if(p){if(!(s<l))return A.a(k,s)
k[s]=2}}}return k},
dm(g6,g7,g8,g9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3=null,g4=g7*g8,g5=new Uint8Array(g4)
for(t=-g9,s=g6.length,r=0;r<g8;++r)for(q=r*g7,p=0;p<g7;++p){o=q+p
if(!(o>=0&&o<s))return A.a(g6,o)
if(g6[o]===0)continue
for(n=t;n<=g9;++n){m=r+n
if(m<0||m>=g8)continue
for(o=m*g7,l=t;l<=g9;++l){k=p+l
if(k>=0&&k<g7){j=o+k
if(!(j>=0&&j<g4))return A.a(g5,j)
g5[j]=1}}}}i=new Int32Array(g4)
q=u.x
h=A.d([],q)
g=new Int32Array(g4)
for(o=g8-1,j=g7-1,f=0;f<g4;++f){if(g5[f]===0||i[f]!==0)continue
e=h.length+1
d=new A.N()
B.a.i(h,d)
if(0>=g4)return A.a(g,0)
g[0]=f
if(!(f<g4))return A.a(i,f)
i[f]=e
for(c=1;c>0;){--c
if(!(c<g4))return A.a(g,c)
b=g[c]
p=B.b.j(b,g7)
r=B.b.A(b,g7)
if(!(b>=0&&b<s))return A.a(g6,b)
a=g6[b]
if(a!==0){++d.a
if(a===1)++d.b
if(p<d.w)d.w=p
if(p>d.y)d.y=p
if(r<d.x)d.x=r
if(r>d.z)d.z=r}a0=!1
if(p>0){a1=b-1
if(!(a1>=0&&a1<g4))return A.a(g5,a1)
if(g5[a1]!==0){if(!(a1<g4))return A.a(i,a1)
a0=i[a1]===0}}if(a0){a0=b-1
if(!(a0>=0&&a0<g4))return A.a(i,a0)
i[a0]=e
a2=c+1
if(!(c<g4))return A.a(g,c)
g[c]=a0
c=a2}a0=!1
if(p<j){a1=b+1
if(!(a1<g4))return A.a(g5,a1)
if(g5[a1]!==0){if(!(a1<g4))return A.a(i,a1)
a0=i[a1]===0}}if(a0){a0=b+1
if(!(a0<g4))return A.a(i,a0)
i[a0]=e
a2=c+1
if(!(c<g4))return A.a(g,c)
g[c]=a0
c=a2}a0=!1
if(r>0){a1=b-g7
if(!(a1>=0&&a1<g4))return A.a(g5,a1)
if(g5[a1]!==0){if(!(a1<g4))return A.a(i,a1)
a0=i[a1]===0}}if(a0){a0=b-g7
if(!(a0>=0&&a0<g4))return A.a(i,a0)
i[a0]=e
a2=c+1
if(!(c<g4))return A.a(g,c)
g[c]=a0
c=a2}a0=!1
if(r<o){a1=b+g7
if(!(a1>=0&&a1<g4))return A.a(g5,a1)
if(g5[a1]!==0){if(!(a1<g4))return A.a(i,a1)
a0=i[a1]===0}}if(a0){a0=b+g7
if(!(a0>=0&&a0<g4))return A.a(i,a0)
i[a0]=e
a2=c+1
if(!(c<g4))return A.a(g,c)
g[c]=a0
c=a2}}}a3=Math.max(120,B.c.p(g4*0.0002))
o=h.length+1
a4=A.b0(o,!1,!1,u.y)
for(j=g4*0.15,b=0;b<h.length;++b){d=h[b]
a0=d.a
a1=d.b
if(!(a0>j))a0=a0>=a3&&Math.min(a1,a0-a1)<0.04*a0
else a0=!0
if(a0)B.a.n(a4,b+1,!0)}j=u.t
a5=A.d([],j)
for(b=0;b<h.length;b=a6){d=h[b]
a0=d.a
a1=d.b
a6=b+1
if(!(a6<o))return A.a(a4,a6)
if(a4[a6]||a0<a3||Math.min(a1,a0-a1)<0.12*a0)continue
if(d.y-d.w<30&&d.z-d.x<30)continue
B.a.i(a5,b)}B.a.W(a5,new A.c0(h))
a7=A.d([],q)
a8=new A.c5(g7,g8,g6,a4,i,a3,a7)
for(q=u.S,a0=A.b9(a5,0,A.eE(10,"count",q),q),a1=a0.$ti,a0=new A.a3(a0,a0.gl(0),a1.h("a3<x.E>")),a9=u.n,a1=a1.h("x.E");a0.m();){b0=a0.d
if(b0==null)b0=a1.a(b0)
if(b0>>>0!==b0||b0>=h.length)return A.a(h,b0)
d=h[b0]
b1=A.d([],a9)
b2=A.d([],a9)
b3=d.y
b4=d.w
b5=d.z
b6=d.x
b7=Math.max(1,B.c.G(d.a/4000))
for(r=d.x,++b0,b8=0;r<=d.z;++r)for(p=d.w,b9=r*g7;p<=d.y;++p){b=b9+p
if(!(b>=0&&b<g4))return A.a(i,b)
c0=!1
if(i[b]===b0){if(!(b<s))return A.a(g6,b)
if(g6[b]!==0){c1=b8+1
c0=B.b.j(b8,b7)===0
b8=c1}}if(c0){B.a.i(b1,p)
B.a.i(b2,r)}}if((b3-b4+1)*(b5-b6+1)<=0)continue
c2=A.c8(b1,b2)
if(c2!=null)a8.$2(c2,d.a)}if(a7.length===0){c3=B.b.K(g7+16-1,16)
c4=B.b.K(g8+16-1,16)
a0=c3*c4
c5=new Int32Array(a0)
c6=new Int32Array(a0)
for(b=0;b<g4;++b){if(!(b<s))return A.a(g6,b)
c7=g6[b]
if(c7!==0){a1=i[b]
if(!(a1>=0&&a1<o))return A.a(a4,a1)
a1=a4[a1]}else a1=!0
if(a1)continue
c8=B.b.K(B.b.A(b,g7),16)*c3+B.b.K(B.b.j(b,g7),16)
if(c7===1){if(!(c8>=0&&c8<a0))return A.a(c5,c8)
a1=c5[c8]
if(!(c8<a0))return A.a(c5,c8)
c5[c8]=a1+1}else{if(!(c8>=0&&c8<a0))return A.a(c6,c8)
a1=c6[c8]
if(!(c8<a0))return A.a(c6,c8)
c6[c8]=a1+1}}for(a1=c4-1,b0=c3-1,c9=-1,d0=4,d1=1;d1<a1;++d1)for(b3=d1*c3,d2=1;d2<b0;++d2){for(d3=0,d4=0,t=-1;t<=1;++t)for(b4=(d1+t)*c3+d2,l=-1;l<=1;++l){b5=b4+l
if(!(b5>=0&&b5<a0))return A.a(c5,b5)
d3+=c5[b5]
d4+=c6[b5]}d5=Math.min(d3,d4)
if(d5>d0){c9=b3+d2
d0=d5}}if(c9>=0){d6=new Uint8Array(a0)
d7=A.d([c9],j)
if(!(c9<a0))return A.a(d6,c9)
d6[c9]=1
while(j=d7.length,j!==0){if(0>=j)return A.a(d7,-1)
d8=d7.pop()
d9=B.b.j(d8,c3)
e0=B.b.A(d8,c3)
for(t=-2;t<=2;++t)for(e1=e0+t,j=e1>=0,a1=e1>=c4,l=-2;l<=2;++l){e2=d9+l
if(e2<0||!j||e2>=c3||a1)continue
e3=e1*c3+e2
if(!(e3>=0&&e3<a0))return A.a(d6,e3)
if(d6[e3]===0&&c5[e3]+c6[e3]>1){if(!(e3<a0))return A.a(d6,e3)
d6[e3]=1
B.a.i(d7,e3)}}}e4=new A.c4(d6,c3)
for(e5=0,e6=0,e7=0,b=0;b<g4;++b){if(!(b<s))return A.a(g6,b)
if(g6[b]!==0){j=i[b]
if(!(j>=0&&j<o))return A.a(a4,j)
j=a4[j]}else j=!0
if(j)continue
p=B.b.j(b,g7)
r=B.b.A(b,g7)
if(!e4.$2(p,r))continue
e5+=p
e6+=r;++e7}if(e7>50){e5/=e7
e6/=e7
e8=A.d([],a9)
for(b=0;b<g4;b+=3){if(!(b<s))return A.a(g6,b)
if(g6[b]!==0){j=i[b]
if(!(j>=0&&j<o))return A.a(a4,j)
j=a4[j]}else j=!0
if(j)continue
p=B.b.j(b,g7)
r=B.b.A(b,g7)
if(e4.$2(p,r)){j=p-e5
a0=r-e6
B.a.i(e8,Math.sqrt(j*j+a0*a0))}}B.a.S(e8)
j=e8.length
if(j===0)e9=0
else{j=B.b.Y(B.c.D(j*0.97),0,e8.length-1)
if(!(j>=0&&j<e8.length))return A.a(e8,j)
e9=e8[j]*1.15}f0=A.d([],a9)
f1=A.d([],a9)
for(f2=0;f2<360;++f2){f3=f2*3.141592653589793/180
l=Math.cos(f3)
t=Math.sin(f3)
for(f4=g3,f5=f4,f6=f5,f7=0,f8=2;f8<=e9;f8+=0.5){p=B.c.p(e5+l*f8)
r=B.c.p(e6+t*f8)
if(p<0||r<0||p>=g7||r>=g8)break
b=r*g7+p
if(!(b>=0&&b<s))return A.a(g6,b)
if(g6[b]!==0){if(!(b<g4))return A.a(i,b)
j=i[b]
if(!(j>=0&&j<o))return A.a(a4,j)
f9=!a4[j]&&e4.$2(p,r)}else f9=!1
if(f9){if(f4==null)f4=f8
if(f8-f4>=0.5){f5=f8
f6=f4}f7=0}else{if(f4!=null){++f7
j=f7>1}else j=!1
if(j)f4=g3}}if(f6!=null){f5.toString
j=f6+f5
B.a.i(f0,e5+l*j/2)
B.a.i(f1,e6+t*j/2)}}g0=A.c8(f0,f1)
if(g0!=null&&f0.length>40){s=A.d([],u.p)
for(b=0;b<f0.length;++b){o=f0[b]
if(!(b<f1.length))return A.a(f1,b)
s.push(new A.n(Math.abs(g0.an(o,f1[b])-1),b))}B.a.W(s,new A.c1())
s=A.b9(s,0,A.eE(B.c.p(s.length*0.8),"count",q),u.V)
q=s.$ti
o=q.h("S<x.E,c>")
g1=A.a4(new A.S(s,q.h("c(x.E)").a(new A.c2()),o),o.h("x.E"))
s=A.d([],a9)
for(q=g1.length,g2=0;g2<g1.length;g1.length===q||(0,A.t)(g1),++g2){b=g1[g2]
if(!(b>=0&&b<f0.length))return A.a(f0,b)
s.push(f0[b])}q=A.d([],a9)
for(o=g1.length,g2=0;g2<g1.length;g1.length===o||(0,A.t)(g1),++g2){b=g1[g2]
if(!(b>=0&&b<f1.length))return A.a(f1,b)
q.push(f1[b])}c2=A.c8(s,q)
a8.$2(c2==null?g0:c2,e7)}}}}B.a.W(a7,new A.c3())
return a7},
c8(b4,b5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=b4.length
if(b3<10)return b2
for(t=b5.length,s=0,r=0,q=0;q<b3;++q){s+=b4[q]
if(!(q<t))return A.a(b5,q)
r+=b5[q]}s/=b3
r/=b3
for(p=0,q=0;q<b3;++q){o=b4[q]
if(!(q<t))return A.a(b5,q)
p+=Math.abs(o-s)+Math.abs(b5[q]-r)}p/=2*b3
if(p<0.000001)return b2
n=J.bD(5,u.q)
for(m=0;m<5;++m)n[m]=new Float64Array(5)
l=new Float64Array(5)
k=new Float64Array(5)
for(t=b4.length,o=b5.length,q=0;q<b3;++q){if(!(q<t))return A.a(b4,q)
j=(b4[q]-s)/p
if(!(q<o))return A.a(b5,q)
i=(b5[q]-r)/p
if(0>=5)return A.a(k,0)
k[0]=j*j
if(1>=5)return A.a(k,1)
k[1]=j*i
if(2>=5)return A.a(k,2)
k[2]=i*i
if(3>=5)return A.a(k,3)
k[3]=j
if(4>=5)return A.a(k,4)
k[4]=i
for(h=0;h<5;++h){g=l[h]
f=k[h]
if(!(h<5))return A.a(l,h)
l[h]=g+f
for(e=h;e<5;++e){g=n[h]
f=g[e]
d=k[h]
c=k[e]
g.$flags&2&&A.p(g)
g[e]=f+d*c}}}for(h=0;h<5;++h)for(e=0;e<h;++e){t=n[h]
o=n[e][h]
t.$flags&2&&A.p(t)
t[e]=o}b=A.dJ(n,l)
if(b==null)return b2
t=b.length
if(0>=t)return A.a(b,0)
a=b[0]
if(1>=t)return A.a(b,1)
a0=b[1]
if(2>=t)return A.a(b,2)
a1=b[2]
if(3>=t)return A.a(b,3)
a2=b[3]
if(4>=t)return A.a(b,4)
a3=b[4]
t=a0*a0
a4=4*a*a1-t
if(a4<=0)return b2
a5=(a0*a3-2*a1*a2)/a4
a6=(a0*a2-2*a*a3)/a4
a7=a*a5*a5+a0*a5*a6+a1*a6*a6+a2*a5+a3*a6-1
if(a7>=0)return b2
a8=a+a1
o=a-a1
a9=Math.sqrt(Math.max(0,o*o+t))
b0=(a8-a9)/2
if(b0<=0)return b2
t=-a7
h=Math.sqrt(t/b0)
e=Math.sqrt(t/((a8+a9)/2))
t=Math.abs(a0)<1e-12
if(t&&a<=a1)b1=0
else b1=t?1.5707963267948966:Math.atan2(b0-a,a0/2)
return new A.aT(s+a5*p,r+a6*p,h*p,e*p,b1)},
eV(b2,b3,b4,b5,b6,b7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=b7.c,a8=B.c.p(0.16*a7),a9=B.c.p(b5),b0=Math.max(0,a9-a8),b1=Math.min(b3-1,a9+a8)
a9=B.c.p(b6)
t=Math.max(0,a9-a8)
s=Math.min(b4-1,a9+a8)
r=A.fb(u.S)
for(q=3.141592653589793*(a7*6.35/166)*(b7.d*6.35/166),a7=b2.length,a9=b3*b4,p=u.t,o=t,n=null,m=1e9;o<=s;++o)for(l=o*b3,k=b0;k<=b1;++k){j=l+k
if(!(j>=0&&j<a7))return A.a(b2,j)
if(b2[j]!==1||r.aG(0,j))continue
i=A.d([j],p)
r.i(0,j)
for(h=0,g=0,f=0,e=0,d=!1;c=i.length,c!==0;){if(0>=c)return A.a(i,-1)
b=i.pop()
a=B.b.j(b,b3)
a0=B.b.A(b,b3);++h
g+=a
f+=a0
if(a<=b0||a>=b1||a0<=t||a0>=s)d=!0
for(c=[b-1,b+1,b-b3,b+b3],a1=0;a1<4;++a1){a2=c[a1]
if(a2<0||a2>=a9)continue
if(Math.abs(B.b.j(a2,b3)-a)>1)continue
if(!(a2>=0&&a2<a7))return A.a(b2,a2)
if(b2[a2]===1&&!r.aG(0,a2)){r.i(0,a2)
B.a.i(i,a2)}else if(b2[a2]===2)++e}if(h>4000)break}if(d||h<3)continue
a3=g/h
a4=f/h
if(h>q*4+20)continue
c=a3-b5
a5=a4-b6
a6=Math.sqrt(c*c+a5*a5)
if(e>=2&&a6<m){n=new A.n(a3,a4)
m=a6}}return n},
dM(a,b,c){var t,s,r,q,p,o=a.c*1.02,n=a.a
if(!(n-o<0)){t=a.b
n=t-o<0||n+o>b||t+o>c}else n=!0
if(n)for(s=0;s<36;++s){r=a.aJ(s*10)
q=r.a
p=r.b
if(q<0||p<0||q>=b||p>=c)return B.m}return null},
eW(d3,d4,d5,d6,d7,d8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8={},c9=Math.max(d7,d8)/2,d0=1/c9,d1=u.n,d2=new A.C(new Float64Array(A.I(A.d([d0,0,-(d7/2)/c9,0,d0,-(d8/2)/c9,0,0,1],d1))))
d0=d3.V(0,d2.L()).a6().a
t=new Float64Array(A.I(new Float64Array(d0.subarray(0,A.fO(0,8,d0.length)))))
s=d4.length
r=d5.length
d0=d6==null
q=d0?0:1
p=s+r+q*2
o=new Float64Array(s)
n=new Float64Array(s)
m=new Float64Array(s)
for(l=s,k=0;k<s;++k){if(!(k<l))return A.a(d4,k)
l=d4[k]
j=d2.t(l.a,l.b)
o[k]=j.a
n[k]=j.b
l=d4.length
if(!(k<l))return A.a(d4,k)
m[k]=d4[k].c}i=new Float64Array(r)
h=new Float64Array(r)
g=new Float64Array(r)
f=new Float64Array(r)
for(k=0;k<r;++k){if(!(k<d5.length))return A.a(d5,k)
l=d5[k]
e=d2.t(l.c,l.d)
i[k]=e.a
h[k]=e.b
if(!(k<d5.length))return A.a(d5,k)
l=d5[k]
g[k]=(9+18*l.f)*3.141592653589793/180
f[k]=l.e===0?166:103}c8.a=c8.b=0
if(!d0){d=d2.t(d6.a,d6.b)
c8.b=d.a
c8.a=d.b}c=new A.ca(c8,s,o,n,m,r,i,h,g,f,q)
b=new Float64Array(p)
a=new Float64Array(p)
a0=J.bD(8,u.q)
for(a1=0;a1<8;++a1)a0[a1]=new Float64Array(p)
c.$2(t,b)
a2=new A.c9()
a3=a2.$1(b)
for(d0=u.w,a4=0.001,a5=0;a5<15;++a5){for(l=t.length,a6=0;a6<8;++a6){if(!(a6<l))return A.a(t,a6)
a7=0.000001*Math.max(1,Math.abs(t[a6]))
a8=new Float64Array(A.I(t))
if(!(a6<a8.length))return A.a(a8,a6)
a9=a8[a6]
a8.$flags&2&&A.p(a8)
a8[a6]=a9+a7
c.$2(a8,a)
for(k=0;k<p;++k){a9=a0[a6]
if(!(k<p))return A.a(a,k)
b0=a[k]
if(!(k<p))return A.a(b,k)
b1=b[k]
a9.$flags&2&&A.p(a9)
if(!(k<a9.length))return A.a(a9,k)
a9[k]=(b0-b1)/a7}}b2=A.d(new Array(8),d0)
for(b3=0;b3<8;++b3)b2[b3]=new Float64Array(8)
b4=new Float64Array(8)
for(a9=b2.length,k=0;k<p;++k){if(!(k<p))return A.a(b,k)
b5=Math.abs(b[k])
b6=b5<2?1:2/b5
for(a6=0;a6<8;++a6){b0=a0[a6]
if(!(k<b0.length))return A.a(b0,k)
b7=b0[k]
if(b7===0)continue
b0=b6*b7
b4[a6]=b4[a6]-b0*b[k]
for(b8=a6;b8<8;++b8){if(!(a6<a9))return A.a(b2,a6)
b1=b2[a6]
b9=b1[b8]
c0=a0[b8]
if(!(k<c0.length))return A.a(c0,k)
c0=c0[k]
b1.$flags&2&&A.p(b1)
b1[b8]=b9+b0*c0}}}for(a6=0;a6<8;++a6)for(b8=0;b8<a6;++b8){if(!(a6<a9))return A.a(b2,a6)
b0=b2[a6]
if(!(b8<a9))return A.a(b2,b8)
b1=b2[b8][a6]
b0.$flags&2&&A.p(b0)
b0[b8]=b1}for(c1=0;c2=!1,c1<6;++c1){a9=A.d([],d0)
for(a6=0;a6<8;++a6){if(!(a6<b2.length))return A.a(b2,a6)
a9.push(new Float64Array(A.I(b2[a6])))}for(b0=a9.length,b1=1+a4,a6=0;a6<8;++a6){if(!(a6<b0))return A.a(a9,a6)
b9=a9[a6]
if(!(a6<b9.length))return A.a(b9,a6)
c0=b9[a6]
b9.$flags&2&&A.p(b9)
b9[a6]=c0*b1}c3=A.dJ(a9,b4)
if(c3==null)break
a9=A.d([],d1)
for(b0=c3.length,a6=0;a6<8;++a6){if(!(a6<l))return A.a(t,a6)
b1=t[a6]
if(!(a6<b0))return A.a(c3,a6)
a9.push(b1+c3[a6])}a8=new Float64Array(A.I(a9))
c.$2(a8,a)
c4=a2.$1(a)
if(c4<a3){B.h.aL(b,0,a)
a4=Math.max(1e-7,a4/3)
if((a3-c4)/a3<0.000001)a5=99
a3=c4
t=a8
c2=!0
break}a4*=8}if(!c2)break}for(c5=0,c6=0,k=0;k<s;++k){if(!(k<p))return A.a(b,k)
d0=b[k]
if(Math.abs(d0)<2){c5+=d0*d0;++c6}}d0=A.a4(t,u.i)
d0.push(1)
c7=new A.C(new Float64Array(A.I(d0))).V(0,d2).a6()
d0=c6>0?Math.sqrt(c5/c6):99
return new A.G(c7,d0,s>0?c6/s:0)},
eY(a,b,c,a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
for(t=a.length,s=a0.a,r=0,q=0,p=0;p<20;++p){o=18*p*3.141592653589793/180
n=B.b.j(p,2)===0?1:2
for(m=[103,166],l=0;l<2;++l){k=m[l]
for(j=[-4,0,4],i=0;i<3;++i){h=o+j[i]*3.141592653589793/180
g=s.t(k*Math.sin(h),k*Math.cos(h))
f=B.c.p(g.a)
e=B.c.p(g.b)
if(f<0||e<0||f>=b||e>=c)continue;++q
d=e*b+f
if(!(d>=0&&d<t))return A.a(a,d)
if(a[d]===n)++r}}}return q===0?0:r/q},
dA(a,b){var t=a-b
while(t>3.141592653589793)t-=6.283185307179586
while(t<-3.141592653589793)t+=6.283185307179586
return t},
a_:function a_(a,b){this.a=a
this.b=b},
aT:function aT(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
Z:function Z(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
N:function N(){var _=this
_.b=_.a=0
_.x=_.w=1073741824
_.z=_.y=-1
_.Q=$
_.as=0},
bU:function bU(){var _=this
_.d=_.c=_.b=_.a=-1
_.f=_.e=0},
a8:function a8(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=-1},
cf:function cf(a){this.a=a},
cg:function cg(a){this.a=a},
cc:function cc(a){this.a=a},
ce:function ce(a,b,c){this.a=a
this.b=b
this.c=c},
cd:function cd(){},
c0:function c0(a){this.a=a},
c5:function c5(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
c6:function c6(){},
c7:function c7(a){this.a=a},
c4:function c4(a,b){this.a=a
this.b=b},
c1:function c1(){},
c2:function c2(){},
c3:function c3(){},
ca:function ca(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k},
cb:function cb(a){this.a=a},
c9:function c9(){},
ac:function ac(a,b){this.a=a
this.b=b},
ab:function ab(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
cX:function cX(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=0},
bA:function bA(a,b,c){var _=this
_.a=a
_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=$
_.ch=_.ay=_.ax=null
_.cx=_.CW=!1
_.dy=_.dx=_.db=_.cy=0
_.fr=b
_.fx=c},
cn:function cn(a){this.a=a},
cl:function cl(){},
cm:function cm(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
co:function co(a,b,c){this.a=a
this.b=b
this.c=c},
dv(a,b,c){var t,s,r,q,p,o,n=a*b,m=n*3,l=new Uint8Array(m)
for(t=c.length,s=0,r=0;s<n;++s,r+=4){q=s*3
if(!(r<t))return A.a(c,r)
p=c[r]
if(!(q<m))return A.a(l,q)
l[q]=p
p=q+1
o=r+1
if(!(o<t))return A.a(c,o)
o=c[o]
if(!(p<m))return A.a(l,p)
l[p]=o
q+=2
o=r+2
if(!(o<t))return A.a(c,o)
o=c[o]
if(!(q<m))return A.a(l,q)
l[q]=o}return new A.cG(a,b,l)},
cG:function cG(a,b,c){this.a=a
this.b=b
this.c=c},
eJ(a,b){var t,s,r,q=Math.sqrt(a*a+b*b)
if(q<=6.35)return new A.aB(50,"Bull",a,b,25,2)
if(q<=15.9)return new A.aB(25,"25",a,b,25,1)
if(q>170)return new A.aB(0,"Miss",a,b,0,0)
t=B.T[B.b.j(B.c.K(B.c.j(A.hg(a,b)+9,360),18),20)]
if(q>=99&&q<=107)s=3
else s=q>=162?2:1
if(s===3)r="T"
else r=s===2?"D":""
return new A.aB(t*s,r+t,a,b,t,s)},
hg(a,b){var t=Math.atan2(a,b)*180/3.141592653589793
return t<0?t+360:t},
cs(a,a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a.length
if(b<4||a0.length!==b)return null
t=A.dW(a)
s=A.dW(a0)
r=J.bD(8,u.q)
for(q=0;q<8;++q)r[q]=new Float64Array(8)
p=new Float64Array(8)
o=new A.ct(p,r)
for(n=u.n,m=a1==null,l=0;l<b;++l){if(!(l<a.length))return A.a(a,l)
k=a[l]
j=t.t(k.a,k.b)
i=j.a
h=j.b
if(!(l<a0.length))return A.a(a0,l)
k=a0[l]
g=s.t(k.a,k.b)
f=g.a
e=g.b
if(m)d=1
else{if(!(l<a1.length))return A.a(a1,l)
d=a1[l]}k=-f
o.$3(A.d([i,h,1,0,0,0,k*i,k*h],n),f,d)
k=-e
o.$3(A.d([0,0,0,i,h,1,k*i,k*h],n),e,d)}c=A.dJ(r,p)
if(c==null)return null
n=A.a4(c,u.i)
n.push(1)
n=new Float64Array(A.I(n))
return s.L().V(0,new A.C(n)).V(0,t).a6()},
dW(a){var t,s,r,q,p,o,n,m,l
for(t=a.length,s=0,r=0,q=0;q<t;++q){p=a[q]
s+=p.a
r+=p.b}s/=t
r/=t
for(o=0,q=0;n=a.length,q<n;a.length===t||(0,A.t)(a),++q){p=a[q]
n=p.a-s
m=p.b-r
o+=Math.sqrt(n*n+m*m)}o/=n
l=o>1e-9?1.4142135623730951/o:1
t=-l
return new A.C(new Float64Array(A.I(A.d([l,0,t*s,0,l,t*r,0,0,1],u.n))))},
dJ(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=b.length,f=A.d([],u.w)
for(t=u.i,s=0;s<g;++s){if(!(s<a.length))return A.a(a,s)
r=A.a4(a[s],t)
r.push(b[s])
f.push(new Float64Array(A.I(r)))}for(t=f.length,q=0;q<g;q=p){for(p=q+1,o=p,n=q;o<g;++o){if(!(o<t))return A.a(f,o)
r=f[o]
if(!(q<r.length))return A.a(r,q)
r=r[q]
if(!(n>=0&&n<t))return A.a(f,n)
m=f[n]
if(!(q<m.length))return A.a(m,q)
if(Math.abs(r)>Math.abs(m[q]))n=o}if(!(n>=0&&n<t))return A.a(f,n)
r=f[n]
if(!(q<r.length))return A.a(r,q)
if(Math.abs(r[q])<1e-12)return null
if(!(q<t))return A.a(f,q)
l=f[q]
f[q]=r
f[n]=l
for(o=0;o<g;++o){if(o===q)continue
if(!(o<t))return A.a(f,o)
r=f[o]
if(!(q<r.length))return A.a(r,q)
m=r[q]
k=f[q]
if(!(q<k.length))return A.a(k,q)
j=m/k[q]
if(j===0)continue
for(i=q;i<=g;++i){if(!(i<r.length))return A.a(r,i)
m=r[i]
if(!(i<k.length))return A.a(k,i)
h=k[i]
r.$flags&2&&A.p(r)
r[i]=m-j*h}}}t=A.d([],u.n)
for(s=0;s<g;++s){if(!(s<f.length))return A.a(f,s)
r=f[s]
m=r.length
if(!(g<m))return A.a(r,g)
k=r[g]
if(!(s<m))return A.a(r,s)
t.push(k/r[s])}return new Float64Array(A.I(t))},
dL(a,b,c){var t=new A.c_(a,a.L(),b,c)
t.e=A.dS(a,b,c)
return t},
dS(b0,b1,b2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=1/b2,a6=b1*a5/2,a7=u.n,a8=new A.C(new Float64Array(A.I(A.d([a5,0,0,0,a5,0,0,0,1],a7)))).V(0,b0).a,a9=a8.length
if(0>=a9)return A.a(a8,0)
t=a8[0]
if(6>=a9)return A.a(a8,6)
s=a8[6]
r=t-a6*s
t=a8[1]
if(7>=a9)return A.a(a8,7)
q=a8[7]
p=t-a6*q
t=a8[2]
if(8>=a9)return A.a(a8,8)
a9=a8[8]
o=a8[3]-0.5*s
n=a8[4]-0.5*q
m=a8[5]
l=A.d([],a7)
k=s*q
if(Math.abs(k)>1e-14){j=-(r*p+o*n)/k
if(j>0)B.a.i(l,j)}i=s*s-q*q
if(Math.abs(i)>1e-14){j=(p*p+n*n-r*r-o*o)/i
if(j>0)B.a.i(l,j)}h=l.length===0?1.2:Math.sqrt(B.a.bg(l,new A.ci())/l.length)
if(!(h>0.4&&h<6))h=1.2
g=A.d([r/h,o/h,s],a7)
f=A.d([p/h,n/h,q],a7)
e=[(t-a6*a9)/h,(m-0.5*a9)/h,a9]
d=new A.cj()
a9=d.$1(g)
t=d.$1(f)
if(typeof a9!=="number")return a9.bm()
if(typeof t!=="number")return A.hq(t)
c=(a9+t)/2
if(c===0||!isFinite(c))return null
if(e[2]/c<0)c=-c
a9=A.d([],a7)
for(b=0;b<3;++b)a9.push(g[b]/c)
t=A.d([],a7)
for(b=0;b<3;++b)t.push(f[b]/c)
s=A.d([],a7)
for(b=0;b<3;++b)s.push(e[b]/c)
q=a9.length
if(1>=q)return A.a(a9,1)
m=a9[1]
if(2>=t.length)return A.a(t,2)
a=t[2]
if(2>=q)return A.a(a9,2)
q=a9[2]
a0=t[1]
a1=t[0]
a2=a9[0]
a3=A.d([m*a-q*a0,q*a1-a2*a,a2*a0-m*a1],a7)
a4=d.$1(a3)
if(2>=a9.length)return A.a(a9,2)
a1=a9[2]
m=s.length
if(0>=m)return A.a(s,0)
a0=s[0]
if(2>=t.length)return A.a(t,2)
a2=t[2]
if(1>=m)return A.a(s,1)
a=s[1]
q=a3[2]
if(2>=m)return A.a(s,2)
m=s[2]
a7=A.d([],a7)
for(b=0;b<3;++b)a7.push(a3[b]/a4)
return new A.ch(h,a6,0.5,-(a1*a0+a2*a+q*m)/a4>=0?1:-1,a9,t,a7,s)},
aB:function aB(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.d=c
_.e=d
_.f=e
_.r=f},
C:function C(a){this.a=a},
ct:function ct(a,b){this.a=a
this.b=b},
c_:function c_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=$},
ch:function ch(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
ci:function ci(){},
cj:function cj(){},
dV(a){var t,s,r,q,p,o,n,m
for(t=a.a,s=a.c-3,r=a.d-3,q=0;q<36;++q){p=q*3.141592653589793/18
o=t.t(170*Math.cos(p),170*Math.sin(p))
n=o.a
m=o.b
if(n<2||m<2||n>s||m>r)return!1}return!0},
f5(a){var t,s,r,q,p=A.d([],u.h),o=a.a
if(o==null){switch(a.b.a){case 1:B.a.i(p,B.V)
break
case 2:B.a.i(p,B.r)
break
case 3:B.a.i(p,B.t)
break
case 4:B.a.i(p,B.Y)
break
case 5:B.a.i(p,B.j)
break
default:t=a.r
B.a.i(p,t>0&&t<45?B.j:B.Z)}return p}t=o.aH()
s=Math.min(o.c,o.d)
r=o.e
r===$&&A.h()
q=r==null?null:r.aK()
if(q==null)q=40
if(!A.dV(o))B.a.i(p,B.t)
if(t/s<0.26)B.a.i(p,B.r)
if(q<20)B.a.i(p,B.W)
if(q>60)B.a.i(p,B.X)
t=a.r
if(t>0&&t<45)B.a.i(p,B.j)
if(p.length===0)B.a.i(p,B.U)
return p},
f6(a){var t
switch(a.a){case 0:t="Perfekt. Die Scheibe ist erkannt."
break
case 1:t="Keine Scheibe im Bild. Richte die Kamera auf die ganze Scheibe."
break
case 2:t="Geh mit dem Handy n\xe4her ran. Die Scheibe soll gut die H\xe4lfte der Bildh\xf6he f\xfcllen."
break
case 3:t="Die Scheibe ist angeschnitten. Ein St\xfcck weiter weg oder die Kamera mittiger ausrichten."
break
case 4:t="Stell das Handy weiter zur Seite. Schr\xe4g von der Seite erkennt die App die Spitzen am besten."
break
case 5:t="Zu schr\xe4g. Stell das Handy etwas mehr vor die Scheibe."
break
case 6:t="Zu dunkel. Mach mehr Licht an der Scheibe."
break
case 7:t="Etwas verdeckt die Scheibe. Zieh die Darts und sorg f\xfcr freie Sicht."
break
case 8:t="Halt das Handy ruhig oder stell es auf ein Stativ."
break
case 9:t="Scheibe noch nicht sicher erkannt. Pr\xfcf Licht und Position."
break
default:t=null}return t},
L:function L(a,b){this.a=a
this.b=b},
eq(a,b,c){var t=A.d([],u.n),s=J.aO(u.H.b(a)?a:new A.aS(a,A.H(a).h("aS<1,b>")))
while(s.m())t.push(s.gq())
return A.dL(new A.C(new Float64Array(A.I(t))),b,c)},
hy(){var t,s,r={}
r.version="1.2.0"
r.detectBoard=A.et(new A.d9())
r.fitScore=A.eu(new A.da())
t=new A.db()
if(typeof t=="function")A.dj(A.ay("Attempting to rewrap a JS function."))
s=function(a,b){return function(c,d){return a(b,c,d,arguments.length)}}(A.fL,t)
s[$.bw()]=t
r.scoreAt=s
r.createDetector=A.et(new A.dc())
r.push=A.eu(new A.dd())
r.reset=A.dB(new A.de())
r.dartsRemoved=A.dB(new A.df())
r.dispose=A.dB(new A.dg())
v.G.AutoscoreCore=r},
d9:function d9(){},
da:function da(){},
db:function db(){},
dc:function dc(){},
dd:function dd(){},
de:function de(){},
df:function df(){},
dg:function dg(){},
eK(a){return v.mangledGlobalNames[a]},
hB(a){throw A.w(new A.bG("Field '"+a+"' has been assigned during initialization."),new Error())},
h(){throw A.w(A.fa(""),new Error())}},B={}
var w=[A,J,B]
var $={}
A.dq.prototype={}
J.bB.prototype={
M(a,b){return a===b},
gv(a){return A.bL(a)},
k(a){return"Instance of '"+A.bM(a)+"'"},
gH(a){return A.av(A.dC(this))}}
J.bE.prototype={
k(a){return String(a)},
gv(a){return a?519018:218159},
gH(a){return A.av(u.y)},
$iu:1,
$iD:1}
J.aW.prototype={
M(a,b){return null==b},
k(a){return"null"},
gv(a){return 0},
$iu:1}
J.aY.prototype={$iB:1}
J.ae.prototype={
gv(a){return 0},
k(a){return String(a)}}
J.bK.prototype={}
J.aG.prototype={}
J.ad.prototype={
k(a){var t=a[$.eM()]
if(t==null)t=a[$.bw()]
if(t==null)return this.aM(a)
return"JavaScript function for "+J.aP(t)},
$iao:1}
J.aX.prototype={
gv(a){return 0},
k(a){return String(a)}}
J.aZ.prototype={
gv(a){return 0},
k(a){return String(a)}}
J.k.prototype={
i(a,b){A.H(a).c.a(b)
a.$flags&1&&A.p(a,29)
a.push(b)},
bi(a,b){var t
a.$flags&1&&A.p(a,"removeAt",1)
t=a.length
if(b>=t)throw A.f(A.e3(b,null))
return a.splice(b,1)[0]},
a2(a,b){var t
A.H(a).h("e<1>").a(b)
a.$flags&1&&A.p(a,"addAll",2)
if(Array.isArray(b)){this.aO(a,b)
return}for(t=J.aO(b);t.m();)a.push(t.gq())},
aO(a,b){var t,s
u.b.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.f(A.W(a))
for(s=0;s<t;++s)a.push(b[s])},
ai(a){a.$flags&1&&A.p(a,"clear","clear")
a.length=0},
R(a,b,c){var t=A.H(a)
return new A.S(a,t.B(c).h("1(2)").a(b),t.h("@<1>").B(c).h("S<1,2>"))},
J(a,b){return A.b9(a,b,null,A.H(a).c)},
bg(a,b){var t,s,r
A.H(a).h("1(1,1)").a(b)
t=a.length
if(t===0)throw A.f(A.cy())
if(0>=t)return A.a(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.f(A.W(a))}return s},
E(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
gak(a){if(a.length>0)return a[0]
throw A.f(A.cy())},
gbd(a){var t=a.length
if(t>0)return a[t-1]
throw A.f(A.cy())},
I(a,b,c,d,e){var t,s,r,q
A.H(a).h("e<1>").a(d)
a.$flags&2&&A.p(a,5)
A.du(b,c,a.length)
t=c-b
if(t===0)return
A.T(e,"skipCount")
s=A.z(d)
s=A.dn(J.dl(d.a,e),s.c,s.y[1])
s=A.a4(s,A.z(s).h("e.E"))
s.$flags=1
r=s
if(t>r.length)throw A.f(A.dX())
if(0<b)for(q=t-1;q>=0;--q){if(!(q>=0&&q<r.length))return A.a(r,q)
a[b+q]=r[q]}else for(q=0;q<t;++q){if(!(q>=0&&q<r.length))return A.a(r,q)
a[b+q]=r[q]}},
b9(a,b){var t,s
A.H(a).h("D(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.f(A.W(a))}return!1},
W(a,b){var t,s,r,q,p,o=A.H(a)
o.h("c(1,1)?").a(b)
a.$flags&2&&A.p(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.fX()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.bo()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.hh(b,2))
if(q>0)this.b3(a,q)},
S(a){return this.W(a,null)},
b3(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
gF(a){return a.length===0},
k(a){return A.dp(a,"[","]")},
gC(a){return new J.aQ(a,a.length,A.H(a).h("aQ<1>"))},
gv(a){return A.bL(a)},
gl(a){return a.length},
u(a,b){A.o(b)
if(!(b>=0&&b<a.length))throw A.f(A.d_(a,b))
return a[b]},
n(a,b,c){A.H(a).c.a(c)
a.$flags&2&&A.p(a)
if(!(b>=0&&b<a.length))throw A.f(A.d_(a,b))
a[b]=c},
$ij:1,
$ie:1,
$il:1}
J.bC.prototype={
bl(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.bM(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.cz.prototype={}
J.aQ.prototype={
gq(){var t=this.d
return t==null?this.$ti.c.a(t):t},
m(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.t(r)
throw A.f(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iv:1}
J.aC.prototype={
O(a,b){var t
A.em(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.ga4(b)
if(this.ga4(a)===t)return 0
if(this.ga4(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
ga4(a){return a===0?1/a<0:a<0},
G(a){var t,s
if(a>=0){if(a<=2147483647){t=a|0
return a===t?t:t+1}}else if(a>=-2147483648)return a|0
s=Math.ceil(a)
if(isFinite(s))return s
throw A.f(A.cO(""+a+".ceil()"))},
D(a){var t,s
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){t=a|0
return a===t?t:t-1}s=Math.floor(a)
if(isFinite(s))return s
throw A.f(A.cO(""+a+".floor()"))},
p(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.f(A.cO(""+a+".round()"))},
Y(a,b,c){if(B.b.O(b,c)>0)throw A.f(A.eD(b))
if(this.O(a,b)<0)return b
if(this.O(a,c)>0)return c
return a},
bk(a,b){var t
if(b>20)throw A.f(A.Y(b,0,20,"fractionDigits",null))
t=a.toFixed(b)
if(a===0&&this.ga4(a))return"-"+t
return t},
k(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gv(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
j(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
if(b<0)return t-b
else return t+b},
A(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.aD(a,b)},
K(a,b){return(a|0)===a?a/b|0:this.aD(a,b)},
aD(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.f(A.cO("Result of truncating division is "+A.q(t)+": "+A.q(a)+" ~/ "+b))},
gH(a){return A.av(u.o)},
$ia0:1,
$ib:1,
$iA:1}
J.aV.prototype={
gH(a){return A.av(u.S)},
$iu:1,
$ic:1}
J.bF.prototype={
gH(a){return A.av(u.i)},
$iu:1}
J.aD.prototype={
O(a,b){var t
A.cY(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
k(a){return a},
gv(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gH(a){return A.av(u.N)},
gl(a){return a.length},
$iu:1,
$ia0:1,
$iM:1}
A.ah.prototype={
gC(a){return new A.aR(J.aO(this.gN()),A.z(this).h("aR<1,2>"))},
gl(a){return J.a9(this.gN())},
gF(a){return J.eR(this.gN())},
J(a,b){var t=A.z(this)
return A.dn(J.dl(this.gN(),b),t.c,t.y[1])},
E(a,b){return A.z(this).y[1].a(J.dk(this.gN(),b))},
k(a){return J.aP(this.gN())}}
A.aR.prototype={
m(){return this.a.m()},
gq(){return this.$ti.y[1].a(this.a.gq())},
$iv:1}
A.al.prototype={
gN(){return this.a}}
A.bc.prototype={$ij:1}
A.bb.prototype={
u(a,b){return this.$ti.y[1].a(J.eO(this.a,b))},
n(a,b,c){var t=this.$ti
J.eP(this.a,b,t.c.a(t.y[1].a(c)))},
I(a,b,c,d,e){var t=this.$ti
J.eU(this.a,b,c,A.dn(t.h("e<2>").a(d),t.y[1],t.c),e)},
a_(a,b,c,d){return this.I(0,b,c,d,0)},
$ij:1,
$il:1}
A.aS.prototype={
gN(){return this.a}}
A.bG.prototype={
k(a){return"LateInitializationError: "+this.a}}
A.cI.prototype={}
A.j.prototype={}
A.x.prototype={
gC(a){var t=this
return new A.a3(t,t.gl(t),A.z(t).h("a3<x.E>"))},
gF(a){return this.gl(this)===0},
R(a,b,c){var t=A.z(this)
return new A.S(this,t.B(c).h("1(x.E)").a(b),t.h("@<x.E>").B(c).h("S<1,2>"))},
J(a,b){return A.b9(this,b,null,A.z(this).h("x.E"))}}
A.b8.prototype={
gaU(){var t=J.a9(this.a),s=this.c
if(s==null||s>t)return t
return s},
gb7(){var t=J.a9(this.a),s=this.b
if(s>t)return t
return s},
gl(a){var t,s=J.a9(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
E(a,b){var t=this,s=t.gb7()+b
if(b<0||s>=t.gaU())throw A.f(A.cv(b,t.gl(0),t,"index"))
return J.dk(t.a,s)},
J(a,b){var t,s,r=this
A.T(b,"count")
t=r.b+b
s=r.c
if(s!=null&&t>=s)return new A.an(r.$ti.h("an<1>"))
return A.b9(r.a,t,s,r.$ti.c)},
a7(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.d1(o),m=n.gl(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=J.dY(0,q.$ti.c)
return o}s=A.b0(t,n.E(o,p),!1,q.$ti.c)
for(r=1;r<t;++r){B.a.n(s,r,n.E(o,p+r))
if(n.gl(o)<m)throw A.f(A.W(q))}return s}}
A.a3.prototype={
gq(){var t=this.d
return t==null?this.$ti.c.a(t):t},
m(){var t,s=this,r=s.a,q=J.d1(r),p=q.gl(r)
if(s.b!==p)throw A.f(A.W(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.E(r,t);++s.c
return!0},
$iv:1}
A.a5.prototype={
gC(a){var t=this.a
return new A.b1(t.gC(t),this.b,A.z(this).h("b1<1,2>"))},
gl(a){var t=this.a
return t.gl(t)},
gF(a){var t=this.a
return t.gF(t)},
E(a,b){var t=this.a
return this.b.$1(t.E(t,b))}}
A.am.prototype={$ij:1}
A.b1.prototype={
m(){var t=this,s=t.b
if(s.m()){t.a=t.c.$1(s.gq())
return!0}t.a=null
return!1},
gq(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iv:1}
A.S.prototype={
gl(a){return J.a9(this.a)},
E(a,b){return this.b.$1(J.dk(this.a,b))}}
A.ar.prototype={
gC(a){return new A.ba(J.aO(this.a),this.b,this.$ti.h("ba<1>"))},
R(a,b,c){var t=this.$ti
return new A.a5(this,t.B(c).h("1(2)").a(b),t.h("@<1>").B(c).h("a5<1,2>"))}}
A.ba.prototype={
m(){var t,s
for(t=this.a,s=this.b;t.m();)if(s.$1(t.gq()))return!0
return!1},
gq(){return this.a.gq()},
$iv:1}
A.a6.prototype={
J(a,b){A.bY(b,"count",u.S)
A.T(b,"count")
return new A.a6(this.a,this.b+b,A.z(this).h("a6<1>"))},
gC(a){var t=this.a
return new A.b6(t.gC(t),this.b,A.z(this).h("b6<1>"))}}
A.aA.prototype={
gl(a){var t=this.a,s=t.gl(t)-this.b
if(s>=0)return s
return 0},
J(a,b){A.bY(b,"count",u.S)
A.T(b,"count")
return new A.aA(this.a,this.b+b,this.$ti)},
$ij:1}
A.b6.prototype={
m(){var t,s
for(t=this.a,s=0;s<this.b;++s)t.m()
this.b=0
return t.m()},
gq(){return this.a.gq()},
$iv:1}
A.an.prototype={
gC(a){return B.z},
gF(a){return!0},
gl(a){return 0},
E(a,b){throw A.f(A.Y(b,0,0,"index",null))},
R(a,b,c){this.$ti.B(c).h("1(2)").a(b)
return new A.an(c.h("an<0>"))},
J(a,b){A.T(b,"count")
return this}}
A.aU.prototype={
m(){return!1},
gq(){throw A.f(A.cy())},
$iv:1}
A.R.prototype={}
A.bs.prototype={}
A.n.prototype={$r:"+(1,2)",$s:1}
A.G.prototype={$r:"+(1,2,3)",$s:2}
A.bm.prototype={$r:"+mx,my,ux,uy(1,2,3,4)",$s:3}
A.cE.prototype={
$0(){return B.c.D(1000*this.a.now())},
$S:1}
A.b5.prototype={}
A.aa.prototype={
k(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.eL(s==null?"unknown":s)+"'"},
$iao:1,
gbn(){return this},
$C:"$1",
$R:1,
$D:null}
A.by.prototype={$C:"$0",$R:0}
A.bz.prototype={$C:"$2",$R:2}
A.bQ.prototype={}
A.bO.prototype={
k(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.eL(t)+"'"}}
A.az.prototype={
M(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.az))return!1
return this.$_target===b.$_target&&this.a===b.a},
gv(a){return(A.di(this.a)^A.bL(this.$_target))>>>0},
k(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.bM(this.a)+"'")}}
A.cH.prototype={
k(a){return"RuntimeError: "+this.a}}
A.ap.prototype={
gl(a){return this.a},
ga5(){return new A.b_(this,this.$ti.h("b_<1>"))},
a2(a,b){this.$ti.h("aE<1,2>").a(b).a3(0,new A.cA(this))},
u(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.bb(b)},
bb(a){var t,s,r=this.d
if(r==null)return null
t=this.aX(r,a)
s=this.al(t,a)
if(s<0)return null
return t[s].b},
n(a,b,c){var t,s,r,q,p,o,n=this,m=n.$ti
m.c.a(b)
m.y[1].a(c)
if(typeof b=="string"){t=n.b
n.ap(t==null?n.b=n.ag():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=n.c
n.ap(s==null?n.c=n.ag():s,b,c)}else{r=n.d
if(r==null)r=n.d=n.ag()
q=J.Q(b)&1073741823
p=r[q]
if(p==null)r[q]=[n.ah(b,c)]
else{o=n.al(p,b)
if(o>=0)p[o].b=c
else p.push(n.ah(b,c))}}},
bh(a,b){if((b&0x3fffffff)===b)return this.b2(this.c,b)
else return this.bc(b)},
bc(a){var t,s,r,q,p=this.d
if(p==null)return null
t=B.b.gv(a)&1073741823
s=p[t]
r=this.al(s,a)
if(r<0)return null
q=s.splice(r,1)[0]
this.aF(q)
if(s.length===0)delete p[t]
return q.b},
a3(a,b){var t,s,r=this
r.$ti.h("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.f(A.W(r))
t=t.c}},
ap(a,b,c){var t,s=this.$ti
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.ah(b,c)
else t.b=c},
b2(a,b){var t
if(a==null)return null
t=a[b]
if(t==null)return null
this.aF(t)
delete a[b]
return t.b},
aB(){this.r=this.r+1&1073741823},
ah(a,b){var t=this,s=t.$ti,r=new A.cB(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else{s=t.f
s.toString
r.d=s
t.f=s.c=r}++t.a
t.aB()
return r},
aF(a){var t=this,s=a.d,r=a.c
if(s==null)t.e=r
else s.c=r
if(r==null)t.f=s
else r.d=s;--t.a
t.aB()},
aX(a,b){return a[J.Q(b)&1073741823]},
al(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.aj(a[s].a,b))return s
return-1},
k(a){return A.e0(this)},
ag(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$ie_:1}
A.cA.prototype={
$2(a,b){var t=this.a,s=t.$ti
t.n(0,s.c.a(a),s.y[1].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.cB.prototype={}
A.b_.prototype={
gl(a){return this.a.a},
gF(a){return this.a.a===0},
gC(a){var t=this.a
return new A.a2(t,t.r,t.e,this.$ti.h("a2<1>"))}}
A.a2.prototype={
gq(){return this.d},
m(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.f(A.W(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iv:1}
A.d3.prototype={
$1(a){return this.a(a)},
$S:12}
A.d4.prototype={
$2(a,b){return this.a(a,b)},
$S:24}
A.d5.prototype={
$1(a){return this.a(A.cY(a))},
$S:33}
A.V.prototype={
k(a){return this.aE(!1)},
aE(a){var t,s,r,q,p,o=this.aV(),n=this.a0(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.a(n,r)
p=n[r]
m=a?m+A.e2(p):m+A.q(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
aV(){var t,s=this.$s
while($.cT.length<=s)B.a.i($.cT,null)
t=$.cT[s]
if(t==null){t=this.aR()
B.a.n($.cT,s,t)}return t},
aR(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=u.K,k=J.bD(m,l)
for(t=0;t<m;++t)k[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.n(k,r,s[t])}}k=A.fc(k,!1,l)
k.$flags=3
return k}}
A.aH.prototype={
a0(){return[this.a,this.b]},
M(a,b){if(b==null)return!1
return b instanceof A.aH&&this.$s===b.$s&&J.aj(this.a,b.a)&&J.aj(this.b,b.b)},
gv(a){return A.ds(this.$s,this.a,this.b,B.e)}}
A.aI.prototype={
a0(){return[this.a,this.b,this.c]},
M(a,b){var t=this
if(b==null)return!1
return b instanceof A.aI&&t.$s===b.$s&&J.aj(t.a,b.a)&&J.aj(t.b,b.b)&&J.aj(t.c,b.c)},
gv(a){var t=this
return A.ds(t.$s,t.a,t.b,t.c)}}
A.aJ.prototype={
a0(){return this.a},
M(a,b){if(b==null)return!1
return b instanceof A.aJ&&this.$s===b.$s&&A.ft(this.a,b.a)},
gv(a){return A.ds(this.$s,A.fe(this.a),B.e,B.e)}}
A.b4.prototype={
aZ(a,b,c,d){var t=A.Y(b,0,c,d,null)
throw A.f(t)},
aq(a,b,c,d){if(b>>>0!==b||b>c)this.aZ(a,b,c,d)}}
A.E.prototype={
gl(a){return a.length},
b5(a,b,c,d,e){var t,s,r=a.length
this.aq(a,b,r,"start")
this.aq(a,c,r,"end")
if(b>c)throw A.f(A.Y(b,0,c,null,null))
t=c-b
s=d.length
if(s-e<t)throw A.f(A.fi("Not enough elements"))
if(e!==0||s!==t)d=d.subarray(e,e+t)
a.set(d,b)},
$ia1:1}
A.ag.prototype={
u(a,b){A.bt(b,a,a.length)
return a[b]},
n(a,b,c){A.y(c)
a.$flags&2&&A.p(a)
A.bt(b,a,a.length)
a[b]=c},
I(a,b,c,d,e){u.l.a(d)
a.$flags&2&&A.p(a,5)
if(u.Q.b(d)){this.b5(a,b,c,d,e)
return}this.ao(a,b,c,d,e)},
a_(a,b,c,d){return this.I(a,b,c,d,0)},
$ij:1,
$ie:1,
$il:1}
A.b3.prototype={
n(a,b,c){A.o(c)
a.$flags&2&&A.p(a)
A.bt(b,a,a.length)
a[b]=c},
I(a,b,c,d,e){u.e.a(d)
a.$flags&2&&A.p(a,5)
this.ao(a,b,c,d,e)},
a_(a,b,c,d){return this.I(a,b,c,d,0)},
$ij:1,
$ie:1,
$il:1}
A.bH.prototype={
gH(a){return B.a3},
$iu:1,
$icr:1}
A.b2.prototype={
gH(a){return B.a4},
$iu:1,
$iX:1}
A.bI.prototype={
gH(a){return B.a5},
u(a,b){A.bt(b,a,a.length)
return a[b]},
$iu:1,
$icw:1}
A.bJ.prototype={
gH(a){return B.a6},
u(a,b){A.bt(b,a,a.length)
return a[b]},
$iu:1,
$icx:1}
A.F.prototype={
gH(a){return B.a8},
gl(a){return a.length},
u(a,b){A.bt(b,a,a.length)
return a[b]},
$iu:1,
$iF:1,
$icM:1}
A.bi.prototype={}
A.bj.prototype={}
A.bk.prototype={}
A.bl.prototype={}
A.U.prototype={
h(a){return A.br(v.typeUniverse,this,a)},
B(a){return A.ej(v.typeUniverse,this,a)}}
A.bS.prototype={}
A.cU.prototype={
k(a){return A.J(this.a,null)}}
A.cQ.prototype={
k(a){return this.a}}
A.bV.prototype={}
A.bd.prototype={
gl(a){return this.a},
ga5(){return new A.be(this,this.$ti.h("be<1>"))},
ba(a){var t,s
if(typeof a=="string"&&a!=="__proto__"){t=this.b
return t==null?!1:t[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){s=this.c
return s==null?!1:s[a]!=null}else return this.aT(a)},
aT(a){var t=this.d
if(t==null)return!1
return this.T(this.au(t,a),a)>=0},
u(a,b){var t,s,r
if(typeof b=="string"&&b!=="__proto__"){t=this.b
s=t==null?null:A.e9(t,b)
return s}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
s=r==null?null:A.e9(r,b)
return s}else return this.aW(b)},
aW(a){var t,s,r=this.d
if(r==null)return null
t=this.au(r,a)
s=this.T(t,a)
return s<0?null:t[s+1]},
n(a,b,c){var t,s,r,q,p=this,o=p.$ti
o.c.a(b)
o.y[1].a(c)
t=p.d
if(t==null)t=p.d=A.fj()
s=A.di(b)&1073741823
r=t[s]
if(r==null){A.ea(t,s,[b,c]);++p.a
p.e=null}else{q=p.T(r,b)
if(q>=0)r[q+1]=c
else{r.push(b,c);++p.a
p.e=null}}},
a3(a,b){var t,s,r,q,p,o,n=this,m=n.$ti
m.h("~(1,2)").a(b)
t=n.av()
for(s=t.length,r=m.c,m=m.y[1],q=0;q<s;++q){p=t[q]
r.a(p)
o=n.u(0,p)
b.$2(p,o==null?m.a(o):o)
if(t!==n.e)throw A.f(A.W(n))}},
av(){var t,s,r,q,p,o,n,m,l,k,j=this,i=j.e
if(i!=null)return i
i=A.b0(j.a,null,!1,u.z)
t=j.b
s=0
if(t!=null){r=Object.getOwnPropertyNames(t)
q=r.length
for(p=0;p<q;++p){i[s]=r[p];++s}}o=j.c
if(o!=null){r=Object.getOwnPropertyNames(o)
q=r.length
for(p=0;p<q;++p){i[s]=+r[p];++s}}n=j.d
if(n!=null){r=Object.getOwnPropertyNames(n)
q=r.length
for(p=0;p<q;++p){m=n[r[p]]
l=m.length
for(k=0;k<l;k+=2){i[s]=m[k];++s}}}return j.e=i},
au(a,b){return a[A.di(b)&1073741823]}}
A.bg.prototype={
T(a,b){var t,s,r
if(a==null)return-1
t=a.length
for(s=0;s<t;s+=2){r=a[s]
if(r==null?b==null:r===b)return s}return-1}}
A.be.prototype={
gl(a){return this.a.a},
gF(a){return this.a.a===0},
gC(a){var t=this.a
return new A.bf(t,t.av(),this.$ti.h("bf<1>"))}}
A.bf.prototype={
gq(){var t=this.d
return t==null?this.$ti.c.a(t):t},
m(){var t=this,s=t.b,r=t.c,q=t.a
if(s!==q.e)throw A.f(A.W(q))
else if(r>=s.length){t.d=null
return!1}else{t.d=s[r]
t.c=r+1
return!0}},
$iv:1}
A.bh.prototype={
gC(a){var t=this,s=new A.as(t,t.r,t.$ti.h("as<1>"))
s.c=t.e
return s},
gl(a){return this.a},
gF(a){return this.a===0},
aG(a,b){var t
if((b&1073741823)===b){t=this.c
if(t==null)return!1
return u.M.a(t[b])!=null}else return this.aS(b)},
aS(a){var t=this.d
if(t==null)return!1
return this.T(t[B.b.gv(a)&1073741823],a)>=0},
i(a,b){var t,s,r=this
r.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.ar(t==null?r.b=A.dx():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.ar(s==null?r.c=A.dx():s,b)}else return r.aN(b)},
aN(a){var t,s,r,q=this
q.$ti.c.a(a)
t=q.d
if(t==null)t=q.d=A.dx()
s=J.Q(a)&1073741823
r=t[s]
if(r==null)t[s]=[q.a9(a)]
else{if(q.T(r,a)>=0)return!1
r.push(q.a9(a))}return!0},
ar(a,b){this.$ti.c.a(b)
if(u.M.a(a[b])!=null)return!1
a[b]=this.a9(b)
return!0},
a9(a){var t=this,s=new A.bT(t.$ti.c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
T(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.aj(a[s].a,b))return s
return-1}}
A.bT.prototype={}
A.as.prototype={
gq(){var t=this.d
return t==null?this.$ti.c.a(t):t},
m(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.f(A.W(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.h("1?").a(s.a)
t.c=s.b
return!0}},
$iv:1}
A.m.prototype={
gC(a){return new A.a3(a,this.gl(a),A.P(a).h("a3<m.E>"))},
E(a,b){return this.u(a,b)},
gF(a){return this.gl(a)===0},
R(a,b,c){var t=A.P(a)
return new A.S(a,t.B(c).h("1(m.E)").a(b),t.h("@<m.E>").B(c).h("S<1,2>"))},
J(a,b){return A.b9(a,b,null,A.P(a).h("m.E"))},
a7(a,b){var t,s,r,q,p=this
if(p.gF(a)){t=J.dZ(0,A.P(a).h("m.E"))
return t}s=p.u(a,0)
r=A.b0(p.gl(a),s,!0,A.P(a).h("m.E"))
for(q=1;q<p.gl(a);++q)B.a.n(r,q,p.u(a,q))
return r},
bj(a){return this.a7(a,!0)},
aj(a,b,c,d){var t
A.P(a).h("m.E?").a(d)
A.du(b,c,this.gl(a))
for(t=b;t<c;++t)this.n(a,t,d)},
I(a,b,c,d,e){var t,s,r,q,p
A.P(a).h("e<m.E>").a(d)
A.du(b,c,this.gl(a))
t=c-b
if(t===0)return
A.T(e,"skipCount")
if(u.j.b(d)){s=e
r=d}else{r=J.dl(d,e).a7(0,!1)
s=0}if(s+t>r.length)throw A.f(A.dX())
if(s<b)for(q=t-1;q>=0;--q){p=s+q
if(!(p<r.length))return A.a(r,p)
this.n(a,b+q,r[p])}else for(q=0;q<t;++q){p=s+q
if(!(p<r.length))return A.a(r,p)
this.n(a,b+q,r[p])}},
a_(a,b,c,d){return this.I(a,b,c,d,0)},
aL(a,b,c){A.P(a).h("e<m.E>").a(c)
this.a_(a,b,b+c.length,c)},
k(a){return A.dp(a,"[","]")}}
A.af.prototype={
a3(a,b){var t,s,r,q=A.z(this)
q.h("~(1,2)").a(b)
for(t=this.ga5(),t=t.gC(t),q=q.y[1];t.m();){s=t.gq()
r=this.u(0,s)
b.$2(s,r==null?q.a(r):r)}},
gl(a){var t=this.ga5()
return t.gl(t)},
k(a){return A.e0(this)},
$iaE:1}
A.cD.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.q(a)
s.a=(s.a+=t)+": "
t=A.q(b)
s.a+=t},
$S:4}
A.aF.prototype={
gF(a){return this.a===0},
R(a,b,c){var t=this.$ti
return new A.am(this,t.B(c).h("1(2)").a(b),t.h("@<1>").B(c).h("am<1,2>"))},
k(a){return A.dp(this,"{","}")},
J(a,b){return A.e5(this,b,this.$ti.c)},
E(a,b){var t,s,r,q=this
A.T(b,"index")
t=A.fk(q,q.r,q.$ti.c)
for(s=b;t.m();){if(s===0){r=t.d
return r==null?t.$ti.c.a(r):r}--s}throw A.f(A.cv(b,b-s,q,"index"))},
$ij:1,
$ie:1}
A.bn.prototype={}
A.cP.prototype={
k(a){return this.ab()}}
A.cp.prototype={}
A.bZ.prototype={
k(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.cq(t)
return"Assertion failed"}}
A.cL.prototype={}
A.ak.prototype={
gad(){return"Invalid argument"+(!this.a?"(s)":"")},
gac(){return""},
k(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.q(q),o=t.gad()+r+p
if(!t.a)return o
return o+t.gac()+": "+A.cq(t.gam())},
gam(){return this.b}}
A.bN.prototype={
gam(){return A.en(this.b)},
gad(){return"RangeError"},
gac(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.q(r):""
else if(r==null)t=": Not greater than or equal to "+A.q(s)
else if(r>s)t=": Not in inclusive range "+A.q(s)+".."+A.q(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.q(s)
return t}}
A.cu.prototype={
gam(){return A.o(this.b)},
gad(){return"RangeError"},
gac(){if(A.o(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gl(a){return this.f}}
A.bR.prototype={
k(a){return"Unsupported operation: "+this.a}}
A.cN.prototype={
k(a){return"UnimplementedError: "+this.a}}
A.b7.prototype={
k(a){return"Bad state: "+this.a}}
A.ck.prototype={
k(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cq(t)+"."}}
A.cR.prototype={
k(a){return"Exception: "+this.a}}
A.e.prototype={
R(a,b,c){var t=A.z(this)
return A.fd(this,t.B(c).h("1(e.E)").a(b),t.h("e.E"),c)},
a7(a,b){var t=A.z(this).h("e.E")
if(b)t=A.a4(this,t)
else{t=A.a4(this,t)
t.$flags=1
t=t}return t},
gl(a){var t,s=this.gC(this)
for(t=0;s.m();)++t
return t},
gF(a){return!this.gC(this).m()},
J(a,b){return A.e5(this,b,A.z(this).h("e.E"))},
E(a,b){var t,s
A.T(b,"index")
t=this.gC(this)
for(s=b;t.m();){if(s===0)return t.gq();--s}throw A.f(A.cv(b,b-s,this,"index"))},
k(a){return A.f7(this,"(",")")}}
A.aq.prototype={
gv(a){return A.i.prototype.gv.call(this,0)},
k(a){return"null"}}
A.i.prototype={$ii:1,
M(a,b){return this===b},
gv(a){return A.bL(this)},
k(a){return"Instance of '"+A.bM(this)+"'"},
gH(a){return A.ho(this)},
toString(){return this.k(this)}}
A.cJ.prototype={
gP(){var t,s=this.b
if(s==null)s=$.dt.$0()
t=s-this.a
if($.dK()===1000)return t
return B.b.K(t,1000)}}
A.bP.prototype={
gl(a){return this.a.length},
k(a){var t=this.a
return t.charCodeAt(0)==0?t:t}}
A.d8.prototype={
$1(a){var t,s,r,q
if(A.eA(a))return a
t=this.a
if(t.ba(a))return t.u(0,a)
if(a instanceof A.af){s={}
t.n(0,a,s)
for(t=a.ga5(),t=t.gC(t);t.m();){r=t.gq()
s[r]=this.$1(a.u(0,r))}return s}else if(u.R.b(a)){q=[]
t.n(0,a,q)
B.a.a2(q,J.eT(a,this,u.z))
return q}else return a},
$S:5}
A.a_.prototype={
ab(){return"BoardProblem."+this.b}}
A.aT.prototype={
bf(a,b,c,d){var t,s,r,q,p,o,n,m,l,k=this,j=k.e,i=Math.cos(j),h=Math.sin(j)
j=a-k.a
t=b-k.b
s=j*i+t*h
r=-j*h+t*i
q=c*i+d*h
p=-c*h+d*i
t=k.c
t*=t
j=k.d
j*=j
o=q*q/t+p*p/j
n=2*(s*q/t+r*p/j)
m=n*n-4*o*(s*s/t+r*r/j-1)
if(m<0)return null
l=(-n+Math.sqrt(m))/(2*o)
return l>0?l:null},
an(a,b){var t,s,r,q=this,p=q.e,o=Math.cos(p),n=Math.sin(p)
p=a-q.a
t=b-q.b
s=p*o+t*n
r=-p*n+t*o
t=q.c
p=q.d
return Math.sqrt(s*s/(t*t)+r*r/(p*p))},
aI(a,b){var t,s=this,r=s.e,q=Math.cos(r),p=Math.sin(r)
r=a-s.a
t=b-s.b
return Math.atan2((-r*p+t*q)/s.d,(r*q+t*p)/s.c)*180/3.141592653589793},
aJ(a){var t=this,s=a*3.141592653589793/180,r=t.e,q=Math.cos(r),p=Math.sin(r),o=t.c*Math.cos(s),n=t.d*Math.sin(s)
return new A.n(t.a+o*q-n*p,t.b+o*p+n*q)}}
A.Z.prototype={
k(a){var t=this,s=t.a!=null&&t.b===B.d?"ok":t.b.b
return"BoardDetection("+s+", rms "+B.c.bk(t.d,2)+" mm, wires "+t.e+", cover "+B.c.p(t.f*100)+" %, "+t.w+"ms)"}}
A.N.prototype={}
A.bU.prototype={}
A.a8.prototype={}
A.cf.prototype={
$2(a,b){var t=a*2*3.141592653589793/720,s=this.a
return new A.n(s.a+Math.cos(t)*b,s.b+Math.sin(t)*b)},
$S:6}
A.cg.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k
for(t=this.a,s=t.length,r=0,q=0;q<s;++q){p=t[q]
if(p.e!==0)continue
o=p.a+90-a
n=B.b.j(B.b.j(B.c.p((o-9)/18),20)+20,20)
m=B.c.j(o-(9+18*n)+180,360)
l=Math.abs((m<0?m+360:m)-180)
if(l<7){k=B.b.j(B.b.j(n+1,20),2)===0?1:2
k=k===p.b}else k=!1
if(k)r+=1-l/7}return r},
$S:7}
A.cc.prototype={
$1(a){var t,s,r,q,p,o,n,m
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
p=q.a+90-a
o=B.b.j(B.b.j(B.c.p((p-9)/18),20)+20,20)
n=B.c.j(p-(9+18*o)+180,360)
if(n<0)n+=360
m=!1
if(q.e===0)if(Math.abs(n-180)<7){m=B.b.j(B.b.j(o+1,20),2)===0?1:2
m=m===q.b}q.f=m?o:-1}},
$S:8}
A.ce.prototype={
$0(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4=u.f,a5=A.d([],a4),a6=A.d([],a4)
for(t=a3.b,s=t.length,r=0;r<t.length;t.length===s||(0,A.t)(t),++r){q=t[r]
p=q.f
if(p<0)continue
o=(9+18*p)*3.141592653589793/180
n=q.e===0?166:103
B.a.i(a5,new A.n(n*Math.sin(o),n*Math.cos(o)))
B.a.i(a6,new A.n(q.c,q.d))}s=a3.c!=null
if(s){B.a.i(a5,B.k)
p=a3.a
B.a.i(a6,new A.n(p.a,p.b))}if(a5.length<6)return null
m=A.cs(a5,a6,null)
p=a3.a
l=0
for(;;){if(!(l<2&&m!=null))break
k=m.L()
j=A.d([],a4)
i=A.d([],a4)
for(h=t.length,r=0;r<t.length;t.length===h||(0,A.t)(t),++r){q=t[r]
g=q.c
f=q.d
e=k.t(g,f)
d=Math.atan2(e.a,e.b)*180/3.141592653589793
c=d<0?d+360:d
b=B.b.j(B.b.j(B.c.p((c-9)/18),20)+20,20)
a=9+18*b
a0=B.c.j(c-a+180,360)
if(Math.abs((a0<0?a0+360:a0)-180)<5){a1=B.b.j(B.b.j(b+1,20),2)===0?1:2
a1=a1===q.b}else a1=!1
if(a1){o=a*3.141592653589793/180
n=q.e===0?166:103
B.a.i(j,new A.n(n*Math.sin(o),n*Math.cos(o)))
B.a.i(i,new A.n(g,f))}}if(s){B.a.i(j,B.k)
B.a.i(i,new A.n(p.a,p.b))}if(j.length<6)break
a2=A.cs(j,i,null)
m=a2==null?m:a2;++l}return m},
$S:9}
A.cd.prototype={
$1(a){return u.am.a(a).f>=0},
$S:10}
A.c0.prototype={
$2(a,b){var t,s,r
A.o(a)
A.o(b)
t=this.a
s=t.length
if(!(b>=0&&b<s))return A.a(t,b)
r=t[b].a
if(!(a>=0&&a<s))return A.a(t,a)
return r-t[a].a},
$S:11}
A.c5.prototype={
$2(b2,b3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this
for(t=b1.c,s=t.length,r=b1.a,q=b1.d,p=b1.e,o=p.length,n=q.length,m=u.n,l=r-1,k=b1.b-1,j=b2,i=0;i<3;++i,j=a5){h=B.S[i]
g=A.d([],m)
f=A.d([],m)
e=j.a
d=j.c*1.25
c=Math.max(0,B.c.D(e-d))
b=Math.min(l,B.c.G(e+d))
e=j.b
a=Math.max(0,B.c.D(e-d))
a0=Math.min(k,B.c.G(e+d))
a1=Math.max(1,B.c.G((b-c)*(a0-a)/6e5))
for(a2=a;a2<=a0;a2+=a1)for(e=a2*r,a3=c;a3<=b;++a3){a4=e+a3
if(!(a4>=0&&a4<s))return A.a(t,a4)
if(t[a4]!==0){if(!(a4<o))return A.a(p,a4)
d=p[a4]
if(!(d>=0&&d<n))return A.a(q,d)
d=q[d]}else d=!0
if(d)continue
if(Math.abs(j.an(a3,a2)-1)<h){B.a.i(g,a3)
B.a.i(f,a2)}}if(g.length<40)break
a5=A.c8(g,f)
if(a5==null)break}m=j.c
if(j.d/m<0.18||m<20)return
a6=A.b0(36,0,!1,u.S)
e=j.a
m*=1.15
c=Math.max(0,B.c.D(e-m))
b=Math.min(l,B.c.G(e+m))
e=j.b
a=Math.max(0,B.c.D(e-m))
a0=Math.min(k,B.c.G(e+m))
for(a2=a,a7=0,a8=0;a2<=a0;++a2)for(m=a2*r,a3=c;a3<=b;++a3){a4=m+a3
if(!(a4>=0&&a4<s))return A.a(t,a4)
if(t[a4]!==0){if(!(a4<o))return A.a(p,a4)
l=p[a4]
if(!(l>=0&&l<n))return A.a(q,l)
l=q[l]}else l=!0
if(l)continue
if(Math.abs(j.an(a3,a2)-1)>0.1)continue;++a7
if(t[a4]===1)++a8
l=B.b.j(B.c.D((j.aI(a3,a2)+180)/10),36)
B.a.n(a6,l,a6[l]+1)}t=A.H(a6)
a9=new A.ar(a6,t.h("D(1)").a(new A.c6()),t.h("ar<1>")).gl(0)
if(a9<22||a7<b1.f||a8<0.15*a7||a8>0.85*a7)return
b0=new A.N()
b0.Q=j
b0.a=a7
b0.as=a7*a9/36
t=b1.r
if(B.a.b9(t,new A.c7(j)))return
B.a.i(t,b0)},
$S:3}
A.c6.prototype={
$1(a){return A.o(a)>0},
$S:13}
A.c7.prototype={
$1(a){var t,s,r,q=u.J.a(a).Q
q===$&&A.h()
t=this.a
s=t.c
r=0.05*s
return Math.abs(q.a-t.a)<r&&Math.abs(q.b-t.b)<r&&Math.abs(q.c-s)<0.08*s},
$S:14}
A.c4.prototype={
$2(a,b){var t=this.a,s=B.b.K(b,16)*this.b+B.b.K(a,16)
if(!(s>=0&&s<t.length))return A.a(t,s)
return t[s]!==0},
$S:15}
A.c1.prototype={
$2(a,b){var t=u.V
return B.c.O(t.a(a).a,t.a(b).a)},
$S:16}
A.c2.prototype={
$1(a){return u.V.a(a).b},
$S:17}
A.c3.prototype={
$2(a,b){var t=u.J
t.a(a)
return B.c.O(t.a(b).as,a.as)},
$S:18}
A.ca.prototype={
$2(a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=new A.cb(a2)
for(t=a0.b,s=a0.c,r=s.length,q=a0.d,p=q.length,o=a0.e,n=o.length,m=0;m<t;++m){if(!(m<r))return A.a(s,m)
l=s[m]
if(!(m<p))return A.a(q,m)
k=a1.$2(l,q[m])
j=k.a
i=k.b
l=Math.sqrt(j*j+i*i)
if(!(m<n))return A.a(o,m)
h=o[m]
a3.$flags&2&&A.p(a3)
if(!(m<a3.length))return A.a(a3,m)
a3[m]=l-h}for(s=a0.f,r=a0.r,q=r.length,p=a0.w,o=p.length,n=a0.x,l=n.length,h=a0.y,g=h.length,m=0;m<s;++m){if(!(m<q))return A.a(r,m)
f=r[m]
if(!(m<o))return A.a(p,m)
e=a1.$2(f,p[m])
d=Math.atan2(e.a,e.b)
f=t+m
if(!(m<l))return A.a(n,m)
c=A.dA(d,n[m])
if(!(m<g))return A.a(h,m)
b=h[m]
a3.$flags&2&&A.p(a3)
if(!(f<a3.length))return A.a(a3,f)
a3[f]=c*b}if(a0.z===1){r=a0.a
a=a1.$2(r.b,r.a)
j=a.a
i=a.b
s=t+s
a3.$flags&2&&A.p(a3)
t=a3.length
if(!(s<t))return A.a(a3,s)
a3[s]=j*0.7;++s
if(!(s<t))return A.a(a3,s)
a3[s]=i*0.7}},
$S:19}
A.cb.prototype={
$2(a,b){var t,s,r=this.a,q=r.length
if(6>=q)return A.a(r,6)
t=r[6]
if(7>=q)return A.a(r,7)
s=t*a+r[7]*b+1
return new A.n((r[0]*a+r[1]*b+r[2])/s,(r[3]*a+r[4]*b+r[5])/s)},
$S:20}
A.c9.prototype={
$1(a){var t,s,r,q
for(t=a.length,s=0,r=0;r<t;++r){q=Math.abs(a[r])
s+=q<2?q*q:4*q-4}return s},
$S:21}
A.ac.prototype={
ab(){return"DartEventKind."+this.b}}
A.ab.prototype={}
A.cX.prototype={}
A.bA.prototype={
b6(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6={}
b6.a=1/0
b6.b=-1/0
b6.c=1/0
b6.d=-1/0
t=u.W
s=A.d([],t)
r=b5.a
q=r.e
q===$&&A.h()
if(q!=null)for(p=r.d,o=u.f,n=0;n<2;++n){m=B.R[n]
l=A.d([B.a2,B.a0,B.a_,B.a1],o)
k=A.d([],o)
for(j=0;j<4;++j){i=l[j]
k.push(q.Z(i.a,i.b,m,p))}h=A.cs(l,k,null)
if(h!=null)B.a.i(s,h)}g=new A.cn(b6)
for(q=r.a,f=0;f<72;++f){e=f/72*2*3.141592653589793
d=q.t(228*Math.cos(e),228*Math.sin(e))
g.$2(d.a,d.b)
for(p=s.length,n=0;n<s.length;s.length===p||(0,A.t)(s),++n){c=s[n].t(200*Math.cos(e),200*Math.sin(e))
g.$2(c.a,c.b)}}t=A.d([],t)
for(q=s.length,n=0;n<s.length;s.length===q||(0,A.t)(s),++n)t.push(s[n].L())
b5.c=A.o(Math.max(0,B.c.D(b6.a)))
b5.d=A.o(Math.max(0,B.c.D(b6.c)))
b=Math.min(r.c,B.c.G(b6.b))
a=Math.min(r.d,B.c.G(b6.d))
q=A.o(Math.max(16,b-b5.c))
b5.e=q
p=A.o(Math.max(16,a-b5.d))
b5.f=p
a0=Math.min(1,1000/Math.max(q,p))
q=A.o(Math.max(16,B.c.p(q*a0)))
b5.r=q
p=A.o(Math.max(16,B.c.p(p*a0)))
b5.w=p
a1=q*p
b5.x=new Uint8Array(a1)
b5.y=0
for(r=r.b,a2=0;a2<b5.w;++a2)for(a3=0;a3<b5.r;++a3){a4=b5.X(a3,a2)
a5=a4.a
a6=a4.b
a7=r.t(a5,a6)
a8=a7.a
a9=a7.b
b0=a8*a8+a9*a9<=50625
b1=0
for(;;){if(!(!b0&&b1<t.length))break
if(!(b1<t.length))return A.a(t,b1)
b2=t[b1].t(a5,a6)
b3=b2.a
b4=b2.b
b0=b3*b3+b4*b4<=4e4;++b1}if(b0){q=b5.x
p=a2*b5.r+a3
q.$flags&2&&A.p(q)
if(!(p>=0&&p<q.length))return A.a(q,p)
q[p]=1;++b5.y}}b5.z=new Float32Array(a1)
b5.Q=new Uint8Array(a1)
b5.as=new Uint8Array(a1)
b5.at=new Uint8Array(a1)},
X(a,b){var t,s,r,q,p,o=this,n=o.c
n===$&&A.h()
t=o.e
t===$&&A.h()
s=o.r
s===$&&A.h()
r=o.d
r===$&&A.h()
q=o.f
q===$&&A.h()
p=o.w
p===$&&A.h()
return new A.n(n+(a+0.5)*t/s,r+(b+0.5)*q/p)},
U(a,b){var t,s,r,q,p,o=this,n=o.c
n===$&&A.h()
t=o.r
t===$&&A.h()
s=o.e
s===$&&A.h()
r=o.d
r===$&&A.h()
q=o.w
q===$&&A.h()
p=o.f
p===$&&A.h()
return new A.n((a-n)*t/s-0.5,(b-r)*q/p-0.5)},
aY(a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a1.r
a2===$&&A.h()
t=a1.w
t===$&&A.h()
s=a2*t
r=new Float32Array(s)
q=new Float32Array(s)
p=new Float32Array(s)
o=a1.e
o===$&&A.h()
n=o/a2
a2=a1.f
a2===$&&A.h()
m=a2/t
l=a3.c
k=a3.a
for(a2=k-1,t=l.length,o=a3.b-1,j=0,i=0;i<a1.w;++i){h=a1.d
h===$&&A.h()
for(h=Math.min(o,B.c.D(h+(i+0.5)*m))*k,g=0;g<a1.r;++g){f=a1.c
f===$&&A.h()
e=(h+Math.min(a2,B.c.D(f+(g+0.5)*n)))*3
if(!(e>=0&&e<t))return A.a(l,e)
d=l[e]
f=e+1
if(!(f<t))return A.a(l,f)
c=l[f]
f=e+2
if(!(f<t))return A.a(l,f)
b=l[f]
a=i*a1.r+g
if(!(a>=0&&a<s))return A.a(r,a)
r[a]=(d*77+c*150+b*29)/256
if(!(a<s))return A.a(q,a)
q[a]=(d-c)/2
if(!(a<s))return A.a(p,a)
p[a]=(b-c)/2
f=a1.x
f===$&&A.h()
if(!(a<f.length))return A.a(f,a)
if(f[a]!==0){if(!(a<s))return A.a(r,a)
j+=r[a]}}}a0=new A.cX(a1.a8(r),a1.a8(q),a1.a8(p),r,q,p)
a2=a1.y
a2===$&&A.h()
a0.r=j/Math.max(1,a2)
return a0},
a8(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this.r
c===$&&A.h()
t=this.w
t===$&&A.h()
s=this.z
s===$&&A.h()
r=c*t
q=new Float32Array(r)
for(p=a.length,o=s.$flags|0,n=c-1,m=0;m<t;++m){l=m*c
for(k=0;k<c;++k){j=k>0?k-1:k
i=k<n?k+1:k
h=l+k
g=l+j
if(!(g>=0&&g<p))return A.a(a,g)
g=a[g]
if(!(h>=0&&h<p))return A.a(a,h)
f=a[h]
e=l+i
if(!(e>=0&&e<p))return A.a(a,e)
e=a[e]
o&2&&A.p(s)
if(!(h<s.length))return A.a(s,h)
s[h]=(g+f+e)/3}}for(p=s.length,o=t-1,m=0;m<t;++m){j=(m>0?m-1:m)*c
d=m*c
i=(m<o?m+1:m)*c
for(k=0;k<c;++k){n=d+k
h=j+k
if(!(h>=0&&h<p))return A.a(s,h)
h=s[h]
if(!(n>=0&&n<p))return A.a(s,n)
g=s[n]
f=i+k
if(!(f>=0&&f<p))return A.a(s,f)
f=s[f]
if(!(n<r))return A.a(q,n)
q[n]=(h+g+f)/3}}return q},
ga1(){return Math.max(22,this.dy*4.5)},
aa(a4,a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=a4.r-a5.r,b=a4.a,a=a4.b,a0=a4.c,a1=a5.a,a2=a5.b,a3=a5.c
for(t=a7.length,s=a7.$flags|0,r=this.x,q=b.length,p=a1.length,o=a.length,n=a2.length,m=a0.length,l=a3.length,k=0,j=0;j<t;++j){r===$&&A.h()
if(!(j<r.length))return A.a(r,j)
if(r[j]!==0){if(!(j<q))return A.a(b,j)
i=b[j]
if(!(j<p))return A.a(a1,j)
h=Math.abs(i-a1[j]-c)
if(!(j<o))return A.a(a,j)
i=a[j]
if(!(j<n))return A.a(a2,j)
g=1.6*Math.abs(i-a2[j])
if(!(j<m))return A.a(a0,j)
i=a0[j]
if(!(j<l))return A.a(a3,j)
f=1.6*Math.abs(i-a3[j])
if(h>g)e=h>f?h:f
else e=g>f?g:f
d=e>a6?1:0}else d=0
s&2&&A.p(a7)
a7[j]=d
k+=d}return k},
az(b6,b7,b8,b9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this,b4=b6.r-b7.r,b5=b3.r
b5===$&&A.h()
t=b3.w
t===$&&A.h()
s=b6.a
r=b6.b
q=b6.c
p=b7.a
o=b7.b
n=b7.c
m=b9.length
B.i.aj(b9,0,m,0)
for(--t,l=b5-1,k=-b5,j=p.length,i=o.length,h=n.length,g=s.length,f=r.length,e=q.length,d=0,c=1;c<t;++c)for(b=c*b5,a=1;a<l;++a){a0=b+a
a1=b3.x
a1===$&&A.h()
if(!(a0>=0&&a0<a1.length))return A.a(a1,a0)
if(a1[a0]===0)continue
if(!(a0<g))return A.a(s,a0)
a2=s[a0]-b4
if(!(a0<f))return A.a(r,a0)
a3=r[a0]
if(!(a0<e))return A.a(q,a0)
a4=q[a0]
a5=k
a6=1e9
for(;;){if(!(a5<=b5&&a6>b8))break
for(a1=a0+a5,a7=-1;a7<=1;++a7){a8=a1+a7
if(!(a8>=0&&a8<j))return A.a(p,a8)
a9=Math.abs(a2-p[a8])
if(!(a8<i))return A.a(o,a8)
b0=1.6*Math.abs(a3-o[a8])
if(!(a8<h))return A.a(n,a8)
b1=1.6*Math.abs(a4-n[a8])
if(a9>b0)b2=a9>b1?a9:b1
else b2=b0>b1?b0:b1
if(b2<a6)a6=b2
if(a6<=b8)break}a5+=b5}if(a6>b8&&!b3.ae(b6,b7,a0,b4)){b9.$flags&2&&A.p(b9)
if(!(a0<m))return A.a(b9,a0)
b9[a0]=1;++d}}return d},
ae(a,b,c,d){var t,s,r,q,p,o,n=b.a
if(!(c>=0&&c<n.length))return A.a(n,c)
t=n[c]
if(t<25){n=a.a
if(!(c<n.length))return A.a(n,c)
s=!1
if(n[c]-d<=t+1){n=a.b
if(!(c<n.length))return A.a(n,c)
n=n[c]
r=b.b
if(!(c<r.length))return A.a(r,c)
if(Math.abs(n-r[c])<4){n=a.c
if(!(c<n.length))return A.a(n,c)
n=n[c]
s=b.c
if(!(c<s.length))return A.a(s,c)
s=Math.abs(n-s[c])<4
n=s}else n=s}else n=s
return n}n=a.a
if(!(c<n.length))return A.a(n,c)
q=(n[c]-d)/t
if(q<0.25||q>0.93)return!1
n=b.b
if(!(c<n.length))return A.a(n,c)
p=n[c]
n=b.c
if(!(c<n.length))return A.a(n,c)
o=n[c]
n=a.b
if(!(c<n.length))return A.a(n,c)
if(Math.abs(n[c]-q*p)<2.5+0.12*Math.abs(p)){n=a.c
if(!(c<n.length))return A.a(n,c)
n=Math.abs(n[c]-q*o)<2.5+0.12*Math.abs(o)}else n=!1
return n},
aw(a,b,c){var t,s,r,q,p,o=a.r,n=b.r,m=a.a
if(!(c>=0&&c<m.length))return A.a(m,c)
m=m[c]
t=b.a
if(!(c<t.length))return A.a(t,c)
t=t[c]
s=a.b
if(!(c<s.length))return A.a(s,c)
s=s[c]
r=b.b
if(!(c<r.length))return A.a(r,c)
r=r[c]
q=a.c
if(!(c<q.length))return A.a(q,c)
q=q[c]
p=b.c
if(!(c<p.length))return A.a(p,c)
return Math.max(Math.abs(m-t-(o-n)),Math.max(1.6*Math.abs(s-r),1.6*Math.abs(q-p[c])))},
b4(a,b){var t,s,r,q,p,o,n=a.r-b.r,m=A.d([],u.n)
for(t=a.a,s=t.length,r=b.a,q=r.length,p=0;p<s;p+=37){o=this.x
o===$&&A.h()
if(!(p<o.length))return A.a(o,p)
if(o[p]!==0){o=t[p]
if(!(p<q))return A.a(r,p)
B.a.i(m,Math.abs(o-r[p]-n))}}if(m.length===0)return
B.a.S(m)
t=this.fr
s=m.length
r=s/2|0
if(!(r<s))return A.a(m,r)
B.a.i(t,m[r]*1.4826)
if(t.length>15)B.a.bi(t,0)
t=A.a4(t,u.i)
B.a.S(t)
s=t.length
r=s/2|0
if(!(r<s))return A.a(t,r)
this.dy=t[r]},
b1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=this.r
h===$&&A.h()
t=this.w
t===$&&A.h()
s=this.as
s===$&&A.h()
r=s.length
B.i.aj(s,0,r,0)
for(--t,q=h-1,p=a.length,o=s.$flags|0,n=1;n<t;++n)for(m=n*h,l=1;l<q;++l){k=m+l
if(!(k>=0&&k<p))return A.a(a,k)
j=!1
if(a[k]!==0){i=k-1
if(!(i>=0))return A.a(a,i)
if(a[i]!==0){i=k+1
if(!(i<p))return A.a(a,i)
i=a[i]!==0}else i=!1
if(!i){i=k-h
if(!(i>=0&&i<p))return A.a(a,i)
if(a[i]!==0){j=k+h
if(!(j>=0&&j<p))return A.a(a,j)
j=a[j]!==0}}else j=!0}if(j){o&2&&A.p(s)
if(!(k<r))return A.a(s,k)
s[k]=1}}B.i.aj(a,0,p,0)
for(o=a.$flags|0,n=1;n<t;++n)for(m=n*h,l=1;l<q;++l){k=m+l
if(!(k>=0&&k<r))return A.a(s,k)
if(s[k]!==0){o&2&&A.p(a)
if(!(k<p))return A.a(a,k)
a[k]=1
j=k-1
if(!(j>=0&&j<p))return A.a(a,j)
a[j]=1
j=k+1
if(!(j<p))return A.a(a,j)
a[j]=1
j=k-h
if(!(j>=0&&j<p))return A.a(a,j)
a[j]=1
j=k+h
if(!(j>=0&&j<p))return A.a(a,j)
a[j]=1}}},
be(a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4=a3.aY(a6),a5=A.d([],u.r)
if(a3.ax==null||a3.ch==null){a3.ax=a4
if(a3.ay==null)a3.ay=a4
a3.ch=a4
return a5}t=a3.y
t===$&&A.h()
s=a3.ch
s.toString
r=a3.ga1()
q=a3.as
q===$&&A.h()
p=a3.aa(a4,s,r,q)
q=a3.ch
q.toString
a3.ch=a4
o=Math.max(10,B.c.p(t*0.0005))
r=B.c.p(t*0.0003)
n=Math.max(6,r)
if(!a3.CW){if(p>o){a3.CW=!0
a3.cy=0
a3.db=p
B.a.i(a5,B.N)}else a3.b4(a4,q)
return a5}s=Math.max(a3.db,p)
a3.db=s
if(p>n){a3.cy=0
return a5}if(++a3.cy<2)return a5
a3.CW=!1
q=t*0.06
if(s>q)a3.cx=!0
m=Math.max(12,r)
l=B.c.p(q)
k=a3.ga1()
s=a3.ax
s.toString
r=a3.Q
r===$&&A.h()
j=a3.az(a4,s,k,r)
a3.b1(a3.Q)
new Uint8Array(A.I(a3.Q))
if(a3.cx&&a3.fx.length!==0){s=a3.ay
s.toString
i=a3.aa(a4,s,k,a3.as)
s=a3.ax
s.toString
r=a3.ay
r.toString
h=a3.aa(s,r,k,a3.as)
if(i<Math.max(Math.max(20,t*0.0008),h*0.25)){a3.ay=a3.ax=a4
a3.cx=!1
B.a.ai(a3.fx)
a3.dx=0
B.a.i(a5,B.M)
return a5}}if(j<m){a3.ax=a4
if(a3.fx.length===0)a3.ay=a4
a3.cx=!1
a3.dx=0
return a5}if(j>l){if(a3.cx)B.a.i(a5,B.p)
else B.a.i(a5,new A.ab(++a3.dx>=2?B.L:B.K,null,null,null,1))
return a5}g=a3.b_(a3.Q)
if(g.length<m){a3.ax=a4
return a5}t=a3.ax
t.toString
s=a3.at
s===$&&A.h()
a3.az(a4,t,k*0.75,s)
f=a3.b0(g,a4)
if(f==null)f=a3.b8(g,a4)
e=a3.X(f.a,f.b)
d=e.a
c=e.b
b=a3.a.b.t(d,c)
a=b.a
a0=b.b
for(t=a3.fx,s=t.length,a1=0;a1<t.length;t.length===s||(0,A.t)(t),++a1){a2=t[a1]
if(Math.sqrt(Math.pow(a2.a-a,2)+Math.pow(a2.b-a0,2))<6&&a3.cx){B.a.i(a5,B.p)
return a5}}a3.ax=a4
a3.cx=!1
a3.dx=0
B.a.i(t,new A.n(a,a0))
B.a.i(a5,new A.ab(B.G,A.eJ(a,a0),d,c,f.c))
return a5},
aQ(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this.r
a===$&&A.h()
t=this.w
t===$&&A.h()
s=a0.length
r=new Uint8Array(s)
q=new Int32Array(s)
p=A.d([],u.v)
for(o=u.t,n=0;n<s;++n){if(a0[n]===0||r[n]!==0)continue
if(0>=s)return A.a(q,0)
q[0]=n
if(!(n<s))return A.a(r,n)
r[n]=1
m=A.d([],o)
for(l=1;l>0;){--l
if(!(l<s))return A.a(q,l)
k=q[l]
B.a.i(m,k)
j=B.b.j(k,a)
i=B.b.A(k,a)
for(h=-2;h<=2;++h){g=i+h
if(g<0||g>=t)continue
for(f=g*a,e=-2;e<=2;++e){d=j+e
if(d<0||d>=a)continue
c=f+d
if(!(c>=0&&c<s))return A.a(a0,c)
if(a0[c]!==0&&r[c]===0){if(!(c<s))return A.a(r,c)
r[c]=1
b=l+1
if(!(l>=0&&l<s))return A.a(q,l)
q[l]=c
l=b}}}}B.a.i(p,m)}B.a.W(p,new A.cl())
return p},
aP(a){var t,s,r,q,p,o,n,m,l,k,j,i
u.L.a(a)
t=this.r
t===$&&A.h()
for(s=a.length,r=0,q=0,p=0;p<s;++p){o=a[p]
r+=B.b.j(o,t)
q+=B.b.A(o,t)}r/=s
q/=s
for(n=0,m=0,l=0,p=0;p<s;++p){o=a[p]
k=B.b.j(o,t)-r
j=B.b.A(o,t)-q
n+=k*k
m+=j*j
l+=k*j}i=0.5*Math.atan2(2*l,n-m)
return new A.bm([r,q,Math.cos(i),Math.sin(i)])},
b_(a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this.aQ(a4)
if(a3.length===0)return A.d([],u.t)
t=B.a.gak(a3)
if(t.length<8)return t
s=this.aP(t)
r=this.r
r===$&&A.h()
for(q=t.length,p=s.a,o=1/0,n=-1/0,m=0,l=0;l<q;++l){k=t[l]
j=B.b.j(k,r)-p[0]
i=B.b.A(k,r)-p[1]
h=p[2]
g=p[3]
f=j*h+i*g
if(f<o)o=f
if(f>n)n=f
m+=Math.abs(-j*g+i*h)}e=Math.max(3,2.5*m/q)
d=Math.max(10,n-o)
q=A.a4(t,u.S)
for(h=d*1.2,g=o-h,h=n+h,c=1;c<a3.length;++c){b=a3[c]
a=b.length
if(a<3)continue
for(a0=0,l=0;l<a;++l){k=b[l]
j=B.b.j(k,r)-p[0]
i=B.b.A(k,r)-p[1]
a1=p[2]
a2=p[3]
f=j*a1+i*a2
if(Math.abs(-j*a2+i*a1)<=e&&f>g&&f<h)++a0}if(a0>=a*0.7)B.a.a2(q,b)}return q},
aA(a,b){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.a,g=h.e
g===$&&A.h()
if(g==null)return null
t=i.X(a,b)
s=h.b.t(t.a,t.b)
r=s.a
q=s.b
h=h.d
p=g.Z(r,q,0,h)
o=g.Z(r,q,40,h)
n=i.U(p.a,p.b)
m=i.U(o.a,o.b)
l=m.a-n.a
k=m.b-n.b
j=Math.sqrt(l*l+k*k)
return j>0.000001&&isFinite(j)?new A.n(l/j,k/j):null},
af(a,b,c){var t,s,r,q,p,o,n,m,l=this,k=l.a,j=k.e
j===$&&A.h()
if(j==null)return 0
t=l.X(a,b)
s=k.b.t(t.a,t.b)
r=s.a
q=s.b
k=k.d
p=j.Z(r,q,0,k)
o=j.Z(r,q,c,k)
n=l.U(p.a,p.b)
m=l.U(o.a,o.b)
k=m.a-n.a
j=m.b-n.b
return Math.sqrt(k*k+j*j)},
b0(e0,e1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8=this,d9=null
u.L.a(e0)
t=d8.r
t===$&&A.h()
s=d8.w
s===$&&A.h()
for(r=e0.length,q=0,p=0,o=0;o<r;++o){n=e0[o]
q+=B.b.j(n,t)
p+=B.b.A(n,t)}q/=r
p/=r
m=d8.aA(q,p)
if(m==null)return d9
l=d8.aC(q,p)
k=Math.max(8,d8.af(q,p,150))
j=Math.max(1.5,4*l)
i=k*1.3+8
r=u.n
h=A.d([],r)
g=A.d([],r)
f=Math.max(0,B.c.D(q-i))
e=Math.min(t-1,B.c.G(q+i))
d=Math.max(0,B.c.D(p-i))
c=Math.min(s-1,B.c.G(p+i))
for(b=i*i,a=d;a<=c;++a)for(a0=a-p,a1=a*t,a2=a0*a0,a3=f;a3<=e;++a3){a4=d8.at
a4===$&&A.h()
a5=a1+a3
if(!(a5>=0&&a5<a4.length))return A.a(a4,a5)
if(a4[a5]===0)continue
a6=a3-q
if(a6*a6+a2>b)continue
B.a.i(h,a6)
B.a.i(g,a0)}if(h.length<6)return d9
a7=Math.atan2(m.b,m.a)
a8=B.c.G(j)
for(a9=-a8,b=k*0.6,a1=-k*1.2,a2=u.S,b0=a7,b1=-1,b2=0,b3=-25;b3<=25;b3+=2.5){b4=a7+b3*3.141592653589793/180
b5=Math.cos(b4)
b6=Math.sin(b4)
b7=A.cC(a2,a2)
for(n=0;n<h.length;++n){a4=h[n]
if(!(n<g.length))return A.a(g,n)
a5=g[n]
b8=a4*b5+a5*b6
if(b8>b||b8<a1)continue
b9=B.c.p(-a4*b6+a5*b5)
a4=b7.u(0,b9)
b7.n(0,b9,(a4==null?0:a4)+1)}for(a4=new A.a2(b7,b7.r,b7.e,b7.$ti.h("a2<1>")),a5=1-0.004*Math.abs(b3);a4.m();){c0=a4.d
for(c1=a9,c2=0;c1<=a8;++c1){c3=b7.u(0,c0+c1)
c2+=c3==null?0:c3}c4=c2*a5
if(c4>b1){b2=c0
b0=b4
b1=c4}}}b5=Math.cos(b0)
b6=Math.sin(b0)
c5=A.d([],r)
for(b=j*1.5,n=0;n<h.length;++n){a1=h[n]
if(!(n<g.length))return A.a(g,n)
a2=g[n]
if(Math.abs(-a1*b6+a2*b5-b2)<=b)B.a.i(c5,a1*b5+a2*b6)}if(c5.length<4)return d9
B.a.S(c5)
for(a1=e0.length,c6=1/0,o=0;o<a1;++o){n=e0[o]
a6=B.b.j(n,t)-q
a0=B.b.A(n,t)-p
if(Math.abs(-a6*b6+a0*b5-b2)>b)continue
b8=a6*b5+a0*b6
if(b8<c6)c6=b8}if(!isFinite(c6))c6=0
c7=Math.max(3,k*0.18)
c8=c5.length-1
for(;;){if(!(c8>=0&&c5[c8]>c6))break;--c8}for(c9=c8,d0=c6;c9>=0;--c9){b=c5[c9]
if(d0-b>c7)break
d0=Math.min(d0,b)}d1=q+b5*d0-b6*b2
d2=p+b6*d0+b5*b2
if(d1<0||d2<0||d1>=t||d2>=s)return d9
d3=new A.cm(d8,t,s,b6,b5,e1,e1.r-d8.ax.r)
d4=A.d([],r)
for(b8=2;b8<=10;++b8)B.a.i(d4,d3.$2(d1+b5*b8,d2+b6*b8))
B.a.S(d4)
t=d4.length
s=t/2|0
if(!(s<t))return A.a(d4,s)
d5=d4[s]
if(d5>d8.ga1()*0.8){for(t=d5*0.5,d6=0,b8=3;b8>=-3;s=b8-0.25,d6=b8,b8=s){s=d3.$2(d1+b5*b8,d2+b6*b8)
if(typeof s!=="number")return s.bp()
if(s<t){d6=b8+0.125
break}}d1+=b5*d6
d2+=b6*d6
s=d2
t=d1}else{s=d2
t=d1}d7=B.c.Y(b1/Math.max(1,h.length),0,1)
return new A.G(t,s,0.5+0.5*d7)},
aC(a,b){var t,s,r,q,p,o,n,m=this,l=m.X(a,b),k=m.a,j=k.b.t(l.a,l.b),i=j.a,h=j.b
k=k.a
t=k.t(i+10,h)
s=k.t(i,h+10)
r=m.U(t.a,t.b)
q=m.U(s.a,s.b)
k=r.a-a
p=r.b-b
o=q.a-a
n=q.b-b
return Math.max(0.05,Math.min(Math.sqrt(k*k+p*p),Math.sqrt(o*o+n*n))/10)},
b8(e1,e2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this
u.L.a(e1)
t=e0.r
t===$&&A.h()
s=e1.length
for(r=0,q=0,p=0;p<s;++p){o=e1[p]
r+=B.b.j(o,t)
q+=B.b.A(o,t)}r/=s
q/=s
n=e0.aA(r,q)
if(n==null||s<6)return new A.G(r,q,0.3)
m=n.a
l=n.b
k=e0.aC(r,q)
j=Math.max(1.5,5*k)
i=new A.co(e1,t,j)
h=i.$4(r,q,m,l)
g=A.d([],u.t)
for(f=e1.length,e=j*2,d=0,c=0,b=0,p=0;p<e1.length;e1.length===f||(0,A.t)(e1),++p){o=e1[p]
a=B.b.j(o,t)
a0=B.b.A(o,t)
if(Math.abs(-(a-r)*l+(a0-q)*m-h)<=e){B.a.i(g,o)
d+=a
c+=a0;++b}}if(b>=6){d/=b
c/=b
for(f=g.length,a1=0,a2=0,a3=0,p=0;p<f;++p){o=g[p]
a4=B.b.j(o,t)-d
a5=B.b.A(o,t)-c
a1+=a4*a4
a2+=a5*a5
a3+=a4*a5}a6=0.5*Math.atan2(2*a3,a1-a2)
a7=Math.cos(a6)
a8=Math.sin(a6)
if(a7*m+a8*l<0){a7=-a7
a8=-a8}a9=a1+a2
b0=Math.sqrt(Math.max(0,a9*a9/4-(a1*a2-a3*a3)))
f=a9/2
if((f+b0)/Math.max(0.000001,f-b0)>3&&a7*m+a8*l>Math.cos(0.5235987755982988)){h=i.$4(d,c,a7,a8)
b1=c
b2=d
l=a8
m=a7}else{b1=q
b2=r}}else{b1=q
b2=r}b3=A.d([],u.n)
for(f=e1.length,e=j*1.5,b4=0,p=0;p<e1.length;e1.length===f||(0,A.t)(e1),++p){o=e1[p]
b5=B.b.j(o,t)-b2
b6=B.b.A(o,t)-b1
if(Math.abs(-b5*l+b6*m-h)<=e){B.a.i(b3,b5*m+b6*l);++b4}}if(b3.length===0)return new A.G(r,q,0.3)
B.a.S(b3)
f=B.c.D(b3.length*0.01)
if(!(f>=0&&f<b3.length))return A.a(b3,f)
b7=b3[f]
f=B.a.gbd(b3)
b8=b2+m*b7-l*h
b9=b1+l*b7+m*h
for(a=e1.length,a0=2*k,c0=0,c1=0,c2=0,p=0;p<a;++p){o=e1[p]
c3=B.b.j(o,t)
b5=c3-b2
c4=B.b.A(o,t)
b6=c4-b1
if(Math.abs(-b5*l+b6*m-h)<=e&&b5*m+b6*l<=b7+Math.max(1.5,a0)){c0+=c3
c1+=c4;++c2}}if(c2>0){b8=c0/c2
b9=c1/c2}c5=e0.af(r,q,120)
t=B.c.Y(b4/s,0,1)
f=c5>0?B.c.Y((f-b7)/c5,0,1)*0.4:0.2
d=-m
c=-l
c6=Math.max(2,e0.af(b8,b9,14))
c7=e0.ga1()*0.6
for(c8=b9,c9=b8,d0=0,d1=0,d2=0.5;d2<=c6;d2+=0.5){d3=b8+d*d2
b5=B.c.p(d3)
d4=b9+c*d2
b6=B.c.p(d4)
e=!0
if(b5>=0)if(b6>=0)if(!(b5>=e0.r)){e=e0.w
e===$&&A.h()
e=b6>=e}if(e)break
for(d5=0,p=0;p<3;++p){d6=B.q[p]
d7=B.c.p(b5-c*d6)
d8=B.c.p(b6+d*d6)
e=!0
if(d7>=0)if(d8>=0)if(!(d7>=e0.r)){e=e0.w
e===$&&A.h()
e=d8>=e}if(e)continue
d9=d8*e0.r+d7
e=e0.ax
if(e0.ae(e2,e,d9,e2.r-e.r))continue
e=e0.ax
e.toString
d5=Math.max(d5,e0.aw(e2,e,d9))}if(d5>c7){c8=d4
c9=d3
d0=d2
d1=0}else{++d1
if(d1>3)break}}if(d0>0){b9=c8
b8=c9}return new A.G(b8,b9,t*0.6+f)}}
A.cn.prototype={
$2(a,b){var t=this.a
t.a=Math.min(t.a,a)
t.b=Math.max(t.b,a)
t.c=Math.min(t.c,b)
t.d=Math.max(t.d,b)},
$S:34}
A.cl.prototype={
$2(a,b){var t=u.L
t.a(a)
return J.a9(t.a(b))-J.a9(a)},
$S:23}
A.cm.prototype={
$2(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=B.c.p(a),f=B.c.p(b)
if(g<1||f<1||g>=h.b-1||f>=h.c-1)return 0
for(t=h.a,s=h.f,r=h.r,q=h.d,p=h.e,o=h.b,n=0,m=0;m<3;++m){l=B.q[m]
k=B.c.p(a-q*l)
j=B.c.p(b+p*l)*o+k
i=t.ax
i.toString
if(t.ae(s,i,j,r))continue
i=t.ax
i.toString
n=Math.max(n,t.aw(s,i,j))}return n},
$S:2}
A.co.prototype={
$4(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=u.S,f=A.cC(g,g)
for(g=this.a,t=g.length,s=this.b,r=0;r<g.length;g.length===t||(0,A.t)(g),++r){q=g[r]
p=B.c.p(-(B.b.j(q,s)-a)*d+(B.b.A(q,s)-b)*c)
o=f.u(0,p)
f.n(0,p,(o==null?0:o)+1)}n=B.c.G(this.c)
for(g=new A.a2(f,f.r,f.e,f.$ti.h("a2<1>")),m=-n,l=0,k=0;g.m();){j=g.d
for(i=m,h=0;i<=n;++i){t=f.u(0,j+i)
h+=t==null?0:t}if(h>l){k=j
l=h}}return k},
$S:25}
A.cG.prototype={}
A.aB.prototype={
k(a){return this.b}}
A.C.prototype={
t(a,b){var t,s,r,q=this.a,p=q.length
if(6>=p)return A.a(q,6)
t=q[6]
if(7>=p)return A.a(q,7)
s=q[7]
if(8>=p)return A.a(q,8)
r=t*a+s*b+q[8]
return new A.n((q[0]*a+q[1]*b+q[2])/r,(q[3]*a+q[4]*b+q[5])/r)},
L(){var t,s,r,q,p,o,n,m,l,k,j=this.a,i=j.length
if(4>=i)return A.a(j,4)
t=j[4]
if(8>=i)return A.a(j,8)
i=j[8]
s=j[5]
r=j[7]
q=t*i-s*r
p=j[6]
o=j[3]
n=s*p-o*i
m=o*r-t*p
l=j[0]*q+j[1]*n+j[2]*m
k=new Float64Array(9)
k[0]=q/l
k[1]=(j[2]*j[7]-j[1]*j[8])/l
k[2]=(j[1]*j[5]-j[2]*j[4])/l
k[3]=n/l
k[4]=(j[0]*j[8]-j[2]*j[6])/l
k[5]=(j[2]*j[3]-j[0]*j[5])/l
k[6]=m/l
k[7]=(j[1]*j[6]-j[0]*j[7])/l
k[8]=(j[0]*j[4]-j[1]*j[3])/l
return new A.C(k).a6()},
a6(){var t,s,r,q=this.a,p=q.length
if(8>=p)return A.a(q,8)
t=q[8]
t=Math.abs(t)>1e-12?t:1
s=A.d([],u.n)
for(r=0;r<p;++r)s.push(q[r]/t)
return new A.C(new Float64Array(A.I(s)))},
V(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this.a,e=b.a,d=new Float64Array(9)
for(t=f.length,s=e.length,r=0;r<3;++r)for(q=r*3,p=q+1,o=q+2,n=0;n<3;++n){m=q+n
if(!(q<t))return A.a(f,q)
l=f[q]
if(!(n<s))return A.a(e,n)
k=e[n]
if(!(p<t))return A.a(f,p)
j=f[p]
i=3+n
if(!(i<s))return A.a(e,i)
i=e[i]
if(!(o<t))return A.a(f,o)
h=f[o]
g=6+n
if(!(g<s))return A.a(e,g)
g=e[g]
if(!(m<9))return A.a(d,m)
d[m]=l*k+j*i+h*g}return new A.C(d)}}
A.ct.prototype={
$3(a,b,c){var t,s,r,q,p,o,n,m,l
u.H.a(a)
for(t=this.b,s=this.a,r=s.$flags|0,q=0;q<8;++q){p=a[q]
if(p===0)continue
o=s[q]
r&2&&A.p(s)
s[q]=o+c*p*b
for(n=0;n<8;++n){o=t[q]
m=o[n]
l=a[n]
o.$flags&2&&A.p(o)
o[n]=m+c*p*l}}},
$S:26}
A.c_.prototype={
aH(){var t,s,r,q,p,o,n=this.a,m=n.t(0,0),l=m.a,k=m.b
for(t=0,s=0;s<36;++s){r=s*3.141592653589793/18
q=n.t(170*Math.cos(r),170*Math.sin(r))
p=q.a-l
o=q.b-k
t+=Math.sqrt(p*p+o*o)}return t/36}}
A.ch.prototype={
Z(a,b,a0,a1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
a0*=c.d
t=c.e
s=t.length
if(0>=s)return A.a(t,0)
r=t[0]
q=c.f
p=q.length
if(0>=p)return A.a(q,0)
o=q[0]
n=c.r
m=n.length
if(0>=m)return A.a(n,0)
l=n[0]
k=c.w
j=k.length
if(0>=j)return A.a(k,0)
i=k[0]
if(1>=s)return A.a(t,1)
h=t[1]
if(1>=p)return A.a(q,1)
g=q[1]
if(1>=m)return A.a(n,1)
f=n[1]
if(1>=j)return A.a(k,1)
e=k[1]
if(2>=s)return A.a(t,2)
t=t[2]
if(2>=p)return A.a(q,2)
q=q[2]
if(2>=m)return A.a(n,2)
n=n[2]
if(2>=j)return A.a(k,2)
d=t*a+q*b+n*a0+k[2]
k=c.a
return new A.n((k*(r*a+o*b+l*a0+i)/d+c.b)*a1,(k*(h*a+g*b+f*a0+e)/d+c.c)*a1)},
aK(){var t,s,r,q,p,o,n,m,l,k=this,j=k.e,i=j.length
if(0>=i)return A.a(j,0)
t=j[0]
s=k.w
r=s.length
if(0>=r)return A.a(s,0)
q=s[0]
if(1>=i)return A.a(j,1)
p=j[1]
if(1>=r)return A.a(s,1)
o=s[1]
if(2>=i)return A.a(j,2)
j=j[2]
if(2>=r)return A.a(s,2)
s=s[2]
n=-(t*q+p*o+j*s)
j=k.f
p=j.length
if(0>=p)return A.a(j,0)
t=j[0]
if(1>=p)return A.a(j,1)
r=j[1]
if(2>=p)return A.a(j,2)
m=-(t*q+r*o+j[2]*s)
j=k.r
r=j.length
if(0>=r)return A.a(j,0)
t=j[0]
if(1>=r)return A.a(j,1)
p=j[1]
if(2>=r)return A.a(j,2)
l=-(t*q+p*o+j[2]*s)
return Math.acos(B.c.Y(Math.abs(l)/Math.sqrt(n*n+m*m+l*l),0,1))*180/3.141592653589793}}
A.ci.prototype={
$2(a,b){return A.y(a)+A.y(b)},
$S:2}
A.cj.prototype={
$1(a){var t,s,r
u.H.a(a)
t=a[0]
s=a[1]
r=a[2]
return Math.sqrt(t*t+s*s+r*r)},
$S:27}
A.L.prototype={
ab(){return"PlaceHint."+this.b}}
A.d9.prototype={
$3(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i
u.Y.a(a)
A.y(b)
A.y(c)
t=A.eX(A.dv(A.o(b),A.o(c),a))
s=A.f5(t)
r=t.a
q=r==null
p=!q
o=p&&t.b===B.d
n=A.d([],u.s)
for(m=s.length,l=0;l<s.length;s.length===m||(0,A.t)(s),++l)n.push(s[l].b)
m=A.f6(B.a.gak(s))
if(p){p=r.aH()
k=Math.min(r.c,r.d)
j=r.e
j===$&&A.h()
i=j==null?null:j.aK()
if(i==null)i=0
p=p/k>=0.26&&i>=20&&i<=60&&A.dV(r)}else p=!1
r=q?null:B.h.bj(r.a.a)
q=t.c
q=q==null?null:A.d([q.a,q.b,q.c,q.d,q.e],u.n)
return A.d7(A.dr(["ok",o,"problem",t.b.b,"hints",n,"text",m,"zone",p,"H",r,"rough",q,"ms",t.w],u.N,u.X))},
$S:28}
A.da.prototype={
$4(a,b,c,d){var t,s,r
u.Y.a(a)
A.y(b)
A.y(c)
u.c.a(d)
t=A.dv(A.o(b),A.o(c),a)
s=t.a
r=t.b
return A.eY(A.dN(t),s,r,A.eq(d,s,r))},
$S:29}
A.db.prototype={
$2(a,b){var t=A.eJ(A.y(a),A.y(b))
return A.d7(A.dr(["label",t.b,"value",t.a,"number",t.f,"mult",t.r],u.N,u.K))},
$S:30}
A.dc.prototype={
$3(a,b,c){var t,s
u.c.a(a)
A.y(b)
A.y(c)
t=$.ez
$.ez=t+1
s=new A.bA(A.eq(a,A.o(b),A.o(c)),A.d([],u.n),A.d([],u.f))
s.b6()
$.bW.n(0,t,s)
return t},
$S:31}
A.dd.prototype={
$4(a,b,c,d){var t,s,r,q,p,o,n,m,l,k
A.y(a)
u.Y.a(b)
A.y(c)
A.y(d)
t=$.bW.u(0,A.o(a))
if(t==null)return A.d7([])
s=t.be(A.dv(A.o(c),A.o(d),b))
r=A.d([],u.d)
for(q=s.length,p=u.N,o=u.X,n=0;n<s.length;s.length===q||(0,A.t)(s),++n){m=s[n]
l=A.cC(p,o)
l.n(0,"kind",m.a.b)
k=m.b
if(k!=null)l.a2(0,A.dr(["label",k.b,"value",k.a,"number",k.f,"mult",k.r,"x",k.d,"y",k.e],p,o))
l.n(0,"u",m.c)
l.n(0,"v",m.d)
l.n(0,"confidence",m.e)
r.push(l)}return A.d7(r)},
$S:32}
A.de.prototype={
$1(a){var t=$.bW.u(0,A.o(A.y(a)))
if(t!=null){t.ax=t.ay=t.ch=null
t.CW=t.cx=!1
t.cy=t.db=t.dx=0
B.a.ai(t.fx)}},
$S:0}
A.df.prototype={
$1(a){var t=$.bW.u(0,A.o(A.y(a)))
if(t!=null){B.a.ai(t.fx)
t.ax=t.ay=null}},
$S:0}
A.dg.prototype={
$1(a){$.bW.bh(0,A.o(A.y(a)))},
$S:0};(function aliases(){var t=J.ae.prototype
t.aM=t.k
t=A.m.prototype
t.ao=t.I})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._static_0
t(J,"fX","f9",22)
s(A,"h9","ff",1)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.i,null)
r(A.i,[A.dq,J.bB,A.b5,J.aQ,A.e,A.aR,A.cp,A.cI,A.a3,A.b1,A.ba,A.b6,A.aU,A.R,A.V,A.aa,A.af,A.cB,A.a2,A.U,A.bS,A.cU,A.bf,A.aF,A.bT,A.as,A.m,A.cP,A.cR,A.aq,A.cJ,A.bP,A.aT,A.Z,A.N,A.bU,A.a8,A.ab,A.cX,A.bA,A.cG,A.aB,A.C,A.c_,A.ch])
r(J.bB,[J.bE,J.aW,J.aY,J.aX,J.aZ,J.aC,J.aD])
r(J.aY,[J.ae,J.k,A.b4])
r(J.ae,[J.bK,J.aG,J.ad])
s(J.bC,A.b5)
s(J.cz,J.k)
r(J.aC,[J.aV,J.bF])
r(A.e,[A.ah,A.j,A.a5,A.ar,A.a6])
r(A.ah,[A.al,A.bs])
s(A.bc,A.al)
s(A.bb,A.bs)
s(A.aS,A.bb)
r(A.cp,[A.bG,A.cH,A.cQ,A.bZ,A.cL,A.ak,A.bR,A.cN,A.b7,A.ck])
r(A.j,[A.x,A.an,A.b_,A.be])
r(A.x,[A.b8,A.S])
s(A.am,A.a5)
s(A.aA,A.a6)
r(A.V,[A.aH,A.aI,A.aJ])
s(A.n,A.aH)
s(A.G,A.aI)
s(A.bm,A.aJ)
r(A.aa,[A.by,A.bz,A.bQ,A.d3,A.d5,A.d8,A.cg,A.cc,A.cd,A.c6,A.c7,A.c2,A.c9,A.co,A.ct,A.cj,A.d9,A.da,A.dc,A.dd,A.de,A.df,A.dg])
r(A.by,[A.cE,A.ce])
r(A.bQ,[A.bO,A.az])
r(A.af,[A.ap,A.bd])
r(A.bz,[A.cA,A.d4,A.cD,A.cf,A.c0,A.c5,A.c4,A.c1,A.c3,A.ca,A.cb,A.cn,A.cl,A.cm,A.ci,A.db])
s(A.E,A.b4)
r(A.E,[A.bi,A.bk])
s(A.bj,A.bi)
s(A.ag,A.bj)
s(A.bl,A.bk)
s(A.b3,A.bl)
r(A.ag,[A.bH,A.b2])
r(A.b3,[A.bI,A.bJ,A.F])
s(A.bV,A.cQ)
s(A.bg,A.bd)
s(A.bn,A.aF)
s(A.bh,A.bn)
r(A.ak,[A.bN,A.cu])
r(A.cP,[A.a_,A.ac,A.L])
t(A.bs,A.m)
t(A.bi,A.m)
t(A.bj,A.R)
t(A.bk,A.m)
t(A.bl,A.R)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{c:"int",b:"double",A:"num",M:"String",D:"bool",aq:"Null",l:"List",i:"Object",aE:"Map",B:"JSObject"},mangledNames:{},types:["aq(b)","c()","b(b,b)","~(aT,c)","~(i?,i?)","i?(i?)","+(b,b)(c,b)","b(b)","~(b)","C?()","D(a8)","c(c,c)","@(@)","D(c)","D(N)","D(c,c)","c(+(b,c),+(b,c))","c(+(b,c))","c(N,N)","~(X,X)","+(b,b)(b,b)","b(X)","c(@,@)","c(l<c>,l<c>)","@(@,M)","b(b,b,b,b)","~(l<b>,b,b)","b(l<b>)","i?(F,b,b)","b(F,b,b,k<i?>)","i?(b,b)","b(k<i?>,b,b)","i?(b,F,b,b)","@(M)","~(b,b)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.n&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.G&&a.b(d.a)&&b.b(d.b)&&c.b(d.c),"4;mx,my,ux,uy":a=>b=>b instanceof A.bm&&A.hA(a,b.a)}}
A.fA(v.typeUniverse,JSON.parse('{"bK":"ae","aG":"ae","ad":"ae","k":{"l":["1"],"j":["1"],"B":[],"e":["1"]},"bE":{"D":[],"u":[]},"aW":{"u":[]},"aY":{"B":[]},"ae":{"B":[]},"bC":{"b5":[]},"cz":{"k":["1"],"l":["1"],"j":["1"],"B":[],"e":["1"]},"aQ":{"v":["1"]},"aC":{"b":[],"A":[],"a0":["A"]},"aV":{"b":[],"c":[],"A":[],"a0":["A"],"u":[]},"bF":{"b":[],"A":[],"a0":["A"],"u":[]},"aD":{"M":[],"a0":["M"],"u":[]},"ah":{"e":["2"]},"aR":{"v":["2"]},"al":{"ah":["1","2"],"e":["2"],"e.E":"2"},"bc":{"al":["1","2"],"ah":["1","2"],"j":["2"],"e":["2"],"e.E":"2"},"bb":{"m":["2"],"l":["2"],"ah":["1","2"],"j":["2"],"e":["2"]},"aS":{"bb":["1","2"],"m":["2"],"l":["2"],"ah":["1","2"],"j":["2"],"e":["2"],"m.E":"2","e.E":"2"},"j":{"e":["1"]},"x":{"j":["1"],"e":["1"]},"b8":{"x":["1"],"j":["1"],"e":["1"],"e.E":"1","x.E":"1"},"a3":{"v":["1"]},"a5":{"e":["2"],"e.E":"2"},"am":{"a5":["1","2"],"j":["2"],"e":["2"],"e.E":"2"},"b1":{"v":["2"]},"S":{"x":["2"],"j":["2"],"e":["2"],"e.E":"2","x.E":"2"},"ar":{"e":["1"],"e.E":"1"},"ba":{"v":["1"]},"a6":{"e":["1"],"e.E":"1"},"aA":{"a6":["1"],"j":["1"],"e":["1"],"e.E":"1"},"b6":{"v":["1"]},"an":{"j":["1"],"e":["1"],"e.E":"1"},"aU":{"v":["1"]},"n":{"aH":[],"V":[]},"G":{"aI":[],"V":[]},"bm":{"aJ":[],"V":[]},"aa":{"ao":[]},"by":{"ao":[]},"bz":{"ao":[]},"bQ":{"ao":[]},"bO":{"ao":[]},"az":{"ao":[]},"ap":{"af":["1","2"],"e_":["1","2"],"aE":["1","2"]},"b_":{"j":["1"],"e":["1"],"e.E":"1"},"a2":{"v":["1"]},"aH":{"V":[]},"aI":{"V":[]},"aJ":{"V":[]},"F":{"cM":[],"m":["c"],"E":["c"],"l":["c"],"a1":["c"],"j":["c"],"B":[],"e":["c"],"R":["c"],"u":[],"m.E":"c"},"b4":{"B":[]},"E":{"a1":["1"],"B":[]},"ag":{"m":["b"],"E":["b"],"l":["b"],"a1":["b"],"j":["b"],"B":[],"e":["b"],"R":["b"]},"b3":{"m":["c"],"E":["c"],"l":["c"],"a1":["c"],"j":["c"],"B":[],"e":["c"],"R":["c"]},"bH":{"ag":[],"cr":[],"m":["b"],"E":["b"],"l":["b"],"a1":["b"],"j":["b"],"B":[],"e":["b"],"R":["b"],"u":[],"m.E":"b"},"b2":{"ag":[],"X":[],"m":["b"],"E":["b"],"l":["b"],"a1":["b"],"j":["b"],"B":[],"e":["b"],"R":["b"],"u":[],"m.E":"b"},"bI":{"cw":[],"m":["c"],"E":["c"],"l":["c"],"a1":["c"],"j":["c"],"B":[],"e":["c"],"R":["c"],"u":[],"m.E":"c"},"bJ":{"cx":[],"m":["c"],"E":["c"],"l":["c"],"a1":["c"],"j":["c"],"B":[],"e":["c"],"R":["c"],"u":[],"m.E":"c"},"bd":{"af":["1","2"],"aE":["1","2"]},"bg":{"bd":["1","2"],"af":["1","2"],"aE":["1","2"]},"be":{"j":["1"],"e":["1"],"e.E":"1"},"bf":{"v":["1"]},"bh":{"aF":["1"],"j":["1"],"e":["1"]},"as":{"v":["1"]},"af":{"aE":["1","2"]},"aF":{"j":["1"],"e":["1"]},"bn":{"aF":["1"],"j":["1"],"e":["1"]},"b":{"A":[],"a0":["A"]},"c":{"A":[],"a0":["A"]},"l":{"j":["1"],"e":["1"]},"A":{"a0":["A"]},"M":{"a0":["M"]},"cx":{"l":["c"],"j":["c"],"e":["c"]},"cM":{"l":["c"],"j":["c"],"e":["c"]},"cw":{"l":["c"],"j":["c"],"e":["c"]},"cr":{"l":["b"],"j":["b"],"e":["b"]},"X":{"l":["b"],"j":["b"],"e":["b"]}}'))
A.fz(v.typeUniverse,JSON.parse('{"bs":2,"E":1,"bn":1}'))
var u=(function rtii(){var t=A.bu
return{_:t("a0<@>"),O:t("j<@>"),B:t("cr"),q:t("X"),Z:t("ao"),k:t("cw"),U:t("cx"),l:t("e<b>"),R:t("e<@>"),e:t("e<c>"),r:t("k<ab>"),w:t("k<X>"),W:t("k<C>"),v:t("k<l<c>>"),D:t("k<l<A>>"),d:t("k<aE<M,i?>>"),h:t("k<L>"),f:t("k<+(b,b)>"),p:t("k<+(b,c)>"),C:t("k<+(b,b,b)>"),s:t("k<M>"),x:t("k<N>"),G:t("k<a8>"),n:t("k<b>"),b:t("k<@>"),t:t("k<c>"),c:t("k<i?>"),a:t("k<A>"),T:t("aW"),m:t("B"),g:t("ad"),da:t("a1<@>"),H:t("l<b>"),j:t("l<@>"),L:t("l<c>"),Q:t("ag"),Y:t("F"),P:t("aq"),K:t("i"),cY:t("hF"),F:t("+()"),V:t("+(b,c)"),N:t("M"),bW:t("u"),bX:t("cM"),cr:t("aG"),bP:t("ar<a8>"),J:t("N"),A:t("bg<i?,i?>"),E:t("bU"),am:t("a8"),y:t("D"),bH:t("D(a8)"),i:t("b"),z:t("@"),S:t("c"),bc:t("dU<aq>?"),aQ:t("B?"),X:t("i?"),aD:t("M?"),M:t("bT?"),u:t("D?"),I:t("b?"),a3:t("c?"),ae:t("A?"),o:t("A")}})();(function constants(){var t=hunkHelpers.makeConstList
B.O=J.bB.prototype
B.a=J.k.prototype
B.b=J.aV.prototype
B.c=J.aC.prototype
B.P=J.ad.prototype
B.Q=J.aY.prototype
B.h=A.b2.prototype
B.i=A.F.prototype
B.u=J.bK.prototype
B.l=J.aG.prototype
B.d=new A.a_(0,"none")
B.v=new A.a_(1,"noBoard")
B.w=new A.a_(2,"tooSmall")
B.m=new A.a_(3,"cutOff")
B.x=new A.a_(4,"covered")
B.y=new A.a_(5,"tooDark")
B.f=new A.a_(6,"unsure")
B.z=new A.aU(A.bu("aU<0&>"))
B.o=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.A=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.F=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.B=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.E=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.D=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.C=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.n=function(hooks) { return hooks; }

B.e=new A.cI()
B.G=new A.ac(0,"dart")
B.K=new A.ac(4,"bigChange")
B.L=new A.ac(5,"boardMoved")
B.H=new A.ac(1,"pulled")
B.M=new A.ab(B.H,null,null,null,1)
B.J=new A.ac(3,"hand")
B.p=new A.ab(B.J,null,null,null,1)
B.I=new A.ac(2,"moving")
B.N=new A.ab(B.I,null,null,null,1)
B.R=t([60,120],u.n)
B.S=t([0.18,0.12,0.08],u.n)
B.T=t([20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],u.t)
B.q=t([-1,0,1],u.t)
B.U=new A.L(0,"ok")
B.V=new A.L(1,"noBoard")
B.r=new A.L(2,"closer")
B.t=new A.L(3,"cutOff")
B.W=new A.L(4,"moreSide")
B.X=new A.L(5,"lessSide")
B.j=new A.L(6,"moreLight")
B.Y=new A.L(7,"covered")
B.Z=new A.L(9,"unsure")
B.k=new A.n(0,0)
B.a_=new A.n(100,100)
B.a0=new A.n(100,-100)
B.a1=new A.n(-100,100)
B.a2=new A.n(-100,-100)
B.a3=A.bv("cr")
B.a4=A.bv("X")
B.a5=A.bv("cw")
B.a6=A.bv("cx")
B.a7=A.bv("i")
B.a8=A.bv("cM")})();(function staticFields(){$.cS=null
$.K=A.d([],A.bu("k<i>"))
$.e1=null
$.cF=0
$.dt=A.h9()
$.dQ=null
$.dP=null
$.eG=null
$.eC=null
$.eI=null
$.d0=null
$.d6=null
$.dG=null
$.cT=A.d([],A.bu("k<l<i>?>"))
$.bW=A.cC(u.S,A.bu("bA"))
$.ez=1})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"hE","eM",()=>A.d2("_$dart_dartClosure"))
t($,"hD","bw",()=>A.d2("_$dart_dartClosure_dartJSInterop"))
t($,"hI","eN",()=>A.d([new J.bC()],A.bu("k<b5>")))
t($,"hH","bX",()=>A.di(B.a7))
t($,"hG","dK",()=>{A.fg()
return $.cF})})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBufferView:A.b4,Float32Array:A.bH,Float64Array:A.b2,Int32Array:A.bI,Int8Array:A.bJ,Uint8Array:A.F})
hunkHelpers.setOrUpdateLeafTags({ArrayBufferView:false,Float32Array:true,Float64Array:true,Int32Array:true,Int8Array:true,Uint8Array:false})
A.E.$nativeSuperclassTag="ArrayBufferView"
A.bi.$nativeSuperclassTag="ArrayBufferView"
A.bj.$nativeSuperclassTag="ArrayBufferView"
A.ag.$nativeSuperclassTag="ArrayBufferView"
A.bk.$nativeSuperclassTag="ArrayBufferView"
A.bl.$nativeSuperclassTag="ArrayBufferView"
A.b3.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$1$1=function(a){return this(a)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.hy
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
//# sourceMappingURL=autoscore-core.js.map

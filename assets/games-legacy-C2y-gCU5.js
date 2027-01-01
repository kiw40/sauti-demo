(function(){function e(t){"@babel/helpers - typeof";return e=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},e(t)}function t(e,t,r,i){var o=n(a(1&i?e.prototype:e),t,r);return 2&i&&typeof o==`function`?function(e){return o.apply(r,e)}:o}function n(){return(n=typeof Reflect<`u`&&Reflect.get?Reflect.get.bind():function(e,t,n){var r=function(e,t){for(;!{}.hasOwnProperty.call(e,t)&&(e=a(e))!==null;);return e}(e,t);if(r){var i=Object.getOwnPropertyDescriptor(r,t);return i.get?i.get.call(arguments.length<3?e:n):i.value}}).apply(null,arguments)}function r(t,n,r){return n=a(n),function(t,n){if(n&&(e(n)==`object`||typeof n==`function`))return n;if(n!==void 0)throw TypeError(`Derived constructors may only return object or undefined`);return function(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}(t)}(t,i()?Reflect.construct(n,r||[],a(t).constructor):n.apply(t,r))}function i(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(i=function(){return!!e})()}function a(e){return a=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)},a(e)}function o(e,t){if(typeof t!=`function`&&t!==null)throw TypeError(`Super expression must either be null or a function`);e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&s(e,t)}function s(e,t){return s=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e},s(e,t)}function c(e,t){if(!{}.isPrototypeOf.call(t.prototype,e))throw TypeError(`Cannot call a class as a function`)}function l(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,y(r.key),r)}}function u(e,t,n){return t&&l(e.prototype,t),n&&l(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function d(){var e,t,n=typeof Symbol==`function`?Symbol:{},r=n.iterator||`@@iterator`,i=n.toStringTag||`@@toStringTag`;function a(n,r,i,a){var c=r&&r.prototype instanceof s?r:s,l=Object.create(c.prototype);return f(l,`_invoke`,function(n,r,i){var a,s,c,l=0,u=i||[],d=!1,f={p:0,n:0,v:e,a:p,f:p.bind(e,4),d:function(t,n){return a=t,s=0,c=e,f.n=n,o}};function p(n,r){for(s=n,c=r,t=0;!d&&l&&!i&&t<u.length;t++){var i,a=u[t],p=f.p,m=a[2];n>3?(i=m===r)&&(c=a[(s=a[4])?5:(s=3,3)],a[4]=a[5]=e):a[0]<=p&&((i=n<2&&p<a[1])?(s=0,f.v=r,f.n=a[1]):p<m&&(i=n<3||a[0]>r||r>m)&&(a[4]=n,a[5]=r,f.n=m,s=0))}if(i||n>1)return o;throw d=!0,r}return function(i,u,m){if(l>1)throw TypeError(`Generator is already running`);for(d&&u===1&&p(u,m),s=u,c=m;(t=s<2?e:c)||!d;){a||(s?(s>1&&(f.n=s<3?-1:c),p(s,c)):f.v=c);try{if(l=2,a){if(s||(i=`next`),t=a[i]){if(!(t=t.call(a,c)))throw TypeError(`iterator result is not an object`);if(!t.done)return t;c=t.value,s<2&&(s=0)}else s===1&&(t=a.return)&&t.call(a),s<2&&(c=TypeError(`The iterator does not provide a '`+i+`' method`),s=1);a=e}else if((t=(d=f.n<0)?c:n.call(r,f))!==o)break}catch(t){a=e,s=1,c=t}finally{l=1}}return{value:t,done:d}}}(n,i,a),!0),l}var o={};function s(){}function c(){}function l(){}t=Object.getPrototypeOf;var u=[][r]?t(t([][r]())):(f(t={},r,function(){return this}),t),p=l.prototype=s.prototype=Object.create(u);function m(e){return Object.setPrototypeOf?Object.setPrototypeOf(e,l):(e.__proto__=l,f(e,i,`GeneratorFunction`)),e.prototype=Object.create(p),e}return c.prototype=l,f(p,`constructor`,l),f(l,`constructor`,c),c.displayName=`GeneratorFunction`,f(l,i,`GeneratorFunction`),f(p),f(p,i,`Generator`),f(p,r,function(){return this}),f(p,`toString`,function(){return`[object Generator]`}),(d=function(){return{w:a,m}})()}function f(e,t,n,r){var i=Object.defineProperty;try{i({},``,{})}catch(e){i=0}f=function(e,t,n,r){function a(t,n){f(e,t,function(e){return this._invoke(t,n,e)})}t?i?i(e,t,{value:n,enumerable:!r,configurable:!r,writable:!r}):e[t]=n:(a(`next`,0),a(`throw`,1),a(`return`,2))},f(e,t,n,r)}function p(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function m(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?p(Object(n),!0).forEach(function(t){v(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):p(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function h(e,t,n,r,i,a,o){try{var s=e[a](o),c=s.value}catch(e){n(e);return}s.done?t(c):Promise.resolve(c).then(r,i)}function g(e){return function(){var t=this,n=arguments;return new Promise(function(r,i){var a=e.apply(t,n);function o(e){h(a,r,i,o,s,`next`,e)}function s(e){h(a,r,i,o,s,`throw`,e)}o(void 0)})}}function _(e,t){return function(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(Array.isArray(e)&&(n==null||n===(typeof Symbol<`u`&&[][Symbol.iterator])||n===[][`@@iterator`]))return e;if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&(o=n.return)!=null&&(o=o.call(n),Object(o)!==o))return}finally{if(l)throw i}}return s}}(e,t)||S(e,t)||function(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function v(e,t,n){return(t=y(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function y(t){var n=b(t,`string`);return e(n)==`symbol`?n:n+``}function b(t,n){if(e(t)!=`object`&&typeof t!=`function`||!t)return t;for(var r,i,a=b.call,o=typeof Symbol<`u`&&(r=t[Symbol.toPrimitive])!=null,s=o?1:2;s--;)if((o||typeof(r=n===`string`==!s?t.valueOf:t.toString)==`function`)&&(e(i=o?a.call(r,t,n||`default`):a.call(r,t))!=`object`&&typeof i!=`function`||!i))return i;throw TypeError(o?`@@toPrimitive must return a primitive value.`:`Cannot convert object to primitive value`)}function x(e){var t=function(e){var t=typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(Array.isArray(e)&&(t==null||t===(typeof Symbol<`u`&&[][Symbol.iterator])||t===[][`@@iterator`]))return e;if(t!=null){for(var n,r=[],i=t.call(e);!(n=i.next()).done;)r.push(n.value);return r}}(e);return t===e?C(e):t||S(e)||function(){throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function S(e,t){if(e){if(typeof e==`string`)return C(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?C(e,t):void 0}}function C(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function w(e,t){var n=typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(!n){if(Array.isArray(e)||(n=function(e,t){if(e){if(typeof e==`string`)return T(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?T(e,t):void 0}}(e))||t&&e&&typeof e.length==`number`){n&&(e=n);var r=0,i=function(){};return{s:i,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(e){throw e},f:i}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var a,o=!0,s=!1;return{s:function(){n=n.call(e)},n:function(){var e=n.next();return o=e.done,e},e:function(e){s=!0,a=e},f:function(){try{if(!o){var e=n.return;if(e!=null&&(e=e.call(n),Object(e)!==e))throw TypeError(`iterator result is not an object`)}}finally{if(s)throw a}}}}function T(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}System.register([`./index-legacy-x1CYofNG.js`],function(e,n){var i,a,s,l,f,p,h,y,b,S,C,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,ee,te,ne,re,ie,ae,oe,se,ce,le,ue,de,fe,pe,me,he,ge,_e,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,en,tn,nn,rn,an,on,G,sn,cn,ln,K,un,dn,fn,pn,mn,hn,gn,_n,er,tr,nr,rr,ir,ar,or,sr,cr,lr,ur,dr,fr,pr,mr,hr,gr,_r,ei,ti,ni,ri,ii,ai,oi,si,ci,li,ui,di,fi,pi,mi,hi,q,gi,J,_i,ea,Y,ta,na,ra,ia,aa,oa,sa,ca,la,ua,da,fa,pa,ma,ha,ga,_a,eo,to,no,ro,io,ao,oo,so,co,lo,uo,fo,po,mo,ho,go,_o,es,ts,ns,rs,is,as,os,ss,cs,ls,us,ds,fs,ps,ms,hs,gs,_s,ec,tc,nc,rc,ic,ac,oc,sc,cc,lc,uc,dc,fc,pc,mc,hc,gc,_c,el,tl,nl,rl,il,al,ol,sl,cl,ll,ul,dl,fl,pl,ml,hl,gl,_l,eu,tu,nu,ru,iu,au,ou,su,cu,lu,uu,du,fu,pu,mu,hu,gu,_u,ed,td,nd,rd,id,ad,od,sd,cd,ld,ud,dd,fd,pd,md,hd,gd,_d,ef,tf,nf,rf,af,of,sf,cf,lf,uf,df,ff,pf,mf,hf,gf,_f,ep,tp,np,rp,ip,ap,op,sp,cp,lp,up,dp,fp,pp,mp,hp,gp,_p,em,tm,nm,rm,im,am,om,sm,cm,lm,um,dm,fm,pm,mm,hm,gm,_m,eh,th,nh,rh,ih,ah,oh,sh,ch,lh,uh,dh,fh,ph,mh,hh,gh,_h,eg,tg,ng,rg,ig,ag,og,sg,cg,lg,ug,dg,fg,pg,mg,hg,gg,_g,e_,t_,n_,r_,i_,a_,o_,s_,c_,l_,u_,d_,f_,p_,m_,h_,g_,__,e1,t1,n1,r1,i1,X,a1,o1,s1,c1,l1,u1,d1,f1,p1,m1,h1,g1,_1,e0,t0,n0,r0,i0,a0,o0,s0,c0,l0,u0,d0,f0,p0,m0,h0,g0,_0,ev,tv,nv,rv,iv,av,ov,sv,cv,lv,uv,dv,fv,pv,mv,hv,gv,_v,ey,ty,ny,ry,iy,ay,oy,sy,cy,ly,uy,dy,fy,py,Z,my;function hy(){return j!=null||(j=new AudioContext),j.state===`suspended`&&j.resume(),j}function gy(e){var t=`Novice`,n=w(N),r;try{for(n.s();!(r=n.n()).done;){var i=r.value;e>=i.min&&(t=i.title)}}catch(e){n.e(e)}finally{n.f()}return t}function _y(e,t){return`${e} has ascended to ${gy(t)} with ${t.toLocaleString(`en-US`)} points in Worth Quest`}function e2(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function t2(){var e,t=[...arguments],n=`THREE.`+t.shift();ui?ui.apply(void 0,[`log`,n].concat(t)):(e=console).log.apply(e,[n].concat(t))}function n2(e){var t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){var n=e[1];n&&n.isStackTrace?e[0]+=` `+n.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Q(){var e=[...arguments];e=n2(e);var t=`THREE.`+e.shift();if(ui)ui.apply(void 0,[`warn`,t].concat(x(e)));else{var n,r=e[0];r&&r.isStackTrace?console.warn(r.getError(t)):(n=console).warn.apply(n,[t].concat(x(e)))}}function $(){var e=[...arguments];e=n2(e);var t=`THREE.`+e.shift();if(ui)ui.apply(void 0,[`error`,t].concat(x(e)));else{var n,r=e[0];r&&r.isStackTrace?console.error(r.getError(t)):(n=console).error.apply(n,[t].concat(x(e)))}}function r2(){var e=[...arguments],t=e.join(` `);t in li||(li[t]=!0,Q.apply(void 0,e))}function i2(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}function a2(){var e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(pi[e&255]+pi[e>>8&255]+pi[e>>16&255]+pi[e>>24&255]+`-`+pi[t&255]+pi[t>>8&255]+`-`+pi[t>>16&15|64]+pi[t>>24&255]+`-`+pi[n&63|128]+pi[n>>8&255]+`-`+pi[n>>16&255]+pi[n>>24&255]+pi[r&255]+pi[r>>8&255]+pi[r>>16&255]+pi[r>>24&255]).toLowerCase()}function o2(e,t,n){return Math.max(t,Math.min(n,e))}function s2(e,t,n){return(1-n)*e+n*t}function c2(e){return Math.pow(2,Math.floor(Math.log2(e)))}function l2(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function u2(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;var n=l2(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function d2(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;var n=l2(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}function f2(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function p2(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function m2(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?oa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Q(`Texture: Unable to serialize Texture.`),{})}function h2(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}function g2(e,t,n,r,i){for(var a=0,o=e.length-3;a<=o;a+=3){pl.fromArray(e,a);var s=i.x*Math.abs(pl.x)+i.y*Math.abs(pl.y)+i.z*Math.abs(pl.z),c=t.dot(pl),l=n.dot(pl),u=r.dot(pl);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>s)return!1}return!0}function _2(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=a2()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}function e4(e,t,n,r,i,a){md.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?hd.copy(md):(hd.x=a*md.x-i*md.y,hd.y=i*md.x+a*md.y),e.copy(t),e.x+=hd.x,e.y+=hd.y,e.applyMatrix4(gd)}function t4(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,_f),e.getVertexAttribute(`position`,c,ep),e.getVertexAttribute(`position`,l,tp);var u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;dp.copy(s),dp.applyMatrix4(e.matrixWorld);var c=n.ray.origin.distanceTo(dp);return c<n.near||c>n.far?null:{distance:c,point:dp.clone(),object:e}}(e,t,n,r,_f,ep,tp,up);if(u){var d=new J;_c.getBarycoord(up,_f,ep,tp,d),i&&(e.getVertexAttribute(`uv`,s,ap),e.getVertexAttribute(`uv`,c,op),e.getVertexAttribute(`uv`,l,sp),u.uv=new q().addScaledVector(ap,d.x).addScaledVector(op,d.y).addScaledVector(sp,d.z)),a&&(e.getVertexAttribute(`uv1`,s,ap),e.getVertexAttribute(`uv1`,c,op),e.getVertexAttribute(`uv1`,l,sp),u.uv1=new q().addScaledVector(ap,d.x).addScaledVector(op,d.y).addScaledVector(sp,d.z)),o&&(e.getVertexAttribute(`normal`,s,np),e.getVertexAttribute(`normal`,c,rp),e.getVertexAttribute(`normal`,l,ip),u.normal=new J().addScaledVector(np,d.x).addScaledVector(rp,d.y).addScaledVector(ip,d.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));var f={a:s,b:c,c:l,normal:new J,materialIndex:0};_c.getNormal(_f,ep,tp,f.normal),u.face=f,u.barycoord=d}return u}function n4(e){var t={};for(var n in e)for(var r in t[n]={},e[n]){var i=e[n][r];if(i4(i))i.isRenderTargetTexture?(Q(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(i4(i[0])){for(var a=[],o=0,s=i.length;o<s;o++)a[o]=i[o].clone();t[n][r]=a}else t[n][r]=i.slice()}else t[n][r]=i}return t}function r4(e){for(var t={},n=0;n<e.length;n++){var r=n4(e[n]);for(var i in r)t[i]=r[i]}return t}function i4(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function a4(e){var t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ia.workingColorSpace}function o4(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function s4(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function c4(e,t,n,r,i){var a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function l4(e,t,n,r,i){var a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function u4(e,t,n,r,i){for(var a=(e-t)/(i-t),o=0;o<8;o++){var s=c4(a,t,n,r,i)-e;if(Math.abs(s)<1e-10)break;var c=l4(a,t,n,r,i);if(Math.abs(c)<1e-10)break;a=Math.max(0,Math.min(1,a-s/c))}return a}function d4(e,t){for(var n=0,r=e.length;n!==r;n+=2)e[n]+=t}function f4(e,t){for(var n=0,r=e.length;n!==r;n+=2)e[n]*=t}function p4(e,t,n,r){var i=function(e){switch(e){case se:case ce:return{byteLength:1,components:1};case ue:case le:case me:return{byteLength:2,components:1};case he:case ge:return{byteLength:2,components:4};case fe:case de:case pe:return{byteLength:4,components:1};case et:case tt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case nt:return e*t;case st:case ct:return e*t/i.components*i.byteLength;case lt:case ut:return e*t*2/i.components*i.byteLength;case rt:return e*t*3/i.components*i.byteLength;case it:case dt:return e*t*4/i.components*i.byteLength;case ft:case pt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mt:case ht:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _t:case tn:return Math.max(e,16)*Math.max(t,8)/4;case gt:case en:return Math.max(e,8)*Math.max(t,8)/2;case nn:case rn:case on:case G:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case an:case sn:case cn:case ln:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case K:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case un:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case dn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case mn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case hn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case gn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _n:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case er:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ir:case ar:case or:return Math.ceil(e/4)*Math.ceil(t/4)*16;case sr:case cr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lr:case ur:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function m4(){var e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function h4(e){var t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);var r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){var a=t.get(r);(!a||a.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version})}else{var o=t.get(r);if(o===void 0)t.set(r,function(t,n){var r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();var s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(o.version<r.version){if(o.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){var a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);for(var s=0,c=1;c<o.length;c++){var l=o[s],u=o[c];u.start<=l.start+l.count+1?l.count=Math.max(l.count,u.start+u.count-l.start):(++s,o[s]=u)}o.length=s+1;for(var d=0,f=o.length;d<f;d++){var p=o[d];e.bufferSubData(i,p.start*a.BYTES_PER_ELEMENT,a,p.start,p.count)}r.clearUpdateRanges()}r.onUploadCallback()})(o.buffer,r,i),o.version=r.version}}}}}function g4(e,t,n){return new __(e,{minFilter:oe,generateMipmaps:t,type:me,colorSpace:ni,depthBuffer:n})}function _4(e,t,n){return new hm({name:e,uniforms:t,vertexShader:g_.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function e3(e){return _4(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function t3(e){return _4(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function n3(e,t,n,r,i,a){var o=new ec(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){var r=n.isScene===!0?n.background:null;if(r&&r.isTexture){var i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){var n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));var i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){var a=n.image;if(!(a&&(n.isCubeTexture===!0?a.length===6&&a.includes(void 0)===!1:a.height>0)))return null;m===null&&(m=new i1(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(o1,a4(e)),n.buffers.color.setClear(o1.r,o1.g,o1.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1;o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){var r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);var c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){var i=h(n);i&&i.isCubeTexture?(l===void 0&&((l=new fp(new sm(1,1,1),new hm({name:`BackgroundCubeMaterial`,uniforms:n4(a1.backgroundCube.uniforms),vertexShader:a1.backgroundCube.vertexShader,fragmentShader:a1.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1}))).geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(s1.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(c1),l.material.toneMapped=ia.getTransfer(i.colorSpace)!==ii,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&((c=new fp(new um(2,2),new hm({name:`BackgroundMaterial`,uniforms:n4(a1.background.uniforms),vertexShader:a1.background.vertexShader,fragmentShader:a1.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1}))).geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ia.getTransfer(i.colorSpace)!==ii,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function r3(e,t){var n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){for(var t=[],r=[],i=[],a=0;a<n;a++)t[a]=0,r[a]=0,i[a]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){for(var e=a.newAttributes,t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){var r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){for(var t=a.newAttributes,n=a.enabledAttributes,r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){var _=!1,v=function(t,n,i,a){var o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);var c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);var d=u[i.id];d===void 0&&(d={},u[i.id]=d);var f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){var i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(var l in c)if(c[l].location>=0){var u=i[l],d=o[l];if(d===void 0&&(l===`instanceMatrix`&&e.instanceMatrix&&(d=e.instanceMatrix),l===`instanceColor`&&e.instanceColor&&(d=e.instanceColor)),u===void 0||u.attribute!==d||d&&u.data!==d.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){var i={},o=t.attributes,s=0,c=n.getAttributes();for(var l in c)if(c[l].location>=0){var u=o[l];u===void 0&&(l===`instanceMatrix`&&e.instanceMatrix&&(u=e.instanceMatrix),l===`instanceColor`&&e.instanceColor&&(u=e.instanceColor));var d={};d.attribute=u,u&&u.data&&(d.data=u.data),i[l]=d,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();var o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(var l in s){var h=s[l];if(h.location>=0){var g=o[l];if(g===void 0&&(l===`instanceMatrix`&&n.instanceMatrix&&(g=n.instanceMatrix),l===`instanceColor`&&n.instanceColor&&(g=n.instanceColor)),g!==void 0){var _=g.normalized,v=g.itemSize,y=t.get(g);if(y===void 0)continue;var b=y.buffer,x=y.type,S=y.bytesPerElement,C=x===e.INT||x===e.UNSIGNED_INT||g.gpuType===1013;if(g.isInterleavedBufferAttribute){var w=g.data,T=w.isInterleavedBuffer===!0?w.stride:w.itemSize,E=g.offset;if(w.isInstancedInterleavedBuffer||w.isInstancedBufferAttribute){for(var D=0;D<h.locationSize;D++)f(h.location+D,w.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=w.meshPerAttribute*w.count)}else for(var O=0;O<h.locationSize;O++)d(h.location+O);e.bindBuffer(e.ARRAY_BUFFER,b);for(var k=0;k<h.locationSize;k++)m(h.location+k,v/h.locationSize,x,_,T*S,(E+v/h.locationSize*k)*S,C)}else{if(g.isInstancedBufferAttribute){for(var A=0;A<h.locationSize;A++)f(h.location+A,g.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=g.meshPerAttribute*g.count)}else for(var j=0;j<h.locationSize;j++)d(h.location+j);e.bindBuffer(e.ARRAY_BUFFER,b);for(var M=0;M<h.locationSize;M++)m(h.location+M,v/h.locationSize,x,_,v*S,v/h.locationSize*M*S,C)}}else if(c!==void 0){var N=c[l];if(N!==void 0)switch(N.length){case 2:e.vertexAttrib2fv(h.location,N);break;case 3:e.vertexAttrib3fv(h.location,N);break;case 4:e.vertexAttrib4fv(h.location,N);break;default:e.vertexAttrib1fv(h.location,N)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){for(var e in h(),r){var t=r[e];for(var n in t){var i=t[n];for(var a in i){var o=i[a];for(var s in o)c(o[s].object),delete o[s];delete i[a]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]!==void 0){var t=r[e.id];for(var n in t){var i=t[n];for(var a in i){var o=i[a];for(var s in o)c(o[s].object),delete o[s];delete i[a]}}delete r[e.id]}},releaseStatesOfObject:function(e){for(var t in r){var n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(var o in a){var s=a[o];for(var l in s)c(s[l].object),delete s[l];delete a[o]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(var t in r){var n=r[t];for(var i in n){var a=n[i];if(a[e.id]!==void 0){var o=a[e.id];for(var s in o)c(o[s].object),delete o[s];delete a[e.id]}}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function i3(e,t,n){var r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a!==0){t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);for(var o=0,s=0;s<a;s++)o+=i[s];n.update(o,r,1)}}}function a3(e,t,n,r){var i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}var o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(Q(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);var c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&Q(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&Q(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);var u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){var n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){var i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function o3(e){var t=this,n=null,r=0,i=!1,a=!1,o=new od,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){var n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){var d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{var h=a?0:r,g=h*4,_=m.clippingState||null;c.value=_,_=l(d,s,g,u);for(var v=0;v!==g;++v)_[v]=n[v];m.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=h}};function l(e,n,r,i){var a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){var u=r+a*4,d=n.matrixWorldInverse;s.getNormalMatrix(d),(l===null||l.length<u)&&(l=new Float32Array(u));for(var f=0,p=r;f!==a;++f,p+=4)o.copy(e[f]).applyMatrix4(d,s),o.normal.toArray(l,p),l[p+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function s3(e){var t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){var n=e.target;n.removeEventListener(`dispose`,a);var r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){var t=e.target;t.removeEventListener(`dispose`,o);var r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s){var c=arguments.length>1&&arguments[1]!==void 0&&arguments[1];return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){var i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){var c=n.get(t),l=c===void 0?0:c.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==l)return r===null&&(r=new _1(e)),c=a?r.fromEquirectangular(t,c):r.fromCubemap(t,c),c.texture.pmremVersion=t.pmremVersion,n.set(t,c),c.texture;if(c!==void 0)return c.texture;var u=t.image;return a&&u&&u.height>0||s&&u&&function(e){for(var t=0,n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(u)?(r===null&&(r=new _1(e)),c=a?r.fromEquirectangular(t):r.fromCubemap(t),c.texture.pmremVersion=t.pmremVersion,n.set(t,c),t.addEventListener(`dispose`,o),c.texture):null}}return t}(s):function(n){if(n&&n.isTexture){var r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);var o=n.image;if(o&&o.height>0){var s=new __(o.height);return s.fromEquirectangularTexture(e,n),t.set(n,s),n.addEventListener(`dispose`,a),i(s.texture,n.mapping)}return null}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function c3(e){var t={};function n(n){if(t[n]!==void 0)return t[n];var r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){var t=n(e);return t===null&&r2(`WebGLRenderer: `+e+` extension not supported.`),t}}}function l3(e,t,n,r){var i={},a=new WeakMap,o=new FinalizationRegistry(function(e){return delete i[e]});function s(e){c(e.target)}function c(e){for(var c in e.index!==null&&t.remove(e.index),e.attributes)t.remove(e.attributes[c]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);var l=a.get(e);l&&(t.remove(l),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){var n=e.index,r=e.attributes.position,i=0;if(r!==void 0){var o=n===null?r.count-1:n.count,s=new(r.count>=65535?nu:tu)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){var l=n.array;i=n.version;for(var u=0,d=0;u<o;u+=3){var f=l[u+0],p=l[u+1],m=l[u+2];c[d++]=f,c[d++]=p,c[d++]=p,c[d++]=m,c[d++]=m,c[d++]=f}}else{i=r.version;for(var h=0,g=0;h<o;h+=3){var _=h+0,v=h+1,y=h+2;c[g++]=_,c[g++]=v,c[g++]=v,c[g++]=y,c[g++]=y,c[g++]=_}}s.version=i;var b=a.get(e);b&&t.remove(b),a.set(e,s)}}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){var r=n.attributes;for(var i in r)t.update(r[i],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){var t=a.get(e);if(t){var n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(var e in i){var t=i[e].deref();t!==void 0&&c(t)}}}}function u3(e,t,n){var r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o!==0){t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);for(var s=0,c=0;c<o;c++)s+=a[c];n.update(s,r,1)}}}function d3(e){var t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:$(`WebGLInfo: Unknown draw mode:`,r)}}}}function f3(e,t,n){var r=new WeakMap,i=new fa;return{update:function(a,o,s){var c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){var f=function(){C.dispose(),r.delete(o),o.removeEventListener(`dispose`,f)};d!==void 0&&d.texture.dispose();var p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,h=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),h===!0&&(y=3);var b=o.attributes.position.count*y,x=1;b>t.maxTextureSize&&(x=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);var S=new Float32Array(b*x*4*u),C=new ha(S,b,x,u);C.type=pe,C.needsUpdate=!0;for(var w=y*4,T=0;T<u;T++)for(var E=g[T],D=_[T],O=v[T],k=b*x*4*T,A=0;A<E.count;A++){var j=A*w;p===!0&&(i.fromBufferAttribute(E,A),S[k+j+0]=i.x,S[k+j+1]=i.y,S[k+j+2]=i.z,S[k+j+3]=0),m===!0&&(i.fromBufferAttribute(D,A),S[k+j+4]=i.x,S[k+j+5]=i.y,S[k+j+6]=i.z,S[k+j+7]=0),h===!0&&(i.fromBufferAttribute(O,A),S[k+j+8]=i.x,S[k+j+9]=i.y,S[k+j+10]=i.z,S[k+j+11]=O.itemSize===4?i.w:1)}d={count:u,texture:C,size:new q(b,x)},r.set(o,d),o.addEventListener(`dispose`,f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{for(var M=0,N=0;N<c.length;N++)M+=c[N];var P=o.morphTargetsRelative?1:1-M;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,P),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function p3(e,t,n,r,i){var a=new WeakMap;function o(e){var t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){var s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){var u=r.skeleton;a.get(u)!==s&&(u.update(),a.set(u,s))}return l},dispose:function(){a=new WeakMap}}}function m3(e,t,n,r,i,a){var o=new ma(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _u;u.setAttribute(`position`,new ru([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ru([0,2,0,0,2,0],2));var d=new gm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new fp(u,d),p=new mg(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(var n=0;n<y.length;n++){var r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;var t=o.width,n=o.height;y.length>0&&s===null&&(s=new ma(t,n,{type:me,depthBuffer:!1,stencilBuffer:!1}),c=new ma(t,n,{type:me,depthBuffer:!1,stencilBuffer:!1}));var r=i===!0&&y.some(function(e){return e.needsDepthTexture===!0});r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new im(t,n),a===!0&&(l.format=ot,l.type=_e)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(var u=0;u<y.length;u++){var d=y[u];d.setSize&&d.setSize(t,n),r&&d.needsDepthTexture===!0&&d.setDepthTexture&&d.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){var n=t.width,r=t.height;(o.width!==n||o.height!==r)&&this.setSize(n,r)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;var t=performance.now(),n=(t-x)/1e3;x=t;for(var r=o,i=s,a=0;a<y.length;a++){var l=y[a];l.enabled!==!1&&(l.render(e,i,r,n),l.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ia.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);var u=e0[h];u&&(d.defines[u]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}function h3(e,t,n){var r=e[0];if(r<=0||r>0)return e;var i=t*n,a=s0[i];if(a===void 0&&(a=new Float32Array(i),s0[i]=a),t!==0){r.toArray(a,0);for(var o=1,s=0;o!==t;++o)s+=n,e[o].toArray(a,s)}return a}function g3(e,t){if(e.length!==t.length)return!1;for(var n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _3(e,t){for(var n=0,r=t.length;n<r;n++)e[n]=t[n]}function e6(e,t){var n=c0[t];n===void 0&&(n=new Int32Array(t),c0[t]=n);for(var r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function t6(e,t){var n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function n6(e,t){var n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g3(n,t))return;e.uniform2fv(this.addr,t),_3(n,t)}}function r6(e,t){var n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(g3(n,t))return;e.uniform3fv(this.addr,t),_3(n,t)}}function i6(e,t){var n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g3(n,t))return;e.uniform4fv(this.addr,t),_3(n,t)}}function a6(e,t){var n=this.cache,r=t.elements;if(r===void 0){if(g3(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_3(n,t)}else{if(g3(n,r))return;d0.set(r),e.uniformMatrix2fv(this.addr,!1,d0),_3(n,r)}}function o6(e,t){var n=this.cache,r=t.elements;if(r===void 0){if(g3(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_3(n,t)}else{if(g3(n,r))return;u0.set(r),e.uniformMatrix3fv(this.addr,!1,u0),_3(n,r)}}function s6(e,t){var n=this.cache,r=t.elements;if(r===void 0){if(g3(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_3(n,t)}else{if(g3(n,r))return;l0.set(r),e.uniformMatrix4fv(this.addr,!1,l0),_3(n,r)}}function c6(e,t){var n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function l6(e,t){var n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g3(n,t))return;e.uniform2iv(this.addr,t),_3(n,t)}}function u6(e,t){var n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g3(n,t))return;e.uniform3iv(this.addr,t),_3(n,t)}}function d6(e,t){var n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g3(n,t))return;e.uniform4iv(this.addr,t),_3(n,t)}}function f6(e,t){var n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function p6(e,t){var n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g3(n,t))return;e.uniform2uiv(this.addr,t),_3(n,t)}}function m6(e,t){var n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g3(n,t))return;e.uniform3uiv(this.addr,t),_3(n,t)}}function h6(e,t){var n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g3(n,t))return;e.uniform4uiv(this.addr,t),_3(n,t)}}function g6(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function _6(e,t,n){var r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);var a=this.type===e.SAMPLER_2D_SHADOW?g6(n0):t0;n.setTexture2D(t||a,i)}function eb(e,t,n){var r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||a0,i)}function tb(e,t,n){var r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);var a=this.type===e.SAMPLER_CUBE_SHADOW?g6(r0):o0;n.setTextureCube(t||a,i)}function nb(e,t,n){var r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||i0,i)}function rb(e,t){e.uniform1fv(this.addr,t)}function ib(e,t){var n=h3(t,this.size,2);e.uniform2fv(this.addr,n)}function ab(e,t){var n=h3(t,this.size,3);e.uniform3fv(this.addr,n)}function ob(e,t){var n=h3(t,this.size,4);e.uniform4fv(this.addr,n)}function sb(e,t){var n=h3(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function cb(e,t){var n=h3(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function lb(e,t){var n=h3(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ub(e,t){e.uniform1iv(this.addr,t)}function db(e,t){e.uniform2iv(this.addr,t)}function fb(e,t){e.uniform3iv(this.addr,t)}function pb(e,t){e.uniform4iv(this.addr,t)}function mb(e,t){e.uniform1uiv(this.addr,t)}function hb(e,t){e.uniform2uiv(this.addr,t)}function gb(e,t){e.uniform3uiv(this.addr,t)}function _b(e,t){e.uniform4uiv(this.addr,t)}function e8(e,t,n){var r=this.cache,i=t.length,a=e6(n,i);g3(r,a)||(e.uniform1iv(this.addr,a),_3(r,a));for(var o=this.type===e.SAMPLER_2D_SHADOW?g6(n0):t0,s=0;s!==i;++s)n.setTexture2D(t[s]||o,a[s])}function t8(e,t,n){var r=this.cache,i=t.length,a=e6(n,i);g3(r,a)||(e.uniform1iv(this.addr,a),_3(r,a));for(var o=0;o!==i;++o)n.setTexture3D(t[o]||a0,a[o])}function n8(e,t,n){var r=this.cache,i=t.length,a=e6(n,i);g3(r,a)||(e.uniform1iv(this.addr,a),_3(r,a));for(var o=this.type===e.SAMPLER_CUBE_SHADOW?g6(r0):o0,s=0;s!==i;++s)n.setTextureCube(t[s]||o,a[s])}function r8(e,t,n){var r=this.cache,i=t.length,a=e6(n,i);g3(r,a)||(e.uniform1iv(this.addr,a),_3(r,a));for(var o=0;o!==i;++o)n.setTexture2DArray(t[o]||i0,a[o])}function i8(e,t){e.seq.push(t),e.map[t.id]=t}function a8(e,t,n){var r=e.name,i=r.length;for(h0.lastIndex=0;;){var a=h0.exec(r),o=h0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){i8(n,l===void 0?new f0(s,e,t):new p0(s,e,t));break}var u=n.map[s];u===void 0&&(u=new m0(s),i8(n,u)),n=u}}function o8(e,t,n){var r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}function s8(e,t,n){var r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;var a=/ERROR: 0:(\d+)/.exec(i);if(a){var o=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){for(var n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length),o=i;o<a;o++){var s=o+1;r.push(`${s===t?`>`:` `} ${s}: ${n[o]}`)}return r.join(`
`)}(e.getShaderSource(t),o)}return i}function c8(e){return e!==``}function l8(e,t){var n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function u8(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function d8(e){return e.replace(iv,f8)}function f8(e,t){var n=g_[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return d8(n)}function p8(e){return e.replace(av,m8)}function m8(e,t,n,r){for(var i=``,a=parseInt(t);a<parseInt(n);a++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+a+` ]`).replace(/UNROLLED_LOOP_INDEX/g,a);return i}function h8(e){var t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function g8(e,t,n,r){var i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ov[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:sv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:cv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(c8).join(`
`),p=function(e){var t=[];for(var n in e){var r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(c8).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(c8).join(`
`)).length>0&&(g+=`
`)):(h=[h8(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(c8).join(`
`),g=[h8(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:g_.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){var n=nv[t];return n===void 0?(Q(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,g_.colorspace_pars_fragment,function(e,t){var n=function(e){ia._getMatrix(tv,ia.workingColorSpace,e);var t=`mat3( ${tv.elements.map(function(e){return e.toFixed(4)})} )`;switch(ia.getTransfer(e)){case ri:return[t,`LinearTransferOETF`];case ii:return[t,`sRGBTransferOETF`];default:return Q(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ia.getLuminanceCoefficients(rv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${rv.x.toFixed(4)}, ${rv.y.toFixed(4)}, ${rv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(c8).join(`
`)),o=d8(o),o=l8(o,n),o=u8(o,n),s=d8(s),s=l8(s,n),s=u8(s,n),o=p8(o),s=p8(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);var v=_+h+o,y=_+g+s,b=o8(i,i.VERTEX_SHADER,v),x=o8(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){var n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{var d=s8(i,b,`vertex`),f=s8(i,x,`fragment`);$(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+d+`
`+f)}}else o===``?(s===``||c===``)&&(u=!1):Q(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new g0(i,m),w=function(e,t){for(var n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES),i=0;i<r;i++){var a=e.getActiveAttrib(t,i),o=a.name,s=1;a.type===e.FLOAT_MAT2&&(s=2),a.type===e.FLOAT_MAT3&&(s=3),a.type===e.FLOAT_MAT4&&(s=4),n[o]={type:a.type,location:e.getAttribLocation(t,o),locationSize:s}}return n}(i,m)}var C;this.getUniforms=function(){return C===void 0&&S(this),C};var w;this.getAttributes=function(){return w===void 0&&S(this),w};var T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,_0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ev++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}function _8(e,t,n,r,i,a){var o=new uo,s=new uv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g,_=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&Q(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);var w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);var D,O,k,A;if(S){var j=a1[S];D=j.vertexShader,O=j.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;var M=s.getVertexShaderStage(i),N=s.getFragmentShaderStage(i);s.update(i,M,N),k=M.id,A=N.id}var P=e.getRenderTarget(),F=e.state.buffers.depth.getReversed(),I=m.isInstancedMesh===!0,L=m.isBatchedMesh===!0,R=!!i.map,z=!!i.matcap,B=!!x,V=B&&x.isPMREMTexture===!0,H=!!i.aoMap,U=!!i.lightMap,W=!!i.bumpMap&&i.wireframe===!1,ee=!!i.normalMap,te=!!i.displacementMap,ne=!!i.emissiveMap,re=!!i.metalnessMap,ie=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,le=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=ae&&!!i.anisotropyMap,me=oe&&!!i.clearcoatMap,he=oe&&!!i.clearcoatNormalMap,ge=oe&&!!i.clearcoatRoughnessMap,_e=se&&!!i.diffuseRoughnessMap,et=ue&&!!i.iridescenceMap,tt=ue&&!!i.iridescenceThicknessMap,nt=de&&!!i.sheenColorMap,rt=de&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=fe&&!!i.transmissionMap,ct=fe&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,ft=!!i.alphaHash,pt=!!i.extensions,mt=0;i.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(mt=e.toneMapping);var ht=V?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,gt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:L,batchingColor:L&&m._colorsTexture!==null,instancing:I,instancingColor:I&&m.instanceColor!==null,instancingMorph:I&&m.morphTexture!==null,outputColorSpace:P===null?e.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ia.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:R,matcap:z,envMap:B,envMapMode:B&&x.mapping,envMapPMREM:V,envMapMaxLod:V?ht.length-1:null,envMapSize:V?ht[0].width:null,aoMap:H,lightMap:U,bumpMap:W,normalMap:ee,displacementMap:te,emissiveMap:ne,normalMapObjectSpace:ee&&i.normalMapType===1,normalMapTangentSpace:ee&&i.normalMapType===0,packedNormalMap:ee&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:re,roughnessMap:ie,anisotropy:ae,anisotropyMap:pe,clearcoat:oe,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:se,diffuseRoughnessMap:_e,dispersion:ce,retroreflection:le,iridescence:ue,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:de,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:fe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:ft,combine:i.combine,mapUv:R&&p(i.map.channel),aoMapUv:H&&p(i.aoMap.channel),lightMapUv:U&&p(i.lightMap.channel),bumpMapUv:W&&p(i.bumpMap.channel),normalMapUv:ee&&p(i.normalMap.channel),displacementMapUv:te&&p(i.displacementMap.channel),emissiveMapUv:ne&&p(i.emissiveMap.channel),metalnessMapUv:re&&p(i.metalnessMap.channel),roughnessMapUv:ie&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ee||ae),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(R||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ee===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:F,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(function(e){return e.texture!==null}).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:R&&i.map.isVideoTexture===!0&&ia.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ne&&i.emissiveMap.isVideoTexture===!0&&ia.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||L)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(e){var t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(var n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){var t=f[e.type],n;if(t){var r=a1[t];n=fm.clone(r.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){var r=u.get(n);return r===void 0?(r=new g8(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){var t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ex(){var e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){var n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function tx(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nx(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rx(){var e=[],t=0,n=[],r=[],i=[];function a(e){var t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){var l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);var d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){var u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(var n=t,r=e.length;n<r;n++){var i=e[n];if(i.id===null)break;i.id=null,i.object=null,i.geometry=null,i.material=null,i.group=null}},sort:function(e,t){n.length>1&&n.sort(e||tx),r.length>1&&r.sort(t||nx),i.length>1&&i.sort(t||nx)}}}function ix(){var e=new WeakMap;return{get:function(t,n){var r=e.get(t),i;return r===void 0?(i=new rx,e.set(t,[i])):n>=r.length?(i=new rx,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ax(){var e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];var n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new ec};break;case`SpotLight`:n={position:new J,direction:new J,color:new ec,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new ec,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new ec,groundColor:new ec};break;case`RectAreaLight`:n={color:new ec,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function ox(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function sx(e){var t=new ax,n=function(){var e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];var n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,a=new _a,o=new _a;return{setup:function(i){var a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ox);for(var x=0,S=i.length;x<S;x++){var C=i[x],w=C.color,T=C.intensity,E=C.distance,D=null;if(C.shadow&&C.shadow.map&&(D=C.shadow.map.texture.format===1030?C.shadow.map.texture:C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)a+=w.r*T,o+=w.g*T,s+=w.b*T;else if(C.isSunLight){var O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){var k=C.shadow,A=n.get(C);A.shadowIntensity=k.intensity,A.shadowBias=k.bias,A.shadowNormalBias=k.normalBias,A.shadowRadius=k.radius,A.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),r.sunShadow[l]=A,r.sunShadowMap[l]=D;for(var j=k.getViewportCount(),M=0;M<j;M++)r.sunShadowMatrix[u+M]=k.getMatrix(M),r.sunShadowCascade[u+M]=k._cascadeData[M];u+=j,l++}r.sun[c]=O,c++}else if(C.isDirectionalLight){var N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){var P=C.shadow,F=n.get(C);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,r.directionalShadow[d]=F,r.directionalShadowMap[d]=D,r.directionalShadowMatrix[d]=C.shadow.matrix,g++}r.directional[d]=N,d++}else if(C.isSpotLight){var I=t.get(C);I.position.setFromMatrixPosition(C.matrixWorld),I.color.copy(w).multiplyScalar(T),I.distance=E,I.coneCos=Math.cos(C.angle),I.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),I.decay=C.decay,r.spot[p]=I;var L=C.shadow;if(C.map&&(r.spotLightMap[y]=C.map,y++,L.updateMatrices(C),C.castShadow&&b++),r.spotLightMatrix[p]=L.matrix,C.castShadow){var R=n.get(C);R.shadowIntensity=L.intensity,R.shadowBias=L.bias,R.shadowNormalBias=L.normalBias,R.shadowRadius=L.radius,R.shadowMapSize=L.mapSize,r.spotShadow[p]=R,r.spotShadowMap[p]=D,v++}p++}else if(C.isRectAreaLight){var z=t.get(C);z.color.copy(w).multiplyScalar(T),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),r.rectArea[m]=z,m++}else if(C.isPointLight){var B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){var V=C.shadow,H=n.get(C);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,H.shadowCameraNear=V.camera.near,H.shadowCameraFar=V.camera.far,r.pointShadow[f]=H,r.pointShadowMap[f]=D,r.pointShadowMatrix[f]=C.shadow.matrix,_++}r.point[f]=B,f++}else if(C.isHemisphereLight){var U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(T),U.groundColor.copy(C.groundColor).multiplyScalar(T),r.hemi[h]=U,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;var W=r.hash;(W.sunLength!==c||W.directionalLength!==d||W.pointLength!==f||W.spotLength!==p||W.rectAreaLength!==m||W.hemiLength!==h||W.numSunShadows!==l||W.numDirectionalShadows!==g||W.numPointShadows!==_||W.numSpotShadows!==v||W.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,W.sunLength=c,W.directionalLength=d,W.pointLength=f,W.spotLength=p,W.rectAreaLength=m,W.hemiLength=h,W.numSunShadows=l,W.numDirectionalShadows=g,W.numPointShadows=_,W.numSpotShadows=v,W.numSpotMaps=y,r.version=fv++)},setupView:function(e,t){for(var n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse,p=0,m=e.length;p<m;p++){var h=e[p];if(h.isSunLight){var g=r.sun[n];g.direction.setFromMatrixPosition(h.matrixWorld),g.direction.transformDirection(f),n++}else if(h.isDirectionalLight){var _=r.directional[s];_.direction.setFromMatrixPosition(h.matrixWorld),i.setFromMatrixPosition(h.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(f),s++}else if(h.isSpotLight){var v=r.spot[l];v.position.setFromMatrixPosition(h.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(h.matrixWorld),i.setFromMatrixPosition(h.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(f),l++}else if(h.isRectAreaLight){var y=r.rectArea[u];y.position.setFromMatrixPosition(h.matrixWorld),y.position.applyMatrix4(f),o.identity(),a.copy(h.matrixWorld),a.premultiply(f),o.extractRotation(a),y.halfWidth.set(h.width*.5,0,0),y.halfHeight.set(0,h.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),u++}else if(h.isPointLight){var b=r.point[c];b.position.setFromMatrixPosition(h.matrixWorld),b.position.applyMatrix4(f),c++}else if(h.isHemisphereLight){var x=r.hemi[d];x.direction.setFromMatrixPosition(h.matrixWorld),x.direction.transformDirection(f),d++}}},state:r}}function cx(e){var t=new sx(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort(function(e,t){return e.priority-t.priority||e.id-t.id})},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function lx(e){var t=new WeakMap;return{get:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,i=t.get(n),a;return i===void 0?(a=new cx(e),t.set(n,[a])):r>=i.length?(a=new cx(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}function ux(e,t,n){var r=new _p,i=new q,a=new q,o=new fa,s=new eh,c=new th,l={},u=n.maxTextureSize,d=v(v(v({},0,1),1,0),2,2),f=new hm({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;var m=new _u;m.setAttribute(`position`,new eu(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));var h=new fp(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;var _=this.type;this.render=function(t,n,s){if(g.enabled!==!1&&(g.autoUpdate!==!1||g.needsUpdate!==!1)&&t.length!==0){this.type===2&&(Q(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);var c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);var p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(function(e){return e.needsUpdate=!0}):e.material.needsUpdate=!0)});for(var m=0,h=t.length;m<h;m++){var v=t[m],b=v.shadow;if(b===void 0)Q(`WebGLShadowMap:`,v,`has no shadow.`);else if(b.autoUpdate!==!1||b.needsUpdate!==!1){i.copy(b.mapSize);var S=b.getFrameExtents();i.multiply(S),a.copy(b.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/S.x),i.x=a.x*S.x,b.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/S.y),i.y=a.y*S.y,b.mapSize.y=a.y));var C=e.state.buffers.depth.getReversed();if(b.camera._reversedDepth=C,b.map===null||p===!0){if(b.map!==null&&(b.map.depthTexture!==null&&(b.map.depthTexture.dispose(),b.map.depthTexture=null),b.map.dispose()),this.type===3){if(v.isPointLight){Q(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}b.map=new ma(i.x,i.y,{format:lt,type:me,minFilter:ie,magFilter:ie,generateMipmaps:!1}),b.map.texture.name=v.name+`.shadowMap`,b.map.depthTexture=new im(i.x,i.y,pe),b.map.depthTexture.name=v.name+`.shadowMapDepth`,b.map.depthTexture.format=at,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=te,b.map.depthTexture.magFilter=te}else v.isPointLight?(b.map=new __(i.x),b.map.depthTexture=new am(i.x,fe)):(b.map=new ma(i.x,i.y),b.map.depthTexture=new im(i.x,i.y,fe)),b.map.depthTexture.name=v.name+`.shadowMap`,b.map.depthTexture.format=at,this.type===1?(b.map.depthTexture.compareFunction=C?518:515,b.map.depthTexture.minFilter=ie,b.map.depthTexture.magFilter=ie):(b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=te,b.map.depthTexture.magFilter=te);b.camera.updateProjectionMatrix()}b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==i.x||b.map.height!==i.y)&&b.map.setSize(i.x,i.y);var w=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();v.isPointLight!==!0&&b.updateMatrices(v,s);for(var T=b.camera.layers.mask&0xfffffffe?b.camera.layers:s.layers,E=0;E<w;E++){var D=b.getCamera(E);if(v.isPointLight){var O=b.camera,k=b.matrix,A=v.distance||O.far;A!==O.far&&(O.far=A,O.updateProjectionMatrix()),ey.setFromMatrixPosition(v.matrixWorld),O.position.copy(ey),ty.copy(O.position),ty.add(hv[E]),O.up.copy(gv[E]),O.lookAt(ty),O.updateMatrixWorld(),k.makeTranslation(-ey.x,-ey.y,-ey.z),_v.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),b._frustum.setFromProjectionMatrix(_v,O.coordinateSystem,O.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)e.setRenderTarget(b.map,E),e.clear();else{E===0&&(e.setRenderTarget(b.map),e.clear());var j=b.getViewport(E);o.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),f.viewport(o)}r=b.getFrustum(E),x(n,s,D,v,T,this.type)}b.isPointLightShadow!==!0&&this.type===3&&y(b,s),b.needsUpdate=!1}}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)}};function y(n,r){var a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ma(i.x,i.y,{format:lt,type:me}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function b(t,n,r,i){var a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){var u=a.uuid,f=n.uuid,p=l[u];p===void 0&&(p={},l[u]=p);var m=p[f];m===void 0&&(m=a.clone(),p[f]=m,n.addEventListener(`dispose`,S)),a=m}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){var h=e.properties.get(a);h.light=r}return a}function x(n,i,a,o,s,c){if(n.visible!==!1){if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);var l=t.update(n),u=n.material;if(Array.isArray(u))for(var d=l.groups,f=0,p=d.length;f<p;f++){var m=d[f],h=u[m.materialIndex];if(h&&h.visible){var g=b(n,h,o,c);n.onBeforeShadow(e,n,i,a,l,g,m),e.renderBufferDirect(a,null,l,g,n,m),n.onAfterShadow(e,n,i,a,l,g,m)}}else if(u.visible){var _=b(n,u,o,c);n.onBeforeShadow(e,n,i,a,l,_,null),e.renderBufferDirect(a,null,l,_,n,null),n.onAfterShadow(e,n,i,a,l,_,null)}}for(var v=n.children,y=0,S=v.length;y<S;y++)x(v[y],i,a,o,s,c)}}function S(e){for(var t in e.target.removeEventListener(`dispose`,S),l){var n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function dx(e,t){var n,r=new function(){var t=!1,n=new fa,r=null,i=new fa(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},i=new function(){var n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){var n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;var i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?U(e.DEPTH_TEST):W(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=di[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,o=a=i=null,r=!1}}},a=new function(){var t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?U(e.STENCIL_TEST):W(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,l=c=s=o=a=i=r=n=null}}},o={},s=new WeakMap,c={},l={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,y=null,b=null,x=null,S=null,C=new ec(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),M=N>=1);var F=null,I={},L=e.getParameter(e.SCISSOR_BOX),R=e.getParameter(e.VIEWPORT),z=new fa().fromArray(L),B=new fa().fromArray(R);function V(t,n,r,i){var a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(var s=0;s<r;s++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+s,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}var H={};H[e.TEXTURE_2D]=V(e.TEXTURE_2D,e.TEXTURE_2D,1),H[e.TEXTURE_CUBE_MAP]=V(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[e.TEXTURE_2D_ARRAY]=V(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),H[e.TEXTURE_3D]=V(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),i.setClear(1),a.setClear(0),U(e.DEPTH_TEST),i.setFunc(3),re(!1),ie(1),U(e.CULL_FACE),ne(0);function U(t){c[t]!==!0&&(e.enable(t),c[t]=!0)}function W(t){c[t]!==!1&&(e.disable(t),c[t]=!1)}var ee=v(v(v({},100,e.FUNC_ADD),101,e.FUNC_SUBTRACT),102,e.FUNC_REVERSE_SUBTRACT);ee[103]=e.MIN,ee[104]=e.MAX;var te=(n={},v(v(v(v(v(v(v(v(v(v(n,200,e.ZERO),201,e.ONE),202,e.SRC_COLOR),204,e.SRC_ALPHA),210,e.SRC_ALPHA_SATURATE),208,e.DST_COLOR),206,e.DST_ALPHA),203,e.ONE_MINUS_SRC_COLOR),205,e.ONE_MINUS_SRC_ALPHA),209,e.ONE_MINUS_DST_COLOR),v(v(v(v(v(n,207,e.ONE_MINUS_DST_ALPHA),211,e.CONSTANT_COLOR),212,e.ONE_MINUS_CONSTANT_COLOR),213,e.CONSTANT_ALPHA),214,e.ONE_MINUS_CONSTANT_ALPHA));function ne(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(W(e.BLEND),m=!1);else if(m===!1&&(U(e.BLEND),m=!0),t!==5){if(t!==h||u!==T){if((g!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),b=g=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:$(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:$(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:$(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:$(`WebGLState: Invalid blending: `,t)}S=x=y=_=null,C.set(0,0,0),w=0,h=t,T=u}}else a=a||n,o=o||r,s=s||i,(n!==g||a!==b)&&(e.blendEquationSeparate(ee[n],ee[a]),g=n,b=a),(r!==_||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(te[r],te[i],te[o],te[s]),_=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),h=t,T=!1}function re(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function ie(t){t===0?W(e.CULL_FACE):(U(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function ae(t,n,r){t?(U(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(k=n,A=r,i.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):W(e.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:i,stencil:a},enable:U,disable:W,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===n&&u[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),u[e.DRAW_FRAMEBUFFER]=n,u[e.READ_FRAMEBUFFER]=n,!0):u[t]!==n&&(e.bindFramebuffer(t,n),u[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),u[t]||null},drawBuffers:function(t,n){var r=f,i=!1;if(t){(r=d.get(n))===void 0&&(r=[],d.set(n,r));var a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(var o=0,s=a.length;o<s;o++)r[o]=e.COLOR_ATTACHMENT0+o;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:ne,setMaterial:function(t,n){t.side===2?W(e.CULL_FACE):U(e.CULL_FACE);var o=t.side===1;n&&(o=!o),re(o),t.blending===1&&t.transparent===!1?ne(0):ne(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),i.setFunc(t.depthFunc),i.setTest(t.depthTest),i.setMask(t.depthWrite),r.setMask(t.colorWrite);var s=t.stencilWrite;a.setTest(s),s&&(a.setMask(t.stencilWriteMask),a.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),a.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ae(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?U(e.SAMPLE_ALPHA_TO_COVERAGE):W(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:re,setCullFace:ie,setLineWidth:function(t){t!==O&&(M&&e.lineWidth(t),O=t)},setPolygonOffset:ae,setScissorTest:function(t){t?U(e.SCISSOR_TEST):W(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+j-1),F!==t&&(e.activeTexture(t),F=t)},bindTexture:function(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+j-1:F);var i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||H[t]),i.type=t,i.texture=n)},unbindTexture:function(){var t=I[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){$(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){$(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch(e){$(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch(e){$(`WebGLState:`,e)}},pixelStorei:function(t,n){l[t]!==n&&(e.pixelStorei(t,n),l[t]=n)},getParameter:function(t){return l[t]===void 0?e.getParameter(t):l[t]},updateUBOMapping:function(t,n){var r=s.get(n);r===void 0&&(r=new WeakMap,s.set(n,r));var i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){var i=s.get(n).get(t);o[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),o[i]=r)},texStorage2D:function(){try{e.texStorage2D.apply(e,arguments)}catch(e){$(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D.apply(e,arguments)}catch(e){$(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D.apply(e,arguments)}catch(e){$(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D.apply(e,arguments)}catch(e){$(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){$(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){$(`WebGLState:`,e)}},scissor:function(t){z.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),z.copy(t))},viewport:function(t){B.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),B.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),i.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},l={},F=null,I={},u={},o={},d=new WeakMap,f=[],p=null,m=!1,S=x=b=y=_=g=h=null,C=new ec(0,0,0),w=0,T=!1,A=k=O=D=E=null,z.set(0,0,e.canvas.width,e.canvas.height),B.set(0,0,e.canvas.width,e.canvas.height),r.reset(),i.reset(),a.reset()}}}function fx(e,t,n,r,i,a,o){var s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new q,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(function(e){return m.delete(e)}),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch(e){}function _(e,t){return g?new OffscreenCanvas(e,t):e2(`canvas`)}function y(e,t,n){var r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){var a=Math.floor(r*i.width),o=Math.floor(r*i.height);f===void 0&&(f=_(a,o));var s=t?_(a,o):f;return s.width=a,s.height=o,s.getContext(`2d`).drawImage(e,0,0,a,o),Q(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+a+`x`+o+`).`),s}return`data`in e&&Q(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function b(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function x(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(n,r,i,a,o){var s=arguments.length>5&&arguments[5]!==void 0&&arguments[5];if(n!==null){if(e[n]!==void 0)return e[n];Q(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}var c;a&&((c=t.get(`EXT_texture_norm16`))||Q(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));var l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){var u=s?ri:ia.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=u===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function T(t,n){var r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Q(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return b(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){var t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function O(e){var t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function k(e){j(e.target)}function A(e){M(e.target)}function j(e){e.removeEventListener(`dispose`,k),O(e),function(e){var t=r.get(e);if(t.__webglInit!==void 0){var n=e.source,i=p.get(n);if(i){var a=i[t.__cacheKey];a.usedTimes--,a.usedTimes===0&&N(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function M(t){t.removeEventListener(`dispose`,A),O(t),function(t){var n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();var i=t.depthTexture;if(i&&i.renderTarget===t&&j(i),t.isWebGLCubeRenderTarget)for(var a=0;a<6;a++){if(Array.isArray(n.__webglFramebuffer[a]))for(var s=0;s<n.__webglFramebuffer[a].length;s++)e.deleteFramebuffer(n.__webglFramebuffer[a][s]);else e.deleteFramebuffer(n.__webglFramebuffer[a]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[a])}else{if(Array.isArray(n.__webglFramebuffer))for(var c=0;c<n.__webglFramebuffer.length;c++)e.deleteFramebuffer(n.__webglFramebuffer[c]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(var l=0;l<n.__webglColorRenderbuffer.length;l++)n.__webglColorRenderbuffer[l]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[l]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}for(var u=t.textures,d=0,f=u.length;d<f;d++){var p=r.get(u[d]);p.__webglTexture&&(e.deleteTexture(p.__webglTexture),o.memory.textures--),r.remove(u[d])}r.remove(t)}(t)}function N(t){var n=r.get(t);e.deleteTexture(n.__webglTexture);var i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}var P=0;function F(t,i){var a=r.get(t);if(t.isVideoTexture&&function(e){var t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){var s=t.image;if(s===null)Q(`WebGLRenderer: Texture marked for update but no image data found.`);else if(s.complete===!1)Q(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function I(t,o){var s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length===6){var c=V(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);var u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);var d=ia.getPrimaries(ia.workingColorSpace),f=o.colorSpace===``?null:ia.getPrimaries(o.colorSpace),p=o.colorSpace===``||d===f?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,p);for(var m=o.isCompressedTexture||o.image[0].isCompressedTexture,h=o.image[0]&&o.image[0].isDataTexture,g=[],_=0;_<6;_++)!m&&!h?g[_]=y(o.image[_],!0,i.maxCubemapSize):g[_]=h?o.image[_].image:o.image[_],g[_]=he(o,g[_]);var v=g[0],S=a.convert(o.format,o.colorSpace),w=a.convert(o.type),D=C(o.internalFormat,S,w,o.normalized,o.colorSpace),O=o.isVideoTexture!==!0,k=u.__version===void 0||c===!0,A=l.dataReady,j=E(o,v);B(e.TEXTURE_CUBE_MAP,o);var M;if(o.isDepthTexture){if(D=T(o.format===ot,o.type),k){if(O)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,D,v.width,v.height);else for(var N=0;N<6;N++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,D,v.width,v.height,0,S,w,null)}}else if(m){O&&k&&n.texStorage2D(e.TEXTURE_CUBE_MAP,j,D,v.width,v.height);for(var P=0;P<6;P++){M=g[P].mipmaps;for(var F=0;F<M.length;F++){var I=M[F];o.format===1023?O?A&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+P,F,0,0,I.width,I.height,S,w,I.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+P,F,D,I.width,I.height,0,S,w,I.data):S===null?Q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):O?A&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+P,F,0,0,I.width,I.height,S,I.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+P,F,D,I.width,I.height,0,I.data)}}}else{if(M=o.mipmaps,O&&k){M.length>0&&j++;var L=ge(g[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,j,D,L.width,L.height)}for(var R=0;R<6;R++)if(h){O?A&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,0,0,g[R].width,g[R].height,S,w,g[R].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,D,g[R].width,g[R].height,0,S,w,g[R].data);for(var z=0;z<M.length;z++){var H=M[z].image[R].image;O?A&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+R,z+1,0,0,H.width,H.height,S,w,H.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+R,z+1,D,H.width,H.height,0,S,w,H.data)}}else{O?A&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,0,0,S,w,g[R]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+R,0,D,S,w,g[R]);for(var U=0;U<M.length;U++){var W=M[U];O?A&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+R,U+1,0,0,S,w,W.image[R]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+R,U+1,D,S,w,W.image[R])}}}b(o)&&o.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}var L=v(v(v({},U,e.REPEAT),W,e.CLAMP_TO_EDGE),ee,e.MIRRORED_REPEAT),R=v(v(v(v(v(v({},te,e.NEAREST),ne,e.NEAREST_MIPMAP_NEAREST),re,e.NEAREST_MIPMAP_LINEAR),ie,e.LINEAR),ae,e.LINEAR_MIPMAP_NEAREST),oe,e.LINEAR_MIPMAP_LINEAR),z=v(v(v(v(v(v(v(v({},512,e.NEVER),519,e.ALWAYS),513,e.LESS),515,e.LEQUAL),514,e.EQUAL),518,e.GEQUAL),516,e.GREATER),517,e.NOTEQUAL);function B(n,a){var o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&r2(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=te,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ne:te),e.texParameteri(n,e.TEXTURE_WRAP_S,L[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,L[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,L[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,R[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,R[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,z[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){var c=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,c.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function V(t,n){var r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,k),D(n));var i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));var s=function(e){var t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;var c=a[t.__cacheKey];c!==void 0&&(a[t.__cacheKey].usedTimes--,c.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function H(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,o,s){var c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);var l=V(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);var f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){var p=ia.getPrimaries(ia.workingColorSpace),m=o.colorSpace===``?null:ia.getPrimaries(o.colorSpace),h=o.colorSpace===``||p===m?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,h)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);var g=y(o.image,!1,i.maxTextureSize);g=he(o,g);var _=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=C(o.internalFormat,_,v,o.normalized,o.colorSpace,o.isVideoTexture);B(c,o);var D,O=o.mipmaps,k=o.isVideoTexture!==!0,A=f.__version===void 0||l===!0,j=u.dataReady,M=E(o,g);if(o.isDepthTexture)S=T(o.format===ot,o.type),A&&(k?n.texStorage2D(e.TEXTURE_2D,1,S,g.width,g.height):n.texImage2D(e.TEXTURE_2D,0,S,g.width,g.height,0,_,v,null));else if(o.isDataTexture){if(O.length>0){k&&A&&n.texStorage2D(e.TEXTURE_2D,M,S,O[0].width,O[0].height);for(var N=0,P=O.length;N<P;N++)D=O[N],k?j&&n.texSubImage2D(e.TEXTURE_2D,N,0,0,D.width,D.height,_,v,D.data):n.texImage2D(e.TEXTURE_2D,N,S,D.width,D.height,0,_,v,D.data);o.generateMipmaps=!1}else k?(A&&n.texStorage2D(e.TEXTURE_2D,M,S,g.width,g.height),j&&function(t,r,i,a){var o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort(function(e,t){return e.start-t.start});for(var s=0,c=1;c<o.length;c++){var l=o[s],u=o[c],d=l.start+l.count,f=H(u.start,r.width,4),p=H(l.start,r.width,4);u.start<=d+1&&f===p&&H(u.start+u.count-1,r.width,4)===f?l.count=Math.max(l.count,u.start+u.count-l.start):(++s,o[s]=u)}o.length=s+1;var m=n.getParameter(e.UNPACK_ROW_LENGTH),h=n.getParameter(e.UNPACK_SKIP_PIXELS),g=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(var _=0,v=o.length;_<v;_++){var y=o[_],b=Math.floor(y.start/4),x=Math.ceil(y.count/4),S=b%r.width,C=Math.floor(b/r.width),w=x;n.pixelStorei(e.UNPACK_SKIP_PIXELS,S),n.pixelStorei(e.UNPACK_SKIP_ROWS,C),n.texSubImage2D(e.TEXTURE_2D,0,S,C,w,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,m),n.pixelStorei(e.UNPACK_SKIP_PIXELS,h),n.pixelStorei(e.UNPACK_SKIP_ROWS,g)}}(o,g,_,v)):n.texImage2D(e.TEXTURE_2D,0,S,g.width,g.height,0,_,v,g.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){k&&A&&n.texStorage3D(e.TEXTURE_2D_ARRAY,M,S,O[0].width,O[0].height,g.depth);for(var F=0,I=O.length;F<I;F++)if(D=O[F],o.format!==1023){if(_!==null){if(k){if(j){if(o.layerUpdates.size>0){var L=p4(D.width,D.height,o.format,o.type),R=w(o.layerUpdates),z;try{for(R.s();!(z=R.n()).done;){var U=z.value,W=D.data.subarray(U*L/D.data.BYTES_PER_ELEMENT,(U+1)*L/D.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,F,0,0,U,D.width,D.height,1,_,W)}}catch(e){R.e(e)}finally{R.f()}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,F,0,0,0,D.width,D.height,g.depth,_,D.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,F,S,D.width,D.height,g.depth,0,D.data,0,0)}else Q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else k?j&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,F,0,0,0,D.width,D.height,g.depth,_,v,D.data):n.texImage3D(e.TEXTURE_2D_ARRAY,F,S,D.width,D.height,g.depth,0,_,v,D.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{k&&A&&n.texStorage2D(e.TEXTURE_2D,M,S,O[0].width,O[0].height);for(var ee=0,te=O.length;ee<te;ee++)D=O[ee],o.format===1023?k?j&&n.texSubImage2D(e.TEXTURE_2D,ee,0,0,D.width,D.height,_,v,D.data):n.texImage2D(e.TEXTURE_2D,ee,S,D.width,D.height,0,_,v,D.data):_===null?Q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):k?j&&n.compressedTexSubImage2D(e.TEXTURE_2D,ee,0,0,D.width,D.height,_,D.data):n.compressedTexImage2D(e.TEXTURE_2D,ee,S,D.width,D.height,0,D.data)}}else if(o.isDataArrayTexture){if(k){if(A&&n.texStorage3D(e.TEXTURE_2D_ARRAY,M,S,g.width,g.height,g.depth),j){if(o.layerUpdates.size>0){var ne=p4(g.width,g.height,o.format,o.type),re=w(o.layerUpdates),ie;try{for(re.s();!(ie=re.n()).done;){var ae=ie.value,oe=g.data.subarray(ae*ne/g.data.BYTES_PER_ELEMENT,(ae+1)*ne/g.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ae,g.width,g.height,1,_,v,oe)}}catch(e){re.e(e)}finally{re.f()}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,g.width,g.height,g.depth,_,v,g.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,g.width,g.height,g.depth,0,_,v,g.data)}else if(o.isData3DTexture)k?(A&&n.texStorage3D(e.TEXTURE_3D,M,S,g.width,g.height,g.depth),j&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,g.width,g.height,g.depth,_,v,g.data)):n.texImage3D(e.TEXTURE_3D,0,S,g.width,g.height,g.depth,0,_,v,g.data);else if(o.isFramebufferTexture){if(A){if(k)n.texStorage2D(e.TEXTURE_2D,M,S,g.width,g.height);else for(var se=g.width,ce=g.height,le=0;le<M;le++)n.texImage2D(e.TEXTURE_2D,le,S,se,ce,0,_,v,null),se>>=1,ce>>=1}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){var ue=e.canvas;if(ue.getAttribute(`content`)!==`drawable`&&ue.setAttribute(`content`,`drawable`),g.hasAttribute(`drawable`)||g.setAttribute(`drawable`,``),g.parentNode!==ue){ue.appendChild(g),d.add(o),ue.onpaint=function(e){var t=e.changedElements,n=w(d),r;try{for(n.s();!(r=n.n()).done;){var i=r.value;t.includes(i.image)&&(i.needsUpdate=!0)}}catch(e){n.e(e)}finally{n.f()}},ue.requestPaint();return}var de;try{de=ue.getElementImageDefaultSize(g)}catch(e){if(e.name!==`InvalidStateError`)throw e;ue.requestPaint();return}var fe=Math.ceil(de.width),pe=Math.ceil(de.height);if(fe===0||pe===0)return;(A||t.__width!==fe||t.__height!==pe)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,fe,pe,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=fe,t.__height=pe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,g,{width:fe,height:pe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(O.length>0){if(k&&A){var me=ge(O[0]);n.texStorage2D(e.TEXTURE_2D,M,S,me.width,me.height)}for(var _e=0,et=O.length;_e<et;_e++)D=O[_e],k?j&&n.texSubImage2D(e.TEXTURE_2D,_e,0,0,_,v,D):n.texImage2D(e.TEXTURE_2D,_e,S,_,v,D);o.generateMipmaps=!1}else if(k){if(A){var tt=ge(g);n.texStorage2D(e.TEXTURE_2D,M,S,tt.width,tt.height)}j&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,_,v,g)}else n.texImage2D(e.TEXTURE_2D,0,S,_,v,g);b(o)&&o.mipmapsAutoUpdate===!0&&x(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){var d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=C(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){var g=Math.max(1,i.width>>u),_=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,g,_,i.depth,0,d,f,null):n.texImage2D(l,u,p,g,_,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){var i=n.depthTexture,o=i&&i.isDepthTexture?i.type:null,c=T(n.stencilBuffer,o),l=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,l,e.RENDERBUFFER,t)}else for(var u=n.textures,d=0;d<u.length;d++){var f=u[d],p=a.convert(f.format,f.colorSpace),m=a.convert(f.type),h=C(f.internalFormat,p,m,f.normalized,f.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),h,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),h,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,h,n.width,n.height)}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){var o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);var c=r.get(i.depthTexture);c.__renderTarget=i;var l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?I(i.depthTexture,0):F(i.depthTexture,0);var u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){var i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){var o=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),o){var s=function(){delete i.__boundDepthTexture,delete i.__depthDisposeCallback,o.removeEventListener(`dispose`,s)};o.addEventListener(`dispose`,s),i.__depthDisposeCallback=s}i.__boundDepthTexture=o}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(var c=0;c<6;c++)ue(i.__webglFramebuffer[c],t,c);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(var l=0;l<6;l++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[l]),i.__webglDepthbuffer[l]===void 0)i.__webglDepthbuffer[l]=e.createRenderbuffer(),le(i.__webglDepthbuffer[l],t,!1);else{var u=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,d=i.__webglDepthbuffer[l];e.bindRenderbuffer(e.RENDERBUFFER,d),e.framebufferRenderbuffer(e.FRAMEBUFFER,u,e.RENDERBUFFER,d)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{var f=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,p=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,p),e.framebufferRenderbuffer(e.FRAMEBUFFER,f,e.RENDERBUFFER,p)}n.bindFramebuffer(e.FRAMEBUFFER,null)}var fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){var n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){var n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ia.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Q(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):$(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){var e=P;return e>=i.maxTextures&&Q(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){var a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){var a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=I,this.rebindTextures=function(t,n,i){var a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){var i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,A),D(t);var l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(var f=0;f<6;f++)if(i.mipmaps.length>0){s.__webglFramebuffer[f]=[];for(var p=0;p<i.mipmaps.length;p++)s.__webglFramebuffer[f][p]=e.createFramebuffer()}else s.__webglFramebuffer[f]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(var m=0;m<i.mipmaps.length;m++)s.__webglFramebuffer[m]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(var h=0,g=l.length;h<g;h++){var _=r.get(l[h]);_.__webglTexture===void 0&&(_.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(var v=0;v<l.length;v++){var y=l[v];s.__webglColorRenderbuffer[v]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[v]);var S=a.convert(y.format,y.colorSpace),w=a.convert(y.type),T=C(y.internalFormat,S,w,y.normalized,y.colorSpace,t.isXRRenderTarget===!0),E=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,E,T,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+v,e.RENDERBUFFER,s.__webglColorRenderbuffer[v])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),B(e.TEXTURE_CUBE_MAP,i);for(var O=0;O<6;O++)if(i.mipmaps.length>0)for(var k=0;k<i.mipmaps.length;k++)ce(s.__webglFramebuffer[O][k],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+O,k);else ce(s.__webglFramebuffer[O],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);b(i)?x(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(var j=0,M=l.length;j<M;j++){var N=l[j],P=r.get(N),F=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(F=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(F,P.__webglTexture),B(F,N),ce(s.__webglFramebuffer,t,N,e.COLOR_ATTACHMENT0+j,F,0),b(N)&&x(F)}n.unbindTexture()}else{var I=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(I=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(I,c.__webglTexture),B(I,i),i.mipmaps.length>0)for(var L=0;L<i.mipmaps.length;L++)ce(s.__webglFramebuffer[L],t,i,e.COLOR_ATTACHMENT0,I,L);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,I,0);b(i)?x(I):i.mipmaps.length>0&&e.texParameteri(I,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){for(var t=e.textures,i=0,a=t.length;i<a;i++){var o=t[i];if(b(o)&&o.mipmapsAutoUpdate===!0){var s=S(e),c=r.get(o).__webglTexture;n.bindTexture(s,c),x(s),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){var i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(var f=0;f<i.length;f++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+f,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+f,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(var p=0;p<i.length;p++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[p]);var m=r.get(i[p]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,m,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+p),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(var h=0;h<i.length;h++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+h,e.RENDERBUFFER,u.__webglColorRenderbuffer[h]);var g=r.get(i[h]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+h,e.TEXTURE_2D,g,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){var _=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=function(){var e=w(m),t;try{for(e.s();!(t=e.n()).done;){var n=t.value.deref();n!==void 0&&(n.isRenderTarget===!0?M(n):j(n))}}catch(t){e.e(t)}finally{e.f()}m.clear(),d.clear()}}function px(e,t){return{convert:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:``,i,a=ia.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}function mx(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);var i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(sy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,a4(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){var r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function hx(e,t,n,r){var i={},a={};function o(t,n,r,i){if(function(e,t,n,r){var i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);for(var o=r[a],s=!1,l=0;l<i.length;l++)c(i[l],o,l)===!0&&(s=!0);return s}return c(i,r,a)}(t,n,r,i)===!0){var a=t.__offset,o=t.value;if(Array.isArray(o))for(var u=0,d=0;d<o.length;d++){var f=o[d],p=l(f,!0);s(f,t.__data,u),u+=p.storage/Float32Array.BYTES_PER_ELEMENT}else s(o,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,a,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;var r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0;return!1}function l(e,t){var n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Q(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Q(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){var n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){var n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){var c=i[n.id];c===void 0&&(function(e){for(var t=e.uniforms,n=0,r=0,i=t.length;r<i;r++)for(var a=Array.isArray(t[r])?t[r]:[t[r]],o=0,s=a.length;o<s;o++){for(var c=a[o],u=Array.isArray(c.value)?c.value:[c.value],d=Array.isArray(t[r])||Array.isArray(c.value),f=n,p=0,m=u.length;p<m;p++){var h=l(u[p],d),g=n%16,_=g%h.boundary,v=g+_;n+=_,v!==0&&16-v<h.storage&&(n+=16-v),p===0&&(f=n),n+=h.storage}c.__data=new(c.type===`int`?Int32Array:c.type===`uint`?Uint32Array:Float32Array)((n-f)/Float32Array.BYTES_PER_ELEMENT),c.__offset=f}var y=n%16;return y>0&&(n+=16-y),e.__size=n,e.__cache={},this}(n),c=function(t){var n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));var d=s.program;r.updateUBOMapping(n,d);var f=t.render.frame;a[n.id]!==f&&(function(t){var n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(var s=0,c=r.length;s<c;s++){var l=r[s];if(Array.isArray(l))for(var u=0,d=l.length;u<d;u++)o(l[u],s,u,a);else o(l,s,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(var t in i)e.deleteBuffer(i[t]);i={},a={}}}}function gx(){return ly===null&&(ly=new pp(cy,16,16,lt,me),ly.name=`DFG_LUT`,ly.minFilter=ie,ly.magFilter=ie,ly.wrapS=W,ly.wrapT=W,ly.generateMipmaps=!1,ly.needsUpdate=!0),ly}function _x(e){return fy[Math.floor((e-1)/8)%fy.length]}function e5(e){var t=e*.78;return new J(Math.sin(t)*7.4,e*1.42,Math.cos(t)*7.4)}function t5(e){return new _m({color:e,flatShading:!0})}return e(`GamesPage`,function(e){var t=e.api,n=e.session,r=e.note,o=e.openComposer,c=e.autoPractice,u=c!==void 0&&c,f,b,w=(f=n==null?void 0:n.id)==null?`guest`:f,j=_(A.useState(u?`play`:`menu`),2),N=j[0],P=j[1],F=_(A.useState(`practice`),2),I=F[0],L=F[1],R=_(A.useState({balance:0,unlocks:[]}),2),z=R[0],B=R[1],V=_(A.useState({xp:0,streak:0,lastDailyOn:null,skin:`ink`,trail:`none`}),2),H=V[0],U=V[1],W=_(A.useState(!1),2),ee=W[0],te=W[1],ne=_(A.useState(0),2),re=ne[0],ie=ne[1],ae=_(A.useState(0),2),oe=ae[0],se=ae[1],ce=_(A.useState(null),2),le=ce[0],ue=ce[1],de=_(A.useState(null),2),fe=de[0],pe=de[1],me=_(A.useState([]),2),he=me[0],ge=me[1],_e=_(A.useState(`today`),2),et=_e[0],tt=_e[1],nt=_(A.useState(`global`),2),rt=nt[0],it=nt[1],at=_(A.useState(null),2),ot=at[0],st=at[1],ct=_(A.useState(`fair`),2),lt=ct[0],ut=ct[1],dt=_(A.useState(!0),2),ft=dt[0],pt=dt[1],mt=_(A.useState(!1),2),ht=mt[0],gt=mt[1],_t=_(A.useState(!1),2),en=_t[0],tn=_t[1],nn=A.useRef(null),rn=A.useRef(null),an=E(H.xp),on=(b=n==null?void 0:n.profile.displayName)==null?`A player`:b;A.useEffect(function(){i(w).then(U).catch(function(){}),D(w).then(te).catch(function(){return te(S(w))}),t.coins().then(B).catch(function(){})},[t,w]),A.useEffect(function(){u&&(L(`practice`),P(`play`))},[u]),A.useEffect(function(){return document.body.classList.toggle(`quest-playing`,N===`play`),function(){return document.body.classList.remove(`quest-playing`)}},[N]),A.useEffect(function(){if(N===`play`&&nn.current){var e=s(I===`daily`?`worth-quest:${l()}`:`practice:${Date.now()}`);ie(0),se(0),ue(null),gt(!1);var n=function(e,t){var n=new uy({canvas:e,antialias:!0,alpha:!1,powerPreference:`high-performance`});n.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),n.outputColorSpace=ti;var r=new rc,i=new pg(48,1,.1,220),a=new tg(0xfff4dc,6982314,1.05),o=new gg(0xfff1c8,1.15);o.position.set(8,18,6),r.add(a,o);var s=new fp(new dm(3.4,12,10),new ff({color:0xffe08a}));s.position.set(7,11,-9),r.add(s);for(var c=new _m({color:0xffffff,transparent:!0,opacity:.88,flatShading:!0}),l=0;l<8;l+=1){for(var u=new fs,d=0;d<3;d+=1){var f=new fp(new dm(.7+d*.15,6,5),c);f.position.set(d*.7,Math.sin(d)*.15,0),u.add(f)}u.position.set((l-4)*3.4,4.2+l%3*.6,-4-l%4),r.add(u)}var p=new fs;r.add(p);var m=[],h=k(t.seed),g=0,_=1,v=0,y=0,b=0,S=0,C=3,w=`fair`,T=t.sound,E=!1,D=!1,O=!1,A=[],j=h[0],M=performance.now(),N=0,P=.34,F=13.5,I=!1,L=0,R=0,z=0,B=new fs,V=new fp(new sm(.42,.5,.32),t5(3104138));V.position.y=.42;var H=new fp(new sm(.34,.32,.32),t5(0xf0c7a0));H.position.y=.84;var U=new fp(new sm(.28,.32,.16),t5(0xc45c26));U.position.set(0,.46,-.24);var W=ne(`Y`,`#1c1915`,`#fffdf6`);W.position.set(0,1.28,0),B.add(V,H,U,W),r.add(B);var ee=[],te=[];function ne(e,t,n){var r=document.createElement(`canvas`);r.width=128,r.height=128;var i=r.getContext(`2d`);i.fillStyle=n,i.beginPath(),i.arc(64,64,54,0,Math.PI*2),i.fill(),i.fillStyle=t,i.font=`700 72px Outfit, sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,64,70);var a=new rm(r),o=new of(new ld({map:a,transparent:!0}));return o.scale.set(.7,.7,.7),o}function re(e){var t=_x(e+1),n=new fs,r=new fp(new cm(1.55,1.7,.38,7),t5(t.grass)),i=new fp(new cm(1.7,.7,1.15,7),t5(t.dirt));i.position.y=-.7,n.add(r,i);for(var a=0;a<3;a+=1){var o=new fs,s=new fp(new cm(.06,.08,.35,5),t5(6964008)),c=new fp(new lm(.28,.7,6),t5(t.tree));c.position.y=.48,o.add(s,c);var l=a*2.1+e;o.position.set(Math.cos(l)*.85,.28,Math.sin(l)*.85),n.add(o)}var u=new fp(new cm(.03,.03,.9,5),t5(0xf4efe6));u.position.set(.55,.7,.2);var d=new fp(new sm(.38,.22,.04),t5(t.accent));if(d.position.set(.76,.98,.2),n.add(u,d),t.name===`Kingdoms`){var f=new fp(new sm(.42,.5,.42),t5(0xd9c7a4));f.position.set(-.45,.45,-.2);var h=new fp(new lm(.34,.28,4),t5(9058866));h.position.set(-.45,.84,-.2),n.add(f,h)}if(n.position.copy(e5(e)),p.add(n),m.push(n),e>0){for(var g=e5(e-1),_=e5(e),v=new fs,y=0;y<6;y+=1){var b=new fp(new sm(.36,.05,.22),t5(0xb8884e));b.position.copy(g).lerp(_,(y+.5)/6),b.position.y+=.22,b.lookAt(_),v.add(b)}p.add(v)}}function ie(){(function(){for(var e=0,t=ee;e<t.length;e++){var n=t[e];p.remove(n)}ee.length=0,te.length=0})();for(var e=e5(_-1),t=e5(_).clone().sub(e).setY(0).normalize(),n=new J(-t.z,0,t.x),r=0;r<3;r+=1){var i=e.clone().add(t.clone().multiplyScalar(3.3)).add(n.clone().multiplyScalar((r-1)*1.55));i.y=e.y+.12;for(var a=new fs,o=i.clone().sub(e).length(),s=7,c=0;c<s;c+=1){var l=(c+.5)/s,u=new fp(new sm(.42,.06,.28),t5(0xb8884e));u.position.copy(e).lerp(i,l),u.position.y+=.28,u.lookAt(i),a.add(u)}var d=new fp(new cm(.05,.05,.55,5),t5(py[r])),f=d.clone();d.position.copy(e).lerp(i,.18),f.position.copy(e).lerp(i,.82),d.position.y+=.45,f.position.y+=.45,a.add(d,f);var m=new fp(new dm(.42,10,8),t5(py[r]));m.position.copy(i),m.position.y+=.7;var h=ne([`A`,`B`,`C`][r],`#ffffff`,[`#d64545`,`#2f6fdb`,`#e0a020`][r]);h.position.copy(m.position),h.position.y+=.7,a.add(m,h),a.userData={end:i,length:o,collapsed:!1},p.add(a),ee.push(a),te.push(m)}}function ae(){var e=e5(_-1);B.position.set(e.x,e.y+.2,e.z),B.rotation.set(0,0,0)}function oe(){var e=_x(_);t.onScore(v,y),t.onChallenge({prompt:j.prompt,kind:j.kind,answers:j.answers,world:e.name,levelLabel:`${e.name} · ${e.unit} ${_}`,hidden:A})}function se(){j=h[g%h.length],g+=1,A=[],D=!1,oe()}function ce(){var t=e.clientWidth||390,r=e.clientHeight||520;n.setSize(t,r,!1),i.aspect=t/Math.max(1,r),i.updateProjectionMatrix()}for(var le=0;le<14;le+=1)re(le);ae(),ie(),se(),ce();var ue=_x(1);r.background=new ec(ue.sky),r.fog=new nc(ue.sky,18,48);var de=0,fe=null,pe=0;function me(){de=requestAnimationFrame(me);var e=_x(_);if(r.background=new ec(e.sky),r.fog instanceof nc&&r.fog.color.set(e.sky),fe){fe.t+=.035;var a=ee[fe.choice],o=e5(_-1),s=a.userData.end,c=Math.min(1,fe.t);B.position.lerpVectors(o,s,c),B.position.y+=.35+Math.sin(c*Math.PI)*.15,B.lookAt(s.x,B.position.y,s.z),!fe.ok&&c>.55&&!a.userData.collapsed&&(a.userData.collapsed=!0,a.children.forEach(function(e,t){e.position.y-=.08*t,e.rotation.z+=.2})),c>=1&&(fe.ok?(_+=1,m.length<_+10&&re(m.length),ae(),ie(),se()):pe=1,fe=null)}else pe>0&&(pe-=.04,B.position.y-=.12,B.rotation.z+=.12,pe<=0&&(ae(),D=!1,C<=0?O||(O=!0,t.onChallenge(null),t.onEnd({score:Math.max(0,v),durationMs:Math.max(1e3,Math.round(performance.now()-M)),correct:S,bestCombo:b})):oe()));var l=E?e5(Math.max(0,_+3)):B.position.clone().add(new J(0,.2,-1.4)),u=E?32:F;i.position.set(l.x+Math.sin(N)*u*.35,l.y+2.6+P*6,l.z+Math.cos(N)*u),i.lookAt(l.x,l.y+.6,l.z),n.render(r,i)}me();var he=function(t){I=!0,L=t.clientX,R=t.clientY,e.setPointerCapture(t.pointerId)},ge=function(e){I&&(N-=(e.clientX-L)*.008,P=Math.max(.12,Math.min(.9,P+(e.clientY-R)*.004)),L=e.clientX,R=e.clientY)},_e=function(){I=!1},et=function(e){e.preventDefault(),F=Math.max(6,Math.min(22,F+e.deltaY*.01))},tt=function(e){if(e.touches.length===2){var t=e.touches[0].clientX-e.touches[1].clientX,n=e.touches[0].clientY-e.touches[1].clientY,r=Math.hypot(t,n);z&&(F=Math.max(6,Math.min(22,F-(r-z)*.02))),z=r}},nt=function(){z=0};e.addEventListener(`pointerdown`,he),e.addEventListener(`pointermove`,ge),e.addEventListener(`pointerup`,_e),e.addEventListener(`wheel`,et,{passive:!1}),e.addEventListener(`touchmove`,tt,{passive:!0}),e.addEventListener(`touchend`,nt),window.addEventListener(`resize`,ce);function rt(e){T&&function(e){try{var t=hy(),n=t.currentTime,r=t.createOscillator(),i=t.createGain();r.type=`square`,r.frequency.setValueAtTime(e===`ok`?740:e===`bad`?160:e===`gate`?480:330,n),e===`ok`&&r.frequency.exponentialRampToValueAtTime(980,n+.08),e===`bad`&&r.frequency.exponentialRampToValueAtTime(90,n+.12),i.gain.setValueAtTime(.045,n),i.gain.exponentialRampToValueAtTime(1e-4,n+(e===`bad`?.16:.09)),r.connect(i),i.connect(t.destination),r.start(n),r.stop(n+.18)}catch(e){}}(e)}return{stop:function(){O=!0,cancelAnimationFrame(de),e.removeEventListener(`pointerdown`,he),e.removeEventListener(`pointermove`,ge),e.removeEventListener(`pointerup`,_e),e.removeEventListener(`wheel`,et),e.removeEventListener(`touchmove`,tt),e.removeEventListener(`touchend`,nt),window.removeEventListener(`resize`,ce),n.dispose()},answer:function(e){if(!(D||O||A.includes(e)||e<0||e>2)){D=!0;var n=e===j.correct,r=dy[w];n?(v+=r.win,y+=1,b=Math.max(b,y),S+=1,rt(`ok`)):(v=Math.max(0,v-r.lose),y=0,--C,rt(`bad`)),t.onScore(v,y),fe={t:0,choice:e,ok:n}}},breakBridge:function(){if(!(D||O)){var e=[0,1,2].filter(function(e){return e!==j.correct&&!A.includes(e)});if(e.length){var t=e[Math.floor(Math.random()*e.length)];A=[].concat(x(A),[t]),v=Math.max(0,v-20);var n=ee[t];n&&(n.visible=!1),rt(`move`),oe()}}},setConfidence:function(e){w=e},zoomBy:function(e){F=Math.max(6,Math.min(22,F+e))},setOverview:function(e){E=e},setSound:function(e){T=e}}}(nn.current,{seed:e,sound:ft,onScore:function(e,t){ie(e),se(t)},onChallenge:ue,onEnd:function(e){pe(e),P(`over`),C(w,I,e.score,e.durationMs).then(function(e){U(e),I===`daily`&&te(!0),t.coins().then(B).catch(function(){})}).catch(function(e){return r(e instanceof Error?e.message:`Score stayed on this device`)})}});return rn.current=n,function(){n.stop(),rn.current=null}}},[N,I,w,r,t]),A.useEffect(function(){var e;(e=rn.current)==null||e.setConfidence(lt)},[lt]),A.useEffect(function(){var e;(e=rn.current)==null||e.setSound(ft)},[ft]),A.useEffect(function(){var e;(e=rn.current)==null||e.setOverview(ht)},[ht]),A.useEffect(function(){var e;N===`board`&&(st(null),h((e=n==null?void 0:n.id)==null?null:e,et,rt).then(ge).catch(function(e){return st(e instanceof Error?e.message:`The Pantheon is unavailable`)}))},[N,et,rt,n==null?void 0:n.id]);function G(){return(G=g(d().m(function e(t,n){var i,o;return d().w(function(e){for(;;)switch(e.p=e.n){case 0:return i=m(m({},H),{},v({},t,n)),U(i),e.p=1,e.n=2,a(w,i);case 2:e.n=4;break;case 3:e.p=3,o=e.v,r(o instanceof Error?o.message:`Could not save that look`);case 4:return e.a(2)}},e,null,[[1,3]])}))).apply(this,arguments)}var sn=he.slice(0,3),cn=he.slice(3);return Z.jsxs(`main`,{className:`page games-page${N===`play`?` playing`:``}`,children:[N===`play`?null:Z.jsxs(Z.Fragment,{children:[Z.jsx(`p`,{className:`article-kicker`,children:`Play`}),Z.jsx(`h1`,{children:p.gameName}),Z.jsx(`p`,{className:`dek`,children:`Walk the island bridges and choose with care. Riddles, logic, maths, and knowledge from every world.`})]}),N===`menu`?Z.jsxs(`section`,{className:`rush-menu`,children:[Z.jsxs(`div`,{className:`rush-stats`,children:[Z.jsxs(`div`,{children:[Z.jsx(`span`,{className:`muted small`,children:`Streak`}),Z.jsx(`strong`,{className:`flame`,children:H.streak})]}),Z.jsxs(`div`,{children:[Z.jsx(`span`,{className:`muted small`,children:`Level`}),Z.jsx(`strong`,{children:an})]}),Z.jsxs(`div`,{children:[Z.jsx(`span`,{className:`muted small`,children:`XP`}),Z.jsxs(`strong`,{children:[y(H.xp),`/200`]})]}),Z.jsxs(`div`,{children:[Z.jsx(`span`,{className:`muted small`,children:`Coins`}),Z.jsx(`strong`,{children:z.balance})]})]}),Z.jsx(`button`,{className:`primary-btn`,disabled:ee,onClick:function(){n?(L(`daily`),P(`play`)):window.location.hash=`#/login`},children:ee?`Today's score is in`:`Play today's challenge`}),Z.jsx(`button`,{className:`ghost-btn`,onClick:function(){L(`practice`),P(`play`)},children:`Practice`}),Z.jsx(`button`,{className:`ghost-btn`,onClick:function(){return P(`board`)},children:M}),Z.jsx(`p`,{className:`muted small`,children:`Practice works offline. The daily challenge allows one scored attempt and uses the same path for everyone. Drag to look around, pinch to zoom.`}),Z.jsx(`h2`,{children:`Coin shop`}),Z.jsx(`div`,{className:`rush-cosmetics`,children:my.map(function(e){return Z.jsx(`button`,{className:`topic-pill`,disabled:!n||z.unlocks.includes(e.id),onClick:function(){t.spendCoins(e.id).then(function(t){B(function(n){return{balance:t,unlocks:[].concat(x(n.unlocks),[e.id])}}),r(`${e.label} unlocked`)}).catch(function(e){return r(e instanceof Error?e.message:`Could not buy that`)})},children:z.unlocks.includes(e.id)?`${e.label} owned`:`${e.label} · ${e.price}`},e.id)})}),Z.jsx(`h2`,{children:`Looks`}),Z.jsx(`div`,{className:`rush-cosmetics`,children:O.skins.map(function(e){return Z.jsxs(`button`,{className:H.skin===e.id?`topic-pill active`:`topic-pill`,disabled:e.level>an,onClick:function(){(function(e,t){return G.apply(this,arguments)})(`skin`,e.id)},children:[e.label,e.level>an?` · Lv ${e.level}`:``]},e.id)})})]}):null,N===`play`?Z.jsxs(`section`,{className:`quest-stage`,children:[Z.jsx(`canvas`,{ref:nn,className:`quest-canvas`,"aria-label":`Worth Quest islands`}),Z.jsxs(`div`,{className:`quest-score`,children:[re.toLocaleString(`en-US`),` pts · 🔥`,oe]}),Z.jsxs(`div`,{className:`quest-tools`,children:[Z.jsx(`button`,{"aria-label":`Sound`,onClick:function(){return pt(function(e){return!e})},children:ft?`♪`:`∅`}),Z.jsx(`button`,{"aria-label":`Zoom in`,onClick:function(){var e;return(e=rn.current)==null?void 0:e.zoomBy(-1.4)},children:`+`}),Z.jsx(`button`,{"aria-label":`Zoom out`,onClick:function(){var e;return(e=rn.current)==null?void 0:e.zoomBy(1.4)},children:`−`}),Z.jsx(`button`,{"aria-label":`Overview`,className:ht?`on`:``,onClick:function(){return gt(function(e){return!e})},children:`◉`}),Z.jsx(`button`,{"aria-label":`Rules`,onClick:function(){return tn(!0)},children:`☰`}),Z.jsx(`button`,{"aria-label":`Back`,onClick:function(){return P(`menu`)},children:`←`})]}),le?Z.jsxs(`div`,{className:`quest-sheet`,children:[Z.jsxs(`div`,{className:`quest-sheet-head`,children:[Z.jsx(`span`,{children:le.levelLabel}),Z.jsx(`strong`,{children:gy(re)})]}),Z.jsx(`p`,{className:`quest-prompt`,children:le.prompt}),Z.jsx(`div`,{className:`quest-confidence`,children:Object.keys(dy).map(function(e){return Z.jsx(`button`,{className:lt===e?`active`:``,onClick:function(){return ut(e)},children:dy[e].label},e)})}),Z.jsx(`div`,{className:`quest-answers`,children:le.answers.map(function(e,t){return Z.jsxs(`button`,{className:`quest-answer a${t}`,disabled:le.hidden.includes(t),onClick:function(){var e;return(e=rn.current)==null?void 0:e.answer(t)},children:[Z.jsx(`b`,{children:[`A`,`B`,`C`][t]}),Z.jsx(`span`,{children:le.hidden.includes(t)?`Bridge broken`:e})]},e)})}),Z.jsx(`button`,{className:`ghost-btn`,onClick:function(){var e;return(e=rn.current)==null?void 0:e.breakBridge()},children:`Break one wrong bridge (−20)`})]}):null,en?Z.jsx(`div`,{className:`sheet-backdrop`,onClick:function(){return tn(!1)},children:Z.jsxs(`div`,{className:`sheet`,onClick:function(e){return e.stopPropagation()},children:[Z.jsx(`h2`,{children:`How to play`}),Z.jsx(`p`,{children:`Three bridges lead ahead. Choose the answer you trust, then walk. A wrong bridge falls and you return to the island. Confidence sets the reward and the risk. One lifeline can break a wrong bridge for 20 points. Three misses end the run.`}),Z.jsx(`button`,{className:`primary-btn`,onClick:function(){return tn(!1)},children:`Close`})]})}):null]}):null,N===`over`&&fe?Z.jsxs(`section`,{className:`rush-menu`,children:[Z.jsx(`p`,{className:`article-kicker`,children:I===`daily`?`Daily result`:`Practice result`}),Z.jsx(`h2`,{children:fe.score.toLocaleString(`en-US`)}),Z.jsx(`p`,{className:`rank-title`,children:gy(fe.score)}),Z.jsxs(`p`,{className:`muted`,children:[`Correct `,fe.correct,`. Best streak `,fe.bestCombo,`. Daily streak `,H.streak,`.`]}),Z.jsx(`button`,{className:`primary-btn`,onClick:function(){n?o({seed:_y(on,fe.score)}):window.location.hash=`#/login`},children:`Proclaim your feat`}),Z.jsx(`button`,{className:`ghost-btn`,onClick:function(){T({kicker:p.gameName,title:_y(on,fe.score),subtitle:`${gy(fe.score)} · ${fe.correct} correct`})},children:`Save a card`}),Z.jsx(`button`,{className:`ghost-btn`,onClick:function(){L(`practice`),P(`play`)},children:`Practice again`}),Z.jsx(`button`,{className:`ghost-btn`,onClick:function(){return P(`board`)},children:M}),Z.jsx(`button`,{className:`ghost-btn`,onClick:function(){return P(`menu`)},children:`Back`})]}):null,N===`board`?Z.jsxs(`section`,{className:`pantheon`,children:[Z.jsx(`p`,{className:`article-kicker`,children:`Leaderboard`}),Z.jsx(`h2`,{children:M}),Z.jsx(`p`,{className:`muted small`,children:`The wise ones, ranked by the day's, the week's, and the lasting score.`}),Z.jsxs(`div`,{className:`tabs`,children:[Z.jsx(`button`,{className:et===`today`?`active`:``,onClick:function(){return tt(`today`)},children:`Today`}),Z.jsx(`button`,{className:et===`week`?`active`:``,onClick:function(){return tt(`week`)},children:`This week`}),Z.jsx(`button`,{className:et===`all`?`active`:``,onClick:function(){return tt(`all`)},children:`All time`})]}),Z.jsxs(`div`,{className:`tabs`,children:[Z.jsx(`button`,{className:rt===`global`?`active`:``,onClick:function(){return it(`global`)},children:`Global`}),Z.jsx(`button`,{className:rt===`friends`?`active`:``,onClick:function(){return it(`friends`)},children:`Friends`})]}),ot?Z.jsx(`p`,{className:`error`,children:ot}):null,he.length===0?Z.jsx(`p`,{className:`muted`,children:`No scores yet. Finish a daily run to enter the Pantheon.`}):null,sn.length>0?Z.jsx(`div`,{className:`pantheon-podium`,children:[1,0,2].map(function(e){var t=sn[e];return t?Z.jsxs(`button`,{className:`pedestal place-${e+1}`,onClick:function(){window.location.hash=`#/u/${t.username}`},children:[Z.jsx(`span`,{className:`laurel`,"aria-hidden":`true`,children:`❧`}),Z.jsx(`strong`,{children:t.displayName}),Z.jsx(`span`,{children:gy(t.score)}),Z.jsx(`b`,{children:t.score.toLocaleString(`en-US`)}),Z.jsx(`em`,{children:e+1})]},t.userId):Z.jsx(`div`,{},e)})}):null,Z.jsx(`ol`,{className:`rush-ranks`,children:cn.map(function(e,t){return Z.jsxs(`li`,{children:[Z.jsx(`span`,{children:t+4}),Z.jsxs(`button`,{onClick:function(){window.location.hash=`#/u/${e.username}`},children:[Z.jsx(`strong`,{children:e.displayName}),Z.jsxs(`span`,{className:`muted small`,children:[`@`,e.username,` · `,gy(e.score)]})]}),Z.jsx(`b`,{children:e.score.toLocaleString(`en-US`)})]},e.userId)})}),Z.jsx(`button`,{className:`ghost-btn`,onClick:function(){return P(`menu`)},children:`Back`})]}):null]})}),{setters:[function(e){i=e.a,a=e.c,s=e.d,l=e.f,f=e.g,p=e.h,h=e.i,y=e.l,b=e.m,S=e.n,C=e.o,T=e.p,E=e.r,D=e.s,O=e.t,k=e.u}],execute:function(){A=f(),j=null,M=`The Pantheon of the Sophoi`,N=[{title:`Novice`,min:0},{title:`Adept`,min:400},{title:`Scholar`,min:800},{title:`Savant`,min:1200},{title:`Luminary`,min:1800},{title:`Polymath`,min:2600},{title:`Sophos`,min:3600}],U=1e3,W=1001,ee=1002,te=1003,ne=1004,re=1005,ie=1006,ae=1007,oe=1008,se=1009,ce=1010,le=1011,ue=1012,de=1013,fe=1014,pe=1015,me=1016,he=1017,ge=1018,_e=1020,et=35902,tt=35899,nt=1021,rt=1022,it=1023,at=1026,ot=1027,st=1028,ct=1029,lt=1030,ut=1031,dt=1033,ft=33776,pt=33777,mt=33778,ht=33779,gt=35840,_t=35841,en=35842,tn=35843,nn=36196,rn=37492,an=37496,on=37488,G=37489,sn=37490,cn=37491,ln=37808,K=37809,un=37810,dn=37811,fn=37812,pn=37813,mn=37814,hn=37815,gn=37816,_n=37817,er=37818,tr=37819,nr=37820,rr=37821,ir=36492,ar=36494,or=36495,sr=36283,cr=36284,lr=36285,ur=36286,dr=2300,fr=2301,pr=2302,mr=2303,hr=2400,gr=2401,_r=2402,ei=3200,ti=`srgb`,ni=`srgb-linear`,ri=`linear`,ii=`srgb`,ai=7680,oi=35044,si=2e3,ci={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array},typeof Float16Array<`u`&&(ci.Float16Array=Float16Array),li={},ui=null,di=v(v(v(v(v(v(v(v({},0,0),2,6),4,4),3,5),1,1),6,2),7,7),5,3),fi=function(){function e(){c(this,e)}return u(e,[{key:`addEventListener`,value:function(e,t){this._listeners===void 0&&(this._listeners={});var n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}},{key:`hasEventListener`,value:function(e,t){var n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}},{key:`removeEventListener`,value:function(e,t){var n=this._listeners;if(n!==void 0){var r=n[e];if(r!==void 0){var i=r.indexOf(t);i!==-1&&r.splice(i,1)}}}},{key:`dispatchEvent`,value:function(e){var t=this._listeners;if(t!==void 0){var n=t[e.type];if(n!==void 0){e.target=this;for(var r=n.slice(0),i=0,a=r.length;i<a;i++)r[i].call(this,e);e.target=null}}}}])}(),pi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),mi=Math.PI/180,hi=180/Math.PI,B=Symbol.iterator,P=q=function(e){function t(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;c(this,t),this.x=e,this.y=n}return u(t,[{key:`width`,get:function(){return this.x},set:function(e){this.x=e}},{key:`height`,get:function(){return this.y},set:function(e){this.y=e}},{key:`set`,value:function(e,t){return this.x=e,this.y=t,this}},{key:`setScalar`,value:function(e){return this.x=e,this.y=e,this}},{key:`setX`,value:function(e){return this.x=e,this}},{key:`setY`,value:function(e){return this.y=e,this}},{key:`setComponent`,value:function(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}},{key:`getComponent`,value:function(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}},{key:`clone`,value:function(){return new this.constructor(this.x,this.y)}},{key:`copy`,value:function(e){return this.x=e.x,this.y=e.y,this}},{key:`add`,value:function(e){return this.x+=e.x,this.y+=e.y,this}},{key:`addScalar`,value:function(e){return this.x+=e,this.y+=e,this}},{key:`addVectors`,value:function(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}},{key:`addScaledVector`,value:function(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}},{key:`sub`,value:function(e){return this.x-=e.x,this.y-=e.y,this}},{key:`subScalar`,value:function(e){return this.x-=e,this.y-=e,this}},{key:`subVectors`,value:function(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}},{key:`multiply`,value:function(e){return this.x*=e.x,this.y*=e.y,this}},{key:`multiplyScalar`,value:function(e){return this.x*=e,this.y*=e,this}},{key:`divide`,value:function(e){return this.x/=e.x,this.y/=e.y,this}},{key:`divideScalar`,value:function(e){return this.multiplyScalar(1/e)}},{key:`applyMatrix3`,value:function(e){var t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}},{key:`min`,value:function(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}},{key:`max`,value:function(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}},{key:`clamp`,value:function(e,t){return this.x=o2(this.x,e.x,t.x),this.y=o2(this.y,e.y,t.y),this}},{key:`clampScalar`,value:function(e,t){return this.x=o2(this.x,e,t),this.y=o2(this.y,e,t),this}},{key:`clampLength`,value:function(e,t){var n=this.length();return this.divideScalar(n||1).multiplyScalar(o2(n,e,t))}},{key:`floor`,value:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}},{key:`ceil`,value:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}},{key:`round`,value:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}},{key:`roundToZero`,value:function(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}},{key:`negate`,value:function(){return this.x=-this.x,this.y=-this.y,this}},{key:`dot`,value:function(e){return this.x*e.x+this.y*e.y}},{key:`cross`,value:function(e){return this.x*e.y-this.y*e.x}},{key:`lengthSq`,value:function(){return this.x*this.x+this.y*this.y}},{key:`length`,value:function(){return Math.sqrt(this.x*this.x+this.y*this.y)}},{key:`manhattanLength`,value:function(){return Math.abs(this.x)+Math.abs(this.y)}},{key:`normalize`,value:function(){return this.divideScalar(this.length()||1)}},{key:`angle`,value:function(){return Math.atan2(-this.y,-this.x)+Math.PI}},{key:`angleTo`,value:function(e){var t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;var n=this.dot(e)/t;return Math.acos(o2(n,-1,1))}},{key:`distanceTo`,value:function(e){return Math.sqrt(this.distanceToSquared(e))}},{key:`distanceToSquared`,value:function(e){var t=this.x-e.x,n=this.y-e.y;return t*t+n*n}},{key:`manhattanDistanceTo`,value:function(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}},{key:`setLength`,value:function(e){return this.normalize().multiplyScalar(e)}},{key:`lerp`,value:function(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}},{key:`lerpVectors`,value:function(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}},{key:`equals`,value:function(e){return e.x===this.x&&e.y===this.y}},{key:`fromArray`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this.x=e[t],this.y=e[t+1],this}},{key:`toArray`,value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return e[t]=this.x,e[t+1]=this.y,e}},{key:`fromBufferAttribute`,value:function(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}},{key:`rotateAround`,value:function(e,t){var n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}},{key:`random`,value:function(){return this.x=Math.random(),this.y=Math.random(),this}},{key:e,value:d().m(function e(){return d().w(function(e){for(;;)switch(e.n){case 0:return e.n=1,this.x;case 1:return e.n=2,this.y;case 2:return e.a(2)}},e,this)})}])}(B),P.prototype.isVector2=!0,gi=function(){function e(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:1;c(this,e),this.isQuaternion=!0,this._x=t,this._y=n,this._z=r,this._w=i}return u(e,[{key:`x`,get:function(){return this._x},set:function(e){this._x=e,this._onChangeCallback()}},{key:`y`,get:function(){return this._y},set:function(e){this._y=e,this._onChangeCallback()}},{key:`z`,get:function(){return this._z},set:function(e){this._z=e,this._onChangeCallback()}},{key:`w`,get:function(){return this._w},set:function(e){this._w=e,this._onChangeCallback()}},{key:`set`,value:function(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}},{key:`clone`,value:function(){return new this.constructor(this._x,this._y,this._z,this._w)}},{key:`copy`,value:function(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}},{key:`setFromEuler`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0,n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Q(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}},{key:`setFromAxisAngle`,value:function(e,t){var n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}},{key:`setFromRotationMatrix`,value:function(e){var t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){var f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-s)*f,this._y=(i-c)*f,this._z=(a-r)*f}else if(n>o&&n>u){var p=2*Math.sqrt(1+n-o-u);this._w=(l-s)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(i+c)/p}else if(o>u){var m=2*Math.sqrt(1+o-n-u);this._w=(i-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(s+l)/m}else{var h=2*Math.sqrt(1+u-n-o);this._w=(a-r)/h,this._x=(i+c)/h,this._y=(s+l)/h,this._z=.25*h}return this._onChangeCallback(),this}},{key:`setFromUnitVectors`,value:function(e,t){var n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}},{key:`angleTo`,value:function(e){return 2*Math.acos(Math.abs(o2(this.dot(e),-1,1)))}},{key:`rotateTowards`,value:function(e,t){var n=this.angleTo(e);if(n===0)return this;var r=Math.min(1,t/n);return this.slerp(e,r),this}},{key:`identity`,value:function(){return this.set(0,0,0,1)}},{key:`invert`,value:function(){return this.conjugate()}},{key:`conjugate`,value:function(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}},{key:`dot`,value:function(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}},{key:`lengthSq`,value:function(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}},{key:`length`,value:function(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}},{key:`normalize`,value:function(){var e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}},{key:`multiply`,value:function(e){return this.multiplyQuaternions(this,e)}},{key:`premultiply`,value:function(e){return this.multiplyQuaternions(e,this)}},{key:`multiplyQuaternions`,value:function(e,t){var n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}},{key:`slerp`,value:function(e,t){var n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);var s=1-t;if(o<.9995){var c=Math.acos(o),l=Math.sin(c);s=Math.sin(s*c)/l,t=Math.sin(t*c)/l,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}},{key:`slerpQuaternions`,value:function(e,t,n){return this.copy(e).slerp(t,n)}},{key:`random`,value:function(){var e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}},{key:`equals`,value:function(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}},{key:`fromArray`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}},{key:`toArray`,value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}},{key:`fromBufferAttribute`,value:function(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}},{key:`toJSON`,value:function(){return this.toArray()}},{key:`_onChange`,value:function(e){return this._onChangeCallback=e,this}},{key:`_onChangeCallback`,value:function(){}},{key:Symbol.iterator,value:d().m(function e(){return d().w(function(e){for(;;)switch(e.n){case 0:return e.n=1,this._x;case 1:return e.n=2,this._y;case 2:return e.n=3,this._z;case 3:return e.n=4,this._w;case 4:return e.a(2)}},e,this)})}],[{key:`slerpFlat`,value:function(e,t,n,r,i,a,o){var s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){var h=s*d+c*f+l*p+u*m;h<0&&(d=-d,f=-f,p=-p,m=-m,h=-h);var g=1-o;if(h<.9995){var _=Math.acos(h),v=Math.sin(_);g=Math.sin(g*_)/v,o=Math.sin(o*_)/v,s=s*g+d*o,c=c*g+f*o,l=l*g+p*o,u=u*g+m*o}else{s=s*g+d*o,c=c*g+f*o,l=l*g+p*o,u=u*g+m*o;var y=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=y,c*=y,l*=y,u*=y}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}},{key:`multiplyQuaternionsFlat`,value:function(e,t,n,r,i,a){var o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}}])}(),V=Symbol.iterator,F=J=function(e){function t(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0;c(this,t),this.x=e,this.y=n,this.z=r}return u(t,[{key:`set`,value:function(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}},{key:`setScalar`,value:function(e){return this.x=e,this.y=e,this.z=e,this}},{key:`setX`,value:function(e){return this.x=e,this}},{key:`setY`,value:function(e){return this.y=e,this}},{key:`setZ`,value:function(e){return this.z=e,this}},{key:`setComponent`,value:function(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}},{key:`getComponent`,value:function(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}},{key:`clone`,value:function(){return new this.constructor(this.x,this.y,this.z)}},{key:`copy`,value:function(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}},{key:`add`,value:function(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}},{key:`addScalar`,value:function(e){return this.x+=e,this.y+=e,this.z+=e,this}},{key:`addVectors`,value:function(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}},{key:`addScaledVector`,value:function(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}},{key:`sub`,value:function(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}},{key:`subScalar`,value:function(e){return this.x-=e,this.y-=e,this.z-=e,this}},{key:`subVectors`,value:function(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}},{key:`multiply`,value:function(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}},{key:`multiplyScalar`,value:function(e){return this.x*=e,this.y*=e,this.z*=e,this}},{key:`multiplyVectors`,value:function(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}},{key:`applyEuler`,value:function(e){return this.applyQuaternion(ea.setFromEuler(e))}},{key:`applyAxisAngle`,value:function(e,t){return this.applyQuaternion(ea.setFromAxisAngle(e,t))}},{key:`applyMatrix3`,value:function(e){var t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}},{key:`applyNormalMatrix`,value:function(e){return this.applyMatrix3(e).normalize()}},{key:`applyMatrix4`,value:function(e){var t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}},{key:`applyQuaternion`,value:function(e){var t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}},{key:`project`,value:function(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}},{key:`unproject`,value:function(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}},{key:`transformDirection`,value:function(e){var t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}},{key:`divide`,value:function(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}},{key:`divideScalar`,value:function(e){return this.multiplyScalar(1/e)}},{key:`min`,value:function(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}},{key:`max`,value:function(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}},{key:`clamp`,value:function(e,t){return this.x=o2(this.x,e.x,t.x),this.y=o2(this.y,e.y,t.y),this.z=o2(this.z,e.z,t.z),this}},{key:`clampScalar`,value:function(e,t){return this.x=o2(this.x,e,t),this.y=o2(this.y,e,t),this.z=o2(this.z,e,t),this}},{key:`clampLength`,value:function(e,t){var n=this.length();return this.divideScalar(n||1).multiplyScalar(o2(n,e,t))}},{key:`floor`,value:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}},{key:`ceil`,value:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}},{key:`round`,value:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}},{key:`roundToZero`,value:function(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}},{key:`negate`,value:function(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}},{key:`dot`,value:function(e){return this.x*e.x+this.y*e.y+this.z*e.z}},{key:`lengthSq`,value:function(){return this.x*this.x+this.y*this.y+this.z*this.z}},{key:`length`,value:function(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}},{key:`manhattanLength`,value:function(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}},{key:`normalize`,value:function(){return this.divideScalar(this.length()||1)}},{key:`setLength`,value:function(e){return this.normalize().multiplyScalar(e)}},{key:`lerp`,value:function(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}},{key:`lerpVectors`,value:function(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}},{key:`cross`,value:function(e){return this.crossVectors(this,e)}},{key:`crossVectors`,value:function(e,t){var n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}},{key:`projectOnVector`,value:function(e){var t=e.lengthSq();if(t===0)return this.set(0,0,0);var n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}},{key:`projectOnPlane`,value:function(e){return _i.copy(this).projectOnVector(e),this.sub(_i)}},{key:`reflect`,value:function(e){return this.sub(_i.copy(e).multiplyScalar(2*this.dot(e)))}},{key:`angleTo`,value:function(e){var t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;var n=this.dot(e)/t;return Math.acos(o2(n,-1,1))}},{key:`distanceTo`,value:function(e){return Math.sqrt(this.distanceToSquared(e))}},{key:`distanceToSquared`,value:function(e){var t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}},{key:`manhattanDistanceTo`,value:function(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}},{key:`setFromSpherical`,value:function(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}},{key:`setFromSphericalCoords`,value:function(e,t,n){var r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}},{key:`setFromCylindrical`,value:function(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}},{key:`setFromCylindricalCoords`,value:function(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}},{key:`setFromMatrixPosition`,value:function(e){var t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}},{key:`setFromMatrixScale`,value:function(e){var t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}},{key:`setFromMatrixColumn`,value:function(e,t){return this.fromArray(e.elements,t*4)}},{key:`setFromMatrix3Column`,value:function(e,t){return this.fromArray(e.elements,t*3)}},{key:`setFromEuler`,value:function(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}},{key:`setFromColor`,value:function(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}},{key:`equals`,value:function(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}},{key:`fromArray`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}},{key:`toArray`,value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}},{key:`fromBufferAttribute`,value:function(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}},{key:`random`,value:function(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}},{key:`randomDirection`,value:function(){var e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}},{key:e,value:d().m(function e(){return d().w(function(e){for(;;)switch(e.n){case 0:return e.n=1,this.x;case 1:return e.n=2,this.y;case 2:return e.n=3,this.z;case 3:return e.a(2)}},e,this)})}])}(V),F.prototype.isVector3=!0,_i=new J,ea=new gi,I=Y=function(){function e(t,n,r,i,a,o,s,l,u){c(this,e),this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,l,u)}return u(e,[{key:`set`,value:function(e,t,n,r,i,a,o,s,c){var l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}},{key:`identity`,value:function(){return this.set(1,0,0,0,1,0,0,0,1),this}},{key:`copy`,value:function(e){var t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}},{key:`extractBasis`,value:function(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}},{key:`setFromMatrix4`,value:function(e){var t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}},{key:`multiply`,value:function(e){return this.multiplyMatrices(this,e)}},{key:`premultiply`,value:function(e){return this.multiplyMatrices(e,this)}},{key:`multiplyMatrices`,value:function(e,t){var n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}},{key:`multiplyScalar`,value:function(e){var t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}},{key:`determinant`,value:function(){var e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}},{key:`invert`,value:function(){var e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);var m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}},{key:`transpose`,value:function(){var e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}},{key:`getNormalMatrix`,value:function(e){return this.setFromMatrix4(e).invert().transpose()}},{key:`transposeIntoArray`,value:function(e){var t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}},{key:`setUvTransform`,value:function(e,t,n,r,i,a,o){var s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}},{key:`scale`,value:function(e,t){return r2(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ta.makeScale(e,t)),this}},{key:`rotate`,value:function(e){return r2(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ta.makeRotation(-e)),this}},{key:`translate`,value:function(e,t){return r2(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ta.makeTranslation(e,t)),this}},{key:`makeTranslation`,value:function(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}},{key:`makeRotation`,value:function(e){var t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}},{key:`makeScale`,value:function(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}},{key:`equals`,value:function(e){for(var t=this.elements,n=e.elements,r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}},{key:`fromArray`,value:function(e){for(var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,n=0;n<9;n++)this.elements[n]=e[n+t];return this}},{key:`toArray`,value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}},{key:`clone`,value:function(){return new this.constructor().fromArray(this.elements)}}])}(),I.prototype.isMatrix3=!0,ta=new Y,na=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ra=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ia=function(){var e={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=f2(e.r),e.g=f2(e.g),e.b=f2(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=p2(e.r),e.g=p2(e.g),e.b=p2(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ri:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.workingColorSpace;return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:this.workingColorSpace;return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define(v(v({},ni,{primaries:t,whitePoint:r,transfer:ri,toXYZ:na,fromXYZ:ra,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}}),ti,{primaries:t,whitePoint:r,transfer:ii,toXYZ:na,fromXYZ:ra,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ti}})),e}(),oa=function(){function e(){c(this,e)}return u(e,null,[{key:`getDataURL`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:`image/png`;if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;var n;if(e instanceof HTMLCanvasElement)n=e;else{aa===void 0&&(aa=e2(`canvas`)),aa.width=e.width,aa.height=e.height;var r=aa.getContext(`2d`);e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=aa}return n.toDataURL(t)}},{key:`sRGBToLinear`,value:function(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){var t=e2(`canvas`);t.width=e.width,t.height=e.height;var n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);for(var r=n.getImageData(0,0,e.width,e.height),i=r.data,a=0;a<i.length;a++)i[a]=f2(i[a]/255)*255;return n.putImageData(r,0,0),t}if(e.data){for(var o=e.data.slice(0),s=0;s<o.length;s++)o instanceof Uint8Array||o instanceof Uint8ClampedArray?o[s]=Math.floor(f2(o[s]/255)*255):o[s]=f2(o[s]);return{data:o,width:e.width,height:e.height}}return Q(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}}])}(),sa=0,ca=function(){function e(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;c(this,e),this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sa++}),this.uuid=a2(),this.data=t,this.dataReady=!0,this.version=0}return u(e,[{key:`getSize`,value:function(e){var t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}},{key:`needsUpdate`,set:function(e){e===!0&&this.version++}},{key:`toJSON`,value:function(e){var t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];var n={uuid:this.uuid,url:``},r=this.data;if(r!==null){var i;if(Array.isArray(r)){i=[];for(var a=0,o=r.length;a<o;a++)r[a].isDataTexture?i.push(m2(r[a].image)):i.push(m2(r[a]))}else i=m2(r);n.url=i}return t||(e.images[this.uuid]=n),n}}])}(),la=0,ua=new J,da=function(e){function t(){var e,n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:t.DEFAULT_IMAGE,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:t.DEFAULT_MAPPING,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:W,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:W,s=arguments.length>4&&arguments[4]!==void 0?arguments[4]:ie,l=arguments.length>5&&arguments[5]!==void 0?arguments[5]:oe,u=arguments.length>6&&arguments[6]!==void 0?arguments[6]:it,d=arguments.length>7&&arguments[7]!==void 0?arguments[7]:se,f=arguments.length>8&&arguments[8]!==void 0?arguments[8]:t.DEFAULT_ANISOTROPY,p=arguments.length>9&&arguments[9]!==void 0?arguments[9]:``;return c(this,t),e=r(this,t),e.isTexture=!0,Object.defineProperty(e,"id",{value:la++}),e.uuid=a2(),e.name=``,e.source=new ca(n),e.mipmaps=[],e.mapping=i,e.channel=0,e.wrapS=a,e.wrapT=o,e.magFilter=s,e.minFilter=l,e.anisotropy=f,e.format=u,e.internalFormat=null,e.type=d,e.offset=new q(0,0),e.repeat=new q(1,1),e.center=new q(0,0),e.rotation=0,e.matrixAutoUpdate=!0,e.matrix=new Y,e.generateMipmaps=!0,e.mipmapsAutoUpdate=!0,e.premultiplyAlpha=!1,e.flipY=!0,e.unpackAlignment=4,e.colorSpace=p,e.userData={},e.updateRanges=[],e.version=0,e.onUpdate=null,e.renderTarget=null,e.isRenderTargetTexture=!1,e.isArrayTexture=!!(n&&n.depth&&n.depth>1),e.pmremVersion=0,e.isPMREMTexture=!1,e.normalized=!1,e}return o(t,e),u(t,[{key:`width`,get:function(){return this.source.getSize(ua).x}},{key:`height`,get:function(){return this.source.getSize(ua).y}},{key:`depth`,get:function(){return this.source.getSize(ua).z}},{key:`image`,get:function(){return this.source.data},set:function(e){this.source.data=e}},{key:`updateMatrix`,value:function(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}},{key:`addUpdateRange`,value:function(e,t){this.updateRanges.push({start:e,count:t})}},{key:`clearUpdateRanges`,value:function(){this.updateRanges.length=0}},{key:`clone`,value:function(){return new this.constructor().copy(this)}},{key:`copy`,value:function(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}},{key:`setValues`,value:function(e){for(var t in e){var n=e[t];if(n===void 0)Q(`Texture.setValues(): parameter '${t}' has value of undefined.`);else{var r=this[t];r===void 0?Q(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}}},{key:`toJSON`,value:function(e){var t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];var n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}},{key:`dispose`,value:function(){this.dispatchEvent({type:`dispose`})}},{key:`transformUv`,value:function(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case U:e.x-=Math.floor(e.x);break;case W:e.x=e.x<0?0:1;break;case ee:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case U:e.y-=Math.floor(e.y);break;case W:e.y=e.y<0?0:1;break;case ee:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}},{key:`needsUpdate`,set:function(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}},{key:`needsPMREMUpdate`,set:function(e){e===!0&&this.pmremVersion++}}])}(fi),da.DEFAULT_IMAGE=null,da.DEFAULT_MAPPING=300,da.DEFAULT_ANISOTROPY=1,H=Symbol.iterator,L=fa=function(e){function t(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:1;c(this,t),this.x=e,this.y=n,this.z=r,this.w=i}return u(t,[{key:`width`,get:function(){return this.z},set:function(e){this.z=e}},{key:`height`,get:function(){return this.w},set:function(e){this.w=e}},{key:`set`,value:function(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}},{key:`setScalar`,value:function(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}},{key:`setX`,value:function(e){return this.x=e,this}},{key:`setY`,value:function(e){return this.y=e,this}},{key:`setZ`,value:function(e){return this.z=e,this}},{key:`setW`,value:function(e){return this.w=e,this}},{key:`setComponent`,value:function(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}},{key:`getComponent`,value:function(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}},{key:`clone`,value:function(){return new this.constructor(this.x,this.y,this.z,this.w)}},{key:`copy`,value:function(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}},{key:`add`,value:function(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}},{key:`addScalar`,value:function(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}},{key:`addVectors`,value:function(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}},{key:`addScaledVector`,value:function(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}},{key:`sub`,value:function(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}},{key:`subScalar`,value:function(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}},{key:`subVectors`,value:function(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}},{key:`multiply`,value:function(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}},{key:`multiplyScalar`,value:function(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}},{key:`applyMatrix4`,value:function(e){var t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}},{key:`divide`,value:function(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}},{key:`divideScalar`,value:function(e){return this.multiplyScalar(1/e)}},{key:`setAxisAngleFromQuaternion`,value:function(e){var t=o2(e.w,-1,1);this.w=2*Math.acos(t);var n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}},{key:`setAxisAngleFromRotationMatrix`,value:function(e){var t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;var h=(o+1)/2,g=(u+1)/2,_=(m+1)/2,v=(s+l)/4,y=(c+f)/4,b=(d+p)/4;return h>g&&h>_?h<.01?(n=0,i=r=.707106781):(n=Math.sqrt(h),r=v/n,i=y/n):g>_?g<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(g),n=v/r,i=b/r):_<.01?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}var x=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(x)<.001&&(x=1),this.x=(p-d)/x,this.y=(c-f)/x,this.z=(l-s)/x,this.w=Math.acos((o+u+m-1)/2),this}},{key:`setFromMatrixPosition`,value:function(e){var t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}},{key:`min`,value:function(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}},{key:`max`,value:function(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}},{key:`clamp`,value:function(e,t){return this.x=o2(this.x,e.x,t.x),this.y=o2(this.y,e.y,t.y),this.z=o2(this.z,e.z,t.z),this.w=o2(this.w,e.w,t.w),this}},{key:`clampScalar`,value:function(e,t){return this.x=o2(this.x,e,t),this.y=o2(this.y,e,t),this.z=o2(this.z,e,t),this.w=o2(this.w,e,t),this}},{key:`clampLength`,value:function(e,t){var n=this.length();return this.divideScalar(n||1).multiplyScalar(o2(n,e,t))}},{key:`floor`,value:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}},{key:`ceil`,value:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}},{key:`round`,value:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}},{key:`roundToZero`,value:function(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}},{key:`negate`,value:function(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}},{key:`dot`,value:function(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}},{key:`lengthSq`,value:function(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}},{key:`length`,value:function(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}},{key:`manhattanLength`,value:function(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}},{key:`normalize`,value:function(){return this.divideScalar(this.length()||1)}},{key:`setLength`,value:function(e){return this.normalize().multiplyScalar(e)}},{key:`lerp`,value:function(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}},{key:`lerpVectors`,value:function(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}},{key:`equals`,value:function(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}},{key:`fromArray`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}},{key:`toArray`,value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}},{key:`fromBufferAttribute`,value:function(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}},{key:`random`,value:function(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}},{key:e,value:d().m(function e(){return d().w(function(e){for(;;)switch(e.n){case 0:return e.n=1,this.x;case 1:return e.n=2,this.y;case 2:return e.n=3,this.z;case 3:return e.n=4,this.w;case 4:return e.a(2)}},e,this)})}])}(H),L.prototype.isVector4=!0,pa=function(e){function t(){var e,n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};c(this,t),e=r(this,t),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),e.isRenderTarget=!0,e.width=n,e.height=i,e.depth=a.depth,e.scissor=new fa(0,0,n,i),e.scissorTest=!1,e.viewport=new fa(0,0,n,i),e.textures=[];for(var o=a.count,s=0;s<o;s++)e.textures[s]=new da({width:n,height:i,depth:a.depth}),e.textures[s].isRenderTargetTexture=!0,e.textures[s].renderTarget=e;return e._setTextureOptions(a),e.depthBuffer=a.depthBuffer,e.stencilBuffer=a.stencilBuffer,e.resolveColorBuffer=a.resolveColorBuffer,e.resolveDepthBuffer=a.resolveDepthBuffer,e.resolveStencilBuffer=a.resolveStencilBuffer,e.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,e.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,e.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,e._depthTexture=null,e.depthTexture=a.depthTexture,e.samples=a.samples,e.multiview=a.multiview,e.useArrayDepthTexture=a.useArrayDepthTexture,e}return o(t,e),u(t,[{key:`_setTextureOptions`,value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t={minFilter:ie,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(var n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}},{key:`texture`,get:function(){return this.textures[0]},set:function(e){this.textures[0]=e}},{key:`depthTexture`,get:function(){return this._depthTexture},set:function(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}},{key:`setSize`,value:function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1;if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(var r=0,i=this.textures.length;r<i;r++){var a=this.textures[r],o=a.images?a.images[0]:a.image;o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=o.depth>1)}var s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}},{key:`clone`,value:function(){return new this.constructor().copy(this)}},{key:`copy`,value:function(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(var t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;var r=Object.assign({},e.textures[t].image);this.textures[t].source=new ca(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){var i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}},{key:`dispose`,value:function(){this.dispatchEvent({type:`dispose`})}}])}(fi),ma=function(e){function t(){var e,n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};return c(this,t),e=r(this,t,[n,i,a]),e.isWebGLRenderTarget=!0,e}return o(t,e),u(t)}(pa),ha=function(e){function n(){var e,t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:1;return c(this,n),e=r(this,n,[null]),e.isDataArrayTexture=!0,e.image={data:t,width:i,height:a,depth:o},e.magFilter=te,e.minFilter=te,e.wrapR=W,e.generateMipmaps=!1,e.flipY=!1,e.unpackAlignment=1,e.layerUpdates=new Set,e}return o(n,e),u(n,[{key:`copy`,value:function(e){return t(n,`copy`,this,3)([e]),this.wrapR=e.wrapR,this}},{key:`addLayerUpdate`,value:function(e){this.layerUpdates.add(e)}},{key:`clearLayerUpdates`,value:function(){this.layerUpdates.clear()}}])}(da),ga=function(e){function n(){var e,t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:1;return c(this,n),e=r(this,n,[null]),e.isData3DTexture=!0,e.image={data:t,width:i,height:a,depth:o},e.magFilter=te,e.minFilter=te,e.wrapR=W,e.generateMipmaps=!1,e.flipY=!1,e.unpackAlignment=1,e}return o(n,e),u(n,[{key:`copy`,value:function(e){return t(n,`copy`,this,3)([e]),this.wrapR=e.wrapR,this}}])}(da),R=_a=function(){function e(t,n,r,i,a,o,s,l,u,d,f,p,m,h,g,_){c(this,e),this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,l,u,d,f,p,m,h,g,_)}return u(e,[{key:`set`,value:function(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){var g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}},{key:`identity`,value:function(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}},{key:`clone`,value:function(){return new e().fromArray(this.elements)}},{key:`copy`,value:function(e){var t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}},{key:`copyPosition`,value:function(e){var t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}},{key:`setFromMatrix3`,value:function(e){var t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}},{key:`extractBasis`,value:function(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}},{key:`makeBasis`,value:function(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}},{key:`extractRotation`,value:function(e){if(e.determinantAffine()===0)return this.identity();var t=this.elements,n=e.elements,r=1/eo.setFromMatrixColumn(e,0).length(),i=1/eo.setFromMatrixColumn(e,1).length(),a=1/eo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}},{key:`makeRotationFromEuler`,value:function(e){var t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){var d=a*l,f=a*u,p=o*l,m=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=f+p*c,t[5]=d-m*c,t[9]=-o*s,t[2]=m-d*c,t[6]=p+f*c,t[10]=a*s}else if(e.order===`YXZ`){var h=s*l,g=s*u,_=c*l,v=c*u;t[0]=h+v*o,t[4]=_*o-g,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=g*o-_,t[6]=v+h*o,t[10]=a*s}else if(e.order===`ZXY`){var y=s*l,b=s*u,x=c*l,S=c*u;t[0]=y-S*o,t[4]=-a*u,t[8]=x+b*o,t[1]=b+x*o,t[5]=a*l,t[9]=S-y*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){var C=a*l,w=a*u,T=o*l,E=o*u;t[0]=s*l,t[4]=T*c-w,t[8]=C*c+E,t[1]=s*u,t[5]=E*c+C,t[9]=w*c-T,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){var D=a*s,O=a*c,k=o*s,A=o*c;t[0]=s*l,t[4]=A-D*u,t[8]=k*u+O,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=O*u+k,t[10]=D-A*u}else if(e.order===`XZY`){var j=a*s,M=a*c,N=o*s,P=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=j*u+P,t[5]=a*l,t[9]=M*u-N,t[2]=N*u-M,t[6]=o*l,t[10]=P*u+j}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}},{key:`makeRotationFromQuaternion`,value:function(e){return this.compose(no,e,ro)}},{key:`lookAt`,value:function(e,t,n){var r=this.elements;return oo.subVectors(e,t),oo.lengthSq()===0&&(oo.z=1),oo.normalize(),io.crossVectors(n,oo),io.lengthSq()===0&&(Math.abs(n.z)===1?oo.x+=1e-4:oo.z+=1e-4,oo.normalize(),io.crossVectors(n,oo)),io.normalize(),ao.crossVectors(oo,io),r[0]=io.x,r[4]=ao.x,r[8]=oo.x,r[1]=io.y,r[5]=ao.y,r[9]=oo.y,r[2]=io.z,r[6]=ao.z,r[10]=oo.z,this}},{key:`multiply`,value:function(e){return this.multiplyMatrices(this,e)}},{key:`premultiply`,value:function(e){return this.multiplyMatrices(e,this)}},{key:`multiplyMatrices`,value:function(e,t){var n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}},{key:`multiplyScalar`,value:function(e){var t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}},{key:`determinant`,value:function(){var e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}},{key:`determinantAffine`,value:function(){var e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}},{key:`transpose`,value:function(){var e=this.elements,t=e[1];return e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}},{key:`setPosition`,value:function(e,t,n){var r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}},{key:`invert`,value:function(){var e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);var A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}},{key:`scale`,value:function(e){var t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}},{key:`getMaxScaleOnAxis`,value:function(){var e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}},{key:`makeTranslation`,value:function(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}},{key:`makeRotationX`,value:function(e){var t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}},{key:`makeRotationY`,value:function(e){var t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}},{key:`makeRotationZ`,value:function(e){var t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}},{key:`makeRotationAxis`,value:function(e,t){var n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}},{key:`makeScale`,value:function(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}},{key:`makeShear`,value:function(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}},{key:`compose`,value:function(e,t,n){var r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}},{key:`decompose`,value:function(e,t,n){var r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];var i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;var a=eo.set(r[0],r[1],r[2]).length(),o=eo.set(r[4],r[5],r[6]).length(),s=eo.set(r[8],r[9],r[10]).length();i<0&&(a=-a),to.copy(this);var c=1/a,l=1/o,u=1/s;return to.elements[0]*=c,to.elements[1]*=c,to.elements[2]*=c,to.elements[4]*=l,to.elements[5]*=l,to.elements[6]*=l,to.elements[8]*=u,to.elements[9]*=u,to.elements[10]*=u,t.setFromRotationMatrix(to),n.x=a,n.y=o,n.z=s,this}},{key:`makePerspective`,value:function(e,t,n,r,i,a){var o=arguments.length>6&&arguments[6]!==void 0?arguments[6]:si,s=arguments.length>7&&arguments[7]!==void 0&&arguments[7],c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}},{key:`makeOrthographic`,value:function(e,t,n,r,i,a){var o=arguments.length>6&&arguments[6]!==void 0?arguments[6]:si,s=arguments.length>7&&arguments[7]!==void 0&&arguments[7],c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}},{key:`equals`,value:function(e){for(var t=this.elements,n=e.elements,r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}},{key:`fromArray`,value:function(e){for(var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,n=0;n<16;n++)this.elements[n]=e[n+t];return this}},{key:`toArray`,value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}])}(),R.prototype.isMatrix4=!0,eo=new J,to=new _a,no=new J(0,0,0),ro=new J(1,1,1),io=new J,ao=new J,oo=new J,so=new _a,co=new gi,lo=function(){function e(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:e.DEFAULT_ORDER;c(this,e),this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}return u(e,[{key:`x`,get:function(){return this._x},set:function(e){this._x=e,this._onChangeCallback()}},{key:`y`,get:function(){return this._y},set:function(e){this._y=e,this._onChangeCallback()}},{key:`z`,get:function(){return this._z},set:function(e){this._z=e,this._onChangeCallback()}},{key:`order`,get:function(){return this._order},set:function(e){this._order=e,this._onChangeCallback()}},{key:`set`,value:function(e,t,n){var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:this._order;return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}},{key:`clone`,value:function(){return new this.constructor(this._x,this._y,this._z,this._order)}},{key:`copy`,value:function(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}},{key:`setFromRotationMatrix`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this._order,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(o2(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-o2(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(o2(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-o2(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(o2(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-o2(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Q(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}},{key:`setFromQuaternion`,value:function(e,t,n){return so.makeRotationFromQuaternion(e),this.setFromRotationMatrix(so,t,n)}},{key:`setFromVector3`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this._order;return this.set(e.x,e.y,e.z,t)}},{key:`reorder`,value:function(e){return co.setFromEuler(this),this.setFromQuaternion(co,e)}},{key:`equals`,value:function(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}},{key:`fromArray`,value:function(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}},{key:`toArray`,value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}},{key:`_onChange`,value:function(e){return this._onChangeCallback=e,this}},{key:`_onChangeCallback`,value:function(){}},{key:Symbol.iterator,value:d().m(function e(){return d().w(function(e){for(;;)switch(e.n){case 0:return e.n=1,this._x;case 1:return e.n=2,this._y;case 2:return e.n=3,this._z;case 3:return e.n=4,this._order;case 4:return e.a(2)}},e,this)})}])}(),lo.DEFAULT_ORDER=`XYZ`,uo=function(){function e(){c(this,e),this.mask=1}return u(e,[{key:`set`,value:function(e){this.mask=1<<e>>>0}},{key:`enable`,value:function(e){this.mask|=1<<e}},{key:`enableAll`,value:function(){this.mask=-1}},{key:`toggle`,value:function(e){this.mask^=1<<e}},{key:`disable`,value:function(e){this.mask&=~(1<<e)}},{key:`disableAll`,value:function(){this.mask=0}},{key:`test`,value:function(e){return(this.mask&e.mask)!==0}},{key:`isEnabled`,value:function(e){return!!(this.mask&1<<e)}}])}(),fo=0,po=new J,mo=new gi,ho=new _a,go=new J,_o=new J,es=new J,ts=new gi,ns=new J(1,0,0),rs=new J(0,1,0),is=new J(0,0,1),as={type:`added`},os={type:`removed`},ss={type:`childadded`,child:null},cs={type:`childremoved`,child:null},us=ls=!0,ds=function(e){function t(){var e;c(this,t),e=r(this,t),e.isObject3D=!0,Object.defineProperty(e,"id",{value:fo++}),e.uuid=a2(),e.name=``,e.type=`Object3D`,e.parent=null,e.children=[],e.up=t.DEFAULT_UP.clone();var n=new J,i=new lo,a=new gi,o=new J(1,1,1);return i._onChange(function(){a.setFromEuler(i,!1)}),a._onChange(function(){i.setFromQuaternion(a,void 0,!1)}),Object.defineProperties(e,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new _a},normalMatrix:{value:new Y}}),e.matrix=new _a,e.matrixWorld=new _a,e.matrixAutoUpdate=ls,e.matrixWorldAutoUpdate=us,e.matrixWorldNeedsUpdate=!1,e.layers=new uo,e.visible=!0,e.castShadow=!1,e.receiveShadow=!1,e.frustumCulled=!0,e.renderOrder=0,e.animations=[],e.customDepthMaterial=void 0,e.customDistanceMaterial=void 0,e.static=!1,e.userData={},e.pivot=null,e}return o(t,e),u(t,[{key:`onBeforeShadow`,value:function(){}},{key:`onAfterShadow`,value:function(){}},{key:`onBeforeRender`,value:function(){}},{key:`onAfterRender`,value:function(){}},{key:`applyMatrix4`,value:function(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}},{key:`applyQuaternion`,value:function(e){return this.quaternion.premultiply(e),this}},{key:`setRotationFromAxisAngle`,value:function(e,t){this.quaternion.setFromAxisAngle(e,t)}},{key:`setRotationFromEuler`,value:function(e){this.quaternion.setFromEuler(e,!0)}},{key:`setRotationFromMatrix`,value:function(e){this.quaternion.setFromRotationMatrix(e)}},{key:`setRotationFromQuaternion`,value:function(e){this.quaternion.copy(e)}},{key:`rotateOnAxis`,value:function(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.multiply(mo),this}},{key:`rotateOnWorldAxis`,value:function(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.premultiply(mo),this}},{key:`rotateX`,value:function(e){return this.rotateOnAxis(ns,e)}},{key:`rotateY`,value:function(e){return this.rotateOnAxis(rs,e)}},{key:`rotateZ`,value:function(e){return this.rotateOnAxis(is,e)}},{key:`translateOnAxis`,value:function(e,t){return po.copy(e).applyQuaternion(this.quaternion),this.position.add(po.multiplyScalar(t)),this}},{key:`translateX`,value:function(e){return this.translateOnAxis(ns,e)}},{key:`translateY`,value:function(e){return this.translateOnAxis(rs,e)}},{key:`translateZ`,value:function(e){return this.translateOnAxis(is,e)}},{key:`localToWorld`,value:function(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}},{key:`worldToLocal`,value:function(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ho.copy(this.matrixWorld).invert())}},{key:`lookAt`,value:function(e,t,n){e.isVector3?go.copy(e):go.set(e,t,n);var r=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ho.lookAt(_o,go,this.up):ho.lookAt(go,_o,this.up),this.quaternion.setFromRotationMatrix(ho),r&&(ho.extractRotation(r.matrixWorld),mo.setFromRotationMatrix(ho),this.quaternion.premultiply(mo.invert()))}},{key:`add`,value:function(e){if(arguments.length>1){for(var t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?$(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(as),ss.child=e,this.dispatchEvent(ss),ss.child=null):$(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}},{key:`remove`,value:function(e){if(arguments.length>1){for(var t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}var n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(os),cs.child=e,this.dispatchEvent(cs),cs.child=null),this}},{key:`removeFromParent`,value:function(){var e=this.parent;return e!==null&&e.remove(this),this}},{key:`clear`,value:function(){return function(e,t,n){return e.apply(t,n)}(this.remove,this,x(this.children))}},{key:`attach`,value:function(e){return this.updateWorldMatrix(!0,!1),ho.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ho.multiply(e.parent.matrixWorld)),e.applyMatrix4(ho),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(as),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}},{key:`getObjectById`,value:function(e){return this.getObjectByProperty(`id`,e)}},{key:`getObjectByName`,value:function(e){return this.getObjectByProperty(`name`,e)}},{key:`getObjectByProperty`,value:function(e,t){if(this[e]===t)return this;for(var n=0,r=this.children.length;n<r;n++){var i=this.children[n].getObjectByProperty(e,t);if(i!==void 0)return i}}},{key:`getObjectsByProperty`,value:function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[];this[e]===t&&n.push(this);for(var r=this.children,i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}},{key:`getWorldPosition`,value:function(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}},{key:`getWorldQuaternion`,value:function(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,es),e}},{key:`getWorldScale`,value:function(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,ts,e),e}},{key:`getWorldDirection`,value:function(e){this.updateWorldMatrix(!0,!1);var t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}},{key:`raycast`,value:function(){}},{key:`intersectsFrustum`,value:function(){return!0}},{key:`traverse`,value:function(e){e(this);for(var t=this.children,n=0,r=t.length;n<r;n++)t[n].traverse(e)}},{key:`traverseVisible`,value:function(e){if(this.visible!==!1){e(this);for(var t=this.children,n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}}},{key:`traverseAncestors`,value:function(e){var t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}},{key:`updateMatrix`,value:function(){this.matrix.compose(this.position,this.quaternion,this.scale);var e=this.pivot;if(e!==null){var t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}},{key:`updateMatrixWorld`,value:function(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);for(var t=this.children,n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}},{key:`updateWorldMatrix`,value:function(e,t){var n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0)for(var i=this.children,a=0,o=i.length;a<o;a++)i[a].updateWorldMatrix(!1,!0,n);return n}},{key:`toJSON`,value:function(e){var t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});var r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(function(e){return m(m({},e),{},{boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})}),r.instanceInfo=this._instanceInfo.map(function(e){return m({},e)}),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);var a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){var o=a.shapes;if(Array.isArray(o))for(var s=0,c=o.length;s<c;s++){var l=o[s];i(e.shapes,l)}else i(e.shapes,o)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){for(var u=[],d=0,f=this.material.length;d<f;d++)u.push(i(e.materials,this.material[d]));r.material=u}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(var p=0;p<this.children.length;p++)r.children.push(this.children[p].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(var h=0;h<this.animations.length;h++){var g=this.animations[h];r.animations.push(i(e.animations,g))}}if(t){var _=T(e.geometries),v=T(e.materials),y=T(e.textures),b=T(e.images),x=T(e.shapes),S=T(e.skeletons),C=T(e.animations),w=T(e.nodes);_.length>0&&(n.geometries=_),v.length>0&&(n.materials=v),y.length>0&&(n.textures=y),b.length>0&&(n.images=b),x.length>0&&(n.shapes=x),S.length>0&&(n.skeletons=S),C.length>0&&(n.animations=C),w.length>0&&(n.nodes=w)}return n.object=r,n;function T(e){var t=[];for(var n in e){var r=e[n];delete r.metadata,t.push(r)}return t}}},{key:`clone`,value:function(e){return new this.constructor().copy(this,e)}},{key:`copy`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(var n=0;n<e.children.length;n++){var r=e.children[n];this.add(r.clone())}return this}},{key:`dispose`,value:function(){this.dispatchEvent({type:`dispose`})}}],[{key:`DEFAULT_MATRIX_AUTO_UPDATE`,get:function(){return r2(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ls},set:function(e){r2(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ls=e}},{key:`DEFAULT_MATRIX_WORLD_AUTO_UPDATE`,get:function(){return r2(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),us},set:function(e){r2(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),us=e}}])}(fi),ds.DEFAULT_UP=new J(0,1,0),fs=function(e){function t(){var e;return c(this,t),e=r(this,t),e.isGroup=!0,e.type=`Group`,e}return o(t,e),u(t)}(ds),ps={type:`move`},ms=function(){function e(){c(this,e),this._targetRay=null,this._grip=null,this._hand=null}return u(e,[{key:`getHandSpace`,value:function(){return this._hand===null&&(this._hand=new fs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}},{key:`getTargetRaySpace`,value:function(){return this._targetRay===null&&(this._targetRay=new fs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}},{key:`getGripSpace`,value:function(){return this._grip===null&&(this._grip=new fs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}},{key:`dispatchEvent`,value:function(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}},{key:`connect`,value:function(e){if(e&&e.hand){var t=this._hand;if(t){var n=w(e.hand.values()),r;try{for(n.s();!(r=n.n()).done;){var i=r.value;this._getHandJoint(t,i)}}catch(e){n.e(e)}finally{n.f()}}}return this.dispatchEvent({type:`connected`,data:e}),this}},{key:`disconnect`,value:function(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}},{key:`update`,value:function(e,t,n){var r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;var l=w(e.hand.values()),u;try{for(l.s();!(u=l.n()).done;){var d=u.value,f=t.getJointPose(d,n),p=this._getHandJoint(c,d);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}}catch(e){l.e(e)}finally{l.f()}var m=c.joints[`index-finger-tip`],h=c.joints[`thumb-tip`],g=m.position.distanceTo(h.position);c.inputState.pinching&&g>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&g<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ps)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}},{key:`_getHandJoint`,value:function(e,t){if(e.joints[t.jointName]===void 0){var n=new fs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}])}(),hs={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gs={h:0,s:0,l:0},_s={h:0,s:0,l:0},ec=function(){function e(t,n,r){return c(this,e),this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,r)}return u(e,[{key:`set`,value:function(e,t,n){if(t===void 0&&n===void 0){var r=e;r&&r.isColor?this.copy(r):typeof r==`number`?this.setHex(r):typeof r==`string`&&this.setStyle(r)}else this.setRGB(e,t,n);return this}},{key:`setScalar`,value:function(e){return this.r=e,this.g=e,this.b=e,this}},{key:`setHex`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:ti;return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ia.colorSpaceToWorking(this,t),this}},{key:`setRGB`,value:function(e,t,n){var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:ia.workingColorSpace;return this.r=e,this.g=t,this.b=n,ia.colorSpaceToWorking(this,r),this}},{key:`setHSL`,value:function(e,t,n){var r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:ia.workingColorSpace;if(e=function(e,t){return(e%t+t)%t}(e,1),t=o2(t,0,1),n=o2(n,0,1),t===0)this.r=this.g=this.b=n;else{var i=n<=.5?n*(1+t):n+t-n*t,a=2*n-i;this.r=h2(a,i,e+1/3),this.g=h2(a,i,e),this.b=h2(a,i,e-1/3)}return ia.colorSpaceToWorking(this,r),this}},{key:`setStyle`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:ti;function n(t){t!==void 0&&parseFloat(t)<1&&Q(`Color: Alpha component of `+e+` will be ignored.`)}var r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){var i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Q(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){var s=r[1],c=s.length;if(c===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(s,16),t);Q(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}},{key:`setColorName`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:ti,n=hs[e.toLowerCase()];return n===void 0?Q(`Color: Unknown color `+e):this.setHex(n,t),this}},{key:`clone`,value:function(){return new this.constructor(this.r,this.g,this.b)}},{key:`copy`,value:function(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}},{key:`copySRGBToLinear`,value:function(e){return this.r=f2(e.r),this.g=f2(e.g),this.b=f2(e.b),this}},{key:`copyLinearToSRGB`,value:function(e){return this.r=p2(e.r),this.g=p2(e.g),this.b=p2(e.b),this}},{key:`convertSRGBToLinear`,value:function(){return this.copySRGBToLinear(this),this}},{key:`convertLinearToSRGB`,value:function(){return this.copyLinearToSRGB(this),this}},{key:`getHex`,value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:ti;return ia.workingToColorSpace(tc.copy(this),e),Math.round(o2(tc.r*255,0,255))*65536+Math.round(o2(tc.g*255,0,255))*256+Math.round(o2(tc.b*255,0,255))}},{key:`getHexString`,value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:ti;return(`000000`+this.getHex(e).toString(16)).slice(-6)}},{key:`getHSL`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:ia.workingColorSpace;ia.workingToColorSpace(tc.copy(this),t);var n=tc.r,r=tc.g,i=tc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{var u=a-o;switch(c=l<=.5?u/(a+o):u/(2-a-o),a){case n:s=(r-i)/u+(r<i?6:0);break;case r:s=(i-n)/u+2;break;case i:s=(n-r)/u+4}s/=6}return e.h=s,e.s=c,e.l=l,e}},{key:`getRGB`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:ia.workingColorSpace;return ia.workingToColorSpace(tc.copy(this),t),e.r=tc.r,e.g=tc.g,e.b=tc.b,e}},{key:`getStyle`,value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:ti;ia.workingToColorSpace(tc.copy(this),e);var t=tc.r,n=tc.g,r=tc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}},{key:`offsetHSL`,value:function(e,t,n){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+n)}},{key:`add`,value:function(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}},{key:`addColors`,value:function(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}},{key:`addScalar`,value:function(e){return this.r+=e,this.g+=e,this.b+=e,this}},{key:`sub`,value:function(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}},{key:`multiply`,value:function(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}},{key:`multiplyScalar`,value:function(e){return this.r*=e,this.g*=e,this.b*=e,this}},{key:`lerp`,value:function(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}},{key:`lerpColors`,value:function(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}},{key:`lerpHSL`,value:function(e,t){this.getHSL(gs),e.getHSL(_s),gs.s===0&&(gs.h=_s.h),_s.s===0&&(_s.h=gs.h);var n=s2(gs.h,_s.h,t),r=s2(gs.s,_s.s,t),i=s2(gs.l,_s.l,t);return this.setHSL(n,r,i),this}},{key:`setFromVector3`,value:function(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}},{key:`applyMatrix3`,value:function(e){var t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}},{key:`equals`,value:function(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}},{key:`fromArray`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}},{key:`toArray`,value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}},{key:`fromBufferAttribute`,value:function(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}},{key:`toJSON`,value:function(){return this.getHex()}},{key:Symbol.iterator,value:d().m(function e(){return d().w(function(e){for(;;)switch(e.n){case 0:return e.n=1,this.r;case 1:return e.n=2,this.g;case 2:return e.n=3,this.b;case 3:return e.a(2)}},e,this)})}])}(),tc=new ec,ec.NAMES=hs,nc=function(){function e(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1e3;c(this,e),this.isFog=!0,this.name=``,this.color=new ec(t),this.near=n,this.far=r}return u(e,[{key:`clone`,value:function(){return new e(this.color,this.near,this.far)}},{key:`toJSON`,value:function(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}])}(),rc=function(e){function n(){var e;return c(this,n),e=r(this,n),e.isScene=!0,e.type=`Scene`,e.background=null,e.environment=null,e.fog=null,e.backgroundBlurriness=0,e.backgroundIntensity=1,e.backgroundRotation=new lo,e.environmentIntensity=1,e.environmentRotation=new lo,e.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:e})),e}return o(n,e),u(n,[{key:`copy`,value:function(e,r){return t(n,`copy`,this,3)([e,r]),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}},{key:`toJSON`,value:function(e){var r=t(n,`toJSON`,this,3)([e]);return this.fog!==null&&(r.object.fog=this.fog.toJSON()),r.object.backgroundBlurriness=this.backgroundBlurriness,r.object.backgroundIntensity=this.backgroundIntensity,r.object.backgroundRotation=this.backgroundRotation.toArray(),r.object.environmentIntensity=this.environmentIntensity,r.object.environmentRotation=this.environmentRotation.toArray(),r}}])}(ds),ic=new J,ac=new J,oc=new J,sc=new J,cc=new J,lc=new J,uc=new J,dc=new J,fc=new J,pc=new J,mc=new fa,hc=new fa,gc=new fa,_c=function(){function e(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:new J,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:new J,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:new J;c(this,e),this.a=t,this.b=n,this.c=r}return u(e,[{key:`set`,value:function(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}},{key:`setFromPointsAndIndices`,value:function(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}},{key:`setFromAttributeAndIndices`,value:function(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}},{key:`clone`,value:function(){return new this.constructor().copy(this)}},{key:`copy`,value:function(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}},{key:`getArea`,value:function(){return ic.subVectors(this.c,this.b),ac.subVectors(this.a,this.b),ic.cross(ac).length()*.5}},{key:`getMidpoint`,value:function(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}},{key:`getNormal`,value:function(t){return e.getNormal(this.a,this.b,this.c,t)}},{key:`getPlane`,value:function(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}},{key:`getBarycoord`,value:function(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}},{key:`getInterpolation`,value:function(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}},{key:`containsPoint`,value:function(t){return e.containsPoint(t,this.a,this.b,this.c)}},{key:`isFrontFacing`,value:function(t){return e.isFrontFacing(this.a,this.b,this.c,t)}},{key:`intersectsBox`,value:function(e){return e.intersectsTriangle(this)}},{key:`closestPointToPoint`,value:function(e,t){var n=this.a,r=this.b,i=this.c,a,o;cc.subVectors(r,n),lc.subVectors(i,n),dc.subVectors(e,n);var s=cc.dot(dc),c=lc.dot(dc);if(s<=0&&c<=0)return t.copy(n);fc.subVectors(e,r);var l=cc.dot(fc),u=lc.dot(fc);if(l>=0&&u<=l)return t.copy(r);var d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(cc,a);pc.subVectors(e,i);var f=cc.dot(pc),p=lc.dot(pc);if(p>=0&&f<=p)return t.copy(i);var m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(lc,o);var h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return uc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(uc,o);var g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(cc,a).addScaledVector(lc,o)}},{key:`equals`,value:function(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}],[{key:`getNormal`,value:function(e,t,n,r){r.subVectors(n,t),ic.subVectors(e,t),r.cross(ic);var i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}},{key:`getBarycoord`,value:function(e,t,n,r,i){ic.subVectors(r,t),ac.subVectors(n,t),oc.subVectors(e,t);var a=ic.dot(ic),o=ic.dot(ac),s=ic.dot(oc),c=ac.dot(ac),l=ac.dot(oc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;var d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}},{key:`containsPoint`,value:function(e,t,n,r){return this.getBarycoord(e,t,n,r,sc)!==null&&sc.x>=0&&sc.y>=0&&sc.x+sc.y<=1}},{key:`getInterpolation`,value:function(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,sc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,sc.x),s.addScaledVector(a,sc.y),s.addScaledVector(o,sc.z),s)}},{key:`getInterpolatedAttribute`,value:function(e,t,n,r,i,a){return mc.setScalar(0),hc.setScalar(0),gc.setScalar(0),mc.fromBufferAttribute(e,t),hc.fromBufferAttribute(e,n),gc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(mc,i.x),a.addScaledVector(hc,i.y),a.addScaledVector(gc,i.z),a}},{key:`isFrontFacing`,value:function(e,t,n,r){return ic.subVectors(n,t),ac.subVectors(e,t),ic.cross(ac).dot(r)<0}}])}(),el=function(){function e(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:new J(1/0,1/0,1/0),n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:new J(-1/0,-1/0,-1/0);c(this,e),this.isBox3=!0,this.min=t,this.max=n}return u(e,[{key:`set`,value:function(e,t){return this.min.copy(e),this.max.copy(t),this}},{key:`setFromArray`,value:function(e){this.makeEmpty();for(var t=0,n=e.length;t<n;t+=3)this.expandByPoint(nl.fromArray(e,t));return this}},{key:`setFromBufferAttribute`,value:function(e){this.makeEmpty();for(var t=0,n=e.count;t<n;t++)this.expandByPoint(nl.fromBufferAttribute(e,t));return this}},{key:`setFromPoints`,value:function(e){this.makeEmpty();for(var t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}},{key:`setFromCenterAndSize`,value:function(e,t){var n=nl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}},{key:`setFromObject`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0&&arguments[1];return this.makeEmpty(),this.expandByObject(e,t)}},{key:`clone`,value:function(){return new this.constructor().copy(this)}},{key:`copy`,value:function(e){return this.min.copy(e.min),this.max.copy(e.max),this}},{key:`makeEmpty`,value:function(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}},{key:`isEmpty`,value:function(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}},{key:`getCenter`,value:function(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}},{key:`getSize`,value:function(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}},{key:`expandByPoint`,value:function(e){return this.min.min(e),this.max.max(e),this}},{key:`expandByVector`,value:function(e){return this.min.sub(e),this.max.add(e),this}},{key:`expandByScalar`,value:function(e){return this.min.addScalar(-e),this.max.addScalar(e),this}},{key:`expandByObject`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0&&arguments[1];e.updateWorldMatrix(!1,!1);var n=e.geometry;if(n!==void 0){var r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(var i=0,a=r.count;i<a;i++)e.isMesh===!0?e.getVertexPosition(i,nl):nl.fromBufferAttribute(r,i),nl.applyMatrix4(e.matrixWorld),this.expandByPoint(nl);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),rl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),rl.copy(e.boundingBox)),rl.applyMatrix4(e.matrixWorld),this.union(rl)}for(var o=e.children,s=0,c=o.length;s<c;s++)this.expandByObject(o[s],t);return this}},{key:`containsPoint`,value:function(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}},{key:`containsBox`,value:function(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}},{key:`getParameter`,value:function(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}},{key:`intersectsBox`,value:function(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}},{key:`intersectsSphere`,value:function(e){return!e.isEmpty()&&(this.clampPoint(e.center,nl),nl.distanceToSquared(e.center)<=e.radius*e.radius)}},{key:`intersectsPlane`,value:function(e){var t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}},{key:`intersectsTriangle`,value:function(e){if(this.isEmpty()||(this.getCenter(ul),dl.subVectors(this.max,ul),il.subVectors(e.a,ul),al.subVectors(e.b,ul),ol.subVectors(e.c,ul),!g2(ml,il,al,ol,dl)))return!1;sl.subVectors(al,il),cl.subVectors(ol,al),ll.subVectors(il,ol);var t=[0,-sl.z,sl.y,0,-cl.z,cl.y,0,-ll.z,ll.y,sl.z,0,-sl.x,cl.z,0,-cl.x,ll.z,0,-ll.x,-sl.y,sl.x,0,-cl.y,cl.x,0,-ll.y,ll.x,0];return g2(t,il,al,ol,dl)?(fl.crossVectors(sl,cl),t=[fl.x,fl.y,fl.z],g2(t,il,al,ol,dl)):!1}},{key:`clampPoint`,value:function(e,t){return t.copy(e).clamp(this.min,this.max)}},{key:`distanceToPoint`,value:function(e){return this.clampPoint(e,nl).distanceTo(e)}},{key:`getBoundingSphere`,value:function(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nl).length()*.5),e}},{key:`intersect`,value:function(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}},{key:`union`,value:function(e){return this.min.min(e.min),this.max.max(e.max),this}},{key:`applyMatrix4`,value:function(e){return this.isEmpty()||(tl[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tl[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tl[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tl[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tl[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tl[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tl[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tl[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tl)),this}},{key:`translate`,value:function(e){return this.min.add(e),this.max.add(e),this}},{key:`equals`,value:function(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},{key:`toJSON`,value:function(){return{min:this.min.toArray(),max:this.max.toArray()}}},{key:`fromJSON`,value:function(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}])}(),tl=[new J,new J,new J,new J,new J,new J,new J,new J],nl=new J,rl=new el,il=new J,al=new J,ol=new J,sl=new J,cl=new J,ll=new J,ul=new J,dl=new J,fl=new J,pl=new J,ml=[1,0,0,0,1,0,0,0,1],hl=new J,gl=new q,_l=0,eu=function(e){function t(e,n){var i,a=arguments.length>2&&arguments[2]!==void 0&&arguments[2];if(c(this,t),i=r(this,t),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);return i.isBufferAttribute=!0,Object.defineProperty(i,"id",{value:_l++}),i.name=``,i.array=e,i.itemSize=n,i.count=e===void 0?0:e.length/n,i.normalized=a,i.usage=oi,i.updateRanges=[],i.gpuType=pe,i.version=0,i._normalizationScale=e===void 0?void 0:l2(e),i}return o(t,e),u(t,[{key:`onUploadCallback`,value:function(){}},{key:`needsUpdate`,set:function(e){e===!0&&this.version++}},{key:`setUsage`,value:function(e){return this.usage=e,this}},{key:`addUpdateRange`,value:function(e,t){this.updateRanges.push({start:e,count:t})}},{key:`clearUpdateRanges`,value:function(){this.updateRanges.length=0}},{key:`copy`,value:function(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}},{key:`copyAt`,value:function(e,t,n){e*=this.itemSize,n*=t.itemSize;for(var r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}},{key:`copyArray`,value:function(e){return this.array.set(e),this}},{key:`applyMatrix3`,value:function(e){if(this.itemSize===2)for(var t=0,n=this.count;t<n;t++)gl.fromBufferAttribute(this,t),gl.applyMatrix3(e),this.setXY(t,gl.x,gl.y);else if(this.itemSize===3)for(var r=0,i=this.count;r<i;r++)hl.fromBufferAttribute(this,r),hl.applyMatrix3(e),this.setXYZ(r,hl.x,hl.y,hl.z);return this}},{key:`applyMatrix4`,value:function(e){for(var t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix4(e),this.setXYZ(t,hl.x,hl.y,hl.z);return this}},{key:`applyNormalMatrix`,value:function(e){for(var t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyNormalMatrix(e),this.setXYZ(t,hl.x,hl.y,hl.z);return this}},{key:`transformDirection`,value:function(e){for(var t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.transformDirection(e),this.setXYZ(t,hl.x,hl.y,hl.z);return this}},{key:`set`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this.array.set(e,t),this}},{key:`getComponent`,value:function(e,t){var n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}},{key:`setComponent`,value:function(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}},{key:`getX`,value:function(e){var t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}},{key:`setX`,value:function(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}},{key:`getY`,value:function(e){var t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}},{key:`setY`,value:function(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}},{key:`getZ`,value:function(e){var t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}},{key:`setZ`,value:function(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}},{key:`getW`,value:function(e){var t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}},{key:`setW`,value:function(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}},{key:`setXY`,value:function(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}},{key:`setXYZ`,value:function(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}},{key:`setXYZW`,value:function(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}},{key:`onUpload`,value:function(e){return this.onUploadCallback=e,this}},{key:`clone`,value:function(){return new this.constructor(this.array,this.itemSize).copy(this)}},{key:`toJSON`,value:function(){var e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}},{key:`dispose`,value:function(){this.dispatchEvent({type:`dispose`})}},{key:`_denormalize`,value:function(e){var t=this._normalizationScale;return t===void 0?u2(e,this.array):Math.max(e/t,-1)}},{key:`_normalize`,value:function(e){var t=this._normalizationScale;return t===void 0?d2(e,this.array):Math.round(e*t)}}])}(fi),tu=function(e){function t(e,n,i){return c(this,t),r(this,t,[new Uint16Array(e),n,i])}return o(t,e),u(t)}(eu),nu=function(e){function t(e,n,i){return c(this,t),r(this,t,[new Uint32Array(e),n,i])}return o(t,e),u(t)}(eu),ru=function(e){function t(e,n,i){return c(this,t),r(this,t,[new Float32Array(e),n,i])}return o(t,e),u(t)}(eu),iu=new el,au=new J,ou=new J,su=function(){function e(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:new J,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1;c(this,e),this.isSphere=!0,this.center=t,this.radius=n}return u(e,[{key:`set`,value:function(e,t){return this.center.copy(e),this.radius=t,this}},{key:`setFromPoints`,value:function(e,t){var n=this.center;t===void 0?iu.setFromPoints(e).getCenter(n):n.copy(t);for(var r=0,i=0,a=e.length;i<a;i++)r=Math.max(r,n.distanceToSquared(e[i]));return this.radius=Math.sqrt(r),this}},{key:`copy`,value:function(e){return this.center.copy(e.center),this.radius=e.radius,this}},{key:`isEmpty`,value:function(){return this.radius<0}},{key:`makeEmpty`,value:function(){return this.center.set(0,0,0),this.radius=-1,this}},{key:`containsPoint`,value:function(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}},{key:`distanceToPoint`,value:function(e){return e.distanceTo(this.center)-this.radius}},{key:`intersectsSphere`,value:function(e){if(this.isEmpty()||e.isEmpty())return!1;var t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}},{key:`intersectsBox`,value:function(e){return e.intersectsSphere(this)}},{key:`intersectsPlane`,value:function(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}},{key:`clampPoint`,value:function(e,t){var n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}},{key:`getBoundingBox`,value:function(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}},{key:`applyMatrix4`,value:function(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}},{key:`translate`,value:function(e){return this.center.add(e),this}},{key:`expandByPoint`,value:function(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;au.subVectors(e,this.center);var t=au.lengthSq();if(t>this.radius*this.radius){var n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(au,r/n),this.radius+=r}return this}},{key:`union`,value:function(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(au.copy(e.center).add(ou)),this.expandByPoint(au.copy(e.center).sub(ou)))),this}},{key:`equals`,value:function(e){return e.center.equals(this.center)&&e.radius===this.radius}},{key:`clone`,value:function(){return new this.constructor().copy(this)}},{key:`toJSON`,value:function(){return{radius:this.radius,center:this.center.toArray()}}},{key:`fromJSON`,value:function(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}])}(),cu=0,lu=new _a,uu=new ds,du=new J,fu=new el,pu=new el,mu=new J,hu=new J,gu=new J,_u=function(e){function t(){var e;return c(this,t),e=r(this,t),e.isBufferGeometry=!0,Object.defineProperty(e,"id",{value:cu++}),e.uuid=a2(),e.name=``,e.type=`BufferGeometry`,e.index=null,e.indirect=null,e.indirectOffset=0,e.attributes={},e.morphAttributes={},e.morphTargetsRelative=!1,e.groups=[],e.boundingBox=null,e.boundingSphere=null,e.drawRange={start:0,count:1/0},e.userData={},e._transformed=!1,e}return o(t,e),u(t,[{key:`getIndex`,value:function(){return this.index}},{key:`setIndex`,value:function(e){return this.index=Array.isArray(e)?new(function(e){for(var t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?nu:tu)(e,1):e,this}},{key:`setIndirect`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this.indirect=e,this.indirectOffset=t,this}},{key:`getIndirect`,value:function(){return this.indirect}},{key:`getAttribute`,value:function(e){return this.attributes[e]}},{key:`setAttribute`,value:function(e,t){return this.attributes[e]=t,this}},{key:`deleteAttribute`,value:function(e){return delete this.attributes[e],this}},{key:`hasAttribute`,value:function(e){return this.attributes[e]!==void 0}},{key:`addGroup`,value:function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0;this.groups.push({start:e,count:t,materialIndex:n})}},{key:`clearGroups`,value:function(){this.groups=[]}},{key:`setDrawRange`,value:function(e,t){this.drawRange.start=e,this.drawRange.count=t}},{key:`applyMatrix4`,value:function(e){var t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);var n=this.attributes.normal;if(n!==void 0){var r=new Y().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}var i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}},{key:`applyQuaternion`,value:function(e){return lu.makeRotationFromQuaternion(e),this.applyMatrix4(lu),this}},{key:`rotateX`,value:function(e){return lu.makeRotationX(e),this.applyMatrix4(lu),this}},{key:`rotateY`,value:function(e){return lu.makeRotationY(e),this.applyMatrix4(lu),this}},{key:`rotateZ`,value:function(e){return lu.makeRotationZ(e),this.applyMatrix4(lu),this}},{key:`translate`,value:function(e,t,n){return lu.makeTranslation(e,t,n),this.applyMatrix4(lu),this}},{key:`scale`,value:function(e,t,n){return lu.makeScale(e,t,n),this.applyMatrix4(lu),this}},{key:`lookAt`,value:function(e){return uu.lookAt(e),uu.updateMatrix(),this.applyMatrix4(uu.matrix),this}},{key:`center`,value:function(){return this.computeBoundingBox(),this.boundingBox.getCenter(du).negate(),this.translate(du.x,du.y,du.z),this}},{key:`setFromPoints`,value:function(e){var t=this.getAttribute(`position`);if(t===void 0){for(var n=[],r=0,i=e.length;r<i;r++){var a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute(`position`,new ru(n,3))}else{for(var o=Math.min(e.length,t.count),s=0;s<o;s++){var c=e[s];t.setXYZ(s,c.x,c.y,c.z||0)}e.length>t.count&&Q(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}},{key:`computeBoundingBox`,value:function(){this.boundingBox===null&&(this.boundingBox=new el);var e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)$(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(var n=0,r=t.length;n<r;n++){var i=t[n];fu.setFromBufferAttribute(i),this.morphTargetsRelative?(hu.addVectors(this.boundingBox.min,fu.min),gu.addVectors(this.boundingBox.max,fu.max),this.boundingBox.expandByPoint(hu),this.boundingBox.expandByPoint(gu)):(this.boundingBox.expandByPoint(fu.min),this.boundingBox.expandByPoint(fu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}},{key:`computeBoundingSphere`,value:function(){this.boundingSphere===null&&(this.boundingSphere=new su);var e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)$(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){var n=this.boundingSphere.center;if(fu.setFromBufferAttribute(e),t)for(var r=0,i=t.length;r<i;r++){var a=t[r];pu.setFromBufferAttribute(a),this.morphTargetsRelative?(hu.addVectors(fu.min,pu.min),gu.addVectors(fu.max,pu.max),fu.expandByPoint(hu),fu.expandByPoint(gu)):(fu.expandByPoint(pu.min),fu.expandByPoint(pu.max))}fu.getCenter(n);for(var o=0,s=0,c=e.count;s<c;s++)mu.fromBufferAttribute(e,s),o=Math.max(o,n.distanceToSquared(mu));if(t)for(var l=0,u=t.length;l<u;l++)for(var d=t[l],f=this.morphTargetsRelative,p=0,m=d.count;p<m;p++)mu.fromBufferAttribute(d,p),f&&(du.fromBufferAttribute(e,p),mu.add(du)),o=Math.max(o,n.distanceToSquared(mu));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&$(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}},{key:`computeTangents`,value:function(){var e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}var n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eu(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));for(var o=[],s=[],c=new Uint8Array(n.count),l=0;l<n.count;l++)o[l]=new J,s[l]=new J;var u=new J,d=new J,f=new J,p=new q,m=new q,h=new q,g=new J,_=new J;function v(e,t,r){c[e]=c[t]=c[r]=1,u.fromBufferAttribute(n,e),d.fromBufferAttribute(n,t),f.fromBufferAttribute(n,r),p.fromBufferAttribute(i,e),m.fromBufferAttribute(i,t),h.fromBufferAttribute(i,r),d.sub(u),f.sub(u),m.sub(p),h.sub(p);var a=1/(m.x*h.y-h.x*m.y);isFinite(a)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(a),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-h.x).multiplyScalar(a),o[e].add(g),o[t].add(g),o[r].add(g),s[e].add(_),s[t].add(_),s[r].add(_))}var y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(var b=0,x=y.length;b<x;++b)for(var S=y[b],C=S.start,w=S.count,T=C,E=Math.min(e.count,C+w);T<E;T+=3)v(e.getX(T+0),e.getX(T+1),e.getX(T+2));var D=new J,O=new J,k=new J,A=new J;function j(e){k.fromBufferAttribute(r,e),A.copy(k);var t=o[e];D.copy(t),D.sub(k.multiplyScalar(k.dot(t))).normalize(),D.lengthSq()===0&&(Math.abs(A.x)<.9?D.set(1,0,0):D.set(0,1,0),D.crossVectors(A,D).normalize()),O.crossVectors(A,t);var n=O.dot(s[e])<0?-1:1;a.setXYZW(e,D.x,D.y,D.z,n)}for(var M=0,N=n.count;M<N;++M)c[M]&&j(M);this._transformed=!0}},{key:`computeVertexNormals`,value:function(){var e=this.index,t=this.getAttribute(`position`);if(t!==void 0){var n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eu(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(var r=0,i=n.count;r<i;r++)n.setXYZ(r,0,0,0);var a=new J,o=new J,s=new J,c=new J,l=new J,u=new J,d=new J,f=new J;if(e)for(var p=0,m=e.count;p<m;p+=3){var h=e.getX(p+0),g=e.getX(p+1),_=e.getX(p+2);a.fromBufferAttribute(t,h),o.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),d.subVectors(s,o),f.subVectors(a,o),d.cross(f),c.fromBufferAttribute(n,h),l.fromBufferAttribute(n,g),u.fromBufferAttribute(n,_),c.add(d),l.add(d),u.add(d),n.setXYZ(h,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(_,u.x,u.y,u.z)}else for(var v=0,y=t.count;v<y;v+=3)a.fromBufferAttribute(t,v+0),o.fromBufferAttribute(t,v+1),s.fromBufferAttribute(t,v+2),d.subVectors(s,o),f.subVectors(a,o),d.cross(f),n.setXYZ(v+0,d.x,d.y,d.z),n.setXYZ(v+1,d.x,d.y,d.z),n.setXYZ(v+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}},{key:`normalizeNormals`,value:function(){for(var e=this.attributes.normal,t=0,n=e.count;t<n;t++)mu.fromBufferAttribute(e,t),mu.normalize(),e.setXYZ(t,mu.x,mu.y,mu.z)}},{key:`toNonIndexed`,value:function(){function e(e,t){for(var n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0,c=0,l=t.length;c<l;c++){o=e.isInterleavedBufferAttribute?t[c]*e.data.stride+e.offset:t[c]*r;for(var u=0;u<r;u++)a[s++]=n[o++]}return new eu(a,r,i)}if(this.index===null)return Q(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;var n=new t,r=this.index.array,i=this.attributes;for(var a in i){var o=e(i[a],r);n.setAttribute(a,o)}var s=this.morphAttributes;for(var c in s){for(var l=[],u=s[c],d=0,f=u.length;d<f;d++){var p=e(u[d],r);l.push(p)}n.morphAttributes[c]=l}n.morphTargetsRelative=this.morphTargetsRelative;for(var m=this.groups,h=0,g=m.length;h<g;h++){var _=m[h];n.addGroup(_.start,_.count,_.materialIndex)}return n}},{key:`toJSON`,value:function(){var e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){var t=this.parameters;for(var n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};var r=this.index;r!==null&&(e.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});var i=this.attributes;for(var a in i){var o=i[a];e.data.attributes[a]=o.toJSON(e.data)}var s={},c=!1;for(var l in this.morphAttributes){for(var u=this.morphAttributes[l],d=[],f=0,p=u.length;f<p;f++){var m=u[f];d.push(m.toJSON(e.data))}d.length>0&&(s[l]=d,c=!0)}c&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);var h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));var g=this.boundingSphere;return g!==null&&(e.data.boundingSphere=g.toJSON()),e}},{key:`clone`,value:function(){return new this.constructor().copy(this)}},{key:`copy`,value:function(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;var t={};this.name=e.name;var n=e.index;n!==null&&this.setIndex(n.clone());var r=e.attributes;for(var i in r){var a=r[i];this.setAttribute(i,a.clone(t))}var o=e.morphAttributes;for(var s in o){for(var c=[],l=o[s],u=0,d=l.length;u<d;u++)c.push(l[u].clone(t));this.morphAttributes[s]=c}this.morphTargetsRelative=e.morphTargetsRelative;for(var f=e.groups,p=0,m=f.length;p<m;p++){var h=f[p];this.addGroup(h.start,h.count,h.materialIndex)}var g=e.boundingBox;g!==null&&(this.boundingBox=g.clone());var _=e.boundingSphere;return _!==null&&(this.boundingSphere=_.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}},{key:`dispose`,value:function(){this.dispatchEvent({type:`dispose`})}}])}(fi),ed=function(){function e(t,n){c(this,e),this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t===void 0?0:t.length/n,this.usage=oi,this.updateRanges=[],this.version=0,this.uuid=a2()}return u(e,[{key:`onUploadCallback`,value:function(){}},{key:`needsUpdate`,set:function(e){e===!0&&this.version++}},{key:`setUsage`,value:function(e){return this.usage=e,this}},{key:`addUpdateRange`,value:function(e,t){this.updateRanges.push({start:e,count:t})}},{key:`clearUpdateRanges`,value:function(){this.updateRanges.length=0}},{key:`copy`,value:function(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}},{key:`copyAt`,value:function(e,t,n){e*=this.stride,n*=t.stride;for(var r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}},{key:`set`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return this.array.set(e,t),this}},{key:`clone`,value:function(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});var t=_2(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);var n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}},{key:`onUpload`,value:function(e){return this.onUploadCallback=e,this}},{key:`toJSON`,value:function(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});var t=_2(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));var n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}])}(),td=new J,nd=function(){function e(t,n,r){var i=arguments.length>3&&arguments[3]!==void 0&&arguments[3];c(this,e),this.isInterleavedBufferAttribute=!0,this.name=``,this.data=t,this.itemSize=n,this.offset=r,this.normalized=i,this._normalizationScale=t===void 0?void 0:l2(t.array)}return u(e,[{key:`count`,get:function(){return this.data.count}},{key:`array`,get:function(){return this.data.array}},{key:`needsUpdate`,set:function(e){this.data.needsUpdate=e}},{key:`applyMatrix4`,value:function(e){for(var t=0,n=this.data.count;t<n;t++)td.fromBufferAttribute(this,t),td.applyMatrix4(e),this.setXYZ(t,td.x,td.y,td.z);return this}},{key:`applyNormalMatrix`,value:function(e){for(var t=0,n=this.count;t<n;t++)td.fromBufferAttribute(this,t),td.applyNormalMatrix(e),this.setXYZ(t,td.x,td.y,td.z);return this}},{key:`transformDirection`,value:function(e){for(var t=0,n=this.count;t<n;t++)td.fromBufferAttribute(this,t),td.transformDirection(e),this.setXYZ(t,td.x,td.y,td.z);return this}},{key:`getComponent`,value:function(e,t){var n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}},{key:`setComponent`,value:function(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}},{key:`setX`,value:function(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}},{key:`setY`,value:function(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}},{key:`setZ`,value:function(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}},{key:`setW`,value:function(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}},{key:`getX`,value:function(e){var t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}},{key:`getY`,value:function(e){var t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}},{key:`getZ`,value:function(e){var t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}},{key:`getW`,value:function(e){var t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}},{key:`setXY`,value:function(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}},{key:`setXYZ`,value:function(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}},{key:`setXYZW`,value:function(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}},{key:`clone`,value:function(t){if(t===void 0){t2(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);for(var n=[],r=0;r<this.count;r++)for(var i=r*this.data.stride+this.offset,a=0;a<this.itemSize;a++)n.push(this.data.array[i+a]);return new eu(new this.array.constructor(n),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}},{key:`toJSON`,value:function(e){if(e===void 0){t2(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);for(var t=[],n=0;n<this.count;n++)for(var r=n*this.data.stride+this.offset,i=0;i<this.itemSize;i++)t.push(this.data.array[r+i]);return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},{key:`_denormalize`,value:function(e){var t=this._normalizationScale;return t===void 0?u2(e,this.data.array):Math.max(e/t,-1)}},{key:`_normalize`,value:function(e){var t=this._normalizationScale;return t===void 0?d2(e,this.data.array):Math.round(e*t)}}])}(),rd=new J,id=new J,ad=new Y,od=function(){function e(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:new J(1,0,0),n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;c(this,e),this.isPlane=!0,this.normal=t,this.constant=n}return u(e,[{key:`set`,value:function(e,t){return this.normal.copy(e),this.constant=t,this}},{key:`setComponents`,value:function(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}},{key:`setFromNormalAndCoplanarPoint`,value:function(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}},{key:`setFromCoplanarPoints`,value:function(e,t,n){var r=rd.subVectors(n,t).cross(id.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}},{key:`copy`,value:function(e){return this.normal.copy(e.normal),this.constant=e.constant,this}},{key:`normalize`,value:function(){var e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}},{key:`negate`,value:function(){return this.constant*=-1,this.normal.negate(),this}},{key:`distanceToPoint`,value:function(e){return this.normal.dot(e)+this.constant}},{key:`distanceToSphere`,value:function(e){return this.distanceToPoint(e.center)-e.radius}},{key:`projectPoint`,value:function(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}},{key:`intersectLine`,value:function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,r=e.delta(rd),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;var a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}},{key:`intersectsLine`,value:function(e){var t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}},{key:`intersectsBox`,value:function(e){return e.intersectsPlane(this)}},{key:`intersectsSphere`,value:function(e){return e.intersectsPlane(this)}},{key:`coplanarPoint`,value:function(e){return e.copy(this.normal).multiplyScalar(-this.constant)}},{key:`applyMatrix4`,value:function(e,t){var n=t||ad.getNormalMatrix(e),r=this.coplanarPoint(rd).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}},{key:`translate`,value:function(e){return this.constant-=e.dot(this.normal),this}},{key:`equals`,value:function(e){return e.normal.equals(this.normal)&&e.constant===this.constant}},{key:`clone`,value:function(){return new this.constructor().copy(this)}},{key:`toJSON`,value:function(){return{normal:this.normal.toArray(),constant:this.constant}}},{key:`fromJSON`,value:function(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}])}(),sd=0,cd=function(e){function t(){var e;return c(this,t),e=r(this,t),e.isMaterial=!0,Object.defineProperty(e,"id",{value:sd++}),e.uuid=a2(),e.name=``,e.type=`Material`,e.blending=1,e.side=0,e.vertexColors=!1,e.opacity=1,e.transparent=!1,e.alphaHash=!1,e.blendSrc=204,e.blendDst=205,e.blendEquation=100,e.blendSrcAlpha=null,e.blendDstAlpha=null,e.blendEquationAlpha=null,e.blendColor=new ec(0,0,0),e.blendAlpha=0,e.depthFunc=3,e.depthTest=!0,e.depthWrite=!0,e.stencilWriteMask=255,e.stencilFunc=519,e.stencilRef=0,e.stencilFuncMask=255,e.stencilFail=ai,e.stencilZFail=ai,e.stencilZPass=ai,e.stencilWrite=!1,e.clippingPlanes=null,e.clipIntersection=!1,e.clipShadows=!1,e.shadowSide=null,e.colorWrite=!0,e.precision=null,e.polygonOffset=!1,e.polygonOffsetFactor=0,e.polygonOffsetUnits=0,e.dithering=!1,e.alphaToCoverage=!1,e.premultipliedAlpha=!1,e.forceSinglePass=!1,e.allowOverride=!0,e.visible=!0,e.toneMapped=!0,e.userData={},e.version=0,e._alphaTest=0,e}return o(t,e),u(t,[{key:`alphaTest`,get:function(){return this._alphaTest},set:function(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}},{key:`onBeforeRender`,value:function(){}},{key:`onBeforeCompile`,value:function(){}},{key:`customProgramCacheKey`,value:function(){return this.onBeforeCompile.toString()}},{key:`setValues`,value:function(e){if(e!==void 0)for(var t in e){var n=e[t];if(n===void 0)Q(`Material: parameter '${t}' has value of undefined.`);else{var r=this[t];r===void 0?Q(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}}},{key:`toJSON`,value:function(e){var t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});var n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(function(e){return e.toJSON()})),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){var t=[];for(var n in e){var r=e[n];delete r.metadata,t.push(r)}return t}if(t){var i=r(e.textures),a=r(e.images);i.length>0&&(n.textures=i),a.length>0&&(n.images=a)}return n}},{key:`fromJSON`,value:function(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ec().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(function(e){return new od().fromJSON(e)})),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){var n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new q().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}},{key:`clone`,value:function(){return new this.constructor().copy(this)}},{key:`copy`,value:function(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;var t=e.clippingPlanes,n=null;if(t!==null){var r=t.length;n=Array(r);for(var i=0;i!==r;++i)n[i]=t[i].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}},{key:`dispose`,value:function(){this.dispatchEvent({type:`dispose`})}},{key:`needsUpdate`,set:function(e){e===!0&&this.version++}}])}(fi),ld=function(e){function n(e){var t;return c(this,n),t=r(this,n),t.isSpriteMaterial=!0,t.type=`SpriteMaterial`,t.color=new ec(0xffffff),t.map=null,t.alphaMap=null,t.rotation=0,t.sizeAttenuation=!0,t.transparent=!0,t.fog=!0,t.setValues(e),t}return o(n,e),u(n,[{key:`copy`,value:function(e){return t(n,`copy`,this,3)([e]),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}])}(cd),dd=new J,fd=new J,pd=new J,md=new q,hd=new q,gd=new _a,_d=new J,ef=new J,tf=new J,nf=new q,rf=new q,af=new q,of=function(e){function n(){var e,t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:new ld;if(c(this,n),e=r(this,n),e.isSprite=!0,e.type=`Sprite`,ud===void 0){ud=new _u;var i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),a=new ed(i,5);ud.setIndex([0,1,2,0,2,3]),ud.setAttribute(`position`,new nd(a,3,0,!1)),ud.setAttribute(`uv`,new nd(a,2,3,!1))}return e.geometry=ud,e.material=t,e.center=new q(.5,.5),e.count=1,e}return o(n,e),u(n,[{key:`intersectsFrustum`,value:function(e){return e.intersectsSprite(this)}},{key:`raycast`,value:function(e,t){e.camera===null&&$(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),fd.setFromMatrixScale(this.matrixWorld),gd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pd.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fd.multiplyScalar(-pd.z);var n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));var a=this.center;e4(_d.set(-.5,-.5,0),pd,a,fd,r,i),e4(ef.set(.5,-.5,0),pd,a,fd,r,i),e4(tf.set(.5,.5,0),pd,a,fd,r,i),nf.set(0,0),rf.set(1,0),af.set(1,1);var o=e.ray.intersectTriangle(_d,ef,tf,!1,dd);if(!(o===null&&(e4(ef.set(-.5,.5,0),pd,a,fd,r,i),rf.set(0,1),(o=e.ray.intersectTriangle(_d,tf,ef,!1,dd))===null))){var s=e.ray.origin.distanceTo(dd);s<e.near||s>e.far||t.push({distance:s,point:dd.clone(),uv:_c.getInterpolation(dd,_d,ef,tf,nf,rf,af,new q),face:null,object:this})}}},{key:`copy`,value:function(e,r){return t(n,`copy`,this,3)([e,r]),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}},{key:`toJSON`,value:function(e){var r=t(n,`toJSON`,this,3)([e]);return r.object.center=this.center.toArray(),r.object.count=this.count,r}}])}(ds),sf=new J,cf=new J,lf=new J,uf=new J,df=function(){function e(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:new J,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:new J(0,0,-1);c(this,e),this.origin=t,this.direction=n}return u(e,[{key:`set`,value:function(e,t){return this.origin.copy(e),this.direction.copy(t),this}},{key:`copy`,value:function(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}},{key:`at`,value:function(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}},{key:`lookAt`,value:function(e){return this.direction.copy(e).sub(this.origin).normalize(),this}},{key:`recast`,value:function(e){return this.origin.copy(this.at(e,sf)),this}},{key:`closestPointToPoint`,value:function(e,t){t.subVectors(e,this.origin);var n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}},{key:`distanceToPoint`,value:function(e){return Math.sqrt(this.distanceSqToPoint(e))}},{key:`distanceSqToPoint`,value:function(e){var t=sf.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sf.copy(this.origin).addScaledVector(this.direction,t),sf.distanceToSquared(e))}},{key:`distanceSqToSegment`,value:function(e,t,n,r){cf.copy(e).add(t).multiplyScalar(.5),lf.copy(t).sub(e).normalize(),uf.copy(this.origin).sub(cf);var i=e.distanceTo(t)*.5,a=-this.direction.dot(lf),o=uf.dot(this.direction),s=-uf.dot(lf),c=uf.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){var m=1/l;u*=m,d*=m,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cf).addScaledVector(lf,d),f}},{key:`intersectSphere`,value:function(e,t){if(e.radius<0)return null;sf.subVectors(e.center,this.origin);var n=sf.dot(this.direction),r=sf.dot(sf)-n*n,i=e.radius*e.radius;if(r>i)return null;var a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}},{key:`intersectsSphere`,value:function(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}},{key:`distanceToPlane`,value:function(e){var t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;var n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}},{key:`intersectPlane`,value:function(e,t){var n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}},{key:`intersectsPlane`,value:function(e){var t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}},{key:`intersectBox`,value:function(e,t){var n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}},{key:`intersectsBox`,value:function(e){return this.intersectBox(e,sf)!==null}},{key:`intersectTriangle`,value:function(e,t,n,r,i){var a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;var P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,z=O-P*A,B=k-F*A,V=j-P*N,H=M-F*N,U=V*B-H*z,W=L*H-R*V,ee=z*R-B*L;if(r){if(U<0||W<0||ee<0)return null}else if((U<0||W<0||ee<0)&&(U>0||W>0||ee>0))return null;var te=U+W+ee;if(te===0)return null;var ne=I*(U*D+W*A+ee*N);return(te>0?ne<0:ne>0)?null:this.at(ne/te,i)}},{key:`applyMatrix4`,value:function(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}},{key:`equals`,value:function(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}},{key:`clone`,value:function(){return new this.constructor().copy(this)}}])}(),ff=function(e){function n(e){var t;return c(this,n),t=r(this,n),t.isMeshBasicMaterial=!0,t.type=`MeshBasicMaterial`,t.color=new ec(0xffffff),t.map=null,t.lightMap=null,t.lightMapIntensity=1,t.aoMap=null,t.aoMapIntensity=1,t.specularMap=null,t.alphaMap=null,t.envMap=null,t.envMapRotation=new lo,t.combine=0,t.reflectivity=1,t.refractionRatio=.98,t.wireframe=!1,t.wireframeLinewidth=1,t.wireframeLinecap=`round`,t.wireframeLinejoin=`round`,t.fog=!0,t.setValues(e),t}return o(n,e),u(n,[{key:`copy`,value:function(e){return t(n,`copy`,this,3)([e]),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}])}(cd),pf=new _a,mf=new df,hf=new su,gf=new J,_f=new J,ep=new J,tp=new J,np=new J,rp=new J,ip=new J,ap=new q,op=new q,sp=new q,cp=new fa,lp=new fa,up=new J,dp=new J,fp=function(e){function n(){var e,t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:new _u,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:new ff;return c(this,n),e=r(this,n),e.isMesh=!0,e.type=`Mesh`,e.geometry=t,e.material=i,e.morphTargetDictionary=void 0,e.morphTargetInfluences=void 0,e.count=1,e.updateMorphTargets(),e}return o(n,e),u(n,[{key:`copy`,value:function(e,r){return t(n,`copy`,this,3)([e,r]),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}},{key:`updateMorphTargets`,value:function(){var e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){var n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(var r=0,i=n.length;r<i;r++){var a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},{key:`getVertexPosition`,value:function(e,t){return this.getVertexAttribute(`position`,e,t)}},{key:`getVertexAttribute`,value:function(e,t,n){var r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);var s=this.morphTargetInfluences;if(a&&s){lp.setScalar(0);for(var c=0,l=a.length;c<l;c++){var u=s[c];u!==0&&(cp.fromBufferAttribute(a[c],t),o?lp.addScaledVector(cp,u):lp.addScaledVector(cp.sub(n),u))}n.add(lp)}return n}},{key:`intersectsFrustum`,value:function(e){return e.intersectsObject(this)}},{key:`raycast`,value:function(e,t){var n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hf.copy(n.boundingSphere),hf.applyMatrix4(i),mf.copy(e.ray).recast(e.near),hf.containsPoint(mf.origin)===!1&&(mf.intersectSphere(hf,gf)===null||mf.origin.distanceToSquared(gf)>Math.pow(e.far-e.near,2))||(pf.copy(i).invert(),mf.copy(e.ray).applyMatrix4(pf),(n.boundingBox===null||mf.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,mf)))}},{key:`_computeIntersections`,value:function(e,t,n){var r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(var p=0,m=d.length;p<m;p++)for(var h=d[p],g=a[h.materialIndex],_=Math.max(h.start,f.start),v=Math.min(o.count,Math.min(h.start+h.count,f.start+f.count)),y=_,b=v;y<b;y+=3){var x=o.getX(y),S=o.getX(y+1),C=o.getX(y+2);(r=t4(this,g,e,n,c,l,u,x,S,C))&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=h.materialIndex,t.push(r))}else for(var w=Math.max(0,f.start),T=Math.min(o.count,f.start+f.count),E=w,D=T;E<D;E+=3){var O=o.getX(E),k=o.getX(E+1),A=o.getX(E+2);(r=t4(this,a,e,n,c,l,u,O,k,A))&&(r.faceIndex=Math.floor(E/3),t.push(r))}}else if(s!==void 0){if(Array.isArray(a))for(var j=0,M=d.length;j<M;j++)for(var N=d[j],P=a[N.materialIndex],F=Math.max(N.start,f.start),I=Math.min(s.count,Math.min(N.start+N.count,f.start+f.count)),L=F,R=I;L<R;L+=3){var z=L,B=L+1,V=L+2;(r=t4(this,P,e,n,c,l,u,z,B,V))&&(r.faceIndex=Math.floor(L/3),r.face.materialIndex=N.materialIndex,t.push(r))}else for(var H=Math.max(0,f.start),U=Math.min(s.count,f.start+f.count),W=H,ee=U;W<ee;W+=3){var te=W,ne=W+1,re=W+2;(r=t4(this,a,e,n,c,l,u,te,ne,re))&&(r.faceIndex=Math.floor(W/3),t.push(r))}}}}])}(ds),pp=function(e){function t(){var e,n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,o=arguments.length>3?arguments[3]:void 0,s=arguments.length>4?arguments[4]:void 0,l=arguments.length>5?arguments[5]:void 0,u=arguments.length>6?arguments[6]:void 0,d=arguments.length>7?arguments[7]:void 0,f=arguments.length>8&&arguments[8]!==void 0?arguments[8]:te,p=arguments.length>9&&arguments[9]!==void 0?arguments[9]:te,m=arguments.length>10?arguments[10]:void 0,h=arguments.length>11?arguments[11]:void 0;return c(this,t),e=r(this,t,[null,l,u,d,f,p,o,s,m,h]),e.isDataTexture=!0,e.image={data:n,width:i,height:a},e.generateMipmaps=!1,e.flipY=!1,e.unpackAlignment=1,e}return o(t,e),u(t)}(da),mp=new su,hp=new q(.5,.5),gp=new J,_p=function(){function e(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:new od,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:new od,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:new od,i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:new od,a=arguments.length>4&&arguments[4]!==void 0?arguments[4]:new od,o=arguments.length>5&&arguments[5]!==void 0?arguments[5]:new od;c(this,e),this.planes=[t,n,r,i,a,o]}return u(e,[{key:`set`,value:function(e,t,n,r,i,a){var o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}},{key:`copy`,value:function(e){for(var t=this.planes,n=0;n<6;n++)t[n].copy(e.planes[n]);return this}},{key:`setFromProjectionMatrix`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:si,n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}},{key:`intersectsObject`,value:function(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mp.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{var t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mp.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mp)}},{key:`intersectsSprite`,value:function(e){mp.center.set(0,0,0);var t=hp.distanceTo(e.center);return mp.radius=.7071067811865476+t,mp.applyMatrix4(e.matrixWorld),this.intersectsSphere(mp)}},{key:`intersectsSphere`,value:function(e){for(var t=this.planes,n=e.center,r=-e.radius,i=0;i<6;i++)if(t[i].distanceToPoint(n)<r)return!1;return!0}},{key:`intersectsBox`,value:function(e){for(var t=this.planes,n=0;n<6;n++){var r=t[n];if(gp.x=r.normal.x>0?e.max.x:e.min.x,gp.y=r.normal.y>0?e.max.y:e.min.y,gp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gp)<0)return!1}return!0}},{key:`containsPoint`,value:function(e){for(var t=this.planes,n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}},{key:`clone`,value:function(){return new this.constructor().copy(this)}}])}(),em=new _a,tm=function(){function e(){c(this,e),this.coordinateSystem=si,this._frustums=[],this._count=0}return u(e,[{key:`setFromArrayCamera`,value:function(e){for(var t=e.cameras,n=this._frustums,r=0;r<t.length;r++){var i=t[r];em.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),n[r]===void 0&&(n[r]=new _p),n[r].setFromProjectionMatrix(em,i.coordinateSystem,i.reversedDepth)}return this._count=t.length,this}},{key:`getFrustum`,value:function(e){return this._frustums[e]}},{key:`intersectsObject`,value:function(e){for(var t=this._frustums,n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}},{key:`intersectsSprite`,value:function(e){for(var t=this._frustums,n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}},{key:`intersectsSphere`,value:function(e){for(var t=this._frustums,n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}},{key:`intersectsBox`,value:function(e){for(var t=this._frustums,n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}},{key:`containsPoint`,value:function(e){for(var t=this._frustums,n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}},{key:`copy`,value:function(e){this.coordinateSystem=e.coordinateSystem;for(var t=this._frustums,n=e._frustums,r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _p),t[r].copy(n[r]);return this._count=e._count,this}},{key:`clone`,value:function(){return new e().copy(this)}}])}(),nm=function(e){function t(){var e,n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:301,a=arguments.length>2?arguments[2]:void 0,o=arguments.length>3?arguments[3]:void 0,s=arguments.length>4?arguments[4]:void 0,l=arguments.length>5?arguments[5]:void 0,u=arguments.length>6?arguments[6]:void 0,d=arguments.length>7?arguments[7]:void 0,f=arguments.length>8?arguments[8]:void 0,p=arguments.length>9?arguments[9]:void 0;return c(this,t),e=r(this,t,[n,i,a,o,s,l,u,d,f,p]),e.isCubeTexture=!0,e.flipY=!1,e}return o(t,e),u(t,[{key:`images`,get:function(){return this.image},set:function(e){this.image=e}}])}(da),rm=function(e){function t(e,n,i,a,o,s,l,u,d){var f;return c(this,t),f=r(this,t,[e,n,i,a,o,s,l,u,d]),f.isCanvasTexture=!0,f.needsUpdate=!0,f}return o(t,e),u(t)}(da),im=function(e){function n(e,t){var i,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:fe,o=arguments.length>3?arguments[3]:void 0,s=arguments.length>4?arguments[4]:void 0,l=arguments.length>5?arguments[5]:void 0,u=arguments.length>6&&arguments[6]!==void 0?arguments[6]:te,d=arguments.length>7&&arguments[7]!==void 0?arguments[7]:te,f=arguments.length>8?arguments[8]:void 0,p=arguments.length>9&&arguments[9]!==void 0?arguments[9]:at,m=arguments.length>10&&arguments[10]!==void 0?arguments[10]:1;if(c(this,n),p!==1026&&p!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);return i=r(this,n,[{width:e,height:t,depth:m},o,s,l,u,d,p,a,f]),i.isDepthTexture=!0,i.flipY=!1,i.generateMipmaps=!1,i.compareFunction=null,i}return o(n,e),u(n,[{key:`copy`,value:function(e){return t(n,`copy`,this,3)([e]),this.source=new ca(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}},{key:`toJSON`,value:function(e){var r=t(n,`toJSON`,this,3)([e]);return r.compareFunction=this.compareFunction,r}}])}(da),am=function(e){function t(e){var n,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:fe,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:301,o=arguments.length>3?arguments[3]:void 0,s=arguments.length>4?arguments[4]:void 0,l=arguments.length>5&&arguments[5]!==void 0?arguments[5]:te,u=arguments.length>6&&arguments[6]!==void 0?arguments[6]:te,d=arguments.length>7?arguments[7]:void 0,f=arguments.length>8&&arguments[8]!==void 0?arguments[8]:at;c(this,t);var p={width:e,height:e,depth:1},m=[p,p,p,p,p,p];return n=r(this,t,[e,e,i,a,o,s,l,u,d,f]),n.image=m,n.isCubeDepthTexture=!0,n.isCubeTexture=!0,n}return o(t,e),u(t,[{key:`images`,get:function(){return this.image},set:function(e){this.image=e}}])}(im),om=function(e){function n(){var e,t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;return c(this,n),e=r(this,n),e.sourceTexture=t,e.isExternalTexture=!0,e}return o(n,e),u(n,[{key:`copy`,value:function(e){return t(n,`copy`,this,3)([e]),this.sourceTexture=e.sourceTexture,this}}])}(da),sm=function(e){function n(){var e,t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:1,s=arguments.length>4&&arguments[4]!==void 0?arguments[4]:1,l=arguments.length>5&&arguments[5]!==void 0?arguments[5]:1;c(this,n),e=r(this,n),e.type=`BoxGeometry`,e.parameters={width:t,height:i,depth:a,widthSegments:o,heightSegments:s,depthSegments:l};var u=e;o=Math.floor(o),s=Math.floor(s),l=Math.floor(l);var d=[],f=[],p=[],m=[],h=0,g=0;_(`z`,`y`,`x`,-1,-1,a,i,t,l,s,0),_(`z`,`y`,`x`,1,-1,a,i,-t,l,s,1),_(`x`,`z`,`y`,1,1,t,a,i,o,l,2),_(`x`,`z`,`y`,1,-1,t,a,-i,o,l,3),_(`x`,`y`,`z`,1,-1,t,i,a,o,s,4),_(`x`,`y`,`z`,-1,-1,t,i,-a,o,s,5),e.setIndex(d),e.setAttribute(`position`,new ru(f,3)),e.setAttribute(`normal`,new ru(p,3)),e.setAttribute(`uv`,new ru(m,2));function _(e,t,n,r,i,a,o,s,c,l,_){for(var v=a/c,y=o/l,b=a/2,x=o/2,S=s/2,C=c+1,w=l+1,T=0,E=0,D=new J,O=0;O<w;O++)for(var k=O*y-x,A=0;A<C;A++)D[e]=(A*v-b)*r,D[t]=k*i,D[n]=S,f.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=s>0?1:-1,p.push(D.x,D.y,D.z),m.push(A/c),m.push(1-O/l),T+=1;for(var j=0;j<l;j++)for(var M=0;M<c;M++){var N=h+M+C*j,P=h+M+C*(j+1),F=h+(M+1)+C*(j+1),I=h+(M+1)+C*j;d.push(N,P,I),d.push(P,F,I),E+=6}u.addGroup(g,E,_),g+=E,h+=T}return e}return o(n,e),u(n,[{key:`copy`,value:function(e){return t(n,`copy`,this,3)([e]),this.parameters=Object.assign({},e.parameters),this}}],[{key:`fromJSON`,value:function(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}])}(_u),cm=function(e){function n(){var e,t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:32,s=arguments.length>4&&arguments[4]!==void 0?arguments[4]:1,l=arguments.length>5&&arguments[5]!==void 0&&arguments[5],u=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,d=arguments.length>7&&arguments[7]!==void 0?arguments[7]:Math.PI*2;c(this,n),e=r(this,n),e.type=`CylinderGeometry`,e.parameters={radiusTop:t,radiusBottom:i,height:a,radialSegments:o,heightSegments:s,openEnded:l,thetaStart:u,thetaLength:d};var f=e;o=Math.floor(o),s=Math.floor(s);var p=[],m=[],h=[],g=[],_=0,v=[],y=a/2,b=0;(function(){for(var e=new J,n=new J,r=0,c=(i-t)/a,l=0;l<=s;l++){for(var x=[],S=l/s,C=S*(i-t)+t,w=0;w<=o;w++){var T=w/o,E=T*d+u,D=Math.sin(E),O=Math.cos(E);n.x=C*D,n.y=-S*a+y,n.z=C*O,m.push(n.x,n.y,n.z),e.set(D,c,O).normalize(),h.push(e.x,e.y,e.z),g.push(T,1-S),x.push(_++)}v.push(x)}for(var k=0;k<o;k++)for(var A=0;A<s;A++){var j=v[A][k],M=v[A+1][k],N=v[A+1][k+1],P=v[A][k+1];(t>0||A!==0)&&(p.push(j,M,P),r+=3),(i>0||A!==s-1)&&(p.push(M,N,P),r+=3)}f.addGroup(b,r,0),b+=r})(),l===!1&&(t>0&&x(!0),i>0&&x(!1)),e.setIndex(p),e.setAttribute(`position`,new ru(m,3)),e.setAttribute(`normal`,new ru(h,3)),e.setAttribute(`uv`,new ru(g,2));function x(e){for(var n=_,r=new q,a=new J,s=0,c=e===!0?t:i,l=e===!0?1:-1,v=1;v<=o;v++)m.push(0,y*l,0),h.push(0,l,0),g.push(.5,.5),_++;for(var x=_,S=0;S<=o;S++){var C=S/o*d+u,w=Math.cos(C),T=Math.sin(C);a.x=c*T,a.y=y*l,a.z=c*w,m.push(a.x,a.y,a.z),h.push(0,l,0),r.x=w*.5+.5,r.y=T*.5*l+.5,g.push(r.x,r.y),_++}for(var E=0;E<o;E++){var D=n+E,O=x+E;e===!0?p.push(O,O+1,D):p.push(O+1,O,D),s+=3}f.addGroup(b,s,e===!0?1:2),b+=s}return e}return o(n,e),u(n,[{key:`copy`,value:function(e){return t(n,`copy`,this,3)([e]),this.parameters=Object.assign({},e.parameters),this}}],[{key:`fromJSON`,value:function(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}])}(_u),lm=function(e){function t(){var e,n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:32,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:1,s=arguments.length>4&&arguments[4]!==void 0&&arguments[4],l=arguments.length>5&&arguments[5]!==void 0?arguments[5]:0,u=arguments.length>6&&arguments[6]!==void 0?arguments[6]:Math.PI*2;return c(this,t),e=r(this,t,[0,n,i,a,o,s,l,u]),e.type=`ConeGeometry`,e.parameters={radius:n,height:i,radialSegments:a,heightSegments:o,openEnded:s,thetaStart:l,thetaLength:u},e}return o(t,e),u(t,null,[{key:`fromJSON`,value:function(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}])}(cm),um=function(e){function n(){var e,t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:1;c(this,n),e=r(this,n),e.type=`PlaneGeometry`,e.parameters={width:t,height:i,widthSegments:a,heightSegments:o};for(var s=t/2,l=i/2,u=Math.floor(a),d=Math.floor(o),f=u+1,p=d+1,m=t/u,h=i/d,g=[],_=[],v=[],y=[],b=0;b<p;b++)for(var x=b*h-l,S=0;S<f;S++){var C=S*m-s;_.push(C,-x,0),v.push(0,0,1),y.push(S/u),y.push(1-b/d)}for(var w=0;w<d;w++)for(var T=0;T<u;T++){var E=T+f*w,D=T+f*(w+1),O=T+1+f*(w+1),k=T+1+f*w;g.push(E,D,k),g.push(D,O,k)}return e.setIndex(g),e.setAttribute(`position`,new ru(_,3)),e.setAttribute(`normal`,new ru(v,3)),e.setAttribute(`uv`,new ru(y,2)),e}return o(n,e),u(n,[{key:`copy`,value:function(e){return t(n,`copy`,this,3)([e]),this.parameters=Object.assign({},e.parameters),this}}],[{key:`fromJSON`,value:function(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}}])}(_u),dm=function(e){function n(){var e,t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:32,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:16,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:0,s=arguments.length>4&&arguments[4]!==void 0?arguments[4]:Math.PI*2,l=arguments.length>5&&arguments[5]!==void 0?arguments[5]:0,u=arguments.length>6&&arguments[6]!==void 0?arguments[6]:Math.PI;c(this,n),e=r(this,n),e.type=`SphereGeometry`,e.parameters={radius:t,widthSegments:i,heightSegments:a,phiStart:o,phiLength:s,thetaStart:l,thetaLength:u},i=Math.max(3,Math.floor(i)),a=Math.max(2,Math.floor(a));for(var d=Math.min(l+u,Math.PI),f=0,p=[],m=new J,h=new J,g=[],_=[],v=[],y=[],b=0;b<=a;b++){var x=[],S=b/a,C=l+S*u,w=t*Math.cos(C),T=Math.sqrt(t*t-w*w),E=0;b===0&&l===0?E=.5/i:b===a&&d===Math.PI&&(E=-.5/i);for(var D=0;D<=i;D++){var O=D/i,k=o+O*s;m.x=-T*Math.cos(k),m.y=w,m.z=T*Math.sin(k),_.push(m.x,m.y,m.z),h.copy(m).normalize(),v.push(h.x,h.y,h.z),y.push(O+E,1-S),x.push(f++)}p.push(x)}for(var A=0;A<a;A++)for(var j=0;j<i;j++){var M=p[A][j+1],N=p[A][j],P=p[A+1][j],F=p[A+1][j+1];(A!==0||l>0)&&g.push(M,N,F),(A!==a-1||d<Math.PI)&&g.push(N,P,F)}return e.setIndex(g),e.setAttribute(`position`,new ru(_,3)),e.setAttribute(`normal`,new ru(v,3)),e.setAttribute(`uv`,new ru(y,2)),e}return o(n,e),u(n,[{key:`copy`,value:function(e){return t(n,`copy`,this,3)([e]),this.parameters=Object.assign({},e.parameters),this}}],[{key:`fromJSON`,value:function(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}])}(_u),fm={clone:n4,merge:r4},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hm=function(e){function n(e){var t;return c(this,n),t=r(this,n),t.isShaderMaterial=!0,t.type=`ShaderMaterial`,t.defines={},t.uniforms={},t.uniformsGroups=[],t.vertexShader=pm,t.fragmentShader=mm,t.linewidth=1,t.wireframe=!1,t.wireframeLinewidth=1,t.fog=!1,t.lights=!1,t.clipping=!1,t.forceSinglePass=!0,t.extensions={clipCullDistance:!1,multiDraw:!1},t.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},t.index0AttributeName=void 0,t.uniformsNeedUpdate=!1,t.glslVersion=null,e!==void 0&&t.setValues(e),t}return o(n,e),u(n,[{key:`copy`,value:function(e){return t(n,`copy`,this,3)([e]),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=n4(e.uniforms),this.uniformsGroups=function(e){for(var t=[],n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}},{key:`toJSON`,value:function(e){var r=t(n,`toJSON`,this,3)([e]);for(var i in r.glslVersion=this.glslVersion,r.uniforms={},this.uniforms){var a=this.uniforms[i].value;a&&a.isTexture?r.uniforms[i]={type:`t`,value:a.toJSON(e).uuid}:a&&a.isColor?r.uniforms[i]={type:`c`,value:a.getHex()}:a&&a.isVector2?r.uniforms[i]={type:`v2`,value:a.toArray()}:a&&a.isVector3?r.uniforms[i]={type:`v3`,value:a.toArray()}:a&&a.isVector4?r.uniforms[i]={type:`v4`,value:a.toArray()}:a&&a.isMatrix3?r.uniforms[i]={type:`m3`,value:a.toArray()}:a&&a.isMatrix4?r.uniforms[i]={type:`m4`,value:a.toArray()}:r.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(r.defines=this.defines),r.vertexShader=this.vertexShader,r.fragmentShader=this.fragmentShader,r.lights=this.lights,r.clipping=this.clipping;var o={};for(var s in this.extensions)this.extensions[s]===!0&&(o[s]=!0);return Object.keys(o).length>0&&(r.extensions=o),r}},{key:`fromJSON`,value:function(e,r){if(t(n,`fromJSON`,this,3)([e,r]),e.uniforms!==void 0)for(var i in e.uniforms){var a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case`t`:this.uniforms[i].value=r[a.value]||null;break;case`c`:this.uniforms[i].value=new ec().setHex(a.value);break;case`v2`:this.uniforms[i].value=new q().fromArray(a.value);break;case`v3`:this.uniforms[i].value=new J().fromArray(a.value);break;case`v4`:this.uniforms[i].value=new fa().fromArray(a.value);break;case`m3`:this.uniforms[i].value=new Y().fromArray(a.value);break;case`m4`:this.uniforms[i].value=new _a().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(var o in e.extensions)this.extensions[o]=e.extensions[o];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}])}(cd),gm=function(e){function t(e){var n;return c(this,t),n=r(this,t,[e]),n.isRawShaderMaterial=!0,n.type=`RawShaderMaterial`,n}return o(t,e),u(t)}(hm),_m=function(e){function n(e){var t;return c(this,n),t=r(this,n),t.isMeshLambertMaterial=!0,t.type=`MeshLambertMaterial`,t.color=new ec(0xffffff),t.map=null,t.lightMap=null,t.lightMapIntensity=1,t.aoMap=null,t.aoMapIntensity=1,t.emissive=new ec(0),t.emissiveIntensity=1,t.emissiveMap=null,t.bumpMap=null,t.bumpScale=1,t.normalMap=null,t.normalMapType=0,t.normalScale=new q(1,1),t.displacementMap=null,t.displacementScale=1,t.displacementBias=0,t.specularMap=null,t.alphaMap=null,t.envMap=null,t.envMapRotation=new lo,t.combine=0,t.reflectivity=1,t.envMapIntensity=1,t.refractionRatio=.98,t.wireframe=!1,t.wireframeLinewidth=1,t.wireframeLinecap=`round`,t.wireframeLinejoin=`round`,t.flatShading=!1,t.fog=!0,t.setValues(e),t}return o(n,e),u(n,[{key:`copy`,value:function(e){return t(n,`copy`,this,3)([e]),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}])}(cd),eh=function(e){function n(e){var t;return c(this,n),t=r(this,n),t.isMeshDepthMaterial=!0,t.type=`MeshDepthMaterial`,t.depthPacking=ei,t.map=null,t.alphaMap=null,t.displacementMap=null,t.displacementScale=1,t.displacementBias=0,t.wireframe=!1,t.wireframeLinewidth=1,t.setValues(e),t}return o(n,e),u(n,[{key:`copy`,value:function(e){return t(n,`copy`,this,3)([e]),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}])}(cd),th=function(e){function n(e){var t;return c(this,n),t=r(this,n),t.isMeshDistanceMaterial=!0,t.type=`MeshDistanceMaterial`,t.map=null,t.alphaMap=null,t.displacementMap=null,t.displacementScale=1,t.displacementBias=0,t.setValues(e),t}return o(n,e),u(n,[{key:`copy`,value:function(e){return t(n,`copy`,this,3)([e]),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}])}(cd),nh=function(){function e(t,n,r,i){c(this,e),this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i===void 0?new n.constructor(r):i,this.sampleValues=n,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}return u(e,[{key:`evaluate`,value:function(e){var t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{var a;n:{r:if(!(e<r)){for(var o=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){var s=t[1];e<s&&(n=2,i=s);for(var c=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){var l=n+a>>>1;e<t[l]?a=l:n=l+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}},{key:`getSettings_`,value:function(){return this.settings||this.DefaultSettings_}},{key:`copySampleValue_`,value:function(e){for(var t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r,a=0;a!==r;++a)t[a]=n[i+a];return t}},{key:`interpolate_`,value:function(){throw Error(`THREE.Interpolant: Call to abstract method.`)}},{key:`intervalChanged_`,value:function(){}}])}(),rh=function(e){function t(e,n,i,a){var o;return c(this,t),o=r(this,t,[e,n,i,a]),o._weightPrev=-0,o._offsetPrev=-0,o._weightNext=-0,o._offsetNext=-0,o.DefaultSettings_={endingStart:hr,endingEnd:hr},o}return o(t,e),u(t,[{key:`intervalChanged_`,value:function(e,t,n){var r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gr:i=e,o=2*t-n;break;case _r:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gr:a=e,s=2*n-t;break;case _r:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}var c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}},{key:`interpolate_`,value:function(e,t,n,r){for(var i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m,b=0;b!==o;++b)i[b]=g*a[l+b]+_*a[c+b]+v*a[s+b]+y*a[u+b];return i}}])}(nh),ih=function(e){function t(e,n,i,a){return c(this,t),r(this,t,[e,n,i,a])}return o(t,e),u(t,[{key:`interpolate_`,value:function(e,t,n,r){for(var i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l,d=0;d!==o;++d)i[d]=a[c+d]*u+a[s+d]*l;return i}}])}(nh),ah=function(e){function t(e,n,i,a){return c(this,t),r(this,t,[e,n,i,a])}return o(t,e),u(t,[{key:`interpolate_`,value:function(e){return this.copySampleValue_(e-1)}}])}(nh),oh=function(e){function t(){return c(this,t),r(this,t,arguments)}return o(t,e),u(t,[{key:`interpolate_`,value:function(e,t,n,r){var i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){for(var d=(n-t)/(r-t),f=1-d,p=0;p!==o;++p)i[p]=a[c+p]*f+a[s+p]*d;return i}for(var m=o*2,h=e-1,g=0;g!==o;++g){var _=a[c+g],v=a[s+g],y=h*m+g*2,b=u[y],x=u[y+1],S=e*m+g*2,C=l[S],w=l[S+1],T=u4(n,t,b,C,r);i[g]=c4(T,_,x,w,v)}return i}}])}(nh),sh=function(){function e(t,n,r,i){if(c(this,e),t===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(n===void 0||n.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+t);this.name=t,this.times=o4(n,this.TimeBufferType),this.values=o4(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}return u(e,[{key:`InterpolantFactoryMethodDiscrete`,value:function(e){return new ah(this.times,this.values,this.getValueSize(),e)}},{key:`InterpolantFactoryMethodLinear`,value:function(e){return new ih(this.times,this.values,this.getValueSize(),e)}},{key:`InterpolantFactoryMethodSmooth`,value:function(e){return new rh(this.times,this.values,this.getValueSize(),e)}},{key:`InterpolantFactoryMethodBezier`,value:function(e){var t=new oh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}},{key:`setInterpolation`,value:function(e){var t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case fr:t=this.InterpolantFactoryMethodLinear;break;case pr:t=this.InterpolantFactoryMethodSmooth;break;case mr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){var n=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n)}return Q(`KeyframeTrack:`,n),this}return this.createInterpolant=t,this}},{key:`getInterpolation`,value:function(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return pr;case this.InterpolantFactoryMethodBezier:return mr}}},{key:`getValueSize`,value:function(){return this.values.length/this.times.length}},{key:`shift`,value:function(e){if(e!==0){for(var t=this.times,n=0,r=t.length;n!==r;++n)t[n]+=e;s4(this.settings)&&(d4(this.settings.inTangents,e),d4(this.settings.outTangents,e))}return this}},{key:`scale`,value:function(e){if(e!==1){for(var t=this.times,n=0,r=t.length;n!==r;++n)t[n]*=e;s4(this.settings)&&(f4(this.settings.inTangents,e),f4(this.settings.outTangents,e))}return this}},{key:`trim`,value:function(e,t){for(var n=this.times,r=n.length,i=0,a=r-1;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);var o=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*o,a*o)}return this}},{key:`validate`,value:function(){var e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($(`KeyframeTrack: Invalid value size in track.`,this),e=!1);var n=this.times,r=this.values,i=n.length;i===0&&($(`KeyframeTrack: Track is empty.`,this),e=!1);for(var a=null,o=0;o!==i;o++){var s=n[o];if(typeof s==`number`&&isNaN(s)){$(`KeyframeTrack: Time is not a valid number.`,this,o,s),e=!1;break}if(a!==null&&a>s){$(`KeyframeTrack: Out of order keys.`,this,o,s,a),e=!1;break}a=s}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(var c=0,l=r.length;c!==l;++c){var u=r[c];if(isNaN(u)){$(`KeyframeTrack: Value is not a valid number.`,this,c,u),e=!1;break}}return e}},{key:`optimize`,value:function(){for(var e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pr,i=e.length-1,a=1,o=1;o<i;++o){var s=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0])){if(r)s=!0;else for(var l=o*n,u=l-n,d=l+n,f=0;f!==n;++f){var p=t[l+f];if(p!==t[u+f]||p!==t[d+f]){s=!0;break}}}if(s){if(o!==a){e[a]=e[o];for(var m=o*n,h=a*n,g=0;g!==n;++g)t[h+g]=t[m+g]}++a}}if(i>0){e[a]=e[i];for(var _=i*n,v=a*n,y=0;y!==n;++y)t[v+y]=t[_+y];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}},{key:`clone`,value:function(){var e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,s4(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}}],[{key:`toJSON`,value:function(e){var t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:o4(e.times,Array),values:o4(e.values,Array)};var r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),s4(e.settings)&&(n.settings={inTangents:o4(e.settings.inTangents,Array),outTangents:o4(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}}])}(),sh.prototype.ValueTypeName=``,sh.prototype.TimeBufferType=Float32Array,sh.prototype.ValueBufferType=Float32Array,sh.prototype.DefaultInterpolation=fr,ch=function(e){function t(e,n,i){return c(this,t),r(this,t,[e,n,i])}return o(t,e),u(t)}(sh),ch.prototype.ValueTypeName=`bool`,ch.prototype.ValueBufferType=Array,ch.prototype.DefaultInterpolation=dr,ch.prototype.InterpolantFactoryMethodLinear=void 0,ch.prototype.InterpolantFactoryMethodSmooth=void 0,lh=function(e){function t(e,n,i,a){return c(this,t),r(this,t,[e,n,i,a])}return o(t,e),u(t)}(sh),lh.prototype.ValueTypeName=`color`,uh=function(e){function t(e,n,i,a){return c(this,t),r(this,t,[e,n,i,a])}return o(t,e),u(t)}(sh),uh.prototype.ValueTypeName=`number`,dh=function(e){function t(e,n,i,a){return c(this,t),r(this,t,[e,n,i,a])}return o(t,e),u(t,[{key:`interpolate_`,value:function(e,t,n,r){for(var i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o,l=c+o;c!==l;c+=4)gi.slerpFlat(i,0,a,c-o,a,c,s);return i}}])}(nh),fh=function(e){function t(e,n,i,a){return c(this,t),r(this,t,[e,n,i,a])}return o(t,e),u(t,[{key:`InterpolantFactoryMethodLinear`,value:function(e){return new dh(this.times,this.values,this.getValueSize(),e)}}])}(sh),fh.prototype.ValueTypeName=`quaternion`,fh.prototype.InterpolantFactoryMethodSmooth=void 0,ph=function(e){function t(e,n,i){return c(this,t),r(this,t,[e,n,i])}return o(t,e),u(t)}(sh),ph.prototype.ValueTypeName=`string`,ph.prototype.ValueBufferType=Array,ph.prototype.DefaultInterpolation=dr,ph.prototype.InterpolantFactoryMethodLinear=void 0,ph.prototype.InterpolantFactoryMethodSmooth=void 0,mh=function(e){function t(e,n,i,a){return c(this,t),r(this,t,[e,n,i,a])}return o(t,e),u(t)}(sh),mh.prototype.ValueTypeName=`vector`,hh=function(){function e(t,n,r){c(this,e);var i=this,a=!1,o=0,s=0,l=void 0,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=r,this._abortController=null,this.itemStart=function(e){s++,a===!1&&i.onStart!==void 0&&i.onStart(e,o,s),a=!0},this.itemEnd=function(e){o++,i.onProgress!==void 0&&i.onProgress(e,o,s),o===s&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(e){i.onError!==void 0&&i.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),l?l(e):e},this.setURLModifier=function(e){return l=e,this},this.addHandler=function(e,t){return u.push(e,t),this},this.removeHandler=function(e){var t=u.indexOf(e);return t!==-1&&u.splice(t,2),this},this.getHandler=function(e){for(var t=0,n=u.length;t<n;t+=2){var r=u[t],i=u[t+1];if(r.global&&(r.lastIndex=0),r.test(e))return i}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}return u(e,[{key:`abortController`,get:function(){return this._abortController||(this._abortController=new AbortController),this._abortController}}])}(),gh=new hh,_h=function(){function e(t){c(this,e),this.manager=t===void 0?gh:t,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}return u(e,[{key:`load`,value:function(){}},{key:`loadAsync`,value:function(e,t){var n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}},{key:`parse`,value:function(){}},{key:`setCrossOrigin`,value:function(e){return this.crossOrigin=e,this}},{key:`setWithCredentials`,value:function(e){return this.withCredentials=e,this}},{key:`setPath`,value:function(e){return this.path=e,this}},{key:`setResourcePath`,value:function(e){return this.resourcePath=e,this}},{key:`setRequestHeader`,value:function(e){return this.requestHeader=e,this}},{key:`setPriority`,value:function(e){return this.priority=e,this}},{key:`setCache`,value:function(e){return this.cache=e,this}},{key:`abort`,value:function(){return this}}])}(),_h.DEFAULT_MATERIAL_NAME=`__DEFAULT`,eg=function(e){function n(e){var t,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1;return c(this,n),t=r(this,n),t.isLight=!0,t.type=`Light`,t.color=new ec(e),t.intensity=i,t}return o(n,e),u(n,[{key:`copy`,value:function(e,r){return t(n,`copy`,this,3)([e,r]),this.color.copy(e.color),this.intensity=e.intensity,this}},{key:`toJSON`,value:function(e){var r=t(n,`toJSON`,this,3)([e]);return r.object.color=this.color.getHex(),r.object.intensity=this.intensity,r}}],[{key:`registerNode`,value:function(e){this.prototype._lightNode=e}}])}(ds),tg=function(e){function n(e,t,i){var a;return c(this,n),a=r(this,n,[e,i]),a.isHemisphereLight=!0,a.type=`HemisphereLight`,a.position.copy(ds.DEFAULT_UP),a.updateMatrix(),a.groundColor=new ec(t),a}return o(n,e),u(n,[{key:`copy`,value:function(e,r){return t(n,`copy`,this,3)([e,r]),this.groundColor.copy(e.groundColor),this}},{key:`toJSON`,value:function(e){var r=t(n,`toJSON`,this,3)([e]);return r.object.groundColor=this.groundColor.getHex(),r}}])}(eg),ng=new _a,rg=new J,ig=new J,ag=function(){function e(t){c(this,e),this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.mapType=se,this.map=null,this.mapPass=null,this.matrix=new _a,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _p,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new fa(0,0,1,1)]}return u(e,[{key:`getViewportCount`,value:function(){return this._viewportCount}},{key:`getCamera`,value:function(){return this.camera}},{key:`getFrustum`,value:function(){return this._frustum}},{key:`updateMatrices`,value:function(e){var t=this.camera;rg.setFromMatrixPosition(e.matrixWorld),t.position.copy(rg),ig.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ig),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}},{key:`_updateMatrix`,value:function(e,t,n,r){ng.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ng,e.coordinateSystem,e.reversedDepth);var i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ng)}},{key:`getViewport`,value:function(e){return this._viewports[e]}},{key:`getFrameExtents`,value:function(){return this._frameExtents}},{key:`dispose`,value:function(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}},{key:`copy`,value:function(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}},{key:`clone`,value:function(){return new this.constructor().copy(this)}},{key:`toJSON`,value:function(){var e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}])}(),og=new J,sg=new gi,cg=new J,lg=function(e){function n(){var e;return c(this,n),e=r(this,n),e.isCamera=!0,e.type=`Camera`,e.matrixWorldInverse=new _a,e.projectionMatrix=new _a,e.projectionMatrixInverse=new _a,e.coordinateSystem=si,e._reversedDepth=!1,e}return o(n,e),u(n,[{key:`reversedDepth`,get:function(){return this._reversedDepth}},{key:`copy`,value:function(e,r){return t(n,`copy`,this,3)([e,r]),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}},{key:`getWorldDirection`,value:function(e){return t(n,`getWorldDirection`,this,3)([e]).negate()}},{key:`updateMatrixWorld`,value:function(e){t(n,`updateMatrixWorld`,this,3)([e]),this.matrixWorld.decompose(og,sg,cg),cg.x===1&&cg.y===1&&cg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(og,sg,cg.set(1,1,1)).invert()}},{key:`updateWorldMatrix`,value:function(e,r){var i=arguments.length>2&&arguments[2]!==void 0&&arguments[2],a=t(n,`updateWorldMatrix`,this,3)([e,r,i]);return this.matrixWorld.decompose(og,sg,cg),cg.x===1&&cg.y===1&&cg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(og,sg,cg.set(1,1,1)).invert(),a}},{key:`clone`,value:function(){return new this.constructor().copy(this)}}])}(ds),ug=new J,dg=new q,fg=new q,pg=function(e){function n(){var e,t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:50,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:.1,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:2e3;return c(this,n),e=r(this,n),e.isPerspectiveCamera=!0,e.type=`PerspectiveCamera`,e.fov=t,e.zoom=1,e.near=a,e.far=o,e.focus=10,e.aspect=i,e.view=null,e.filmGauge=35,e.filmOffset=0,e.updateProjectionMatrix(),e}return o(n,e),u(n,[{key:`copy`,value:function(e,r){return t(n,`copy`,this,3)([e,r]),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}},{key:`setFocalLength`,value:function(e){var t=.5*this.getFilmHeight()/e;this.fov=hi*2*Math.atan(t),this.updateProjectionMatrix()}},{key:`getFocalLength`,value:function(){var e=Math.tan(mi*.5*this.fov);return .5*this.getFilmHeight()/e}},{key:`getEffectiveFOV`,value:function(){return hi*2*Math.atan(Math.tan(mi*.5*this.fov)/this.zoom)}},{key:`getFilmWidth`,value:function(){return this.filmGauge*Math.min(this.aspect,1)}},{key:`getFilmHeight`,value:function(){return this.filmGauge/Math.max(this.aspect,1)}},{key:`getViewBounds`,value:function(e,t,n){ug.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ug.x,ug.y).multiplyScalar(-e/ug.z),ug.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ug.x,ug.y).multiplyScalar(-e/ug.z)}},{key:`getViewSize`,value:function(e,t){return this.getViewBounds(e,dg,fg),t.subVectors(fg,dg)}},{key:`setViewOffset`,value:function(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}},{key:`clearViewOffset`,value:function(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}},{key:`updateProjectionMatrix`,value:function(){var e=this.near,t=e*Math.tan(mi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){var o=a.fullWidth,s=a.fullHeight;i+=a.offsetX*r/o,t-=a.offsetY*n/s,r*=a.width/o,n*=a.height/s}var c=this.filmOffset;c!==0&&(i+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}},{key:`toJSON`,value:function(e){var r=t(n,`toJSON`,this,3)([e]);return r.object.fov=this.fov,r.object.zoom=this.zoom,r.object.near=this.near,r.object.far=this.far,r.object.focus=this.focus,r.object.aspect=this.aspect,this.view!==null&&(r.object.view=Object.assign({},this.view)),r.object.filmGauge=this.filmGauge,r.object.filmOffset=this.filmOffset,r}}])}(lg),mg=function(e){function n(){var e,t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:-1,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1,a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:-1,s=arguments.length>4&&arguments[4]!==void 0?arguments[4]:.1,l=arguments.length>5&&arguments[5]!==void 0?arguments[5]:2e3;return c(this,n),e=r(this,n),e.isOrthographicCamera=!0,e.type=`OrthographicCamera`,e.zoom=1,e.view=null,e.left=t,e.right=i,e.top=a,e.bottom=o,e.near=s,e.far=l,e.updateProjectionMatrix(),e}return o(n,e),u(n,[{key:`copy`,value:function(e,r){return t(n,`copy`,this,3)([e,r]),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}},{key:`setViewOffset`,value:function(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}},{key:`clearViewOffset`,value:function(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}},{key:`updateProjectionMatrix`,value:function(){var e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){var c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=c*this.view.offsetX,a=i+c*this.view.width,o-=l*this.view.offsetY,s=o-l*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}},{key:`toJSON`,value:function(e){var r=t(n,`toJSON`,this,3)([e]);return r.object.zoom=this.zoom,r.object.left=this.left,r.object.right=this.right,r.object.top=this.top,r.object.bottom=this.bottom,r.object.near=this.near,r.object.far=this.far,this.view!==null&&(r.object.view=Object.assign({},this.view)),r}}])}(lg),hg=function(e){function t(){var e;return c(this,t),e=r(this,t,[new mg(-5,5,5,-5,.5,500)]),e.isDirectionalLightShadow=!0,e}return o(t,e),u(t)}(ag),gg=function(e){function n(e,t){var i;return c(this,n),i=r(this,n,[e,t]),i.isDirectionalLight=!0,i.type=`DirectionalLight`,i.position.copy(ds.DEFAULT_UP),i.updateMatrix(),i.target=new ds,i.shadow=new hg,i}return o(n,e),u(n,[{key:`dispose`,value:function(){t(n,`dispose`,this,3)([]),this.shadow.dispose()}},{key:`copy`,value:function(e,r){return t(n,`copy`,this,3)([e,r]),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},{key:`toJSON`,value:function(e){var r=t(n,`toJSON`,this,3)([e]);return r.object.shadow=this.shadow.toJSON(),r.object.target=this.target.uuid,r}}])}(eg),_g=-90,e_=1,t_=function(e){function t(e,n,i){var a;c(this,t),a=r(this,t),a.type=`CubeCamera`,a.renderTarget=i,a.coordinateSystem=null,a.activeMipmapLevel=0;var o=new pg(_g,e_,e,n);o.layers=a.layers,a.add(o);var s=new pg(_g,e_,e,n);s.layers=a.layers,a.add(s);var l=new pg(_g,e_,e,n);l.layers=a.layers,a.add(l);var u=new pg(_g,e_,e,n);u.layers=a.layers,a.add(u);var d=new pg(_g,e_,e,n);d.layers=a.layers,a.add(d);var f=new pg(_g,e_,e,n);return f.layers=a.layers,a.add(f),a}return o(t,e),u(t,[{key:`updateCoordinateSystem`,value:function(){var e=this.coordinateSystem,t=this.children.concat(),n=_(t,6),r=n[0],i=n[1],a=n[2],o=n[3],s=n[4],c=n[5],l=w(t),u;try{for(l.s();!(u=l.n()).done;){var d=u.value;this.remove(d)}}catch(e){l.e(e)}finally{l.f()}if(e===2e3)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===2001)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);var f=w(t),p;try{for(f.s();!(p=f.n()).done;){var m=p.value;this.add(m),m.updateMatrixWorld()}}catch(e){f.e(e)}finally{f.f()}}},{key:`update`,value:function(e,t){this.parent===null&&this.updateMatrixWorld();var n=this.renderTarget,r=this.activeMipmapLevel;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());var i=_(this.children,6),a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;var h=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;var g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=h,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}])}(ds),n_=function(e){function t(){var e,n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];return c(this,t),e=r(this,t),e.isArrayCamera=!0,e.isMultiViewCamera=!1,e.cameras=n,e.perCameraFrustumCulled=!1,e}return o(t,e),u(t)}(pg),r_=`\\[\\]\\.:\\/`,i_=RegExp(`[\\[\\]\\.:\\/]`,`g`),a_=`[^\\[\\]\\.:\\/]`,o_=`[^`+r_.replace(`\\.`,``)+`]`,s_=`((?:WC+[\\/:])*)`.replace(`WC`,a_),c_=`(WCOD+)?`.replace(`WCOD`,o_),l_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,a_),u_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,a_),d_=RegExp(`^`+s_+c_+l_+u_+`$`),f_=[`material`,`materials`,`bones`,`map`],p_=[`__proto__`,`constructor`,`prototype`],m_=function(){function e(t,n,r){c(this,e);var i=r||h_.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,i)}return u(e,[{key:`getValue`,value:function(e,t){this.bind();var n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}},{key:`setValue`,value:function(e,t){for(var n=this._bindings,r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}},{key:`bind`,value:function(){for(var e=this._bindings,t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}},{key:`unbind`,value:function(){for(var e=this._bindings,t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}])}(),h_=function(){function e(t,n,r){c(this,e),this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}return u(e,[{key:`_getValue_unavailable`,value:function(){}},{key:`_setValue_unavailable`,value:function(){}},{key:`_getValue_direct`,value:function(e,t){e[t]=this.targetObject[this.propertyName]}},{key:`_getValue_array`,value:function(e,t){for(var n=this.resolvedProperty,r=0,i=n.length;r!==i;++r)e[t++]=n[r]}},{key:`_getValue_arrayElement`,value:function(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}},{key:`_getValue_toArray`,value:function(e,t){this.resolvedProperty.toArray(e,t)}},{key:`_setValue_direct`,value:function(e,t){this.targetObject[this.propertyName]=e[t]}},{key:`_setValue_direct_setNeedsUpdate`,value:function(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}},{key:`_setValue_direct_setMatrixWorldNeedsUpdate`,value:function(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}},{key:`_setValue_array`,value:function(e,t){for(var n=this.resolvedProperty,r=0,i=n.length;r!==i;++r)n[r]=e[t++]}},{key:`_setValue_array_setNeedsUpdate`,value:function(e,t){for(var n=this.resolvedProperty,r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}},{key:`_setValue_array_setMatrixWorldNeedsUpdate`,value:function(e,t){for(var n=this.resolvedProperty,r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}},{key:`_setValue_arrayElement`,value:function(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}},{key:`_setValue_arrayElement_setNeedsUpdate`,value:function(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}},{key:`_setValue_arrayElement_setMatrixWorldNeedsUpdate`,value:function(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}},{key:`_setValue_fromArray`,value:function(e,t){this.resolvedProperty.fromArray(e,t)}},{key:`_setValue_fromArray_setNeedsUpdate`,value:function(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}},{key:`_setValue_fromArray_setMatrixWorldNeedsUpdate`,value:function(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}},{key:`_getValue_unbound`,value:function(e,t){this.bind(),this.getValue(e,t)}},{key:`_setValue_unbound`,value:function(e,t){this.bind(),this.setValue(e,t)}},{key:`bind`,value:function(){var t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)Q(`PropertyBinding: No target node found for track: `+this.path+`.`);else if(p_.includes(r)||p_.includes(n.objectIndex)||p_.includes(i)||p_.includes(a))$(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);else{if(r){var o=n.objectIndex;switch(r){case`materials`:if(!t.material){$(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){$(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){$(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(var s=0;s<t.length;s++)if(t[s].name===o){o=s;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){$(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){$(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){$(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(o!==void 0){if(t[o]===void 0){$(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[o]}}var c=t[i];if(c===void 0)$(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);else{var l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);var u=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){$(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){$(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(c[a]===void 0){$(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}u=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=a}else c.fromArray!==void 0&&c.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(u=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=i;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}}}},{key:`unbind`,value:function(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}],[{key:`create`,value:function(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}},{key:`sanitizeNodeName`,value:function(e){return e.replace(/\s/g,`_`).replace(i_,``)}},{key:`parseTrackName`,value:function(e){var t=d_.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);var n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){var i=n.nodeName.substring(r+1);f_.indexOf(i)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=i)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}},{key:`findNode`,value:function(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){var n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){var r=function(e){for(var n=0;n<e.length;n++){var i=e[n];if(i.name===t||i.uuid===t)return i;var a=r(i.children);if(a)return a}return null},i=r(e.children);if(i)return i}return null}}])}(),h_.Composite=m_,h_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},h_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},h_.prototype.GetterByBindingType=[h_.prototype._getValue_direct,h_.prototype._getValue_array,h_.prototype._getValue_arrayElement,h_.prototype._getValue_toArray],h_.prototype.SetterByBindingTypeAndVersioning=[[h_.prototype._setValue_direct,h_.prototype._setValue_direct_setNeedsUpdate,h_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[h_.prototype._setValue_array,h_.prototype._setValue_array_setNeedsUpdate,h_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[h_.prototype._setValue_arrayElement,h_.prototype._setValue_arrayElement_setNeedsUpdate,h_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[h_.prototype._setValue_fromArray,h_.prototype._setValue_fromArray_setNeedsUpdate,h_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],z=function(){function e(t,n,r,i){c(this,e),this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,r,i)}return u(e,[{key:`identity`,value:function(){return this.set(1,0,0,1),this}},{key:`fromArray`,value:function(e){for(var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,n=0;n<4;n++)this.elements[n]=e[n+t];return this}},{key:`set`,value:function(e,t,n,r){var i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}])}(),z.prototype.isMatrix2=!0,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?Q(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`),g_={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},__=function(e){function t(){var e,n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};c(this,t),e=r(this,t,[n,n,i]),e.isWebGLCubeRenderTarget=!0;var a={width:n,height:n,depth:1};return e.texture=new nm([a,a,a,a,a,a]),e._setTextureOptions(i),e.texture.isRenderTargetTexture=!0,e}return o(t,e),u(t,[{key:`fromEquirectangularTexture`,value:function(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;var n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sm(5,5,5),i=new hm({name:`CubemapFromEquirect`,uniforms:n4(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;var a=new fp(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ie),new t_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}},{key:`clear`,value:function(e){for(var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,i=e.getRenderTarget(),a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(i)}}])}(ma),e1=function(){function e(t,n){c(this,e),this._renderer=t,this._name=n,this._cubeCamera=new t_(1,10,null),this._boxMesh=new fp(new sm(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}return u(e,[{key:`fromTexture`,value:function(e,t){var n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=t3(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=e3(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}},{key:`render`,value:function(e,t,n){var r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;var a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}},{key:`compileCubemapShader`,value:function(){this._cubemapMaterial===null&&(this._cubemapMaterial=t3(this._name),this._compileMaterial(this._cubemapMaterial))}},{key:`compileEquirectangularShader`,value:function(){this._equirectMaterial===null&&(this._equirectMaterial=e3(this._name),this._compileMaterial(this._equirectMaterial))}},{key:`dispose`,value:function(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}},{key:`_compileMaterial`,value:function(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}])}(),n1=t1=256,r1=512,i1=function(){function e(t){c(this,e),this._cubeMapGenerator=new e1(t,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}return u(e,[{key:`fromTexture`,value:function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null,r=t*9-1,i=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(c2(6/i),16),t1),o=Math.min(2*a,n1),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=g4(a,!1,!1),n.texture.minFilter=ie);var u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_4(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));var d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}},{key:`dispose`,value:function(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}},{key:`_getSourceTarget`,value:function(e){var t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(c2(n),n1),r1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=g4(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}])}(),X={common:{diffuse:{value:new ec(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ec(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ec(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new ec(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},a1={basic:{uniforms:r4([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:g_.meshbasic_vert,fragmentShader:g_.meshbasic_frag},lambert:{uniforms:r4([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new ec(0)},envMapIntensity:{value:1}}]),vertexShader:g_.meshlambert_vert,fragmentShader:g_.meshlambert_frag},phong:{uniforms:r4([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new ec(0)},specular:{value:new ec(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:g_.meshphong_vert,fragmentShader:g_.meshphong_frag},standard:{uniforms:r4([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new ec(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:g_.meshphysical_vert,fragmentShader:g_.meshphysical_frag},toon:{uniforms:r4([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new ec(0)}}]),vertexShader:g_.meshtoon_vert,fragmentShader:g_.meshtoon_frag},matcap:{uniforms:r4([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:g_.meshmatcap_vert,fragmentShader:g_.meshmatcap_frag},points:{uniforms:r4([X.points,X.fog]),vertexShader:g_.points_vert,fragmentShader:g_.points_frag},dashed:{uniforms:r4([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:g_.linedashed_vert,fragmentShader:g_.linedashed_frag},depth:{uniforms:r4([X.common,X.displacementmap]),vertexShader:g_.depth_vert,fragmentShader:g_.depth_frag},normal:{uniforms:r4([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:g_.meshnormal_vert,fragmentShader:g_.meshnormal_frag},sprite:{uniforms:r4([X.sprite,X.fog]),vertexShader:g_.sprite_vert,fragmentShader:g_.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:g_.background_vert,fragmentShader:g_.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:g_.backgroundCube_vert,fragmentShader:g_.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:g_.cube_vert,fragmentShader:g_.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:g_.equirect_vert,fragmentShader:g_.equirect_frag},distance:{uniforms:r4([X.common,X.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:g_.distance_vert,fragmentShader:g_.distance_frag},shadow:{uniforms:r4([X.lights,X.fog,{color:{value:new ec(0)},opacity:{value:1}}]),vertexShader:g_.shadow_vert,fragmentShader:g_.shadow_frag}},a1.physical={uniforms:r4([a1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Y},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new ec(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new ec(0)},specularColor:{value:new ec(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:g_.meshphysical_vert,fragmentShader:g_.meshphysical_frag},o1={r:0,b:0,g:0},s1=new _a,(c1=new Y).set(-1,0,0,0,1,0,0,0,1),l1=256,u1=3,d1=20,f1=256,p1=16,m1=3,h1=new J,g1=new ec,_1=function(){function e(t){c(this,e),this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new e1(t,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}return u(e,[{key:`fromScene`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:.1,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:100,i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{},a=i.size,o=a===void 0?256:a,s=i.position,c=s===void 0?h1:s,l=this._renderer;this._setSize(o);var u=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);var f=l.autoClear,p=l.autoClearColor,m=l.autoClearDepth,h=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(g1));var _=new t_(n,r,d);return _.position.copy(c),_.update(l,e),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=m,l.autoClearStencil=h,e.background=g,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}},{key:`fromEquirectangular`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;return this._fromTexture(e,t)}},{key:`fromCubemap`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;return this._fromTexture(e,t)}},{key:`compileCubemapShader`,value:function(){this._cubeMapGenerator.compileCubemapShader()}},{key:`compileEquirectangularShader`,value:function(){this._cubeMapGenerator.compileEquirectangularShader()}},{key:`dispose`,value:function(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}},{key:`_setSize`,value:function(e){this._cubeSize=Math.max(l1,c2(e))}},{key:`_fromTexture`,value:function(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?l1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);var n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}},{key:`_allocateTarget`,value:function(){for(var e=this._cubeSize,t=g4(e,!1,!1),n=Math.log2(e)-u1,r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}},{key:`_getSourceTarget`,value:function(){var e=arguments.length>0&&arguments[0]!==void 0&&arguments[0],t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=g4(t,!0,e)),this._sourceTarget}},{key:`_applyPMREM`,value:function(t){this._ggxMaterial===null&&(this._ggxMaterial=_4(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${f1}u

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
	`),this._integrationMaterial=_4(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:p1}},`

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
	`));var n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;var a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/p1);for(var o=0;o<=r;o++){var s=e.lodToRoughness(o,r);if(o>r-m1)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{var c=s>0?Math.log2(n)+.5*Math.log2(6/(f1*Math.pow(s,4)))+.5:0;i.roughness.value=s,i.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}},{key:`_blur`,value:function(e,t){this._blurMaterial===null&&(this._blurMaterial=_4(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d1}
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
	`));var n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}}],[{key:`lodToRoughness`,value:function(e,t){return t>0?1-Math.sqrt(1-e/t):0}}])}(),e0=v(v(v(v(v(v(v({},1,`LINEAR_TONE_MAPPING`),2,`REINHARD_TONE_MAPPING`),3,`CINEON_TONE_MAPPING`),4,`ACES_FILMIC_TONE_MAPPING`),6,`AGX_TONE_MAPPING`),7,`NEUTRAL_TONE_MAPPING`),5,`CUSTOM_TONE_MAPPING`),t0=new da,n0=new im(1,1),r0=new am(1),i0=new ha,a0=new ga,o0=new nm,s0=[],c0=[],l0=new Float32Array(16),u0=new Float32Array(9),d0=new Float32Array(4),f0=u(function e(t,n,r){c(this,e),this.id=t,this.addr=r,this.cache=[],this.type=n.type,this.setValue=function(e){switch(e){case 5126:return t6;case 35664:return n6;case 35665:return r6;case 35666:return i6;case 35674:return a6;case 35675:return o6;case 35676:return s6;case 5124:case 35670:return c6;case 35667:case 35671:return l6;case 35668:case 35672:return u6;case 35669:case 35673:return d6;case 5125:return f6;case 36294:return p6;case 36295:return m6;case 36296:return h6;case 35678:case 36198:case 36298:case 36306:case 35682:return _6;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return nb}}(n.type)}),p0=u(function e(t,n,r){c(this,e),this.id=t,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=function(e){switch(e){case 5126:return rb;case 35664:return ib;case 35665:return ab;case 35666:return ob;case 35674:return sb;case 35675:return cb;case 35676:return lb;case 5124:case 35670:return ub;case 35667:case 35671:return db;case 35668:case 35672:return fb;case 35669:case 35673:return pb;case 5125:return mb;case 36294:return hb;case 36295:return gb;case 36296:return _b;case 35678:case 36198:case 36298:case 36306:case 35682:return e8;case 35679:case 36299:case 36307:return t8;case 35680:case 36300:case 36308:case 36293:return n8;case 36289:case 36303:case 36311:case 36292:return r8}}(n.type)}),m0=function(){function e(t){c(this,e),this.id=t,this.seq=[],this.map={}}return u(e,[{key:`setValue`,value:function(e,t,n){for(var r=this.seq,i=0,a=r.length;i!==a;++i){var o=r[i];o.setValue(e,t[o.id],n)}}}])}(),h0=/(\w+)(\])?(\[|\.)?/g,g0=function(){function e(t,n){c(this,e),this.seq=[],this.map={};for(var r=t.getProgramParameter(n,t.ACTIVE_UNIFORMS),i=0;i<r;++i){var a=t.getActiveUniform(n,i);a8(a,t.getUniformLocation(n,a.name),this)}var o=[],s=[],l=w(this.seq),u;try{for(l.s();!(u=l.n()).done;){var d=u.value;d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?o.push(d):s.push(d)}}catch(e){l.e(e)}finally{l.f()}o.length>0&&(this.seq=o.concat(s))}return u(e,[{key:`setValue`,value:function(e,t,n,r){var i=this.map[t];i!==void 0&&i.setValue(e,n,r)}},{key:`setOptional`,value:function(e,t,n){var r=t[n];r!==void 0&&this.setValue(e,n,r)}}],[{key:`upload`,value:function(e,t,n,r){for(var i=0,a=t.length;i!==a;++i){var o=t[i],s=n[o.id];s.needsUpdate!==!1&&o.setValue(e,s.value,r)}}},{key:`seqWithValue`,value:function(e,t){for(var n=[],r=0,i=e.length;r!==i;++r){var a=e[r];a.id in t&&n.push(a)}return n}}])}(),_0=37297,ev=0,tv=new Y,nv=v(v(v(v(v(v(v({},1,`Linear`),2,`Reinhard`),3,`Cineon`),4,`ACESFilmic`),6,`AgX`),7,`Neutral`),5,`Custom`),rv=new J,iv=/^[ \t]*#include +<([\w\d./]+)>/gm,av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g,ov=v(v({},1,`SHADOWMAP_TYPE_PCF`),3,`SHADOWMAP_TYPE_VSM`),sv=v({},302,`ENVMAP_MODE_REFRACTION`),cv=v(v(v({},0,`ENVMAP_BLENDING_MULTIPLY`),1,`ENVMAP_BLENDING_MIX`),2,`ENVMAP_BLENDING_ADD`),lv=0,uv=function(){function e(){c(this,e),this.shaderCache=new Map,this.materialCache=new Map}return u(e,[{key:`update`,value:function(e,t,n){var r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}},{key:`remove`,value:function(e){var t=w(this.materialCache.get(e)),n;try{for(t.s();!(n=t.n()).done;){var r=n.value;r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code)}}catch(e){t.e(e)}finally{t.f()}return this.materialCache.delete(e),this}},{key:`getVertexShaderStage`,value:function(e){return this._getShaderStage(e.vertexShader)}},{key:`getFragmentShaderStage`,value:function(e){return this._getShaderStage(e.fragmentShader)}},{key:`dispose`,value:function(){this.shaderCache.clear(),this.materialCache.clear()}},{key:`_getShaderCacheForMaterial`,value:function(e){var t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}},{key:`_getShaderStage`,value:function(e){var t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dv(e),t.set(e,n)),n}}])}(),dv=u(function e(t){c(this,e),this.id=lv++,this.code=t,this.usedTimes=0}),fv=0,pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hv=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],gv=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],_v=new _a,ey=new J,ty=new J,ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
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

}`,iy=function(){function e(){c(this,e),this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}return u(e,[{key:`init`,value:function(e,t){if(this.texture===null){var n=new om(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}},{key:`getMesh`,value:function(e){if(this.texture!==null&&this.mesh===null){var t=e.cameras[0].viewport,n=new hm({vertexShader:ny,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fp(new um(20,20),n)}return this.mesh}},{key:`reset`,value:function(){this.texture=null,this.mesh=null}},{key:`getDepthTexture`,value:function(){return this.texture}}])}(),ay=function(e){function t(e,n){var i;c(this,t),i=r(this,t);var a=i,o=null,s=1,l=null,u=`local-floor`,f=1,p=null,m=null,h=null,_=null,v=null,y=null,b=typeof XRWebGLBinding<`u`,x=new iy,S={},C=n.getContextAttributes(),w=null,T=null,E=[],D=[],O=new q,k=null,A=null,j=new pg;j.viewport=new fa;var M=new pg;M.viewport=new fa;var N=[j,M],P=new n_,F=null,I=null;function L(e){var t=D.indexOf(e.inputSource);if(t!==-1){var n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,p||l),n.dispatchEvent({type:e.type,data:e.inputSource}))}}function R(){o.removeEventListener(`select`,L),o.removeEventListener(`selectstart`,L),o.removeEventListener(`selectend`,L),o.removeEventListener(`squeeze`,L),o.removeEventListener(`squeezestart`,L),o.removeEventListener(`squeezeend`,L),o.removeEventListener(`end`,R),o.removeEventListener(`inputsourceschange`,z);for(var t=0;t<E.length;t++){var n=D[t];n!==null&&(D[t]=null,E[t].disconnect(n))}for(var r in I=F=null,x.reset(),S)delete S[r];if(e.setRenderTarget(w),T=o=h=_=v=null,H.stop(),a.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){var i=A.camera;i.fov=A.fov,i.zoom=A.zoom,i.updateProjectionMatrix(),A=null}a.dispatchEvent({type:`sessionend`})}function z(e){for(var t=0;t<e.removed.length;t++){var n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(var i=0;i<e.added.length;i++){var a=e.added[i],o=D.indexOf(a);if(o===-1){for(var s=0;s<E.length;s++)if(s>=D.length){D.push(a),o=s;break}else if(D[s]===null){D[s]=a,o=s;break}if(o===-1)break}var c=E[o];c&&c.connect(a)}}function B(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}i.cameraAutoUpdate=!0,i.enabled=!1,i.isPresenting=!1,i.getController=function(e){var t=E[e];return t===void 0&&(t=new ms,E[e]=t),t.getTargetRaySpace()},i.getControllerGrip=function(e){var t=E[e];return t===void 0&&(t=new ms,E[e]=t),t.getGripSpace()},i.getHand=function(e){var t=E[e];return t===void 0&&(t=new ms,E[e]=t),t.getHandSpace()},i.setFramebufferScaleFactor=function(e){s=e,a.isPresenting===!0&&Q(`WebXRManager: Cannot change framebuffer scale while presenting.`)},i.setReferenceSpaceType=function(e){u=e,a.isPresenting===!0&&Q(`WebXRManager: Cannot change reference space type while presenting.`)},i.getReferenceSpace=function(){return p||l},i.setReferenceSpace=function(e){p=e},i.getBaseLayer=function(){return _===null?v:_},i.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(o,n)),h},i.getFrame=function(){return y},i.getSession=function(){return o},i.setSession=function(){var t=g(d().m(function t(r){var i,c,m,g,y;return d().w(function(t){for(;;)switch(t.n){case 0:if((o=r)===null){t.n=3;break}if(w=e.getRenderTarget(),o.addEventListener(`select`,L),o.addEventListener(`selectstart`,L),o.addEventListener(`selectend`,L),o.addEventListener(`squeeze`,L),o.addEventListener(`squeezestart`,L),o.addEventListener(`squeezeend`,L),o.addEventListener(`end`,R),o.addEventListener(`inputsourceschange`,z),C.xrCompatible===!0){t.n=1;break}return t.n=1,n.makeXRCompatible();case 1:return k=e.getPixelRatio(),e.getSize(O),b&&`createProjectionLayer`in XRWebGLBinding.prototype?(g=m=c=null,C.depth&&(g=C.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,c=C.stencil?ot:at,m=C.stencil?_e:fe),y={colorFormat:n.RGBA8,depthFormat:g,scaleFactor:s},h=this.getBinding(),_=h.createProjectionLayer(y),o.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),T=new ma(_.textureWidth,_.textureHeight,{format:it,type:se,depthTexture:new im(_.textureWidth,_.textureHeight,m,void 0,void 0,void 0,void 0,void 0,void 0,c),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})):(i={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:s},v=new XRWebGLLayer(o,n,i),o.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new ma(v.framebufferWidth,v.framebufferHeight,{format:it,type:se,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})),T.isXRRenderTarget=!0,this.setFoveation(f),p=null,t.n=2,o.requestReferenceSpace(u);case 2:l=t.v,H.setContext(o),H.start(),a.isPresenting=!0,a.dispatchEvent({type:`sessionstart`});case 3:return t.a(2)}},t,this)}));return function(e){return t.apply(this,arguments)}}(),i.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},i.getDepthTexture=function(){return x.getDepthTexture()},i.updateCamera=function(e){if(o!==null){var t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(o.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;var r=e.parent,i=P.cameras;B(P,r);for(var a=0;a<i.length;a++)B(i[a],r);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=hi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,r)}},i.getCamera=function(){return P},i.getFoveation=function(){if(_!==null||v!==null)return f},i.setFoveation=function(e){f=e,_!==null&&(_.fixedFoveation=e),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=e)},i.hasDepthSensing=function(){return x.texture!==null},i.getDepthSensingMesh=function(){return x.getMesh(P)},i.getCameraTexture=function(e){return S[e]};var V=null,H=new m4;return H.setAnimationLoop(function(t,n){if(m=n.getViewerPose(p||l),y=n,m!==null){var r=m.views;v!==null&&(e.setRenderTargetFramebuffer(T,v.framebuffer),e.setRenderTarget(T));var i=!1;r.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(var s=0;s<r.length;s++){var c=r[s],u=null;if(v!==null)u=v.getViewport(c);else{var d=h.getViewSubImage(_,c);u=d.viewport,s===0&&(e.setRenderTargetTextures(T,d.colorTexture,d.depthStencilTexture),e.setRenderTarget(T))}var f=N[s];f===void 0&&((f=new pg).layers.enable(s),f.viewport=new fa,N[s]=f),f.matrix.fromArray(c.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.projectionMatrix.fromArray(c.projectionMatrix),f.projectionMatrixInverse.copy(f.projectionMatrix).invert(),f.viewport.set(u.x,u.y,u.width,u.height),s===0&&(P.matrix.copy(f.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(f)}var g=o.enabledFeatures;if(g&&g.includes(`depth-sensing`)&&o.depthUsage==`gpu-optimized`&&b){h=a.getBinding();var C=h.getDepthInformation(r[0]);C&&C.isValid&&C.texture&&x.init(C,o.renderState)}if(g&&g.includes(`camera-access`)&&b){e.state.unbindTexture(),h=a.getBinding();for(var w=0;w<r.length;w++){var O=r[w].camera;if(O){var k=S[O];k||(k=new om,S[O]=k);var A=h.getCameraImage(O);k.sourceTexture=A}}}}for(var j=0;j<E.length;j++){var M=D[j],F=E[j];M!==null&&F!==void 0&&F.update(M,n,p||l)}V&&V(t,n),n.detectedPlanes&&a.dispatchEvent({type:`planesdetected`,data:n}),y=null}),i.setAnimationLoop=function(e){V=e},i.dispose=function(){},i}return o(t,e),u(t)}(fi),oy=new _a,(sy=new Y).set(-1,0,0,0,1,0,0,0,1),cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ly=null,uy=function(){function e(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};c(this,e);var n=t.canvas,r=n===void 0?function(){var e=e2(`canvas`);return e.style.display=`block`,e}():n,i=t.context,a=i===void 0?null:i,o=t.depth,s=o===void 0||o,l=t.stencil,u=l!==void 0&&l,f=t.alpha,p=f!==void 0&&f,m=t.antialias,h=m!==void 0&&m,_=t.premultipliedAlpha,v=_===void 0||_,y=t.preserveDrawingBuffer,b=y!==void 0&&y,x=t.powerPreference,S=x===void 0?`default`:x,C=t.failIfMajorPerformanceCaveat,T=C!==void 0&&C,E=t.reversedDepthBuffer,D=E!==void 0&&E,O=t.outputBufferType,k=O===void 0?se:O;this.isWebGLRenderer=!0;var A;if(a!==null){if(typeof WebGLRenderingContext<`u`&&a instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);A=a.getContextAttributes().alpha}else A=p;var j=k,M=new Set([dt,ut,ct]),N=new Set([se,fe,ue,_e,he,ge]),P=new Uint32Array(4),F=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,R=null,z=[],B=[],V=null;this.domElement=r,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;var H=this,U=!1,W=null,ee=null,te=null,ne=null;this._outputColorSpace=ti;var re=0,ie=0,ae=null,ce=-1,le=null,de=new fa,pe=new fa,et=null,tt=new ec(0),nt=0,rt=r.width,it=r.height,at=1,ot=null,st=null,lt=new fa(0,0,rt,it),ft=new fa(0,0,rt,it),pt=!1,mt=new _p,ht=new tm,gt=!1,_t=!1,en=new _a,tn=new J,nn=new fa,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},an=!1;function on(){return ae===null?at:1}var G=a;function sn(e,t){return r.getContext(e,t)}var cn,ln,K,un,dn,fn,pn,mn,hn,gn,_n,er,tr,nr,rr,ir,ar,or,sr,cr,lr,ur,dr;try{var fr={alpha:!0,depth:s,stencil:u,antialias:h,premultipliedAlpha:v,preserveDrawingBuffer:b,powerPreference:S,failIfMajorPerformanceCaveat:T};if(`setAttribute`in r&&r.setAttribute(`data-engine`,`three.js r188`),r.addEventListener(`webglcontextlost`,gr,!1),r.addEventListener(`webglcontextrestored`,_r,!1),r.addEventListener(`webglcontextcreationerror`,ei,!1),G===null){var pr=`webgl2`;if((G=sn(pr,fr))===null)throw sn(pr)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mr()}catch(e){throw r.removeEventListener(`webglcontextlost`,gr,!1),r.removeEventListener(`webglcontextrestored`,_r,!1),r.removeEventListener(`webglcontextcreationerror`,ei,!1),$(`WebGLRenderer: `+e.message),e}function mr(){(cn=new c3(G)).init(),lr=new px(G,cn),ln=new a3(G,cn,t,lr),K=new dx(G,cn),ln.reversedDepthBuffer&&D&&K.buffers.depth.setReversed(!0),ee=G.createFramebuffer(),te=G.createFramebuffer(),ne=G.createFramebuffer(),un=new d3(G),dn=new ex,fn=new fx(G,cn,K,dn,ln,lr,un),pn=new s3(H),mn=new h4(G),ur=new r3(G,mn),hn=new l3(G,mn,un,ur),gn=new p3(G,hn,mn,ur,un),or=new f3(G,ln,fn),rr=new o3(dn),_n=new _8(H,pn,cn,ln,ur,rr),er=new mx(H,dn),tr=new ix,nr=new lx(cn),ar=new n3(H,pn,K,gn,A,v),ir=new ux(H,gn,ln),dr=new hx(G,un,ln,K),sr=new i3(G,cn,un),cr=new u3(G,cn,un),un.programs=_n.programs,H.capabilities=ln,H.extensions=cn,H.properties=dn,H.renderLists=tr,H.shadowMap=ir,H.state=K,H.info=un}j!==1009&&(V=new m3(j,r.width,r.height,h,s,u));var hr=new ay(H,G);function gr(e){e.preventDefault(),t2(`WebGLRenderer: Context Lost.`),U=!0}function _r(){t2(`WebGLRenderer: Context Restored.`),U=!1;var e=un.autoReset,t=ir.enabled,n=ir.autoUpdate,r=ir.needsUpdate,i=ir.type;mr(),un.autoReset=e,ir.enabled=t,ir.autoUpdate=n,ir.needsUpdate=r,ir.type=i}function ei(e){$(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ni(e){var t=e.target;t.removeEventListener(`dispose`,ni),function(e){(function(e){var t=dn.get(e).programs;t!==void 0&&(t.forEach(function(e){_n.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_n.releaseShaderCache(e)})(e),dn.remove(e)}(t)}function ri(e,t,n,r){W!==null&&e.isNodeMaterial&&W.setObject(r,e),gt===!0&&rr.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,hi(e,t,r),e.side=0,e.needsUpdate=!0,hi(e,t,r),e.side=2):hi(e,t,r)}this.xr=hr,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){var e=cn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){var e=cn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(e){e!==void 0&&e!==at&&(at=e,this.setSize(rt,it,!1))},this.getSize=function(e){return e.set(rt,it)},this.setSize=function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0;hr.isPresenting?Q(`WebGLRenderer: Can't change size while VR device is presenting.`):(rt=e,it=t,r.width=Math.floor(e*at),r.height=Math.floor(t*at),n===!0&&(r.style.width=e+`px`,r.style.height=t+`px`),V!==null&&V.setSize(r.width,r.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(rt*at,it*at).floor()},this.setDrawingBufferSize=function(e,t,n){rt=e,it=t,at=n,r.width=Math.floor(e*n),r.height=Math.floor(t*n),V!==null&&V.setSize(r.width,r.height),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(j===1009)$(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(var t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Q(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}V.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(lt)},this.setViewport=function(e,t,n,r){e.isVector4?lt.set(e.x,e.y,e.z,e.w):lt.set(e,t,n,r),K.viewport(de.copy(lt).multiplyScalar(on()).round())},this.getScissor=function(e){return e.copy(ft)},this.setScissor=function(e,t,n,r){e.isVector4?ft.set(e.x,e.y,e.z,e.w):ft.set(e,t,n,r),K.scissor(pe.copy(ft).multiplyScalar(on()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(e){K.setScissorTest(pt=e)},this.setOpaqueSort=function(e){ot=e},this.setTransparentSort=function(e){st=e},this.getClearColor=function(e){return e.copy(ar.getClearColor())},this.setClearColor=function(){var e;(e=ar).setClearColor.apply(e,arguments)},this.getClearAlpha=function(){return ar.getClearAlpha()},this.setClearAlpha=function(){var e;(e=ar).setClearAlpha.apply(e,arguments)},this.clear=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:!0,t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,r=0;if(e){var i=!1;if(ae!==null){var a=ae.texture.format;i=M.has(a)}if(i){var o=ae.texture.type,s=N.has(o),c=ar.getClearColor(),l=ar.getClearAlpha(),u=c.r,d=c.g,f=c.b;s?(P[0]=u,P[1]=d,P[2]=f,P[3]=l,G.clearBufferuiv(G.COLOR,0,P)):(F[0]=u,F[1]=d,F[2]=f,F[3]=l,G.clearBufferiv(G.COLOR,0,F))}else r|=G.COLOR_BUFFER_BIT}t&&(r|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&G.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),W=e},this.dispose=function(){r.removeEventListener(`webglcontextlost`,gr,!1),r.removeEventListener(`webglcontextrestored`,_r,!1),r.removeEventListener(`webglcontextcreationerror`,ei,!1),V!==null&&V.dispose(),ar.dispose(),tr.dispose(),nr.dispose(),fn.dispose(),dn.dispose(),pn.dispose(),gn.dispose(),hn.dispose(),ur.dispose(),dr.dispose(),_n.dispose(),hr.dispose(),hr.removeEventListener(`sessionstart`,ai),hr.removeEventListener(`sessionend`,oi),ci.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rn);var o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=rn),fn.resetTextureUnits();var a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ae===null?H.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ia.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(h=H.toneMapping);var g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=dn.get(r),y=R.state.lights;if(gt===!0&&(_t===!0||e!==le)){var b=e===le&&r.id===ce;rr.setState(r,e,b)}var x=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==rr.numPlanes||v.numIntersection!==rr.numIntersection)?x=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===mi(R.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):x=!0:x=!0:(x=!0,v.__version=r.version);var C=v.currentProgram;(x===!0||S===!0)&&(C=S===!0?function(e,t,n,r,i){var a=dn.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=hi(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):hi(r,t,i),W&&r.isNodeMaterial&&W.onUpdateProgram(r,C,v));var T=!1,E=!1,D=!1,O=C.getUniforms(),k=v.uniforms;if(K.useProgram(C.program)&&(D=E=T=!0),r.id!==ce&&(ce=r.id,E=!0),T||le!==e){K.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(G,`projectionMatrix`,e.projectionMatrix),O.setValue(G,`viewMatrix`,e.matrixWorldInverse);var A=O.map.cameraPosition;A!==void 0&&A.setValue(G,tn.setFromMatrixPosition(e.matrixWorld)),ln.logarithmicDepthBuffer&&O.setValue(G,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(G,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,D=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(G,`sunShadowMap`,y.state.sunShadowMap,fn),y.state.directionalShadowMap.length>0&&O.setValue(G,`directionalShadowMap`,y.state.directionalShadowMap,fn),y.state.spotShadowMap.length>0&&O.setValue(G,`spotShadowMap`,y.state.spotShadowMap,fn),y.state.pointShadowMap.length>0&&O.setValue(G,`pointShadowMap`,y.state.pointShadowMap,fn)),i.isSkinnedMesh){O.setOptional(G,i,`bindMatrix`),O.setOptional(G,i,`bindMatrixInverse`);var j=i.skeleton;j&&(j.boneTexture===null&&j.computeBoneTexture(),O.setValue(G,`boneTexture`,j.boneTexture,fn))}i.isBatchedMesh&&(O.setOptional(G,i,`batchingTexture`),O.setValue(G,`batchingTexture`,i._matricesTexture,fn),O.setOptional(G,i,`batchingIdTexture`),O.setValue(G,`batchingIdTexture`,i._indirectTexture,fn),O.setOptional(G,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(G,`batchingColorTexture`,i._colorsTexture,fn));var M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&or.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(G,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=gx()),E){if(O.setValue(G,`toneMappingExposure`,H.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&er.refreshFogUniforms(k,a),er.refreshMaterialUniforms(k,r,at,it,R.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){var N=I,P=0,F=w(R.state.lightProbeGridArray),L;try{for(F.s();!(L=F.n()).done;){var z=L.value;z.texture!==null&&(N.textures[P]=z.texture,N.min[P]=z.boundingBox.min,N.max[P]=z.boundingBox.max,N.resolution[P]=z.resolution,N.intensity[P]=z.intensity,P++)}}catch(e){F.e(e)}finally{F.f()}for(var B in N)N[B].length=P;k.probesSH.value=N.textures,k.probesMin.value=N.min,k.probesMax.value=N.max,k.probesResolution.value=N.resolution,k.probesIntensity.value=N.intensity}g0.upload(G,q(v),k,fn)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(g0.upload(G,q(v),k,fn),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(G,`center`,i.center),O.setValue(G,`modelViewMatrix`,i.modelViewMatrix),O.setValue(G,`normalMatrix`,i.normalMatrix),O.setValue(G,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0)for(var V=r.uniformsGroups,U=0,ee=V.length;U<ee;U++){var te=V[U];dr.update(te,C),dr.bind(te,C)}return C}(e,t,n,r,i);K.setMaterial(r,o);var c=n.index,l=1;if(r.wireframe===!0){if((c=hn.getWireframeAttribute(n))===void 0)return;l=2}var u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));var m=p-f;if(!(m<0||m===1/0)){ur.setup(i,r,s,n,c);var h,g=sr;if(c!==null&&(h=mn.get(c),(g=cr).setIndex(h)),i.isMesh)r.wireframe===!0?(K.setLineWidth(r.wireframeLinewidth*on()),g.setMode(G.LINES)):g.setMode(G.TRIANGLES);else if(i.isLine){var _=r.linewidth;_===void 0&&(_=1),K.setLineWidth(_*on()),i.isLineSegments?g.setMode(G.LINES):i.isLineLoop?g.setMode(G.LINE_LOOP):g.setMode(G.LINE_STRIP)}else i.isPoints?g.setMode(G.POINTS):i.isSprite&&g.setMode(G.TRIANGLES);if(i.isBatchedMesh){if(cn.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else for(var v=i._multiDrawStarts,y=i._multiDrawCounts,b=i._multiDrawCount,x=c?mn.get(c).bytesPerElement:1,S=dn.get(r).currentProgram.getUniforms(),C=0;C<b;C++)S.setValue(G,`_gl_DrawID`,C),g.render(v[C]/x,y[C])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){var T=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,E=Math.min(n.instanceCount,T);g.renderInstances(f,m,E)}else g.render(f,m)}},this.compile=function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null;n===null&&(n=e),W!==null&&W.renderStart(e,t,n),(R=nr.get(n)).init(t),B.push(R),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(R.pushLight(e),e.castShadow&&R.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(R.pushLight(e),e.castShadow&&R.pushShadow(e))}),R.setupLights(),W!==null&&W.updateLights(R.state.lightsArray),_t=this.localClippingEnabled,(gt=rr.init(this.clippingPlanes,_t))===!0&&rr.setGlobalState(this.clippingPlanes,t),W!==null&&ir.render(R.state.shadowsArray,n,t);var r=new Set;return e.traverse(function(e){if(e.isMesh||e.isPoints||e.isLine||e.isSprite){var i=e.material;if(i){if(Array.isArray(i))for(var a=0;a<i.length;a++){var o=i[a];ri(o,n,t,e),r.add(o)}else ri(i,n,t,e),r.add(i)}}}),R=B.pop(),W!==null&&W.renderEnd(),r},this.compileAsync=function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null,r=this.compile(e,t,n);return new Promise(function(t){function n(){r.forEach(function(e){var t=dn.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}cn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};var ii=null;function ai(){ci.stop()}function oi(){ci.start()}var ci=new m4;function li(e,t,n,r){if(e.visible!==!1){if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)R.pushLight(e),e.castShadow&&R.pushShadow(e);else if(e.isSprite){var i=t.isArrayCamera?ht:mt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nn.setFromMatrixPosition(e.matrixWorld).applyMatrix4(en);var a=gn.update(e),o=e.material;o.visible&&L.push(e,a,o,n,nn.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){var s=t.isArrayCamera?ht:mt;if(!e.frustumCulled||e.intersectsFrustum(s)){var c=gn.update(e),l=e.material;if(r&&(e.boundingSphere===void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),nn.copy(c.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nn.copy(e.boundingSphere.center)),nn.applyMatrix4(e.matrixWorld).applyMatrix4(en)),Array.isArray(l))for(var u=c.groups,d=0,f=u.length;d<f;d++){var p=u[d],m=l[p.materialIndex];m&&m.visible&&L.push(e,c,m,n,nn.z,p,t)}else l.visible&&L.push(e,c,l,n,nn.z,null,t)}}}for(var h=e.children,g=0,_=h.length;g<_;g++)li(h[g],t,n,r)}}function ui(e,t,n,r){var i=e.opaque,a=e.transmissive,o=e.transparent;R.setupLightsView(n),gt===!0&&rr.setGlobalState(H.clippingPlanes,n),r&&K.viewport(de.copy(r)),i.length>0&&fi(i,t,n),a.length>0&&fi(a,t,n),o.length>0&&fi(o,t,n),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function di(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)===null){if(R.state.transmissionRenderTarget[r.id]===void 0){var i=cn.has(`EXT_color_buffer_half_float`)||cn.has(`EXT_color_buffer_float`);R.state.transmissionRenderTarget[r.id]=new ma(1,1,{generateMipmaps:!0,type:i?me:se,minFilter:oe,samples:Math.max(4,ln.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ia.workingColorSpace})}var a=R.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*H.transmissionResolutionScale,o.w*H.transmissionResolutionScale);var s=H.getRenderTarget(),c=H.getActiveCubeFace(),l=H.getActiveMipmapLevel();H.setRenderTarget(a),H.getClearColor(tt),(nt=H.getClearAlpha())<1&&H.setClearColor(0xffffff,.5),H.clear(),an&&ar.render(n);var d=H.toneMapping;H.toneMapping=0;var f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),R.setupLightsView(r),gt===!0&&rr.setGlobalState(H.clippingPlanes,r),fi(e,n,r),fn.updateMultisampleRenderTarget(a),fn.updateRenderTargetMipmap(a),cn.has(`WEBGL_multisampled_render_to_texture`)===!1){for(var p=!1,m=0,h=t.length;m<h;m++){var g=t[m],_=g.object,v=g.geometry,y=g.material,b=g.group;if(y.side===2&&_.layers.test(r.layers)){var x=y.side;y.side=1,y.needsUpdate=!0,pi(_,n,r,v,y,b),y.side=x,y.needsUpdate=!0,p=!0}}p===!0&&(fn.updateMultisampleRenderTarget(a),fn.updateRenderTargetMipmap(a))}H.setRenderTarget(s,c,l),H.setClearColor(tt,nt),f!==void 0&&(r.viewport=f),H.toneMapping=d}}function fi(e,t,n){for(var r=t.isScene===!0?t.overrideMaterial:null,i=0,a=e.length;i<a;i++){var o=e[i],s=o.object,c=o.geometry,l=o.group,u=o.material;u.allowOverride===!0&&r!==null&&(u=r),s.layers.test(n.layers)&&pi(s,t,n,c,u,l)}}function pi(e,t,n,r,i,a){W!==null&&i.isNodeMaterial&&W.setObject(e,i),e.onBeforeRender(H,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(H,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,H.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,H.renderBufferDirect(n,t,r,i,e,a),i.side=2):H.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(H,t,n,r,i,a)}function mi(e){var t=0,n=w(e),r;try{for(n.s();!(r=n.n()).done;)r.value.texture!==null&&t++}catch(e){n.e(e)}finally{n.f()}return t}function hi(e,t,n){t.isScene!==!0&&(t=rn);var r=dn.get(e),i=R.state.lights,a=R.state.shadowsArray,o=i.state.version,s=_n.getParameters(e,i.state,a,t,n,R.state.lightProbeGridArray),c=_n.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;var u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ni),l=new Map,r.programs=l,r.programVariants=new Map);var d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return gi(e,s),d}else s.uniforms=_n.getUniforms(e),W!==null&&e.isNodeMaterial&&W.build(e,n,s),e.onBeforeCompile(s,H),d=_n.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;var f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rr.uniform),gi(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=mi(R.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function q(e){if(e.uniformsList===null){var t=e.currentProgram.getUniforms();e.uniformsList=g0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function gi(e,t){var n=dn.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function _i(e){var t=dn.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ln.textureFormatReadable(e.format),t.__typeReadable=ln.textureTypeReadable(e.type)),t}ci.setAnimationLoop(function(e){ii&&ii(e)}),typeof self<`u`&&ci.setContext(self),this.setAnimationLoop=function(e){ii=e,hr.setAnimationLoop(e),e===null?ci.stop():ci.start()},hr.addEventListener(`sessionstart`,ai),hr.addEventListener(`sessionend`,oi),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0)$(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);else if(U!==!0){W!==null&&W.renderStart(e,t);var n=hr.enabled===!0&&hr.isPresenting===!0,r=V!==null&&(ae===null||n)&&V.begin(H,ae);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),hr.enabled===!0&&hr.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(hr.cameraAutoUpdate===!0&&hr.updateCamera(t),t=hr.getCamera()),e.isScene===!0&&e.onBeforeRender(H,e,t,ae),(R=nr.get(e,B.length)).init(t),R.state.textureUnits=fn.getTextureUnits(),B.push(R),en.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ht.setFromArrayCamera(t):mt.setFromProjectionMatrix(en,si,t.reversedDepth),_t=this.localClippingEnabled,gt=rr.init(this.clippingPlanes,_t),(L=tr.get(e,z.length)).init(),z.push(L),this.info.render.frame++,hr.enabled===!0&&hr.isPresenting===!0){var i=H.xr.getDepthSensingMesh();i!==null&&li(i,t,-1/0,H.sortObjects)}li(e,t,0,H.sortObjects),L.finish(),W!==null&&W.updateLights(R.state.lightsArray),H.sortObjects===!0&&L.sort(ot,st),(an=hr.enabled===!1||hr.isPresenting===!1||hr.hasDepthSensing()===!1)&&ar.addToRenderList(L,e),this.info.autoReset===!0&&this.info.reset(),gt===!0&&rr.beginShadows();var a=R.state.shadowsArray;if(ir.render(a,e,t),gt===!0&&rr.endShadows(),(r&&V.hasRenderPass())===!1){var o=L.opaque,s=L.transmissive;if(R.setupLights(),t.isArrayCamera){var c=t.cameras;if(s.length>0)for(var l=0,u=c.length;l<u;l++)di(o,s,e,c[l]);an&&ar.render(e);for(var d=0,f=c.length;d<f;d++){var p=c[d];ui(L,e,p,p.viewport)}}else s.length>0&&di(o,s,e,t),an&&ar.render(e),ui(L,e,t)}ae!==null&&ie===0&&(fn.updateMultisampleRenderTarget(ae),fn.updateRenderTargetMipmap(ae)),r&&V.end(H),e.isScene===!0&&e.onAfterRender(H,e,t),ur.resetDefaultState(),ce=-1,le=null,B.pop(),B.length>0?(R=B[B.length-1],fn.setTextureUnits(R.state.textureUnits),gt===!0&&rr.setGlobalState(H.clippingPlanes,R.state.camera)):R=null,z.pop(),L=z.length>0?z[z.length-1]:null,W!==null&&W.renderEnd()}},this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(e,t,n){var r=dn.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),dn.get(e.texture).__webglTexture=t,dn.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){var n=dn.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0;ae=e,re=t,ie=n;var r=null,i=!1,a=!1;if(e){var o=dn.get(e);if(o.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(G.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),pe.copy(e.scissor),et=e.scissorTest,K.viewport(de),K.scissor(pe),K.setScissorTest(et),ce=-1;return}if(o.__webglFramebuffer===void 0)fn.setupRenderTarget(e);else if(o.__hasExternalTextures)fn.rebindTextures(e,dn.get(e.texture).__webglTexture,dn.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){var s=e.depthTexture;if(o.__boundDepthTexture!==s){if(s!==null&&dn.has(s)&&(e.width!==s.image.width||e.height!==s.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);fn.setupDepthRenderbuffer(e)}}var c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(a=!0);var l=dn.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(l[t])?l[t][n]:l[t],i=!0):r=e.samples>0&&fn.useMultisampledRTT(e)===!1?dn.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,de.copy(e.viewport),pe.copy(e.scissor),et=e.scissorTest}else de.copy(lt).multiplyScalar(at).round(),pe.copy(ft).multiplyScalar(at).round(),et=pt;if(n!==0&&(r=ee),K.bindFramebuffer(G.FRAMEBUFFER,r)&&K.drawBuffers(e,r),K.viewport(de),K.scissor(pe),K.setScissorTest(et),i){var u=dn.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+t,u.__webglTexture,n)}else if(a)for(var d=t,f=0;f<e.textures.length;f++){var p=dn.get(e.textures[f]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+f,p.__webglTexture,n,d)}else if(e!==null&&n!==0){var m=dn.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,m.__webglTexture,n)}ce=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){var s=arguments.length>7&&arguments[7]!==void 0?arguments[7]:0;if(!(e&&e.isWebGLRenderTarget))$(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);else{var c=dn.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){var l=K.getBoundFramebuffer(G.READ_FRAMEBUFFER);K.bindFramebuffer(G.READ_FRAMEBUFFER,c);try{var u=e.textures[s],d=u.format,f=u.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);var p=_i(u);if(p.__formatReadable===!1){$(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(p.__typeReadable===!1){$(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&G.readPixels(t,n,r,i,lr.convert(d),lr.convert(f),a)}finally{K.bindFramebuffer(G.READ_FRAMEBUFFER,l)}}}},this.readRenderTargetPixelsAsync=function(){var e=g(d().m(function e(t,n,r,i,a,o,s){var c,l,u,f,p,m,h,g,_,v=arguments;return d().w(function(e){for(;;)switch(e.n){case 0:if(c=v.length>7&&v[7]!==void 0?v[7]:0,t&&t.isWebGLRenderTarget){e.n=1;break}throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);case 1:if(l=dn.get(t).__webglFramebuffer,t.isWebGLCubeRenderTarget&&s!==void 0&&(l=l[s]),Array.isArray(l)&&(l=l[0]),!l){e.n=6;break}if(!(n>=0&&n<=t.width-i&&r>=0&&r<=t.height-a)){e.n=5;break}if(u=K.getBoundFramebuffer(G.READ_FRAMEBUFFER),K.bindFramebuffer(G.READ_FRAMEBUFFER,l),f=t.textures[c],p=f.format,m=f.type,t.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+c),(h=_i(f)).__formatReadable!==!1){e.n=2;break}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);case 2:if(h.__typeReadable!==!1){e.n=3;break}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);case 3:return g=G.createBuffer(),G.bindBuffer(G.PIXEL_PACK_BUFFER,g),G.bufferData(G.PIXEL_PACK_BUFFER,o.byteLength,G.STREAM_READ),G.readPixels(n,r,i,a,lr.convert(p),lr.convert(m),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),K.bindFramebuffer(G.READ_FRAMEBUFFER,u),_=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0),G.flush(),e.n=4,i2(G,_,4);case 4:return G.bindBuffer(G.PIXEL_PACK_BUFFER,g),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,o),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(g),G.deleteSync(_),e.a(2,o);case 5:throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`);case 6:return e.a(2)}},e)}));return function(t,n,r,i,a,o,s){return e.apply(this,arguments)}}(),this.copyFramebufferToTexture=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null,n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,r=Math.pow(2,-n),i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;fn.setTexture2D(e,0),K.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,n,0,0,o,s,i,a),K.unbindTexture()},this.copyTextureToTexture=function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:null,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:null,i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:0,a=arguments.length>5&&arguments[5]!==void 0?arguments[5]:0,o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{var g=Math.pow(2,-i);o=Math.floor(e.width*g),s=Math.floor(e.height*g),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*g):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);var _=lr.convert(t.format),v=lr.convert(t.type),y;t.isData3DTexture?(fn.setTexture3D(t,0),y=G.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(fn.setTexture2DArray(t,0),y=G.TEXTURE_2D_ARRAY):(fn.setTexture2D(t,0),y=G.TEXTURE_2D),K.activeTexture(G.TEXTURE0),K.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,t.flipY),K.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),K.pixelStorei(G.UNPACK_ALIGNMENT,t.unpackAlignment);var b=K.getParameter(G.UNPACK_ROW_LENGTH),x=K.getParameter(G.UNPACK_IMAGE_HEIGHT),S=K.getParameter(G.UNPACK_SKIP_PIXELS),C=K.getParameter(G.UNPACK_SKIP_ROWS),w=K.getParameter(G.UNPACK_SKIP_IMAGES);K.pixelStorei(G.UNPACK_ROW_LENGTH,h.width),K.pixelStorei(G.UNPACK_IMAGE_HEIGHT,h.height),K.pixelStorei(G.UNPACK_SKIP_PIXELS,l),K.pixelStorei(G.UNPACK_SKIP_ROWS,u),K.pixelStorei(G.UNPACK_SKIP_IMAGES,d);var T=e.isDataArrayTexture||e.isData3DTexture,E=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){var D=dn.get(e),O=dn.get(t),k=dn.get(D.__renderTarget),A=dn.get(O.__renderTarget);K.bindFramebuffer(G.READ_FRAMEBUFFER,k.__webglFramebuffer),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,A.__webglFramebuffer);for(var j=0;j<c;j++)T&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,dn.get(e).__webglTexture,i,d+j),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,dn.get(t).__webglTexture,a,m+j)),G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.DEPTH_BUFFER_BIT,G.NEAREST);K.bindFramebuffer(G.READ_FRAMEBUFFER,null),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||dn.has(e)){var M=dn.get(e),N=dn.get(t);K.bindFramebuffer(G.READ_FRAMEBUFFER,te),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,ne);for(var P=0;P<c;P++)T?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,M.__webglTexture,i,d+P):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,M.__webglTexture,i),E?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,N.__webglTexture,a,m+P):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,N.__webglTexture,a),i===0?E?G.copyTexSubImage3D(y,a,f,p,m+P,l,u,o,s):G.copyTexSubImage2D(y,a,f,p,l,u,o,s):G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.COLOR_BUFFER_BIT,G.NEAREST);K.bindFramebuffer(G.READ_FRAMEBUFFER,null),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else E?e.isDataTexture||e.isData3DTexture?G.texSubImage3D(y,a,f,p,m,o,s,c,_,v,h.data):t.isCompressedArrayTexture?G.compressedTexSubImage3D(y,a,f,p,m,h.width,h.height,c,_,h.data):G.texSubImage3D(y,a,f,p,m,o,s,c,_,v,h):e.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,_,v,h.data):e.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,a,f,p,h.width,h.height,_,h.data):G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,_,v,h);K.pixelStorei(G.UNPACK_ROW_LENGTH,b),K.pixelStorei(G.UNPACK_IMAGE_HEIGHT,x),K.pixelStorei(G.UNPACK_SKIP_PIXELS,S),K.pixelStorei(G.UNPACK_SKIP_ROWS,C),K.pixelStorei(G.UNPACK_SKIP_IMAGES,w),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&G.generateMipmap(y),K.unbindTexture()},this.initRenderTarget=function(e){dn.get(e).__webglFramebuffer===void 0&&fn.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?fn.setTextureCube(e,0):e.isData3DTexture?fn.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?fn.setTexture2DArray(e,0):fn.setTexture2D(e,0),K.unbindTexture()},this.resetState=function(){ie=re=0,ae=null,K.reset(),ur.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}return u(e,[{key:`coordinateSystem`,get:function(){return si}},{key:`outputColorSpace`,get:function(){return this._outputColorSpace},set:function(e){this._outputColorSpace=e;var t=this.getContext();t.drawingBufferColorSpace=ia._getDrawingBufferColorSpace(e),t.unpackColorSpace=ia._getUnpackColorSpace()}}])}(),dy={guessing:{label:`Guessing +50/−10`,win:50,lose:10},fair:{label:`Fairly sure +100/−40`,win:100,lose:40},certain:{label:`Certain +200/−120`,win:200,lose:120}},fy=[{name:`Deep Forest`,unit:`Island`,sky:0x9fd0ea,grass:5216842,dirt:7031342,tree:2058808,accent:0xc45c26},{name:`Kingdoms`,unit:`Planet`,sky:0xa9c8ea,grass:5939546,dirt:8018490,tree:2976570,accent:0xb0893a},{name:`Desert`,unit:`Mesa`,sky:0xf0d2a0,grass:0xd2b06a,dirt:0xb7844a,tree:7178810,accent:0xc46a2a},{name:`Ice`,unit:`Floe`,sky:0xc9e4f2,grass:0xe8f4f8,dirt:0x9bb4c4,tree:4024952,accent:4882088},{name:`Ocean`,unit:`Atoll`,sky:9357536,grass:4168312,dirt:0xc2a06a,tree:2058840,accent:2781066}],py=[0xd64545,3108827,0xe0a020],Z=b(),my=[{id:`ember`,label:`Ember`,price:40},{id:`lake`,label:`Lake`,price:80},{id:`gold`,label:`Gold`,price:140},{id:`spark`,label:`Spark trail`,price:50},{id:`ribbon`,label:`Ribbon trail`,price:90},{id:`flair-rise`,label:`Rising flair`,price:30},{id:`flair-gold`,label:`Gold flair`,price:60}]}}})})();
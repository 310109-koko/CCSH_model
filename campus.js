(()=>{var be=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var Km=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};function md(e,t,n,i,s){let l=(h,d,u,m,x,g,_=13554128)=>e(t+h,d,u,m,x,g,_),c=s===6;if(i===0){l(0,1.12,.096,n,4.5,.048,6974573),l(0,-.54,.54,n,1.14,1.02,5461335),l(0,.069,.565,n,.1,1.06,8881538),l(0,2.91,.51,n,.1,.95,8223092);for(let h=0;h<5;h++)l(0,.39+.51*h,.127,n,.012,.015,5329237);l(-n/2+.21,1.11,.56,.42,4.46,1.07,7830399),l(0,3.16,.89,n,.45,1.15,10330269),s>=5&&s<=7&&(l(0,3.02,1.53,n,1.15,.19),l(0,3.61,1.53,n,.1,.34,14146266));return}if(c){l(0,1.85,.82,n,3.7,1.49);for(let h=0;h<14;h++)l(0,(h+.5)*3.7/14,1.569,n,.012,.01,10198684);l(0,1.85,1.586,.34,3.7,.04,8621710);for(let h of[-.2,.2])l(h,1.85,1.612,.05,3.7,.07,14146266);if(i===1){l(0,1.46,1.84,.12,1.23,.61,3487802),l(0,1.46,1.86,.14,1.08,.45,9870493);for(let h of[.33,.64])l(0,h,1.69,.31,.22,.22,8488840)}return}let f=s===5||s===7;if(i===1){if(l(0,1.76,.11,n,3.5,.065,3422268),!f)l(0,.48,1.24,n,.96,.16);else{l(0,1.48,.17,n-.53,2.91,.07,4671821),l(0,.04,.77,n,.08,1.38,8946810);for(let h of[-1,1])l(h*(n/2-.16),1.48,.75,.32,2.96,1.16)}l(-n/2+.18,1.85,1.08,.36,3.7,.59),l(0,3.18,1.26,n,.46,.19);return}if(i===2){let h=f?1.52:n-.24,d=f?2:5;l(0,.31,.72,n,.62,1.29),l(0,3.285,.72,n,.83,1.29),l(0,1.745,1.19,h,2.25,.08,6517888),f||l(0,1.22,1.234,h,1.16,.006,9544879);for(let u of[-1,1]){let m=(n-h)/2;l(u*(n-m)/2,1.745,.72,m,2.25,1.29)}for(let u=0;u<=d;u++)l((u/d-.5)*h,1.745,1.261,.066,2.25,.068,14146266);for(let u=0;u<d;u++)l(((u+.5)/d-.5)*h,.85,1.24,h/d-.075,.37,.014,12043206);for(let u of[.64,1.74,2.86])l(0,u,1.279,h,.055,.075,14146266);l(0,.6,1.32,h+.15,.077,.28,14146266);return}l(0,1.78,.11,n,3.5,.065,3422268),l(0,.51,1.24,n,1.02,.19),l(0,1.04,1.24,n,.075,.27,14146266),l(0,1.29,1.24,n,.045,.052,14146266);for(let h=0;h<6;h++)l(n*(h/6-.5),1.18,1.24,.034,.26,.045,14146266);for(let h=0;h<3;h++)l(n*(h/3-.5)+.14,2.24,1.16,.28,2.4,.33)}var gd=be(()=>{});function Qm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function t2(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ia(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function C0(){let e=ia("canvas");return e.style.display="block",e}function Jh(...e){let t="THREE."+e.shift();so?so("log",t,...e):console.log(t,...e)}function R0(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Qt(...e){e=R0(e);let t="THREE."+e.shift();if(so)so("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function ne(...e){e=R0(e);let t="THREE."+e.shift();if(so)so("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function jo(...e){let t=e.join(" ");t in xd||(xd[t]=!0,Qt(...e))}function P0(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function wr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[e&255]+Bn[e>>8&255]+Bn[e>>16&255]+Bn[e>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[n&63|128]+Bn[n>>8&255]+"-"+Bn[n>>16&255]+Bn[n>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function me(e,t,n){return Math.max(t,Math.min(n,e))}function $h(e,t){return(e%t+t)%t}function e2(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function n2(e,t,n){return e!==t?(n-e)/(t-e):0}function $o(e,t,n){return(1-n)*e+n*t}function i2(e,t,n,i){return $o(e,t,1-Math.exp(-n*i))}function s2(e,t=1){return t-Math.abs($h(e,t*2)-t)}function r2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function o2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function a2(e,t){return e+Math.floor(Math.random()*(t-e+1))}function l2(e,t){return e+Math.random()*(t-e)}function c2(e){return e*(.5-Math.random())}function f2(e){e!==void 0&&(_d=e);let t=_d+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function h2(e){return e*Jo}function u2(e){return e*ro}function d2(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function p2(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Kh(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function m2(e,t,n,i,s){let r=Math.cos,a=Math.sin,o=r(n/2),l=a(n/2),c=r((t+i)/2),f=a((t+i)/2),h=r((t-i)/2),d=a((t-i)/2),u=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":e.set(o*f,l*h,l*d,o*c);break;case"YZY":e.set(l*d,o*f,l*h,o*c);break;case"ZXZ":e.set(l*h,l*d,o*f,o*c);break;case"XZX":e.set(o*f,l*m,l*u,o*c);break;case"YXY":e.set(l*u,o*f,l*m,o*c);break;case"ZYZ":e.set(l*m,l*u,o*f,o*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qh(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function L0(e,t){if(t.constructor===Float32Array)return e;let n=Qh(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function D0(e,t){if(t.constructor===Float32Array)return e;let n=Qh(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}function g2(){let e={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=eo(s.r),s.g=eo(s.g),s.b=eo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[ea]:{primaries:t,whitePoint:i,transfer:na,toXYZ:vd,fromXYZ:Md,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:vd,fromXYZ:Md,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),e}function ws(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function eo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function Zf(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ql.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}function $f(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}function rh(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){hr.fromArray(e,r);let o=s.x*Math.abs(hr.x)+s.y*Math.abs(hr.y)+s.z*Math.abs(hr.z),l=t.dot(hr),c=n.dot(hr),f=i.dot(hr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}function L2(e,t,n,i,s,r,a,o){let l;if(t.side===Dn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ys,o),l===null)return null;El.copy(o),El.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(El);return c<n.near||c>n.far?null:{distance:c,point:El.clone(),object:e}}function Al(e,t,n,i,s,r,a,o,l,c){e.getVertexPosition(o,Sl),e.getVertexPosition(l,wl),e.getVertexPosition(c,bl);let f=L2(e,t,n,i,Sl,wl,bl,Ld);if(f){let h=new O;ks.getBarycoord(Ld,Sl,wl,bl,h),s&&(f.uv=ks.getInterpolatedAttribute(s,o,l,c,h,new yt)),r&&(f.uv1=ks.getInterpolatedAttribute(r,o,l,c,h,new yt)),a&&(f.normal=ks.getInterpolatedAttribute(a,o,l,c,h,new O),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};ks.getNormal(Sl,wl,bl,d.normal),f.face=d,f.barycoord=h}return f}function tu(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let d=(a-r)/c-(o-r)/(c+f)+(o-a)/f,u=(o-a)/f-(l-a)/(f+h)+(l-o)/h;d*=f,u*=f,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}function Bd(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function U2(e,t){let n=1-e;return n*n*t}function F2(e,t){return 2*(1-e)*e*t}function O2(e,t){return e*e*t}function Ko(e,t,n,i){return U2(e,t)+F2(e,n)+O2(e,i)}function B2(e,t){let n=1-e;return n*n*n*t}function z2(e,t){let n=1-e;return 3*n*n*e*t}function k2(e,t){return 3*(1-e)*e*e*t}function G2(e,t){return e*e*e*t}function Qo(e,t,n,i,s){return B2(e,t)+z2(e,n)+k2(e,i)+G2(e,s)}function V2(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=U0(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Y2(e,t,r,n)),e.length>80*n){o=e[0],l=e[1];let f=o,h=l;for(let d=n;d<s;d+=n){let u=e[d],m=e[d+1];u<o&&(o=u),m<l&&(l=m),u>f&&(f=u),m>h&&(h=m)}c=Math.max(f-o,h-l),c=c!==0?32767/c:0}return Ma(r,a,n,o,l,c,0),a}function U0(e,t,n,i,s){let r;if(s===s3(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=zd(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=zd(a/i|0,e[a],e[a+1],r);return r&&uo(r,r.next)&&(wa(r),r=r.next),r}function mr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(uo(n,n.next)||en(n.prev,n,n.next)===0)){if(wa(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Ma(e,t,n,i,s,r,a){if(!e)return;!a&&r&&K2(e,i,s,r);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(r?W2(e,i,s,r):H2(e)){t.push(l.i,e.i,c.i),wa(e),e=c.next,o=c.next;continue}if(e=c,e===o){a?a===1?(e=X2(mr(e),t),Ma(e,t,n,i,s,r,2)):a===2&&q2(e,t,n,i,s,r):Ma(mr(e),t,n,i,s,r,1);break}}}function H2(e){let t=e.prev,n=e,i=e.next;if(en(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,f=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=f&&m.x<=d&&m.y>=h&&m.y<=u&&Zo(s,o,r,l,a,c,m.x,m.y)&&en(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function W2(e,t,n,i){let s=e.prev,r=e,a=e.next;if(en(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,h=r.y,d=a.y,u=Math.min(o,l,c),m=Math.min(f,h,d),x=Math.max(o,l,c),g=Math.max(f,h,d),_=yh(u,m,t,n,i),v=yh(x,g,t,n,i),T=e.prevZ,p=e.nextZ;for(;T&&T.z>=_&&p&&p.z<=v;){if(T.x>=u&&T.x<=x&&T.y>=m&&T.y<=g&&T!==s&&T!==a&&Zo(o,f,l,h,c,d,T.x,T.y)&&en(T.prev,T,T.next)>=0||(T=T.prevZ,p.x>=u&&p.x<=x&&p.y>=m&&p.y<=g&&p!==s&&p!==a&&Zo(o,f,l,h,c,d,p.x,p.y)&&en(p.prev,p,p.next)>=0))return!1;p=p.nextZ}for(;T&&T.z>=_;){if(T.x>=u&&T.x<=x&&T.y>=m&&T.y<=g&&T!==s&&T!==a&&Zo(o,f,l,h,c,d,T.x,T.y)&&en(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;p&&p.z<=v;){if(p.x>=u&&p.x<=x&&p.y>=m&&p.y<=g&&p!==s&&p!==a&&Zo(o,f,l,h,c,d,p.x,p.y)&&en(p.prev,p,p.next)>=0)return!1;p=p.nextZ}return!0}function X2(e,t){let n=e;do{let i=n.prev,s=n.next.next;!uo(i,s)&&O0(i,n,n.next,s)&&Sa(i,s)&&Sa(s,i)&&(t.push(i.i,n.i,s.i),wa(n),wa(n.next),n=e=s),n=n.next}while(n!==e);return mr(n)}function q2(e,t,n,i,s,r){let a=e;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&e3(a,o)){let l=B0(a,o);a=mr(a,a.next),l=mr(l,l.next),Ma(a,t,n,i,s,r,0),Ma(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Y2(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=U0(e,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(t3(c))}s.sort(Z2);for(let r=0;r<s.length;r++)n=j2(s[r],n);return n}function Z2(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function j2(e,t){let n=J2(e,t);if(!n)return t;let i=B0(n,e);return mr(i,i.next),mr(n,n.next)}function J2(e,t){let n=t,i=e.x,s=e.y,r=-1/0,a;if(uo(e,n))return n;do{if(uo(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let h=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>r&&(r=h,a=n.x<n.next.x?n:n.next,h===i))return a}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&F0(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let h=Math.abs(s-n.y)/(i-n.x);Sa(n,e)&&(h<f||h===f&&(n.x>a.x||n.x===a.x&&$2(a,n)))&&(a=n,f=h)}n=n.next}while(n!==o);return a}function $2(e,t){return en(e.prev,e,t.prev)<0&&en(t.next,e,e.next)<0}function K2(e,t,n,i){let s=e;do s.z===0&&(s.z=yh(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Q2(s)}function Q2(e){let t,n=1;do{let i=e,s;e=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:e=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(t>1);return e}function yh(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function t3(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function F0(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Zo(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&F0(e,t,n,i,s,r,a,o)}function e3(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!n3(e,t)&&(Sa(e,t)&&Sa(t,e)&&i3(e,t)&&(en(e.prev,e,t.prev)||en(e,t.prev,t))||uo(e,t)&&en(e.prev,e,e.next)>0&&en(t.prev,t,t.next)>0)}function en(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function uo(e,t){return e.x===t.x&&e.y===t.y}function O0(e,t,n,i){let s=Il(en(e,t,n)),r=Il(en(e,t,i)),a=Il(en(n,i,e)),o=Il(en(n,i,t));return!!(s!==r&&a!==o||s===0&&Pl(e,n,t)||r===0&&Pl(e,i,t)||a===0&&Pl(n,e,i)||o===0&&Pl(n,t,i))}function Pl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Il(e){return e>0?1:e<0?-1:0}function n3(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&O0(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Sa(e,t){return en(e.prev,e,e.next)<0?en(e,t,e.next)>=0&&en(e,e.prev,t)>=0:en(e,t,e.prev)<0||en(e,e.next,t)<0}function i3(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function B0(e,t){let n=vh(e.i,e.x,e.y),i=vh(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function zd(e,t,n,i){let s=vh(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function wa(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function vh(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s3(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}function kd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Gd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}function o3(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}function a3(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}function br(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Vd(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(Vd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Wn(e){let t={};for(let n=0;n<e.length;n++){let i=br(e[n]);for(let s in i)t[s]=i[s]}return t}function Vd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function l3(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function eu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}function Kr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Ll(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function k0(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function h3(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function u3(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=k0(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=h3(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Hd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Wd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}function su(e,t,n,i){let s=M3(i);switch(n){case Wh:return e*t;case Sc:return e*t/s.components*s.byteLength;case wc:return e*t/s.components*s.byteLength;case Zs:return e*t*2/s.components*s.byteLength;case bc:return e*t*2/s.components*s.byteLength;case Xh:return e*t*3/s.components*s.byteLength;case Zi:return e*t*4/s.components*s.byteLength;case Tc:return e*t*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Fa:case Oa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ac:case Rc:return Math.max(e,16)*Math.max(t,8)/4;case Ec:case Cc:return Math.max(e,8)*Math.max(t,8)/2;case Pc:case Ic:case Dc:case Nc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Lc:case Ba:case Uc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case zc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case kc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case qc:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case jc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Jc:case $c:case Kc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Qc:case tf:return Math.ceil(e/4)*Math.ceil(t/4)*8;case za:case ef:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function M3(e){switch(e){case ii:case kh:return{byteLength:1,components:1};case yo:case Gh:case Yi:return{byteLength:2,components:1};case vc:case Mc:return{byteLength:2,components:4};case qi:case yc:case Li:return{byteLength:4,components:1};case Vh:case Hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var jd,Eh,Jd,_r,$d,go,Ys,Dn,Hn,yr,xo,Ah,Ch,Rh,Kd,vr,Qd,t0,e0,n0,i0,s0,r0,o0,Ph,Ih,a0,l0,c0,f0,h0,u0,d0,p0,m0,Ol,Bl,zl,no,kl,Gl,Vl,Hl,mc,g0,x0,cs,Lh,Dh,Nh,Uh,Fh,Oh,Bh,zh,Mr,_o,gc,xc,Gs,ns,Wl,En,_0,Da,jn,_c,gi,ii,kh,Gh,yo,yc,qi,Li,Yi,vc,Mc,Sr,Vh,Hh,Wh,Xh,Zi,bs,As,Sc,wc,Zs,bc,Tc,Na,Ua,Fa,Oa,Ec,Ac,Cc,Rc,Pc,Ic,Lc,Dc,Nc,Ba,Uc,Fc,Oc,Bc,zc,kc,Gc,Vc,Hc,Wc,Xc,qc,Yc,Zc,jc,Jc,$c,Kc,Qc,tf,za,ef,ta,Xl,Ul,mh,gh,xh,_h,y0,ka,v0,Cs,Ae,ea,na,Ce,Fl,M0,S0,w0,b0,qh,T0,E0,Yh,Zh,A0,jh,Ci,io,xd,so,I0,ss,Bn,_d,Jo,ro,nf,yt,Gn,O,qf,yd,oe,Yf,vd,Md,Me,Gr,ql,x2,oo,_2,jf,Jn,je,Yl,ui,sa,Zl,fe,Vr,Gi,y2,v2,Us,ul,fi,Sd,wd,Ri,ra,M2,bd,Hr,xs,dl,Vo,S2,w2,Td,Ed,Ad,Cd,b2,Wr,Jf,Vn,Ss,T2,ao,N0,Fs,pl,jt,zn,oa,aa,Vi,_s,Kf,ys,Xr,qr,Rd,Qf,th,eh,nh,ih,sh,ks,rs,vs,Hi,ml,Yr,Zr,jr,Os,Bs,fr,Ho,gl,xl,hr,mn,_l,E2,Xi,la,ca,ee,A2,Wo,oh,Vs,C2,Ai,ah,Jr,hi,Xo,Tn,rn,lh,R2,P2,Wi,I2,Ts,Ms,ch,yl,vl,jl,gn,Pd,ur,Ml,Id,Sl,wl,bl,fh,Tl,Ld,El,Rt,fa,ha,$r,Dd,Cl,Nd,D2,qo,Yo,os,dr,N2,Rl,Hs,Ud,Jl,ua,Je,Es,da,pa,te,ma,ue,$l,di,lo,Kl,Fd,Od,hh,uh,dh,co,ga,Ql,xa,fo,_a,ya,va,tc,ho,pr,$n,Mh,is,Pi,r3,ba,Ta,qe,Ea,po,as,ni,gr,z0,c3,f3,Ii,ec,Gt,Aa,nc,ic,Ws,sc,rc,oc,ac,pi,Xs,lc,cc,fc,Ca,qs,hc,uc,G0,dc,mo,Ra,ph,Xd,qd,Pa,Dl,Nl,es,Ia,zs,Yd,Zd,kn,Sh,mi,xr,wh,La,Qr,to,ls,pc,nu,d3,iu,p3,m3,g3,x3,_3,y3,v3,bh,Xe,H_,Th,ru=be(()=>{jd=0,Eh=1,Jd=2,_r=1,$d=2,go=3,Ys=0,Dn=1,Hn=2,yr=0,xo=1,Ah=2,Ch=3,Rh=4,Kd=5,vr=100,Qd=101,t0=102,e0=103,n0=104,i0=200,s0=201,r0=202,o0=203,Ph=204,Ih=205,a0=206,l0=207,c0=208,f0=209,h0=210,u0=211,d0=212,p0=213,m0=214,Ol=0,Bl=1,zl=2,no=3,kl=4,Gl=5,Vl=6,Hl=7,mc=0,g0=1,x0=2,cs=0,Lh=1,Dh=2,Nh=3,Uh=4,Fh=5,Oh=6,Bh=7,zh=300,Mr=301,_o=302,gc=303,xc=304,Gs=1e3,ns=1001,Wl=1002,En=1003,_0=1004,Da=1005,jn=1006,_c=1007,gi=1008,ii=1009,kh=1010,Gh=1011,yo=1012,yc=1013,qi=1014,Li=1015,Yi=1016,vc=1017,Mc=1018,Sr=1020,Vh=35902,Hh=35899,Wh=1021,Xh=1022,Zi=1023,bs=1026,As=1027,Sc=1028,wc=1029,Zs=1030,bc=1031,Tc=1033,Na=33776,Ua=33777,Fa=33778,Oa=33779,Ec=35840,Ac=35841,Cc=35842,Rc=35843,Pc=36196,Ic=37492,Lc=37496,Dc=37488,Nc=37489,Ba=37490,Uc=37491,Fc=37808,Oc=37809,Bc=37810,zc=37811,kc=37812,Gc=37813,Vc=37814,Hc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,Zc=37820,jc=37821,Jc=36492,$c=36494,Kc=36495,Qc=36283,tf=36284,za=36285,ef=36286,ta=2300,Xl=2301,Ul=2302,mh=2303,gh=2400,xh=2401,_h=2402,y0=3200,ka=0,v0=1,Cs="",Ae="srgb",ea="srgb-linear",na="linear",Ce="srgb",Fl=7680,M0=519,S0=512,w0=513,b0=514,qh=515,T0=516,E0=517,Yh=518,Zh=519,A0=35044,jh="300 es",Ci=2e3,io=2001;xd={},so=null;I0={[Ol]:Ol,[zl]:Vl,[kl]:kl,[no]:Gl,[Bl]:Bl,[Vl]:zl,[Hl]:Hl,[Gl]:no},ss=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_d=1234567,Jo=Math.PI/180,ro=180/Math.PI;nf={DEG2RAD:Jo,RAD2DEG:ro,generateUUID:wr,clamp:me,euclideanModulo:$h,mapLinear:e2,inverseLerp:n2,lerp:$o,damp:i2,pingpong:s2,smoothstep:r2,smootherstep:o2,randInt:a2,randFloat:l2,randFloatSpread:c2,seededRandom:f2,degToRad:h2,radToDeg:u2,isPowerOfTwo:d2,ceilPowerOfTwo:p2,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:m2,normalize:D0,denormalize:L0},yt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=me(this.x,t.x,n.x),this.y=me(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=me(this.x,t,n),this.y=me(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],d=r[a+0],u=r[a+1],m=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==u||f!==m){let g=l*d+c*u+f*m+h*x;g<0&&(d=-d,u=-u,m=-m,x=-x,g=-g);let _=1-o;if(g<.9995){let v=Math.acos(g),T=Math.sin(v);_=Math.sin(_*v)/T,o=Math.sin(o*v)/T,l=l*_+d*o,c=c*_+u*o,f=f*_+m*o,h=h*_+x*o}else{l=l*_+d*o,c=c*_+u*o,f=f*_+m*o,h=h*_+x*o;let v=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=v,c*=v,f*=v,h*=v}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=h}static multiplyQuaternionsFlat(t,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[n]=o*m+f*h+l*u-c*d,t[n+1]=l*m+f*d+c*h-o*u,t[n+2]=c*m+f*u+o*d-l*h,t[n+3]=f*m-o*h-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),h=o(r/2),d=l(i/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*f*h+c*u*m,this._y=c*u*h-d*f*m,this._z=c*f*m+d*u*h,this._w=c*f*h-d*u*m;break;case"YXZ":this._x=d*f*h+c*u*m,this._y=c*u*h-d*f*m,this._z=c*f*m-d*u*h,this._w=c*f*h+d*u*m;break;case"ZXY":this._x=d*f*h-c*u*m,this._y=c*u*h+d*f*m,this._z=c*f*m+d*u*h,this._w=c*f*h-d*u*m;break;case"ZYX":this._x=d*f*h-c*u*m,this._y=c*u*h+d*f*m,this._z=c*f*m-d*u*h,this._w=c*f*h+d*u*m;break;case"YZX":this._x=d*f*h+c*u*m,this._y=c*u*h+d*f*m,this._z=c*f*m-d*u*h,this._w=c*f*h-d*u*m;break;case"XZY":this._x=d*f*h-c*u*m,this._y=c*u*h-d*f*m,this._z=c*f*m+d*u*h,this._w=c*f*h+d*u*m;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],f=n[6],h=n[10],d=i+o+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>h){let u=2*Math.sqrt(1+i-o-h);this._w=(f-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>h){let u=2*Math.sqrt(1+o-i-h);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+h-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(yd.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(yd.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),f=2*(o*n-r*s),h=2*(r*i-a*n);return this.x=n+l*c+a*h-o*f,this.y=i+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=me(this.x,t.x,n.x),this.y=me(this.y,t.y,n.y),this.z=me(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=me(this.x,t,n),this.y=me(this.y,t,n),this.z=me(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qf.copy(this).projectOnVector(t),this.sub(qf)}reflect(t){return this.sub(qf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qf=new O,yd=new Gn,oe=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c)}set(t,n,i,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],h=i[7],d=i[2],u=i[5],m=i[8],x=s[0],g=s[3],_=s[6],v=s[1],T=s[4],p=s[7],w=s[2],b=s[5],M=s[8];return r[0]=a*x+o*v+l*w,r[3]=a*g+o*T+l*b,r[6]=a*_+o*p+l*M,r[1]=c*x+f*v+h*w,r[4]=c*g+f*T+h*b,r[7]=c*_+f*p+h*M,r[2]=d*x+u*v+m*w,r[5]=d*g+u*T+m*b,r[8]=d*_+u*p+m*M,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*a*f-n*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,d=o*l-f*r,u=c*r-a*l,m=n*h+i*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(s*c-f*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(f*n-s*l)*x,t[5]=(s*r-o*n)*x,t[6]=u*x,t[7]=(i*l-c*n)*x,t[8]=(a*n-i*r)*x,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(t,n){return jo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yf.makeScale(t,n)),this}rotate(t){return jo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yf.makeRotation(-t)),this}translate(t,n){return jo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yf.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yf=new oe,vd=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Me=g2();ql=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gr===void 0&&(Gr=ia("canvas")),Gr.width=t.width,Gr.height=t.height;let s=Gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Gr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=ia("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ws(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ws(n[i]/255)*255):n[i]=ws(n[i]);return{data:n,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},x2=0,oo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x2++}),this.uuid=wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zf(s[a].image)):r.push(Zf(s[a]))}else r=Zf(s);i.url=r}return n||(t.images[this.uuid]=i),i}};_2=0,jf=new O,Jn=class e extends ss{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=ns,s=ns,r=jn,a=gi,o=Zi,l=ii,c=e.DEFAULT_ANISOTROPY,f=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_2++}),this.uuid=wr(),this.name="",this.source=new oo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jf).x}get height(){return this.source.getSize(jf).y}get depth(){return this.source.getSize(jf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Qt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Qt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case Wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case Wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=zh;Jn.DEFAULT_ANISOTROPY=1;je=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],d=l[1],u=l[5],m=l[9],x=l[2],g=l[6],_=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let T=(c+1)/2,p=(u+1)/2,w=(_+1)/2,b=(f+d)/4,M=(h+x)/4,S=(m+g)/4;return T>p&&T>w?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=b/i,r=M/i):p>w?p<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(p),i=b/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=M/r,s=S/r),this.set(i,s,r,n),this}let v=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-x)/v,this.z=(d-f)/v,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=me(this.x,t.x,n.x),this.y=me(this.y,t.y,n.y),this.z=me(this.z,t.z,n.z),this.w=me(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=me(this.x,t,n),this.y=me(this.y,t,n),this.z=me(this.z,t,n),this.w=me(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends ss{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new je(0,0,t,n),this.scissorTest=!1,this.viewport=new je(0,0,t,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Jn({width:t,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new oo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends Yl{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},sa=class extends Jn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Zl=class extends Jn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},fe=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,r,a,o,l,c,f,h,d,u,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,c,f,h,d,u,m,x,g)}set(t,n,i,s,r,a,o,l,c,f,h,d,u,m,x,g){let _=this.elements;return _[0]=t,_[4]=n,_[8]=i,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=f,_[10]=h,_[14]=d,_[3]=u,_[7]=m,_[11]=x,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Vr.setFromMatrixColumn(t,0).length(),r=1/Vr.setFromMatrixColumn(t,1).length(),a=1/Vr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*f,u=a*h,m=o*f,x=o*h;n[0]=l*f,n[4]=-l*h,n[8]=c,n[1]=u+m*c,n[5]=d-x*c,n[9]=-o*l,n[2]=x-d*c,n[6]=m+u*c,n[10]=a*l}else if(t.order==="YXZ"){let d=l*f,u=l*h,m=c*f,x=c*h;n[0]=d+x*o,n[4]=m*o-u,n[8]=a*c,n[1]=a*h,n[5]=a*f,n[9]=-o,n[2]=u*o-m,n[6]=x+d*o,n[10]=a*l}else if(t.order==="ZXY"){let d=l*f,u=l*h,m=c*f,x=c*h;n[0]=d-x*o,n[4]=-a*h,n[8]=m+u*o,n[1]=u+m*o,n[5]=a*f,n[9]=x-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(t.order==="ZYX"){let d=a*f,u=a*h,m=o*f,x=o*h;n[0]=l*f,n[4]=m*c-u,n[8]=d*c+x,n[1]=l*h,n[5]=x*c+d,n[9]=u*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,m=o*l,x=o*c;n[0]=l*f,n[4]=x-d*h,n[8]=m*h+u,n[1]=h,n[5]=a*f,n[9]=-o*f,n[2]=-c*f,n[6]=u*h+m,n[10]=d-x*h}else if(t.order==="XZY"){let d=a*l,u=a*c,m=o*l,x=o*c;n[0]=l*f,n[4]=-h,n[8]=c*f,n[1]=d*h+x,n[5]=a*f,n[9]=u*h-m,n[2]=m*h-u,n[6]=o*f,n[10]=x*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(y2,t,v2)}lookAt(t,n,i){let s=this.elements;return fi.subVectors(t,n),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Us.crossVectors(i,fi),Us.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Us.crossVectors(i,fi)),Us.normalize(),ul.crossVectors(fi,Us),s[0]=Us.x,s[4]=ul.x,s[8]=fi.x,s[1]=Us.y,s[5]=ul.y,s[9]=fi.y,s[2]=Us.z,s[6]=ul.z,s[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],h=i[5],d=i[9],u=i[13],m=i[2],x=i[6],g=i[10],_=i[14],v=i[3],T=i[7],p=i[11],w=i[15],b=s[0],M=s[4],S=s[8],R=s[12],E=s[1],C=s[5],A=s[9],k=s[13],N=s[2],W=s[6],z=s[10],D=s[14],X=s[3],V=s[7],J=s[11],j=s[15];return r[0]=a*b+o*E+l*N+c*X,r[4]=a*M+o*C+l*W+c*V,r[8]=a*S+o*A+l*z+c*J,r[12]=a*R+o*k+l*D+c*j,r[1]=f*b+h*E+d*N+u*X,r[5]=f*M+h*C+d*W+u*V,r[9]=f*S+h*A+d*z+u*J,r[13]=f*R+h*k+d*D+u*j,r[2]=m*b+x*E+g*N+_*X,r[6]=m*M+x*C+g*W+_*V,r[10]=m*S+x*A+g*z+_*J,r[14]=m*R+x*k+g*D+_*j,r[3]=v*b+T*E+p*N+w*X,r[7]=v*M+T*C+p*W+w*V,r[11]=v*S+T*A+p*z+w*J,r[15]=v*R+T*k+p*D+w*j,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],d=t[10],u=t[14],m=t[3],x=t[7],g=t[11],_=t[15],v=l*u-c*d,T=o*u-c*h,p=o*d-l*h,w=a*u-c*f,b=a*d-l*f,M=a*h-o*f;return n*(x*v-g*T+_*p)-i*(m*v-g*w+_*b)+s*(m*T-x*w+_*M)-r*(m*p-x*b+g*M)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return n*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],d=t[10],u=t[11],m=t[12],x=t[13],g=t[14],_=t[15],v=n*o-i*a,T=n*l-s*a,p=n*c-r*a,w=i*l-s*o,b=i*c-r*o,M=s*c-r*l,S=f*x-h*m,R=f*g-d*m,E=f*_-u*m,C=h*g-d*x,A=h*_-u*x,k=d*_-u*g,N=v*k-T*A+p*C+w*E-b*R+M*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/N;return t[0]=(o*k-l*A+c*C)*W,t[1]=(s*A-i*k-r*C)*W,t[2]=(x*M-g*b+_*w)*W,t[3]=(d*b-h*M-u*w)*W,t[4]=(l*E-a*k-c*R)*W,t[5]=(n*k-s*E+r*R)*W,t[6]=(g*p-m*M-_*T)*W,t[7]=(f*M-d*p+u*T)*W,t[8]=(a*A-o*E+c*S)*W,t[9]=(i*E-n*A-r*S)*W,t[10]=(m*b-x*p+_*v)*W,t[11]=(h*p-f*b-u*v)*W,t[12]=(o*R-a*C-l*S)*W,t[13]=(n*C-i*R+s*S)*W,t[14]=(x*T-m*w-g*v)*W,t[15]=(f*w-h*T+d*v)*W,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,f=a+a,h=o+o,d=r*c,u=r*f,m=r*h,x=a*f,g=a*h,_=o*h,v=l*c,T=l*f,p=l*h,w=i.x,b=i.y,M=i.z;return s[0]=(1-(x+_))*w,s[1]=(u+p)*w,s[2]=(m-T)*w,s[3]=0,s[4]=(u-p)*b,s[5]=(1-(d+_))*b,s[6]=(g+v)*b,s[7]=0,s[8]=(m+T)*M,s[9]=(g-v)*M,s[10]=(1-(d+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Vr.set(s[0],s[1],s[2]).length(),o=Vr.set(s[4],s[5],s[6]).length(),l=Vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gi.copy(this);let c=1/a,f=1/o,h=1/l;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=f,Gi.elements[5]*=f,Gi.elements[6]*=f,Gi.elements[8]*=h,Gi.elements[9]*=h,Gi.elements[10]*=h,n.setFromRotationMatrix(Gi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,n,i,s,r,a,o=Ci,l=!1){let c=this.elements,f=2*r/(n-t),h=2*r/(i-s),d=(n+t)/(n-t),u=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Ci)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===io)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,a,o=Ci,l=!1){let c=this.elements,f=2/(n-t),h=2/(i-s),d=-(n+t)/(n-t),u=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Ci)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===io)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Vr=new O,Gi=new fe,y2=new O(0,0,0),v2=new O(1,1,1),Us=new O,ul=new O,fi=new O,Sd=new fe,wd=new Gn,Ri=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],d=s[6],u=s[10];switch(n){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sd,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return wd.setFromEuler(this),this.setFromQuaternion(wd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},M2=0,bd=new O,Hr=new Gn,xs=new fe,dl=new O,Vo=new O,S2=new O,w2=new Gn,Td=new O(1,0,0),Ed=new O(0,1,0),Ad=new O(0,0,1),Cd={type:"added"},b2={type:"removed"},Wr={type:"childadded",child:null},Jf={type:"childremoved",child:null},Vn=class e extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M2++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new O,n=new Ri,i=new Gn,s=new O(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new oe}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Hr.setFromAxisAngle(t,n),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(t,n){return Hr.setFromAxisAngle(t,n),this.quaternion.premultiply(Hr),this}rotateX(t){return this.rotateOnAxis(Td,t)}rotateY(t){return this.rotateOnAxis(Ed,t)}rotateZ(t){return this.rotateOnAxis(Ad,t)}translateOnAxis(t,n){return bd.copy(t).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Td,t)}translateY(t){return this.translateOnAxis(Ed,t)}translateZ(t){return this.translateOnAxis(Ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?dl.copy(t):dl.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Vo,dl,this.up):xs.lookAt(dl,Vo,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(xs),this.quaternion.premultiply(Hr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cd),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(b2),Jf.child=t,this.dispatchEvent(Jf),Jf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cd),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,t,S2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,w2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(n){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Vn.DEFAULT_UP=new O(0,1,0);Vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ss=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},T2={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ss,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ss,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ss,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=n.getJointPose(x,i),_=this._getHandJoint(c,x);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=f.position.distanceTo(h.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Ss;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},N0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},pl={h:0,s:0,l:0};jt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=Me.workingColorSpace){return this.r=t,this.g=n,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=Me.workingColorSpace){if(t=$h(t,1),n=me(n,0,1),i=me(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=$f(a,r,t+1/3),this.g=$f(a,r,t),this.b=$f(a,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,n=Ae){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Ae){let i=N0[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}copyLinearToSRGB(t){return this.r=eo(t.r),this.g=eo(t.g),this.b=eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return Me.workingToColorSpace(zn.copy(this),t),Math.round(me(zn.r*255,0,255))*65536+Math.round(me(zn.g*255,0,255))*256+Math.round(me(zn.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Me.workingColorSpace){Me.workingToColorSpace(zn.copy(this),n);let i=zn.r,s=zn.g,r=zn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=Me.workingColorSpace){return Me.workingToColorSpace(zn.copy(this),n),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=Ae){Me.workingToColorSpace(zn.copy(this),t);let n=zn.r,i=zn.g,s=zn.b;return t!==Ae?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Fs),this.setHSL(Fs.h+t,Fs.s+n,Fs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Fs),t.getHSL(pl);let i=$o(Fs.h,pl.h,n),s=$o(Fs.s,pl.s,n),r=$o(Fs.l,pl.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new jt;jt.NAMES=N0;oa=class e{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=n}clone(){return new e(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},aa=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Vi=new O,_s=new O,Kf=new O,ys=new O,Xr=new O,qr=new O,Rd=new O,Qf=new O,th=new O,eh=new O,nh=new je,ih=new je,sh=new je,ks=class e{constructor(t=new O,n=new O,i=new O){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Vi.subVectors(t,n),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){Vi.subVectors(s,n),_s.subVectors(i,n),Kf.subVectors(t,n);let a=Vi.dot(Vi),o=Vi.dot(_s),l=Vi.dot(Kf),c=_s.dot(_s),f=_s.dot(Kf),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(c*l-o*f)*d,m=(a*f-o*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(t,n,i,s,r,a,o,l){return this.getBarycoord(t,n,i,s,ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ys.x),l.addScaledVector(a,ys.y),l.addScaledVector(o,ys.z),l)}static getInterpolatedAttribute(t,n,i,s,r,a){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(t,n),ih.fromBufferAttribute(t,i),sh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nh,r.x),a.addScaledVector(ih,r.y),a.addScaledVector(sh,r.z),a}static isFrontFacing(t,n,i,s){return Vi.subVectors(i,n),_s.subVectors(t,n),Vi.cross(_s).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),Vi.cross(_s).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,a,o;Xr.subVectors(s,i),qr.subVectors(r,i),Qf.subVectors(t,i);let l=Xr.dot(Qf),c=qr.dot(Qf);if(l<=0&&c<=0)return n.copy(i);th.subVectors(t,s);let f=Xr.dot(th),h=qr.dot(th);if(f>=0&&h<=f)return n.copy(s);let d=l*h-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),n.copy(i).addScaledVector(Xr,a);eh.subVectors(t,r);let u=Xr.dot(eh),m=qr.dot(eh);if(m>=0&&u<=m)return n.copy(r);let x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(qr,o);let g=f*m-u*h;if(g<=0&&h-f>=0&&u-m>=0)return Rd.subVectors(r,s),o=(h-f)/(h-f+(u-m)),n.copy(s).addScaledVector(Rd,o);let _=1/(g+x+d);return a=x*_,o=d*_,n.copy(i).addScaledVector(Xr,a).addScaledVector(qr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rs=class{constructor(t=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Hi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Hi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Hi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hi):Hi.fromBufferAttribute(r,a),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ml.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ml.copy(i.boundingBox)),ml.applyMatrix4(t.matrixWorld),this.union(ml)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ho),gl.subVectors(this.max,Ho),Yr.subVectors(t.a,Ho),Zr.subVectors(t.b,Ho),jr.subVectors(t.c,Ho),Os.subVectors(Zr,Yr),Bs.subVectors(jr,Zr),fr.subVectors(Yr,jr);let n=[0,-Os.z,Os.y,0,-Bs.z,Bs.y,0,-fr.z,fr.y,Os.z,0,-Os.x,Bs.z,0,-Bs.x,fr.z,0,-fr.x,-Os.y,Os.x,0,-Bs.y,Bs.x,0,-fr.y,fr.x,0];return!rh(n,Yr,Zr,jr,gl)||(n=[1,0,0,0,1,0,0,0,1],!rh(n,Yr,Zr,jr,gl))?!1:(xl.crossVectors(Os,Bs),n=[xl.x,xl.y,xl.z],rh(n,Yr,Zr,jr,gl))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vs=[new O,new O,new O,new O,new O,new O,new O,new O],Hi=new O,ml=new rs,Yr=new O,Zr=new O,jr=new O,Os=new O,Bs=new O,fr=new O,Ho=new O,gl=new O,xl=new O,hr=new O;mn=new O,_l=new yt,E2=0,Xi=class extends ss{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E2++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=A0,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=t!==void 0?Qh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)_l.fromBufferAttribute(this,n),_l.applyMatrix3(t),this.setXY(n,_l.x,_l.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix3(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix4(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)mn.fromBufferAttribute(this,n),mn.applyNormalMatrix(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)mn.fromBufferAttribute(this,n),mn.transformDirection(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):L0(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):D0(t,this.array)}},la=class extends Xi{constructor(t,n,i){super(new Uint16Array(t),n,i)}},ca=class extends Xi{constructor(t,n,i){super(new Uint32Array(t),n,i)}},ee=class extends Xi{constructor(t,n,i){super(new Float32Array(t),n,i)}},A2=new rs,Wo=new O,oh=new O,Vs=class{constructor(t=new O,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):A2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wo.subVectors(t,this.center);let n=Wo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Wo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wo.copy(t.center).add(oh)),this.expandByPoint(Wo.copy(t.center).sub(oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},C2=0,Ai=new fe,ah=new Vn,Jr=new O,hi=new rs,Xo=new rs,Tn=new O,rn=class e extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C2++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qm(t)?ca:la)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,n,i){return Ai.makeTranslation(t,n,i),this.applyMatrix4(Ai),this}scale(t,n,i){return Ai.makeScale(t,n,i),this.applyMatrix4(Ai),this}lookAt(t){return ah.lookAt(t),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];Xo.setFromBufferAttribute(o),this.morphTargetsRelative?(Tn.addVectors(hi.min,Xo.min),hi.expandByPoint(Tn),Tn.addVectors(hi.max,Xo.max),hi.expandByPoint(Tn)):(hi.expandByPoint(Xo.min),hi.expandByPoint(Xo.max))}hi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Tn));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Tn.fromBufferAttribute(o,c),l&&(Jr.fromBufferAttribute(t,c),Tn.add(Jr)),s=Math.max(s,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Xi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new O,l[R]=new O;let f=new O,h=new O,d=new O,u=new yt,m=new yt,x=new yt,g=new O,_=new O;function v(R,E,C){c[R]=c[E]=c[C]=1,f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,C),u.fromBufferAttribute(r,R),m.fromBufferAttribute(r,E),x.fromBufferAttribute(r,C),h.sub(f),d.sub(f),m.sub(u),x.sub(u);let A=1/(m.x*x.y-x.x*m.y);isFinite(A)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(A),_.copy(d).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(A),o[R].add(g),o[E].add(g),o[C].add(g),l[R].add(_),l[E].add(_),l[C].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,E=T.length;R<E;++R){let C=T[R],A=C.start,k=C.count;for(let N=A,W=A+k;N<W;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let p=new O,w=new O,b=new O,M=new O;function S(R){b.fromBufferAttribute(s,R),M.copy(b);let E=o[R];p.copy(E),p.sub(b.multiplyScalar(b.dot(E))).normalize(),w.crossVectors(M,E);let A=w.dot(l[R])<0?-1:1;a.setXYZW(R,p.x,p.y,p.z,A)}for(let R=0,E=i.count;R<E;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Xi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,f=new O,h=new O;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(n,m),r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=n.count;d<u;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Tn.fromBufferAttribute(t,n),Tn.normalize(),t.setXYZ(n,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,d=new c.constructor(l.length*f),u=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*f;for(let _=0;_<f;_++)d[m++]=c[u++]}return new Xi(d,f,h)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let d=c[f],u=t(d,i);l.push(u)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,d=c.length;h<d;h++){let u=c[h];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let d=0,u=h.length;d<u;d++)f.push(h[d].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},lh=new O,R2=new O,P2=new oe,Wi=class{constructor(t=new O(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=lh.subVectors(i,n).cross(R2.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(lh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||P2.getNormalMatrix(t),s=this.coplanarPoint(lh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},I2=0,Ts=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I2++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=xo,this.side=Ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Ih,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=no,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fl,this.stencilZFail=Fl,this.stencilZPass=Fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Qt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Qt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ms=new O,ch=new O,yl=new O,vl=new O,jl=class{constructor(t=new O,n=new O(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ms)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ms.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ms.copy(this.origin).addScaledVector(this.direction,n),Ms.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){ch.copy(t).add(n).multiplyScalar(.5),yl.copy(n).sub(t).normalize(),vl.copy(this.origin).sub(ch);let r=t.distanceTo(n)*.5,a=-this.direction.dot(yl),o=vl.dot(this.direction),l=-vl.dot(yl),c=vl.lengthSq(),f=Math.abs(1-a*a),h,d,u,m;if(f>0)if(h=a*l-o,d=a*o-l,m=r*f,h>=0)if(d>=-m)if(d<=m){let x=1/f;h*=x,d*=x,u=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ch).addScaledVector(yl,d),u}intersectSphere(t,n){if(t.radius<0)return null;Ms.subVectors(t.center,this.origin);let i=Ms.dot(this.direction),s=Ms.dot(Ms)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,a=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,a=(t.min.y-d.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Ms)!==null}intersectTriangle(t,n,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,d=t.y-a.y,u=t.z-a.z,m=n.x-a.x,x=n.y-a.y,g=n.z-a.z,_=i.x-a.x,v=i.y-a.y,T=i.z-a.z,p=Math.abs(l),w=Math.abs(c),b=Math.abs(f),M,S,R,E,C,A,k,N,W,z,D,X;if(p>=w&&p>=b?(R=l,A=h,W=m,X=_,l>=0?(M=c,S=f,E=d,C=u,k=x,N=g,z=v,D=T):(M=f,S=c,E=u,C=d,k=g,N=x,z=T,D=v)):w>=b?(R=c,A=d,W=x,X=v,c>=0?(M=f,S=l,E=u,C=h,k=g,N=m,z=T,D=_):(M=l,S=f,E=h,C=u,k=m,N=g,z=_,D=T)):(R=f,A=u,W=g,X=T,f>=0?(M=l,S=c,E=h,C=d,k=m,N=x,z=_,D=v):(M=c,S=l,E=d,C=h,k=x,N=m,z=v,D=_)),R===0)return null;let V=M/R,J=S/R,j=1/R,G=E-V*A,Z=C-J*A,tt=k-V*W,y=N-J*W,F=z-V*X,L=D-J*X,B=F*y-L*tt,K=G*L-Z*F,pt=tt*Z-y*G;if(s){if(B<0||K<0||pt<0)return null}else if((B<0||K<0||pt<0)&&(B>0||K>0||pt>0))return null;let lt=B+K+pt;if(lt===0)return null;let ct=j*(B*A+K*W+pt*X);return(lt>0?ct<0:ct>0)?null:this.at(ct/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends Ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pd=new fe,ur=new jl,Ml=new Vs,Id=new O,Sl=new O,wl=new O,bl=new O,fh=new O,Tl=new O,Ld=new O,El=new O,Rt=class extends Vn{constructor(t=new rn,n=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Tl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],h=r[l];f!==0&&(fh.fromBufferAttribute(h,t),a?Tl.addScaledVector(fh,f):Tl.addScaledVector(fh.sub(n),f))}n.add(Tl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(r),ur.copy(t.ray).recast(t.near),!(Ml.containsPoint(ur.origin)===!1&&(ur.intersectSphere(Ml,Id)===null||ur.origin.distanceToSquared(Id)>(t.far-t.near)**2))&&(Pd.copy(r).invert(),ur.copy(t.ray).applyMatrix4(Pd),!(i.boundingBox!==null&&ur.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,ur)))}_computeIntersections(t,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],_=a[g.materialIndex],v=Math.max(g.start,u.start),T=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let p=v,w=T;p<w;p+=3){let b=o.getX(p),M=o.getX(p+1),S=o.getX(p+2);s=Al(this,_,t,i,c,f,h,b,M,S),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=m,_=x;g<_;g+=3){let v=o.getX(g),T=o.getX(g+1),p=o.getX(g+2);s=Al(this,a,t,i,c,f,h,v,T,p),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],_=a[g.materialIndex],v=Math.max(g.start,u.start),T=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let p=v,w=T;p<w;p+=3){let b=p,M=p+1,S=p+2;s=Al(this,_,t,i,c,f,h,b,M,S),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=m,_=x;g<_;g+=3){let v=g,T=g+1,p=g+2;s=Al(this,a,t,i,c,f,h,v,T,p),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};fa=class extends Jn{constructor(t=null,n=1,i=1,s,r,a,o,l,c=En,f=En,h,d){super(null,a,o,l,c,f,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ha=class extends Xi{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$r=new fe,Dd=new fe,Cl=[],Nd=new rs,D2=new fe,qo=new Rt,Yo=new Vs,os=class extends Rt{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new ha(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,D2)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,$r),Nd.copy(t.boundingBox).applyMatrix4($r),this.boundingBox.union(Nd)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,$r),Yo.copy(t.boundingSphere).applyMatrix4($r),this.boundingSphere.union(Yo)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),t.ray.intersectsSphere(Yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),Dd.multiplyMatrices(i,$r),qo.matrixWorld=Dd,qo.raycast(t,Cl);for(let a=0,o=Cl.length;a<o;a++){let l=Cl[a];l.instanceId=r,l.object=this,n.push(l)}Cl.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fa(new Float32Array(s*this.count),s,this.count,Sc,Li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dr=new Vs,N2=new yt(.5,.5),Rl=new O,Hs=class{constructor(t=new Wi,n=new Wi,i=new Wi,s=new Wi,r=new Wi,a=new Wi){this.planes=[t,n,i,s,r,a]}set(t,n,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ci,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],d=r[6],u=r[7],m=r[8],x=r[9],g=r[10],_=r[11],v=r[12],T=r[13],p=r[14],w=r[15];if(s[0].setComponents(c-a,u-f,_-m,w-v).normalize(),s[1].setComponents(c+a,u+f,_+m,w+v).normalize(),s[2].setComponents(c+o,u+h,_+x,w+T).normalize(),s[3].setComponents(c-o,u-h,_-x,w-T).normalize(),i)s[4].setComponents(l,d,g,p).normalize(),s[5].setComponents(c-l,u-d,_-g,w-p).normalize();else if(s[4].setComponents(c-l,u-d,_-g,w-p).normalize(),n===Ci)s[5].setComponents(c+l,u+d,_+g,w+p).normalize();else if(n===io)s[5].setComponents(l,d,g,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){dr.center.set(0,0,0);let n=N2.distanceTo(t.center);return dr.radius=.7071067811865476+n,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Rl.x=s.normal.x>0?t.max.x:t.min.x,Rl.y=s.normal.y>0?t.max.y:t.min.y,Rl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ud=new fe,Jl=class e{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];Ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Hs),i[s].setFromProjectionMatrix(Ud,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new Hs),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}},ua=class extends Jn{constructor(t=[],n=Mr,i,s,r,a,o,l,c,f){super(t,n,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Je=class extends Jn{constructor(t,n,i,s,r,a,o,l,c){super(t,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Es=class extends Jn{constructor(t,n,i=qi,s,r,a,o=En,l=En,c,f=bs,h=1){if(f!==bs&&f!==As)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:n,depth:h};super(d,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},da=class extends Es{constructor(t,n=qi,i=Mr,s,r,a=En,o=En,l,c=bs){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,n,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pa=class extends Jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},te=class e extends rn{constructor(t=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],d=0,u=0;m("z","y","x",-1,-1,i,n,t,a,r,0),m("z","y","x",1,-1,i,n,-t,a,r,1),m("x","z","y",1,1,t,i,n,s,a,2),m("x","z","y",1,-1,t,i,-n,s,a,3),m("x","y","z",1,-1,t,n,i,s,r,4),m("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(h,2));function m(x,g,_,v,T,p,w,b,M,S,R){let E=p/M,C=w/S,A=p/2,k=w/2,N=b/2,W=M+1,z=S+1,D=0,X=0,V=new O;for(let J=0;J<z;J++){let j=J*C-k;for(let G=0;G<W;G++){let Z=G*E-A;V[x]=Z*v,V[g]=j*T,V[_]=N,c.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[_]=b>0?1:-1,f.push(V.x,V.y,V.z),h.push(G/M),h.push(1-J/S),D+=1}}for(let J=0;J<S;J++)for(let j=0;j<M;j++){let G=d+j+W*J,Z=d+j+W*(J+1),tt=d+(j+1)+W*(J+1),y=d+(j+1)+W*J;l.push(G,Z,y),l.push(Z,tt,y),X+=6}o.addGroup(u,X,R),u+=X,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ma=class e extends rn{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let r=[],a=[],o=[],l=[],c=new O,f=new yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=n;h++,d+=3){let u=i+h/n*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[d]/t+1)/2,f.y=(a[d+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=n;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ue=class e extends rn{constructor(t=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],d=[],u=[],m=0,x=[],g=i/2,_=0;v(),a===!1&&(t>0&&T(!0),n>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(u,2));function v(){let p=new O,w=new O,b=0,M=(n-t)/i;for(let S=0;S<=r;S++){let R=[],E=S/r,C=E*(n-t)+t;for(let A=0;A<=s;A++){let k=A/s,N=k*l+o,W=Math.sin(N),z=Math.cos(N);w.x=C*W,w.y=-E*i+g,w.z=C*z,h.push(w.x,w.y,w.z),p.set(W,M,z).normalize(),d.push(p.x,p.y,p.z),u.push(k,1-E),R.push(m++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let E=x[R][S],C=x[R+1][S],A=x[R+1][S+1],k=x[R][S+1];(t>0||R!==0)&&(f.push(E,C,k),b+=3),(n>0||R!==r-1)&&(f.push(C,A,k),b+=3)}c.addGroup(_,b,0),_+=b}function T(p){let w=m,b=new yt,M=new O,S=0,R=p===!0?t:n,E=p===!0?1:-1;for(let A=1;A<=s;A++)h.push(0,g*E,0),d.push(0,E,0),u.push(.5,.5),m++;let C=m;for(let A=0;A<=s;A++){let N=A/s*l+o,W=Math.cos(N),z=Math.sin(N);M.x=R*z,M.y=g*E,M.z=R*W,h.push(M.x,M.y,M.z),d.push(0,E,0),b.x=W*.5+.5,b.y=z*.5*E+.5,u.push(b.x,b.y),m++}for(let A=0;A<s;A++){let k=w+A,N=C+A;p===!0?f.push(N,N+1,k):f.push(N+1,N,k),S+=3}c.addGroup(_,S,p===!0?1:2),_+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$l=class e extends rn{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new O,p=new O,w=new O;for(let b=0;b<n.length;b+=3)u(n[b+0],T),u(n[b+1],p),u(n[b+2],w),l(T,p,w,v)}function l(v,T,p,w){let b=w+1,M=[];for(let S=0;S<=b;S++){M[S]=[];let R=v.clone().lerp(p,S/b),E=T.clone().lerp(p,S/b),C=b-S;for(let A=0;A<=C;A++)A===0&&S===b?M[S][A]=R:M[S][A]=R.clone().lerp(E,A/C)}for(let S=0;S<b;S++)for(let R=0;R<2*(b-S)-1;R++){let E=Math.floor(R/2);R%2===0?(d(M[S][E+1]),d(M[S+1][E]),d(M[S][E])):(d(M[S][E+1]),d(M[S+1][E+1]),d(M[S+1][E]))}}function c(v){let T=new O;for(let p=0;p<r.length;p+=3)T.x=r[p+0],T.y=r[p+1],T.z=r[p+2],T.normalize().multiplyScalar(v),r[p+0]=T.x,r[p+1]=T.y,r[p+2]=T.z}function f(){let v=new O;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let p=g(v)/2/Math.PI+.5,w=_(v)/Math.PI+.5;a.push(p,1-w)}m(),h()}function h(){for(let v=0;v<a.length;v+=6){let T=a[v+0],p=a[v+2],w=a[v+4],b=Math.max(T,p,w),M=Math.min(T,p,w);b>.9&&M<.1&&(T<.2&&(a[v+0]+=1),p<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,T){let p=v*3;T.x=t[p+0],T.y=t[p+1],T.z=t[p+2]}function m(){let v=new O,T=new O,p=new O,w=new O,b=new yt,M=new yt,S=new yt;for(let R=0,E=0;R<r.length;R+=9,E+=6){v.set(r[R+0],r[R+1],r[R+2]),T.set(r[R+3],r[R+4],r[R+5]),p.set(r[R+6],r[R+7],r[R+8]),b.set(a[E+0],a[E+1]),M.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),w.copy(v).add(T).add(p).divideScalar(3);let C=g(w);x(b,E+0,v,C),x(M,E+2,T,C),x(S,E+4,p,C)}}function x(v,T,p,w){w<0&&v.x===1&&(a[T]=v.x-1),p.x===0&&p.z===0&&(a[T]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function _(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],d=i[s+1]-f,u=(a-f)/d;return(s+u)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new yt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new O,s=[],r=[],a=[],o=new O,l=new fe;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(me(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(n===!0){let u=Math.acos(me(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lo=class extends di{constructor(t=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,n=new yt){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*f-u*h+this.aX,c=d*h+u*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Kl=class extends lo{constructor(t,n,i,s,r,a){super(t,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Fd=new O,Od=new O,hh=new tu,uh=new tu,dh=new tu,co=class extends di{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new O){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Od.subVectors(s[0],s[1]).add(s[0]),c=Od);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Fd.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Fd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),u),x=Math.pow(h.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),hh.initNonuniformCatmullRom(c.x,h.x,d.x,f.x,m,x,g),uh.initNonuniformCatmullRom(c.y,h.y,d.y,f.y,m,x,g),dh.initNonuniformCatmullRom(c.z,h.z,d.z,f.z,m,x,g)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(c.x,h.x,d.x,f.x,this.tension),uh.initCatmullRom(c.y,h.y,d.y,f.y,this.tension),dh.initCatmullRom(c.z,h.z,d.z,f.z,this.tension));return i.set(hh.calc(l),uh.calc(l),dh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};ga=class extends di{constructor(t=new yt,n=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new yt){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qo(t,s.x,r.x,a.x,o.x),Qo(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ql=class extends di{constructor(t=new O,n=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new O){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qo(t,s.x,r.x,a.x,o.x),Qo(t,s.y,r.y,a.y,o.y),Qo(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends di{constructor(t=new yt,n=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new yt){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new yt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends di{constructor(t=new O,n=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new O){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new O){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends di{constructor(t=new yt,n=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new yt){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Ko(t,s.x,r.x,a.x),Ko(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends di{constructor(t=new O,n=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new O){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Ko(t,s.x,r.x,a.x),Ko(t,s.y,r.y,a.y),Ko(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new yt){let i=n,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Bd(o,l.x,c.x,f.x,h.x),Bd(o,l.y,c.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new yt().fromArray(s))}return this}},tc=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:co,CubicBezierCurve:ga,CubicBezierCurve3:Ql,EllipseCurve:lo,LineCurve:xa,LineCurve3:fo,QuadraticBezierCurve:_a,QuadraticBezierCurve3:ya,SplineCurve:va}),ho=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(n.push(f),i=f)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new tc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},pr=class extends ho{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new xa(this.currentPoint.clone(),new yt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let r=new _a(this.currentPoint.clone(),new yt(t,n),new yt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,r,a){let o=new ga(this.currentPoint.clone(),new yt(t,n),new yt(i,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new va(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,n+l,i,s,r,a),this}absarc(t,n,i,s,r,a){return this.absellipse(t,n,i,i,s,r,a),this}ellipse(t,n,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,n+f,i,s,r,a,o,l),this}absellipse(t,n,i,s,r,a,o,l){let c=new lo(t,n,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$n=class extends pr{constructor(t){super(t),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new pr().fromJSON(s))}return this}};Mh=class{static triangulate(t,n,i=2){return V2(t,n,i)}},is=class e{static area(t){let n=t.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],r=[];kd(t),Gd(i,t);let a=t.length;n.forEach(kd);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,Gd(i,n[l]);let o=Mh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};Pi=class e extends rn{constructor(t=new $n([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,f=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1,d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,u=n.bevelThickness!==void 0?n.bevelThickness:.2,m=n.bevelSize!==void 0?n.bevelSize:u-.1,x=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,_=n.extrudePath,v=n.UVGenerator!==void 0?n.UVGenerator:r3,T,p=!1,w,b,M,S;if(_){T=_.getSpacedPoints(f),p=!0,d=!1;let it=_.isCatmullRomCurve3?_.closed:!1;w=_.computeFrenetFrames(f,it),b=new O,M=new O,S=new O}d||(g=0,u=0,m=0,x=0);let R=o.extractPoints(c),E=R.shape,C=R.holes;if(!is.isClockWise(E)){E=E.reverse();for(let it=0,$=C.length;it<$;it++){let ot=C[it];is.isClockWise(ot)&&(C[it]=ot.reverse())}}function k(it){let ot=10000000000000001e-36,xt=it[0];for(let gt=1;gt<=it.length;gt++){let Vt=gt%it.length,Ft=it[Vt],kt=Ft.x-xt.x,ie=Ft.y-xt.y,Wt=kt*kt+ie*ie,q=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(xt.x),Math.abs(xt.y)),dn=ot*q*q;if(Wt<=dn){it.splice(Vt,1),gt--;continue}xt=Ft}}k(E),C.forEach(k);let N=C.length,W=E;for(let it=0;it<N;it++){let $=C[it];E=E.concat($)}function z(it,$,ot){return $||ne("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector($,ot)}let D=E.length;function X(it,$,ot){let xt,gt,Vt,Ft=it.x-$.x,kt=it.y-$.y,ie=ot.x-it.x,Wt=ot.y-it.y,q=Ft*Ft+kt*kt,dn=Ft*Wt-kt*ie;if(Math.abs(dn)>Number.EPSILON){let xe=Math.sqrt(q),Ue=Math.sqrt(ie*ie+Wt*Wt),Pt=$.x-kt/xe,sn=$.y+Ft/xe,Kt=ot.x-Wt/Ue,se=ot.y+ie/Ue,U=((Kt-Pt)*Wt-(se-sn)*ie)/(Ft*Wt-kt*ie);xt=Pt+Ft*U-it.x,gt=sn+kt*U-it.y;let P=xt*xt+gt*gt;if(P<=2)return new yt(xt,gt);Vt=Math.sqrt(P/2)}else{let xe=!1;Ft>Number.EPSILON?ie>Number.EPSILON&&(xe=!0):Ft<-Number.EPSILON?ie<-Number.EPSILON&&(xe=!0):Math.sign(kt)===Math.sign(Wt)&&(xe=!0),xe?(xt=-kt,gt=Ft,Vt=Math.sqrt(q)):(xt=Ft,gt=kt,Vt=Math.sqrt(q/2))}return new yt(xt/Vt,gt/Vt)}let V=[];for(let it=0,$=W.length,ot=$-1,xt=it+1;it<$;it++,ot++,xt++)ot===$&&(ot=0),xt===$&&(xt=0),V[it]=X(W[it],W[ot],W[xt]);let J=[],j,G=V.concat();for(let it=0,$=N;it<$;it++){let ot=C[it];j=[];for(let xt=0,gt=ot.length,Vt=gt-1,Ft=xt+1;xt<gt;xt++,Vt++,Ft++)Vt===gt&&(Vt=0),Ft===gt&&(Ft=0),j[xt]=X(ot[xt],ot[Vt],ot[Ft]);J.push(j),G=G.concat(j)}let Z;if(g===0)Z=is.triangulateShape(W,C);else{let it=[],$=[];for(let ot=0;ot<g;ot++){let xt=ot/g,gt=u*Math.cos(xt*Math.PI/2),Vt=m*Math.sin(xt*Math.PI/2)+x;for(let Ft=0,kt=W.length;Ft<kt;Ft++){let ie=z(W[Ft],V[Ft],Vt);K(ie.x,ie.y,-gt),xt===0&&it.push(ie)}for(let Ft=0,kt=N;Ft<kt;Ft++){let ie=C[Ft];j=J[Ft];let Wt=[];for(let q=0,dn=ie.length;q<dn;q++){let xe=z(ie[q],j[q],Vt);K(xe.x,xe.y,-gt),xt===0&&Wt.push(xe)}xt===0&&$.push(Wt)}}Z=is.triangulateShape(it,$)}let tt=Z.length,y=m+x;for(let it=0;it<D;it++){let $=d?z(E[it],G[it],y):E[it];p?(M.copy(w.normals[0]).multiplyScalar($.x),b.copy(w.binormals[0]).multiplyScalar($.y),S.copy(T[0]).add(M).add(b),K(S.x,S.y,S.z)):K($.x,$.y,0)}for(let it=1;it<=f;it++)for(let $=0;$<D;$++){let ot=d?z(E[$],G[$],y):E[$];p?(M.copy(w.normals[it]).multiplyScalar(ot.x),b.copy(w.binormals[it]).multiplyScalar(ot.y),S.copy(T[it]).add(M).add(b),K(S.x,S.y,S.z)):K(ot.x,ot.y,h/f*it)}for(let it=g-1;it>=0;it--){let $=it/g,ot=u*Math.cos($*Math.PI/2),xt=m*Math.sin($*Math.PI/2)+x;for(let gt=0,Vt=W.length;gt<Vt;gt++){let Ft=z(W[gt],V[gt],xt);K(Ft.x,Ft.y,h+ot)}for(let gt=0,Vt=C.length;gt<Vt;gt++){let Ft=C[gt];j=J[gt];for(let kt=0,ie=Ft.length;kt<ie;kt++){let Wt=z(Ft[kt],j[kt],xt);p?K(Wt.x,Wt.y+T[f-1].y,T[f-1].x+ot):K(Wt.x,Wt.y,h+ot)}}}F(),L();function F(){let it=s.length/3;if(d){let $=0,ot=D*$;for(let xt=0;xt<tt;xt++){let gt=Z[xt];pt(gt[2]+ot,gt[1]+ot,gt[0]+ot)}$=f+g*2,ot=D*$;for(let xt=0;xt<tt;xt++){let gt=Z[xt];pt(gt[0]+ot,gt[1]+ot,gt[2]+ot)}}else{for(let $=0;$<tt;$++){let ot=Z[$];pt(ot[2],ot[1],ot[0])}for(let $=0;$<tt;$++){let ot=Z[$];pt(ot[0]+D*f,ot[1]+D*f,ot[2]+D*f)}}i.addGroup(it,s.length/3-it,0)}function L(){let it=s.length/3,$=0;B(W,$),$+=W.length;for(let ot=0,xt=C.length;ot<xt;ot++){let gt=C[ot];B(gt,$),$+=gt.length}i.addGroup(it,s.length/3-it,1)}function B(it,$){let ot=it.length;for(;--ot>=0;){let xt=ot,gt=ot-1;gt<0&&(gt=it.length-1);for(let Vt=0,Ft=f+g*2;Vt<Ft;Vt++){let kt=D*Vt,ie=D*(Vt+1),Wt=$+xt+kt,q=$+gt+kt,dn=$+gt+ie,xe=$+xt+ie;lt(Wt,q,dn,xe)}}}function K(it,$,ot){l.push(it),l.push($),l.push(ot)}function pt(it,$,ot){ct(it),ct($),ct(ot);let xt=s.length/3,gt=v.generateTopUV(i,s,xt-3,xt-2,xt-1);Tt(gt[0]),Tt(gt[1]),Tt(gt[2])}function lt(it,$,ot,xt){ct(it),ct($),ct(xt),ct($),ct(ot),ct(xt);let gt=s.length/3,Vt=v.generateSideWallUV(i,s,gt-6,gt-3,gt-2,gt-1);Tt(Vt[0]),Tt(Vt[1]),Tt(Vt[3]),Tt(Vt[1]),Tt(Vt[2]),Tt(Vt[3])}function ct(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function Tt(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return o3(n,i,t)}static fromJSON(t,n){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=n[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new tc[s.type]().fromJSON(s)),new e(i,t.options)}},r3={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],f=t[s*3+1];return[new yt(r,a),new yt(o,l),new yt(c,f)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],f=t[i*3+1],h=t[i*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new yt(a,1-l),new yt(c,1-h),new yt(d,1-m),new yt(x,1-_)]:[new yt(o,1-l),new yt(f,1-h),new yt(u,1-m),new yt(g,1-_)]}};ba=class e extends $l{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},Ta=class e extends rn{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=me(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/n,h=new O,d=new yt,u=new O,m=new O,x=new O,g=0,_=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,u.x=_*1,u.y=-g,u.z=_*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,u.x=_*1,u.y=-g,u.z=_*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(m)}for(let v=0;v<=n;v++){let T=i+v*f*s,p=Math.sin(T),w=Math.cos(T);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*p,h.y=t[b].y,h.z=t[b].x*w,a.push(h.x,h.y,h.z),d.x=v/n,d.y=b/(t.length-1),o.push(d.x,d.y);let M=l[3*b+0]*p,S=l[3*b+1],R=l[3*b+0]*w;c.push(M,S,R)}}for(let v=0;v<n;v++)for(let T=0;T<t.length-1;T++){let p=T+v*t.length,w=p,b=p+t.length,M=p+t.length+1,S=p+1;r.push(w,b,S),r.push(M,S,b)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},qe=class e extends rn{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,h=t/o,d=n/l,u=[],m=[],x=[],g=[];for(let _=0;_<f;_++){let v=_*d-a;for(let T=0;T<c;T++){let p=T*h-r;m.push(p,-v,0),x.push(0,0,1),g.push(T/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<o;v++){let T=v+c*_,p=v+c*(_+1),w=v+1+c*(_+1),b=v+1+c*_;u.push(T,p,b),u.push(p,w,b)}this.setIndex(u),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ea=class e extends rn{constructor(t=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],h=t,d=(n-t)/s,u=new O,m=new yt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let _=r+g/i*a;u.x=h*Math.cos(_),u.y=h*Math.sin(_),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/n+1)/2,m.y=(u.y/n+1)/2,f.push(m.x,m.y)}h+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let _=0;_<i;_++){let v=_+g,T=v,p=v+i+1,w=v+i+2,b=v+1;o.push(T,p,b),o.push(p,w,b)}}this.setIndex(o),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},po=class e extends rn{constructor(t=new $n([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(a,2));function c(f){let h=s.length/3,d=f.extractPoints(n),u=d.shape,m=d.holes;is.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,_=m.length;g<_;g++){let v=m[g];is.isClockWise(v)===!0&&(m[g]=v.reverse())}let x=is.triangulateShape(u,m);for(let g=0,_=m.length;g<_;g++){let v=m[g];u=u.concat(v)}for(let g=0,_=u.length;g<_;g++){let v=u[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,_=x.length;g<_;g++){let v=x[g],T=v[0]+h,p=v[1]+h,w=v[2]+h;i.push(T,p,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes;return a3(n,t)}static fromJSON(t,n){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=n[t.shapes[s]];i.push(a)}return new e(i,t.curveSegments)}};as=class e extends rn{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new O,d=new O,u=[],m=[],x=[],g=[];for(let _=0;_<=i;_++){let v=[],T=_/i,p=a+T*o,w=t*Math.cos(p),b=Math.sqrt(t*t-w*w),M=0;_===0&&a===0?M=.5/n:_===i&&l===Math.PI&&(M=-.5/n);for(let S=0;S<=n;S++){let R=S/n,E=s+R*r;h.x=-b*Math.cos(E),h.y=w,h.z=b*Math.sin(E),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(R+M,1-T),v.push(c++)}f.push(v)}for(let _=0;_<i;_++)for(let v=0;v<n;v++){let T=f[_][v+1],p=f[_][v],w=f[_+1][v],b=f[_+1][v+1];(_!==0||a>0)&&u.push(T,p,b),(_!==i-1||l<Math.PI)&&u.push(p,w,b)}this.setIndex(u),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ni=class e extends rn{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],h=[],d=new O,u=new O,m=new O;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let _=0;_<=s;_++){let v=_/s*r;u.x=(t+n*Math.cos(g))*Math.cos(v),u.y=(t+n*Math.cos(g))*Math.sin(v),u.z=n*Math.sin(g),c.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),m.subVectors(u,d).normalize(),f.push(m.x,m.y,m.z),h.push(_/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let _=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,T=(s+1)*(x-1)+g,p=(s+1)*x+g;l.push(_,v,p),l.push(v,T,p)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},gr=class e extends rn{constructor(t=new ya(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(n,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new yt,f=new O,h=[],d=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(u,2));function x(){for(let T=0;T<n;T++)g(T);g(r===!1?n:0),v(),_()}function g(T){f=t.getPointAt(T/n,f);let p=a.normals[T],w=a.binormals[T];for(let b=0;b<=s;b++){let M=b/s*Math.PI*2,S=Math.sin(M),R=-Math.cos(M);l.x=R*p.x+S*w.x,l.y=R*p.y+S*w.y,l.z=R*p.z+S*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,h.push(o.x,o.y,o.z)}}function _(){for(let T=1;T<=n;T++)for(let p=1;p<=s;p++){let w=(s+1)*(T-1)+(p-1),b=(s+1)*T+(p-1),M=(s+1)*T+p,S=(s+1)*(T-1)+p;m.push(w,b,S),m.push(b,M,S)}}function v(){for(let T=0;T<=n;T++)for(let p=0;p<=s;p++)c.x=T/n,c.y=p/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new e(new tc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};z0={clone:br,merge:Wn},c3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends Ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c3,this.fragmentShader=f3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=l3(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new je().fromArray(s.value);break;case"m3":this.uniforms[i].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ec=class extends Ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gt=class extends Ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Aa=class extends Ts{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=mc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nc=class extends Ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends Ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ws=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],t<s)break t}a=n.length;break e}if(!(t>=r)){let o=n[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends Ws{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xh:r=t,o=2*n-i;break;case _h:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xh:a=t,l=2*i-n;break;case _h:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(i-n)/(s-n),x=m*m,g=x*m,_=-d*g+2*d*x-d*m,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,T=(-1-u)*g+(1.5+u)*x+.5*m,p=u*g-u*x;for(let w=0;w!==o;++w)r[w]=_*a[f+w]+v*a[c+w]+T*a[l+w]+p*a[h+w];return r}},rc=class extends Ws{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(s-n),h=1-f;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*f;return r}},oc=class extends Ws{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ac=class extends Ws{interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let m=(i-n)/(s-n),x=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*m;return r}let d=o*2,u=t-1;for(let m=0;m!==o;++m){let x=a[c+m],g=a[l+m],_=u*d+m*2,v=h[_],T=h[_+1],p=t*d+m*2,w=f[p],b=f[p+1],M=u3(i,n,v,w,s);r[m]=k0(M,x,T,b,g)}return r}};pi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(n,this.TimeBufferType),this.values=Kr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ll(t.settings)&&(i.settings={inTangents:Kr(t.settings.inTangents,Array),outTangents:Kr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new ac(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case ta:n=this.InterpolantFactoryMethodDiscrete;break;case Xl:n=this.InterpolantFactoryMethodLinear;break;case Ul:n=this.InterpolantFactoryMethodSmooth;break;case mh:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Xl;case this.InterpolantFactoryMethodSmooth:return Ul;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;Ll(this.settings)&&(Hd(this.settings.inTangents,t),Hd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;Ll(this.settings)&&(Wd(this.settings.inTangents,t),Wd(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ne("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&t2(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ul,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,d=h-i,u=h+i;for(let m=0;m!==i;++m){let x=n[h+m];if(x!==n[d+m]||x!==n[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)n[d+u]=n[h+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,Ll(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Xl;Xs=class extends pi{constructor(t,n,i){super(t,n,i)}};Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=ta;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;lc=class extends pi{constructor(t,n,i,s){super(t,n,i,s)}};lc.prototype.ValueTypeName="color";cc=class extends pi{constructor(t,n,i,s){super(t,n,i,s)}};cc.prototype.ValueTypeName="number";fc=class extends Ws{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let f=c+o;c!==f;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ca=class extends pi{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;qs=class extends pi{constructor(t,n,i){super(t,n,i)}};qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=ta;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;hc=class extends pi{constructor(t,n,i,s){super(t,n,i,s)}};hc.prototype.ValueTypeName="vector";uc=class{constructor(t,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=c.length;h<d;h+=2){let u=c[h],m=c[h+1];if(u.global&&(u.lastIndex=0),u.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},G0=new uc,dc=class{constructor(t){this.manager=t!==void 0?t:G0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};dc.DEFAULT_MATERIAL_NAME="__DEFAULT";mo=class extends Vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},Ra=class extends mo{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},ph=new fe,Xd=new O,qd=new O,Pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;Xd.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xd),qd.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(qd),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ph,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===io||t.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(ph)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Dl=new O,Nl=new Gn,es=new O,Ia=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Dl,Nl,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Nl,es.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Dl,Nl,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Nl,es.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zs=new O,Yd=new yt,Zd=new yt,kn=class extends Ia{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=ro*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-t/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zs.x,zs.y).multiplyScalar(-t/zs.z)}getViewSize(t,n){return this.getViewBounds(t,Yd,Zd),n.subVectors(Zd,Yd)}setViewOffset(t,n,i,s,r,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Jo*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Sh=class extends Pa{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}},mi=class extends mo{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},xr=class extends Ia{constructor(t=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},wh=class extends Pa{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},La=class extends mo{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},Qr=-90,to=1,ls=class extends Vn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(Qr,to,t,n);s.layers=this.layers,this.add(s);let r=new kn(Qr,to,t,n);r.layers=this.layers,this.add(r);let a=new kn(Qr,to,t,n);a.layers=this.layers,this.add(a);let o=new kn(Qr,to,t,n);o.layers=this.layers,this.add(o);let l=new kn(Qr,to,t,n);l.layers=this.layers,this.add(l);let c=new kn(Qr,to,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(t===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===io)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,f),t.setRenderTarget(h,d,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},pc=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},nu="\\[\\]\\.:\\/",d3=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",p3="[^"+nu.replace("\\.","")+"]",m3=/((?:WC+[\/:])*)/.source.replace("WC",iu),g3=/(WCOD+)?/.source.replace("WCOD",p3),x3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),_3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),y3=new RegExp("^"+m3+g3+x3+_3+"$"),v3=["material","materials","bones","map"],bh=class{constructor(t,n,i){let s=i||Xe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Xe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d3,"")}static parseTrackName(t){let n=y3.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);v3.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=n.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=bh;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];H_=new Float32Array(1),Th=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let r=this.elements;return r[0]=t,r[2]=n,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function cp(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function w3(e){let t=new WeakMap;function n(o,l){let c=o.array,f=o.usage,h=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,f),o.onUploadCallback();let u;if(c instanceof Float32Array)u=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=e.HALF_FLOAT:u=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=e.SHORT;else if(c instanceof Uint32Array)u=e.UNSIGNED_INT;else if(c instanceof Int32Array)u=e.INT;else if(c instanceof Int8Array)u=e.BYTE;else if(c instanceof Uint8Array)u=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let f=l.array,h=l.updateRanges;if(e.bindBuffer(c,o),h.length===0)e.bufferSubData(c,0,f);else{h.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<h.length;u++){let m=h[d],x=h[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let u=0,m=h.length;u<m;u++){let x=h[u];e.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function sx(e,t,n,i,s,r){let a=new jt(0),o=s===!0?0:1,l,c,f=null,h=0,d=null;function u(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let p=v.backgroundBlurriness>0;T=t.get(T,p)}return T}function m(v){let T=!1,p=u(v);p===null?g(a,o):p&&p.isColor&&(g(p,1),T=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(v,T){let p=u(T);p&&p.isCubeTexture?(c===void 0&&(c=new Rt(new te(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:br(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(T.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fp),c.material.toneMapped=Me.getTransfer(p.colorSpace)!==Ce,(f!==p||h!==p.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,f=p,h=p.version,d=e.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Rt(new qe(2,2),new Ii({name:"BackgroundMaterial",uniforms:br(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Me.getTransfer(p.colorSpace)!==Ce,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||h!==p.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,f=p,h=p.version,d=e.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,T){v.getRGB(sf,eu(e)),n.buffers.color.setClear(sf.r,sf.g,sf.b,T,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:x,dispose:_}}function rx(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(C,A,k,N,W){let z=!1,D=h(C,N,k,A);r!==D&&(r=D,c(r.object)),z=u(C,N,k,W),z&&m(C,N,k,W),W!==null&&t.update(W,e.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,p(C,A,k,N),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return e.createVertexArray()}function c(C){return e.bindVertexArray(C)}function f(C){return e.deleteVertexArray(C)}function h(C,A,k,N){let W=N.wireframe===!0,z=i[A.id];z===void 0&&(z={},i[A.id]=z);let D=C.isInstancedMesh===!0?C.id:0,X=z[D];X===void 0&&(X={},z[D]=X);let V=X[k.id];V===void 0&&(V={},X[k.id]=V);let J=V[W];return J===void 0&&(J=d(l()),V[W]=J),J}function d(C){let A=[],k=[],N=[];for(let W=0;W<n;W++)A[W]=0,k[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:k,attributeDivisors:N,object:C,attributes:{},index:null}}function u(C,A,k,N){let W=r.attributes,z=A.attributes,D=0,X=k.getAttributes();for(let V in X)if(X[V].location>=0){let j=W[V],G=z[V];if(G===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),j===void 0||j.attribute!==G||G&&j.data!==G.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function m(C,A,k,N){let W={},z=A.attributes,D=0,X=k.getAttributes();for(let V in X)if(X[V].location>=0){let j=z[V];j===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(j=C.instanceColor));let G={};G.attribute=j,j&&j.data&&(G.data=j.data),W[V]=G,D++}r.attributes=W,r.attributesNum=D,r.index=N}function x(){let C=r.newAttributes;for(let A=0,k=C.length;A<k;A++)C[A]=0}function g(C){_(C,0)}function _(C,A){let k=r.newAttributes,N=r.enabledAttributes,W=r.attributeDivisors;k[C]=1,N[C]===0&&(e.enableVertexAttribArray(C),N[C]=1),W[C]!==A&&(e.vertexAttribDivisor(C,A),W[C]=A)}function v(){let C=r.newAttributes,A=r.enabledAttributes;for(let k=0,N=A.length;k<N;k++)A[k]!==C[k]&&(e.disableVertexAttribArray(k),A[k]=0)}function T(C,A,k,N,W,z,D){D===!0?e.vertexAttribIPointer(C,A,k,W,z):e.vertexAttribPointer(C,A,k,N,W,z)}function p(C,A,k,N){x();let W=N.attributes,z=k.getAttributes(),D=A.defaultAttributeValues;for(let X in z){let V=z[X];if(V.location>=0){let J=W[X];if(J===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),J!==void 0){let j=J.normalized,G=J.itemSize,Z=t.get(J);if(Z===void 0)continue;let tt=Z.buffer,y=Z.type,F=Z.bytesPerElement,L=y===e.INT||y===e.UNSIGNED_INT||J.gpuType===yc;if(J.isInterleavedBufferAttribute){let B=J.data,K=B.isInterleavedBuffer===!0?B.stride:B.itemSize,pt=J.offset;if(B.isInstancedInterleavedBuffer||B.isInstancedBufferAttribute){for(let lt=0;lt<V.locationSize;lt++)_(V.location+lt,B.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let lt=0;lt<V.locationSize;lt++)g(V.location+lt);e.bindBuffer(e.ARRAY_BUFFER,tt);for(let lt=0;lt<V.locationSize;lt++)T(V.location+lt,G/V.locationSize,y,j,K*F,(pt+G/V.locationSize*lt)*F,L)}else{if(J.isInstancedBufferAttribute){for(let B=0;B<V.locationSize;B++)_(V.location+B,J.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let B=0;B<V.locationSize;B++)g(V.location+B);e.bindBuffer(e.ARRAY_BUFFER,tt);for(let B=0;B<V.locationSize;B++)T(V.location+B,G/V.locationSize,y,j,G*F,G/V.locationSize*B*F,L)}}else if(D!==void 0){let j=D[X];if(j!==void 0)switch(j.length){case 2:e.vertexAttrib2fv(V.location,j);break;case 3:e.vertexAttrib3fv(V.location,j);break;case 4:e.vertexAttrib4fv(V.location,j);break;default:e.vertexAttrib1fv(V.location,j)}}}}v()}function w(){R();for(let C in i){let A=i[C];for(let k in A){let N=A[k];for(let W in N){let z=N[W];for(let D in z)f(z[D].object),delete z[D];delete N[W]}}delete i[C]}}function b(C){if(i[C.id]===void 0)return;let A=i[C.id];for(let k in A){let N=A[k];for(let W in N){let z=N[W];for(let D in z)f(z[D].object),delete z[D];delete N[W]}}delete i[C.id]}function M(C){for(let A in i){let k=i[A];for(let N in k){let W=k[N];if(W[C.id]===void 0)continue;let z=W[C.id];for(let D in z)f(z[D].object),delete z[D];delete W[C.id]}}}function S(C){for(let A in i){let k=i[A],N=C.isInstancedMesh===!0?C.id:0,W=k[N];if(W!==void 0){for(let z in W){let D=W[z];for(let X in D)f(D[X].object),delete D[X];delete W[z]}delete k[N],Object.keys(k).length===0&&delete i[A]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function ox(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,f){f!==0&&(e.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let d=0;for(let u=0;u<f;u++)d+=c[u];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ax(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Zi&&i.convert(M)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let S=M===Yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==ii&&M!==Li&&!S&&i.convert(M)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(Qt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),p=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:p,maxSamples:w,samples:b}}function lx(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Wi,o=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||s;return s=d,i=h.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){n=f(h,d,0)},this.setState=function(h,d,u){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,_=e.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let v=r?0:i,T=v*4,p=_.clippingState||null;l.value=p,p=f(m,d,T,u);for(let w=0;w!==T;++w)p[w]=n[w];_.clippingState=p,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,d,u,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let _=u+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<_)&&(g=new Float32Array(_));for(let T=0,p=u;T!==x;++T,p+=4)a.copy(h[T]).applyMatrix4(v,o),a.normal.toArray(g,p),g[p+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function H0(e,t,n){return new Rs(e,{minFilter:gi,generateMipmaps:t,type:Yi,colorSpace:ea,depthBuffer:n})}function Ha(e,t,n){return new Ii({name:e,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:n,side:Dn,blending:yr,depthTest:!1,depthWrite:!1})}function px(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hp}u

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
	`)}function mx(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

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
	`)}function gx(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fx}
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
	`)}function W0(){return Ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function X0(){return Ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xx(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===gc||u===xc)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Rs(m.height);return x.fromEquirectangularTexture(e,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===gc||u===xc,x=u===Mr||u===_o;if(m||x){let g=n.get(d),_=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new of(e)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return m&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new of(e)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function o(d,u){return u===gc?d.mapping=Mr:u===xc&&(d.mapping=_o),d}function l(d){let u=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function f(d){let u=d.target;u.removeEventListener("dispose",f);let m=n.get(u);m!==void 0&&(n.delete(u),m.dispose())}function h(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function _x(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&jo("WebGLRenderer: "+i+" extension not supported."),s}}}function yx(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function f(m){let x=m.attributes;for(let g in x)t.update(x[g],e.ARRAY_BUFFER)}function h(m){let x=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,T=g.count>=65535?ca:la,p=new T(Math.ceil(v/3)*6,1),w=p.array;if(x!==null){let M=x.array;_=x.version;for(let S=0,R=0;S<v;S+=3){let E=M[S+0],C=M[S+1],A=M[S+2];w[R++]=E,w[R++]=C,w[R++]=C,w[R++]=A,w[R++]=A,w[R++]=E}}else{_=g.version;for(let M=0,S=0;M<v;M+=3){let R=M+0,E=M+1,C=M+2;w[S++]=R,w[S++]=E,w[S++]=E,w[S++]=C,w[S++]=C,w[S++]=R}}p.version=_;let b=r.get(m);b&&t.remove(b),r.set(m,p)}function d(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&h(m)}else h(m);return r.get(m)}function u(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:d,dispose:u}}function vx(e,t,n){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){e.drawElements(i,d,r,h*a),n.update(d,i,1)}function c(h,d,u){u!==0&&(e.drawElementsInstanced(i,d,r,h*a,u),n.update(d,i,u))}function f(h,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,u);let x=0;for(let g=0;g<u;g++)x+=d[g];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Mx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Sx(e,t,n){let i=new WeakMap,s=new je;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,d=i.get(o);if(d===void 0||d.count!==h){let R=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;u===!0&&(T=1),m===!0&&(T=2),x===!0&&(T=3);let p=o.attributes.position.count*T,w=1;p>t.maxTextureSize&&(w=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let b=new Float32Array(p*w*4*h),M=new sa(b,p,w,h);M.type=Li,M.needsUpdate=!0;let S=T*4;for(let E=0;E<h;E++){let C=g[E],A=_[E],k=v[E],N=p*w*4*E;for(let W=0;W<C.count;W++){let z=W*S;u===!0&&(s.fromBufferAttribute(C,W),b[N+z+0]=s.x,b[N+z+1]=s.y,b[N+z+2]=s.z,b[N+z+3]=0),m===!0&&(s.fromBufferAttribute(A,W),b[N+z+4]=s.x,b[N+z+5]=s.y,b[N+z+6]=s.z,b[N+z+7]=0),x===!0&&(s.fromBufferAttribute(k,W),b[N+z+8]=s.x,b[N+z+9]=s.y,b[N+z+10]=s.z,b[N+z+11]=k.itemSize===4?s.w:1)}}d={count:h,texture:M,size:new yt(p,w)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function wx(e,t,n,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return d}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:a,dispose:o}}function Tx(e,t,n,i,s,r){let a=new ui(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new rn;f.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ee([0,2,0,0,2,0],2));let h=new ec({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Rt(f,h),u=new xr(-1,1,1,-1,0,1),m=null,x=null,g=!1,_,v=null,T=[],p=!1;this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),l!==null&&l.setSize(w,b);for(let M=0;M<T.length;M++){let S=T[M];S.setSize&&S.setSize(w,b)}},this.setEffects=function(w){T=w,p=T.length>0&&T[0].isRenderPass===!0;let b=a.width,M=a.height;T.length>0&&o===null&&(o=new ui(b,M,{type:Yi,depthBuffer:!1,stencilBuffer:!1}),l=new ui(b,M,{type:Yi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&T.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Es(b,M),r===!0&&(c.format=As,c.type=Sr)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<T.length;R++){let E=T[R];E.setSize&&E.setSize(b,M),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,b){if(g||w.toneMapping===cs&&T.length===0)return!1;if(v=b,b!==null){let M=b.width,S=b.height;(a.width!==M||a.height!==S)&&this.setSize(M,S)}return p===!1&&w.setRenderTarget(a),_=w.toneMapping,w.toneMapping=cs,!0},this.hasRenderPass=function(){return p},this.end=function(w,b){w.toneMapping=_,g=!0;let M=a,S=o;for(let R=0;R<T.length;R++){let E=T[R];E.enabled!==!1&&(E.render(w,S,M,b),E.needsSwap!==!1&&(M=S,S=S===o?l:o))}if(m!==w.outputColorSpace||x!==w.toneMapping){m=w.outputColorSpace,x=w.toneMapping,h.defines={},Me.getTransfer(m)===Ce&&(h.defines.SRGB_TRANSFER="");let R=bx[x];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,w.setRenderTarget(v),w.render(d,u),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}function Mo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=q0[s];if(r===void 0&&(r=new Float32Array(s),q0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function yn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function vn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function lf(e,t){let n=Y0[t];n===void 0&&(n=new Int32Array(t),Y0[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Ex(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ax(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yn(n,t))return;e.uniform2fv(this.addr,t),vn(n,t)}}function Cx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(yn(n,t))return;e.uniform3fv(this.addr,t),vn(n,t)}}function Rx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yn(n,t))return;e.uniform4fv(this.addr,t),vn(n,t)}}function Px(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(yn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vn(n,t)}else{if(yn(n,i))return;J0.set(i),e.uniformMatrix2fv(this.addr,!1,J0),vn(n,i)}}function Ix(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(yn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vn(n,t)}else{if(yn(n,i))return;j0.set(i),e.uniformMatrix3fv(this.addr,!1,j0),vn(n,i)}}function Lx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(yn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vn(n,t)}else{if(yn(n,i))return;Z0.set(i),e.uniformMatrix4fv(this.addr,!1,Z0),vn(n,i)}}function Dx(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Nx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yn(n,t))return;e.uniform2iv(this.addr,t),vn(n,t)}}function Ux(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yn(n,t))return;e.uniform3iv(this.addr,t),vn(n,t)}}function Fx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yn(n,t))return;e.uniform4iv(this.addr,t),vn(n,t)}}function Ox(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Bx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yn(n,t))return;e.uniform2uiv(this.addr,t),vn(n,t)}}function zx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yn(n,t))return;e.uniform3uiv(this.addr,t),vn(n,t)}}function kx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yn(n,t))return;e.uniform4uiv(this.addr,t),vn(n,t)}}function cf(e){return e.version===0&&(e.compareFunction=Zh,e.needsUpdate=!0),e}function Gx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?r=cf(pp):r=dp,n.setTexture2D(t||r,s)}function Vx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||xp,s)}function Hx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=cf(mp):r=_p,n.setTextureCube(t||r,s)}function Wx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||gp,s)}function Xx(e){switch(e){case 5126:return Ex;case 35664:return Ax;case 35665:return Cx;case 35666:return Rx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return zx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Wx}}function qx(e,t){e.uniform1fv(this.addr,t)}function Yx(e,t){let n=Mo(t,this.size,2);e.uniform2fv(this.addr,n)}function Zx(e,t){let n=Mo(t,this.size,3);e.uniform3fv(this.addr,n)}function jx(e,t){let n=Mo(t,this.size,4);e.uniform4fv(this.addr,n)}function Jx(e,t){let n=Mo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function $x(e,t){let n=Mo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Kx(e,t){let n=Mo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Qx(e,t){e.uniform1iv(this.addr,t)}function t4(e,t){e.uniform2iv(this.addr,t)}function e4(e,t){e.uniform3iv(this.addr,t)}function n4(e,t){e.uniform4iv(this.addr,t)}function i4(e,t){e.uniform1uiv(this.addr,t)}function s4(e,t){e.uniform2uiv(this.addr,t)}function r4(e,t){e.uniform3uiv(this.addr,t)}function o4(e,t){e.uniform4uiv(this.addr,t)}function a4(e,t,n){let i=this.cache,s=t.length,r=lf(n,s);yn(i,r)||(e.uniform1iv(this.addr,r),vn(i,r));let a;this.type===e.SAMPLER_2D_SHADOW?a=cf(pp):a=dp;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function l4(e,t,n){let i=this.cache,s=t.length,r=lf(n,s);yn(i,r)||(e.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||xp,r[a])}function c4(e,t,n){let i=this.cache,s=t.length,r=lf(n,s);yn(i,r)||(e.uniform1iv(this.addr,r),vn(i,r));let a;this.type===e.SAMPLER_CUBE_SHADOW?a=cf(mp):a=_p;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function f4(e,t,n){let i=this.cache,s=t.length,r=lf(n,s);yn(i,r)||(e.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||gp,r[a])}function h4(e){switch(e){case 5126:return qx;case 35664:return Yx;case 35665:return Zx;case 35666:return jx;case 35674:return Jx;case 35675:return $x;case 35676:return Kx;case 5124:case 35670:return Qx;case 35667:case 35671:return t4;case 35668:case 35672:return e4;case 35669:case 35673:return n4;case 5125:return i4;case 36294:return s4;case 36295:return r4;case 36296:return o4;case 35678:case 36198:case 36298:case 36306:case 35682:return a4;case 35679:case 36299:case 36307:return l4;case 35680:case 36300:case 36308:case 36293:return c4;case 36289:case 36303:case 36311:case 36292:return f4}}function $0(e,t){e.seq.push(t),e.map[t.id]=t}function u4(e,t,n){let i=e.name,s=i.length;for(ou.lastIndex=0;;){let r=ou.exec(i),a=ou.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$0(n,c===void 0?new lu(o,e,t):new cu(o,e,t));break}else{let h=n.map[o];h===void 0&&(h=new fu(o),$0(n,h)),n=h}}}function K0(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}function m4(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}function g4(e){Me._getMatrix(Q0,Me.workingColorSpace,e);let t=`mat3( ${Q0.elements.map(n=>n.toFixed(4))} )`;switch(Me.getTransfer(e)){case na:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function tp(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+m4(e.getShaderSource(t),o)}else return r}function x4(e,t){let n=g4(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function y4(e,t){let n=_4[t];return n===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function v4(){Me.getLuminanceCoefficients(rf);let e=rf.x.toFixed(4),t=rf.y.toFixed(4),n=rf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M4(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function S4(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function w4(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Va(e){return e!==""}function ep(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function np(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function hu(e){return e.replace(b4,T4)}function T4(e,t){let n=pe[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hu(n)}function ip(e){return e.replace(E4,A4)}function A4(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function R4(e){return C4[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function I4(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":P4[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function D4(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":L4[e.combine]||"ENVMAP_BLENDING_NONE"}function N4(e,t,n,i){let s=e.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=R4(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=I4(n),h=D4(n),d=M4(n),u=S4(r),m=s.createProgram(),x,g,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,u].filter(Va).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,u].filter(Va).join(`
`),g.length>0&&(g+=`
`)):(x=[sp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,u,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),g=[sp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,u,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==cs?"#define TONE_MAPPING":"",n.toneMapping!==cs?pe.tonemapping_pars_fragment:"",n.toneMapping!==cs?y4("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,x4("linearToOutputTexel",n.outputColorSpace),v4(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Va).join(`
`)),a=hu(a),a=ep(a,n),a=np(a,n),o=hu(o),o=ep(o,n),o=np(o,n),a=ip(a),o=ip(o),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",n.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=_+x+a,T=_+g+o,p=K0(s,s.VERTEX_SHADER,v),w=K0(s,s.FRAGMENT_SHADER,T);s.attachShader(m,p),s.attachShader(m,w),n.index0AttributeName!==void 0?s.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(E){if(e.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",A=s.getShaderInfoLog(p)||"",k=s.getShaderInfoLog(w)||"",N=C.trim(),W=A.trim(),z=k.trim(),D=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,m,p,w);else{let V=tp(s,p,"vertex"),J=tp(s,w,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+V+`
`+J)}else N!==""?Qt("WebGLProgram: Program Info Log:",N):(W===""||z==="")&&(X=!1);X&&(E.diagnostics={runnable:D,programLog:N,vertexShader:{log:W,prefix:x},fragmentShader:{log:z,prefix:g}})}s.deleteShader(p),s.deleteShader(w),M=new vo(s,m),S=w4(s,m)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,d4)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=p4++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=p,this.fragmentShader=w,this}function F4(e){return e===Zs||e===Ba||e===za}function O4(e,t,n,i,s,r){let a=new ra,o=new uu,l=new Set,c=[],f=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,R,E,C,A){let k=E.fog,N=C.geometry,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?E.environment:null,z=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,D=t.get(M.envMap||W,z),X=d[M.type],V=i.precision;M.precision!==null&&(V=i.getMaxPrecision(M.precision),V!==M.precision&&Qt("WebGLProgram.getParameters:",M.precision,"not supported, using",V,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=J!==void 0?J.length:0,G=0;N.morphAttributes.position!==void 0&&(G=1),N.morphAttributes.normal!==void 0&&(G=2),N.morphAttributes.color!==void 0&&(G=3);let Z,tt,y,F;if(X){let Dt=hs[X];Z=Dt.vertexShader,tt=Dt.fragmentShader}else{Z=M.vertexShader,tt=M.fragmentShader;let Dt=o.getVertexShaderStage(M),Le=o.getFragmentShaderStage(M);o.update(M,Dt,Le),y=Dt.id,F=Le.id}let L=e.getRenderTarget(),B=e.state.buffers.depth.getReversed(),K=C.isInstancedMesh===!0,pt=C.isBatchedMesh===!0,lt=!!M.map,ct=!!M.matcap,Tt=!!D,it=Tt&&D.isPMREMTexture===!0,$=!!M.aoMap,ot=!!M.lightMap,xt=!!M.bumpMap&&M.wireframe===!1,gt=!!M.normalMap,Vt=!!M.displacementMap,Ft=!!M.emissiveMap,kt=!!M.metalnessMap,ie=!!M.roughnessMap,Wt=M.anisotropy>0,q=M.clearcoat>0,dn=M.diffuseRoughness>0,xe=M.dispersion>0,Ue=M.retroreflectivity>0,Pt=M.iridescence>0,sn=M.sheen>0,Kt=M.transmission>0,se=Wt&&!!M.anisotropyMap,U=q&&!!M.clearcoatMap,P=q&&!!M.clearcoatNormalMap,et=q&&!!M.clearcoatRoughnessMap,_t=dn&&!!M.diffuseRoughnessMap,mt=Pt&&!!M.iridescenceMap,wt=Pt&&!!M.iridescenceThicknessMap,It=sn&&!!M.sheenColorMap,ft=sn&&!!M.sheenRoughnessMap,ut=!!M.specularMap,Et=!!M.specularColorMap,H=!!M.specularIntensityMap,dt=Kt&&!!M.transmissionMap,at=Kt&&!!M.thicknessMap,At=!!M.gradientMap,St=!!M.alphaMap,bt=M.alphaTest>0,Xt=!!M.alphaHash,de=!!M.extensions,vt=cs;M.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(vt=e.toneMapping);let $t=it?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,he={shaderID:X,shaderType:M.type,shaderName:M.name,vertexShader:Z,fragmentShader:tt,defines:M.defines,customVertexShaderID:y,customFragmentShaderID:F,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:V,batching:pt,batchingColor:pt&&C._colorsTexture!==null,instancing:K,instancingColor:K&&C.instanceColor!==null,instancingMorph:K&&C.morphTexture!==null,outputColorSpace:L===null?e.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:lt,matcap:ct,envMap:Tt,envMapMode:Tt&&D.mapping,envMapPMREM:it,envMapMaxLod:it?$t.length-1:null,envMapSize:it?$t[0].width:null,aoMap:$,lightMap:ot,bumpMap:xt,normalMap:gt,displacementMap:Vt,emissiveMap:Ft,normalMapObjectSpace:gt&&M.normalMapType===v0,normalMapTangentSpace:gt&&M.normalMapType===ka,packedNormalMap:gt&&M.normalMapType===ka&&F4(M.normalMap.format),metalnessMap:kt,roughnessMap:ie,anisotropy:Wt,anisotropyMap:se,clearcoat:q,clearcoatMap:U,clearcoatNormalMap:P,clearcoatRoughnessMap:et,diffuseRoughness:dn,diffuseRoughnessMap:_t,dispersion:xe,retroreflection:Ue,iridescence:Pt,iridescenceMap:mt,iridescenceThicknessMap:wt,sheen:sn,sheenColorMap:It,sheenRoughnessMap:ft,specularMap:ut,specularColorMap:Et,specularIntensityMap:H,transmission:Kt,transmissionMap:dt,thicknessMap:at,gradientMap:At,opaque:M.transparent===!1&&M.blending===xo&&M.alphaToCoverage===!1,alphaMap:St,alphaTest:bt,alphaHash:Xt,combine:M.combine,mapUv:lt&&u(M.map.channel),aoMapUv:$&&u(M.aoMap.channel),lightMapUv:ot&&u(M.lightMap.channel),bumpMapUv:xt&&u(M.bumpMap.channel),normalMapUv:gt&&u(M.normalMap.channel),displacementMapUv:Vt&&u(M.displacementMap.channel),emissiveMapUv:Ft&&u(M.emissiveMap.channel),metalnessMapUv:kt&&u(M.metalnessMap.channel),roughnessMapUv:ie&&u(M.roughnessMap.channel),anisotropyMapUv:se&&u(M.anisotropyMap.channel),clearcoatMapUv:U&&u(M.clearcoatMap.channel),clearcoatNormalMapUv:P&&u(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&u(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&u(M.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&u(M.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&u(M.iridescenceThicknessMap.channel),sheenColorMapUv:It&&u(M.sheenColorMap.channel),sheenRoughnessMapUv:ft&&u(M.sheenRoughnessMap.channel),specularMapUv:ut&&u(M.specularMap.channel),specularColorMapUv:Et&&u(M.specularColorMap.channel),specularIntensityMapUv:H&&u(M.specularIntensityMap.channel),transmissionMapUv:dt&&u(M.transmissionMap.channel),thicknessMapUv:at&&u(M.thicknessMap.channel),alphaMapUv:St&&u(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(gt||Wt),vertexNormals:!!N.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(lt||St),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||N.attributes.normal===void 0&&gt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:B,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:G,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:A.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:vt,decodeVideoTexture:lt&&M.map.isVideoTexture===!0&&Me.getTransfer(M.map.colorSpace)===Ce,decodeVideoTextureEmissive:Ft&&M.emissiveMap.isVideoTexture===!0&&Me.getTransfer(M.emissiveMap.colorSpace)===Ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Hn,flipSided:M.side===Dn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:de&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&M.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function x(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)S.push(R),S.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(g(S,M),_(S,M),S.push(e.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function g(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapPMREM),M.push(S.envMapMaxLod),M.push(S.envMapSize),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.diffuseRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.numSunLights),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numSunLightShadows),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.numLightProbeGrids),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function _(M,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function v(M){let S=d[M.type],R;if(S){let E=hs[S];R=z0.clone(E.uniforms)}else R=M.uniforms;return R}function T(M,S){let R=f.get(S);return R!==void 0?++R.usedTimes:(R=new N4(e,S,M,s),c.push(R),f.set(S,R)),R}function p(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),f.delete(M.cacheKey),M.destroy()}}function w(M){o.remove(M)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:p,releaseShaderCache:w,programs:c,dispose:b}}function B4(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);return o===void 0&&(o={},e.set(a,o)),o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function z4(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function rp(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function op(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,m,x,g,_){let v=e[t];return v===void 0?(v={id:d.id,object:d,geometry:u,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:_},e[t]=v):(v.id=d.id,v.object=d,v.geometry=u,v.material=m,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=_),t++,v}function l(d,u,m,x,g,_,v){v.reversedDepth===!0&&(g=-g);let T=o(d,u,m,x,g,_);m.transmission>0?i.push(T):m.transparent===!0?s.push(T):n.push(T)}function c(d,u,m,x,g,_){let v=o(d,u,m,x,g,_);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):n.unshift(v)}function f(d,u){n.length>1&&n.sort(d||z4),i.length>1&&i.sort(u||rp),s.length>1&&s.sort(u||rp)}function h(){for(let d=t,u=e.length;d<u;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function k4(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;return r===void 0?(a=new op,e.set(i,[a])):s>=r.length?(a=new op,r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function G4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new jt};break;case"SpotLight":n={position:new O,direction:new O,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new jt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":n={color:new jt,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=n,n}}}function V4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}function W4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function X4(e){let t=new G4,n=V4(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new fe,a=new fe;function o(c){let f=0,h=0,d=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let u=0,m=0,x=0,g=0,_=0,v=0,T=0,p=0,w=0,b=0,M=0,S=0,R=0,E=0;c.sort(W4);for(let A=0,k=c.length;A<k;A++){let N=c[A],W=N.color,z=N.intensity,D=N.distance,X=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Zs?X=N.shadow.map.texture:X=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)f+=W.r*z,h+=W.g*z,d+=W.b*z;else if(N.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(N.sh.coefficients[V],z);E++}else if(N.isSunLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let J=N.shadow,j=n.get(N);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[m]=j,i.sunShadowMap[m]=X;let G=J.getViewportCount();for(let Z=0;Z<G;Z++)i.sunShadowMatrix[x+Z]=J.getMatrix(Z),i.sunShadowCascade[x+Z]=J._cascadeData[Z];x+=G,m++}i.sun[u]=V,u++}else if(N.isDirectionalLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let J=N.shadow,j=n.get(N);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=X,i.directionalShadowMatrix[g]=N.shadow.matrix,w++}i.directional[g]=V,g++}else if(N.isSpotLight){let V=t.get(N);V.position.setFromMatrixPosition(N.matrixWorld),V.color.copy(W).multiplyScalar(z),V.distance=D,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),V.decay=N.decay,i.spot[v]=V;let J=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,J.updateMatrices(N),N.castShadow&&R++),i.spotLightMatrix[v]=J.matrix,N.castShadow){let j=n.get(N);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=X,M++}v++}else if(N.isRectAreaLight){let V=t.get(N);V.color.copy(W).multiplyScalar(z),V.halfWidth.set(N.width*.5,0,0),V.halfHeight.set(0,N.height*.5,0),i.rectArea[T]=V,T++}else if(N.isPointLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),V.distance=N.distance,V.decay=N.decay,N.castShadow){let J=N.shadow,j=n.get(N);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,j.shadowCameraNear=J.camera.near,j.shadowCameraFar=J.camera.far,i.pointShadow[_]=j,i.pointShadowMap[_]=X,i.pointShadowMatrix[_]=N.shadow.matrix,b++}i.point[_]=V,_++}else if(N.isHemisphereLight){let V=t.get(N);V.skyColor.copy(N.color).multiplyScalar(z),V.groundColor.copy(N.groundColor).multiplyScalar(z),i.hemi[p]=V,p++}}T>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=d;let C=i.hash;(C.sunLength!==u||C.directionalLength!==g||C.pointLength!==_||C.spotLength!==v||C.rectAreaLength!==T||C.hemiLength!==p||C.numSunShadows!==m||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==M||C.numSpotMaps!==S||C.numLightProbes!==E)&&(i.sun.length=u,i.directional.length=g,i.spot.length=v,i.rectArea.length=T,i.point.length=_,i.hemi.length=p,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=E,C.sunLength=u,C.directionalLength=g,C.pointLength=_,C.spotLength=v,C.rectAreaLength=T,C.hemiLength=p,C.numSunShadows=m,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=M,C.numSpotMaps=S,C.numLightProbes=E,i.version=H4++)}function l(c,f){let h=0,d=0,u=0,m=0,x=0,g=0,_=f.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let p=c[v];if(p.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(p.matrixWorld),w.direction.transformDirection(_),h++}else if(p.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),d++}else if(p.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(p.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),m++}else if(p.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(p.matrixWorld),w.position.applyMatrix4(_),a.identity(),r.copy(p.matrixWorld),r.premultiply(_),a.extractRotation(r),w.halfWidth.set(p.width*.5,0,0),w.halfHeight.set(0,p.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(p.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(p.matrixWorld),w.position.applyMatrix4(_),u++}else if(p.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(p.matrixWorld),w.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:i}}function ap(e){let t=new X4(e),n=[],i=[],s=[];function r(h){f.camera=h,n.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):n.push(h)}function o(h){i.push(h)}function l(){t.setup(n),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(n,h)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function q4(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ap(e),t.set(s,[o])):r>=a.length?(o=new ap(e),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:n,dispose:i}}function $4(e,t,n){let i=new Hs,s=new yt,r=new yt,a=new je,o=new nc,l=new ic,c={},f=n.maxTextureSize,h={[Ys]:Dn,[Dn]:Ys,[Hn]:Hn},d=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Y4,fragmentShader:Z4}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new rn;m.setAttribute("position",new Xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Rt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let _=this.type;this.render=function(b,M,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===$d&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let R=e.getRenderTarget(),E=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),A=e.state;A.setBlending(yr),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let k=_!==this.type;k&&M.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(W=>W.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,W=b.length;N<W;N++){let z=b[N],D=z.shadow;if(D===void 0){Qt("WebGLShadowMap:",z,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let X=D.getFrameExtents();s.multiply(X),r.copy(D.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/X.x),s.x=r.x*X.x,D.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/X.y),s.y=r.y*X.y,D.mapSize.y=r.y));let V=e.state.buffers.depth.getReversed();if(D.camera._reversedDepth=V,D.map===null||k===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===go){if(z.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new ui(s.x,s.y,{format:Zs,type:Yi,minFilter:jn,magFilter:jn,generateMipmaps:!1}),D.map.texture.name=z.name+".shadowMap",D.map.depthTexture=new Es(s.x,s.y,Li),D.map.depthTexture.name=z.name+".shadowMapDepth",D.map.depthTexture.format=bs,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=En,D.map.depthTexture.magFilter=En}else z.isPointLight?(D.map=new Rs(s.x),D.map.depthTexture=new da(s.x,qi)):(D.map=new ui(s.x,s.y),D.map.depthTexture=new Es(s.x,s.y,qi)),D.map.depthTexture.name=z.name+".shadowMap",D.map.depthTexture.format=bs,this.type===_r?(D.map.depthTexture.compareFunction=V?Yh:qh,D.map.depthTexture.minFilter=jn,D.map.depthTexture.magFilter=jn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=En,D.map.depthTexture.magFilter=En);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let J=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();z.isPointLight!==!0&&D.updateMatrices(z,S);let j=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let G=0;G<J;G++){let Z=D.getCamera(G);if(z.isPointLight){let tt=D.camera,y=D.matrix,F=z.distance||tt.far;F!==tt.far&&(tt.far=F,tt.updateProjectionMatrix()),Ga.setFromMatrixPosition(z.matrixWorld),tt.position.copy(Ga),au.copy(tt.position),au.add(j4[G]),tt.up.copy(J4[G]),tt.lookAt(au),tt.updateMatrixWorld(),y.makeTranslation(-Ga.x,-Ga.y,-Ga.z),lp.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),D._frustum.setFromProjectionMatrix(lp,tt.coordinateSystem,tt.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)e.setRenderTarget(D.map,G),e.clear();else{G===0&&(e.setRenderTarget(D.map),e.clear());let tt=D.getViewport(G);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),A.viewport(a)}i=D.getFrustum(G),p(M,S,Z,z,j,this.type)}D.isPointLightShadow!==!0&&this.type===go&&v(D,S),D.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(R,E,C)};function v(b,M){let S=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new ui(s.x,s.y,{format:Zs,type:Yi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(M,null,S,d,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(M,null,S,u,x,null)}function T(b,M,S,R){let E=null,C=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)E=C;else if(E=S.isPointLight===!0?l:o,e.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let A=E.uuid,k=M.uuid,N=c[A];N===void 0&&(N={},c[A]=N);let W=N[k];W===void 0&&(W=E.clone(),N[k]=W,M.addEventListener("dispose",w)),E=W}if(E.visible=M.visible,E.wireframe=M.wireframe,R===go?E.side=M.shadowSide!==null?M.shadowSide:M.side:E.side=M.shadowSide!==null?M.shadowSide:h[M.side],E.alphaMap=M.alphaMap,E.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,E.map=M.map,E.clipShadows=M.clipShadows,E.clippingPlanes=M.clippingPlanes,E.clipIntersection=M.clipIntersection,E.displacementMap=M.displacementMap,E.displacementScale=M.displacementScale,E.displacementBias=M.displacementBias,E.wireframeLinewidth=M.wireframeLinewidth,E.linewidth=M.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let A=e.properties.get(E);A.light=S}return E}function p(b,M,S,R,E,C){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===go)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let N=t.update(b),W=b.material;if(Array.isArray(W)){let z=N.groups;for(let D=0,X=z.length;D<X;D++){let V=z[D],J=W[V.materialIndex];if(J&&J.visible){let j=T(b,J,R,C);b.onBeforeShadow(e,b,M,S,N,j,V),e.renderBufferDirect(S,null,N,j,b,V),b.onAfterShadow(e,b,M,S,N,j,V)}}}else if(W.visible){let z=T(b,W,R,C);b.onBeforeShadow(e,b,M,S,N,z,null),e.renderBufferDirect(S,null,N,z,b,null),b.onAfterShadow(e,b,M,S,N,z,null)}}let k=b.children;for(let N=0,W=k.length;N<W;N++)p(k[N],M,S,R,E,C)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let R=c[S],E=b.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function K4(e,t){function n(){let H=!1,dt=new je,at=null,At=new je(0,0,0,0);return{setMask:function(St){at!==St&&!H&&(e.colorMask(St,St,St,St),at=St)},setLocked:function(St){H=St},setClear:function(St,bt,Xt,de,vt){vt===!0&&(St*=de,bt*=de,Xt*=de),dt.set(St,bt,Xt,de),At.equals(dt)===!1&&(e.clearColor(St,bt,Xt,de),At.copy(dt))},reset:function(){H=!1,at=null,At.set(-1,0,0,0)}}}function i(){let H=!1,dt=!1,at=null,At=null,St=null;return{setReversed:function(bt){if(dt!==bt){let Xt=t.get("EXT_clip_control");bt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),dt=bt;let de=St;St=null,this.setClear(de)}},getReversed:function(){return dt},setTest:function(bt){bt?B(e.DEPTH_TEST):K(e.DEPTH_TEST)},setMask:function(bt){at!==bt&&!H&&(e.depthMask(bt),at=bt)},setFunc:function(bt){if(dt&&(bt=I0[bt]),At!==bt){switch(bt){case Ol:e.depthFunc(e.NEVER);break;case Bl:e.depthFunc(e.ALWAYS);break;case zl:e.depthFunc(e.LESS);break;case no:e.depthFunc(e.LEQUAL);break;case kl:e.depthFunc(e.EQUAL);break;case Gl:e.depthFunc(e.GEQUAL);break;case Vl:e.depthFunc(e.GREATER);break;case Hl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}At=bt}},setLocked:function(bt){H=bt},setClear:function(bt){St!==bt&&(St=bt,dt&&(bt=1-bt),e.clearDepth(bt))},reset:function(){H=!1,at=null,At=null,St=null,dt=!1}}}function s(){let H=!1,dt=null,at=null,At=null,St=null,bt=null,Xt=null,de=null,vt=null;return{setTest:function($t){H||($t?B(e.STENCIL_TEST):K(e.STENCIL_TEST))},setMask:function($t){dt!==$t&&!H&&(e.stencilMask($t),dt=$t)},setFunc:function($t,he,Dt){(at!==$t||At!==he||St!==Dt)&&(e.stencilFunc($t,he,Dt),at=$t,At=he,St=Dt)},setOp:function($t,he,Dt){(bt!==$t||Xt!==he||de!==Dt)&&(e.stencilOp($t,he,Dt),bt=$t,Xt=he,de=Dt)},setLocked:function($t){H=$t},setClear:function($t){vt!==$t&&(e.clearStencil($t),vt=$t)},reset:function(){H=!1,dt=null,at=null,At=null,St=null,bt=null,Xt=null,de=null,vt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,f={},h={},d={},u=new WeakMap,m=[],x=null,g=!1,_=null,v=null,T=null,p=null,w=null,b=null,M=null,S=new jt(0,0,0),R=0,E=!1,C=null,A=null,k=null,N=null,W=null,z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,X=0,V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),D=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),D=X>=2);let J=null,j={},G=e.getParameter(e.SCISSOR_BOX),Z=e.getParameter(e.VIEWPORT),tt=new je().fromArray(G),y=new je().fromArray(Z);function F(H,dt,at,At){let St=new Uint8Array(4),bt=e.createTexture();e.bindTexture(H,bt),e.texParameteri(H,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(H,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Xt=0;Xt<at;Xt++)H===e.TEXTURE_3D||H===e.TEXTURE_2D_ARRAY?e.texImage3D(dt,0,e.RGBA,1,1,At,0,e.RGBA,e.UNSIGNED_BYTE,St):e.texImage2D(dt+Xt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,St);return bt}let L={};L[e.TEXTURE_2D]=F(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=F(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=F(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=F(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),B(e.DEPTH_TEST),a.setFunc(no),xt(!1),gt(Eh),B(e.CULL_FACE),$(yr);function B(H){f[H]!==!0&&(e.enable(H),f[H]=!0)}function K(H){f[H]!==!1&&(e.disable(H),f[H]=!1)}function pt(H,dt){return d[H]!==dt?(e.bindFramebuffer(H,dt),d[H]=dt,H===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=dt),H===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=dt),!0):!1}function lt(H,dt){let at=m,At=!1;if(H){at=u.get(dt),at===void 0&&(at=[],u.set(dt,at));let St=H.textures;if(at.length!==St.length||at[0]!==e.COLOR_ATTACHMENT0){for(let bt=0,Xt=St.length;bt<Xt;bt++)at[bt]=e.COLOR_ATTACHMENT0+bt;at.length=St.length,At=!0}}else at[0]!==e.BACK&&(at[0]=e.BACK,At=!0);At&&e.drawBuffers(at)}function ct(H){return x!==H?(e.useProgram(H),x=H,!0):!1}let Tt={[vr]:e.FUNC_ADD,[Qd]:e.FUNC_SUBTRACT,[t0]:e.FUNC_REVERSE_SUBTRACT};Tt[e0]=e.MIN,Tt[n0]=e.MAX;let it={[i0]:e.ZERO,[s0]:e.ONE,[r0]:e.SRC_COLOR,[Ph]:e.SRC_ALPHA,[h0]:e.SRC_ALPHA_SATURATE,[c0]:e.DST_COLOR,[a0]:e.DST_ALPHA,[o0]:e.ONE_MINUS_SRC_COLOR,[Ih]:e.ONE_MINUS_SRC_ALPHA,[f0]:e.ONE_MINUS_DST_COLOR,[l0]:e.ONE_MINUS_DST_ALPHA,[u0]:e.CONSTANT_COLOR,[d0]:e.ONE_MINUS_CONSTANT_COLOR,[p0]:e.CONSTANT_ALPHA,[m0]:e.ONE_MINUS_CONSTANT_ALPHA};function $(H,dt,at,At,St,bt,Xt,de,vt,$t){if(H===yr){g===!0&&(K(e.BLEND),g=!1);return}if(g===!1&&(B(e.BLEND),g=!0),H!==Kd){if(H!==_||$t!==E){if((v!==vr||w!==vr)&&(e.blendEquation(e.FUNC_ADD),v=vr,w=vr),$t)switch(H){case xo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ah:e.blendFunc(e.ONE,e.ONE);break;case Ch:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Rh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ne("WebGLState: Invalid blending: ",H);break}else switch(H){case xo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ah:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ch:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",H);break}T=null,p=null,b=null,M=null,S.set(0,0,0),R=0,_=H,E=$t}return}St=St||dt,bt=bt||at,Xt=Xt||At,(dt!==v||St!==w)&&(e.blendEquationSeparate(Tt[dt],Tt[St]),v=dt,w=St),(at!==T||At!==p||bt!==b||Xt!==M)&&(e.blendFuncSeparate(it[at],it[At],it[bt],it[Xt]),T=at,p=At,b=bt,M=Xt),(de.equals(S)===!1||vt!==R)&&(e.blendColor(de.r,de.g,de.b,vt),S.copy(de),R=vt),_=H,E=!1}function ot(H,dt){H.side===Hn?K(e.CULL_FACE):B(e.CULL_FACE);let at=H.side===Dn;dt&&(at=!at),xt(at),H.blending===xo&&H.transparent===!1?$(yr):$(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let At=H.stencilWrite;o.setTest(At),At&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ft(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?B(e.SAMPLE_ALPHA_TO_COVERAGE):K(e.SAMPLE_ALPHA_TO_COVERAGE)}function xt(H){C!==H&&(H?e.frontFace(e.CW):e.frontFace(e.CCW),C=H)}function gt(H){H!==jd?(B(e.CULL_FACE),H!==A&&(H===Eh?e.cullFace(e.BACK):H===Jd?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):K(e.CULL_FACE),A=H}function Vt(H){H!==k&&(D&&e.lineWidth(H),k=H)}function Ft(H,dt,at){H?(B(e.POLYGON_OFFSET_FILL),(N!==dt||W!==at)&&(N=dt,W=at,a.getReversed()&&(dt=-dt,at=-at),e.polygonOffset(dt,at))):K(e.POLYGON_OFFSET_FILL)}function kt(H){H?B(e.SCISSOR_TEST):K(e.SCISSOR_TEST)}function ie(H){H===void 0&&(H=e.TEXTURE0+z-1),J!==H&&(e.activeTexture(H),J=H)}function Wt(H,dt,at){at===void 0&&(J===null?at=e.TEXTURE0+z-1:at=J);let At=j[at];At===void 0&&(At={type:void 0,texture:void 0},j[at]=At),(At.type!==H||At.texture!==dt)&&(J!==at&&(e.activeTexture(at),J=at),e.bindTexture(H,dt||L[H]),At.type=H,At.texture=dt)}function q(){let H=j[J];H!==void 0&&H.type!==void 0&&(e.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function dn(){try{e.compressedTexImage2D(...arguments)}catch(H){ne("WebGLState:",H)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(H){ne("WebGLState:",H)}}function Ue(){try{e.texSubImage2D(...arguments)}catch(H){ne("WebGLState:",H)}}function Pt(){try{e.texSubImage3D(...arguments)}catch(H){ne("WebGLState:",H)}}function sn(){try{e.compressedTexSubImage2D(...arguments)}catch(H){ne("WebGLState:",H)}}function Kt(){try{e.compressedTexSubImage3D(...arguments)}catch(H){ne("WebGLState:",H)}}function se(){try{e.texStorage2D(...arguments)}catch(H){ne("WebGLState:",H)}}function U(){try{e.texStorage3D(...arguments)}catch(H){ne("WebGLState:",H)}}function P(){try{e.texImage2D(...arguments)}catch(H){ne("WebGLState:",H)}}function et(){try{e.texImage3D(...arguments)}catch(H){ne("WebGLState:",H)}}function _t(H){return h[H]!==void 0?h[H]:e.getParameter(H)}function mt(H,dt){h[H]!==dt&&(e.pixelStorei(H,dt),h[H]=dt)}function wt(H){tt.equals(H)===!1&&(e.scissor(H.x,H.y,H.z,H.w),tt.copy(H))}function It(H){y.equals(H)===!1&&(e.viewport(H.x,H.y,H.z,H.w),y.copy(H))}function ft(H,dt){let at=c.get(dt);at===void 0&&(at=new WeakMap,c.set(dt,at));let At=at.get(H);At===void 0&&(At=e.getUniformBlockIndex(dt,H.name),e.uniformBlockBinding(dt,At,At),at.set(H,At))}function ut(H,dt,at){let St=c.get(dt).get(H);l[St]!==at&&(e.bindBufferBase(e.UNIFORM_BUFFER,St,at),l[St]=at)}function Et(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},h={},J=null,j={},d={},l={},u=new WeakMap,m=[],x=null,g=!1,_=null,v=null,T=null,p=null,w=null,b=null,M=null,S=new jt(0,0,0),R=0,E=!1,C=null,A=null,k=null,N=null,W=null,tt.set(0,0,e.canvas.width,e.canvas.height),y.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:B,disable:K,bindFramebuffer:pt,drawBuffers:lt,useProgram:ct,setBlending:$,setMaterial:ot,setFlipSided:xt,setCullFace:gt,setLineWidth:Vt,setPolygonOffset:Ft,setScissorTest:kt,activeTexture:ie,bindTexture:Wt,unbindTexture:q,compressedTexImage2D:dn,compressedTexImage3D:xe,texImage2D:P,texImage3D:et,pixelStorei:mt,getParameter:_t,updateUBOMapping:ft,uniformBlockBinding:ut,texStorage2D:se,texStorage3D:U,texSubImage2D:Ue,texSubImage3D:Pt,compressedTexSubImage2D:sn,compressedTexSubImage3D:Kt,scissor:wt,viewport:It,reset:Et}}function Q4(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,f=new WeakMap,h=new Set,d,u=new WeakMap,m=new Set,x=new FinalizationRegistry(U=>m.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(U,P){return g?new OffscreenCanvas(U,P):ia("canvas")}function v(U,P,et){let _t=1,mt=se(U);if((mt.width>et||mt.height>et)&&(_t=et/Math.max(mt.width,mt.height)),_t<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let wt=Math.floor(_t*mt.width),It=Math.floor(_t*mt.height);d===void 0&&(d=_(wt,It));let ft=P?_(wt,It):d;return ft.width=wt,ft.height=It,ft.getContext("2d").drawImage(U,0,0,wt,It),Qt("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+wt+"x"+It+")."),ft}else return"data"in U&&Qt("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),U;return U}function T(U){return U.generateMipmaps}function p(U){e.generateMipmap(U)}function w(U){return U.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?e.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(U,P,et,_t,mt,wt=!1){if(U!==null){if(e[U]!==void 0)return e[U];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let It;_t&&(It=t.get("EXT_texture_norm16"),It||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=P;if(P===e.RED&&(et===e.FLOAT&&(ft=e.R32F),et===e.HALF_FLOAT&&(ft=e.R16F),et===e.UNSIGNED_BYTE&&(ft=e.R8),et===e.UNSIGNED_SHORT&&It&&(ft=It.R16_EXT),et===e.SHORT&&It&&(ft=It.R16_SNORM_EXT)),P===e.RED_INTEGER&&(et===e.UNSIGNED_BYTE&&(ft=e.R8UI),et===e.UNSIGNED_SHORT&&(ft=e.R16UI),et===e.UNSIGNED_INT&&(ft=e.R32UI),et===e.BYTE&&(ft=e.R8I),et===e.SHORT&&(ft=e.R16I),et===e.INT&&(ft=e.R32I)),P===e.RG&&(et===e.FLOAT&&(ft=e.RG32F),et===e.HALF_FLOAT&&(ft=e.RG16F),et===e.UNSIGNED_BYTE&&(ft=e.RG8),et===e.UNSIGNED_SHORT&&It&&(ft=It.RG16_EXT),et===e.SHORT&&It&&(ft=It.RG16_SNORM_EXT)),P===e.RG_INTEGER&&(et===e.UNSIGNED_BYTE&&(ft=e.RG8UI),et===e.UNSIGNED_SHORT&&(ft=e.RG16UI),et===e.UNSIGNED_INT&&(ft=e.RG32UI),et===e.BYTE&&(ft=e.RG8I),et===e.SHORT&&(ft=e.RG16I),et===e.INT&&(ft=e.RG32I)),P===e.RGB_INTEGER&&(et===e.UNSIGNED_BYTE&&(ft=e.RGB8UI),et===e.UNSIGNED_SHORT&&(ft=e.RGB16UI),et===e.UNSIGNED_INT&&(ft=e.RGB32UI),et===e.BYTE&&(ft=e.RGB8I),et===e.SHORT&&(ft=e.RGB16I),et===e.INT&&(ft=e.RGB32I)),P===e.RGBA_INTEGER&&(et===e.UNSIGNED_BYTE&&(ft=e.RGBA8UI),et===e.UNSIGNED_SHORT&&(ft=e.RGBA16UI),et===e.UNSIGNED_INT&&(ft=e.RGBA32UI),et===e.BYTE&&(ft=e.RGBA8I),et===e.SHORT&&(ft=e.RGBA16I),et===e.INT&&(ft=e.RGBA32I)),P===e.RGB&&(et===e.UNSIGNED_SHORT&&It&&(ft=It.RGB16_EXT),et===e.SHORT&&It&&(ft=It.RGB16_SNORM_EXT),et===e.UNSIGNED_INT_5_9_9_9_REV&&(ft=e.RGB9_E5),et===e.UNSIGNED_INT_10F_11F_11F_REV&&(ft=e.R11F_G11F_B10F)),P===e.RGBA){let ut=wt?na:Me.getTransfer(mt);et===e.FLOAT&&(ft=e.RGBA32F),et===e.HALF_FLOAT&&(ft=e.RGBA16F),et===e.UNSIGNED_BYTE&&(ft=ut===Ce?e.SRGB8_ALPHA8:e.RGBA8),et===e.UNSIGNED_SHORT&&It&&(ft=It.RGBA16_EXT),et===e.SHORT&&It&&(ft=It.RGBA16_SNORM_EXT),et===e.UNSIGNED_SHORT_4_4_4_4&&(ft=e.RGBA4),et===e.UNSIGNED_SHORT_5_5_5_1&&(ft=e.RGB5_A1)}return(ft===e.R16F||ft===e.R32F||ft===e.RG16F||ft===e.RG32F||ft===e.RGBA16F||ft===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function M(U,P){let et;return U?P===null||P===qi||P===Sr?et=e.DEPTH24_STENCIL8:P===Li?et=e.DEPTH32F_STENCIL8:P===yo&&(et=e.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===qi||P===Sr?et=e.DEPTH_COMPONENT24:P===Li?et=e.DEPTH_COMPONENT32F:P===yo&&(et=e.DEPTH_COMPONENT16),et}function S(U,P){return T(U)===!0||U.isFramebufferTexture&&U.minFilter!==En&&U.minFilter!==jn?Math.log2(Math.max(P.width,P.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?P.mipmaps.length:1}function R(U){let P=new WeakRef(U);i.get(U).__ref=P,m.add(P),x.register(U,P,P)}function E(U){let P=i.get(U).__ref;P!==void 0&&(m.delete(P),x.unregister(P))}function C(U){k(U.target)}function A(U){N(U.target)}function k(U){U.removeEventListener("dispose",C),E(U),z(U),U.isVideoTexture&&f.delete(U),U.isHTMLTexture&&h.delete(U)}function N(U){U.removeEventListener("dispose",A),E(U),X(U)}function W(){for(let U of m){let P=U.deref();P!==void 0&&(P.isRenderTarget===!0?N(P):k(P))}m.clear(),h.clear()}function z(U){let P=i.get(U);if(P.__webglInit===void 0)return;let et=U.source,_t=u.get(et);if(_t){let mt=_t[P.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&D(U),Object.keys(_t).length===0&&u.delete(et)}i.remove(U)}function D(U){let P=i.get(U);e.deleteTexture(P.__webglTexture);let et=U.source,_t=u.get(et);delete _t[P.__cacheKey],a.memory.textures--}function X(U){let P=i.get(U);P.__depthDisposeCallback&&P.__depthDisposeCallback();let et=U.depthTexture;if(et&&et.renderTarget===U&&k(et),U.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(P.__webglFramebuffer[mt]))for(let wt=0;wt<P.__webglFramebuffer[mt].length;wt++)e.deleteFramebuffer(P.__webglFramebuffer[mt][wt]);else e.deleteFramebuffer(P.__webglFramebuffer[mt]);P.__webglDepthbuffer&&e.deleteRenderbuffer(P.__webglDepthbuffer[mt])}else{if(Array.isArray(P.__webglFramebuffer))for(let mt=0;mt<P.__webglFramebuffer.length;mt++)e.deleteFramebuffer(P.__webglFramebuffer[mt]);else e.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&e.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&e.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let mt=0;mt<P.__webglColorRenderbuffer.length;mt++)P.__webglColorRenderbuffer[mt]&&e.deleteRenderbuffer(P.__webglColorRenderbuffer[mt]);P.__webglDepthRenderbuffer&&e.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let _t=U.textures;for(let mt=0,wt=_t.length;mt<wt;mt++){let It=i.get(_t[mt]);It.__webglTexture&&(e.deleteTexture(It.__webglTexture),a.memory.textures--),i.remove(_t[mt])}i.remove(U)}let V=0;function J(){V=0}function j(){return V}function G(U){V=U}function Z(){let U=V;return U>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,U}function tt(U){let P=[];return P.push(U.wrapS),P.push(U.wrapT),P.push(U.wrapR||0),P.push(U.magFilter),P.push(U.minFilter),P.push(U.anisotropy),P.push(U.internalFormat),P.push(U.format),P.push(U.type),P.push(U.generateMipmaps),P.push(U.mipmapsAutoUpdate),P.push(U.premultiplyAlpha),P.push(U.flipY),P.push(U.unpackAlignment),P.push(U.colorSpace),P.join()}function y(U,P){let et=i.get(U);if(U.isVideoTexture&&sn(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&et.__version!==U.version){let _t=U.image;if(_t===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(et,U,P);return}}else U.isExternalTexture&&(et.__webglTexture=U.sourceTexture?U.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,et.__webglTexture,e.TEXTURE0+P)}function F(U,P){let et=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&et.__version!==U.version){ot(et,U,P);return}else U.isExternalTexture&&(et.__webglTexture=U.sourceTexture?U.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,et.__webglTexture,e.TEXTURE0+P)}function L(U,P){let et=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&et.__version!==U.version){ot(et,U,P);return}n.bindTexture(e.TEXTURE_3D,et.__webglTexture,e.TEXTURE0+P)}function B(U,P){let et=i.get(U);if(U.version>0&&et.__version!==U.version){xt(et,U,P);return}n.bindTexture(e.TEXTURE_CUBE_MAP,et.__webglTexture,e.TEXTURE0+P)}let K={[Gs]:e.REPEAT,[ns]:e.CLAMP_TO_EDGE,[Wl]:e.MIRRORED_REPEAT},pt={[En]:e.NEAREST,[_0]:e.NEAREST_MIPMAP_NEAREST,[Da]:e.NEAREST_MIPMAP_LINEAR,[jn]:e.LINEAR,[_c]:e.LINEAR_MIPMAP_NEAREST,[gi]:e.LINEAR_MIPMAP_LINEAR},lt={[S0]:e.NEVER,[Zh]:e.ALWAYS,[w0]:e.LESS,[qh]:e.LEQUAL,[b0]:e.EQUAL,[Yh]:e.GEQUAL,[T0]:e.GREATER,[E0]:e.NOTEQUAL};function ct(U,P){if(P.type===Li&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===jn||P.magFilter===_c||P.magFilter===Da||P.magFilter===gi||P.minFilter===jn||P.minFilter===_c||P.minFilter===Da||P.minFilter===gi)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(U,e.TEXTURE_WRAP_S,K[P.wrapS]),e.texParameteri(U,e.TEXTURE_WRAP_T,K[P.wrapT]),(U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY)&&e.texParameteri(U,e.TEXTURE_WRAP_R,K[P.wrapR]),e.texParameteri(U,e.TEXTURE_MAG_FILTER,pt[P.magFilter]),e.texParameteri(U,e.TEXTURE_MIN_FILTER,pt[P.minFilter]),P.compareFunction&&(e.texParameteri(U,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(U,e.TEXTURE_COMPARE_FUNC,lt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===En||P.minFilter!==Da&&P.minFilter!==gi||P.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");e.texParameterf(U,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Tt(U,P){let et=!1;U.__webglInit===void 0&&(U.__webglInit=!0,P.addEventListener("dispose",C),R(P));let _t=P.source,mt=u.get(_t);mt===void 0&&(mt={},u.set(_t,mt));let wt=tt(P);if(wt!==U.__cacheKey){mt[wt]===void 0&&(mt[wt]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,et=!0),mt[wt].usedTimes++;let It=mt[U.__cacheKey];It!==void 0&&(mt[U.__cacheKey].usedTimes--,It.usedTimes===0&&D(P)),U.__cacheKey=wt,U.__webglTexture=mt[wt].texture}return et}function it(U,P,et){return Math.floor(Math.floor(U/et)/P)}function $(U,P,et,_t){let wt=U.updateRanges;if(wt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,P.width,P.height,et,_t,P.data);else{wt.sort((H,dt)=>H.start-dt.start);let It=0;for(let H=1;H<wt.length;H++){let dt=wt[It],at=wt[H],At=dt.start+dt.count,St=it(at.start,P.width,4),bt=it(dt.start,P.width,4);at.start<=At+1&&St===bt&&it(at.start+at.count-1,P.width,4)===St?dt.count=Math.max(dt.count,at.start+at.count-dt.start):(++It,wt[It]=at)}wt.length=It+1;let ft=n.getParameter(e.UNPACK_ROW_LENGTH),ut=n.getParameter(e.UNPACK_SKIP_PIXELS),Et=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,P.width);for(let H=0,dt=wt.length;H<dt;H++){let at=wt[H],At=Math.floor(at.start/4),St=Math.ceil(at.count/4),bt=At%P.width,Xt=Math.floor(At/P.width),de=St,vt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,bt),n.pixelStorei(e.UNPACK_SKIP_ROWS,Xt),n.texSubImage2D(e.TEXTURE_2D,0,bt,Xt,de,vt,et,_t,P.data)}U.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,ft),n.pixelStorei(e.UNPACK_SKIP_PIXELS,ut),n.pixelStorei(e.UNPACK_SKIP_ROWS,Et)}}function ot(U,P,et){let _t=e.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(_t=e.TEXTURE_2D_ARRAY),P.isData3DTexture&&(_t=e.TEXTURE_3D);let mt=Tt(U,P),wt=P.source;n.bindTexture(_t,U.__webglTexture,e.TEXTURE0+et);let It=i.get(wt);if(wt.version!==It.__version||mt===!0){if(n.activeTexture(e.TEXTURE0+et),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let vt=Me.getPrimaries(Me.workingColorSpace),$t=P.colorSpace===Cs?null:Me.getPrimaries(P.colorSpace),he=P.colorSpace===Cs||vt===$t?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}n.pixelStorei(e.UNPACK_ALIGNMENT,P.unpackAlignment);let ut=v(P.image,!1,s.maxTextureSize);ut=Kt(P,ut);let Et=r.convert(P.format,P.colorSpace),H=r.convert(P.type),dt=b(P.internalFormat,Et,H,P.normalized,P.colorSpace,P.isVideoTexture);ct(_t,P);let at,At=P.mipmaps,St=P.isVideoTexture!==!0,bt=It.__version===void 0||mt===!0,Xt=wt.dataReady,de=S(P,ut);if(P.isDepthTexture)dt=M(P.format===As,P.type),bt&&(St?n.texStorage2D(e.TEXTURE_2D,1,dt,ut.width,ut.height):n.texImage2D(e.TEXTURE_2D,0,dt,ut.width,ut.height,0,Et,H,null));else if(P.isDataTexture)if(At.length>0){St&&bt&&n.texStorage2D(e.TEXTURE_2D,de,dt,At[0].width,At[0].height);for(let vt=0,$t=At.length;vt<$t;vt++)at=At[vt],St?Xt&&n.texSubImage2D(e.TEXTURE_2D,vt,0,0,at.width,at.height,Et,H,at.data):n.texImage2D(e.TEXTURE_2D,vt,dt,at.width,at.height,0,Et,H,at.data);P.generateMipmaps=!1}else St?(bt&&n.texStorage2D(e.TEXTURE_2D,de,dt,ut.width,ut.height),Xt&&$(P,ut,Et,H)):n.texImage2D(e.TEXTURE_2D,0,dt,ut.width,ut.height,0,Et,H,ut.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){St&&bt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,de,dt,At[0].width,At[0].height,ut.depth);for(let vt=0,$t=At.length;vt<$t;vt++)if(at=At[vt],P.format!==Zi)if(Et!==null)if(St){if(Xt)if(P.layerUpdates.size>0){let he=su(at.width,at.height,P.format,P.type);for(let Dt of P.layerUpdates){let Le=at.data.subarray(Dt*he/at.data.BYTES_PER_ELEMENT,(Dt+1)*he/at.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,vt,0,0,Dt,at.width,at.height,1,Et,Le)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,vt,0,0,0,at.width,at.height,ut.depth,Et,at.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,vt,dt,at.width,at.height,ut.depth,0,at.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Xt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,vt,0,0,0,at.width,at.height,ut.depth,Et,H,at.data):n.texImage3D(e.TEXTURE_2D_ARRAY,vt,dt,at.width,at.height,ut.depth,0,Et,H,at.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{St&&bt&&n.texStorage2D(e.TEXTURE_2D,de,dt,At[0].width,At[0].height);for(let vt=0,$t=At.length;vt<$t;vt++)at=At[vt],P.format!==Zi?Et!==null?St?Xt&&n.compressedTexSubImage2D(e.TEXTURE_2D,vt,0,0,at.width,at.height,Et,at.data):n.compressedTexImage2D(e.TEXTURE_2D,vt,dt,at.width,at.height,0,at.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Xt&&n.texSubImage2D(e.TEXTURE_2D,vt,0,0,at.width,at.height,Et,H,at.data):n.texImage2D(e.TEXTURE_2D,vt,dt,at.width,at.height,0,Et,H,at.data)}else if(P.isDataArrayTexture)if(St){if(bt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,de,dt,ut.width,ut.height,ut.depth),Xt)if(P.layerUpdates.size>0){let vt=su(ut.width,ut.height,P.format,P.type);for(let $t of P.layerUpdates){let he=ut.data.subarray($t*vt/ut.data.BYTES_PER_ELEMENT,($t+1)*vt/ut.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$t,ut.width,ut.height,1,Et,H,he)}P.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Et,H,ut.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,dt,ut.width,ut.height,ut.depth,0,Et,H,ut.data);else if(P.isData3DTexture)St?(bt&&n.texStorage3D(e.TEXTURE_3D,de,dt,ut.width,ut.height,ut.depth),Xt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Et,H,ut.data)):n.texImage3D(e.TEXTURE_3D,0,dt,ut.width,ut.height,ut.depth,0,Et,H,ut.data);else if(P.isFramebufferTexture){if(bt)if(St)n.texStorage2D(e.TEXTURE_2D,de,dt,ut.width,ut.height);else{let vt=ut.width,$t=ut.height;for(let he=0;he<de;he++)n.texImage2D(e.TEXTURE_2D,he,dt,vt,$t,0,Et,H,null),vt>>=1,$t>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in e){let vt=e.canvas;if(vt.hasAttribute("layoutsubtree")||vt.setAttribute("layoutsubtree","true"),ut.parentNode!==vt){vt.appendChild(ut),h.add(P),vt.onpaint=$t=>{let he=$t.changedElements;for(let Dt of h)he.includes(Dt.image)&&(Dt.needsUpdate=!0)},vt.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,ut);else{let he=e.RGBA,Dt=e.RGBA,Le=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,he,Dt,Le,ut)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(At.length>0){if(St&&bt){let vt=se(At[0]);n.texStorage2D(e.TEXTURE_2D,de,dt,vt.width,vt.height)}for(let vt=0,$t=At.length;vt<$t;vt++)at=At[vt],St?Xt&&n.texSubImage2D(e.TEXTURE_2D,vt,0,0,Et,H,at):n.texImage2D(e.TEXTURE_2D,vt,dt,Et,H,at);P.generateMipmaps=!1}else if(St){if(bt){let vt=se(ut);n.texStorage2D(e.TEXTURE_2D,de,dt,vt.width,vt.height)}Xt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Et,H,ut)}else n.texImage2D(e.TEXTURE_2D,0,dt,Et,H,ut);T(P)&&P.mipmapsAutoUpdate===!0&&p(_t),It.__version=wt.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function xt(U,P,et){if(P.image.length!==6)return;let _t=Tt(U,P),mt=P.source;n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+et);let wt=i.get(mt);if(mt.version!==wt.__version||_t===!0){n.activeTexture(e.TEXTURE0+et);let It=Me.getPrimaries(Me.workingColorSpace),ft=P.colorSpace===Cs?null:Me.getPrimaries(P.colorSpace),ut=P.colorSpace===Cs||It===ft?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Et=P.isCompressedTexture||P.image[0].isCompressedTexture,H=P.image[0]&&P.image[0].isDataTexture,dt=[];for(let Dt=0;Dt<6;Dt++)!Et&&!H?dt[Dt]=v(P.image[Dt],!0,s.maxCubemapSize):dt[Dt]=H?P.image[Dt].image:P.image[Dt],dt[Dt]=Kt(P,dt[Dt]);let at=dt[0],At=r.convert(P.format,P.colorSpace),St=r.convert(P.type),bt=b(P.internalFormat,At,St,P.normalized,P.colorSpace),Xt=P.isVideoTexture!==!0,de=wt.__version===void 0||_t===!0,vt=mt.dataReady,$t=S(P,at);ct(e.TEXTURE_CUBE_MAP,P);let he;if(P.isDepthTexture){if(bt=M(P.format===As,P.type),de)if(Xt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,bt,at.width,at.height);else for(let Dt=0;Dt<6;Dt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,bt,at.width,at.height,0,At,St,null)}else if(Et){Xt&&de&&n.texStorage2D(e.TEXTURE_CUBE_MAP,$t,bt,at.width,at.height);for(let Dt=0;Dt<6;Dt++){he=dt[Dt].mipmaps;for(let Le=0;Le<he.length;Le++){let wn=he[Le];P.format!==Zi?At!==null?Xt?vt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Le,0,0,wn.width,wn.height,At,wn.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Le,bt,wn.width,wn.height,0,wn.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?vt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Le,0,0,wn.width,wn.height,At,St,wn.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Le,bt,wn.width,wn.height,0,At,St,wn.data)}}}else{if(he=P.mipmaps,Xt&&de){he.length>0&&$t++;let Dt=se(dt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,$t,bt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(H){Xt?vt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,dt[Dt].width,dt[Dt].height,At,St,dt[Dt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,bt,dt[Dt].width,dt[Dt].height,0,At,St,dt[Dt].data);for(let Le=0;Le<he.length;Le++){let Ds=he[Le].image[Dt].image;Xt?vt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Le+1,0,0,Ds.width,Ds.height,At,St,Ds.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Le+1,bt,Ds.width,Ds.height,0,At,St,Ds.data)}}else{Xt?vt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,At,St,dt[Dt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,bt,At,St,dt[Dt]);for(let Le=0;Le<he.length;Le++){let wn=he[Le];Xt?vt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Le+1,0,0,At,St,wn.image[Dt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Le+1,bt,At,St,wn.image[Dt])}}}T(P)&&P.mipmapsAutoUpdate===!0&&p(e.TEXTURE_CUBE_MAP),wt.__version=mt.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function gt(U,P,et,_t,mt,wt){let It=r.convert(et.format,et.colorSpace),ft=r.convert(et.type),ut=b(et.internalFormat,It,ft,et.normalized,et.colorSpace),Et=i.get(P),H=i.get(et);if(H.__renderTarget=P,!Et.__hasExternalTextures){let dt=Math.max(1,P.width>>wt),at=Math.max(1,P.height>>wt);mt===e.TEXTURE_3D||mt===e.TEXTURE_2D_ARRAY?n.texImage3D(mt,wt,ut,dt,at,P.depth,0,It,ft,null):n.texImage2D(mt,wt,ut,dt,at,0,It,ft,null)}n.bindFramebuffer(e.FRAMEBUFFER,U),Pt(P)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_t,mt,H.__webglTexture,0,Ue(P)):(mt===e.TEXTURE_2D||mt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,_t,mt,H.__webglTexture,wt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Vt(U,P,et){if(e.bindRenderbuffer(e.RENDERBUFFER,U),P.depthBuffer){let _t=P.depthTexture,mt=_t&&_t.isDepthTexture?_t.type:null,wt=M(P.stencilBuffer,mt),It=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Pt(P)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ue(P),wt,P.width,P.height):et?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ue(P),wt,P.width,P.height):e.renderbufferStorage(e.RENDERBUFFER,wt,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,It,e.RENDERBUFFER,U)}else{let _t=P.textures;for(let mt=0;mt<_t.length;mt++){let wt=_t[mt],It=r.convert(wt.format,wt.colorSpace),ft=r.convert(wt.type),ut=b(wt.internalFormat,It,ft,wt.normalized,wt.colorSpace);Pt(P)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ue(P),ut,P.width,P.height):et?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ue(P),ut,P.width,P.height):e.renderbufferStorage(e.RENDERBUFFER,ut,P.width,P.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ft(U,P,et){let _t=P.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,U),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(P.depthTexture);mt.__renderTarget=P;let wt=_t?P.depthTexture.image[0]:P.depthTexture.image;(!mt.__webglTexture||wt.width!==P.width||wt.height!==P.height)&&(wt.width=P.width,wt.height=P.height,P.depthTexture.needsUpdate=!0),_t?B(P.depthTexture,0):y(P.depthTexture,0);let It=mt.__webglTexture,ft=Ue(P),ut=_t?e.TEXTURE_CUBE_MAP_POSITIVE_X+et:e.TEXTURE_2D,Et=P.depthTexture.format===As?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(P.depthTexture.format===bs)Pt(P)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Et,ut,It,0,ft):e.framebufferTexture2D(e.FRAMEBUFFER,Et,ut,It,0);else if(P.depthTexture.format===As)Pt(P)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Et,ut,It,0,ft):e.framebufferTexture2D(e.FRAMEBUFFER,Et,ut,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(U){let P=i.get(U),et=U.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==U.depthTexture){let _t=U.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),_t){let mt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,_t.removeEventListener("dispose",mt)};_t.addEventListener("dispose",mt),P.__depthDisposeCallback=mt}P.__boundDepthTexture=_t}if(U.depthTexture&&!P.__autoAllocateDepthBuffer)if(et)for(let _t=0;_t<6;_t++)Ft(P.__webglFramebuffer[_t],U,_t);else U.texture.mipmaps.length>0?Ft(P.__webglFramebuffer[0],U,0):Ft(P.__webglFramebuffer,U,0);else if(et){P.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(n.bindFramebuffer(e.FRAMEBUFFER,P.__webglFramebuffer[_t]),P.__webglDepthbuffer[_t]===void 0)P.__webglDepthbuffer[_t]=e.createRenderbuffer(),Vt(P.__webglDepthbuffer[_t],U,!1);else{let mt=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,wt=P.__webglDepthbuffer[_t];e.bindRenderbuffer(e.RENDERBUFFER,wt),e.framebufferRenderbuffer(e.FRAMEBUFFER,mt,e.RENDERBUFFER,wt)}}else if(U.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,P.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=e.createRenderbuffer(),Vt(P.__webglDepthbuffer,U,!1);else{let mt=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,wt=P.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,wt),e.framebufferRenderbuffer(e.FRAMEBUFFER,mt,e.RENDERBUFFER,wt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ie(U,P,et){let _t=i.get(U);P!==void 0&&gt(_t.__webglFramebuffer,U,U.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),et!==void 0&&kt(U)}function Wt(U){let P=U.texture,et=i.get(U),_t=i.get(P);U.addEventListener("dispose",A),R(U);let mt=U.textures,wt=U.isWebGLCubeRenderTarget===!0,It=mt.length>1;if(It||(_t.__webglTexture===void 0&&(_t.__webglTexture=e.createTexture()),_t.__version=P.version,a.memory.textures++),wt){et.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(P.mipmaps.length>0){et.__webglFramebuffer[ft]=[];for(let ut=0;ut<P.mipmaps.length;ut++)et.__webglFramebuffer[ft][ut]=e.createFramebuffer()}else et.__webglFramebuffer[ft]=e.createFramebuffer()}else{if(P.mipmaps.length>0){et.__webglFramebuffer=[];for(let ft=0;ft<P.mipmaps.length;ft++)et.__webglFramebuffer[ft]=e.createFramebuffer()}else et.__webglFramebuffer=e.createFramebuffer();if(It)for(let ft=0,ut=mt.length;ft<ut;ft++){let Et=i.get(mt[ft]);Et.__webglTexture===void 0&&(Et.__webglTexture=e.createTexture(),a.memory.textures++)}if(U.samples>0&&Pt(U)===!1){et.__webglMultisampledFramebuffer=e.createFramebuffer(),et.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let ft=0;ft<mt.length;ft++){let ut=mt[ft];et.__webglColorRenderbuffer[ft]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,et.__webglColorRenderbuffer[ft]);let Et=r.convert(ut.format,ut.colorSpace),H=r.convert(ut.type),dt=b(ut.internalFormat,Et,H,ut.normalized,ut.colorSpace,U.isXRRenderTarget===!0),at=Ue(U);e.renderbufferStorageMultisample(e.RENDERBUFFER,at,dt,U.width,U.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ft,e.RENDERBUFFER,et.__webglColorRenderbuffer[ft])}e.bindRenderbuffer(e.RENDERBUFFER,null),U.depthBuffer&&(et.__webglDepthRenderbuffer=e.createRenderbuffer(),Vt(et.__webglDepthRenderbuffer,U,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(wt){n.bindTexture(e.TEXTURE_CUBE_MAP,_t.__webglTexture),ct(e.TEXTURE_CUBE_MAP,P);for(let ft=0;ft<6;ft++)if(P.mipmaps.length>0)for(let ut=0;ut<P.mipmaps.length;ut++)gt(et.__webglFramebuffer[ft][ut],U,P,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ut);else gt(et.__webglFramebuffer[ft],U,P,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);T(P)?p(e.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),n.unbindTexture()}else if(It){for(let ft=0,ut=mt.length;ft<ut;ft++){let Et=mt[ft],H=i.get(Et),dt=e.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(dt=U.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(dt,H.__webglTexture),ct(dt,Et),gt(et.__webglFramebuffer,U,Et,e.COLOR_ATTACHMENT0+ft,dt,0),T(Et)&&p(dt)}n.unbindTexture()}else{let ft=e.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ft=U.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ft,_t.__webglTexture),ct(ft,P),P.mipmaps.length>0)for(let ut=0;ut<P.mipmaps.length;ut++)gt(et.__webglFramebuffer[ut],U,P,e.COLOR_ATTACHMENT0,ft,ut);else gt(et.__webglFramebuffer,U,P,e.COLOR_ATTACHMENT0,ft,0);T(P)?p(ft):P.mipmaps.length>0&&e.texParameteri(ft,e.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),n.unbindTexture()}U.depthBuffer&&kt(U)}function q(U){let P=U.textures;for(let et=0,_t=P.length;et<_t;et++){let mt=P[et];if(T(mt)&&mt.mipmapsAutoUpdate===!0){let wt=w(U),It=i.get(mt).__webglTexture;n.bindTexture(wt,It),p(wt),n.unbindTexture()}}}let dn=[];function xe(U){if(U.samples>0){if(Pt(U)===!1){let P=U.textures,et=U.width,_t=U.height,mt=e.COLOR_BUFFER_BIT,wt=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,It=i.get(U),ft=P.length>1;if(ft)for(let Et=0;Et<P.length;Et++)n.bindFramebuffer(e.FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,It.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Et=0;Et<P.length;Et++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(mt|=e.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(mt|=e.STENCIL_BUFFER_BIT)),ft){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let H=i.get(P[Et]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,H,0)}e.blitFramebuffer(0,0,et,_t,0,0,et,_t,mt,e.NEAREST),l===!0&&(dn.length=0,dn.push(e.COLOR_ATTACHMENT0+Et),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&dn.push(wt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,dn))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ft)for(let Et=0;Et<P.length;Et++){n.bindFramebuffer(e.FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let H=i.get(P[Et]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,It.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.TEXTURE_2D,H,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let P=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[P])}}}function Ue(U){return Math.min(s.maxSamples,U.samples)}function Pt(U){let P=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function sn(U){let P=a.render.frame;f.get(U)!==P&&(f.set(U,P),U.update())}function Kt(U,P){let et=U.colorSpace,_t=U.format,mt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||et!==ea&&et!==Cs&&(Me.getTransfer(et)===Ce?(_t!==Zi||mt!==ii)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",et)),P}function se(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=J,this.getTextureUnits=j,this.setTextureUnits=G,this.setTexture2D=y,this.setTexture2DArray=F,this.setTexture3D=L,this.setTextureCube=B,this.rebindTextures=ie,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Pt,this.dispose=W}function t_(e,t){function n(i,s=Cs){let r,a=Me.getTransfer(s);if(i===ii)return e.UNSIGNED_BYTE;if(i===vc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Mc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Vh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Hh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===kh)return e.BYTE;if(i===Gh)return e.SHORT;if(i===yo)return e.UNSIGNED_SHORT;if(i===yc)return e.INT;if(i===qi)return e.UNSIGNED_INT;if(i===Li)return e.FLOAT;if(i===Yi)return e.HALF_FLOAT;if(i===Wh)return e.ALPHA;if(i===Xh)return e.RGB;if(i===Zi)return e.RGBA;if(i===bs)return e.DEPTH_COMPONENT;if(i===As)return e.DEPTH_STENCIL;if(i===Sc)return e.RED;if(i===wc)return e.RED_INTEGER;if(i===Zs)return e.RG;if(i===bc)return e.RG_INTEGER;if(i===Tc)return e.RGBA_INTEGER;if(i===Na||i===Ua||i===Fa||i===Oa)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ec||i===Ac||i===Cc||i===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pc||i===Ic||i===Lc||i===Dc||i===Nc||i===Ba||i===Uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pc||i===Ic)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dc)return r.COMPRESSED_R11_EAC;if(i===Nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ba)return r.COMPRESSED_RG11_EAC;if(i===Uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fc||i===Oc||i===Bc||i===zc||i===kc||i===Gc||i===Vc||i===Hc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jc||i===$c||i===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jc)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qc||i===tf||i===za||i===ef)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ef)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}function s_(e,t){function n(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function i(g,_){_.color.getRGB(g.fogColor.value,eu(e)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,v,T,p){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),h(g,_)):_.isMeshPhongMaterial?(r(g,_),f(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),d(g,_),_.isMeshPhysicalMaterial&&u(g,_,p)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),x(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,v,T):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,n(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,n(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===Dn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,n(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===Dn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,n(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,n(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let v=t.get(_),T=v.envMap,p=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(p)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(yp),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,n(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,n(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,v,T){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*v,g.scale.value=T*.5,_.map&&(g.map.value=_.map,n(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,n(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function f(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function h(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function d(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function u(g,_,v){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,n(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Dn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function x(g,_){let v=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function r_(e,t,n,i){let s={},r={};function a(v,T){let p=T.program;i.uniformBlockBinding(v,p,s[v.id])}function o(v,T){let p=s[v.id];p===void 0&&(m(v),p=l(v),s[v.id]=p,v.addEventListener("dispose",g));let w=T.program;i.updateUBOMapping(v,w);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let T=e.createBuffer(),p=v.__size,w=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,p,w),e.bindBuffer(e.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],p=v.uniforms,w=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let b=0,M=p.length;b<M;b++){let S=p[b];if(Array.isArray(S))for(let R=0,E=S.length;R<E;R++)f(S[R],b,R,w);else f(S,b,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(v,T,p,w){if(d(v,T,p,w)===!0){let b=v.__offset,M=v.value;if(Array.isArray(M)){let S=0;for(let R=0;R<M.length;R++){let E=M[R],C=x(E,!0);h(E,v.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(M,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,b,v.__data)}}function h(v,T,p){typeof v=="number"||typeof v=="boolean"?T[p]=v:v.isMatrix3?(T[p]=v.elements[0],T[p+1]=v.elements[1],T[p+2]=v.elements[2],T[p+3]=0,T[p+4]=v.elements[3],T[p+5]=v.elements[4],T[p+6]=v.elements[5],T[p+7]=0,T[p+8]=v.elements[6],T[p+9]=v.elements[7],T[p+10]=v.elements[8],T[p+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-p),p):v.toArray(T,p)}function d(v,T,p,w){let b=v.value,M=T+"_"+p;if(Array.isArray(b)){w[M]===void 0&&(w[M]=[]);let S=w[M],R=!1;for(let E=0;E<b.length;E++)u(b[E],S,E)===!0&&(R=!0);return R}return u(b,w,M)}function u(v,T,p){if(T[p]===void 0)return typeof v=="number"||typeof v=="boolean"?T[p]=v:ArrayBuffer.isView(v)?T[p]=v.slice():T[p]=v.clone(),!0;{let w=T[p];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return T[p]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let T=v.uniforms,p=0,w=16;for(let M=0,S=T.length;M<S;M++){let R=Array.isArray(T[M])?T[M]:[T[M]];for(let E=0,C=R.length;E<C;E++){let A=R[E],k=Array.isArray(A.value)?A.value:[A.value],N=Array.isArray(T[M])||Array.isArray(A.value),W=p;for(let D=0,X=k.length;D<X;D++){let V=k[D],J=x(V,N),j=p%w,G=j%J.boundary,Z=j+G;p+=G,Z!==0&&w-Z<J.storage&&(p+=w-Z),D===0&&(W=p),p+=J.storage}let z=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new z((p-W)/Float32Array.BYTES_PER_ELEMENT),A.__offset=W}}let b=p%w;return b>0&&(p+=w-b),v.__size=p,v.__cache={},this}function x(v,T){let p={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(p.boundary=4,p.storage=4):v.isVector2?(p.boundary=8,p.storage=8):v.isVector3||v.isColor?(p.boundary=16,p.storage=12):v.isVector4?(p.boundary=16,p.storage=16):v.isMatrix3?(p.boundary=16,p.storage=48):v.isMatrix4?(p.boundary=16,p.storage=64):v.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(p.boundary=16,p.storage=v.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(p.boundary=16,p.storage=Math.ceil(p.storage/16)*16),p}function g(v){let T=v.target;T.removeEventListener("dispose",g),e.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function _(){for(let v in s)e.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:_}}function a_(){return fs===null&&(fs=new fa(o_,16,16,Zs,Yi),fs.name="DFG_LUT",fs.minFilter=jn,fs.magFilter=jn,fs.wrapS=ns,fs.wrapT=ns,fs.generateMipmaps=!1,fs.needsUpdate=!0),fs}var b3,T3,E3,A3,C3,R3,P3,I3,L3,D3,N3,U3,F3,O3,B3,z3,k3,G3,V3,H3,W3,X3,q3,Y3,Z3,j3,J3,$3,K3,Q3,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,fg,hg,ug,dg,pg,mg,gg,xg,_g,yg,vg,Mg,Sg,wg,bg,Tg,Eg,Ag,Cg,Rg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Gg,Vg,Hg,Wg,Xg,qg,Yg,Zg,jg,Jg,$g,Kg,Qg,t5,e5,n5,i5,s5,r5,o5,a5,l5,c5,f5,h5,u5,d5,p5,m5,g5,x5,_5,y5,v5,M5,S5,w5,b5,T5,E5,A5,C5,R5,P5,I5,L5,D5,N5,U5,F5,O5,B5,z5,k5,G5,V5,H5,W5,X5,q5,Y5,Z5,j5,J5,$5,K5,Q5,tx,ex,nx,pe,Nt,hs,sf,ix,fp,Rs,V0,cx,fx,hp,up,hx,ux,dx,of,bx,dp,pp,mp,gp,xp,_p,q0,Y0,Z0,j0,J0,lu,cu,fu,ou,vo,d4,p4,Q0,_4,rf,b4,E4,C4,P4,L4,U4,uu,du,H4,Y4,Z4,j4,J4,lp,Ga,au,e_,n_,pu,mu,i_,yp,o_,fs,af,An=be(()=>{ru();ru();b3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T3=`#ifdef USE_ALPHAHASH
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
#endif`,E3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P3=`#ifdef USE_AOMAP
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
#endif`,I3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L3=`#ifdef USE_BATCHING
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
#endif`,D3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O3=`#ifdef USE_IRIDESCENCE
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
#endif`,B3=`#ifdef USE_BUMPMAP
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
#endif`,z3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,W3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,q3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Y3=`#define PI 3.141592653589793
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
} // validated`,Z3=`vec3 transformedNormal = objectNormal;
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
#endif`,j3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q3="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fg=`#ifdef USE_GRADIENTMAP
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
}`,hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,Mg=`uniform sampler2D dfgLUT;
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
}`,Sg=`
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l5=`float getShadowMask() {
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
}`,c5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f5=`#ifdef USE_SKINNING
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
#endif`,h5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u5=`#ifdef USE_SKINNING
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
#endif`,d5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x5=`#ifdef USE_TRANSMISSION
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
#endif`,_5=`#ifdef USE_TRANSMISSION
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
#endif`,y5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b5=`uniform sampler2D t2D;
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
}`,T5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E5=`uniform float backgroundBlurriness;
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
}`,A5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R5=`#include <common>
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
}`,P5=`#if DEPTH_PACKING == 3200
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
}`,I5=`#define DISTANCE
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
}`,L5=`#define DISTANCE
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
}`,D5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U5=`uniform float scale;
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
}`,F5=`uniform vec3 diffuse;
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
}`,O5=`#include <common>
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
}`,B5=`uniform vec3 diffuse;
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
}`,z5=`#define LAMBERT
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
}`,k5=`#define LAMBERT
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
}`,G5=`#define MATCAP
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
}`,V5=`#define MATCAP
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
}`,H5=`#define NORMAL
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
}`,W5=`#define NORMAL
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
}`,X5=`#define PHONG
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
}`,q5=`#define PHONG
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
}`,Y5=`#define STANDARD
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
}`,Z5=`#define STANDARD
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
}`,j5=`#define TOON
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
}`,J5=`#define TOON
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
}`,$5=`uniform float size;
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
}`,K5=`uniform vec3 diffuse;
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
}`,Q5=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,ex=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:b3,alphahash_pars_fragment:T3,alphamap_fragment:E3,alphamap_pars_fragment:A3,alphatest_fragment:C3,alphatest_pars_fragment:R3,aomap_fragment:P3,aomap_pars_fragment:I3,batching_pars_vertex:L3,batching_vertex:D3,begin_vertex:N3,beginnormal_vertex:U3,bsdfs:F3,iridescence_fragment:O3,bumpmap_pars_fragment:B3,clipping_planes_fragment:z3,clipping_planes_pars_fragment:k3,clipping_planes_pars_vertex:G3,clipping_planes_vertex:V3,color_fragment:H3,color_pars_fragment:W3,color_pars_vertex:X3,color_vertex:q3,common:Y3,defaultnormal_vertex:Z3,displacementmap_pars_vertex:j3,displacementmap_vertex:J3,emissivemap_fragment:$3,emissivemap_pars_fragment:K3,colorspace_fragment:Q3,colorspace_pars_fragment:tg,envmap_fragment:eg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:og,fog_pars_vertex:ag,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:fg,lightmap_pars_fragment:hg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:xg,lights_phong_fragment:_g,lights_phong_pars_fragment:yg,lights_physical_fragment:vg,lights_physical_pars_fragment:Mg,lights_fragment_begin:Sg,lights_fragment_maps:wg,lights_fragment_end:bg,lightprobes_pars_fragment:Tg,logdepthbuf_fragment:Eg,logdepthbuf_pars_fragment:Ag,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Rg,map_fragment:Pg,map_pars_fragment:Ig,map_particle_fragment:Lg,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Fg,morphcolor_vertex:Og,morphnormal_vertex:Bg,morphtarget_pars_vertex:zg,morphtarget_vertex:kg,normal_fragment_begin:Gg,normal_fragment_maps:Vg,normal_pars_fragment:Hg,normal_pars_vertex:Wg,normal_vertex:Xg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:jg,iridescence_pars_fragment:Jg,opaque_fragment:$g,packing:Kg,premultiplied_alpha_fragment:Qg,project_vertex:t5,dithering_fragment:e5,dithering_pars_fragment:n5,roughnessmap_fragment:i5,roughnessmap_pars_fragment:s5,shadowmap_pars_fragment:r5,shadowmap_pars_vertex:o5,shadowmap_vertex:a5,shadowmask_pars_fragment:l5,skinbase_vertex:c5,skinning_pars_vertex:f5,skinning_vertex:h5,skinnormal_vertex:u5,specularmap_fragment:d5,specularmap_pars_fragment:p5,tonemapping_fragment:m5,tonemapping_pars_fragment:g5,transmission_fragment:x5,transmission_pars_fragment:_5,uv_pars_fragment:y5,uv_pars_vertex:v5,uv_vertex:M5,worldpos_vertex:S5,background_vert:w5,background_frag:b5,backgroundCube_vert:T5,backgroundCube_frag:E5,cube_vert:A5,cube_frag:C5,depth_vert:R5,depth_frag:P5,distance_vert:I5,distance_frag:L5,equirect_vert:D5,equirect_frag:N5,linedashed_vert:U5,linedashed_frag:F5,meshbasic_vert:O5,meshbasic_frag:B5,meshlambert_vert:z5,meshlambert_frag:k5,meshmatcap_vert:G5,meshmatcap_frag:V5,meshnormal_vert:H5,meshnormal_frag:W5,meshphong_vert:X5,meshphong_frag:q5,meshphysical_vert:Y5,meshphysical_frag:Z5,meshtoon_vert:j5,meshtoon_frag:J5,points_vert:$5,points_frag:K5,shadow_vert:Q5,shadow_frag:tx,sprite_vert:ex,sprite_frag:nx},Nt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},hs={basic:{uniforms:Wn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Wn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Wn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Wn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Wn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Wn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Wn([Nt.points,Nt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Wn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Wn([Nt.common,Nt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Wn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Wn([Nt.sprite,Nt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Wn([Nt.common,Nt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Wn([Nt.lights,Nt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};hs.physical={uniforms:Wn([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};sf={r:0,b:0,g:0},ix=new fe,fp=new oe;fp.set(-1,0,0,0,1,0,0,0,1);Rs=class extends ui{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ua(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new te(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:yr});r.uniforms.tEquirect.value=n;let a=new Rt(s,r),o=n.minFilter;return n.minFilter===gi&&(n.minFilter=jn),new ls(1,10,this).update(t,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(r)}},V0=256,cx=3,fx=20,hp=256,up=16,hx=3,ux=new O,dx=new jt,of=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ls(1,10,null),this._boxMesh=new Rt(new te(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=ux}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(dx));let g=new ls(i,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=x,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=X0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=W0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(V0,Kh(t))}_fromTexture(t,n){t.mapping===Mr||t.mapping===_o?this._setSize(t.image.length===0?V0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=H0(t,!1,!1),i=Math.log2(t)-cx;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=H0(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=n;let a=t.width>>n;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Mr||t.mapping===_o?(this._cubemapMaterial===null&&(this._cubemapMaterial=X0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=W0()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=px(),this._integrationMaterial=mx());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/up);for(let a=0;a<=i;a++){let o=e.lodToRoughness(a,i);if(a>i-hx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(hp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=gx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};bx={[Lh]:"LINEAR_TONE_MAPPING",[Dh]:"REINHARD_TONE_MAPPING",[Nh]:"CINEON_TONE_MAPPING",[Uh]:"ACES_FILMIC_TONE_MAPPING",[Oh]:"AGX_TONE_MAPPING",[Bh]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};dp=new Jn,pp=new Es(1,1),mp=new da(1),gp=new sa,xp=new Zl,_p=new ua,q0=[],Y0=[],Z0=new Float32Array(16),j0=new Float32Array(9),J0=new Float32Array(4);lu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Xx(n.type)}},cu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=h4(n.type)}},fu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,n[o.id],i)}}},ou=/(\w+)(\])?(\[|\.)?/g;vo=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(n,a),l=t.getUniformLocation(n,o.name);u4(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in n&&i.push(a)}return i}};d4=37297,p4=0;Q0=new oe;_4={[Lh]:"Linear",[Dh]:"Reinhard",[Nh]:"Cineon",[Uh]:"ACESFilmic",[Oh]:"AgX",[Bh]:"Neutral",[Fh]:"Custom"};rf=new O;b4=/^[ \t]*#include +<([\w\d./]+)>/gm;E4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;C4={[_r]:"SHADOWMAP_TYPE_PCF",[go]:"SHADOWMAP_TYPE_VSM"};P4={[_o]:"ENVMAP_MODE_REFRACTION"};L4={[mc]:"ENVMAP_BLENDING_MULTIPLY",[g0]:"ENVMAP_BLENDING_MIX",[x0]:"ENVMAP_BLENDING_ADD"};U4=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new du(t),n.set(t,i)),i}},du=class{constructor(t){this.id=U4++,this.code=t,this.usedTimes=0}};H4=0;Y4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z4=`uniform sampler2D shadow_pass;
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
}`,j4=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],J4=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],lp=new fe,Ga=new O,au=new O;e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new pa(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Ii({vertexShader:e_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Rt(new qe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends ss{constructor(t,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,d=null,u=null,m=null,x=typeof XRWebGLBinding<"u",g=new pu,_={},v=n.getContextAttributes(),T=null,p=null,w=[],b=[],M=new yt,S=null,R=null,E=new kn;E.viewport=new je;let C=new kn;C.viewport=new je;let A=[E,C],k=new pc,N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let y=w[tt];return y===void 0&&(y=new ao,w[tt]=y),y.getTargetRaySpace()},this.getControllerGrip=function(tt){let y=w[tt];return y===void 0&&(y=new ao,w[tt]=y),y.getGripSpace()},this.getHand=function(tt){let y=w[tt];return y===void 0&&(y=new ao,w[tt]=y),y.getHandSpace()};function z(tt){let y=b.indexOf(tt.inputSource);if(y===-1)return;let F=w[y];F!==void 0&&(F.update(tt.inputSource,tt.frame,c||a),F.dispatchEvent({type:tt.type,data:tt.inputSource}))}function D(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",X);for(let tt=0;tt<w.length;tt++){let y=b[tt];y!==null&&(b[tt]=null,w[tt].disconnect(y))}N=null,W=null,g.reset();for(let tt in _)delete _[tt];if(t.setRenderTarget(T),u=null,d=null,h=null,s=null,p=null,Z.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(M.width,M.height,!1),R!==null){let tt=R.camera;tt.fov=R.fov,tt.zoom=R.zoom,tt.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,n)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",D),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await n.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,L=null,B=null;v.depth&&(B=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,F=v.stencil?As:bs,L=v.stencil?Sr:qi);let K={colorFormat:n.RGBA8,depthFormat:B,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(K),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new ui(d.textureWidth,d.textureHeight,{format:Zi,type:ii,depthTexture:new Es(d.textureWidth,d.textureHeight,L,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let F={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,n,F),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),p=new ui(u.framebufferWidth,u.framebufferHeight,{format:Zi,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(tt){for(let y=0;y<tt.removed.length;y++){let F=tt.removed[y],L=b.indexOf(F);L>=0&&(b[L]=null,w[L].disconnect(F))}for(let y=0;y<tt.added.length;y++){let F=tt.added[y],L=b.indexOf(F);if(L===-1){for(let K=0;K<w.length;K++)if(K>=b.length){b.push(F),L=K;break}else if(b[K]===null){b[K]=F,L=K;break}if(L===-1)break}let B=w[L];B&&B.connect(F)}}function V(tt,y){y===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(y.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let y=tt.near,F=tt.far;g.texture!==null&&(g.depthNear>0&&(y=g.depthNear),g.depthFar>0&&(F=g.depthFar)),k.near=C.near=E.near=y,k.far=C.far=E.far=F,(N!==k.near||W!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),N=k.near,W=k.far),k.layers.mask=tt.layers.mask|6,E.layers.mask=k.layers.mask&-5,C.layers.mask=k.layers.mask&-3;let L=tt.parent,B=k.cameras;V(k,L);for(let K=0;K<B.length;K++)V(B[K],L);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&tt.isPerspectiveCamera&&(R={camera:tt,fov:tt.fov,zoom:tt.zoom}),J(tt,k,L)};function J(tt,y,F){F===null?tt.matrix.copy(y.matrixWorld):(tt.matrix.copy(F.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(y.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(y.projectionMatrix),tt.projectionMatrixInverse.copy(y.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=ro*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(tt){return _[tt]};let j=null;function G(tt,y){if(f=y.getViewerPose(c||a),m=y,f!==null){let F=f.views;u!==null&&(t.setRenderTargetFramebuffer(p,u.framebuffer),t.setRenderTarget(p));let L=!1;F.length!==k.cameras.length&&(k.cameras.length=0,L=!0);for(let lt=0;lt<F.length;lt++){let ct=F[lt],Tt=null;if(u!==null)Tt=u.getViewport(ct);else{let $=h.getViewSubImage(d,ct);Tt=$.viewport,lt===0&&(t.setRenderTargetTextures(p,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(p))}let it=A[lt];it===void 0&&(it=new kn,it.layers.enable(lt),it.viewport=new je,A[lt]=it),it.matrix.fromArray(ct.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ct.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),lt===0&&(k.matrix.copy(it.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),L===!0&&k.cameras.push(it)}let B=s.enabledFeatures;if(B&&B.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let lt=h.getDepthInformation(F[0]);lt&&lt.isValid&&lt.texture&&g.init(lt,s.renderState)}if(B&&B.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let lt=0;lt<F.length;lt++){let ct=F[lt].camera;if(ct){let Tt=_[ct];Tt||(Tt=new pa,_[ct]=Tt);let it=h.getCameraImage(ct);Tt.sourceTexture=it}}}}for(let F=0;F<w.length;F++){let L=b[F],B=w[F];L!==null&&B!==void 0&&B.update(L,y,c||a)}j&&j(tt,y),y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:y}),m=null}let Z=new cp;Z.setAnimationLoop(G),this.setAnimationLoop=function(tt){j=tt},this.dispose=function(){}}},i_=new fe,yp=new oe;yp.set(-1,0,0,0,1,0,0,0,1);o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fs=null;af=class{constructor(t={}){let{canvas:n=C0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ii}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=u,g=new Set([Tc,bc,wc]),_=new Set([ii,qi,yo,Sr,vc,Mc]),v=new Uint32Array(4),T=new Int32Array(4),p={textures:[],min:[],max:[],resolution:[]},w=null,b=null,M=[],S=[],R=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,A=null,k=null,N=null,W=null;this._outputColorSpace=Ae;let z=0,D=0,X=null,V=-1,J=null,j=new je,G=new je,Z=null,tt=new jt(0),y=0,F=n.width,L=n.height,B=1,K=null,pt=null,lt=new je(0,0,F,L),ct=new je(0,0,F,L),Tt=!1,it=new Hs,$=new Jl,ot=!1,xt=!1,gt=new fe,Vt=new O,Ft=new je,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function Wt(){return X===null?B:1}let q=i;function dn(I,Y){return n.getContext(I,Y)}let xe,Ue,Pt,sn,Kt,se,U,P,et,_t,mt,wt,It,ft,ut,Et,H,dt,at,At,St,bt,Xt;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",$t,!1),n.addEventListener("webglcontextrestored",he,!1),n.addEventListener("webglcontextcreationerror",Dt,!1),q===null){let Y="webgl2";if(q=dn(Y,I),q===null)throw dn(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(I){throw n.removeEventListener("webglcontextlost",$t,!1),n.removeEventListener("webglcontextrestored",he,!1),n.removeEventListener("webglcontextcreationerror",Dt,!1),ne("WebGLRenderer: "+I.message),I}function de(){xe=new _x(q),xe.init(),St=new t_(q,xe),Ue=new ax(q,xe,t,St),Pt=new K4(q,xe),Ue.reversedDepthBuffer&&d&&Pt.buffers.depth.setReversed(!0),k=q.createFramebuffer(),N=q.createFramebuffer(),W=q.createFramebuffer(),sn=new Mx(q),Kt=new B4,se=new Q4(q,xe,Pt,Kt,Ue,St,sn),U=new xx(E),P=new w3(q),bt=new rx(q,P),et=new yx(q,P,sn,bt),_t=new wx(q,et,P,bt,sn),dt=new Sx(q,Ue,se),ut=new lx(Kt),mt=new O4(E,U,xe,Ue,bt,ut),wt=new s_(E,Kt),It=new k4,ft=new q4(xe),H=new sx(E,U,Pt,_t,m,l),Et=new $4(E,_t,Ue),Xt=new r_(q,sn,Ue,Pt),at=new ox(q,xe,sn),At=new vx(q,xe,sn),sn.programs=mt.programs,E.capabilities=Ue,E.extensions=xe,E.properties=Kt,E.renderLists=It,E.shadowMap=Et,E.state=Pt,E.info=sn}x!==ii&&(R=new Tx(x,n.width,n.height,o,s,r));let vt=new mu(E,q);this.xr=vt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let I=xe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=xe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(I){I!==void 0&&(B=I,this.setSize(F,L,!1))},this.getSize=function(I){return I.set(F,L)},this.setSize=function(I,Y,rt=!0){if(vt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}F=I,L=Y,n.width=Math.floor(I*B),n.height=Math.floor(Y*B),rt===!0&&(n.style.width=I+"px",n.style.height=Y+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(F*B,L*B).floor()},this.setDrawingBufferSize=function(I,Y,rt){F=I,L=Y,B=rt,n.width=Math.floor(I*rt),n.height=Math.floor(Y*rt),this.setViewport(0,0,I,Y)},this.setEffects=function(I){if(x===ii){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Y=0;Y<I.length;Y++)if(I[Y].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(j)},this.getViewport=function(I){return I.copy(lt)},this.setViewport=function(I,Y,rt,Q){I.isVector4?lt.set(I.x,I.y,I.z,I.w):lt.set(I,Y,rt,Q),Pt.viewport(j.copy(lt).multiplyScalar(Wt()).round())},this.getScissor=function(I){return I.copy(ct)},this.setScissor=function(I,Y,rt,Q){I.isVector4?ct.set(I.x,I.y,I.z,I.w):ct.set(I,Y,rt,Q),Pt.scissor(G.copy(ct).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(I){Pt.setScissorTest(Tt=I)},this.setOpaqueSort=function(I){K=I},this.setTransparentSort=function(I){pt=I},this.getClearColor=function(I){return I.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,rt=!0){let Q=0;if(I){let nt=!1;if(X!==null){let Lt=X.texture.format;nt=g.has(Lt)}if(nt){let Lt=X.texture.type,Ot=_.has(Lt),Ct=H.getClearColor(),Ut=H.getClearAlpha(),Ht=Ct.r,le=Ct.g,ye=Ct.b;Ot?(v[0]=Ht,v[1]=le,v[2]=ye,v[3]=Ut,q.clearBufferuiv(q.COLOR,0,v)):(T[0]=Ht,T[1]=le,T[2]=ye,T[3]=Ut,q.clearBufferiv(q.COLOR,0,T))}else Q|=q.COLOR_BUFFER_BIT}Y&&(Q|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(Q|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&q.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),A=I},this.dispose=function(){n.removeEventListener("webglcontextlost",$t,!1),n.removeEventListener("webglcontextrestored",he,!1),n.removeEventListener("webglcontextcreationerror",Dt,!1),H.dispose(),It.dispose(),ft.dispose(),se.dispose(),Kt.dispose(),U.dispose(),_t.dispose(),et.dispose(),bt.dispose(),Xt.dispose(),mt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",rd),vt.removeEventListener("sessionend",od),ar.stop()};function $t(I){I.preventDefault(),Jh("WebGLRenderer: Context Lost."),C=!0}function he(){Jh("WebGLRenderer: Context Restored."),C=!1;let I=sn.autoReset,Y=Et.enabled,rt=Et.autoUpdate,Q=Et.needsUpdate,nt=Et.type;de(),sn.autoReset=I,Et.enabled=Y,Et.autoUpdate=rt,Et.needsUpdate=Q,Et.type=nt}function Dt(I){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Le(I){let Y=I.target;Y.removeEventListener("dispose",Le),wn(Y)}function wn(I){Ds(I),Kt.remove(I)}function Ds(I){let Y=Kt.get(I).programs;Y!==void 0&&(Y.forEach(function(rt){mt.releaseProgram(rt)}),I.isShaderMaterial&&mt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,rt,Q,nt,Lt){Y===null&&(Y=kt);let Ot=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Ct=jm(I,Y,rt,Q,nt);Pt.setMaterial(Q,Ot);let Ut=rt.index,Ht=1;if(Q.wireframe===!0){if(Ut=et.getWireframeAttribute(rt),Ut===void 0)return;Ht=2}let le=rt.drawRange,ye=rt.attributes.position,Bt=le.start*Ht,ve=(le.start+le.count)*Ht;Lt!==null&&(Bt=Math.max(Bt,Lt.start*Ht),ve=Math.min(ve,(Lt.start+Lt.count)*Ht)),Ut!==null?(Bt=Math.max(Bt,0),ve=Math.min(ve,Ut.count)):ye!=null&&(Bt=Math.max(Bt,0),ve=Math.min(ve,ye.count));let pn=ve-Bt;if(pn<0||pn===1/0)return;bt.setup(nt,Q,Ct,rt,Ut);let ze,Fe=at;if(Ut!==null&&(ze=P.get(Ut),Fe=At,Fe.setIndex(ze)),nt.isMesh)Q.wireframe===!0?(Pt.setLineWidth(Q.wireframeLinewidth*Wt()),Fe.setMode(q.LINES)):Fe.setMode(q.TRIANGLES);else if(nt.isLine){let Fn=Q.linewidth;Fn===void 0&&(Fn=1),Pt.setLineWidth(Fn*Wt()),nt.isLineSegments?Fe.setMode(q.LINES):nt.isLineLoop?Fe.setMode(q.LINE_LOOP):Fe.setMode(q.LINE_STRIP)}else nt.isPoints?Fe.setMode(q.POINTS):nt.isSprite&&Fe.setMode(q.TRIANGLES);if(nt.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Fe.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Fn=nt._multiDrawStarts,zt=nt._multiDrawCounts,Zn=nt._multiDrawCount,Ee=Ut?P.get(Ut).bytesPerElement:1,lr=Kt.get(Q).currentProgram.getUniforms();for(let On=0;On<Zn;On++)lr.setValue(q,"_gl_DrawID",On),Fe.render(Fn[On]/Ee,zt[On])}else if(nt.isInstancedMesh)Fe.renderInstances(Bt,pn,nt.count);else if(rt.isInstancedBufferGeometry){let Fn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,zt=Math.min(rt.instanceCount,Fn);Fe.renderInstances(Bt,pn,zt)}else Fe.render(Bt,pn)};function sd(I,Y,rt,Q){A!==null&&I.isNodeMaterial&&A.setObject(Q,I),ot===!0&&ut.setState(I,rt,!1),I.transparent===!0&&I.side===Hn&&I.forceSinglePass===!1?(I.side=Dn,I.needsUpdate=!0,Go(I,Y,Q),I.side=Ys,I.needsUpdate=!0,Go(I,Y,Q),I.side=Hn):Go(I,Y,Q)}this.compile=function(I,Y,rt=null){rt===null&&(rt=I),A!==null&&A.renderStart(I,Y,rt),b=ft.get(rt),b.init(Y),S.push(b),rt.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Y.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),I!==rt&&I.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Y.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),b.setupLights(),A!==null&&A.updateLights(b.state.lightsArray),xt=this.localClippingEnabled,ot=ut.init(this.clippingPlanes,xt),ot===!0&&ut.setGlobalState(this.clippingPlanes,Y),A!==null&&Et.render(b.state.shadowsArray,rt,Y);let Q=new Set;return I.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Lt=nt.material;if(Lt)if(Array.isArray(Lt))for(let Ot=0;Ot<Lt.length;Ot++){let Ct=Lt[Ot];sd(Ct,rt,Y,nt),Q.add(Ct)}else sd(Lt,rt,Y,nt),Q.add(Lt)}),b=S.pop(),A!==null&&A.renderEnd(),Q},this.compileAsync=function(I,Y,rt=null){let Q=this.compile(I,Y,rt);return new Promise(nt=>{function Lt(){if(Q.forEach(function(Ot){let Ut=Kt.get(Ot).currentProgram;(Ut===void 0||Ut.isReady())&&Q.delete(Ot)}),Q.size===0){nt(I);return}setTimeout(Lt,10)}xe.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Wf=null;function Ym(I){Wf&&Wf(I)}function rd(){ar.stop()}function od(){ar.start()}let ar=new cp;ar.setAnimationLoop(Ym),typeof self<"u"&&ar.setContext(self),this.setAnimationLoop=function(I){Wf=I,vt.setAnimationLoop(I),I===null?ar.stop():ar.start()},vt.addEventListener("sessionstart",rd),vt.addEventListener("sessionend",od),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;A!==null&&A.renderStart(I,Y);let rt=vt.enabled===!0&&vt.isPresenting===!0,Q=R!==null&&(X===null||rt)&&R.begin(E,X);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(Y),Y=vt.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,Y,X),b=ft.get(I,S.length),b.init(Y),b.state.textureUnits=se.getTextureUnits(),S.push(b),gt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?$.setFromArrayCamera(Y):it.setFromProjectionMatrix(gt,Ci,Y.reversedDepth),xt=this.localClippingEnabled,ot=ut.init(this.clippingPlanes,xt),w=It.get(I,M.length),w.init(),M.push(w),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Ot=E.xr.getDepthSensingMesh();Ot!==null&&Xf(Ot,Y,-1/0,E.sortObjects)}Xf(I,Y,0,E.sortObjects),w.finish(),A!==null&&A.updateLights(b.state.lightsArray),E.sortObjects===!0&&w.sort(K,pt),ie=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,ie&&H.addToRenderList(w,I),this.info.autoReset===!0&&this.info.reset(),ot===!0&&ut.beginShadows();let nt=b.state.shadowsArray;if(Et.render(nt,I,Y),ot===!0&&ut.endShadows(),(Q&&R.hasRenderPass())===!1){let Ot=w.opaque,Ct=w.transmissive;if(b.setupLights(),Y.isArrayCamera){let Ut=Y.cameras;if(Ct.length>0)for(let Ht=0,le=Ut.length;Ht<le;Ht++){let ye=Ut[Ht];ld(Ot,Ct,I,ye)}ie&&H.render(I);for(let Ht=0,le=Ut.length;Ht<le;Ht++){let ye=Ut[Ht];ad(w,I,ye,ye.viewport)}}else Ct.length>0&&ld(Ot,Ct,I,Y),ie&&H.render(I),ad(w,I,Y)}X!==null&&D===0&&(se.updateMultisampleRenderTarget(X),se.updateRenderTargetMipmap(X)),Q&&R.end(E),I.isScene===!0&&I.onAfterRender(E,I,Y),bt.resetDefaultState(),V=-1,J=null,S.pop(),S.length>0?(b=S[S.length-1],se.setTextureUnits(b.state.textureUnits),ot===!0&&ut.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?w=M[M.length-1]:w=null,A!==null&&A.renderEnd()};function Xf(I,Y,rt,Q){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)rt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){let Ot=Y.isArrayCamera?$:it;if(!I.frustumCulled||I.intersectsFrustum(Ot)){Q&&Ft.setFromMatrixPosition(I.matrixWorld).applyMatrix4(gt);let Ct=_t.update(I),Ut=I.material;Ut.visible&&w.push(I,Ct,Ut,rt,Ft.z,null,Y)}}else if(I.isMesh||I.isLine||I.isPoints){let Ot=Y.isArrayCamera?$:it;if(!I.frustumCulled||I.intersectsFrustum(Ot)){let Ct=_t.update(I),Ut=I.material;if(Q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ft.copy(I.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ft.copy(Ct.boundingSphere.center)),Ft.applyMatrix4(I.matrixWorld).applyMatrix4(gt)),Array.isArray(Ut)){let Ht=Ct.groups;for(let le=0,ye=Ht.length;le<ye;le++){let Bt=Ht[le],ve=Ut[Bt.materialIndex];ve&&ve.visible&&w.push(I,Ct,ve,rt,Ft.z,Bt,Y)}}else Ut.visible&&w.push(I,Ct,Ut,rt,Ft.z,null,Y)}}}let Lt=I.children;for(let Ot=0,Ct=Lt.length;Ot<Ct;Ot++)Xf(Lt[Ot],Y,rt,Q)}function ad(I,Y,rt,Q){let{opaque:nt,transmissive:Lt,transparent:Ot}=I;b.setupLightsView(rt),ot===!0&&ut.setGlobalState(E.clippingPlanes,rt),Q&&Pt.viewport(j.copy(Q)),nt.length>0&&fl(nt,Y,rt),Lt.length>0&&fl(Lt,Y,rt),Ot.length>0&&fl(Ot,Y,rt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function ld(I,Y,rt,Q){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){let Bt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new ui(1,1,{generateMipmaps:!0,type:Bt?Yi:ii,minFilter:gi,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Lt=b.state.transmissionRenderTarget[Q.id],Ot=Q.viewport||j;Lt.setSize(Ot.z*E.transmissionResolutionScale,Ot.w*E.transmissionResolutionScale);let Ct=E.getRenderTarget(),Ut=E.getActiveCubeFace(),Ht=E.getActiveMipmapLevel();E.setRenderTarget(Lt),E.getClearColor(tt),y=E.getClearAlpha(),y<1&&E.setClearColor(16777215,.5),E.clear(),ie&&H.render(rt);let le=E.toneMapping;E.toneMapping=cs;let ye=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),ot===!0&&ut.setGlobalState(E.clippingPlanes,Q),fl(I,rt,Q),se.updateMultisampleRenderTarget(Lt),se.updateRenderTargetMipmap(Lt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let ve=0,pn=Y.length;ve<pn;ve++){let ze=Y[ve],{object:Fe,geometry:Fn,material:zt,group:Zn}=ze;if(zt.side===Hn&&Fe.layers.test(Q.layers)){let Ee=zt.side;zt.side=Dn,zt.needsUpdate=!0,cd(Fe,rt,Q,Fn,zt,Zn),zt.side=Ee,zt.needsUpdate=!0,Bt=!0}}Bt===!0&&(se.updateMultisampleRenderTarget(Lt),se.updateRenderTargetMipmap(Lt))}E.setRenderTarget(Ct,Ut,Ht),E.setClearColor(tt,y),ye!==void 0&&(Q.viewport=ye),E.toneMapping=le}function fl(I,Y,rt){let Q=Y.isScene===!0?Y.overrideMaterial:null;for(let nt=0,Lt=I.length;nt<Lt;nt++){let Ot=I[nt],{object:Ct,geometry:Ut,group:Ht}=Ot,le=Ot.material;le.allowOverride===!0&&Q!==null&&(le=Q),Ct.layers.test(rt.layers)&&cd(Ct,Y,rt,Ut,le,Ht)}}function cd(I,Y,rt,Q,nt,Lt){A!==null&&nt.isNodeMaterial&&A.setObject(I,nt),I.onBeforeRender(E,Y,rt,Q,nt,Lt),I.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),nt.onBeforeRender(E,Y,rt,Q,I,Lt),nt.transparent===!0&&nt.side===Hn&&nt.forceSinglePass===!1?(nt.side=Dn,nt.needsUpdate=!0,E.renderBufferDirect(rt,Y,Q,nt,I,Lt),nt.side=Ys,nt.needsUpdate=!0,E.renderBufferDirect(rt,Y,Q,nt,I,Lt),nt.side=Hn):E.renderBufferDirect(rt,Y,Q,nt,I,Lt),I.onAfterRender(E,Y,rt,Q,nt,Lt)}function fd(I){let Y=0;for(let rt of I)rt.texture!==null&&Y++;return Y}function Go(I,Y,rt){Y.isScene!==!0&&(Y=kt);let Q=Kt.get(I),nt=b.state.lights,Lt=b.state.shadowsArray,Ot=nt.state.version,Ct=mt.getParameters(I,nt.state,Lt,Y,rt,b.state.lightProbeGridArray),Ut=mt.getProgramCacheKey(Ct),Ht=Q.programs;Q.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Y.environment:null,Q.fog=Y.fog;let le=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Q.envMap=U.get(I.envMap||Q.environment,le),Q.envMapRotation=Q.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,Ht===void 0&&(I.addEventListener("dispose",Le),Ht=new Map,Q.programs=Ht,Q.programVariants=new Map);let ye=Ht.get(Ut);if(ye!==void 0){if(Q.currentProgram===ye&&Q.lightsStateVersion===Ot)return ud(I,Ct),ye}else Ct.uniforms=mt.getUniforms(I),A!==null&&I.isNodeMaterial&&A.build(I,rt,Ct),I.onBeforeCompile(Ct,E),ye=mt.acquireProgram(Ct,Ut),Ht.set(Ut,ye),Q.uniforms=Ct.uniforms;let Bt=Q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Bt.clippingPlanes=ut.uniform),ud(I,Ct),Q.needsLights=$m(I),Q.lightsStateVersion=Ot,Q.needsLights&&(Bt.ambientLightColor.value=nt.state.ambient,Bt.lightProbe.value=nt.state.probe,Bt.sunLights.value=nt.state.sun,Bt.sunLightShadows.value=nt.state.sunShadow,Bt.directionalLights.value=nt.state.directional,Bt.directionalLightShadows.value=nt.state.directionalShadow,Bt.spotLights.value=nt.state.spot,Bt.spotLightShadows.value=nt.state.spotShadow,Bt.rectAreaLights.value=nt.state.rectArea,Bt.ltc_1.value=nt.state.rectAreaLTC1,Bt.ltc_2.value=nt.state.rectAreaLTC2,Bt.pointLights.value=nt.state.point,Bt.pointLightShadows.value=nt.state.pointShadow,Bt.hemisphereLights.value=nt.state.hemi,Bt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Bt.sunShadowCascade.value=nt.state.sunShadowCascade,Bt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Bt.spotLightMatrix.value=nt.state.spotLightMatrix,Bt.spotLightMap.value=nt.state.spotLightMap,Bt.pointShadowMatrix.value=nt.state.pointShadowMatrix),Q.numLightProbeGrids=fd(b.state.lightProbeGridArray),Q.currentProgram=ye,Q.uniformsList=null,ye}function Zm(I,Y,rt,Q,nt){let Lt=Kt.get(I),Ot=Lt.currentProgram.id+","+Q+","+nt,Ct=Lt.programVariants.get(Ot);return Ct===void 0?(Ct=Go(I,Y,rt),Lt.programVariants.set(Ot,Ct)):(Lt.currentProgram=Ct,Lt.uniformsList=null,Lt.outputColorSpace=Q,Lt.toneMapping=nt),Ct}function hd(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=vo.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function ud(I,Y){let rt=Kt.get(I);rt.outputColorSpace=Y.outputColorSpace,rt.batching=Y.batching,rt.batchingColor=Y.batchingColor,rt.instancing=Y.instancing,rt.instancingColor=Y.instancingColor,rt.instancingMorph=Y.instancingMorph,rt.skinning=Y.skinning,rt.morphTargets=Y.morphTargets,rt.morphNormals=Y.morphNormals,rt.morphColors=Y.morphColors,rt.morphTargetsCount=Y.morphTargetsCount,rt.numClippingPlanes=Y.numClippingPlanes,rt.numIntersection=Y.numClipIntersection,rt.vertexAlphas=Y.vertexAlphas,rt.vertexTangents=Y.vertexTangents,rt.toneMapping=Y.toneMapping}function jm(I,Y,rt,Q,nt){Y.isScene!==!0&&(Y=kt),se.resetTextureUnits();let Lt=Y.fog,Ot=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Y.environment:null,Ct=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Me.workingColorSpace,Ut=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ht=U.get(Q.envMap||Ot,Ut),le=Q.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ye=!!rt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Bt=!!rt.morphAttributes.position,ve=!!rt.morphAttributes.normal,pn=!!rt.morphAttributes.color,ze=cs;Q.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ze=E.toneMapping);let Fe=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Fn=Fe!==void 0?Fe.length:0,zt=Kt.get(Q),Zn=b.state.lights;if(ot===!0&&(xt===!0||I!==J)){let tn=I===J&&Q.id===V;ut.setState(Q,I,tn)}let Ee=!1,lr=!1;Q.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Zn.state.version||nt.isBatchedMesh&&zt.batching===!1||!nt.isBatchedMesh&&zt.batching===!0||nt.isBatchedMesh&&zt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&zt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&zt.instancing===!1||!nt.isInstancedMesh&&zt.instancing===!0||nt.isSkinnedMesh&&zt.skinning===!1||!nt.isSkinnedMesh&&zt.skinning===!0||nt.isInstancedMesh&&zt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&zt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&zt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&zt.instancingMorph===!1&&nt.morphTexture!==null||zt.envMap!==Ht||Q.fog===!0&&zt.fog!==Lt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ut.numPlanes||zt.numIntersection!==ut.numIntersection)||zt.vertexAlphas!==le||zt.vertexTangents!==ye||zt.morphTargets!==Bt||zt.morphNormals!==ve||zt.morphColors!==pn||zt.morphTargetsCount!==Fn||zt.numLightProbeGrids!==fd(b.state.lightProbeGridArray)?Ee=!0:(zt.outputColorSpace!==Ct||zt.toneMapping!==ze)&&(lr=!0):(Ee=!0,zt.__version=Q.version);let On=zt.currentProgram;(Ee===!0||lr===!0)&&(On=lr===!0?Zm(Q,Y,nt,Ct,ze):Go(Q,Y,nt),A&&Q.isNodeMaterial&&A.onUpdateProgram(Q,On,zt));let hl=!1,Ns=!1,cr=!1,we=On.getUniforms(),Ln=zt.uniforms;if(Pt.useProgram(On.program)&&(hl=!0,Ns=!0,cr=!0),Q.id!==V&&(V=Q.id,Ns=!0),hl||J!==I){Pt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),we.setValue(q,"projectionMatrix",I.projectionMatrix),we.setValue(q,"viewMatrix",I.matrixWorldInverse);let bn=we.map.cameraPosition;bn!==void 0&&bn.setValue(q,Vt.setFromMatrixPosition(I.matrixWorld)),Ue.logarithmicDepthBuffer&&we.setValue(q,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&we.setValue(q,"isOrthographic",I.isOrthographicCamera===!0),J!==I&&(J=I,Ns=!0,cr=!0)}if(zt.needsLights&&(Zn.state.sunShadowMap.length>0&&we.setValue(q,"sunShadowMap",Zn.state.sunShadowMap,se),Zn.state.directionalShadowMap.length>0&&we.setValue(q,"directionalShadowMap",Zn.state.directionalShadowMap,se),Zn.state.spotShadowMap.length>0&&we.setValue(q,"spotShadowMap",Zn.state.spotShadowMap,se),Zn.state.pointShadowMap.length>0&&we.setValue(q,"pointShadowMap",Zn.state.pointShadowMap,se)),nt.isSkinnedMesh){we.setOptional(q,nt,"bindMatrix"),we.setOptional(q,nt,"bindMatrixInverse");let tn=nt.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),we.setValue(q,"boneTexture",tn.boneTexture,se))}nt.isBatchedMesh&&(we.setOptional(q,nt,"batchingTexture"),we.setValue(q,"batchingTexture",nt._matricesTexture,se),we.setOptional(q,nt,"batchingIdTexture"),we.setValue(q,"batchingIdTexture",nt._indirectTexture,se),we.setOptional(q,nt,"batchingColorTexture"),nt._colorsTexture!==null&&we.setValue(q,"batchingColorTexture",nt._colorsTexture,se));let ki=rt.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&dt.update(nt,rt,On),(Ns||zt.receiveShadow!==nt.receiveShadow)&&(zt.receiveShadow=nt.receiveShadow,we.setValue(q,"receiveShadow",nt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Y.environment!==null&&(Ln.envMapIntensity.value=Y.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=a_()),Ns){if(we.setValue(q,"toneMappingExposure",E.toneMappingExposure),zt.needsLights&&Jm(Ln,cr),Lt&&Q.fog===!0&&wt.refreshFogUniforms(Ln,Lt),wt.refreshMaterialUniforms(Ln,Q,B,L,b.state.transmissionRenderTarget[I.id]),zt.needsLights&&zt.numLightProbeGrids>0){let tn=p,bn=0;for(let gs of b.state.lightProbeGridArray)gs.texture!==null&&(tn.textures[bn]=gs.texture,tn.min[bn]=gs.boundingBox.min,tn.max[bn]=gs.boundingBox.max,tn.resolution[bn]=gs.resolution,bn++);for(let gs in tn)tn[gs].length=bn;Ln.probesSH.value=tn.textures,Ln.probesMin.value=tn.min,Ln.probesMax.value=tn.max,Ln.probesResolution.value=tn.resolution}vo.upload(q,hd(zt),Ln,se)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(vo.upload(q,hd(zt),Ln,se),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&we.setValue(q,"center",nt.center),we.setValue(q,"modelViewMatrix",nt.modelViewMatrix),we.setValue(q,"normalMatrix",nt.normalMatrix),we.setValue(q,"modelMatrix",nt.matrixWorld),Q.uniformsGroups!==void 0){let tn=Q.uniformsGroups;for(let bn=0,gs=tn.length;bn<gs;bn++){let pd=tn[bn];Xt.update(pd,On),Xt.bind(pd,On)}}return On}function Jm(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.sunLights.needsUpdate=Y,I.sunLightShadows.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function $m(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(I,Y,rt){let Q=Kt.get(I);Q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Kt.get(I.texture).__webglTexture=Y,Kt.get(I.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:rt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let rt=Kt.get(I);rt.__webglFramebuffer=Y,rt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,rt=0){X=I,z=Y,D=rt;let Q=null,nt=!1,Lt=!1;if(I){let Ct=Kt.get(I);if(Ct.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(q.FRAMEBUFFER,Ct.__webglFramebuffer),j.copy(I.viewport),G.copy(I.scissor),Z=I.scissorTest,Pt.viewport(j),Pt.scissor(G),Pt.setScissorTest(Z),V=-1;return}else if(Ct.__webglFramebuffer===void 0)se.setupRenderTarget(I);else if(Ct.__hasExternalTextures)se.rebindTextures(I,Kt.get(I.texture).__webglTexture,Kt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let le=I.depthTexture;if(Ct.__boundDepthTexture!==le){if(le!==null&&Kt.has(le)&&(I.width!==le.image.width||I.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(I)}}let Ut=I.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Lt=!0);let Ht=Kt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ht[Y])?Q=Ht[Y][rt]:Q=Ht[Y],nt=!0):I.samples>0&&se.useMultisampledRTT(I)===!1?Q=Kt.get(I).__webglMultisampledFramebuffer:Array.isArray(Ht)?Q=Ht[rt]:Q=Ht,j.copy(I.viewport),G.copy(I.scissor),Z=I.scissorTest}else j.copy(lt).multiplyScalar(B).floor(),G.copy(ct).multiplyScalar(B).floor(),Z=Tt;if(rt!==0&&(Q=k),Pt.bindFramebuffer(q.FRAMEBUFFER,Q)&&Pt.drawBuffers(I,Q),Pt.viewport(j),Pt.scissor(G),Pt.setScissorTest(Z),nt){let Ct=Kt.get(I.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ct.__webglTexture,rt)}else if(Lt){let Ct=Y;for(let Ut=0;Ut<I.textures.length;Ut++){let Ht=Kt.get(I.textures[Ut]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ut,Ht.__webglTexture,rt,Ct)}}else if(I!==null&&rt!==0){let Ct=Kt.get(I.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ct.__webglTexture,rt)}V=-1};function dd(I){let Y=Kt.get(I);return(Y.__readFormat!==I.format||Y.__readType!==I.type)&&(Y.__readFormat=I.format,Y.__readType=I.type,Y.__formatReadable=Ue.textureFormatReadable(I.format),Y.__typeReadable=Ue.textureTypeReadable(I.type)),Y}this.readRenderTargetPixels=function(I,Y,rt,Q,nt,Lt,Ot,Ct=0){if(!(I&&I.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Kt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ut=Ut[Ot],Array.isArray(Ut)&&(Ut=Ut[0])),Ut){Pt.bindFramebuffer(q.FRAMEBUFFER,Ut);try{let Ht=I.textures[Ct],le=Ht.format,ye=Ht.type;I.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ct);let Bt=dd(Ht);if(Bt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-Q&&rt>=0&&rt<=I.height-nt&&q.readPixels(Y,rt,Q,nt,St.convert(le),St.convert(ye),Lt)}finally{let Ht=X!==null?Kt.get(X).__webglFramebuffer:null;Pt.bindFramebuffer(q.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(I,Y,rt,Q,nt,Lt,Ot,Ct=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Kt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ut=Ut[Ot],Array.isArray(Ut)&&(Ut=Ut[0])),Ut)if(Y>=0&&Y<=I.width-Q&&rt>=0&&rt<=I.height-nt){Pt.bindFramebuffer(q.FRAMEBUFFER,Ut);let Ht=I.textures[Ct],le=Ht.format,ye=Ht.type;I.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ct);let Bt=dd(Ht);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ve),q.bufferData(q.PIXEL_PACK_BUFFER,Lt.byteLength,q.STREAM_READ),q.readPixels(Y,rt,Q,nt,St.convert(le),St.convert(ye),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let pn=X!==null?Kt.get(X).__webglFramebuffer:null;Pt.bindFramebuffer(q.FRAMEBUFFER,pn);let ze=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await P0(q,ze,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ve),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Lt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(ve),q.deleteSync(ze),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Y=null,rt=0){let Q=Math.pow(2,-rt),nt=Math.floor(I.image.width*Q),Lt=Math.floor(I.image.height*Q),Ot=Y!==null?Y.x:0,Ct=Y!==null?Y.y:0;se.setTexture2D(I,0),q.copyTexSubImage2D(q.TEXTURE_2D,rt,0,0,Ot,Ct,nt,Lt),Pt.unbindTexture()},this.copyTextureToTexture=function(I,Y,rt=null,Q=null,nt=0,Lt=0){let Ot,Ct,Ut,Ht,le,ye,Bt,ve,pn,ze=I.isCompressedTexture?I.mipmaps[Lt]:I.image;if(rt!==null)Ot=rt.max.x-rt.min.x,Ct=rt.max.y-rt.min.y,Ut=rt.isBox3?rt.max.z-rt.min.z:1,Ht=rt.min.x,le=rt.min.y,ye=rt.isBox3?rt.min.z:0;else{let we=Math.pow(2,-nt);Ot=Math.floor(ze.width*we),Ct=Math.floor(ze.height*we),I.isDataArrayTexture?Ut=ze.depth:I.isData3DTexture?Ut=Math.floor(ze.depth*we):Ut=1,Ht=0,le=0,ye=0}Q!==null?(Bt=Q.x,ve=Q.y,pn=Q.z):(Bt=0,ve=0,pn=0);let Fe=St.convert(Y.format),Fn=St.convert(Y.type),zt;Y.isData3DTexture?(se.setTexture3D(Y,0),zt=q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(se.setTexture2DArray(Y,0),zt=q.TEXTURE_2D_ARRAY):(se.setTexture2D(Y,0),zt=q.TEXTURE_2D),Pt.activeTexture(q.TEXTURE0),Pt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Y.flipY),Pt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Pt.pixelStorei(q.UNPACK_ALIGNMENT,Y.unpackAlignment);let Zn=Pt.getParameter(q.UNPACK_ROW_LENGTH),Ee=Pt.getParameter(q.UNPACK_IMAGE_HEIGHT),lr=Pt.getParameter(q.UNPACK_SKIP_PIXELS),On=Pt.getParameter(q.UNPACK_SKIP_ROWS),hl=Pt.getParameter(q.UNPACK_SKIP_IMAGES);Pt.pixelStorei(q.UNPACK_ROW_LENGTH,ze.width),Pt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ze.height),Pt.pixelStorei(q.UNPACK_SKIP_PIXELS,Ht),Pt.pixelStorei(q.UNPACK_SKIP_ROWS,le),Pt.pixelStorei(q.UNPACK_SKIP_IMAGES,ye);let Ns=I.isDataArrayTexture||I.isData3DTexture,cr=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let we=Kt.get(I),Ln=Kt.get(Y),ki=Kt.get(we.__renderTarget),tn=Kt.get(Ln.__renderTarget);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,ki.__webglFramebuffer),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let bn=0;bn<Ut;bn++)Ns&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Kt.get(I).__webglTexture,nt,ye+bn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Kt.get(Y).__webglTexture,Lt,pn+bn)),q.blitFramebuffer(Ht,le,Ht+Ot,le+Ct,Bt,ve,Bt+Ot,ve+Ct,q.DEPTH_BUFFER_BIT,q.NEAREST);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(nt!==0||I.isRenderTargetTexture||Kt.has(I)){let we=Kt.get(I),Ln=Kt.get(Y);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,N),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,W);for(let ki=0;ki<Ut;ki++)Ns?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,we.__webglTexture,nt,ye+ki):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,we.__webglTexture,nt),cr?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ln.__webglTexture,Lt,pn+ki):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ln.__webglTexture,Lt),nt!==0?q.blitFramebuffer(Ht,le,Ht+Ot,le+Ct,Bt,ve,Bt+Ot,ve+Ct,q.COLOR_BUFFER_BIT,q.NEAREST):cr?q.copyTexSubImage3D(zt,Lt,Bt,ve,pn+ki,Ht,le,Ot,Ct):q.copyTexSubImage2D(zt,Lt,Bt,ve,Ht,le,Ot,Ct);Pt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else cr?I.isDataTexture||I.isData3DTexture?q.texSubImage3D(zt,Lt,Bt,ve,pn,Ot,Ct,Ut,Fe,Fn,ze.data):Y.isCompressedArrayTexture?q.compressedTexSubImage3D(zt,Lt,Bt,ve,pn,Ot,Ct,Ut,Fe,ze.data):q.texSubImage3D(zt,Lt,Bt,ve,pn,Ot,Ct,Ut,Fe,Fn,ze):I.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Lt,Bt,ve,Ot,Ct,Fe,Fn,ze.data):I.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Lt,Bt,ve,ze.width,ze.height,Fe,ze.data):q.texSubImage2D(q.TEXTURE_2D,Lt,Bt,ve,Ot,Ct,Fe,Fn,ze);Pt.pixelStorei(q.UNPACK_ROW_LENGTH,Zn),Pt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ee),Pt.pixelStorei(q.UNPACK_SKIP_PIXELS,lr),Pt.pixelStorei(q.UNPACK_SKIP_ROWS,On),Pt.pixelStorei(q.UNPACK_SKIP_IMAGES,hl),Lt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&q.generateMipmap(zt),Pt.unbindTexture()},this.initRenderTarget=function(I){Kt.get(I).__webglFramebuffer===void 0&&se.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?se.setTextureCube(I,0):I.isData3DTexture?se.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?se.setTexture2DArray(I,0):se.setTexture2D(I,0),Pt.unbindTexture()},this.resetState=function(){z=0,D=0,X=null,Pt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),n.unpackColorSpace=Me._getUnpackColorSpace()}}});function Wa(e){let t=document.createElement("canvas");return t.width=t.height=e,t.getContext("2d")}function gu(e){let t=new Je(e.canvas);return t.wrapS=t.wrapT=Gs,t.anisotropy=4,t}function Mp(e,t){e.background=new jt(9750765),e.fog=new oa(14740210,.0025),e.add(new Ra(14543615,15326925,1.58));let n=new La(16774623,2.24);n.position.set(51,112,72),e.add(n),t.shadowMap.enabled=!0,t.shadowMap.type=_r,n.castShadow=!0;let i=n.shadow;Object.assign(i.camera,{left:-118,right:118,top:106,bottom:-106,near:2,far:285}),i.camera.updateProjectionMatrix();let s=innerWidth<720?2048:Math.min(4096,t.capabilities.maxTextureSize);i.mapSize.set(s,s),i.bias=-13e-5,i.normalBias=.042,i.radius=1.7;let r=new Rt(new as(420,32,16),new Ii({side:Dn,depthWrite:!1,uniforms:{lightDir:{value:n.position.clone().normalize()}},vertexShader:`varying vec3 vDir;
 void main(){vDir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 vDir;uniform vec3 lightDir;
 float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
 float noise(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec3 d=normalize(vDir);float a=clamp(d.y,0.,1.);
 vec3 c=mix(vec3(.84,.91,.97),vec3(.088,.33,.68),pow(a,.59));
 vec2 p=d.xz/(a+.13)*vec2(2.6,5.);
 float n=.55*noise(p)+.26*noise(p*2.21)+.13*noise(p*4.67)+.06*noise(p*9.7);
 c=mix(c,vec3(.99,.98,.95),smoothstep(.5,.78,n)*.73*smoothstep(.04,.34,a));
 float l=max(dot(lightDir,d),0.);
 gl_FragColor=vec4(c+vec3(1.,.87,.69)*(.31*pow(l,14.)+.65*pow(l,260.)),1.);
 #include <colorspace_fragment>
 }`}));r.renderOrder=50,e.add(r)}function ff(e,t,n,i,s){let r=Wa(e),a=e/t,o=e/n;r.fillStyle="#909090",r.fillRect(0,0,e,e);for(let h=0;h<t;h++)for(let d=0;d<n;d++){let u=Math.floor(209+Nn()*42),m=h*a,x=d*o;r.fillStyle="rgb("+u+","+u+","+(u-3)+")",r.fillRect(m+1,x+1,a-1,o-1),r.fillStyle="#ffffff38",r.fillRect(m+1,x+1,a-1,1),r.fillStyle="#00000021",r.fillRect(m+1,x+o-1,a-1,1)}let l=r.getImageData(0,0,e,e);for(let h=0;h<l.data.length;h+=4){let d=(Nn()-.5)*23;for(let u=0;u<3;u++)l.data[h+u]+=d}r.putImageData(l,0,0);let c=gu(r),f=new Gt({map:c,bumpMap:c,bumpScale:.009,roughness:s});return f.customProgramCacheKey=()=>"cladding"+i,f.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   vec2 plane=abs(normal.y)>.5?p.xz:(abs(normal.x)>.5?p.zy:p.xy);
   vMapUv=plane/${i.toFixed(3)};
   vBumpMapUv=vMapUv;`)},f}function xu(){let e=Wa(512);e.fillStyle="#dfdfdf",e.fillRect(0,0,512,512);for(let i=0;i<47e3;i++)e.fillStyle=["#67676788","#ffffffcf","#36363666","#fcfcfcb0"][i%4],e.fillRect(Nn()*512,Nn()*512,1+Nn()*2,1+Nn()*2);for(let i=0;i<110;i++){let s=Nn()*512,r=Nn()*512,a=8+Nn()*55,o=e.createRadialGradient(s,r,0,s,r,a);o.addColorStop(0,i%2?"#ffffff35":"#00000019"),o.addColorStop(1,"#88888800"),e.fillStyle=o,e.fillRect(s-a,r-a,2*a,2*a)}let t=gu(e),n=new Gt({map:t,bumpMap:t,bumpScale:.004,roughness:.84});return n.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   vMapUv=(abs(normal.y)>.5?p.xz:(abs(normal.x)>.5?p.zy:p.xy))*.85;
   vBumpMapUv=vMapUv;`)},n}function l_(){let e=Wa(256);for(let n=0;n<28;n++){let i=n*2.4,s=60+Nn()*54,r=128+Math.cos(i)*s,a=128+Math.sin(i)*s;e.strokeStyle="#635834",e.lineWidth=1.8,e.beginPath(),e.moveTo(128,128),e.lineTo(r,a),e.stroke();for(let o=0;o<24;o++){let l=.14+Nn()*.9,c=128+(r-128)*l+(Nn()-.5)*27,f=128+(a-128)*l+(Nn()-.5)*27,h=i+(o%2?1:-1)*(.2+Nn()*.96);e.fillStyle=["#779558","#d8e995","#b4d588","#98b669","#f1f7b3"][Math.floor(Nn()*5)],e.beginPath(),e.ellipse(c,f,6+Nn()*7,2+Nn()*3,h,0,Math.PI*2),e.fill()}}let t=new Je(e.canvas);return t.colorSpace=Ae,t}function c_(){let e=Wa(512),t=94,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;e.fillStyle="#aaa6a1",e.fillRect(0,0,512,512);let i=["#676564","#e3e2dc","#494644","#dad5ce","#fffefa","#97918b"];for(let a=0;a<58e3;a++){let o=512*n(),l=512*n(),c=.42+n()**2*1.65;e.fillStyle=i[a%i.length],e.beginPath(),e.moveTo(o-c,l-c*.6),e.lineTo(o+c*.42,l-c),e.lineTo(o+c,l+c*.52),e.lineTo(o-c*.4,l+c),e.fill()}let s=gu(e),r=new Gt({map:s,bumpMap:s,bumpScale:.0012,roughness:.67});return r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   vMapUv=(abs(normal.y)>.5?p.xz:(abs(normal.x)>.5?p.zy:p.xy))*1.12;
   vBumpMapUv=vMapUv;`)},r}function Sp(){let e=new te,t=new te,n=new te,i=new qe,s=new te,r=new te,a=new te,o=new te,l=new te,c=new Set([9604999,12434096,12104874,11774617,10262928,6906709]),f=new Set([4548212,6517888,4478051,5792354,4806996,6452611,3425866,5069664,6583162,5592145,4675925,9997689,4605001]),h=new Set([15194555,14209730,11774617,14207923,12104874,14800827,13880501,14342089,12433063,14801094,12236463,13091770,11905944,10920859,9673892,11184547,14013385,13546913,13158847]),d=new Set([13945785,12156521,12037024,11709346,9538693,9604741,9407105]);function u(C,A,k,N,W){return C===_u||C===si||C===yu?r:c.has(C)?a:C===5790561?l:C===11646651||C===6641547||C===7828323?o:f.has(C)&&k>.45?n:(C===9538693||C===6645354)&&(k<.1||k===.21&&N>2)?s:d.has(C)?t:h.has(C)&&k>.25&&Math.max(A,N)>.28?e:W}let m=new Aa({map:l_(),alphaTest:.43,side:Hn}),x=new Gt({roughness:.18,metalness:.23}),g=new Rs(128,{generateMipmaps:!0,minFilter:gi}),_=new ls(.35,540,g);x.onBeforeCompile=C=>{C.uniforms.court={value:g.texture},C.vertexShader=`varying vec3 pointWS;
`+C.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
pointWS=(instanceMatrix*vec4(position,1.)).xyz;`),C.fragmentShader=`varying vec3 pointWS;uniform samplerCube court;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 eye=normalize(cameraPosition-pointWS);
  vec3 n=transformDirectionByInverseViewMatrix(normal,viewMatrix);
  vec3 ray=reflect(-eye,n);
  vec3 env=textureLod(court,ray,1.1).rgb;
  float f=pow(1.-clamp(dot(eye,n),0.,1.),3.);
  outgoingLight=outgoingLight*.61+env*vec3(.61,.79,.92)*(.32+.55*f);
  #include <opaque_fragment>`)};let v=new Map([[r,c_()],[a,xu()],[l,ff(512,8,8,2.64,.48)],[o,new Gt({metalness:.28,roughness:.34})],[e,ff(512,10,14,1.4,.57)],[t,ff(512,8,8,3.2,.9)],[n,x],[i,m]]),T=new Rs(64,{generateMipmaps:!0,minFilter:gi}),p=new ls(.15,220,T),w=new Rs(128,{generateMipmaps:!0,minFilter:gi}),b=new ls(.08,220,w),M=ff(512,8,8,3.2,.32),S=M.onBeforeCompile;M.customProgramCacheKey=()=>"westPolishedTile",M.onBeforeCompile=C=>{S(C),C.uniforms.gallery={value:T.texture},C.uniforms.lobbyMap={value:w.texture},C.uniforms.lobbyCenter={value:b.position},C.vertexShader=`varying vec3 tileWS;
`+C.vertexShader.replace("vBumpMapUv=vMapUv;","vBumpMapUv=vMapUv;tileWS=p;"),C.fragmentShader=`varying vec3 tileWS;uniform samplerCube gallery,lobbyMap;uniform vec3 lobbyCenter;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eye=normalize(cameraPosition-tileWS);
   vec3 axis=transformDirectionByInverseViewMatrix(normal,viewMatrix);
   vec3 reflected=textureLod(gallery,reflect(-eye,axis),2.1).rgb;
   float grazing=pow(1.-clamp(dot(eye,axis),0.,1.),3.);
   vec3 local=tileWS-lobbyCenter;
   if(abs(local.y+1.02)<.08 && abs(local.x)<5.7 && abs(local.z)<3.8 && axis.y>.8){
    vec3 ray=reflect(-eye,axis);
    vec3 bounds=mix(vec3(-3.1,-1.03,-2.05),vec3(5.85,2.25,3.85),step(vec3(0.),ray));
    vec3 times=(bounds-local)/(ray+vec3(1.e-6));
    float t=max(.04,min(times.x,min(times.y,times.z)));
    vec3 here=textureLod(lobbyMap,normalize(local+ray*t),1.8).rgb;
    reflected=mix(reflected,here,1.-smoothstep(4.6,5.7,abs(local.x)));
    outgoingLight+=reflected*(.13+.55*grazing);
   }else outgoingLight+=reflected*(.045+.29*grazing);
   #include <opaque_fragment>`)},v.set(s,M);function R(C,A,k,N){k.visible=!1,_.position.set(1,5,4),C.shadowMap.autoUpdate=!1,C.shadowMap.needsUpdate=!0;let W=A.children.find(z=>z.geometry===s);W&&(W.visible=!1),_.update(C,A),k.visible=!0,W&&(p.position.set(-37,8.12,33.15),p.update(C,A),b.position.set(N-57.55,4.72,33.09),b.update(C,A),W.visible=!0)}function E(C){let A=Wa(1024);A.fillStyle="white",A.fillRect(0,0,1024,1024),A.translate(512,512),A.scale(5,-5);for(let[z,D,X,V]of C)for(let J=1;J<9;J++){let j=J*.135;A.fillStyle="rgba(0,0,0,"+(.095-J*.009)+")",A.fillRect(z-X+.35-j,D-V+.35-j,2*(X-.35+j),2*(V-.35+j))}let k=new Je(A.canvas),N=v.get(t),W=N.onBeforeCompile;N.onBeforeCompile=z=>{W(z),z.uniforms.contact={value:k},z.vertexShader=`varying vec2 aoPos;
`+z.vertexShader.replace("vBumpMapUv=vMapUv;","vBumpMapUv=vMapUv;aoPos=p.xz/204.8+.5;"),z.fragmentShader=`uniform sampler2D contact; varying vec2 aoPos;
`+z.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=texture2D(contact,aoPos).r;`)}}return{kind:u,mats:v,sprig:i,pane:n,capture:R,bakeContacts:E}}var vp,Nn,_u,si,yu,So=be(()=>{An();vp=117,Nn=()=>(vp=vp*16807%2147483647)/2147483647;_u=16776697,si=12498347,yu=9205861});function bp(e){return[De-.13,-49.28,e-.13,e+3.44,Kn,31.02]}function Tp(e,t){return t>=31.06||e<-56.69||e>-53.3?null:t<Kn+.42||t>js-.34||e>nn-.33||t<us+.48&&Math.abs(t-Kn-Math.round((t-Kn)/hf)*hf)<.48&&e<wp+.24||t>us-.47&&t<us+1.13&&e>nn-.68||t>21.66&&t<22.99&&e<De+1.01?!1:t>26.98?e>-56.52||t>27.96:e>De+.5&&e<nn-.54}function Ep(e,t,n){let a=(d,u,m,x,g,_,v)=>e(d,t+u,m,x,g,_,v),o=js-Kn,l=(js+Kn)/2;a((nn+De)/2,-.091,(Kn+26.99)/2,nn-De,.182,26.99-Kn,si),a((nn-55.8)/2,-.091,(26.99+js)/2,nn+55.8,.182,js-26.99,si),a(De-.04,1.7,19.1,.17,3.4,15.8,14275780),a((De+nn)/2,3.33,l,nn-De,.22,o,14275780),a(nn,.42,l,.2,.84,o,14275780),a(nn,.86,l,.25,.055,o,15920868);function c(d,u,m){let x=m-u,g=(u+m)/2;a(d,.065,g,.019,.13,x,9604999);for(let _=0;_<11;_++)a(d,.134+_*.066,g,.009,.008,x,7828586);for(let _=.09;_<x;_+=.19)a(d,.49,u+_,.011,.71,.008,7828586)}c(nn-.104,Kn,js);let f=nn-.42;a(nn-.24,.42,us+.55,.36,.84,.66,14275780),a(nn-.26,.856,us+.56,.385,.055,.67,15920868),c(f-.005,us+.22,us+.88),a(nn-.26,.065,us+.884,.32,.13,.016,9604999);for(let d=0;d<11;d++)a(nn-.26,.134+d*.066,us+.884,.32,.008,.008,7828586);a(nn-.24,.49,us+.884,.008,.71,.01,7828586);for(let d of[1.04,1.25])a(nn,d,l,.045,.045,o,11843506);for(let d=0;d<=96;d++)a(nn,1.057,Kn+d*o/96,d%8?.019:.043,.395,.025,11843506);for(let d=0;d<=5;d++){let u=Kn+d*hf;for(let m of d===2||d===3?[De]:[De,nn]){let x=m===De&&d<=4?wp-De-.2:0;a(m+x/2,1.65,u,.4+x,3.3,.44,14275780);let g=m===De?m+.2+x:m-.2;a(g,.068,u,.021,.136,.44,9604999);for(let _=-2;_<=2;_++)a(g,1.7,u+_*.085,.012,3.12,.007,7828586);for(let _=1;_<13;_++)a(g,_*.25,u,.012,.007,.44,7828586);if(x){for(let _=0;_<4;_++)a(m+.23+_*.085,1.65,u+.222,.007,3.3,.008,7828586);for(let _=1;_<13;_++)a(m+.2+x/2,_*.25,u+.223,x,.007,.008,7828586);a(m+x/2,.067,u+.224,.4+x,.134,.018,9604999)}for(let _=-2;_<=2;_++)a(m+_*.081,1.65,u+.222,.007,3.3,.008,7828586);for(let _=1;_<13;_++)a(m,_*.25,u+.223,.4,.007,.008,7828586)}if(a((De+nn)/2,3.12,u,nn-De,.32,.43,14275780),d===3){let m=u+1.96;a(De+.06,1.72,m,.09,1.5,3.46,4478051);for(let x=-2;x<=2;x++)a(De+.117,1.72,m+x*.856,.055,1.55,.044,14275780);for(let x of[.96,2.48])a(De+.126,x,m,.13,.055,3.49,14275780);for(let x=1;x<12;x++)a(De+.051,x*.078,m,.009,.008,3.48,7828586);for(let x=-10;x<=10;x++)a(De+.052,.455,m+x*.162,.01,.91,.008,7828586)}else if(d<3){a(De+.055,1.19,u+1.06,.06,2.38,1.05,5792612);for(let m of[.18,1.01,2.21])a(De+.1,m,u+1.06,.05,.035,1.08,11843506);a(De+.095,1.83,u+2.64,.08,1.34,1.78,7373186),a(De+.15,1.83,u+2.64,.06,1.35,.052,14275780)}}for(let d=0;d<4;d++){let u=Kn+1.97+d*3.92;a(De+.16,2.92,u,.63,.43,3.92,14275780),a(De+.16,2.68,u,.65,.05,3.92,11776414)}a(De+.39,.59,22.34,.74,1.18,.77,9983914),a(-55.28,1.32,Kn+.1,2.22,2.64,.14,5793129);for(let d of[-56.32,-55.28,-54.24])a(d,1.36,Kn+.2,.052,2.72,.06,11843506);for(let d=0;d<=16;d++)a(-56.42+d*.15,.65,js,.024,1.16,.031,15000796);for(let d of[.08,1.22])a(-55.22,d,js,2.43,.046,.05,15000796);let h=new Gt({color:11712440,metalness:.44,roughness:.28});for(let d of[1.39,1.85]){let u=new Rt(new ue(.023,.023,2.83,12),h);u.rotation.z=Math.PI/2,u.position.set(-55.35,t+d,31.015),n.add(u);for(let m of[-56.73,-53.97])a(m,d,31.015,.07,.089,.085,11843506)}for(let d of[-55.81,-54.74])a(d,1.62,31.015,.018,.46,.018,11843506);a(-57.66,1.61,26.87,2.11,3.22,.22,14275780),a(-57.44,1.24,27.015,.91,2.48,.085,4740180),a(-57.44,2.13,27.065,.87,.48,.032,6846332),a(-57.44,1.88,27.08,.91,.049,.041,14275780),a(-57.77,1.05,27.105,.051,.23,.067,11843506),a(-58.05,1.76,27.02,.23,.61,.045,7828586),a(-58.05,1.76,27.046,.2,.57,.018,14867915);for(let d of[-57.93,-56.95])a(d,1.25,27.06,.06,2.5,.075,11843506);for(let d of[.07,1.02,2.44])a(-57.44,d,27.07,1.02,.069,.055,14275780);a(-57.44,1.58,27.07,.35,.46,.03,14867919),a(-57.44,.048,27.13,1.03,.096,.16,9604999),a(-56.54,1.77,27.11,.235,.47,.023,4354138),a(-57.44,.009,27.43,.64,.018,.39,3684410),a(-58.35,.76,27.35,.58,.06,.54,10319448);for(let d of[-58.59,-58.11])a(d,.38,27.34,.038,.76,.057,11843506),a(d,.04,27.34,.062,.07,.52,11843506);a(-58.35,.27,27.23,.5,.064,.054,11843506),a(-58.48,1.78,27,.44,.69,.04,5655426);for(let d=0;d<4;d++)a(-58.48,1.85-d*.055,27.024,.35,.009,.009,11709897);a(-58.92,.43,27.42,.35,.042,.39,9537139),a(-58.92,.718,27.26,.35,.18,.04,9537139);for(let d of[-59.07,-58.77]){a(d,.56,27.26,.025,.52,.026,11843506);for(let u of[-1,1]){let m=new Rt(new ue(.014,.014,Math.hypot(.42,.34),8),h);m.rotation.x=u*Math.atan2(.34,.42),m.position.set(d,t+.21,27.42),n.add(m)}}for(let d of[-59.25,-56.79])a(d,.36,27.23,.158,.66,.16,10886696),a(d,.72,27.23,.19,.058,.083,3618360),a(d,.39,27.315,.109,.23,.014,14736333)}var Kn,nn,De,js,hf,us,wp,Ap=be(()=>{An();So();Kn=11.2,nn=-53.94,De=-56.55,js=30.88,hf=3.92,us=Kn+4*hf,wp=De+.54});function df(e,t,n){let i=Ip(n),s=i.edge;if(e===1&&t>xi&&Math.abs(n-Ui)<1.01||e===1&&t>=-59.75&&n>=34.9&&n<35.2+ae)return Mt;if(t>s){let a=Cp(e);return i.court&&n<31+a*ce?(e===1?i.low:i.landing)+vu(n-31,a)*$i:e*Mt}if(i.court&&e===1&&n<i.center)return i.low-vu(s-t,i.n)*i.rise;if(t<=i.turn)return i.mid;let r=vu(s-t,i.n)*i.rise;return(n-i.center)*i.side>0?i.landing-r:i.low+r}function bu(e,t,n,i,s){if(e===1){if(i<=-58.07&&i>-59.62&&s>30.8&&s<32.26||Math.abs(i-Ni)<.54&&Math.abs(s-Ji)<.55)return 0;if(Math.abs(s-Ui)<.98&&i<=-58.4)return i>xi+.29?1:0;if(i<-58.43&&i>-60.1&&s>=34.24&&s<34.93||i<-58.63&&i>-60.14&&s>=34.93&&s<36.76||i>Ni&&i<Ni+.74&&Math.abs(s-Ji)<.31)return 0;if(i>=-59.75&&i<-58.5&&s>=34.9&&s<35.2+ae)return 1;if(i>=-57.55&&i<-52.08&&s>=33.5&&s<36.88)return s>36.04||i>-53.29&&s>34.02?0:1;let l=Tp(i,s);if(l!==null)return l?1:0}if(e===2&&Su(i,s))return i>-56.25&&s>30.03||s<27.52&&i>-56.28||i>-57.73+ji||s<27.35?0:2;if(e!==1&&e!==2||i>-56)return null;let r=Ip(s),a=r.edge,o=(s-r.center)*r.side;return i>a?(t<=a&&!(r.court&&e===1)&&(e=o>0?2:1),e===1&&!r.court&&i>-57.55&&s>_i-.28?s<_i+.26||s>_i+1.01||i>ri-.41?0:1:i>=-56.25?e===2?s>32.56&&s<33.5?e:0:Math.abs(s-Ui)<.43?e:0:e===2&&i<-58.56&&s>=30.9&&s<=32.39||e===2&&i<-58.4&&s>32.22&&s<33.05||e===2&&s>=36.1&&(i>-57.81||s>38.86+ae||i<-58.34&&Math.abs(s-37.69-ae)<.45)||e===2&&i<-58.44&&s>34.22&&s<35.88?0:Math.abs(s-Ui)<.89?i>-58.59?e:0:(r.court?o:-o)>1.66||i<-58.72&&(Math.abs(o)>1.64||(e===1?r.court?Math.abs(o)<.28:o>-.28:o<.28))||i>-56.65&&Math.abs(s-Ui)>1.21||e===1&&r.court&&(s<27.95||s>=30.94&&s<32.39&&i>-56.6)||e===1&&s>34.35&&i>-57.55||e===1&&i<-58.65&&s>35.32&&s<37.76+ae||e===2&&s>=34.15&&s<36.1&&i>(s>35.17?-57.82:-57.57)||i>-56.94&&s>34.66&&s<35.92?0:e):Math.abs(o)>1.66||i<-63.83?0:r.court?e===1&&n<r.center?o<.28?0:1:t>a&&o<.28&&e===2||i>r.turn-.25&&Math.abs(o)<.28?0:o>0?2:1:t>a&&(e===2?o<.28:o>-.28)||i>r.turn-.25&&Math.abs(o)<.28?0:1}function Lp(e,t){let o=(T,p,w,b,M,S=10262928)=>e(T,p-.105,w,b,.21,M,S),l=new Gt({color:6831661,roughness:.31}),c=[[.021,0],[.021,.06],[.029,.073],[.029,.106],[.023,.12],[.018,.19],[.022,.27],[.034,.33],[.034,.38],[.022,.44],[.018,.52],[.021,.61],[.03,.69],[.03,.73],[.021,.77],[.018,.86],[.025,.9],[.025,1]],f=new Ta(c.map(([T,p])=>new yt(T,p)),12),h=[];function d(T,p,w,b){x([T,p,w],[T,p+.175,w],.014),x([T,p,w],[T,p+.022,w],.025),h.push(new fe().makeScale(1,b-p-.17,1).setPosition(T,p+.154,w))}function u(T,p,w,b){let M=new Rt(new ni(.058,.041,10,24,Math.PI),l);M.rotation.order="YXZ",M.rotation.x=Math.PI/2,M.rotation.y=b?-Math.PI/2:Math.PI/2,M.position.set(T,p,w),t.add(M)}let m=new Gt({color:9738651,metalness:.31,roughness:.3});function x(T,p,w=.026){let b=new O(...T),M=new O(...p),S=M.clone().sub(b),R=new Rt(new ue(w,w,S.length(),12),m);R.position.copy(b).lerp(M,.5),R.quaternion.setFromUnitVectors(new O(0,1,0),S.normalize()),t.add(R)}function g(T,p,w,b,M,S,R){if(R===m){let C=S?0:b/2,A=S?b/2:0;x([T-C,p-M/2,w-A],[T+C,p+M/2,w+A]);return}let E=new Rt(new te(Math.hypot(b,M),.078,.082),R);E.rotation.order="YXZ",E.rotation.y=S?-Math.PI/2:0,E.rotation.z=Math.atan2(M,b),E.position.set(T,p,w),t.add(E)}function _(T,p,w,b){let M=(k,N,W,z)=>{b?e(T,N,p+k,.085,z,W,10262928):(e(T+k,N,p+.009,W,z,.067,14341821),e(T+k,N,p-.0335,W,z,.018,8420980))},S=Math.round(w/.28);for(let k=0;k<=S;k++)M(w*(k/S-.5),7.21,.093,7.02);for(let k=0;k<=25;k++)M(0,Mt+k*.279,w,.09);b&&M(0,7.21,w,.78);let R=new te(b?.02:w,6.86,b?w:.02,b?1:32,b?8:24,1),E=[],C=R.attributes.position;for(let k=0;k<C.count;k++){let N=(C.getY(k)+3.43)/6.86,z=(b?new jt(8815469):new jt(9544581)).lerp(new jt(16776688),Math.min(1,Math.max(0,(N-.28)*2.5)));if(!b){let D=C.getX(k),X=.5+.25*Math.cos(4*D+23*N)+.25*Math.sin(8*D-31*N),V=Math.max(0,1-Math.abs(N-.36)/.17);z.set(16776431).lerp(new jt(869e4),V*X),z.multiplyScalar(.79+.21*Math.cos(1.9*D+12*N)**2)}E.push(z.r,z.g,z.b)}R.setAttribute("color",new ee(E,3));let A=new Rt(R,new gn({vertexColors:!0,toneMapped:!1}));A.position.set(T-(b?.45:0),7.16,p+(b?0:.41)),t.add(A)}Ep(e,oi,t);for(let T of[1,2]){let p=T*Mt,w=31+Cp(T)*ce;if(o(-57.4,p,(w+34.52)/2,3.2,34.52-w,T===1?6645354:9538693),T===1)o(-61.6,p,Ui,5.2,4.52,6645354);else{o(-61.6,p,35.03+ae/2,5.2,1+ae,5790561),e(-67.83,6.942,32.85,17.5,.104,3.38,10066323),e(-61.64,p+1.39,34.57,5.37,3.84,.17,16775654),e(-61.64,p+1.39,31.09,5.37,3.84,.14,14999768);for(let S of[-60.15,-60.69,-61.23])e(S,p+1.98,34.47,.25,1.25,.04,5328971),e(S,p+1.98,34.44,.015,1.25,.04,10593702);e(-62.41,p+1.92,31.34,3.42,1.79,.51,16775913),e(-62.41,p+1.04,31.36,3.48,.09,.58,10262928);for(let[S,R,E]of[[34.484,-64.2,-59.18],[31.168,-60.7,-59.16],[31.606,-64.12,-60.7]]){for(let C=R+.18;C<E;C+=.18)e(C,p+1.83,S,.006,2.84,.008,12434096);for(let C=.54;C<3.21;C+=.11)e((R+E)/2,p+C,S,E-R,.005,.008,12434096)}}T===1&&e(-56,p+1.61,38.23+ae/2,.15,3.22,2.96+ae,10262928);let b=T===1?p:Mu[0].landing;if(T===2){e(-57.56,p+2.52,31.46,2.57,.94,.2,9737358),e(-57.56,p+2.91,31.578,2.51,.06,.06,14999768),e(-57.56,p+2.43,31.58,1.06,.34,.03,11973028),e(-57.56,p+2.036,31.565,2.57,.096,.045,3157550);for(let E=0;E<12;E++){let C=new Rt(new te(.105,.095,.011),new Gt({color:14922328}));C.position.set(-58.72+E*.21,p+2.036,31.594),C.rotation.z=-.28,t.add(C)}e(-56.04,b+1.69,31.31,.28,3.38,.76,14999768);for(let E=0;E<7;E++)e(-56.182,b+1.69,31+E*.107,.006,3.38,.008,12170150);e(-55.78,p+1.63,31.72,.092,3.26,.092,13553094);for(let E of[.28,1.54,1.91])e(-55.78,p+E,31.72,.135,.049,.135,10593702);e(-55.78,p+1.91,31.87,.074,.074,.32,13553094),e(-55.98,p+.575,32.07,.4,1.15,.15,10262928),e(-55.98,p+1.166,32.07,.41,.033,.16,14999768);let S=(E,...C)=>e(E+ji,...C);o(-55.8+ji/2,b,28.69,ji,3.38,si),e(-55.8+ji/2,b+1.69,26.97,ji,3.38,.12,14999768),S(-56,b+.14,28.62,.18,.28,3.36,10262928);for(let E of[-1,1])S(-56,b+.38,28.62+E*1.54,.18,.2,.28,10262928),S(-56,b+.33,28.62+E*1.32,.18,.1,.16,10262928);for(let E of[.62,.84,1.08])S(-56,b+E,28.62,.06,.052,3.36,7829877);for(let E of[27,28.62,30.24])S(-56,b+.68,E,.05,.85,.05,10593702);S(-56,b+2.97,28.62,.18,.8,3.36,14999768);for(let E=0;E<13;E++)S(-56.78,b+.16+E*.245,30.514,1.91,.009,.008,11183774);for(let E=1;E<8;E++)S(-57.74+E*.24,b+1.68,30.514,.007,3.36,.008,11183774);S(-56.78,b+1.69,30.43,1.92,3.38,.16,14999768);for(let E of[-57.13,-56.45]){S(E,b+1.16,30.33,.67,2.32,.07,12963535),S(E,b+1.77,30.28,.56,.89,.035,9214871),S(E,b+.99,30.26,.025,.16,.03,5790561);for(let C of[1.64,1.99])S(E,b+C,30.25,.58,.027,.028,10593702);for(let C of[-.105,.105])S(E+C,b+1.77,30.25,.023,.89,.028,10593702)}e(-55.93,b+1.69,30.69,.15,3.38,.62,14999768),S(-56.86,b+.76,28.46,.63,.045,2.51,4999495),S(-56.86,b+.683,28.46,.055,.09,2.33,10593702);for(let E of[27.31,29.63])S(-56.86,b+.707,E,.59,.056,.065,10593702);for(let E of[-57.13,-56.45]){S(E,b+.065,30.285,.67,.125,.022,10593702);for(let C of[-1,1])S(E+C*.294,b+1.16,30.28,.031,2.32,.027,14737884);S(E,b+1.292,30.279,.61,.043,.028,14737884)}for(let E of[27.32,29.6]){S(-56.86,b+.41,E,.05,.64,.05,10593702),S(-56.86,b+.096,E,.69,.043,.05,10593702);for(let C of[-.31,.31])S(-56.86+C,b+.038,E,.038,.076,.045,5790561)}for(let[E,C]of[27.43,28.2,29.02].entries()){let A=E===0?-57.38:-57.33,k=new Rt(new ue(.199,.18,.075,20),new Gt({color:3749944}));k.position.set(A+ji,b+.44,C),t.add(k),S(A,b+.236,C,.069,.37,.069,2238249),S(A,b+.152,C,.095,.157,.095,2633009),E===2&&(S(A-.17,b+.64,C,.042,.42,.055,3421492),S(A-.17,b+.774,C,.076,.28,.37,3749944));for(let N=0;N<5;N++){let W=N*Math.PI*.4,z=.263*Math.cos(W),D=.263*Math.sin(W);x([A+ji,b+.135,C],[A+ji+z,b+.089,C+D],.021),S(A+z,b+.07,C+D,.029,.059,.029,5790561);let X=new Rt(new ue(.035,.035,.042,10),k.material);X.rotation.order="YXZ",X.rotation.z=Math.PI/2,X.rotation.y=-W,X.position.set(A+ji+z,b+.035,C+D),t.add(X)}}let R=new Rt(new ue(.086,.094,.63,16),new Gt({color:11805473}));R.position.set(-57.67+ji,b+.42,27.13),t.add(R),S(-57.67,b+.24,27.06,.14,.15,.094,4604996),S(-57.765,b+.49,27.13,.01,.208,.084,15460312),S(-57.67,b+.785,27.13,.071,.105,.075,3157030),S(-57.67,b+.85,27.13,.18,.032,.063,3747372),e(-57.62,b+1.16,27.025,1.16,2.32,.06,12239551)}else{for(let E=0;E<23;E++)e(-55.01,p-.057,31.05+E*.064,2.22,.11,.061,8412748);e(-53.96,p+1.42,31.56,.27,2.84,1.14,14999768),e(-54.45,p+.268,31.85,1.18,.536,.17,5790561),e(-54.45,p+.55,31.85,1.2,.039,.2,10262928);for(let E of[.613,.84,1.07])e(-54.45,p+E,31.85,1.16,.035,.04,6641547);for(let E of[-55.04,-54.55,-53.93])e(E,p+.81,31.85,.043,.55,.043,6641547);let S=31+wo*ce,R=-56.2;for(let E of[R,-58.53]){let C=S-31,A=.36;for(let N=0;N<wo;N++){let W=Mt-oi+1.13-A+N*A/wo;e(E,oi+W/2,31+(N+.5)*ce,.18,W,ce,10262928)}let k=new Rt(new te(.184,.31,Math.hypot(C,A)),new Gt({color:11841964}));k.rotation.x=-Math.atan2(A,C),k.position.set(E,Mt+1.074-A/2,(S+31)/2),t.add(k),e(E,Mt+.62,S-.035,.2,1.24,.24,10262928),x([E===R?-56.42:-58.31,Mt+.9,S],[E===R?-56.42:-58.31,Mt+.9,S+.075],.021)}e(R,Mt+.67,S+.089,.194,.9,.015,5790561);for(let E of[-56.16,-55.96])e(E,Mt+.76,S+.125,.026,.672,.034,5851515);for(let E of[.43,.65,.87,1.09])e(-56.06,Mt+E,S+.125,.225,.028,.034,5851515);e(-57.53,Mt+2.69,31.19,2.79,.62,.28,10262928),e(-58.74,Mt+1.18,31.16,.41,3.54,.32,14999768);for(let E=0;E<5;E++)e(-58.919+E*.09,Mt+1.75,31.323,.006,1.36,.009,9537655);for(let E=0;E<6;E++)e(-58.735,Mt+1.13+E*.236,31.324,.4,.008,.01,9537655);e(-56.18,Mt+1.55,30.95,.38,3.1,.34,14999768);for(let E=0;E<4;E++)e(-56.31+E*.088,Mt+1.6,31.125,.007,3,.009,9537655);e(-56.02,Mt+1.42,31.14,.102,2.84,.107,10593702);for(let E of[.28,1.38,2.56])e(-56.02,Mt+E,31.14,.137,.046,.142,5790561);for(let E of[31.16,31.79]){let C=oi+.9+(E-31)*$i/ce;x([-58.31,C,E],[-58.31,C-.1,E],.015),x([-58.31,C-.1,E],[-58.47,C-.1,E],.015)}e(-58.427,p+.62,31.91,.017,.17,.32,15394265);for(let E of[31.84,31.98])e(-58.414,p+.62,E,.012,.063,.052,9970720);for(let E of[-55.83,-55.52])e(E,Mt+.078,31.3,.23,.156,.22,11759441),e(E,Mt+.175,31.3,.26,.05,.25,12091489),e(E,Mt+.2,31.3,.21,.028,.19,4154156)}if(T===2&&f_(e,p,t),T===1){let N=function(z,D,X,V,J){let j=new fe().makeRotationX(Math.atan2(J-X,V-D));j.scale(new O(1,Math.hypot(V-D,J-X),1)),j.setPosition(z,(D+V)/2,(X+J)/2),A.setMatrixAt(k++,j)};e(-58.09,p+.002,36.435,1.62,.004,.115,10262928);for(let z of[36.374,36.496])e(-58.09,p+.002,z,1.62,.004,.007,5328717);e(Ni,p+1.65,Ji,.61,3.3,.62,10262928);for(let z=1;z<=5;z++)e(Ni,p+z*.6,Ji,.62,.013,.63,7828587);e(Ni,p+.054,Ji,.63,.108,.64,8617846);let S=new Rt(new ue(.081,.093,.544,18),new Gt({color:11871522}));S.position.set(Ni+.409,p+.323,Ji),t.add(S),e(Ni+.409,p+.032,Ji,.17,.064,.18,4209978),e(Ni+.409,p+.61,Ji,.065,.077,.065,4736318),e(Ni+.5,p+.33,Ji,.018,.17,.105,14999768),e(Ni+.414,p+.66,Ji,.152,.027,.045,3355699),e(Ni+.316,p+.98,Ji,.018,.18,.083,11740196);let R=1.89;e(xi-.25,p+R/2,Ui,.14,R,2.52,4338988);for(let z of[-1.235,-.414,.414,1.235])e(xi-.096,p+.95,Ui+z,.174,1.86,.047,6373680);for(let z=0;z<9;z++)for(let D of[-1,0,1]){let X=Ui+D*.832,V=p+.155+z*.202;e(xi+.012,V,X,.046,.177,.817,[9463625,10055249,8871234][(z+D+1)%3]),e(xi+.036,V+.082,X,.006,.009,.816,11700843)}e(xi-.14,p+.034,Ui,.36,.068,2.52,4801336),e(xi-.14,p+R,Ui,.36,.045,2.54,7622975),e(xi-.11,p+1.57,34.76,.25,3.14,.46,10262928),e(xi+.026,p+.765,34.72,.027,.16,.215,12236446),e(xi+.043,p+.77,34.72,.008,.045,.178,7043655);for(let z=0;z<32;z++){let D=(z+.5)*.058,X=D<1?.68:.68*Math.sqrt(1-(D-1)**2/.86**2);e(xi-.61,p+1.89+X/2,32.02+D,.106,X,.058,11184537)}let E=xi-.35,C=new gn({color:12314063}),A=new os(new ue(.016,.016,1,8),m,88),k=0;for(let z=0;z<10;z++){let D=z*Math.PI/20,X=(z+1)*Math.PI/20,V=G=>p+2.43+.63*Math.sin(G),J=G=>31.2+.67*(1-Math.cos(G)),j=new Rt(new te(3.22,.021,Math.hypot(V(X)-V(D),J(X)-J(D))+.002),C);j.rotation.x=-Math.atan2(V(X)-V(D),J(X)-J(D)),j.position.set(E-1.61,(V(D)+V(X))/2,(J(D)+J(X))/2),t.add(j);for(let G=0;G<8;G++){let Z=E-.45*G;N(Z,V(D)-.025,J(D),V(X)-.025,J(X)),z===9&&N(Z,V(X)-.025,J(X),V(X)-.025,34.68)}}t.add(A);let W=new Rt(new te(3.22,.02,2.81),C);W.position.set(E-1.61,p+3.06,33.275),t.add(W),e(-59.52,p+.545,31.94,2.04,1.09,.14,10262928),e(-59.52,p+1.104,31.94,2.06,.047,.17,14999768),e(-59.35,p+1.11,36.518,.153,.092,.027,11510666);for(let z of[-.033,.033])e(-59.35+z,p+1.11,36.535,.043,.048,.014,14997177);e(-59.5,p+1.62,36.43,1.2,3.24,.15,10262928),e(-58.98,p+1.62,35.49,.16,3.24,1.82,10262928);for(let z=1;z<=5;z++)e(-59.5,p+z*.58,36.51,1.2,.014,.01,7368038),e(-58.895,p+z*.58,35.5,.01,.014,1.78,7368038);e(-59.16,p+1.35,36.53,.14,.08,.04,13418145),e(-58.87,p+1.98,35.36,.055,.81,.63,14999768),e(-58.838,p+1.98,35.36,.014,.74,.008,7761511);for(let z of[35.3,35.42])e(-58.82,p+1.9,z,.025,.107,.024,6181966);e(-58.85,p+1.64,34.46,.27,3.28,.38,10262928),e(-58.674,p+1.03,34.43,.108,1.66,.34,15130580),e(-58.615,p+1.48,34.43,.016,.012,.34,7629920),e(-58.615,p+1.04,34.43,.016,.132,.21,11946297),e(-58.61,p+.81,34.57,.025,.158,.025,4341561),e(-58.8,p+.24,34.68,.087,.45,.082,11610402),e(-58.8,p+.48,34.68,.075,.035,.12,3617068);for(let z of[34.35,34.51])e(-58.614,p+1.68,z,.026,.084,.078,11348005);e(-58.67,p+1.32,34.668,.14,.09,.017,14141347)}else{e(-59.12,p+.52,33.61,.24,1.04,1.9,10262928),e(-58.99,p+.045,33.61,.026,.09,1.9,8486519),e(-59.12,p+1.06,33.61,.29,.05,1.9,10262928),e(-58.86,p+.52,32.71,.46,1.04,.15,10262928),e(-58.86,p+1.06,32.71,.46,.05,.18,10262928),e(-58.82,p+.46,32.43,.24,.92,.41,10262928),e(-58.82,p+.94,32.43,.26,.04,.41,10262928),e(-58.686,p+.48,32.46,.014,.245,.31,15262941);for(let S of[-1,1]){let R=32.46+S*.071;e(-58.675,p+.516,R,.01,.079,.041,S<0?6511236:11421014),e(-58.675,p+.573,R,.01,.025,.035,11421014),e(-58.675,p+.416,R,.01,.016,.073,11421014);for(let E of[-1,1])for(let C=1;C<=3;C++)e(-58.675,p+.416+E*C*.007,R+S*(.036-C*.009),.01,.014,.012,11421014)}}T===2?e(-59.05,p+1.59,34.97,.22,3.18,.93,10262928):e(-59.75,p+1.59,34.57,1.72,3.18,.16,10262928);let M=T===1?Mt-oi:0;if(e(-59.05,p+1.59-M/2,31.44,.22,3.18+M,.87,14999768),T===1){for(let S=0;S<=8;S++)e(-58.934,p+1.21,31.04+S*.104,.012,3.7,.008,8946038);for(let S=0;S<14;S++)e(-58.934,oi+.26*S,31.44,.012,.009,.864,8946038)}if(e(T===1?-59.08:-58.87,p+1.63,T===1?34.419:34.48,.095,3.26,.095,11284263),T===2&&e(-56.01,p+1.6,31.8,.34,3.2,.46,10262928),T===2)for(let S of[-.46,.46]){e(-56.04,p+1.19,36.58+S,.11,2.38,.92,14999768);for(let R=0;R<10;R++)e(-56.113,p+1.19,36.58+S+(R-4.5)*.079,.04,2.18,.079,R%2?12110275:13884627);e(-56.14,p+.93,36.58+S,.045,.06,.91,14999768),e(-56.17,p+1.03,36.58+S*.19,.06,.04,.12,10593702)}if(T===1){e(-54.065,p-.105,35.295,3.47,.21,2.55,6645354),e(-54.72,p+3.31,35.47,4.94,.18,2.84,10262928);let S=-55.28;e(-52.33,p+1.62,35.3,.16,3.24,2.54,10262928);for(let[R,E]of[[-57.12,S-.94],[S+.94,-52.25]]){let C=(R+E)/2;e(C,p+1.62,36.57,E-R,3.24,.18,10262928);for(let A=1;A<=5;A++)e(C,p+A*.61,36.476,E-R,.012,.01,7631208)}for(let R=1;R<=5;R++)e(-52.414,p+R*.61,35.3,.01,.012,2.54,7631208);e(S,p+2.81,36.57,1.88,.86,.18,10262928),e(S,p+1.19,36.63,1.88,2.38,.046,7104608);for(let R of[-1,1]){let E=S+R*.465;for(let C of[-1,1])e(E+C*.433,p+1.19,36.54,.062,2.36,.092,14999768);for(let C of[.076,.974,2.312])e(E,p+C,36.54,.84,.11,.084,14999768);for(let C=0;C<24;C++){let A=Math.sin(C*1.81)+.28*Math.cos(C*.69);e(E+(C-11.5)*.0335,p+1.19,36.562+.018*A,.034,2.18,.028,A>.5?11188660:A<-.45?15133665:12833226)}}e(S-.117,p+.974,36.462,.113,.057,.09,9140050),e(S+.108,p+1.298,36.454,.023,.24,.045,10593702),e(S,p+.012,36.441,1.91,.024,.27,10262928),e(-54.04,p+2.26,36.443,.46,.163,.065,4537911),e(-54.04,p+2.26,36.406,.42,.13,.014,14999768),e(-53.02,p+2.24,36.436,.99,.54,.075,14999768);for(let R of[-53.25,-52.79])e(R,p+2.24,36.385,.407,.44,.03,9018518);e(-53.99,p+1.33,36.44,.14,.09,.05,14999768),e(-52.469,p+1.49,35.32,.095,1.12,.89,14999768),e(-52.48,p+1.49,35.32,.11,1.04,.84,9808548),e(-52.72,p+.79,35.32,.62,.15,.8,12693653),e(-52.75,p+.868,35.32,.39,.013,.54,7827296),e(-52.59,p+.95,35.32,.05,.19,.05,10593702),e(-52.65,p+1.04,35.32,.17,.04,.05,10593702),e(-52.56,p+.43,35.32,.07,.66,.07,10593702);for(let R of[35,35.64])e(-52.72,p+.889,R,.62,.059,.15,12693653);e(-52.994,p+.889,35.32,.072,.059,.52,12693653),e(-52.71,p+.96,36.08,.53,.54,.53,10593702),e(-52.984,p+.96,36.08,.03,.37,.45,4802372);for(let R of[-52.94,-52.49])for(let E of[35.86,36.3])e(R,p+.35,E,.045,.7,.045,10593702);e(-52.67,p+.98,34.58,.49,1.96,.53,5789786);for(let R of[1.18,1.61])e(-52.922,p+R,34.58,.01,.28,.21,13486524);for(let R=0;R<5;R++)e(-52.922,p+.22,34.48+R*.05,.012,.145,.018,3223598)}}for(let T of Mu){let{center:p,edge:w,side:b,n:M,low:S,mid:R,landing:E,rise:C,turn:A,court:k}=T,N=k?14999768:10262928,W=p+(k?2:-2),z=-55.8-w;if(k)o(w+z/2,S,p,z,4,si);else{let D=p-2,X=p+2;o(w+z/2,S,(D+_i)/2,z,_i-D,10262928),o((w+Xa)/2,S,(_i+X)/2,Xa-w,X-_i,10262928);let V=(-55.8-Xa)/6,J=(X+.08-_i)/4;e((Xa-55.8)/2,S-.112,(_i+X+.08)/2,6*V,.196,4*J,7829890);for(let j=0;j<6;j++)for(let G=0;G<4;G++){let Z=[6842740,7434877,7961478,8882582][G];e(Xa+(j+.5)*V,S-.009,_i+(G+.5)*J,V-.005,.018,J-.005,Z)}e(-57.4,S+.038,X+.022,3.2,.076,.12,10262928),e(-55.85,S+1.72,X+.03,.12,3.44,.15,10262928)}if(k){o(w+z/2,E,p,z,4,si);for(let D of[-1,1]){let X=D===1?-56.27:-58.83;e(X+D*.16,E+.81,31.59,.16,1.62,1.28,10262928),e(X+D*.16,E+1.635,31.59,.18,.04,1.28,14999768);let V=31+uf*ce,J=fn+.9,j=D<0?.045:.16;if(x([X,J,V],[X,J,V+j]),x([X,J,V+j],[X+D*.1,J,V+j],.021),e(X+D*.13,J,V+j,.083,.087,.096,10593702),e(X+D*.16,E+.81,V+j-.032,.16,1.62,.132,10262928),D>0&&x([X,E+.9,31],[X+.18,E+.9,31],.021),D<0){x([X,E+.9,31],[X,E+.9,29.12]);for(let G of[29.24,30.72])x([X,E+.9,G],[X,E+.79,G],.015),x([X,E+.79,G],[X-.15,E+.79,G],.015);e(-59.03,E+1.36,30.05,.18,2.72,1.92,14999768),e(-58.93,E+1.19,30.67,.045,.118,.214,8612949)}for(let G of[.13,.85,1.06]){let Z=E+.9+G*$i/ce;e(X,Z-.055,31+G,.032,.11,.035,10593702),e(X+D*.06,Z-.11,31+G,.15,.034,.034,10593702)}}for(let D of[S,E]){let X=D===S?wo:uf;if(D===S)for(let V of[.16,.78]){let J=D+.9+V*$i/ce;e(-56.42,J-.05,31+V,.036,.11,.036,10593702),e(-56.35,J-.102,31+V,.16,.034,.036,10593702)}for(let V=0;V<X;V++){let J=D+(V+1)*$i,j=31+ce*(V+.5);o(-57.4,J,j,3.2,ce,D===S?10262928:si),D===S&&e(-57.4,S-.21+V*$i/2,j,3.2,.42+V*$i,ce,10262928),e(-57.4,J+.002,j-.11,3.16,.005,.032,D===S?5790561:8814193)}for(let V of[D===S?-58.31:-58.83,D===S?-56.42:-56.27])g(V,D+$i*X/2+.9,31+X*ce/2,X*ce,X*$i,!0,m)}}else o(-57.4,fn,35.02+ae/2,3.2,1+ae,5790561),o(-57.4,Mt,(36.43+p-2)/2,3.2,p-2-36.43,10262928),e(-57.4,Mt-.125,35.475,3.2,.17,1.91,10262928),e(-57.4,Mt-.02,35.475,3.2,.04,1.91,6645354),o(-57.4,fn,p,3.2,4,5790561);if(o((A-64.2)/2,R,p,A+64.2,4,k?si:10262928),k)e(-61.6,7.21,W,5.2,7.02,.16,N);else{let D=W-.96;e(-58.99,fn+1.61,(35.42+D)/2,.14,3.22,D-35.42,10262928);for(let X=0;X<=3;X++)e(-58.99,fn+1.61,D+.28*X,.14,3.22,.092,10262928);for(let X=0;X<=11;X++)e(-58.99,fn+.04+.28*X,D+.42,.14,.092,.84,10262928);e(-58.99,fn+1.61,W-.06,.18,3.22,.16,10262928),o(-59.55,Mt,35.52+ae/2,1.1,ae,10262928),e(-62.15,5.25,W,4.1,3.1,.16,N),e(-59.55,6.53,W,1.1,.54,.16,N),e(-60.1,Mt+1.55,35+ae/2,.14,3.1,1.04+ae,N),e(-59.52,Mt+.185,35.5+ae,1.14,.37,.15,10262928);for(let X of[.45,.68,.91])e(-59.52,Mt+X,35.5+ae,1.14,.048,.052,5327172);e(-59.96,Mt+.65,35.5+ae,.05,.59,.05,5327172);for(let[X,V,J]of[[.148,W-.006,6710109],[.012,W+.074,13816266]]){for(let j=0;j<=18;j++)e(-64.12+j*.28,8.76,V,.092,3.92,X,J);for(let j=0;j<=14;j++)e(-61.6,6.8+j*.28,V,5.2,.092,X,J)}e(-59.09,8.76,W,.2,3.92,.23,10262928)}if(k){let D=S-M*C;e(-61.6,(S+Mt)/2,W,5.2,Mt-S,.16,N),e(-64.1,(S+Mt)/2,p+1,.2,Mt-S,2,N);for(let G=0;G<M;G++){let Z=w-(G+.5)*ce;e(Z,S+G*C/2,p+.05,ce,(G+1)*C,.1,10262928)}let X=new Rt(new te(Math.hypot(M*ce,M*C),.16,1.99),new Gt({color:14999768}));X.rotation.z=Math.atan2(C,ce),X.position.set((A+w)/2,(R+E)/2-.32,p-1),t.add(X),o((A-64.2)/2,D,p-1,A+64.2,2);for(let[G,Z]of[[-1.94,.12],[-.36,.72]])e(-64.1,(D+Mt)/2,p+G,.2,Mt-D,Z,N);o(-64.47,D,p-1.3,.94,1.16,10262928);for(let G of[-1.88,-.72])e(-64.5,(D+Mt)/2,p+G,.92,Mt-D,.091,14999768),e(-64.5,D+1.52,p+G+(G<-1?.05:-.05),.91,.116,.016,11501665);e(-64.93,(D+Mt)/2,p-1.3,.1,Mt-D,1.16,14011835),e(-64.87,D+1.52,p-1.3,.02,.116,1.12,11501665),e(-64.45,Mt-.05,p-1.3,.91,.1,1.16,14999768),e(-63.957,(R+Mt)/2,p-1,.12,R-Mt,1.97,13158339),e(-63.957,Mt+.016,p-1.3,.122,.032,1.16,9604999);let V=new Rt(new te(.115,.045,.88),new gn({color:16774849}));V.position.set(-64.27,Mt-.131,p-1.3),t.add(V),e(-64.36,D+.035,p-1.3,1,.07,1.07,6710109);for(let G=1;G<12;G++){let Z=D+G*.203;if(!(Math.abs(Z-D-1.52)<.065)){e(-64.816,Z,p-1.3,.01,.007,1.06,11840672);for(let tt of[-1.83,-.77])e(-64.45,Z,p+tt,.86,.007,.01,11840672)}}for(let G=-2;G<=2;G++)e(-64.816,D+1.21,p-1.3+G*.204,.01,2.31,.007,11840672);for(let G of[-1,1]){let Z=new Rt(new te(Math.hypot(M*ce,M*C),.39,.053),new Gt({color:8946811}));Z.position.set((A+w)/2,S+G*M*C/2+.068,p+G*1.958),Z.rotation.z=-G*Math.atan2(C,ce),t.add(Z)}e(-63.36,D+.078,27.035,1.28,.156,.094,8946811),e(-59.2,S+.079,30.927,.76,.158,.06,8946811);for(let G of[27.013,30.917])e(w-.12,S+1.36,G,.102,.125,.027,9734520),e(w-.12,S+1.36,G+(G<29?.017:-.017),.04,.067,.016,16184036);e(-63.94,D+1.78,p-.46,.06,.33,.26,9776170),e(-63.902,D+1.78,p-.46,.02,.2,.072,14999768),e(-63.945,D+.9,p-.45,.07,.15,.09,10593702),e(-57.83-Tr/2,S+.08,27.005,2.32+Tr,.16,.046,7828590),x([w,S+.88,27.14],[-58.55,S+.88,27.14]),e(w+Tr/2,S+1.62,31.015,Tr,3.24,.16,14999768),e(w+Tr/2,E+1.43,31.015,Tr,2.86,.16,14999768);for(let G of[S,E])x([w,G+.88,30.86],[-58.84,G+.88,30.86]);for(let G of[27.14,30.86])x([w+.15,S+.88,G],[w+.15,S+.78,G]),x([w+.15,S+.78,G],[w+.15,S+.78,G<29?27:31]);for(let G of[.22,.86,1.58,2.36,2.98]){let Z=S+.88-G*C/ce;x([w-G,Z,27.14],[w-G,Z-.095,27.14],.014),x([w-G,Z-.095,27.14],[w-G,Z-.095,26.99],.014),x([w-G,Z-.095,27.014],[w-G,Z-.095,26.99],.045)}for(let G of[-58.61,-58.99])x([G,S+.88,27.14],[G,S+.79,27.14],.014),x([G,S+.79,27.14],[G,S+.79,26.99],.014),x([G,S+.79,27.014],[G,S+.79,26.99],.045);e(-61.6,(D+S)/2,26.85,5.2,S-D,.28,N),e(-61.6,(D+S)/2,p-.055,5.2,S-D,.11,10262928);for(let G=0;G<M;G++){let Z=w-(G+.5)*ce,tt=df(1,Z,p-1);o(Z,tt,p-1,ce,2),e(Z+.11,tt+.003,p-1,.034,.006,1.96,5790561),d(Z,tt,p-.058,S+.88-(G+.5)*C)}for(let G of[.058,1.86])g((w+A)/2,(S+D)/2+.88,p-G,M*ce,M*C,!1,G<1?l:m),e((A-63.91)/2,D+.88,p-G,A+63.91,.061,.06,10593702);let J=.105;for(let G of[-1,1])e(w+J/2,S+.88,p+G*.058,J,.078,.082,6831661);u(w+J,S+.88,p,!1),u(A,R+.88,p,!0),e(-63.91,D+.88,p-.35,.06,.06,.61,10593702);for(let[G,Z]of[[27.39,.78],[29.97,2.06]])e(-64.1,7.21,G,.2,7.02,Z,N),x([-63.91,R+.88,G-Z/2+.027],[-63.91,R+.88,G+Z/2-.027]),e(-63.985,R+.087,G,.04,.174,Z,10262928);e(-64.1,(R+Mt)/2,28.36,.2,R-Mt,1.16,N),e(-64.1,8.96,28.36,.2,3.52,1.16,N),e(-64.69,R+.036,28.36,1.38,.072,1.16,10262928),e(-64.08,R+.051,28.36,.16,.102,1.16,14999768),e(-65.32,R+1.18,28.36,.1,2.36,1.16,13943468);for(let G of[27.81,28.91]){e(-64.67,R+1.18,G,1.32,2.36,.06,15060919);for(let Z=1;Z<11;Z++)e(-64.67,R+Z*.21,G+(G<28?.034:-.034),1.3,.009,.01,10262928)}for(let G of[27.17,27.64,29.1,29.89,30.69])x([-63.91,R+.88,G],[-63.91,R+.79,G],.014),x([-63.91,R+.79,G],[-64,R+.79,G],.014),x([-64,R+.79,G],[-63.977,R+.79,G],.048);for(let G of[27.81,28.91])for(let Z=1;Z<5;Z++)e(-64.05-Z*.26,R+1.18,G+(G<28?.034:-.034),.008,2.36,.01,10262928);e(-65.246,R+1.18,28.36,.048,2.36,1.08,14402476);for(let G=1;G<11;G++)e(-65.216,R+G*.21,28.36,.016,.008,1.08,10262928);for(let G=-1;G<=1;G++)e(-65.216,R+1.18,28.36+G*.27,.016,2.36,.008,10262928);e(-63.987,R+1.53,29.14,.023,.334,.19,15460828),e(-63.976,R+1.313,29.14,.03,.105,.134,13091770);for(let[G,Z]of["abgcd","abged"].entries()){let tt=R+1.605-G*.142;for(let[y,F,L]of[["a",0,1],["b",1,.5],["g",0,0],["c",1,-.5],["d",0,-1],["e",-1,-.5]])Z.includes(y)&&e(-63.97,tt+L*.046,29.175-F*.026,.012,F?.05:.01,F?.01:.06,3487558);for(let y of[0,1])e(-63.97,tt+y*.046,29.094,.012,.01,.049,3487558);e(-63.97,tt,29.117,.012,.1,.01,3487558)}e(-61.45,6.84,26.85,5.5,7.7,.28,N),e(-57.25,8.49,26.85,2.9,4.43,.28,N);for(let G of[27.14,30.86])x([-63.91,R+.88,G],[-63.91,R+.88,G+(G<28?-.11:.11)]);let j=new Rt(new ue(.087,.096,.676,16),new Gt({color:11805473}));j.position.set(-63.78,R+.341,30.66),t.add(j),e(-63.78,R+.719,30.66,.076,.096,.075,4340022),e(-63.78,R+.78,30.66,.061,.044,.213,3552054),e(-63.68,R+.369,30.66,.019,.22,.103,15196364)}else{let D=_i-.08,X=36.48,V=(X+D)/2;e(-57.2,Mt+1.735,V,.16,3.47,D-X,10262928);for(let y=1;y<7;y++)e(-57.284,Mt+y*.47,V,.01,.009,D-X,7960174);for(let y of[37.48,_i-.96]){e(-57.31,Mt+.72,y,.065,.21,.49,5592910);let F=new Rt(new te(.016,.15,.44),new gn({color:15597554}));F.position.set(-57.35,Mt+.72,y),t.add(F),e(-57.363,Mt+.72,y,.013,.024,.21,3642995);for(let L of[-1,1])for(let B=0;B<4;B++)e(-57.363,Mt+.72+L*B*.012,y-.11+B*.014,.013,.018,.021,3642995)}e(-56.54,Mt+1.735,D,1.48,3.47,.16,10262928),e(-58.94,Mt+1.45,p+1.88,.18,2.9,.32,10262928),e(-59.04,Mt+1.13,p+1.88,.025,.105,.151,12564646);for(let y of[-.033,.033])e(-59.06,Mt+1.13,p+1.88+y,.016,.065,.038,7104868);let J=15085880,j=_i+.25;e(ri,Mt+.024,j,.31,.036,.32,J),e(ri,Mt+.09,j-.15,.31,.135,.022,J);for(let y of[-.144,.144])e(ri+y,Mt+.062,j,.022,.08,.31,J);e(ri,Mt+.51,j-.135,.037,.91,.035,J),e(ri,Mt+.132,j-.122,.066,.178,.047,J),e(ri,Mt+.018,j+.156,.313,.012,.021,9057590),e(ri,Mt+.971,j-.135,.146,.033,.039,J),x([ri+.35,Mt+.108,j+.19],[ri+.51,Mt+1.31,j-.18],.017),x([ri+.49,Mt+1.16,j-.134],[ri+.51,Mt+1.31,j-.18],.022),e(ri+.35,Mt+.089,j+.19,.29,.062,.075,6840952);for(let y=0;y<11;y++)e(ri+.21+y*.028,Mt+.037,j+.19+Math.sin(y)*.035,.025,.065,.128+y%3*.039,8616843);e(-61.6,Mt-.19,37.52+ae,5.2,.18,4,6447195),e(-58.96,Mt+.185,36.52+ae,.15,.37,2,10262928);for(let y of[.45,.68,.91])e(-58.96,Mt+y,36.52+ae,.052,.048,2,5327172);for(let y of[35.55+ae,36.52+ae,37.49+ae])e(-58.96,Mt+.65,y,.05,.59,.05,5327172);for(let y of[-1,1]){let pt=function(lt,ct,Tt,it){let $=new te(F,ct,Tt);$.applyMatrix4(new fe().makeShear(L/F,0,0,0,0,0));let ot=new Rt($,it);ot.position.set((A+w)/2,R+L/2+lt,K),t.add(ot)},F=M*ce,L=y*M*C,B=new Rt(new te(Math.hypot(F,L),.21,1.99),new Gt({color:10262928}));B.rotation.z=Math.atan2(L,F),B.position.set((A+w)/2,R+L/2-.325,p+y*b),t.add(B);let K=p+y*b*.068;pt(.11,.86,.132,new Gt({color:10262928})),pt(.552,.025,.135,new Gt({color:11775910}));for(let lt of[.64,.78,.92])pt(lt,lt===.92?.042:.024,.045,m);for(let lt of[0,1/3,2/3,1]){let ct=A+F*lt,Tt=R+L*lt;e(ct,Tt+.742,K,.038,.36,.038,10593702),e(ct,Tt+.57,K,.074,.022,.074,10593702)}}let G=M*C,Z=new fe().makeShear(-C/ce,0,0,0,0,0),tt=new Rt(new te(M*ce,.32,1.99).applyMatrix4(Z),new Gt({color:10262928}));tt.position.set((w+A)/2,E+G/2-.185,p+1),t.add(tt),o((A-64.2)/2,E+G,p,A+64.2,4,10262928);for(let y=0;y<M;y++){let F=w-(y+.5)*ce,L=E+y*C;e(F,L+.055,p+1,ce,.226,1.99,10262928),e(F,L+C+.002,p+1,.26,.004,1.91,si)}for(let y of[.64,.78,.92]){let F=new Rt(new te(M*ce,.035,.045).applyMatrix4(Z),m);F.position.set((A+w)/2,E+G/2+y,p+.068),t.add(F)}for(let y=0;y<=3;y++)e(w-M*ce*y/3,E+G*y/3+.46,p+.068,.043,.92,.043,10593702);_(-64.09,p,4,!0),_(-60,39.6+ae,8.2,!1),e(-57.49,fn+1.65,37.77+ae/2,.14,3.3,3.48+ae,10262928),e(-57.36,fn+1.61,35.94,.4,3.22,.2,10262928),e(-57.29,fn+1.61,35.8,.26,3.22,.1,10262928);for(let y=1;y<7;y++)e(-57.563,fn+y*.46,37.77+ae/2,.009,.009,3.48+ae,6906709);for(let y of[36.55,37.47]){e(-57.58,fn+.99,y,.039,.17,.32,14539208);for(let F of[-.075,0,.075])e(-57.604,fn+.99,y+F,.012,.081,.041,5657683)}e(-58.71,fn+1.65,39.42+ae,.8,3.3,.19,10262928),e(-58.88,fn+1.65,37.69+ae,.23,3.3,.36,10262928),e(-58.71,fn+.91,37.69+ae,.15,1.82,.39,7829878),e(-58.62,fn+1.61,37.69+ae,.04,.25,.23,14999768);for(let y=0;y<6;y++)e(-58.62,fn+.19+y*.055,37.69+ae,.035,.02,.3,3619384);e(-58.57,fn+.32,39.15+ae,.19,.64,.19,11741473),e(-58.57,fn+.69,39.15+ae,.16,.1,.08,3289907)}for(let D of[-1,1]){let X=p+D*b,V=D*M*C;for(let J=0;J<M;J++){let j=w-(J+.5)*ce,G=df(D===1?2:1,j,X);!k&&D===-1?e(j,G-.194,X,ce,.388,2,10262928):o(k?j+D*.0045:j,G,X,k?ce-.009:ce,2,k?si:10262928),k&&(e(j-D*.138,G-.105,X,.009,.21,2,_u),e(j,G+.002,X,.26,.004,1.92,11249567),e(j-D*.1305,G-.011,X,.023,.021,1.94,9341312)),e(j-D*.11,G+.003,X,.034,.006,1.96,k?7960174:5790561),k&&D===1&&e(j,G+.045,p+D*b*1.977,ce,.255,.044,8946811),k&&d(j,G,p+D*b*.058,R+V*(1-(J+.5)/M)+.88)}if(k&&D===-1)for(let J of[0,3,6,9]){let j=(J+.5)*ce,G=S+.88+j*C/ce;e(w-j,G-.095,p+1.914,.035,.038,.14,10593702),e(w-j,G-.046,p+1.86,.036,.12,.035,10593702)}if(k)g((w+A)/2,R+V/2+.88,p+D*b*.058,M*ce,V,!1,l);else{let J=p+D*b*1.86,j=D===1?E:S;x([w,j+.88,J],[w,j+.88,D===1?p-1.94:p+2.05]);for(let G of[8,12,16]){let Z=D===1?-64.12+G*.28:-64.1+G*8.2/29,tt=D===1?p-1.94:p+2.05,y=R+V*(Z-A)/(M*ce)+.88;x([Z,y,J],[Z,y-.082,J],.014),x([Z,y-.082,J],[Z,y-.082,tt],.014),x([Z,y-.082,tt+D*.03],[Z,y-.082,tt],.04)}}g((w+A)/2,R+V/2+.88,p+D*b*1.86,M*ce,V,!1,m),x([-63.91,R+.88,p+D*b*1.86],[A,R+.88,p+D*b*1.86])}if(k)for(let D of[-1,1])for(let X of[-63.64,A+.44,w-.54]){let V=R+D*b*Math.max(0,X-A)*C/ce+.85;e(X,V,p+D*1.93,.045,.055,.14,10593702)}if(!k){x([-63.91,R+.88,p-1.86],[-63.91,R+.88,p+1.86]),e(A,R+.275,p,.064,.55,.263,10262928);for(let D of[.64,.78,.92])e(A,R+D,p,.045,D===.92?.042:.024,.156,10593702);for(let D of[-1,1]){let X=p+D*1.86,V=D<0?-63.28:-64.1+3*8.2/29;x([V,R+.88,X],[V,R+.796,X],.014),x([V,R+.796,X],[V,R+.796,p+D*(D<0?1.94:2.05)],.014)}for(let D of[-8/7,0,8/7])x([-63.91,R+.88,p+D],[-63.91,R+.796,p+D],.014),x([-63.91,R+.796,p+D],[-64.07,R+.796,p+D],.014);x([w,S+.92,p+.068],[w,S+.92,p+.31]),x([w,S+.92,p+.31],[w,S+.47,p+.31])}for(let[D,X]of[[S,1],[E,-1]]){if(k){if(D===S)continue;for(let V of[.058,.29,.52])d(w+V-.058,D,p+.058,D+.88);e(w+.265,D+.88,p+.058,.55,.078,.082,7816756);continue}if(D===E&&e(-58.97,D+.285,p+1,.12,.57,2,10262928),D!==S){for(let V of[.06,1,1.94])e(w+.018,D+.745,p+V,.042,.36,.042,10593702);for(let V of[.64,.78,.92])e(w+.018,D+V,p+1,.045,V===.92?.042:.024,2.16,10593702)}}}let v=new os(f,l,h.length);h.forEach((T,p)=>v.setMatrixAt(p,T)),t.add(v)}function f_(e,t,n){let i=(v,T,p,w,b,M,S)=>e(v,t+T,p,w,b,M,S);for(let v of[-53.48,-49.8]){i(v,1.56,31.78,.61,3.12,.62,10262928),i(v,.088,31.78,.67,.176,.68,8485746);for(let T of[.56,1.28,2,2.72])i(v,T,31.78,.615,.012,.625,7499110);i(v,2.89,33.12,.45,.43,2.96,11315102),i(v,.006,33.2,.48,.012,2.3,12434096)}for(let[v,T,p]of[[-55.81,-53.48-.305,2],[-53.48+.305,-49.8-.305,3]]){let w=(v+T)/2,b=T-v;i(w,.267,31.79,b,.534,.19,10262928),i(w,.54,31.79,b,.037,.224,12434096),i(w,.066,31.895,b,.12,.022,7894125);for(let M of[.635,.817,.999,1.181])i(w,M,31.79,b,M>1.1?.055:.032,.046,6641547);for(let M=0;M<=p;M++)i(v+.04+(b-.08)*M/p,.861,31.79,.044,.67,.047,6641547)}i(-45.77,-.003,34.25,4.74,.006,.22,9538693),i(-51.97,-.036,33.08,7.66,.072,3.06,9538693),i(-56,1.6,36.84,.14,3.2,2.12,12434096),i(-57.22,1.61,35.14,.14,3.22,1.43,12434096);let h=new gn({color:16776688});function d(v,T,p){i(v,.81,T,p,1.62,.12,12434096),i(v,2.77,T,p,.86,.12,12434096);let w=new Rt(new te(p,.72,.04),h);w.position.set(v,t+1.98,T+.046),n.add(w);let b=Math.round(p/.19);for(let M=0;M<=b;M++)i(v-p/2+p*M/b,1.98,T-.04,.063,.72,.12,12434096);for(let M of[1.8,1.98,2.16])i(v,M,T-.04,p,.056,.12,12434096)}d(-56.66,35.78,1.26),d(-52.07,37.9,7.86);for(let v of[-55,-52,-49.4])i(v,2.78,36.6,1.42,.08,.18,16776170);i(-55.56,.81,35.31,3.12,.06,.54,9727569);for(let v of[-57.03,-54.1])i(v,.39,35.31,.08,.78,.5,12434096);for(let v=0;v<7;v++)i(-54.6+v*.072,1.01,35.23,.068,.34+v%3*.045,.21,[4806499,10979696,15066073,6387319][v%4]);for(let v of[-56.84,-55.54])i(v,1.17,35.36,.49,.36,.08,3356215),i(v,.93,35.36,.07,.2,.06,3356215),i(v,.854,35.36,.27,.03,.18,3356215);for(let v of[-53.98,-53.72])i(v,.32,34.325,.21,.43,.04,15066073);let u=new Gt({color:13229791,transparent:!0,opacity:.14,roughness:.23,depthWrite:!1});function m(v,T,p){let w=T-v,b=(T+v)/2;i(b,.47,34.43,w,.94,.16,12434096);for(let M of[.09,.51])i(b,M,34.43-.082,w,.009,.01,7499624);for(let M=0;M<p;M++){let S=v+w*(M+.5)/p;if(i(S,2.37,34.43,w/p,.38,.06,9809331),p===8&&(M===3||M===6))continue;let R=new Rt(new te(w/p-.05,.4,.012),u);R.position.set(S,t+1.98,34.43),n.add(R),i(S,1.36,34.43,w/p,.84,.06,12767693),i(S,1.08,34.43-.035,w/p,.21,.015,11320507)}i(b,2.88,34.43,w,.64,.16,12434096);for(let M=0;M<=p;M++)i(v+w*M/p,1.75,34.43-.066,.05,1.62,.08,15066073);for(let M of[.94,2.18,2.56])i(b,M,34.43-.07,w,.052,.105,15066073);i(b,.92,34.43-.11,w,.052,.18,15066073)}i(-57.08,1.61,34.43,.42,3.22,.18,12434096);for(let v of[.09,.51,.93,1.35,1.77,2.19,2.61])i(-57.08,v,34.43-.093,.42,.008,.008,7499624);i(-58.09,.008,34.36,1.6,.016,.23,13222578),m(-56.87,-53.48,8),m(-49.43,-48.14,2),i(-49.615,1.6,34.43,.37,3.2,.18,12434096),i(-49.59,.836,34.326,.32,.143,.032,15130819);for(let v=0;v<4;v++)i(-49.7+v*.07,.836,34.304,.04,.068,.02,5591886);let x=new Rt(new ue(.087,.097,.505,20),new Gt({color:11413545}));x.position.set(-49.39,t+.297,34.2),n.add(x),i(-49.39,.058,34.2,.197,.062,.197,3486769),i(-49.39,.354,34.107,.129,.181,.014,15066073),i(-49.39,.566,34.2,.064,.113,.071,3158832),i(-49.39,.636,34.2,.175,.032,.058,3158832);for(let[v,T]of[[-53.48,-52.16],[-51.08,-49.8]]){i((v+T)/2,2.86,34.43,T-v,.68,.15,12434096);for(let p of[v,T])i(p,1.26,34.43,.065,2.52,.15,15066073);i(v+.23,1.24,34.43,.42,2.48,.065,9809331);for(let p of[.04,.93,2.44])i(v+.23,p,34.43-.05,.45,.07,.06,15066073);i(v+.44,1.24,34.43-.04,.051,2.48,.07,15066073)}i(-50.85,1.71,34.43-.05,.382,.83,.014,16051940),i(-50.85,1.89,34.43-.061,.304,.386,.009,11686736),i(-50.85,1.42,34.43-.061,.302,.078,.009,15052113),i(-51.62,1.61,34.43,1.08,3.22,.17,12434096),i(-51.62,1.14,34.22,.75,1.66,.23,14999243);function g(v,T,p,w,b=!1){let M=new Rt(new ue(w,w,.056,20),new Gt({color:11413545}));M.position.set(v,t+T,p),b?M.rotation.z=-Math.PI/2:M.rotation.x=Math.PI/2,n.add(M)}i(-51.62,1.13,34.098,.7,1.59,.02,8617072),i(-51.62,.963,34.08,.67,1.23,.02,15066073),i(-51.62,1.76,34.08,.67,.31,.02,15654840),g(-51.8,1.74,34.05,.067),g(-51.46,1.74,34.05,.11),i(-51.19,2.22,34.21,.049,1.86,.053,11413545),i(-51.19,1.29,34.29,.049,.055,.2,11413545),i(-58.857,1.18,35.275,.17,1.65,.71,15066073),i(-58.766,1.58,35.275,.022,.018,.71,7760993);for(let v of[35.12,35.43])g(-58.75,1.76,v,.082,!0);i(-58.87,2.12,34.86,.07,.07,.76,11413545);for(let v of[34.934,35.616])i(-58.764,1.123,v,.026,1.49,.017,8485744);i(-58.746,1.18,35.575,.046,.168,.032,5394765),i(-58.753,1.38,35.275,.016,.139,.4,11413545),i(-58.753,1.092,35.275,.016,.375,.37,13684423);for(let v of[35.17,35.35])for(let T=0;T<4;T++)i(-58.741,1.205-T*.069,v,.012,.023,.125,5789267);for(let v of[.26,1.19,2.31])i(-58.87,v,34.48,.137,.054,.14,6775904);i(-58.87,.66,34.48,.102,.22,.102,15066073);let _=new Rt(new ue(.083,.093,.56,18),x.material);_.position.set(-57.48,t+.32,35.51),n.add(_),i(-57.48,.038,35.51,.19,.076,.19,3290421),i(-57.57,.34,35.51,.012,.19,.082,15066073),i(-57.48,.613,35.51,.05,.068,.051,4210494),i(-57.48,.653,35.51,.15,.08,.06,3552307),i(-52.07,.014,36.2,7.86,.02,3.42,11906716);for(let v of[-53.2,-51.55,-50]){i(v,.74,36.43,1.44,.08,.72,9659720);for(let T of[-.65,.65])i(v+T,.35,36.43,.06,.7,.6,5395542);i(v,1.05,36.53,.65,.44,.065,4212553)}}var Ni,Ji,xi,Mt,fn,ce,Ui,wo,uf,$i,oi,Cp,ji,Su,wu,ae,_i,Xa,ri,Rp,Pp,Tr,Mu,Ip,vu,Dp=be(()=>{So();Ap();An();Ni=-56.62,Ji=34.43,xi=-60.48,Mt=3.7,fn=7.4,ce=.285,Ui=33.26,wo=4,uf=4,$i=Mt/22,oi=Mt-wo*$i,Cp=e=>e===1?wo:uf,ji=1.75,Su=(e,t)=>e>=-56.65&&e<-53.9&&t>=26.85&&t<31.06,wu=3.1,ae=wu,_i=38.18+ae,Xa=-57.89,ri=-56.53,Rp=[-64.2,-55.8,Mt-.06,10.72,26.7,39.82+ae],Pp=[bp(oi),[-55.82,-52.16,Mt+.042,Mt+.7,33.9,34.03],[-64.2,-59,Mt-.32,Mt,35.52+ae,39.52+ae],[-55.82,-52.16,3.698,6.99,34.02,36.87],[-78,-64.19,6.89,10.74,31.16,34.54],[-48.14,-43.4,7.395,7.415,34.14,34.36],[-55.8,-48.14,7.399,7.451,31.55,34.61],[-55.81,-48.14,7.45,10.51,33.96,34.65],[-55.81,-48.14,7.41,10.51,34.6,37.94],[-55.81,-49.78,7.399,10.49,31.48,32.15],[-55.81,-48.12,7.46,10.42,30.96,31.52],[-65.04,-64.19,oi-2.08,Mt,27.1,28.36],[-65.4,-64.19,4.81,7.26,27.78,28.94],[-55.81,-47.68,6.46,10.14,24.2,30.97],[-64.2,-59,oi-2.1,oi,26.7,29],[-56.14,-53.88,Mt-.12,6.48,30.99,32.51],[-49.34,-47.68,oi+1.04,oi+3.18,11.2,30.97],[-64.2,-55.8,oi-.22,Mt,26.7,32.15],[-65.15,-64.19,Mt,10.68,35.54+ae,40.32+ae],[-64.2,-55.82,Mt,10.68,39.8+ae,40.32+ae]],Tr=.58,Mu=[{court:!0,center:29,side:-1,n:11},{court:!1,center:37.52+ae,side:-1,n:11}].map(e=>{let t=e.court?oi:Mt,n=fn-(e.court?uf*$i:0),i=(n-t)/(2*e.n),s=-59-(e.court?Tr:0);return{...e,edge:s,rise:i,low:t,mid:t+e.n*i,landing:n,turn:s-e.n*ce}}),Ip=e=>Mu[+(e>Ui)],vu=(e,t)=>Math.max(0,Math.min(t,Math.ceil(e/ce)))});function Fp(e,t){if(t<-27.65||t>qa+1.55||Math.abs(e-Js)>4)return 0;for(let n=2;n>=0;n--){let[i,s]=Np(n);if(((e-Js)/i)**2+(Math.max(0,t-qa)/s)**2<=1)return(n+1)*.14}return 0}function Op(e,t,n,i){let o=(h,d,u,m,x,g,_)=>e(Js+h,d,u,m,x,g,_);function l(h,d,u,m,x){let g=new Rt(h,new Gt({color:x}));return g.position.set(Js+d,u,m),g.castShadow=g.receiveShadow=!0,n.add(g),g}function c(h,d,u,m,x){let g=document.createElement("canvas");g.width=768,g.height=512,x(g.getContext("2d"));let _=new Je(g);_.colorSpace=Ae,_.anisotropy=4;let v=l(new qe(h,d),0,u,m,16777215);v.material.map=_,v.material.transparent=!0}o(1,.002,-23.45,21.9,.02,2.9,11183516),o(0,5.53,-27.72,21.45,11.1,.15,6841696),o(0,1.76,-27.61,5.94,3.5,.12,3619643);for(let h of[-1,1])o(h*2.55,1.8,-27.1,.72,2.84,1.02,7632500),o(h*2.15,1.8,-26.56,.09,2.84,.1,4539984),o(h*2.88,.54,-25.19,.12,.24,3.17,4539984);o(0,3.05,-26.6,4.35,.34,.23,6580071),o(0,2.78,-27.46,4.24,.08,.15,4539984),o(0,.46,-26.51,4.36,.08,.22,4539984),o(0,.21,-25.625,6.74,.42,4.05,11907495);for(let h=0;h<3;h++){let[d,u]=Np(h),m=new $n;m.moveTo(-d,0),m.absellipse(0,0,d,u,Math.PI,2*Math.PI,!1),m.closePath();let x=l(new Pi(m,{depth:.14,bevelEnabled:!1}),0,.14*h,qa,5724248);x.rotation.x=-Math.PI/2;let g=l(new po(m),0,.14*(h+1)+.002,qa,11907495);if(g.rotation.x=-Math.PI/2,h===2){let _=new $n;_.moveTo(-d,0),_.absellipse(0,0,d,u,Math.PI,2*Math.PI,!1),_.absellipse(0,0,d-.09,u-.09,2*Math.PI,Math.PI,!0),_.closePath(),l(new po(_),0,.426,qa,15121250).rotation.x=-Math.PI/2}}for(let h of[-1,1])o(h*3.13,2.32,-25.6,.4,4.64,4.13,11907495),t(Js+h*3.13,-25.6,.4,4.13),o(h*3.18,7.94,-24.42,.37,6.5,.48,12949634);o(0,4.04,-25.6,6.65,1.48,4.16,11907495),o(0,5.89,-25.17,6.17,2.26,.16,14934487),o(0,5.39,-25.06,2.06,1.21,.12,5328978);for(let h of[-1,0,1])o(h,5.39,-24.96,.05,1.22,.04,11907495);o(0,8.65,-24.67,6.17,4.6,.42,4539984),c(6,4.26,8.73,-24.44,h=>{h.fillStyle="#31736d",h.fillRect(0,0,768,512),h.fillStyle="#ecdfbd",h.beginPath(),h.arc(309,171,182,0,Math.PI*2),h.fill(),h.fillStyle="#d6a553";for(let d of["M382 217 Q640 16 768 38 L768 117 Q621 62 382 237","M409 243 Q658 92 768 170 L768 238 Q659 146 409 261","M461 262 Q717 169 755 425 L620 510 L493 510 Q665 393 461 262","M6 141 Q122 260 191 275 Q139 242 175 108 Q195 51 130 50 Q248 -9 237 124 Q228 248 328 198 Q410 75 561 28 Q474 98 437 192 Q370 350 213 299 Q90 271 6 141"]){let u=new Path2D(d);h.fill(u),h.strokeStyle="#f4dfaa",h.lineWidth=5,h.stroke(u)}h.fillStyle="#fff5cd";for(let d=0;d<6;d++)for(let u=0;u<6-d;u++)h.beginPath(),h.arc(320+25*d+19*u,186-20*d+12*u,6,0,7),h.fill()}),c(5.82,1.1,4.08,-23.51,h=>{h.fillStyle="#513820",h.textAlign="center",h.textBaseline="middle",h.scale(1,3.3),h.font="bold 104px serif",h.fillText("\u56DB\u3000\u7DAD\u3000\u6A13",384,80)});for(let[h,d]of[[-6.85,7.1],[7.2,7.8]]){o(h,5.5,-25.12,d,11,.24,14934487);for(let u of[1.8,5.6,9.2]){o(h,u,-24.96,d-.45,1.21,.1,5265499);for(let m=0;m<7;m++)o(h+(m-3)*.95,u,-24.87,.073,1.21,.07,14934487)}}for(let h=0;h<24;h++){let d=3.32+(h+.5)*.278,u=(24-h)*.198;o(d,u-.13,-23.61,.278,.26,1.92,11907495),h%3===0&&o(d,u+.42,-22.72,.046,.89,.046,4539984)}for(let h of[-.36,.24,.52,.85]){let d=l(new te(8.2,h<0?.89:.052,h<0?1.95:.052),6.65,2.47+h,h<0?-23.61:-22.72,h<0?11907495:4539984);d.rotation.z=-Math.atan2(.198,.278)}t(Js+6.7,-23.61,6.76,1.96),o(-1,11.15,-24.45,19.5,1.02,1.26,12884092);for(let h=0;h<32;h++){let d=(h+.5)*.065;o(-1,11.22+d/2,-24.44-h*.2,19.31,d+.4,.2,11975568)}let f=.32;l(new te(19.4,.18,6.8),-1,12.47,-27.6,11975568).rotation.x=f;for(let h=0;h<10;h++)l(new te(1.78,.09,2.85),-9.28+h*1.84,13.02,-28.79,5199474).rotation.x=f}var Js,qa,Np,Up,Bp=be(()=>{An();Js=-38.55,qa=-23.6,Np=e=>[3.95-e*.29,1.55-e*.29],Up=[Js-10.4,Js+11.1,-.02,11.19,-27.8,-21.86]});function zp(e,t,n){let a=(c,f,h,d,u,m,x=10262928)=>e(t+c,f,n-h,d,u,m,x);function o(c,f,h){a(c,f,h+.08,.045,.045,.18,11646651),a(c,f-.04,h+.16,.045,.11,.04,11646651),a(c,f+.05,h+.06,.09,.023,.03,11646651)}let l=13549473;for(let c of[2.91,4.57,6.23]){a(c,.31,n-.399,1.63,.55,.038,8550760);for(let f of[-1,1])a(c+f*.81,.32,n-.56,.04,.566,.36,l);for(let f=0;f<=3;f++)a(c,.063+f*.18,n-.56,1.65,.031,.36,l),a(c,.063+f*.18,n-.746,1.65,.026,.016,15655885),f<3&&a(c,.084+f*.18,n-.55,1.56,.009,.31,8878174);for(let f of[-.74,.74])a(c+f,.051,n-.54,.06,.073,.28,5591886)}a(1.49,.91,n-.337,.39,.16,.086,15591642),a(1.72,.91,n-.36,.062,.17,.06,5591886),a(1.89,1.03,.206,2.7,.93,.134),a(1.89,.591,.543,2.65,.076,.55),a(1.89,.636,.54,2.48,.018,.515,4539456),a(1.89,.718,.836,2.7,.32,.087),a(1.89,.88,.836,2.7,.012,.091,12434096),a(1.89,.426,.278,2.42,.054,.053,11646651),a(2.51,.351,.44,.065,.4,.065,11646651),a(1.24,.351,.44,.065,.4,.065,11646651),a(1.89,.085,.539,2.77,.092,.73),a(1.89,.142,.53,2.54,.025,.59,5591886),a(1.89,.34,.23,2.59,.43,.075,4736317);for(let c of[.595,1.89,3.185]){let f=c===1.89;a(c,f?.345:.498,.54,.11,f?.46:.76,.66)}for(let c of[1.06,1.89,2.72])o(c,1.018,.274);for(let[c,f,h,d]of[[1.54,.31,.19,13949400],[1.87,.22,.27,12172206],[2.21,.38,.226,10864075],[2.64,.4,.2,10010058]]){a(c,1.33,.28,f,h,.015,d);for(let u of[-.037,.031])a(c,1.33+u,.29,f*.77,.017,.01,5402247)}for(let[c,f,h,d]of[[.6,.41,.22,3290179],[.6,.565,.17,15593188],[3.18,.46,.236,14204499],[3.18,.61,.196,14506280]])a(c,.878+h/2,f,.084,h,.095,d),a(c+.043,.878+h*.47,f,.006,h*.51,.063,15065039),a(c,.9+h,f,.039,.055,.04,14473425),a(c,.931+h,f+.016,.039,.018,.088,4801866);a(-.79,.65,.17,1.24,1.3,.15),a(-.79,.056,.51,1.3,.112,.79,12434096),a(-.79,.13,.51,1.08,.04,.52,5591886),a(-.79,.305,.784,1.21,.4,.09);for(let c of[-1.35,-.23])a(c,.305,.5,.09,.4,.55);o(-.82,.805,.245);for(let[c,f,h]of[[1.63,3.19,.087],[.42,.06,.112],[1.73,.06,.112],[2.92,.06,.112]])a(-.232,c,.138,h,f,h,15000023);for(let c of[.52,1.17,1.82,2.47])a(.16,c,.09,.686,.012,.696,7499110);a(.16,.095,.09,.699,.128,.704,8420985)}var kp=be(()=>{});function Gp(e,t,n){function a(c,f,h,d,u=3.5){e(c,u/2,f,h,u,d,10262928),t(c,f,h,d)}let o=new Gt({color:9944502,transparent:!0,opacity:.27,roughness:.26});function l(c,f,h,d,u,m){let x=new Rt(new te(d,u,m),o);x.position.set(c,f,h),n.add(x)}a(-9.86,41.27,.8,2.24),a(-13.99,42.48,.24,3.36),e(-12,3.41,41.36,4.2,.22,2.66,15526627),e(-12,.04,43.99,4.2,.08,3.1,10262928),a(-10.04,36.1,.68,.78),a(-10.04,40.13,.68,.64),a(-12,34.68,4.2,.16),e(-12,3.43,37.45,4.2,.16,5.55,15526627),e(-12,3.32,37.45,.26,.06,1.6,16776161),a(-10,38.15,.32,3.32,.86),e(-10,2.99,38.15,.32,1,3.32,10262928),e(-9.91,.9,38.15,.78,.09,3.43,15526627),t(-9.91,38.15,.78,3.43);for(let c of[.96,2.04,2.5])e(-9.93,c,38.15,.09,.055,3.34,15526627);for(let c=0;c<=4;c++)e(-9.93,1.73,36.49+.83*c,.085,1.54,.052,15526627);l(-9.94,2.27,38.15,.03,.42,3.32);for(let c of[36.905,39.395])l(-9.94,1.5,c,.03,1.04,.79);for(let[c,f]of[[.48,.96],[2.94,1.12]])e(-12,c,42.34,4.18,f,.21,10262928);for(let c of[-13.76,-10.24])e(c,1.67,42.34,.66,1.42,.21,10262928);for(let c of[-13.43,-12,-10.57])e(c,1.67,42.34,.055,1.42,.13,15526627);l(-12,1.67,42.34,2.86,1.42,.04),e(-12,.95,42.34,2.94,.08,.36,15526627),e(-12,2.02,42.44,2.92,.055,.09,15526627);for(let c of[40.65,41.28,41.91])e(-9.45,1.58,c,.025,.023,.59,8749436);e(-13.72,1.1,37.43,.68,2.2,4.8,8475965);for(let c=0;c<7;c++)e(-13.36,1.06,35.4+c*.67,.04,2.06,.64,11834481),e(-13.32,1,35.6+c*.67,.05,.14,.03,15526627);e(-12,.4,39.2,2.1,.8,.7,8475965),e(-11.4,1.18,39.2,.12,.57,.8,3356472),e(-10.7,.79,38.1,1,.08,3.1,8475965),e(-9.73,1.09,37.17,.29,.27,.42,5614906);for(let c of[37.04,37.28])e(-9.73,1.27,c,.19,.15,.025,5614906);e(-9.49,.5,36.61,.25,.97,.21,12162411);for(let c of[36.69,37.12])e(-9.66,1.78,c,.02,.32,.27,15526627);e(-9.79,2.66,38.15,.09,.43,3.32,10333596);for(let c of[36.5,37.33,38.16,38.99,39.8])e(-9.72,2.66,c,.05,.47,.052,15526627);for(let c of[2.42,2.9])e(-9.72,c,38.15,.05,.05,3.32,15526627);l(-10.49,1.29,35.23,.035,2.58,1.08),e(-11.73,1.42,35.85,2.46,2.84,.08,15000283),e(-11.65,2.88,35.24,1.96,.05,.15,16776933),e(-12.9,1.17,35.24,.12,2.34,1.03,7439488);for(let c of[.85,1.72])e(-12.83,c,35.24,.04,.06,1,15526627);for(let c of[34.71,35.75])e(-10.4,1.3,c,.13,2.6,.08,15526627);e(-10.4,2.16,35.23,.13,.07,1.08,15526627),e(-10.47,3,35.23,.26,.83,1.08,10262928),e(-9.61,1.72,36.38,.085,3.44,.085,10823721),e(-9.91,.51,35.45,.42,1.02,.49,8475965),e(-9.91,1.05,35.45,.55,.065,.57,8475965),t(-9.91,35.45,.55,.57),e(-9.48,.96,35.99,.08,.89,.56,15526627),t(-9.48,35.99,.4,.62);for(let c of[35.7,36.28])e(-9.48,.74,c,.035,1.4,.035,3355443),e(-9.48,.065,c,.4,.07,.04,3355443)}function Vp(e,t,n){let r=new ue(.235,.235,.105,20),a=new ue(.12,.12,.12,16);function o(l,c){for(let f of[r,a]){let h=new Rt(f,new Gt({color:f===r?2697772:10000792}));h.rotation.z=Math.PI/2,h.position.set(l,.31,c),h.castShadow=!0,n.add(h)}}for(let[l,c,f]of[[-11.74,45.44,4345173],[-12.7,45.49,5400455],[-13.7,45.41,15460315],[-15,45.55,13617872]]){t(l,c,.68,1.71);for(let h of[-1,1])o(l,c+h*.58),e(l+h*.26,1.19,c-.56,.02,.29,.025,10000792),e(l+h*.26,1.33,c-.56,.16,.106,.06,2697772);e(l,.42,c,.47,.15,1.26,2697772),e(l,.65,c+.32,.56,.35,.92,f),e(l,.85,c+.29,.55,.11,.87,2697772),e(l,.74,c-.54,.46,.6,.19,f),e(l,1.04,c-.55,.73,.075,.09,2697772),e(l,.69,c+.8,.36,.105,.04,12072489),e(l,.54,c+.82,.29,.15,.025,14539989)}for(let l=0;l<=5;l++)e(-15.58+l*.98,.085,45.67,.027,.01,2.04,15657699);for(let l of[52.41,53.25]){for(let c of[.59,.96])e(-14.46,c,l,8.6,.043,.043,10000792);for(let c=0;c<=5;c++)e(-18.74+1.71*c,.52,l,.046,.91,.046,10000792);t(-14.46,l,8.6,.05)}}var Hp=be(()=>{An()});var Tu,Wp=be(()=>{Tu={metersPerPixel:.368,originPixel:[430,218],imageSize:[850,700]}});var Eu,Xp=be(()=>{Eu=[{name:"\u6559\u8CC7\u4E2D\u5FC3",boundsPx:[387,62,549,90],floors:4},{name:"\u5FE0\u5B5D\u6A13\xB7\u897F\u68DF",boundsPx:[235,304,402,338],floors:5},{name:"\u5FE0\u5B5D\u6A13\xB7\u6771\u68DF",boundsPx:[463,305,544,344],floors:5},{name:"\u96C1\u7FD4\u6A13",boundsPx:[234,151,296,303],floors:5},{name:"\u56DB\u7DAD\u6A13",boundsPx:[242,65,365,150],floors:3},{name:"\u4FE1\u7FA9\u6A13",boundsPx:[365,94,560,140],floors:4},{name:"\u6559\u8CC7\u9928",boundsPx:[560,80,622,150],floors:4},{name:"\u4EC1\u611B\u6A13",boundsPx:[562,151,601,294],floors:4},{name:"\u5370\u67D3\u5927\u6A13",boundsPx:[601,154,645,199],floors:4},{name:"\u79D1\u5BE6\u6A13",boundsPx:[547,301,644,351],floors:4}]});function Yp(e,t,n,i,s,r){let{start:a,screenBack:o,wall:l}=hn,c=o-a,f=(a+o)/2,h=(d,u,m,x,g,_)=>e((d+u)/2,g+_/2,(m+x)/2,u-d,_,x-m,r);h(a,s,t,n,0,7.4),h(a,s,t,n,11.1,i-11.1),h(o,s,t,n,7.4,3.7),h(a,o,t,l,7.4,3.7),e(f,9.36,l+.06,c,1.55,.14,5792354),e(f,9.84,l+.15,c,.057,.08,14209730);for(let d=0;d<=22;d++)e(a+d*c/22,9.36,l+.16,.064,1.58,.09,14209730)}function Zp(e,t,n,i){return e===2&&t>14.3&&t<hn.screenBack-.32&&n>hn.wall+.43&&n<pf(e,i)-.38?n<pf(e,i)-.9||!qp.some(s=>Math.abs(t-s)<.72):Au(e)&&t>13.34+.32&&t<15.25&&n>=i-.39&&n<pf(e,i)-.38}function jp(e,t,n,i,s){if(t===1){e((n+s)/2,1.66,i+.06,s-n,3.32,.21,11380378),e(s-.28,1.21,37.93,.09,2.42,.92,4669237);for(let u of[37.46,38.4])e(s-.33,1.23,u,.085,2.46,.07,13945782);e(s-.36,2.45,37.93,.07,.088,1.02,13945782),e(s-.52,.31,38.63,.35,.62,.38,12960956);for(let u=0;u<5;u++)e(s-.52,.78+u*.065,38.63+.13*Math.sin(u),.16,.19,.21,5732169);return}let l=13.34-n;e(n+l/2,.27,i,l,.54,.18,11380378);for(let u of[.59,.78,.97,1.16])e(n+l/2,u,i,l,.042,.055,9470637);for(let u=0;u<=2;u++)e(n+l*u/2,.85,i,.052,.66,.052,9470637);let c=pf(t,i),f=t===2?14012882:9470637,h=c-i,d=(i+c)/2;e((13.34+16.8)/2,-.12,d,16.8-13.34,.24,h,5790561),e(13.34,.27,d,.16,.54,h,11380378),e(15.03,.27,c,3.4,.54,.18,11380378);for(let u=0;u<=7;u++)e(13.34,.87,i+h*u/7,.047,.67,.05,f);for(let u=0;u<=4;u++)e(13.34+.84*u,.87,c,.05,.67,.05,f);for(let u of t===2?[.68,.93,1.17]:[.59,.82,1.17])e(13.34,u,d,.05,.045,h,f),e(15.03,u,c,3.4,.045,.05,f);if(t===2){for(let x of[.12,1.02,1.14])e(13.34,.86,c-x,.056,.66,.05,f);e(13.34+.12,.86,c,.05,.66,.054,f);let u=hn.screenBack-hn.start,m=hn.start+u/2;e(m,.008,(hn.wall+c)/2,u,.016,c-hn.wall,5790561),e(m,.12,c,u+.15,.24,.18,11380378);for(let x of[.4,.69,.98,1.17])e(m,x,c,u+.15,.042,.05,f);for(let x=0;x<=22;x++)e(hn.start+x*u/22,.69,c,.05,.99,.05,f);for(let x of qp){let g=c-.44;for(let _ of[-.38,.38])e(x+_,.09,g,.1,.15,.61,5855571);e(x,.61,g,1.1,.89,.51,15526105),e(x-.1,.6,g+.265,.74,.69,.04,5725537);for(let _=0;_<12;_++)e(x-.1,.29+_*.056,g+.29,.75,.024,.028,12764350);e(x+.42,.89,g+.26,.13,.07,.02,5141140);for(let _ of[-.56,.56]){e(x+_,.61,g,.022,.55,.39,7830392);for(let v=0;v<9;v++)e(x+_,.37+v*.06,g,.028,.022,.39,14013387)}e(x+.45,.31,g-.275,.08,.3,.06,14605257)}e(15.03,-.045,c,3.44,.09,.27,12959145)}e(s,1.65,40.49,.25,3.3,1.52,11380378),e(s-.23,1.03,39.41,.25,1.71,.92,14801604),e(s-.37,1.06,39.41,.025,.02,.87,6905684);for(let u of[39.12,39.7])e(s-.39,1.67,u,.06,.145,.15,10564915);if(t===3){e(12.36,-.33,i+1.28,1.91,.14,2.56,7433834);for(let u=0;u<5;u++)e(12.36,-.25,i+.16+u*.54,1.89,.023,.03,12894911);e(12.36,-.19,i+2.54,1.91,.3,.15,11380378),e(13.81,.41,40.68,.56,.05,1.84,6117977);for(let u of[39.87,41.48])e(13.81,.2,u,.05,.4,.07,6117977);for(let u of[40.22,41.12])e(13.81,.58,u,.47,.31,.78,10047802),e(13.81,.75,u,.4,.035,.7,5456440)}else e(13.78,.42,39.58,.43,.84,.66,12040630),e(13.78,.86,39.58,.44,.055,.69,7830397)}var hn,qp,pf,Au,Ya=be(()=>{hn={start:16.8,end:26.5,screenBack:39.352,wall:42.36},qp=[20.15,24.8,32.35,34.52];pf=(e,t)=>e===2?t+5.1:44.25,Au=e=>e===2||e===3});function Jp(e,t){function n(i,s,r){let{boundsPx:[a,o,l,c]}=e.find(m=>m.name==="\u5FE0\u5B5D\u6A13\xB7"+i),f=m=>(m-t.originPixel[1])*t.metersPerPixel,h=f(o),d=f(c),u=(l-a)*t.metersPerPixel;return{north:h,south:d,bay:u/Math.round(u/4.9),right:(l-t.originPixel[0])*t.metersPerPixel,walk:s,setback:r,aisle:h+s/2,body:d-h-s-r}}return{west:n("\u897F\u68DF",2.95,0),east:n("\u6771\u68DF",3.15,1.28)}}function $p(e,t,n,i,s=!0){e(t,3.04,i/2,n,.1,i-.02,14999768),s&&e(t-n/2+.16,2.89,i/2,.38,.43,i,11315102),e(t,2.94,i-.14,n,.58,.38,10722448);for(let a of[.48,1.02])e(t,2.58,a,n,.115,.042,6711146);for(let a=0;a<18;a++)e(t+n*((a+.5)/18-.5),2.53,.75,.034,.038,.58,6711146);for(let a of[.59,.72,.86])e(t,2.6,a,n,.057,.064,4473927);e(t,2.62,i-.6,n,.091,.091,9516848);for(let a of[-.27,.27]){for(let o of[.49,1.01,i-.6])e(t+n*a,2.79,o,.024,.47,.024,6711146);e(t+n*a,2.56,i-.6,.056,.026,.18,6711146)}e(t,2.96,1.5,1.24,.08,.19,6711146);for(let a of[1.45,1.55])e(t,2.91,a,1.19,.045,.052,16775912)}function Kp(e,t,n,i,s){let r=-t/2,a=r+hn.end-hn.start,o=r+hn.screenBack-hn.start,l=14209730,c=9606830,f=5727336;if(n===2){let u=t/2-o,m=o+u/2;e(0,-.16,s/2,t,.32,s,l),e(m,1.84,.04,u,3.4,.08,3750713);for(let x of[o,t/2-.11])e(x,1.85,s/2,.22,3.7,s,l);for(let x of[.28,3.42])e(m,x,s-.16,u,.56,.32,l);for(let x=0;x<=12;x++)e(o+.1+x*(u-.2)/12,1.85,s-.16,.079,2.62,.22,l);for(let x=0;x<=13;x++)e(m,.55+x*.2,s-.16,u,.077,.22,l);for(let x=0;x<=20;x++){let g=a+x*(o-a)/20;e(g,1.85,s+.13,.21,3.7,.8,l),e(g,1.85,s-.49,.19,3.7,.46,11775133)}return}let h=r,d=t;e(h+d/2,1.96,.06,d,1.55,.14,5792354),e(h+d/2,2.44,.15,d,.057,.08,l);for(let u=h;u<t/2;u+=1.04)e(u,1.96,.16,.064,1.58,.09,l);if(!(s<.45)){for(let u of[r+.24,a,o,t/2-.24])e(u,1.85,s/2,.44,3.7,s,l);if(n!==0){if(e(0,-.16,s/2,t,.32,s,l),e(0,.1,s-.09,t,.21,.18,l),n===i-1){e(r+4.85,.23,s-.11,9.7,.46,.22,l);for(let u of[.64,.83,1.04])e(r+4.85,u,s-.11,9.7,.045,.055,c);for(let u=0;u<9;u++)e(r+.2+u*1.16,.73,s-.11,.05,.63,.055,f);e((a+t/2)/2,.53,s-.11,t/2-a,.99,.22,l)}else{for(let u of[.4,.7,1.04])e(h+d/2,u,s-.11,d,.055,.055,c);for(let u=0;u<=24;u++)r+.25+u*(t-.5)/24>=h&&e(r+.25+u*(t-.5)/24,.58,s-.11,.06,1.05,.06,c);for(let u=0;u<21;u++){let m=a+u*(o-a)/20;e(m,1.85,s+.13,.21,3.7,.8,l)}}for(let u of[r+3.35,r+8,o+1.28]){for(let m of[-.34,.34])e(u+m,.085,.66,.11,.17,.56,f);e(u,.55,.66,1.04,.76,.49,16052703),e(u-.09,.55,.915,.68,.61,.035,f);for(let m=0;m<10;m++)e(u-.09,.28+m*.06,.94,.68,.022,.025,13291725);e(u+.39,.72,.92,.12,.055,.025,5339285)}}}}var Qp=be(()=>{Ya()});function t1(e,t){e(71.5,1,58,19,2,.5,13024426),t(71.5,58,19,.5),e(71.5,2.04,58,19.1,.1,.64,7695970),e(71.5,2.11,58,19.14,.07,.67,13024426);let s=19/7;for(let r=0;r<7;r++){let a=62+(r+.5)*s;e(a,.94,58.26,s-.28,1.41,.04,7695970),e(a,.94,58.29,s-.37,1.32,.04,13024426),e(a,.91,58.32,s-.64,1.03,.04,10985363),e(a,.91,58.35,s-.72,.96,.04,13289926);for(let o of[-1,1])e(a+o*(s/2-.2),1.58,58.34,.26,.26,.12,13024426),e(a+o*(s/2-.37),1.36,58.38,.11,.11,.04,7695970)}for(let r=0;r<58;r++)for(let a=0;a<9;a++){let o=52.25+r*.5,l=58.6+a*.4;e(o,.012,l,.489,.022,.391,(r+a)%2?11893094:12103067)}e(66.5,.032,61.96,29,.085,.12,13024426),e(140,-.02,72,82,.04,20,5592404),e(90,-.026,131,18,.05,100,6579300);for(let r=0;r<10;r++)e(82+r*1.75,.014,60.45,.85,.024,2.8,15065558)}var e1=be(()=>{});function n1(e,t,n,i,s,r,a,o){let d=n-18,u=s-d,m=(d+s)/2,x=u/6,g=r+1.18;e(m,7.52,r-.08,u,.24,.22,11774617),e(m,10.62,r-.08,u,.98,.22,11774617);for(let p=0;p<=6;p++){let w=d+.18+p*(u-.36)/6;if(e(w,8.91,r+.59,.36,2.57,1.39,11774617),p===6)break;let b=w+(u-.36)/12;e(b,8.91,r,x-.27,2.59,.08,4605001),e(b,8.91,r+.075,.062,2.56,.08,14737368);for(let M of[8.47,9.31])e(b,M,r+.07,x-.28,.07,.09,14737368)}for(let p of[7.65,8.48,9.31,10.1])e(m,p,r+.76,u,.15,1.52,14209730),e(m,p,r+1.52,u,.1,.07,11905432);e(m,10.87,g-.24,u,1.38,.48,14209730);for(let p of[10.2,11.52])e(m,p,g,u,.105,.18,11774617);t("\u5BB6\u9F4A\u9AD8\u4E2D",m-n+2.28,10.86,g+.055,7.36,1.18,"#342064"),e(m,11.2,(a+g)/2,u,.23,g-a,14209730);let _=i-.05,v=-5.56;e((_+v)/2,12.97,(a+r)/2,v-_,3.74,r-a,11774617),e((_+v)/2,14.62,r,v-_+.16,.34,.54,14209730),e((_+v)/2,14.99,r-.13,v-_,.55,.27,11774617);for(let p of[_+.85,v-.85]){e(p,12.68,r+.03,1.11,1.96,.09,5525072);for(let w=-4;w<=4;w++)e(p+w*.133,12.68,r+.13,.032,1.97,.045,14737368);for(let w of[11.71,12.84,13.13,13.65])e(p,w,r+.13,1.12,.036,.044,14737368);for(let w of[-1,1])for(let b=0;b<=16;b++){let M=Math.PI*b/16;e(p+w*.26+.21*Math.cos(M),13.25+.31*Math.sin(M),r+.15,.05,.072,.041,14737368)}}e((v+s)/2,12.95,a-.15,s-v,3.7,.3,11774617);for(let p of[v,s-.17])e(p,12.95,(a+o)/2,.33,3.7,a-o,11774617);for(let p of[v+1.12,s-1.18]){e(p,12.65,a+.035,1.65,1.65,.09,4548212);for(let w of[-.82,0,.82])e(p+w,12.65,a+.1,.055,1.7,.067,14737368);for(let w of[11.82,13.48])e(p,w,a+.1,1.68,.053,.068,14737368)}for(let[p,w]of[[d+.94,_],[v,s]]){let b=Math.round((w-p)/.47);for(let M=0;M<b;M++)e(p+(M+.5)*(w-p)/b,14.46,a+.83,.145,.23,1.76,14209730);e((p+w)/2,14.71,a+.72,w-p,.18,1.64,14209730)}let T=(v+s)/2;e(T,12.58,a+.33,1.03,.11,.85,11774617),e(T,13,a+.37,.91,.74,.63,14737368);for(let p=0;p<8;p++)e(T-.07,12.75+p*.071,a+.7,.61,.032,.038,7567476)}var Cu=be(()=>{});function i1(e,t,n,i,s,r){let a=(i-n)/10,o=[],l=[],c=[];function f(x,g,_,v){for(let[T,p,w]of[x,g,_])o.push(T,p,w),l.push((T-n)*14,p*14),c.push(...new jt(v).toArray())}for(let x of[-1,1]){let g=x>0?r:s;for(let _=0;_<=10;_++){let v=n+_*a;t(v,9.12,g,.09,11.45,.21,4470612);for(let T of[-.058,.058])t(v+T,9.12,g+x*.105,.029,11.45,.047,12699600);if(_!==10){for(let T=1;T<10;T++)t(v+T*a/10,9.1,g,.011,11.21,.012,11184305);for(let T=0;T<3;T++){let p=3.64+3.7*T;for(let E of[0,1.85,3.62])t(v+a/2,p+E,g+x*.1,a,.046,.165,10198953);let w=[v+.08,p,g+x*.14],b=[v+a-.08,p,g+x*.14],M=[b[0],p+3.62,b[2]],S=[w[0],p+3.62,w[2]],R=[(w[0]+b[0])/2,p+1.85,g+x*.4];if(t(v,p+.05,g+x*.22,.085,.13,.47,4866904),x>0){if(_<2)f(w,S,_===0?M:b,12502474),T===1&&f(b,M,_===0?w:S,9608355);else{for(let k=1;k<20;k++)t(v+k*a/20,p+1.81,g+x*.14,.014,3.62,.022,10199203);let E=(k,N)=>[k[0],Math.min(p+3.62,Math.max(p,N)),k[2]],C=4.15+.36*(_-2),A=11.54+.61*(_-2);if(p<A+.61&&p+3.62>C){let k=E(w,C),N=E(b,C+.36),W=E(M,A+.61),z=E(S,A),D=[R[0],(k[1]+N[1]+W[1]+z[1])/4,g+.18];f(k,N,D,10922683),f(z,D,W,11908803),f(k,D,z,9606310),f(N,W,D,10987702)}}continue}_<4||T===0||((_+T)%4===0?(f(w,S,R,13554394),f(R,b,M,11975879)):(_+T)%4!==1&&(f(w,b,R,13027788),f(S,R,M,14737112),f(w,R,S,11712447),f(b,M,R,10594224)))}}}for(let _=0;_<=100;_++)t((n+i)/2,3.5+_*.112,g,i-n,.01,.012,11184305)}let h=new rn;h.setAttribute("position",new ee(o,3)),h.setAttribute("uv",new ee(l,2)),h.setAttribute("color",new ee(c,3)),h.computeVertexNormals();let d=document.createElement("canvas");d.width=d.height=32;let u=d.getContext("2d");u.fillStyle="white",u.fillRect(0,0,32,32),u.beginPath(),u.arc(16,16,11,0,Math.PI*2),u.fillStyle="black",u.fill();let m=new Je(d);m.wrapS=m.wrapT=Gs,e.add(new Rt(h,new Gt({vertexColors:!0,side:Hn,alphaMap:m,alphaTest:.56,roughness:.52})))}function s1(e,t,n){for(let r of[!1,!0]){let a=(m,x,g,_,v,T,p)=>r?e(t+3.78+g,x,n-4.75+m,T,v,_,p):e(t+m,x,n-4.75-g,_,v,T,p),o=r?1.84:0,l=r?3.62:7.64,c=r?13:29,f=(l-1.04)/c,h=3.04/13,d=.078,u=.134;for(let m of[-1,1])a(o+m*(l-.52)/2,9.25,.02,.52,18.5,.45,13223872);for(let m=0;m<5;m++){let x=m*3.7;a(o,x+.11,.025,l,.66,.46,13223872);for(let g=0;g<=13;g++)a(o,x+.44+g*h,-.05,l-.98,d,u,12104874),a(o,x+.44+g*h,.022,l-.98,d,.012,12959927);for(let g=0;g<=c;g++)a(o+(g-c/2)*f,x+1.96,-.05,d,3.04,u,12104874),a(o+(g-c/2)*f,x+1.96,.022,d,3.04,.012,12959927)}a(o,18.36,.02,l,.48,.46,13223872)}e(t+4.05,9.22,n-1.09,.09,18.44,.09,8750721);for(let r=0;r<10;r++)e(t+4,1+r*1.85,n-1.09,.2,.047,.14,6842470);e(t,19.96,n-2.22,7.72,3,5.21,13223872);for(let r=-1;r<=1;r++)e(t+r*2.25,19.89,n-4.86,.5,1.35,.13,5464944);e(t,21.51,n-2.22,7.93,.16,5.4,12959927)}function r1(e,t,n,i){function o(l,c,f,h,d,u){e(l,c,u,f,h,.08,4675672);for(let m=0;m<=d;m++)e(l-f/2+m*f/d,c,u+.06,.058,h,.085,13290179);for(let m of[-h/2,h/2])e(l,c+m,u+.06,f,.066,.09,13290179)}for(let l=0;l<3;l++){let c=n-3-6*l,f=c-2.69;e(f,3.68,i+1.69,.78,7.36,1.05,11907496),t(f,i+1.69,.78,1.05);for(let h=1;h<12;h++)e(f,.61*h,i+2.22,.78,.014,.01,7960435);if(e(f,6.97,i+1.06,.78,.68,2.19,11907496),e(c,7.2,i+1,6,.24,2.26,15131094),e(c,6.99,i+1.92,6,.61,.58,11907496),e(c,3.46,i+.99,6,.48,2.14,11907496),l===0?(o(c-1.85,1.97,1.44,2.28,2,i+.09),e(c-1.85,2.44,i+.16,1.44,.08,.11,13290179),e(c-1.85,.83,i+.19,1.5,.12,.42,11907496)):(o(c,1.97,5.16,2.28,6,i+.09),e(c,2.44,i+.16,5.22,.08,.11,13290179),e(c,.83,i+.19,5.35,.12,.42,11907496)),l===0){o(c,6.21,5.1,1.05,6,i+.1),e(c,4.69,i+.13,5.21,1.91,.25,11907496),e(c+.6,4.42,i+.56,1.12,.12,.82,5327205),e(c+.6,4.86,i+.54,.96,.75,.63,13290179);for(let h=0;h<8;h++)e(c+.55,4.61+h*.07,i+.87,.66,.029,.035,7501685)}else{o(c,5.21,5.3,2.91,5,i+.09),e(c,3.85,i+1.92,6,.39,.27,11907496);for(let h=0;h<=5;h++)e(c-2.6+1.04*h,4.4,i+1.92,.047,.88,.055,5327205);for(let h=0;h<4;h++)e(c,4.13+h*.22,i+1.92,5.4,.041,.062,5327205);e(c+.76,6.06,i+.54,1.05,.8,.71,13290179);for(let h=0;h<9;h++)e(c+.76,5.8+.064*h,i+.91,.78,.023,.034,6908257)}if(l!==0)for(let h=2;h<5;h++){let d=h*3.7;o(c,d+2,5.27,1.63,6,i+.1),e(c,d+3.42,i+.51,6,.47,1.14,11907496),e(f,d+1.85,i+.35,.63,3.7,.84,11907496),e(c,d+.58,i+.33,5.37,1.16,.69,11907496)}}for(let l of[11.1,14.8])o(n-3,l+2,5.31,1.69,5,i+.09),e(n-3,l+2.41,i+.16,5.31,.06,.09,13290179),e(n-3,l+3.43,i+.39,6,.44,.87,11907496);e(n-.28,3.68,i+1.62,1.26,7.36,1.21,11907496);for(let l=1;l<12;l++)e(n-.28,l*.6,i+2.23,1.26,.012,.015,7565161);e(n-.28,3.39,44.35,1.26,.48,3.22,11907496),t(n-.28,i+1.62,1.26,1.21),e(-8.43,7.21,44.87,4.53,.27,2.99,14538961),e(-8.43,6.97,46.04,4.53,.61,.58,11907496);for(let l of[-10.57,-6.66])e(l,6.97,45,.59,.61,2.64,11907496);e(-8.43,5.25,43.72,3.12,2.96,.19,9799297),o(-8.43,6.92,3.12,.36,4,43.72);for(let l=0;l<16;l++)for(let c=0;c<14;c++){let f=(l*7+c*3)%23<3;e(-9.88+l*.194,3.96+c*.2,43.82,.189,.195,.015,f?11511968:9865606)}for(let l=0;l<4;l++)e(-9.98,4.36+l*.61,44.14,.045,.045,.79,7038821);e(-8.43,3.45,43.92,3.4,.56,.61,11907496)}var o1=be(()=>{An()});function a1(e,t){e(12.7,9.59,41.94,1.13,19.18,1.28,12038048),t(12.7,41.94,1.13,1.28),e(12.7-.58,9.59,41.94+.46,.044,19.18,.105,9144190);for(let l=1;l<=30;l++)e(12.7-.57,l*.62,41.94,.015,.012,1.27,9867141);e(16.93,9.24,45.13,.44,18.48,2.07,12038048),t(16.93,45.13,.44,2.07);for(let l of[2,3,4,5]){let c=3.7*l;e(16.71,c-.37,45.17,.44,.74,2.09,12038048),e(17.19,c-.38,46.18,1.35,.76,.35,12038048),e(14.98,c-.25,42.09,3.58,.14,4.29,13419958),e(14.98,c-.12,44.27,3.77,.25,.34,12038048),e(13.39,c-.13,42.32,.59,.26,4.19,12038048),e(12.83,c-.38,42.15,1.34,.76,.8,12038048)}for(let l=1;l<=5;l++){let c=l*3.7;if(e(14.1,c-.37,39.55,5.4,.64,.96,12038048),e(12.7,c-.4,40.7,.72,.72,3.08,12038048),e(12.23,c-.4,40.07,2.14,.72,.39,12038048),e(16.38,c-.25,35.62,.86,.49,7.64,12038048),l===1){e(14.77,c-.27,41.1,3.81,.54,2.94,12038048),e(14.77,c-.37,42.4,3.81,.74,.36,12038048),e(14.77,c+.21,42.47,3.8,.42,.18,12038048);for(let f of[.54,.79,1.04])e(14.77,c+f,42.47,3.8,.045,.055,13948110);for(let f=0;f<=5;f++)e(12.92+f*.73,c+.73,42.47,.055,.65,.055,13948110);continue}if(Au(l)||e(14.96,c-.12,41.96,3.71,.24,4.86,13419958),e(13.39,c-.39,42.3,.58,.7,4.18,12038048),e(14.98,c-.39,44.18,3.76,.7,.51,12038048),e(15.07,c-.39,41.1,3.41,.69,.32,12038048),l!==5&&l===4){e(16.04,c+1.69,41.01,1.48,3.38,.22,12038048),e(13.39,c+.49,42.3,.24,.98,4.18,12038048),e(14.98,c+.49,44.26,3.76,.98,.24,12038048);continue}}e(13.36,18.54,42.51,.36,.26,3.7,12038048),e(14.98,18.54,44.22,3.45,.26,.28,12038048),e(16.56,3.6,41.53,.42,7.2,3.95,12038048),e(16.56,1.72,44.02,.42,3.44,1.22,12038048),e(16.56,5.45,44.56,.42,3.9,.18,12038048),e(16.56,3.75,44,.42,.62,1.15,12038048),e(16.68,5.61,43.97,.18,3.08,1.09,2565926);for(let l=0;l<=4;l++)e(16.56,5.61,43.47+l*.25,.1,3.12,.114,12038048);for(let l=0;l<=12;l++)e(16.56,4.06+l*.26,43.97,.1,.117,1.1,12038048);e(16.33,1.59,43.91,.09,3.07,1.05,5263183),e(16.24,1.31,43.91,.12,2.48,1,12959409);for(let l=0;l<12;l++)e(16.16,1.32+l*.098,43.91,.062,.043,.95,8749686);for(let l of[43.47,44.36])e(16.15,.73,l,.055,1.03,.04,6776416);e(16.09,2.88,43.35,.28,.26,.36,13419958),e(15.94,2.88,43.35,.04,.16,.21,6776416),e(16.15,1.41,41.98,.15,.88,1.64,8414793),e(16.04,1.41,41.98,.085,.76,1.53,14865327),e(15.9,.15,43.14,.96,.3,2.72,6776416),t(15.9,43.14,.96,2.72),e(16.19,2.91,43.26,.086,1.27,.055,6776416),e(16.19,3.48,42.86,.086,.06,.84,6776416);for(let l of[35.8,37.37,38.94]){e(15.31,.74,l,.73,.064,1.46,13419958);for(let c of[-.27,.27])for(let f of[-.58,.58])e(15.31+c,.37,l+f,.041,.74,.04,6776416);t(15.31,l,.73,1.46)}for(let l=2;l<5;l++){let c=3.7*l;if(l===2){e(16.68,c+1.76,(39.765+hn.wall)/2,.24,3.52,hn.wall-39.765,12038048),e(16.53,c+2.17,41.32,.08,1.07,1.78,5792354);for(let h=0;h<4;h++)e(16.46,c+2.17,40.43+h*.59,.054,1.11,.052,13419958);continue}if(e(16.68,c+1.76,42.04,.24,3.52,4.55,12038048),l!==4){e(16.53,c+2.17,41.87,.08,1.07,2.03,5792354);for(let f=0;f<4;f++)e(16.46,c+2.17,40.86+f*.67,.054,1.11,.052,13419958)}}}var l1=be(()=>{Ya()});function Ru(e,t){return e===-2&&t>0?1.91:e===-1&&t<0?.94:e===0&&t>0?.36:0}function Ps(e,t,n){let{lower:i,upper:s,mid:r,total:a,rise:o}=f1.get(e),l=t>0?i:s,c=Ru(e,t),f=Math.max(0,Math.ceil(l*(n-c)/(Xn-c))),h=n<Xn?t>0?f:a-f:i+Math.max(0,Math.min(r,Math.ceil(r*(Mn-t)/(2*Mn))));return Cn(e)+h*o}function gf(e,t,n,i){if(i<0)return t===null?null:{deck:t+(n<0?1:0),active:null};if(i>$e-.45||Math.abs(n)>Ye+.62||i<Xn+.38&&Math.abs(n)<Ye-.61)return!1;if(t===null){let s=e-(n<0?1:0);return i>.26||!Pu.includes(s)?!1:{deck:e,active:s}}return{deck:e,active:t}}function m_(e,t){let n=new Gt({color:12370885,metalness:.32,roughness:.31});function i(s,r=.032){let a=new co(s.map(([o,l,c])=>new O(Re+o,l,Yt-c)));t.add(new Rt(new gr(a,s.length*6,r,8,!1),n))}for(let s of Pu){let r=s===-2?si:10262928,a=s===-2?7498083:7894638,{lower:o,upper:l,mid:c,rise:f}=f1.get(s),h=2*Mn/c,d=(Xn+$e)/2;e(-Ye,Cn(s+1)+.017,-.17,2.02,.02,.34,13881024);for(let u of[1,-1]){let m=u>0?o:l,x=u*Ye,g=Ru(s,u),_=(Xn-g)/m;if(s===-2&&u>0&&e(x,Cn(s)-.12,g/2,2.02,.24,g,r),g&&s!==-2&&(e(x,-.096,g/2,2.02,.2,g,r),u<0)){e(x,.006,.66,1.38,.012,.31,12622932);for(let T=-10;T<=10;T++)for(let p=-2;p<=2;p++)e(x+T*.063,.016,.66+p*.058,.027,.009,.027,14202982)}for(let T=0;T<m;T++){let p=g+(T+.5)*_,w=Ps(s,x,p);e(x,w-.115,p,2.02,.23,_,r),e(x,w-.004,p-u*(_/2-.035),2,.012,.034,a)}let v=3.73-Mn;e(u*(Mn+v/2),Ps(s,x,d)-.115,d,v,.23,$e-Xn,r)}for(let u=0;u<c;u++){let m=Mn-(u+.5)*h,x=Ps(s,m,d);e(m,x-.115,d,h,.23,$e-Xn,r),e(m+h/2-.035,x-.004,d,.034,.012,$e-Xn-.02,a)}for(let u of[!0,!1]){let m=u?3.59:1.84,x=u?$e-.23:Xn+.13,g=Cn(s)+.92,_=Cn(s+1)+.92,v=g+o*f,T=_-l*f;for(let p of[1,-1]){let w=p>0?g:_,b=p>0?v:T,M=p>0?o:l,S=Ru(s,p),R=(Xn-S)/M,E=w+p*f*.25,C=S>.6?[[p*m,E,.36],[p*m,E,.65]]:[],A=u&&s<0,k=s===-2&&(p>0?u:!u),N=k?[[p*m,E-.13,1.22],[p*m,E,1.16]]:[[p*m,E-.14,.31],[p*m,E-.2,.19],[p*m,E-.13,.105],[p*m,E,.14],...C],W=k&&p<0?[[p*m,w-3.5*f,1.28]]:[[p*m,E,Math.max(.18,S)],[p*m,w+p*f,S+R]];if(k&&p<0)for(let z of N)z[1]-=3*f;if(i([...N,...W,[p*m,b-p*f*.5,Xn-.18],[p*m,b,Xn],...A?[[p*m,b,Xn+.32],[p*m,b,x-.12],[p*(m-.12),b,x],[p*(m-.38),b,x],[p*(Mn+.26),b,x],[p*Mn,b,x]]:[[p*m,b-.14,Xn+.06]]]),A){for(let z of[Xn+.4,x-.25])i([[p*3.73,b-.11,z],[p*m,b-.11,z],[p*m,b,z]],.018);for(let z of s===-2&&p<0?[1.72]:[1.72,2.54,3.23])i([[p*z,b-.12,$e+.04],[p*z,b-.12,x],[p*z,b,x]],.018)}if(s===-2&&p>0)for(let z of[.42,1.38])k&&z<1.1||i([[p*(u?3.73:1.7),w-.11,z],[p*m,w-.11,z],[p*m,w,z]],.018);for(let z=0;z<M;z+=3){let D=S+(z+.5)*R,X=w+p*(z+.5)*f;if(!(k&&D<1.1))if(u&&s>=0&&D>1.22)i([[p*m,Ps(s,p*m,D),D],[p*m,X,D]],.021);else{let V=p*(u?3.73:1.7);i([[V,X-.1,D],[p*m,X-.1,D],[p*m,X,D]],.019),e(V,X-.1,D,.048,.086,.086,7435379)}}}u&&s<0?i([[Mn,v,x],[0,(v+T)/2,x],[-Mn,T,x]]):i([[Mn+.08,v-.14,x],[Mn+.08,v,x],[Mn,v,x],[0,(v+T)/2,x],[-Mn,T,x],[-Mn-.08,T,x],[-Mn-.08,T-.14,x]]);for(let p of[-Mn,0,Mn]){let w=(v+T)/2-p*(T-v)/(2*Mn);u&&s>=0?i([[p,Ps(s,p,x),x],[p,w,x]],.021):i([[p,w-.1,u?$e+.05:Xn-.04],[p,w-.1,x],[p,w,x]],.02)}}}}function g_(e){for(let t of[-2,-1,0,1,2,3,4]){let n=t<0?15131355:10262928,i=Cn(t),s=(Cn(t+1)??18.5)-i,r=(o,l,c,f,h,d,u)=>e(o,i+l,c,f,h,d,u);r(0,s/2,1.29,3.42,s,2.44,n);for(let o of[-1,1]){if(r(o*.293,1.12,.006,.58,2.24,.09,t<0?3316157:7852517),r(o*.294,1.47,-.043,t<0?.235:.18,t<0?.98:.82,.02,1653054),r(o*.636,1.15,-.005,.08,2.3,.14,7633275),t>=1&&o===1){r(3.78,.34,.68,.16,.68,1.36,n);for(let l=0;l<3;l++)r(3.78,.76+l*.2,.68,.045,.046,1.36,6641547);for(let l=0;l<3;l++)r(3.78,1,.12+l*.58,.05,.65,.05,6641547)}else if(o===1&&t===0)r(3.78,s/2,.61,.15,s,1.22,n);else if(t===0){r(-3.78,s/2,.63,.15,s,1.26,n);let l=$e-1.26,c=l/14,f=.089;r(-3.78,.019,1.26+l/2,.16,.038,l,n);for(let h=0;h<=14;h++){let d=1.26+h*c;r(-3.78,1.85,d,.15,3.7,f,n),r(-3.703,1.85,d,.008,3.7,.009,7433577)}for(let h=0;h<=15;h++){let d=.04+h*.241;r(-3.78,d,1.26+l/2,.15,f,l,n),r(-3.702,d,1.26+l/2,.009,.008,l,7433577)}}else if(t===4){for(let l=0;l<11;l++)r(o*3.78,.14+l*.34,2.39,.15,.11,4.78,n);for(let l=0;l<=14;l++)r(o*3.78,s/2,l*.34,.15,s,.11,n)}else if(t>0){r(o*3.78,s/2,1.49,.12,s,2.98,n);for(let l=0;l<11;l++)r(o*3.78,.14+l*.34,3.87,.15,.11,1.78,12434096);for(let l=0;l<6;l++)r(o*3.78,s/2,3+l*.34,.15,s,.11,12434096)}else r(o*3.78,s/2,2.39,.12,s,4.78,n);(t!==-2||o>0)&&r(o*2.72,s-.22,.09,2.06,.44,.18,n)}if(t===0){for(let o of[-1,1])for(let l of[-1,1]){r(o*Ye+l*.97,1.44,.02,.06,2.88,.105,10789019);for(let c=1;c<=4;c++)r(o*Ye+l*.986,c*.62,.63,.048,.012,1.22,7630697)}r(3.678,1.28,.46,.055,.17,.13,14735298),r(3.678,1.28,.62,.055,.09,.12,14207401),r(-1.13,1.11,-.085,.54,.53,.08,14149811),r(-1.13,1.11,-.14,.23,.16,.03,5869688)}r(0,2.28,-.005,1.36,.08,.16,7633275),r(.83,1.19,-.025,.14,.65,.12,11646651),r(0,.016,-.067,1.33,.032,.19,7830397);for(let o of[-1,1]){r(o*1.66,s/2,-.037,.11,s,.18,n),r(o*2.72,s-.54,.04,2.01,.2,.35,n);for(let l=0;l<4;l++)r(o*1.16,.68+l*.69,-.004,1,.008,.16,7828846)}for(let o of[1.06,1.17])r(.83,o,-.093,.076,.072,.012,5592914);r(.83,1.28,-.09,.07,.07,.03,15394778),r(t===0||t===4?1.31:-1.04,1.82,-.02,.47,.78,.08,4867447);for(let o=0;o<5;o++)r(t===0||t===4?1.31:-1.04,2.05-o*.1,-.067,.35,.016,.017,13025758);r(.73,1.65,-.01,.26,.34,.09,5329492);let a=["cdefg","bc","abged","abgcd","fgbc","afgcd"][t+1];if(t!==-2)for(let[o,l,c]of[["a",0,1],["g",0,0],["d",0,-1],["b",1,.5],["c",1,-.5],["f",-1,.5],["e",-1,-.5]])a.includes(o)&&r(.73+l*.068,1.65+c*.118,-.062,l?.02:.14,l?.12:.02,.012,15658700);if(t<0){for(let o of[-1,1])if(r(o*1.18,1.24,-.104,1,2.48,.045,15131355),!(t===-2&&o===-1)){for(let l of[-.91,.91])r(o*Ye+l,1.15,-.04,.09,2.3,.12,3356217);r(o*Ye,2.32,-.04,1.91,.09,.12,3356217),r(o*Ye,2.49,-.053,.49,.15,.13,14153934)}if(t===-1){r(1.25,1.78,-.14,.47,.265,.04,2703958);for(let[o,l,c,f]of[[1.09,1.78,.021,.19],[1.19,1.78,.02,.16],[1.14,1.865,.105,.02],[1.14,1.78,.105,.02],[1.14,1.695,.105,.02],[1.33,1.78,.023,.19],[1.307,1.857,.045,.018]])r(o,l,-.164,c,f,.012,14872050);r(-1.59,1.58,-.22,.12,.36,.14,10364710),r(-1.59,1.81,-.22,.08,.1,.09,3420725),r(-1.59,1.57,-.295,.102,.16,.018,15262669),r(-1.31,1.13,-.19,.029,.22,.028,5854542),r(-1.31,1.83,-.19,.035,.41,.035,8552052);for(let o=0;o<5;o++)r(-1.31,1.35+o*.038,-.267,.155,.013,.01,6510928);r(0,.008,-.48,1.36,.016,.42,12102290);for(let o=-9;o<=9;o++)for(let l=-2;l<=2;l++)r(o*.066,.019,-.48+l*.071,.025,.008,.025,14011054)}if(t===-2){for(let o of[-1,1])r(o*1.19,1.39,-.245,1,2.78,.26,n);r(0,2.555,-.245,1.4,.51,.26,n),r(-1.37,1.44,-.447,.218,.34,.15,11184289),r(-1.37,2.18,-.415,.03,1.17,.039,7039847),r(-1.37,1.19,-.44,.03,.2,.04,7039847),r(-.96,1.47,-.389,.354,.157,.035,3290428);for(let[o,l]of["abcdefg","abged"].entries())for(let[c,f,h]of[["a",0,1],["g",0,0],["d",0,-1],["b",1,.5],["c",1,-.5],["e",-1,-.5],["f",-1,.5]])l.includes(c)&&r(-1.025+o*.138+f*.039,1.47+h*.056,-.412,f?.012:.084,f?.055:.01,.01,15132381);r(.86,1.36,-.396,.147,.88,.05,4802889),r(.86,1.636,-.43,.11,.026,.03,11872041);for(let o of[1.1,1.22])r(.86,o,-.43,.07,.07,.027,12368568);r(.88,2.03,-.39,.235,.236,.04,3688567),r(0,2.81,-.43,7.59,.065,.066,7500403)}else{r(-1.32,1.43,-.19,.28,.42,.14,13086085),r(-1.48,1.45,-.27,.07,.39,.09,5263697),r(-.87,1.64,-.151,.3,.21,.045,4412263),r(.91,1.42,-.155,.14,.67,.058,7829621);for(let o=0;o<4;o++)r(.91,1.22+.11*o,-.195,.072,.056,.025,o?14539195:13780293)}}if(t===-2){let o=Ps(t,-Ye,.1)-i-.23;r(-Ye,o/2,.1,2.06,o,.18,n)}if(t===4&&(r(-Ye,3.27,.08,2.06,.44,.22,n),r(0,3.44,2.38,7.68,.28,4.84,n),r(-1.34,1.39,-.04,.14,.42,.1,15261899),r(-1.34,1.44,-.11,.082,.085,.046,9845040)),t===4)for(let o=0;o<p_;o++)r(Ye,.185*o+.0925,.15+o*.3,1.99,.185,.3,12434096),r(Ye,.185*(o+1),.035+o*.3,1.99,.013,.042,5723987)}}function h1(e,t,n){let i=(o,l,c,f,h,d,u)=>e(Re+o,l,Yt-c,f,h,d,u);m_(i,t),g_(i);let s=n();s.rotation.y=-Math.PI/2,s.position.set(Re,Cn(-2),Yt+6),t.add(s),i(0,-4.65,$e+.11,7.7,3.1,.12,15131355);let r=Ps(-2,-Ye,$e-.4)+.065;i(-Ye,r+.67,$e-.125,1.72,1.34,.06,4213059);for(let o of[-1,0,1])i(-Ye+o*.85,r+.67,$e-.16,.043,1.37,.04,12500145),i(-Ye,r+.67+o*.67,$e-.16,1.74,.04,.04,12500145);i(-Ye,r-.03,$e-.15,1.78,.06,.19,12368560),i(Ye,-3.915,$e-.025,1.52,.83,.05,6909808);for(let o of[-.76,0,.76])i(Ye+o,-3.915,$e-.064,.038,.85,.05,11250602);i(Ye,-4.354,$e-.065,1.62,.058,.148,12500148);let a=Cn(-2);i(Ye,a+.002,1.42,1.39,.004,.34,yu);for(let o of[-1,1])i(Ye+o*.99,a+.045,.955,.025,.09,1.91,9011319);i(3.57,a+1.1,.53,.055,2.2,1.02,3424067),i(3.49,a+.028,.92,.115,.055,.24,8542539),i(-1.87,Cn(-1)+1.1,.53,.055,2.2,1.02,3424067),i(0,-1.55,$e+.11,7.7,3.1,.12,15131355),i(0,-1.4,$e-.045,7.53,3.54,.06,15131355),i(-Ye,.008,-.02,1.88,.016,.065,11908786),i(0,18.43,2.38,7.68,.22,4.84,10262928);for(let o=-2;o<4;o++){let l=(Cn(o)+Cn(o+1))/2;i(0,l+2.25,$e-.18,1.38,.08,.09,16775133);for(let c of[-.54,.54])i(c,l+2.25,$e-.085,.07,.11,.12,8421241)}}function u1(e,t,n,i,s,r,a,o){let l=t-s/2,c=t+s/2,f=i-a/2,h=i+a/2,d=Math.max(l,Re-Za),u=Math.min(c,Re+Za),m=Math.max(f,Yt-$e),x=Math.min(h,Yt);if(d>=u||m>=x)return e(t,n,i,s,r,a,o);l<d&&e((l+d)/2,n,i,d-l,r,a,o),u<c&&e((u+c)/2,n,i,c-u,r,a,o),f<m&&e((d+u)/2,n,(m+f)/2,u-d,r,m-f,o),x<h&&e((d+u)/2,n,(x+h)/2,u-d,r,h-x,o)}var d_,Cn,mf,p_,Xn,$e,Mn,Ye,Za,c1,Pu,f1,Re,Yt,Iu=be(()=>{So();An();d_=[-6.2,-3.1,0,3.7,7.4,11.1,14.8],Cn=e=>d_[e+2],mf=e=>e<0?"B"+-e:e+1+"F",p_=10,Xn=2.55,$e=4.75,Mn=1.36,Ye=2.72,Za=3.76,c1=$e,Pu=[-2,-1,0,1,2,3],f1=new Map(Pu.map(e=>{let t=e===-2?2:e===-1?6:7,n=e===-2?7:t,i=e===-2?10:t+1,s=t+n+i;return[e,{lower:t,upper:n,mid:i,total:s,rise:(Cn(e+1)-Cn(e))/s}]}));Re=-3.56,Yt=34.8});function d1(e,t,n){let i=document.createElement("canvas");i.width=1024,i.height=350;let s=i.getContext("2d");s.fillStyle="#eae7dc",s.fillRect(0,0,1024,350),s.fillStyle="#643862",s.fillRect(0,0,1024,92),s.fillStyle="#fcf7ed",s.font="bold 30px sans-serif",s.fillText("\u570B\u7ACB\u81FA\u5357\u5BB6\u9F4A\u9AD8\u7D1A\u4E2D\u7B49\u5B78\u6821",70,46);for(let o=0;o<11;o++)s.fillRect(24+o*91,72,51,5);s.fillStyle="#76547e",s.font="bold 38px sans-serif",s.fillText("TIMELINE",19,315);for(let o=0;o<9;o++){let l=213+o*89,c=54+o%3*15;s.fillStyle=o%3?"#716f66":"#999486",s.fillRect(l,111,71,c),s.fillStyle="#766e66";for(let f=0;f<5+o%4;f++)s.fillRect(l,125+c+f*10,f===4?39:68,3)}let r=new Je(i);r.colorSpace=Ae;let a=new Rt(new qe(3.33,1.14),new Gt({map:r}));a.rotation.y=Math.PI,a.position.set(-1.61,t+1.64,n-.119),e.add(a)}var p1=be(()=>{An()});function m1(e,t){e(-4.7,1.68,t+.12,9.98,3.36,.24,10920344);for(let i of[-7.41,-5.13])e(i,1.65,t-.05,.26,3.3,.34,9867142);for(let i=0;i<27;i++)e(-7.23+i*.074,1.49,t-.057,.075,2.94,.055,i%2?12101274:10061946);for(let i of[-7.25,-6.26,-5.27])e(i,1.5,t-.12,.082,3,.098,13947334);for(let i of[.08,1.13,2.06,2.97])e(-6.26,i,t-.12,2.05,.088,.105,13947334);e(-5.79,1.64,t-.19,.29,.42,.014,14936027),e(-4.17,2.14,t-.03,1.52,1.04,.065,8881532);for(let i of[-4.94,-4.17,-3.4])e(i,2.14,t-.081,.05,1.08,.058,13947334);for(let i of[1.61,2.67])e(-4.17,i,t-.081,1.6,.054,.058,13947334);e(-.24,2.38,t-.05,.83,.76,.08,6517888);for(let i of[-.64,-.24,.16])e(i,2.38,t-.11,.05,.82,.066,13947334);for(let i of[-2.02,-1.69])e(i,2.44,t-.11,.14,.14,.19,13023388);e(-1.84,1.61,t-.07,2.97,1.16,.13,8543813),e(-1.84,1.61,t-.15,2.84,1.03,.036,12626566);for(let i=0;i<7;i++){let s=-3.02+i*.39;e(s,1.62,t-.18,.36,.92,.012,i%2?15460051:13818327),e(s,1.96,t-.19,.31,.13,.01,i%3?11424076:6587767);for(let r=0;r<6;r++)e(s,1.31+r*.1,t-.19,.26,.018,.01,7895928)}for(let i of[-4.01,-3.34]){e(i,.16,t-.39,.65,.068,.63,8948876);for(let s of[-1,1])e(i+s*.27,.08,t-.39,.06,.16,.55,6909549);for(let s=0;s<6;s++)e(i,.2,t-.63+s*.092,.6,.014,.038,5396822)}}function g1(e,t,n,i){let o=-5.56;e(-4.95,.008,38.87,10.46,.016,8.12,5658199);for(let f=0;f<20;f++)e(-4.95,.019,34.92+f*.41,10.46,.005,.012,7960951);for(let f=0;f<25;f++)e(-9.96+f*.41,.019,38.87,.012,.005,8.12,7960951);for(let f of[36.84,39.37,41.78])e(-3.22,3.17,f,1.25,.064,.13,16774364);e(-4.94,3.12,t-.24,10.63,.58,.49,11314843);for(let f of[o,.04,-9.9])e(f,1.7,t-.27,.49,3.4,.53,11314843),e(f,3.18,38.91,.43,.48,7.9,11314843);e(-7.84,.54,t-.14,4.5,1.08,.28,11314843),e(-2.74,.21,t-.14,5.61,.42,.28,11314843);for(let f of[.51,.79,1.11,1.35])e(-2.74,f,t-.14,5.61,.045,.052,6575222);for(let f=0;f<9;f++)e(-5.3+f*.64,.88,t-.14,.039,.93,.045,6575222);e(.17,.52,41.06,.29,1.04,3.82,11314843),e(-8.79,1.67,39.52,.19,3.34,6.22,11314843);let l=new Gt({color:11719897,transparent:!0,opacity:.24,roughness:.12,side:Hn,depthWrite:!1}),c=new qe(2.26,2.28);for(let f of[37.74,40.31]){let h=new Rt(c,l);h.rotation.y=Math.PI/2,h.position.set(-7.85,i+1.445,f),n.add(h),e(-8.65,1.44,f,.12,2.33,2.31,5599348);for(let d of[.28,2.61])e(-8.29,d,f,.85,.08,2.37,14539988);for(let d of[-1,1])e(-8.29,1.44,f+d*1.14,.85,2.32,.067,14539988);for(let d=0;d<10;d++)e(-8.24,.41+d%3*.031,f-.95+d*.21,.21,.18,.18,[5728589,10766402,14137186][d%3]);for(let d of[-1,1])e(-8.52,1.36,f+d*.46,.13,1.44,.63,3621707),e(-8.51,2.15,f+d*.46,.14,.18,.36,12105902);e(-7.89,1.44,f,.042,2.31,.041,14539988)}e(-8.79,1.67,36.11,.19,3.34,.62,11314843),e(-8.62,1.17,36.17,.15,.77,.75,14539988),e(-8.53,1.17,36.17,.05,.67,.65,7571081),e(-8.62,1.79,36.03,.15,.52,.36,14737104),e(-8.91,.76,35.89,.1,1.52,.1,10763832);for(let f of[.63,.76])e(-8.91,f,35.89,.18,.08,.18,9580082);for(let f=0;f<6;f++)e(-10.17-f*.84,.05,32.29,.064,.009,1.04,[13873990,10763336,13727825][f%3]);e(-9.02,.59,31.66,2.56,1.18,.17,11314843),e(-9.02,1.2,31.66,2.57,.062,.21,11314843),e(-8.5,.49,36.18,.21,.72,.2,10433588)}var x1=be(()=>{Cu();An()});function Er(e,t,n,i=0){e(t,i+.14,n,.29,.28,.27,9652021),e(t,i+.27,n,.34,.06,.32,11822156);for(let s=0;s<8;s++)e(t+.12*Math.cos(s*2.4),i+.36+s%3*.067,n+.11*Math.sin(s*2.4),.104,.13+s*.019,.09,s%2?4813891:7508299)}function Ar(e,t,n,i,s,r,a){e(t,r,n,i,.064,s,a);for(let o of[-1,1])for(let l of[-1,1])e(t+o*(i/2-.065),r/2,n+l*(s/2-.065),.039,r,.039,re)}function xf(e,t,n,i){Ar(e,t,n,.44,.43,.435,11441780);for(let s of[-1,1])e(t+s*.19,.62,n+i*.2,.024,.52,.025,re);e(t,.75,n+i*.2,.42,.21,.032,11968380)}function Lu(e){return e<=-49?.416:.076}function _1(e,t){for(let l=0;l<121;l++){let c=l<40?.475:.48148148148148145,f=l<40?-68+(l+.5)*c:-49+(l-39.5)*c,h=Lu(f);e(f,h/2-.002,50.3,c,h-.004,5.76,12876892);for(let d=0;d<24;d++)e(f-c/2+d%2*c/2,h,47.54+d*.24,.009,.005,.233,12949630);if(l<40?l%3===0:(l-40)%3===0){let d=Math.min(3,(l<40?40:121)-l)*c;for(let u=0;u<=24;u++)e(f+(d-c)/2,h+.001,47.42+u*.24,d,.004,.009,12420457)}}e(-26.8,.064,53.5,33.6,.075,.64,xn),e(-26.8,.06,55.34,33.6,.1,2.87,6378302),e(-26.8,.11,53.87,33.6,.18,.14,11840931);for(let l=6;l<40;l++){let c=-49.5+l;if(e(c,.105,53.5,.016,.008,.63,re),l%4===0)for(let f=0;f<12;f++)e(c+f*.036,.109,53.52,.018,.008,.39,re);for(let f=0;f<3;f++)e(c+f*.32,.22+l%4*.035,56.6,.36,.41,.64,f?4875582:6848071)}e(-54.8,.034,54.33,22.4,.072,2.3,12434096),e(-72.45,.033,55.5,12.9,.072,2.22,12434096),e(-79.63,.033,52.66,1.45,.072,7.88,12434096);function i(l,c,f,h,d){e(l,d/2,c,f,d,h,12434096),e(l,d+.025,c,f+.036,.05,h+.036,11973286),t(l,c,f,h)}e(-48.77,.05,50.39,.46,.06,5.97,12434096),e(-57.5,.211,53,17,.422,.4,xn),e(-49.1,.211,50.13,.22,.422,5.52,xn),t(-57.5,53.08,17,.18),t(-49.1,50.13,.2,5.52),i(-57.1,53.045,6.2,.22,1.08),e(-57.1,.56,52.55,6.2,.3,.77,5721151);for(let l=0;l<17;l++){let c=-60+l*.36;e(c,.91+l%3*.045,52.58,.39,.54,.68,l%2?5534524:4547381);for(let f=0;f<3;f++)e(c+.11*Math.sin(l+f),1.19+.12*Math.cos(l*f),52.73+.18*Math.cos(l+f),.14,.17,.13,f===1&&l%3===0?11757962:7508557)}t(-57.1,52.55,6.2,.77),e(-55.4,3.53,49.22,13,.32,5.48,xn),e(-55.4,3.23,51.72,13,.51,.48,8748918);for(let l of[-49.28,-55.25,-61.42]){e(l,1.75,51.72,.51,3.5,.51,xn),e(l,3.16,49.07,.51,.46,5.4,xn);for(let c=1;c<6;c++)e(l,.54*c,51.72,.516,.013,.516,7959919);t(l,51.72,.51,.51)}for(let l of[-52.15,-58.25]){e(l,3.31,49.45,1.22,.085,.23,Se);for(let c of[0,.16])e(l,3.1,51.21+c,5.96,.085,.085,re)}for(let l of[-53.22,-52.66]){for(let c of[.52,1.09])e(l,c,50.77,.54,.065,.45,7440009);for(let c of[-.23,.23])e(l+c,.8,50.77,.049,.57,.45,5465705);t(l,50.77,.54,.45)}Er(e,-49.66,51.52,.416),Er(e,-54.41,51.82,.416),i(-66.38,53.63,.24,1.2,.96),i(-71.44,54.21,10.36,.22,.31),e(-71.45,.26,53.45,10.34,.26,1.3,5785657);for(let l=0;l<36;l++){let c=-76.44+l*.286;for(let f=0;f<3;f++)e(c,.49+Math.sin(l+f)*.052,53.07+f*.354,.35,.35,.39,[4612163,5466952,6849097][(l+f)%3])}t(-71.45,53.45,10.34,1.3),i(-57.39,55.41,17.1,.19,.42);for(let l=0;l<46;l++)e(-49.04-l*.37,1.22,55.42,.245,1.6,.39,xn);e(-57.39,.18,55.19,17.1,.038,.04,re),e(-57.39,.249,55.19,17.1,.034,.037,re),i(-65.89,56.13,.2,1.6,.92),i(-72.2,56.86,12.7,.22,.4),e(-54.8,.065,56.58,22.4,.12,1.93,6378302);for(let l=0;l<22;l++)e(-65.4+l*.68,.38,56.15,.74,.62,.86,5531978);for(let l=0;l<=28;l++)e(-48.56+l*.176,.99,55.39,.056,1.98,.083,3422525);t(-46.1,55.39,4.96,.09),e(-46.1,1.96,55.39,4.96,.085,.09,3422525),e(-46.1,1.4,55.32,1.74,.22,.038,15449669);for(let l=0;l<7;l++){let c=-17.5-6.55*l;e(c,1.78,46.12,.69,3.56,.85,10262928);for(let h=1;h<7;h++)e(c,.5*h,46.12,.694,.014,.854,8420985);t(c,46.12,.69,.85),e(c-3.275,3.42,45.38,6.55,.39,2.36,xn);let f=c-3.275;e(f,1.64,44.47,6.55,3.28,.37,xn),e(f,1.95,44.68,5.82,2.12,.05,6517888);for(let h=0;h<=6;h++)e(f-2.91+h*.97,1.95,44.734,.06,2.18,.066,Se);for(let h of[.86,2.37,3.03])e(f,h,44.735,5.87,.074,.085,Se);if(l===0||l===3||l===5){e(f,1.21,44.8,1.91,2.33,.13,5398106);for(let h=-1;h<=1;h++)e(f+h*.94,1.21,44.89,.066,2.39,.07,Se);for(let h of[-1,1])e(f+h*.1,1.09,44.97,.039,.35,.047,re)}}let s=new ue(1,1,1,24).rotateX(Math.PI/2);for(let[l,c,f]of[[-20,44.98,2.27],[-30,45.15,.12],[-33.2,45.14,.99],[-34.42,45.14,.99],[-41,45.12,.14],[-42.4,45.12,.14],[-51,45.12,.14],[-52.4,45.12,.14]]){e(l,f+.47,c,1.16,.88,.57,Se),e(l-.1,f+.46,c+.294,.366,.366,.023,re,s);for(let h=-7;h<=7;h++)e(l-.1,f+.46+h*.046,c+.312,.752,.011,.018,Se);e(l-.1,f+.46,c+.331,.082,.082,.024,Se,s),e(l+.47,f+.68,c+.293,.104,.052,.029,6323351),e(l+.55,f+.91,c-.12,.047,1.02,.049,Se);for(let h of[-1,1])e(l+h*.4,f,c,.075,.094,.77,re);f<1.8&&t(l,c,1.18,.78)}e(-29,1.12,45.67,.84,2.18,.57,12369336);for(let l=0;l<4;l++)e(-28.62+l*.11,1.02,46.01,.041,1.85,.045,l%2?re:9982021);let r=new ue(1,1,1,20).rotateZ(Math.PI/2),a=new as(1,16,10);for(let l of[-18.5,-19.5,-22,-23,-29.8]){let c=l===-29.8?11743283:l===-22?Se:4277059;for(let f of[46.76,47.94])e(l,.32,f,.154,.241,.241,2368551,r),e(l,.32,f,.166,.148,.148,re,r);e(l,.41,47.34,.43,.105,1.34,re),e(l,.61,46.98,.305,.244,.59,c,a),e(l,.81,47.01,.282,.116,.47,3420729,a),e(l,.77,47.8,.247,.411,.18,c,a),e(l,1.12,47.88,.73,.065,.08,re),e(l,1.1,47.9,.24,.146,.156,c,a),e(l,1.11,48.028,.162,.079,.044,Se,a);for(let f of[-1,1])e(l+f*.32,1.23,47.91,.022,.24,.022,re),e(l+f*.32,1.35,47.91,.091,.047,.039,re,a);t(l,47.34,.62,1.7)}let o=new ni(.33,.024,6,24).rotateY(Math.PI/2);for(let l of[-50,-50.71]){for(let c of[46.84,47.95]){e(l,.43,c,1,1,1,3356213,o);for(let f=0;f<6;f++)e(l,.43,c,.009,.648,.009,re)[0].makeRotationX(f*Math.PI/6).scale(new O(.009,.648,.009)).setPosition(l,.43,c)}for(let[c,f,h,d]of[[47.14,.43,0,.6],[47.02,.68,-.94,.62],[47.41,.89,0,.64],[47.3,.69,1.22,.63],[47.58,.66,-.91,.61],[47.83,.78,1.24,.75]])e(l,f,c,.035,.035,d,4805462)[0].makeRotationX(h).scale(new O(.035,.035,d)).setPosition(l,f,c);e(l,1.135,47.71,.56,.038,.04,re),e(l,.99,47.2,.187,.064,.21,re),t(l,47.4,.58,1.86)}}function y1(e){e(-10.19,1.7,37.69,.22,3.4,5.92,xn),e(-10.05,1.67,37.52,.06,.95,2.67,14538175),e(-10,1.67,37.52,.052,.85,2.56,10041674);for(let t=0;t<3;t++)e(-9.967,1.48+t*.17,37.52,.012,.033,2.13,15391679);for(let t of[-8.71,-6.66]){Ar(e,t,39.49,.86,1.41,.77,9848658);for(let n of[-.36,.36])e(t+n,.31,39.49,.045,.05,1.31,8799052);xf(e,t,38.52,-1)}for(let t of[-8.02,-7.42])Ar(e,t,39.49,.51,1.36,.42,4802377);Ar(e,-9.6,38.45,.57,.99,.22,Fi);for(let t of[-9.83,-9.37])e(t,.54,38.92,.044,.72,.04,re);e(-9.6,.9,38.92,.5,.044,.04,re);for(let t of[-9.8,-9.4])for(let n of[38.06,38.84])e(t,.085,n,.08,.17,.15,3683895);for(let t=0;t<5;t++)for(let n=0;n<7;n++){let i=-9.73+n*.45,s=.4+t*.48;e(i,s,43.59,.444,.469,.08,8947586);for(let r=0;r<3;r++)e(i,s+.08+r*.034,43.54,.11,.012,.016,re)}e(-9.93,.88,39.55,.25,1.76,.7,Se);for(let t of[-.16,.16])e(-9.79,1.57,39.55+t,.045,.12,.12,10501697)}function v1(e){for(let[r,a,o]of[[-20.14,-15.3,31.55],[-15.3,-10.304,29.77]]){let l=(r+a)/2,c=39.16-o;e(l,-.098,o+c/2,a-r,.244,c,5790561),e(l,3.39,o+c/2,a-r,.12,c,11183515)}for(let[r,a]of[[-19.98,31.65],[-15.3,29.94],[-10.51,29.94]])e(r,1.67,a,.38,3.34,.37,11183515),e(r,3.1,(39.08+a)/2,.44,.48,39.08-a,xn);function i(r,a,o,l=!1){let c=(h,d,u,m,x,g)=>l?e(r,d,a+h,x,m,u,g):e(r+h,d,a,u,m,x,g);c(0,.29,o,.58,.15,xn);for(let h of[.65,.86,1.08])c(0,h,o,.05,.05,5524576);let f=Math.ceil(o/1.05);for(let h=0;h<=f;h++)c(o*(h/f-.5),.83,.046,.62,.05,5524576)}i(-17.72,31.65,4.84),i(-15.3,30.78,1.74,!0),i(-12.802,29.91,4.996);for(let r of[-17.64,-12.94])e(r,3.28,34.88,1.22,.065,.16,16774879),e(r,3.28,r<-15.3?32.38:31.69,1.22,.065,.16,16774879);for(let r=0;r<6;r++)for(let a of[-1,1])for(let o=0;o<14;o++){let l=(o+.5)/14;e(-15.04+(r+l)*.72,.93+a*(l-.5)*.64,29.97,.056,.047,.033,5524576)}e(-15.2,.033,35.66,9.77,.017,.36,12235684);for(let r=0;r<24;r++)e(-19.9+r*.4,.027,r<12?35.28:34.44,.009,.005,r<12?7.38:9.06,7829368);for(let r=0;r<23;r++)e(r<4?-12.81:-15.2,.027,30.04+r*.4,r<4?4.94:9.77,.005,.009,7829368);e(-15,1.67,39.09,10.48,3.34,.14,11183515),e(-15,.075,38.99,10.48,.15,.07,re),e(-12.49,2.41,38.995,5.1,.79,.055,6386033);for(let r=0;r<9;r++)e(-15+r*.625,2.41,38.95,.044,.84,.05,Se);for(let r of[2.01,2.82])e(-12.5,r,38.95,5.06,.05,.05,Se);for(let r=1;r<=4;r++)e(-15,.49*r,39.01,10.43,.011,.017,8419438);e(-11.4,.25,38.41,.12,.5,.12,re);for(let r=-7;r<=7;r++)e(-11.4,.56,38.41+r*.04,2*Math.sqrt(.31**2-(r*.04)**2),.042,.041,13479041);e(-20.03,1.67,36.73,.21,3.34,4.86,11183515),e(-19.89,1.69,36.69,.068,1.55,4.21,6056298);for(let r=0;r<=6;r++)e(-19.84,1.69,34.62+r*.69,.06,1.57,.053,Fi);for(let r of[-14.34,-13.91,-13.49,-11.67,-11.21,-10.77,-9.35,-8.93,-8.51,-8.09,-7.68])Er(e,r,30.18);for(let r of[-9.87,-12.34]){for(let a=-8;a<=8;a++)e(r,.76,31.35+a*.065,2*Math.sqrt(.556**2-(a*.065)**2),.048,.066,5796207);e(r,.38,31.35,.094,.76,.094,re),e(r,.047,31.35,.54,.07,.54,re);for(let a of[-1,1])xf(e,r,31.35+a*.73,a)}Ar(e,-17.53,32.36,1.35,.8,.75,13746834);let s=(r,a,o,l,c,f,h)=>e(o,a,r,f,c,l,h);for(let r of[-1,1])xf(s,32.32,-17.53+r*1.07,r);for(let r of[30.4,30.87,31.34])Er(e,-14.99,r);e(-19.69,.62,31.42,.92,1.24,.17,xn),e(-19.68,.26,31.81,.84,.52,.1,xn);for(let r of[-20.04,-19.32])e(r,.26,31.63,.11,.52,.39,xn);for(let r of[-19.91,-19.69,-19.47])Er(e,r,31.64,.3);e(-19.97,.72,31.92,.033,1.4,.033,10505027),e(-8.78,.48,35.09,1.66,.96,.49,11183515),e(-8.78,.98,35.09,1.76,.07,.55,Fi);for(let r of[-9.59,-7.97])e(r,1.97,35.09,.061,2,.47,Fi);for(let r of[1.52,2.15,2.91])e(-8.78,r,35.09,1.68,.053,.46,Fi);for(let r=0;r<5;r++)e(-9.37+r*.29,1.1,35.16,.23,.15,.22,[Se,Fi,re][r%3]);e(-7.88,1.77,35.23,.16,.39,.14,11090733);for(let r=0;r<4;r++)e(-7.88,1.64+r*.09,35.23,.19,.035,.17,7219496);e(-9.7,.55,35.1,.17,1.1,.67,11183515),e(-8.66,.77,35.35,.52,.16,.03,Se),e(-8.66,.77,35.37,.23,.05,.018,4489808),e(-9.26,.55,38.52,.61,1.1,.66,Se),e(-9.26,1.14,38.52,.66,.11,.66,re),e(-9.26,1.24,38.52,.56,.08,.5,Se);for(let r=0;r<3;r++)e(-9.26,.34+r*.22,38.18,.52,.015,.04,re);for(let r of[-10.69,-12.14]){e(r,.23,38.45,.76,.46,.81,13018998),e(r,.57,38.77,.77,.5,.17,14796184);for(let a of[-1,1])e(r+a*.34,.51,38.44,.094,.24,.67,14796184)}for(let r of[-10.17,-9.84])for(let a of[38.26,38.68])e(r,.38,a,.031,.68,.031,re);for(let r of[.15,.64])e(-10,r,38.47,.41,.036,.48,re);Ar(e,-15.04,36.99,1.63,.86,.76,6717294);for(let r of[-15.51,-14.57])xf(e,r,37.77,1),Er(e,r,37,.8);for(let r=0;r<6;r++){let a=34.98+r*.68;e(-19.72,.48,a,.38,.96,.65,Fi),e(-19.72,1.62,a,.35,1.32,.62,5661794);for(let o of[-1,1])e(-19.51,1.61,a+o*.31,.055,1.37,.045,Fi);e(-19.51,2.28,a,.06,.084,.68,Fi),e(-19.48,1.24,a+.22,.045,.19,.038,Se)}e(-18.83,.35,36.35,.51,.7,1.56,Fi);for(let r=0;r<12;r++){e(-18.51-r*.035,.74+r*.039,36.35,.047,.05,1.72,Fi);for(let a of[35.84,36.35,36.86])e(-18.48-r*.035,.76+r*.039,a,.046,.04,.47,r%4?Se:11182489)}e(-18.81,1.19,36.35,.46,.06,1.79,Fi)}function M1(e){let{west:t,east:n,front:i,back:s}=$s,r=n-t,a=s-i,o=(t+n)/2,l=(i+s)/2,c=11183515,f=9851698,h=12883303,d=5521976;for(let x of[t+.09,n-.09])e(x,1.66,l,.18,3.32,a,c);e(o,3.34,l,r,.15,a,14144713),e(o,.015,l,r,.03,a,11840160);let u=(x,g,_,v,T,p=0,w=.18)=>e(x,g,i+p,_,v,w,T),m=(x,g)=>{let _=(x+g)/2;u(_,1.66,g-x,3.32,c,.09),u(_,.065,g-x,.13,7367009,-.014,.032);for(let v of[.67,1.34,2.01,2.68])u(_,v,g-x,.012,8551796,-.005,.012)};m(t,-6.53),m(-5.35,-4.55),m(-3.44,n);for(let[x,g]of[[-6.53,-5.35],[-4.55,-3.44]]){let _=(x+g)/2,v=g-x;u(_,2.87,v,.9,c,.09);for(let T of[x+.045,g-.045])u(T,1.22,.09,2.44,h,.055,.24);u(_,2.41,v,.1,h,.055,.24),u(_,1.18,v-.18,2.36,f,.14,.058),u(_,1.68,v-.37,1.04,6517888,.104,.026);for(let T of[.17,1.07,2.24])u(_,T,v-.26,.065,h,.093,.034);u(g-.21,1.04,.047,.31,14006407,.042,.09),u(g+.17,2.31,.28,.135,d,-.025,.05)}u(-4.95,1.52,.62,1.19,6315618,-.044,.085),u(-4.95,1.52,.55,1.1,13095621,-.092,.022);for(let x=0;x<10;x++)u(-4.95,1.92-x*.084,.43,.016,7962240,-.106,.01);u(-4.95,.77,.44,.16,11072205,-.063,.09),u(-1.61,1.64,3.33,1.14,Se,-.042,.078),u(-1.61,2.08,3.33,.27,6441306,-.088,.035);for(let x=0;x<8;x++){let g=-3.05+x*.41;u(g,1.72,.22,.33,x%2?9668992:7892581,-.09,.035);for(let _=0;_<4;_++)u(g,1.44-_*.068,.28,.021,re,-.09,.03)}for(let x=0;x<4;x++){let g=-9.27+x*.68;u(g,1.69,.53,.98,x%2?14408651:13029320,-.09,.032),u(g,2.04,.42,.071,x%2?11095105:5326946,-.113,.015);for(let _=0;_<7;_++)u(g,1.36+_*.084,.39,.016,re,-.114,.014)}for(let x of[-8.3,-5.03,-1.73])e(x,3.15,37.22,1.18,.06,.14,16775390);for(let x=0;x<3;x++)e(-6.52,3.02,i-.27-x*.086,6.17,.058,.058,re);u(-7.86,2.83,1.21,.42,Se,-.06,.06);for(let x=0;x<4;x++)e(-8.93,.24+x*.176,38.24,.04,.025,.51,re);e(-9.23,1.19,38.22,.58,.18,.58,5263440),e(-9.25,1.32,38.22,.49,.08,.45,11053739),e(-9.28,.43,i-.29,.86,.86,.56,f),e(-9.28,.88,i-.29,.86,.04,.56,Se);for(let x=0;x<2;x++){let g=-2.9+x*1.85;u(g,2.57,.14,.19,re,-.115,.23),u(g,2.5,.12,.04,Se,-.15,.17)}e(-7.82,.86,i-.34,2.14,.075,.62,8797745),e(-7.82,.54,i-.51,2.04,.57,.07,f);for(let x of[-8.82,-6.82])e(x,.42,i-.36,.08,.84,.51,f);for(let x=0;x<4;x++)e(-8.38+x*.36,.99,i-.34,.27,.18,.24,x%2?Se:h)}function S1(e,t,n){let i=n-t;for(let r=0;r<5;r++){let a=t+(r+.5)*i/5;e(a,2.92,33.33,1.32,.08,.12,16775393),e(a,2.87,33.33,1.18,.03,.074,16777196)}for(let r=0;r<66;r++)e(17+r*.34,.036,33.32,.009,.005,2.58,8947330);for(let r=0;r<8;r++)e(28,.036,32.11+r*.34,22.25,.005,.009,8947330);for(let r of[19,25.65,29.4,33.57,38.05]){e(r,.038,33.29,.29,.012,2.54,12563877);for(let a=0;a<3;a++)Er(e,r+.67+a*.38,34.37,.034)}for(let r of[19.38,20.01])e(r,.41,32.41,.58,.77,.54,Se),e(r,.81,32.41,.63,.055,.57,15657438),e(r,.84,32.41,.51,.018,.43,8879477),e(r,.72,32.693,.22,.033,.038,re);let s=i/Math.round(i/4.9);for(let r of[t+1.35*s,t+3.42*s]){e(r,.81,32.45,1.88,.13,.62,xn),e(r,.9,32.46,1.69,.05,.44,4671299),e(r,1.08,32.18,1.88,.6,.12,xn),e(r,.92,32.74,1.88,.19,.085,xn);for(let a of[-1,1])e(r+a*.89,.68,32.47,.095,1.36,.65,xn),e(r+a*.44,1.16,32.34,.043,.047,.25,re),e(r+a*.44,1.12,32.46,.045,.102,.044,re),e(r+a*.44,1.22,32.29,.13,.035,.035,re),e(r+a*.44,1.19,32.29,.03,.078,.03,re);e(r,.23,32.44,.081,.46,.52,xn),e(r+.39,.18,32.43,.32,.32,.3,10239267),Ar(e,r+1.44,32.45,.83,.53,.69,re);for(let a=0;a<3;a++)e(r+1.19+a*.18,.85,32.46,.12,.26,.14,[Se,3378313,10900306][a])}}function w1(e,t,n,i,s){let l=s+2.24,c=t*3.7,f=[n,-59.48,-51.08,-48.81,-43.39,-38.22,-33.3,i],h=i-n,d=(n+i)/2;e(d,c-.18,s+1.25,h,.37,2.51,10262928),e(d,c+3.54,s+1.25,h,.32,2.51,12434096);for(let u of f){e(u,c+1.68,l-.19,.49,3.37,.69,10262928),e(u,c+3.18,s+1.09,.49,.41,2.17,10262928);for(let m=1;m<5;m++)e(u,c+m*.704,l-.19,.495,.012,.696,7564901)}for(let u=1;u<f.length;u++){let m=f[u-1]+.245,x=f[u]-.245,g=(m+x)/2,_=x-m,v=t<4&&(u===2||u===3||u===5||t>=2&&u===4);if(t===1&&u===4){e(g,c+.44,s+.16,_,.88,.32,10262928),e(g,c+1.91,s+.09,_,2.06,.17,12041651);for(let b=0;b<=6;b++)e(m+_*b/6,c+1.91,s+.2,.053,2.07,.08,re);e(g,c+3.15,s+.19,_,.43,.39,10262928),e(g,c+3.36,s+1.21,_,.06,1.63,Se),e(g,c-.14,l,_,.64,.34,10262928);for(let b=0;b<4;b++)e(g,c+.39+b*.232,l,_,.036,.044,9868974);for(let b=0;b<=5;b++)e(m+_*b/5,c+.63,l,.044,.92,.049,9868974);for(let b of[-1,1]){let M=g+b*(_/2-.79);e(M,c+.48,l-.49,.88,.73,.54,15262932),e(M-.095,c+.44,l-.209,.59,.52,.03,re);for(let S=0;S<=13;S++)e(M-.38+S*.044,c+.44,l-.184,.013,.52,.022,Se);for(let S=0;S<4;S++)e(M-.095,c+.2+S*.16,l-.18,.59,.013,.02,Se);for(let S of[-.3,.3])e(M+S,c+.07,l-.49,.08,.14,.59,re);e(g+b*1.03,c+3.3,s+1.16,.74,.056,.16,12434096),e(g+b*1.03,c+3.265,s+1.16,.66,.024,.084,Se)}e(m+.29,c+1.47,s+.46,.082,2.68,.084,Se),e(m+.29,c+.18,s+1.02,.082,.082,1.2,Se);continue}e(g,c+1.72,s+.048,_,2.11,.096,6517888);for(let p=0;p<=6;p++)e(m+_*p/6,c+1.72,s+.125,.057,2.12,.059,Se);for(let p of[.68,2.07,2.77])e(g,c+p,s+.13,_,.061,.057,Se);if(e(g,c+3.32,s+1.32,1.27,.062,.19,16315868),v){let p=Math.round(_/.257);for(let w=0;w<=p;w++)e(m+_*w/p,c+1.68,l,.089,3.36,.164,12434096);for(let w=0;w<=13;w++)e(g,c+w*3.36/13,l,_,.09,.164,12434096);continue}e(g,c+.092,l,_,.182,.23,10262928);for(let p of[.38,.64,.9,1.14])e(g,c+p,l,_,.044,.045,6641547);let T=Math.ceil(_/1.26);for(let p=0;p<=T;p++)e(m+p*_/T,c+.65,l,.058,1.02,.059,6641547);if(t===2&&u>=4)for(let p=0;p<Math.floor(_/.15);p++)e(m+.09+p*.15,c+2.33,l,.028,2.01,.21,11646651);if(u>=5&&t<4){e(m+1.09,c+2.35,s+.47,.92,.66,.57,Se);for(let p=0;p<9;p++)e(m+1.06,c+2.12+p*.057,s+.77,.7,.019,.029,re);for(let p of[-1,1])e(m+1.09+p*.32,c+1.98,s+.45,.052,.072,.83,re)}}}var xn,re,Fi,Se,Du,$s,Nu=be(()=>{An();xn=11183515,re=5198419,Fi=9985593,Se=14867920;Du=40.55;$s={west:-9.78,east:.38,front:39.16,back:44.2}});function b1(e,t){let n=Uu,i=Yt,s=5.4;e(n,.13,i,s,.26,.92,2631467);for(let o=0;o<8;o++)e(n,.266,i-.4025+o*.115,s,.012,.109,o%2?5328199:4604736);for(let o=-2;o<=2;o++){let l=n+o*.988;for(let c of[-.25,.25]){e(l+c,.27,i,.14,.018,.22,9868696);for(let f of[-.08,.08])e(l+c,.286,i+f,.024,.018,.024,5723730)}}t(n,i,s,.92);for(let o=0;o<3;o++)e(n,.04+.083*o,i+.461,s,.012,.01,1645345);let r=(s-.46)/5,a=9537460;for(let o=0;o<5;o++){let l=n+(o-2)*r;e(l,.334,i,.63,.1,.47,14859887),e(l,1.56,i-.2,r-.05,1.49,.055,8813740);for(let c of[-1,1])e(l+c*.25,.51,i,.045,.38,.045,7828323)}for(let o=0;o<=5;o++){let l=n+(o-2.5)*r;e(l,1.98,i-.32,.05,3.46,.05,a),e(l,1.53,i+.19,.052,1.58,.05,a);for(let c of[.67,2.29,3.49])e(l,c,i-.065,.05,.05,.57,a)}e(n,2.94,i,.075,1.52,.075,6641547);for(let o of[.67,2.29,3.49])e(n,o,i-.32,s-.4,.052,.052,a);for(let o=0;o<61;o++)e(n+(o-30)*.081,2.06,i-.34,.008,2.79,.009,a);for(let o=0;o<33;o++)e(n,.74+o*.083,i-.34,s-.46,.008,.009,a);e(n,1.52,i+.21,s-.42,1.55,.046,2650456);for(let o of[.74,2.31])e(n,o,i+.24,s-.32,.052,.062,6641547);for(let o=-2;o<=2;o++)e(n+o*1.11,1.52,i+.24,.025,1.56,.04,11178602);for(let o=0;o<4;o++){let l=n+[-1.52,-.34,.48,1.41][o],c=[1.62,1.23,1.28,1.52][o];e(l,c,i+.255,.52,.72,.012,o===1?15257249:14869469);for(let f=0;f<4;f++)e(l,c+.2-f*.092,i+.27,.35,.013,.008,8816770)}}function T1(e,t,n,i){if(Zp(i,e,t,ke))return!0;if(i===1&&e<on&&t>Du-.3||i===2&&e>=$s.west-.2&&e<=$s.east+.2&&t>=$s.front-.2||e<on&&t>=(i>=3?ja-.83:vi-.4)||i===4&&e<-7.61&&t>35.57||i===3&&(e<on&&t>=ke-.32||e<-6.73&&e>-8&&t>37.63&&t<38.36||e<-7.42&&e>-9.7&&t>35.75&&t<38.4||e>-4.9&&e<-3.6&&t>ke-1.02||e>=on&&e<.7&&t>ke-.32))return!1;if(e>-9.12&&e<on-.62&&t>Yt+.32&&t<47.8||e>-9.12&&e<(i===4?13.14:14.72)&&t>ai+.34&&t<ke-.34)return!0;if(i===4){let s=t-Ne;return e>11.74&&e<13.14&&s>-3.83&&s<2.56||e>12&&e<14.81&&s>-3.83&&s<-3.21||e>14.12&&e<14.81&&s>-3.83&&s<2.47?!0:e<-9.05&&e>-69?Math.abs(t-n.west.aisle)<.39:e>-9.12&&e<-8.02&&t>32.63&&t<35.97}if(t>30.56&&e>-9.12&&e<-7.98&&t<47.6)return!0;if(i===3&&e<12.59&&e>Rn&&t>36.16&&t<37.04)return!1;if(e>Rn+.39&&e<14.72&&t>32.5&&t<ke-.36)return!0;if(e<=-69||e>=40)return!1;if(i===2){let{north:s,bay:r,right:a}=n.west,o=e-(a-6*r);if((o>-r+.8&&o<-1.63||e>-23.56&&e<-22.4)&&t>=s+.395&&t<s+1.5)return!0;if(o>.22&&o<3.6&&t<s+1.23||o>1.74&&o<7.4&&t>s+1.86||o>-1.63&&o<.22&&t<s+1.24||e<-18.54&&e>-19.9&&t>35.29&&t<37.42||Math.abs(e+15.04)<.9&&t>37.31)return!1;if(e>-19.72&&e<-8.12&&t>(e<-15.2?32.98:32.53)&&t<37.98||e>-14.92&&e<-8.12&&t>30.56&&t<=32.53)return!0}return e<-10.6?Math.abs(t-n.west.aisle)<.44:e<-7.95?t>32.56&&t<33.5:e<Rn+.39?!1:e<16.8?t>32.74&&t<34.12:Math.abs(t-n.east.aisle)<.44}function E1(e,t,n){for(let o=1;o<=4;o++){let c=function(d,u,m,x,g,_,v){e(d,l+u,m,x,g,_,v)},l=o*3.7,f=o===1?Du:__(o),h=t.west.right;if(c((h+on)/2,-.12,(Yt+f)/2,on-h,.24,f-Yt,10262928),c((h-7.68)/2,-.12,(33.94+Yt)/2,-7.68-h,.24,Yt-33.94,10262928),c(14.1,-.11,(31.57+ke)/2,5.4,.22,ke-31.57,4802896),o===3?y_(c):c(on,3.02,Ne,.55,.72,ds+1.76,10262928),o===4){g1(c,ja,n,l),c(-3.56,3.35,37.04,8.18,.24,4.41,10262928);for(let d of[-6.55,-2.02])c(d,3.18,37.1,.18,.105,1.34,16775913);c(on,3.12,Ne,.62,.69,6.06,10262928);for(let d of[ai,ke])c(.38,1.5,d+(d<Ne?-.68:.64),.55,3,.48,10262928),c(.13,.51,d+(d<Ne?-.92:.92),.33,1.02,1.84,10262928)}{for(let d of[Yt,ke+.46])c(yi,-.15,d,qn,.26,.12,5720684);for(let d=0;d<=20;d++)c(on+qn*d/20,-.155,(Yt+ke+.46)/2,.059,.16,ke+.46-Yt,5720684);for(let d=0;d<4;d++)c(yi,-.195,ai+.25+d*.59,qn,.19,.08,5720684),c(yi,-.105,Yt+.22+d*.45,qn,.065,.038,8881049);for(let d=1;d<5;d++)c(on+qn*d/5,-.31,Ne,.15,.16,.15,14867130)}if(o===1){for(let d of[Yt+.06,ai,ke])c(yi,-.33,d,qn,.24,.066,5720684),c(yi,-.46,d,qn,.034,.21,5720684);for(let d=0;d<=9;d++){let u=_f(d);c(u,-.32,Ne-.73,.11,.24,4.49,5720684),c(u,-.45,Ne-.73,.22,.028,4.49,5720684)}}if(c(yi,-.09,Ne,qn+.08,.18,ds+.13,11774617),c(yi,-.19,Ne,qn,.03,ds,4274e3),o<=3){let d=(ai+Yt)/2;c(.21,.276,d,.26,.552,ai-Yt,10262928),c(.17,.565,d,.29,.037,ai-Yt,12828854),c(.25,1.56,Yt-.2,.35,3.12,.36,10262928),c(.34,1.53,ke+.17,.36,3.06,.34,10262928);for(let u=0;u<4;u++)c(.21,.58+u*.18,d,.042,.042,1.93,9536179);for(let u of[Yt+.08,d,ai-.08])c(.21,.82,u,.05,.68,.05,9536179);o===2&&(M1(c),d1(n,l,$s.front));for(let u of[ai,ke]){let m=u===ke,x=m?-.075:.075;for(let g=0;g<5;g++)c(yi,.22+g*.225,u,qn,.028,.036,9536179);for(let g=0;g<=9;g++)c(_f(g),.56,u,.038,1.12,.041,9536179);c(yi,.78,u+x,qn,.036,.038,11646651);for(let g=0;g<=9;g++)c(_f(g),.76,u+x/2,.045,.05,.17,11646651);if(m)for(let g=0;g<36;g++)c(yi,.05+g*.019,u+.035,qn,.016,.025,12166857)}for(let u of[on,Rn])c(u,.012,Ne,.115,.024,ds,15053881),c(u+.1,.009,Ne,.075,.018,ds,4539728)}else{for(let d of[ai,ke]){for(let m=0;m<=9;m++)c(_f(m),.56,d,.052,1.12,.052,10062522);for(let m of[.12,.43,.76,1.1])c(yi,m,d,qn,.046,.05,10984136);for(let m=0;m<27;m++)c(yi,.14+m*.023,d,qn,.016,.02,10063030);c(yi,.78,d+(d===ai?.07:-.07),qn,.044,.046,11646651);let u=d===ai?-1:1;c(11.46,.52,d+u*.89,.18,1.04,1.8,10262928),u>0&&c(12.58,.52,Ne+2.94,2.26,1.04,.18,10262928),c(-.96,.51,d,2.68,1.02,.15,10262928)}c(on,.012,Ne,.12,.024,ds,15053881),c(12.57,-.11,(ke+Ne+3)/2,2.34,.22,Ne+3-ke,10262928),M_(c,10262928),c((h+on)/2,3.49,(Yt+f)/2,on-h,.27,f-Yt,10262928)}for(let d of[-9.79,-7.67]){if(o===4)continue;if(d===-7.67&&o===2){for(let x=0;x<5;x++)c(d,.26+x*.22,Yt-2.52,.068,.048,4.94,9536179);for(let x=0;x<5;x++)c(d,.59,Yt-4.95+x*1.2,.064,1.18,.062,9536179);continue}if(d===-7.67){for(let x=0;x<5;x++)c(d,.26+x*.22,(32.55+Yt)/2,.068,.048,Yt-32.55,9536179);for(let x=0;32.58+x*1.15<Yt;x++)c(d,.59,32.58+x*1.15,.064,1.18,.062,9536179);continue}if(o===1||o===2)continue;let u=34.37,m=o===2||o===3?$s.front:f-.14;for(let x=0;x<5;x++)c(d,.26+x*.22,(u+m)/2,.068,.048,m-u,9536179);for(let x=u;x<m;x+=1.16)c(d,.59,x,.064,1.18,.062,9536179)}if(o===2){for(let d=0;d<15;d++)c(-4.62,.007,34.86+d*.29,9.75,.012,.009,7236973);for(let d=0;d<33;d++)c(-9.46+d*.29,.007,37.02,.009,.012,4.28,7236973);c(-4.64,3.33,37,9.62,.22,4.46,13946820);for(let d of[-7.87,-4.31,-.14])c(d,3.07,37,.36,.47,4.36,10262928);c(-7.91,1.71,35.13,.11,3.36,.11,9647412),c(-7.91,3.11,36.88,.11,.11,3.52,9647412)}if(o===1){c(-4.8,.22,f-.08,10.26,.44,.16,10262928);for(let d of[.53,.8,1.08])c(-4.8,d,f-.08,10.26,.045,.052,5720684);for(let d=0;d<=9;d++)c(-9.83+d*1.12,.76,f-.08,.052,.67,.055,5720684);for(let d of[-6.65,-.06])c(d,-.26,(f+vi)/2,.48,.52,vi-f,10262928);c(-4.85,-.25,f,10.45,.5,.46,10262928);for(let d=0;d<4;d++)c(-4.9,.06+d*.044,vi-.26,10.4,.032,.04,5327945)}if(c((h-7.3)/2,-.095,31.92,-7.3-h,.19,4.04,5790561),o!==2){let d=h,u=-7.32,m=(d+u)/2;c(m,.27,29.99,u-d,.54,.2,10262928),c(m,.54,29.99,u-d,.05,.25,14209730);for(let x=0;x<4;x++)c(m,.71+.17*x,29.99,u-d,.046,.055,9536179);for(let x=0;x<=3;x++)c(d+x*(u-d)/3,.89,29.99,.06,.71,.06,9536179);c(d,.27,30.82,.18,.54,1.72,10262928);for(let x=0;x<4;x++)c(d,.71+.17*x,30.82,.055,.046,1.72,9536179);c(d,.89,31.65,.06,.71,.06,9536179)}if(o===2){c(-9.07,3.34,31.92,3.35,.24,4.12,10262928),c(-9.07,.29,29.91,3.35,.58,.15,10262928);for(let d=0;d<3;d++)c(-9.07,.68+d*.21,29.91,3.35,.05,.05,5787989);c(-9.07,3.07,32.1,3.35,.38,.33,10262928)}if(o===1&&y1(c),o===2&&v1(c),o===3&&S1(c,16.8,t.east.right),o<4){if(v_(c,o),o===1){c(15.52,1.18,37.06,.15,2.36,.69,7367009),c(15.54,1.16,35.68,.08,1.69,1.67,11836843);for(let d=0;d<4;d++)for(let u=0;u<4;u++)c(15.47,.56+u*.39,35.11+d*.39,.05,.31,.3,(d+u)%2?15129293:11103894)}else if(o===2){c(13.6,.006,37.94,4.37,.012,2.42,8947584);for(let d=-5;d<=5;d++)c(15.13+d*.06,.73,37.54,.061,.047,2*Math.sqrt(.115-d*d*.0036),4739404);c(15.13,.37,37.54,.06,.72,.06,11646651);for(let d of[37.01,38.11]){c(15.14,.44,d,.48,.056,.41,11371606);for(let u=0;u<5;u++)c(15.34,.69,d-.18+u*.09,.042,.46,.034,11241819);c(15.34,.92,d,.045,.04,.44,11371606);for(let u of[-.17,.17])for(let m of[-.15,.15])c(15.14+u,.22,d+m,.036,.44,.04,11646651)}for(let d of[35,37.32,38.08]){c(15.64,1.23,d,.055,.78,.52,d===37.32?4470833:14670786);for(let u=0;u<6;u++)c(15.6,1.47-u*.095,d,.02,.018,.35,d===37.32?14800826:8483432)}}}for(let d of[-45,-21,21,35]){if(o===3&&d>0||o===2&&d===-45)continue;let u=(d<0?t.west:t.east).north+.17;if(o===1||o===3){c(d-1.14,.2,u,.44,.4,.42,9786937);for(let m=0;m<6;m++)c(d-1.14+Math.sin(m)*.16,.47+m*.043,u+Math.cos(m)*.14,.15,.25,.14,m%2?4616776:6524229)}c(d,.81,u,1.62,.14,.63,10262928),c(d,.89,u,1.45,.035,.46,4936016),c(d,1.1,u-.29,1.62,.54,.1,10262928);for(let m of[-1,1])c(d+m*.73,.4,u,.11,.8,.6,10262928),c(d+m*.4,1.21,u-.15,.043,.045,.26,11646651),c(d+m*.4,1.17,u-.03,.044,.105,.044,11646651);c(d+1.65,.019,u+1.12,.27,.02,2.32,12434096),c(d+2.24,.72,u+2.17,.47,1.16,.19,14012865),c(d+2.24,1.02,u+2.06,.12,.12,.04,11417894)}}}function y_(e){let s=ke;for(let r of[-1,1]){let a=-3.56+r*1.43;e(a,1.58,34.96,.49,3.16,.46,10065293);for(let o=1;o<=5;o++)e(a,.51*o,35.195,.49,.014,.014,6841438)}e(-3.56,2.71,34.98,2.42,.72,.45,10065293),e(-3.56,.018,34.99,2.54,.025,.39,12235428),e(-4.65,.006,36.98,9.5,.012,4.34,3750720);for(let r=0;r<34;r++)e(-.18-r*.28,.014,36.98,.009,.004,4.34,5592922);for(let r=0;r<16;r++)e(-4.65,.014,Yt+.08+r*.28,9.5,.004,.009,5592922);e(.12,.015,Ne,.5,.025,ds,12235428),e(.2,2.81,(Yt+s)/2,.48,1.08,s-Yt+.4,10065293),e(-3.16,3.12,s-.04,6.86,.48,.37,10065293),e(-4.45,3.43,37.01,9.46,.18,4.45,12959925);for(let r of[-6.7,-1.8])e(r,3.09,36.96,.39,.56,4.36,10065293),e(r+1.22,3.26,37.04,1.34,.09,.17,16774881);for(let r=0;r<3;r++)e(-4.08,2.84,s-.45-r*.13,8.51,.072,.072,6711138);m1(e,s),e(-4.43,.94,s-.43,.45,1.4,.8,11774870),e(-4.19,.94,s-.43,.038,1.26,.72,14011833);for(let r=0;r<3;r++)e(-4.161,1.48,s-.65+r*.2,.039,.075,.075,14034981),e(-4.16,1.15-r*.09,s-.43,.027,.045,.23,7295042);e(-4.46,.57,s-.94,.13,1.14,.13,10761265),e(-4.37,.12,s-.42,.72,.24,.81,4539974),e(-8.04,1.66,37.04,.24,3.32,2.07,10065293);for(let r=0;r<7;r++)for(let a=0;a<9;a++)e(-7.82,.2+.19*a,36.11+.27*r,.25,.18,.258,7695970),e(-7.68,.21+.19*a,36.11+.27*r,.035,.054,.13,13419955);e(-7.79,2.37,37,.1,.96,1.97,10332329),e(-7.46,1.41,38.04,.94,2.82,.1,12243919);for(let r=0;r<7;r++)e(-7.86+r*.13,1.86,37.97,.029,1.84,.045,8948102);e(-7.46,.46,38,.94,.92,.18,10065293),e(-7.44,.96,37.99,1,.068,.25,12235428);for(let r=0;r<4;r++)e(-7.27,1.74+r*.19,37.94,.52,.012,.04,15331822)}function v_(e,t){let r=(Rn+15.82)/2,a=15.82-Rn;e(15.82,1.7,37,.24,3.4,5.52,11380378),e(Rn,2.89,Ne,.56,.86,4.94,11380378),e(r,3.39,36.26,a,.21,6.79,13223096);for(let o of[34.47,36.65,39.31])e(r,3.18,o,a,.37,.27,11380378);e(Rn,.27,34.2,.18,.54,5.06,11380378),e(r,.27,31.71,a,.54,.18,11380378),jp(e,t,Rn,ke,15.82);for(let o=0;o<4;o++)e(Rn,.59+o*.18,34.2,.05,.045,5.06,10129075),e(r,.59+o*.18,31.71,a,.045,.045,10129075);for(let o=0;o<=4;o++)e(Rn,.86,31.71+o*1.24,.052,.64,.052,10129075),e(Rn+o*a/4,.86,31.71,.052,.64,.052,10129075);for(let o of t===2?[35,37.43,39.52]:[35,37.34,39.55])e(15.82-.15,2.36,o,.1,.63,.66,14605004),e(15.82-.22,2.36,o,.06,.54,.55,5792099);if(e(15.57,1.69,38.65,.1,3.38,.095,10303026),t===3){e(11.52,.29,36.06,.24,.58,1.34,11380378);for(let o=0;o<6;o++)e(12.04,.043+o*.082,36.56,.6,.076,.29,12035716);for(let o=0;o<3;o++)e(11.97,.49+o*.094,36.53,.24,.092,.21,10982520);for(let o=0;o<4;o++)e(11.54,.58+.18*o,36.06,.052,.05,1.34,10129075);for(let o=0;o<3;o++){e(11.87,.22,32.13+o*.45,.39,.44,.36,8993329);for(let l=-1;l<=1;l++)e(11.86+.13*l,.57,32.12+o*.45,.17,.31+.08*l,.24,5599300)}for(let o of[12.14,12.48]){e(o,.25,32.04,.27,.5,.28,o>12.3?9253936:6574915),e(o,.89,32.04,.036,1.1,.036,6705977);for(let l=0;l<9;l++)e(o+.13*Math.sin(l*2),.55+l*.112,32.04+.12*Math.cos(l*2),.21,.12,.19,l%2?4611382:6718292)}for(let o of[12.86,13.21,13.54])e(o,.69,32.12,.031,1.32,.03,8615525),e(o,.076,32.12,.29,.15,.14,5852482);for(let o of[12.49,13.61])e(o,.57,32.08,.04,1.14,.05,8948356);e(13.05,1.16,32.08,1.17,.047,.047,8948356);for(let o=0;o<16;o++)e(Rn+.28*o,.004,35.47,.009,.007,7.23,6118234);for(let o=0;o<26;o++)e(r,.004,31.94+o*.28,a,.007,.009,6118234);e(Rn+.18,.01,Ne,.31,.02,ds,12367015),e(15.28,.2,35.86,.52,.4,1.62,9003077);for(let o=0;o<5;o++){let l=[.32,.58,.24,.39,.51][o];e(15.32,l/2,36.87+o*.38,.34,l,.34,o===1?11102292:13946299);for(let c=-1;c<=1;c++)e(15.32+c*.09,l+.12,36.87+o*.38+c*.06,.16,.2+.09*c+.024*o,.13,5337163)}for(let o of[34.1,35.12]){e(15.28,.32,o,.72,.4,.78,12156760),e(15.23,.54,o,.66,.09,.64,12879709);for(let l of[-.26,.26])for(let c of[-.28,.28])e(15.28+l,.07,o+c,.065,.14,.065,7622199);e(15.55,.76,o,.17,.68,.78,11695955);for(let l of[-.37,.37])e(15.25,.61,o+l,.65,.2,.12,11367251)}e(15.14,.29,34.61,.53,.06,.29,9064755),e(15.14,.16,34.61,.06,.32,.06,9064755),e(15.14,.4,34.61,.27,.16,.24,9911094),e(15.41,1.6,32.1,.64,3.2,.69,11380378),e(16.13,.013,33.32,.48,.021,2.84,12169121)}}function M_(e,t){let n=(i,s,r,a,o,l,c=t)=>e(i,s,Ne+r,a,o,l,c);n(11.46,.52,-3.58,.18,1.04,1.38),n(13.32,.52,-4.24,3.9,1.04,.18),n(15.22,1.69,-.64,.2,3.38,7.36),n(14.46,1.69,2.94,1.52,3.38,.2),n(13.7,1.62,.06,.2,3.24,5.88),n(14.46,.006,1.36,1.34,.012,3.12,8947329),n(13.46,3.25,-.44,4.1,.28,7.73),n(14.52,3.92,.1,.19,1.06,6.55);for(let i of[-3.08,3.28])n(15.63,3.92,i,2.26,1.06,.18);for(let i of[1.6,2.61])n(14.97,4.57,i,.055,.32,.055,12499888);n(14.97,4.73,2.1,.055,.055,1.07,12499888);for(let i of[-3.61,-1.95,-.22,1.54])n(11.33,3.18,i,.42,.16,.09,5785717);n(11.29,3.34,-1.05,.19,.08,5.42,13222061),n(13.51,1.37,-.33,.13,.99,2.76,4736587),n(13.43,1.37,-.33,.04,.87,2.64,9341337);for(let i=0;i<12;i++)n(13.4,1.18+.38*(i%2),-1.39+.42*Math.floor(i/2),.02,.31,.22,i%3?14932412:15263974);n(13.37,1.55,1.34,.091,3.1,.091,11156274),n(13.31,1.45,1.34,.11,.05,.11,5392456),n(13.31,.76,1.78,.26,1.32,.66,13682354);for(let i of[1.6,1.94])n(13.16,1.31,i,.05,.1,.1,11286066);for(let i of[-2.07,.18,2.43]){n(13.54,2.19,i,.12,.57,.56,14605004);for(let s=0;s<5;s++)n(13.46,2+s*.09,i,.04,.034,.46,9670276)}}var ai,ds,Ne,ke,on,Rn,vi,ja,__,qn,yi,Uu,_f,A1=be(()=>{p1();Ya();x1();Nu();Iu();ai=Yt+1.93,ds=2.43,Ne=ai+ds/2,ke=ai+ds,on=.38,Rn=11.4,vi=$s.back,ja=42.97,__=e=>e<4?vi:ja,qn=Rn-on,yi=(Rn+on)/2,Uu=.38+5*9.68/9,_f=e=>on+e*qn/9});function C1(e,t,n,i,s,r){let c=new ni(.227,.019,8,32).rotateX(Math.PI/2),f=new te(1.8,1.06,.027),h=new Gt({color:13556701,transparent:!0,opacity:.21,roughness:.21,depthWrite:!1}),d=(m,x,g,_)=>{let v=x.clone().sub(m),T=m.clone().lerp(x,.5),[p]=i(T.x,T.y,T.z,g,v.length(),g,_);p.compose(T,new Gn().setFromUnitVectors(new O(0,1,0),v.normalize()),new O(g,m.distanceTo(x),g))};for(let{bx:m,bz:x,dir:g,split:_}of e){let v=(b,M,S)=>new O(m+b,M-n,x+g*S),T=(b,M,S,R,E,C,A)=>i(m+b,M-n,x+g*S,R,E,C,A),p=_?-.43:-.88;T(0,1.84,p,.113,3.68,.113,9607318),_||T(0,1.05,p,.195,2.1,.195,g<0&&m>0?3753296:2185352),s(m,x+g*p,.17,.17);let w=new Rt(f,h);w.position.copy(v(0,3.47,1.18)),r.add(w);for(let[b,M,S,R]of[[1.8,1.06,3.47,.052],[.59,.45,3.285,.038]])for(let E of[-1,1])T(E*b/2,S,1.21,R,M+R,.045,15526882),T(0,S+E*M/2,1.21,b,R,.045,15526882);for(let b of[-1,1])d(v(0,3.59,p),v(b*.78,3.95,1.15),.038,9607318),d(v(0,3.59,p),v(b*.78,2.99,1.15),.029,9607318);d(v(0,2.3,p),v(0,3,1.17),.06,_?9607318:2185352),T(0,3.04,1.27,.145,.045,.16,11815977),i(m,3.05-n,x+g*1.51,1,1,1,13978916,c)}let u=e[0].bx;for(let m of[-1,1])i(u+5*m,1.29-n,t,.085,2.58,.085,2185352),s(u+5*m,t,.09,.09);i(u,2.32-n,t,10,.054,.025,15526882);for(let m=0;m<10;m++)i(u,1.37-n+m*.096,t,9.52,.008,.01,5658966);for(let m=0;m<=95;m++)i(u-4.75+m*.1,1.84-n,t,.008,.94,.01,5658966);s(u,t,9.5,.01)}var R1=be(()=>{An()});function P1(e,t,n,i,s,r){let a=document.createElement("canvas");a.width=2048,a.height=256;let o=a.getContext("2d");o.scale(a.width/86.5,a.height/7.9),o.translate(47.5,22),o.fillStyle="#afa18a",o.fillRect(-47.5,-22,86.5,7.9);let l=o.createLinearGradient(-37,0,-27,0);l.addColorStop(0,"#888377"),l.addColorStop(1,"#afa18a"),o.fillStyle=l,o.fillRect(-47.5,-22,20.5,7.9);for(let[E,C,A]of[[-22,1.45,"#978e78"],[-20.55,2.35,"#ab917c"],[-18.2,1.3,"#9c9375"],[-16.9,.6,"#a66555"],[-16.3,1.6,"#9a916f"],[-14.7,.6,"#ae9b87"]])o.fillStyle=A,o.fillRect(-25,E,56,C);for(let E=-44;E<39;E+=2)o.fillStyle="#6a655952",o.fillRect(E,-22,.035,3.8);let c=651,f=()=>(c=c*16807%2147483647)/2147483647;for(let E=0;E<32e3;E++)o.fillStyle=E%2?"#52494125":"#ebe4c827",o.fillRect(f()*86.5-47.5,-22+f()*7.9,.04+f()*.13,.07);for(let E of[-44,-31,-26,-20,-12,0,9,18,26,32]){let C=o.createRadialGradient(E,-22,0,E,-22,4);C.addColorStop(0,"#322c20a1"),C.addColorStop(1,"#322c2000"),o.fillStyle=C,o.fillRect(E-4,-22,8,4)}let h=new Je(a);h.colorSpace=Ae,h.anisotropy=8;let d=new qe(86.5,7.9).rotateX(-Math.PI/2),u=d.attributes.position;for(let E=0;E<u.count;E++)u.setY(E,t(-3,u.getZ(E)-18.05));d.computeVertexNormals();let m=new Rt(d,new Gt({map:h}));m.position.set(-4.25,.003,-18.05),m.receiveShadow=!0,e.add(m);let x=new qe(2.1,21.3).rotateX(-Math.PI/2),g=x.attributes.position;for(let E=0;E<g.count;E++)g.setY(E,t(-48.55+g.getX(E),-5));x.computeVertexNormals();let _=new Rt(x,new Gt({color:8946551}));_.position.set(-48.55,.003,-3.45),_.receiveShadow=!0,e.add(_);for(let E of[-44,-31,-20,-12,0,9,18,26])for(let C of[-1,1]){let A=new O(E+C*1.58,6.55+Math.sin(E+C),-21.6+C*.61);s(new O(E===-44?-44.3:E,3.75,E===-44?-22.5:E===-31?-20.42:-22),A,.154),r(A.x,A.y,A.z,1.87)}let v=-31,T=-20.42;for(let E=0;E<24;E++){let C=(E+.5)*Math.PI/24,A=v+2.48*Math.cos(C),k=T+1.58*Math.sin(C),N=.37-t(A,k),[W]=n(A,.37-N/2,k,.39,N,.21,9012603);W.makeRotationY(Math.atan2(-1.58*Math.cos(C),-2.48*Math.sin(C))).scale(new O(.39,N,.21)).setPosition(A,.37-N/2,k),i(A,k,.32,.26)}let p=new Rt(new ue(1,1,.78,40),new Gt({color:5590327}));p.scale.set(2.39,1,1.48),p.position.set(v,-.14,T),p.receiveShadow=!0,e.add(p);for(let E=0;E<8;E++)r(v+1.55*Math.sin(E*2.4),.39,T+.85*Math.cos(E*2.4),.56);i(v,T,4,2.43);let w=-47.03,b=-15.68,M=t(w,b);i(w,b,1.33,1.33),n(w,M+.09,b,1.32,.34,1.32,7433054);let S=new O(w,2.87,b);s(new O(w,M,b),S,.58);for(let E=0;E<14;E++){let C=new O(w+Math.sin(E*2.4)*1.66,5.84+Math.sin(E*1.17)*1.95,b+Math.cos(E*2.4)*1.62);s(S,C,.184),r(C.x,C.y,C.z,1.8)}let R=-18.8;for(let E=0;E<9;E++){let C=-18.1+E*1.05,[A]=n(C,t(C,R)+.125,R,1.035,.18,1.75,E%2?5859714:6649495);if(A.makeRotationX(Math.atan(-t(C,-14.1)/7.9)).scale(new O(1.035,.18,1.75)).setPosition(C,t(C,R)+.125,R),E%2)continue;let k=R+(E%4?.94:-.94),N=t(C,k);for(let W of[-1,1])n(C+W*.47,N+.45,k,.04,.9,.04,9930359);n(C,N+.78,k,.98,.53,.05,13935453),i(C,k,1,.08)}i(-13.9,R,9.46,1.75);for(let[E,C,A,k]of[[-26.65,-19.7,4.35,1.68],[-24.43,-18.75,1.47,.84]]){let N=t(E,C);i(E,C,.34,.34);for(let W of[-1,1]){let z=new O(E+W*.34*k,N+A,C+W*.23);s(new O(E,N,C),z,A*.042),r(z.x,z.y,z.z,k)}}}var I1=be(()=>{An()});function L1(e,t){for(let r=0;r<48;r++)for(let a=0;a<80;a++){if(r>=10&&a>=10)continue;let o=r===4&&a>=4||a===4&&r>=4;e(-84.8+r*.4,.019,61.8-a*.4,.391,.03,.391,o?14857289:[11891812,11250078,12105128,10314325][(r%4<2?0:2)+(a%4<2?0:1)])}for(let r=0;r<8;r++)e(-86-r*1.55,.012,60.2,.8,.02,2.8,15657432);for(let r of[3.45,7.15]){e(-76,r,48,7.2,.45,13,9604999);for(let a=0;a<3;a++)e(-79.5,r+.55+a*.24,48,.05,.045,13,5395543);for(let a=0;a<9;a++)e(-79.5,r+.6,42+a*1.5,.06,1.12,.06,5395543)}for(let r of[-79.3,-73])for(let a of[42,48,54])e(r,3.6,a,.56,7.2,.56,9604999);t(-76,48,7.2,13);for(let r=0;r<2;r++){let a=1.77+r*3.7;e(-76,a,51.6,6.1,3.3,.2,3750198);for(let o=0;o<=23;o++)e(-79+o*.26,a,51.8,.095,3.3,.18,12434096);for(let o=-6;o<=6;o++)e(-76,a+o*.25,51.82,6.12,.092,.15,12434096)}t(-80.15,41,1.7,11),e(-80,3.55,41,1.8,7.1,11,9604999);for(let[r,a]of[[37.5,3.35],[41.45,3.35],[44.85,1.95]]){e(-81,1.44,r,.22,2.88,a,13948366);for(let o=0;o<25;o++)e(-81.12,.08+o*.11,r,.03,.018,a,9606802);e(-81.04,3,r,.22,.28,a,12434096),e(-80.94,4.53,r,.13,2.44,a,3355960);for(let o=.08;o<a;o+=.115)e(-81.04,4.53,r-a/2+o,.055,2.44,.033,12434096);for(let o of[3.5,4.54,5.62])e(-81.05,o,r,.06,.052,a,12434096)}for(let[r,a,o,l,c]of[[-81,52.25,.36,11.5,19],[-75.33,58,11.34,.36,19]]){e(r,.32,a,o,.64,l,9604999);for(let f=0;f<c;f++){let h=(f+.5)/c-.5;e(r+(o>l?o*h:0),1.28,a+(l>o?l*h:0),.29,1.5,.29,9604999)}}for(let r=0;r<3;r++)e(-75.7+r*1.2,1+r*.14,58,1.2,2+r*.28,.42,9604999);e(-74.5,.45,58.53,3.55,.14,.55,12434096);for(let r of[-75.75,-73.25])e(r,.2,58.53,.4,.4,.48,9604999);t(-74.5,58.53,3.55,.55)}function D1(e){e(-99.2-4,6.2,33,8,12.4,12,15194555),e(-99.2-5,7.7,24,8,15.4,6,13158847);for(let r=0;r<4;r++){let a=r*3.08;e(-99.2+.08,a+.52,33,.18,1.04,11.9,11363156);for(let o of[30.21,35.56]){e(-99.2+.04,a+1.91,o,.14,1.66,4.88,7965328);for(let l=0;l<=6;l++)e(-99.2+.15,a+1.91,o+(l-3)*.81,.075,1.69,.055,15194555);e(-99.2+.16,a+2.29,o,.085,.055,4.89,15194555),e(-99.2+.16,a+1.09,o,.22,.1,4.9,15194555)}e(-99.2+.16,a+2.95,33,.28,.18,12,15194555)}for(let r of[27.38,32.88,38.53])e(-99.2+.26,6.24,r,.36,12.48,.42,15194555);e(-99.2+.12,12.87,33,.23,1.15,11.97,11363156),e(-99.2+.2,13.46,33,.38,.13,12,15194555)}var N1=be(()=>{});function U1(){let e=new Ss,t=new te,n=new ue(1,1,1,16),i=new as(1,12,8),s=n.clone().rotateX(Math.PI/2),r=new te,a=new te,o=new Map;function l(y,F,L,B,K,pt,lt,ct=t,Tt=0){ct===t&&[14875108,16775644,16776168,16776931,16382708,16777195].includes(lt)&&(ct=a),ct===t&&[8947587,9472898,6906709,15131355].includes(lt)&&(ct=r);let it=new fe().makeRotationZ(Tt).scale(new O(B,K,pt)).setPosition(y,F,L);o.has(ct)||o.set(ct,[]),o.get(ct).push([it,lt])}let c=8947587,f=15131355,h=10761762,d=6707074,u=4802898,m=13672757,x=4343620,g=9512233,_=58,v=-36,T=_-v,p=(_+v)/2;for(let[y,F]of[[v,-3.73],[-1.71,_]])l(1,-.12,(y+F)/2,20,.24,F-y,c);l(2.5,-.12,-2.72,17,.24,2.02,c),l(-8.455,-.12,-2.72,1.09,.24,2.02,c),l(2.5,6.03,p,17,.23,T,c);for(let[y,F]of[[v,-3.82],[3.82,_]])l(-7.5,6.03,(y+F)/2,3,.23,F-y,c);let w=new Map;function b(y,F,L,B){let K=y+B;if(!w.has(K)){let pt=new $n(F.map(([ct,Tt])=>new yt(ct,Tt))),lt=new Pi(pt,{depth:L,bevelSegments:2,bevelSize:.045,bevelThickness:.07,steps:1});lt.translate(0,0,-L/2),B<0&&lt.rotateY(Math.PI),w.set(K,lt)}return w.get(K)}for(let y of[-18,-23,-28,-33]){for(let L of[-3.38,3.42,7.31])l(L,2.97,y,.63,5.94,.55,f);l(1,5.71,y,20,.4,.48,f);for(let L of[-5.9,5.45])C(L,y-1.34,L>0?-1:1,L<0?u:f);if(C(5.45,y+1.31,-1,3619906),M([-3.38,0,y+.32],[-3.38,5.58,y+.32],.033,g),l(-3.38,1.38,y+.37,.196,.25,.09,h),l(-3.38,1.41,y+.43,.062,.053,.041,16725538,a),y===-28){for(let L of[-.36,.36])M([L,3.8,y],[L,4.8,y],.015,x);l(0,3.7,y,1.08,.25,.12,14875108)}let F=new mi(16773086,13,8);F.position.set(5,3.98,y),e.add(F)}for(let y=-10;y<51;y+=5)l(7.15,2.62,y,7.65,.4,.56,f),y!==0&&l(-6.18,2.69,y,5.46,.31,.53,f);l(7,2.96,(Un+Ks)/2,8,.28,Un-Ks,c),l((11+un)/2,2.96,55.5,11-un,.28,5,c),l(-1.5,2.96,0,9,.28,7.64,8750724),l(11,3,p,.16,6,T,f);for(let[y,F]of[[v,-3.82],[3.82,_]])l(-9,3,(y+F)/2,.16,6,F-y,f);l(1,3,v,20,6,.2,f);for(let y of[2.64,5.63]){l(-4.3,y,0,1.1,.08,.22,16776931);let F=new mi(16776436,8,7);F.position.set(-4.3,y-.11,0),e.add(F)}for(let y=0;y<15;y++)l(-5.91+y*.62,3.104,0,.012,.006,7.5,7829369);for(let y=0;y<13;y++)l(-1.5,3.104,-3.7+y*.62,8.97,.006,.012,7829369);for(let y of[-3.81,3.81]){for(let F=0;F<4;F++)l(-1.5,3.34+F*.25,y,9,.05,.05,d);for(let F=0;F<=8;F++)l(-5.94+F*1.11,3.65,y,.058,1.11,.058,d);for(let F of[1.65,4.55])l(-7.5,F,y,3,3,.17,f)}for(let[y,F]of[[Ks,-3.81],[3.81,Un]]){let L=(y+F)/2;for(let B=0;B<4;B++)l(3.08,3.34+B*.25,L,.031,.031,F-y,4603480);for(let B=y;B<F;B+=1.2)for(let K of[0,.11])l(3.08,3.65,B+K,.036,1.11,.035,4603480);l(3.08,4.21,L,.058,.057,F-y,4274510),l(3.24,2.71,L,.5,.27,F-y,f)}for(let y=-15;y<=50;y+=5){l(2.5,5.76,y,17,.35,.43,f),y!==0&&l(-7.5,5.76,y,3,.35,.43,f);for(let F of[-3.38,3.42])(F>0||y!==0)&&l(F,1.55,F<0&&y===45?44.03:y,.71,3.1,.57,f),y!==0&&y<=Un&&l(F,4.56,y,.68,2.93,.56,f),(F>0||y!==0)&&l(F-Math.sign(F)*.38,1.43,F<0&&y===45?44.03:y,.06,.18,.12,h);if(y<Un&&l(y>=5?9.59:9.98,4.56,y,y>=5?2.82:2,2.92,.48,f),y<=40&&l(7,5.47,y,.23,.06,1.6,16776168),y%10===0&&l(.87,5.46,y,.23,.06,1.6,16776168),y%10===0){let F=new mi(16251135,14,10);F.position.set(3.95,5.38,y),e.add(F)}}l(0,.004,p,3.06,.007,T,11315359);for(let y of[-1.53,1.53])l(y,.011,p,.064,.01,T,13025713);for(let y of[-.85,.85]){l(y,.012,p,.095,.006,T,8552312);for(let F=-14;F<51;F+=3)l(y,.018,F,.25,.009,.15,u)}function M(y,F,L,B){let[K,pt,lt]=y,[ct,Tt,it]=F.map((ot,xt)=>ot-y[xt]),$=Math.hypot(ct,Tt,it);l(K+ct/2,pt+Tt/2,lt+it/2,L,it?L:$,it?$:L,B,it?s:n,ct?Math.PI/2:0)}function S(y,F,L){for(let B=1;B<y.length;B++)M(y[B-1],y[B],F,L),B<y.length-1&&l(...y[B],F*1.12,F*1.12,F*1.12,L,i)}for(let[y,F,L,B]of[[2.06,5.23,.067,g],[2.32,5.19,.047,m],[-1.62,5.35,.029,m]]){M([y,F,v],[y,F,_],L,B);for(let K=-14;K<54;K+=4)M([y,F,K],[y,5.94,K],.012,x),l(y,F,K,L+.018,L+.018,.065,x,s)}for(let y of[-10.34,5.34,15.34]){S([[2.06,5.23,y],[-2.78,5.23,y],[-2.78,4.97,y],[-3.38,4.97,y],[-3.38,0,y]],.044,g);for(let F of[.4,2.28,4.45])l(-3.38,F,y,.064,.06,.064,x,n);l(-3.24,1.51,y,.27,.055,.06,h),l(-3.07,1.51,y,.07,.14,.15,h),l(-3.026,1.51,y,.025,.034,.034,16724002,a)}for(let y of[-8.6,6.44,16.44])S([[-.44,4.96,y],[-2.68,4.96,y],[-2.68,4.54,y],[-8.81,4.54,y],[-8.81,1.14,y],[-8.96,1.14,y]],.031,x),S([[2.32,5.19,y+.15],[2.32,5.04,y+.15],[-1.62,5.04,y+.15],[-1.62,5.35,y+.15]],.026,m),l(-.86,5.04,y+.15,.078,.16,.078,g,n,Math.PI/2);l(0,1.57,v+.14,5.8,3.14,.12,5527381);for(let y of[-2.9,2.9])l(y,2.95,v+.39,.54,5.9,.64,f);for(let y=0;y<18;y++)l(0,.14+y*.17,v+.217,5.28,.025,.045,u);l(0,3.31,v+.29,6.1,.35,.53,f),l(0,3.08,v+.57,1.22,.24,.08,16777194);for(let y of[-10,10,30])l(0,5.12,y,6.9,.29,.47,f),l(0,4.93,y,1,.085,.2,16777195);for(let y of[-6,7])l(y,1.41,_,Math.abs(y)*2-6,2.82,.12,f);l(-4.87,1.42,4.98,2.4,2.84,.53,f),l(-4.57,2.61,3.38,2.86,.42,2.72,f),l(-5.95,1.19,3.24,.08,2.38,2.92,9013889);for(let y of[3.6,4.04])l(-5.87,1.23,y,.1,.28,.17,u),l(-5.85,.56,y,.055,1.12,.054,u);l(-3.91,.145,4.19,.77,.082,.66,2698539);for(let y of[-4.18,-3.64])for(let F of[3.96,4.42])l(y,.071,F,.068,.068,.049,u,s);for(let y of[3.92,4.46])l(-4.24,.52,y,.035,.82,.035,12303801),l(-4.24,.95,y,.048,.06,.052,u);for(let y of[.61,.92])l(-4.24,y,4.19,.033,.033,.56,12106679);for(let y of[3.49,4.15])l(-4.76,.47,y,.3,.94,.3,2106410,n),l(-4.76,.93,y,.324,.08,.324,3421497,n);for(let y of[-4.72,-4.55,-4.41])l(y,.9,3.49,.14,.16,.28,14854697,t,.32);for(let y=0;y<4;y++)l(-4.76,.164+y*.33,2.51,1.19,.321,.82,10987166),l(-4.16,.297+y*.33,2.51,.047,.035,.855,12697528);l(-4.76,1.79,2.51,1.13,.93,.79,11831896),l(-4.185,1.79,2.51,.025,.92,.07,12361850);for(let y=0;y<3;y++)l(-3.84,.038+y*.068,2.46,.51,.066,.51,y===1?h:u);let R=new ue(.052,.185,.72,16);l(-3.84,.56,2.46,1,1,1,15541781,R),l(-3.84,.731,2.46,.096,.088,.096,f,n),l(-5.53,1.4,-4.205,.96,2.8,.88,f);for(let y of[-4.06,-4.34])l(-4.91,.315,y,.107,.62,.107,h,n),l(-4.91,.635,y,.068,.073,.068,u,n),l(-4.91,.7,y,.067,.04,.21,u),l(-4.81,.34,y,.016,.22,.114,15657690);l(-5.028,1.02,-4.2,.04,.39,.14,h);for(let y of[-4.2,5]){let F=y<0?-5.024:-2.995;l(F,1.69,y,.08,.13,.13,h),l(F,1.56,y+.16,.07,.094,.16,11903103)}l(-3.51,1.85,4.69,.37,.49,.04,7511215),l(-2.99,2.61,4.94,.08,.17,.17,u),l(-2.98,2.61,5.16,.09,.13,.12,h);for(let[y,F]of[[v,-3.95],[3.95,_]]){for(let B of[-.55,.55])l(B,4.83,(y+F)/2,.068,.14,F-y,u);for(let B=y+.1;B<F-.05;B+=.42)l(0,4.8,B,1.1,.04,.055,u);for(let B=0;B<6;B++)M([-.49+B*.054,4.86,y],[-.49+B*.054,4.86,F],.024,5398618);M([.33,4.89,y],[.33,4.89,F],.054,g);let L=Math.ceil((F-y)/4);for(let B=0;B<=L;B++){let K=y+.08+B*(F-y-.16)/L;for(let pt of[-.55,.55])l(pt,5.38,K,.029,1.1,.029,u);l(0,4.756,K,1.24,.044,.058,x)}}for(let y of[-3.66,3.66]){l(-1.51,2.62,y,9,.4,.32,f),l(-.12,2.32,y,.73,.19,.13,14875108);for(let F of[-.34,.1])l(F,2.47,y,.022,.18,.023,u)}for(let y of[-1,1]){let F=y*3.28;for(let[B,K]of[[2.43,.026],[2.62,.016]]){let pt=2.49-(B-2.43)*.23;S([[B,2.24,y*4.26],[B,2.24,F],[B,pt,F],[B,pt,0]],K,m);for(let lt of[1.02,2.86])M([B,pt,y*lt],[B,2.84,y*lt],.009,x),l(B,pt,y*lt,.041,.041,.043,x,s)}let L=y*4.65;S([[2.43,2.24,y*4.26],[2.43,2.24,L],[3.16,2.24,L],[3.16,.24,L]],.031,m),S([[-2.53,2.4,0],[-2.53,2.4,F],[-2.53,2.24,F],[-2.53,2.24,y*4.28]],.025,m),M([-2.53,2.24,y*4.28],[2.62,2.24,y*4.28],.023,m);for(let B of[-2.53,2.43])l(B,2.24,y*4.28,.055,.055,.088,g,s)}for(let y of[-2,2]){l(0,2.76,y,1.55,.072,.22,f);for(let L of[-.064,.064])l(0,2.694,y+L,.027,1.48,.027,16775644,n,Math.PI/2);let F=new mi(16775658,9,5);F.position.set(0,2.6,y),e.add(F)}for(let y of[-1,1]){let F=-y;l(y*1.57,.026,3.94,.19,.014,1.85,f);for(let L=0;L<10;L++)l(y*1.57,.026,3.94+F*(.92+L*.09),.94-.09*L,.014,.095,f)}l(5.35,4.46,52.95,1.41,2.74,.42,f),l(6.07,4.15,52.95,.048,.16,.31,15794147),l(8.47,4.45,53.14,.52,2.7,.32,f),l(5.11,4.06,53.23,.036,1.92,.036,h,n),l(5.61,5.02,53.23,.036,1,.036,h,n,Math.PI/2),l(6.11,5.29,53.23,.036,.54,.036,h,n),l(6.11,5.56,49.95,.055,.055,6.56,h,s);for(let[y,F]of[[5.11,5.02],[6.11,5.02],[6.11,5.56]])l(y,F,53.23,.049,.049,.049,h,i);for(let y=0;y<4;y++)l(un,3.29+y*.23,55.59,.042,.042,4.84,d);for(let y=0;y<5;y++)for(let F of[-.04,.04])l(un,3.61,53.26+y*1.16+F,.042,1.02,.043,d);l(un,4.2,55.59,.059,.06,4.84,d),l(un-.16,3.94,55.59,.089,.089,4.84,16741413,s),l(un-.1,5.46,55.61,.21,.79,4.78,f),l(8.58,5.51,55.5,.28,.68,5,f),l(un,3.1,55.61,.15,.07,4.75,f),l(8.21,3.56,53.43,.103,.57,.103,h,n),l(8.21,3.84,53.43,.098,.062,.098,h,i),l(8.21,3.93,53.43,.14,.064,.074,u),l(8.28,4.22,53.317,.11,.28,.025,h),l(8.74,4.43,55.5,.22,2.72,5,f);for(let y=50;y<58;y+=2)l(6.93,5.66,y,.18,.07,1.41,16776418);let E=new mi(15332845,6,9);E.position.set(6.94,5.34,56.5),e.add(E);for(let y=-15;y<51;y+=2.5){for(let F of[-6,6])y>=45||F<0&&(Math.abs(y)<5||y===42.5)||(l(F,.017,y,5.3,.02,.065,f),y<50&&(F>0||y>=5||y<=-7.5)&&l(Math.sign(F)*3.45,.017,y+1.25,.058,.02,2.5,f));y<42.5&&Math.abs(y+1.25)>5&&y%10!==0&&C(-6.14,y+1.25,y===7.5?-1:1,Math.abs(y)<10||y%5?f:5724512),y<45&&y%10!==5&&y!==-5&&y!==-2.5&&y!==-7.5&&C(6.24,y+1.25,-1,y===-10||y===0||y%5?f:4737874)}C(6.24,-1.25,-1,f);for(let[y,F]of[[6.45,"abgcd"],[6.05,"abged"]])for(let[L,B,K]of[["a",-.235,0],["g",0,0],["d",.235,0],["b",-.12,-.13],["c",.12,-.13],["e",.12,.13]])F.includes(L)&&l(-3.751+B,.013,y+K,K?.23:.047,.007,K?.041:.293,12434354);C(-6.14,45.28,1,f),C(-6.14,42.68,1,3487289),l(-6.14,.017,44.03,5.3,.02,.065,f),l(-3.45,.017,45.23,.058,.02,2.4,f),l(-3.45,.017,43.265,.058,.02,1.53,f),l(6,.017,45,5.3,.02,.065,f);function C(y,F,L,B){let K=(pt,lt,ct,Tt,it,$,ot)=>l(y+L*pt,lt,F+ct,Tt,it,$,ot);l(y,0,F,1,1,1,B,b("base",[[-2.14,.36],[-2.13,.84],[-1.88,1.02],[1.13,.97],[2.02,.83],[2.16,.56],[2.08,.31],[-1.85,.28]],1.69,L)),l(y,0,F,1,1,1,1911086,b("glass",[[-1.98,1.03],[-1.61,1.52],[.37,1.49],[1.22,.954]],1.56,L)),K(-.63,1.55,0,2.07,.075,1.62,B),K(2.173,.568,0,.105,.302,1.04,1514526),K(2.236,.49,0,.028,.15,.41,f),K(-2.16,.58,0,.046,.16,.46,f),K(-2.17,.37,0,.05,.11,1.61,u);for(let pt of[-1,1]){K(2.112,.762,pt*.637,.121,.12,.438,15526355),K(2.171,.42,pt*.695,.076,.125,.181,u),K(-2.136,.825,pt*.637,.085,.15,.492,10035497),K(-.42,1.24,pt*.85,.085,.51,.04,2236967),K(1.01,1.04,pt*.956,.19,.115,.18,B);for(let lt of[-1.29,.02])K(lt,.876,pt*.919,.174,.033,.03,10000789);for(let lt of[-1.37,1.35])l(y+L*lt,.32,F+pt*.83,.32,.32,.26,2237222,s),l(y+L*lt,.32,F+pt*.97,.19,.19,.028,9606293,s)}}function A(y,F,L,B,K){let pt=K??[3750728,8409676,11974062,4217459][Math.abs(B)%4],lt=(ct,Tt,it,$,ot,xt,gt)=>l(y+L*ct,Tt+3.1,F+it,$,ot,xt,gt);lt(0,.34,0,1.46,.18,.48,u),l(y-L*.39,3.65,F,.55,.23,.31,pt,i),l(y-L*.31,3.85,F,.52,.095,.286,2237223,i),lt(.54,.63,0,.19,.64,.46,pt),lt(.54,1.03,0,.14,.095,.72,u),lt(.65,.95,0,.09,.14,.21,f);for(let ct of[-1,1])lt(.54,1.18,ct*.29,.022,.34,.024,u),l(y+L*.54,4.46,F+ct*.29,.047,.061,.105,2369062,i),l(y+ct*.57,3.36,F,.26,.26,.15,2434858,s);lt(-.919,.61,0,.055,.105,.36,10890793),lt(-.91,.45,0,.032,.14,.27,14079179),B%3&&(l(y-L*.55,4.105,F,.17,.17,.154,[13223606,u,10579328,15062163][Math.abs(B)%4],i),lt(-.41,1.01,0,.042,.098,.235,4408394))}let k=new Set([8,16,17,23,29,30,31,38]);for(let y=-14;y<=Un;y++)l(9.56,3.114,y,2.6,.016,.045,f),y%5&&y%5!==-1&&y>=-10&&!k.has(y)&&y!==-9&&y!==-8&&A(9.62,y+.5,y%7?1:-1,y),(y>=-10&&y<-4||y>=4&&y<=40)&&(l(4.52,3.114,y,2.4,.016,.045,f),y%5&&y%5!==-1&&y!==32&&y!==31&&A(4.52,y+.5,y%6?-1:1,y+3,y===-9?2049429:void 0));l(8.26,3.113,13,.063,.014,54,f);for(let[y,F]of[[-10,-5],[4,40]])l(5.72,3.113,(y+F)/2,.063,.014,F-y,f);for(let[y,F]of[[Un,Yn],[Yn,Cr]]){let L=(y+F)/2,B=F-y;l((11+un)/2,2.96,L,11-un,.28,B,c),l(un+.1,2.68,L,.35,.31,B,f);for(let pt=0;pt<5;pt++)l(un,3.29+pt*.225,L,.042,.043,B,d);for(let pt=0;pt<=4;pt++){let lt=y+.16+pt*(B-.32)/4;for(let ct of[-.045,.045])l(un,3.64,lt+ct,.039,1.11,.037,d)}let K=y;l(9.59,4.51,K,2.82,2.82,.48,f),l(9.59,5.58,L,2.82,.67,B,f),l(un+.08,5.63,L,.26,.53,B,f),l(6.77,5.58,K,3.3,.59,.46,f)}l(un+.03,4.5,Yn,.92,2.8,.54,f);let N=15951385;for(let y of[3.88,5.18]){let F=un-.075-(y>4?.23:0);l(F,y,(Cr+Yn)/2,.092,.092,Cr-Yn,N,s),l(F,y/2+1.55,Yn+.37,.095,y-3.1,.095,N,n),l(F,y,Yn+.37,.104,.104,.104,N,i);for(let L=0;L<4;L++)l(F,y,Yn+.74+L*1.65,.106,.106,.046,u,s);l(F,3.55,Yn+.37,.1,.34,.1,f,n)}l(un-.39,5.19,(Un+Yn)/2,.087,.087,Yn-Un,N,s),l(un-.39,5.19,Un,.087,.087,.087,N,i),l(un-1.1,5.19,Un,.087,1.42,.087,N,n,Math.PI/2),l(4.43,4.5,Un,2.11,2.79,.48,f),l(5.66,3.42,Un+.24,.124,.63,.124,h,n),l(5.66,3.78,Un+.24,.123,.078,.12,u);for(let[y,F,L]of[[Un+.28,Yn-.28,6],[Yn+.28,Cr-.28,6]]){let B=(F-y)/L;l(8.26,3.113,(y+F)/2,.062,.014,F-y,f);for(let K=0;K<=L;K++)l(9.56,3.114,y+K*B,2.6,.016,.045,f),!(K>=L||K===0||K===L-1||y>Yn&&K===1)&&A(9.62,y+(K+.5)*B,1,41+K,y>Yn&&K===2?14083112:void 0)}for(let y of[-10,5,10,15,20,25,30,35]){l(4.37,4.51,y,1.58,2.82,.48,f);for(let F of[-.11,.11])l(5.21,4.49,y+F,.049,2.78,.049,13869631),l(5.25,4.51,y+F,.085,.155,.13,h),l(5.3,4.51,y+F,.021,.073,.073,10364723)}l(4.31,4.5,-5,2.34,2.8,.49,f),l(4.82,4.23,-4.6,.96,1.76,.32,12433836),l(4.82,4.07,-4.426,.915,1.39,.035,14933968),l(4.82,4.964,-4.426,.915,.295,.035,14078662),l(4.43,4.06,-4.39,.037,.13,.025,u);let W=document.createElement("canvas");W.width=384,W.height=512;let z=W.getContext("2d");z.fillStyle="#732523",z.textAlign="center",z.font="bold 87px sans-serif",z.fillText("\u6D88\u9632\u6813",192,104),z.font="bold 46px sans-serif",z.fillText("HYDRANT",192,160),z.strokeStyle="#8d5547",z.lineWidth=4;for(let y=0;y<3;y++){let F=194+y*94;z.strokeRect(48,F,288,94),z.fillText(String(y+1),88,F+65);for(let L=0;L<3;L++)z.fillRect(139,F+24+L*16,148-17*L,5)}let D=new Je(W);D.colorSpace=Ae;let X=new Rt(new qe(.51,.68),new gn({map:D,transparent:!0}));X.position.set(4.82,4.25,-4.404),e.add(X),l(5.05,4.96,-4.388,.096,.096,.047,9771050,s),l(5.05,4.96,-4.355,.039,.039,.028,u,s);let V=new Rt(new as(.064,12,8),new gn({color:16720181}));V.position.set(4.57,4.96,-4.386),e.add(V);let J=new mi(16717606,.14,.55);J.position.set(4.57,4.96,-4.29),e.add(J);for(let y=0;y<4;y++)for(let F=0;F<5;F++)l(4.77+y*.026,4.91+F*.019,-4.403,.009,.009,.01,u);l(5.38,5.23,-4.65,.037,1.35,.037,h,n),l(5.33,4.57,-4.65,.035,.15,.035,h,n,Math.PI/2),l(5.14,3.3,-4.63,.027,.21,.027,u,n),l(4.93,3.2,-4.63,.029,.47,.029,u,n,Math.PI/2);for(let y of[-.105,.105])l(5.596,3.59,-5+y,.094,.55,.094,h,n),l(5.596,3.86,-5+y,.092,.068,.092,h,i),l(5.596,3.955,-5+y,.16,.043,.048,u),l(5.684,3.62,-5+y,.012,.19,.068,f);l(5.491,4.39,-5,.018,.38,.116,h);let j=new ni(.326,.019,6,24);function G(y,F,L=4.57,B=1){let K=[5404011,14402129,4474705,8552075][F%4];function pt(lt,ct,Tt,it,$,ot=.033){l(L+B*(lt+Tt)/2,3.1+B*(ct+it)/2,y,B*Math.hypot(Tt-lt,it-ct),ot,ot,$,t,Math.atan2(it-ct,Tt-lt))}for(let lt of[-.54,.54]){l(L+B*lt,3.1+B*.345,y,B,B,B,2368297,j);for(let ct=0;ct<6;ct++)l(L+B*lt,3.1+B*.345,y,B*.63,.007,.007,12041143,t,ct*Math.PI/6)}for(let[lt,ct,Tt,it]of[[-.54,.345,-.18,.79],[-.54,.345,0,.31],[0,.31,-.23,.92],[0,.31,.36,.79],[-.18,.79,.36,.79],[.54,.345,.29,1.05]])pt(lt,ct,Tt,it,K);l(L-B*.23,3.1+B*.93,y,.24,.07,.16,u),l(L+B*.29,3.1+B*1.05,y,.045,.042,.53,u)}for(let y=0;y<6;y++)G(-13.48+y*.574,y);for(let y=0;y<3;y++)G(-10.58-y*.62,y+1,9.59);G(-12.49,3,9.03,.72);for(let y=0;y<=6;y++)l(4.43,3.114,-13.8+y*.574,2.55,.015,.032,f);l(5.72,3.113,-12.08,.056,.016,3.45,f),l(5.07,4.51,Ks,.94,2.82,.55,f),l(9.75,4.51,Ks,2.5,2.82,.26,f);for(let[y,F]of[[3.08,4.6],[5.54,8.5]]){for(let L=0;L<5;L++)l((y+F)/2,3.29+L*.22,Ks,F-y,.042,.045,d);for(let L=0;L<=2;L++)l(y+(F-y)*L/2,3.65,Ks,.048,1.1,.055,d)}l(9.69,4.97,-14.62,2.92,.14,.15,c,t,-.69);for(let y of[5.32,5.45])l(6.95,y,-14.43,7.76,.042,.046,14856783);for(let y=0;y<3;y++)l(8.01+y*.98,3.18,-13.86,.16,.15,1.38,8414278);for(let y=0;y<7;y++)l(9,3.277,-14.43+y*.19,2.29,.07,.142,10518610);for(let y=0;y<4;y++){let F=8.24+y*.51,L=-13.78-y%2*.13;l(F,3.46,L,.56,.28,.88,11971997),l(F,3.685,L,.5,.17,.83,13878960,t,.06-y*.04),y!==0&&(l(F,3.96,L,.49,.38,.58,10845004,t,.13-y*.09),l(F,4.16,L,.06,.019,.58,12755574,t,.13-y*.09))}for(let y of[-10,5,15,25,35])l(5.37,3.43,y,.21,.66,.21,h),l(5.37,3.8,y,.13,.1,.14,u),l(5.18,4.31,y,.022,.44,.15,h),l(3.56,4.54,y+.31,.066,2.84,.066,14726224);for(let y of[5.88,8.05])l(y,5.43,13,.075,.084,55,14200654);for(let y=-12.5;y<50;y+=5){l(7,5.5,y,1.58,.055,.56,16382708);let F=new mi(16776688,10,6);F.position.set(7,5.32,y),e.add(F)}let Z=xu(),tt=Z.onBeforeCompile;Z.onBeforeCompile=y=>{tt(y),y.vertexShader=`varying vec3 garagePoint;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 garagePoint=(instanceMatrix*vec4(position,1.)).xyz;`),y.fragmentShader=`varying vec3 garagePoint;
`+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float shade=smoothstep(24.,42.,garagePoint.z)*smoothstep(1.,4.,garagePoint.x)*smoothstep(2.8,3.05,garagePoint.y);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.39,.46,.42),shade);
    // 03:13\u201303:15. Light concrete beyond the B2 doorway.
    float spill=(1.-smoothstep(2.,7.,abs(garagePoint.z+2.72)))*
      (1.-smoothstep(0.,5.,garagePoint.x))*step(-6.01,garagePoint.x)*
      (1.-smoothstep(0.,.03,abs(garagePoint.y)));
    float deep=smoothstep(3.1,7.6,abs(garagePoint.x));
    float lower=1.-smoothstep(1.45,4.65,garagePoint.y);
    float away=smoothstep(3.8,9.,abs(garagePoint.z))*(1.-smoothstep(39.,48.,garagePoint.z));
    float overhead=smoothstep(2.6,4.6,garagePoint.y)*(1.-smoothstep(1.9,4.,garagePoint.x));
    diffuseColor.rgb*=mix(1.,mix(.54,.13,deep),lower*away);
    diffuseColor.rgb*=mix(1.,.51,overhead*away);
    diffuseColor.rgb*=1.-.56*(1.-smoothstep(-33.,-13.,garagePoint.z));
    diffuseColor.rgb*=1.+3.35*spill;`)};for(let[y,F]of o){let L=new os(y,y===r?Z:y===a?new gn({toneMapped:!1}):new Gt,F.length);F.forEach(([B,K],pt)=>{L.setMatrixAt(pt,B);let[lt,ct,Tt]=B.elements.slice(12,15),it=y!==r&&K!==N&&K!==16741413&&lt>3&&ct>=2.95?Math.max(0,Math.min(1,(Tt-25)/11)):0,$=ct>=2.95?.94-.52*it:.64,ot=y!==r&&ct<2.26&&Math.abs(lt)>3.8&&Math.abs(Tt)>5.2,xt=ct<.05&&Math.abs(lt)<1.7&&B.elements[10]>40,gt=y===a?1.35:xt?.33:ot?.21:ct===2.96?.87:$*(1-.18*Math.abs(lt)/8+.06*Math.cos(Tt*1.25));L.setColorAt(pt,new jt(K).multiplyScalar(gt))}),L.castShadow=L.receiveShadow=!0,e.add(L)}return e}function F1(e,t,n){if(e===-1&&-t>Un-.58&&-t<Cr+.58){let i=n-6,s=-t;return s>Cr-.58?i>6.48&&i<7.76:Math.abs(s-Un)<.58?i>6.16&&i<7.83:Math.abs(s-Yn)<.63?i>5.98&&i<7.83:i>un+.36&&i<8.02}return e===-1&&t>12.1&&t<=13.1&&n>14.04||e===-1&&t>13.1&&(n>13.51||t>14.16&&n<11.88)||e===-1&&t>4.42&&t<5.58&&n<=12.04?!1:e===-1&&t<-Cr-.58&&t>-57.55?n>un+6.36&&n<14.19:e===-1&&t<-4.4&&Math.abs(t-5*Math.round(t/5))<.58&&n>=13.83?!1:e===-1?Math.abs(t)<3.39&&n>0&&n<13.65||t>-58.3&&t<-Ks-.38&&n>(t<-51?12.44:11.84)&&n<14.26:Math.abs(t)<2.06&&n<.72||t<-1.76&&n<2.78||t<-3.05&&n<3.5?!1:Math.abs(t)<3.39&&n>0&&n<8.54||t>-46.8&&t<34.9&&n>3.5&&n<8.54}var Ks,Cr,Yn,Un,un,O1=be(()=>{So();An();Ks=-14.79,Cr=53,Yn=46.5,Un=40,un=4.82});function z1(e,t){return e<46||e>48.2?!1:!!(e<46.94&&Rr.some(n=>Math.abs(t-n)<1.39)||e>47.32&&B1.some(n=>Math.abs(t-n)<1.41)||e>47.35&&Math.abs(t-14.2)<.62)}function k1(e,t){let o=(f,h,d,u,m,x,g)=>e(f,t+h,d,u,m,x,g),c=3.5633333333333335;for(let f=0;f<15;f++){let h=-25.45+(f+.5)*c;o(48.18,1.37,h,.18,2.74,c,14933970),o(48,.06,h,.22,.12,c,3683895),o(48.032,1.65,h,.1,1.35,c-.34,5398880),o(47.97,.96,h,.28,.062,c-.34,14933970);for(let u=0;u<5;u++)o(47.96,1.65,h+(u-2)*(c-.34)/4,.065,1.36,.042,12567228);for(let u of[1,2.03,2.31])o(47.95,u,h,.06,.04,c-.34,12567228);for(let u=1;u<=9;u++)o(48.083,.115+u*.086,h,.017,.009,c,7829103);for(let u=-5;u<=5;u++)o(48.081,.51,h+u*.316,.019,.81,.01,7829103);let d=h-c/2;o(47.95,1.37,d,.45,2.74,.39,14933970),o(47.95,.062,d,.47,.124,.41,3683895);for(let u=1;u<=7;u++)o(47.718,.12+u*.35,d,.016,.009,.4,7829103);for(let u=-2;u<=2;u++)o(47.718,1.42,d+u*.074,.016,2.56,.009,7829103);for(let u of[-1,1])for(let m=0;m<6;m++)o(47.76+m*.075,1.42,d+u*.198,.009,2.56,.01,7829103);o(47.08,2.64,d,2.19,.28,.32,14933970),o(47.11,2.74,h,.19,.065,1.12,16776173),(f===2||f===13)&&(o(47.69,.4,d,.12,.56,.16,11482161),o(47.69,.57,d,.13,.13,.17,3683895),o(47.706,1.47,d,.028,.42,.15,11612720))}for(let[f,h]of[[-25.45,Rr[0]-1.06],[Rr[0]+1.06,Rr[1]-1.06],[Rr[1]+1.06,28.1]]){let d=(f+h)/2,u=h-f;o(46.05,.36,d,.16,.72,u,14933970);for(let x=1;x<9;x++)o(46.136,x*.083,d,.015,.008,u,7829103);for(let x=f+.16;x<h;x+=.34)o(46.136,.36,x,.015,.72,.009,7829103);for(let x of[.87,1.17])o(46.05,x,d,.053,.05,u,12567228);let m=Math.ceil(u/1.28);for(let x=0;x<=m;x++)o(46.05,.95,f+x*u/m,.045,.46,.045,12567228)}for(let f of Rr){o(46.1,.625,f,.14,1.25,2.12,10262928),o(46.37,.58,f,.56,.13,2.12,10262928),o(46.37,.65,f,.43,.022,1.89,4868421),o(46.62,.72,f,.1,.29,2.12,10262928);for(let h of[-1,1]){o(46.36,.64,f+h,.63,1.28,.12,10262928);let d=f+h*.54;o(46.19,1.19,d,.037,.23,.037,4610668),o(46.13,1.3,d,.15,.034,.034,12567228),o(46.29,1.09,d,.22,.048,.046,12567228),o(46.4,1.055,d,.045,.089,.045,12567228),o(46.24,1.16,d,.028,.029,.136,5861495),o(46.24,1.126,d,.028,.078,.028,12567228)}o(46.182,1.11,f,.024,.16,.39,6524569)}for(let f of B1){o(47.8,.77,f,.49,.049,2.04,11250080),o(47.8,.706,f,.4,.076,1.97,3683895);for(let h of[-1,1])for(let d of[47.61,47.99])o(d,.35,f+h*.88,.039,.7,.039,3683895)}o(47.81,.46,14.2,.41,.055,.48,10385741),o(48,.73,14.2,.046,.51,.48,10385741);for(let f of[47.65,47.98])for(let h of[14.02,14.38])o(f,.22,h,.033,.44,.033,3683895);o(46.1,2.67,1.33,.25,.2,53.55,14933970);for(let f=-24;f<28;f+=3.56){let h=Rr.find(u=>Math.abs(u-f)<1.15),d=h===void 0?f:h+Math.sign(f-h)*1.18;o(46.12,1.36,d,.112,2.72,.13,14933970)}for(let f=0;f<10;f++)o(46.1,1.96+.063*f,12.57,.142,.041,30.92,12960693)}var Rr,B1,G1=be(()=>{Rr=[-5.6,22.65],B1=[-5.6,22.65,28.87]});function Fu(e,t){return t>-33.9&&t<-32.38&&e>7.18&&e<12.22?!0:e>7.18&&e<10.44&&t>=-32.38&&t<-30.21}function H1(e,t){let n=(h,d,u,m,x,g,_,v)=>e(h,d+t,u,m,x,g,_,v);n(9.27,-.11,-30.99,4.94,.22,6.62,12433316),n(9.27,2.87,-30.99,4.94,.15,6.62,15394264),n(12.88,.015,Ja,2.28,.03,.14,10857128),n(12.88,2.55,Ja,2.28,.44,.18,15394264),n(12.88,.004,-30.875,2.28,.008,6.39,12433316);for(let h of[11.79,13.96])n(h,1.24,Ja,.1,2.48,.16,3750974);n(14.01,2.46,-31.01,.12,.72,6.72,15394264),n(11.76,2.46,-35.47,.14,.72,2.65,15394264),n(14.01,2.46,-35.47,.14,.72,2.65,15394264),n(12.88,2.53,-27.69,2.3,.54,.18,13748911),n(13.97,1.36,-27.82,.16,2.72,.26,13748911),n(12.88,.012,Ja-.58,2.28,.024,1.01,5460820),n(12.88,.032,Ja,2.26,.035,.115,10857128),n(9.21,.36,-27.77,4.82,.72,.16,13748911),n(9.21,.74,-27.8,4.82,.05,.27,15394264);for(let h=0;h<=6;h++)n(6.83+h*.79,1.73,-27.77,.055,2.08,.1,10857128);for(let h of[1.92,2.66])n(9.21,h,-27.77,4.82,.055,.1,10857128);n(8.95,.76,-28.55,3.36,.075,.76,8477758);for(let h of[7.46,10.44])n(h,.36,-28.55,.065,.72,.59,3750974);for(let h of[7.88,8.95,10.02]){n(h,.45,-29.28,.47,.06,.43,13476683),n(h,.72,-29.49,.47,.45,.055,13476683);for(let d of[-1,1])for(let u of[-1,1])n(h+d*.18,.22,-29.28+u*.17,.032,.44,.032,3750974)}n(9.15,2.74,-31.15,1.36,.08,.21,16775132),n(11.03,.24,-31.04,.86,.48,1.94,8477758),n(11.03,.49,-31.04,.9,.04,1.97,15394264);let l=-32.05,c=4.32,f=c/5;for(let h of[l,l+c])n(11.65,1.36,h,.57,2.72,.11,13748911);for(let h of[.055,2.65])n(11.65,h,l+c/2,.54,.11,c,8477758);for(let h of[-1,1]){let d=new te(1,.046,Math.SQRT2).rotateX(h*Math.PI/4);for(let u=0;u<5;u++)for(let m=0;m<3;m++){if((m+u)%2!==(h>0?0:1))continue;let x=.06+(m+.5)*f,g=l+(u+.5)*f;n(11.64,x,g,.51,f+.03,f+.03,8477758,d),n(11.91,x,g,.032,f+.03,f+.03,15394264,d)}}n(11.75,1.38,-26.57,.16,2.76,2.24,13748911),n(11.94,2.54,-26.56,.48,.51,2.22,13748911),n(12.88,.007,-27.63,2.26,.014,.09,11314839),n(12.71,.375,-25.51,2.8,.75,.18,13748911);for(let h=1;h<9;h++)n(12.71,h*.077,-25.606,2.8,.008,.014,6841947);for(let h=0;h<8;h++)n(11.38+h*.36,.35,-25.606,.009,.7,.014,6841947);for(let h of[11.4,12.78,14.03])n(h,.95,-25.51,.042,.5,.045,10857128);for(let h of[.85,1.19])n(12.66,h,-25.49,2.7,.052,.071,10857128)}var V1,Ja,W1=be(()=>{An();V1=[6.8,11.75,12.4,15.24,-34.3,-27.68],Ja=-34.14});function Z1(e,t){return Fu(e,t)?!0:e<12.19&&e>11.74&&t>-32.38&&t<-27.45||t>-26.2&&t<-25.4&&Y1.some(n=>Math.abs(e-n)<1.02)||Math.abs(e-q1)<1.32&&t>-26.44&&t<-25.4||z1(e,t)?!1:e>39.42&&e<47.8&&t>32.6&&t<34.18||e>44.18&&e<45.7&&t>28.45&&t<33.36||e>44.18&&e<47.82&&t>28.45&&t<29.59?!0:X1.slice(0,3).some(([n,i,s,r])=>e>n+.32&&e<i-.32&&t>s+.32&&t<r-.32)}function j1(e,t){return Fu(e,t)?Ou:e<11.74||t>=Qs?0:t<=28.1||e>=46.04?Ou:e<43.84?0:Pr*Math.min(Ir,Math.ceil((Qs-t)/vf))}function J1(e,t,n=[]){let i=X1.map(([s,r,a,o],l)=>[s,r,11.08,l===4?14.18:15.24,a,o]);i.push(V1,[48.16,48.35,12.45,15.24,-25.45,28.1],...n),i.push([43.9,46.05,13.17,14.92,-24.9,27.8],[48.16,53.2,11.08,14.18,32.28,34.56],[41.2,43.84,12.28,16.6,28.1,29.88],[46.04,48.17,12.42,15.18,30.04,32.28]),Mf(e,t,i)}function Mf(e,t,n){let i=Math.min(...n.map(r=>r[2])),s=Math.max(...n.map(r=>r[3]));for(let r of t){let a=e.get(r);if(!a)continue;let o=[];for(let l of a){let[c,f]=l,h=c.elements;if(h[1]||h[2]||h[4]||h[6]||h[8]||h[9]||h[13]+h[5]/2<=i||h[13]-h[5]/2>=s){o.push(l);continue}let d=[[h[12]-h[0]/2,h[12]+h[0]/2,h[13]-h[5]/2,h[13]+h[5]/2,h[14]-h[10]/2,h[14]+h[10]/2]],u=d[0];for(let m of n){let x=[];for(let g of d){if([0,2,4].some(v=>g[v]>=m[v+1]||g[v+1]<=m[v])){x.push(g);continue}let _=g.slice();for(let v of[0,2,4]){if(_[v]<m[v]){let T=_.slice();T[v+1]=_[v]=m[v],x.push(T)}if(_[v+1]>m[v+1]){let T=_.slice();T[v]=_[v+1]=m[v+1],x.push(T)}}}d=x}for(let m of d){if(m===u){o.push(l);continue}let[x,g,_,v,T,p]=m;Math.min(g-x,v-_,p-T)>.001&&o.push([new fe().makeScale(g-x,v-_,p-T).setPosition((x+g)/2,(_+v)/2,(T+p)/2),f])}}e.set(r,o)}}function $1(e){function i(s,r,a,o,l){e((s+r)/2,l-.11,(a+o)/2,r-s,.22,o-a,9604741),e((s+r)/2,l+2.87,(a+o)/2,r-s,.15,o-a,14209730)}i(11.74,14.02,-52,-27.68,Oe),i(11.74,48.17,-27.68,-25.45,Oe),i(46.04,48.17,-25.45,30.04,Oe),i(39.1,48.17,Qs,34.56,11.1),H1(e,Oe),S_(e),w_(e);for(let[s,r]of[[14,19.82],[21.78,28.9],[32.7,46.05]]){let a=r-s,o=Math.ceil(a/1.14),l=(s+r)/2;for(let c=0;c<=o;c++)e(s+c*a/o,Oe+.965,-25.5,.044,.45,.044,11646651);for(let c of[.86,1.18])e(l,Oe+c,-25.5,a,.052,.062,11646651)}e(30.025,Oe+.37,-25.49,32.05,.74,.17,14209730),e(30.025,Oe+.754,-25.49,32.05,.028,.194,15261899),e(46.05,Oe+.36,-25.2,.16,.72,.55,14209730);for(let s of[.88,1.19])e(46.05,Oe+s,-25.21,.068,.054,.62,11646651);k1(e,Oe);for(let s=-50;s<-34.5;s+=3.45){e(12.88,Oe+2.41,s,1.18,.06,.2,16119015);for(let r of[11.76,14])e(r,Oe+1.28,s,.055,2.56,.12,11646651)}}function S_(e){let t=(o,l,c,f,h,d,u)=>e(o,Oe+l,c,f,h,d,u);for(let o=16;o<46;o+=5.9){t(o,2.63,-26.56,.34,.35,2.24,14933452),t(o,2.52,-27.63,5.9,.58,.16,14933452),t(o,2.61,-25.5,5.9,.4,.18,14933452),t(o,1.35,-27.53,.42,2.7,.26,14933452),t(o,.075,-27.53,.44,.15,.29,4540745);for(let l=1;l<22;l++)t(o,.12*l,-27.391,.42,.007,.013,10065548);t(o+2.9,2.76,-26.55,1.25,.08,.18,16775906)}for(let o=1;o<10;o++)t(30.025,.077*o,-25.582,32.05,.009,.012,10065548);for(let o=0;o<90;o++)t(14+.355*o,.37,-25.582,.009,.74,.012,10065548);for(let o of[.9,2.39])t(30.8,o,-25.52,3.8,.29,.23,14933452);for(let o of[-1,1]){t(30.8+o*1.67,1.65,-25.52,.46,1.24,.23,14933452);for(let l=0;l<16;l++){let f=.32*(l+.5)/16,h=.32-Math.sqrt(.32*.32-f*f);for(let d of[-1,1])t(30.8+o*(1.44-.32+f),1.645+d*(.6-h/2),-25.52,.32/16,h,.23,14933452)}}let a=q1;t(a,.78,-25.86,1.96,.12,.64,10065548),t(a,.85,-25.86,1.73,.035,.48,4540745),t(a,1.03,-25.56,1.96,.53,.13,10065548);for(let o of[-1,1])t(a+o*.94,.65,-25.85,.11,1.3,.66,10065548),t(a+o*.43,1.12,-25.75,.047,.05,.26,11515574),t(a+o*.43,1.08,-25.88,.05,.11,.045,11515574);for(let o of Y1){for(let l of[.37,.54,.72])t(o,l,-25.9,1.39,.024,.026,11515574);for(let l of[0,.14,.28])t(o,.37,-25.9+l,1.39,.022,.026,11515574);for(let l of[-.68,0,.68]){t(o+l,.55,-25.9,.028,.38,.027,11515574);for(let c of[.37,.72])t(o+l,c,-25.74,.025,.028,.34,11515574)}if(o===33.6)for(let l=-2;l<=2;l++)t(o+l*.26,.54,-25.74,.235,.3,.23,9849906),t(o+l*.26,.73,-25.74,.24,.16,.21,5268788)}t(48,1.27,-26.55,.12,2.54,2.12,3624018);for(let o of[-27.54,-26.58,-26.49,-25.54])t(47.91,1.25,o,.07,2.5,.064,11515574);for(let o of[.1,1.01,2.46])t(47.91,o,-26.54,.07,.08,2.05,11515574);for(let o of[-26.69,-26.39])t(47.85,1.13,o,.06,.34,.035,4540745)}function w_(e){e(43.85,11.11,33.42,9.5,.02,2.25,4736844);for(let o=0;o<33;o++)e(39.23+o*.28,11.123,33.42,.008,.004,2.25,7829113);for(let o=0;o<8;o++)e(43.85,11.123,32.42+o*.28,9.5,.004,.008,7829113);e(40.5,11.13,33.42,.53,.018,2.25,12434096),e(43.53,12.6,32.15,.6,3,.46,10262928),e(43.43,12.63,34.64,9.78,3.06,.19,10262928),e(46.09,13.21,31.14,.14,4.22,2.32,15263455),e(47.12,12.59,32.18,2.11,3.03,.19,15263455),e(50.68,11.04,33.42,5.06,.12,2.28,2697517);for(let o of[32.22,34.62])e(50.68,12.63,o,5.06,3.1,.12,8552311);e(50.68,14.17,33.42,5.06,.1,2.28,10262928),e(53.16,12.64,33.42,.08,3.1,2.28,3684411);for(let o=0;o<9;o++)e(50.82+o*.27,11.16+o*.15,33.42,.27,.16,2.12,6447713);for(let o of[41.75,42.44])e(o,11.96,32.31,.62,1.68,.58,11646651),e(o,12.25,32.61,.47,.68,.025,3618876),e(o,12.31,32.66,.081,.19,.11,11646651),e(o,11.91,32.68,.47,.046,.21,2697517),e(o,12.65,32.63,.19,.048,.033,11679054);e(45.24,12.54,34.47,.12,2.88,.12,11544624),e(44.72,12.51,34.46,.72,.93,.16,14867405);for(let o of[44.52,44.83])e(o,12.82,34.36,.086,.086,.04,13580598);e(43.76,13.34,31.04,.15,4.48,2.34,10262928);for(let o=0;o<6;o++)e(43.84,11.44+o*.58,31.04,.012,.014,2.33,7499624);for(let o of[30.07,31.91])e(43.9,11.99+(32-o)*.5,o,.16,.06,.056,11646651);e(43.88,12,32.24,.18,.055,.06,11646651),e(43.96,12,32.14,.06,.056,.25,11646651);for(let o of[43.32,46.9]){e(o,12.31,34.48,1.58,2.39,.09,11646651);for(let l=0;l<18;l++)e(o-.71+l*.083,12.34,34.42,.076,2.17,.045,l%2?9602420:11773077);e(o,12.41,34.38,1.59,.056,.053,11646651),e(o,12.27,34.38,.061,2.31,.054,11646651)}for(let o of[12.15,12.49,12.93])e(45.24,o,34.38,.16,.08,.18,10761769);e(44.94,12.21,34.34,.26,.22,.032,15591131),e(bo,ps-.12,(28.1+yf)/2,2.2,.24,yf-28.1,10262928),e(bo,15.24,30.26,2.2,.17,4.32,15263455);for(let o=0;o<Ir;o++){let l=Qs-vf*(o+.5),c=11.1+(o+1)*Pr;e(bo,c-.12,l,2.2,.24,vf,10262928),e(bo,c+.003,l+.125,2.18,.007,.029,12434096)}let r=Qs-yf,a=new ue(.029,.029,Math.hypot(r,Pr*Ir),12);a.rotateX(-Math.atan2(r,Pr*Ir)),e(43.96,(11.1+ps)/2+.91,(Qs+yf)/2,1,1,1,7566969,a);for(let o of[30.07,31.91])e(43.96,12.01+(Qs-o)*.5,o,.05,.12,.05,11646651);e(43.86,12.23,31.84,.045,.13,.16,14601641),e(bo,ps+.18,28.15,2.2,.36,.15,10262928);for(let o=0;o<4;o++)e(bo,ps+.47+o*.2,28.15,2.2,.047,.05,11646651);for(let o of[43.92,45,46])e(o,ps+.72,28.15,.046,.76,.046,11646651);e(46.035,ps+.075,29.06,.055,.15,1.79,10262928),e(46.04,Oe+.005,29.06,.055,.015,1.79,11646651);for(let o=0;o<13;o++)e(46.09,Oe+1.83+o*.064,26.04,.13,.039,4.06,13092024);e(46.09,Oe+1.38,28.045,.13,2.76,.114,15263455),e(46.09,Oe+2.16,26.04,.15,.85,.068,15263455),e(47.91,Oe+1.38,28.03,.46,2.76,.39,15263455),e(47.91,Oe+.063,28.03,.49,.126,.41,2697517);for(let o=0;o<8;o++)e(47.675,Oe+.2+o*.35,28.03,.016,.009,.39,8157555);for(let o=0;o<5;o++)e(47.674,Oe+1.41,27.88+o*.075,.016,2.56,.009,8157555);for(let o=0;o<10;o++)e(48.062,Oe+.07+o*.088,29.17,.022,.008,1.78,8157555);for(let o=0;o<7;o++){let l=43.69-o*.3,c=ps+Pr*(o+1);e(l,c-.12,28.99,.3,.24,1.78,10262928);for(let f of[28.16,29.81]){e(l,c+.2,f,.31,.54,.12,10262928);for(let h=0;h<4;h++)e(l+.115-h*.075,c+.95+h*.0375,f,.087,.06,.055,11646651)}}e(42.57,14.04,29.89,2.67,3.47,.16,10262928);for(let o=0;o<5;o++)e(42.57,12.42+o*.57,29.802,2.67,.015,.02,7695976);e(43.84,13.19,29.96,.22,.06,.06,11646651),e(43.92,13.19,29.87,.057,.055,.18,11646651),e(41.47,ps+.93,28.98,.62,.24,1.82,10262928),e(41.21,ps+1.27,28.98,.12,.44,1.82,10262928);for(let o=0;o<3;o++)e(41.21,ps+1.59+o*.22,28.98,.05,.05,1.82,11646651);e(48.15,Oe+1.33,29.07,.16,2.66,1.94,15263455),e(48.04,Oe+1.65,29.07,.1,1.36,1.84,5859689);for(let o of[28.18,29.07,29.96])e(47.97,Oe+1.65,o,.06,1.38,.044,11646651);e(47.12,Oe+.006,1.17,1.93,.011,55.35,10262928)}var bo,Qs,Ir,vf,Pr,yf,ps,Ou,Oe,X1,q1,Y1,K1=be(()=>{G1();W1();An();bo=44.94,Qs=32.28,Ir=8,vf=.3,Pr=.15,yf=Qs-Ir*vf,ps=11.1+Ir*Pr,Ou=(Ir+1)*Pr,Oe=11.1+Ou,X1=[[11.74,14.02,-52,-25.45],[11.74,48.17,-27.68,-25.45],[46.04,48.17,-27.68,30.04],[43.84,46.04,28.1,32.6],[39.1,48.17,32.28,34.56]],q1=20.8,Y1=[24.4,27.2,33.6,44.65]});function li(e,t){if(e.lowerRun){let n=e.end-e.lowerRun,i=e.lowerRun*e.lowerGrade;return t>=n?-e.drop+Math.max(0,e.end-t)*e.lowerGrade:-(e.drop-i)*Math.max(0,t-e.start)/(n-e.start)}return-e.drop*Math.max(0,Math.min(1,(t-e.start)/(e.end-e.start)))}function Bu(e,t){return Mi.find(n=>e>=n.start&&e<=n.end&&Math.abs(t-n.z)<n.half-.24)}function Q1(e,t,n){for(let i of Mi){if(e===i.level&&t<i.end+.15)return t>=i.start-.16&&Math.abs(n-i.z)<i.half-.24;if(e===0){if(t>-84.9&&t<i.start&&Math.abs(n-i.z)<i.half-.24)return!(i.level===-2&&Math.abs(t+81)<.48&&Math.abs(n-i.z)<.37);if(t>=i.start&&t<i.end&&Math.abs(n-i.z)<i.half+.2)return!1}}return e===0&&t>=Mi[0].start-.3&&t<=Mi[0].end+.3&&n>49.11&&n<50.43||e===0&&(t>-76.96&&t<-65.92&&Math.abs(n-54.21)<.45||t>-78.89&&t<-65.51&&Math.abs(n-56.86)<.45||Math.abs(t+65.89)<.44&&n>55.38&&n<57.27||n>49.48&&n<56.55&&t<-80.16&&t>-80.96)?!1:e===0&&t>-80.56&&t<-78.83&&n>47.4&&n<56.64||e===0&&t>-80.56&&t<-66&&n>54.4&&n<56.64?!0:null}function tm(e,t,n){function o(m,x,g,_,v,T,p,w){let b=m.end-m.lowerRun;if(m.lowerRun&&x<b&&b<g){o(m,x,b,_,v,T,p,w),o(m,b,g,_,v,T,p,w);return}let M=li(m,g)-li(m,x),S=Math.atan2(M,g-x),R=new Rt(new te(Math.hypot(g-x,M),p,v),new Gt({color:w,roughness:.87}));R.rotation.z=S,R.position.set((x+g)/2+Math.sin(S)*p/2,(li(m,x)+li(m,g))/2+T-Math.cos(S)*p/2,_),R.receiveShadow=R.castShadow=!0,e.add(R)}for(let m of Mi){let A=function(L,B,K,pt,lt){let ct=Math.round((B-L)/.162),Tt=Math.round((pt-K)/.162);for(let it=0;it<=ct;it++)t(L+it*(B-L)/ct,(pt+K)/2,M-lt,.062,pt-K,.148,10262928);for(let it=0;it<=Tt;it++)C(L,B,K+it*(pt-K)/Tt,lt,.063,.15)},N=function(L,B,K,pt,lt,ct){let Tt=new te,it=Tt.attributes.position;for(let $=0;$<it.count;$++){let ot=it.getX($)<0?L:B;it.setY($,it.getY($)<0?lt(ot):ct(ot))}Tt.computeVertexNormals(),t((L+B)/2,0,K,B-L,1,pt,10262928,Tt)},X=function(L,B){let K=B.clone().sub(L),pt=L.clone().lerp(B,.5);t(pt.x,pt.y,pt.z,1,K.length(),1,12007720,z)[0].makeRotationFromQuaternion(new Gn().setFromUnitVectors(new O(0,1,0),K.normalize())).scale(new O(1,L.distanceTo(B),1)).setPosition(pt)},{start:x,end:g,half:_,z:v,drop:T}=m,p=(x+g)/2,w=g-x,b=m.level===-2;o(m,x,g,v,_*2,0,.16,b?9472898:11183515),t((-82+x)/2,-.07,v,x+82,.14,2*_,10262928);for(let L of[-1,1]){let B=v+L*(_+.09);if(b&&L===1){let K=Mi[0].end;t((x+K)/2,-T/2-.01,B,K-x,T+.07,.18,10262928);let pt=new $n;pt.moveTo(K,-T-.1);for(let lt of[K,g-m.lowerRun,g])pt.lineTo(lt,li(m,lt));pt.lineTo(g,-T-.1),pt.closePath(),t(0,0,B-.09,1,1,1,10262928,new Pi(pt,{depth:.18,bevelEnabled:!1}))}else b&&t(p,-T/2-.01,B,w,T+.07,.18,10262928);o(m,x,g,v+L*(_-.08),.16,.09,.1,12695978),b&&t(p,1.52,B,w,3.08,.18,10262928)}t(g-.1,-T+.026,v,.24,.036,2*_,3618873);for(let L=-_+.06;L<_;L+=.047)t(g-.1,-T+.05,v+L,.24,.017,.014,7828323);if(b){for(let B=g-.51;B>x+.12;B-=.42)o(m,B,B+.112,v,5.68,.007,.01,5459537);for(let B=x+.5;B<Mi[0].end-1.2;B+=2.4)o(m,B,B+1.2,v,.09,.014,.012,15458733);for(let B of[-1,1])o(m,x,Mi[0].end,v+B*2.64,.08,.017,.012,15131355);for(let B=x+3;B<-44.56;B+=5){let pt=(B<Mi[0].end?3.12:-.285)-.145;t(B,pt,v,.28,.29,5.96,10262928),t(B,pt-.17,v,.12,.065,1.24,16776423)}let L=new mi(16772828,46,18,1.7);L.position.set(x+10,li(m,x+10)+2.24,v),e.add(L),t(-70,3.23,v,20,.22,6.02,10262928);continue}let M=v-_,S=-80.78,R=x+4.58,E=R+.19,C=(L,B,K,pt,lt,ct,Tt=10262928)=>t((L+B)/2,K,M-pt,B-L,lt,ct,Tt);C(S,x,.166,.18,.34,.36),C(S,E,.945,.18,.57,.36),A(S,E,.34,.66,.41),A(S,E,1.23,3.21,.15),C(S,E,3.31,.23,.2,.5),C(S,E,1.65,.61,3.35,.08,4736836),C(R-.18,E,.33,.18,.88,.36),C(E,g,1.95,.295,2.82,.33),C(x,E,-1.49,.39,3.32,.16);let k=g-1.14,W=L=>li(m,L)-.16;N(x,E,M-.12,.24,W,()=>.335),N(E,g,M-.079,.158,W,L=>li(m,L)+.84),N(E,g,M-.14,.28,L=>li(m,L)+1.42,()=>.64),N(E,g,M-.33,.08,W,()=>.64);let z=new ue(.068,.068,1,12),D=new O(k,li(m,k)+1.02,M-.19);X(new O(E,li(m,E)+1.02,M-.19),D),X(D,D.clone().setZ(M-.39)),t(k,D.y,M-.28,.186,.186,.046,7828323,new ue(.5,.5,1,16).rotateX(Math.PI/2)),t(g-.6,li(m,g-.6)+1.24,M-.27,.18,.15,.09,15131355),t(S+.11,.77,M+.05,.24,1.54,.12,7828323);let V=M+.015;t(g-.05,.17,v,.46,.56,2.94,10262928),t(g+.12,.461,v,.17,.046,2.95,7828323),n(g-.05,v,.46,2.94);let J=[x+1,g-5.45,g-.18];for(let L of J){t(L,1.68,v+_+.27,.52,3.36,.52,10262928);for(let B=1;B<6;B++)t(L,B*.565,v+_+.27,.526,.012,.526,7828323);n(L,v+_+.27,.52,.52)}for(let L of[g,g+5.8,g+11.6]){t(L,1.72,V,.55,3.44,.56,10262928),n(L,V,.55,.56),t(L,3.14,v,.54,.43,3.68,10262928);for(let B=1;B<6;B++)t(L,B*.565,V,.556,.012,.566,7828323)}t(g+5.8,3.44,v,12.14,.22,3.81,10262928),t(g+5.8,3.19,v+_+.22,12.14,.34,.47,10262928);for(let L of[-.29,.29])t(g+5.8,2.87,v+L,12,.077,.045,7828323);for(let L=0;L<47;L++)t(g+L*.255,2.85,v,.035,.048,.6,7828323);for(let L=0;L<4;L++)t(g+5.8,2.94,v-.19+L*.12,12,.058,.073,4802113);for(let L=0;L<3;L++)t(g-3.45,.618+L*.052,M+.017,6.3,.04,.04,7828323);t(g-.37,1.98,M-.038,.043,2.81,.043,7828323);let j=document.createElement("canvas");j.width=192,j.height=512;let G=j.getContext("2d");G.fillStyle="#efce52",G.fillRect(0,0,192,512),G.fillStyle="#953737",G.font="bold 50px sans-serif",G.textAlign="center";for(let[L,B]of["\u5B78\u7FD2\u751F\u6D3B\u79E9\u5E8F","\u91CD\u8996\u4EA4\u901A\u5B89\u5168"].entries())Array.from(B).forEach((K,pt)=>G.fillText(K,137-L*82,62+pt*57));G.fillStyle="#373239";for(let L of[52,137])G.fillRect(L-16,445,32,30);G.fillRect(48,417,94,22),G.fillRect(43,385,21,45);let Z=new Je(j);Z.colorSpace=Ae;let tt=new Rt(new qe(.43,1.15),new gn({map:Z}));tt.position.set(g-.283,1.34,V),tt.rotation.y=-Math.PI/2,e.add(tt);let y=L=>.25-1.66*(L-x)/w;N(x,g,v+_+.085,.17,W,y),N(x,g,v+_+.195,.39,L=>y(L)-.085,L=>y(L)+.02),N(x,g,v+_+.56,.76,L=>y(L)-.48,y),N(x,g,v+_+.97,.15,L=>y(L)-.48,()=>.42);for(let L of J)t(L,y(L)/2,v+_+.27,.52,.6-y(L),.52,10262928);let F=new ba(1,0);for(let L=0;L<54;L++){let B=x+.31+L*.302;if(!J.some(K=>Math.abs(K-B)<.52)){t(B,y(B)+.24,v+_+.56,.36,.48,.52,4677429);for(let K=0;K<7;K++){let pt=L*7+K;t(B+.15*Math.cos(pt*3.12),y(B)+.42+.14*Math.sin(pt*3.7),v+_+.52+.22*Math.cos(pt*2.4),.205,.218,.222,[4349240,5667393,5795902,6520907][pt%4],F)}}}for(let L of[-1,1])t(g,-1.44,v+L*1.31,.46,3.4,.22,10262928);t(g,-.39,v,.52,.44,2.75,11774880),t(g-.28,-.39,v,.07,.39,2.73,7828323);for(let L of[-1,1])t(g-.322,-.39,v+L*1.356,.026,.39,.043,15131355);t(g-.34,-.39,v,.026,.24,.33,15131355),t(g+1,-.14,v,2,.26,2.75,10262928),t(g+1,-1.56,v+1.36,2,3,.18,12502456)}for(let m of[37.62,40.8,43.98,46.24,49.35])t(-81,1.59,m,.45,3.22,m===40.8?.23:.32,10262928),n(-81,m,.45,.26);for(let[m,x]of[[39.22,2.93],[42.38,2.93],[47.8,2.72]]){t(-81,2.69,m,.37,.48,x,12040629),t(-81.22,2.85,m,.07,.21,.36,3354164),t(-81.27,2.85,m,.036,.09,.07,14502215);for(let g=0;g<4;g++)t(-81.22,2.45+g*.057,m,.04,.013,x,7828323)}t(-81,1.5,45.12,.41,3,2.04,10262928),t(-81.23,1.64,45.16,.05,.65,1.16,15131355);let l=document.createElement("canvas");l.width=512,l.height=288;let c=l.getContext("2d");c.fillStyle="#eeeae5",c.fillRect(0,0,512,288),c.textAlign="center",c.fillStyle="#253e65",c.font="bold 83px sans-serif",c.fillText("\u8ECA\u8F1B\u51FA\u5165\u53E3",256,108),c.fillText("\u8ACB\u52FF\u505C\u8ECA",256,210),c.font="41px sans-serif",c.fillText("\u5BB6\u9F4A\u9AD8\u4E2D",394,267);let f=new Je(l);f.colorSpace=Ae;let h=new Rt(new qe(1.16,.65),new gn({map:f}));h.position.set(-81.265,1.64,45.16),h.rotation.y=-Math.PI/2,e.add(h),t(-81.25,1.02,45.15,.08,.33,.16,7828323),t(-81.27,2.27,46.19,.1,.2,.14,12466483),t(-80.62,1.14,49.45,.92,2.28,.09,3422525),t(-80.15,1.13,49.49,.056,2.26,.07,7828323),t(-80.44,1.71,49.51,.31,.18,.02,15131355),t(-72.43,.039,55.51,12.86,.062,2.21,12170409),t(-79.57,.039,52.91,1.92,.062,7.41,12170409),t(-79.48,.073,49.56,1.94,.015,.31,4472632);for(let m=0;m<44;m++)t(-80.41+m*.043,.088,49.56,.018,.019,.3,7828323);for(let m=0;m<33;m++)t(-80.43+m*.445,1.14,56.94,.22,1.54,.23,10262928);t(-79.55,.215,56.86,2.16,.43,.24,10262928),t(-80.62,.225,53.1,.23,.45,7.46,10262928),t(-80.62,1.1,51.2,.24,2.2,3.3,10262928);for(let m=0;m<9;m++)t(-80.62,1.14,52.99+m*.44,.24,1.54,.226,10262928);for(let m of[.18,.257])t(-80.47,m,53.04,.034,.034,7.14,7828323),t(-73.28,m,56.61,14.4,.034,.034,7828323);t(-77.46,1.8,49.32,1.98,.56,.31,10262928);for(let m=0;m<9;m++)t(-78.37+m*.226,2.69,49.32,.071,1.38,.25,10262928);for(let m=0;m<7;m++)t(-77.46,2.08+m*.213,49.32,1.98,.062,.25,10262928);n(-77.48,52.02,1.74,4.38),t(-77.48,.18,52.02,1.74,.36,4.38,10262928);let d=new ue(1,1,1,24);t(-77.62,.404,53.32,.56,.105,.56,9481404,d),t(-77.62,1.69,53.32,.087,2.51,.087,9677232,d),t(-77.62,.74,53.32,.092,.64,.092,8431295,d);let u=d.clone().rotateZ(Math.PI/2);t(-77.62,2.96,53.32,.14,.5,.5,10262928,u),t(-77.54,2.96,53.32,.022,.445,.445,9544613,u),t(-77.38,1.84,51.83,.46,3.68,.49,10262928),t(-77.38,.57,50.46,.45,.35,2.3,10262928);for(let m=0;m<=10;m++)t(-77.38,2.15,49.39+m*.22,.19,2.86,.069,10262928);for(let m=0;m<=13;m++)t(-77.38,.79+m*.215,50.49,.19,.07,2.33,10262928)}var Mi,em=be(()=>{An();Mi=[{level:-1,z:47.8,half:1.35,start:-78.5,end:-61.56,drop:3.1},{level:-2,z:40.8,half:3,start:-79,end:-50.06,drop:6.2,lowerRun:7,lowerGrade:.15}]});function $a(e,t){return!(t>=41.26&&t<=46.31&&e>=-50.13&&e<-48.56)&&Math.abs(e- -46.1)>2.46||t<31.46||t>53.39?null:t>49.4?.07+.32*(53.39-t)/3.99:.39*Math.min(1,(t-31.46)/13.34)}function sm(e,t){return t>=41.26&&t<=46.31&&e>=-46.1-2.46-1.57&&e<-46.1-2.46+.48?t>41.64&&t<45.39&&e>-46.1-2.46-1.19:t<30||t>50.05||Math.abs(e- -46.1)>2.46+.14?null:Math.abs(e- -46.1)<2.46-.48}function om(e,t){for(let l=0;l<5;l++){let c=11.2+3.92*l,f=c+3.92/2,h=t(-48.32,c);e(-48.32,(h+2.79)/2,c,.31,2.79-h,.34,10262928),l>=3&&e(-48.32,h+.97,c,.43,1.94,.45,2512957),e(-48.82,2.67,c,1.49,.32,.37,12434096),e(-49.2,1.03,f,.15,3.31,3.92-.15,7960941);for(let d=0;d<25;d++)e(-49.11,-.4+d*.117,f,.046,.039,3.92-.24,11250325);e(-48.9,-.46,f,.81,.63,3.92-.16,12434096),e(-48.78,2.63,f,1.12,.19,3.92,12434096)}e(-48.13,2.8,21,.22,.22,19.6,6576721);let a=(53.39-31.46)/110;for(let l=0;l<110;l++){let c=31.46+(l+.5)*a,f=$a(-46.1,c);e(-46.1,f-.034,c,2*2.46,.068,a+2e-4,c<33?12156521:12434096)}for(let l of[-1,1]){let c=-46.1+l*2.378;if(l>0)e(c,1.65,38.5,.164,3.24,15.6,10262928);else{e(c,1.65,35.98,.164,3.24,10.56,10262928),e(c-1.57,1.65,43.78,.164,3.24,5.04,10262928),e(c-.77,1.65,41.26,1.57,3.24,.16,10262928),e(c-.77,3.31,43.78,1.57,.24,5.04,12434096);for(let f=0;f<26;f++){let h=41.26+(f+.5)*5.05/26;e(c-.77,$a(c-.77,h)-.17,h,1.57,.34,5.05/26+2e-4,12434096)}e(c-.89,.57,46.11,1.28,1.13,.42,10262928);for(let f of[-1.28,-.85,-.46]){e(c+f,1.27,46.11,.29,.27,.29,9983039);for(let h=0;h<7;h++)e(c+f+.09*Math.sin(h*2.4),1.49+h%3*.06,46.11+.09*Math.cos(h*2.4),.115,.16,.104,h%2?4809271:7576642)}}e(c,.59,47.97,.164,1.15,3.92,10262928),e(c,1.19,47.97,.22,.065,3.92,12434096);for(let f of[31,35.98,40.96,46.03])e(c,1.74,f,.39,3.48,.55,10262928)}for(let l of[31,35.98,40.96,46.03])if(e(-46.1,3.11,l,4.92,.4,.55,10262928),l<45)for(let c of[-1,1])e(-46.1+c*.94,3.15,l+2.48,1.27,.076,.21,16775134);e(-46.1,3.31,38.6,4.92,.24,15.4,12236463);for(let l of[45.62,46.17]){e(-46.1,2.69,l,4.77,.065,.05,5658197);for(let c of[-2.29,0,2.29])e(-46.1+c,2.9,l,.043,.39,.04,10262928)}for(let l=-10;l<=10;l++)e(-46.1+l*.235,2.74,45.895,.035,.056,.64,7697265);for(let l=0;l<4;l++)e(-46.1,2.81,45.72+l*.11,4.76,.072,.074,4539209);let o=-46.1-2.46;e(o+.25,1.57,34.92,.114,3.14,.114,9778731),e(o+.28,1.19,34.27,.25,1.41,.87,14078660);for(let l of[34.05,34.43])e(o+.42,1.72,l,.04,.12,.13,11218468);for(let l of[-1,1])for(let c=1;c<=4;c++)e(-46.1+l*(2.46-.164),c*.64,l<0?35.98:38.5,.016,.014,l<0?10.56:15.52,7761768);for(let l=0;l<103;l++){let c=31.95+l*.175,f=$a(-46.1,c)+.87;e(-46.1+2.46-.4,f,c,.058,.058,.18,7828323),l%5===0&&e(-46.1+2.46-.27,f-.044,c,.28,.05,.05,7828323)}for(let l of[39.66]){e(o+.206,2.18,l,.072,.74,1.59,6517888);for(let c of[1.79,2.57])e(o+.273,c,l,.143,.058,1.7,12434096)}for(let l of[37.8,35.8])e(-46.1-2.46+.21,1.54,l,.06,2.47,1.52,6380885),e(-46.1-2.46+.26,2.14,l,.045,.71,1.32,6517888);e(-46.1-2.46+.32,.67,36.92,.22,.65,.22,11810598),e(-46.1-2.46+.32,1.04,36.92,.13,.1,.11,5198419)}var nm,im,rm,am=be(()=>{nm=[-48.56,-43.64,.004,3.19,30,53.39],im=[-46.1-2.46-1.57,-46.1-2.46+.04,.004,3.19,41.26,46.31];rm=[-49.29,-47.08,-1.08,2.69,11.15,30.02]});function lm(e,t,n){let i=new Map,s=(r,a,o)=>r*1e4+(a+20)*100+o;for(let r of t)for(let[a]of e.get(r)||[]){let o=a.elements;if(o[1]||o[2]||o[4]||o[6]||o[8]||o[9])continue;let l=Math.abs(o[0])/2+.16,c=Math.abs(o[10])/2+.16,f=Math.abs(o[5])/2,h=Math.max(-20.6,o[12]-l),d=Math.min(18,o[12]+l),u=Math.max(29.9,o[14]-c),m=Math.min(48,o[14]+c);if(h>d||u>m)continue;let x=[h,d,u,m];for(let g=1;g<=4;g++){let _=n(g);if(!(o[13]+f<=_+.23||o[13]-f>=_+1.8))for(let v=Math.floor(h);v<=d;v++)for(let T=Math.floor(u);T<=m;T++){let p=s(g,v,T);i.has(p)||i.set(p,[]),i.get(p).push(x)}}}return(r,a,o)=>{if(a<-20.6||a>18||o<29.9||o>48)return!1;let l=i.get(s(r,Math.floor(a),Math.floor(o)));return!!l&&l.some(([c,f,h,d])=>a>=c&&a<=f&&o>=h&&o<=d)}}var cm=be(()=>{});function fm(e,t,n,i){let s=(p,w,b)=>Math.min(b,Math.max(w,p)),r={x:0,z:4,zoom:1,forward:0,right:0},a=new Map,o=document.querySelector("#pad"),l=o.firstElementChild,c=document.querySelector("#resetView"),f=document.querySelector("#more");function h(p){document.body.classList.toggle("expanded",p),f.setAttribute("aria-expanded",String(p)),f.setAttribute("aria-label",p?"\u6536\u8D77\u5730\u9EDE\u9078\u55AE":"\u5C55\u958B\u5730\u9EDE\u9078\u55AE"),f.textContent=p?"\xD7":"\u2022\u2022\u2022"}f.onclick=()=>{v(),h(!document.body.classList.contains("expanded"))},document.querySelector("footer").addEventListener("click",()=>h(!1)),document.querySelector("select").addEventListener("change",()=>h(!1)),addEventListener("keydown",p=>{p.key==="Escape"&&h(!1)});let d=null,u=()=>Math.max(178/innerWidth,150/Math.max(1,innerHeight-94))/r.zoom;function m(p,w,b,M,S){if(!t().active){S!==1&&(c.hidden=i(S)===1);return}let R=u();r.zoom=s(r.zoom*S,1,16);let E=u(),C=t().tilted?Math.hypot(160,79)/160:1;r.x=s(r.x+(p-innerWidth/2)*R-(b-innerWidth/2)*E,-91,91),r.z=s(r.z+((w-innerHeight/2)*R-(M-innerHeight/2)*E)*C,-74,82),r.zoom===1&&S<1&&(r.x=0,r.z=4)}function x(){let[p,w]=a.values();return w?[(p.x+w.x)/2,(p.y+w.y)/2,Math.max(12,Math.hypot(p.x-w.x,p.y-w.y))]:[p.x,p.y,0]}e.onpointerdown=p=>{p.button!==0||a.size>=2||(h(!1),e.setPointerCapture(p.pointerId),a.set(p.pointerId,{x:p.clientX,y:p.clientY}))},e.onpointermove=p=>{if(!a.has(p.pointerId))return;let[w,b,M]=x();a.set(p.pointerId,{x:p.clientX,y:p.clientY});let[S,R,E]=x();M||t().active?m(w,b,S,R,M?E/M:1):n(S-w,R-b)},e.onpointerup=e.onpointercancel=e.onlostpointercapture=p=>a.delete(p.pointerId),e.addEventListener("wheel",p=>{!t().active||p.ctrlKey||(p.preventDefault(),m(p.clientX,p.clientY,p.clientX,p.clientY,Math.exp(-s(p.deltaY*(p.deltaMode?16:1),-250,250)*.002)))},{passive:!1});function g(){o.classList.remove("held"),d=null,r.right=r.forward=0,l.style.transform=""}function _(p){if(p.pointerId!==d)return;let w=o.getBoundingClientRect(),b=p.clientX-w.left-w.width/2,M=p.clientY-w.top-w.height/2,S=w.width*.33,R=Math.hypot(b,M),E=s((R-5)/(S-5),0,1)/Math.max(R,1);r.forward=-M*E,r.right=b*E,l.style.transform="translate("+b*E*S+"px,"+M*E*S+"px)"}o.onpointerdown=p=>{d===null&&(o.classList.add("held"),d=p.pointerId,o.setPointerCapture(d),_(p))},o.onpointermove=_,o.onpointerup=o.onpointercancel=o.onlostpointercapture=p=>{p.pointerId===d&&g()};function v(){a.clear(),g()}function T(){v(),t().active?(r.x=0,r.z=4,r.zoom=1):(i(0),c.hidden=!0)}return c.onpointerup=p=>{if(p.pointerType!=="touch")return;let w=c.getBoundingClientRect();p.clientX>=w.left&&p.clientX<=w.right&&p.clientY>=w.top&&p.clientY<=w.bottom&&T()},c.onclick=T,addEventListener("blur",v),addEventListener("resize",v),document.addEventListener("visibilitychange",v),{view:r,scale:u,home:T,switchMode(){v(),h(!1),c.textContent=t().active?"\u91CD\u8A2D\u9CE5\u77B0":"\u91CD\u8A2D\u7E2E\u653E",c.hidden=!t().active&&i(1)===1}}}var hm=be(()=>{});var k_=Km(()=>{gd();Dp();Bp();kp();Hp();An();So();Wp();Xp();Ya();Qp();e1();Cu();o1();l1();Iu();A1();R1();I1();Nu();N1();O1();K1();em();am();cm();hm();var Ze=new aa,wi=new kn(55,1,.06,600),Is=new af({antialias:!0});document.body.append(Is.domElement);function vm(){wi.fov=innerWidth<innerHeight?69:55,Is.setPixelRatio(Math.min(1.6,devicePixelRatio)),Is.setSize(innerWidth,innerHeight),wi.aspect=innerWidth/innerHeight,wi.updateProjectionMatrix()}onresize=vm;vm();Mp(Ze,Is);var ti=Sp(),Bi=new Map,Af=[],tr=new te;function st(e,t,n,i,s,r,a,o=tr){o===tr&&(o=ti.kind(a,i,s,r,tr)),Bi.has(o)||Bi.set(o,[]);let l=[new fe().makeScale(i,s,r).setPosition(e,t,n),new jt(a)];return Bi.get(o).push(l),l}function Jt(e,t,n,i){Af.push([e,t,n/2+.34,i/2+.34])}var{metersPerPixel:Ge,originPixel:[Mm,b_]}=Tu,Ve=e=>(e-Mm)*Ge,an=e=>(e-b_)*Ge,ge=11774617,Qe=14209730,Ke=7828323,Te=Jp(Eu,Tu),In=Te.west.bay,um=([e,t,...n])=>[e+In,t+In,...n],Yu=Eu.map(({name:e,boundsPx:t,floors:n})=>[e,...t,n]),Co=15194555,_e=16183519,T_=11032899,Ur=4548212,E_=2570054;for(let[e,t,n,i,s,r]of Yu){let g=function(w,b,M,S,R,E,C){st(Ve((w+M)/2),u+R,an((b+S)/2),(M-w)*Ge,E,(S-b)*Ge,C)},_=function(w,b,M,S,R){let E=Ve((w+M)/2),C=an((b+S)/2),A=(M-w)*Ge,k=(S-b)*Ge;for(let N of[-1,1])for(let W of[!1,!0]){let z=W?.31:.19,D=u+.24+(W?R:R/2),X=W?.085:R,V=W?15065038:13025711;st(E+N*A/2,D,C,z,X,k+z,V),st(E,D,C+N*k/2,A,X,z,V)}},T=function(w,b,M,S,R){g(w,b,M,S,.25+R/2,R,13683899),g(w-.7,b-.7,M+.7,S+.7,R+.18,.15,9539204),g(w-1,b-1,M+1,S+1,R+.34,.18,_e);let E=Ve((w+M)/2),C=an(S)+.04;st(E,u+1.31,C,1.18,2.12,.09,6450025);for(let A=0;A<5;A++)st(E,u+1.68+A*.08,C+.06,.91,.044,.08,10396827)},a=e.startsWith("\u5FE0\u5B5D\u6A13"),o=a?e.endsWith("\u6771\u68DF")?Te.east:Te.west:null,l=o===Te.east?16.8:Ve(t),c=(l+Ve(i))/2,f=Ve(i)-l,h=o?o.body:(s-n)*Ge,d=o?o.north+o.walk+h/2:an((n+s)/2),u=r*3.7;o===Te.west?(Jt(c-1.9,d,f-3.8,h),Jt(l+f-1.9,(34.6+42.5)/2,3.8,42.5-34.6)):Jt(c,d,f,h),o===Te.east?Yp(st,d-h/2,d+h/2,u,l+f,ge):o===Te.west?(st(c,(u+3.7)/2,d,f,u-3.7,h,ge),st(c-1.9,1.85,d,f-3.8,3.7,h,ge)):st(c,u/2,d,f,u,h,a?ge:Co);for(let w=0;w<r;w++){let b=w*3.7;o===Te.east?st(c+.225,b+3.55,d,f+.45,.32,h+.9,ge):st(c,b+3.55,d,f+.9,.32,h+.9,_e);for(let M of[-1,1])for(let S of[!0,!1]){let A=function(G,Z,tt,y,F,L,B){let K=M*((S?f:h)/2+tt);st(c+(S?K:G),b+Z,d+(S?G:K),S?L:y,F,S?y:L,B)};if(o===Te.east&&S&&M===-1||o===Te.west&&S&&M===1&&w<=1)continue;let R=S?h:f,E=Math.round(R/4),C=R/E,k=e==="\u96C1\u7FD4\u6A13",N=e==="\u56DB\u7DAD\u6A13",W=e==="\u4FE1\u7FA9\u6A13",z=e==="\u6559\u8CC7\u9928",D=e==="\u79D1\u5BE6\u6A13",X=e==="\u5370\u67D3\u5927\u6A13",V=e==="\u6559\u8CC7\u4E2D\u5FC3";if(S?M<0?k:!a&&!k&&!N&&!V:M<0&&(N||V)){let F=function(L){let B=new $n,K=y/2-.19;B.moveTo(-K,0),B.quadraticCurveTo(0,1.25,K,0),B.lineTo(K,.67),B.lineTo(-K,.67);let pt=new Rt(new Pi(B,{depth:.23,bevelEnabled:!1}),new Gt({color:G}));pt.position.set(S?c-f/2-1.03:c+L,b+2.78,S?d+L:d-h/2-.38),S&&(pt.rotation.y=Math.PI/2),pt.castShadow=pt.receiveShadow=!0,Ze.add(pt)},G=k?14013385:N?13546913:V?11184547:D?9673892:13158847,Z=D?5661038:N?5323584:14342346;A(0,1.85,.03,R,3.69,.06,N?15920867:G),A(0,3.49,.29,R,.38,.68,N?_e:G);let tt=Math.round(R/(N?6:4.25)),y=R/tt;for(let L=0;L<tt;L++){let B=(L+.5)*y-R/2,K=B-y/2+.15;if(A(K,1.85,k?.52:.31,.31,3.7,k?1.1:.67,G),V&&Math.abs(B)<y*.6){for(let ct=1;ct<=3;ct++)A(B,ct,.14,y,.065,.19,G);continue}if(z&&w===2){A(B,1.83,.32,y-.18,3.2,.62,11316900);let ct=new Rt(new Ea(1.04,1.15,48),new Gt({color:14803158}));ct.rotation.y=Math.PI/2,ct.position.set(c+f/2+.65,b+1.85,d+B),Ze.add(ct);let Tt=new Rt(new ma(1.05,48),new Gt({color:3752004}));Tt.rotation.copy(ct.rotation),Tt.position.copy(ct.position),Ze.add(Tt);continue}let pt=y*(V?.65:N?.94:.84),lt=N&&w===2?1.05:k&&w>=3?1.23:1.9;A(B,2,.1,pt,lt,.08,L%3===1?6517888:4478051);for(let ct=0;ct<=4;ct++)A(B+pt*(ct/4-.5),2,.17,.058,lt,.07,Z);if(A(B,2+lt*.24,.18,pt,.067,.08,Z),k&&(A(B,.52,.55,y,1.04,1.12,G),(w===3||w===2&&B<0)&&F(B),w===1||w===2&&B>0))for(let ct=1;ct<4;ct++)A(K+ct*y/4,1.89,.54,.12,3.12,1.15,G);if(N&&w===1){A(B,.06,1,y,.34,2.2,_e),A(K,1.85,1.9,.35,3.7,.42,G),A(B,.72,1.96,y-.3,.85,.05,12240325);for(let ct of[.26,1.12,1.31])A(B,ct,2,y,.065,.095,Z);for(let ct=0;ct<5;ct++)A(K+ct*y/5,.76,2,.06,1.12,.09,Z);A(B,3.15,1.74,y,.069,.069,10042162)}if(V&&w===0&&Math.abs(B)>y*1.6&&F(B),D)for(let ct=1;ct<=2;ct++)A(K+ct*y/3,1.85,.46,.135,3.7,.56,Z);if(V||k&&w>=3||N&&w===2||D&&L%3===1){let ct=B+pt*.27;A(ct,1.18,.65,.92,.7,.66,_e);for(let Tt=0;Tt<7;Tt++)A(ct,.96+Tt*.073,1,.54,.044,.035,7633017)}}if(V&&w===1){let L=new ho,B=[[-1.1,2.95],[1.1,2.95],[0,.93],[-1.1,2.95]].map(([lt,ct])=>new O(c+lt,b+ct,d-h/2-.39));for(let lt=1;lt<4;lt++)L.add(new fo(B[lt-1],B[lt]));let K=new Gt({color:14870254});Ze.add(new Rt(new gr(L,60,.068,8,!0),K));let pt=new Rt(new ni(.3,.053,8,24),K);pt.position.set(c,b+2.46,d-h/2-.39),Ze.add(pt)}if(V)for(let L of[-1,1])for(let B=0;B<11;B++)A(L*(2.24+B*.16),1.85,.67,.069,3.7,.28,6909590);if(X)for(let L=0;L<8;L++)A(0,.1+L*.11,.09,R,.012,.09,9606281);continue}if(a&&M===1&&!S){if(o===Te.west&&w===0)continue;if(o===Te.east){Kp(A,f,w,r,o.setback);continue}w1(st,w,l,l+f-18,o.south);continue}let j=e==="\u4EC1\u611B\u6A13";if(S?k&&M===1||j&&M===-1:M===(a||D?-1:1)&&(a||D||N||z||W)){let G=a||D?12104874:k?14800827:W?13880501:14342089,Z=a?o.walk:k?1.32:j&&w===3?2.4:j?1.12:1.7,tt=Math.round(R/(k?4.3:W?5.6:4.9)),y=R/tt;A(0,1.85,.035,R,3.69,.07,G),A(0,3.52,Z/2,R,.32,Z+.25,G);for(let F=0;F<tt;F++){let L=(F+.5)*y-R/2;if(k&&(F<9||w===2&&F<=10)){md(A,L,y,w,F);continue}if(W&&(F===3||F===10)){w||Jt(c+L,d+h/2+Z+.35,4,.42);let $=new $n;if($.moveTo(-2,0),$.lineTo(2,0),$.lineTo(2,3.7),$.lineTo(-2,3.7),$.closePath(),w||F===3){let xt=w?1.9:2.13,gt=new pr;gt.absarc(0,xt,.42,0,2*Math.PI,!0),$.holes.push(gt);for(let Vt=-3;Vt<=3;Vt++)A(L+Vt*.1,xt,Z+.14,.022,.86,.025,3684919)}for(let xt of[-1.94,1.94])A(L+xt,1.85,Z+.53,.065,3.7,.062,11577757);F===3&&A(L+2.08,1.85,Z+.43,.084,3.7,.09,9127484);let ot=new Rt(new Pi($,{depth:.32,bevelEnabled:!1}),new Gt({color:14801094}));ot.position.set(c+L,b,d+h/2+Z+.2),ot.castShadow=ot.receiveShadow=!0,Ze.add(ot),A(L,1.85,.18,4.1,3.68,.11,3618866),A(L+2.95,1.85,.14,1.92,3.64,.1,2505529);for(let xt=0;xt<11;xt++)A(L+2.95,.15+xt*.17,1.58-xt*.13,1.82,.17,.16,8094590);for(let xt=0;xt<3;xt++)A(L+2.96,.78+xt*.16,1.85,1.92,.04,.04,12369333);if(w===3){let xt=F===3?-7.25:.28;A(L+xt,4.97,-.88,4.6,2.83,3.9,G),A(L+xt,6.41,-.88,5,.21,4.15,_e);let gt=new Rt(new ue(1.03,1.03,.14,40),new Gt({color:13673555}));gt.rotation.x=Math.PI/2,gt.position.set(c+L+xt+1.09,b+5.23,d+h/2+1.16),Ze.add(gt),A(L,3.7,1.05,4.2,.26,2.55,G)}continue}if(W){w||Jt(c+L-y/2+.16,d+h/2+Z-.09,.34,.51);let $=w?0:1.125,ot=3.38-$;A(L,$+ot/2,.14,y-.1,ot,.09,w?7499362:14012867);let xt=L-y/2+.16;A(xt,$+ot/2,Z-.09,.38,ot,.51,G);let gt=L-y/2+1.03;A(gt,$+ot*.45,.24,1.08,ot*.9,.12,3750967),(F!==1||w)&&(A(gt,$+ot*.44,.326,.91,ot*.86,.06,8485233),A(gt,$+ot*.65,.373,.72,ot*.27,.048,5660253));let Vt=L+.6,Ft=y-1.94,kt=w?1.79:1.15,ie=$+(w?1.03:.83);A(Vt,ie+kt/2,.265,Ft,kt,.084,4608597);for(let Wt=0;Wt<=5;Wt++)A(Vt+Ft*(Wt/5-.5),ie+kt/2,.34,.05,kt,.05,11909295);for(let Wt of[0,kt*.74,kt])A(Vt,ie+Wt,.34,Ft,.052,.05,14013382);if(A(Vt,ie-.065,.36,Ft+.16,.096,.32,G),A(L,3.24,Z-.16,y,.082,.082,w?4933955:8865585),w){A(L,.37,Z,y,.74,.2,12829357);for(let Wt=0;Wt<3;Wt++)A(L,.78+Wt*.16,Z,y,.039,.05,7829613);for(let Wt=0;Wt<6;Wt++)A(L+(Wt-2.5)*y/6,.93,Z,.038,.37,.05,7829613)}if(w===3)for(let Wt of[-1,1])A(L+Wt*y/4,3.71,Z,y/2,.8,.23,G),A(L+Wt*y/4,3.72,Z+.12,y/2-.4,.51,.05,11182477),A(L+Wt*y/4,3.72,Z+.16,y/2-.53,.4,.055,G);continue}if(j){if(A(L,1.65,.12,y,3.24,.1,12433063),A(L,2.54,.31,y-1.35,.065,.074,_e),A(L,1.27,.32,y-1.3,.092,.19,Qe),A(L-y*.39,2.17,.37,.64,.73,.055,4675925),A(L-y*.39+.3,1.36,.37,.045,.2,.06,14011840),w)for(let $=0;$<5;$++)A(L+($-2)*y/5,1.13,Z,.043,.37,.06,Ke);A(L,2.05,.2,y-1.42,1.53,.09,4806996);for(let $=0;$<5;$++)A(L+($-2)*.79,2.05,.27,.067,1.53,.08,_e);if(A(L-y*.39,1.61,.28,.91,2.95,.13,7297092),A(L-y/2+.16,1.85,Z,.35,3.7,.39,G),w){A(L,.49,Z,y,.97,.2,G);for(let $=0;$<3;$++)A(L,1+$*.13,Z,y,.04,.05,Ke)}if(A(L,3.5,Z+.13,y,.39,.16,12236463),A(L,3.28,Z+.14,y,.065,.17,7367785),w){A(L,.96,Z+.12,y,.095,.13,_e);for(let $=0;$<8;$++)A(L+($-3.5)*y/8,.48,Z+.105,.015,.89,.018,11578276)}if(w>=2){for(let $ of[-.5,0])A(L+$*y,2.54,Z+.36,.083,1.81,.12,_e);for(let $=w===3?5:0;$<16;$++)A(L,1.74+$*.107,Z+.22,y-.03,.078,.27,15657700);A(L,w===3?2.22:1.69,Z+.22,y,.065,.35,_e)}w===3&&(A(L,4.08,Z,y,.8,.31,13091770),A(L,4.5,Z,y,.09,.45,Ke),A(L-y/2,4.09,Z+.16,.026,.78,.023,8683901));continue}let B=o===Te.west&&w===2&&(F===5||F===6);if(a&&($p(A,L,y,Z,!B),!w&&o===Te.east)){A(L,.94,Z,y,4,.24,11183513),A(L,1.64,Z+.14,y-.29,1.78,.09,5792871);for(let $=0;$<=4;$++)A(L+($/4-.5)*(y-.29),1.64,Z+.21,.065,1.8,.07,_e);A(L,1.98,Z+.22,y,.066,.06,_e);for(let $ of[-.24,.24]){A(L+$*y,-.48,Z+.17,y*.41,.64,.08,4670269);for(let ot=0;ot<6;ot++)A(L+$*y,-.73+ot*.1,Z+.2,y*.41,.045,.08,11182999)}A(L-y/2+.15,1.38,Z+.18,.35,4.84,.38,G);continue}let K=k&&(F===0||F===tt-1||F===Math.floor(tt/2)),pt=k&&w===2||K,lt=pt?Z:.13;A(L,1.85,lt,y-.1,3.3,.12,pt?G:7565154);let ct=K?1.7:y-.55,Tt=K?3.22:pt?1.34:1.85;A(L,1.95,lt+.09,ct,Tt,.07,pt?6452611:3425866);let it=K?2:pt?6:4;for(let $=0;$<=it;$++)A(L+ct*($/it-.5),1.95,lt+.14,.065,Tt,.06,_e);if(A(L,2.32,lt+.15,ct,.065,.06,_e),B||A(L-y/2+.16,1.85,Z-.09,a?.68:.34,3.7,a?.69:.51,G),a&&w){let $=o===Te.west&&w===2&&F>=6&&F<=8;A(L,B?-.0175:.014,Z*.53,y,.035,Z-.15,B||$?9538693:w===4&&o===Te.west?12367790:5790561),A(L,1.44,.24,y-.03,2.86,.06,11315614);let ot=o===Te.west&&w===2;ot&&F===7&&zp(A,L-y/2,Z);let xt=F%2===0&&!(ot&&(F===5||F===6||F===8)),gt=y-(xt?1.38:.36),Vt=L+(xt?.54:0);A(Vt,1.92,.289,gt,1.49,.062,6452611);let Ft=Math.round(gt/.75);for(let kt=0;kt<=Ft;kt++)A(Vt+gt*(kt/Ft-.5),1.92,.33,.048,1.55,.062,_e);for(let kt of[1.16,2.32,2.67])A(Vt,kt,.33,gt+.07,.045,.095,_e);if(xt){let kt=L-y/2+.59;A(kt,1.33,.305,1.05,2.66,.08,_e),A(kt,1.32,.36,.91,2.44,.06,7967128);for(let Wt of[.42,1.02,2.22])A(kt,Wt,.4,.94,.065,.04,_e);A(kt+.36,1.13,.43,.13,.04,.065,Ke);let ie=.72;A(Vt,.32,.435,gt*ie,.59,.31,13287326);for(let Wt=0;Wt<3;Wt++)A(Vt,.13+.18*Wt,.596,gt*(ie-.03),.137,.015,8484962)}if($?(B||A(L-y/2+.16,.036,Z/2,.49,.01,Z-.24,11973030),A(Vt,1.72,.33,gt,.78,.015,11451325),A(Vt,1.215,.33,gt,.16,.015,9545388)):B||A(L-y/2,.036,Z/2,.28,.01,Z-.24,11973030),A(L,3.22,Z-.11,y,.12,.22,9538693),w===4&&o===Te.west){A(L,.59,Z,y,1.18,.19,G),A(L,1.18,Z,y,.062,.24,ge);continue}if(w<=3){if(o===Te.west&&w===2&&F===tt-1)continue;let kt=.54,ie=6641547;A(L,kt/2,Z,y,kt,.21,10262928),A(L,kt,Z,y,.05,.25,Qe);for(let q=0;q<4;q++)A(L+(q/4-.5)*y,(1.23+kt)/2,Z,.057,1.23-kt,.066,ie);let Wt=ot?3:4;for(let q=0;q<Wt;q++)A(L,1.23-q*(1.23-kt)/Wt,Z,y,q?.043:.075,q?.055:.092,ie);continue}}if(!pt&&w){let $=k||W||z;$&&A(L,.46,Z,y,.92,.19,G);for(let ot=$?3:0;ot<=4;ot++)A(L,.14+ot*.255,Z,y,.052,.08,10790558);for(let ot=0;ot<4;ot++)A(L+y*(ot/4-.5),.61,Z,.049,1.16,.055,8948869)}if(!w&&k){A(L,1.55,Z,y-.3,2.93,.09,6774609);for(let $=0;$<13;$++)A(L,.17+$*.23,Z+.07,y,.078,.12,G);for(let $=0;$<17;$++)A(L+y*($/17-.5),1.55,Z+.07,.068,2.91,.12,G)}}!w&&o===Te.west?Jt(c-1.9,d-Z/2,R-3.8,Z+.4):w||Jt(c+(S?M*Z/2:0),d+(S?0:M*Z/2),S?Z+.4:R,S?R:Z+.4);continue}A(0,.55,.03,R,.95,.09,T_);for(let G=0;G<E;G++){let Z=(G+.5)*C-R/2;A(Z,2.05,.06,C-.48,1.97,.12,Ur),A(Z,2.05,.14,.08,2,.07,_e),A(Z,2.58,.14,C-.4,.065,.07,_e),A(Z-C/2,1.8,.18,.31,3.6,.38,Co),A(Z,1.05,.18,C-.35,.15,.4,_e)}}}let m=t===235||t===463,x=t===242?12897460:t===234?9937562:m?10855324:12368561,v=o===Te.east?Mm+l/Ge:t;if(g(v-1,n-1,i+1,s+1,.1,.3,x),_(v,n,i,s,m?.52:t===365?.43:.73),t===387&&T(453,66,466,82,2.1),t===235&&T(239,310,263,336,2.65),t===234&&T(239,155,260,170,2.55),t===242&&(g(341,66,364,149,.32,.13,6789515),g(344,80,354,91,.64,.55,13883588),g(344,98,354,108,.64,.55,13883588)),t===234&&g(236,290,282,302,.37,.22,7903370),t===365&&(T(388,96,399,122,1.45),T(526,97,536,127,2.35),g(366,101,385,137,.42,.35,10001301)),t===560&&T(565,130,598,148,2.65),t===562){T(567,155,588,173,2.6),T(566,274,593,292,2.75),g(561,294,600,302,.03,.42,Qe);for(let w=1;w<=3;w++){g(562,294,600,301,w*3.7-u,.23,Qe);for(let b of[562,599])for(let M of[.95,1.17])g(b,294,b+.24,301,w*3.7-u+M,.06,Ke)}}if(t===547){T(552,316,576,341,2.85),g(548,302,599,313,.45,.4,15066068),g(582,321,598,345,.34,.18,8489342),g(601,351,644,363,-u/2,u,12237228),g(600,351,645,364,.1,.3,8885622),_(601,351,644,363,.52),Jt(Ve(622.5),an(357),43*Ge,12*Ge),g(601,302,619,351,.31,.09,8426855);for(let w=0;w<4;w++){g(601,362.9,644,363.3,2+3.7*w-u,1.67,Ur),g(601,363,644,364,3.4+3.7*w-u,.23,Qe);for(let b=601;b<644;b+=4)g(b,363,b+.34,363.7,2+3.7*w-u,1.85,_e)}g(601,281,641,301,-u/2,u,11908782),g(600,280,642,301,.1,.3,x),_(601,281,641,301,.62),Jt(Ve(621),an(291),40*Ge,20*Ge);for(let w=0;w<4;w++){st(Ve(641),w*3.7+2,an(291),.14,1.85,6.4,Ur);for(let b=0;b<8;b++)st(Ve(641)+.1,w*3.7+2,an(291)+(b-3.5)*.9,.21,2,.09,_e);st(Ve(641),w*3.7+3.48,an(291),.85,.25,7.5,Qe)}}let p={387:[[421,65,449,82,2,1],[488,65,536,84,3,1]],235:[[270,314,388,336,3,1]],463:[[477,320,526,338,1,2]],234:[[237,176,279,286,1,5]],242:[[246,76,337,124,4,3]],365:[[414,99,525,130,2,2]],560:[[564,83,619,126,4,1]],562:[[568,184,594,264,2,6]],601:[[603,157,643,197,1,1]],547:[[604,284,635,299,2,1],[619,306,636,360,1,2]]};for(let[w,b,M,S,R,E]of p[t]||[]){let C=m?1.55:t===234?.98:.5;for(let z=0;z<R;z++){let D=Ve(w+(z+.5)*(M-w)/R);for(let X of[-1,1]){let V=D+X*(M-w)*Ge/R*.38;st(V,u+C+.02,an((S+b)/2),.13,.16,(S-b)*Ge-.55,Ke);for(let J=0;J<=E;J++)st(V,u+.125+C/2,an(b+(S-b)*J/E)-.42*(2*J/E-1),.12,C-.25,.12,Ke)}}let A=(M-w)*Ge/R,k=(S-b)*Ge/E,N=Math.ceil(A/1.7),W=Math.ceil(k/2.2);for(let z=0;z<R;z++)for(let D=0;D<E;D++)for(let X=0;X<N;X++)for(let V=0;V<W;V++)st(Ve(w)+(z+(X+.5)/N)*A,u+C+.19,an(b)+(D+(V+.5)/W)*k,(A-.48)/N-.035,.23,(k-.48)/W-.035,E_)}}var Sm=[[618,128,642,153,3.2],[361,86,388,95,10.9],[539,88,561,99,10.9],[603,199,616,268,3.32],[557,298,597,315,15.85]];for(let[e,t,n,i,s]of Sm){let r=(n-e)*Ge,a=(i-t)*Ge,o=Ve((e+n)/2),l=an((t+i)/2);st(o,s,l,r,.23,a,s>10?14210505:12106408);for(let c of[-1,1]){if(st(o,s-.16,l+c*a/2,r,.19,.13,Ke),s>10)continue;let f=Math.ceil(Math.max(r,a)/5);for(let h=0;h<=f;h++){let d=o+(r>a?h/f-.5:c*.43)*r,u=l+(r>a?c*.43:h/f-.5)*a;st(d,s/2,u,.22,s,.22,ge),Jt(d,u,.22,.22)}}}function Zu(e,t,n,i,s,r,a,o){let[l]=st(0,0,0,Math.hypot(t-e,i-n),r,a,o);l.makeRotationZ(Math.atan2(i-n,t-e)).scale(new O(Math.hypot(t-e,i-n),r,a)).setPosition((e+t)/2,(n+i)/2,s)}var Fr=Ve(364),el=Ve(440),Ro=2.68,Cf=3.57,wm=-24.68;Zu(Fr,el,Ro,Cf,-25.55,.22,1.82,Qe);for(let[e,t,n]of[[-.09,.15,15460055],[.08,.09,5328713],[.24,.04,Ke],[.48,.043,Ke],[.73,.043,Ke],[1.13,.058,_e]])Zu(Fr,el,Ro+e,Cf+e,wm,t,.068,n);for(let e=0;e<=20;e++){let t=Fr+(el-Fr)*e/20,n=Ro+(Cf-Ro)*e/20;st(t,n+.6,wm,.048,1.08,.064,_e),e%5===0&&(st(t,n/2,-24.98,.255,n,.26,Qe),Jt(t,-24.98,.255,.26),st(t,n-.18,-25.55,.31,.18,1.91,ge))}function A_(e,t){if(e<Fr-.2||e>el+.2||t<-26.66||t>-24.43)return!1;let n=(e-Fr)/(el-Fr);return Ro+(Cf-Ro)*n-(Math.abs(n*4-Math.round(n*4))<.06?.27:.11)-Um(e,t)<1.93}function bm(e,t,n,i,s){for(let r=1;r<=s;r++){let a=3.7*r-.15;if(st(e,a,t,n,.3,i,Qe),r!==s)for(let o of[-1,1])st(e,a+.57,t+o*i/2,n,.85,.15,Co),st(e,a+1.15,t+o*i/2,n,.055,.065,Ke)}for(let r of[-1,1])for(let a of[-1,1]){let o=e+r*(n/2-.16),l=t+a*(i/2-.16);st(o,s*1.85,l,.31,s*3.7,.31,Qe),Jt(o,l,.31,.31)}}bm(Ve(580),an(297.5),37*Ge,7*Ge,4);bm(Ve(465),an(92),5.9,1.53,4);st(Ve(465),14.96,an(92),6.35,.31,2.38,ge);t1(st,Jt);var bi=Ve(435);function Sn(e,t,n,i,s,r,a){st(bi+e,t,n,i,s,r,a)}function Po(e,t,n,i,s,r,a){let o=document.createElement("canvas");o.width=1024,o.height=256,e.length===1&&(o.width=256);let l=o.getContext("2d");l.fillStyle=a,l.font='bold 216px "Kaiti TC",serif',l.textAlign="center",Array.from(e).forEach((h,d)=>l.fillText(h,(d+.5)*o.width/e.length,206));let c=new Je(o);c.colorSpace=Ae;let f=new Rt(new qe(s,r),new gn({map:c,transparent:!0}));f.position.set(bi+t,n,i),Ze.add(f)}var ol=Ve(644),Io=an(363),Gu=5397350,Tm=14207923;function We(e,t,n,i,s,r,a){st(ol+e,t,Io+n,i,s,r,a)}We(-7.9,7.68,.47,16.1,15.36,.76,10920859);for(let e of[-13.1,-3.1]){for(let t=0;t<4;t++){let n=3.7*t+2;We(e,n,.9,5.14,2.08,.14,5069664);for(let i=-3;i<=3;i++)We(e+i*.78,n,1.01,.048,2.08,.1,12499888);for(let i=0;i<3;i++)We(e,n-.93+i*.16,1.12,5.1,.035,.08,Gu);We(e,n+.57,1.04,5.1,.065,.1,Qe)}for(let t=-2;t<=2;t++)We(e+t*1.28,7.42,1.08,.15,14.84,.52,Gu)}for(let e of[-15.72,-10.3,-6,-.38])We(e,7.72,1.04,.53,15.44,.85,9474188);We(-8.15,7.6,1.01,3.78,15.2,.41,Tm);We(-8,15.21,1.03,16.55,.59,1,10986910);for(let e=0;e<4;e++){let t=ol-8.15-bi,n=11.1-e*1.85;Po("\u5BB6\u9F4A\u9AD8\u4E2D"[e],t+.045,n-.05,Io+1.25,1.42,1.42,"#60482a"),Po("\u5BB6\u9F4A\u9AD8\u4E2D"[e],t,n,Io+1.27,1.42,1.42,"#d5ac55")}Po("\u25BD",ol-8.15-bi,13.52,Io+1.26,1.66,1.55,"#886d32");Po("Chia Chi",ol-8.15-bi,12.66,Io+1.28,1.87,.38,"#886d32");Jt(ol-8,Io+.72,16,1.5);for(let e=0;e<4;e++){let t=2+3.7*e;We(.19,t,-1.98,.28,2.08,4.46,6583162),We(.28,t+.51,-1.98,.25,.064,4.52,Qe),We(.17,t+1.49,-1.98,.36,.74,4.54,Tm);for(let n=0;n<3;n++)We(.46,t-.91+n*.15,-1.98,.065,.042,4.45,Gu)}for(let e=0;e<=5;e++)We(.44,7.56,.29-e*.905,.72,15.12,.17,7830912);We(.26,15.14,-1.8,1,.58,5.72,10986910);for(let e=0;e<4;e++)We(-8.15,11.1-e*1.85,1.223,3.62,.022,.016,11838087);for(let e of[-25,-22])We(e,8.77,-4.85,.48,17.54,.51,ge),We(e,16.15,-8.3,.44,.46,7.4,ge);for(let e=0;e<30;e++)We(-23.5,6+e*.36,-4.57,2.66,.13,.37,Qe);We(-23.5,17.03,-4.87,3.45,.44,.52,ge);for(let e=0;e<4;e++){let t=3.7*e;We(-30.4,t+3.36,-4.09,10.2,.47,1.42,ge),We(-30.4,t+.54,-4.24,10.15,1.05,.49,11905944);for(let n of[-28,-32.5]){We(n,t+1.3,-3.82,1.08,.73,.55,_e);for(let i=0;i<5;i++)We(n,t+1.05+i*.12,-3.52,.81,.045,.06,Ke)}We(-30.4,t+2,-4.28,10.1,1.65,.35,Ur);for(let n=0;n<12;n++)We(-35+n*.84,t+2,-4.05,.064,1.7,.12,Ke)}var kr=Te.west.right,Rf=on,al=Rf-kr,ll=(kr+Rf)/2;for(let e of[kr+.14,Rf-.44]){if(e<0){st(e,5.53,vi-.52,.89,3.86,1.18,ge);continue}st(e,3.73,vi-.52,.89,7.46,1.18,ge),Jt(e,vi-.52,.89,1.18),st(e,7.65,(ke+vi)/2,.54,.6,vi-ke,ge)}for(let e of[39.52,41.83,43.87])st(ll,6.94,e,al,.69,.67,ge);for(let e of[kr+.14,-6.65,Rf-.44])st(e,6.96,41.61,.76,.65,5.14,ge);st(-6.65,5.4,43.66,.86,3.8,1.15,ge);st(ll,7.22,41.61,al,.13,5.14,14604490);st(ll,3.5,vi-.2,al,.38,.41,ge);r1(st,Jt,kr,Te.west.south);n1(st,Po,bi,kr,on,vi,ja,ke);st(kr+.16,16.53,41.16,.32,3.46,4.54,ge);st(ll,18.48,41.16,al,.18,4.54,Qe);st(ll,18.83,43.23,al,.62,.19,ge);st(.23,18.83,41.06,.18,.62,4.38,ge);var C_=3679863;for(let e=0;e<6;e++)st(12.33+e*.13,1.56,40.73,.057,3.12,.15,C_);for(let e=1;e<=3;e++)st(Uu,3.7*e+1.84,Yt,.062,3.68,.074,8878752);i1(Ze,st,on,Rn,Yt,ke+.46);a1(st,Jt);st(14.1,18.37,35.66,5.45,.26,7.7,Qe);for(let e of[13.18,16.8])st(e,9.18,31.94,.87,18.36,.93,ge),Jt(e,31.94,.87,.93);for(let e=1;e<=5;e++)if(st(14.98,3.7*e-.32,31.94,4.46,.64,.9,ge),e<5){st(14.98,3.7*e+.27,31.89,3.6,.54,.19,ge);for(let t=0;t<4;t++)st(14.98,3.7*e+.58+t*.19,31.89,3.6,.045,.06,7892358)}h1(st,Ze,U1);var rr=(...e)=>u1(st,...e);Jt(Re,Yt-2.4,7.6,4.8);s1(st,Re,Yt);Mf(Bi,[tr,...Array.from(ti.mats.keys()).filter(e=>e!==ti.sprig)],[Up,um(Rp),...Pp.map(um),[-20.14,-9.68,7.4,10.74,31.26,39.16]]);Lp((e,...t)=>st(e+In,...t),{add(e){e.position.x+=In,Ze.add(e)}});E1(st,Te,Ze);st(13.16,1.65,35.74,.72,3.3,.72,ge);Jt(13.16,35.74,.72,.72);st(14.87,3.28,34.42,4.28,.54,5.35,ge);b1(st,Jt);st(16.68,1.75,36.85,.24,3.5,5.3,ge);for(let e=0;e<6;e++){let t=35.22+e*.66;st(16.15,.47,t,.46,.08,.54,9266506),st(16.4,.74,t,.06,.48,.54,8610377);for(let n of[-.2,.2])for(let i of[-.2,.2])st(16.15+n,.22,t+i,.04,.44,.04,Ke)}Jt(16.24,36.9,.75,4.2);st(16.53,1.78,37.1,.05,1.13,4.12,8546131);st(16.49,1.78,37.1,.04,.98,3.99,14206366);var nr=Re-.52;for(let e of[.54,nr])st(e,1.77,40.18,.94,3.54,1.02,ge),Jt(e,40.18,.94,1.02);for(let e=0;e<9;e++)st(nr+(e-4)*.128,.429,38.53,.123,.058,2.36,6706506);for(let e of[37.4,38.51,39.64]){st(nr,.39,e,1.18,.065,.066,3486260);for(let t of[-1,1])st(nr+t*.555,.21,e,.069,.38,.07,3486260)}for(let e of[-1,1]){st(nr+e*.56,.08,38.51,.065,.07,2.32,3486260);for(let t=0;t<4;t++)st(nr+e*.475,.75+t*.59,40.18,.013,.012,1.02,6906717)}Jt(nr,38.53,1.18,2.36);st(nr-.482,.49,40.19,.14,.69,.21,11350058);rr(3.15,.013,37.61,26.9,.014,5.62,12037024);for(let e=-16;e<28;e++)rr(e*.6,.022,37.61,.012,.004,5.62,9537662);for(let e=0;e<10;e++)rr(3.15,.022,34.9+.6*e,26.9,.004,.012,9537662);st(2.84,.031,48.91,26.32,.014,16.98,10576459);for(let e=0;e<84;e++)st(2.84,.039,40.45+.2*e,26.32,.005,.012,13472375);for(let e=0;e<65;e++)st(-10+e*.4,.039,48.91,.009,.005,16.98,11828068);for(let e of[35.02,37.68,40.18]){st(-4.55,3.04,e,10.9,.5,.38,ge);for(let t of[-7.65,-3.56,-.14])st(t,3.37,e+.86,1.23,.07,.17,16774877)}for(let e of[-9.9,.47])st(e,3.07,37.56,.47,.59,5.91,ge);Gp(st,Jt,Ze);Vp(st,Jt,Ze);Sn(0,.036,59.4,18,.024,2.18,9337192);for(let e=-9;e<9;e++){let t=59.4+(e%2?.43:-.43);Sn(e+.5,.054,t,1.16,.012,.17,_e),Sn(e,.054,59.4,.16,.012,1,_e),Sn(e+.5,.055,118.8-t,.54,.012,.44,5394249)}for(let e of[-1,1]){let t=e*10;Sn(t,1.3,58,1.1,2.6,1.15,6512469),Jt(bi+t,58,1.1,1.15),Sn(t,2.97,58,.34,.55,.34,_e),Sn(t,3.3,58,.52,.15,.52,Ke);let n=e>0?62-bi-10.5:61,i=e*(10.5+n/2);Sn(i,.42,58,n,.84,.55,ge),Jt(bi+i,58,n,.55);for(let s=0;s<(e>0?106:128);s++)Sn(e*(10.7+s*.47),1.33,58,.2,1.3,.32,Qe);Sn(e*13.9,1.57,58,6.3,2,.65,3692886),Sn(e*13.9,2.65,58,6.7,.15,1,Ke);for(let s=0;s<6;s++)Sn(e*(11.42+s),1.54,58.34,.83,1.35,.04,_e);for(let s=0;s<40;s++){let r=1.8+1.15*Math.cos(s/39*Math.PI/2)**2;Sn(e*(2.2+s*.18),r/2,58,.032,r,.045,9800040),Sn(e*(2.2+s*.18),r,58,.19,.09,.12,Ke)}for(let s of[.2,.62,1.73])Sn(e*5.75,s,58,7.16,.065,.12,Ke);Jt(bi+e*5.75,58,7.16,.12),Po(e<0?"\u5BB6":"\u9F4A",e*3.4,1.3,58.11,1.43,1.25,"#f3d799")}var Pf=7,If=.14,nl=.32,Lo=.075,Pe=If*Pf+Lo,ir=28.64,Lf=ir+.58,ci=Lf+nl*Pf,zi=8.2,Do=16.8,No=(zi+Do)/2,Uo=Do-zi,Sf=[-52,-47.5,Do,Do+.04,41.9,42,43.5,44],dm=[-22,-14.1,ir,ci];function Ls(e,t){return e>Do&&e<42&&t>=ir&&t<ci?-Pe:-Pe*Math.max(0,Math.min(1,(e+52)/4.5,(44-e)/.5,(t+22)/7.9,(ci-t)/(ci-ir)))}function Df(e,t,n,i,s,r,a){let o=e-i/2,l=e+i/2,c=n-r/2,f=n+r/2;function h(d,u,m,x){m>d&&x>u&&rr((d+m)/2,t,(u+x)/2,m-d,s,x-u,a)}h(o,c,l,Math.min(f,-22)),h(o,Math.max(c,ci),l,f),h(o,Math.max(c,-22),Math.min(l,-52),Math.min(f,ci)),h(Math.max(o,44),Math.max(c,-22),l,Math.min(f,ci))}Df(0,-.15,0,650,.15,650,12569264);Df(0,-.06,0,162,.11,124,13945785);for(let e=-80;e<81;e+=3)Df(e,.002,0,.018,.003,124,10985362);for(let e=-60;e<61;e+=3)Df(0,.002,e,162,.003,.018,10985362);var Ka=[];for(let e=0;e<Sf.length-1;e++)for(let t=0;t<3;t++){let n=Sf[e],i=Sf[e+1],s=dm[t],r=dm[t+1];if(t===2&&e===1){let h=function(d,u,m){let x=Ls(d,m);Ka.push(d,-Pe,s,d,x,m,u,-Pe,s,u,-Pe,s,d,x,m,u,x,m)},o=zi,l=Re-Za,c=Re+Za,f=Yt-c1;h(n,l,r),h(l,c,f),h(c,o,r),Ka.push(o,-Pe,s,o,-Pe,r,i,-Pe,r,o,-Pe,s,i,-Pe,r,i,-Pe,s);continue}if(t===2&&e===3){Ka.push(n,-Pe,s,n,-Pe,r,i,-Pe,r,n,-Pe,s,i,-Pe,r,i,-Pe,s);continue}let a=[[n,s],[n,r],[i,r],[i,s]];(e===0&&t===2||e===Sf.length-2&&t===0)&&a.push(a.shift());for(let o of[0,1,2,0,2,3]){let[l,c]=a[o];Ka.push(l,Ls(l,c)-.005,c)}}var ju=new rn;ju.setAttribute("position",new ee(Ka,3));ju.computeVertexNormals();var Em=new Rt(ju,new Gt({color:13945785}));Em.receiveShadow=!0;Ze.add(Em);Sn(0,.012,56,25,.014,12,12156521);for(let e=-25;e<=25;e++)Sn(e*.5,.022,56,.012,.005,12,Qe);for(let e=0;e<24;e++)Sn(0,.023,50+e*.5,25,.005,.012,Qe);st(0,-.02,72,162,.04,20,5592404);for(let e=0;e<12;e++)Sn(12,.026,63+e*1.5,5,.01,.66,_e);var sr=document.createElement("canvas");sr.width=2048;sr.height=1024;var ht=sr.getContext("2d"),or=91,ko=42.6,Qi=-2,er=7.2,Ei=ko/2,Ki=or/2-Ei,Qn=sr.width/or,_n=sr.height/ko,Ju=6,$u=1.03,Am=.11,Ti=Am+Ju*$u+.38,Vu=-46,Cm=41,Fo=1024+(Vu-Qi)*Qn,Nf=1024+(Cm-Qi)*Qn,bf=13.05,Nr=7.461,Rm=1.135,il=[-8.048,7.352,23.902].map(e=>1024+(e-Qi)*Qn);function Uf(e,t){let n=Ei-t;e.beginPath(),e.moveTo(-Ki,-n),e.lineTo(Ki,-n),e.arc(Ki,0,n,-Math.PI/2,Math.PI/2),e.lineTo(-Ki,n),e.arc(-Ki,0,n,Math.PI/2,3*Math.PI/2),e.closePath()}function Ku(e,t,n=!0){ht.save(),ht.translate(sr.width/2,sr.height/2),ht.scale(Qn,_n),Uf(ht,e),ht.fillStyle=ht.strokeStyle=t,ht.lineWidth=.105,n?ht.fill():ht.stroke(),ht.restore()}function Pm(e,t){return Math.hypot(Math.max(0,Math.abs(e-1024)/Qn-Ki),(t-512)/_n)}ht.save();ht.translate(1024,512);ht.scale(Qn,_n);var Im=ht.createRadialGradient(-Ki,0,Ei,-Ki,0,Ei+9);for(let[e,t]of[[0,"#7d815b"],[.12,"#85845e"],[.16,"#817e69"],[.35,"#888377"],[1,"#888377"]])Im.addColorStop(e,t);ht.fillStyle=Im;ht.fillRect(-or/2,-Ei,Ei,Ei);ht.restore();Ku(0,"#ac5050");Ku(Ti,"#918576");ht.fillStyle="#ac5050";ht.fillRect(Fo,1024-Ti*_n,Nf-Fo,Ti*_n);var pm=137;function Or(){return(pm=pm*16807%2147483647)/2147483647}for(let e=0;e<6e4;e++){let t=Or()*2048,n=Or()*1024;Pm(t,n)<Ei-Ti&&(ht.fillStyle=e%2?"#b39d84a0":"#70775280",ht.fillRect(t,n,4,3))}ht.save();ht.translate(1024,512);ht.scale(Qn,_n);Uf(ht,Ti);ht.clip();for(let e=0;e<410;e++){let t=Or()*78-39,n=Or()*30-15,i=.25+Or()*2.3,s=ht.createRadialGradient(t,n,0,t,n,i);s.addColorStop(0,e%3?"#e3c9ad65":"#62705160"),s.addColorStop(1,"#aa996000"),ht.fillStyle=s,ht.fillRect(t-i,n-i,2*i,2*i)}for(let e=0;e<6;e++)ht.strokeStyle="#65764c26",ht.lineWidth=.4+e*.24,ht.stroke();ht.restore();ht.save();ht.translate(1024,512);ht.scale(Qn,_n);Uf(ht,Ti);ht.clip();var Lm=-18.74-Qi;ht.fillStyle="#91b689";ht.fillRect(Lm,-Ei,or,ko);ht.beginPath();ht.rect(Lm,-Ei,or,ko);ht.clip();for(let[e,t,n]of[[-2.69,12.43,1.3],[14.6,1.12,1.5],[-1.08,6.06,.75],[-10.63,-.23,.64],[3.26,17.41,.82]])for(let i=0;i<11;i++){let s=e-Qi+n*Math.sin(5*i)*.72,r=t-er+n*Math.sin(2*i)*.46,a=n*(.32+.06*(i%5)),o=ht.createRadialGradient(s,r,0,s,r,a);o.addColorStop(0,"#473f4352"),o.addColorStop(1,"#65555400"),ht.fillStyle=o,ht.fillRect(s-a,r-a,2*a,2*a)}ht.restore();ht.strokeStyle="#fbf3da";ht.lineWidth=2;var Dm=[];for(let e of il){let t=e===il[2];for(let n of[-1,1]){let a=function(c,f,h,d){ht.beginPath(),ht.arc(0,c,f,h,d),ht.stroke()},i=t?512+n*Rm*_n:512+n*bf*_n,s=t?n:-n;ht.save(),ht.translate(e,i),ht.scale((t?.8:1)*Nr*Qn/170,s);let r=t?210:bf*_n;ht.fillStyle="#b95861",ht.fillRect(-56,0,112,131),ht.strokeRect(-170,0,340,r),ht.strokeRect(-56,0,112,131),a(131,41,0,Math.PI*2),a(36,150,0,Math.PI);for(let c of[-1,1])ht.strokeRect(c*150,0,.5,36);t||(ht.fillRect(-40,r,80,1),a(r,41,Math.PI,Math.PI*2)),ht.restore();let o=Qi+(e-1024)*or/2048,l=er+(i-512)*ko/1024;Dm.push({bx:o,bz:l,dir:s,split:t})}t||(ht.fillStyle="#b95861",ht.beginPath(),ht.arc(e,512,40,0,Math.PI*2),ht.fill(),ht.beginPath(),ht.moveTo(e-Nr*Qn,512),ht.lineTo(e+Nr*Qn,512),ht.stroke())}ht.save();ht.translate(il[0],512);ht.scale(Qn,_n);ht.lineWidth=.052;ht.strokeStyle="#f2db83";ht.strokeRect(-4.5,-8.1,9,16.2);for(let e of[-3,0,3])ht.beginPath(),ht.moveTo(-4.5,e),ht.lineTo(4.5,e),ht.stroke();ht.strokeStyle="#507992";ht.lineWidth=.04;ht.strokeRect(-5.24,-10.74,10.48,21.48);ht.restore();ht.save();var Ff=-20.68,Of=20.13;ht.translate(1024+(Ff-Qi)*Qn,512+(Of-er)*_n);ht.scale(Qn,_n);ht.beginPath();ht.arc(0,0,1.13,0,2*Math.PI);ht.fillStyle="#817f7b";ht.fill();ht.strokeStyle="#454447";ht.lineWidth=.075;ht.stroke();ht.strokeStyle="#cdc8bf";ht.lineWidth=.026;ht.setLineDash([.12,.18]);ht.beginPath();ht.arc(0,0,.85,0,Math.PI*2);ht.stroke();ht.setLineDash([]);ht.strokeStyle="#eae4d4";ht.lineWidth=.055;ht.beginPath();ht.moveTo(-.97,.56);ht.lineTo(.97,-.56);ht.stroke();ht.restore();for(let e=0;e<95e3;e++){let t=Or()*2048,n=Or()*1024;(Pm(t,n)<Ei-.08||t>Fo&&t<Nf&&n>1024-Ti*_n)&&(ht.fillStyle=e%2?"#ffffff12":"#00000014",ht.fillRect(t,n,2,2))}var zu=Ei-Ti+.18;ht.save();ht.translate(1024,512);ht.scale(Qn,_n);ht.fillStyle="#98948c";for(let e of[-1,1]){for(let t=-Ki+1;t<Ki;t+=3.1)ht.fillRect(t-.29,e*zu-.13,.58,.26);for(let t=0;t<15;t++){let n=(t+.5)*Math.PI/15-Math.PI/2;ht.save(),ht.translate(e*(Ki+Math.cos(n)*zu),Math.sin(n)*zu),ht.rotate(e*n),ht.fillRect(-.13,-.29,.26,.58),ht.fillStyle="#45494a";for(let i=-3;i<=3;i++)ht.fillRect(-.105,i*.074,.21,.042);ht.restore()}}ht.restore();for(let e=0;e<=Ju;e++){let t=Am+e*$u;Ku(t,"#fff2dc",!1),ht.fillStyle="#fff2dc",ht.fillRect(Fo,1024-(t+.0525)*_n,Nf-Fo,.105*_n)}for(let e of[Fo+1,Nf-4])ht.fillRect(e,1024-(Ti-.38)*_n,2.5,$u*Ju*_n);var Qu=new Je(sr);Qu.colorSpace=Ae;Qu.anisotropy=8;C1(Dm,er,Pe,st,Jt,Ze);st(Ff-.91,.37-Pe,Of-1.51,.052,.74,.052,5722186);st(Ff-.91,.055-Pe,Of-1.51,.27,.1,.27,_e);Jt(Ff-.91,Of-1.51,.08,.08);var Bf=new Rt(new qe(or,ko),new Gt({map:Qu,alphaTest:.5}));Bf.rotation.x=-Math.PI/2;Bf.position.set(Qi,.018-Pe,er);Bf.receiveShadow=!0;Ze.add(Bf);var Nm=[];function Tf(e,t,n,i,s,r){st(e,s/2,t,n,s,i,r),Nm.push([e,t,n/2,i/2,s])}Op(st,Jt,Ze,Ls);function Um(e,t){let n=$a(e,t);if(n!==null)return n;let i=Fp(e,t);if(i)return i;let s=Ls(e,t);if(e>=-68&&e<=-10&&t>=47.42&&t<=53.18)return Lu(e);if(e<=-43.6&&e>=-66&&t>53.18&&t<=55.48||e<-66&&e>=-79&&t>=54.39&&t<=56.61||e<-78.9&&e>=-80.35&&t>=48.72&&t<=56.6)return .07;if(s<0)return e>=zi&&e<=Do&&t>=ir&&t<ci?-Pe+Lo+If*Math.max(0,1+Math.floor((t-Lf)/nl)):s;let r=R_(e,t);for(let[a,o,l,c,f]of Nm)Math.abs(e-a)<=l&&Math.abs(t-o)<=c&&(r=Math.max(r,f));return r}st(No,-Pe+.013,ir-.14,Uo,.026,.25,Ke);for(let e=0;e<86;e++)st(zi+.05+e*.1,-Pe+.028,ir-.14,.042,.008,.19,3422012);st(No,-Pe+Lo/2,ir+.29,Uo,Lo,.58,ge);for(let e=0;e<Pf;e++){let t=Lo+If*(e+1),n=Lf+(e+.5)*nl;st(No,t/2-Pe,n,Uo,t,nl,9538693),st(No,t-Pe+.005,n-.13,Uo,.011,.045,13420735)}rr(6,-.065,(ci+34.8)/2,21.6,.13,34.8-ci,11709346);st(7.25,.072,31.34,1.88,.144,.24,10262928);Jt(7.25,31.34,1.88,.24);for(let e=0;e<6;e++)rr(6,.003,ci+e*.6,21.6,.007,.015,8748146);for(let e=0;e<28;e++)rr(.45+e*.6,.003,(ci+34.8)/2,.014,.007,34.8-ci,8748146);var Fm=-10,td=zi-Fm,ed=(Fm+zi)/2;rr(ed,-Pe/2,29.94,td,Pe,2.6,ge);st(ed,.07,28.95,td,.14,.62,11906209);st(zi-.13,.07,30.13,.26,.14,2.68,ge);for(let e=0;e<5;e++)st(zi-.016,-.49,29.1+e*.51,.035,1.01,.498,11183254);for(let e=0;e<3;e++)st(zi-.011,-.23-e*.255,30.07,.04,.012,2.56,8486263);for(let e=0;e<9;e++)st(zi-.4-e*.18,.076,29.23,.174,.154,.42,11644323);st(No,.008,ci+.035,Uo,.014,.095,15248677);for(let e=0;e<Pf;e++)for(let t of[.03,.065])st(No,Lo+If*(e+1)-Pe+.003,Lf+e*nl+t,Uo,.006,.012,7499626);Jt(ed,29.94,td,2.6);for(let e=0;e<8;e++)st(zi-1.18-e*2.08,-.6,28.62,1.34,.2,.045,5715797);var ts=Math.SQRT1_2,sl=43.25,Oo=-24.25,Om=[];function Bm(e,t){return[sl+(e-t)*ts,Oo+(e+t)*ts]}function Ie(e,t,n,i,s,r,a,o=0){let l=t-s/2,c=t+s/2;if(!o&&c>12.45&&l<15.24){l<12.45&&wf(e,(l+12.45)/2,n,i,12.45-l,r,a),c>15.24&&wf(e,(c+15.24)/2,n,i,c-15.24,r,a);let f=Math.max(12.45,l),h=Math.min(15.24,c),d=(-27.68-Oo)/ts-n-r/2,u=(-25.45-Oo)/ts-n+r/2,m=(46.04-sl)/ts+n-r/2;for(let[x,g]of[[e-i/2,Math.min(d,e+i/2)],[Math.max(e-i/2,u),Math.min(m,e+i/2)]])g>x&&wf((x+g)/2,(f+h)/2,n,g-x,h-f,r,a);return}wf(e,t,n,i,s,r,a,o)}function wf(e,t,n,i,s,r,a,o=0){let[l,c]=Bm(e,n),f=ti.kind(a,i,s,r,tr),h=st(l,t,c,i,s,r,a,f);a===zf&&h[1].multiplyScalar(1.65);let d=h[0];d.makeRotationY(-Math.PI/4).multiply(new fe().makeRotationX(o)),d.scale(new O(i,s,r)).setPosition(l,t,c)}function zm(e,t,n,i){let[s,r]=Bm(e,t);Af.push([s,r,n/2+.34,i/2+.34,!0])}function km(e,t,n,i,s){Ie(0,i/2,e,t,i,n,s),Om.push([e,t/2,n/2,i])}function R_(e,t){let n=(e-sl+t-Oo)*ts,i=(t-Oo-e+sl)*ts,s=0;for(let[r,a,o,l]of Om)Math.abs(n)<=a&&Math.abs(i-r)<=o&&(s=Math.max(s,l));return s}var zf=16758037,Hu=14539471,zr=9410196;Ie(0,7.4,-.25,12.6,14.8,.48,14342089);zm(0,-.5,12.5,1.16);Ie(0,2.25,.09,5.1,2.45,.19,zf);Ie(0,2.03,.205,3.64,1.87,.065,Ur);for(let e of[-1.8,-.9,0,.9,1.8])Ie(e,2.04,.262,.052,1.86,.06,Hu);for(let e of[1.2,2.66,2.94])Ie(0,e,.27,3.65,.05,.06,_e);for(let e of[-1,1])Ie(e*.11,1.98,.323,.038,.48,.06,Ke),Ie(e*2.53,2.28,.24,.16,2.49,.49,zf),Ie(e*3.54,2.07,.05,1.22,1.99,.11,5852486),Ie(e*3.54,2.38,.15,.98,.74,.07,Ur),Ie(e*4.34,1.83,.17,.36,3.65,.47,Co);Ie(0,3.19,.245,5.18,.49,.26,zf);for(let e of[-1,1]){Ie(e*2.04,2.03,.215,.38,1.85,.085,5069664);for(let t=0;t<6;t++)Ie(e*2.04,1.45+t*.2,.27,.32,.025,.02,_e);Ie(e*2.92,2.12,.17,.24,.42,.08,9120035),Ie(e*2.92,2.12,.22,.14,.065,.02,_e)}for(let e=-2;e<=2;e++)Ie(e*1.83,3.31,1.06,.7,.055,.13,16776163);var kf=document.createElement("canvas");kf.width=1024;kf.height=128;var Gf=kf.getContext("2d");Gf.fillStyle="#fffce8";Gf.font="600 82px Georgia,serif";Gf.textAlign="center";Gf.fillText("Y O U R   L I B R A R Y",512,92,982);var Gm=new Je(kf);Gm.colorSpace=Ae;var nd=new Rt(new qe(3.56,.43),new gn({map:Gm,transparent:!0}));nd.rotation.y=-Math.PI/4;nd.position.set(sl-.39*ts,3.2,Oo+.39*ts);Ze.add(nd);for(let e=1;e<=4;e++){let t=e*3.7;if(Ie(0,t-.15,.84,11.8,.3,2.02,Co),Ie(0,t-.36,1.7,11.85,.13,.22,ge),e===4)break;Ie(0,t+1.93,.07,8,1.65,.14,Ur);for(let n=-5;n<=5;n++)Ie(n*.79,t+1.93,.16,.06,1.68,.06,_e);Ie(0,t+.44,1.75,10.52,.9,.19,14342089);for(let n=0;n<3;n++)Ie(0,t+.94+n*.14,1.76,10.5,.04,.052,zr);for(let n=-6;n<=6;n++)Ie(n*.84,t+1.05,1.76,.046,.46,.06,Ke);for(let n of[-1,1])Ie(n*4.81,t+.47,1.7,.34,.96,.26,Qe),Ie(n*4.33,t-.19,.88,.23,.49,1.82,Qe);for(let n of[-3.8,3.8])Ie(n,t+1.84,.42,.28,3.68,.37,Co)}var Vm=.125,Qa=.33,id=1.125;for(let e=0;e<9;e++){let t=(8.5-e)*Qa,n=(e+1)*Vm;Tf(8.7,-26.5+t,65.4,Qa+.001,n,9407105),Tf(47-t,2.1,Qa+.001,48.2,n,9604741);let i=1.5+t,s=9.7-.82*i;km(i,s,Qa+.003,n+.004,11709346),Ie(0,n+.009,i+.128,s,.011,.044,14538440),st(8.7,n+.005,-26.36+t,65.4,.012,.04,Hu),st(46.86-t,n+.005,2.1,.04,.012,48.2,Hu)}km(.75,10.55,1.51,id+.004,11709346);Tf(10,-27.62,68,2.27,id,ge);Tf(47.84,1,1.68,51,id,ge);for(let e of[-1.55,1.55]){for(let t=0;t<4;t++)Ie(e,1.57-t*.375,1.45+t*.99,.056,.98,.056,zr);for(let t of[1.45,1.7,1.95])Ie(e,t-.54,2.93,.057,.057,3.35,zr,Math.atan(Vm/Qa));zm(e,2.9,.06,3.1)}for(let e of[21,37.35]){for(let t=0;t<4;t++)st(e,.51+t*.36,-23.61-t*.96,.057,.97,.057,zr);for(let t of[.45,.72,.96]){let[n]=st(e,0,0,.055,.055,3.25,zr);n.makeRotationX(.355).scale(new O(.055,.055,3.25)).setPosition(e,t+.565,-25.07)}Jt(e,-25.07,.06,3.07)}for(let e of[-11,3,17]){for(let t=0;t<4;t++)st(44.12+t*.96,.51+t*.36,e,.057,.97,.057,zr);for(let t of[.45,.72,.96])Zu(44.06,47.1,t,t+1.13,e,.054,.054,zr);Jt(45.58,e,3.08,.06)}var Wu=6768946;for(let e of[39.25,42.5]){st(e,3.08,-12,.19,.26,8.4,Wu);for(let t of[-16,-12,-8])st(e,1.52,t,.17,3.04,.17,Wu),Jt(e,t,.17,.17),st(e,.16,t,.29,.32,.29,Ke)}for(let e=0;e<21;e++)st(40.88,3.28,-16.35+e*.435,4.07,.16,.105,7953211);for(let e of[-14,-10]){st(42.12,.47,e,.57,.12,2.84,Wu);for(let t of[-1,1])st(42.12,.21,e+t*1.1,.41,.42,.24,Ke);Jt(42.12,e,.57,2.84)}for(let e of[-18,-3.15,16,29])st(e,.55,-24.8,2.5,1.1,1.25,Qe),st(e,1.34,-24.8,2.35,.49,1.13,5472821),Jt(e,-24.8,2.5,1.25);var Bo=31;function ln(){return(Bo=Bo*16807%2147483647)/2147483647}var P_=new ue(.69,.72,.065,24),I_=new ni(.71,.047,6,28).rotateX(Math.PI/2);function Vf(e,t){st(e,.023,t,1,1,1,5785401,P_),st(e,.062,t,1,1,1,9932414,I_);for(let n=0;n<5;n++){let i=1.257*n+e;cn(new O(e+.54*Math.sin(i),.05,t+.54*Math.cos(i)),new O(e,.45,t),.2)}}var Eo=[];Bi.set(ti.sprig,Eo);function ei(e,t,n,i,s=-1/0){for(let r=0;r<9;r++){let a=r*2.4+ln()*.68,o=ln()*1.8-.75,l=.62*i,c=i*(1.15+ln()*.66),f=new fe().makeRotationFromEuler(new Ri(-o,a,ln()*3,"YXZ"));f.scale(new O(c,c*.85,1));let h=(Math.abs(f.elements[0])+Math.abs(f.elements[4]))*.5;f.setPosition(Math.max(s+h,e+Math.sin(a)*l),t+o*l*.84,n+Math.cos(a)*l),Eo.push([f,new jt([6389847,9547110,4485714,7968854][r%4]).multiplyScalar(.9+o*.28)])}}function rl(e,t){let n=4.7+ln()*2.6;Jt(e,t,.5,.5),Vf(e,t);let i=new O(e+.26,n*.48,t-.14);cn(new O(e,0,t),i,.56);for(let s=0;s<10;s++){let r=s*2.4,a=s<7?1.6+ln()*.82:ln()*1.12,o=new O(e+a*Math.cos(r),n+ln()*1.4-a*.57,t+a*Math.sin(r)),l=i.clone().lerp(o,.57);l.y-=.48,cn(i,l,.23),cn(l,o,.13),ei(o.x,o.y,o.z,1.32+ln()*.75)}}for(let e=0;e<480;e++)ln();var ku=new ue(.32,.5,1,8);function cn(e,t,n){let i=t.clone().sub(e),s=new fe().compose(e.clone().lerp(t,.5),new Gn().setFromUnitVectors(new O(0,1,0),i.clone().normalize()),new O(n,i.length(),n));Bi.has(ku)||Bi.set(ku,[]),Bi.get(ku).push([s,new jt(6837062)])}var L_=Bo;for(let[e,t]of[...[-3,5,12,19].map(n=>[43,n]),...[-29,-20,-12,0,9,18,26,32].map(n=>[n,-22])]){let n=(t===-22?8.8:9.6)+ln()*2.55;Jt(e,t,.62,.62),Vf(e,t),cn(new O(e,0,t),new O(e,6,t),.64);for(let i=0;i<6;i++){let s=i*2.4+e*.6,r=new O(e+Math.cos(s)*(1.3+ln()*1.6),n+ln()*2.1,t+Math.sin(s)*2.1),a=new O(e+(r.x-e)*.52,6.9+ln(),t+(r.z-t)*.53);cn(new O(e,4+ln()*2,t),a,.31),cn(a,r,.22);let o=r.clone().add(new O(1.48*Math.sin(s),-1.15,-1.48*Math.cos(s)));cn(a,o,.124),ei(o.x,o.y,o.z,t===-22?1.52:1.06),ei(r.x,r.y,r.z,(t===-22?2.26:1.75)+ln()*.68)}}Vf(37.6,-13.85);Jt(37.6,-13.85,.42,.42);cn(new O(37.6,0,-13.85),new O(37.7,3.6,-13.85),.31);for(let e=0;e<8;e++){let t=37.7+1.42*Math.cos(e*2.4),n=-13.85+Math.sin(e*2.4)*1.3,i=4.4+ln()*1.55;cn(new O(37.7,2.45,-13.85),new O(t,i,n),.11),ei(t,i,n,1.23)}for(let[e,t,n]of[[-44.3,-22.5,8.6],[-31,-20.42,7.4]]){rl(e,t);for(let i=0;i<7;i++){let s=i*2.4,r=new O(e+1.52*Math.sin(s),n+Math.sin(3*s),t+1.47*Math.cos(s));cn(new O(e,3,t),r,.21),ei(r.x,r.y,r.z,2.04)}}var Ef=In-53.78;{Jt(-48.15,17.2,.46,.46),cn(new O(-48.15,Ls(-48.15,17.2),17.2),new O(-48.15,4,17.2),.48);for(let n=0;n<12;n++){let i=new O(-48.15+Math.cos(n*2.4)*1.86,5.01+Math.sin(n*1.7),17.2+Math.sin(n*2.4)*1.7);i.x=Math.max(i.x,Ef+.16),cn(new O(-48.15,3,17.2),i,.18),ei(i.x,i.y,i.z,2.05,Ef)}}{let n=Ls(-47.49,22.7);Jt(-47.49,22.7,.42,.42),cn(new O(-47.49,n,22.7),new O(-47.49,2.35,22.7),.32);for(let i=0;i<11;i++){let s=i*2.4,r=new O(-47.49+1.23*Math.cos(s),3.08+Math.sin(i*1.67),22.7+1.6*Math.sin(s));r.x=Math.max(r.x,Ef+.16),cn(new O(-47.49,1.12,22.7),r,.115),ei(r.x,r.y,r.z,1.6,Ef)}ei(-47.49,n+.72,22.7,.7)}for(let[e,t]of[[29,-15.4],[34.4,-12.5]]){let n=Ls(e,t);Jt(e,t,.36,.36),cn(new O(e,n,t),new O(e,n+2.5,t),.28);for(let i=0;i<10;i++){let s=new O(e+1.7*Math.cos(i*2.4),n+2.85+Math.sin(i*1.7)*.63,t+1.67*Math.sin(i*2.4));cn(new O(e,n+1.38,t),s,.098),ei(s.x,s.y,s.z,1.84)}ei(e,n+4.33,t,1.86)}P1(Ze,Ls,st,Jt,cn,ei);Bo=L_;for(let e=0;e<240;e++)ln();var Hm=[[-4.35,8.7],[12.6,15.8]];for(let[e,t]of Hm){if(Jt(74,e,7,t),e>0)for(let n=0;n<3;n++)st(77,8.16,e+(n-1)*5.6,6.2,.16,5.43,14869974);for(let n=0;n<=3;n++){let i=n*2.65;if(st(74,i+.12,e,7.35,.24,t+.25,n===3?9017995:12434353),n!==3){for(let s of[70.6,77.4]){for(let r=-2;r<=2;r++)st(s,i+1.4,e+r*(t-.26)/4,.22,2.65,.22,5794408);for(let r=0;r<5;r++)st(s,i+.4+r*.19,e,.09,.06,t,12174269)}for(let s of[-1,1])st(74,i+.68,e+s*t/2,7,.94,.16,11909295)}}}for(let e=-51;e<50;e+=9)e<-11&&e%3===0&&Math.abs(e+24)>5&&Math.abs(e-39)>5&&Math.abs(e-9)>5&&rl(73,e),Math.abs(e-5)>6&&e<35&&rl(-76,e);_1(st,Jt);for(let e=-60;e<60;e+=10)Math.abs(e)>15&&rl(e,e<=-50?56.49:55);var D_=Bo;for(let e=-65;e<-14;e+=10){rl(e,e<-50?56.82:e===-45?57.2:55.3);for(let t=0;t<7;t++)Math.abs(e+t*.84+46.1)>3&&ei(e+t*.84,.64,56.5,.63)}Bo=D_;L1(st,Jt);D1(st);for(let[e,t]of[[-71.65,58.65],[-81.9,50],[-81.85,38.6]]){Vf(e,t),Jt(e,t,.68,.68);let n=new O(e,0,t),i=new O(e-.12,3.4,t);cn(n,i,.95);for(let s=0;s<13;s++){let r=s*2.4,a=Math.cos(r),o=Math.sin(r),l=new O(e+a*2,4.4+ln(),t+o*2),c=new O(e+a*4.3,5.7+ln()*2,t+o*4.3);cn(i,l,.36),cn(l,c,.18),ei(c.x,c.y,c.z,2.45),ei(l.x,l.y+1.6,l.z,2);for(let f=0;f<5;f++){let h=l.clone().lerp(c,f*.08);cn(h,h.clone().add(new O(.07,-.45-ln()*1.92,.04)),.021+ln()*.022)}}}for(let e=0;e<22;e++)st(-84.94,.067,61.5-e,.17,.13,.984,12434096);for(let e=0;e<19;e++)st(-84.5+e,.067,61.94,.984,.13,.17,12434096);var Wm=new ue(.052,.065,3.9,12);st(-81.55,1.95,49.64,1,1,1,7567473,Wm);for(let[e,t,n]of[[.49,.12,9980470],[.439,.14,8756129]]){let i=new ue(e,e,t,40).rotateZ(1.46).rotateY(.4);st(-81.55,3.34,49.64,1,1,1,n,i)}Jt(-81.55,49.64,.14,.14);st(-84.54,1.95,59,1,1,1,8882308,Wm);var N_=new ue(.069,.069,.21,10);for(let e=0;e<9;e++)st(-84.54,.37+e*.21,59,1,1,1,e%2?3420978:15118658,N_);Jt(-84.54,59,.14,.14);for(let e of[-1,1])st(e*90,-.026,0,18,.05,162,6579300),st(e*90,.003,3,.1,.01,154,14993291),st(e*81,1,e<0?-11.25:0,.32,2,e<0?93.5:116,e===1?12365456:11183773),Jt(e*81,0,.32,116);for(let e=-56;e<58&&(st(81.18,1,e,.1,2.1,.3,Qe),!(e+4>58));e+=4){for(let t of[.37,1.64])st(81.19,t,e+2,.1,.11,3.42,Qe);for(let t of[.3,3.7])st(81.19,1,e+t,.1,1.34,.11,Qe)}st(0,-.025,-71,162,.045,18,6513506);st(0,.002,-71,162,.009,.1,14993291);st(-48,1,-59,65,2,.35,11183773);Jt(-48,-59,65,.35);var qt=0,Pn=null,To=document.querySelector("#routeHint"),Xu=[["\u64CD\u5834\u671D\u5317 \xB7 \u4FE1\u7FA9\u6A13",11,-6,0,.27],["\u64CD\u5834\u671D\u897F \xB7 \u96C1\u7FD4\u6A13",-18,6,Math.PI/2,.16],["\u64CD\u5834\u671D\u6771 \xB7 \u4EC1\u611B\u6A13",4,6,-Math.PI/2,.12],["\u64CD\u5834\u671D\u5357 \xB7 \u5FE0\u5B5D\u6A13\u8207\u53F8\u4EE4\u81FA",6,-4,Math.PI,.16],["\u6C38\u798F\u8DEF \xB7 \u96C1\u7FD4\u6A13",-95,5,-Math.PI/2,.31],["\u4E94\u5983\u8857 \xB7 \u56DB\u7DAD\u6A13",-46,-76,Math.PI,.21],["\u4E94\u5983\u8857 \xB7 \u6559\u8CC7\u4E2D\u5FC3",11,-76,Math.PI,.21],["\u5FE0\u7FA9\u8DEF \xB7 \u6771\u5317\u89D2",96,-27,Math.PI/2,.22],["\u5FE0\u7FA9\u8DEF \xB7 \u4EC1\u611B\u6A13",96,9,Math.PI/2,.16],["\u5FE0\u7FA9\u8DEF \xB7 \u79D1\u5BE6\u6A13",96,39,Math.PI/2,.2],["\u53F8\u4EE4\u81FA \xB7 \u6B63\u9762",7,17,Math.PI-.25,.32],["\u7A7F\u5802 \xB7 \u671D\u64CD\u5834",9.25,44,0,.01],["\u4EC1\u611B\u6A13 \xB7 \u659C\u770B\u8D70\u5ECA",31,18,-.88,.19],["\u6821\u6176\u5F71\u7247 \xB7 \u9AD8\u8655\u4FEF\u770B",40,-21,Math.PI-.55,-.18,14],["\u6821\u9580\u5167 \xB7 \u7A7F\u5802\u5165\u53E3",-2.5,55.8,.02,.2],["\u8DD1\u9053 \xB7 \u53F8\u4EE4\u81FA\u5074\u9762",17,24,1.97,.085],["\u64CD\u5834 \xB7 \u4EC1\u611B\u6A13\u6B63\u9762",16,1,-Math.PI/2,.155],["\u7A7F\u5802 \xB7 \u56DE\u671B\u6821\u9580",5,36,Math.PI,.05],["\u53F8\u4EE4\u81FA \xB7 \u8DD1\u9053\u659C\u770B\u78DA\u5854",10,19,2.28,.19],["\u7A7F\u5802\u4E2D\u592E \xB7 \u671D\u64CD\u5834",bi+2,39,0,-.055],["\u4EC1\u611B\u6A13 \xB7 \u5168\u666F",-6,2,-Math.PI/2,.12,5],["\u5357\u5074\u8DD1\u9053 \xB7 \u4EC1\u611B\u6A13\u8207\u4FE1\u7FA9\u6A13",-10,26,-1.03,.105],["\u6771\u5357\u89D2 \xB7 \u5C4B\u9802\u7FA4",93,66,.78,-.62,52],["\u5FE0\u5B5D\u6A13 \xB7 \u5C4B\u9802\u8207\u5854\u6A13",-16,-5,Math.PI+.38,-.36,36],["\u4FE1\u7FA9\u6A13 \xB7 \u5C4B\u9802",-2,4,-.13,-.43,35],["\u4EC1\u611B\u6A13\u6771\u5074 \xB7 \u6A5F\u8E0F\u8ECA\u505C\u8ECA\u68DA",66,19,-.45,.15],["\u4E94\u5983\u8857\u4E0A\u7A7A \xB7 \u4FE1\u7FA9\u6A13\u8207\u5F8C\u68DF",-10,-78,-2.5,-.59,38],["\u4FE1\u7FA9\u6A13 \xB7 \u897F\u6BB5\u659C\u5ECA",-5.95,-9,0,.18],["\u6771\u5317\u89D2 \xB7 \u8F49\u89D2\u9023\u5ECA",28,-12,-.89,.04,6],["\u6771\u5357\u89D2 \xB7 \u6CBF\u8857\u68DA\u9802",93,73,.77,-.57,27],["\u5065\u5EB7\u8DEF\u53E3 \xB7 \u6771\u5357\u89D2\u6821\u540D",85,70,.65,.45],["\u5065\u5EB7\u8DEF \xB7 \u5FE0\u5B5D\u6A13\u683C\u67F5",10,68,.51,.46],["\u5716\u66F8\u9928 \xB7 \u9EC3\u8272\u5165\u53E3",34.76,-15.76,-Math.PI/4,.135],["\u5716\u66F8\u9928 \xB7 \u968E\u68AF\u5EE3\u5834",34.6,-21.9,-1.54,.04,3.55],["\u5716\u66F8\u9928 \xB7 \u82B1\u67B6\u4E0B",40.74,-9.3,-.15,.09],["\u5716\u66F8\u9928 \xB7 \u56DE\u671B\u64CD\u5834",42.58,-23.58,2.38,-.08],["\u64CD\u5834 \xB7 \u8DD1\u9053\u8207\u7403\u5834",-2,7.72,0,-Math.PI/2,62],["\u5357\u5074\u76F4\u9053 \xB7 \u671D\u897F",36,25,Math.PI/2,-.14,5.8],["\u6771\u5F4E \xB7 \u4FEF\u770B\u5206\u9053",12,-8,-2.32,-.86,28],["\u897F\u5F4E \xB7 \u4FEF\u770B\u5206\u9053",-14,-8,2.32,-.86,28],["\u5065\u5EB7\u8DEF \xB7 \u897F\u5357\u89D2\u77F3\u6905",-72.5,61.65,.87,.08],["\u6C38\u798F\u8DEF \xB7 \u8ECA\u5EAB\u5916\u89C0",-89,46,-1.05,.17],["B1 \xB7 \u6A5F\u8ECA\u5340\uFF08\u5C40\u90E8\u793A\u610F\uFF09",-28,13,-1.54,-.15,0,1],["B2 \xB7 \u6C7D\u8ECA\u5340\uFF08\u5C40\u90E8\u793A\u610F\uFF09",-12,6,-1.54,.08,0,2],["\u5065\u5EB7\u8DEF\u5074 \xB7 B1 \u8D70\u4E0A\u56DB\u6A13",2.72,1.45,0,.14,0,1],["\u5065\u5EB7\u8DEF\u5074 \xB7 \u4E09\u6A13\u770B\u64CD\u5834",-28.4,Te.west.aisle,-.72,-.33,9.05,0,!0],["\u5065\u5EB7\u8DEF\u5074 \xB7 \u56DB\u6A13\u6CBF\u5ECA",-29.5,Te.west.aisle,-1.39,-.14,12.75,0,!0],["\u4E8C\u6A13 \xB7 \u6D17\u624B\u81FA\u8207\u8D70\u5ECA",-26,Te.west.aisle,-1.46,-.07,5.35,0,!0],["\u56DB\u6A13 \xB7 \u7D2B\u8272\u9023\u6A4B\u5F80\u96FB\u68AF",10.6,Ne,Math.PI/2,-.08,12.75,0,!0],["\u4E09\u6A13 \xB7 \u96FB\u68AF\u524D\u5E73\u53F0",Re,Yt+1.9,0,-.2,9.05,0,!0],["\u4E8C\u6A13 \xB7 \u6771\u68DF\u5F80\u64CD\u5834",23,Te.east.aisle,.56,-.22,5.35,0,!0],["B1 \xB7 \u96FB\u68AF\u8207\u6A13\u68AF\u5165\u53E3",0,4,.065,.03,0,1],["\u56DB\u6A13 \xB7 \u6559\u8CC7\u4E2D\u5FC3\u5F80\u4EC1\u611B\u6A13\uFF08\u8D77\u9EDE\u63A8\u4F30\uFF09",12.78,-35.22,2.94,-.17,14.1,0,!0],["\u56DB\u6A13 \xB7 \u4EC1\u611B\u6A13\u5357\u884C",47.12,-16.4,Math.PI+.28,-.09,12.75,0,!0],["\u56DB\u6A13 \xB7 \u6771\u5357\u77ED\u968E\uFF08\u63A8\u4F30\uFF09",47.12,24.35,Math.PI,-.34,12.75,0,!0],["\u4E00\u6A13 \xB7 \u6821\u9580\u770B\u96FB\u68AF",-3.56,55,0,.06],["\u5FE0\u5B5D\u6A13 \xB7 \u897F\u68DF\u6CBF\u8857\u770B\u9032\u6DF1",-88,52,-1.2,-.46,28],["\u5FE0\u5B5D\u6A13 \xB7 \u6771\u68DF\u6CBF\u8857\u770B\u9032\u6DF1",5,59.6,-.91,-.53,30],["\u5065\u5EB7\u8DEF \xB7 \u6771\u68DF\u8A2D\u5099\u5E73\u53F0",14,56,-.44,.14,10],["\u56DB\u6A13 \xB7 \u5F9E\u96FB\u68AF\u5DE6\u5074\u4E0B\u4E09\u6A13",Re-2.72,Yt+1.45,0,-.5,12.75,0,!0],["\u7A7F\u5802\u51FA\u53E3 \xB7 \u4E0B\u968E\u5F80\u64CD\u5834",9.25,33.2,0,-.52],["\u56DB\u6A13 \xB7 \u6A4B\u4E0A\u53F3\u770B\u64CD\u5834",7,Ne,.45,-.27,12.75,0,!0],["\u7A7F\u5802 \xB7 \u516C\u544A\u677F\u8207\u6A4B\u53F3\u5074",2.1,32,-2.34,.32],["\u4E00\u6A13 \xB7 B1 \u68AF\u53E3\u770B\u516C\u544A\u677F",-.84,Yt+1.45,-1.02,-.12],["\u7A7F\u5802 \xB7 \u56DE\u770B\u516C\u544A\u677F\u8207\u64CD\u5834",3.89,44.85,-.56,-.16],["\u6821\u9580\u5F80\u5167 \xB7 \u516C\u544A\u677F\u6B63\u9762",5.92,53,0,.035],["\u5F71\u7247\u5C0D\u7167 \xB7 \u7A7F\u5802\u5F80\u516C\u544A\u677F",-.91,Yt+1.44,-1.35,-.14],["\u5F71\u7247\u5C0D\u7167 \xB7 \u4E8C\u6A13\u6A4B\u982D",-2.56,Yt+.65,-1.74,-.27,5.35,0,!0],["\u5F71\u7247\u5C0D\u7167 \xB7 \u56DB\u6A13\u904E\u6A4B",11,Ne,1.47,-.25,12.75,0,!0],["16:27 \xB7 \u8DD1\u9053\u56DE\u671B\u7A7F\u5802",18.55,18.74,2.391,-.02],["16:27 \xB7 \u9EC3\u7DDA\u8207\u516C\u544A\u677F\u80CC\u9762",10.6,29.5,2.4,.12],["16:40 \xB7 \u56DB\u6A13\u904E\u6A4B\u770B\u6771\u68DF",-1,Ne,-1.56,-.08,12.75,0,!0],["04:18 \xB7 \u4E94\u6A13\u9732\u5929\u9023\u6A4B",-3.31,36.88,-1.268,-.17,16.45,0,!0],["04:21 \xB7 \u4E94\u6A13\u96FB\u68AF\u8207\u6A13\u68AF",Re,37.24,0,-.09,16.45,0,!0],["03:33 \xB7 \u56DB\u6A13\u6709\u9802\u9023\u6A4B",-3.55,36.09,-1.68,-.13,12.75,0,!0],["\u56DB\u6A13 \xB7 \u6771\u68DF\u6881\u67F1\u8207\u7DDA\u69FD",18.2,33.17,-1.49,-.04,12.75,0,!0],["\u56DB\u6A13 \xB7 \u897F\u68DF\u6881\u67F1\u8207\u7DDA\u69FD",-11.3,33.28,1.42,.07,12.75,0,!0],["\u4E09\u6A13 \xB7 \u9023\u6A4B\u92FC\u6881\u8207\u71C8\u5177",3.55,Ne,-1.53,.61,9.05,0,!0],["\u56DB\u6A13 00:03 \xB7 \u68AF\u53E3\u6A6B\u6881\u8207\u77EE\u7246",-4.18,36.46,-1.649,-.172,12.75,0,!0],["\u56DB\u6A13 00:13 \xB7 \u6771\u7AEF\u9580\u6ABB",4.49,38.47,-1.657,-.039,12.75,0,!0],["\u56DB\u6A13 01:44 \xB7 \u56DE\u770B\u96FB\u68AF\u5EF3",4.8,38.32,1.283,-.16,12.75,0,!0],["00:54 \xB7 \u98F2\u6C34\u6A5F\u65C1\u5DE6\u8F49",40.62,33.41,-1.42,-.21,12.75,0,!0],["00:56 \xB7 \u6771\u68DF\u4E0A\u884C\u77ED\u968E",43.48,33.94,-.49,-.17,12.75,0,!0],["01:01 \xB7 \u5E73\u81FA\u53F3\u8F49\u770B\u9AD8\u5DEE",44.97,29.54,-1.12,-.35,12.75,0,!0],["01:05 \xB7 \u4EC1\u611B\u6A13\u6CBF\u5ECA",47.08,27.74,-.04,-.16,12.75,0,!0],["16:23 \xB7 \u6A4B\u5E95\u4EF0\u8996",9.58,31.65,2.56,1.09],["16:27 \xB7 \u96FB\u68AF\u8207\u65B9\u5B54\u7246",-5.36,38.07,-.49,-.1],["16:28 \xB7 \u897F\u68DF\u7D05\u78DA\u8DEF",-16,50.3,1.57,-.15],["16:28 \xB7 B1 \u6A5F\u8ECA\u67F1\u5217",-39,13,-1.57,-.19,0,1],["16:28 \xB7 B2 \u56DE\u671B\u4E0A\u5C64\u8ECA\u4F4D",-9,6,-1.72,.12,0,2],["16:33 \xB7 \u8B66\u885B\u5BA4\u4E0A\u65B9 \xB7 \u4E8C\u6A13\u958B\u653E\u5E73\u53F0",-7.42,36.48,3.02,-.24,5.35,0,!0],["16:33 \xB7 \u4E09\u6A13\u95B1\u5831\u5340",-10.36,36.18,1.65,-.14,9.05,0,!0],["16:33 \xB7 \u4E09\u6A13\u5C55\u677F\u8207\u6A4B\u53E3",-6.13,37.88,-1.58,-.11,9.05,0,!0],["16:40 \xB7 \u6771\u5ECA\u82B1\u76C6\u53CA\u6C34\u69FD",32.25,33.45,-1.58,-.15,12.75,0,!0],["16:40 \xB7 \u8F49\u89D2\u6298\u8FD4",45.58,29.02,2.15,-.19,12.75,0,!0],["02:57 \xB7 B1 \u5DE6\u4E0B\u53F3\u4E0A",-.83,5.3,0,-.07,0,1],["02:59 \xB7 B1 \u770B\u897F\u5074\u4EAE\u53E3",-2.44,5.67,1.57,-.26,0,1],["03:19 \xB7 B2 \u56DE\u770B\u96FB\u68AF",.56,4.76,-.12,-.02,0,2],["03:21 \xB7 B2 \u897F\u5411\u8ECA\u9053",-.44,6,1.55,-.02,0,2],["03:33 \xB7 B2 \u6771\u5411\u8ECA\u9053",4.6,6,-1.69,.12,0,2],["01:27 \xB7 \u6CBF\u570D\u7246\u5F80\u6C38\u798F\u8DEF",-73,55.6,Math.PI/2,-.12],["01:35 \xB7 B1 \u6A5F\u8ECA\u5761\u9053\u5165\u53E3",-79.36,47.8,-Math.PI/2,-.22],["01:40 \xB7 B1 \u6A6B\u5411\u6392\u6C34\u6E9D",-65-Re,13,-Math.PI/2,-.28,0,1],["01:43 \xB7 B1 \u5DE6\u770B\u6C7D\u8ECA\u9053",-56,13,-.89,-.37,0,1],["\u6C38\u798F\u8DEF \xB7 \u8ECA\u8F1B\u51FA\u5165\u53E3",-89,45,-1.32,.085],["\u6C7D\u8ECA\u5761\u9053 \xB7 \u5F80 B2",-83,42.22,-Math.PI/2,-.17],["B2 \xB7 \u4E0A\u5761\u56DE\u6C38\u798F\u8DEF",-38,7.42,Math.PI/2,.09,0,2],["\u4E09\u6A13 \xB7 \u51FA\u96FB\u68AF\u770B\u623F\u9593",Re,35.69,3.02,-.11,9.05,0,!0],["02:08 \xB7 \u4E09\u6A13\u623F\u9580\u5F80\u9023\u6A4B",-7.64,37.61,-1.89,-.105,9.05,0,!0],["\u5065\u5EB7\u8DEF \xB7 \u6821\u540D\u8207\u4E0A\u5C64\u7ACB\u9762",-5,72,0,.31],["\u6821\u9580 \xB7 \u4EF0\u770B\u4E09\u6A13\u8207\u6A4B\u982D",6,56,.45,.52],["\u64CD\u5834 \xB7 \u56DE\u770B\u9023\u6A4B\u8207\u65B9\u5B54\u7246",14.7,9.4,2.82,.29],["02:06 \xB7 \u4E09\u6A13\u6AC3\u53F0\u8207\u5F71\u5370\u6A5F",-11.33,36.45,-1.97,-.15,9.05,0,!0],["03:12 \xB7 \u56DB\u6A13\u62C9\u7C3E\u9580\u8207\u9AD8\u7A97",-4.94,35.78,3.14,-.23,12.75,0,!0],["03:55 \xB7 \u4E94\u6A13\u5C55\u793A\u6AC3\u8207\u958B\u653E\u5E73\u53F0",-5.74,35.23,3.1,-.36,16.45,0,!0],["04:15 \xB7 \u4E94\u6A13\u4FEF\u770B\u5065\u5EB7\u8DEF",-4.9,39.65,3.06,-.22,16.45,0,!0],["\u5065\u5EB7\u8DEF \xB7 \u5C0D\u7167\u6821\u9580\u5916\u89C0",.12,77.59,.203,.082],["\u4E94\u6A13 \xB7 \u5C55\u793A\u6AC3\u65C1\u8F49\u5411\u897F\u5ECA",-6.25,35.57,1.87,-.18,16.45,0,!0],["\u6821\u9580 \xB7 \u4EF0\u770B\u6771\u68DF\u8F49\u89D2",0,48,-1.16,.64],["\u6821\u9580 \xB7 \u6771\u68DF\u6A4B\u4E0B",0,48,-1.16,.13],["\u4E8C\u6A13 \xB7 \u6771\u6A4B\u982D\u9580\u53E3",5,37.8,-1.55,-.08,5.35,0,!0],["\u4E09\u6A13 \xB7 \u6771\u6A4B\u982D\u5F80\u6821\u9580",14.55,38.05,3.14,-.24,9.05,0,!0],["\u56DB\u6A13 \xB7 \u6A4B\u53E3\u770B\u8F49\u89D2\u82B1\u76C6",12.06,38.27,-2.21,-.26,12.75,0,!0],["\u56DB\u6A13 \xB7 \u6821\u9580\u5074\u56DE\u770B\u6A4B\u53E3",14.55,42.94,.33,-.22,12.75,0,!0],["\u4E94\u6A13 \xB7 \u9732\u5929\u6A4B\u5F80\u6771\u7AEF",6,37.94,-1.57,-.08,16.45,0,!0],["\u4E94\u6A13 \xB7 \u6771\u7AEF\u77ED\u5E73\u53F0",12.33,39.92,.2,-.22,16.45,0,!0],["\u4E09\u6A13 \xB7 \u62D6\u628A\u69FD\u65C1\u770B\u897F\u5F4E\u9053",Te.west.right-6*In-1.65,32.09,-.46,-.32,9.05,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u9762\u5411\u6AC3\u7246\uFF08\u53F3\u767D\u78DA\u68AF\u3001\u5DE6\u65B9\u5B54\u7246\u68AF\uFF09",In-55,33.26,1.57,-.12,5.35,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u64CD\u5834\u5074\u767D\u78DA\u68AF",In-57.44,30,1.57,-.06,5.35,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E09\u6A13\u5065\u5EB7\u8DEF\u5074\u65B9\u5B54\u7246\u68AF",In-58.2,36.52+wu,1.57,-.43,9.05,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u6728\u5730\u677F\u671B\u767D\u78DA\u901A\u9053",In-55.25,33.26,0,-.14,5.35,0,!0],["\u897F\u5F4E\u9053 \xB7 \u56DB\u7DAD\u6A13",-38.55,-8,0,.26],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u767D\u78DA\u901A\u9053\u5165\u53E3",In-55.36,29.95,0,-.11,5.35,0,!0]],U_=[[-82,-59.8,-.38,3.1,37.8,43.8],[-82,-61.56,-.38,3.12,46.24,49.15],[-78.5,-61.56,-1.92,.55,49.15,50.12],[-80.78,-61.56,-3.11,3.37,45.78,46.47],[-80.6,-78.6,-.01,2.9,49.1,56.6],[-80.6,-66,.01,2.9,54.25,56.65]];J1(Bi,[tr,...Array.from(ti.mats.keys()).filter(e=>e!==ti.sprig)],U_);tm(Ze,st,Jt);Mf(Bi,[tr,...Array.from(ti.mats.keys()).filter(e=>e!==ti.sprig)],[nm,im,rm]);om(st,Ls);$1(st);var F_=lm(Bi,[tr,...Array.from(ti.mats.keys()).filter(e=>e!==ti.sprig)],Cn);for(let e=Eo.length-1;e>=0;e--){let t=Eo[e][0].elements;if(t[12]>11&&t[12]<48&&t[13]>11.7&&t[14]>-28&&t[14]<-25.2){Eo.splice(e,1);continue}t[12]>44&&t[13]>10&&t[14]>-28&&t[14]<29&&t[12]<49&&Eo.splice(e,1)}var Ao=document.querySelector("select");for(let e of[109,110,111,107,108,100,101,102,103,104,105,106,95,96,97,98,99,85,86,87,88,89,90,91,92,93,94,81,82,83,84,78,79,80,74,75,76,77,72,73,66,67,68,44,52,53,54,55,...Xu.keys()].filter((t,n,i)=>i.indexOf(t)===n))Ao.add(new Option(Xu[e][0],e));Ao.onchange=()=>{let[e,t,n,i,s,r,a=0,o=!1]=Xu[+Ao.value];qt=a?-a:o?Math.round((r-1.65)/3.7):0,Pn=null,tl=o?0:r||0,Be=a?Re+t:t,He=a?Yt+n:n,ms=i,zo=s,Oi&&Hf(),cl.home(),Ao.selectedIndex=0,Ao.blur()};for(let e of[-18,-3.15,16,29])for(let t=-2;t<=2;t++)ei(e+t*.46,1.53,-24.8,.47);ti.bakeContacts(Af);var Xm;for(let[e,t]of Bi){let n=new os(e,ti.mats.get(e)||new Gt,t.length);e===ti.pane&&(Xm=n),t.forEach(([i,s],r)=>{n.setMatrixAt(r,i),n.setColorAt(r,s)}),n.castShadow=n.receiveShadow=!0,Ze.add(n)}ti.capture(Is,Ze,Xm,In);var qm=document.querySelector("#mode"),Zt=document.querySelector("#map").getContext("2d"),tl=0,Be=bi,He=77,ms=0,zo=.27,Oi=!1,Si={},Lr=new xr(-1,1,1,-1,.1,500),mm=document.querySelector("#names"),O_=[...Yu.map(([e,t,n,i,s,r])=>[e,Ve((t+i)/2),r*3.7,an((n+s)/2)]),["\u6A5F\u8E0F\u8ECA\u505C\u8ECA\u68DA",74,8,7],["\u5716\u66F8\u9928\u5165\u53E3",30,1,-17]].map(([e,t,n,i])=>{let s=document.createElement("span");return s.textContent=e,s.className="tag",document.body.append(s),[s,new O(t,n,i)]});mm.onclick=()=>{let e=document.body.classList.toggle("noNames");mm.textContent=e?"\u986F\u793A\u6A13\u540D":"\u96B1\u85CF\u6A13\u540D"};var gm=document.querySelector("#angle"),Br=!1;gm.onclick=()=>{Br=!Br,gm.textContent=Br?"\u5207\u63DB\u6B63\u4FEF\u8996":"\u5207\u63DB\u659C\u8996"};function Hf(){Oi=!Oi,cl.switchMode(),document.body.classList.toggle("air",Oi),qm.textContent=Oi?"\u56DE\u5230\u6B65\u884C":"\u9CE5\u77B0"}qm.onclick=Hf;document.querySelectorAll("footer button:not(#mode)").forEach((e,t)=>e.onclick=()=>{qt=0,Pn=null,tl=0,[Be,He,ms,zo]=[[bi,77,0,.27],[-2,26,0,.04],[0,-15,0,.25],[36,4,-Math.PI/2,.23]][t],Oi&&Hf(),cl.home()});onkeydown=e=>{e.target!==Ao&&(Si[e.code]=!0,e.code==="KeyM"&&!e.repeat&&Hf())};onkeyup=e=>Si[e.code]=!1;onblur=()=>{Si={}};var cl=fm(Is.domElement,()=>({active:Oi,tilted:Br}),(e,t)=>{ms-=e*.005/wi.zoom,zo=nf.clamp(zo-t*.005/wi.zoom,-1.3,1.3)},e=>(wi.zoom=nf.clamp(wi.zoom*e,1,4),wi.updateProjectionMatrix(),wi.zoom)),Dr=cl.view;function B_(e,t){let n=bu(qt,Be-In,He,e-In,t);if(n!==null)return!!n;let i=e-Re,s=Yt-t;if(Pn!==null)return!!gf(qt,Pn,i,s);if(Math.abs(i)<3.82&&s>=0&&s<4.84)return He>Yt&&s<.1&&!!gf(qt,null,i,s);let r=qt===0?sm(e,t):null;if(r!==null)return r;if(qt<=0&&e<-42){let a=Bu(e,t);if(a&&(qt===a.level||qt===0&&Be<=a.start+.08))return!0;let o=Q1(qt,e,t);if(o!==null)return o}return qt<0?F1(qt,i,-s):qt>0&&F_(qt,e,t)||qt===3&&Math.abs(Math.abs(i)-1.43)<.53&&s>-.74&&s<0?!1:qt===3&&Z1(e,t)?!0:qt>0?T1(e,t,Te,qt)||Math.abs(i)<3.45&&s<0&&s>-1.85:Math.abs(i)<3.45&&s<0&&s>-1.85?!0:A_(e,t)?!1:Math.abs(e)<98&&t>-79&&t<81&&!Af.some(([a,o,l,c,f])=>f?Math.abs((e-a+t-o)*ts)<l&&Math.abs((t-o-e+a)*ts)<c:Math.abs(e-a)<l&&Math.abs(t-o)<c)}function xm(e,t){if(B_(e,t)){if(qt=bu(qt,Be-In,He,e-In,t)??qt,Pn!==null||t<=Yt&&He>Yt&&Math.abs(e-Re)<3.82){let n=gf(qt,Pn,e-Re,Yt-t);if(!n)return;qt=n.deck,Pn=n.active}if(Pn===null&&qt<=0){let n=Bu(e,t);qt===0&&n&&Be<=n.start+.08?qt=n.level:qt<0&&e<Mi[-qt-1].start&&(qt=0)}Be=e,He=t}}function z_(){let e=Be-In;if((e<-56||qt===2&&Su(e,He)||qt===1&&e<-53.3&&He<31.06)&&(qt===1||qt===2))return df(qt,e,He);if(Pn!==null)return Ps(Pn,Be-Re,Yt-He);if(qt<0){let t=Mi[-qt-1];if(Be<t.end)return li(t,Be)}return qt===3?Cn(3)+j1(Be,He):qt===-2?-6.2:qt===0?Um(Be,He):Cn(qt)}var _m=performance.now(),ym;function qu(e){let t=Math.max(0,Math.min(.075,(e-_m)/1e3));_m=e;let n=Dr.forward+ +!!(Si.KeyW||Si.ArrowUp)-+!!(Si.KeyS||Si.ArrowDown),i=Dr.right+ +!!(Si.KeyD||Si.ArrowRight)-+!!(Si.KeyA||Si.ArrowLeft),s=t*(Si.ShiftLeft||Si.ShiftRight?10:4.8)/Math.max(1,Math.hypot(n,i)),r=s*(i*Math.cos(ms)-n*Math.sin(ms)),a=s*(-n*Math.cos(ms)-i*Math.sin(ms)),o=[qt,Pn,Be,He,ms,zo,tl,Oi,Br,Dr.x,Dr.z,Dr.zoom,wi.zoom,innerWidth,innerHeight].join(",");if((Oi||!n&&!i)&&o===ym){requestAnimationFrame(qu);return}if(ym=o,Oi){let f=cl.scale(),h=innerWidth*f/2,d=innerHeight*f/2;Object.assign(Lr,{left:-h,right:h,top:d,bottom:-d}),Lr.position.set(Dr.x,160,Dr.z+(Br?79:0)),Lr.rotation.set(Br?-Math.atan2(160,79):-Math.PI/2,0,0),Lr.updateProjectionMatrix(),Lr.updateMatrixWorld();for(let[u,m]of O_){let x=m.clone().project(Lr);u.style.left=(1+x.x)*50+"%",u.style.top=(1-x.y)*50+"%"}}else{let f=Math.max(1,Math.ceil(Math.hypot(r,a)/.075));for(let h=0;h<f;h++)xm(Be+r/f,He),xm(Be,He+a/f);(n||i)&&(tl=0),wi.position.set(Be,tl||1.65+z_(),He),wi.rotation.set(zo,ms,0,"YXZ")}Zt.setTransform(.9,0,0,.9,104,80),Zt.clearRect(-116,-90,232,180),Zt.fillStyle="#93b89d";for(let[,f,h,d,u]of Yu)Zt.fillRect(Ve(f),an(h),(d-f)*Ge,(u-h)*Ge);for(let[f,h,d,u]of Sm)Zt.fillRect(Ve(f),an(h),(d-f)*Ge,(u-h)*Ge);Zt.fillRect(68,50.4,9.9,9.7),Zt.fillRect(Ve(465)-3,an(90),6,1.6),Zt.fillStyle="#ffc447",Zt.beginPath(),Zt.moveTo(39,-28.7),Zt.lineTo(48,-28.7),Zt.lineTo(48,-19.7),Zt.fill(),Zt.fillStyle="#93b89d",Zt.fillRect(Ve(601),an(281),43*Ge,82*Ge);for(let[f,h]of Hm)Zt.fillRect(70.5,f-h/2,7,h);Zt.strokeStyle="#eda482",Zt.save(),Zt.translate(Qi,er),Zt.fillStyle=Zt.strokeStyle,Zt.fillRect(Vu-Qi,Ei-Ti,Cm-Vu,Ti),Zt.lineWidth=Ti,Uf(Zt,Ti/2),Zt.stroke(),Zt.restore(),Zt.strokeStyle="#b7e6cc",Zt.lineWidth=.7;for(let f of il){let h=Qi+(f-1024)*or/2048;if(f===il[2])for(let d of[-1,1])Zt.strokeRect(h-.8*Nr,er+d*Rm,1.6*Nr,d*210/_n);else Zt.strokeRect(h-Nr,er-bf,2*Nr,2*bf)}Zt.fillStyle="white",Zt.textAlign="center",Zt.font="10px sans-serif";for(let[f,h,d]of[["\u64CD\u5834",-30,9],["\u6821\u9580",2,62],["\u4FE1\u7FA9\u6A13",4,-30],["\u4EC1\u611B\u6A13",55,5],["\u5716\u66F8\u9928",33,-16],["\u5317 \u2191",68,-54]])Zt.fillText(f,h,d);let l=Math.abs(Be-Re)<5&&Math.abs(He-Yt)<6,c=qt===-2?"B2":mf(qt);if(To.hidden=Oi||!l&&qt===0,To.textContent=Pn!==null?mf(Pn)+" \u2194 "+mf(Pn+1)+"\u3000"+(He<Yt-2.93?Math.abs(Be-Re)<1.36?"\u4E2D\u6BB5\u968E\u68AF \xB7 \u5F80\u897F\u4E0A\u6A13\uFF0C\u5F80\u6771\u4E0B\u6A13":Be>Re?"\u5F80\u897F\u8F49\u5F4E\u4E0A\u6A13 \xB7 \u5F80\u5357\u4E0B\u6A13":"\u5F80\u5357\u4E0A\u6A13 \xB7 \u5F80\u6771\u8F49\u5F4E\u4E0B\u6A13":Be>Re?"\u5F80\u5317\u4E0A\u968E":"\u5F80\u5357\u4E0A\u968E"):c+"\u3000"+(l?qt===4?"\u4E94\u6A13 \xB7 \u5DE6\u5074\u4E0B\u6A13":qt===3?"\u53F3\u4E0A\u4E94\u6A13 \xB7 \u5DE6\u4E0B\u4E09\u6A13":qt===-2?"\u9762\u5411\u96FB\u68AF\uFF0C\u53F3\u5074\u4E0A B1":qt===-1?"\u5DE6\u4E0B B2 \xB7 \u53F3\u4E0A 1F":"\u9762\u5411\u96FB\u68AF\uFF0C\u53F3\u4E0A\u5DE6\u4E0B":qt<0?"\u5730\u4E0B\u505C\u8ECA\u5340":"\u6CBF\u5ECA\u53EF\u8D70\u5F80\u9023\u6A4B"),Be-In<-56&&(qt===1||qt===2)&&(To.textContent=(He<32.16?"\u64CD\u5834\u5074\u767D\u78DA\u68AF":He>34.52?"\u5065\u5EB7\u8DEF\u5074\u65B9\u5B54\u7246\u68AF":"\u6C38\u798F\u8DEF\u7AEF \xB7 \u5F80\u5317\u767D\u78DA\u68AF\uFF0C\u5F80\u5357\u65B9\u5B54\u7246\u68AF")+"\u30002F \u2194 3F \xB7 \u4F4D\u7F6E\u63A8\u4F30"),qt<0&&Pn===null){let f=Yt+(qt===-1?13:6),h=Mi[-qt-1];Be<h.end&&(To.textContent=c+"\u3000\u5F80\u897F\u4E0A\u5761\u81F3\u6C38\u798F\u8DEF \xB7 \u5F80\u6771\u4E0B\u5761\u81F3\u505C\u8ECA\u5340"),Zt.beginPath(),Zt.moveTo(Re,Yt),Zt.lineTo(Re,f),Zt.moveTo(-81,f),Zt.lineTo(Re+15,f),Zt.strokeStyle="#ffdd74",Zt.lineWidth=2,Zt.stroke()}if(qt===2&&Pn===null&&Be>hn.end&&He>hn.wall&&(To.textContent=Be>hn.screenBack-2?"3F\u3000\u65B9\u5B54\u7246\u5074 \xB7 \u63A5\u9EDE\u5F85\u78BA\u8A8D\uFF0C\u8ACB\u539F\u8DEF\u6298\u8FD4":"3F\u3000\u5065\u5EB7\u8DEF\u5074 \xB7 \u683C\u67F5\u5F8C\u901A\u884C\u7BC4\u570D\u70BA\u63A8\u4F30"),qt===3&&Pn===null&&He<30&&(To.textContent=He>25?"4F\u3000\u6771\u5357\u8F49\u89D2 \xB7 \u9AD8\u5DEE\u63A8\u4F30":Be>45?"4F\u3000\u4EC1\u611B\u6A13 \xB7 \u64CD\u5834\u5728\u897F\u5074":He<-30?"4F\u3000\u6559\u8CC7\u4E2D\u5FC3\u5F80\u5357 \xB7 \u63A5\u9EDE\u63A8\u4F30":"4F\u3000\u5317\u5074\u9023\u5ECA\u5F80\u6771"),qt===3&&Pn===null){Zt.beginPath();for(let[f,h]of[[Re,Yt+1.45],[Re,Ne],[13,Ne],[13,Te.east.aisle],[44.94,Te.east.aisle],[44.94,29.37],[47.12,29.37],[47.12,-26.58],[12.88,-26.58],[12.88,-50.58]])Zt.lineTo(f,h);Zt.strokeStyle="#ffdd74",Zt.lineWidth=2.3,Zt.stroke()}Zt.translate(Be,He),Zt.rotate(-ms),Zt.beginPath(),Zt.moveTo(0,-8),Zt.lineTo(-5,5),Zt.lineTo(5,5),Zt.closePath(),Zt.fillStyle="#ffda55",Zt.fill(),Is.render(Ze,Oi?Lr:wi),Is.shadowMap.autoUpdate&&(Is.shadowMap.autoUpdate=!1),requestAnimationFrame(qu)}requestAnimationFrame(qu)});k_();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

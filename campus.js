(()=>{var Te=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var r2=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};function Sd(e,t,n,i,s){let c=(h,d,u,m,x,g,_=13554128)=>e(t+h,d,u,m,x,g,_),l=s===6;if(i===0){c(0,1.12,.096,n,4.5,.048,6974573),c(0,-.54,.54,n,1.14,1.02,5461335),c(0,.069,.565,n,.1,1.06,8881538),c(0,2.91,.51,n,.1,.95,8223092);for(let h=0;h<5;h++)c(0,.39+.51*h,.127,n,.012,.015,5329237);c(-n/2+.21,1.11,.56,.42,4.46,1.07,7830399),c(0,3.16,.89,n,.45,1.15,10330269),s>=5&&s<=7&&(c(0,3.02,1.53,n,1.15,.19),c(0,3.61,1.53,n,.1,.34,14146266));return}if(l){c(0,1.85,.82,n,3.7,1.49);for(let h=0;h<14;h++)c(0,(h+.5)*3.7/14,1.569,n,.012,.01,10198684);c(0,1.85,1.586,.34,3.7,.04,8621710);for(let h of[-.2,.2])c(h,1.85,1.612,.05,3.7,.07,14146266);if(i===1){c(0,1.46,1.84,.12,1.23,.61,3487802),c(0,1.46,1.86,.14,1.08,.45,9870493);for(let h of[.33,.64])c(0,h,1.69,.31,.22,.22,8488840)}return}let f=s===5||s===7;if(i===1){if(c(0,1.76,.11,n,3.5,.065,3422268),!f)c(0,.48,1.24,n,.96,.16);else{c(0,1.48,.17,n-.53,2.91,.07,4671821),c(0,.04,.77,n,.08,1.38,8946810);for(let h of[-1,1])c(h*(n/2-.16),1.48,.75,.32,2.96,1.16)}c(-n/2+.18,1.85,1.08,.36,3.7,.59),c(0,3.18,1.26,n,.46,.19);return}if(i===2){let h=f?1.52:n-.24,d=f?2:5;c(0,.31,.72,n,.62,1.29),c(0,3.285,.72,n,.83,1.29),c(0,1.745,1.19,h,2.25,.08,6517888),f||c(0,1.22,1.234,h,1.16,.006,9544879);for(let u of[-1,1]){let m=(n-h)/2;c(u*(n-m)/2,1.745,.72,m,2.25,1.29)}for(let u=0;u<=d;u++)c((u/d-.5)*h,1.745,1.261,.066,2.25,.068,14146266);for(let u=0;u<d;u++)c(((u+.5)/d-.5)*h,.85,1.24,h/d-.075,.37,.014,12043206);for(let u of[.64,1.74,2.86])c(0,u,1.279,h,.055,.075,14146266);c(0,.6,1.32,h+.15,.077,.28,14146266);return}c(0,1.78,.11,n,3.5,.065,3422268),c(0,.51,1.24,n,1.02,.19),c(0,1.04,1.24,n,.075,.27,14146266),c(0,1.29,1.24,n,.045,.052,14146266);for(let h=0;h<6;h++)c(n*(h/6-.5),1.18,1.24,.034,.26,.045,14146266);for(let h=0;h<3;h++)c(n*(h/3-.5)+.14,2.24,1.16,.28,2.4,.33)}var wd=Te(()=>{});function o2(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function a2(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ra(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function U0(){let e=ra("canvas");return e.style.display="block",e}function eu(...e){let t="THREE."+e.shift();oo?oo("log",t,...e):console.log(t,...e)}function F0(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function te(...e){e=F0(e);let t="THREE."+e.shift();if(oo)oo("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function ne(...e){e=F0(e);let t="THREE."+e.shift();if(oo)oo("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $o(...e){let t=e.join(" ");t in bd||(bd[t]=!0,te(...e))}function O0(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function br(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gn[e&255]+Gn[e>>8&255]+Gn[e>>16&255]+Gn[e>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[n&63|128]+Gn[n>>8&255]+"-"+Gn[n>>16&255]+Gn[n>>24&255]+Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]).toLowerCase()}function pe(e,t,n){return Math.max(t,Math.min(n,e))}function nu(e,t){return(e%t+t)%t}function c2(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function l2(e,t,n){return e!==t?(n-e)/(t-e):0}function Qo(e,t,n){return(1-n)*e+n*t}function f2(e,t,n,i){return Qo(e,t,1-Math.exp(-n*i))}function h2(e,t=1){return t-Math.abs(nu(e,t*2)-t)}function u2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function d2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function p2(e,t){return e+Math.floor(Math.random()*(t-e+1))}function m2(e,t){return e+Math.random()*(t-e)}function g2(e){return e*(.5-Math.random())}function x2(e){e!==void 0&&(Td=e);let t=Td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _2(e){return e*Ko}function y2(e){return e*ao}function v2(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function M2(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function iu(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function S2(e,t,n,i,s){let r=Math.cos,a=Math.sin,o=r(n/2),c=a(n/2),l=r((t+i)/2),f=a((t+i)/2),h=r((t-i)/2),d=a((t-i)/2),u=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":e.set(o*f,c*h,c*d,o*l);break;case"YZY":e.set(c*d,o*f,c*h,o*l);break;case"ZXZ":e.set(c*h,c*d,o*f,o*l);break;case"XZX":e.set(o*f,c*m,c*u,o*l);break;case"YXY":e.set(c*u,o*f,c*m,o*l);break;case"ZYZ":e.set(c*m,c*u,o*f,o*l);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function su(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function z0(e,t){if(t.constructor===Float32Array)return e;let n=su(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function k0(e,t){if(t.constructor===Float32Array)return e;let n=su(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}function w2(){let e={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=io(s.r),s.g=io(s.g),s.b=io(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[ia]:{primaries:t,whitePoint:i,transfer:sa,toXYZ:Ad,fromXYZ:Cd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:Ad,fromXYZ:Cd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),e}function Ts(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function io(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function Qf(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?jc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}function nh(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}function fh(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ur.fromArray(e,r);let o=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),c=t.dot(ur),l=n.dot(ur),f=i.dot(ur);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}function z2(e,t,n,i,s,r,a,o){let c;if(t.side===Nn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Zs,o),c===null)return null;Rc.copy(o),Rc.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Rc);return l<n.near||l>n.far?null:{distance:l,point:Rc.clone(),object:e}}function Pc(e,t,n,i,s,r,a,o,c,l){e.getVertexPosition(o,Tc),e.getVertexPosition(c,Ec),e.getVertexPosition(l,Ac);let f=z2(e,t,n,i,Tc,Ec,Ac,zd);if(f){let h=new V;Gs.getBarycoord(zd,Tc,Ec,Ac,h),s&&(f.uv=Gs.getInterpolatedAttribute(s,o,c,l,h,new vt)),r&&(f.uv1=Gs.getInterpolatedAttribute(r,o,c,l,h,new vt)),a&&(f.normal=Gs.getInterpolatedAttribute(a,o,c,l,h,new V),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new V,materialIndex:0};Gs.getNormal(Tc,Ec,Ac,d.normal),f.face=d,f.barycoord=h}return f}function ru(){let e=0,t=0,n=0,i=0;function s(r,a,o,c){e=r,t=o,n=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,f,h){let d=(a-r)/l-(o-r)/(l+f)+(o-a)/f,u=(o-a)/f-(c-a)/(f+h)+(c-o)/h;d*=f,u*=f,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}function Xd(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,c=e*o;return(2*n-2*i+r+a)*c+(-3*n+3*i-2*r-a)*o+r*e+n}function V2(e,t){let n=1-e;return n*n*t}function H2(e,t){return 2*(1-e)*e*t}function W2(e,t){return e*e*t}function ta(e,t,n,i){return V2(e,t)+H2(e,n)+W2(e,i)}function X2(e,t){let n=1-e;return n*n*n*t}function q2(e,t){let n=1-e;return 3*n*n*e*t}function Y2(e,t){return 3*(1-e)*e*e*t}function Z2(e,t){return e*e*e*t}function ea(e,t,n,i,s){return X2(e,t)+q2(e,n)+Y2(e,i)+Z2(e,s)}function j2(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=V0(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=t3(e,t,r,n)),e.length>80*n){o=e[0],c=e[1];let f=o,h=c;for(let d=n;d<s;d+=n){let u=e[d],m=e[d+1];u<o&&(o=u),m<c&&(c=m),u>f&&(f=u),m>h&&(h=m)}l=Math.max(f-o,h-c),l=l!==0?32767/l:0}return wa(r,a,n,o,c,l,0),a}function V0(e,t,n,i,s){let r;if(s===h3(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=qd(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=qd(a/i|0,e[a],e[a+1],r);return r&&mo(r,r.next)&&(Ta(r),r=r.next),r}function gr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(mo(n,n.next)||rn(n.prev,n,n.next)===0)){if(Ta(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function wa(e,t,n,i,s,r,a){if(!e)return;!a&&r&&r3(e,i,s,r);let o=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(r?$2(e,i,s,r):J2(e)){t.push(c.i,e.i,l.i),Ta(e),e=l.next,o=l.next;continue}if(e=l,e===o){a?a===1?(e=K2(gr(e),t),wa(e,t,n,i,s,r,2)):a===2&&Q2(e,t,n,i,s,r):wa(gr(e),t,n,i,s,r,1);break}}}function J2(e){let t=e.prev,n=e,i=e.next;if(rn(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,c=n.y,l=i.y,f=Math.min(s,r,a),h=Math.min(o,c,l),d=Math.max(s,r,a),u=Math.max(o,c,l),m=i.next;for(;m!==t;){if(m.x>=f&&m.x<=d&&m.y>=h&&m.y<=u&&Jo(s,o,r,c,a,l,m.x,m.y)&&rn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $2(e,t,n,i){let s=e.prev,r=e,a=e.next;if(rn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,f=s.y,h=r.y,d=a.y,u=Math.min(o,c,l),m=Math.min(f,h,d),x=Math.max(o,c,l),g=Math.max(f,h,d),_=bh(u,m,t,n,i),w=bh(x,g,t,n,i),A=e.prevZ,p=e.nextZ;for(;A&&A.z>=_&&p&&p.z<=w;){if(A.x>=u&&A.x<=x&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&Jo(o,f,c,h,l,d,A.x,A.y)&&rn(A.prev,A,A.next)>=0||(A=A.prevZ,p.x>=u&&p.x<=x&&p.y>=m&&p.y<=g&&p!==s&&p!==a&&Jo(o,f,c,h,l,d,p.x,p.y)&&rn(p.prev,p,p.next)>=0))return!1;p=p.nextZ}for(;A&&A.z>=_;){if(A.x>=u&&A.x<=x&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&Jo(o,f,c,h,l,d,A.x,A.y)&&rn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;p&&p.z<=w;){if(p.x>=u&&p.x<=x&&p.y>=m&&p.y<=g&&p!==s&&p!==a&&Jo(o,f,c,h,l,d,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.nextZ}return!0}function K2(e,t){let n=e;do{let i=n.prev,s=n.next.next;!mo(i,s)&&W0(i,n,n.next,s)&&ba(i,s)&&ba(s,i)&&(t.push(i.i,n.i,s.i),Ta(n),Ta(n.next),n=e=s),n=n.next}while(n!==e);return gr(n)}function Q2(e,t,n,i,s,r){let a=e;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&c3(a,o)){let c=X0(a,o);a=gr(a,a.next),c=gr(c,c.next),wa(a,t,n,i,s,r,0),wa(c,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function t3(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:e.length,l=V0(e,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(a3(l))}s.sort(e3);for(let r=0;r<s.length;r++)n=n3(s[r],n);return n}function e3(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function n3(e,t){let n=i3(e,t);if(!n)return t;let i=X0(n,e);return gr(i,i.next),gr(n,n.next)}function i3(e,t){let n=t,i=e.x,s=e.y,r=-1/0,a;if(mo(e,n))return n;do{if(mo(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let h=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>r&&(r=h,a=n.x<n.next.x?n:n.next,h===i))return a}n=n.next}while(n!==t);if(!a)return null;let o=a,c=a.x,l=a.y,f=1/0;n=a;do{if(i>=n.x&&n.x>=c&&i!==n.x&&H0(s<l?i:r,s,c,l,s<l?r:i,s,n.x,n.y)){let h=Math.abs(s-n.y)/(i-n.x);ba(n,e)&&(h<f||h===f&&(n.x>a.x||n.x===a.x&&s3(a,n)))&&(a=n,f=h)}n=n.next}while(n!==o);return a}function s3(e,t){return rn(e.prev,e,t.prev)<0&&rn(t.next,e,e.next)<0}function r3(e,t,n,i){let s=e;do s.z===0&&(s.z=bh(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,o3(s)}function o3(e){let t,n=1;do{let i=e,s;e=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<n&&(o++,a=a.nextZ,!!a);l++);let c=n;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:e=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(t>1);return e}function bh(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function a3(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function H0(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Jo(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&H0(e,t,n,i,s,r,a,o)}function c3(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!l3(e,t)&&(ba(e,t)&&ba(t,e)&&f3(e,t)&&(rn(e.prev,e,t.prev)||rn(e,t.prev,t))||mo(e,t)&&rn(e.prev,e,e.next)>0&&rn(t.prev,t,t.next)>0)}function rn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function mo(e,t){return e.x===t.x&&e.y===t.y}function W0(e,t,n,i){let s=Nc(rn(e,t,n)),r=Nc(rn(e,t,i)),a=Nc(rn(n,i,e)),o=Nc(rn(n,i,t));return!!(s!==r&&a!==o||s===0&&Dc(e,n,t)||r===0&&Dc(e,i,t)||a===0&&Dc(n,e,i)||o===0&&Dc(n,t,i))}function Dc(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Nc(e){return e>0?1:e<0?-1:0}function l3(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&W0(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ba(e,t){return rn(e.prev,e,e.next)<0?rn(e,t,e.next)>=0&&rn(e,e.prev,t)>=0:rn(e,t,e.prev)<0||rn(e,e.next,t)<0}function f3(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function X0(e,t){let n=Th(e.i,e.x,e.y),i=Th(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function qd(e,t,n,i){let s=Th(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ta(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Th(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h3(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}function Yd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Zd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}function d3(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}function p3(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}function Tr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(jd(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(jd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Yn(e){let t={};for(let n=0;n<e.length;n++){let i=Tr(e[n]);for(let s in i)t[s]=i[s]}return t}function jd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function m3(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ou(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}function to(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Uc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Y0(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function _3(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function y3(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Y0(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let c=_3(r,t,n,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}function Jd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function $d(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}function lu(e,t,n,i){let s=C3(i);switch(n){case jh:return e*t;case Tl:return e*t/s.components*s.byteLength;case El:return e*t/s.components*s.byteLength;case js:return e*t*2/s.components*s.byteLength;case Al:return e*t*2/s.components*s.byteLength;case Jh:return e*t*3/s.components*s.byteLength;case Ji:return e*t*4/s.components*s.byteLength;case Cl:return e*t*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ba:case za:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Ll:return Math.max(e,16)*Math.max(t,8)/4;case Rl:case Il:return Math.max(e,8)*Math.max(t,8)/2;case Dl:case Nl:case Fl:case Ol:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ul:case ka:case Bl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ql:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case jl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ql:case tf:case ef:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nf:case sf:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ga:case rf:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function C3(e){switch(e){case li:case Xh:return{byteLength:1,components:1};case Mo:case qh:case ji:return{byteLength:2,components:1};case wl:case bl:return{byteLength:2,components:4};case Zi:case Sl:case Ni:return{byteLength:4,components:1};case Yh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var n0,Ih,i0,yr,s0,_o,Zs,Nn,qn,vr,yo,Lh,Dh,Nh,r0,Mr,o0,a0,c0,l0,f0,h0,u0,d0,Uh,Fh,p0,m0,g0,x0,_0,y0,v0,M0,S0,kc,Gc,Vc,so,Hc,Wc,Xc,qc,_l,w0,b0,hs,Oh,Bh,zh,kh,Gh,Vh,Hh,Wh,Sr,vo,yl,vl,Vs,rs,Yc,An,T0,Ua,ti,Ml,si,li,Xh,qh,Mo,Sl,Zi,Ni,ji,wl,bl,wr,Yh,Zh,jh,Jh,Ji,Es,Rs,Tl,El,js,Al,Cl,Fa,Oa,Ba,za,Rl,Pl,Il,Ll,Dl,Nl,Ul,Fl,Ol,ka,Bl,zl,kl,Gl,Vl,Hl,Wl,Xl,ql,Yl,Zl,jl,Jl,$l,Kl,Ql,tf,ef,nf,sf,Ga,rf,na,Zc,Bc,vh,Mh,Sh,wh,E0,Va,A0,Ps,Pe,ia,sa,Ie,zc,C0,R0,P0,I0,$h,L0,D0,Kh,Qh,N0,tu,Ri,ro,bd,oo,B0,as,Gn,Td,Ko,ao,of,vt,Wn,V,$f,Ed,oe,Kf,Ad,Cd,Se,Hr,jc,b2,co,T2,th,ei,Ke,Jc,mi,oa,$c,fe,Wr,Hi,E2,A2,Fs,mc,di,Rd,Pd,Pi,aa,C2,Id,Xr,ys,gc,Wo,R2,P2,Ld,Dd,Nd,Ud,I2,qr,eh,Xn,bs,L2,lo,G0,Os,xc,jt,Vn,ca,la,Wi,vs,ih,Ms,Yr,Zr,Fd,sh,rh,oh,ah,ch,lh,Gs,cs,Ss,Xi,_c,jr,Jr,$r,Bs,zs,hr,Xo,yc,vc,ur,gn,Mc,D2,Yi,fa,ha,ee,N2,qo,hh,Hs,U2,Ci,uh,Kr,pi,Yo,En,an,dh,F2,O2,qi,B2,As,ws,ph,Sc,wc,Kc,xn,Od,dr,bc,Bd,Tc,Ec,Ac,mh,Cc,zd,Rc,St,ua,da,Qr,kd,Ic,Gd,k2,Zo,jo,ls,pr,G2,Lc,Ws,Vd,Qc,pa,Qe,Cs,ma,ga,Kt,xa,ae,tl,gi,fo,el,Hd,Wd,gh,xh,_h,ho,_a,nl,ya,uo,va,Ma,Sa,il,po,mr,ni,Eh,os,Ii,u3,Ea,Aa,je,Ca,go,fs,ii,xr,q0,g3,x3,Li,sl,Ot,Ra,rl,ol,Xs,al,cl,ll,fl,xi,qs,hl,ul,dl,Pa,Ys,pl,ml,Z0,gl,xo,Ia,yh,Kd,Qd,La,Fc,Oc,ss,Da,ks,t0,e0,Hn,Ah,_i,_r,Ch,Na,eo,no,Di,xl,au,v3,cu,M3,S3,w3,b3,T3,E3,A3,Rh,Ze,J_,Ph,fu=Te(()=>{n0=0,Ih=1,i0=2,yr=1,s0=2,_o=3,Zs=0,Nn=1,qn=2,vr=0,yo=1,Lh=2,Dh=3,Nh=4,r0=5,Mr=100,o0=101,a0=102,c0=103,l0=104,f0=200,h0=201,u0=202,d0=203,Uh=204,Fh=205,p0=206,m0=207,g0=208,x0=209,_0=210,y0=211,v0=212,M0=213,S0=214,kc=0,Gc=1,Vc=2,so=3,Hc=4,Wc=5,Xc=6,qc=7,_l=0,w0=1,b0=2,hs=0,Oh=1,Bh=2,zh=3,kh=4,Gh=5,Vh=6,Hh=7,Wh=300,Sr=301,vo=302,yl=303,vl=304,Vs=1e3,rs=1001,Yc=1002,An=1003,T0=1004,Ua=1005,ti=1006,Ml=1007,si=1008,li=1009,Xh=1010,qh=1011,Mo=1012,Sl=1013,Zi=1014,Ni=1015,ji=1016,wl=1017,bl=1018,wr=1020,Yh=35902,Zh=35899,jh=1021,Jh=1022,Ji=1023,Es=1026,Rs=1027,Tl=1028,El=1029,js=1030,Al=1031,Cl=1033,Fa=33776,Oa=33777,Ba=33778,za=33779,Rl=35840,Pl=35841,Il=35842,Ll=35843,Dl=36196,Nl=37492,Ul=37496,Fl=37488,Ol=37489,ka=37490,Bl=37491,zl=37808,kl=37809,Gl=37810,Vl=37811,Hl=37812,Wl=37813,Xl=37814,ql=37815,Yl=37816,Zl=37817,jl=37818,Jl=37819,$l=37820,Kl=37821,Ql=36492,tf=36494,ef=36495,nf=36283,sf=36284,Ga=36285,rf=36286,na=2300,Zc=2301,Bc=2302,vh=2303,Mh=2400,Sh=2401,wh=2402,E0=3200,Va=0,A0=1,Ps="",Pe="srgb",ia="srgb-linear",sa="linear",Ie="srgb",zc=7680,C0=519,R0=512,P0=513,I0=514,$h=515,L0=516,D0=517,Kh=518,Qh=519,N0=35044,tu="300 es",Ri=2e3,ro=2001;bd={},oo=null;B0={[kc]:kc,[Vc]:Xc,[Hc]:Hc,[so]:Wc,[Gc]:Gc,[Xc]:Vc,[qc]:qc,[Wc]:so},as=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=1234567,Ko=Math.PI/180,ao=180/Math.PI;of={DEG2RAD:Ko,RAD2DEG:ao,generateUUID:br,clamp:pe,euclideanModulo:nu,mapLinear:c2,inverseLerp:l2,lerp:Qo,damp:f2,pingpong:h2,smoothstep:u2,smootherstep:d2,randInt:p2,randFloat:m2,randFloatSpread:g2,seededRandom:x2,degToRad:_2,radToDeg:y2,isPowerOfTwo:v2,ceilPowerOfTwo:M2,floorPowerOfTwo:iu,setQuaternionFromProperEuler:S2,normalize:k0,denormalize:z0},vt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=pe(this.x,t.x,n.x),this.y=pe(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=pe(this.x,t,n),this.y=pe(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],h=i[s+3],d=r[a+0],u=r[a+1],m=r[a+2],x=r[a+3];if(h!==x||c!==d||l!==u||f!==m){let g=c*d+l*u+f*m+h*x;g<0&&(d=-d,u=-u,m=-m,x=-x,g=-g);let _=1-o;if(g<.9995){let w=Math.acos(g),A=Math.sin(w);_=Math.sin(_*w)/A,o=Math.sin(o*w)/A,c=c*_+d*o,l=l*_+u*o,f=f*_+m*o,h=h*_+x*o}else{c=c*_+d*o,l=l*_+u*o,f=f*_+m*o,h=h*_+x*o;let w=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=w,l*=w,f*=w,h*=w}}t[n]=c,t[n+1]=l,t[n+2]=f,t[n+3]=h}static multiplyQuaternionsFlat(t,n,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],h=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[n]=o*m+f*h+c*u-l*d,t[n+1]=c*m+f*d+l*h-o*u,t[n+2]=l*m+f*u+o*d-c*h,t[n+3]=f*m-o*h-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),h=o(r/2),d=c(i/2),u=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*f*h+l*u*m,this._y=l*u*h-d*f*m,this._z=l*f*m+d*u*h,this._w=l*f*h-d*u*m;break;case"YXZ":this._x=d*f*h+l*u*m,this._y=l*u*h-d*f*m,this._z=l*f*m-d*u*h,this._w=l*f*h+d*u*m;break;case"ZXY":this._x=d*f*h-l*u*m,this._y=l*u*h+d*f*m,this._z=l*f*m+d*u*h,this._w=l*f*h-d*u*m;break;case"ZYX":this._x=d*f*h-l*u*m,this._y=l*u*h+d*f*m,this._z=l*f*m-d*u*h,this._w=l*f*h+d*u*m;break;case"YZX":this._x=d*f*h+l*u*m,this._y=l*u*h+d*f*m,this._z=l*f*m-d*u*h,this._w=l*f*h-d*u*m;break;case"XZY":this._x=d*f*h-l*u*m,this._y=l*u*h-d*f*m,this._z=l*f*m+d*u*h,this._w=l*f*h+d*u*m;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],c=n[9],l=n[2],f=n[6],h=n[10],d=i+o+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>h){let u=2*Math.sqrt(1+i-o-h);this._w=(f-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-i-h);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+f)/u}else{let u=2*Math.sqrt(1+h-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=n._x,c=n._y,l=n._z,f=n._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-n;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,n=Math.sin(n*l)/f,this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+a*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+a*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Ed.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Ed.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),f=2*(o*n-r*s),h=2*(r*i-a*n);return this.x=n+c*l+a*h-o*f,this.y=i+c*f+o*l-r*h,this.z=s+c*h+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=pe(this.x,t.x,n.x),this.y=pe(this.y,t.y,n.y),this.z=pe(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=pe(this.x,t,n),this.y=pe(this.y,t,n),this.z=pe(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,a=n.x,o=n.y,c=n.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $f.copy(this).projectOnVector(t),this.sub($f)}reflect(t){return this.sub($f.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$f=new V,Ed=new Wn,oe=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,c,l)}set(t,n,i,s,r,a,o,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],h=i[7],d=i[2],u=i[5],m=i[8],x=s[0],g=s[3],_=s[6],w=s[1],A=s[4],p=s[7],y=s[2],b=s[5],v=s[8];return r[0]=a*x+o*w+c*y,r[3]=a*g+o*A+c*b,r[6]=a*_+o*p+c*v,r[1]=l*x+f*w+h*y,r[4]=l*g+f*A+h*b,r[7]=l*_+f*p+h*v,r[2]=d*x+u*w+m*y,r[5]=d*g+u*A+m*b,r[8]=d*_+u*p+m*v,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return n*a*f-n*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],h=f*a-o*l,d=o*c-f*r,u=l*r-a*c,m=n*h+i*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(s*l-f*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(f*n-s*c)*x,t[5]=(s*r-o*n)*x,t[6]=u*x,t[7]=(i*c-l*n)*x,t[8]=(a*n-i*r)*x,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+n,0,0,1),this}scale(t,n){return $o("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kf.makeScale(t,n)),this}rotate(t){return $o("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kf.makeRotation(-t)),this}translate(t,n){return $o("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kf.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kf=new oe,Ad=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se=w2();jc=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Hr===void 0&&(Hr=ra("canvas")),Hr.width=t.width,Hr.height=t.height;let s=Hr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Hr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=ra("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ts(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ts(n[i]/255)*255):n[i]=Ts(n[i]);return{data:n,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},b2=0,co=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b2++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qf(s[a].image)):r.push(Qf(s[a]))}else r=Qf(s);i.url=r}return n||(t.images[this.uuid]=i),i}};T2=0,th=new V,ei=class e extends as{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=rs,s=rs,r=ti,a=si,o=Ji,c=li,l=e.DEFAULT_ANISOTROPY,f=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T2++}),this.uuid=br(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){te(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){te(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case Yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case Yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=Wh;ei.DEFAULT_ANISOTROPY=1;Ke=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,c=t.elements,l=c[0],f=c[4],h=c[8],d=c[1],u=c[5],m=c[9],x=c[2],g=c[6],_=c[10];if(Math.abs(f-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+_-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let A=(l+1)/2,p=(u+1)/2,y=(_+1)/2,b=(f+d)/4,v=(h+x)/4,M=(m+g)/4;return A>p&&A>y?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=b/i,r=v/i):p>y?p<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(p),i=b/s,r=M/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=v/r,s=M/r),this.set(i,s,r,n),this}let w=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-f)*(d-f));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(h-x)/w,this.z=(d-f)/w,this.w=Math.acos((l+u+_-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=pe(this.x,t.x,n.x),this.y=pe(this.y,t.y,n.y),this.z=pe(this.z,t.z,n.z),this.w=pe(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=pe(this.x,t,n),this.y=pe(this.y,t,n),this.z=pe(this.z,t,n),this.w=pe(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends as{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ke(0,0,t,n),this.scissorTest=!1,this.viewport=new Ke(0,0,t,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:t,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new co(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Jc{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},oa=class extends ei{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},$c=class extends ei{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},fe=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,r,a,o,c,l,f,h,d,u,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,c,l,f,h,d,u,m,x,g)}set(t,n,i,s,r,a,o,c,l,f,h,d,u,m,x,g){let _=this.elements;return _[0]=t,_[4]=n,_[8]=i,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=c,_[2]=l,_[6]=f,_[10]=h,_[14]=d,_[3]=u,_[7]=m,_[11]=x,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Wr.setFromMatrixColumn(t,0).length(),r=1/Wr.setFromMatrixColumn(t,1).length(),a=1/Wr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*f,u=a*h,m=o*f,x=o*h;n[0]=c*f,n[4]=-c*h,n[8]=l,n[1]=u+m*l,n[5]=d-x*l,n[9]=-o*c,n[2]=x-d*l,n[6]=m+u*l,n[10]=a*c}else if(t.order==="YXZ"){let d=c*f,u=c*h,m=l*f,x=l*h;n[0]=d+x*o,n[4]=m*o-u,n[8]=a*l,n[1]=a*h,n[5]=a*f,n[9]=-o,n[2]=u*o-m,n[6]=x+d*o,n[10]=a*c}else if(t.order==="ZXY"){let d=c*f,u=c*h,m=l*f,x=l*h;n[0]=d-x*o,n[4]=-a*h,n[8]=m+u*o,n[1]=u+m*o,n[5]=a*f,n[9]=x-d*o,n[2]=-a*l,n[6]=o,n[10]=a*c}else if(t.order==="ZYX"){let d=a*f,u=a*h,m=o*f,x=o*h;n[0]=c*f,n[4]=m*l-u,n[8]=d*l+x,n[1]=c*h,n[5]=x*l+d,n[9]=u*l-m,n[2]=-l,n[6]=o*c,n[10]=a*c}else if(t.order==="YZX"){let d=a*c,u=a*l,m=o*c,x=o*l;n[0]=c*f,n[4]=x-d*h,n[8]=m*h+u,n[1]=h,n[5]=a*f,n[9]=-o*f,n[2]=-l*f,n[6]=u*h+m,n[10]=d-x*h}else if(t.order==="XZY"){let d=a*c,u=a*l,m=o*c,x=o*l;n[0]=c*f,n[4]=-h,n[8]=l*f,n[1]=d*h+x,n[5]=a*f,n[9]=u*h-m,n[2]=m*h-u,n[6]=o*f,n[10]=x*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(E2,t,A2)}lookAt(t,n,i){let s=this.elements;return di.subVectors(t,n),di.lengthSq()===0&&(di.z=1),di.normalize(),Fs.crossVectors(i,di),Fs.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Fs.crossVectors(i,di)),Fs.normalize(),mc.crossVectors(di,Fs),s[0]=Fs.x,s[4]=mc.x,s[8]=di.x,s[1]=Fs.y,s[5]=mc.y,s[9]=di.y,s[2]=Fs.z,s[6]=mc.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],h=i[5],d=i[9],u=i[13],m=i[2],x=i[6],g=i[10],_=i[14],w=i[3],A=i[7],p=i[11],y=i[15],b=s[0],v=s[4],M=s[8],P=s[12],T=s[1],C=s[5],R=s[9],O=s[13],D=s[2],W=s[6],z=s[10],k=s[14],F=s[3],U=s[7],H=s[11],Y=s[15];return r[0]=a*b+o*T+c*D+l*F,r[4]=a*v+o*C+c*W+l*U,r[8]=a*M+o*R+c*z+l*H,r[12]=a*P+o*O+c*k+l*Y,r[1]=f*b+h*T+d*D+u*F,r[5]=f*v+h*C+d*W+u*U,r[9]=f*M+h*R+d*z+u*H,r[13]=f*P+h*O+d*k+u*Y,r[2]=m*b+x*T+g*D+_*F,r[6]=m*v+x*C+g*W+_*U,r[10]=m*M+x*R+g*z+_*H,r[14]=m*P+x*O+g*k+_*Y,r[3]=w*b+A*T+p*D+y*F,r[7]=w*v+A*C+p*W+y*U,r[11]=w*M+A*R+p*z+y*H,r[15]=w*P+A*O+p*k+y*Y,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],h=t[6],d=t[10],u=t[14],m=t[3],x=t[7],g=t[11],_=t[15],w=c*u-l*d,A=o*u-l*h,p=o*d-c*h,y=a*u-l*f,b=a*d-c*f,v=a*h-o*f;return n*(x*w-g*A+_*p)-i*(m*w-g*y+_*b)+s*(m*A-x*y+_*v)-r*(m*p-x*b+g*v)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],f=t[10];return n*(a*f-o*l)-i*(r*f-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],h=t[9],d=t[10],u=t[11],m=t[12],x=t[13],g=t[14],_=t[15],w=n*o-i*a,A=n*c-s*a,p=n*l-r*a,y=i*c-s*o,b=i*l-r*o,v=s*l-r*c,M=f*x-h*m,P=f*g-d*m,T=f*_-u*m,C=h*g-d*x,R=h*_-u*x,O=d*_-u*g,D=w*O-A*R+p*C+y*T-b*P+v*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/D;return t[0]=(o*O-c*R+l*C)*W,t[1]=(s*R-i*O-r*C)*W,t[2]=(x*v-g*b+_*y)*W,t[3]=(d*b-h*v-u*y)*W,t[4]=(c*T-a*O-l*P)*W,t[5]=(n*O-s*T+r*P)*W,t[6]=(g*p-m*v-_*A)*W,t[7]=(f*v-d*p+u*A)*W,t[8]=(a*R-o*T+l*M)*W,t[9]=(i*T-n*R-r*M)*W,t[10]=(m*b-x*p+_*w)*W,t[11]=(h*p-f*b-u*w)*W,t[12]=(o*P-a*C-c*M)*W,t[13]=(n*C-i*P+s*M)*W,t[14]=(x*A-m*y-g*w)*W,t[15]=(f*y-h*A+d*w)*W,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,c=n._w,l=r+r,f=a+a,h=o+o,d=r*l,u=r*f,m=r*h,x=a*f,g=a*h,_=o*h,w=c*l,A=c*f,p=c*h,y=i.x,b=i.y,v=i.z;return s[0]=(1-(x+_))*y,s[1]=(u+p)*y,s[2]=(m-A)*y,s[3]=0,s[4]=(u-p)*b,s[5]=(1-(d+_))*b,s[6]=(g+w)*b,s[7]=0,s[8]=(m+A)*v,s[9]=(g-w)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Wr.set(s[0],s[1],s[2]).length(),o=Wr.set(s[4],s[5],s[6]).length(),c=Wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hi.copy(this);let l=1/a,f=1/o,h=1/c;return Hi.elements[0]*=l,Hi.elements[1]*=l,Hi.elements[2]*=l,Hi.elements[4]*=f,Hi.elements[5]*=f,Hi.elements[6]*=f,Hi.elements[8]*=h,Hi.elements[9]*=h,Hi.elements[10]*=h,n.setFromRotationMatrix(Hi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,n,i,s,r,a,o=Ri,c=!1){let l=this.elements,f=2*r/(n-t),h=2*r/(i-s),d=(n+t)/(n-t),u=(i+s)/(i-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===Ri)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ro)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,s,r,a,o=Ri,c=!1){let l=this.elements,f=2/(n-t),h=2/(i-s),d=-(n+t)/(n-t),u=-(i+s)/(i-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===Ri)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===ro)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Wr=new V,Hi=new fe,E2=new V(0,0,0),A2=new V(1,1,1),Fs=new V,mc=new V,di=new V,Rd=new fe,Pd=new Wn,Pi=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],h=s[2],d=s[6],u=s[10];switch(n){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Rd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rd,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},C2=0,Id=new V,Xr=new Wn,ys=new fe,gc=new V,Wo=new V,R2=new V,P2=new Wn,Ld=new V(1,0,0),Dd=new V(0,1,0),Nd=new V(0,0,1),Ud={type:"added"},I2={type:"removed"},qr={type:"childadded",child:null},eh={type:"childremoved",child:null},Xn=class e extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C2++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Pi,i=new Wn,s=new V(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new oe}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Xr.setFromAxisAngle(t,n),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(t,n){return Xr.setFromAxisAngle(t,n),this.quaternion.premultiply(Xr),this}rotateX(t){return this.rotateOnAxis(Ld,t)}rotateY(t){return this.rotateOnAxis(Dd,t)}rotateZ(t){return this.rotateOnAxis(Nd,t)}translateOnAxis(t,n){return Id.copy(t).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Ld,t)}translateY(t){return this.translateOnAxis(Dd,t)}translateZ(t){return this.translateOnAxis(Nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?gc.copy(t):gc.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt(Wo,gc,this.up):ys.lookAt(gc,Wo,this.up),this.quaternion.setFromRotationMatrix(ys),s&&(ys.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(ys),this.quaternion.premultiply(Xr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ud),qr.child=t,this.dispatchEvent(qr),qr.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(I2),eh.child=t,this.dispatchEvent(eh),eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ud),qr.child=t,this.dispatchEvent(qr),qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,t,R2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,P2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(n){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),h=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xn.DEFAULT_UP=new V(0,1,0);Xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;bs=class extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},L2={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=n.getJointPose(x,i),_=this._getHandJoint(l,x);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=f.position.distanceTo(h.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(L2)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new bs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},G0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},xc={h:0,s:0,l:0};jt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=Se.workingColorSpace){return this.r=t,this.g=n,this.b=i,Se.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=Se.workingColorSpace){if(t=nu(t,1),n=pe(n,0,1),i=pe(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=nh(a,r,t+1/3),this.g=nh(a,r,t),this.b=nh(a,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,n=Pe){function i(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Pe){let i=G0[t.toLowerCase()];return i!==void 0?this.setHex(i,n):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=io(t.r),this.g=io(t.g),this.b=io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return Se.workingToColorSpace(Vn.copy(this),t),Math.round(pe(Vn.r*255,0,255))*65536+Math.round(pe(Vn.g*255,0,255))*256+Math.round(pe(Vn.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Se.workingColorSpace){Se.workingToColorSpace(Vn.copy(this),n);let i=Vn.r,s=Vn.g,r=Vn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=f<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,n=Se.workingColorSpace){return Se.workingToColorSpace(Vn.copy(this),n),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=Pe){Se.workingToColorSpace(Vn.copy(this),t);let n=Vn.r,i=Vn.g,s=Vn.b;return t!==Pe?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Os),this.setHSL(Os.h+t,Os.s+n,Os.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Os),t.getHSL(xc);let i=Qo(Os.h,xc.h,n),s=Qo(Os.s,xc.s,n),r=Qo(Os.l,xc.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new jt;jt.NAMES=G0;ca=class e{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=n}clone(){return new e(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},la=class extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Wi=new V,vs=new V,ih=new V,Ms=new V,Yr=new V,Zr=new V,Fd=new V,sh=new V,rh=new V,oh=new V,ah=new Ke,ch=new Ke,lh=new Ke,Gs=class e{constructor(t=new V,n=new V,i=new V){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Wi.subVectors(t,n),s.cross(Wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){Wi.subVectors(s,n),vs.subVectors(i,n),ih.subVectors(t,n);let a=Wi.dot(Wi),o=Wi.dot(vs),c=Wi.dot(ih),l=vs.dot(vs),f=vs.dot(ih),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(l*c-o*f)*d,m=(a*f-o*c)*d;return r.set(1-u-m,m,u)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getInterpolation(t,n,i,s,r,a,o,c){return this.getBarycoord(t,n,i,s,Ms)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ms.x),c.addScaledVector(a,Ms.y),c.addScaledVector(o,Ms.z),c)}static getInterpolatedAttribute(t,n,i,s,r,a){return ah.setScalar(0),ch.setScalar(0),lh.setScalar(0),ah.fromBufferAttribute(t,n),ch.fromBufferAttribute(t,i),lh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ah,r.x),a.addScaledVector(ch,r.y),a.addScaledVector(lh,r.z),a}static isFrontFacing(t,n,i,s){return Wi.subVectors(i,n),vs.subVectors(t,n),Wi.cross(vs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Wi.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,a,o;Yr.subVectors(s,i),Zr.subVectors(r,i),sh.subVectors(t,i);let c=Yr.dot(sh),l=Zr.dot(sh);if(c<=0&&l<=0)return n.copy(i);rh.subVectors(t,s);let f=Yr.dot(rh),h=Zr.dot(rh);if(f>=0&&h<=f)return n.copy(s);let d=c*h-f*l;if(d<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),n.copy(i).addScaledVector(Yr,a);oh.subVectors(t,r);let u=Yr.dot(oh),m=Zr.dot(oh);if(m>=0&&u<=m)return n.copy(r);let x=u*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),n.copy(i).addScaledVector(Zr,o);let g=f*m-u*h;if(g<=0&&h-f>=0&&u-m>=0)return Fd.subVectors(r,s),o=(h-f)/(h-f+(u-m)),n.copy(s).addScaledVector(Fd,o);let _=1/(g+x+d);return a=x*_,o=d*_,n.copy(i).addScaledVector(Yr,a).addScaledVector(Zr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cs=class{constructor(t=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Xi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Xi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Xi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xi):Xi.fromBufferAttribute(r,a),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_c.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_c.copy(i.boundingBox)),_c.applyMatrix4(t.matrixWorld),this.union(_c)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xo),yc.subVectors(this.max,Xo),jr.subVectors(t.a,Xo),Jr.subVectors(t.b,Xo),$r.subVectors(t.c,Xo),Bs.subVectors(Jr,jr),zs.subVectors($r,Jr),hr.subVectors(jr,$r);let n=[0,-Bs.z,Bs.y,0,-zs.z,zs.y,0,-hr.z,hr.y,Bs.z,0,-Bs.x,zs.z,0,-zs.x,hr.z,0,-hr.x,-Bs.y,Bs.x,0,-zs.y,zs.x,0,-hr.y,hr.x,0];return!fh(n,jr,Jr,$r,yc)||(n=[1,0,0,0,1,0,0,0,1],!fh(n,jr,Jr,$r,yc))?!1:(vc.crossVectors(Bs,zs),n=[vc.x,vc.y,vc.z],fh(n,jr,Jr,$r,yc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ss=[new V,new V,new V,new V,new V,new V,new V,new V],Xi=new V,_c=new cs,jr=new V,Jr=new V,$r=new V,Bs=new V,zs=new V,hr=new V,Xo=new V,yc=new V,vc=new V,ur=new V;gn=new V,Mc=new vt,D2=0,Yi=class extends as{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D2++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=N0,this.updateRanges=[],this.gpuType=Ni,this.version=0,this._normalizationScale=t!==void 0?su(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Mc.fromBufferAttribute(this,n),Mc.applyMatrix3(t),this.setXY(n,Mc.x,Mc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.applyMatrix3(t),this.setXYZ(n,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.applyMatrix4(t),this.setXYZ(n,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.applyNormalMatrix(t),this.setXYZ(n,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.transformDirection(t),this.setXYZ(n,gn.x,gn.y,gn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):z0(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):k0(t,this.array)}},fa=class extends Yi{constructor(t,n,i){super(new Uint16Array(t),n,i)}},ha=class extends Yi{constructor(t,n,i){super(new Uint32Array(t),n,i)}},ee=class extends Yi{constructor(t,n,i){super(new Float32Array(t),n,i)}},N2=new cs,qo=new V,hh=new V,Hs=class{constructor(t=new V,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):N2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qo.subVectors(t,this.center);let n=qo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(qo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qo.copy(t.center).add(hh)),this.expandByPoint(qo.copy(t.center).sub(hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},U2=0,Ci=new fe,uh=new Xn,Kr=new V,pi=new cs,Yo=new cs,En=new V,an=class e extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U2++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(o2(t)?ha:fa)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,n,i){return Ci.makeTranslation(t,n,i),this.applyMatrix4(Ci),this}scale(t,n,i){return Ci.makeScale(t,n,i),this.applyMatrix4(Ci),this}lookAt(t){return uh.lookAt(t),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];Yo.setFromBufferAttribute(o),this.morphTargetsRelative?(En.addVectors(pi.min,Yo.min),pi.expandByPoint(En),En.addVectors(pi.max,Yo.max),pi.expandByPoint(En)):(pi.expandByPoint(Yo.min),pi.expandByPoint(Yo.max))}pi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)En.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(En));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)En.fromBufferAttribute(o,l),c&&(Kr.fromBufferAttribute(t,l),En.add(Kr)),s=Math.max(s,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Yi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new V,c[P]=new V;let f=new V,h=new V,d=new V,u=new vt,m=new vt,x=new vt,g=new V,_=new V;function w(P,T,C){l[P]=l[T]=l[C]=1,f.fromBufferAttribute(i,P),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,C),u.fromBufferAttribute(r,P),m.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),h.sub(f),d.sub(f),m.sub(u),x.sub(u);let R=1/(m.x*x.y-x.x*m.y);isFinite(R)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(R),_.copy(d).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(R),o[P].add(g),o[T].add(g),o[C].add(g),c[P].add(_),c[T].add(_),c[C].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let P=0,T=A.length;P<T;++P){let C=A[P],R=C.start,O=C.count;for(let D=R,W=R+O;D<W;D+=3)w(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let p=new V,y=new V,b=new V,v=new V;function M(P){b.fromBufferAttribute(s,P),v.copy(b);let T=o[P];p.copy(T),p.sub(b.multiplyScalar(b.dot(T))).normalize(),y.crossVectors(v,T);let R=y.dot(c[P])<0?-1:1;a.setXYZW(P,p.x,p.y,p.z,R)}for(let P=0,T=i.count;P<T;++P)l[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Yi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,f=new V,h=new V;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(n,m),r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(f),c.add(f),l.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=n.count;d<u;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)En.fromBufferAttribute(t,n),En.normalize(),t.setXYZ(n,En.x,En.y,En.z)}toNonIndexed(){function t(o,c){let l=o.array,f=o.itemSize,h=o.normalized,d=new l.constructor(c.length*f),u=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?u=c[x]*o.data.stride+o.offset:u=c[x]*f;for(let _=0;_<f;_++)d[m++]=l[u++]}return new Yi(d,f,h)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);n.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,h=l.length;f<h;f++){let d=l[f],u=t(d,i);c.push(u)}n.morphAttributes[o]=c}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];f.push(u.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(n))}let r=t.morphAttributes;for(let l in r){let f=[],h=r[l];for(let d=0,u=h.length;d<u;d++)f.push(h[d].clone(n));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,f=a.length;l<f;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},dh=new V,F2=new V,O2=new oe,qi=class{constructor(t=new V(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=dh.subVectors(i,n).cross(F2.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||O2.getNormalMatrix(t),s=this.coplanarPoint(dh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},B2=0,As=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B2++}),this.uuid=br(),this.name="",this.type="Material",this.blending=yo,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uh,this.blendDst=Fh,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=C0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zc,this.stencilZFail=zc,this.stencilZPass=zc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){te(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){te(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(n){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new qi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ws=new V,ph=new V,Sc=new V,wc=new V,Kc=class{constructor(t=new V,n=new V(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ws)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=ws.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ws.copy(this.origin).addScaledVector(this.direction,n),ws.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){ph.copy(t).add(n).multiplyScalar(.5),Sc.copy(n).sub(t).normalize(),wc.copy(this.origin).sub(ph);let r=t.distanceTo(n)*.5,a=-this.direction.dot(Sc),o=wc.dot(this.direction),c=-wc.dot(Sc),l=wc.lengthSq(),f=Math.abs(1-a*a),h,d,u,m;if(f>0)if(h=a*c-o,d=a*o-c,m=r*f,h>=0)if(d>=-m)if(d<=m){let x=1/f;h*=x,d*=x,u=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ph).addScaledVector(Sc,d),u}intersectSphere(t,n){if(t.radius<0)return null;ws.subVectors(t.center,this.origin);let i=ws.dot(this.direction),s=ws.dot(ws)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),f>=0?(r=(t.min.y-d.y)*f,a=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,a=(t.min.y-d.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,ws)!==null}intersectTriangle(t,n,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,h=t.x-a.x,d=t.y-a.y,u=t.z-a.z,m=n.x-a.x,x=n.y-a.y,g=n.z-a.z,_=i.x-a.x,w=i.y-a.y,A=i.z-a.z,p=Math.abs(c),y=Math.abs(l),b=Math.abs(f),v,M,P,T,C,R,O,D,W,z,k,F;if(p>=y&&p>=b?(P=c,R=h,W=m,F=_,c>=0?(v=l,M=f,T=d,C=u,O=x,D=g,z=w,k=A):(v=f,M=l,T=u,C=d,O=g,D=x,z=A,k=w)):y>=b?(P=l,R=d,W=x,F=w,l>=0?(v=f,M=c,T=u,C=h,O=g,D=m,z=A,k=_):(v=c,M=f,T=h,C=u,O=m,D=g,z=_,k=A)):(P=f,R=u,W=g,F=A,f>=0?(v=c,M=l,T=h,C=d,O=m,D=x,z=_,k=w):(v=l,M=c,T=d,C=h,O=x,D=m,z=w,k=_)),P===0)return null;let U=v/P,H=M/P,Y=1/P,j=T-U*R,q=C-H*R,$=O-U*W,S=D-H*W,G=z-U*F,E=k-H*F,N=G*S-E*$,K=j*E-q*G,lt=$*q-S*j;if(s){if(N<0||K<0||lt<0)return null}else if((N<0||K<0||lt<0)&&(N>0||K>0||lt>0))return null;let ct=N+K+lt;if(ct===0)return null;let ft=Y*(N*R+K*W+lt*F);return(ct>0?ft<0:ft>0)?null:this.at(ft/ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends As{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Od=new fe,dr=new Kc,bc=new Hs,Bd=new V,Tc=new V,Ec=new V,Ac=new V,mh=new V,Cc=new V,zd=new V,Rc=new V,St=class extends Xn{constructor(t=new an,n=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Cc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],h=r[c];f!==0&&(mh.fromBufferAttribute(h,t),a?Cc.addScaledVector(mh,f):Cc.addScaledVector(mh.sub(n),f))}n.add(Cc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bc.copy(i.boundingSphere),bc.applyMatrix4(r),dr.copy(t.ray).recast(t.near),!(bc.containsPoint(dr.origin)===!1&&(dr.intersectSphere(bc,Bd)===null||dr.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(Od.copy(r).invert(),dr.copy(t.ray).applyMatrix4(Od),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,dr)))}_computeIntersections(t,n,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],_=a[g.materialIndex],w=Math.max(g.start,u.start),A=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let p=w,y=A;p<y;p+=3){let b=o.getX(p),v=o.getX(p+1),M=o.getX(p+2);s=Pc(this,_,t,i,l,f,h,b,v,M),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=m,_=x;g<_;g+=3){let w=o.getX(g),A=o.getX(g+1),p=o.getX(g+2);s=Pc(this,a,t,i,l,f,h,w,A,p),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],_=a[g.materialIndex],w=Math.max(g.start,u.start),A=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let p=w,y=A;p<y;p+=3){let b=p,v=p+1,M=p+2;s=Pc(this,_,t,i,l,f,h,b,v,M),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let g=m,_=x;g<_;g+=3){let w=g,A=g+1,p=g+2;s=Pc(this,a,t,i,l,f,h,w,A,p),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};ua=class extends ei{constructor(t=null,n=1,i=1,s,r,a,o,c,l=An,f=An,h,d){super(null,a,o,c,l,f,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},da=class extends Yi{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qr=new fe,kd=new fe,Ic=[],Gd=new cs,k2=new fe,Zo=new St,jo=new Hs,ls=class extends St{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new da(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,k2)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Qr),Gd.copy(t.boundingBox).applyMatrix4(Qr),this.boundingBox.union(Gd)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Qr),jo.copy(t.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(jo)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(i),t.ray.intersectsSphere(jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),kd.multiplyMatrices(i,Qr),Zo.matrixWorld=kd,Zo.raycast(t,Ic);for(let a=0,o=Ic.length;a<o;a++){let c=Ic[a];c.instanceId=r,c.object=this,n.push(c)}Ic.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ua(new Float32Array(s*this.count),s,this.count,Tl,Ni));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pr=new Hs,G2=new vt(.5,.5),Lc=new V,Ws=class{constructor(t=new qi,n=new qi,i=new qi,s=new qi,r=new qi,a=new qi){this.planes=[t,n,i,s,r,a]}set(t,n,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ri,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],h=r[5],d=r[6],u=r[7],m=r[8],x=r[9],g=r[10],_=r[11],w=r[12],A=r[13],p=r[14],y=r[15];if(s[0].setComponents(l-a,u-f,_-m,y-w).normalize(),s[1].setComponents(l+a,u+f,_+m,y+w).normalize(),s[2].setComponents(l+o,u+h,_+x,y+A).normalize(),s[3].setComponents(l-o,u-h,_-x,y-A).normalize(),i)s[4].setComponents(c,d,g,p).normalize(),s[5].setComponents(l-c,u-d,_-g,y-p).normalize();else if(s[4].setComponents(l-c,u-d,_-g,y-p).normalize(),n===Ri)s[5].setComponents(l+c,u+d,_+g,y+p).normalize();else if(n===ro)s[5].setComponents(c,d,g,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);let n=G2.distanceTo(t.center);return pr.radius=.7071067811865476+n,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Lc.x=s.normal.x>0?t.max.x:t.min.x,Lc.y=s.normal.y>0?t.max.y:t.min.y,Lc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lc)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vd=new fe,Qc=class e{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];Vd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ws),i[s].setFromProjectionMatrix(Vd,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new Ws),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}},pa=class extends ei{constructor(t=[],n=Sr,i,s,r,a,o,c,l,f){super(t,n,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qe=class extends ei{constructor(t,n,i,s,r,a,o,c,l){super(t,n,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cs=class extends ei{constructor(t,n,i=Zi,s,r,a,o=An,c=An,l,f=Es,h=1){if(f!==Es&&f!==Rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:n,depth:h};super(d,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},ma=class extends Cs{constructor(t,n=Zi,i=Sr,s,r,a=An,o=An,c,l=Es){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,n,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ga=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Kt=class e extends an{constructor(t=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],h=[],d=0,u=0;m("z","y","x",-1,-1,i,n,t,a,r,0),m("z","y","x",1,-1,i,n,-t,a,r,1),m("x","z","y",1,1,t,i,n,s,a,2),m("x","z","y",1,-1,t,i,-n,s,a,3),m("x","y","z",1,-1,t,n,i,s,r,4),m("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(h,2));function m(x,g,_,w,A,p,y,b,v,M,P){let T=p/v,C=y/M,R=p/2,O=y/2,D=b/2,W=v+1,z=M+1,k=0,F=0,U=new V;for(let H=0;H<z;H++){let Y=H*C-O;for(let j=0;j<W;j++){let q=j*T-R;U[x]=q*w,U[g]=Y*A,U[_]=D,l.push(U.x,U.y,U.z),U[x]=0,U[g]=0,U[_]=b>0?1:-1,f.push(U.x,U.y,U.z),h.push(j/v),h.push(1-H/M),k+=1}}for(let H=0;H<M;H++)for(let Y=0;Y<v;Y++){let j=d+Y+W*H,q=d+Y+W*(H+1),$=d+(Y+1)+W*(H+1),S=d+(Y+1)+W*H;c.push(j,q,S),c.push(q,$,S),F+=6}o.addGroup(u,F,P),u+=F,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xa=class e extends an{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let r=[],a=[],o=[],c=[],l=new V,f=new vt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=n;h++,d+=3){let u=i+h/n*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),f.x=(a[d]/t+1)/2,f.y=(a[d+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=n;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ae=class e extends an{constructor(t=1,n=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],d=[],u=[],m=0,x=[],g=i/2,_=0;w(),a===!1&&(t>0&&A(!0),n>0&&A(!1)),this.setIndex(f),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(u,2));function w(){let p=new V,y=new V,b=0,v=(n-t)/i;for(let M=0;M<=r;M++){let P=[],T=M/r,C=T*(n-t)+t;for(let R=0;R<=s;R++){let O=R/s,D=O*c+o,W=Math.sin(D),z=Math.cos(D);y.x=C*W,y.y=-T*i+g,y.z=C*z,h.push(y.x,y.y,y.z),p.set(W,v,z).normalize(),d.push(p.x,p.y,p.z),u.push(O,1-T),P.push(m++)}x.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let T=x[P][M],C=x[P+1][M],R=x[P+1][M+1],O=x[P][M+1];(t>0||P!==0)&&(f.push(T,C,O),b+=3),(n>0||P!==r-1)&&(f.push(C,R,O),b+=3)}l.addGroup(_,b,0),_+=b}function A(p){let y=m,b=new vt,v=new V,M=0,P=p===!0?t:n,T=p===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,g*T,0),d.push(0,T,0),u.push(.5,.5),m++;let C=m;for(let R=0;R<=s;R++){let D=R/s*c+o,W=Math.cos(D),z=Math.sin(D);v.x=P*z,v.y=g*T,v.z=P*W,h.push(v.x,v.y,v.z),d.push(0,T,0),b.x=W*.5+.5,b.y=z*.5*T+.5,u.push(b.x,b.y),m++}for(let R=0;R<s;R++){let O=y+R,D=C+R;p===!0?f.push(D,D+1,O):f.push(D+1,D,O),M+=3}l.addGroup(_,M,p===!0?1:2),_+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tl=class e extends an{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let r=[],a=[];o(s),l(i),f(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let A=new V,p=new V,y=new V;for(let b=0;b<n.length;b+=3)u(n[b+0],A),u(n[b+1],p),u(n[b+2],y),c(A,p,y,w)}function c(w,A,p,y){let b=y+1,v=[];for(let M=0;M<=b;M++){v[M]=[];let P=w.clone().lerp(p,M/b),T=A.clone().lerp(p,M/b),C=b-M;for(let R=0;R<=C;R++)R===0&&M===b?v[M][R]=P:v[M][R]=P.clone().lerp(T,R/C)}for(let M=0;M<b;M++)for(let P=0;P<2*(b-M)-1;P++){let T=Math.floor(P/2);P%2===0?(d(v[M][T+1]),d(v[M+1][T]),d(v[M][T])):(d(v[M][T+1]),d(v[M+1][T+1]),d(v[M+1][T]))}}function l(w){let A=new V;for(let p=0;p<r.length;p+=3)A.x=r[p+0],A.y=r[p+1],A.z=r[p+2],A.normalize().multiplyScalar(w),r[p+0]=A.x,r[p+1]=A.y,r[p+2]=A.z}function f(){let w=new V;for(let A=0;A<r.length;A+=3){w.x=r[A+0],w.y=r[A+1],w.z=r[A+2];let p=g(w)/2/Math.PI+.5,y=_(w)/Math.PI+.5;a.push(p,1-y)}m(),h()}function h(){for(let w=0;w<a.length;w+=6){let A=a[w+0],p=a[w+2],y=a[w+4],b=Math.max(A,p,y),v=Math.min(A,p,y);b>.9&&v<.1&&(A<.2&&(a[w+0]+=1),p<.2&&(a[w+2]+=1),y<.2&&(a[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function u(w,A){let p=w*3;A.x=t[p+0],A.y=t[p+1],A.z=t[p+2]}function m(){let w=new V,A=new V,p=new V,y=new V,b=new vt,v=new vt,M=new vt;for(let P=0,T=0;P<r.length;P+=9,T+=6){w.set(r[P+0],r[P+1],r[P+2]),A.set(r[P+3],r[P+4],r[P+5]),p.set(r[P+6],r[P+7],r[P+8]),b.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),M.set(a[T+4],a[T+5]),y.copy(w).add(A).add(p).divideScalar(3);let C=g(y);x(b,T+0,w,C),x(v,T+2,A,C),x(M,T+4,p,C)}}function x(w,A,p,y){y<0&&w.x===1&&(a[A]=w.x-1),p.x===0&&p.z===0&&(a[A]=y/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function _(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let f=i[s],d=i[s+1]-f,u=(a-f)/d;return(s+u)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=n||(a.isVector2?new vt:new V);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new V,s=[],r=[],a=[],o=new V,c=new fe;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new V)}r[0]=new V,a[0]=new V;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(pe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(n===!0){let u=Math.acos(pe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fo=class extends gi{constructor(t=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,n=new vt){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*f-u*h+this.aX,l=d*h+u*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},el=class extends fo{constructor(t,n,i,s,r,a){super(t,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Hd=new V,Wd=new V,gh=new ru,xh=new ru,_h=new ru,ho=class extends gi{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new V){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,f;this.closed||o>0?l=s[(o-1)%r]:(Wd.subVectors(s[0],s[1]).add(s[0]),l=Wd);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Hd.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Hd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),u),x=Math.pow(h.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),gh.initNonuniformCatmullRom(l.x,h.x,d.x,f.x,m,x,g),xh.initNonuniformCatmullRom(l.y,h.y,d.y,f.y,m,x,g),_h.initNonuniformCatmullRom(l.z,h.z,d.z,f.z,m,x,g)}else this.curveType==="catmullrom"&&(gh.initCatmullRom(l.x,h.x,d.x,f.x,this.tension),xh.initCatmullRom(l.y,h.y,d.y,f.y,this.tension),_h.initCatmullRom(l.z,h.z,d.z,f.z,this.tension));return i.set(gh.calc(c),xh.calc(c),_h.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};_a=class extends gi{constructor(t=new vt,n=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new vt){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(t,s.x,r.x,a.x,o.x),ea(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nl=class extends gi{constructor(t=new V,n=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new V){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(t,s.x,r.x,a.x,o.x),ea(t,s.y,r.y,a.y,o.y),ea(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ya=class extends gi{constructor(t=new vt,n=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new vt){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new vt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends gi{constructor(t=new V,n=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new V){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new V){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends gi{constructor(t=new vt,n=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new vt){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(ta(t,s.x,r.x,a.x),ta(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends gi{constructor(t=new V,n=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new V){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(ta(t,s.x,r.x,a.x),ta(t,s.y,r.y,a.y),ta(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new vt){let i=n,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Xd(o,c.x,l.x,f.x,h.x),Xd(o,c.y,l.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new vt().fromArray(s))}return this}},il=Object.freeze({__proto__:null,ArcCurve:el,CatmullRomCurve3:ho,CubicBezierCurve:_a,CubicBezierCurve3:nl,EllipseCurve:fo,LineCurve:ya,LineCurve3:uo,QuadraticBezierCurve:va,QuadraticBezierCurve3:Ma,SplineCurve:Sa}),po=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new il[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let f=c[l];i&&i.equals(f)||(n.push(f),i=f)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new il[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},mr=class extends po{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new ya(this.currentPoint.clone(),new vt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let r=new va(this.currentPoint.clone(),new vt(t,n),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,r,a){let o=new _a(this.currentPoint.clone(),new vt(t,n),new vt(i,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new Sa(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,n+c,i,s,r,a),this}absarc(t,n,i,s,r,a){return this.absellipse(t,n,i,i,s,r,a),this}ellipse(t,n,i,s,r,a,o,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,n+f,i,s,r,a,o,c),this}absellipse(t,n,i,s,r,a,o,c){let l=new fo(t,n,i,s,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ni=class extends mr{constructor(t){super(t),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new mr().fromJSON(s))}return this}};Eh=class{static triangulate(t,n,i=2){return j2(t,n,i)}},os=class e{static area(t){let n=t.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],r=[];Yd(t),Zd(i,t);let a=t.length;n.forEach(Yd);for(let c=0;c<n.length;c++)s.push(a),a+=n[c].length,Zd(i,n[c]);let o=Eh.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};Ii=class e extends an{constructor(t=new ni([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){let c=[],l=n.curveSegments!==void 0?n.curveSegments:12,f=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1,d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,u=n.bevelThickness!==void 0?n.bevelThickness:.2,m=n.bevelSize!==void 0?n.bevelSize:u-.1,x=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,_=n.extrudePath,w=n.UVGenerator!==void 0?n.UVGenerator:u3,A,p=!1,y,b,v,M;if(_){A=_.getSpacedPoints(f),p=!0,d=!1;let it=_.isCatmullRomCurve3?_.closed:!1;y=_.computeFrenetFrames(f,it),b=new V,v=new V,M=new V}d||(g=0,u=0,m=0,x=0);let P=o.extractPoints(l),T=P.shape,C=P.holes;if(!os.isClockWise(T)){T=T.reverse();for(let it=0,Q=C.length;it<Q;it++){let ot=C[it];os.isClockWise(ot)&&(C[it]=ot.reverse())}}function O(it){let ot=10000000000000001e-36,_t=it[0];for(let xt=1;xt<=it.length;xt++){let Bt=xt%it.length,Ft=it[Bt],ie=Ft.x-_t.x,Ht=Ft.y-_t.y,qt=ie*ie+Ht*Ht,Z=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(_t.x),Math.abs(_t.y)),Re=ot*Z*Z;if(qt<=Re){it.splice(Bt,1),xt--;continue}_t=Ft}}O(T),C.forEach(O);let D=C.length,W=T;for(let it=0;it<D;it++){let Q=C[it];T=T.concat(Q)}function z(it,Q,ot){return Q||ne("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(Q,ot)}let k=T.length;function F(it,Q,ot){let _t,xt,Bt,Ft=it.x-Q.x,ie=it.y-Q.y,Ht=ot.x-it.x,qt=ot.y-it.y,Z=Ft*Ft+ie*ie,Re=Ft*qt-ie*Ht;if(Math.abs(Re)>Number.EPSILON){let xe=Math.sqrt(Z),Be=Math.sqrt(Ht*Ht+qt*qt),Pt=Q.x-ie/xe,on=Q.y+Ft/xe,Qt=ot.x-qt/Be,se=ot.y+Ht/Be,B=((Qt-Pt)*qt-(se-on)*Ht)/(Ft*qt-ie*Ht);_t=Pt+Ft*B-it.x,xt=on+ie*B-it.y;let I=_t*_t+xt*xt;if(I<=2)return new vt(_t,xt);Bt=Math.sqrt(I/2)}else{let xe=!1;Ft>Number.EPSILON?Ht>Number.EPSILON&&(xe=!0):Ft<-Number.EPSILON?Ht<-Number.EPSILON&&(xe=!0):Math.sign(ie)===Math.sign(qt)&&(xe=!0),xe?(_t=-ie,xt=Ft,Bt=Math.sqrt(Z)):(_t=Ft,xt=ie,Bt=Math.sqrt(Z/2))}return new vt(_t/Bt,xt/Bt)}let U=[];for(let it=0,Q=W.length,ot=Q-1,_t=it+1;it<Q;it++,ot++,_t++)ot===Q&&(ot=0),_t===Q&&(_t=0),U[it]=F(W[it],W[ot],W[_t]);let H=[],Y,j=U.concat();for(let it=0,Q=D;it<Q;it++){let ot=C[it];Y=[];for(let _t=0,xt=ot.length,Bt=xt-1,Ft=_t+1;_t<xt;_t++,Bt++,Ft++)Bt===xt&&(Bt=0),Ft===xt&&(Ft=0),Y[_t]=F(ot[_t],ot[Bt],ot[Ft]);H.push(Y),j=j.concat(Y)}let q;if(g===0)q=os.triangulateShape(W,C);else{let it=[],Q=[];for(let ot=0;ot<g;ot++){let _t=ot/g,xt=u*Math.cos(_t*Math.PI/2),Bt=m*Math.sin(_t*Math.PI/2)+x;for(let Ft=0,ie=W.length;Ft<ie;Ft++){let Ht=z(W[Ft],U[Ft],Bt);K(Ht.x,Ht.y,-xt),_t===0&&it.push(Ht)}for(let Ft=0,ie=D;Ft<ie;Ft++){let Ht=C[Ft];Y=H[Ft];let qt=[];for(let Z=0,Re=Ht.length;Z<Re;Z++){let xe=z(Ht[Z],Y[Z],Bt);K(xe.x,xe.y,-xt),_t===0&&qt.push(xe)}_t===0&&Q.push(qt)}}q=os.triangulateShape(it,Q)}let $=q.length,S=m+x;for(let it=0;it<k;it++){let Q=d?z(T[it],j[it],S):T[it];p?(v.copy(y.normals[0]).multiplyScalar(Q.x),b.copy(y.binormals[0]).multiplyScalar(Q.y),M.copy(A[0]).add(v).add(b),K(M.x,M.y,M.z)):K(Q.x,Q.y,0)}for(let it=1;it<=f;it++)for(let Q=0;Q<k;Q++){let ot=d?z(T[Q],j[Q],S):T[Q];p?(v.copy(y.normals[it]).multiplyScalar(ot.x),b.copy(y.binormals[it]).multiplyScalar(ot.y),M.copy(A[it]).add(v).add(b),K(M.x,M.y,M.z)):K(ot.x,ot.y,h/f*it)}for(let it=g-1;it>=0;it--){let Q=it/g,ot=u*Math.cos(Q*Math.PI/2),_t=m*Math.sin(Q*Math.PI/2)+x;for(let xt=0,Bt=W.length;xt<Bt;xt++){let Ft=z(W[xt],U[xt],_t);K(Ft.x,Ft.y,h+ot)}for(let xt=0,Bt=C.length;xt<Bt;xt++){let Ft=C[xt];Y=H[xt];for(let ie=0,Ht=Ft.length;ie<Ht;ie++){let qt=z(Ft[ie],Y[ie],_t);p?K(qt.x,qt.y+A[f-1].y,A[f-1].x+ot):K(qt.x,qt.y,h+ot)}}}G(),E();function G(){let it=s.length/3;if(d){let Q=0,ot=k*Q;for(let _t=0;_t<$;_t++){let xt=q[_t];lt(xt[2]+ot,xt[1]+ot,xt[0]+ot)}Q=f+g*2,ot=k*Q;for(let _t=0;_t<$;_t++){let xt=q[_t];lt(xt[0]+ot,xt[1]+ot,xt[2]+ot)}}else{for(let Q=0;Q<$;Q++){let ot=q[Q];lt(ot[2],ot[1],ot[0])}for(let Q=0;Q<$;Q++){let ot=q[Q];lt(ot[0]+k*f,ot[1]+k*f,ot[2]+k*f)}}i.addGroup(it,s.length/3-it,0)}function E(){let it=s.length/3,Q=0;N(W,Q),Q+=W.length;for(let ot=0,_t=C.length;ot<_t;ot++){let xt=C[ot];N(xt,Q),Q+=xt.length}i.addGroup(it,s.length/3-it,1)}function N(it,Q){let ot=it.length;for(;--ot>=0;){let _t=ot,xt=ot-1;xt<0&&(xt=it.length-1);for(let Bt=0,Ft=f+g*2;Bt<Ft;Bt++){let ie=k*Bt,Ht=k*(Bt+1),qt=Q+_t+ie,Z=Q+xt+ie,Re=Q+xt+Ht,xe=Q+_t+Ht;ct(qt,Z,Re,xe)}}}function K(it,Q,ot){c.push(it),c.push(Q),c.push(ot)}function lt(it,Q,ot){ft(it),ft(Q),ft(ot);let _t=s.length/3,xt=w.generateTopUV(i,s,_t-3,_t-2,_t-1);Ct(xt[0]),Ct(xt[1]),Ct(xt[2])}function ct(it,Q,ot,_t){ft(it),ft(Q),ft(_t),ft(Q),ft(ot),ft(_t);let xt=s.length/3,Bt=w.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);Ct(Bt[0]),Ct(Bt[1]),Ct(Bt[3]),Ct(Bt[1]),Ct(Bt[2]),Ct(Bt[3])}function ft(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function Ct(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return d3(n,i,t)}static fromJSON(t,n){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=n[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new il[s.type]().fromJSON(s)),new e(i,t.options)}},u3={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],f=t[s*3+1];return[new vt(r,a),new vt(o,c),new vt(l,f)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],c=t[n*3+2],l=t[i*3],f=t[i*3+1],h=t[i*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(o-f)<Math.abs(a-l)?[new vt(a,1-c),new vt(l,1-h),new vt(d,1-m),new vt(x,1-_)]:[new vt(o,1-c),new vt(f,1-h),new vt(u,1-m),new vt(g,1-_)]}};Ea=class e extends tl{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},Aa=class e extends an{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=pe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],f=1/n,h=new V,d=new vt,u=new V,m=new V,x=new V,g=0,_=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,_=t[w+1].y-t[w].y,u.x=_*1,u.y=-g,u.z=_*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=t[w+1].x-t[w].x,_=t[w+1].y-t[w].y,u.x=_*1,u.y=-g,u.z=_*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(m)}for(let w=0;w<=n;w++){let A=i+w*f*s,p=Math.sin(A),y=Math.cos(A);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*p,h.y=t[b].y,h.z=t[b].x*y,a.push(h.x,h.y,h.z),d.x=w/n,d.y=b/(t.length-1),o.push(d.x,d.y);let v=c[3*b+0]*p,M=c[3*b+1],P=c[3*b+0]*y;l.push(v,M,P)}}for(let w=0;w<n;w++)for(let A=0;A<t.length-1;A++){let p=A+w*t.length,y=p,b=p+t.length,v=p+t.length+1,M=p+1;r.push(y,b,M),r.push(v,M,b)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},je=class e extends an{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,a=n/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,h=t/o,d=n/c,u=[],m=[],x=[],g=[];for(let _=0;_<f;_++){let w=_*d-a;for(let A=0;A<l;A++){let p=A*h-r;m.push(p,-w,0),x.push(0,0,1),g.push(A/o),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let w=0;w<o;w++){let A=w+l*_,p=w+l*(_+1),y=w+1+l*(_+1),b=w+1+l*_;u.push(A,p,b),u.push(p,y,b)}this.setIndex(u),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ca=class e extends an{constructor(t=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],f=[],h=t,d=(n-t)/s,u=new V,m=new vt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let _=r+g/i*a;u.x=h*Math.cos(_),u.y=h*Math.sin(_),c.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/n+1)/2,m.y=(u.y/n+1)/2,f.push(m.x,m.y)}h+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let _=0;_<i;_++){let w=_+g,A=w,p=w+i+1,y=w+i+2,b=w+1;o.push(A,p,b),o.push(p,y,b)}}this.setIndex(o),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},go=class e extends an{constructor(t=new ni([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(o,c,f),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(a,2));function l(f){let h=s.length/3,d=f.extractPoints(n),u=d.shape,m=d.holes;os.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,_=m.length;g<_;g++){let w=m[g];os.isClockWise(w)===!0&&(m[g]=w.reverse())}let x=os.triangulateShape(u,m);for(let g=0,_=m.length;g<_;g++){let w=m[g];u=u.concat(w)}for(let g=0,_=u.length;g<_;g++){let w=u[g];s.push(w.x,w.y,0),r.push(0,0,1),a.push(w.x,w.y)}for(let g=0,_=x.length;g<_;g++){let w=x[g],A=w[0]+h,p=w[1]+h,y=w[2]+h;i.push(A,p,y),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes;return p3(n,t)}static fromJSON(t,n){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=n[t.shapes[s]];i.push(a)}return new e(i,t.curveSegments)}};fs=class e extends an{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,f=[],h=new V,d=new V,u=[],m=[],x=[],g=[];for(let _=0;_<=i;_++){let w=[],A=_/i,p=a+A*o,y=t*Math.cos(p),b=Math.sqrt(t*t-y*y),v=0;_===0&&a===0?v=.5/n:_===i&&c===Math.PI&&(v=-.5/n);for(let M=0;M<=n;M++){let P=M/n,T=s+P*r;h.x=-b*Math.cos(T),h.y=y,h.z=b*Math.sin(T),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(P+v,1-A),w.push(l++)}f.push(w)}for(let _=0;_<i;_++)for(let w=0;w<n;w++){let A=f[_][w+1],p=f[_][w],y=f[_+1][w],b=f[_+1][w+1];(_!==0||a>0)&&u.push(A,p,b),(_!==i-1||c<Math.PI)&&u.push(p,y,b)}this.setIndex(u),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ii=class e extends an{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],f=[],h=[],d=new V,u=new V,m=new V;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let _=0;_<=s;_++){let w=_/s*r;u.x=(t+n*Math.cos(g))*Math.cos(w),u.y=(t+n*Math.cos(g))*Math.sin(w),u.z=n*Math.sin(g),l.push(u.x,u.y,u.z),d.x=t*Math.cos(w),d.y=t*Math.sin(w),m.subVectors(u,d).normalize(),f.push(m.x,m.y,m.z),h.push(_/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let _=(s+1)*x+g-1,w=(s+1)*(x-1)+g-1,A=(s+1)*(x-1)+g,p=(s+1)*x+g;c.push(_,w,p),c.push(w,A,p)}this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},xr=class e extends an{constructor(t=new Ma(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(n,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,c=new V,l=new vt,f=new V,h=[],d=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(u,2));function x(){for(let A=0;A<n;A++)g(A);g(r===!1?n:0),w(),_()}function g(A){f=t.getPointAt(A/n,f);let p=a.normals[A],y=a.binormals[A];for(let b=0;b<=s;b++){let v=b/s*Math.PI*2,M=Math.sin(v),P=-Math.cos(v);c.x=P*p.x+M*y.x,c.y=P*p.y+M*y.y,c.z=P*p.z+M*y.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=f.x+i*c.x,o.y=f.y+i*c.y,o.z=f.z+i*c.z,h.push(o.x,o.y,o.z)}}function _(){for(let A=1;A<=n;A++)for(let p=1;p<=s;p++){let y=(s+1)*(A-1)+(p-1),b=(s+1)*A+(p-1),v=(s+1)*A+p,M=(s+1)*(A-1)+p;m.push(y,b,M),m.push(b,v,M)}}function w(){for(let A=0;A<=n;A++)for(let p=0;p<=s;p++)l.x=A/n,l.y=p/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new e(new il[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};q0={clone:Tr,merge:Yn},g3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends As{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g3,this.fragmentShader=x3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=m3(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[i].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sl=class extends Li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ot=class extends As{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ra=class extends As{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=_l,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rl=class extends As{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ol=class extends As{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Xs=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],t<s)break t}a=n.length;break e}if(!(t>=r)){let o=n[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=n[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends Xs{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sh:r=t,o=2*n-i;break;case wh:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Sh:a=t,c=2*i-n;break;case wh:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=n}let l=(i-n)*.5,f=this.valueSize;this._weightPrev=l/(n-o),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(i-n)/(s-n),x=m*m,g=x*m,_=-d*g+2*d*x-d*m,w=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,A=(-1-u)*g+(1.5+u)*x+.5*m,p=u*g-u*x;for(let y=0;y!==o;++y)r[y]=_*a[f+y]+w*a[l+y]+A*a[c+y]+p*a[h+y];return r}},cl=class extends Xs{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=(i-n)/(s-n),h=1-f;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*f;return r}},ll=class extends Xs{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fl=class extends Xs{interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let m=(i-n)/(s-n),x=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*m;return r}let d=o*2,u=t-1;for(let m=0;m!==o;++m){let x=a[l+m],g=a[c+m],_=u*d+m*2,w=h[_],A=h[_+1],p=t*d+m*2,y=f[p],b=f[p+1],v=y3(i,n,w,y,s);r[m]=Y0(v,x,A,b,g)}return r}};xi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=to(n,this.TimeBufferType),this.values=to(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:to(t.times,Array),values:to(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Uc(t.settings)&&(i.settings={inTangents:to(t.settings.inTangents,Array),outTangents:to(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case na:n=this.InterpolantFactoryMethodDiscrete;break;case Zc:n=this.InterpolantFactoryMethodLinear;break;case Bc:n=this.InterpolantFactoryMethodSmooth;break;case vh:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return te("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Zc;case this.InterpolantFactoryMethodSmooth:return Bc;case this.InterpolantFactoryMethodBezier:return vh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;Uc(this.settings)&&(Jd(this.settings.inTangents,t),Jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;Uc(this.settings)&&($d(this.settings.inTangents,t),$d(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ne("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){ne("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&a2(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ne("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],f=t[o+1];if(l!==f&&(o!==1||l!==t[0]))if(s)c=!0;else{let h=o*i,d=h-i,u=h+i;for(let m=0;m!==i;++m){let x=n[h+m];if(x!==n[d+m]||x!==n[u+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)n[d+u]=n[h+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)n[c+l]=n[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,Uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Zc;qs=class extends xi{constructor(t,n,i){super(t,n,i)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=na;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;hl=class extends xi{constructor(t,n,i,s){super(t,n,i,s)}};hl.prototype.ValueTypeName="color";ul=class extends xi{constructor(t,n,i,s){super(t,n,i,s)}};ul.prototype.ValueTypeName="number";dl=class extends Xs{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-n)/(s-n),l=t*o;for(let f=l+o;l!==f;l+=4)Wn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Pa=class extends xi{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;Ys=class extends xi{constructor(t,n,i){super(t,n,i)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=na;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;pl=class extends xi{constructor(t,n,i,s){super(t,n,i,s)}};pl.prototype.ValueTypeName="vector";ml=class{constructor(t,n,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],m=l[h+1];if(u.global&&(u.lastIndex=0),u.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Z0=new ml,gl=class{constructor(t){this.manager=t!==void 0?t:Z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";xo=class extends Xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},Ia=class extends xo{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},yh=new fe,Kd=new V,Qd=new V,La=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;Kd.setFromMatrixPosition(t.matrixWorld),n.position.copy(Kd),Qd.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Qd),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(yh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===ro||t.reversedDepth?n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),n.multiply(yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fc=new V,Oc=new Wn,ss=new V,Da=class extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fc,Oc,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Oc,ss.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Fc,Oc,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Oc,ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ks=new V,t0=new vt,e0=new vt,Hn=class extends Da{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=ao*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,n){return this.getViewBounds(t,t0,e0),n.subVectors(e0,t0)}setViewOffset(t,n,i,s,r,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Ko*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,n-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Ah=class extends La{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}},_i=class extends xo{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ah}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},_r=class extends Da{constructor(t=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+n,c=s-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Ch=class extends La{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Na=class extends xo{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.shadow=new Ch}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},eo=-90,no=1,Di=class extends Xn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(eo,no,t,n);s.layers=this.layers,this.add(s);let r=new Hn(eo,no,t,n);r.layers=this.layers,this.add(r);let a=new Hn(eo,no,t,n);a.layers=this.layers,this.add(a);let o=new Hn(eo,no,t,n);o.layers=this.layers,this.add(o);let c=new Hn(eo,no,t,n);c.layers=this.layers,this.add(c);let l=new Hn(eo,no,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,c]=n;for(let l of n)this.remove(l);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,f),t.setRenderTarget(h,d,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},xl=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},au="\\[\\]\\.:\\/",v3=new RegExp("["+au+"]","g"),cu="[^"+au+"]",M3="[^"+au.replace("\\.","")+"]",S3=/((?:WC+[\/:])*)/.source.replace("WC",cu),w3=/(WCOD+)?/.source.replace("WCOD",M3),b3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),T3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),E3=new RegExp("^"+S3+w3+b3+T3+"$"),A3=["material","materials","bones","map"],Rh=class{constructor(t,n,i){let s=i||Ze.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ze=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v3,"")}static parseTrackName(t){let n=E3.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);A3.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=n.nodeName;ne("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Rh;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];J_=new Float32Array(1),Ph=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let r=this.elements;return r[0]=t,r[2]=n,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function gp(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function P3(e){let t=new WeakMap;function n(o,c){let l=o.array,f=o.usage,h=l.byteLength,d=e.createBuffer();e.bindBuffer(c,d),e.bufferData(c,l,f),o.onUploadCallback();let u;if(l instanceof Float32Array)u=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=e.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=e.HALF_FLOAT:u=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=e.SHORT;else if(l instanceof Uint32Array)u=e.UNSIGNED_INT;else if(l instanceof Int32Array)u=e.INT;else if(l instanceof Int8Array)u=e.BYTE;else if(l instanceof Uint8Array)u=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let f=c.array,h=c.updateRanges;if(e.bindBuffer(l,o),h.length===0)e.bufferSubData(l,0,f);else{h.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<h.length;u++){let m=h[d],x=h[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let u=0,m=h.length;u<m;u++){let x=h[u];e.bufferSubData(l,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(e.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}function hx(e,t,n,i,s,r){let a=new jt(0),o=s===!0?0:1,c,l,f=null,h=0,d=null;function u(w){let A=w.isScene===!0?w.background:null;if(A&&A.isTexture){let p=w.backgroundBlurriness>0;A=t.get(A,p)}return A}function m(w){let A=!1,p=u(w);p===null?g(a,o):p&&p.isColor&&(g(p,1),A=!0);let y=e.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(w,A){let p=u(A);p&&p.isCubeTexture?(l===void 0&&(l=new St(new Kt(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Tr(ds.backgroundCube.uniforms),vertexShader:ds.backgroundCube.vertexShader,fragmentShader:ds.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(A.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xp),l.material.toneMapped=Se.getTransfer(p.colorSpace)!==Ie,(f!==p||h!==p.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,f=p,h=p.version,d=e.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new St(new je(2,2),new Li({name:"BackgroundMaterial",uniforms:Tr(ds.background.uniforms),vertexShader:ds.background.vertexShader,fragmentShader:ds.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Se.getTransfer(p.colorSpace)!==Ie,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||h!==p.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,f=p,h=p.version,d=e.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function g(w,A){w.getRGB(af,ou(e)),n.buffers.color.setClear(af.r,af.g,af.b,A,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,A=1){a.set(w),o=A,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,g(a,o)},render:m,addToRenderList:x,dispose:_}}function ux(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(C,R,O,D,W){let z=!1,k=h(C,D,O,R);r!==k&&(r=k,l(r.object)),z=u(C,D,O,W),z&&m(C,D,O,W),W!==null&&t.update(W,e.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,p(C,R,O,D),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return e.createVertexArray()}function l(C){return e.bindVertexArray(C)}function f(C){return e.deleteVertexArray(C)}function h(C,R,O,D){let W=D.wireframe===!0,z=i[R.id];z===void 0&&(z={},i[R.id]=z);let k=C.isInstancedMesh===!0?C.id:0,F=z[k];F===void 0&&(F={},z[k]=F);let U=F[O.id];U===void 0&&(U={},F[O.id]=U);let H=U[W];return H===void 0&&(H=d(c()),U[W]=H),H}function d(C){let R=[],O=[],D=[];for(let W=0;W<n;W++)R[W]=0,O[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:D,object:C,attributes:{},index:null}}function u(C,R,O,D){let W=r.attributes,z=R.attributes,k=0,F=O.getAttributes();for(let U in F)if(F[U].location>=0){let Y=W[U],j=z[U];if(j===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),Y===void 0||Y.attribute!==j||j&&Y.data!==j.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function m(C,R,O,D){let W={},z=R.attributes,k=0,F=O.getAttributes();for(let U in F)if(F[U].location>=0){let Y=z[U];Y===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor));let j={};j.attribute=Y,Y&&Y.data&&(j.data=Y.data),W[U]=j,k++}r.attributes=W,r.attributesNum=k,r.index=D}function x(){let C=r.newAttributes;for(let R=0,O=C.length;R<O;R++)C[R]=0}function g(C){_(C,0)}function _(C,R){let O=r.newAttributes,D=r.enabledAttributes,W=r.attributeDivisors;O[C]=1,D[C]===0&&(e.enableVertexAttribArray(C),D[C]=1),W[C]!==R&&(e.vertexAttribDivisor(C,R),W[C]=R)}function w(){let C=r.newAttributes,R=r.enabledAttributes;for(let O=0,D=R.length;O<D;O++)R[O]!==C[O]&&(e.disableVertexAttribArray(O),R[O]=0)}function A(C,R,O,D,W,z,k){k===!0?e.vertexAttribIPointer(C,R,O,W,z):e.vertexAttribPointer(C,R,O,D,W,z)}function p(C,R,O,D){x();let W=D.attributes,z=O.getAttributes(),k=R.defaultAttributeValues;for(let F in z){let U=z[F];if(U.location>=0){let H=W[F];if(H===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(H=C.instanceColor)),H!==void 0){let Y=H.normalized,j=H.itemSize,q=t.get(H);if(q===void 0)continue;let $=q.buffer,S=q.type,G=q.bytesPerElement,E=S===e.INT||S===e.UNSIGNED_INT||H.gpuType===Sl;if(H.isInterleavedBufferAttribute){let N=H.data,K=N.isInterleavedBuffer===!0?N.stride:N.itemSize,lt=H.offset;if(N.isInstancedInterleavedBuffer||N.isInstancedBufferAttribute){for(let ct=0;ct<U.locationSize;ct++)_(U.location+ct,N.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ct=0;ct<U.locationSize;ct++)g(U.location+ct);e.bindBuffer(e.ARRAY_BUFFER,$);for(let ct=0;ct<U.locationSize;ct++)A(U.location+ct,j/U.locationSize,S,Y,K*G,(lt+j/U.locationSize*ct)*G,E)}else{if(H.isInstancedBufferAttribute){for(let N=0;N<U.locationSize;N++)_(U.location+N,H.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let N=0;N<U.locationSize;N++)g(U.location+N);e.bindBuffer(e.ARRAY_BUFFER,$);for(let N=0;N<U.locationSize;N++)A(U.location+N,j/U.locationSize,S,Y,j*G,j/U.locationSize*N*G,E)}}else if(k!==void 0){let Y=k[F];if(Y!==void 0)switch(Y.length){case 2:e.vertexAttrib2fv(U.location,Y);break;case 3:e.vertexAttrib3fv(U.location,Y);break;case 4:e.vertexAttrib4fv(U.location,Y);break;default:e.vertexAttrib1fv(U.location,Y)}}}}w()}function y(){P();for(let C in i){let R=i[C];for(let O in R){let D=R[O];for(let W in D){let z=D[W];for(let k in z)f(z[k].object),delete z[k];delete D[W]}}delete i[C]}}function b(C){if(i[C.id]===void 0)return;let R=i[C.id];for(let O in R){let D=R[O];for(let W in D){let z=D[W];for(let k in z)f(z[k].object),delete z[k];delete D[W]}}delete i[C.id]}function v(C){for(let R in i){let O=i[R];for(let D in O){let W=O[D];if(W[C.id]===void 0)continue;let z=W[C.id];for(let k in z)f(z[k].object),delete z[k];delete W[C.id]}}}function M(C){for(let R in i){let O=i[R],D=C.isInstancedMesh===!0?C.id:0,W=O[D];if(W!==void 0){for(let z in W){let k=W[z];for(let F in k)f(k[F].object),delete k[F];delete W[z]}delete O[D],Object.keys(O).length===0&&delete i[R]}}}function P(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function dx(e,t,n){let i;function s(c){i=c}function r(c,l){e.drawArrays(i,c,l),n.update(l,i,1)}function a(c,l,f){f!==0&&(e.drawArraysInstanced(i,c,l,f),n.update(l,i,f))}function o(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let d=0;for(let u=0;u<f;u++)d+=l[u];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function px(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Ji&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==li&&v!==Ni&&!M&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp",f=c(l);f!==l&&(te("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),p=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:p,maxSamples:y,samples:b}}function mx(e){let t=this,n=null,i=0,s=!1,r=!1,a=new qi,o=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||s;return s=d,i=h.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){n=f(h,d,0)},this.setState=function(h,d,u){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,_=e.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):l();else{let w=r?0:i,A=w*4,p=_.clippingState||null;c.value=p,p=f(m,d,A,u);for(let y=0;y!==A;++y)p[y]=n[y];_.clippingState=p,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,d,u,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let _=u+x*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<_)&&(g=new Float32Array(_));for(let A=0,p=u;A!==x;++A,p+=4)a.copy(h[A]).applyMatrix4(w,o),a.normal.toArray(g,p),g[p+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function J0(e,t,n){return new $i(e,{minFilter:si,generateMipmaps:t,type:ji,colorSpace:ia,depthBuffer:n})}function Xa(e,t,n){return new Li({name:e,uniforms:t,vertexShader:de.cube_vert,fragmentShader:n,side:Nn,blending:vr,depthTest:!1,depthWrite:!1})}function Mx(){return Xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_p}u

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
	`)}function Sx(){return Xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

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
	`)}function wx(){return Xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xx}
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
	`)}function $0(){return Xa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function K0(){return Xa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bx(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===yl||u===vl)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new $i(m.height);return x.fromEquirectangularTexture(e,d),t.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===yl||u===vl,x=u===Sr||u===vo;if(m||x){let g=n.get(d),_=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new lf(e)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{let w=d.image;return m&&w&&w.height>0||x&&w&&c(w)?(i===null&&(i=new lf(e)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function o(d,u){return u===yl?d.mapping=Sr:u===vl&&(d.mapping=vo),d}function c(d){let u=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&u++;return u===m}function l(d){let u=d.target;u.removeEventListener("dispose",l);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function f(d){let u=d.target;u.removeEventListener("dispose",f);let m=n.get(u);m!==void 0&&(n.delete(u),m.dispose())}function h(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Tx(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&$o("WebGLRenderer: "+i+" extension not supported."),s}}}function Ex(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function f(m){let x=m.attributes;for(let g in x)t.update(x[g],e.ARRAY_BUFFER)}function h(m){let x=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let w=x!==null?x.array.length:g.array.length/3-1,A=g.count>=65535?ha:fa,p=new A(Math.ceil(w/3)*6,1),y=p.array;if(x!==null){let v=x.array;_=x.version;for(let M=0,P=0;M<w;M+=3){let T=v[M+0],C=v[M+1],R=v[M+2];y[P++]=T,y[P++]=C,y[P++]=C,y[P++]=R,y[P++]=R,y[P++]=T}}else{_=g.version;for(let v=0,M=0;v<w;v+=3){let P=v+0,T=v+1,C=v+2;y[M++]=P,y[M++]=T,y[M++]=T,y[M++]=C,y[M++]=C,y[M++]=P}}p.version=_;let b=r.get(m);b&&t.remove(b),r.set(m,p)}function d(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&h(m)}else h(m);return r.get(m)}function u(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:f,getWireframeAttribute:d,dispose:u}}function Ax(e,t,n){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){e.drawElements(i,d,r,h*a),n.update(d,i,1)}function l(h,d,u){u!==0&&(e.drawElementsInstanced(i,d,r,h*a,u),n.update(d,i,u))}function f(h,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,u);let x=0;for(let g=0;g<u;g++)x+=d[g];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function Cx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Rx(e,t,n){let i=new WeakMap,s=new Ke;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,d=i.get(o);if(d===void 0||d.count!==h){let P=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],A=0;u===!0&&(A=1),m===!0&&(A=2),x===!0&&(A=3);let p=o.attributes.position.count*A,y=1;p>t.maxTextureSize&&(y=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let b=new Float32Array(p*y*4*h),v=new oa(b,p,y,h);v.type=Ni,v.needsUpdate=!0;let M=A*4;for(let T=0;T<h;T++){let C=g[T],R=_[T],O=w[T],D=p*y*4*T;for(let W=0;W<C.count;W++){let z=W*M;u===!0&&(s.fromBufferAttribute(C,W),b[D+z+0]=s.x,b[D+z+1]=s.y,b[D+z+2]=s.z,b[D+z+3]=0),m===!0&&(s.fromBufferAttribute(R,W),b[D+z+4]=s.x,b[D+z+5]=s.y,b[D+z+6]=s.z,b[D+z+7]=0),x===!0&&(s.fromBufferAttribute(O,W),b[D+z+8]=s.x,b[D+z+9]=s.y,b[D+z+10]=s.z,b[D+z+11]=O.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new vt(p,y)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let m=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(e,"morphTargetBaseInfluence",m),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function Px(e,t,n,i,s){let r=new WeakMap;function a(l){let f=s.render.frame,h=l.geometry,d=t.get(l,h);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return d}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:a,dispose:o}}function Lx(e,t,n,i,s,r){let a=new mi(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,f=new an;f.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ee([0,2,0,0,2,0],2));let h=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new St(f,h),u=new _r(-1,1,1,-1,0,1),m=null,x=null,g=!1,_,w=null,A=[],p=!1;this.setSize=function(y,b){a.setSize(y,b),o!==null&&o.setSize(y,b),c!==null&&c.setSize(y,b);for(let v=0;v<A.length;v++){let M=A[v];M.setSize&&M.setSize(y,b)}},this.setEffects=function(y){A=y,p=A.length>0&&A[0].isRenderPass===!0;let b=a.width,v=a.height;A.length>0&&o===null&&(o=new mi(b,v,{type:ji,depthBuffer:!1,stencilBuffer:!1}),c=new mi(b,v,{type:ji,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&A.some(P=>P.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Cs(b,v),r===!0&&(l.format=Rs,l.type=wr)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let P=0;P<A.length;P++){let T=A[P];T.setSize&&T.setSize(b,v),M&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(y,b){if(g||y.toneMapping===hs&&A.length===0)return!1;if(w=b,b!==null){let v=b.width,M=b.height;(a.width!==v||a.height!==M)&&this.setSize(v,M)}return p===!1&&y.setRenderTarget(a),_=y.toneMapping,y.toneMapping=hs,!0},this.hasRenderPass=function(){return p},this.end=function(y,b){y.toneMapping=_,g=!0;let v=a,M=o;for(let P=0;P<A.length;P++){let T=A[P];T.enabled!==!1&&(T.render(y,M,v,b),T.needsSwap!==!1&&(v=M,M=M===o?c:o))}if(m!==y.outputColorSpace||x!==y.toneMapping){m=y.outputColorSpace,x=y.toneMapping,h.defines={},Se.getTransfer(m)===Ie&&(h.defines.SRGB_TRANSFER="");let P=Ix[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,y.setRenderTarget(w),y.render(d,u),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}function wo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Q0[s];if(r===void 0&&(r=new Float32Array(s),Q0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function vn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Mn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function hf(e,t){let n=tp[t];n===void 0&&(n=new Int32Array(t),tp[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Dx(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Nx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vn(n,t))return;e.uniform2fv(this.addr,t),Mn(n,t)}}function Ux(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(vn(n,t))return;e.uniform3fv(this.addr,t),Mn(n,t)}}function Fx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vn(n,t))return;e.uniform4fv(this.addr,t),Mn(n,t)}}function Ox(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(vn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Mn(n,t)}else{if(vn(n,i))return;ip.set(i),e.uniformMatrix2fv(this.addr,!1,ip),Mn(n,i)}}function Bx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(vn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Mn(n,t)}else{if(vn(n,i))return;np.set(i),e.uniformMatrix3fv(this.addr,!1,np),Mn(n,i)}}function zx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(vn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Mn(n,t)}else{if(vn(n,i))return;ep.set(i),e.uniformMatrix4fv(this.addr,!1,ep),Mn(n,i)}}function kx(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Gx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vn(n,t))return;e.uniform2iv(this.addr,t),Mn(n,t)}}function Vx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vn(n,t))return;e.uniform3iv(this.addr,t),Mn(n,t)}}function Hx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vn(n,t))return;e.uniform4iv(this.addr,t),Mn(n,t)}}function Wx(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Xx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vn(n,t))return;e.uniform2uiv(this.addr,t),Mn(n,t)}}function qx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vn(n,t))return;e.uniform3uiv(this.addr,t),Mn(n,t)}}function Yx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vn(n,t))return;e.uniform4uiv(this.addr,t),Mn(n,t)}}function uf(e){return e.version===0&&(e.compareFunction=Qh,e.needsUpdate=!0),e}function Zx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?r=uf(Mp):r=vp,n.setTexture2D(t||r,s)}function jx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||bp,s)}function Jx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=uf(Sp):r=Tp,n.setTextureCube(t||r,s)}function $x(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||wp,s)}function Kx(e){switch(e){case 5126:return Dx;case 35664:return Nx;case 35665:return Ux;case 35666:return Fx;case 35674:return Ox;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Gx;case 35668:case 35672:return Vx;case 35669:case 35673:return Hx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return $x}}function Qx(e,t){e.uniform1fv(this.addr,t)}function t4(e,t){let n=wo(t,this.size,2);e.uniform2fv(this.addr,n)}function e4(e,t){let n=wo(t,this.size,3);e.uniform3fv(this.addr,n)}function n4(e,t){let n=wo(t,this.size,4);e.uniform4fv(this.addr,n)}function i4(e,t){let n=wo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function s4(e,t){let n=wo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function r4(e,t){let n=wo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function o4(e,t){e.uniform1iv(this.addr,t)}function a4(e,t){e.uniform2iv(this.addr,t)}function c4(e,t){e.uniform3iv(this.addr,t)}function l4(e,t){e.uniform4iv(this.addr,t)}function f4(e,t){e.uniform1uiv(this.addr,t)}function h4(e,t){e.uniform2uiv(this.addr,t)}function u4(e,t){e.uniform3uiv(this.addr,t)}function d4(e,t){e.uniform4uiv(this.addr,t)}function p4(e,t,n){let i=this.cache,s=t.length,r=hf(n,s);vn(i,r)||(e.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===e.SAMPLER_2D_SHADOW?a=uf(Mp):a=vp;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function m4(e,t,n){let i=this.cache,s=t.length,r=hf(n,s);vn(i,r)||(e.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||bp,r[a])}function g4(e,t,n){let i=this.cache,s=t.length,r=hf(n,s);vn(i,r)||(e.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===e.SAMPLER_CUBE_SHADOW?a=uf(Sp):a=Tp;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function x4(e,t,n){let i=this.cache,s=t.length,r=hf(n,s);vn(i,r)||(e.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||wp,r[a])}function _4(e){switch(e){case 5126:return Qx;case 35664:return t4;case 35665:return e4;case 35666:return n4;case 35674:return i4;case 35675:return s4;case 35676:return r4;case 5124:case 35670:return o4;case 35667:case 35671:return a4;case 35668:case 35672:return c4;case 35669:case 35673:return l4;case 5125:return f4;case 36294:return h4;case 36295:return u4;case 36296:return d4;case 35678:case 36198:case 36298:case 36306:case 35682:return p4;case 35679:case 36299:case 36307:return m4;case 35680:case 36300:case 36308:case 36293:return g4;case 36289:case 36303:case 36311:case 36292:return x4}}function sp(e,t){e.seq.push(t),e.map[t.id]=t}function y4(e,t,n){let i=e.name,s=i.length;for(hu.lastIndex=0;;){let r=hu.exec(i),a=hu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){sp(n,l===void 0?new du(o,e,t):new pu(o,e,t));break}else{let h=n.map[o];h===void 0&&(h=new mu(o),sp(n,h)),n=h}}}function rp(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}function S4(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}function w4(e){Se._getMatrix(op,Se.workingColorSpace,e);let t=`mat3( ${op.elements.map(n=>n.toFixed(4))} )`;switch(Se.getTransfer(e)){case sa:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function ap(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+S4(e.getShaderSource(t),o)}else return r}function b4(e,t){let n=w4(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function E4(e,t){let n=T4[t];return n===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function A4(){Se.getLuminanceCoefficients(cf);let e=cf.x.toFixed(4),t=cf.y.toFixed(4),n=cf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C4(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function R4(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function P4(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Wa(e){return e!==""}function cp(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function gu(e){return e.replace(I4,L4)}function L4(e,t){let n=de[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gu(n)}function fp(e){return e.replace(D4,N4)}function N4(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function F4(e){return U4[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function B4(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":O4[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function k4(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":z4[e.combine]||"ENVMAP_BLENDING_NONE"}function G4(e,t,n,i){let s=e.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,c=F4(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=B4(n),h=k4(n),d=C4(n),u=R4(r),m=s.createProgram(),x,g,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,u].filter(Wa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,u].filter(Wa).join(`
`),g.length>0&&(g+=`
`)):(x=[hp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,u,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),g=[hp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,u,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==hs?"#define TONE_MAPPING":"",n.toneMapping!==hs?de.tonemapping_pars_fragment:"",n.toneMapping!==hs?E4("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,b4("linearToOutputTexel",n.outputColorSpace),A4(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Wa).join(`
`)),a=gu(a),a=cp(a,n),a=lp(a,n),o=gu(o),o=cp(o,n),o=lp(o,n),a=fp(a),o=fp(o),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",n.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=_+x+a,A=_+g+o,p=rp(s,s.VERTEX_SHADER,w),y=rp(s,s.FRAGMENT_SHADER,A);s.attachShader(m,p),s.attachShader(m,y),n.index0AttributeName!==void 0?s.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(T){if(e.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",R=s.getShaderInfoLog(p)||"",O=s.getShaderInfoLog(y)||"",D=C.trim(),W=R.trim(),z=O.trim(),k=!0,F=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,m,p,y);else{let U=ap(s,p,"vertex"),H=ap(s,y,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+U+`
`+H)}else D!==""?te("WebGLProgram: Program Info Log:",D):(W===""||z==="")&&(F=!1);F&&(T.diagnostics={runnable:k,programLog:D,vertexShader:{log:W,prefix:x},fragmentShader:{log:z,prefix:g}})}s.deleteShader(p),s.deleteShader(y),v=new So(s,m),M=P4(s,m)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,v4)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=M4++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=p,this.fragmentShader=y,this}function H4(e){return e===js||e===ka||e===Ga}function W4(e,t,n,i,s,r){let a=new aa,o=new xu,c=new Set,l=[],f=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,M,P,T,C,R){let O=T.fog,D=C.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||W,z),F=d[v.type],U=i.precision;v.precision!==null&&(U=i.getMaxPrecision(v.precision),U!==v.precision&&te("WebGLProgram.getParameters:",v.precision,"not supported, using",U,"instead."));let H=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Y=H!==void 0?H.length:0,j=0;D.morphAttributes.position!==void 0&&(j=1),D.morphAttributes.normal!==void 0&&(j=2),D.morphAttributes.color!==void 0&&(j=3);let q,$,S,G;if(F){let Dt=ds[F];q=Dt.vertexShader,$=Dt.fragmentShader}else{q=v.vertexShader,$=v.fragmentShader;let Dt=o.getVertexShaderStage(v),Ue=o.getFragmentShaderStage(v);o.update(v,Dt,Ue),S=Dt.id,G=Ue.id}let E=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),K=C.isInstancedMesh===!0,lt=C.isBatchedMesh===!0,ct=!!v.map,ft=!!v.matcap,Ct=!!k,it=Ct&&k.isPMREMTexture===!0,Q=!!v.aoMap,ot=!!v.lightMap,_t=!!v.bumpMap&&v.wireframe===!1,xt=!!v.normalMap,Bt=!!v.displacementMap,Ft=!!v.emissiveMap,ie=!!v.metalnessMap,Ht=!!v.roughnessMap,qt=v.anisotropy>0,Z=v.clearcoat>0,Re=v.diffuseRoughness>0,xe=v.dispersion>0,Be=v.retroreflectivity>0,Pt=v.iridescence>0,on=v.sheen>0,Qt=v.transmission>0,se=qt&&!!v.anisotropyMap,B=Z&&!!v.clearcoatMap,I=Z&&!!v.clearcoatNormalMap,et=Z&&!!v.clearcoatRoughnessMap,yt=Re&&!!v.diffuseRoughnessMap,gt=Pt&&!!v.iridescenceMap,bt=Pt&&!!v.iridescenceThicknessMap,It=on&&!!v.sheenColorMap,ht=on&&!!v.sheenRoughnessMap,dt=!!v.specularMap,Et=!!v.specularColorMap,X=!!v.specularIntensityMap,pt=Qt&&!!v.transmissionMap,at=Qt&&!!v.thicknessMap,At=!!v.gradientMap,wt=!!v.alphaMap,Tt=v.alphaTest>0,Wt=!!v.alphaHash,ue=!!v.extensions,Mt=hs;v.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Mt=e.toneMapping);let $t=it?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,he={shaderID:F,shaderType:v.type,shaderName:v.name,vertexShader:q,fragmentShader:$,defines:v.defines,customVertexShaderID:S,customFragmentShaderID:G,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:U,batching:lt,batchingColor:lt&&C._colorsTexture!==null,instancing:K,instancingColor:K&&C.instanceColor!==null,instancingMorph:K&&C.morphTexture!==null,outputColorSpace:E===null?e.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ct,matcap:ft,envMap:Ct,envMapMode:Ct&&k.mapping,envMapPMREM:it,envMapMaxLod:it?$t.length-1:null,envMapSize:it?$t[0].width:null,aoMap:Q,lightMap:ot,bumpMap:_t,normalMap:xt,displacementMap:Bt,emissiveMap:Ft,normalMapObjectSpace:xt&&v.normalMapType===A0,normalMapTangentSpace:xt&&v.normalMapType===Va,packedNormalMap:xt&&v.normalMapType===Va&&H4(v.normalMap.format),metalnessMap:ie,roughnessMap:Ht,anisotropy:qt,anisotropyMap:se,clearcoat:Z,clearcoatMap:B,clearcoatNormalMap:I,clearcoatRoughnessMap:et,diffuseRoughness:Re,diffuseRoughnessMap:yt,dispersion:xe,retroreflection:Be,iridescence:Pt,iridescenceMap:gt,iridescenceThicknessMap:bt,sheen:on,sheenColorMap:It,sheenRoughnessMap:ht,specularMap:dt,specularColorMap:Et,specularIntensityMap:X,transmission:Qt,transmissionMap:pt,thicknessMap:at,gradientMap:At,opaque:v.transparent===!1&&v.blending===yo&&v.alphaToCoverage===!1,alphaMap:wt,alphaTest:Tt,alphaHash:Wt,combine:v.combine,mapUv:ct&&u(v.map.channel),aoMapUv:Q&&u(v.aoMap.channel),lightMapUv:ot&&u(v.lightMap.channel),bumpMapUv:_t&&u(v.bumpMap.channel),normalMapUv:xt&&u(v.normalMap.channel),displacementMapUv:Bt&&u(v.displacementMap.channel),emissiveMapUv:Ft&&u(v.emissiveMap.channel),metalnessMapUv:ie&&u(v.metalnessMap.channel),roughnessMapUv:Ht&&u(v.roughnessMap.channel),anisotropyMapUv:se&&u(v.anisotropyMap.channel),clearcoatMapUv:B&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:I&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:It&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:ht&&u(v.sheenRoughnessMap.channel),specularMapUv:dt&&u(v.specularMap.channel),specularColorMapUv:Et&&u(v.specularColorMap.channel),specularIntensityMapUv:X&&u(v.specularIntensityMap.channel),transmissionMapUv:pt&&u(v.transmissionMap.channel),thicknessMapUv:at&&u(v.thicknessMap.channel),alphaMapUv:wt&&u(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(xt||qt),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(ct||wt),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&xt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:N,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:j,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:R.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:Mt,decodeVideoTexture:ct&&v.map.isVideoTexture===!0&&Se.getTransfer(v.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ft&&v.emissiveMap.isVideoTexture===!0&&Se.getTransfer(v.emissiveMap.colorSpace)===Ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===qn,flipSided:v.side===Nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ue&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&v.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)M.push(P),M.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(g(M,v),_(M,v),M.push(e.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function _(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function w(v){let M=d[v.type],P;if(M){let T=ds[M];P=q0.clone(T.uniforms)}else P=v.uniforms;return P}function A(v,M){let P=f.get(M);return P!==void 0?++P.usedTimes:(P=new G4(e,M,v,s),l.push(P),f.set(M,P)),P}function p(v){if(--v.usedTimes===0){let M=l.indexOf(v);l[M]=l[l.length-1],l.pop(),f.delete(v.cacheKey),v.destroy()}}function y(v){o.remove(v)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:w,acquireProgram:A,releaseProgram:p,releaseShaderCache:y,programs:l,dispose:b}}function X4(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);return o===void 0&&(o={},e.set(a,o)),o}function i(a){e.delete(a)}function s(a,o,c){e.get(a)[o]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function q4(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function up(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function dp(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,m,x,g,_){let w=e[t];return w===void 0?(w={id:d.id,object:d,geometry:u,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:_},e[t]=w):(w.id=d.id,w.object=d,w.geometry=u,w.material=m,w.materialVariant=a(d),w.groupOrder=x,w.renderOrder=d.renderOrder,w.z=g,w.group=_),t++,w}function c(d,u,m,x,g,_,w){w.reversedDepth===!0&&(g=-g);let A=o(d,u,m,x,g,_);m.transmission>0?i.push(A):m.transparent===!0?s.push(A):n.push(A)}function l(d,u,m,x,g,_){let w=o(d,u,m,x,g,_);m.transmission>0?i.unshift(w):m.transparent===!0?s.unshift(w):n.unshift(w)}function f(d,u){n.length>1&&n.sort(d||q4),i.length>1&&i.sort(u||up),s.length>1&&s.sort(u||up)}function h(){for(let d=t,u=e.length;d<u;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:f}}function Y4(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;return r===void 0?(a=new dp,e.set(i,[a])):s>=r.length?(a=new dp,r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Z4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new V,color:new jt};break;case"SpotLight":n={position:new V,direction:new V,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new jt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":n={color:new jt,position:new V,halfWidth:new V,halfHeight:new V};break}return e[t.id]=n,n}}}function j4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}function $4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function K4(e){let t=new Z4,n=j4(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let s=new V,r=new fe,a=new fe;function o(l){let f=0,h=0,d=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let u=0,m=0,x=0,g=0,_=0,w=0,A=0,p=0,y=0,b=0,v=0,M=0,P=0,T=0;l.sort($4);for(let R=0,O=l.length;R<O;R++){let D=l[R],W=D.color,z=D.intensity,k=D.distance,F=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===js?F=D.shadow.map.texture:F=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=W.r*z,h+=W.g*z,d+=W.b*z;else if(D.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(D.sh.coefficients[U],z);T++}else if(D.isSunLight){let U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,Y=n.get(D);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=Y,i.sunShadowMap[m]=F;let j=H.getViewportCount();for(let q=0;q<j;q++)i.sunShadowMatrix[x+q]=H.getMatrix(q),i.sunShadowCascade[x+q]=H._cascadeData[q];x+=j,m++}i.sun[u]=U,u++}else if(D.isDirectionalLight){let U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,Y=n.get(D);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=F,i.directionalShadowMatrix[g]=D.shadow.matrix,y++}i.directional[g]=U,g++}else if(D.isSpotLight){let U=t.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(W).multiplyScalar(z),U.distance=k,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,i.spot[w]=U;let H=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,H.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[w]=H.matrix,D.castShadow){let Y=n.get(D);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,i.spotShadow[w]=Y,i.spotShadowMap[w]=F,v++}w++}else if(D.isRectAreaLight){let U=t.get(D);U.color.copy(W).multiplyScalar(z),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=U,A++}else if(D.isPointLight){let U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){let H=D.shadow,Y=n.get(D);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,i.pointShadow[_]=Y,i.pointShadowMap[_]=F,i.pointShadowMatrix[_]=D.shadow.matrix,b++}i.point[_]=U,_++}else if(D.isHemisphereLight){let U=t.get(D);U.skyColor.copy(D.color).multiplyScalar(z),U.groundColor.copy(D.groundColor).multiplyScalar(z),i.hemi[p]=U,p++}}A>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=d;let C=i.hash;(C.sunLength!==u||C.directionalLength!==g||C.pointLength!==_||C.spotLength!==w||C.rectAreaLength!==A||C.hemiLength!==p||C.numSunShadows!==m||C.numDirectionalShadows!==y||C.numPointShadows!==b||C.numSpotShadows!==v||C.numSpotMaps!==M||C.numLightProbes!==T)&&(i.sun.length=u,i.directional.length=g,i.spot.length=w,i.rectArea.length=A,i.point.length=_,i.hemi.length=p,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=T,C.sunLength=u,C.directionalLength=g,C.pointLength=_,C.spotLength=w,C.rectAreaLength=A,C.hemiLength=p,C.numSunShadows=m,C.numDirectionalShadows=y,C.numPointShadows=b,C.numSpotShadows=v,C.numSpotMaps=M,C.numLightProbes=T,i.version=J4++)}function c(l,f){let h=0,d=0,u=0,m=0,x=0,g=0,_=f.matrixWorldInverse;for(let w=0,A=l.length;w<A;w++){let p=l[w];if(p.isSunLight){let y=i.sun[h];y.direction.setFromMatrixPosition(p.matrixWorld),y.direction.transformDirection(_),h++}else if(p.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(_),d++}else if(p.isSpotLight){let y=i.spot[m];y.position.setFromMatrixPosition(p.matrixWorld),y.position.applyMatrix4(_),y.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(_),m++}else if(p.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(p.matrixWorld),y.position.applyMatrix4(_),a.identity(),r.copy(p.matrixWorld),r.premultiply(_),a.extractRotation(r),y.halfWidth.set(p.width*.5,0,0),y.halfHeight.set(0,p.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(p.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(p.matrixWorld),y.position.applyMatrix4(_),u++}else if(p.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(p.matrixWorld),y.direction.transformDirection(_),g++}}}return{setup:o,setupView:c,state:i}}function pp(e){let t=new K4(e),n=[],i=[],s=[];function r(h){f.camera=h,n.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):n.push(h)}function o(h){i.push(h)}function c(){t.setup(n),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){t.setupView(n,h)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Q4(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;return a===void 0?(o=new pp(e),t.set(s,[o])):r>=a.length?(o=new pp(e),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:n,dispose:i}}function s_(e,t,n){let i=new Ws,s=new vt,r=new vt,a=new Ke,o=new rl,c=new ol,l={},f=n.maxTextureSize,h={[Zs]:Nn,[Nn]:Zs,[qn]:qn},d=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:t_,fragmentShader:e_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new an;m.setAttribute("position",new Yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new St(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let _=this.type;this.render=function(b,v,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===s0&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let P=e.getRenderTarget(),T=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),R=e.state;R.setBlending(vr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let O=_!==this.type;O&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=b.length;D<W;D++){let z=b[D],k=z.shadow;if(k===void 0){te("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let F=k.getFrameExtents();s.multiply(F),r.copy(k.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/F.x),s.x=r.x*F.x,k.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/F.y),s.y=r.y*F.y,k.mapSize.y=r.y));let U=e.state.buffers.depth.getReversed();if(k.camera._reversedDepth=U,k.map===null||O===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===_o){if(z.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new mi(s.x,s.y,{format:js,type:ji,minFilter:ti,magFilter:ti,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Cs(s.x,s.y,Ni),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=Es,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=An,k.map.depthTexture.magFilter=An}else z.isPointLight?(k.map=new $i(s.x),k.map.depthTexture=new ma(s.x,Zi)):(k.map=new mi(s.x,s.y),k.map.depthTexture=new Cs(s.x,s.y,Zi)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=Es,this.type===yr?(k.map.depthTexture.compareFunction=U?Kh:$h,k.map.depthTexture.minFilter=ti,k.map.depthTexture.magFilter=ti):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=An,k.map.depthTexture.magFilter=An);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let H=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,M);let Y=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let j=0;j<H;j++){let q=k.getCamera(j);if(z.isPointLight){let $=k.camera,S=k.matrix,G=z.distance||$.far;G!==$.far&&($.far=G,$.updateProjectionMatrix()),Ha.setFromMatrixPosition(z.matrixWorld),$.position.copy(Ha),uu.copy($.position),uu.add(n_[j]),$.up.copy(i_[j]),$.lookAt(uu),$.updateMatrixWorld(),S.makeTranslation(-Ha.x,-Ha.y,-Ha.z),mp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(mp,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)e.setRenderTarget(k.map,j),e.clear();else{j===0&&(e.setRenderTarget(k.map),e.clear());let $=k.getViewport(j);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),R.viewport(a)}i=k.getFrustum(j),p(v,M,q,z,Y,this.type)}k.isPointLightShadow!==!0&&this.type===_o&&w(k,M),k.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(P,T,C)};function w(b,v){let M=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new mi(s.x,s.y,{format:js,type:ji}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(v,null,M,d,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(v,null,M,u,x,null)}function A(b,v,M,P){let T=null,C=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)T=C;else if(T=M.isPointLight===!0?c:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=T.uuid,O=v.uuid,D=l[R];D===void 0&&(D={},l[R]=D);let W=D[O];W===void 0&&(W=T.clone(),D[O]=W,v.addEventListener("dispose",y)),T=W}if(T.visible=v.visible,T.wireframe=v.wireframe,P===_o?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:h[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=e.properties.get(T);R.light=M}return T}function p(b,v,M,P,T,C){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===_o)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let D=t.update(b),W=b.material;if(Array.isArray(W)){let z=D.groups;for(let k=0,F=z.length;k<F;k++){let U=z[k],H=W[U.materialIndex];if(H&&H.visible){let Y=A(b,H,P,C);b.onBeforeShadow(e,b,v,M,D,Y,U),e.renderBufferDirect(M,null,D,Y,b,U),b.onAfterShadow(e,b,v,M,D,Y,U)}}}else if(W.visible){let z=A(b,W,P,C);b.onBeforeShadow(e,b,v,M,D,z,null),e.renderBufferDirect(M,null,D,z,b,null),b.onAfterShadow(e,b,v,M,D,z,null)}}let O=b.children;for(let D=0,W=O.length;D<W;D++)p(O[D],v,M,P,T,C)}function y(b){b.target.removeEventListener("dispose",y);for(let M in l){let P=l[M],T=b.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function r_(e,t){function n(){let X=!1,pt=new Ke,at=null,At=new Ke(0,0,0,0);return{setMask:function(wt){at!==wt&&!X&&(e.colorMask(wt,wt,wt,wt),at=wt)},setLocked:function(wt){X=wt},setClear:function(wt,Tt,Wt,ue,Mt){Mt===!0&&(wt*=ue,Tt*=ue,Wt*=ue),pt.set(wt,Tt,Wt,ue),At.equals(pt)===!1&&(e.clearColor(wt,Tt,Wt,ue),At.copy(pt))},reset:function(){X=!1,at=null,At.set(-1,0,0,0)}}}function i(){let X=!1,pt=!1,at=null,At=null,wt=null;return{setReversed:function(Tt){if(pt!==Tt){let Wt=t.get("EXT_clip_control");Tt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),pt=Tt;let ue=wt;wt=null,this.setClear(ue)}},getReversed:function(){return pt},setTest:function(Tt){Tt?N(e.DEPTH_TEST):K(e.DEPTH_TEST)},setMask:function(Tt){at!==Tt&&!X&&(e.depthMask(Tt),at=Tt)},setFunc:function(Tt){if(pt&&(Tt=B0[Tt]),At!==Tt){switch(Tt){case kc:e.depthFunc(e.NEVER);break;case Gc:e.depthFunc(e.ALWAYS);break;case Vc:e.depthFunc(e.LESS);break;case so:e.depthFunc(e.LEQUAL);break;case Hc:e.depthFunc(e.EQUAL);break;case Wc:e.depthFunc(e.GEQUAL);break;case Xc:e.depthFunc(e.GREATER);break;case qc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}At=Tt}},setLocked:function(Tt){X=Tt},setClear:function(Tt){wt!==Tt&&(wt=Tt,pt&&(Tt=1-Tt),e.clearDepth(Tt))},reset:function(){X=!1,at=null,At=null,wt=null,pt=!1}}}function s(){let X=!1,pt=null,at=null,At=null,wt=null,Tt=null,Wt=null,ue=null,Mt=null;return{setTest:function($t){X||($t?N(e.STENCIL_TEST):K(e.STENCIL_TEST))},setMask:function($t){pt!==$t&&!X&&(e.stencilMask($t),pt=$t)},setFunc:function($t,he,Dt){(at!==$t||At!==he||wt!==Dt)&&(e.stencilFunc($t,he,Dt),at=$t,At=he,wt=Dt)},setOp:function($t,he,Dt){(Tt!==$t||Wt!==he||ue!==Dt)&&(e.stencilOp($t,he,Dt),Tt=$t,Wt=he,ue=Dt)},setLocked:function($t){X=$t},setClear:function($t){Mt!==$t&&(e.clearStencil($t),Mt=$t)},reset:function(){X=!1,pt=null,at=null,At=null,wt=null,Tt=null,Wt=null,ue=null,Mt=null}}}let r=new n,a=new i,o=new s,c={},l=new WeakMap,f={},h={},d={},u=new WeakMap,m=[],x=null,g=!1,_=null,w=null,A=null,p=null,y=null,b=null,v=null,M=new jt(0,0,0),P=0,T=!1,C=null,R=null,O=null,D=null,W=null,z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,F=0,U=e.getParameter(e.VERSION);U.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(U)[1]),k=F>=1):U.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),k=F>=2);let H=null,Y={},j=e.getParameter(e.SCISSOR_BOX),q=e.getParameter(e.VIEWPORT),$=new Ke().fromArray(j),S=new Ke().fromArray(q);function G(X,pt,at,At){let wt=new Uint8Array(4),Tt=e.createTexture();e.bindTexture(X,Tt),e.texParameteri(X,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(X,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Wt=0;Wt<at;Wt++)X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?e.texImage3D(pt,0,e.RGBA,1,1,At,0,e.RGBA,e.UNSIGNED_BYTE,wt):e.texImage2D(pt+Wt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,wt);return Tt}let E={};E[e.TEXTURE_2D]=G(e.TEXTURE_2D,e.TEXTURE_2D,1),E[e.TEXTURE_CUBE_MAP]=G(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),E[e.TEXTURE_2D_ARRAY]=G(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),E[e.TEXTURE_3D]=G(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),N(e.DEPTH_TEST),a.setFunc(so),_t(!1),xt(Ih),N(e.CULL_FACE),Q(vr);function N(X){f[X]!==!0&&(e.enable(X),f[X]=!0)}function K(X){f[X]!==!1&&(e.disable(X),f[X]=!1)}function lt(X,pt){return d[X]!==pt?(e.bindFramebuffer(X,pt),d[X]=pt,X===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=pt),X===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=pt),!0):!1}function ct(X,pt){let at=m,At=!1;if(X){at=u.get(pt),at===void 0&&(at=[],u.set(pt,at));let wt=X.textures;if(at.length!==wt.length||at[0]!==e.COLOR_ATTACHMENT0){for(let Tt=0,Wt=wt.length;Tt<Wt;Tt++)at[Tt]=e.COLOR_ATTACHMENT0+Tt;at.length=wt.length,At=!0}}else at[0]!==e.BACK&&(at[0]=e.BACK,At=!0);At&&e.drawBuffers(at)}function ft(X){return x!==X?(e.useProgram(X),x=X,!0):!1}let Ct={[Mr]:e.FUNC_ADD,[o0]:e.FUNC_SUBTRACT,[a0]:e.FUNC_REVERSE_SUBTRACT};Ct[c0]=e.MIN,Ct[l0]=e.MAX;let it={[f0]:e.ZERO,[h0]:e.ONE,[u0]:e.SRC_COLOR,[Uh]:e.SRC_ALPHA,[_0]:e.SRC_ALPHA_SATURATE,[g0]:e.DST_COLOR,[p0]:e.DST_ALPHA,[d0]:e.ONE_MINUS_SRC_COLOR,[Fh]:e.ONE_MINUS_SRC_ALPHA,[x0]:e.ONE_MINUS_DST_COLOR,[m0]:e.ONE_MINUS_DST_ALPHA,[y0]:e.CONSTANT_COLOR,[v0]:e.ONE_MINUS_CONSTANT_COLOR,[M0]:e.CONSTANT_ALPHA,[S0]:e.ONE_MINUS_CONSTANT_ALPHA};function Q(X,pt,at,At,wt,Tt,Wt,ue,Mt,$t){if(X===vr){g===!0&&(K(e.BLEND),g=!1);return}if(g===!1&&(N(e.BLEND),g=!0),X!==r0){if(X!==_||$t!==T){if((w!==Mr||y!==Mr)&&(e.blendEquation(e.FUNC_ADD),w=Mr,y=Mr),$t)switch(X){case yo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Lh:e.blendFunc(e.ONE,e.ONE);break;case Dh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Nh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ne("WebGLState: Invalid blending: ",X);break}else switch(X){case yo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Lh:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Dh:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",X);break}A=null,p=null,b=null,v=null,M.set(0,0,0),P=0,_=X,T=$t}return}wt=wt||pt,Tt=Tt||at,Wt=Wt||At,(pt!==w||wt!==y)&&(e.blendEquationSeparate(Ct[pt],Ct[wt]),w=pt,y=wt),(at!==A||At!==p||Tt!==b||Wt!==v)&&(e.blendFuncSeparate(it[at],it[At],it[Tt],it[Wt]),A=at,p=At,b=Tt,v=Wt),(ue.equals(M)===!1||Mt!==P)&&(e.blendColor(ue.r,ue.g,ue.b,Mt),M.copy(ue),P=Mt),_=X,T=!1}function ot(X,pt){X.side===qn?K(e.CULL_FACE):N(e.CULL_FACE);let at=X.side===Nn;pt&&(at=!at),_t(at),X.blending===yo&&X.transparent===!1?Q(vr):Q(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let At=X.stencilWrite;o.setTest(At),At&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ft(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):K(e.SAMPLE_ALPHA_TO_COVERAGE)}function _t(X){C!==X&&(X?e.frontFace(e.CW):e.frontFace(e.CCW),C=X)}function xt(X){X!==n0?(N(e.CULL_FACE),X!==R&&(X===Ih?e.cullFace(e.BACK):X===i0?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):K(e.CULL_FACE),R=X}function Bt(X){X!==O&&(k&&e.lineWidth(X),O=X)}function Ft(X,pt,at){X?(N(e.POLYGON_OFFSET_FILL),(D!==pt||W!==at)&&(D=pt,W=at,a.getReversed()&&(pt=-pt,at=-at),e.polygonOffset(pt,at))):K(e.POLYGON_OFFSET_FILL)}function ie(X){X?N(e.SCISSOR_TEST):K(e.SCISSOR_TEST)}function Ht(X){X===void 0&&(X=e.TEXTURE0+z-1),H!==X&&(e.activeTexture(X),H=X)}function qt(X,pt,at){at===void 0&&(H===null?at=e.TEXTURE0+z-1:at=H);let At=Y[at];At===void 0&&(At={type:void 0,texture:void 0},Y[at]=At),(At.type!==X||At.texture!==pt)&&(H!==at&&(e.activeTexture(at),H=at),e.bindTexture(X,pt||E[X]),At.type=X,At.texture=pt)}function Z(){let X=Y[H];X!==void 0&&X.type!==void 0&&(e.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Re(){try{e.compressedTexImage2D(...arguments)}catch(X){ne("WebGLState:",X)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(X){ne("WebGLState:",X)}}function Be(){try{e.texSubImage2D(...arguments)}catch(X){ne("WebGLState:",X)}}function Pt(){try{e.texSubImage3D(...arguments)}catch(X){ne("WebGLState:",X)}}function on(){try{e.compressedTexSubImage2D(...arguments)}catch(X){ne("WebGLState:",X)}}function Qt(){try{e.compressedTexSubImage3D(...arguments)}catch(X){ne("WebGLState:",X)}}function se(){try{e.texStorage2D(...arguments)}catch(X){ne("WebGLState:",X)}}function B(){try{e.texStorage3D(...arguments)}catch(X){ne("WebGLState:",X)}}function I(){try{e.texImage2D(...arguments)}catch(X){ne("WebGLState:",X)}}function et(){try{e.texImage3D(...arguments)}catch(X){ne("WebGLState:",X)}}function yt(X){return h[X]!==void 0?h[X]:e.getParameter(X)}function gt(X,pt){h[X]!==pt&&(e.pixelStorei(X,pt),h[X]=pt)}function bt(X){$.equals(X)===!1&&(e.scissor(X.x,X.y,X.z,X.w),$.copy(X))}function It(X){S.equals(X)===!1&&(e.viewport(X.x,X.y,X.z,X.w),S.copy(X))}function ht(X,pt){let at=l.get(pt);at===void 0&&(at=new WeakMap,l.set(pt,at));let At=at.get(X);At===void 0&&(At=e.getUniformBlockIndex(pt,X.name),e.uniformBlockBinding(pt,At,At),at.set(X,At))}function dt(X,pt,at){let wt=l.get(pt).get(X);c[wt]!==at&&(e.bindBufferBase(e.UNIFORM_BUFFER,wt,at),c[wt]=at)}function Et(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},h={},H=null,Y={},d={},c={},u=new WeakMap,m=[],x=null,g=!1,_=null,w=null,A=null,p=null,y=null,b=null,v=null,M=new jt(0,0,0),P=0,T=!1,C=null,R=null,O=null,D=null,W=null,$.set(0,0,e.canvas.width,e.canvas.height),S.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:N,disable:K,bindFramebuffer:lt,drawBuffers:ct,useProgram:ft,setBlending:Q,setMaterial:ot,setFlipSided:_t,setCullFace:xt,setLineWidth:Bt,setPolygonOffset:Ft,setScissorTest:ie,activeTexture:Ht,bindTexture:qt,unbindTexture:Z,compressedTexImage2D:Re,compressedTexImage3D:xe,texImage2D:I,texImage3D:et,pixelStorei:gt,getParameter:yt,updateUBOMapping:ht,uniformBlockBinding:dt,texStorage2D:se,texStorage3D:B,texSubImage2D:Be,texSubImage3D:Pt,compressedTexSubImage2D:on,compressedTexSubImage3D:Qt,scissor:bt,viewport:It,reset:Et}}function o_(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,f=new WeakMap,h=new Set,d,u=new WeakMap,m=new Set,x=new FinalizationRegistry(B=>m.delete(B)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(B,I){return g?new OffscreenCanvas(B,I):ra("canvas")}function w(B,I,et){let yt=1,gt=se(B);if((gt.width>et||gt.height>et)&&(yt=et/Math.max(gt.width,gt.height)),yt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let bt=Math.floor(yt*gt.width),It=Math.floor(yt*gt.height);d===void 0&&(d=_(bt,It));let ht=I?_(bt,It):d;return ht.width=bt,ht.height=It,ht.getContext("2d").drawImage(B,0,0,bt,It),te("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+bt+"x"+It+")."),ht}else return"data"in B&&te("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),B;return B}function A(B){return B.generateMipmaps}function p(B){e.generateMipmap(B)}function y(B){return B.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?e.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(B,I,et,yt,gt,bt=!1){if(B!==null){if(e[B]!==void 0)return e[B];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let It;yt&&(It=t.get("EXT_texture_norm16"),It||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=I;if(I===e.RED&&(et===e.FLOAT&&(ht=e.R32F),et===e.HALF_FLOAT&&(ht=e.R16F),et===e.UNSIGNED_BYTE&&(ht=e.R8),et===e.UNSIGNED_SHORT&&It&&(ht=It.R16_EXT),et===e.SHORT&&It&&(ht=It.R16_SNORM_EXT)),I===e.RED_INTEGER&&(et===e.UNSIGNED_BYTE&&(ht=e.R8UI),et===e.UNSIGNED_SHORT&&(ht=e.R16UI),et===e.UNSIGNED_INT&&(ht=e.R32UI),et===e.BYTE&&(ht=e.R8I),et===e.SHORT&&(ht=e.R16I),et===e.INT&&(ht=e.R32I)),I===e.RG&&(et===e.FLOAT&&(ht=e.RG32F),et===e.HALF_FLOAT&&(ht=e.RG16F),et===e.UNSIGNED_BYTE&&(ht=e.RG8),et===e.UNSIGNED_SHORT&&It&&(ht=It.RG16_EXT),et===e.SHORT&&It&&(ht=It.RG16_SNORM_EXT)),I===e.RG_INTEGER&&(et===e.UNSIGNED_BYTE&&(ht=e.RG8UI),et===e.UNSIGNED_SHORT&&(ht=e.RG16UI),et===e.UNSIGNED_INT&&(ht=e.RG32UI),et===e.BYTE&&(ht=e.RG8I),et===e.SHORT&&(ht=e.RG16I),et===e.INT&&(ht=e.RG32I)),I===e.RGB_INTEGER&&(et===e.UNSIGNED_BYTE&&(ht=e.RGB8UI),et===e.UNSIGNED_SHORT&&(ht=e.RGB16UI),et===e.UNSIGNED_INT&&(ht=e.RGB32UI),et===e.BYTE&&(ht=e.RGB8I),et===e.SHORT&&(ht=e.RGB16I),et===e.INT&&(ht=e.RGB32I)),I===e.RGBA_INTEGER&&(et===e.UNSIGNED_BYTE&&(ht=e.RGBA8UI),et===e.UNSIGNED_SHORT&&(ht=e.RGBA16UI),et===e.UNSIGNED_INT&&(ht=e.RGBA32UI),et===e.BYTE&&(ht=e.RGBA8I),et===e.SHORT&&(ht=e.RGBA16I),et===e.INT&&(ht=e.RGBA32I)),I===e.RGB&&(et===e.UNSIGNED_SHORT&&It&&(ht=It.RGB16_EXT),et===e.SHORT&&It&&(ht=It.RGB16_SNORM_EXT),et===e.UNSIGNED_INT_5_9_9_9_REV&&(ht=e.RGB9_E5),et===e.UNSIGNED_INT_10F_11F_11F_REV&&(ht=e.R11F_G11F_B10F)),I===e.RGBA){let dt=bt?sa:Se.getTransfer(gt);et===e.FLOAT&&(ht=e.RGBA32F),et===e.HALF_FLOAT&&(ht=e.RGBA16F),et===e.UNSIGNED_BYTE&&(ht=dt===Ie?e.SRGB8_ALPHA8:e.RGBA8),et===e.UNSIGNED_SHORT&&It&&(ht=It.RGBA16_EXT),et===e.SHORT&&It&&(ht=It.RGBA16_SNORM_EXT),et===e.UNSIGNED_SHORT_4_4_4_4&&(ht=e.RGBA4),et===e.UNSIGNED_SHORT_5_5_5_1&&(ht=e.RGB5_A1)}return(ht===e.R16F||ht===e.R32F||ht===e.RG16F||ht===e.RG32F||ht===e.RGBA16F||ht===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function v(B,I){let et;return B?I===null||I===Zi||I===wr?et=e.DEPTH24_STENCIL8:I===Ni?et=e.DEPTH32F_STENCIL8:I===Mo&&(et=e.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Zi||I===wr?et=e.DEPTH_COMPONENT24:I===Ni?et=e.DEPTH_COMPONENT32F:I===Mo&&(et=e.DEPTH_COMPONENT16),et}function M(B,I){return A(B)===!0||B.isFramebufferTexture&&B.minFilter!==An&&B.minFilter!==ti?Math.log2(Math.max(I.width,I.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?I.mipmaps.length:1}function P(B){let I=new WeakRef(B);i.get(B).__ref=I,m.add(I),x.register(B,I,I)}function T(B){let I=i.get(B).__ref;I!==void 0&&(m.delete(I),x.unregister(I))}function C(B){O(B.target)}function R(B){D(B.target)}function O(B){B.removeEventListener("dispose",C),T(B),z(B),B.isVideoTexture&&f.delete(B),B.isHTMLTexture&&h.delete(B)}function D(B){B.removeEventListener("dispose",R),T(B),F(B)}function W(){for(let B of m){let I=B.deref();I!==void 0&&(I.isRenderTarget===!0?D(I):O(I))}m.clear(),h.clear()}function z(B){let I=i.get(B);if(I.__webglInit===void 0)return;let et=B.source,yt=u.get(et);if(yt){let gt=yt[I.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&k(B),Object.keys(yt).length===0&&u.delete(et)}i.remove(B)}function k(B){let I=i.get(B);e.deleteTexture(I.__webglTexture);let et=B.source,yt=u.get(et);delete yt[I.__cacheKey],a.memory.textures--}function F(B){let I=i.get(B);I.__depthDisposeCallback&&I.__depthDisposeCallback();let et=B.depthTexture;if(et&&et.renderTarget===B&&O(et),B.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(I.__webglFramebuffer[gt]))for(let bt=0;bt<I.__webglFramebuffer[gt].length;bt++)e.deleteFramebuffer(I.__webglFramebuffer[gt][bt]);else e.deleteFramebuffer(I.__webglFramebuffer[gt]);I.__webglDepthbuffer&&e.deleteRenderbuffer(I.__webglDepthbuffer[gt])}else{if(Array.isArray(I.__webglFramebuffer))for(let gt=0;gt<I.__webglFramebuffer.length;gt++)e.deleteFramebuffer(I.__webglFramebuffer[gt]);else e.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&e.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&e.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let gt=0;gt<I.__webglColorRenderbuffer.length;gt++)I.__webglColorRenderbuffer[gt]&&e.deleteRenderbuffer(I.__webglColorRenderbuffer[gt]);I.__webglDepthRenderbuffer&&e.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let yt=B.textures;for(let gt=0,bt=yt.length;gt<bt;gt++){let It=i.get(yt[gt]);It.__webglTexture&&(e.deleteTexture(It.__webglTexture),a.memory.textures--),i.remove(yt[gt])}i.remove(B)}let U=0;function H(){U=0}function Y(){return U}function j(B){U=B}function q(){let B=U;return B>=s.maxTextures&&te("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,B}function $(B){let I=[];return I.push(B.wrapS),I.push(B.wrapT),I.push(B.wrapR||0),I.push(B.magFilter),I.push(B.minFilter),I.push(B.anisotropy),I.push(B.internalFormat),I.push(B.format),I.push(B.type),I.push(B.generateMipmaps),I.push(B.mipmapsAutoUpdate),I.push(B.premultiplyAlpha),I.push(B.flipY),I.push(B.unpackAlignment),I.push(B.colorSpace),I.join()}function S(B,I){let et=i.get(B);if(B.isVideoTexture&&on(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&et.__version!==B.version){let yt=B.image;if(yt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(et,B,I);return}}else B.isExternalTexture&&(et.__webglTexture=B.sourceTexture?B.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,et.__webglTexture,e.TEXTURE0+I)}function G(B,I){let et=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){ot(et,B,I);return}else B.isExternalTexture&&(et.__webglTexture=B.sourceTexture?B.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,et.__webglTexture,e.TEXTURE0+I)}function E(B,I){let et=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){ot(et,B,I);return}n.bindTexture(e.TEXTURE_3D,et.__webglTexture,e.TEXTURE0+I)}function N(B,I){let et=i.get(B);if(B.version>0&&et.__version!==B.version){_t(et,B,I);return}n.bindTexture(e.TEXTURE_CUBE_MAP,et.__webglTexture,e.TEXTURE0+I)}let K={[Vs]:e.REPEAT,[rs]:e.CLAMP_TO_EDGE,[Yc]:e.MIRRORED_REPEAT},lt={[An]:e.NEAREST,[T0]:e.NEAREST_MIPMAP_NEAREST,[Ua]:e.NEAREST_MIPMAP_LINEAR,[ti]:e.LINEAR,[Ml]:e.LINEAR_MIPMAP_NEAREST,[si]:e.LINEAR_MIPMAP_LINEAR},ct={[R0]:e.NEVER,[Qh]:e.ALWAYS,[P0]:e.LESS,[$h]:e.LEQUAL,[I0]:e.EQUAL,[Kh]:e.GEQUAL,[L0]:e.GREATER,[D0]:e.NOTEQUAL};function ft(B,I){if(I.type===Ni&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===ti||I.magFilter===Ml||I.magFilter===Ua||I.magFilter===si||I.minFilter===ti||I.minFilter===Ml||I.minFilter===Ua||I.minFilter===si)&&te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(B,e.TEXTURE_WRAP_S,K[I.wrapS]),e.texParameteri(B,e.TEXTURE_WRAP_T,K[I.wrapT]),(B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY)&&e.texParameteri(B,e.TEXTURE_WRAP_R,K[I.wrapR]),e.texParameteri(B,e.TEXTURE_MAG_FILTER,lt[I.magFilter]),e.texParameteri(B,e.TEXTURE_MIN_FILTER,lt[I.minFilter]),I.compareFunction&&(e.texParameteri(B,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(B,e.TEXTURE_COMPARE_FUNC,ct[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===An||I.minFilter!==Ua&&I.minFilter!==si||I.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");e.texParameterf(B,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Ct(B,I){let et=!1;B.__webglInit===void 0&&(B.__webglInit=!0,I.addEventListener("dispose",C),P(I));let yt=I.source,gt=u.get(yt);gt===void 0&&(gt={},u.set(yt,gt));let bt=$(I);if(bt!==B.__cacheKey){gt[bt]===void 0&&(gt[bt]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,et=!0),gt[bt].usedTimes++;let It=gt[B.__cacheKey];It!==void 0&&(gt[B.__cacheKey].usedTimes--,It.usedTimes===0&&k(I)),B.__cacheKey=bt,B.__webglTexture=gt[bt].texture}return et}function it(B,I,et){return Math.floor(Math.floor(B/et)/I)}function Q(B,I,et,yt){let bt=B.updateRanges;if(bt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,I.width,I.height,et,yt,I.data);else{bt.sort((X,pt)=>X.start-pt.start);let It=0;for(let X=1;X<bt.length;X++){let pt=bt[It],at=bt[X],At=pt.start+pt.count,wt=it(at.start,I.width,4),Tt=it(pt.start,I.width,4);at.start<=At+1&&wt===Tt&&it(at.start+at.count-1,I.width,4)===wt?pt.count=Math.max(pt.count,at.start+at.count-pt.start):(++It,bt[It]=at)}bt.length=It+1;let ht=n.getParameter(e.UNPACK_ROW_LENGTH),dt=n.getParameter(e.UNPACK_SKIP_PIXELS),Et=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,I.width);for(let X=0,pt=bt.length;X<pt;X++){let at=bt[X],At=Math.floor(at.start/4),wt=Math.ceil(at.count/4),Tt=At%I.width,Wt=Math.floor(At/I.width),ue=wt,Mt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Tt),n.pixelStorei(e.UNPACK_SKIP_ROWS,Wt),n.texSubImage2D(e.TEXTURE_2D,0,Tt,Wt,ue,Mt,et,yt,I.data)}B.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,ht),n.pixelStorei(e.UNPACK_SKIP_PIXELS,dt),n.pixelStorei(e.UNPACK_SKIP_ROWS,Et)}}function ot(B,I,et){let yt=e.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(yt=e.TEXTURE_2D_ARRAY),I.isData3DTexture&&(yt=e.TEXTURE_3D);let gt=Ct(B,I),bt=I.source;n.bindTexture(yt,B.__webglTexture,e.TEXTURE0+et);let It=i.get(bt);if(bt.version!==It.__version||gt===!0){if(n.activeTexture(e.TEXTURE0+et),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let Mt=Se.getPrimaries(Se.workingColorSpace),$t=I.colorSpace===Ps?null:Se.getPrimaries(I.colorSpace),he=I.colorSpace===Ps||Mt===$t?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}n.pixelStorei(e.UNPACK_ALIGNMENT,I.unpackAlignment);let dt=w(I.image,!1,s.maxTextureSize);dt=Qt(I,dt);let Et=r.convert(I.format,I.colorSpace),X=r.convert(I.type),pt=b(I.internalFormat,Et,X,I.normalized,I.colorSpace,I.isVideoTexture);ft(yt,I);let at,At=I.mipmaps,wt=I.isVideoTexture!==!0,Tt=It.__version===void 0||gt===!0,Wt=bt.dataReady,ue=M(I,dt);if(I.isDepthTexture)pt=v(I.format===Rs,I.type),Tt&&(wt?n.texStorage2D(e.TEXTURE_2D,1,pt,dt.width,dt.height):n.texImage2D(e.TEXTURE_2D,0,pt,dt.width,dt.height,0,Et,X,null));else if(I.isDataTexture)if(At.length>0){wt&&Tt&&n.texStorage2D(e.TEXTURE_2D,ue,pt,At[0].width,At[0].height);for(let Mt=0,$t=At.length;Mt<$t;Mt++)at=At[Mt],wt?Wt&&n.texSubImage2D(e.TEXTURE_2D,Mt,0,0,at.width,at.height,Et,X,at.data):n.texImage2D(e.TEXTURE_2D,Mt,pt,at.width,at.height,0,Et,X,at.data);I.generateMipmaps=!1}else wt?(Tt&&n.texStorage2D(e.TEXTURE_2D,ue,pt,dt.width,dt.height),Wt&&Q(I,dt,Et,X)):n.texImage2D(e.TEXTURE_2D,0,pt,dt.width,dt.height,0,Et,X,dt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){wt&&Tt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ue,pt,At[0].width,At[0].height,dt.depth);for(let Mt=0,$t=At.length;Mt<$t;Mt++)if(at=At[Mt],I.format!==Ji)if(Et!==null)if(wt){if(Wt)if(I.layerUpdates.size>0){let he=lu(at.width,at.height,I.format,I.type);for(let Dt of I.layerUpdates){let Ue=at.data.subarray(Dt*he/at.data.BYTES_PER_ELEMENT,(Dt+1)*he/at.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Mt,0,0,Dt,at.width,at.height,1,Et,Ue)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Mt,0,0,0,at.width,at.height,dt.depth,Et,at.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Mt,pt,at.width,at.height,dt.depth,0,at.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Wt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,Mt,0,0,0,at.width,at.height,dt.depth,Et,X,at.data):n.texImage3D(e.TEXTURE_2D_ARRAY,Mt,pt,at.width,at.height,dt.depth,0,Et,X,at.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{wt&&Tt&&n.texStorage2D(e.TEXTURE_2D,ue,pt,At[0].width,At[0].height);for(let Mt=0,$t=At.length;Mt<$t;Mt++)at=At[Mt],I.format!==Ji?Et!==null?wt?Wt&&n.compressedTexSubImage2D(e.TEXTURE_2D,Mt,0,0,at.width,at.height,Et,at.data):n.compressedTexImage2D(e.TEXTURE_2D,Mt,pt,at.width,at.height,0,at.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Wt&&n.texSubImage2D(e.TEXTURE_2D,Mt,0,0,at.width,at.height,Et,X,at.data):n.texImage2D(e.TEXTURE_2D,Mt,pt,at.width,at.height,0,Et,X,at.data)}else if(I.isDataArrayTexture)if(wt){if(Tt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ue,pt,dt.width,dt.height,dt.depth),Wt)if(I.layerUpdates.size>0){let Mt=lu(dt.width,dt.height,I.format,I.type);for(let $t of I.layerUpdates){let he=dt.data.subarray($t*Mt/dt.data.BYTES_PER_ELEMENT,($t+1)*Mt/dt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$t,dt.width,dt.height,1,Et,X,he)}I.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Et,X,dt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,pt,dt.width,dt.height,dt.depth,0,Et,X,dt.data);else if(I.isData3DTexture)wt?(Tt&&n.texStorage3D(e.TEXTURE_3D,ue,pt,dt.width,dt.height,dt.depth),Wt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Et,X,dt.data)):n.texImage3D(e.TEXTURE_3D,0,pt,dt.width,dt.height,dt.depth,0,Et,X,dt.data);else if(I.isFramebufferTexture){if(Tt)if(wt)n.texStorage2D(e.TEXTURE_2D,ue,pt,dt.width,dt.height);else{let Mt=dt.width,$t=dt.height;for(let he=0;he<ue;he++)n.texImage2D(e.TEXTURE_2D,he,pt,Mt,$t,0,Et,X,null),Mt>>=1,$t>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in e){let Mt=e.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),dt.parentNode!==Mt){Mt.appendChild(dt),h.add(I),Mt.onpaint=$t=>{let he=$t.changedElements;for(let Dt of h)he.includes(Dt.image)&&(Dt.needsUpdate=!0)},Mt.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,dt);else{let he=e.RGBA,Dt=e.RGBA,Ue=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,he,Dt,Ue,dt)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(At.length>0){if(wt&&Tt){let Mt=se(At[0]);n.texStorage2D(e.TEXTURE_2D,ue,pt,Mt.width,Mt.height)}for(let Mt=0,$t=At.length;Mt<$t;Mt++)at=At[Mt],wt?Wt&&n.texSubImage2D(e.TEXTURE_2D,Mt,0,0,Et,X,at):n.texImage2D(e.TEXTURE_2D,Mt,pt,Et,X,at);I.generateMipmaps=!1}else if(wt){if(Tt){let Mt=se(dt);n.texStorage2D(e.TEXTURE_2D,ue,pt,Mt.width,Mt.height)}Wt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Et,X,dt)}else n.texImage2D(e.TEXTURE_2D,0,pt,Et,X,dt);A(I)&&I.mipmapsAutoUpdate===!0&&p(yt),It.__version=bt.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function _t(B,I,et){if(I.image.length!==6)return;let yt=Ct(B,I),gt=I.source;n.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+et);let bt=i.get(gt);if(gt.version!==bt.__version||yt===!0){n.activeTexture(e.TEXTURE0+et);let It=Se.getPrimaries(Se.workingColorSpace),ht=I.colorSpace===Ps?null:Se.getPrimaries(I.colorSpace),dt=I.colorSpace===Ps||It===ht?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Et=I.isCompressedTexture||I.image[0].isCompressedTexture,X=I.image[0]&&I.image[0].isDataTexture,pt=[];for(let Dt=0;Dt<6;Dt++)!Et&&!X?pt[Dt]=w(I.image[Dt],!0,s.maxCubemapSize):pt[Dt]=X?I.image[Dt].image:I.image[Dt],pt[Dt]=Qt(I,pt[Dt]);let at=pt[0],At=r.convert(I.format,I.colorSpace),wt=r.convert(I.type),Tt=b(I.internalFormat,At,wt,I.normalized,I.colorSpace),Wt=I.isVideoTexture!==!0,ue=bt.__version===void 0||yt===!0,Mt=gt.dataReady,$t=M(I,at);ft(e.TEXTURE_CUBE_MAP,I);let he;if(I.isDepthTexture){if(Tt=v(I.format===Rs,I.type),ue)if(Wt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Tt,at.width,at.height);else for(let Dt=0;Dt<6;Dt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Tt,at.width,at.height,0,At,wt,null)}else if(Et){Wt&&ue&&n.texStorage2D(e.TEXTURE_CUBE_MAP,$t,Tt,at.width,at.height);for(let Dt=0;Dt<6;Dt++){he=pt[Dt].mipmaps;for(let Ue=0;Ue<he.length;Ue++){let bn=he[Ue];I.format!==Ji?At!==null?Wt?Mt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue,0,0,bn.width,bn.height,At,bn.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue,Tt,bn.width,bn.height,0,bn.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue,0,0,bn.width,bn.height,At,wt,bn.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue,Tt,bn.width,bn.height,0,At,wt,bn.data)}}}else{if(he=I.mipmaps,Wt&&ue){he.length>0&&$t++;let Dt=se(pt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,$t,Tt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(X){Wt?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,pt[Dt].width,pt[Dt].height,At,wt,pt[Dt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Tt,pt[Dt].width,pt[Dt].height,0,At,wt,pt[Dt].data);for(let Ue=0;Ue<he.length;Ue++){let Ns=he[Ue].image[Dt].image;Wt?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue+1,0,0,Ns.width,Ns.height,At,wt,Ns.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue+1,Tt,Ns.width,Ns.height,0,At,wt,Ns.data)}}else{Wt?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,At,wt,pt[Dt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Tt,At,wt,pt[Dt]);for(let Ue=0;Ue<he.length;Ue++){let bn=he[Ue];Wt?Mt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue+1,0,0,At,wt,bn.image[Dt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ue+1,Tt,At,wt,bn.image[Dt])}}}A(I)&&I.mipmapsAutoUpdate===!0&&p(e.TEXTURE_CUBE_MAP),bt.__version=gt.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function xt(B,I,et,yt,gt,bt){let It=r.convert(et.format,et.colorSpace),ht=r.convert(et.type),dt=b(et.internalFormat,It,ht,et.normalized,et.colorSpace),Et=i.get(I),X=i.get(et);if(X.__renderTarget=I,!Et.__hasExternalTextures){let pt=Math.max(1,I.width>>bt),at=Math.max(1,I.height>>bt);gt===e.TEXTURE_3D||gt===e.TEXTURE_2D_ARRAY?n.texImage3D(gt,bt,dt,pt,at,I.depth,0,It,ht,null):n.texImage2D(gt,bt,dt,pt,at,0,It,ht,null)}n.bindFramebuffer(e.FRAMEBUFFER,B),Pt(I)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,yt,gt,X.__webglTexture,0,Be(I)):(gt===e.TEXTURE_2D||gt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,yt,gt,X.__webglTexture,bt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Bt(B,I,et){if(e.bindRenderbuffer(e.RENDERBUFFER,B),I.depthBuffer){let yt=I.depthTexture,gt=yt&&yt.isDepthTexture?yt.type:null,bt=v(I.stencilBuffer,gt),It=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Pt(I)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Be(I),bt,I.width,I.height):et?e.renderbufferStorageMultisample(e.RENDERBUFFER,Be(I),bt,I.width,I.height):e.renderbufferStorage(e.RENDERBUFFER,bt,I.width,I.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,It,e.RENDERBUFFER,B)}else{let yt=I.textures;for(let gt=0;gt<yt.length;gt++){let bt=yt[gt],It=r.convert(bt.format,bt.colorSpace),ht=r.convert(bt.type),dt=b(bt.internalFormat,It,ht,bt.normalized,bt.colorSpace);Pt(I)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Be(I),dt,I.width,I.height):et?e.renderbufferStorageMultisample(e.RENDERBUFFER,Be(I),dt,I.width,I.height):e.renderbufferStorage(e.RENDERBUFFER,dt,I.width,I.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ft(B,I,et){let yt=I.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,B),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=i.get(I.depthTexture);gt.__renderTarget=I;let bt=yt?I.depthTexture.image[0]:I.depthTexture.image;(!gt.__webglTexture||bt.width!==I.width||bt.height!==I.height)&&(bt.width=I.width,bt.height=I.height,I.depthTexture.needsUpdate=!0),yt?N(I.depthTexture,0):S(I.depthTexture,0);let It=gt.__webglTexture,ht=Be(I),dt=yt?e.TEXTURE_CUBE_MAP_POSITIVE_X+et:e.TEXTURE_2D,Et=I.depthTexture.format===Rs?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(I.depthTexture.format===Es)Pt(I)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Et,dt,It,0,ht):e.framebufferTexture2D(e.FRAMEBUFFER,Et,dt,It,0);else if(I.depthTexture.format===Rs)Pt(I)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Et,dt,It,0,ht):e.framebufferTexture2D(e.FRAMEBUFFER,Et,dt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(B){let I=i.get(B),et=B.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==B.depthTexture){let yt=B.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),yt){let gt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,yt.removeEventListener("dispose",gt)};yt.addEventListener("dispose",gt),I.__depthDisposeCallback=gt}I.__boundDepthTexture=yt}if(B.depthTexture&&!I.__autoAllocateDepthBuffer)if(et)for(let yt=0;yt<6;yt++)Ft(I.__webglFramebuffer[yt],B,yt);else B.texture.mipmaps.length>0?Ft(I.__webglFramebuffer[0],B,0):Ft(I.__webglFramebuffer,B,0);else if(et){I.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(n.bindFramebuffer(e.FRAMEBUFFER,I.__webglFramebuffer[yt]),I.__webglDepthbuffer[yt]===void 0)I.__webglDepthbuffer[yt]=e.createRenderbuffer(),Bt(I.__webglDepthbuffer[yt],B,!1);else{let gt=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,bt=I.__webglDepthbuffer[yt];e.bindRenderbuffer(e.RENDERBUFFER,bt),e.framebufferRenderbuffer(e.FRAMEBUFFER,gt,e.RENDERBUFFER,bt)}}else if(B.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,I.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=e.createRenderbuffer(),Bt(I.__webglDepthbuffer,B,!1);else{let gt=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,bt=I.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,bt),e.framebufferRenderbuffer(e.FRAMEBUFFER,gt,e.RENDERBUFFER,bt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ht(B,I,et){let yt=i.get(B);I!==void 0&&xt(yt.__webglFramebuffer,B,B.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),et!==void 0&&ie(B)}function qt(B){let I=B.texture,et=i.get(B),yt=i.get(I);B.addEventListener("dispose",R),P(B);let gt=B.textures,bt=B.isWebGLCubeRenderTarget===!0,It=gt.length>1;if(It||(yt.__webglTexture===void 0&&(yt.__webglTexture=e.createTexture()),yt.__version=I.version,a.memory.textures++),bt){et.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(I.mipmaps.length>0){et.__webglFramebuffer[ht]=[];for(let dt=0;dt<I.mipmaps.length;dt++)et.__webglFramebuffer[ht][dt]=e.createFramebuffer()}else et.__webglFramebuffer[ht]=e.createFramebuffer()}else{if(I.mipmaps.length>0){et.__webglFramebuffer=[];for(let ht=0;ht<I.mipmaps.length;ht++)et.__webglFramebuffer[ht]=e.createFramebuffer()}else et.__webglFramebuffer=e.createFramebuffer();if(It)for(let ht=0,dt=gt.length;ht<dt;ht++){let Et=i.get(gt[ht]);Et.__webglTexture===void 0&&(Et.__webglTexture=e.createTexture(),a.memory.textures++)}if(B.samples>0&&Pt(B)===!1){et.__webglMultisampledFramebuffer=e.createFramebuffer(),et.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let ht=0;ht<gt.length;ht++){let dt=gt[ht];et.__webglColorRenderbuffer[ht]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,et.__webglColorRenderbuffer[ht]);let Et=r.convert(dt.format,dt.colorSpace),X=r.convert(dt.type),pt=b(dt.internalFormat,Et,X,dt.normalized,dt.colorSpace,B.isXRRenderTarget===!0),at=Be(B);e.renderbufferStorageMultisample(e.RENDERBUFFER,at,pt,B.width,B.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.RENDERBUFFER,et.__webglColorRenderbuffer[ht])}e.bindRenderbuffer(e.RENDERBUFFER,null),B.depthBuffer&&(et.__webglDepthRenderbuffer=e.createRenderbuffer(),Bt(et.__webglDepthRenderbuffer,B,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(bt){n.bindTexture(e.TEXTURE_CUBE_MAP,yt.__webglTexture),ft(e.TEXTURE_CUBE_MAP,I);for(let ht=0;ht<6;ht++)if(I.mipmaps.length>0)for(let dt=0;dt<I.mipmaps.length;dt++)xt(et.__webglFramebuffer[ht][dt],B,I,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,dt);else xt(et.__webglFramebuffer[ht],B,I,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);A(I)?p(e.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),n.unbindTexture()}else if(It){for(let ht=0,dt=gt.length;ht<dt;ht++){let Et=gt[ht],X=i.get(Et),pt=e.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(pt=B.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(pt,X.__webglTexture),ft(pt,Et),xt(et.__webglFramebuffer,B,Et,e.COLOR_ATTACHMENT0+ht,pt,0),A(Et)&&p(pt)}n.unbindTexture()}else{let ht=e.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ht=B.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ht,yt.__webglTexture),ft(ht,I),I.mipmaps.length>0)for(let dt=0;dt<I.mipmaps.length;dt++)xt(et.__webglFramebuffer[dt],B,I,e.COLOR_ATTACHMENT0,ht,dt);else xt(et.__webglFramebuffer,B,I,e.COLOR_ATTACHMENT0,ht,0);A(I)?p(ht):I.mipmaps.length>0&&e.texParameteri(ht,e.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),n.unbindTexture()}B.depthBuffer&&ie(B)}function Z(B){let I=B.textures;for(let et=0,yt=I.length;et<yt;et++){let gt=I[et];if(A(gt)&&gt.mipmapsAutoUpdate===!0){let bt=y(B),It=i.get(gt).__webglTexture;n.bindTexture(bt,It),p(bt),n.unbindTexture()}}}let Re=[];function xe(B){if(B.samples>0){if(Pt(B)===!1){let I=B.textures,et=B.width,yt=B.height,gt=e.COLOR_BUFFER_BIT,bt=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,It=i.get(B),ht=I.length>1;if(ht)for(let Et=0;Et<I.length;Et++)n.bindFramebuffer(e.FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,It.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Et=0;Et<I.length;Et++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(gt|=e.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(gt|=e.STENCIL_BUFFER_BIT)),ht){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let X=i.get(I[Et]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,X,0)}e.blitFramebuffer(0,0,et,yt,0,0,et,yt,gt,e.NEAREST),c===!0&&(Re.length=0,Re.push(e.COLOR_ATTACHMENT0+Et),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Re.push(bt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Re))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ht)for(let Et=0;Et<I.length;Et++){n.bindFramebuffer(e.FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let X=i.get(I[Et]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,It.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.TEXTURE_2D,X,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&c){let I=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[I])}}}function Be(B){return Math.min(s.maxSamples,B.samples)}function Pt(B){let I=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function on(B){let I=a.render.frame;f.get(B)!==I&&(f.set(B,I),B.update())}function Qt(B,I){let et=B.colorSpace,yt=B.format,gt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||et!==ia&&et!==Ps&&(Se.getTransfer(et)===Ie?(yt!==Ji||gt!==li)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",et)),I}function se(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=H,this.getTextureUnits=Y,this.setTextureUnits=j,this.setTexture2D=S,this.setTexture2DArray=G,this.setTexture3D=E,this.setTextureCube=N,this.rebindTextures=Ht,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Pt,this.dispose=W}function a_(e,t){function n(i,s=Ps){let r,a=Se.getTransfer(s);if(i===li)return e.UNSIGNED_BYTE;if(i===wl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===bl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Yh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Zh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xh)return e.BYTE;if(i===qh)return e.SHORT;if(i===Mo)return e.UNSIGNED_SHORT;if(i===Sl)return e.INT;if(i===Zi)return e.UNSIGNED_INT;if(i===Ni)return e.FLOAT;if(i===ji)return e.HALF_FLOAT;if(i===jh)return e.ALPHA;if(i===Jh)return e.RGB;if(i===Ji)return e.RGBA;if(i===Es)return e.DEPTH_COMPONENT;if(i===Rs)return e.DEPTH_STENCIL;if(i===Tl)return e.RED;if(i===El)return e.RED_INTEGER;if(i===js)return e.RG;if(i===Al)return e.RG_INTEGER;if(i===Cl)return e.RGBA_INTEGER;if(i===Fa||i===Oa||i===Ba||i===za)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rl||i===Pl||i===Il||i===Ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===ka||i===Bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dl||i===Nl)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ul)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fl)return r.COMPRESSED_R11_EAC;if(i===Ol)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ka)return r.COMPRESSED_RG11_EAC;if(i===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zl||i===kl||i===Gl||i===Vl||i===Hl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===jl||i===Jl||i===$l||i===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ql)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$l)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ql||i===tf||i===ef)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ql)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ef)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nf||i===sf||i===Ga||i===rf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===nf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}function h_(e,t){function n(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function i(g,_){_.color.getRGB(g.fogColor.value,ou(e)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,w,A,p){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),h(g,_)):_.isMeshPhongMaterial?(r(g,_),f(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),d(g,_),_.isMeshPhysicalMaterial&&u(g,_,p)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),x(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?c(g,_,w,A):_.isSpriteMaterial?l(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,n(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,n(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===Nn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,n(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===Nn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,n(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,n(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let w=t.get(_),A=w.envMap,p=w.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(p)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ep),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,n(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,n(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function c(g,_,w,A){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*w,g.scale.value=A*.5,_.map&&(g.map.value=_.map,n(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function l(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,n(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function f(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function h(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function d(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function u(g,_,w){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,n(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Nn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function x(g,_){let w=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function u_(e,t,n,i){let s={},r={};function a(w,A){let p=A.program;i.uniformBlockBinding(w,p,s[w.id])}function o(w,A){let p=s[w.id];p===void 0&&(m(w),p=c(w),s[w.id]=p,w.addEventListener("dispose",g));let y=A.program;i.updateUBOMapping(w,y);let b=t.render.frame;r[w.id]!==b&&(l(w),r[w.id]=b)}function c(w){let A=e.createBuffer(),p=w.__size,y=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,p,y),e.bindBuffer(e.UNIFORM_BUFFER,null),A}function l(w){let A=s[w.id],p=w.uniforms,y=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let b=0,v=p.length;b<v;b++){let M=p[b];if(Array.isArray(M))for(let P=0,T=M.length;P<T;P++)f(M[P],b,P,y);else f(M,b,0,y)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(w,A,p,y){if(d(w,A,p,y)===!0){let b=w.__offset,v=w.value;if(Array.isArray(v)){let M=0;for(let P=0;P<v.length;P++){let T=v[P],C=x(T,!0);h(T,w.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,w.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,b,w.__data)}}function h(w,A,p){typeof w=="number"||typeof w=="boolean"?A[p]=w:w.isMatrix3?(A[p]=w.elements[0],A[p+1]=w.elements[1],A[p+2]=w.elements[2],A[p+3]=0,A[p+4]=w.elements[3],A[p+5]=w.elements[4],A[p+6]=w.elements[5],A[p+7]=0,A[p+8]=w.elements[6],A[p+9]=w.elements[7],A[p+10]=w.elements[8],A[p+11]=0):ArrayBuffer.isView(w)?A.set(w.subarray(0,A.length-p),p):w.toArray(A,p)}function d(w,A,p,y){let b=w.value,v=A+"_"+p;if(Array.isArray(b)){y[v]===void 0&&(y[v]=[]);let M=y[v],P=!1;for(let T=0;T<b.length;T++)u(b[T],M,T)===!0&&(P=!0);return P}return u(b,y,v)}function u(w,A,p){if(A[p]===void 0)return typeof w=="number"||typeof w=="boolean"?A[p]=w:ArrayBuffer.isView(w)?A[p]=w.slice():A[p]=w.clone(),!0;{let y=A[p];if(typeof w=="number"||typeof w=="boolean"){if(y!==w)return A[p]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(y.equals(w)===!1)return y.copy(w),!0}}return!1}function m(w){let A=w.uniforms,p=0,y=16;for(let v=0,M=A.length;v<M;v++){let P=Array.isArray(A[v])?A[v]:[A[v]];for(let T=0,C=P.length;T<C;T++){let R=P[T],O=Array.isArray(R.value)?R.value:[R.value],D=Array.isArray(A[v])||Array.isArray(R.value),W=p;for(let k=0,F=O.length;k<F;k++){let U=O[k],H=x(U,D),Y=p%y,j=Y%H.boundary,q=Y+j;p+=j,q!==0&&y-q<H.storage&&(p+=y-q),k===0&&(W=p),p+=H.storage}let z=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new z((p-W)/Float32Array.BYTES_PER_ELEMENT),R.__offset=W}}let b=p%y;return b>0&&(p+=y-b),w.__size=p,w.__cache={},this}function x(w,A){let p={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(p.boundary=4,p.storage=4):w.isVector2?(p.boundary=8,p.storage=8):w.isVector3||w.isColor?(p.boundary=16,p.storage=12):w.isVector4?(p.boundary=16,p.storage=16):w.isMatrix3?(p.boundary=16,p.storage=48):w.isMatrix4?(p.boundary=16,p.storage=64):w.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(p.boundary=16,p.storage=w.byteLength):te("WebGLRenderer: Unsupported uniform value type.",w),A===!0&&(p.boundary=16,p.storage=Math.ceil(p.storage/16)*16),p}function g(w){let A=w.target;A.removeEventListener("dispose",g),e.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function _(){for(let w in s)e.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:_}}function p_(){return us===null&&(us=new ua(d_,16,16,js,ji),us.name="DFG_LUT",us.minFilter=ti,us.magFilter=ti,us.wrapS=rs,us.wrapT=rs,us.generateMipmaps=!1,us.needsUpdate=!0),us}var I3,L3,D3,N3,U3,F3,O3,B3,z3,k3,G3,V3,H3,W3,X3,q3,Y3,Z3,j3,J3,$3,K3,Q3,tg,eg,ng,ig,sg,rg,og,ag,cg,lg,fg,hg,ug,dg,pg,mg,gg,xg,_g,yg,vg,Mg,Sg,wg,bg,Tg,Eg,Ag,Cg,Rg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Gg,Vg,Hg,Wg,Xg,qg,Yg,Zg,jg,Jg,$g,Kg,Qg,t5,e5,n5,i5,s5,r5,o5,a5,c5,l5,f5,h5,u5,d5,p5,m5,g5,x5,_5,y5,v5,M5,S5,w5,b5,T5,E5,A5,C5,R5,P5,I5,L5,D5,N5,U5,F5,O5,B5,z5,k5,G5,V5,H5,W5,X5,q5,Y5,Z5,j5,J5,$5,K5,Q5,tx,ex,nx,ix,sx,rx,ox,ax,cx,lx,de,Nt,ds,af,fx,xp,$i,j0,gx,xx,_p,yp,_x,yx,vx,lf,Ix,vp,Mp,Sp,wp,bp,Tp,Q0,tp,ep,np,ip,du,pu,mu,hu,So,v4,M4,op,T4,cf,I4,D4,U4,O4,z4,V4,xu,_u,J4,t_,e_,n_,i_,mp,Ha,uu,c_,l_,yu,vu,f_,Ep,d_,us,ff,Cn=Te(()=>{fu();fu();I3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L3=`#ifdef USE_ALPHAHASH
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
#endif`,D3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O3=`#ifdef USE_AOMAP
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
#endif`,B3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z3=`#ifdef USE_BATCHING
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
#endif`,k3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W3=`#ifdef USE_IRIDESCENCE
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
#endif`,X3=`#ifdef USE_BUMPMAP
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
#endif`,q3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,K3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Q3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tg=`#define PI 3.141592653589793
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
} // validated`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,Cg=`uniform sampler2D dfgLUT;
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
}`,Rg=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qg=`#ifdef USE_NORMALMAP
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
#endif`,t5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r5=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o5=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m5=`float getShadowMask() {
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
}`,g5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x5=`#ifdef USE_SKINNING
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
#endif`,_5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y5=`#ifdef USE_SKINNING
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
#endif`,v5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b5=`#ifdef USE_TRANSMISSION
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
#endif`,T5=`#ifdef USE_TRANSMISSION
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
#endif`,E5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I5=`uniform sampler2D t2D;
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
}`,L5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D5=`uniform float backgroundBlurriness;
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
}`,N5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F5=`#include <common>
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
}`,O5=`#if DEPTH_PACKING == 3200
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
}`,B5=`#define DISTANCE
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
}`,z5=`#define DISTANCE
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
}`,k5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V5=`uniform float scale;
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
}`,H5=`uniform vec3 diffuse;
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
}`,W5=`#include <common>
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
}`,X5=`uniform vec3 diffuse;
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
}`,q5=`#define LAMBERT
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
}`,Y5=`#define LAMBERT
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
}`,Z5=`#define MATCAP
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
}`,j5=`#define MATCAP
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
}`,J5=`#define NORMAL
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
}`,$5=`#define NORMAL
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
}`,K5=`#define PHONG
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
}`,Q5=`#define PHONG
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
}`,tx=`#define STANDARD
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
}`,ex=`#define STANDARD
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
}`,nx=`#define TOON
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
}`,ix=`#define TOON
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
}`,sx=`uniform float size;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,cx=`uniform float rotation;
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
}`,lx=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:I3,alphahash_pars_fragment:L3,alphamap_fragment:D3,alphamap_pars_fragment:N3,alphatest_fragment:U3,alphatest_pars_fragment:F3,aomap_fragment:O3,aomap_pars_fragment:B3,batching_pars_vertex:z3,batching_vertex:k3,begin_vertex:G3,beginnormal_vertex:V3,bsdfs:H3,iridescence_fragment:W3,bumpmap_pars_fragment:X3,clipping_planes_fragment:q3,clipping_planes_pars_fragment:Y3,clipping_planes_pars_vertex:Z3,clipping_planes_vertex:j3,color_fragment:J3,color_pars_fragment:$3,color_pars_vertex:K3,color_vertex:Q3,common:tg,defaultnormal_vertex:eg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:og,colorspace_pars_fragment:ag,envmap_fragment:cg,envmap_common_pars_fragment:lg,envmap_pars_fragment:fg,envmap_pars_vertex:hg,envmap_physical_pars_fragment:Sg,envmap_vertex:ug,fog_vertex:dg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:_g,lights_lambert_fragment:yg,lights_lambert_pars_fragment:vg,lights_pars_begin:Mg,lights_toon_fragment:wg,lights_toon_pars_fragment:bg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Eg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Cg,lights_fragment_begin:Rg,lights_fragment_maps:Pg,lights_fragment_end:Ig,lightprobes_pars_fragment:Lg,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Fg,map_fragment:Og,map_pars_fragment:Bg,map_particle_fragment:zg,map_particle_pars_fragment:kg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Hg,morphcolor_vertex:Wg,morphnormal_vertex:Xg,morphtarget_pars_vertex:qg,morphtarget_vertex:Yg,normal_fragment_begin:Zg,normal_fragment_maps:jg,normal_pars_fragment:Jg,normal_pars_vertex:$g,normal_vertex:Kg,normalmap_pars_fragment:Qg,clearcoat_normal_fragment_begin:t5,clearcoat_normal_fragment_maps:e5,clearcoat_pars_fragment:n5,iridescence_pars_fragment:i5,opaque_fragment:s5,packing:r5,premultiplied_alpha_fragment:o5,project_vertex:a5,dithering_fragment:c5,dithering_pars_fragment:l5,roughnessmap_fragment:f5,roughnessmap_pars_fragment:h5,shadowmap_pars_fragment:u5,shadowmap_pars_vertex:d5,shadowmap_vertex:p5,shadowmask_pars_fragment:m5,skinbase_vertex:g5,skinning_pars_vertex:x5,skinning_vertex:_5,skinnormal_vertex:y5,specularmap_fragment:v5,specularmap_pars_fragment:M5,tonemapping_fragment:S5,tonemapping_pars_fragment:w5,transmission_fragment:b5,transmission_pars_fragment:T5,uv_pars_fragment:E5,uv_pars_vertex:A5,uv_vertex:C5,worldpos_vertex:R5,background_vert:P5,background_frag:I5,backgroundCube_vert:L5,backgroundCube_frag:D5,cube_vert:N5,cube_frag:U5,depth_vert:F5,depth_frag:O5,distance_vert:B5,distance_frag:z5,equirect_vert:k5,equirect_frag:G5,linedashed_vert:V5,linedashed_frag:H5,meshbasic_vert:W5,meshbasic_frag:X5,meshlambert_vert:q5,meshlambert_frag:Y5,meshmatcap_vert:Z5,meshmatcap_frag:j5,meshnormal_vert:J5,meshnormal_frag:$5,meshphong_vert:K5,meshphong_frag:Q5,meshphysical_vert:tx,meshphysical_frag:ex,meshtoon_vert:nx,meshtoon_frag:ix,points_vert:sx,points_frag:rx,shadow_vert:ox,shadow_frag:ax,sprite_vert:cx,sprite_frag:lx},Nt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},ds={basic:{uniforms:Yn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Yn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Yn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Yn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Yn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Yn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Yn([Nt.points,Nt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Yn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Yn([Nt.common,Nt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Yn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Yn([Nt.sprite,Nt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Yn([Nt.common,Nt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Yn([Nt.lights,Nt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};ds.physical={uniforms:Yn([ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};af={r:0,b:0,g:0},fx=new fe,xp=new oe;xp.set(-1,0,0,0,1,0,0,0,1);$i=class extends mi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new pa(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:vr});r.uniforms.tEquirect.value=n;let a=new St(s,r),o=n.minFilter;return n.minFilter===si&&(n.minFilter=ti),new Di(1,10,this).update(t,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(r)}},j0=256,gx=3,xx=20,_p=256,yp=16,_x=3,yx=new V,vx=new jt,lf=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Di(1,10,null),this._boxMesh=new St(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=yx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,u=c.autoClearDepth,m=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(vx));let g=new Di(i,s,f);return g.position.copy(o),g.update(c,t),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=u,c.autoClearStencil=m,t.background=x,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,n)),this._applyPMREM(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=K0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(j0,iu(t))}_fromTexture(t,n){t.mapping===Sr||t.mapping===vo?this._setSize(t.image.length===0?j0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=J0(t,!1,!1),i=Math.log2(t)-gx;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=J0(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=n;let a=t.width>>n;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Sr||t.mapping===vo?(this._cubemapMaterial===null&&(this._cubemapMaterial=K0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$0()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mx(),this._integrationMaterial=Sx());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/yp);for(let a=0;a<=i;a++){let o=e.lodToRoughness(a,i);if(a>i-_x)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(n)+.5*Math.log2(6/(_p*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=wx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};Ix={[Oh]:"LINEAR_TONE_MAPPING",[Bh]:"REINHARD_TONE_MAPPING",[zh]:"CINEON_TONE_MAPPING",[kh]:"ACES_FILMIC_TONE_MAPPING",[Vh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[Gh]:"CUSTOM_TONE_MAPPING"};vp=new ei,Mp=new Cs(1,1),Sp=new ma(1),wp=new oa,bp=new $c,Tp=new pa,Q0=[],tp=[],ep=new Float32Array(16),np=new Float32Array(9),ip=new Float32Array(4);du=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Kx(n.type)}},pu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=_4(n.type)}},mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,n[o.id],i)}}},hu=/(\w+)(\])?(\[|\.)?/g;So=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(n,a),c=t.getUniformLocation(n,o.name);y4(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in n&&i.push(a)}return i}};v4=37297,M4=0;op=new oe;T4={[Oh]:"Linear",[Bh]:"Reinhard",[zh]:"Cineon",[kh]:"ACESFilmic",[Vh]:"AgX",[Hh]:"Neutral",[Gh]:"Custom"};cf=new V;I4=/^[ \t]*#include +<([\w\d./]+)>/gm;D4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;U4={[yr]:"SHADOWMAP_TYPE_PCF",[_o]:"SHADOWMAP_TYPE_VSM"};O4={[vo]:"ENVMAP_MODE_REFRACTION"};z4={[_l]:"ENVMAP_BLENDING_MULTIPLY",[w0]:"ENVMAP_BLENDING_MIX",[b0]:"ENVMAP_BLENDING_ADD"};V4=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new _u(t),n.set(t,i)),i}},_u=class{constructor(t){this.id=V4++,this.code=t,this.usedTimes=0}};J4=0;t_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`,n_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],i_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],mp=new fe,Ha=new V,uu=new V;c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new ga(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Li({vertexShader:c_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new St(new je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends as{constructor(t,n){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,h=null,d=null,u=null,m=null,x=typeof XRWebGLBinding<"u",g=new yu,_={},w=n.getContextAttributes(),A=null,p=null,y=[],b=[],v=new vt,M=null,P=null,T=new Hn;T.viewport=new Ke;let C=new Hn;C.viewport=new Ke;let R=[T,C],O=new xl,D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let S=y[$];return S===void 0&&(S=new lo,y[$]=S),S.getTargetRaySpace()},this.getControllerGrip=function($){let S=y[$];return S===void 0&&(S=new lo,y[$]=S),S.getGripSpace()},this.getHand=function($){let S=y[$];return S===void 0&&(S=new lo,y[$]=S),S.getHandSpace()};function z($){let S=b.indexOf($.inputSource);if(S===-1)return;let G=y[S];G!==void 0&&(G.update($.inputSource,$.frame,l||a),G.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",F);for(let $=0;$<y.length;$++){let S=b[$];S!==null&&(b[$]=null,y[$].disconnect(S))}D=null,W=null,g.reset();for(let $ in _)delete _[$];if(t.setRenderTarget(A),u=null,d=null,h=null,s=null,p=null,q.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,n)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",F),w.xrCompatible!==!0&&await n.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,E=null,N=null;w.depth&&(N=w.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,G=w.stencil?Rs:Es,E=w.stencil?wr:Zi);let K={colorFormat:n.RGBA8,depthFormat:N,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(K),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new mi(d.textureWidth,d.textureHeight,{format:Ji,type:li,depthTexture:new Cs(d.textureWidth,d.textureHeight,E,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let G={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,n,G),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),p=new mi(u.framebufferWidth,u.framebufferHeight,{format:Ji,type:li,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),q.setContext(s),q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F($){for(let S=0;S<$.removed.length;S++){let G=$.removed[S],E=b.indexOf(G);E>=0&&(b[E]=null,y[E].disconnect(G))}for(let S=0;S<$.added.length;S++){let G=$.added[S],E=b.indexOf(G);if(E===-1){for(let K=0;K<y.length;K++)if(K>=b.length){b.push(G),E=K;break}else if(b[K]===null){b[K]=G,E=K;break}if(E===-1)break}let N=y[E];N&&N.connect(G)}}function U($,S){S===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(S.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let S=$.near,G=$.far;g.texture!==null&&(g.depthNear>0&&(S=g.depthNear),g.depthFar>0&&(G=g.depthFar)),O.near=C.near=T.near=S,O.far=C.far=T.far=G,(D!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),D=O.near,W=O.far),O.layers.mask=$.layers.mask|6,T.layers.mask=O.layers.mask&-5,C.layers.mask=O.layers.mask&-3;let E=$.parent,N=O.cameras;U(O,E);for(let K=0;K<N.length;K++)U(N[K],E);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),H($,O,E)};function H($,S,G){G===null?$.matrix.copy(S.matrixWorld):($.matrix.copy(G.matrixWorld),$.matrix.invert(),$.matrix.multiply(S.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(S.projectionMatrix),$.projectionMatrixInverse.copy(S.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ao*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function($){return _[$]};let Y=null;function j($,S){if(f=S.getViewerPose(l||a),m=S,f!==null){let G=f.views;u!==null&&(t.setRenderTargetFramebuffer(p,u.framebuffer),t.setRenderTarget(p));let E=!1;G.length!==O.cameras.length&&(O.cameras.length=0,E=!0);for(let ct=0;ct<G.length;ct++){let ft=G[ct],Ct=null;if(u!==null)Ct=u.getViewport(ft);else{let Q=h.getViewSubImage(d,ft);Ct=Q.viewport,ct===0&&(t.setRenderTargetTextures(p,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(p))}let it=R[ct];it===void 0&&(it=new Hn,it.layers.enable(ct),it.viewport=new Ke,R[ct]=it),it.matrix.fromArray(ft.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ft.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),ct===0&&(O.matrix.copy(it.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),E===!0&&O.cameras.push(it)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let ct=h.getDepthInformation(G[0]);ct&&ct.isValid&&ct.texture&&g.init(ct,s.renderState)}if(N&&N.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let ct=0;ct<G.length;ct++){let ft=G[ct].camera;if(ft){let Ct=_[ft];Ct||(Ct=new ga,_[ft]=Ct);let it=h.getCameraImage(ft);Ct.sourceTexture=it}}}}for(let G=0;G<y.length;G++){let E=b[G],N=y[G];E!==null&&N!==void 0&&N.update(E,S,l||a)}Y&&Y($,S),S.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:S}),m=null}let q=new gp;q.setAnimationLoop(j),this.setAnimationLoop=function($){Y=$},this.dispose=function(){}}},f_=new fe,Ep=new oe;Ep.set(-1,0,0,0,1,0,0,0,1);d_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),us=null;ff=class{constructor(t={}){let{canvas:n=U0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=li}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=u,g=new Set([Cl,Al,El]),_=new Set([li,Zi,Mo,wr,wl,bl]),w=new Uint32Array(4),A=new Int32Array(4),p={textures:[],min:[],max:[],resolution:[]},y=null,b=null,v=[],M=[],P=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,R=null,O=null,D=null,W=null;this._outputColorSpace=Pe;let z=0,k=0,F=null,U=-1,H=null,Y=new Ke,j=new Ke,q=null,$=new jt(0),S=0,G=n.width,E=n.height,N=1,K=null,lt=null,ct=new Ke(0,0,G,E),ft=new Ke(0,0,G,E),Ct=!1,it=new Ws,Q=new Qc,ot=!1,_t=!1,xt=new fe,Bt=new V,Ft=new Ke,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function qt(){return F===null?N:1}let Z=i;function Re(L,J){return n.getContext(L,J)}let xe,Be,Pt,on,Qt,se,B,I,et,yt,gt,bt,It,ht,dt,Et,X,pt,at,At,wt,Tt,Wt;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",$t,!1),n.addEventListener("webglcontextrestored",he,!1),n.addEventListener("webglcontextcreationerror",Dt,!1),Z===null){let J="webgl2";if(Z=Re(J,L),Z===null)throw Re(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(L){throw n.removeEventListener("webglcontextlost",$t,!1),n.removeEventListener("webglcontextrestored",he,!1),n.removeEventListener("webglcontextcreationerror",Dt,!1),ne("WebGLRenderer: "+L.message),L}function ue(){xe=new Tx(Z),xe.init(),wt=new a_(Z,xe),Be=new px(Z,xe,t,wt),Pt=new r_(Z,xe),Be.reversedDepthBuffer&&d&&Pt.buffers.depth.setReversed(!0),O=Z.createFramebuffer(),D=Z.createFramebuffer(),W=Z.createFramebuffer(),on=new Cx(Z),Qt=new X4,se=new o_(Z,xe,Pt,Qt,Be,wt,on),B=new bx(T),I=new P3(Z),Tt=new ux(Z,I),et=new Ex(Z,I,on,Tt),yt=new Px(Z,et,I,Tt,on),pt=new Rx(Z,Be,se),dt=new mx(Qt),gt=new W4(T,B,xe,Be,Tt,dt),bt=new h_(T,Qt),It=new Y4,ht=new Q4(xe),X=new hx(T,B,Pt,yt,m,c),Et=new s_(T,yt,Be),Wt=new u_(Z,on,Be,Pt),at=new dx(Z,xe,on),At=new Ax(Z,xe,on),on.programs=gt.programs,T.capabilities=Be,T.extensions=xe,T.properties=Qt,T.renderLists=It,T.shadowMap=Et,T.state=Pt,T.info=on}x!==li&&(P=new Lx(x,n.width,n.height,o,s,r));let Mt=new vu(T,Z);this.xr=Mt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let L=xe.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=xe.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(L){L!==void 0&&(N=L,this.setSize(G,E,!1))},this.getSize=function(L){return L.set(G,E)},this.setSize=function(L,J,rt=!0){if(Mt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}G=L,E=J,n.width=Math.floor(L*N),n.height=Math.floor(J*N),rt===!0&&(n.style.width=L+"px",n.style.height=J+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,L,J)},this.getDrawingBufferSize=function(L){return L.set(G*N,E*N).floor()},this.setDrawingBufferSize=function(L,J,rt){G=L,E=J,N=rt,n.width=Math.floor(L*rt),n.height=Math.floor(J*rt),this.setViewport(0,0,L,J)},this.setEffects=function(L){if(x===li){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let J=0;J<L.length;J++)if(L[J].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Y)},this.getViewport=function(L){return L.copy(ct)},this.setViewport=function(L,J,rt,tt){L.isVector4?ct.set(L.x,L.y,L.z,L.w):ct.set(L,J,rt,tt),Pt.viewport(Y.copy(ct).multiplyScalar(qt()).round())},this.getScissor=function(L){return L.copy(ft)},this.setScissor=function(L,J,rt,tt){L.isVector4?ft.set(L.x,L.y,L.z,L.w):ft.set(L,J,rt,tt),Pt.scissor(j.copy(ft).multiplyScalar(qt()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(L){Pt.setScissorTest(Ct=L)},this.setOpaqueSort=function(L){K=L},this.setTransparentSort=function(L){lt=L},this.getClearColor=function(L){return L.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(L=!0,J=!0,rt=!0){let tt=0;if(L){let nt=!1;if(F!==null){let Lt=F.texture.format;nt=g.has(Lt)}if(nt){let Lt=F.texture.type,zt=_.has(Lt),Rt=X.getClearColor(),Ut=X.getClearAlpha(),Vt=Rt.r,le=Rt.g,ve=Rt.b;zt?(w[0]=Vt,w[1]=le,w[2]=ve,w[3]=Ut,Z.clearBufferuiv(Z.COLOR,0,w)):(A[0]=Vt,A[1]=le,A[2]=ve,A[3]=Ut,Z.clearBufferiv(Z.COLOR,0,A))}else tt|=Z.COLOR_BUFFER_BIT}J&&(tt|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(tt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&Z.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){n.removeEventListener("webglcontextlost",$t,!1),n.removeEventListener("webglcontextrestored",he,!1),n.removeEventListener("webglcontextcreationerror",Dt,!1),X.dispose(),It.dispose(),ht.dispose(),se.dispose(),Qt.dispose(),B.dispose(),yt.dispose(),et.dispose(),Tt.dispose(),Wt.dispose(),gt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",ud),Mt.removeEventListener("sessionend",dd),cr.stop()};function $t(L){L.preventDefault(),eu("WebGLRenderer: Context Lost."),C=!0}function he(){eu("WebGLRenderer: Context Restored."),C=!1;let L=on.autoReset,J=Et.enabled,rt=Et.autoUpdate,tt=Et.needsUpdate,nt=Et.type;ue(),on.autoReset=L,Et.enabled=J,Et.autoUpdate=rt,Et.needsUpdate=tt,Et.type=nt}function Dt(L){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ue(L){let J=L.target;J.removeEventListener("dispose",Ue),bn(J)}function bn(L){Ns(L),Qt.remove(L)}function Ns(L){let J=Qt.get(L).programs;J!==void 0&&(J.forEach(function(rt){gt.releaseProgram(rt)}),L.isShaderMaterial&&gt.releaseShaderCache(L))}this.renderBufferDirect=function(L,J,rt,tt,nt,Lt){J===null&&(J=ie);let zt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Rt=n2(L,J,rt,tt,nt);Pt.setMaterial(tt,zt);let Ut=rt.index,Vt=1;if(tt.wireframe===!0){if(Ut=et.getWireframeAttribute(rt),Ut===void 0)return;Vt=2}let le=rt.drawRange,ve=rt.attributes.position,kt=le.start*Vt,Me=(le.start+le.count)*Vt;Lt!==null&&(kt=Math.max(kt,Lt.start*Vt),Me=Math.min(Me,(Lt.start+Lt.count)*Vt)),Ut!==null?(kt=Math.max(kt,0),Me=Math.min(Me,Ut.count)):ve!=null&&(kt=Math.max(kt,0),Me=Math.min(Me,ve.count));let mn=Me-kt;if(mn<0||mn===1/0)return;Tt.setup(nt,tt,Rt,rt,Ut);let Ve,ze=at;if(Ut!==null&&(Ve=I.get(Ut),ze=At,ze.setIndex(Ve)),nt.isMesh)tt.wireframe===!0?(Pt.setLineWidth(tt.wireframeLinewidth*qt()),ze.setMode(Z.LINES)):ze.setMode(Z.TRIANGLES);else if(nt.isLine){let zn=tt.linewidth;zn===void 0&&(zn=1),Pt.setLineWidth(zn*qt()),nt.isLineSegments?ze.setMode(Z.LINES):nt.isLineLoop?ze.setMode(Z.LINE_LOOP):ze.setMode(Z.LINE_STRIP)}else nt.isPoints?ze.setMode(Z.POINTS):nt.isSprite&&ze.setMode(Z.TRIANGLES);if(nt.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))ze.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let zn=nt._multiDrawStarts,Gt=nt._multiDrawCounts,Qn=nt._multiDrawCount,Ce=Ut?I.get(Ut).bytesPerElement:1,lr=Qt.get(tt).currentProgram.getUniforms();for(let kn=0;kn<Qn;kn++)lr.setValue(Z,"_gl_DrawID",kn),ze.render(zn[kn]/Ce,Gt[kn])}else if(nt.isInstancedMesh)ze.renderInstances(kt,mn,nt.count);else if(rt.isInstancedBufferGeometry){let zn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Gt=Math.min(rt.instanceCount,zn);ze.renderInstances(kt,mn,Gt)}else ze.render(kt,mn)};function hd(L,J,rt,tt){R!==null&&L.isNodeMaterial&&R.setObject(tt,L),ot===!0&&dt.setState(L,rt,!1),L.transparent===!0&&L.side===qn&&L.forceSinglePass===!1?(L.side=Nn,L.needsUpdate=!0,Ho(L,J,tt),L.side=Zs,L.needsUpdate=!0,Ho(L,J,tt),L.side=qn):Ho(L,J,tt)}this.compile=function(L,J,rt=null){rt===null&&(rt=L),R!==null&&R.renderStart(L,J,rt),b=ht.get(rt),b.init(J),M.push(b),rt.traverseVisible(function(nt){nt.isLight&&nt.layers.test(J.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),L!==rt&&L.traverseVisible(function(nt){nt.isLight&&nt.layers.test(J.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),b.setupLights(),R!==null&&R.updateLights(b.state.lightsArray),_t=this.localClippingEnabled,ot=dt.init(this.clippingPlanes,_t),ot===!0&&dt.setGlobalState(this.clippingPlanes,J),R!==null&&Et.render(b.state.shadowsArray,rt,J);let tt=new Set;return L.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Lt=nt.material;if(Lt)if(Array.isArray(Lt))for(let zt=0;zt<Lt.length;zt++){let Rt=Lt[zt];hd(Rt,rt,J,nt),tt.add(Rt)}else hd(Lt,rt,J,nt),tt.add(Lt)}),b=M.pop(),R!==null&&R.renderEnd(),tt},this.compileAsync=function(L,J,rt=null){let tt=this.compile(L,J,rt);return new Promise(nt=>{function Lt(){if(tt.forEach(function(zt){let Ut=Qt.get(zt).currentProgram;(Ut===void 0||Ut.isReady())&&tt.delete(zt)}),tt.size===0){nt(L);return}setTimeout(Lt,10)}xe.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let jf=null;function t2(L){jf&&jf(L)}function ud(){cr.stop()}function dd(){cr.start()}let cr=new gp;cr.setAnimationLoop(t2),typeof self<"u"&&cr.setContext(self),this.setAnimationLoop=function(L){jf=L,Mt.setAnimationLoop(L),L===null?cr.stop():cr.start()},Mt.addEventListener("sessionstart",ud),Mt.addEventListener("sessionend",dd),this.render=function(L,J){if(J!==void 0&&J.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;R!==null&&R.renderStart(L,J);let rt=Mt.enabled===!0&&Mt.isPresenting===!0,tt=P!==null&&(F===null||rt)&&P.begin(T,F);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(J),J=Mt.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,J,F),b=ht.get(L,M.length),b.init(J),b.state.textureUnits=se.getTextureUnits(),M.push(b),xt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Q.setFromArrayCamera(J):it.setFromProjectionMatrix(xt,Ri,J.reversedDepth),_t=this.localClippingEnabled,ot=dt.init(this.clippingPlanes,_t),y=It.get(L,v.length),y.init(),v.push(y),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let zt=T.xr.getDepthSensingMesh();zt!==null&&Jf(zt,J,-1/0,T.sortObjects)}Jf(L,J,0,T.sortObjects),y.finish(),R!==null&&R.updateLights(b.state.lightsArray),T.sortObjects===!0&&y.sort(K,lt),Ht=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Ht&&X.addToRenderList(y,L),this.info.autoReset===!0&&this.info.reset(),ot===!0&&dt.beginShadows();let nt=b.state.shadowsArray;if(Et.render(nt,L,J),ot===!0&&dt.endShadows(),(tt&&P.hasRenderPass())===!1){let zt=y.opaque,Rt=y.transmissive;if(b.setupLights(),J.isArrayCamera){let Ut=J.cameras;if(Rt.length>0)for(let Vt=0,le=Ut.length;Vt<le;Vt++){let ve=Ut[Vt];md(zt,Rt,L,ve)}Ht&&X.render(L);for(let Vt=0,le=Ut.length;Vt<le;Vt++){let ve=Ut[Vt];pd(y,L,ve,ve.viewport)}}else Rt.length>0&&md(zt,Rt,L,J),Ht&&X.render(L),pd(y,L,J)}F!==null&&k===0&&(se.updateMultisampleRenderTarget(F),se.updateRenderTargetMipmap(F)),tt&&P.end(T),L.isScene===!0&&L.onAfterRender(T,L,J),Tt.resetDefaultState(),U=-1,H=null,M.pop(),M.length>0?(b=M[M.length-1],se.setTextureUnits(b.state.textureUnits),ot===!0&&dt.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?y=v[v.length-1]:y=null,R!==null&&R.renderEnd()};function Jf(L,J,rt,tt){if(L.visible===!1)return;if(L.layers.test(J.layers)){if(L.isGroup)rt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(J);else if(L.isLight)b.pushLight(L),L.castShadow&&b.pushShadow(L);else if(L.isSprite){let zt=J.isArrayCamera?Q:it;if(!L.frustumCulled||L.intersectsFrustum(zt)){tt&&Ft.setFromMatrixPosition(L.matrixWorld).applyMatrix4(xt);let Rt=yt.update(L),Ut=L.material;Ut.visible&&y.push(L,Rt,Ut,rt,Ft.z,null,J)}}else if(L.isMesh||L.isLine||L.isPoints){let zt=J.isArrayCamera?Q:it;if(!L.frustumCulled||L.intersectsFrustum(zt)){let Rt=yt.update(L),Ut=L.material;if(tt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ft.copy(L.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Ft.copy(Rt.boundingSphere.center)),Ft.applyMatrix4(L.matrixWorld).applyMatrix4(xt)),Array.isArray(Ut)){let Vt=Rt.groups;for(let le=0,ve=Vt.length;le<ve;le++){let kt=Vt[le],Me=Ut[kt.materialIndex];Me&&Me.visible&&y.push(L,Rt,Me,rt,Ft.z,kt,J)}}else Ut.visible&&y.push(L,Rt,Ut,rt,Ft.z,null,J)}}}let Lt=L.children;for(let zt=0,Rt=Lt.length;zt<Rt;zt++)Jf(Lt[zt],J,rt,tt)}function pd(L,J,rt,tt){let{opaque:nt,transmissive:Lt,transparent:zt}=L;b.setupLightsView(rt),ot===!0&&dt.setGlobalState(T.clippingPlanes,rt),tt&&Pt.viewport(Y.copy(tt)),nt.length>0&&dc(nt,J,rt),Lt.length>0&&dc(Lt,J,rt),zt.length>0&&dc(zt,J,rt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function md(L,J,rt,tt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[tt.id]===void 0){let kt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[tt.id]=new mi(1,1,{generateMipmaps:!0,type:kt?ji:li,minFilter:si,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let Lt=b.state.transmissionRenderTarget[tt.id],zt=tt.viewport||Y;Lt.setSize(zt.z*T.transmissionResolutionScale,zt.w*T.transmissionResolutionScale);let Rt=T.getRenderTarget(),Ut=T.getActiveCubeFace(),Vt=T.getActiveMipmapLevel();T.setRenderTarget(Lt),T.getClearColor($),S=T.getClearAlpha(),S<1&&T.setClearColor(16777215,.5),T.clear(),Ht&&X.render(rt);let le=T.toneMapping;T.toneMapping=hs;let ve=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),b.setupLightsView(tt),ot===!0&&dt.setGlobalState(T.clippingPlanes,tt),dc(L,rt,tt),se.updateMultisampleRenderTarget(Lt),se.updateRenderTargetMipmap(Lt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Me=0,mn=J.length;Me<mn;Me++){let Ve=J[Me],{object:ze,geometry:zn,material:Gt,group:Qn}=Ve;if(Gt.side===qn&&ze.layers.test(tt.layers)){let Ce=Gt.side;Gt.side=Nn,Gt.needsUpdate=!0,gd(ze,rt,tt,zn,Gt,Qn),Gt.side=Ce,Gt.needsUpdate=!0,kt=!0}}kt===!0&&(se.updateMultisampleRenderTarget(Lt),se.updateRenderTargetMipmap(Lt))}T.setRenderTarget(Rt,Ut,Vt),T.setClearColor($,S),ve!==void 0&&(tt.viewport=ve),T.toneMapping=le}function dc(L,J,rt){let tt=J.isScene===!0?J.overrideMaterial:null;for(let nt=0,Lt=L.length;nt<Lt;nt++){let zt=L[nt],{object:Rt,geometry:Ut,group:Vt}=zt,le=zt.material;le.allowOverride===!0&&tt!==null&&(le=tt),Rt.layers.test(rt.layers)&&gd(Rt,J,rt,Ut,le,Vt)}}function gd(L,J,rt,tt,nt,Lt){R!==null&&nt.isNodeMaterial&&R.setObject(L,nt),L.onBeforeRender(T,J,rt,tt,nt,Lt),L.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),nt.onBeforeRender(T,J,rt,tt,L,Lt),nt.transparent===!0&&nt.side===qn&&nt.forceSinglePass===!1?(nt.side=Nn,nt.needsUpdate=!0,T.renderBufferDirect(rt,J,tt,nt,L,Lt),nt.side=Zs,nt.needsUpdate=!0,T.renderBufferDirect(rt,J,tt,nt,L,Lt),nt.side=qn):T.renderBufferDirect(rt,J,tt,nt,L,Lt),L.onAfterRender(T,J,rt,tt,nt,Lt)}function xd(L){let J=0;for(let rt of L)rt.texture!==null&&J++;return J}function Ho(L,J,rt){J.isScene!==!0&&(J=ie);let tt=Qt.get(L),nt=b.state.lights,Lt=b.state.shadowsArray,zt=nt.state.version,Rt=gt.getParameters(L,nt.state,Lt,J,rt,b.state.lightProbeGridArray),Ut=gt.getProgramCacheKey(Rt),Vt=tt.programs;tt.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?J.environment:null,tt.fog=J.fog;let le=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;tt.envMap=B.get(L.envMap||tt.environment,le),tt.envMapRotation=tt.environment!==null&&L.envMap===null?J.environmentRotation:L.envMapRotation,Vt===void 0&&(L.addEventListener("dispose",Ue),Vt=new Map,tt.programs=Vt,tt.programVariants=new Map);let ve=Vt.get(Ut);if(ve!==void 0){if(tt.currentProgram===ve&&tt.lightsStateVersion===zt)return yd(L,Rt),ve}else Rt.uniforms=gt.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,rt,Rt),L.onBeforeCompile(Rt,T),ve=gt.acquireProgram(Rt,Ut),Vt.set(Ut,ve),tt.uniforms=Rt.uniforms;let kt=tt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(kt.clippingPlanes=dt.uniform),yd(L,Rt),tt.needsLights=s2(L),tt.lightsStateVersion=zt,tt.needsLights&&(kt.ambientLightColor.value=nt.state.ambient,kt.lightProbe.value=nt.state.probe,kt.sunLights.value=nt.state.sun,kt.sunLightShadows.value=nt.state.sunShadow,kt.directionalLights.value=nt.state.directional,kt.directionalLightShadows.value=nt.state.directionalShadow,kt.spotLights.value=nt.state.spot,kt.spotLightShadows.value=nt.state.spotShadow,kt.rectAreaLights.value=nt.state.rectArea,kt.ltc_1.value=nt.state.rectAreaLTC1,kt.ltc_2.value=nt.state.rectAreaLTC2,kt.pointLights.value=nt.state.point,kt.pointLightShadows.value=nt.state.pointShadow,kt.hemisphereLights.value=nt.state.hemi,kt.sunShadowMatrix.value=nt.state.sunShadowMatrix,kt.sunShadowCascade.value=nt.state.sunShadowCascade,kt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,kt.spotLightMatrix.value=nt.state.spotLightMatrix,kt.spotLightMap.value=nt.state.spotLightMap,kt.pointShadowMatrix.value=nt.state.pointShadowMatrix),tt.numLightProbeGrids=xd(b.state.lightProbeGridArray),tt.currentProgram=ve,tt.uniformsList=null,ve}function e2(L,J,rt,tt,nt){let Lt=Qt.get(L),zt=Lt.currentProgram.id+","+tt+","+nt,Rt=Lt.programVariants.get(zt);return Rt===void 0?(Rt=Ho(L,J,rt),Lt.programVariants.set(zt,Rt)):(Lt.currentProgram=Rt,Lt.uniformsList=null,Lt.outputColorSpace=tt,Lt.toneMapping=nt),Rt}function _d(L){if(L.uniformsList===null){let J=L.currentProgram.getUniforms();L.uniformsList=So.seqWithValue(J.seq,L.uniforms)}return L.uniformsList}function yd(L,J){let rt=Qt.get(L);rt.outputColorSpace=J.outputColorSpace,rt.batching=J.batching,rt.batchingColor=J.batchingColor,rt.instancing=J.instancing,rt.instancingColor=J.instancingColor,rt.instancingMorph=J.instancingMorph,rt.skinning=J.skinning,rt.morphTargets=J.morphTargets,rt.morphNormals=J.morphNormals,rt.morphColors=J.morphColors,rt.morphTargetsCount=J.morphTargetsCount,rt.numClippingPlanes=J.numClippingPlanes,rt.numIntersection=J.numClipIntersection,rt.vertexAlphas=J.vertexAlphas,rt.vertexTangents=J.vertexTangents,rt.toneMapping=J.toneMapping}function n2(L,J,rt,tt,nt){J.isScene!==!0&&(J=ie),se.resetTextureUnits();let Lt=J.fog,zt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?J.environment:null,Rt=F===null?T.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Se.workingColorSpace,Ut=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Vt=B.get(tt.envMap||zt,Ut),le=tt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ve=!!rt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),kt=!!rt.morphAttributes.position,Me=!!rt.morphAttributes.normal,mn=!!rt.morphAttributes.color,Ve=hs;tt.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ve=T.toneMapping);let ze=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,zn=ze!==void 0?ze.length:0,Gt=Qt.get(tt),Qn=b.state.lights;if(ot===!0&&(_t===!0||L!==H)){let sn=L===H&&tt.id===U;dt.setState(tt,L,sn)}let Ce=!1,lr=!1;tt.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Qn.state.version||nt.isBatchedMesh&&Gt.batching===!1||!nt.isBatchedMesh&&Gt.batching===!0||nt.isBatchedMesh&&Gt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Gt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Gt.instancing===!1||!nt.isInstancedMesh&&Gt.instancing===!0||nt.isSkinnedMesh&&Gt.skinning===!1||!nt.isSkinnedMesh&&Gt.skinning===!0||nt.isInstancedMesh&&Gt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Gt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Gt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Gt.instancingMorph===!1&&nt.morphTexture!==null||Gt.envMap!==Vt||tt.fog===!0&&Gt.fog!==Lt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==dt.numPlanes||Gt.numIntersection!==dt.numIntersection)||Gt.vertexAlphas!==le||Gt.vertexTangents!==ve||Gt.morphTargets!==kt||Gt.morphNormals!==Me||Gt.morphColors!==mn||Gt.morphTargetsCount!==zn||Gt.numLightProbeGrids!==xd(b.state.lightProbeGridArray)?Ce=!0:(Gt.outputColorSpace!==Rt||Gt.toneMapping!==Ve)&&(lr=!0):(Ce=!0,Gt.__version=tt.version);let kn=Gt.currentProgram;(Ce===!0||lr===!0)&&(kn=lr===!0?e2(tt,J,nt,Rt,Ve):Ho(tt,J,nt),R&&tt.isNodeMaterial&&R.onUpdateProgram(tt,kn,Gt));let pc=!1,Us=!1,fr=!1,be=kn.getUniforms(),Dn=Gt.uniforms;if(Pt.useProgram(kn.program)&&(pc=!0,Us=!0,fr=!0),tt.id!==U&&(U=tt.id,Us=!0),pc||H!==L){Pt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),be.setValue(Z,"projectionMatrix",L.projectionMatrix),be.setValue(Z,"viewMatrix",L.matrixWorldInverse);let Tn=be.map.cameraPosition;Tn!==void 0&&Tn.setValue(Z,Bt.setFromMatrixPosition(L.matrixWorld)),Be.logarithmicDepthBuffer&&be.setValue(Z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&be.setValue(Z,"isOrthographic",L.isOrthographicCamera===!0),H!==L&&(H=L,Us=!0,fr=!0)}if(Gt.needsLights&&(Qn.state.sunShadowMap.length>0&&be.setValue(Z,"sunShadowMap",Qn.state.sunShadowMap,se),Qn.state.directionalShadowMap.length>0&&be.setValue(Z,"directionalShadowMap",Qn.state.directionalShadowMap,se),Qn.state.spotShadowMap.length>0&&be.setValue(Z,"spotShadowMap",Qn.state.spotShadowMap,se),Qn.state.pointShadowMap.length>0&&be.setValue(Z,"pointShadowMap",Qn.state.pointShadowMap,se)),nt.isSkinnedMesh){be.setOptional(Z,nt,"bindMatrix"),be.setOptional(Z,nt,"bindMatrixInverse");let sn=nt.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),be.setValue(Z,"boneTexture",sn.boneTexture,se))}nt.isBatchedMesh&&(be.setOptional(Z,nt,"batchingTexture"),be.setValue(Z,"batchingTexture",nt._matricesTexture,se),be.setOptional(Z,nt,"batchingIdTexture"),be.setValue(Z,"batchingIdTexture",nt._indirectTexture,se),be.setOptional(Z,nt,"batchingColorTexture"),nt._colorsTexture!==null&&be.setValue(Z,"batchingColorTexture",nt._colorsTexture,se));let Vi=rt.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&pt.update(nt,rt,kn),(Us||Gt.receiveShadow!==nt.receiveShadow)&&(Gt.receiveShadow=nt.receiveShadow,be.setValue(Z,"receiveShadow",nt.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&J.environment!==null&&(Dn.envMapIntensity.value=J.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=p_()),Us){if(be.setValue(Z,"toneMappingExposure",T.toneMappingExposure),Gt.needsLights&&i2(Dn,fr),Lt&&tt.fog===!0&&bt.refreshFogUniforms(Dn,Lt),bt.refreshMaterialUniforms(Dn,tt,N,E,b.state.transmissionRenderTarget[L.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let sn=p,Tn=0;for(let _s of b.state.lightProbeGridArray)_s.texture!==null&&(sn.textures[Tn]=_s.texture,sn.min[Tn]=_s.boundingBox.min,sn.max[Tn]=_s.boundingBox.max,sn.resolution[Tn]=_s.resolution,Tn++);for(let _s in sn)sn[_s].length=Tn;Dn.probesSH.value=sn.textures,Dn.probesMin.value=sn.min,Dn.probesMax.value=sn.max,Dn.probesResolution.value=sn.resolution}So.upload(Z,_d(Gt),Dn,se)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(So.upload(Z,_d(Gt),Dn,se),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&be.setValue(Z,"center",nt.center),be.setValue(Z,"modelViewMatrix",nt.modelViewMatrix),be.setValue(Z,"normalMatrix",nt.normalMatrix),be.setValue(Z,"modelMatrix",nt.matrixWorld),tt.uniformsGroups!==void 0){let sn=tt.uniformsGroups;for(let Tn=0,_s=sn.length;Tn<_s;Tn++){let Md=sn[Tn];Wt.update(Md,kn),Wt.bind(Md,kn)}}return kn}function i2(L,J){L.ambientLightColor.needsUpdate=J,L.lightProbe.needsUpdate=J,L.sunLights.needsUpdate=J,L.sunLightShadows.needsUpdate=J,L.directionalLights.needsUpdate=J,L.directionalLightShadows.needsUpdate=J,L.pointLights.needsUpdate=J,L.pointLightShadows.needsUpdate=J,L.spotLights.needsUpdate=J,L.spotLightShadows.needsUpdate=J,L.rectAreaLights.needsUpdate=J,L.hemisphereLights.needsUpdate=J}function s2(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(L,J,rt){let tt=Qt.get(L);tt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Qt.get(L.texture).__webglTexture=J,Qt.get(L.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:rt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,J){let rt=Qt.get(L);rt.__webglFramebuffer=J,rt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(L,J=0,rt=0){F=L,z=J,k=rt;let tt=null,nt=!1,Lt=!1;if(L){let Rt=Qt.get(L);if(Rt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(Z.FRAMEBUFFER,Rt.__webglFramebuffer),Y.copy(L.viewport),j.copy(L.scissor),q=L.scissorTest,Pt.viewport(Y),Pt.scissor(j),Pt.setScissorTest(q),U=-1;return}else if(Rt.__webglFramebuffer===void 0)se.setupRenderTarget(L);else if(Rt.__hasExternalTextures)se.rebindTextures(L,Qt.get(L.texture).__webglTexture,Qt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let le=L.depthTexture;if(Rt.__boundDepthTexture!==le){if(le!==null&&Qt.has(le)&&(L.width!==le.image.width||L.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(L)}}let Ut=L.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Lt=!0);let Vt=Qt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Vt[J])?tt=Vt[J][rt]:tt=Vt[J],nt=!0):L.samples>0&&se.useMultisampledRTT(L)===!1?tt=Qt.get(L).__webglMultisampledFramebuffer:Array.isArray(Vt)?tt=Vt[rt]:tt=Vt,Y.copy(L.viewport),j.copy(L.scissor),q=L.scissorTest}else Y.copy(ct).multiplyScalar(N).floor(),j.copy(ft).multiplyScalar(N).floor(),q=Ct;if(rt!==0&&(tt=O),Pt.bindFramebuffer(Z.FRAMEBUFFER,tt)&&Pt.drawBuffers(L,tt),Pt.viewport(Y),Pt.scissor(j),Pt.setScissorTest(q),nt){let Rt=Qt.get(L.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt.__webglTexture,rt)}else if(Lt){let Rt=J;for(let Ut=0;Ut<L.textures.length;Ut++){let Vt=Qt.get(L.textures[Ut]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ut,Vt.__webglTexture,rt,Rt)}}else if(L!==null&&rt!==0){let Rt=Qt.get(L.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Rt.__webglTexture,rt)}U=-1};function vd(L){let J=Qt.get(L);return(J.__readFormat!==L.format||J.__readType!==L.type)&&(J.__readFormat=L.format,J.__readType=L.type,J.__formatReadable=Be.textureFormatReadable(L.format),J.__typeReadable=Be.textureTypeReadable(L.type)),J}this.readRenderTargetPixels=function(L,J,rt,tt,nt,Lt,zt,Rt=0){if(!(L&&L.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Qt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&zt!==void 0&&(Ut=Ut[zt],Array.isArray(Ut)&&(Ut=Ut[0])),Ut){Pt.bindFramebuffer(Z.FRAMEBUFFER,Ut);try{let Vt=L.textures[Rt],le=Vt.format,ve=Vt.type;L.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Rt);let kt=vd(Vt);if(kt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=L.width-tt&&rt>=0&&rt<=L.height-nt&&Z.readPixels(J,rt,tt,nt,wt.convert(le),wt.convert(ve),Lt)}finally{let Vt=F!==null?Qt.get(F).__webglFramebuffer:null;Pt.bindFramebuffer(Z.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(L,J,rt,tt,nt,Lt,zt,Rt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Qt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&zt!==void 0&&(Ut=Ut[zt],Array.isArray(Ut)&&(Ut=Ut[0])),Ut)if(J>=0&&J<=L.width-tt&&rt>=0&&rt<=L.height-nt){Pt.bindFramebuffer(Z.FRAMEBUFFER,Ut);let Vt=L.textures[Rt],le=Vt.format,ve=Vt.type;L.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Rt);let kt=vd(Vt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Me),Z.bufferData(Z.PIXEL_PACK_BUFFER,Lt.byteLength,Z.STREAM_READ),Z.readPixels(J,rt,tt,nt,wt.convert(le),wt.convert(ve),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let mn=F!==null?Qt.get(F).__webglFramebuffer:null;Pt.bindFramebuffer(Z.FRAMEBUFFER,mn);let Ve=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await O0(Z,Ve,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Me),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Lt),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Me),Z.deleteSync(Ve),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,J=null,rt=0){let tt=Math.pow(2,-rt),nt=Math.floor(L.image.width*tt),Lt=Math.floor(L.image.height*tt),zt=J!==null?J.x:0,Rt=J!==null?J.y:0;se.setTexture2D(L,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,rt,0,0,zt,Rt,nt,Lt),Pt.unbindTexture()},this.copyTextureToTexture=function(L,J,rt=null,tt=null,nt=0,Lt=0){let zt,Rt,Ut,Vt,le,ve,kt,Me,mn,Ve=L.isCompressedTexture?L.mipmaps[Lt]:L.image;if(rt!==null)zt=rt.max.x-rt.min.x,Rt=rt.max.y-rt.min.y,Ut=rt.isBox3?rt.max.z-rt.min.z:1,Vt=rt.min.x,le=rt.min.y,ve=rt.isBox3?rt.min.z:0;else{let be=Math.pow(2,-nt);zt=Math.floor(Ve.width*be),Rt=Math.floor(Ve.height*be),L.isDataArrayTexture?Ut=Ve.depth:L.isData3DTexture?Ut=Math.floor(Ve.depth*be):Ut=1,Vt=0,le=0,ve=0}tt!==null?(kt=tt.x,Me=tt.y,mn=tt.z):(kt=0,Me=0,mn=0);let ze=wt.convert(J.format),zn=wt.convert(J.type),Gt;J.isData3DTexture?(se.setTexture3D(J,0),Gt=Z.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(se.setTexture2DArray(J,0),Gt=Z.TEXTURE_2D_ARRAY):(se.setTexture2D(J,0),Gt=Z.TEXTURE_2D),Pt.activeTexture(Z.TEXTURE0),Pt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,J.flipY),Pt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Pt.pixelStorei(Z.UNPACK_ALIGNMENT,J.unpackAlignment);let Qn=Pt.getParameter(Z.UNPACK_ROW_LENGTH),Ce=Pt.getParameter(Z.UNPACK_IMAGE_HEIGHT),lr=Pt.getParameter(Z.UNPACK_SKIP_PIXELS),kn=Pt.getParameter(Z.UNPACK_SKIP_ROWS),pc=Pt.getParameter(Z.UNPACK_SKIP_IMAGES);Pt.pixelStorei(Z.UNPACK_ROW_LENGTH,Ve.width),Pt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ve.height),Pt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Vt),Pt.pixelStorei(Z.UNPACK_SKIP_ROWS,le),Pt.pixelStorei(Z.UNPACK_SKIP_IMAGES,ve);let Us=L.isDataArrayTexture||L.isData3DTexture,fr=J.isDataArrayTexture||J.isData3DTexture;if(L.isDepthTexture){let be=Qt.get(L),Dn=Qt.get(J),Vi=Qt.get(be.__renderTarget),sn=Qt.get(Dn.__renderTarget);Pt.bindFramebuffer(Z.READ_FRAMEBUFFER,Vi.__webglFramebuffer),Pt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let Tn=0;Tn<Ut;Tn++)Us&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Qt.get(L).__webglTexture,nt,ve+Tn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Qt.get(J).__webglTexture,Lt,mn+Tn)),Z.blitFramebuffer(Vt,le,Vt+zt,le+Rt,kt,Me,kt+zt,Me+Rt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Pt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(nt!==0||L.isRenderTargetTexture||Qt.has(L)){let be=Qt.get(L),Dn=Qt.get(J);Pt.bindFramebuffer(Z.READ_FRAMEBUFFER,D),Pt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,W);for(let Vi=0;Vi<Ut;Vi++)Us?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,be.__webglTexture,nt,ve+Vi):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,be.__webglTexture,nt),fr?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Dn.__webglTexture,Lt,mn+Vi):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Dn.__webglTexture,Lt),nt!==0?Z.blitFramebuffer(Vt,le,Vt+zt,le+Rt,kt,Me,kt+zt,Me+Rt,Z.COLOR_BUFFER_BIT,Z.NEAREST):fr?Z.copyTexSubImage3D(Gt,Lt,kt,Me,mn+Vi,Vt,le,zt,Rt):Z.copyTexSubImage2D(Gt,Lt,kt,Me,Vt,le,zt,Rt);Pt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else fr?L.isDataTexture||L.isData3DTexture?Z.texSubImage3D(Gt,Lt,kt,Me,mn,zt,Rt,Ut,ze,zn,Ve.data):J.isCompressedArrayTexture?Z.compressedTexSubImage3D(Gt,Lt,kt,Me,mn,zt,Rt,Ut,ze,Ve.data):Z.texSubImage3D(Gt,Lt,kt,Me,mn,zt,Rt,Ut,ze,zn,Ve):L.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Lt,kt,Me,zt,Rt,ze,zn,Ve.data):L.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Lt,kt,Me,Ve.width,Ve.height,ze,Ve.data):Z.texSubImage2D(Z.TEXTURE_2D,Lt,kt,Me,zt,Rt,ze,zn,Ve);Pt.pixelStorei(Z.UNPACK_ROW_LENGTH,Qn),Pt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ce),Pt.pixelStorei(Z.UNPACK_SKIP_PIXELS,lr),Pt.pixelStorei(Z.UNPACK_SKIP_ROWS,kn),Pt.pixelStorei(Z.UNPACK_SKIP_IMAGES,pc),Lt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&Z.generateMipmap(Gt),Pt.unbindTexture()},this.initRenderTarget=function(L){Qt.get(L).__webglFramebuffer===void 0&&se.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?se.setTextureCube(L,0):L.isData3DTexture?se.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?se.setTexture2DArray(L,0):se.setTexture2D(L,0),Pt.unbindTexture()},this.resetState=function(){z=0,k=0,F=null,Pt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),n.unpackColorSpace=Se._getUnpackColorSpace()}}});function qa(e){let t=document.createElement("canvas");return t.width=t.height=e,t.getContext("2d")}function Mu(e){let t=new Qe(e.canvas);return t.wrapS=t.wrapT=Vs,t.anisotropy=4,t}function Cp(e,t){e.background=new jt(9750765),e.fog=new ca(14740210,.0025),e.add(new Ia(14543615,15326925,1.58));let n=new Na(16774623,2.24);n.position.set(51,112,72),e.add(n),t.shadowMap.enabled=!0,t.shadowMap.type=yr,n.castShadow=!0;let i=n.shadow;Object.assign(i.camera,{left:-118,right:118,top:106,bottom:-106,near:2,far:285}),i.camera.updateProjectionMatrix();let s=innerWidth<720?2048:Math.min(4096,t.capabilities.maxTextureSize);i.mapSize.set(s,s),i.bias=-13e-5,i.normalBias=.042,i.radius=1.7;let r=new St(new fs(420,32,16),new Li({side:Nn,depthWrite:!1,uniforms:{lightDir:{value:n.position.clone().normalize()}},vertexShader:`varying vec3 vDir;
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
 }`}));r.renderOrder=50,e.add(r)}function df(e,t,n,i,s){let r=qa(e),a=e/t,o=e/n;r.fillStyle="#909090",r.fillRect(0,0,e,e);for(let h=0;h<t;h++)for(let d=0;d<n;d++){let u=Math.floor(209+Un()*42),m=h*a,x=d*o;r.fillStyle="rgb("+u+","+u+","+(u-3)+")",r.fillRect(m+1,x+1,a-1,o-1),r.fillStyle="#ffffff38",r.fillRect(m+1,x+1,a-1,1),r.fillStyle="#00000021",r.fillRect(m+1,x+o-1,a-1,1)}let c=r.getImageData(0,0,e,e);for(let h=0;h<c.data.length;h+=4){let d=(Un()-.5)*23;for(let u=0;u<3;u++)c.data[h+u]+=d}r.putImageData(c,0,0);let l=Mu(r),f=new Ot({map:l,bumpMap:l,bumpScale:.009,roughness:s});return f.customProgramCacheKey=()=>"cladding"+i,f.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   vec2 plane=abs(normal.y)>.5?p.xz:(abs(normal.x)>.5?p.zy:p.xy);
   vMapUv=plane/${i.toFixed(3)};
   vBumpMapUv=vMapUv;`)},f}function Su(e=null){let t=qa(512);t.fillStyle="#dfdfdf",t.fillRect(0,0,512,512);for(let s=0;s<47e3;s++)t.fillStyle=["#67676788","#ffffffcf","#36363666","#fcfcfcb0"][s%4],t.fillRect(Un()*512,Un()*512,1+Un()*2,1+Un()*2);for(let s=0;s<110;s++){let r=Un()*512,a=Un()*512,o=8+Un()*55,c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,s%2?"#ffffff35":"#00000019"),c.addColorStop(1,"#88888800"),t.fillStyle=c,t.fillRect(r-o,a-o,2*o,2*o)}let n=Mu(t),i=new Ot({map:n,bumpMap:n,bumpScale:.004,roughness:.84});return i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   vMapUv=(abs(normal.y)>.5?p.xz:(abs(normal.x)>.5?p.zy:p.xy))*.85;
   vBumpMapUv=vMapUv;`),e&&(s.uniforms.southOpening={value:e},s.vertexShader=`varying vec3 stoneWS;
`+s.vertexShader.replace("vBumpMapUv=vMapUv;","vBumpMapUv=vMapUv;stoneWS=p;"),s.fragmentShader=`varying vec3 stoneWS;uniform vec3 southOpening;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 q=stoneWS-southOpening;
    if(abs(q.x)<3. && abs(q.z)<7. && q.y>-.04 && q.y<3.){
     vec3 a=q*vec3(.73,.72,.66);
     vec3 b=(q+vec3(.5,0.,4.95))*vec3(.8,.63,.63);
     float spill=exp(-dot(a,a))+.56*exp(-dot(b,b));
     outgoingLight+=diffuseColor.rgb*vec3(1.14,1.09,1.03)*spill;
    }
    #include <opaque_fragment>`))},i}function m_(){let e=qa(256);for(let n=0;n<28;n++){let i=n*2.4,s=60+Un()*54,r=128+Math.cos(i)*s,a=128+Math.sin(i)*s;e.strokeStyle="#635834",e.lineWidth=1.8,e.beginPath(),e.moveTo(128,128),e.lineTo(r,a),e.stroke();for(let o=0;o<24;o++){let c=.14+Un()*.9,l=128+(r-128)*c+(Un()-.5)*27,f=128+(a-128)*c+(Un()-.5)*27,h=i+(o%2?1:-1)*(.2+Un()*.96);e.fillStyle=["#779558","#d8e995","#b4d588","#98b669","#f1f7b3"][Math.floor(Un()*5)],e.beginPath(),e.ellipse(l,f,6+Un()*7,2+Un()*3,h,0,Math.PI*2),e.fill()}}let t=new Qe(e.canvas);return t.colorSpace=Pe,t}function g_(){let e=qa(512),t=94,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;e.fillStyle="#aaa6a1",e.fillRect(0,0,512,512);let i=["#676564","#e3e2dc","#494644","#dad5ce","#fffefa","#97918b"];for(let a=0;a<58e3;a++){let o=512*n(),c=512*n(),l=.42+n()**2*1.65;e.fillStyle=i[a%i.length],e.beginPath(),e.moveTo(o-l,c-l*.6),e.lineTo(o+l*.42,c-l),e.lineTo(o+l,c+l*.52),e.lineTo(o-l*.4,c+l),e.fill()}let s=Mu(e),r=new Ot({map:s,bumpMap:s,bumpScale:.0012,roughness:.67});return r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   vMapUv=(abs(normal.y)>.5?p.xz:(abs(normal.x)>.5?p.zy:p.xy))*1.12;
   vBumpMapUv=vMapUv;`)},r}function Rp(){let e=new Kt,t=new Kt,n=new Kt,i=new je,s=new Kt,r=new Kt,a=new Kt,o=new Kt,c=new Kt,l=new Set([9604999,12434096,12104874,11774617,10262928,6906709]),f=new Set([4548212,6517888,4478051,5792354,4806996,6452611,3425866,5069664,6583162,5592145,4675925,9997689,4605001]),h=new Set([15194555,14209730,11774617,14207923,12104874,14800827,13880501,14342089,12433063,14801094,12236463,13091770,11905944,10920859,9673892,11184547,14013385,13546913,13158847]),d=new Set([13945785,12156521,12037024,11709346,9538693,9604741,9407105]);function u(z,k,F,U,H){return z===Js||z===Ki||z===wu?r:l.has(z)?a:z===5790561?c:z===11646651||z===6641547||z===7828323?o:f.has(z)&&F>.45?n:(z===9538693||z===6645354)&&(F<.1||F===.21&&U>2)?s:d.has(z)?t:h.has(z)&&F>.25&&Math.max(k,U)>.28?e:H}let m=new Ra({map:m_(),alphaTest:.43,side:qn}),x=new Ot({roughness:.18,metalness:.23}),g=new $i(128,{generateMipmaps:!0,minFilter:si}),_=new Di(.35,540,g);x.onBeforeCompile=z=>{z.uniforms.court={value:g.texture},z.vertexShader=`varying vec3 pointWS;
`+z.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
pointWS=(instanceMatrix*vec4(position,1.)).xyz;`),z.fragmentShader=`varying vec3 pointWS;uniform samplerCube court;
`+z.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 eye=normalize(cameraPosition-pointWS);
  vec3 n=transformDirectionByInverseViewMatrix(normal,viewMatrix);
  vec3 ray=reflect(-eye,n);
  vec3 env=textureLod(court,ray,1.1).rgb;
  float f=pow(1.-clamp(dot(eye,n),0.,1.),3.);
  outgoingLight=outgoingLight*.61+env*vec3(.61,.79,.92)*(.32+.55*f);
  #include <opaque_fragment>`)};let w=new V,A=new Map([[r,g_()],[a,Su(w)],[c,df(512,8,8,2.64,.48)],[o,new Ot({metalness:.28,roughness:.34})],[e,df(512,10,14,1.4,.57)],[t,df(512,8,8,3.2,.9)],[n,x],[i,m]]),p=new $i(64,{generateMipmaps:!0,minFilter:si}),y=new Di(.15,220,p),b=new $i(128,{generateMipmaps:!0,minFilter:si}),v=new Di(.08,220,b),M=new $i(96,{generateMipmaps:!0,minFilter:si}),P=new Di(.09,150,M),T=new $i(96,{generateMipmaps:!0,minFilter:si}),C=new Di(.06,45,T),R=df(512,8,8,3.2,.32),O=R.onBeforeCompile;R.customProgramCacheKey=()=>"westPolishedTile",R.onBeforeCompile=z=>{O(z),z.uniforms.stairMap={value:T.texture},z.uniforms.turnMap={value:M.texture},z.uniforms.turnCenter={value:P.position},z.uniforms.gallery={value:p.texture},z.uniforms.lobbyMap={value:b.texture},z.uniforms.lobbyCenter={value:v.position},z.vertexShader=`varying vec3 tileWS;
`+z.vertexShader.replace("vBumpMapUv=vMapUv;","vBumpMapUv=vMapUv;tileWS=p;"),z.fragmentShader=`varying vec3 tileWS;uniform samplerCube gallery,lobbyMap,turnMap,stairMap;uniform vec3 lobbyCenter,turnCenter;
`+z.fragmentShader.replace("#include <opaque_fragment>",`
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
    // Daylight entering across the landing and the open rail.
    vec2 landing=(local.xz-vec2(.2,-1.3))*vec2(.57,.4);
    vec2 courtSide=(local.xz-vec2(3.25,-1.25))*vec2(.56,.49);
    float sky=.48*exp(-dot(landing,landing))+.85*exp(-dot(courtSide,courtSide));
    outgoingLight+=diffuseColor.rgb*sky+reflected*(.16+.65*grazing+.32*sky);
   }else{
    vec3 offset=tileWS-turnCenter;
    float blend=0.;
    if(abs(offset.y+1.1)<.06 && axis.y>.8 && abs(offset.x)<8. && abs(offset.z)<2.){
     vec3 ray=reflect(-eye,axis);
     vec3 bounds=mix(vec3(-3.4,-1.11,-1.36),vec3(8.2,2.13,1.29),step(vec3(0.),ray));
     vec3 times=(bounds-offset)/(ray+vec3(1.e-6));
     float distanceToWall=max(.04,min(times.x,min(times.y,times.z)));
     blend=1.-smoothstep(5.,8.,abs(offset.x));
     vec3 nearby=textureLod(turnMap,normalize(offset+distanceToWall*ray),1.45).rgb;
     reflected=mix(reflected,nearby,blend);
    }
    outgoingLight*=mix(vec3(1.),vec3(.6,.64,.73),blend);
    outgoingLight+=reflected*(.045+.29*grazing+blend*(.14+.32*grazing));
   }
   vec3 stair=tileWS-turnCenter-vec3(-2.35,0.,5.);
   if(abs(stair.y+1.1)<.06 && axis.y>.8 && abs(stair.x)<.86 && stair.z> -3.58 && stair.z<4.52){
    vec3 ray=reflect(-eye,axis);
    vec3 bounds=mix(vec3(-.85,-1.11,-3.59),vec3(.61,2.12,4.55),step(vec3(0.),ray));
    vec3 times=(bounds-stair)/(ray+vec3(1.e-6));
    float t=max(.04,min(times.x,min(times.y,times.z)));
    vec3 screenLight=textureLod(stairMap,normalize(stair+t*ray),1.7).rgb;
    outgoingLight=outgoingLight*.48+screenLight*(.19+.84*grazing);
   }
   #include <opaque_fragment>`)},A.set(s,R);function D(z,k,F,U){w.set(U-57.52,3.7,41.25),F.visible=!1,_.position.set(1,5,4),z.shadowMap.autoUpdate=!1,z.shadowMap.needsUpdate=!0;let H=k.children.find(Y=>Y.geometry===s);H&&(H.visible=!1),_.update(z,k),F.visible=!0,H&&(y.position.set(-37,8.12,33.15),y.update(z,k),v.position.set(U-57.55,4.72,33.09),v.update(z,k),P.position.set(U-55.8,8.5,33.1),P.update(z,k),C.position.set(U-58.15,8.5,38.1),C.update(z,k),H.visible=!0)}function W(z){let k=qa(1024);k.fillStyle="white",k.fillRect(0,0,1024,1024),k.translate(512,512),k.scale(5,-5);for(let[Y,j,q,$]of z)for(let S=1;S<9;S++){let G=S*.135;k.fillStyle="rgba(0,0,0,"+(.095-S*.009)+")",k.fillRect(Y-q+.35-G,j-$+.35-G,2*(q-.35+G),2*($-.35+G))}let F=new Qe(k.canvas),U=A.get(t),H=U.onBeforeCompile;U.onBeforeCompile=Y=>{H(Y),Y.uniforms.contact={value:F},Y.vertexShader=`varying vec2 aoPos;
`+Y.vertexShader.replace("vBumpMapUv=vMapUv;","vBumpMapUv=vMapUv;aoPos=p.xz/204.8+.5;"),Y.fragmentShader=`uniform sampler2D contact; varying vec2 aoPos;
`+Y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=texture2D(contact,aoPos).r;`)}}return{kind:u,mats:A,sprig:i,pane:n,capture:D,bakeContacts:W}}var Ap,Un,Js,Ki,wu,bo=Te(()=>{Cn();Ap=117,Un=()=>(Ap=Ap*16807%2147483647)/2147483647;Js=16776697,Ki=12498347,wu=9205861});function Ip(e){return[Ee-.13,-49.28,e-.13,e+3.44,ri,31.02]}function Lp(e,t){return t>=31.06||e<-56.69||e>-53.3?null:t<ri+.42||t>Qi-.34||e>Fe-.33||t<Zn+.48&&Math.abs(t-ri-Math.round((t-ri)/Ya)*Ya)<.48&&e<Pp+.24||t>Zn-.47&&t<Zn+1.13&&e>Fe-.68||t>21.66&&t<22.99&&e<Ee+1.01?!1:t>26.98?e>-56.52||t>27.96:e>Ee+.5&&e<Fe-.54}function Dp(e,t,n){let a=(C,R,O,D,W,z,k)=>e(C,t+R,O,D,W,z,k),o=Qi-ri,c=(Qi+ri)/2;a((Fe+Ee)/2,-.091,(ri+26.99)/2,Fe-Ee,.182,26.99-ri,Js),a((Fe-55.8)/2,-.091,(26.99+Qi)/2,Fe+55.8,.182,Qi-26.99,Js),a(Ee-.04,1.7,19.1,.17,3.4,15.8,15131094),a((Ee+Fe)/2,3.33,c,Fe-Ee,.22,o,15131094),a(Fe,.42,c,.2,.84,o,15131094),a(Fe,.86,c,.25,.055,o,15920868);function l(C,R,O){let D=O-R,W=(R+O)/2;a(C,.065,W,.019,.13,D,9604999);for(let z=0;z<11;z++)a(C,.134+z*.066,W,.009,.008,D,7828586);for(let z=.09;z<D;z+=.19)a(C,.49,R+z,.011,.71,.008,7828586)}l(Fe-.104,ri,Qi);let f=Fe-.42;a(Fe-.24,.42,Zn+.55,.36,.84,.66,15131094),a(Fe-.26,.856,Zn+.56,.385,.055,.67,15920868),l(f-.005,Zn+.22,Zn+.88),a(Fe-.26,.065,Zn+.884,.32,.13,.016,9604999);for(let C=0;C<11;C++)a(Fe-.26,.134+C*.066,Zn+.884,.32,.008,.008,7828586);a(Fe-.24,.49,Zn+.884,.008,.71,.01,7828586);let h=Zn-2*Ya,d=.48,u=Zn-h,m=new Ot({color:13289661,roughness:.39,metalness:.24}),x=C=>.76+.61*(C-h)/u;for(let C of[0,-.19]){let R=new St(new ae(.023,.023,Math.hypot(u,.61),10),m);R.rotation.x=Math.atan2(u,.61),R.position.set(Fe+d,t+x(h+u/2)+C,h+u/2),n.add(R)}for(let C=0;C<=48;C++){let R=h+C*u/48,O=C%8===0,D=O?.047:.019,W=x(R)-(O?0:.19);a(Fe+d,(W+.48)/2,R,D,W-.48,D,11843506)}a(Fe+d,.48,h+u/2,.05,.05,u,11843506);for(let C=0;C<=6;C++)a(Fe+d/2,.48,h+C*u/6,d,.052,.052,11843506);for(let C=1;C<104;C++)a(Fe,.889,ri+C*o/104,.247,.004,.005,9013369);for(let C of[1.04,1.25])a(Fe,C,(Zn+Qi)/2,.045,.045,Qi-Zn,11843506);for(let C=0;C<=20;C++)a(Fe,1.057,Zn+C*(Qi-Zn)/20,C%5?.019:.043,.395,.025,11843506);for(let C=0;C<=5;C++){let R=ri+C*Ya;for(let O of C===5?[Fe]:C===2||C===3?[Ee]:[Ee,Fe]){let D=O===Ee&&C<=4?Pp-Ee-.2:0;a(O+D/2,1.65,R,.4+D,3.3,.44,15131094);let W=O===Ee?O+.2+D:O-.2;a(W,.068,R,.021,.136,.44,9604999);for(let U=-2;U<=2;U++)a(W,1.7,R+U*.085,.012,3.12,.007,7828586);for(let U=1;U<13;U++)a(W,U*.25,R,.012,.007,.44,7828586);let z=.4+D,k=O+D/2,F=Math.round(z/.081);for(let U of[-1,1]){for(let H=1;H<F;H++)a(O-.2+H*z/F,1.65,R+U*.222,.005,3.3,.008,7828586);for(let H=1;H<13;H++)a(k,H*.25,R+U*.223,z,.006,.008,7828586);a(k,.067,R+U*.224,z,.134,.018,9604999)}if(C===4&&O===Ee){a(k,1.76,R+.233,.335,.59,.018,3169865);for(let U=0;U<4;U++)a(k-.105+.07*U,1.76,R+.245,.009,.424,.007,11187588);a(W+.013,1.13,R,.026,.122,.162,13288104);for(let U of[-.035,.035])a(W+.029,1.13,R+U,.008,.061,.047,15985107)}}if(a((Ee+Fe)/2,3.12,R,Fe-Ee,.32,.43,15131094),C===3){let O=R+1.96;a(Ee+.06,1.72,O,.09,1.5,3.46,4478051);for(let D=-2;D<=2;D++)a(Ee+.117,1.72,O+D*.856,.055,1.55,.044,15131094);for(let D of[.96,2.48])a(Ee+.126,D,O,.13,.055,3.49,15131094);a(Ee+.055,.49,O,.019,.96,3.48,15789795),a(Ee+.066,.06,O,.023,.12,3.48,9604999);for(let D=0;D<16;D++)a(Ee+.066,.12+D*.052,O,.007,.005,3.48,7828586);for(let D=-8;D<=8;D++)a(Ee+.067,.54,O+D*.197,.009,.84,.005,7828586)}else if(C<3){a(Ee+.055,1.19,R+1.06,.06,2.38,1.05,5792612);for(let O of[.18,1.01,2.21])a(Ee+.1,O,R+1.06,.05,.035,1.08,11843506);a(Ee+.095,1.83,R+2.64,.08,1.34,1.78,7373186),a(Ee+.15,1.83,R+2.64,.06,1.35,.052,15131094)}}for(let C=0;C<4;C++){let R=ri+1.97+C*3.92;a(Ee+.16,2.92,R,.63,.43,3.92,15131094),a(Ee+.16,2.68,R,.65,.05,3.92,11776414)}a(Ee+.39,.59,22.34,.74,1.18,.77,9983914);for(let C=0;C<3;C++)a(Ee+.77,.59,22.085+C*.255,.024,1.15,.248,13658326),a(Ee+.785,.99,22.155+C*.255,.009,.068,.022,11843506);a(-55.28,1.32,ri+.1,2.22,2.64,.14,5793129);for(let C of[-56.32,-55.28,-54.24])a(C,1.36,ri+.2,.052,2.72,.06,11843506);let g=-55.48,_=-54.14,w=-56.36,A=(w+g)/2;a(A,1.788,30.93,g-w,3.576,.38,15131094);for(let C=1;C<11;C++)a(w+C*.08,1.788,31.123,.006,3.576,.007,7828586);for(let C=1;C<15;C++)a(A,C*.244,31.123,g-w,.006,.007,7828586);a(A,.064,31.128,g-w,.128,.019,8946811),a(-54.97,3.292,31.005,2.026,.56,.34,15131094),a(-54.97,3.015,31.004,2.028,.032,.355,12893610);let p=_-g,y=(g+_)/2;for(let C=0;C<=10;C++)a(g+C*p/10,.65,Qi,.016,1.16,.022,15000796);for(let C of[.08,1.22])a(y,C,Qi,p,.042,.038,15000796);let b=new Ot({color:11712440,metalness:.44,roughness:.28}),v=-55.806,M=-53.969,P=31.206;for(let C of[1.39,1.85]){let R=new St(new ae(.022,.022,M-v,16),b);R.rotation.z=Math.PI/2,R.position.set((v+M)/2,t+C,P),n.add(R);for(let[O,D]of[[v,31.12],[M,31.02]])a(O,C,(P+D)/2,.035,.038,P-D,11843506),a(O,C,D+.012,.081,.087,.024,11843506)}a(-57.66,1.61,26.87,2.11,3.22,.22,15131094);let T=-57.39;a(T,1.21,27.006,1.03,2.42,.048,4803400),a(T,1.714,27.043,.886,1.288,.034,6452611),a(T,.588,27.043,.886,.884,.034,4740180);for(let C of[T-.474,T+.474])a(C,1.223,27.067,.063,2.43,.076,11843506);for(let C of[.114,1.05,2.39])a(T,C,27.067,.954,.059,.073,11843506);a(T,1.598,27.076,.328,.451,.022,14867919);for(let C=0;C<5;C++)a(T,1.707-C*.045,27.089,.21,.007,.006,12499373);a(T-.406,1.027,27.105,.068,.262,.052,15131094),a(T-.406,1.027,27.145,.037,.183,.041,7828586),a(T,.044,27.128,1.032,.088,.184,9604999),a(-56.694,2.08,27.04,.33,.139,.04,15131094),a(-56.694,2.08,27.064,.24,.033,.01,7828586),a(T,.009,27.43,.64,.018,.39,3684410),a(-58.329,1.757,27.016,.5,.934,.051,5723724),a(-58.329,1.757,27.046,.436,.867,.017,14867915);for(let C=0;C<7;C++)a(-58.49+C*.052,1.76,27.058,.01,.57,.007,12235940);a(-59.01,1.811,27.009,.676,.729,.048,5655426);for(let C=0;C<6;C++)a(-59.01,2.039-C*.088,27.037,C===0?.32:.542,.011,.009,11709897);a(-58.804,1.063,27.052,.302,.26,.035,14537665);for(let C of[-58.88,-58.73])a(C,1.06,27.073,.044,.073,.012,8859949);a(-58.391,.76,27.35,.655,.06,.54,10319448);for(let C of[-58.67,-58.112])a(C,.38,27.34,.038,.76,.057,11843506),a(C,.04,27.34,.062,.07,.52,11843506);a(-58.391,.229,27.32,.578,.039,.356,11843506),a(-58.391,.706,27.618,.608,.061,.026,6440498),a(-58.92,.43,27.42,.35,.042,.39,9537139),a(-58.92,.718,27.26,.35,.18,.04,9537139);for(let C of[-59.07,-58.77]){a(C,.56,27.26,.025,.52,.026,11843506);for(let R of[-1,1]){let O=new St(new ae(.014,.014,Math.hypot(.42,.34),8),b);O.rotation.x=R*Math.atan2(.34,.42),O.position.set(C,t+.21,27.42),n.add(O)}}for(let[C,R]of[[-59.29,0],[-56.705,.19]]){let O=new St(new ae(.077,.082,.618,16),new Ot({color:10886696}));O.position.set(C,t+R+.337,27.184),n.add(O),a(C,R+.04,27.184,.165,.044,.167,4405555),a(C,R+.67,27.184,.068,.095,.064,3618360),R&&a(C,R+.058,27.09,.136,.082,.195,11843506),a(C,R+.72,27.184,.19,.058,.083,3618360),a(C,R+.39,27.267,.109,.23,.014,14736333)}}var ri,Fe,Ee,Qi,Ya,Zn,Pp,Np=Te(()=>{Cn();bo();ri=11.2,Fe=-53.94,Ee=-56.55,Qi=30.88,Ya=3.92,Zn=ri+4*Ya,Pp=Ee+.54});function xf(e,t,n){let i=Bp(n),s=i.edge;if(e===1&&t>yi&&Math.abs(n-Oi)<1.01||e===1&&t>=-59.75&&n>=34.9&&n<35.2+me)return mt;if(t>s){let a=Up(e);return i.court&&n<31+a*ce?(e===1?i.low:i.landing)+Tu(n-31,a)*ts:e*mt}if(i.court&&e===1&&n<i.center)return i.low-Tu(s-t,i.n)*i.rise;if(t<=i.turn){if(i.court)return i.mid;let a=n-i.center+Ar;return i.landing-(i.n+(a<=0?0:Math.min(To,1+Math.floor(a/ce))))*i.rise}let r=Tu(s-t,i.n)*i.rise;return(n-i.center)*i.side>0?i.landing-r:i.low+r}function Iu(e,t,n,i,s){if(e===1){if(i<=-58.07&&i>-59.62&&s>30.8&&s<32.26||Math.abs(i-Fi)<.54&&s>Cu-.23&&s<_f+.24)return 0;if(Math.abs(s-Oi)<.98&&i<=-58.4)return i>yi+.29?1:0;if(i<-58.43&&i>-60.1&&s>=34.24&&s<34.93||i<-58.63&&i>-60.14&&s>=34.93&&s<36.76||i>Fi&&i<Fi+.74&&Math.abs(s-ps)<.31)return 0;if(i>=-59.75&&i<-58.5&&s>=34.9&&s<35.2+me)return 1;if(i>=-57.55&&i<-52.08&&s>=33.5&&s<36.88)return s>36.04||i>-53.29&&s>34.02?0:1;let c=Lp(i,s);if(c!==null)return c?1:0}if(e===2&&Ru(i,s))return i>-56.25&&s>30.03||s<27.52&&i>-56.28||i>-57.73+Fn||s<27.35?0:2;if(e!==1&&e!==2||i>-56)return null;let r=Bp(s),a=r.edge,o=(s-r.center)*r.side;return i>a?(t<=a&&!(r.court&&e===1)&&(e=o>0?2:1),e===1&&!r.court&&i>-57.55&&s>un-.28?s<un+.26||s>un+1.01||i>jn-.41?0:1:i>=-56.25?e===2?s>32.56&&s<33.5?e:0:Math.abs(s-Oi)<.43?e:0:e===2&&i<Eu+.23&&s>=29.1&&s<=32.58||e===2&&i<-58.4&&s>32.22&&s<33.05||e===2&&s>=36.1&&(i>-57.81||s>38.86+me||i<-58.22&&Math.abs(s-37.69-me)<.47)||e===2&&i<-58.44&&s>34.22&&s<35.88?0:Math.abs(s-Oi)<.89?i>-58.59?e:0:(r.court?o:-o)>1.66||i<-58.72&&(Math.abs(o)>1.64||(e===1?r.court?Math.abs(o)<.28:o>-.28:o<.28))||i>-56.65&&Math.abs(s-Oi)>1.21||e===1&&r.court&&(s<27.95||s>=30.94&&s<32.39&&i>-56.6)||e===1&&s>34.35&&i>-57.55||e===1&&i<-58.65&&s>35.32&&s<37.76+me||e===2&&s>=34.15&&s<36.1&&i>(s>35.17?-57.82:-57.57)||i>-56.94&&s>34.66&&s<35.92?0:e):Math.abs(o)>1.66||i<-63.83?0:r.court?Math.hypot(i+63.78,s-30.66)<.32?0:e===1&&n<r.center?o<.28?0:1:t>a&&o<.28&&e===2||i>r.turn-.25&&Math.abs(o)<.28?0:o>0?2:1:t>a&&(e===2?o<.28:o>-.28)||i>r.turn-.25&&Math.abs(o)<Ar+.16?0:1}function zp(e,t){let o=(A,p,y,b,v,M=10262928)=>e(A,p-.105,y,b,.21,v,M),c=new Ot({color:6831661,roughness:.31}),l=[[.021,0],[.021,.06],[.029,.073],[.029,.106],[.023,.12],[.018,.19],[.022,.27],[.034,.33],[.034,.38],[.022,.44],[.018,.52],[.021,.61],[.03,.69],[.03,.73],[.021,.77],[.018,.86],[.025,.9],[.025,1]],f=new Aa(l.map(([A,p])=>new vt(A,p)),12),h=[];function d(A,p,y,b){x([A,p,y],[A,p+.175,y],.014),x([A,p,y],[A,p+.022,y],.025),h.push(new fe().makeScale(1,b-p-.17,1).setPosition(A,p+.154,y))}function u(A,p,y,b){let v=new St(new ii(.058,.041,10,24,Math.PI),c);v.rotation.order="YXZ",v.rotation.x=Math.PI/2,v.rotation.y=b?-Math.PI/2:Math.PI/2,v.position.set(A,p,y),t.add(v)}let m=new Ot({color:9738651,metalness:.31,roughness:.3});function x(A,p,y=.026){let b=new V(...A),v=new V(...p),M=v.clone().sub(b),P=new St(new ae(y,y,M.length(),12),m);P.position.copy(b).lerp(v,.5),P.quaternion.setFromUnitVectors(new V(0,1,0),M.normalize()),t.add(P)}function g(A,p,y,b,v,M,P){if(P===m){let C=M?0:b/2,R=M?b/2:0;x([A-C,p-v/2,y-R],[A+C,p+v/2,y+R]);return}let T=new St(new Kt(Math.hypot(b,v),.078,.082),P);T.rotation.order="YXZ",T.rotation.y=M?-Math.PI/2:0,T.rotation.z=Math.atan2(v,b),T.position.set(A,p,y),t.add(T)}function _(A,p,y,b){let v=(R,O,D,W)=>{b?e(A,O,p+R,.085,W,D,10262928):(e(A+R,O,p+.009,D,W,.067,14341821),e(A+R,O,p-.0335,D,W,.018,8420980))};if(b){let R=(O,D,W,z)=>{e(A,D,p+O,.084,z,W,9473147),e(A+.048,D,p+O,.012,z,W,12767151)};for(let O=0;O<=20;O++){let D=(O-10)*.2;R(D,5.26,.073,3.12),v(D,9.14,.073,3.16)}for(let O=0;O<=16;O++)R(0,mt+O*.195,y,.073),v(0,7.56+O*.1975,y,.073);e(A+.018,7.19,p,.15,.78,y,10262928),e(A+.034,7.604,p,.16,.048,y,8881790);for(let O of[-1,1])e(A+.018,7.21,p+O*1.915,.17,7.02,.17,10262928)}else{let R=Math.round(y/.28);for(let O=0;O<=R;O++)v(y*(O/R-.5),7.21,.093,7.02);for(let O=0;O<=25;O++)v(0,mt+O*.279,y,.09)}let M=new Kt(b?.02:y,6.86,b?y:.02,b?1:32,b?8:24,1),P=[],T=M.attributes.position;for(let R=0;R<T.count;R++){let O=(T.getY(R)+3.43)/6.86,W=(b?new jt(8815469):new jt(9544581)).lerp(new jt(16776688),Math.min(1,Math.max(0,(O-.28)*2.5)));if(!b){let z=T.getX(R),k=.5+.25*Math.cos(4*z+23*O)+.25*Math.sin(8*z-31*O),F=Math.max(0,1-Math.abs(O-.36)/.17);W.set(16776431).lerp(new jt(869e4),F*k),W.multiplyScalar(.79+.21*Math.cos(1.9*z+12*O)**2)}P.push(W.r,W.g,W.b)}M.setAttribute("color",new ee(P,3));let C=new St(M,new xn({vertexColors:!0,toneMapped:!1}));C.position.set(A-(b?.45:0),7.16,p+(b?0:.41)),t.add(C)}Dp(e,On,t);for(let A of[1,2]){let p=A*mt,y=31+Up(A)*ce;if(o(-57.4,p,(y+34.52)/2,3.2,34.52-y,A===1?6645354:9538693),A===1)o(-61.6,p,Oi,5.2,4.52,6645354);else{o(-61.6,p,35.03+me/2,5.2,1+me,5790561),e(-67.83,6.942,32.85,17.5,.104,3.38,10066323),e(-61.64,p+1.39,34.57,5.37,3.84,.17,16775654),e(-61.64,p+1.39,31.09,5.37,3.84,.14,14999768);for(let M of[-60.15,-60.69,-61.23])e(M,p+1.98,34.47,.25,1.25,.04,5328971),e(M,p+1.98,34.44,.015,1.25,.04,10593702);e(-62.41,p+1.92,31.34,3.42,1.79,.51,16775913),e(-62.41,p+1.04,31.36,3.48,.09,.58,10262928);for(let[M,P,T]of[[34.484,-64.2,-59.18],[31.168,-60.7,-59.16],[31.606,-64.12,-60.7]]){for(let C=P+.18;C<T;C+=.18)e(C,p+1.83,M,.006,2.84,.008,12434096);for(let C=.54;C<3.21;C+=.11)e((P+T)/2,p+C,M,T-P,.005,.008,12434096)}}if(A===1){let M=un-.4;e(-56,p+1.61,(36.75+M)/2,.15,3.22,M-36.75,10262928)}let b=A===1?p:Au[0].landing;if(A===2){e(-57.56,p+2.52,31.46,2.57,.94,.2,9737358),e(-57.56,p+2.91,31.578,2.51,.06,.06,14999768),e(-57.56,p+2.43,31.58,1.06,.34,.03,11973028),e(-57.56,p+2.036,31.565,2.57,.096,.045,3157550);for(let T=0;T<12;T++){let C=new St(new Kt(.105,.095,.011),new Ot({color:14922328}));C.position.set(-58.72+T*.21,p+2.036,31.594),C.rotation.z=-.28,t.add(C)}e(-56.04,b+1.69,31.31,.28,3.38,.76,14999768);for(let T=0;T<7;T++)e(-56.182,b+1.69,31+T*.107,.006,3.38,.008,12170150);e(-55.78,p+1.63,31.72,.092,3.26,.092,13553094);for(let T of[.28,1.54,1.91])e(-55.78,p+T,31.72,.135,.049,.135,10593702);e(-55.78,p+1.91,31.87,.074,.074,.32,13553094),e(-55.98,p+.575,32.07,.4,1.15,.15,10262928),e(-55.98,p+1.166,32.07,.41,.033,.16,14999768);let M=(T,...C)=>e(T+Fn,...C);o(-55.8+Fn/2,b,28.69,Fn,3.38,Ki),e(-55.8+Fn/2,b+1.69,26.97,Fn,3.38,.12,14999768),M(-56,b+.14,28.62,.18,.28,3.36,10262928);for(let T of[-1,1]){for(let C=0;C<2;C++){let R=.44-C*.22,O=28.62+T*(1.68-R/2);M(-56,b+.375+.19*C,O,.18,.19,R,14999768),M(-56,b+2.465-.21*C,O,.18,.21,R,14999768)}M(-56,b+1.42,28.62+T*1.73,.29,2.84,.1,14999768),M(-56,b+.927,28.62+T*.6,.048,.217,.036,10593702)}for(let T of[.63,.83,1.06])M(-56,b+T,28.62,.057,.043,3.37,7829877);for(let T of[28.16,29.08])M(-56,b+.73,T,.04,.22,.035,10593702);M(-56,b+2.97,28.62,.18,.8,3.36,14999768),M(-56.81,b+.089,30.303,1.84,.178,.085,10262928),M(-57.55,b+.056,30.243,.093,.112,.047,3487543),M(-56.32,b+.031,30.08,.26,.062,.071,7748661),x([-56.32+Fn,b+.06,30.08],[-56.24+Fn,b+1.74,30.21],.013);for(let T=0;T<13;T++)M(-56.78,b+.16+T*.245,30.514,1.91,.009,.008,11183774);for(let T=1;T<8;T++)M(-57.74+T*.24,b+1.68,30.514,.007,3.36,.008,11183774);M(-56.78,b+1.69,30.43,1.92,3.38,.16,14999768);for(let T of[-57.13,-56.45]){M(T,b+1.16,30.33,.67,2.32,.07,12963535),M(T,b+1.77,30.28,.56,.89,.035,9214871),M(T,b+.99,30.26,.025,.16,.03,5790561);for(let C of[1.64,1.99])M(T,b+C,30.25,.58,.027,.028,10593702);for(let C of[-.105,.105])M(T+C,b+1.77,30.25,.023,.89,.028,10593702)}e(-55.93,b+1.69,30.69,.15,3.38,.62,14999768),M(-56.86,b+.76,28.5,.69,.036,2.73,4999495),M(-56.86,b+.683,28.46,.055,.09,2.33,10593702);for(let T of[27.31,29.63])M(-56.86,b+.707,T,.59,.056,.065,10593702);for(let T of[-57.13,-56.45]){M(T,b+.065,30.285,.67,.125,.022,10593702);for(let C of[-1,1])M(T+C*.294,b+1.16,30.28,.031,2.32,.027,14737884);M(T,b+1.292,30.279,.61,.043,.028,14737884)}for(let T of[27.32,29.6]){M(-56.86,b+.41,T,.05,.64,.05,10593702),M(-56.86,b+.096,T,.76,.037,.045,10593702);for(let C of[-.31,.31])M(-56.86+C,b+.038,T,.038,.076,.045,5790561)}for(let[T,C]of[27.43,28.2,29.02,28.67].entries()){let R=T===3?-56.41:T===0?-57.38:-57.33,O=new St(new ae(.199,.18,.075,20),new Ot({color:3749944}));if(O.position.set(R+Fn,b+.44,C),t.add(O),M(R,b+.236,C,.069,.37,.069,2238249),M(R,b+.152,C,.095,.157,.095,2633009),T===2){M(R-.17,b+.64,C,.042,.42,.055,3421492),M(R-.17,b+.774,C,.076,.28,.37,3749944);for(let D of[-1,1])M(R-.15,b+.774,C+D*.187,.057,.217,.043,3749944)}for(let D=0;D<5;D++){let W=D*Math.PI*.4,z=.263*Math.cos(W),k=.263*Math.sin(W);x([R+Fn,b+.135,C],[R+Fn+z,b+.089,C+k],.021),M(R+z,b+.07,C+k,.029,.059,.029,5790561);let F=new St(new ae(.035,.035,.042,10),O.material);F.rotation.order="YXZ",F.rotation.z=Math.PI/2,F.rotation.y=-W,F.position.set(R+Fn+z,b+.035,C+k),t.add(F)}}let P=new St(new ae(.086,.094,.63,16),new Ot({color:11805473}));P.position.set(-57.67+Fn,b+.385,27.13),t.add(P),M(-57.67,b+.24,27.06,.14,.15,.094,4604996),M(-57.765,b+.49,27.13,.01,.208,.084,15460312),M(-57.67,b+.746,27.13,.071,.105,.075,3157030),M(-57.67,b+.813,27.13,.18,.032,.063,3747372),x([-57.73+Fn,b+.763,27.14],[-57.76+Fn,b+.72,27.206],.015),x([-57.76+Fn,b+.72,27.206],[-57.76+Fn,b+.14,27.206],.015),e(-57.62,b+1.16,27.025,1.16,2.32,.06,12239551)}else{e(-55.01,p-.055,31.579,2.22,.104,1.122,5126450);for(let k=0;k<20;k++)e(-55.01,p-.006,31.018+(k+.5)*.0561,2.22,.012,.0561-.003,8412748);e(-53.98,p-.022,33.08,3.64,.044,1.88,6645354),e(-55.01,p+.001,32.14,2.22,.002,.029,11117978);let P=-54.51,T=-53.01,C=31.648,R=(P+T)/2,O=T-P;e(R,p+.268,C,O,.536,.17,10262928),e(R,p+.55,C,O,.039,.2,13420214);for(let k of[.71,.87,1.03,1.19])e(R,p+k,C,O,.035,.04,6641547);for(let k of[P,R,T])e(k,p+.871,C,.043,.673,.043,6641547);e(P,p+.865,C+.025,.032,.64,.027,10593702);let D=31+mf*ce,W=-56.2;e(-58.81,p-.105,31.57,.38,.21,1.14,10262928);for(let k of[W,-58.53]){let F=D-.155,U=F-31,H=mt+1.24-On,Y=new Kt(.18,H,U),j=Y.attributes.position;for(let E=0;E<j.count;E++)j.getY(E)>0&&j.getZ(E)<0&&j.setY(E,H/2-.36);Y.computeVertexNormals();let q=new St(Y,new Ot({color:12894906,roughness:.87}));q.position.set(k,On+H/2,31+U/2),t.add(q),e(k,mt+.62,D-.035,.18,1.24,.24,12894906);let $=k===W?1:-1,S=k-$*.22,G=D-.315;x([S,On+.9,31],[S,mt+.91,G],.022),x([S,mt+.91,G],[S,mt+.91,D+.022],.022),x([S,mt+.91,D+.022],[S+$*.135,mt+.91,D+.022],.022);for(let E of[31.19,31.694]){let N=On+.9+(mt-On+.01)*(E-31)/(G-31);x([S,N,E],[S,N-.077,E],.014),x([S,N-.077,E],[S+$*.132,N-.077,E],.014),x([S+$*.116,N-.077,E],[S+$*.136,N-.077,E],.038)}}e(W,mt+.67,D+.089,.194,.9,.015,5790561),e(-56.055,mt+.2,D+.044,.252,.4,.223,10262928);for(let k of[.43,1.09])e(-56.148,mt+k,D+.097,.032,.034,.076,5851515);e(-56.055,mt+.405,D+.108,.261,.037,.116,13420214);for(let k of[-56.16,-55.96])e(k,mt+.76,D+.125,.026,.672,.034,5851515);for(let k of[.43,.65,.87,1.09])e(-56.06,mt+k,D+.125,.225,.028,.034,5851515);e(-57.53,mt+2.65,31.19,2.79,.68,.36,10262928),e(-58.74,mt+1.18,31.16,.41,3.54,.32,14999768);for(let k=0;k<5;k++)e(-58.919+k*.09,mt+1.75,31.323,.006,1.36,.009,9537655);for(let k=0;k<6;k++)e(-58.735,mt+1.13+k*.236,31.324,.4,.008,.01,9537655);let z=-56.007;x([z,mt,31.2],[z,mt+2.57,31.2],.051),x([z,mt+2.57,31.2],[z,mt+2.68,31.33],.052),x([z,mt+2.68,31.33],[z,mt+3.23,31.33],.051);for(let k of[.28,1.38,2.56])x([z,mt+k-.023,31.2],[z,mt+k+.023,31.2],.06),e(z,mt+k,31.15,.077,.04,.066,5855832);e(-58.496,mt+1.18,31.116,.093,3.54,.232,14999768);for(let k=1;k<14;k++)e(-58.447,On+k*.247,31.116,.008,.008,.232,9866104);e(-58.427,p+.546,31.91,.026,.252,.37,15394265);for(let k of[31.82,32])e(-58.411,p+.579,k,.009,.086,.051,11747927),e(-58.411,p+.476,k,.009,.022,.108,11747927);for(let k of[-55.815,-55.49]){e(k,mt+.078,31.3,.23,.156,.22,11759441),e(k,mt+.175,31.3,.26,.05,.25,12091489),e(k,mt+.2,31.3,.21,.028,.19,4154156);for(let F=0;F<7;F++){let U=F*2.4,H=(k<-55.7?.31:.076)*(1-.085*F),Y=new St(new ae(.009,.035,H,5),new Ot({color:F%2?6588985:4284963}));Y.rotation.order="YXZ",Y.rotation.y=U,Y.rotation.x=.53,Y.position.set(k+.052*Math.sin(U),mt+.204+H*.39,31.3+.052*Math.cos(U)),t.add(Y)}}}if(A===2&&x_(e,p,t),A===1){let T=function(F,U,H,Y,j){let q=new St(new ae(F,U,Y,20),j);q.position.set(M,p+H,ps),t.add(q)},z=function(F,U,H,Y,j){let q=new fe().makeRotationX(Math.atan2(j-H,Y-U));q.scale(new V(1,Math.hypot(Y-U,j-H),1)),q.setPosition(F,(U+Y)/2,(H+j)/2),D.setMatrixAt(W++,q)};e(-58.09,p+.002,36.435,1.62,.004,.115,10262928);for(let F of[36.374,36.496])e(-58.09,p+.002,F,1.62,.004,.007,5328717);e(Fi,p+1.65,pf,.61,3.3,bu,10262928);for(let F=1;F<=5;F++)e(Fi,p+F*.6,pf,.62,.011,bu+.01,7828587);e(Fi,p+.017,pf,.617,.034,bu+.007,7434087);for(let F of[-.164,.164])e(Fi+F,p+1.65,_f+.002,.006,3.3,.006,8749430);let M=Fi+.39,P=new Ot({color:11871522});T(.074,.078,.306,.408,P),T(.032,.074,.532,.044,P),T(.078,.078,.329,.214,new Ot({color:14868440})),T(.026,.033,.579,.05,m),e(M,p+.615,ps,.042,.026,.142,3749173),e(Fi+.312,p+.518,ps,.022,.188,.106,5327175),e(Fi+.35,p+.558,ps,.092,.019,.044,5327175),e(M,p+.563,ps+.086,.023,.086,.105,3551797),e(M,p+.361,ps+.116,.022,.374,.024,3551797),e(M,p+.202,ps+.105,.032,.039,.065,9798718),e(Fi+.312,p+.884,ps,.012,.25,.09,11740196);for(let F=0;F<3;F++)e(Fi+.32,p+.823+F*.061,ps,.005,.034,.028,14928830);let C=1.89;e(yi-.25,p+C/2,Oi,.14,C,2.52,4338988);for(let F of[-1.235,-.414,.414,1.235])e(yi-.096,p+.95,Oi+F,.174,1.86,.047,6373680);for(let F=0;F<9;F++)for(let U of[-1,0,1]){let H=Oi+U*.832,Y=p+.155+F*.202;e(yi+.012,Y,H,.046,.177,.817,[9463625,10055249,8871234][(F+U+1)%3]),e(yi+.036,Y+.082,H,.006,.009,.816,11700843)}e(yi-.14,p+.034,Oi,.36,.068,2.52,4801336),e(yi-.14,p+C,Oi,.36,.045,2.54,7622975),e(yi-.11,p+1.57,34.76,.25,3.14,.46,10262928),e(yi+.026,p+.765,34.72,.027,.16,.215,12236446),e(yi+.043,p+.77,34.72,.008,.045,.178,7043655);for(let F=0;F<32;F++){let U=(F+.5)*.058,H=U<1?.68:.68*Math.sqrt(1-(U-1)**2/.86**2);e(yi-.61,p+1.89+H/2,32.02+U,.106,H,.058,11184537)}let R=yi-.35,O=new xn({color:12314063}),D=new ls(new ae(.016,.016,1,8),m,88),W=0;for(let F=0;F<10;F++){let U=F*Math.PI/20,H=(F+1)*Math.PI/20,Y=$=>p+2.43+.63*Math.sin($),j=$=>31.2+.67*(1-Math.cos($)),q=new St(new Kt(3.22,.021,Math.hypot(Y(H)-Y(U),j(H)-j(U))+.002),O);q.rotation.x=-Math.atan2(Y(H)-Y(U),j(H)-j(U)),q.position.set(R-1.61,(Y(U)+Y(H))/2,(j(U)+j(H))/2),t.add(q);for(let $=0;$<8;$++){let S=R-.45*$;z(S,Y(U)-.025,j(U),Y(H)-.025,j(H)),F===9&&z(S,Y(H)-.025,j(H),Y(H)-.025,34.68)}}t.add(D);let k=new St(new Kt(3.22,.02,2.81),O);k.position.set(R-1.61,p+3.06,33.275),t.add(k),e(-59.52,p+.545,31.94,2.04,1.09,.14,10262928),e(-59.52,p+1.104,31.94,2.06,.047,.17,14999768),e(-59.35,p+1.11,36.518,.153,.092,.027,11510666);for(let F of[-.033,.033])e(-59.35+F,p+1.11,36.535,.043,.048,.014,14997177);e(-59.5,p+1.62,36.43,1.2,3.24,.15,10262928),e(-58.98,p+1.62,35.49,.16,3.24,1.82,10262928);for(let F=1;F<=5;F++)e(-59.5,p+F*.58,36.51,1.2,.014,.01,7368038),e(-58.895,p+F*.58,35.5,.01,.014,1.78,7368038);e(-59.16,p+1.35,36.53,.14,.08,.04,13418145),e(-58.87,p+1.98,35.36,.055,.81,.63,14999768),e(-58.838,p+1.98,35.36,.014,.74,.008,7761511);for(let F of[35.3,35.42])e(-58.82,p+1.9,F,.025,.107,.024,6181966);e(-58.85,p+1.64,34.46,.27,3.28,.38,10262928),e(-58.674,p+1.03,34.43,.108,1.66,.34,15130580),e(-58.615,p+1.48,34.43,.016,.012,.34,7629920),e(-58.615,p+1.04,34.43,.016,.132,.21,11946297),e(-58.61,p+.81,34.57,.025,.158,.025,4341561),e(-58.8,p+.24,34.68,.087,.45,.082,11610402),e(-58.8,p+.48,34.68,.075,.035,.12,3617068);for(let F of[34.35,34.51])e(-58.614,p+1.68,F,.026,.084,.078,11348005);e(-58.67,p+1.32,34.668,.14,.09,.017,14141347)}else{e(-59.12,p+.488,33.61,.24,.976,1.9,10262928),e(-58.99,p+.037,33.61,.026,.074,1.9,8486519),e(-59.12,p+.992,33.61,.252,.032,1.9,10262928),e(-58.86,p+.488,32.71,.46,.976,.15,10262928),e(-58.86,p+.992,32.71,.46,.032,.16,10262928),e(-58.82,p+.434,32.138,.24,.868,.993,10262928),e(-58.82,p+.885,32.138,.246,.034,.993,10262928),e(-58.692,p+.035,32.138,.016,.07,.993,8486519),e(-58.665,p+.488,32.603,.07,.976,.064,10262928),e(-58.692,p+.48,32.46,.014,.245,.31,15262941);for(let M of[-1,1]){let P=32.46+M*.071;e(-58.675,p+.516,P,.01,.079,.041,M<0?6511236:11421014),e(-58.675,p+.573,P,.01,.025,.035,11421014),e(-58.675,p+.416,P,.01,.016,.073,11421014);for(let T of[-1,1])for(let C=1;C<=3;C++)e(-58.675,p+.416+T*C*.007,P+M*(.036-C*.009),.01,.014,.012,11421014)}}A===2?e(-59.05,p+1.59,34.97,.22,3.18,.93,10262928):e(-59.75,p+1.59,34.57,1.72,3.18,.16,10262928);let v=A===1?mt-On:0;if(e(-59.05,p+1.59-v/2,31.44,.22,3.18+v,.87,14999768),A===1){for(let M=0;M<=8;M++)e(-58.934,p+1.21,31.04+M*.104,.012,3.7,.008,8946038);for(let M=0;M<14;M++)e(-58.934,On+.26*M,31.44,.012,.009,.864,8946038)}if(A===1)e(-59.08,p+1.63,34.419,.095,3.26,.095,11284263);else{let M=new St(new ae(.051,.051,3.26,16),new Ot({color:11805744}));M.position.set(-58.87,p+1.63,34.48),t.add(M),x([-58.87,p+.14,34.48],[-58.87,p+.14,34.272],.017),x([-58.87,p+.14,34.272],[-58.87,p+.01,34.272],.017);for(let P of[.22,1.19,2.31])e(-58.952,p+P,34.48,.112,.046,.085,10593702)}if(A===2&&e(-56.01,p+1.6,31.8,.34,3.2,.46,10262928),A===2)for(let M of[-.46,.46]){e(-56.04,p+1.19,36.58+M,.11,2.38,.92,14999768);for(let P=0;P<10;P++)e(-56.113,p+1.19,36.58+M+(P-4.5)*.079,.04,2.18,.079,P%2?12110275:13884627);e(-56.14,p+.93,36.58+M,.045,.06,.91,14999768),e(-56.17,p+1.03,36.58+M*.19,.06,.04,.12,10593702)}if(A===1){e(-54.065,p-.105,35.295,3.47,.21,2.55,6645354),e(-54.72,p+3.31,35.47,4.94,.18,2.84,10262928);let M=-55.28;e(-52.33,p+1.62,35.3,.16,3.24,2.54,10262928);for(let[P,T]of[[-57.12,M-.94],[M+.94,-52.25]]){let C=(P+T)/2;e(C,p+1.62,36.57,T-P,3.24,.18,10262928);for(let R=1;R<=5;R++)e(C,p+R*.61,36.476,T-P,.012,.01,7631208)}for(let P=1;P<=5;P++)e(-52.414,p+P*.61,35.3,.01,.012,2.54,7631208);e(M,p+2.81,36.57,1.88,.86,.18,10262928),e(M,p+1.19,36.63,1.88,2.38,.046,7104608);for(let P of[-1,1]){let T=M+P*.465;for(let C of[-1,1])e(T+C*.433,p+1.19,36.54,.062,2.36,.092,14999768);for(let C of[.076,.974,2.312])e(T,p+C,36.54,.84,.11,.084,14999768);for(let C=0;C<24;C++){let R=Math.sin(C*1.81)+.28*Math.cos(C*.69);e(T+(C-11.5)*.0335,p+1.19,36.562+.018*R,.034,2.18,.028,R>.5?11188660:R<-.45?15133665:12833226)}}e(M-.117,p+.974,36.462,.113,.057,.09,9140050),e(M+.108,p+1.298,36.454,.023,.24,.045,10593702),e(M,p+.012,36.441,1.91,.024,.27,10262928),e(-54.04,p+2.26,36.443,.46,.163,.065,4537911),e(-54.04,p+2.26,36.406,.42,.13,.014,14999768),e(-53.02,p+2.24,36.436,.99,.54,.075,14999768);for(let P of[-53.25,-52.79])e(P,p+2.24,36.385,.407,.44,.03,9018518);e(-53.99,p+1.33,36.44,.14,.09,.05,14999768),e(-52.469,p+1.49,35.32,.095,1.12,.89,14999768),e(-52.48,p+1.49,35.32,.11,1.04,.84,9808548),e(-52.72,p+.79,35.32,.62,.15,.8,12693653),e(-52.75,p+.868,35.32,.39,.013,.54,7827296),e(-52.59,p+.95,35.32,.05,.19,.05,10593702),e(-52.65,p+1.04,35.32,.17,.04,.05,10593702),e(-52.56,p+.43,35.32,.07,.66,.07,10593702);for(let P of[35,35.64])e(-52.72,p+.889,P,.62,.059,.15,12693653);e(-52.994,p+.889,35.32,.072,.059,.52,12693653),e(-52.71,p+.96,36.08,.53,.54,.53,10593702),e(-52.984,p+.96,36.08,.03,.37,.45,4802372);for(let P of[-52.94,-52.49])for(let T of[35.86,36.3])e(P,p+.35,T,.045,.7,.045,10593702);e(-52.67,p+.98,34.58,.49,1.96,.53,5789786);for(let P of[1.18,1.61])e(-52.922,p+P,34.58,.01,.28,.21,13486524);for(let P=0;P<5;P++)e(-52.922,p+.22,34.48+P*.05,.012,.145,.018,3223598)}}for(let A of Au){let{center:p,edge:y,side:b,n:v,low:M,mid:P,landing:T,rise:C,turn:R,court:O}=A,D=O?14999768:10262928,W=p+(O?2:-2),z=-55.8-y;if(O)o(y+z/2,M,p,z,4,Js);else{let F=p-2,U=p+2,H=.54;o(y+z/2,M,(F+un-H)/2,z,un-H-F,10262928),o((y-57.12)/2,M,un-H/2,-57.12-y,H,10262928),o(-56.46,M,un-H/2,1.32,H,6842740),o((y+Za)/2,M,(un+U)/2,Za-y,U-un,10262928);let Y=(-55.8-Za)/6,j=(U+.08-un)/5;e((Za-55.8)/2,M-.112,(un+U+.08)/2,6*Y,.196,5*j,7829890);for(let q=0;q<6;q++)for(let $=0;$<5;$++){let S=[6842740,7434877,7961478,8422028,8882582][$];e(Za+(q+.5)*Y,M-.009,un+($+.5)*j,Y-.005,.018,j-.005,S)}e(-57.4,M+.038,U+.022,3.2,.076,.12,10262928),e(-55.85,M+1.72,U+.03,.12,3.44,.15,10262928)}if(O){o(y+(z+.027)/2,T,p,z-.027,4,Ki),e(-57.4,T+ts/2,31.01,3.2,ts,.02,11120563);for(let F=0;F<8;F++)e(-58.75+F*.34,T+.087,30.9994,.014,.014,.0016,4540491);for(let F of[-1,1]){let U=F===1?-56.27:Eu;if(F>0)e(U+.16,T+.81,31.59,.16,1.62,1.28,14999768),e(-56.073,T+1.32,30.69,.21,2.64,.62,14999768),e(U+.16,T+1.635,31.59,.18,.04,1.28,14999768);else{let q=31.641499999999997,$=q-31;e(-58.82,(T+_e)/2,31.77,.24,_e-T,1.54,10262928),e(-58.82,_e+.434,31+$/2,.24,.868,$,10262928),e(-58.82,_e+.885,31+$/2,.246,.034,$,10262928)}let H=31+gf*ce,Y=_e+.9,j=F<0?.18:.16;if(x([U,Y,H],[U,Y,H+j]),x([U,Y,H+j],[U+F*.128,Y,H+j],.021),F<0?(x([U-.106,Y,H+j],[U-.084,Y,H+j],.044),x([U,Y,H+.055],[U,Y-.105,H+.055],.014),x([U,Y-.105,H+.055],[U-.12,Y-.105,H+.055],.014),x([U-.11,Y-.105,H+.055],[U-.087,Y-.105,H+.055],.038)):(e(U+F*.13,Y,H+j,.083,.087,.096,10593702),e(U+F*.16,T+.81,H+j-.032,.16,1.62,.132,10262928)),F>0&&(x([U,T+.9,31],[U+.18,T+.9,31],.021),x([U+.077,T+.9,31],[U+.104,T+.9,31],.046)),F<0){x([U,T+.9,31],[U,T+.9,29.12]);for(let q of[29.24,30.72])x([U,T+.9,q],[U,T+.79,q],.015),x([U,T+.79,q],[U-.15,T+.79,q],.015);e(-58.9,T+1.36,30.05,.44,2.72,1.92,14999768),e(-58.668,T+1.19,30.67,.045,.118,.214,10060907);for(let q of[30.62,30.72])e(-58.641,T+1.19,q,.012,.052,.052,4536624)}for(let q of[.13,.85,1.06]){let $=T+.9+q*ts/ce;x([U,$,31+q],[U,$-.106,31+q],.015),x([U,$-.106,31+q],[U+F*.119,$-.106,31+q],.015),x([U+F*.064,$-.106,31+q],[U+F*.112,$-.106,31+q],.04)}}for(let F of[M,T]){let U=F===M?mf:gf,H=F===M?-57.365:-57.4,Y=F===M?2.15:3.2;for(let j=0;j<U;j++){let q=F+(j+1)*ts,$=31+ce*(j+.5),S=F===T&&j===0?.02:0;o(H,q,$+S/2,Y,ce-S,F===M?10262928:Ki),F===M&&e(H,M-.21+j*ts/2,$,Y,.42+j*ts,ce,10262928),e(H,q+.002,$-.11,Y-.04,.005,F===M?.014:.032,F===M?8419948:8814193)}if(F===T)for(let j of[Eu,-56.27])g(j,F+ts*U/2+.9,31+U*ce/2,U*ce,U*ts,!0,m)}}else o(-57.4,_e,35.02+me/2,3.2,1+me,6645354),o(-57.4,mt,(36.43+p-2)/2,3.2,p-2-36.43,10262928),e(-57.4,mt-.125,35.475,3.2,.17,1.91,10262928),e(-57.4,mt-.02,35.475,3.2,.04,1.91,6645354),o(-57.4,_e,p,3.2,4,6645354);let k=O?0:To*C/2;if(O)o((R-64.2)/2,P,p,R+64.2,4,Ki);else{let F=(R-64.2)/2,U=R+64.2;for(let H of[-1,1]){let Y=p-H*(1+Ar/2);o(F,P+H*k,Y,U,2-Ar,10262928),e(F,P+H*k-.011,p-H*(Ar+.011),U,.022,.022,11907237)}for(let H=1;H<To;H++){let Y=P+k-H*C,j=p-Ar+(H-.5)*ce;o(F,Y,j,U,ce,10262928);for(let q of[.098,.112])e(F,Y+.0015,j+q,U,.003,.006,7433832)}e(R+.045,P+.22,p,.09,2*k+.64,2*Ar,10262928)}if(O)e(-61.6,7.21,W,5.2,7.02,.16,D);else{let F=W-.96;e(-58.99,_e+1.61,(35.42+F)/2,.14,3.22,F-35.42,10262928);for(let U=0;U<=3;U++)e(-58.99,_e+1.61,F+.28*U,.14,3.22,.092,10262928);for(let U=0;U<=11;U++)e(-58.99,_e+.04+.28*U,F+.42,.14,.092,.84,10262928);e(-58.99,_e+1.61,W-.06,.18,3.22,.16,10262928),o(-59.55,mt,35.52+me/2,1.1,me,10262928),e(-62.15,5.25,W,4.1,3.1,.16,D),e(-59.55,6.53,W,1.1,.54,.16,D),e(-60.1,mt+1.55,35+me/2,.14,3.1,1.04+me,D),e(-59.52,mt+.185,35.5+me,1.14,.37,.15,10262928);for(let U of[.45,.68,.91])e(-59.52,mt+U,35.5+me,1.14,.048,.052,5327172);e(-59.96,mt+.65,35.5+me,.05,.59,.05,5327172);for(let[U,H,Y]of[[.148,W-.006,6710109],[.012,W+.074,13816266]]){for(let j=0;j<=18;j++)e(-64.12+j*.28,8.76,H,.092,3.92,U,Y);for(let j=0;j<=14;j++)e(-61.6,6.8+j*.28,H,5.2,.092,U,Y)}e(-59.09,8.76,W,.2,3.92,.23,10262928)}if(O){let F=M-v*C;e(-61.6,(M+mt)/2,W,5.2,mt-M,.16,D),e(-64.1,(M+mt)/2,p+1,.2,mt-M,2,D);for(let E=0;E<v;E++){let N=y-(E+.5)*ce;e(N,M+E*C/2,p+.05,ce,(E+1)*C,.1,10262928)}let U=new St(new Kt(Math.hypot(v*ce,v*C),.16,1.99),new Ot({color:14999768}));U.rotation.z=Math.atan2(C,ce),U.position.set((R+y)/2,(P+T)/2-.32,p-1),t.add(U);let H=new St(new Kt(Math.hypot(v*ce,v*C),.425,.036),U.material);H.rotation.z=U.rotation.z,H.position.set((R+y)/2,(P+T)/2-.153,p-.012),t.add(H),o((R-64.2)/2,F,p-1,R+64.2,2);for(let[E,N]of[[-1.94,.12],[-.36,.72]])e(-64.1,(F+mt)/2,p+E,.2,mt-F,N,D);o(-64.47,F,p-1.3,.94,1.16,10262928);for(let E of[-1.88,-.72])e(-64.5,(F+mt)/2,p+E,.92,mt-F,.091,14999768),e(-64.5,F+1.52,p+E+(E<-1?.05:-.05),.91,.116,.016,11501665);e(-64.93,(F+mt)/2,p-1.3,.1,mt-F,1.16,14011835),e(-64.87,F+1.52,p-1.3,.02,.116,1.12,11501665),e(-64.45,mt-.05,p-1.3,.91,.1,1.16,14999768),e(-63.957,(P+mt)/2,p-1,.12,P-mt,1.97,13158339),e(-63.957,mt+.016,p-1.3,.122,.032,1.16,9604999);let Y=new St(new Kt(.115,.045,.88),new xn({color:16774849}));Y.position.set(-64.27,mt-.131,p-1.3),t.add(Y),e(-64.36,F+.035,p-1.3,1,.07,1.07,6710109);for(let E=1;E<12;E++){let N=F+E*.203;if(!(Math.abs(N-F-1.52)<.065)){e(-64.816,N,p-1.3,.01,.007,1.06,11840672);for(let K of[-1.83,-.77])e(-64.45,N,p+K,.86,.007,.01,11840672)}}for(let E=-2;E<=2;E++)e(-64.816,F+1.21,p-1.3+E*.204,.01,2.31,.007,11840672);for(let E of[-1,1]){let N=new St(new Kt(Math.hypot(v*ce,v*C),.39,.053),new Ot({color:8946811}));N.position.set((R+y)/2,M+E*v*C/2+.068,p+E*1.958),N.rotation.z=-E*Math.atan2(C,ce),t.add(N)}e(-63.36,F+.078,27.035,1.28,.156,.094,8946811),e(-59.2,M+.079,30.927,.76,.158,.06,8946811);for(let E of[27.013,30.917])e(y-.12,M+1.36,E,.102,.125,.027,9734520),e(y-.12,M+1.36,E+(E<29?.017:-.017),.04,.067,.016,16184036);e(-63.94,F+1.78,p-.46,.06,.33,.26,9776170),e(-63.902,F+1.78,p-.46,.02,.2,.072,14999768),e(-63.945,F+.9,p-.45,.07,.15,.09,10593702),e(-57.83-Er/2,M+.08,27.005,2.32+Er,.16,.046,7828590),x([y,M+.88,27.14],[-58.55,M+.88,27.14]),e(y+Er/2,M+1.62,31.015,Er,3.24,.16,14999768),e(y+Er/2,T+1.43,31.015,Er,2.86,.16,14999768);for(let E of[M,T])x([y,E+.88,30.86],[-58.84,E+.88,30.86]);for(let E of[27.14,30.86])x([y+.15,M+.88,E],[y+.15,M+.78,E]),x([y+.15,M+.78,E],[y+.15,M+.78,E<29?27:31]);for(let E of[.22,.86,1.58,2.36,2.98]){let N=M+.88-E*C/ce;x([y-E,N,27.14],[y-E,N-.095,27.14],.014),x([y-E,N-.095,27.14],[y-E,N-.095,26.99],.014),x([y-E,N-.095,27.014],[y-E,N-.095,26.99],.045)}for(let E of[-58.61,-58.99])x([E,M+.88,27.14],[E,M+.79,27.14],.014),x([E,M+.79,27.14],[E,M+.79,26.99],.014),x([E,M+.79,27.014],[E,M+.79,26.99],.045);e(-61.6,(F+M)/2,26.85,5.2,M-F,.28,D),e(-61.6,(F+M)/2,p-.055,5.2,M-F,.11,10262928);for(let E=0;E<v;E++){let N=y-(E+.5)*ce,K=xf(1,N,p-1);o(N,K,p-1,ce,2),e(N+.11,K+.003,p-1,.034,.006,1.96,5790561),d(N,K,p-.058,M+.88-(E+.5)*C)}for(let E of[.058,1.86])g((y+R)/2,(M+F)/2+.88,p-E,v*ce,v*C,!1,E<1?c:m),e((R-63.91)/2,F+.88,p-E,R+63.91,.061,.06,10593702);let j=.105;for(let E of[-1,1])e(y+j/2,M+.88,p+E*.058,j,.078,.082,6831661);u(y+j,M+.88,p,!1),u(R,P+.88,p,!0),e(-63.91,F+.88,p-.35,.06,.06,.61,10593702);for(let[E,N]of[[27.39,.78],[29.97,2.06]])e(-64.1,7.21,E,.2,7.02,N,D),x([-63.91,P+.88,Math.max(27.14,E-N/2+.027)],[-63.91,P+.88,Math.min(30.86,E+N/2-.027)]),e(-63.985,P+.087,E,.04,.174,N,10262928);e(-64.1,(P+mt)/2,28.36,.2,P-mt,1.16,D),e(-64.1,8.96,28.36,.2,3.52,1.16,D),e(-64.69,P+.036,28.36,1.38,.072,1.16,10262928),e(-64.08,P+.051,28.36,.16,.102,1.16,14999768),e(-65.32,P+1.18,28.36,.1,2.36,1.16,13943468);for(let E of[27.81,28.91]){e(-64.67,P+1.18,E,1.32,2.36,.06,15060919);for(let N=1;N<11;N++)e(-64.67,P+N*.21,E+(E<28?.034:-.034),1.3,.005,.01,12760229)}for(let E of[27.753,28.967])x([-63.91,P+.88,E],[-64,P+.88,E]),x([-64,P+.88,E],[-63.975,P+.88,E],.045);for(let E of[-1,1]){let N=p+E*1.86;e((R-64)/2,P+.087,p+E*1.962,R+64,.174,.056,8946811);for(let K of[-63.68,R-.19])x([K,P+.88,N],[K,P+.78,N],.014),x([K,P+.78,N],[K,P+.78,N+E*.125],.014),x([K,P+.78,N+E*.125],[K,P+.78,N+E*.042],.042)}let q=new Kt(y-R,.34,.058),$=q.attributes.position;for(let E=0;E<$.count;E++)$.setY(E,$.getY(E)+$.getX(E)*C/ce);q.computeVertexNormals();let S=new St(q,new Ot({color:7828590}));S.position.set((R+y)/2,(P+T)/2+.004,27.035),t.add(S),e(y+.8,T+.087,27.035,1.6,.174,.058,7828590),e(y+.0135,T-.105,28,.027,.21,2,Js),e(y+.0135,T-.105,30,.027,.21,2,Ki),e(-63.998,P+.056,28.36,.04,.112,1.15,7828590),e(-64.061,P+.109,28.36,.154,.014,1.15,15262162);for(let E of[27.17,27.64,29.1,29.89,30.69])x([-63.91,P+.88,E],[-63.91,P+.79,E],.014),x([-63.91,P+.79,E],[-64,P+.79,E],.014),x([-64,P+.79,E],[-63.977,P+.79,E],.048);for(let E of[27.81,28.91])for(let N=1;N<5;N++)e(-64.05-N*.26,P+1.18,E+(E<28?.034:-.034),.005,2.36,.01,12760229);e(-65.246,P+1.18,28.36,.048,2.36,1.08,14402476);for(let E=1;E<11;E++)e(-65.216,P+E*.21,28.36,.016,.008,1.08,10262928);for(let E=-1;E<=1;E++)e(-65.216,P+1.18,28.36+E*.27,.016,2.36,.008,10262928);e(-63.987,P+1.395,29.14,.023,.24,.14,15460828),e(-63.976,P+1.218,29.14,.03,.083,.114,13091770);for(let[E,N]of["abgcd","abged"].entries()){let K=P+1.45-E*.11;for(let[lt,ct,ft]of[["a",0,1],["b",1,.5],["g",0,0],["c",1,-.5],["d",0,-1],["e",-1,-.5]])N.includes(lt)&&e(-63.97,K+ft*.046,29.175-ct*.026,.012,ct?.05:.01,ct?.01:.06,3487558);for(let lt of[0,1])e(-63.97,K+lt*.046,29.094,.012,.01,.049,3487558);e(-63.97,K,29.117,.012,.1,.01,3487558)}e(-61.45,6.84,26.85,5.5,7.7,.28,D),e(-57.25,8.49,26.85,2.9,4.43,.28,D);let G=new St(new ae(.087,.096,.676,16),new Ot({color:11805473}));G.position.set(-63.78,P+.341,30.66),t.add(G),e(-63.78,P+.719,30.66,.076,.096,.075,4340022),e(-63.78,P+.78,30.66,.061,.044,.213,3552054),e(-63.887,P+.803,30.91,.206,.111,.018,9716541),e(-63.887,P+.803,30.895,.159,.052,.014,14800062),x([-63.706,P+.696,30.66],[-63.706,P+.69,30.76],.017),x([-63.706,P+.69,30.76],[-63.706,P+.11,30.76],.017),e(-63.68,P+.369,30.66,.019,.22,.103,15196364)}else{let F=un-.08,U=36.48,H=(U+F)/2;e(-57.2,mt+1.735,H,.16,3.47,F-U,10262928);for(let E=1;E<7;E++)e(-57.284,mt+E*.47,H,.01,.009,F-U,7960174);for(let E of[37.48,un-.96]){e(-57.31,mt+.72,E,.065,.21,.49,5592910);let N=new St(new Kt(.016,.15,.44),new xn({color:15597554}));N.position.set(-57.35,mt+.72,E),t.add(N),e(-57.363,mt+.72,E,.013,.024,.21,3642995);for(let K of[-1,1])for(let lt=0;lt<4;lt++)e(-57.363,mt+.72+K*lt*.012,E-.11+lt*.014,.013,.018,.021,3642995)}e(-56.46,mt+1.735,F-.54,1.32,3.47,.16,10262928);for(let E=1;E<8;E++)e(-57.201,mt+E*.47,un+.004,.158,.009,.008,7960174);e(-56.08,mt+1.735,p+1.83,.32,3.47,.37,10262928),e(-56.08,mt+.043,p+1.83,.344,.086,.392,9012601),e(-55.812,mt+1.735,un+.335,.02,3.47,1.47,3748655);for(let E=0;E<8;E++)e(-55.89,mt+1.735,un-.4+E*.21,.094,3.47,.074,8486260);for(let E=0;E<17;E++)e(-55.89,mt+.04+E*.21,un+.335,.094,.074,1.47,8486260);e(-58.09,mt+.001,un-.96,1.62,.002,.008,7761764),e(-58.94,mt+1.45,p+1.88,.18,2.9,.32,10262928),e(-59.04,mt+1.13,p+1.88,.025,.105,.151,12564646);for(let E of[-.033,.033])e(-59.06,mt+1.13,p+1.88+E,.016,.065,.038,7104868);let Y=15085880,j=un-.078;e(jn,mt+.024,j,.31,.036,.36,Y),e(jn,mt+.09,j-.15,.31,.135,.022,Y);for(let E of[-.144,.144])e(jn+E,mt+.062,j,.022,.08,.31,Y);e(jn,mt+.51,j-.135,.037,.91,.035,Y),e(jn,mt+.132,j-.122,.066,.178,.047,Y),e(jn,mt+.018,j+.176,.313,.012,.021,9057590);for(let E of[-1,1])x([jn+E*.13,mt+.12,j-.13],[jn,mt+.255,j-.135],.012);e(jn,mt+.971,j-.135,.146,.033,.039,Y),x([jn+.35,mt+.108,j+.19],[jn+.51,mt+1.31,j-.18],.017),x([jn+.49,mt+1.16,j-.134],[jn+.51,mt+1.31,j-.18],.022),e(jn+.35,mt+.089,j+.19,.29,.062,.075,6840952);for(let E=0;E<11;E++)e(jn+.21+E*.028,mt+.037,j+.19+Math.sin(E)*.035,.025,.065,.128+E%3*.039,8616843);e(-61.6,mt-.19,37.52+me,5.2,.18,4,6447195),e(-58.96,mt+.185,36.52+me,.15,.37,2,10262928);for(let E of[.45,.68,.91])e(-58.96,mt+E,36.52+me,.052,.048,2,5327172);for(let E of[35.55+me,36.52+me,37.49+me])e(-58.96,mt+.65,E,.05,.59,.05,5327172);for(let E of[-1,1]){let Ct=function(it,Q,ot,_t){let xt=new Kt(N,Q,ot);xt.applyMatrix4(new fe().makeShear(K/N,0,0,0,0,0));let Bt=new St(xt,_t);Bt.position.set((R+y)/2,lt+K/2+it,ft),t.add(Bt)},N=v*ce,K=E*v*C,lt=P+E*k,ct=new St(new Kt(Math.hypot(N,K),.21,1.99),new Ot({color:10262928}));ct.rotation.z=Math.atan2(K,N),ct.position.set((R+y)/2,lt+K/2-.325,p+E*b),t.add(ct);let ft=p+E*b*.068;Ct(.11,.86,.132,new Ot({color:10262928})),Ct(.552,.025,.135,new Ot({color:11775910}));for(let it of[.64,.78,.92])Ct(it,it===.92?.042:.024,.045,m);for(let it of[0,1/3,2/3,1]){let Q=R+N*it,ot=lt+K*it;e(Q,ot+.742,ft,.038,.36,.038,10593702),e(Q,ot+.57,ft,.074,.022,.074,10593702)}}let q=v*C,$=new fe().makeShear(-C/ce,0,0,0,0,0),S=new St(new Kt(v*ce,.32,1.99).applyMatrix4($),new Ot({color:10262928}));S.position.set((y+R)/2,T+q/2-.185,p+1),t.add(S),o((R-64.2)/2,T+q,p,R+64.2,4,10262928);for(let E=0;E<v;E++){let N=y-(E+.5)*ce,K=T+E*C;e(N,K+.055,p+1,ce,.226,1.99,10262928),e(N,K+C+.002,p+1,.26,.004,1.91,Ki)}for(let E of[.64,.78,.92]){let N=new St(new Kt(v*ce,.035,.045).applyMatrix4($),m);N.position.set((R+y)/2,T+q/2+E,p+.068),t.add(N)}for(let E=0;E<=3;E++)e(y-v*ce*E/3,T+q*E/3+.46,p+.068,.043,.92,.043,10593702);_(-64.09,p,4,!0),_(-60,39.6+me,8.2,!1),e(-57.49,_e+1.65,37.77+me/2,.14,3.3,3.48+me,10262928),e(-57.36,_e+1.61,35.94,.4,3.22,.2,10262928),e(-57.29,_e+1.61,35.8,.26,3.22,.1,10262928);for(let E=1;E<7;E++)e(-57.563,_e+E*.46,37.77+me/2,.009,.009,3.48+me,6906709);for(let E of[36.55,37.47]){e(-57.58,_e+.99,E,.039,.17,.32,14539208);for(let N of[-.075,0,.075])e(-57.604,_e+.99,E+N,.012,.081,.041,5657683)}e(-58.71,_e+1.65,39.42+me,.8,3.3,.19,10262928);let G=p+.17;e(-58.73,_e+.91,G,.52,1.74,.4,8751236),e(-58.73,_e+.91,G-.211,.49,1.7,.021,7829878),e(-58.73,_e+1.49,G-.226,.23,.28,.01,14999768);for(let E of[-.075,.075])for(let N=0;N<6;N++)e(-58.73+E,_e+.19+N*.026,G-.226,.095,.014,.01,3619384);for(let E of[-.19,.19])for(let N of[-.15,.15])e(-58.73+E,_e+.035,G+N,.062,.07,.06,3289907);e(-58.87,_e+.268,p,.26,.536,.164,10262928),e(-58.87,_e+.548,p,.26,.024,.165,11775910),e(-58.944,_e+1.61,p-2,.224,3.22,.22,10262928),x([-59,_e+.88,p-1.86],[-58.79,_e+.88,p-1.86]),x([-58.79,_e+.88,p-1.86],[-58.79,_e+.88,p-1.96]),x([-58.79,_e+.88,p-1.96],[-58.86,_e+.88,p-1.96]),e(-57.57,_e+.043,p-1.36,.02,.086,6.46,5723215),e(-58.906,_e+.043,36.56,.028,.086,2.23,5723215),e(-58.57,_e+.32,39.15+me,.19,.64,.19,11741473),e(-58.57,_e+.69,39.15+me,.16,.1,.08,3289907)}for(let F of[-1,1]){let U=p+F*b,H=F*v*C,Y=P+F*k;for(let j=0;j<v;j++){let q=y-(j+.5)*ce,$=xf(F===1?2:1,q,U);if(!O&&F===-1?e(q,$-.194,U,ce,.388,2,10262928):o(O?q+F*.0045:q,$,U,O?ce-.009:ce,2,O?Ki:10262928),O&&(e(q-F*.138,$-.105,U,.009,.21,2,Js),e(q,$+.002,U,.26,.004,1.92,11249567),e(q-F*.1305,$-.011,U,.023,.021,1.94,9341312)),O)e(q-F*.11,$+.003,U,.034,.006,1.96,7960174);else{e(q-F*.133,$-.01,U,.019,.02,1.96,11907237);for(let S of[.098,.112])e(q-F*S,$+.0015,U,.006,.003,1.96,7433832)}O&&d(q,$,p+F*b*.058,P+H*(1-(j+.5)/v)+.88)}if(O&&F===-1)for(let j of[0,3,6,9]){let q=(j+.5)*ce,$=M+.88+q*C/ce;e(y-q,$-.095,p+1.914,.035,.038,.14,10593702),e(y-q,$-.046,p+1.86,.036,.12,.035,10593702)}if(O)g((y+R)/2,P+H/2+.88,p+F*b*.058,v*ce,H,!1,c);else{let j=p+F*b*1.86,q=F===1?T:M;x([y,q+.88,j],[y,q+.88,F===1?p-1.94:p+2.05]);for(let $ of[10,13,16]){let S=F===1?-64.12+$*.28:-64.1+$*8.2/29,G=F===1?p-1.94:p+2.05,E=Y+H*(S-R)/(v*ce)+.88;x([S,E,j],[S,E-.082,j],.014),x([S,E-.082,j],[S,E-.082,G],.014),x([S,E-.082,G+F*.03],[S,E-.082,G],.04)}}g((y+R)/2,Y+H/2+.88,p+F*b*1.86,v*ce,H,!1,m),x([-63.91,Y+.88,p+F*b*1.86],[R,Y+.88,p+F*b*1.86])}if(O)for(let F of[R+.28,R+1.14,R+1.98,y-.39]){let U=P+(F-R)*C/ce+.88;x([F,U,27.14],[F,U-.09,27.14],.014),x([F,U-.09,27.14],[F,U-.09,26.99],.014),x([F,U-.09,27.014],[F,U-.09,26.99],.042)}if(!O){let F=To*ce/2;g(-63.91,P+.88,p,2*F,-2*k,!0,m);for(let H of[-1,1]){let Y=p+H*1.86,j=H<0?-63.28:-64.1+3*8.2/29,q=P-H*k+.88;x([-63.91,q,Y],[-63.91,q,p+H*F]),x([j,q,Y],[j,q-.084,Y],.014),x([j,q-.084,Y],[j,q-.084,p+H*(H<0?1.94:2.05)],.014)}e(R,P+.42,p,.092,2*k+1,.23,10262928),e(R,P+k+.92,p,.105,.056,.253,5326144),e(R,P-k+.92,p,.105,.056,.253,5326144);for(let H of[.64,.78])e(R,P+k+H,p-.068,.045,.039,.158,10593702),e(R,P-k+H,p+.068,.045,.039,.158,10593702);for(let H of[-1.2,-.2,.2,1.2]){let Y=P+.88-k*Math.max(-1,Math.min(1,H/F));x([-63.91,Y,p+H],[-63.91,Y-.084,p+H],.014),x([-63.91,Y-.084,p+H],[-64.07,Y-.084,p+H],.014)}let U=5326144;e(y-.035,M+.265,p+.092,.18,.53,.22,10262928),e(y-.035,M+.549,p+.092,.19,.038,.23,11775910),e(y,M+.92,p+.112,.076,.055,.166,U),e(y-.089,M+.92,p+.163,.188,.055,.064,U),e(y-.158,M+.737,p+.163,.051,.37,.052,U),e(y-.158,M+.587,p+.163,.084,.024,.084,U),e(y-.158,M+.54,p+.135,.084,.085,.14,10262928)}for(let[F,U]of[[M,1],[T,-1]]){if(O){if(F===M)continue;for(let H of[.058,.29,.52])d(y+H-.058,F,p+.058,F+.88);e(y+.265,F+.88,p+.058,.55,.078,.082,7816756);continue}if(F===T&&e(-58.97,F+.285,p+1,.12,.57,2,10262928),F!==M){for(let H of[.06,1,1.94])e(y+.018,F+.745,p+H,.042,.36,.042,10593702);for(let H of[.64,.78,.92])e(y+.018,F+H,p+1,.045,H===.92?.042:.024,2.16,10593702)}}}let w=new ls(f,c,h.length);h.forEach((A,p)=>w.setMatrixAt(p,A)),t.add(w)}function x_(e,t,n){let i=(y,b,v,M,P,T,C)=>e(y,t+b,v,M,P,T,C);for(let y of[-53.48,-49.8]){i(y,1.56,31.78,.61,3.12,.62,10262928),i(y,.088,31.78,.67,.176,.68,8485746);for(let b of[.56,1.28,2,2.72])i(y,b,31.78,.615,.012,.625,7499110);i(y,2.89,33.12,.45,.43,2.96,11315102),i(y,.006,33.2,.48,.012,2.3,12434096)}for(let[y,b,v]of[[-55.81,-53.48-.305,2],[-53.48+.305,-49.8-.305,3]]){let M=(y+b)/2,P=b-y;i(M,.267,31.79,P,.534,.19,10262928),i(M,.54,31.79,P,.037,.224,12434096),i(M,.066,31.895,P,.12,.022,7894125);for(let T of[.635,.817,.999,1.181])i(M,T,31.79,P,T>1.1?.055:.032,.046,6641547);for(let T=0;T<=v;T++)i(y+.04+(P-.08)*T/v,.861,31.79,.044,.67,.047,6641547)}i(-45.77,-.003,34.25,4.74,.006,.22,9538693),i(-51.97,-.036,33.08,7.66,.072,3.06,9538693),i(-56,1.6,36.84,.14,3.2,2.12,12434096),i(-57.22,1.61,35.14,.14,3.22,1.43,12434096);let h=new xn({color:16776688});function d(y,b,v){i(y,.81,b,v,1.62,.12,12434096),i(y,2.77,b,v,.86,.12,12434096);let M=new St(new Kt(v,.72,.04),h);M.position.set(y,t+1.98,b+.046),n.add(M);let P=Math.round(v/.19);for(let T=0;T<=P;T++)i(y-v/2+v*T/P,1.98,b-.04,.063,.72,.12,12434096);for(let T of[1.8,1.98,2.16])i(y,T,b-.04,v,.056,.12,12434096)}d(-56.66,35.78,1.26),d(-52.07,37.9,7.86);for(let y of[-55,-52,-49.4])i(y,2.78,36.6,1.42,.08,.18,16776170);i(-55.56,.81,35.31,3.12,.06,.54,9727569);for(let y of[-57.03,-54.1])i(y,.39,35.31,.08,.78,.5,12434096);for(let y=0;y<7;y++)i(-54.6+y*.072,1.01,35.23,.068,.34+y%3*.045,.21,[4806499,10979696,15066073,6387319][y%4]);for(let y of[-56.84,-55.54])i(y,1.17,35.36,.49,.36,.08,3356215),i(y,.93,35.36,.07,.2,.06,3356215),i(y,.854,35.36,.27,.03,.18,3356215);for(let y of[-53.98,-53.72])for(let[b,v,M,P]of[[.224,.434,.032,6382438],[.192,.402,.04,15066073]]){let T=new St(new Kt(b,v,M),new Ot({color:P}));T.position.set(y,t+.212,34.268),T.rotation.x=.265,n.add(T)}for(let[y,b]of[5531237,12629672,6568754,4084309,8550508].entries())i(-55.64+y*.084,.95+y%2*.03,35.15,.076,.21+y%2*.06,.183,b);i(-55.38,.887,35.04,.33,.077,.12,7438968);let u=new Ot({color:13229791,transparent:!0,opacity:.14,roughness:.23,depthWrite:!1});function m(y,b,v){let M=b-y,P=(b+y)/2;i(P,.47,34.43,M,.94,.16,12434096);for(let T of[.09,.51])i(P,T,34.43-.082,M,.009,.01,7499624);for(let T=0;T<v;T++){let C=y+M*(T+.5)/v;if(i(C,2.37,34.43,M/v,.38,.06,9809331),v===8&&(T===3||T===6))continue;let R=new St(new Kt(M/v-.05,.81,.012),u);R.position.set(C,t+1.775,34.43),n.add(R),i(C,1.155,34.43,M/v,.43,.06,12767693),i(C,.999,34.43-.035,M/v,.072,.015,11320507)}i(P,2.88,34.43,M,.64,.16,12434096);for(let T=0;T<=v;T++)i(y+M*T/v,1.75,34.43-.066,.05,1.62,.08,15066073);for(let T of[.94,2.18,2.56])i(P,T,34.43-.07,M,.052,.105,15066073);i(P,.92,34.43-.11,M,.052,.18,15066073);for(let T of[.09,.153])i(P,.959,34.43-T,M,.017,.014,9869975);if(v===8)for(let T of[3,6]){let C=y+M*T/v;i(C+.039,1.56,34.43-.116,.023,1.19,.025,15066073),i(C+.055,1.209,34.43-.14,.026,.163,.025,7633268)}}i(-57.08,1.61,34.43,.42,3.22,.18,12434096);for(let y of[.09,.51,.93,1.35,1.77,2.19,2.61])i(-57.08,y,34.43-.093,.42,.008,.008,7499624);i(-58.09,.008,34.36,1.6,.016,.23,13222578),i(-58.09,.009,34.245,1.6,.018,.014,9931645),m(-56.87,-53.48,8),m(-49.43,-48.14,2),i(-49.615,1.6,34.43,.37,3.2,.18,12434096),i(-49.59,.836,34.326,.32,.143,.032,15130819);for(let y=0;y<4;y++)i(-49.7+y*.07,.836,34.304,.04,.068,.02,5591886);let x=new St(new ae(.087,.097,.505,20),new Ot({color:11413545}));x.position.set(-49.39,t+.297,34.2),n.add(x),i(-49.39,.058,34.2,.197,.062,.197,3486769),i(-49.39,.354,34.107,.129,.181,.014,15066073),i(-49.39,.566,34.2,.064,.113,.071,3158832),i(-49.39,.636,34.2,.175,.032,.058,3158832);for(let[y,b]of[[-53.48,-52.16],[-51.08,-49.8]]){i((y+b)/2,2.86,34.43,b-y,.68,.15,12434096);for(let v of[y,b])i(v,1.26,34.43,.065,2.52,.15,15066073);i(y+.23,1.24,34.43,.42,2.48,.065,9809331);for(let v of[.04,.93,2.44])i(y+.23,v,34.43-.05,.45,.07,.06,15066073);i(y+.44,1.24,34.43-.04,.051,2.48,.07,15066073);for(let v of[-.064,.04])i((y+b)/2,.009,34.43+v,b-y,.018,.019,9803924);for(let v of[y+.035,b-.035]){i(v,1.243,34.43+.074,.036,2.486,.057,9869715);for(let M of[.23,1.17,2.23])i(v,M,34.43-.084,.036,.061,.021,6908775)}i(y+.393,1.08,34.43-.085,.032,.263,.038,7764855);for(let v of[.967,1.193])i(y+.393,v,34.43-.052,.035,.032,.069,7764855);i(y+.23,.486,34.43-.04,.391,.807,.021,9549763),i(y+.23,1.683,34.43-.039,.39,1.424,.019,12899798)}i(-50.85,1.71,34.43-.05,.382,.83,.014,16051940),i(-50.85,1.89,34.43-.061,.304,.386,.009,11686736),i(-50.85,1.42,34.43-.061,.302,.078,.009,15052113),i(-51.62,1.61,34.43,1.08,3.22,.17,12434096),i(-51.62,1.14,34.22,.75,1.66,.23,14999243);function g(y,b,v,M,P=!1){let T=new St(new ae(M,M,.056,20),new Ot({color:11413545}));T.position.set(y,t+b,v),P?T.rotation.z=-Math.PI/2:T.rotation.x=Math.PI/2,n.add(T)}i(-51.62,1.13,34.098,.7,1.59,.02,8617072),i(-51.62,.963,34.08,.67,1.23,.02,15066073),i(-51.62,1.76,34.08,.67,.31,.02,15654840),g(-51.8,1.74,34.05,.067),g(-51.46,1.74,34.05,.11);let _=new Ot({color:11413545,roughness:.42}),w=new St(new ae(.025,.025,1.84,12),_);w.position.set(-51.19,t+2.22,34.21),n.add(w);let A=new St(new ii(.068,.025,10,14,Math.PI/2),_);A.rotation.y=-Math.PI/2,A.rotation.x=Math.PI,A.position.set(-51.19,t+1.3,34.278),n.add(A),i(-51.19,1.232,34.33,.05,.05,.104,11413545);for(let y of[1.48,2.58])i(-51.19,y,34.263,.064,.032,.175,8553597);for(let y of[-51.87,-51.39])i(y,1.26,34.059,.055,.19,.023,8750462);i(-51.62,1.026,34.059,.277,.241,.023,13095381),i(-58.873,1.18,35.275,.137,1.65,1.02,15066073),i(-58.85,1.76,35.99,.15,.58,.4,12103318);for(let y of[-.1,.1])i(-58.765,1.76,35.99+y,.023,.52,.19,15066073);i(-58.857,1.18,35.275,.17,1.65,.71,15066073),i(-58.766,1.58,35.275,.022,.018,.71,7760993);for(let y of[35.12,35.43])g(-58.75,1.76,y,.082,!0);i(-58.87,2.12,34.86,.07,.07,.76,11413545);for(let y of[34.934,35.616])i(-58.764,1.123,y,.026,1.49,.017,8485744);i(-58.746,1.18,35.575,.046,.168,.032,5394765),i(-58.753,1.38,35.275,.016,.139,.4,11413545),i(-58.753,1.092,35.275,.016,.375,.37,13684423);for(let y of[35.17,35.35])for(let b=0;b<4;b++)i(-58.741,1.205-b*.069,y,.012,.023,.125,5789267);for(let y of[.26,1.19,2.31])i(-58.87,y,34.48,.137,.054,.14,6775904);i(-58.87,.66,34.48,.105,.22,.105,15066073);let p=new St(new ae(.083,.093,.56,18),x.material);p.position.set(-57.48,t+.32,35.51),n.add(p),i(-57.48,.038,35.51,.19,.076,.19,3290421),i(-57.57,.34,35.51,.012,.19,.082,15066073),i(-57.48,.613,35.51,.05,.068,.051,4210494),i(-57.48,.653,35.51,.15,.08,.06,3552307),i(-52.07,.014,36.2,7.86,.02,3.42,11906716);for(let y of[-53.2,-51.55,-50]){i(y,.74,36.43,1.44,.08,.72,9659720);for(let b of[-.65,.65])i(y+b,.35,36.43,.06,.7,.6,5395542);i(y,1.05,36.53,.65,.44,.065,4212553)}}var Fi,_f,Cu,yi,pf,bu,ps,mt,_e,ce,Oi,mf,gf,ts,On,Up,Eu,Fn,Ru,Pu,me,un,Za,jn,Fp,Op,Er,To,Ar,Au,Bp,Tu,kp=Te(()=>{bo();Np();Cn();Fi=-57.25,_f=34.74,Cu=33.84,yi=-60.48,pf=(_f+Cu)/2,bu=_f-Cu,ps=pf+.034,mt=3.7,_e=7.4,ce=.285,Oi=33.26,mf=4,gf=4,ts=mt/22,On=mt-mf*ts,Up=e=>e===1?mf:gf,Eu=-58.59,Fn=1.75,Ru=(e,t)=>e>=-56.65&&e<-53.9&&t>=26.85&&t<31.06,Pu=3.1,me=Pu,un=38.18+me,Za=-57.68,jn=-56.53,Fp=[-64.2,-55.8,mt-.06,10.72,26.7,39.82+me],Op=[Ip(On),[-55.8,-53.9,mt-.044,mt+.039,31.018,32.14],[-55.8,-53.09,mt+.039,mt+1.34,31.485,31.815],[-55.8,-52.16,mt-.044,mt+.039,32.14,34.02],[-55.82,-52.16,mt+.042,mt+.7,33.9,34.03],[-64.2,-59,mt-.32,mt,35.52+me,39.52+me],[-55.82,-52.16,3.698,6.99,34.02,36.87],[-78,-64.19,6.89,10.74,31.16,34.54],[-48.14,-43.4,7.395,7.415,34.14,34.36],[-55.8,-48.14,7.399,7.451,31.55,34.61],[-55.81,-48.14,7.45,10.51,33.96,34.65],[-55.81,-48.14,7.41,10.51,34.6,37.94],[-55.81,-49.78,7.399,10.49,31.48,32.15],[-55.81,-48.12,7.46,10.42,30.96,31.52],[-65.04,-64.19,On-2.08,mt,27.1,28.36],[-65.4,-64.19,4.81,7.26,27.78,28.94],[-55.81,-47.68,6.46,10.14,24.2,30.97],[-64.2,-59,On-2.1,On,26.7,29],[-56.14,-53.88,mt-.12,6.48,30.99,32.51],[-49.34,-47.68,On+1.04,On+3.18,11.2,30.97],[-64.2,-55.8,On-.22,mt,26.7,32.15],[-65.15,-64.19,mt,10.68,35.54+me,40.32+me],[-64.2,-55.82,mt,10.68,39.8+me,40.32+me]],Er=.58,To=4,Ar=(To-1)*ce/2,Au=[{court:!0,center:29,side:-1,n:11},{court:!1,center:37.52+me,side:-1,n:9}].map(e=>{let t=e.court?On:mt,n=_e-(e.court?gf*ts:0),i=(n-t)/(2*e.n+(e.court?0:To)),s=-59-(e.court?Er:0);return{...e,edge:s,rise:i,low:t,mid:(t+n)/2,landing:n,turn:s-e.n*ce}}),Bp=e=>Au[+(e>Oi)],Tu=(e,t)=>Math.max(0,Math.min(t,Math.ceil(e/ce)))});function Hp(e,t){if(t<-27.65||t>ja+1.55||Math.abs(e-$s)>4)return 0;for(let n=2;n>=0;n--){let[i,s]=Gp(n);if(((e-$s)/i)**2+(Math.max(0,t-ja)/s)**2<=1)return(n+1)*.14}return 0}function Wp(e,t,n,i){let o=(h,d,u,m,x,g,_)=>e($s+h,d,u,m,x,g,_);function c(h,d,u,m,x){let g=new St(h,new Ot({color:x}));return g.position.set($s+d,u,m),g.castShadow=g.receiveShadow=!0,n.add(g),g}function l(h,d,u,m,x){let g=document.createElement("canvas");g.width=768,g.height=512,x(g.getContext("2d"));let _=new Qe(g);_.colorSpace=Pe,_.anisotropy=4;let w=c(new je(h,d),0,u,m,16777215);w.material.map=_,w.material.transparent=!0}o(1,.002,-23.45,21.9,.02,2.9,11183516),o(0,5.53,-27.72,21.45,11.1,.15,6841696),o(0,1.76,-27.61,5.94,3.5,.12,3619643);for(let h of[-1,1])o(h*2.55,1.8,-27.1,.72,2.84,1.02,7632500),o(h*2.15,1.8,-26.56,.09,2.84,.1,4539984),o(h*2.88,.54,-25.19,.12,.24,3.17,4539984);o(0,3.05,-26.6,4.35,.34,.23,6580071),o(0,2.78,-27.46,4.24,.08,.15,4539984),o(0,.46,-26.51,4.36,.08,.22,4539984),o(0,.21,-25.625,6.74,.42,4.05,11907495);for(let h=0;h<3;h++){let[d,u]=Gp(h),m=new ni;m.moveTo(-d,0),m.absellipse(0,0,d,u,Math.PI,2*Math.PI,!1),m.closePath();let x=c(new Ii(m,{depth:.14,bevelEnabled:!1}),0,.14*h,ja,5724248);x.rotation.x=-Math.PI/2;let g=c(new go(m),0,.14*(h+1)+.002,ja,11907495);if(g.rotation.x=-Math.PI/2,h===2){let _=new ni;_.moveTo(-d,0),_.absellipse(0,0,d,u,Math.PI,2*Math.PI,!1),_.absellipse(0,0,d-.09,u-.09,2*Math.PI,Math.PI,!0),_.closePath(),c(new go(_),0,.426,ja,15121250).rotation.x=-Math.PI/2}}for(let h of[-1,1])o(h*3.13,2.32,-25.6,.4,4.64,4.13,11907495),t($s+h*3.13,-25.6,.4,4.13),o(h*3.18,7.94,-24.42,.37,6.5,.48,12949634);o(0,4.04,-25.6,6.65,1.48,4.16,11907495),o(0,5.89,-25.17,6.17,2.26,.16,14934487),o(0,5.39,-25.06,2.06,1.21,.12,5328978);for(let h of[-1,0,1])o(h,5.39,-24.96,.05,1.22,.04,11907495);o(0,8.65,-24.67,6.17,4.6,.42,4539984),l(6,4.26,8.73,-24.44,h=>{h.fillStyle="#31736d",h.fillRect(0,0,768,512),h.fillStyle="#ecdfbd",h.beginPath(),h.arc(309,171,182,0,Math.PI*2),h.fill(),h.fillStyle="#d6a553";for(let d of["M382 217 Q640 16 768 38 L768 117 Q621 62 382 237","M409 243 Q658 92 768 170 L768 238 Q659 146 409 261","M461 262 Q717 169 755 425 L620 510 L493 510 Q665 393 461 262","M6 141 Q122 260 191 275 Q139 242 175 108 Q195 51 130 50 Q248 -9 237 124 Q228 248 328 198 Q410 75 561 28 Q474 98 437 192 Q370 350 213 299 Q90 271 6 141"]){let u=new Path2D(d);h.fill(u),h.strokeStyle="#f4dfaa",h.lineWidth=5,h.stroke(u)}h.fillStyle="#fff5cd";for(let d=0;d<6;d++)for(let u=0;u<6-d;u++)h.beginPath(),h.arc(320+25*d+19*u,186-20*d+12*u,6,0,7),h.fill()}),l(5.82,1.1,4.08,-23.51,h=>{h.fillStyle="#513820",h.textAlign="center",h.textBaseline="middle",h.scale(1,3.3),h.font="bold 104px serif",h.fillText("\u56DB\u3000\u7DAD\u3000\u6A13",384,80)});for(let[h,d]of[[-6.85,7.1],[7.2,7.8]]){o(h,5.5,-25.12,d,11,.24,14934487);for(let u of[1.8,5.6,9.2]){o(h,u,-24.96,d-.45,1.21,.1,5265499);for(let m=0;m<7;m++)o(h+(m-3)*.95,u,-24.87,.073,1.21,.07,14934487)}}for(let h=0;h<24;h++){let d=3.32+(h+.5)*.278,u=(24-h)*.198;o(d,u-.13,-23.61,.278,.26,1.92,11907495),h%3===0&&o(d,u+.42,-22.72,.046,.89,.046,4539984)}for(let h of[-.36,.24,.52,.85]){let d=c(new Kt(8.2,h<0?.89:.052,h<0?1.95:.052),6.65,2.47+h,h<0?-23.61:-22.72,h<0?11907495:4539984);d.rotation.z=-Math.atan2(.198,.278)}t($s+6.7,-23.61,6.76,1.96),o(-1,11.15,-24.45,19.5,1.02,1.26,12884092);for(let h=0;h<32;h++){let d=(h+.5)*.065;o(-1,11.22+d/2,-24.44-h*.2,19.31,d+.4,.2,11975568)}let f=.32;c(new Kt(19.4,.18,6.8),-1,12.47,-27.6,11975568).rotation.x=f;for(let h=0;h<10;h++)c(new Kt(1.78,.09,2.85),-9.28+h*1.84,13.02,-28.79,5199474).rotation.x=f}var $s,ja,Gp,Vp,Xp=Te(()=>{Cn();$s=-38.55,ja=-23.6,Gp=e=>[3.95-e*.29,1.55-e*.29],Vp=[$s-10.4,$s+11.1,-.02,11.19,-27.8,-21.86]});function qp(e,t,n){let a=(l,f,h,d,u,m,x=10262928)=>e(t+l,f,n-h,d,u,m,x);function o(l,f,h){a(l,f,h+.08,.045,.045,.18,11646651),a(l,f-.04,h+.16,.045,.11,.04,11646651),a(l,f+.05,h+.06,.09,.023,.03,11646651)}let c=13549473;for(let l of[2.91,4.57,6.23]){a(l,.31,n-.399,1.63,.55,.038,8550760);for(let f of[-1,1])a(l+f*.81,.32,n-.56,.04,.566,.36,c);for(let f=0;f<=3;f++)a(l,.063+f*.18,n-.56,1.65,.031,.36,c),a(l,.063+f*.18,n-.746,1.65,.026,.016,15655885),f<3&&a(l,.084+f*.18,n-.55,1.56,.009,.31,8878174);for(let f of[-.74,.74])a(l+f,.051,n-.54,.06,.073,.28,5591886)}a(1.49,.91,n-.337,.39,.16,.086,15591642),a(1.72,.91,n-.36,.062,.17,.06,5591886),a(1.89,1.03,.206,2.7,.93,.134),a(1.89,.591,.543,2.65,.076,.55),a(1.89,.636,.54,2.48,.018,.515,4539456),a(1.89,.718,.836,2.7,.32,.087),a(1.89,.88,.836,2.7,.012,.091,12434096),a(1.89,.426,.278,2.42,.054,.053,11646651),a(2.51,.351,.44,.065,.4,.065,11646651),a(1.24,.351,.44,.065,.4,.065,11646651),a(1.89,.085,.539,2.77,.092,.73),a(1.89,.142,.53,2.54,.025,.59,5591886),a(1.89,.34,.23,2.59,.43,.075,4736317);for(let l of[.595,1.89,3.185]){let f=l===1.89;a(l,f?.345:.498,.54,.11,f?.46:.76,.66)}for(let l of[1.06,1.89,2.72])o(l,1.018,.274);for(let[l,f,h,d]of[[1.54,.31,.19,13949400],[1.87,.22,.27,12172206],[2.21,.38,.226,10864075],[2.64,.4,.2,10010058]]){a(l,1.33,.28,f,h,.015,d);for(let u of[-.037,.031])a(l,1.33+u,.29,f*.77,.017,.01,5402247)}for(let[l,f,h,d]of[[.6,.41,.22,3290179],[.6,.565,.17,15593188],[3.18,.46,.236,14204499],[3.18,.61,.196,14506280]])a(l,.878+h/2,f,.084,h,.095,d),a(l+.043,.878+h*.47,f,.006,h*.51,.063,15065039),a(l,.9+h,f,.039,.055,.04,14473425),a(l,.931+h,f+.016,.039,.018,.088,4801866);a(-.79,.65,.17,1.24,1.3,.15),a(-.79,.056,.51,1.3,.112,.79,12434096),a(-.79,.13,.51,1.08,.04,.52,5591886),a(-.79,.305,.784,1.21,.4,.09);for(let l of[-1.35,-.23])a(l,.305,.5,.09,.4,.55);o(-.82,.805,.245);for(let[l,f,h]of[[1.63,3.19,.087],[.42,.06,.112],[1.73,.06,.112],[2.92,.06,.112]])a(-.232,l,.138,h,f,h,15000023);for(let l of[.52,1.17,1.82,2.47])a(.16,l,.09,.686,.012,.696,7499110);a(.16,.095,.09,.699,.128,.704,8420985)}var Yp=Te(()=>{});function Zp(e,t,n){function a(l,f,h,d,u=3.5){e(l,u/2,f,h,u,d,10262928),t(l,f,h,d)}let o=new Ot({color:9944502,transparent:!0,opacity:.27,roughness:.26});function c(l,f,h,d,u,m){let x=new St(new Kt(d,u,m),o);x.position.set(l,f,h),n.add(x)}a(-9.86,41.27,.8,2.24),a(-13.99,42.48,.24,3.36),e(-12,3.41,41.36,4.2,.22,2.66,15526627),e(-12,.04,43.99,4.2,.08,3.1,10262928),a(-10.04,36.1,.68,.78),a(-10.04,40.13,.68,.64),a(-12,34.68,4.2,.16),e(-12,3.43,37.45,4.2,.16,5.55,15526627),e(-12,3.32,37.45,.26,.06,1.6,16776161),a(-10,38.15,.32,3.32,.86),e(-10,2.99,38.15,.32,1,3.32,10262928),e(-9.91,.9,38.15,.78,.09,3.43,15526627),t(-9.91,38.15,.78,3.43);for(let l of[.96,2.04,2.5])e(-9.93,l,38.15,.09,.055,3.34,15526627);for(let l=0;l<=4;l++)e(-9.93,1.73,36.49+.83*l,.085,1.54,.052,15526627);c(-9.94,2.27,38.15,.03,.42,3.32);for(let l of[36.905,39.395])c(-9.94,1.5,l,.03,1.04,.79);for(let[l,f]of[[.48,.96],[2.94,1.12]])e(-12,l,42.34,4.18,f,.21,10262928);for(let l of[-13.76,-10.24])e(l,1.67,42.34,.66,1.42,.21,10262928);for(let l of[-13.43,-12,-10.57])e(l,1.67,42.34,.055,1.42,.13,15526627);c(-12,1.67,42.34,2.86,1.42,.04),e(-12,.95,42.34,2.94,.08,.36,15526627),e(-12,2.02,42.44,2.92,.055,.09,15526627);for(let l of[40.65,41.28,41.91])e(-9.45,1.58,l,.025,.023,.59,8749436);e(-13.72,1.1,37.43,.68,2.2,4.8,8475965);for(let l=0;l<7;l++)e(-13.36,1.06,35.4+l*.67,.04,2.06,.64,11834481),e(-13.32,1,35.6+l*.67,.05,.14,.03,15526627);e(-12,.4,39.2,2.1,.8,.7,8475965),e(-11.4,1.18,39.2,.12,.57,.8,3356472),e(-10.7,.79,38.1,1,.08,3.1,8475965),e(-9.73,1.09,37.17,.29,.27,.42,5614906);for(let l of[37.04,37.28])e(-9.73,1.27,l,.19,.15,.025,5614906);e(-9.49,.5,36.61,.25,.97,.21,12162411);for(let l of[36.69,37.12])e(-9.66,1.78,l,.02,.32,.27,15526627);e(-9.79,2.66,38.15,.09,.43,3.32,10333596);for(let l of[36.5,37.33,38.16,38.99,39.8])e(-9.72,2.66,l,.05,.47,.052,15526627);for(let l of[2.42,2.9])e(-9.72,l,38.15,.05,.05,3.32,15526627);c(-10.49,1.29,35.23,.035,2.58,1.08),e(-11.73,1.42,35.85,2.46,2.84,.08,15000283),e(-11.65,2.88,35.24,1.96,.05,.15,16776933),e(-12.9,1.17,35.24,.12,2.34,1.03,7439488);for(let l of[.85,1.72])e(-12.83,l,35.24,.04,.06,1,15526627);for(let l of[34.71,35.75])e(-10.4,1.3,l,.13,2.6,.08,15526627);e(-10.4,2.16,35.23,.13,.07,1.08,15526627),e(-10.47,3,35.23,.26,.83,1.08,10262928),e(-9.61,1.72,36.38,.085,3.44,.085,10823721),e(-9.91,.51,35.45,.42,1.02,.49,8475965),e(-9.91,1.05,35.45,.55,.065,.57,8475965),t(-9.91,35.45,.55,.57),e(-9.48,.96,35.99,.08,.89,.56,15526627),t(-9.48,35.99,.4,.62);for(let l of[35.7,36.28])e(-9.48,.74,l,.035,1.4,.035,3355443),e(-9.48,.065,l,.4,.07,.04,3355443)}function jp(e,t,n){let r=new ae(.235,.235,.105,20),a=new ae(.12,.12,.12,16);function o(c,l){for(let f of[r,a]){let h=new St(f,new Ot({color:f===r?2697772:10000792}));h.rotation.z=Math.PI/2,h.position.set(c,.31,l),h.castShadow=!0,n.add(h)}}for(let[c,l,f]of[[-11.74,45.44,4345173],[-12.7,45.49,5400455],[-13.7,45.41,15460315],[-15,45.55,13617872]]){t(c,l,.68,1.71);for(let h of[-1,1])o(c,l+h*.58),e(c+h*.26,1.19,l-.56,.02,.29,.025,10000792),e(c+h*.26,1.33,l-.56,.16,.106,.06,2697772);e(c,.42,l,.47,.15,1.26,2697772),e(c,.65,l+.32,.56,.35,.92,f),e(c,.85,l+.29,.55,.11,.87,2697772),e(c,.74,l-.54,.46,.6,.19,f),e(c,1.04,l-.55,.73,.075,.09,2697772),e(c,.69,l+.8,.36,.105,.04,12072489),e(c,.54,l+.82,.29,.15,.025,14539989)}for(let c=0;c<=5;c++)e(-15.58+c*.98,.085,45.67,.027,.01,2.04,15657699);for(let c of[52.41,53.25]){for(let l of[.59,.96])e(-14.46,l,c,8.6,.043,.043,10000792);for(let l=0;l<=5;l++)e(-18.74+1.71*l,.52,c,.046,.91,.046,10000792);t(-14.46,c,8.6,.05)}}var Jp=Te(()=>{Cn()});var Lu,$p=Te(()=>{Lu={metersPerPixel:.368,originPixel:[430,218],imageSize:[850,700]}});var Du,Kp=Te(()=>{Du=[{name:"\u6559\u8CC7\u4E2D\u5FC3",boundsPx:[387,62,549,90],floors:4},{name:"\u5FE0\u5B5D\u6A13\xB7\u897F\u68DF",boundsPx:[235,304,402,338],floors:5},{name:"\u5FE0\u5B5D\u6A13\xB7\u6771\u68DF",boundsPx:[463,305,544,344],floors:5},{name:"\u96C1\u7FD4\u6A13",boundsPx:[234,151,296,303],floors:5},{name:"\u56DB\u7DAD\u6A13",boundsPx:[242,65,365,150],floors:3},{name:"\u4FE1\u7FA9\u6A13",boundsPx:[365,94,560,140],floors:4},{name:"\u6559\u8CC7\u9928",boundsPx:[560,80,622,150],floors:4},{name:"\u4EC1\u611B\u6A13",boundsPx:[562,151,601,294],floors:4},{name:"\u5370\u67D3\u5927\u6A13",boundsPx:[601,154,645,199],floors:4},{name:"\u79D1\u5BE6\u6A13",boundsPx:[547,301,644,351],floors:4}]});function t1(e,t,n,i,s,r){let{start:a,screenBack:o,wall:c}=dn,l=o-a,f=(a+o)/2,h=(d,u,m,x,g,_)=>e((d+u)/2,g+_/2,(m+x)/2,u-d,_,x-m,r);h(a,s,t,n,0,7.4),h(a,s,t,n,11.1,i-11.1),h(o,s,t,n,7.4,3.7),h(a,o,t,c,7.4,3.7),e(f,9.36,c+.06,l,1.55,.14,5792354),e(f,9.84,c+.15,l,.057,.08,14209730);for(let d=0;d<=22;d++)e(a+d*l/22,9.36,c+.16,.064,1.58,.09,14209730)}function e1(e,t,n,i){return e===2&&t>14.3&&t<dn.screenBack-.32&&n>dn.wall+.43&&n<yf(e,i)-.38?n<yf(e,i)-.9||!Qp.some(s=>Math.abs(t-s)<.72):Nu(e)&&t>13.34+.32&&t<15.25&&n>=i-.39&&n<yf(e,i)-.38}function n1(e,t,n,i,s){if(t===1){e((n+s)/2,1.66,i+.06,s-n,3.32,.21,11380378),e(s-.28,1.21,37.93,.09,2.42,.92,4669237);for(let u of[37.46,38.4])e(s-.33,1.23,u,.085,2.46,.07,13945782);e(s-.36,2.45,37.93,.07,.088,1.02,13945782),e(s-.52,.31,38.63,.35,.62,.38,12960956);for(let u=0;u<5;u++)e(s-.52,.78+u*.065,38.63+.13*Math.sin(u),.16,.19,.21,5732169);return}let c=13.34-n;e(n+c/2,.27,i,c,.54,.18,11380378);for(let u of[.59,.78,.97,1.16])e(n+c/2,u,i,c,.042,.055,9470637);for(let u=0;u<=2;u++)e(n+c*u/2,.85,i,.052,.66,.052,9470637);let l=yf(t,i),f=t===2?14012882:9470637,h=l-i,d=(i+l)/2;e((13.34+16.8)/2,-.12,d,16.8-13.34,.24,h,5790561),e(13.34,.27,d,.16,.54,h,11380378),e(15.03,.27,l,3.4,.54,.18,11380378);for(let u=0;u<=7;u++)e(13.34,.87,i+h*u/7,.047,.67,.05,f);for(let u=0;u<=4;u++)e(13.34+.84*u,.87,l,.05,.67,.05,f);for(let u of t===2?[.68,.93,1.17]:[.59,.82,1.17])e(13.34,u,d,.05,.045,h,f),e(15.03,u,l,3.4,.045,.05,f);if(t===2){for(let x of[.12,1.02,1.14])e(13.34,.86,l-x,.056,.66,.05,f);e(13.34+.12,.86,l,.05,.66,.054,f);let u=dn.screenBack-dn.start,m=dn.start+u/2;e(m,.008,(dn.wall+l)/2,u,.016,l-dn.wall,5790561),e(m,.12,l,u+.15,.24,.18,11380378);for(let x of[.4,.69,.98,1.17])e(m,x,l,u+.15,.042,.05,f);for(let x=0;x<=22;x++)e(dn.start+x*u/22,.69,l,.05,.99,.05,f);for(let x of Qp){let g=l-.44;for(let _ of[-.38,.38])e(x+_,.09,g,.1,.15,.61,5855571);e(x,.61,g,1.1,.89,.51,15526105),e(x-.1,.6,g+.265,.74,.69,.04,5725537);for(let _=0;_<12;_++)e(x-.1,.29+_*.056,g+.29,.75,.024,.028,12764350);e(x+.42,.89,g+.26,.13,.07,.02,5141140);for(let _ of[-.56,.56]){e(x+_,.61,g,.022,.55,.39,7830392);for(let w=0;w<9;w++)e(x+_,.37+w*.06,g,.028,.022,.39,14013387)}e(x+.45,.31,g-.275,.08,.3,.06,14605257)}e(15.03,-.045,l,3.44,.09,.27,12959145)}e(s,1.65,40.49,.25,3.3,1.52,11380378),e(s-.23,1.03,39.41,.25,1.71,.92,14801604),e(s-.37,1.06,39.41,.025,.02,.87,6905684);for(let u of[39.12,39.7])e(s-.39,1.67,u,.06,.145,.15,10564915);if(t===3){e(12.36,-.33,i+1.28,1.91,.14,2.56,7433834);for(let u=0;u<5;u++)e(12.36,-.25,i+.16+u*.54,1.89,.023,.03,12894911);e(12.36,-.19,i+2.54,1.91,.3,.15,11380378),e(13.81,.41,40.68,.56,.05,1.84,6117977);for(let u of[39.87,41.48])e(13.81,.2,u,.05,.4,.07,6117977);for(let u of[40.22,41.12])e(13.81,.58,u,.47,.31,.78,10047802),e(13.81,.75,u,.4,.035,.7,5456440)}else e(13.78,.42,39.58,.43,.84,.66,12040630),e(13.78,.86,39.58,.44,.055,.69,7830397)}var dn,Qp,yf,Nu,Ja=Te(()=>{dn={start:16.8,end:26.5,screenBack:39.352,wall:42.36},Qp=[20.15,24.8,32.35,34.52];yf=(e,t)=>e===2?t+5.1:44.25,Nu=e=>e===2||e===3});function i1(e,t){function n(i,s,r){let{boundsPx:[a,o,c,l]}=e.find(m=>m.name==="\u5FE0\u5B5D\u6A13\xB7"+i),f=m=>(m-t.originPixel[1])*t.metersPerPixel,h=f(o),d=f(l),u=(c-a)*t.metersPerPixel;return{north:h,south:d,bay:u/Math.round(u/4.9),right:(c-t.originPixel[0])*t.metersPerPixel,walk:s,setback:r,aisle:h+s/2,body:d-h-s-r}}return{west:n("\u897F\u68DF",2.95,0),east:n("\u6771\u68DF",3.15,1.28)}}function s1(e,t,n,i,s=!0){e(t,3.04,i/2,n,.1,i-.02,14999768),s&&e(t-n/2+.16,2.89,i/2,.38,.43,i,11315102),e(t,2.94,i-.14,n,.58,.38,10722448);for(let a of[.48,1.02])e(t,2.58,a,n,.115,.042,6711146);for(let a=0;a<18;a++)e(t+n*((a+.5)/18-.5),2.53,.75,.034,.038,.58,6711146);for(let a of[.59,.72,.86])e(t,2.6,a,n,.057,.064,4473927);e(t,2.62,i-.6,n,.091,.091,9516848);for(let a of[-.27,.27]){for(let o of[.49,1.01,i-.6])e(t+n*a,2.79,o,.024,.47,.024,6711146);e(t+n*a,2.56,i-.6,.056,.026,.18,6711146)}e(t,2.96,1.5,1.24,.08,.19,6711146);for(let a of[1.45,1.55])e(t,2.91,a,1.19,.045,.052,16775912)}function r1(e,t,n,i,s){let r=-t/2,a=r+dn.end-dn.start,o=r+dn.screenBack-dn.start,c=14209730,l=9606830,f=5727336;if(n===2){let u=t/2-o,m=o+u/2;e(0,-.16,s/2,t,.32,s,c),e(m,1.84,.04,u,3.4,.08,3750713);for(let x of[o,t/2-.11])e(x,1.85,s/2,.22,3.7,s,c);for(let x of[.28,3.42])e(m,x,s-.16,u,.56,.32,c);for(let x=0;x<=12;x++)e(o+.1+x*(u-.2)/12,1.85,s-.16,.079,2.62,.22,c);for(let x=0;x<=13;x++)e(m,.55+x*.2,s-.16,u,.077,.22,c);for(let x=0;x<=20;x++){let g=a+x*(o-a)/20;e(g,1.85,s+.13,.21,3.7,.8,c),e(g,1.85,s-.49,.19,3.7,.46,11775133)}return}let h=r,d=t;e(h+d/2,1.96,.06,d,1.55,.14,5792354),e(h+d/2,2.44,.15,d,.057,.08,c);for(let u=h;u<t/2;u+=1.04)e(u,1.96,.16,.064,1.58,.09,c);if(!(s<.45)){for(let u of[r+.24,a,o,t/2-.24])e(u,1.85,s/2,.44,3.7,s,c);if(n!==0){if(e(0,-.16,s/2,t,.32,s,c),e(0,.1,s-.09,t,.21,.18,c),n===i-1){e(r+4.85,.23,s-.11,9.7,.46,.22,c);for(let u of[.64,.83,1.04])e(r+4.85,u,s-.11,9.7,.045,.055,l);for(let u=0;u<9;u++)e(r+.2+u*1.16,.73,s-.11,.05,.63,.055,f);e((a+t/2)/2,.53,s-.11,t/2-a,.99,.22,c)}else{for(let u of[.4,.7,1.04])e(h+d/2,u,s-.11,d,.055,.055,l);for(let u=0;u<=24;u++)r+.25+u*(t-.5)/24>=h&&e(r+.25+u*(t-.5)/24,.58,s-.11,.06,1.05,.06,l);for(let u=0;u<21;u++){let m=a+u*(o-a)/20;e(m,1.85,s+.13,.21,3.7,.8,c)}}for(let u of[r+3.35,r+8,o+1.28]){for(let m of[-.34,.34])e(u+m,.085,.66,.11,.17,.56,f);e(u,.55,.66,1.04,.76,.49,16052703),e(u-.09,.55,.915,.68,.61,.035,f);for(let m=0;m<10;m++)e(u-.09,.28+m*.06,.94,.68,.022,.025,13291725);e(u+.39,.72,.92,.12,.055,.025,5339285)}}}}var o1=Te(()=>{Ja()});function a1(e,t){e(71.5,1,58,19,2,.5,13024426),t(71.5,58,19,.5),e(71.5,2.04,58,19.1,.1,.64,7695970),e(71.5,2.11,58,19.14,.07,.67,13024426);let s=19/7;for(let r=0;r<7;r++){let a=62+(r+.5)*s;e(a,.94,58.26,s-.28,1.41,.04,7695970),e(a,.94,58.29,s-.37,1.32,.04,13024426),e(a,.91,58.32,s-.64,1.03,.04,10985363),e(a,.91,58.35,s-.72,.96,.04,13289926);for(let o of[-1,1])e(a+o*(s/2-.2),1.58,58.34,.26,.26,.12,13024426),e(a+o*(s/2-.37),1.36,58.38,.11,.11,.04,7695970)}for(let r=0;r<58;r++)for(let a=0;a<9;a++){let o=52.25+r*.5,c=58.6+a*.4;e(o,.012,c,.489,.022,.391,(r+a)%2?11893094:12103067)}e(66.5,.032,61.96,29,.085,.12,13024426),e(140,-.02,72,82,.04,20,5592404),e(90,-.026,131,18,.05,100,6579300);for(let r=0;r<10;r++)e(82+r*1.75,.014,60.45,.85,.024,2.8,15065558)}var c1=Te(()=>{});function l1(e,t,n,i,s,r,a,o){let d=n-18,u=s-d,m=(d+s)/2,x=u/6,g=r+1.18;e(m,7.52,r-.08,u,.24,.22,11774617),e(m,10.62,r-.08,u,.98,.22,11774617);for(let p=0;p<=6;p++){let y=d+.18+p*(u-.36)/6;if(e(y,8.91,r+.59,.36,2.57,1.39,11774617),p===6)break;let b=y+(u-.36)/12;e(b,8.91,r,x-.27,2.59,.08,4605001),e(b,8.91,r+.075,.062,2.56,.08,14737368);for(let v of[8.47,9.31])e(b,v,r+.07,x-.28,.07,.09,14737368)}for(let p of[7.65,8.48,9.31,10.1])e(m,p,r+.76,u,.15,1.52,14209730),e(m,p,r+1.52,u,.1,.07,11905432);e(m,10.87,g-.24,u,1.38,.48,14209730);for(let p of[10.2,11.52])e(m,p,g,u,.105,.18,11774617);t("\u5BB6\u9F4A\u9AD8\u4E2D",m-n+2.28,10.86,g+.055,7.36,1.18,"#342064"),e(m,11.2,(a+g)/2,u,.23,g-a,14209730);let _=i-.05,w=-5.56;e((_+w)/2,12.97,(a+r)/2,w-_,3.74,r-a,11774617),e((_+w)/2,14.62,r,w-_+.16,.34,.54,14209730),e((_+w)/2,14.99,r-.13,w-_,.55,.27,11774617);for(let p of[_+.85,w-.85]){e(p,12.68,r+.03,1.11,1.96,.09,5525072);for(let y=-4;y<=4;y++)e(p+y*.133,12.68,r+.13,.032,1.97,.045,14737368);for(let y of[11.71,12.84,13.13,13.65])e(p,y,r+.13,1.12,.036,.044,14737368);for(let y of[-1,1])for(let b=0;b<=16;b++){let v=Math.PI*b/16;e(p+y*.26+.21*Math.cos(v),13.25+.31*Math.sin(v),r+.15,.05,.072,.041,14737368)}}e((w+s)/2,12.95,a-.15,s-w,3.7,.3,11774617);for(let p of[w,s-.17])e(p,12.95,(a+o)/2,.33,3.7,a-o,11774617);for(let p of[w+1.12,s-1.18]){e(p,12.65,a+.035,1.65,1.65,.09,4548212);for(let y of[-.82,0,.82])e(p+y,12.65,a+.1,.055,1.7,.067,14737368);for(let y of[11.82,13.48])e(p,y,a+.1,1.68,.053,.068,14737368)}for(let[p,y]of[[d+.94,_],[w,s]]){let b=Math.round((y-p)/.47);for(let v=0;v<b;v++)e(p+(v+.5)*(y-p)/b,14.46,a+.83,.145,.23,1.76,14209730);e((p+y)/2,14.71,a+.72,y-p,.18,1.64,14209730)}let A=(w+s)/2;e(A,12.58,a+.33,1.03,.11,.85,11774617),e(A,13,a+.37,.91,.74,.63,14737368);for(let p=0;p<8;p++)e(A-.07,12.75+p*.071,a+.7,.61,.032,.038,7567476)}var Uu=Te(()=>{});function f1(e,t,n,i,s,r){let a=(i-n)/10,o=[],c=[],l=[];function f(x,g,_,w){for(let[A,p,y]of[x,g,_])o.push(A,p,y),c.push((A-n)*14,p*14),l.push(...new jt(w).toArray())}for(let x of[-1,1]){let g=x>0?r:s;for(let _=0;_<=10;_++){let w=n+_*a;t(w,9.12,g,.09,11.45,.21,4470612);for(let A of[-.058,.058])t(w+A,9.12,g+x*.105,.029,11.45,.047,12699600);if(_!==10){for(let A=1;A<10;A++)t(w+A*a/10,9.1,g,.011,11.21,.012,11184305);for(let A=0;A<3;A++){let p=3.64+3.7*A;for(let T of[0,1.85,3.62])t(w+a/2,p+T,g+x*.1,a,.046,.165,10198953);let y=[w+.08,p,g+x*.14],b=[w+a-.08,p,g+x*.14],v=[b[0],p+3.62,b[2]],M=[y[0],p+3.62,y[2]],P=[(y[0]+b[0])/2,p+1.85,g+x*.4];if(t(w,p+.05,g+x*.22,.085,.13,.47,4866904),x>0){if(_<2)f(y,M,_===0?v:b,12502474),A===1&&f(b,v,_===0?y:M,9608355);else{for(let O=1;O<20;O++)t(w+O*a/20,p+1.81,g+x*.14,.014,3.62,.022,10199203);let T=(O,D)=>[O[0],Math.min(p+3.62,Math.max(p,D)),O[2]],C=4.15+.36*(_-2),R=11.54+.61*(_-2);if(p<R+.61&&p+3.62>C){let O=T(y,C),D=T(b,C+.36),W=T(v,R+.61),z=T(M,R),k=[P[0],(O[1]+D[1]+W[1]+z[1])/4,g+.18];f(O,D,k,10922683),f(z,k,W,11908803),f(O,k,z,9606310),f(D,W,k,10987702)}}continue}_<4||A===0||((_+A)%4===0?(f(y,M,P,13554394),f(P,b,v,11975879)):(_+A)%4!==1&&(f(y,b,P,13027788),f(M,P,v,14737112),f(y,P,M,11712447),f(b,v,P,10594224)))}}}for(let _=0;_<=100;_++)t((n+i)/2,3.5+_*.112,g,i-n,.01,.012,11184305)}let h=new an;h.setAttribute("position",new ee(o,3)),h.setAttribute("uv",new ee(c,2)),h.setAttribute("color",new ee(l,3)),h.computeVertexNormals();let d=document.createElement("canvas");d.width=d.height=32;let u=d.getContext("2d");u.fillStyle="white",u.fillRect(0,0,32,32),u.beginPath(),u.arc(16,16,11,0,Math.PI*2),u.fillStyle="black",u.fill();let m=new Qe(d);m.wrapS=m.wrapT=Vs,e.add(new St(h,new Ot({vertexColors:!0,side:qn,alphaMap:m,alphaTest:.56,roughness:.52})))}function h1(e,t,n){for(let r of[!1,!0]){let a=(m,x,g,_,w,A,p)=>r?e(t+3.78+g,x,n-4.75+m,A,w,_,p):e(t+m,x,n-4.75-g,_,w,A,p),o=r?1.84:0,c=r?3.62:7.64,l=r?13:29,f=(c-1.04)/l,h=3.04/13,d=.078,u=.134;for(let m of[-1,1])a(o+m*(c-.52)/2,9.25,.02,.52,18.5,.45,13223872);for(let m=0;m<5;m++){let x=m*3.7;a(o,x+.11,.025,c,.66,.46,13223872);for(let g=0;g<=13;g++)a(o,x+.44+g*h,-.05,c-.98,d,u,12104874),a(o,x+.44+g*h,.022,c-.98,d,.012,12959927);for(let g=0;g<=l;g++)a(o+(g-l/2)*f,x+1.96,-.05,d,3.04,u,12104874),a(o+(g-l/2)*f,x+1.96,.022,d,3.04,.012,12959927)}a(o,18.36,.02,c,.48,.46,13223872)}e(t+4.05,9.22,n-1.09,.09,18.44,.09,8750721);for(let r=0;r<10;r++)e(t+4,1+r*1.85,n-1.09,.2,.047,.14,6842470);e(t,19.96,n-2.22,7.72,3,5.21,13223872);for(let r=-1;r<=1;r++)e(t+r*2.25,19.89,n-4.86,.5,1.35,.13,5464944);e(t,21.51,n-2.22,7.93,.16,5.4,12959927)}function u1(e,t,n,i){function o(c,l,f,h,d,u){e(c,l,u,f,h,.08,4675672);for(let m=0;m<=d;m++)e(c-f/2+m*f/d,l,u+.06,.058,h,.085,13290179);for(let m of[-h/2,h/2])e(c,l+m,u+.06,f,.066,.09,13290179)}for(let c=0;c<3;c++){let l=n-3-6*c,f=l-2.69;e(f,3.68,i+1.69,.78,7.36,1.05,11907496),t(f,i+1.69,.78,1.05);for(let h=1;h<12;h++)e(f,.61*h,i+2.22,.78,.014,.01,7960435);if(e(f,6.97,i+1.06,.78,.68,2.19,11907496),e(l,7.2,i+1,6,.24,2.26,15131094),e(l,6.99,i+1.92,6,.61,.58,11907496),e(l,3.46,i+.99,6,.48,2.14,11907496),c===0?(o(l-1.85,1.97,1.44,2.28,2,i+.09),e(l-1.85,2.44,i+.16,1.44,.08,.11,13290179),e(l-1.85,.83,i+.19,1.5,.12,.42,11907496)):(o(l,1.97,5.16,2.28,6,i+.09),e(l,2.44,i+.16,5.22,.08,.11,13290179),e(l,.83,i+.19,5.35,.12,.42,11907496)),c===0){o(l,6.21,5.1,1.05,6,i+.1),e(l,4.69,i+.13,5.21,1.91,.25,11907496),e(l+.6,4.42,i+.56,1.12,.12,.82,5327205),e(l+.6,4.86,i+.54,.96,.75,.63,13290179);for(let h=0;h<8;h++)e(l+.55,4.61+h*.07,i+.87,.66,.029,.035,7501685)}else{o(l,5.21,5.3,2.91,5,i+.09),e(l,3.85,i+1.92,6,.39,.27,11907496);for(let h=0;h<=5;h++)e(l-2.6+1.04*h,4.4,i+1.92,.047,.88,.055,5327205);for(let h=0;h<4;h++)e(l,4.13+h*.22,i+1.92,5.4,.041,.062,5327205);e(l+.76,6.06,i+.54,1.05,.8,.71,13290179);for(let h=0;h<9;h++)e(l+.76,5.8+.064*h,i+.91,.78,.023,.034,6908257)}if(c!==0)for(let h=2;h<5;h++){let d=h*3.7;o(l,d+2,5.27,1.63,6,i+.1),e(l,d+3.42,i+.51,6,.47,1.14,11907496),e(f,d+1.85,i+.35,.63,3.7,.84,11907496),e(l,d+.58,i+.33,5.37,1.16,.69,11907496)}}for(let c of[11.1,14.8])o(n-3,c+2,5.31,1.69,5,i+.09),e(n-3,c+2.41,i+.16,5.31,.06,.09,13290179),e(n-3,c+3.43,i+.39,6,.44,.87,11907496);e(n-.28,3.68,i+1.62,1.26,7.36,1.21,11907496);for(let c=1;c<12;c++)e(n-.28,c*.6,i+2.23,1.26,.012,.015,7565161);e(n-.28,3.39,44.35,1.26,.48,3.22,11907496),t(n-.28,i+1.62,1.26,1.21),e(-8.43,7.21,44.87,4.53,.27,2.99,14538961),e(-8.43,6.97,46.04,4.53,.61,.58,11907496);for(let c of[-10.57,-6.66])e(c,6.97,45,.59,.61,2.64,11907496);e(-8.43,5.25,43.72,3.12,2.96,.19,9799297),o(-8.43,6.92,3.12,.36,4,43.72);for(let c=0;c<16;c++)for(let l=0;l<14;l++){let f=(c*7+l*3)%23<3;e(-9.88+c*.194,3.96+l*.2,43.82,.189,.195,.015,f?11511968:9865606)}for(let c=0;c<4;c++)e(-9.98,4.36+c*.61,44.14,.045,.045,.79,7038821);e(-8.43,3.45,43.92,3.4,.56,.61,11907496)}var d1=Te(()=>{Cn()});function p1(e,t){e(12.7,9.59,41.94,1.13,19.18,1.28,12038048),t(12.7,41.94,1.13,1.28),e(12.7-.58,9.59,41.94+.46,.044,19.18,.105,9144190);for(let c=1;c<=30;c++)e(12.7-.57,c*.62,41.94,.015,.012,1.27,9867141);e(16.93,9.24,45.13,.44,18.48,2.07,12038048),t(16.93,45.13,.44,2.07);for(let c of[2,3,4,5]){let l=3.7*c;e(16.71,l-.37,45.17,.44,.74,2.09,12038048),e(17.19,l-.38,46.18,1.35,.76,.35,12038048),e(14.98,l-.25,42.09,3.58,.14,4.29,13419958),e(14.98,l-.12,44.27,3.77,.25,.34,12038048),e(13.39,l-.13,42.32,.59,.26,4.19,12038048),e(12.83,l-.38,42.15,1.34,.76,.8,12038048)}for(let c=1;c<=5;c++){let l=c*3.7;if(e(14.1,l-.37,39.55,5.4,.64,.96,12038048),e(12.7,l-.4,40.7,.72,.72,3.08,12038048),e(12.23,l-.4,40.07,2.14,.72,.39,12038048),e(16.38,l-.25,35.62,.86,.49,7.64,12038048),c===1){e(14.77,l-.27,41.1,3.81,.54,2.94,12038048),e(14.77,l-.37,42.4,3.81,.74,.36,12038048),e(14.77,l+.21,42.47,3.8,.42,.18,12038048);for(let f of[.54,.79,1.04])e(14.77,l+f,42.47,3.8,.045,.055,13948110);for(let f=0;f<=5;f++)e(12.92+f*.73,l+.73,42.47,.055,.65,.055,13948110);continue}if(Nu(c)||e(14.96,l-.12,41.96,3.71,.24,4.86,13419958),e(13.39,l-.39,42.3,.58,.7,4.18,12038048),e(14.98,l-.39,44.18,3.76,.7,.51,12038048),e(15.07,l-.39,41.1,3.41,.69,.32,12038048),c!==5&&c===4){e(16.04,l+1.69,41.01,1.48,3.38,.22,12038048),e(13.39,l+.49,42.3,.24,.98,4.18,12038048),e(14.98,l+.49,44.26,3.76,.98,.24,12038048);continue}}e(13.36,18.54,42.51,.36,.26,3.7,12038048),e(14.98,18.54,44.22,3.45,.26,.28,12038048),e(16.56,3.6,41.53,.42,7.2,3.95,12038048),e(16.56,1.72,44.02,.42,3.44,1.22,12038048),e(16.56,5.45,44.56,.42,3.9,.18,12038048),e(16.56,3.75,44,.42,.62,1.15,12038048),e(16.68,5.61,43.97,.18,3.08,1.09,2565926);for(let c=0;c<=4;c++)e(16.56,5.61,43.47+c*.25,.1,3.12,.114,12038048);for(let c=0;c<=12;c++)e(16.56,4.06+c*.26,43.97,.1,.117,1.1,12038048);e(16.33,1.59,43.91,.09,3.07,1.05,5263183),e(16.24,1.31,43.91,.12,2.48,1,12959409);for(let c=0;c<12;c++)e(16.16,1.32+c*.098,43.91,.062,.043,.95,8749686);for(let c of[43.47,44.36])e(16.15,.73,c,.055,1.03,.04,6776416);e(16.09,2.88,43.35,.28,.26,.36,13419958),e(15.94,2.88,43.35,.04,.16,.21,6776416),e(16.15,1.41,41.98,.15,.88,1.64,8414793),e(16.04,1.41,41.98,.085,.76,1.53,14865327),e(15.9,.15,43.14,.96,.3,2.72,6776416),t(15.9,43.14,.96,2.72),e(16.19,2.91,43.26,.086,1.27,.055,6776416),e(16.19,3.48,42.86,.086,.06,.84,6776416);for(let c of[35.8,37.37,38.94]){e(15.31,.74,c,.73,.064,1.46,13419958);for(let l of[-.27,.27])for(let f of[-.58,.58])e(15.31+l,.37,c+f,.041,.74,.04,6776416);t(15.31,c,.73,1.46)}for(let c=2;c<5;c++){let l=3.7*c;if(c===2){e(16.68,l+1.76,(39.765+dn.wall)/2,.24,3.52,dn.wall-39.765,12038048),e(16.53,l+2.17,41.32,.08,1.07,1.78,5792354);for(let h=0;h<4;h++)e(16.46,l+2.17,40.43+h*.59,.054,1.11,.052,13419958);continue}if(e(16.68,l+1.76,42.04,.24,3.52,4.55,12038048),c!==4){e(16.53,l+2.17,41.87,.08,1.07,2.03,5792354);for(let f=0;f<4;f++)e(16.46,l+2.17,40.86+f*.67,.054,1.11,.052,13419958)}}}var m1=Te(()=>{Ja()});function Fu(e,t){return e===-2&&t>0?1.91:e===-1&&t<0?.94:e===0&&t>0?.36:0}function Is(e,t,n){let{lower:i,upper:s,mid:r,total:a,rise:o}=x1.get(e),c=t>0?i:s,l=Fu(e,t),f=Math.max(0,Math.ceil(c*(n-l)/(Jn-l))),h=n<Jn?t>0?f:a-f:i+Math.max(0,Math.min(r,Math.ceil(r*(Sn-t)/(2*Sn))));return Rn(e)+h*o}function Mf(e,t,n,i){if(i<0)return t===null?null:{deck:t+(n<0?1:0),active:null};if(i>tn-.45||Math.abs(n)>Je+.62||i<Jn+.38&&Math.abs(n)<Je-.61)return!1;if(t===null){let s=e-(n<0?1:0);return i>.26||!Ou.includes(s)?!1:{deck:e,active:s}}return{deck:e,active:t}}function S_(e,t){let n=new Ot({color:12370885,metalness:.32,roughness:.31});function i(s,r=.032){let a=new ho(s.map(([o,c,l])=>new V(Le+o,c,Yt-l)));t.add(new St(new xr(a,s.length*6,r,8,!1),n))}for(let s of Ou){let r=s===-2?Ki:10262928,a=s===-2?7498083:7894638,{lower:o,upper:c,mid:l,rise:f}=x1.get(s),h=2*Sn/l,d=(Jn+tn)/2;e(-Je,Rn(s+1)+.017,-.17,2.02,.02,.34,13881024);for(let u of[1,-1]){let m=u>0?o:c,x=u*Je,g=Fu(s,u),_=(Jn-g)/m;if(s===-2&&u>0&&e(x,Rn(s)-.12,g/2,2.02,.24,g,r),g&&s!==-2&&(e(x,-.096,g/2,2.02,.2,g,r),u<0)){e(x,.006,.66,1.38,.012,.31,12622932);for(let A=-10;A<=10;A++)for(let p=-2;p<=2;p++)e(x+A*.063,.016,.66+p*.058,.027,.009,.027,14202982)}for(let A=0;A<m;A++){let p=g+(A+.5)*_,y=Is(s,x,p);e(x,y-.115,p,2.02,.23,_,r),e(x,y-.004,p-u*(_/2-.035),2,.012,.034,a)}let w=3.73-Sn;e(u*(Sn+w/2),Is(s,x,d)-.115,d,w,.23,tn-Jn,r)}for(let u=0;u<l;u++){let m=Sn-(u+.5)*h,x=Is(s,m,d);e(m,x-.115,d,h,.23,tn-Jn,r),e(m+h/2-.035,x-.004,d,.034,.012,tn-Jn-.02,a)}for(let u of[!0,!1]){let m=u?3.59:1.84,x=u?tn-.23:Jn+.13,g=Rn(s)+.92,_=Rn(s+1)+.92,w=g+o*f,A=_-c*f;for(let p of[1,-1]){let y=p>0?g:_,b=p>0?w:A,v=p>0?o:c,M=Fu(s,p),P=(Jn-M)/v,T=y+p*f*.25,C=M>.6?[[p*m,T,.36],[p*m,T,.65]]:[],R=u&&s<0,O=s===-2&&(p>0?u:!u),D=O?[[p*m,T-.13,1.22],[p*m,T,1.16]]:[[p*m,T-.14,.31],[p*m,T-.2,.19],[p*m,T-.13,.105],[p*m,T,.14],...C],W=O&&p<0?[[p*m,y-3.5*f,1.28]]:[[p*m,T,Math.max(.18,M)],[p*m,y+p*f,M+P]];if(O&&p<0)for(let z of D)z[1]-=3*f;if(i([...D,...W,[p*m,b-p*f*.5,Jn-.18],[p*m,b,Jn],...R?[[p*m,b,Jn+.32],[p*m,b,x-.12],[p*(m-.12),b,x],[p*(m-.38),b,x],[p*(Sn+.26),b,x],[p*Sn,b,x]]:[[p*m,b-.14,Jn+.06]]]),R){for(let z of[Jn+.4,x-.25])i([[p*3.73,b-.11,z],[p*m,b-.11,z],[p*m,b,z]],.018);for(let z of s===-2&&p<0?[1.72]:[1.72,2.54,3.23])i([[p*z,b-.12,tn+.04],[p*z,b-.12,x],[p*z,b,x]],.018)}if(s===-2&&p>0)for(let z of[.42,1.38])O&&z<1.1||i([[p*(u?3.73:1.7),y-.11,z],[p*m,y-.11,z],[p*m,y,z]],.018);for(let z=0;z<v;z+=3){let k=M+(z+.5)*P,F=y+p*(z+.5)*f;if(!(O&&k<1.1))if(u&&s>=0&&k>1.22)i([[p*m,Is(s,p*m,k),k],[p*m,F,k]],.021);else{let U=p*(u?3.73:1.7);i([[U,F-.1,k],[p*m,F-.1,k],[p*m,F,k]],.019),e(U,F-.1,k,.048,.086,.086,7435379)}}}u&&s<0?i([[Sn,w,x],[0,(w+A)/2,x],[-Sn,A,x]]):i([[Sn+.08,w-.14,x],[Sn+.08,w,x],[Sn,w,x],[0,(w+A)/2,x],[-Sn,A,x],[-Sn-.08,A,x],[-Sn-.08,A-.14,x]]);for(let p of[-Sn,0,Sn]){let y=(w+A)/2-p*(A-w)/(2*Sn);u&&s>=0?i([[p,Is(s,p,x),x],[p,y,x]],.021):i([[p,y-.1,u?tn+.05:Jn-.04],[p,y-.1,x],[p,y,x]],.02)}}}}function w_(e){for(let t of[-2,-1,0,1,2,3,4]){let n=t<0?15131355:10262928,i=Rn(t),s=(Rn(t+1)??18.5)-i,r=(o,c,l,f,h,d,u)=>e(o,i+c,l,f,h,d,u);r(0,s/2,1.29,3.42,s,2.44,n);for(let o of[-1,1]){if(r(o*.293,1.12,.006,.58,2.24,.09,t<0?3316157:7852517),r(o*.294,1.47,-.043,t<0?.235:.18,t<0?.98:.82,.02,1653054),r(o*.636,1.15,-.005,.08,2.3,.14,7633275),t>=1&&o===1){r(3.78,.34,.68,.16,.68,1.36,n);for(let c=0;c<3;c++)r(3.78,.76+c*.2,.68,.045,.046,1.36,6641547);for(let c=0;c<3;c++)r(3.78,1,.12+c*.58,.05,.65,.05,6641547)}else if(o===1&&t===0)r(3.78,s/2,.61,.15,s,1.22,n);else if(t===0){r(-3.78,s/2,.63,.15,s,1.26,n);let c=tn-1.26,l=c/14,f=.089;r(-3.78,.019,1.26+c/2,.16,.038,c,n);for(let h=0;h<=14;h++){let d=1.26+h*l;r(-3.78,1.85,d,.15,3.7,f,n),r(-3.703,1.85,d,.008,3.7,.009,7433577)}for(let h=0;h<=15;h++){let d=.04+h*.241;r(-3.78,d,1.26+c/2,.15,f,c,n),r(-3.702,d,1.26+c/2,.009,.008,c,7433577)}}else if(t===4){for(let c=0;c<11;c++)r(o*3.78,.14+c*.34,2.39,.15,.11,4.78,n);for(let c=0;c<=14;c++)r(o*3.78,s/2,c*.34,.15,s,.11,n)}else if(t>0){r(o*3.78,s/2,1.49,.12,s,2.98,n);for(let c=0;c<11;c++)r(o*3.78,.14+c*.34,3.87,.15,.11,1.78,12434096);for(let c=0;c<6;c++)r(o*3.78,s/2,3+c*.34,.15,s,.11,12434096)}else r(o*3.78,s/2,2.39,.12,s,4.78,n);(t!==-2||o>0)&&r(o*2.72,s-.22,.09,2.06,.44,.18,n)}if(t===0){for(let o of[-1,1])for(let c of[-1,1]){r(o*Je+c*.97,1.44,.02,.06,2.88,.105,10789019);for(let l=1;l<=4;l++)r(o*Je+c*.986,l*.62,.63,.048,.012,1.22,7630697)}r(3.678,1.28,.46,.055,.17,.13,14735298),r(3.678,1.28,.62,.055,.09,.12,14207401),r(-1.13,1.11,-.085,.54,.53,.08,14149811),r(-1.13,1.11,-.14,.23,.16,.03,5869688)}r(0,2.28,-.005,1.36,.08,.16,7633275),r(.83,1.19,-.025,.14,.65,.12,11646651),r(0,.016,-.067,1.33,.032,.19,7830397);for(let o of[-1,1]){r(o*1.66,s/2,-.037,.11,s,.18,n),r(o*2.72,s-.54,.04,2.01,.2,.35,n);for(let c=0;c<4;c++)r(o*1.16,.68+c*.69,-.004,1,.008,.16,7828846)}for(let o of[1.06,1.17])r(.83,o,-.093,.076,.072,.012,5592914);r(.83,1.28,-.09,.07,.07,.03,15394778),r(t===0||t===4?1.31:-1.04,1.82,-.02,.47,.78,.08,4867447);for(let o=0;o<5;o++)r(t===0||t===4?1.31:-1.04,2.05-o*.1,-.067,.35,.016,.017,13025758);r(.73,1.65,-.01,.26,.34,.09,5329492);let a=["cdefg","bc","abged","abgcd","fgbc","afgcd"][t+1];if(t!==-2)for(let[o,c,l]of[["a",0,1],["g",0,0],["d",0,-1],["b",1,.5],["c",1,-.5],["f",-1,.5],["e",-1,-.5]])a.includes(o)&&r(.73+c*.068,1.65+l*.118,-.062,c?.02:.14,c?.12:.02,.012,15658700);if(t<0){for(let o of[-1,1])if(r(o*1.18,1.24,-.104,1,2.48,.045,15131355),!(t===-2&&o===-1)){for(let c of[-.91,.91])r(o*Je+c,1.15,-.04,.09,2.3,.12,3356217);r(o*Je,2.32,-.04,1.91,.09,.12,3356217),r(o*Je,2.49,-.053,.49,.15,.13,14153934)}if(t===-1){r(1.25,1.78,-.14,.47,.265,.04,2703958);for(let[o,c,l,f]of[[1.09,1.78,.021,.19],[1.19,1.78,.02,.16],[1.14,1.865,.105,.02],[1.14,1.78,.105,.02],[1.14,1.695,.105,.02],[1.33,1.78,.023,.19],[1.307,1.857,.045,.018]])r(o,c,-.164,l,f,.012,14872050);r(-1.59,1.58,-.22,.12,.36,.14,10364710),r(-1.59,1.81,-.22,.08,.1,.09,3420725),r(-1.59,1.57,-.295,.102,.16,.018,15262669),r(-1.31,1.13,-.19,.029,.22,.028,5854542),r(-1.31,1.83,-.19,.035,.41,.035,8552052);for(let o=0;o<5;o++)r(-1.31,1.35+o*.038,-.267,.155,.013,.01,6510928);r(0,.008,-.48,1.36,.016,.42,12102290);for(let o=-9;o<=9;o++)for(let c=-2;c<=2;c++)r(o*.066,.019,-.48+c*.071,.025,.008,.025,14011054)}if(t===-2){for(let o of[-1,1])r(o*1.19,1.39,-.245,1,2.78,.26,n);r(0,2.555,-.245,1.4,.51,.26,n),r(-1.37,1.44,-.447,.218,.34,.15,11184289),r(-1.37,2.18,-.415,.03,1.17,.039,7039847),r(-1.37,1.19,-.44,.03,.2,.04,7039847),r(-.96,1.47,-.389,.354,.157,.035,3290428);for(let[o,c]of["abcdefg","abged"].entries())for(let[l,f,h]of[["a",0,1],["g",0,0],["d",0,-1],["b",1,.5],["c",1,-.5],["e",-1,-.5],["f",-1,.5]])c.includes(l)&&r(-1.025+o*.138+f*.039,1.47+h*.056,-.412,f?.012:.084,f?.055:.01,.01,15132381);r(.86,1.36,-.396,.147,.88,.05,4802889),r(.86,1.636,-.43,.11,.026,.03,11872041);for(let o of[1.1,1.22])r(.86,o,-.43,.07,.07,.027,12368568);r(.88,2.03,-.39,.235,.236,.04,3688567),r(0,2.81,-.43,7.59,.065,.066,7500403)}else{r(-1.32,1.43,-.19,.28,.42,.14,13086085),r(-1.48,1.45,-.27,.07,.39,.09,5263697),r(-.87,1.64,-.151,.3,.21,.045,4412263),r(.91,1.42,-.155,.14,.67,.058,7829621);for(let o=0;o<4;o++)r(.91,1.22+.11*o,-.195,.072,.056,.025,o?14539195:13780293)}}if(t===-2){let o=Is(t,-Je,.1)-i-.23;r(-Je,o/2,.1,2.06,o,.18,n)}if(t===4&&(r(-Je,3.27,.08,2.06,.44,.22,n),r(0,3.44,2.38,7.68,.28,4.84,n),r(-1.34,1.39,-.04,.14,.42,.1,15261899),r(-1.34,1.44,-.11,.082,.085,.046,9845040)),t===4)for(let o=0;o<M_;o++)r(Je,.185*o+.0925,.15+o*.3,1.99,.185,.3,12434096),r(Je,.185*(o+1),.035+o*.3,1.99,.013,.042,5723987)}}function _1(e,t,n){let i=(o,c,l,f,h,d,u)=>e(Le+o,c,Yt-l,f,h,d,u);S_(i,t),w_(i);let s=n();s.rotation.y=-Math.PI/2,s.position.set(Le,Rn(-2),Yt+6),t.add(s),i(0,-4.65,tn+.11,7.7,3.1,.12,15131355);let r=Is(-2,-Je,tn-.4)+.065;i(-Je,r+.67,tn-.125,1.72,1.34,.06,4213059);for(let o of[-1,0,1])i(-Je+o*.85,r+.67,tn-.16,.043,1.37,.04,12500145),i(-Je,r+.67+o*.67,tn-.16,1.74,.04,.04,12500145);i(-Je,r-.03,tn-.15,1.78,.06,.19,12368560),i(Je,-3.915,tn-.025,1.52,.83,.05,6909808);for(let o of[-.76,0,.76])i(Je+o,-3.915,tn-.064,.038,.85,.05,11250602);i(Je,-4.354,tn-.065,1.62,.058,.148,12500148);let a=Rn(-2);i(Je,a+.002,1.42,1.39,.004,.34,wu);for(let o of[-1,1])i(Je+o*.99,a+.045,.955,.025,.09,1.91,9011319);i(3.57,a+1.1,.53,.055,2.2,1.02,3424067),i(3.49,a+.028,.92,.115,.055,.24,8542539),i(-1.87,Rn(-1)+1.1,.53,.055,2.2,1.02,3424067),i(0,-1.55,tn+.11,7.7,3.1,.12,15131355),i(0,-1.4,tn-.045,7.53,3.54,.06,15131355),i(-Je,.008,-.02,1.88,.016,.065,11908786),i(0,18.43,2.38,7.68,.22,4.84,10262928);for(let o=-2;o<4;o++){let c=(Rn(o)+Rn(o+1))/2;i(0,c+2.25,tn-.18,1.38,.08,.09,16775133);for(let l of[-.54,.54])i(l,c+2.25,tn-.085,.07,.11,.12,8421241)}}function y1(e,t,n,i,s,r,a,o){let c=t-s/2,l=t+s/2,f=i-a/2,h=i+a/2,d=Math.max(c,Le-$a),u=Math.min(l,Le+$a),m=Math.max(f,Yt-tn),x=Math.min(h,Yt);if(d>=u||m>=x)return e(t,n,i,s,r,a,o);c<d&&e((c+d)/2,n,i,d-c,r,a,o),u<l&&e((u+l)/2,n,i,l-u,r,a,o),f<m&&e((d+u)/2,n,(m+f)/2,u-d,r,m-f,o),x<h&&e((d+u)/2,n,(x+h)/2,u-d,r,h-x,o)}var v_,Rn,vf,M_,Jn,tn,Sn,Je,$a,g1,Ou,x1,Le,Yt,Bu=Te(()=>{bo();Cn();v_=[-6.2,-3.1,0,3.7,7.4,11.1,14.8],Rn=e=>v_[e+2],vf=e=>e<0?"B"+-e:e+1+"F",M_=10,Jn=2.55,tn=4.75,Sn=1.36,Je=2.72,$a=3.76,g1=tn,Ou=[-2,-1,0,1,2,3],x1=new Map(Ou.map(e=>{let t=e===-2?2:e===-1?6:7,n=e===-2?7:t,i=e===-2?10:t+1,s=t+n+i;return[e,{lower:t,upper:n,mid:i,total:s,rise:(Rn(e+1)-Rn(e))/s}]}));Le=-3.56,Yt=34.8});function v1(e,t,n){let i=document.createElement("canvas");i.width=1024,i.height=350;let s=i.getContext("2d");s.fillStyle="#eae7dc",s.fillRect(0,0,1024,350),s.fillStyle="#643862",s.fillRect(0,0,1024,92),s.fillStyle="#fcf7ed",s.font="bold 30px sans-serif",s.fillText("\u570B\u7ACB\u81FA\u5357\u5BB6\u9F4A\u9AD8\u7D1A\u4E2D\u7B49\u5B78\u6821",70,46);for(let o=0;o<11;o++)s.fillRect(24+o*91,72,51,5);s.fillStyle="#76547e",s.font="bold 38px sans-serif",s.fillText("TIMELINE",19,315);for(let o=0;o<9;o++){let c=213+o*89,l=54+o%3*15;s.fillStyle=o%3?"#716f66":"#999486",s.fillRect(c,111,71,l),s.fillStyle="#766e66";for(let f=0;f<5+o%4;f++)s.fillRect(c,125+l+f*10,f===4?39:68,3)}let r=new Qe(i);r.colorSpace=Pe;let a=new St(new je(3.33,1.14),new Ot({map:r}));a.rotation.y=Math.PI,a.position.set(-1.61,t+1.64,n-.119),e.add(a)}var M1=Te(()=>{Cn()});function S1(e,t){e(-4.7,1.68,t+.12,9.98,3.36,.24,10920344);for(let i of[-7.41,-5.13])e(i,1.65,t-.05,.26,3.3,.34,9867142);for(let i=0;i<27;i++)e(-7.23+i*.074,1.49,t-.057,.075,2.94,.055,i%2?12101274:10061946);for(let i of[-7.25,-6.26,-5.27])e(i,1.5,t-.12,.082,3,.098,13947334);for(let i of[.08,1.13,2.06,2.97])e(-6.26,i,t-.12,2.05,.088,.105,13947334);e(-5.79,1.64,t-.19,.29,.42,.014,14936027),e(-4.17,2.14,t-.03,1.52,1.04,.065,8881532);for(let i of[-4.94,-4.17,-3.4])e(i,2.14,t-.081,.05,1.08,.058,13947334);for(let i of[1.61,2.67])e(-4.17,i,t-.081,1.6,.054,.058,13947334);e(-.24,2.38,t-.05,.83,.76,.08,6517888);for(let i of[-.64,-.24,.16])e(i,2.38,t-.11,.05,.82,.066,13947334);for(let i of[-2.02,-1.69])e(i,2.44,t-.11,.14,.14,.19,13023388);e(-1.84,1.61,t-.07,2.97,1.16,.13,8543813),e(-1.84,1.61,t-.15,2.84,1.03,.036,12626566);for(let i=0;i<7;i++){let s=-3.02+i*.39;e(s,1.62,t-.18,.36,.92,.012,i%2?15460051:13818327),e(s,1.96,t-.19,.31,.13,.01,i%3?11424076:6587767);for(let r=0;r<6;r++)e(s,1.31+r*.1,t-.19,.26,.018,.01,7895928)}for(let i of[-4.01,-3.34]){e(i,.16,t-.39,.65,.068,.63,8948876);for(let s of[-1,1])e(i+s*.27,.08,t-.39,.06,.16,.55,6909549);for(let s=0;s<6;s++)e(i,.2,t-.63+s*.092,.6,.014,.038,5396822)}}function w1(e,t,n,i){let o=-5.56;e(-4.95,.008,38.87,10.46,.016,8.12,5658199);for(let f=0;f<20;f++)e(-4.95,.019,34.92+f*.41,10.46,.005,.012,7960951);for(let f=0;f<25;f++)e(-9.96+f*.41,.019,38.87,.012,.005,8.12,7960951);for(let f of[36.84,39.37,41.78])e(-3.22,3.17,f,1.25,.064,.13,16774364);e(-4.94,3.12,t-.24,10.63,.58,.49,11314843);for(let f of[o,.04,-9.9])e(f,1.7,t-.27,.49,3.4,.53,11314843),e(f,3.18,38.91,.43,.48,7.9,11314843);e(-7.84,.54,t-.14,4.5,1.08,.28,11314843),e(-2.74,.21,t-.14,5.61,.42,.28,11314843);for(let f of[.51,.79,1.11,1.35])e(-2.74,f,t-.14,5.61,.045,.052,6575222);for(let f=0;f<9;f++)e(-5.3+f*.64,.88,t-.14,.039,.93,.045,6575222);e(.17,.52,41.06,.29,1.04,3.82,11314843),e(-8.79,1.67,39.52,.19,3.34,6.22,11314843);let c=new Ot({color:11719897,transparent:!0,opacity:.24,roughness:.12,side:qn,depthWrite:!1}),l=new je(2.26,2.28);for(let f of[37.74,40.31]){let h=new St(l,c);h.rotation.y=Math.PI/2,h.position.set(-7.85,i+1.445,f),n.add(h),e(-8.65,1.44,f,.12,2.33,2.31,5599348);for(let d of[.28,2.61])e(-8.29,d,f,.85,.08,2.37,14539988);for(let d of[-1,1])e(-8.29,1.44,f+d*1.14,.85,2.32,.067,14539988);for(let d=0;d<10;d++)e(-8.24,.41+d%3*.031,f-.95+d*.21,.21,.18,.18,[5728589,10766402,14137186][d%3]);for(let d of[-1,1])e(-8.52,1.36,f+d*.46,.13,1.44,.63,3621707),e(-8.51,2.15,f+d*.46,.14,.18,.36,12105902);e(-7.89,1.44,f,.042,2.31,.041,14539988)}e(-8.79,1.67,36.11,.19,3.34,.62,11314843),e(-8.62,1.17,36.17,.15,.77,.75,14539988),e(-8.53,1.17,36.17,.05,.67,.65,7571081),e(-8.62,1.79,36.03,.15,.52,.36,14737104),e(-8.91,.76,35.89,.1,1.52,.1,10763832);for(let f of[.63,.76])e(-8.91,f,35.89,.18,.08,.18,9580082);for(let f=0;f<6;f++)e(-10.17-f*.84,.05,32.29,.064,.009,1.04,[13873990,10763336,13727825][f%3]);e(-9.02,.59,31.66,2.56,1.18,.17,11314843),e(-9.02,1.2,31.66,2.57,.062,.21,11314843),e(-8.5,.49,36.18,.21,.72,.2,10433588)}var b1=Te(()=>{Uu();Cn()});function Cr(e,t,n,i=0){e(t,i+.14,n,.29,.28,.27,9652021),e(t,i+.27,n,.34,.06,.32,11822156);for(let s=0;s<8;s++)e(t+.12*Math.cos(s*2.4),i+.36+s%3*.067,n+.11*Math.sin(s*2.4),.104,.13+s*.019,.09,s%2?4813891:7508299)}function Rr(e,t,n,i,s,r,a){e(t,r,n,i,.064,s,a);for(let o of[-1,1])for(let c of[-1,1])e(t+o*(i/2-.065),r/2,n+c*(s/2-.065),.039,r,.039,re)}function Sf(e,t,n,i){Rr(e,t,n,.44,.43,.435,11441780);for(let s of[-1,1])e(t+s*.19,.62,n+i*.2,.024,.52,.025,re);e(t,.75,n+i*.2,.42,.21,.032,11968380)}function zu(e){return e<=-49?.416:.076}function T1(e,t){for(let c=0;c<121;c++){let l=c<40?.475:.48148148148148145,f=c<40?-68+(c+.5)*l:-49+(c-39.5)*l,h=zu(f);e(f,h/2-.002,50.3,l,h-.004,5.76,12876892);for(let d=0;d<24;d++)e(f-l/2+d%2*l/2,h,47.54+d*.24,.009,.005,.233,12949630);if(c<40?c%3===0:(c-40)%3===0){let d=Math.min(3,(c<40?40:121)-c)*l;for(let u=0;u<=24;u++)e(f+(d-l)/2,h+.001,47.42+u*.24,d,.004,.009,12420457)}}e(-26.8,.064,53.5,33.6,.075,.64,_n),e(-26.8,.06,55.34,33.6,.1,2.87,6378302),e(-26.8,.11,53.87,33.6,.18,.14,11840931);for(let c=6;c<40;c++){let l=-49.5+c;if(e(l,.105,53.5,.016,.008,.63,re),c%4===0)for(let f=0;f<12;f++)e(l+f*.036,.109,53.52,.018,.008,.39,re);for(let f=0;f<3;f++)e(l+f*.32,.22+c%4*.035,56.6,.36,.41,.64,f?4875582:6848071)}e(-54.8,.034,54.33,22.4,.072,2.3,12434096),e(-72.45,.033,55.5,12.9,.072,2.22,12434096),e(-79.63,.033,52.66,1.45,.072,7.88,12434096);function i(c,l,f,h,d){e(c,d/2,l,f,d,h,12434096),e(c,d+.025,l,f+.036,.05,h+.036,11973286),t(c,l,f,h)}e(-48.77,.05,50.39,.46,.06,5.97,12434096),e(-57.5,.211,53,17,.422,.4,_n),e(-49.1,.211,50.13,.22,.422,5.52,_n),t(-57.5,53.08,17,.18),t(-49.1,50.13,.2,5.52),i(-57.1,53.045,6.2,.22,1.08),e(-57.1,.56,52.55,6.2,.3,.77,5721151);for(let c=0;c<17;c++){let l=-60+c*.36;e(l,.91+c%3*.045,52.58,.39,.54,.68,c%2?5534524:4547381);for(let f=0;f<3;f++)e(l+.11*Math.sin(c+f),1.19+.12*Math.cos(c*f),52.73+.18*Math.cos(c+f),.14,.17,.13,f===1&&c%3===0?11757962:7508557)}t(-57.1,52.55,6.2,.77),e(-55.4,3.53,49.22,13,.32,5.48,_n),e(-55.4,3.23,51.72,13,.51,.48,8748918);for(let c of[-49.28,-55.25,-61.42]){e(c,1.75,51.72,.51,3.5,.51,_n),e(c,3.16,49.07,.51,.46,5.4,_n);for(let l=1;l<6;l++)e(c,.54*l,51.72,.516,.013,.516,7959919);t(c,51.72,.51,.51)}for(let c of[-52.15,-58.25]){e(c,3.31,49.45,1.22,.085,.23,we);for(let l of[0,.16])e(c,3.1,51.21+l,5.96,.085,.085,re)}for(let c of[-53.22,-52.66]){for(let l of[.52,1.09])e(c,l,50.77,.54,.065,.45,7440009);for(let l of[-.23,.23])e(c+l,.8,50.77,.049,.57,.45,5465705);t(c,50.77,.54,.45)}Cr(e,-49.66,51.52,.416),Cr(e,-54.41,51.82,.416),i(-66.38,53.63,.24,1.2,.96),i(-71.44,54.21,10.36,.22,.31),e(-71.45,.26,53.45,10.34,.26,1.3,5785657);for(let c=0;c<36;c++){let l=-76.44+c*.286;for(let f=0;f<3;f++)e(l,.49+Math.sin(c+f)*.052,53.07+f*.354,.35,.35,.39,[4612163,5466952,6849097][(c+f)%3])}t(-71.45,53.45,10.34,1.3),i(-57.39,55.41,17.1,.19,.42);for(let c=0;c<46;c++)e(-49.04-c*.37,1.22,55.42,.245,1.6,.39,_n);e(-57.39,.18,55.19,17.1,.038,.04,re),e(-57.39,.249,55.19,17.1,.034,.037,re),i(-65.89,56.13,.2,1.6,.92),i(-72.2,56.86,12.7,.22,.4),e(-54.8,.065,56.58,22.4,.12,1.93,6378302);for(let c=0;c<22;c++)e(-65.4+c*.68,.38,56.15,.74,.62,.86,5531978);for(let c=0;c<=28;c++)e(-48.56+c*.176,.99,55.39,.056,1.98,.083,3422525);t(-46.1,55.39,4.96,.09),e(-46.1,1.96,55.39,4.96,.085,.09,3422525),e(-46.1,1.4,55.32,1.74,.22,.038,15449669);for(let c=0;c<7;c++){let l=-17.5-6.55*c;e(l,1.78,46.12,.69,3.56,.85,10262928);for(let h=1;h<7;h++)e(l,.5*h,46.12,.694,.014,.854,8420985);t(l,46.12,.69,.85),e(l-3.275,3.42,45.38,6.55,.39,2.36,_n);let f=l-3.275;e(f,1.64,44.47,6.55,3.28,.37,_n),e(f,1.95,44.68,5.82,2.12,.05,6517888);for(let h=0;h<=6;h++)e(f-2.91+h*.97,1.95,44.734,.06,2.18,.066,we);for(let h of[.86,2.37,3.03])e(f,h,44.735,5.87,.074,.085,we);if(c===0||c===3||c===5){e(f,1.21,44.8,1.91,2.33,.13,5398106);for(let h=-1;h<=1;h++)e(f+h*.94,1.21,44.89,.066,2.39,.07,we);for(let h of[-1,1])e(f+h*.1,1.09,44.97,.039,.35,.047,re)}}let s=new ae(1,1,1,24).rotateX(Math.PI/2);for(let[c,l,f]of[[-20,44.98,2.27],[-30,45.15,.12],[-33.2,45.14,.99],[-34.42,45.14,.99],[-41,45.12,.14],[-42.4,45.12,.14],[-51,45.12,.14],[-52.4,45.12,.14]]){e(c,f+.47,l,1.16,.88,.57,we),e(c-.1,f+.46,l+.294,.366,.366,.023,re,s);for(let h=-7;h<=7;h++)e(c-.1,f+.46+h*.046,l+.312,.752,.011,.018,we);e(c-.1,f+.46,l+.331,.082,.082,.024,we,s),e(c+.47,f+.68,l+.293,.104,.052,.029,6323351),e(c+.55,f+.91,l-.12,.047,1.02,.049,we);for(let h of[-1,1])e(c+h*.4,f,l,.075,.094,.77,re);f<1.8&&t(c,l,1.18,.78)}e(-29,1.12,45.67,.84,2.18,.57,12369336);for(let c=0;c<4;c++)e(-28.62+c*.11,1.02,46.01,.041,1.85,.045,c%2?re:9982021);let r=new ae(1,1,1,20).rotateZ(Math.PI/2),a=new fs(1,16,10);for(let c of[-18.5,-19.5,-22,-23,-29.8]){let l=c===-29.8?11743283:c===-22?we:4277059;for(let f of[46.76,47.94])e(c,.32,f,.154,.241,.241,2368551,r),e(c,.32,f,.166,.148,.148,re,r);e(c,.41,47.34,.43,.105,1.34,re),e(c,.61,46.98,.305,.244,.59,l,a),e(c,.81,47.01,.282,.116,.47,3420729,a),e(c,.77,47.8,.247,.411,.18,l,a),e(c,1.12,47.88,.73,.065,.08,re),e(c,1.1,47.9,.24,.146,.156,l,a),e(c,1.11,48.028,.162,.079,.044,we,a);for(let f of[-1,1])e(c+f*.32,1.23,47.91,.022,.24,.022,re),e(c+f*.32,1.35,47.91,.091,.047,.039,re,a);t(c,47.34,.62,1.7)}let o=new ii(.33,.024,6,24).rotateY(Math.PI/2);for(let c of[-50,-50.71]){for(let l of[46.84,47.95]){e(c,.43,l,1,1,1,3356213,o);for(let f=0;f<6;f++)e(c,.43,l,.009,.648,.009,re)[0].makeRotationX(f*Math.PI/6).scale(new V(.009,.648,.009)).setPosition(c,.43,l)}for(let[l,f,h,d]of[[47.14,.43,0,.6],[47.02,.68,-.94,.62],[47.41,.89,0,.64],[47.3,.69,1.22,.63],[47.58,.66,-.91,.61],[47.83,.78,1.24,.75]])e(c,f,l,.035,.035,d,4805462)[0].makeRotationX(h).scale(new V(.035,.035,d)).setPosition(c,f,l);e(c,1.135,47.71,.56,.038,.04,re),e(c,.99,47.2,.187,.064,.21,re),t(c,47.4,.58,1.86)}}function E1(e){e(-10.19,1.7,37.69,.22,3.4,5.92,_n),e(-10.05,1.67,37.52,.06,.95,2.67,14538175),e(-10,1.67,37.52,.052,.85,2.56,10041674);for(let t=0;t<3;t++)e(-9.967,1.48+t*.17,37.52,.012,.033,2.13,15391679);for(let t of[-8.71,-6.66]){Rr(e,t,39.49,.86,1.41,.77,9848658);for(let n of[-.36,.36])e(t+n,.31,39.49,.045,.05,1.31,8799052);Sf(e,t,38.52,-1)}for(let t of[-8.02,-7.42])Rr(e,t,39.49,.51,1.36,.42,4802377);Rr(e,-9.6,38.45,.57,.99,.22,Bi);for(let t of[-9.83,-9.37])e(t,.54,38.92,.044,.72,.04,re);e(-9.6,.9,38.92,.5,.044,.04,re);for(let t of[-9.8,-9.4])for(let n of[38.06,38.84])e(t,.085,n,.08,.17,.15,3683895);for(let t=0;t<5;t++)for(let n=0;n<7;n++){let i=-9.73+n*.45,s=.4+t*.48;e(i,s,43.59,.444,.469,.08,8947586);for(let r=0;r<3;r++)e(i,s+.08+r*.034,43.54,.11,.012,.016,re)}e(-9.93,.88,39.55,.25,1.76,.7,we);for(let t of[-.16,.16])e(-9.79,1.57,39.55+t,.045,.12,.12,10501697)}function A1(e){for(let[r,a,o]of[[-20.14,-15.3,31.55],[-15.3,-10.304,29.77]]){let c=(r+a)/2,l=39.16-o;e(c,-.098,o+l/2,a-r,.244,l,5790561),e(c,3.39,o+l/2,a-r,.12,l,11183515)}for(let[r,a]of[[-19.98,31.65],[-15.3,29.94],[-10.51,29.94]])e(r,1.67,a,.38,3.34,.37,11183515),e(r,3.1,(39.08+a)/2,.44,.48,39.08-a,_n);function i(r,a,o,c=!1){let l=(h,d,u,m,x,g)=>c?e(r,d,a+h,x,m,u,g):e(r+h,d,a,u,m,x,g);l(0,.29,o,.58,.15,_n);for(let h of[.65,.86,1.08])l(0,h,o,.05,.05,5524576);let f=Math.ceil(o/1.05);for(let h=0;h<=f;h++)l(o*(h/f-.5),.83,.046,.62,.05,5524576)}i(-17.72,31.65,4.84),i(-15.3,30.78,1.74,!0),i(-12.802,29.91,4.996);for(let r of[-17.64,-12.94])e(r,3.28,34.88,1.22,.065,.16,16774879),e(r,3.28,r<-15.3?32.38:31.69,1.22,.065,.16,16774879);for(let r=0;r<6;r++)for(let a of[-1,1])for(let o=0;o<14;o++){let c=(o+.5)/14;e(-15.04+(r+c)*.72,.93+a*(c-.5)*.64,29.97,.056,.047,.033,5524576)}e(-15.2,.033,35.66,9.77,.017,.36,12235684);for(let r=0;r<24;r++)e(-19.9+r*.4,.027,r<12?35.28:34.44,.009,.005,r<12?7.38:9.06,7829368);for(let r=0;r<23;r++)e(r<4?-12.81:-15.2,.027,30.04+r*.4,r<4?4.94:9.77,.005,.009,7829368);e(-15,1.67,39.09,10.48,3.34,.14,11183515),e(-15,.075,38.99,10.48,.15,.07,re),e(-12.49,2.41,38.995,5.1,.79,.055,6386033);for(let r=0;r<9;r++)e(-15+r*.625,2.41,38.95,.044,.84,.05,we);for(let r of[2.01,2.82])e(-12.5,r,38.95,5.06,.05,.05,we);for(let r=1;r<=4;r++)e(-15,.49*r,39.01,10.43,.011,.017,8419438);e(-11.4,.25,38.41,.12,.5,.12,re);for(let r=-7;r<=7;r++)e(-11.4,.56,38.41+r*.04,2*Math.sqrt(.31**2-(r*.04)**2),.042,.041,13479041);e(-20.03,1.67,36.73,.21,3.34,4.86,11183515),e(-19.89,1.69,36.69,.068,1.55,4.21,6056298);for(let r=0;r<=6;r++)e(-19.84,1.69,34.62+r*.69,.06,1.57,.053,Bi);for(let r of[-14.34,-13.91,-13.49,-11.67,-11.21,-10.77,-9.35,-8.93,-8.51,-8.09,-7.68])Cr(e,r,30.18);for(let r of[-9.87,-12.34]){for(let a=-8;a<=8;a++)e(r,.76,31.35+a*.065,2*Math.sqrt(.556**2-(a*.065)**2),.048,.066,5796207);e(r,.38,31.35,.094,.76,.094,re),e(r,.047,31.35,.54,.07,.54,re);for(let a of[-1,1])Sf(e,r,31.35+a*.73,a)}Rr(e,-17.53,32.36,1.35,.8,.75,13746834);let s=(r,a,o,c,l,f,h)=>e(o,a,r,f,l,c,h);for(let r of[-1,1])Sf(s,32.32,-17.53+r*1.07,r);for(let r of[30.4,30.87,31.34])Cr(e,-14.99,r);e(-19.69,.62,31.42,.92,1.24,.17,_n),e(-19.68,.26,31.81,.84,.52,.1,_n);for(let r of[-20.04,-19.32])e(r,.26,31.63,.11,.52,.39,_n);for(let r of[-19.91,-19.69,-19.47])Cr(e,r,31.64,.3);e(-19.97,.72,31.92,.033,1.4,.033,10505027),e(-8.78,.48,35.09,1.66,.96,.49,11183515),e(-8.78,.98,35.09,1.76,.07,.55,Bi);for(let r of[-9.59,-7.97])e(r,1.97,35.09,.061,2,.47,Bi);for(let r of[1.52,2.15,2.91])e(-8.78,r,35.09,1.68,.053,.46,Bi);for(let r=0;r<5;r++)e(-9.37+r*.29,1.1,35.16,.23,.15,.22,[we,Bi,re][r%3]);e(-7.88,1.77,35.23,.16,.39,.14,11090733);for(let r=0;r<4;r++)e(-7.88,1.64+r*.09,35.23,.19,.035,.17,7219496);e(-9.7,.55,35.1,.17,1.1,.67,11183515),e(-8.66,.77,35.35,.52,.16,.03,we),e(-8.66,.77,35.37,.23,.05,.018,4489808),e(-9.26,.55,38.52,.61,1.1,.66,we),e(-9.26,1.14,38.52,.66,.11,.66,re),e(-9.26,1.24,38.52,.56,.08,.5,we);for(let r=0;r<3;r++)e(-9.26,.34+r*.22,38.18,.52,.015,.04,re);for(let r of[-10.69,-12.14]){e(r,.23,38.45,.76,.46,.81,13018998),e(r,.57,38.77,.77,.5,.17,14796184);for(let a of[-1,1])e(r+a*.34,.51,38.44,.094,.24,.67,14796184)}for(let r of[-10.17,-9.84])for(let a of[38.26,38.68])e(r,.38,a,.031,.68,.031,re);for(let r of[.15,.64])e(-10,r,38.47,.41,.036,.48,re);Rr(e,-15.04,36.99,1.63,.86,.76,6717294);for(let r of[-15.51,-14.57])Sf(e,r,37.77,1),Cr(e,r,37,.8);for(let r=0;r<6;r++){let a=34.98+r*.68;e(-19.72,.48,a,.38,.96,.65,Bi),e(-19.72,1.62,a,.35,1.32,.62,5661794);for(let o of[-1,1])e(-19.51,1.61,a+o*.31,.055,1.37,.045,Bi);e(-19.51,2.28,a,.06,.084,.68,Bi),e(-19.48,1.24,a+.22,.045,.19,.038,we)}e(-18.83,.35,36.35,.51,.7,1.56,Bi);for(let r=0;r<12;r++){e(-18.51-r*.035,.74+r*.039,36.35,.047,.05,1.72,Bi);for(let a of[35.84,36.35,36.86])e(-18.48-r*.035,.76+r*.039,a,.046,.04,.47,r%4?we:11182489)}e(-18.81,1.19,36.35,.46,.06,1.79,Bi)}function C1(e){let{west:t,east:n,front:i,back:s}=Ks,r=n-t,a=s-i,o=(t+n)/2,c=(i+s)/2,l=11183515,f=9851698,h=12883303,d=5521976;for(let x of[t+.09,n-.09])e(x,1.66,c,.18,3.32,a,l);e(o,3.34,c,r,.15,a,14144713),e(o,.015,c,r,.03,a,11840160);let u=(x,g,_,w,A,p=0,y=.18)=>e(x,g,i+p,_,w,y,A),m=(x,g)=>{let _=(x+g)/2;u(_,1.66,g-x,3.32,l,.09),u(_,.065,g-x,.13,7367009,-.014,.032);for(let w of[.67,1.34,2.01,2.68])u(_,w,g-x,.012,8551796,-.005,.012)};m(t,-6.53),m(-5.35,-4.55),m(-3.44,n);for(let[x,g]of[[-6.53,-5.35],[-4.55,-3.44]]){let _=(x+g)/2,w=g-x;u(_,2.87,w,.9,l,.09);for(let A of[x+.045,g-.045])u(A,1.22,.09,2.44,h,.055,.24);u(_,2.41,w,.1,h,.055,.24),u(_,1.18,w-.18,2.36,f,.14,.058),u(_,1.68,w-.37,1.04,6517888,.104,.026);for(let A of[.17,1.07,2.24])u(_,A,w-.26,.065,h,.093,.034);u(g-.21,1.04,.047,.31,14006407,.042,.09),u(g+.17,2.31,.28,.135,d,-.025,.05)}u(-4.95,1.52,.62,1.19,6315618,-.044,.085),u(-4.95,1.52,.55,1.1,13095621,-.092,.022);for(let x=0;x<10;x++)u(-4.95,1.92-x*.084,.43,.016,7962240,-.106,.01);u(-4.95,.77,.44,.16,11072205,-.063,.09),u(-1.61,1.64,3.33,1.14,we,-.042,.078),u(-1.61,2.08,3.33,.27,6441306,-.088,.035);for(let x=0;x<8;x++){let g=-3.05+x*.41;u(g,1.72,.22,.33,x%2?9668992:7892581,-.09,.035);for(let _=0;_<4;_++)u(g,1.44-_*.068,.28,.021,re,-.09,.03)}for(let x=0;x<4;x++){let g=-9.27+x*.68;u(g,1.69,.53,.98,x%2?14408651:13029320,-.09,.032),u(g,2.04,.42,.071,x%2?11095105:5326946,-.113,.015);for(let _=0;_<7;_++)u(g,1.36+_*.084,.39,.016,re,-.114,.014)}for(let x of[-8.3,-5.03,-1.73])e(x,3.15,37.22,1.18,.06,.14,16775390);for(let x=0;x<3;x++)e(-6.52,3.02,i-.27-x*.086,6.17,.058,.058,re);u(-7.86,2.83,1.21,.42,we,-.06,.06);for(let x=0;x<4;x++)e(-8.93,.24+x*.176,38.24,.04,.025,.51,re);e(-9.23,1.19,38.22,.58,.18,.58,5263440),e(-9.25,1.32,38.22,.49,.08,.45,11053739),e(-9.28,.43,i-.29,.86,.86,.56,f),e(-9.28,.88,i-.29,.86,.04,.56,we);for(let x=0;x<2;x++){let g=-2.9+x*1.85;u(g,2.57,.14,.19,re,-.115,.23),u(g,2.5,.12,.04,we,-.15,.17)}e(-7.82,.86,i-.34,2.14,.075,.62,8797745),e(-7.82,.54,i-.51,2.04,.57,.07,f);for(let x of[-8.82,-6.82])e(x,.42,i-.36,.08,.84,.51,f);for(let x=0;x<4;x++)e(-8.38+x*.36,.99,i-.34,.27,.18,.24,x%2?we:h)}function R1(e,t,n){let i=n-t;for(let r=0;r<5;r++){let a=t+(r+.5)*i/5;e(a,2.92,33.33,1.32,.08,.12,16775393),e(a,2.87,33.33,1.18,.03,.074,16777196)}for(let r=0;r<66;r++)e(17+r*.34,.036,33.32,.009,.005,2.58,8947330);for(let r=0;r<8;r++)e(28,.036,32.11+r*.34,22.25,.005,.009,8947330);for(let r of[19,25.65,29.4,33.57,38.05]){e(r,.038,33.29,.29,.012,2.54,12563877);for(let a=0;a<3;a++)Cr(e,r+.67+a*.38,34.37,.034)}for(let r of[19.38,20.01])e(r,.41,32.41,.58,.77,.54,we),e(r,.81,32.41,.63,.055,.57,15657438),e(r,.84,32.41,.51,.018,.43,8879477),e(r,.72,32.693,.22,.033,.038,re);let s=i/Math.round(i/4.9);for(let r of[t+1.35*s,t+3.42*s]){e(r,.81,32.45,1.88,.13,.62,_n),e(r,.9,32.46,1.69,.05,.44,4671299),e(r,1.08,32.18,1.88,.6,.12,_n),e(r,.92,32.74,1.88,.19,.085,_n);for(let a of[-1,1])e(r+a*.89,.68,32.47,.095,1.36,.65,_n),e(r+a*.44,1.16,32.34,.043,.047,.25,re),e(r+a*.44,1.12,32.46,.045,.102,.044,re),e(r+a*.44,1.22,32.29,.13,.035,.035,re),e(r+a*.44,1.19,32.29,.03,.078,.03,re);e(r,.23,32.44,.081,.46,.52,_n),e(r+.39,.18,32.43,.32,.32,.3,10239267),Rr(e,r+1.44,32.45,.83,.53,.69,re);for(let a=0;a<3;a++)e(r+1.19+a*.18,.85,32.46,.12,.26,.14,[we,3378313,10900306][a])}}function P1(e,t,n,i,s){let c=s+2.24,l=t*3.7,f=[n,-59.48,-51.08,-48.81,-43.39,-38.22,-33.3,i],h=i-n,d=(n+i)/2;e(d,l-.18,s+1.25,h,.37,2.51,10262928),e(d,l+3.54,s+1.25,h,.32,2.51,12434096);for(let u of f){e(u,l+1.68,c-.19,.49,3.37,.69,10262928),e(u,l+3.18,s+1.09,.49,.41,2.17,10262928);for(let m=1;m<5;m++)e(u,l+m*.704,c-.19,.495,.012,.696,7564901)}for(let u=1;u<f.length;u++){let m=f[u-1]+.245,x=f[u]-.245,g=(m+x)/2,_=x-m,w=t<4&&(u===2||u===3||u===5||t>=2&&u===4);if(t===1&&u===4){e(g,l+.44,s+.16,_,.88,.32,10262928),e(g,l+1.91,s+.09,_,2.06,.17,12041651);for(let b=0;b<=6;b++)e(m+_*b/6,l+1.91,s+.2,.053,2.07,.08,re);e(g,l+3.15,s+.19,_,.43,.39,10262928),e(g,l+3.36,s+1.21,_,.06,1.63,we),e(g,l-.14,c,_,.64,.34,10262928);for(let b=0;b<4;b++)e(g,l+.39+b*.232,c,_,.036,.044,9868974);for(let b=0;b<=5;b++)e(m+_*b/5,l+.63,c,.044,.92,.049,9868974);for(let b of[-1,1]){let v=g+b*(_/2-.79);e(v,l+.48,c-.49,.88,.73,.54,15262932),e(v-.095,l+.44,c-.209,.59,.52,.03,re);for(let M=0;M<=13;M++)e(v-.38+M*.044,l+.44,c-.184,.013,.52,.022,we);for(let M=0;M<4;M++)e(v-.095,l+.2+M*.16,c-.18,.59,.013,.02,we);for(let M of[-.3,.3])e(v+M,l+.07,c-.49,.08,.14,.59,re);e(g+b*1.03,l+3.3,s+1.16,.74,.056,.16,12434096),e(g+b*1.03,l+3.265,s+1.16,.66,.024,.084,we)}e(m+.29,l+1.47,s+.46,.082,2.68,.084,we),e(m+.29,l+.18,s+1.02,.082,.082,1.2,we);continue}e(g,l+1.72,s+.048,_,2.11,.096,6517888);for(let p=0;p<=6;p++)e(m+_*p/6,l+1.72,s+.125,.057,2.12,.059,we);for(let p of[.68,2.07,2.77])e(g,l+p,s+.13,_,.061,.057,we);if(e(g,l+3.32,s+1.32,1.27,.062,.19,16315868),w){let p=Math.round(_/.257);for(let y=0;y<=p;y++)e(m+_*y/p,l+1.68,c,.089,3.36,.164,12434096);for(let y=0;y<=13;y++)e(g,l+y*3.36/13,c,_,.09,.164,12434096);continue}e(g,l+.092,c,_,.182,.23,10262928);for(let p of[.38,.64,.9,1.14])e(g,l+p,c,_,.044,.045,6641547);let A=Math.ceil(_/1.26);for(let p=0;p<=A;p++)e(m+p*_/A,l+.65,c,.058,1.02,.059,6641547);if(t===2&&u>=4)for(let p=0;p<Math.floor(_/.15);p++)e(m+.09+p*.15,l+2.33,c,.028,2.01,.21,11646651);if(u>=5&&t<4){e(m+1.09,l+2.35,s+.47,.92,.66,.57,we);for(let p=0;p<9;p++)e(m+1.06,l+2.12+p*.057,s+.77,.7,.019,.029,re);for(let p of[-1,1])e(m+1.09+p*.32,l+1.98,s+.45,.052,.072,.83,re)}}}var _n,re,Bi,we,ku,Ks,Gu=Te(()=>{Cn();_n=11183515,re=5198419,Bi=9985593,we=14867920;ku=40.55;Ks={west:-9.78,east:.38,front:39.16,back:44.2}});function I1(e,t){let n=Vu,i=Yt,s=5.4;e(n,.13,i,s,.26,.92,2631467);for(let o=0;o<8;o++)e(n,.266,i-.4025+o*.115,s,.012,.109,o%2?5328199:4604736);for(let o=-2;o<=2;o++){let c=n+o*.988;for(let l of[-.25,.25]){e(c+l,.27,i,.14,.018,.22,9868696);for(let f of[-.08,.08])e(c+l,.286,i+f,.024,.018,.024,5723730)}}t(n,i,s,.92);for(let o=0;o<3;o++)e(n,.04+.083*o,i+.461,s,.012,.01,1645345);let r=(s-.46)/5,a=9537460;for(let o=0;o<5;o++){let c=n+(o-2)*r;e(c,.334,i,.63,.1,.47,14859887),e(c,1.56,i-.2,r-.05,1.49,.055,8813740);for(let l of[-1,1])e(c+l*.25,.51,i,.045,.38,.045,7828323)}for(let o=0;o<=5;o++){let c=n+(o-2.5)*r;e(c,1.98,i-.32,.05,3.46,.05,a),e(c,1.53,i+.19,.052,1.58,.05,a);for(let l of[.67,2.29,3.49])e(c,l,i-.065,.05,.05,.57,a)}e(n,2.94,i,.075,1.52,.075,6641547);for(let o of[.67,2.29,3.49])e(n,o,i-.32,s-.4,.052,.052,a);for(let o=0;o<61;o++)e(n+(o-30)*.081,2.06,i-.34,.008,2.79,.009,a);for(let o=0;o<33;o++)e(n,.74+o*.083,i-.34,s-.46,.008,.009,a);e(n,1.52,i+.21,s-.42,1.55,.046,2650456);for(let o of[.74,2.31])e(n,o,i+.24,s-.32,.052,.062,6641547);for(let o=-2;o<=2;o++)e(n+o*1.11,1.52,i+.24,.025,1.56,.04,11178602);for(let o=0;o<4;o++){let c=n+[-1.52,-.34,.48,1.41][o],l=[1.62,1.23,1.28,1.52][o];e(c,l,i+.255,.52,.72,.012,o===1?15257249:14869469);for(let f=0;f<4;f++)e(c,l+.2-f*.092,i+.27,.35,.013,.008,8816770)}}function L1(e,t,n,i){if(e1(i,e,t,He))return!0;if(i===1&&e<cn&&t>ku-.3||i===2&&e>=Ks.west-.2&&e<=Ks.east+.2&&t>=Ks.front-.2||e<cn&&t>=(i>=3?Ka-.83:Mi-.4)||i===4&&e<-7.61&&t>35.57||i===3&&(e<cn&&t>=He-.32||e<-6.73&&e>-8&&t>37.63&&t<38.36||e<-7.42&&e>-9.7&&t>35.75&&t<38.4||e>-4.9&&e<-3.6&&t>He-1.02||e>=cn&&e<.7&&t>He-.32))return!1;if(e>-9.12&&e<cn-.62&&t>Yt+.32&&t<47.8||e>-9.12&&e<(i===4?13.14:14.72)&&t>fi+.34&&t<He-.34)return!0;if(i===4){let s=t-Oe;return e>11.74&&e<13.14&&s>-3.83&&s<2.56||e>12&&e<14.81&&s>-3.83&&s<-3.21||e>14.12&&e<14.81&&s>-3.83&&s<2.47?!0:e<-9.05&&e>-69?Math.abs(t-n.west.aisle)<.39:e>-9.12&&e<-8.02&&t>32.63&&t<35.97}if(t>30.56&&e>-9.12&&e<-7.98&&t<47.6)return!0;if(i===3&&e<12.59&&e>Pn&&t>36.16&&t<37.04)return!1;if(e>Pn+.39&&e<14.72&&t>32.5&&t<He-.36)return!0;if(e<=-69||e>=40)return!1;if(i===2){let{north:s,bay:r,right:a}=n.west,o=e-(a-6*r);if((o>-r+.8&&o<-1.63||e>-23.56&&e<-22.4)&&t>=s+.395&&t<s+1.5)return!0;if(o>.22&&o<3.6&&t<s+1.23||o>1.74&&o<7.4&&t>s+1.86||o>-1.63&&o<.22&&t<s+1.24||e<-18.54&&e>-19.9&&t>35.29&&t<37.42||Math.abs(e+15.04)<.9&&t>37.31)return!1;if(e>-19.72&&e<-8.12&&t>(e<-15.2?32.98:32.53)&&t<37.98||e>-14.92&&e<-8.12&&t>30.56&&t<=32.53)return!0}return e<-10.6?Math.abs(t-n.west.aisle)<.44:e<-7.95?t>32.56&&t<33.5:e<Pn+.39?!1:e<16.8?t>32.74&&t<34.12:Math.abs(t-n.east.aisle)<.44}function D1(e,t,n){for(let o=1;o<=4;o++){let l=function(d,u,m,x,g,_,w){e(d,c+u,m,x,g,_,w)},c=o*3.7,f=o===1?ku:T_(o),h=t.west.right;if(l((h+cn)/2,-.12,(Yt+f)/2,cn-h,.24,f-Yt,10262928),l((h-7.68)/2,-.12,(33.94+Yt)/2,-7.68-h,.24,Yt-33.94,10262928),l(14.1,-.11,(31.57+He)/2,5.4,.22,He-31.57,4802896),o===3?E_(l):l(cn,3.02,Oe,.55,.72,ms+1.76,10262928),o===4){w1(l,Ka,n,c),l(-3.56,3.35,37.04,8.18,.24,4.41,10262928);for(let d of[-6.55,-2.02])l(d,3.18,37.1,.18,.105,1.34,16775913);l(cn,3.12,Oe,.62,.69,6.06,10262928);for(let d of[fi,He])l(.38,1.5,d+(d<Oe?-.68:.64),.55,3,.48,10262928),l(.13,.51,d+(d<Oe?-.92:.92),.33,1.02,1.84,10262928)}{for(let d of[Yt,He+.46])l(vi,-.15,d,$n,.26,.12,5720684);for(let d=0;d<=20;d++)l(cn+$n*d/20,-.155,(Yt+He+.46)/2,.059,.16,He+.46-Yt,5720684);for(let d=0;d<4;d++)l(vi,-.195,fi+.25+d*.59,$n,.19,.08,5720684),l(vi,-.105,Yt+.22+d*.45,$n,.065,.038,8881049);for(let d=1;d<5;d++)l(cn+$n*d/5,-.31,Oe,.15,.16,.15,14867130)}if(o===1){for(let d of[Yt+.06,fi,He])l(vi,-.33,d,$n,.24,.066,5720684),l(vi,-.46,d,$n,.034,.21,5720684);for(let d=0;d<=9;d++){let u=wf(d);l(u,-.32,Oe-.73,.11,.24,4.49,5720684),l(u,-.45,Oe-.73,.22,.028,4.49,5720684)}}if(l(vi,-.09,Oe,$n+.08,.18,ms+.13,11774617),l(vi,-.19,Oe,$n,.03,ms,4274e3),o<=3){let d=(fi+Yt)/2;l(.21,.276,d,.26,.552,fi-Yt,10262928),l(.17,.565,d,.29,.037,fi-Yt,12828854),l(.25,1.56,Yt-.2,.35,3.12,.36,10262928),l(.34,1.53,He+.17,.36,3.06,.34,10262928);for(let u=0;u<4;u++)l(.21,.58+u*.18,d,.042,.042,1.93,9536179);for(let u of[Yt+.08,d,fi-.08])l(.21,.82,u,.05,.68,.05,9536179);o===2&&(C1(l),v1(n,c,Ks.front));for(let u of[fi,He]){let m=u===He,x=m?-.075:.075;for(let g=0;g<5;g++)l(vi,.22+g*.225,u,$n,.028,.036,9536179);for(let g=0;g<=9;g++)l(wf(g),.56,u,.038,1.12,.041,9536179);l(vi,.78,u+x,$n,.036,.038,11646651);for(let g=0;g<=9;g++)l(wf(g),.76,u+x/2,.045,.05,.17,11646651);if(m)for(let g=0;g<36;g++)l(vi,.05+g*.019,u+.035,$n,.016,.025,12166857)}for(let u of[cn,Pn])l(u,.012,Oe,.115,.024,ms,15053881),l(u+.1,.009,Oe,.075,.018,ms,4539728)}else{for(let d of[fi,He]){for(let m=0;m<=9;m++)l(wf(m),.56,d,.052,1.12,.052,10062522);for(let m of[.12,.43,.76,1.1])l(vi,m,d,$n,.046,.05,10984136);for(let m=0;m<27;m++)l(vi,.14+m*.023,d,$n,.016,.02,10063030);l(vi,.78,d+(d===fi?.07:-.07),$n,.044,.046,11646651);let u=d===fi?-1:1;l(11.46,.52,d+u*.89,.18,1.04,1.8,10262928),u>0&&l(12.58,.52,Oe+2.94,2.26,1.04,.18,10262928),l(-.96,.51,d,2.68,1.02,.15,10262928)}l(cn,.012,Oe,.12,.024,ms,15053881),l(12.57,-.11,(He+Oe+3)/2,2.34,.22,Oe+3-He,10262928),C_(l,10262928),l((h+cn)/2,3.49,(Yt+f)/2,cn-h,.27,f-Yt,10262928)}for(let d of[-9.79,-7.67]){if(o===4)continue;if(d===-7.67&&o===2){for(let x=0;x<5;x++)l(d,.26+x*.22,Yt-2.52,.068,.048,4.94,9536179);for(let x=0;x<5;x++)l(d,.59,Yt-4.95+x*1.2,.064,1.18,.062,9536179);continue}if(d===-7.67){for(let x=0;x<5;x++)l(d,.26+x*.22,(32.55+Yt)/2,.068,.048,Yt-32.55,9536179);for(let x=0;32.58+x*1.15<Yt;x++)l(d,.59,32.58+x*1.15,.064,1.18,.062,9536179);continue}if(o===1||o===2)continue;let u=34.37,m=o===2||o===3?Ks.front:f-.14;for(let x=0;x<5;x++)l(d,.26+x*.22,(u+m)/2,.068,.048,m-u,9536179);for(let x=u;x<m;x+=1.16)l(d,.59,x,.064,1.18,.062,9536179)}if(o===2){for(let d=0;d<15;d++)l(-4.62,.007,34.86+d*.29,9.75,.012,.009,7236973);for(let d=0;d<33;d++)l(-9.46+d*.29,.007,37.02,.009,.012,4.28,7236973);l(-4.64,3.33,37,9.62,.22,4.46,13946820);for(let d of[-7.87,-4.31,-.14])l(d,3.07,37,.36,.47,4.36,10262928);l(-7.91,1.71,35.13,.11,3.36,.11,9647412),l(-7.91,3.11,36.88,.11,.11,3.52,9647412)}if(o===1){l(-4.8,.22,f-.08,10.26,.44,.16,10262928);for(let d of[.53,.8,1.08])l(-4.8,d,f-.08,10.26,.045,.052,5720684);for(let d=0;d<=9;d++)l(-9.83+d*1.12,.76,f-.08,.052,.67,.055,5720684);for(let d of[-6.65,-.06])l(d,-.26,(f+Mi)/2,.48,.52,Mi-f,10262928);l(-4.85,-.25,f,10.45,.5,.46,10262928);for(let d=0;d<4;d++)l(-4.9,.06+d*.044,Mi-.26,10.4,.032,.04,5327945)}if(l((h-7.3)/2,-.095,31.92,-7.3-h,.19,4.04,5790561),o!==2){let d=h,u=-7.32,m=(d+u)/2;l(m,.27,29.99,u-d,.54,.2,10262928),l(m,.54,29.99,u-d,.05,.25,14209730);for(let x=0;x<4;x++)l(m,.71+.17*x,29.99,u-d,.046,.055,9536179);for(let x=0;x<=3;x++)l(d+x*(u-d)/3,.89,29.99,.06,.71,.06,9536179);l(d,.27,30.82,.18,.54,1.72,10262928);for(let x=0;x<4;x++)l(d,.71+.17*x,30.82,.055,.046,1.72,9536179);l(d,.89,31.65,.06,.71,.06,9536179)}if(o===2){l(-9.07,3.34,31.92,3.35,.24,4.12,10262928),l(-9.07,.29,29.91,3.35,.58,.15,10262928);for(let d=0;d<3;d++)l(-9.07,.68+d*.21,29.91,3.35,.05,.05,5787989);l(-9.07,3.07,32.1,3.35,.38,.33,10262928)}if(o===1&&E1(l),o===2&&A1(l),o===3&&R1(l,16.8,t.east.right),o<4){if(A_(l,o),o===1){l(15.52,1.18,37.06,.15,2.36,.69,7367009),l(15.54,1.16,35.68,.08,1.69,1.67,11836843);for(let d=0;d<4;d++)for(let u=0;u<4;u++)l(15.47,.56+u*.39,35.11+d*.39,.05,.31,.3,(d+u)%2?15129293:11103894)}else if(o===2){l(13.6,.006,37.94,4.37,.012,2.42,8947584);for(let d=-5;d<=5;d++)l(15.13+d*.06,.73,37.54,.061,.047,2*Math.sqrt(.115-d*d*.0036),4739404);l(15.13,.37,37.54,.06,.72,.06,11646651);for(let d of[37.01,38.11]){l(15.14,.44,d,.48,.056,.41,11371606);for(let u=0;u<5;u++)l(15.34,.69,d-.18+u*.09,.042,.46,.034,11241819);l(15.34,.92,d,.045,.04,.44,11371606);for(let u of[-.17,.17])for(let m of[-.15,.15])l(15.14+u,.22,d+m,.036,.44,.04,11646651)}for(let d of[35,37.32,38.08]){l(15.64,1.23,d,.055,.78,.52,d===37.32?4470833:14670786);for(let u=0;u<6;u++)l(15.6,1.47-u*.095,d,.02,.018,.35,d===37.32?14800826:8483432)}}}for(let d of[-45,-21,21,35]){if(o===3&&d>0||o===2&&d===-45)continue;let u=(d<0?t.west:t.east).north+.17;if(o===1||o===3){l(d-1.14,.2,u,.44,.4,.42,9786937);for(let m=0;m<6;m++)l(d-1.14+Math.sin(m)*.16,.47+m*.043,u+Math.cos(m)*.14,.15,.25,.14,m%2?4616776:6524229)}l(d,.81,u,1.62,.14,.63,10262928),l(d,.89,u,1.45,.035,.46,4936016),l(d,1.1,u-.29,1.62,.54,.1,10262928);for(let m of[-1,1])l(d+m*.73,.4,u,.11,.8,.6,10262928),l(d+m*.4,1.21,u-.15,.043,.045,.26,11646651),l(d+m*.4,1.17,u-.03,.044,.105,.044,11646651);l(d+1.65,.019,u+1.12,.27,.02,2.32,12434096),l(d+2.24,.72,u+2.17,.47,1.16,.19,14012865),l(d+2.24,1.02,u+2.06,.12,.12,.04,11417894)}}}function E_(e){let s=He;for(let r of[-1,1]){let a=-3.56+r*1.43;e(a,1.58,34.96,.49,3.16,.46,10065293);for(let o=1;o<=5;o++)e(a,.51*o,35.195,.49,.014,.014,6841438)}e(-3.56,2.71,34.98,2.42,.72,.45,10065293),e(-3.56,.018,34.99,2.54,.025,.39,12235428),e(-4.65,.006,36.98,9.5,.012,4.34,3750720);for(let r=0;r<34;r++)e(-.18-r*.28,.014,36.98,.009,.004,4.34,5592922);for(let r=0;r<16;r++)e(-4.65,.014,Yt+.08+r*.28,9.5,.004,.009,5592922);e(.12,.015,Oe,.5,.025,ms,12235428),e(.2,2.81,(Yt+s)/2,.48,1.08,s-Yt+.4,10065293),e(-3.16,3.12,s-.04,6.86,.48,.37,10065293),e(-4.45,3.43,37.01,9.46,.18,4.45,12959925);for(let r of[-6.7,-1.8])e(r,3.09,36.96,.39,.56,4.36,10065293),e(r+1.22,3.26,37.04,1.34,.09,.17,16774881);for(let r=0;r<3;r++)e(-4.08,2.84,s-.45-r*.13,8.51,.072,.072,6711138);S1(e,s),e(-4.43,.94,s-.43,.45,1.4,.8,11774870),e(-4.19,.94,s-.43,.038,1.26,.72,14011833);for(let r=0;r<3;r++)e(-4.161,1.48,s-.65+r*.2,.039,.075,.075,14034981),e(-4.16,1.15-r*.09,s-.43,.027,.045,.23,7295042);e(-4.46,.57,s-.94,.13,1.14,.13,10761265),e(-4.37,.12,s-.42,.72,.24,.81,4539974),e(-8.04,1.66,37.04,.24,3.32,2.07,10065293);for(let r=0;r<7;r++)for(let a=0;a<9;a++)e(-7.82,.2+.19*a,36.11+.27*r,.25,.18,.258,7695970),e(-7.68,.21+.19*a,36.11+.27*r,.035,.054,.13,13419955);e(-7.79,2.37,37,.1,.96,1.97,10332329),e(-7.46,1.41,38.04,.94,2.82,.1,12243919);for(let r=0;r<7;r++)e(-7.86+r*.13,1.86,37.97,.029,1.84,.045,8948102);e(-7.46,.46,38,.94,.92,.18,10065293),e(-7.44,.96,37.99,1,.068,.25,12235428);for(let r=0;r<4;r++)e(-7.27,1.74+r*.19,37.94,.52,.012,.04,15331822)}function A_(e,t){let r=(Pn+15.82)/2,a=15.82-Pn;e(15.82,1.7,37,.24,3.4,5.52,11380378),e(Pn,2.89,Oe,.56,.86,4.94,11380378),e(r,3.39,36.26,a,.21,6.79,13223096);for(let o of[34.47,36.65,39.31])e(r,3.18,o,a,.37,.27,11380378);e(Pn,.27,34.2,.18,.54,5.06,11380378),e(r,.27,31.71,a,.54,.18,11380378),n1(e,t,Pn,He,15.82);for(let o=0;o<4;o++)e(Pn,.59+o*.18,34.2,.05,.045,5.06,10129075),e(r,.59+o*.18,31.71,a,.045,.045,10129075);for(let o=0;o<=4;o++)e(Pn,.86,31.71+o*1.24,.052,.64,.052,10129075),e(Pn+o*a/4,.86,31.71,.052,.64,.052,10129075);for(let o of t===2?[35,37.43,39.52]:[35,37.34,39.55])e(15.82-.15,2.36,o,.1,.63,.66,14605004),e(15.82-.22,2.36,o,.06,.54,.55,5792099);if(e(15.57,1.69,38.65,.1,3.38,.095,10303026),t===3){e(11.52,.29,36.06,.24,.58,1.34,11380378);for(let o=0;o<6;o++)e(12.04,.043+o*.082,36.56,.6,.076,.29,12035716);for(let o=0;o<3;o++)e(11.97,.49+o*.094,36.53,.24,.092,.21,10982520);for(let o=0;o<4;o++)e(11.54,.58+.18*o,36.06,.052,.05,1.34,10129075);for(let o=0;o<3;o++){e(11.87,.22,32.13+o*.45,.39,.44,.36,8993329);for(let c=-1;c<=1;c++)e(11.86+.13*c,.57,32.12+o*.45,.17,.31+.08*c,.24,5599300)}for(let o of[12.14,12.48]){e(o,.25,32.04,.27,.5,.28,o>12.3?9253936:6574915),e(o,.89,32.04,.036,1.1,.036,6705977);for(let c=0;c<9;c++)e(o+.13*Math.sin(c*2),.55+c*.112,32.04+.12*Math.cos(c*2),.21,.12,.19,c%2?4611382:6718292)}for(let o of[12.86,13.21,13.54])e(o,.69,32.12,.031,1.32,.03,8615525),e(o,.076,32.12,.29,.15,.14,5852482);for(let o of[12.49,13.61])e(o,.57,32.08,.04,1.14,.05,8948356);e(13.05,1.16,32.08,1.17,.047,.047,8948356);for(let o=0;o<16;o++)e(Pn+.28*o,.004,35.47,.009,.007,7.23,6118234);for(let o=0;o<26;o++)e(r,.004,31.94+o*.28,a,.007,.009,6118234);e(Pn+.18,.01,Oe,.31,.02,ms,12367015),e(15.28,.2,35.86,.52,.4,1.62,9003077);for(let o=0;o<5;o++){let c=[.32,.58,.24,.39,.51][o];e(15.32,c/2,36.87+o*.38,.34,c,.34,o===1?11102292:13946299);for(let l=-1;l<=1;l++)e(15.32+l*.09,c+.12,36.87+o*.38+l*.06,.16,.2+.09*l+.024*o,.13,5337163)}for(let o of[34.1,35.12]){e(15.28,.32,o,.72,.4,.78,12156760),e(15.23,.54,o,.66,.09,.64,12879709);for(let c of[-.26,.26])for(let l of[-.28,.28])e(15.28+c,.07,o+l,.065,.14,.065,7622199);e(15.55,.76,o,.17,.68,.78,11695955);for(let c of[-.37,.37])e(15.25,.61,o+c,.65,.2,.12,11367251)}e(15.14,.29,34.61,.53,.06,.29,9064755),e(15.14,.16,34.61,.06,.32,.06,9064755),e(15.14,.4,34.61,.27,.16,.24,9911094),e(15.41,1.6,32.1,.64,3.2,.69,11380378),e(16.13,.013,33.32,.48,.021,2.84,12169121)}}function C_(e,t){let n=(i,s,r,a,o,c,l=t)=>e(i,s,Oe+r,a,o,c,l);n(11.46,.52,-3.58,.18,1.04,1.38),n(13.32,.52,-4.24,3.9,1.04,.18),n(15.22,1.69,-.64,.2,3.38,7.36),n(14.46,1.69,2.94,1.52,3.38,.2),n(13.7,1.62,.06,.2,3.24,5.88),n(14.46,.006,1.36,1.34,.012,3.12,8947329),n(13.46,3.25,-.44,4.1,.28,7.73),n(14.52,3.92,.1,.19,1.06,6.55);for(let i of[-3.08,3.28])n(15.63,3.92,i,2.26,1.06,.18);for(let i of[1.6,2.61])n(14.97,4.57,i,.055,.32,.055,12499888);n(14.97,4.73,2.1,.055,.055,1.07,12499888);for(let i of[-3.61,-1.95,-.22,1.54])n(11.33,3.18,i,.42,.16,.09,5785717);n(11.29,3.34,-1.05,.19,.08,5.42,13222061),n(13.51,1.37,-.33,.13,.99,2.76,4736587),n(13.43,1.37,-.33,.04,.87,2.64,9341337);for(let i=0;i<12;i++)n(13.4,1.18+.38*(i%2),-1.39+.42*Math.floor(i/2),.02,.31,.22,i%3?14932412:15263974);n(13.37,1.55,1.34,.091,3.1,.091,11156274),n(13.31,1.45,1.34,.11,.05,.11,5392456),n(13.31,.76,1.78,.26,1.32,.66,13682354);for(let i of[1.6,1.94])n(13.16,1.31,i,.05,.1,.1,11286066);for(let i of[-2.07,.18,2.43]){n(13.54,2.19,i,.12,.57,.56,14605004);for(let s=0;s<5;s++)n(13.46,2+s*.09,i,.04,.034,.46,9670276)}}var fi,ms,Oe,He,cn,Pn,Mi,Ka,T_,$n,vi,Vu,wf,N1=Te(()=>{M1();Ja();b1();Gu();Bu();fi=Yt+1.93,ms=2.43,Oe=fi+ms/2,He=fi+ms,cn=.38,Pn=11.4,Mi=Ks.back,Ka=42.97,T_=e=>e<4?Mi:Ka,$n=Pn-cn,vi=(Pn+cn)/2,Vu=.38+5*9.68/9,wf=e=>cn+e*$n/9});function U1(e,t,n,i,s,r){let l=new ii(.227,.019,8,32).rotateX(Math.PI/2),f=new Kt(1.8,1.06,.027),h=new Ot({color:13556701,transparent:!0,opacity:.21,roughness:.21,depthWrite:!1}),d=(m,x,g,_)=>{let w=x.clone().sub(m),A=m.clone().lerp(x,.5),[p]=i(A.x,A.y,A.z,g,w.length(),g,_);p.compose(A,new Wn().setFromUnitVectors(new V(0,1,0),w.normalize()),new V(g,m.distanceTo(x),g))};for(let{bx:m,bz:x,dir:g,split:_}of e){let w=(b,v,M)=>new V(m+b,v-n,x+g*M),A=(b,v,M,P,T,C,R)=>i(m+b,v-n,x+g*M,P,T,C,R),p=_?-.43:-.88;A(0,1.84,p,.113,3.68,.113,9607318),_||A(0,1.05,p,.195,2.1,.195,g<0&&m>0?3753296:2185352),s(m,x+g*p,.17,.17);let y=new St(f,h);y.position.copy(w(0,3.47,1.18)),r.add(y);for(let[b,v,M,P]of[[1.8,1.06,3.47,.052],[.59,.45,3.285,.038]])for(let T of[-1,1])A(T*b/2,M,1.21,P,v+P,.045,15526882),A(0,M+T*v/2,1.21,b,P,.045,15526882);for(let b of[-1,1])d(w(0,3.59,p),w(b*.78,3.95,1.15),.038,9607318),d(w(0,3.59,p),w(b*.78,2.99,1.15),.029,9607318);d(w(0,2.3,p),w(0,3,1.17),.06,_?9607318:2185352),A(0,3.04,1.27,.145,.045,.16,11815977),i(m,3.05-n,x+g*1.51,1,1,1,13978916,l)}let u=e[0].bx;for(let m of[-1,1])i(u+5*m,1.29-n,t,.085,2.58,.085,2185352),s(u+5*m,t,.09,.09);i(u,2.32-n,t,10,.054,.025,15526882);for(let m=0;m<10;m++)i(u,1.37-n+m*.096,t,9.52,.008,.01,5658966);for(let m=0;m<=95;m++)i(u-4.75+m*.1,1.84-n,t,.008,.94,.01,5658966);s(u,t,9.5,.01)}var F1=Te(()=>{Cn()});function O1(e,t,n,i,s,r){let a=document.createElement("canvas");a.width=2048,a.height=256;let o=a.getContext("2d");o.scale(a.width/86.5,a.height/7.9),o.translate(47.5,22),o.fillStyle="#afa18a",o.fillRect(-47.5,-22,86.5,7.9);let c=o.createLinearGradient(-37,0,-27,0);c.addColorStop(0,"#888377"),c.addColorStop(1,"#afa18a"),o.fillStyle=c,o.fillRect(-47.5,-22,20.5,7.9);for(let[T,C,R]of[[-22,1.45,"#978e78"],[-20.55,2.35,"#ab917c"],[-18.2,1.3,"#9c9375"],[-16.9,.6,"#a66555"],[-16.3,1.6,"#9a916f"],[-14.7,.6,"#ae9b87"]])o.fillStyle=R,o.fillRect(-25,T,56,C);for(let T=-44;T<39;T+=2)o.fillStyle="#6a655952",o.fillRect(T,-22,.035,3.8);let l=651,f=()=>(l=l*16807%2147483647)/2147483647;for(let T=0;T<32e3;T++)o.fillStyle=T%2?"#52494125":"#ebe4c827",o.fillRect(f()*86.5-47.5,-22+f()*7.9,.04+f()*.13,.07);for(let T of[-44,-31,-26,-20,-12,0,9,18,26,32]){let C=o.createRadialGradient(T,-22,0,T,-22,4);C.addColorStop(0,"#322c20a1"),C.addColorStop(1,"#322c2000"),o.fillStyle=C,o.fillRect(T-4,-22,8,4)}let h=new Qe(a);h.colorSpace=Pe,h.anisotropy=8;let d=new je(86.5,7.9).rotateX(-Math.PI/2),u=d.attributes.position;for(let T=0;T<u.count;T++)u.setY(T,t(-3,u.getZ(T)-18.05));d.computeVertexNormals();let m=new St(d,new Ot({map:h}));m.position.set(-4.25,.003,-18.05),m.receiveShadow=!0,e.add(m);let x=new je(2.1,21.3).rotateX(-Math.PI/2),g=x.attributes.position;for(let T=0;T<g.count;T++)g.setY(T,t(-48.55+g.getX(T),-5));x.computeVertexNormals();let _=new St(x,new Ot({color:8946551}));_.position.set(-48.55,.003,-3.45),_.receiveShadow=!0,e.add(_);for(let T of[-44,-31,-20,-12,0,9,18,26])for(let C of[-1,1]){let R=new V(T+C*1.58,6.55+Math.sin(T+C),-21.6+C*.61);s(new V(T===-44?-44.3:T,3.75,T===-44?-22.5:T===-31?-20.42:-22),R,.154),r(R.x,R.y,R.z,1.87)}let w=-31,A=-20.42;for(let T=0;T<24;T++){let C=(T+.5)*Math.PI/24,R=w+2.48*Math.cos(C),O=A+1.58*Math.sin(C),D=.37-t(R,O),[W]=n(R,.37-D/2,O,.39,D,.21,9012603);W.makeRotationY(Math.atan2(-1.58*Math.cos(C),-2.48*Math.sin(C))).scale(new V(.39,D,.21)).setPosition(R,.37-D/2,O),i(R,O,.32,.26)}let p=new St(new ae(1,1,.78,40),new Ot({color:5590327}));p.scale.set(2.39,1,1.48),p.position.set(w,-.14,A),p.receiveShadow=!0,e.add(p);for(let T=0;T<8;T++)r(w+1.55*Math.sin(T*2.4),.39,A+.85*Math.cos(T*2.4),.56);i(w,A,4,2.43);let y=-47.03,b=-15.68,v=t(y,b);i(y,b,1.33,1.33),n(y,v+.09,b,1.32,.34,1.32,7433054);let M=new V(y,2.87,b);s(new V(y,v,b),M,.58);for(let T=0;T<14;T++){let C=new V(y+Math.sin(T*2.4)*1.66,5.84+Math.sin(T*1.17)*1.95,b+Math.cos(T*2.4)*1.62);s(M,C,.184),r(C.x,C.y,C.z,1.8)}let P=-18.8;for(let T=0;T<9;T++){let C=-18.1+T*1.05,[R]=n(C,t(C,P)+.125,P,1.035,.18,1.75,T%2?5859714:6649495);if(R.makeRotationX(Math.atan(-t(C,-14.1)/7.9)).scale(new V(1.035,.18,1.75)).setPosition(C,t(C,P)+.125,P),T%2)continue;let O=P+(T%4?.94:-.94),D=t(C,O);for(let W of[-1,1])n(C+W*.47,D+.45,O,.04,.9,.04,9930359);n(C,D+.78,O,.98,.53,.05,13935453),i(C,O,1,.08)}i(-13.9,P,9.46,1.75);for(let[T,C,R,O]of[[-26.65,-19.7,4.35,1.68],[-24.43,-18.75,1.47,.84]]){let D=t(T,C);i(T,C,.34,.34);for(let W of[-1,1]){let z=new V(T+W*.34*O,D+R,C+W*.23);s(new V(T,D,C),z,R*.042),r(z.x,z.y,z.z,O)}}}var B1=Te(()=>{Cn()});function z1(e,t){for(let r=0;r<48;r++)for(let a=0;a<80;a++){if(r>=10&&a>=10)continue;let o=r===4&&a>=4||a===4&&r>=4;e(-84.8+r*.4,.019,61.8-a*.4,.391,.03,.391,o?14857289:[11891812,11250078,12105128,10314325][(r%4<2?0:2)+(a%4<2?0:1)])}for(let r=0;r<8;r++)e(-86-r*1.55,.012,60.2,.8,.02,2.8,15657432);for(let r of[3.45,7.15]){e(-76,r,48,7.2,.45,13,9604999);for(let a=0;a<3;a++)e(-79.5,r+.55+a*.24,48,.05,.045,13,5395543);for(let a=0;a<9;a++)e(-79.5,r+.6,42+a*1.5,.06,1.12,.06,5395543)}for(let r of[-79.3,-73])for(let a of[42,48,54])e(r,3.6,a,.56,7.2,.56,9604999);t(-76,48,7.2,13);for(let r=0;r<2;r++){let a=1.77+r*3.7;e(-76,a,51.6,6.1,3.3,.2,3750198);for(let o=0;o<=23;o++)e(-79+o*.26,a,51.8,.095,3.3,.18,12434096);for(let o=-6;o<=6;o++)e(-76,a+o*.25,51.82,6.12,.092,.15,12434096)}t(-80.15,41,1.7,11),e(-80,3.55,41,1.8,7.1,11,9604999);for(let[r,a]of[[37.5,3.35],[41.45,3.35],[44.85,1.95]]){e(-81,1.44,r,.22,2.88,a,13948366);for(let o=0;o<25;o++)e(-81.12,.08+o*.11,r,.03,.018,a,9606802);e(-81.04,3,r,.22,.28,a,12434096),e(-80.94,4.53,r,.13,2.44,a,3355960);for(let o=.08;o<a;o+=.115)e(-81.04,4.53,r-a/2+o,.055,2.44,.033,12434096);for(let o of[3.5,4.54,5.62])e(-81.05,o,r,.06,.052,a,12434096)}for(let[r,a,o,c,l]of[[-81,52.25,.36,11.5,19],[-75.33,58,11.34,.36,19]]){e(r,.32,a,o,.64,c,9604999);for(let f=0;f<l;f++){let h=(f+.5)/l-.5;e(r+(o>c?o*h:0),1.28,a+(c>o?c*h:0),.29,1.5,.29,9604999)}}for(let r=0;r<3;r++)e(-75.7+r*1.2,1+r*.14,58,1.2,2+r*.28,.42,9604999);e(-74.5,.45,58.53,3.55,.14,.55,12434096);for(let r of[-75.75,-73.25])e(r,.2,58.53,.4,.4,.48,9604999);t(-74.5,58.53,3.55,.55)}function k1(e){e(-99.2-4,6.2,33,8,12.4,12,15194555),e(-99.2-5,7.7,24,8,15.4,6,13158847);for(let r=0;r<4;r++){let a=r*3.08;e(-99.2+.08,a+.52,33,.18,1.04,11.9,11363156);for(let o of[30.21,35.56]){e(-99.2+.04,a+1.91,o,.14,1.66,4.88,7965328);for(let c=0;c<=6;c++)e(-99.2+.15,a+1.91,o+(c-3)*.81,.075,1.69,.055,15194555);e(-99.2+.16,a+2.29,o,.085,.055,4.89,15194555),e(-99.2+.16,a+1.09,o,.22,.1,4.9,15194555)}e(-99.2+.16,a+2.95,33,.28,.18,12,15194555)}for(let r of[27.38,32.88,38.53])e(-99.2+.26,6.24,r,.36,12.48,.42,15194555);e(-99.2+.12,12.87,33,.23,1.15,11.97,11363156),e(-99.2+.2,13.46,33,.38,.13,12,15194555)}var G1=Te(()=>{});function V1(){let e=new bs,t=new Kt,n=new ae(1,1,1,16),i=new fs(1,12,8),s=n.clone().rotateX(Math.PI/2),r=new Kt,a=new Kt,o=new Map;function c(S,G,E,N,K,lt,ct,ft=t,Ct=0){ft===t&&[14875108,16775644,16776168,16776931,16382708,16777195].includes(ct)&&(ft=a),ft===t&&[8947587,9472898,6906709,15131355].includes(ct)&&(ft=r);let it=new fe().makeRotationZ(Ct).scale(new V(N,K,lt)).setPosition(S,G,E);o.has(ft)||o.set(ft,[]),o.get(ft).push([it,ct])}let l=8947587,f=15131355,h=10761762,d=6707074,u=4802898,m=13672757,x=4343620,g=9512233,_=58,w=-36,A=_-w,p=(_+w)/2;for(let[S,G]of[[w,-3.73],[-1.71,_]])c(1,-.12,(S+G)/2,20,.24,G-S,l);c(2.5,-.12,-2.72,17,.24,2.02,l),c(-8.455,-.12,-2.72,1.09,.24,2.02,l),c(2.5,6.03,p,17,.23,A,l);for(let[S,G]of[[w,-3.82],[3.82,_]])c(-7.5,6.03,(S+G)/2,3,.23,G-S,l);let y=new Map;function b(S,G,E,N){let K=S+N;if(!y.has(K)){let lt=new ni(G.map(([ft,Ct])=>new vt(ft,Ct))),ct=new Ii(lt,{depth:E,bevelSegments:2,bevelSize:.045,bevelThickness:.07,steps:1});ct.translate(0,0,-E/2),N<0&&ct.rotateY(Math.PI),y.set(K,ct)}return y.get(K)}for(let S of[-18,-23,-28,-33]){for(let E of[-3.38,3.42,7.31])c(E,2.97,S,.63,5.94,.55,f);c(1,5.71,S,20,.4,.48,f);for(let E of[-5.9,5.45])C(E,S-1.34,E>0?-1:1,E<0?u:f);if(C(5.45,S+1.31,-1,3619906),v([-3.38,0,S+.32],[-3.38,5.58,S+.32],.033,g),c(-3.38,1.38,S+.37,.196,.25,.09,h),c(-3.38,1.41,S+.43,.062,.053,.041,16725538,a),S===-28){for(let E of[-.36,.36])v([E,3.8,S],[E,4.8,S],.015,x);c(0,3.7,S,1.08,.25,.12,14875108)}let G=new _i(16773086,13,8);G.position.set(5,3.98,S),e.add(G)}for(let S=-10;S<51;S+=5)c(7.15,2.62,S,7.65,.4,.56,f),S!==0&&c(-6.18,2.69,S,5.46,.31,.53,f);c(7,2.96,(Bn+Qs)/2,8,.28,Bn-Qs,l),c((11+pn)/2,2.96,55.5,11-pn,.28,5,l),c(-1.5,2.96,0,9,.28,7.64,8750724),c(11,3,p,.16,6,A,f);for(let[S,G]of[[w,-3.82],[3.82,_]])c(-9,3,(S+G)/2,.16,6,G-S,f);c(1,3,w,20,6,.2,f);for(let S of[2.64,5.63]){c(-4.3,S,0,1.1,.08,.22,16776931);let G=new _i(16776436,8,7);G.position.set(-4.3,S-.11,0),e.add(G)}for(let S=0;S<15;S++)c(-5.91+S*.62,3.104,0,.012,.006,7.5,7829369);for(let S=0;S<13;S++)c(-1.5,3.104,-3.7+S*.62,8.97,.006,.012,7829369);for(let S of[-3.81,3.81]){for(let G=0;G<4;G++)c(-1.5,3.34+G*.25,S,9,.05,.05,d);for(let G=0;G<=8;G++)c(-5.94+G*1.11,3.65,S,.058,1.11,.058,d);for(let G of[1.65,4.55])c(-7.5,G,S,3,3,.17,f)}for(let[S,G]of[[Qs,-3.81],[3.81,Bn]]){let E=(S+G)/2;for(let N=0;N<4;N++)c(3.08,3.34+N*.25,E,.031,.031,G-S,4603480);for(let N=S;N<G;N+=1.2)for(let K of[0,.11])c(3.08,3.65,N+K,.036,1.11,.035,4603480);c(3.08,4.21,E,.058,.057,G-S,4274510),c(3.24,2.71,E,.5,.27,G-S,f)}for(let S=-15;S<=50;S+=5){c(2.5,5.76,S,17,.35,.43,f),S!==0&&c(-7.5,5.76,S,3,.35,.43,f);for(let G of[-3.38,3.42])(G>0||S!==0)&&c(G,1.55,G<0&&S===45?44.03:S,.71,3.1,.57,f),S!==0&&S<=Bn&&c(G,4.56,S,.68,2.93,.56,f),(G>0||S!==0)&&c(G-Math.sign(G)*.38,1.43,G<0&&S===45?44.03:S,.06,.18,.12,h);if(S<Bn&&c(S>=5?9.59:9.98,4.56,S,S>=5?2.82:2,2.92,.48,f),S<=40&&c(7,5.47,S,.23,.06,1.6,16776168),S%10===0&&c(.87,5.46,S,.23,.06,1.6,16776168),S%10===0){let G=new _i(16251135,14,10);G.position.set(3.95,5.38,S),e.add(G)}}c(0,.004,p,3.06,.007,A,11315359);for(let S of[-1.53,1.53])c(S,.011,p,.064,.01,A,13025713);for(let S of[-.85,.85]){c(S,.012,p,.095,.006,A,8552312);for(let G=-14;G<51;G+=3)c(S,.018,G,.25,.009,.15,u)}function v(S,G,E,N){let[K,lt,ct]=S,[ft,Ct,it]=G.map((ot,_t)=>ot-S[_t]),Q=Math.hypot(ft,Ct,it);c(K+ft/2,lt+Ct/2,ct+it/2,E,it?E:Q,it?Q:E,N,it?s:n,ft?Math.PI/2:0)}function M(S,G,E){for(let N=1;N<S.length;N++)v(S[N-1],S[N],G,E),N<S.length-1&&c(...S[N],G*1.12,G*1.12,G*1.12,E,i)}for(let[S,G,E,N]of[[2.06,5.23,.067,g],[2.32,5.19,.047,m],[-1.62,5.35,.029,m]]){v([S,G,w],[S,G,_],E,N);for(let K=-14;K<54;K+=4)v([S,G,K],[S,5.94,K],.012,x),c(S,G,K,E+.018,E+.018,.065,x,s)}for(let S of[-10.34,5.34,15.34]){M([[2.06,5.23,S],[-2.78,5.23,S],[-2.78,4.97,S],[-3.38,4.97,S],[-3.38,0,S]],.044,g);for(let G of[.4,2.28,4.45])c(-3.38,G,S,.064,.06,.064,x,n);c(-3.24,1.51,S,.27,.055,.06,h),c(-3.07,1.51,S,.07,.14,.15,h),c(-3.026,1.51,S,.025,.034,.034,16724002,a)}for(let S of[-8.6,6.44,16.44])M([[-.44,4.96,S],[-2.68,4.96,S],[-2.68,4.54,S],[-8.81,4.54,S],[-8.81,1.14,S],[-8.96,1.14,S]],.031,x),M([[2.32,5.19,S+.15],[2.32,5.04,S+.15],[-1.62,5.04,S+.15],[-1.62,5.35,S+.15]],.026,m),c(-.86,5.04,S+.15,.078,.16,.078,g,n,Math.PI/2);c(0,1.57,w+.14,5.8,3.14,.12,5527381);for(let S of[-2.9,2.9])c(S,2.95,w+.39,.54,5.9,.64,f);for(let S=0;S<18;S++)c(0,.14+S*.17,w+.217,5.28,.025,.045,u);c(0,3.31,w+.29,6.1,.35,.53,f),c(0,3.08,w+.57,1.22,.24,.08,16777194);for(let S of[-10,10,30])c(0,5.12,S,6.9,.29,.47,f),c(0,4.93,S,1,.085,.2,16777195);for(let S of[-6,7])c(S,1.41,_,Math.abs(S)*2-6,2.82,.12,f);c(-4.87,1.42,4.98,2.4,2.84,.53,f),c(-4.57,2.61,3.38,2.86,.42,2.72,f),c(-5.95,1.19,3.24,.08,2.38,2.92,9013889);for(let S of[3.6,4.04])c(-5.87,1.23,S,.1,.28,.17,u),c(-5.85,.56,S,.055,1.12,.054,u);c(-3.91,.145,4.19,.77,.082,.66,2698539);for(let S of[-4.18,-3.64])for(let G of[3.96,4.42])c(S,.071,G,.068,.068,.049,u,s);for(let S of[3.92,4.46])c(-4.24,.52,S,.035,.82,.035,12303801),c(-4.24,.95,S,.048,.06,.052,u);for(let S of[.61,.92])c(-4.24,S,4.19,.033,.033,.56,12106679);for(let S of[3.49,4.15])c(-4.76,.47,S,.3,.94,.3,2106410,n),c(-4.76,.93,S,.324,.08,.324,3421497,n);for(let S of[-4.72,-4.55,-4.41])c(S,.9,3.49,.14,.16,.28,14854697,t,.32);for(let S=0;S<4;S++)c(-4.76,.164+S*.33,2.51,1.19,.321,.82,10987166),c(-4.16,.297+S*.33,2.51,.047,.035,.855,12697528);c(-4.76,1.79,2.51,1.13,.93,.79,11831896),c(-4.185,1.79,2.51,.025,.92,.07,12361850);for(let S=0;S<3;S++)c(-3.84,.038+S*.068,2.46,.51,.066,.51,S===1?h:u);let P=new ae(.052,.185,.72,16);c(-3.84,.56,2.46,1,1,1,15541781,P),c(-3.84,.731,2.46,.096,.088,.096,f,n),c(-5.53,1.4,-4.205,.96,2.8,.88,f);for(let S of[-4.06,-4.34])c(-4.91,.315,S,.107,.62,.107,h,n),c(-4.91,.635,S,.068,.073,.068,u,n),c(-4.91,.7,S,.067,.04,.21,u),c(-4.81,.34,S,.016,.22,.114,15657690);c(-5.028,1.02,-4.2,.04,.39,.14,h);for(let S of[-4.2,5]){let G=S<0?-5.024:-2.995;c(G,1.69,S,.08,.13,.13,h),c(G,1.56,S+.16,.07,.094,.16,11903103)}c(-3.51,1.85,4.69,.37,.49,.04,7511215),c(-2.99,2.61,4.94,.08,.17,.17,u),c(-2.98,2.61,5.16,.09,.13,.12,h);for(let[S,G]of[[w,-3.95],[3.95,_]]){for(let N of[-.55,.55])c(N,4.83,(S+G)/2,.068,.14,G-S,u);for(let N=S+.1;N<G-.05;N+=.42)c(0,4.8,N,1.1,.04,.055,u);for(let N=0;N<6;N++)v([-.49+N*.054,4.86,S],[-.49+N*.054,4.86,G],.024,5398618);v([.33,4.89,S],[.33,4.89,G],.054,g);let E=Math.ceil((G-S)/4);for(let N=0;N<=E;N++){let K=S+.08+N*(G-S-.16)/E;for(let lt of[-.55,.55])c(lt,5.38,K,.029,1.1,.029,u);c(0,4.756,K,1.24,.044,.058,x)}}for(let S of[-3.66,3.66]){c(-1.51,2.62,S,9,.4,.32,f),c(-.12,2.32,S,.73,.19,.13,14875108);for(let G of[-.34,.1])c(G,2.47,S,.022,.18,.023,u)}for(let S of[-1,1]){let G=S*3.28;for(let[N,K]of[[2.43,.026],[2.62,.016]]){let lt=2.49-(N-2.43)*.23;M([[N,2.24,S*4.26],[N,2.24,G],[N,lt,G],[N,lt,0]],K,m);for(let ct of[1.02,2.86])v([N,lt,S*ct],[N,2.84,S*ct],.009,x),c(N,lt,S*ct,.041,.041,.043,x,s)}let E=S*4.65;M([[2.43,2.24,S*4.26],[2.43,2.24,E],[3.16,2.24,E],[3.16,.24,E]],.031,m),M([[-2.53,2.4,0],[-2.53,2.4,G],[-2.53,2.24,G],[-2.53,2.24,S*4.28]],.025,m),v([-2.53,2.24,S*4.28],[2.62,2.24,S*4.28],.023,m);for(let N of[-2.53,2.43])c(N,2.24,S*4.28,.055,.055,.088,g,s)}for(let S of[-2,2]){c(0,2.76,S,1.55,.072,.22,f);for(let E of[-.064,.064])c(0,2.694,S+E,.027,1.48,.027,16775644,n,Math.PI/2);let G=new _i(16775658,9,5);G.position.set(0,2.6,S),e.add(G)}for(let S of[-1,1]){let G=-S;c(S*1.57,.026,3.94,.19,.014,1.85,f);for(let E=0;E<10;E++)c(S*1.57,.026,3.94+G*(.92+E*.09),.94-.09*E,.014,.095,f)}c(5.35,4.46,52.95,1.41,2.74,.42,f),c(6.07,4.15,52.95,.048,.16,.31,15794147),c(8.47,4.45,53.14,.52,2.7,.32,f),c(5.11,4.06,53.23,.036,1.92,.036,h,n),c(5.61,5.02,53.23,.036,1,.036,h,n,Math.PI/2),c(6.11,5.29,53.23,.036,.54,.036,h,n),c(6.11,5.56,49.95,.055,.055,6.56,h,s);for(let[S,G]of[[5.11,5.02],[6.11,5.02],[6.11,5.56]])c(S,G,53.23,.049,.049,.049,h,i);for(let S=0;S<4;S++)c(pn,3.29+S*.23,55.59,.042,.042,4.84,d);for(let S=0;S<5;S++)for(let G of[-.04,.04])c(pn,3.61,53.26+S*1.16+G,.042,1.02,.043,d);c(pn,4.2,55.59,.059,.06,4.84,d),c(pn-.16,3.94,55.59,.089,.089,4.84,16741413,s),c(pn-.1,5.46,55.61,.21,.79,4.78,f),c(8.58,5.51,55.5,.28,.68,5,f),c(pn,3.1,55.61,.15,.07,4.75,f),c(8.21,3.56,53.43,.103,.57,.103,h,n),c(8.21,3.84,53.43,.098,.062,.098,h,i),c(8.21,3.93,53.43,.14,.064,.074,u),c(8.28,4.22,53.317,.11,.28,.025,h),c(8.74,4.43,55.5,.22,2.72,5,f);for(let S=50;S<58;S+=2)c(6.93,5.66,S,.18,.07,1.41,16776418);let T=new _i(15332845,6,9);T.position.set(6.94,5.34,56.5),e.add(T);for(let S=-15;S<51;S+=2.5){for(let G of[-6,6])S>=45||G<0&&(Math.abs(S)<5||S===42.5)||(c(G,.017,S,5.3,.02,.065,f),S<50&&(G>0||S>=5||S<=-7.5)&&c(Math.sign(G)*3.45,.017,S+1.25,.058,.02,2.5,f));S<42.5&&Math.abs(S+1.25)>5&&S%10!==0&&C(-6.14,S+1.25,S===7.5?-1:1,Math.abs(S)<10||S%5?f:5724512),S<45&&S%10!==5&&S!==-5&&S!==-2.5&&S!==-7.5&&C(6.24,S+1.25,-1,S===-10||S===0||S%5?f:4737874)}C(6.24,-1.25,-1,f);for(let[S,G]of[[6.45,"abgcd"],[6.05,"abged"]])for(let[E,N,K]of[["a",-.235,0],["g",0,0],["d",.235,0],["b",-.12,-.13],["c",.12,-.13],["e",.12,.13]])G.includes(E)&&c(-3.751+N,.013,S+K,K?.23:.047,.007,K?.041:.293,12434354);C(-6.14,45.28,1,f),C(-6.14,42.68,1,3487289),c(-6.14,.017,44.03,5.3,.02,.065,f),c(-3.45,.017,45.23,.058,.02,2.4,f),c(-3.45,.017,43.265,.058,.02,1.53,f),c(6,.017,45,5.3,.02,.065,f);function C(S,G,E,N){let K=(lt,ct,ft,Ct,it,Q,ot)=>c(S+E*lt,ct,G+ft,Ct,it,Q,ot);c(S,0,G,1,1,1,N,b("base",[[-2.14,.36],[-2.13,.84],[-1.88,1.02],[1.13,.97],[2.02,.83],[2.16,.56],[2.08,.31],[-1.85,.28]],1.69,E)),c(S,0,G,1,1,1,1911086,b("glass",[[-1.98,1.03],[-1.61,1.52],[.37,1.49],[1.22,.954]],1.56,E)),K(-.63,1.55,0,2.07,.075,1.62,N),K(2.173,.568,0,.105,.302,1.04,1514526),K(2.236,.49,0,.028,.15,.41,f),K(-2.16,.58,0,.046,.16,.46,f),K(-2.17,.37,0,.05,.11,1.61,u);for(let lt of[-1,1]){K(2.112,.762,lt*.637,.121,.12,.438,15526355),K(2.171,.42,lt*.695,.076,.125,.181,u),K(-2.136,.825,lt*.637,.085,.15,.492,10035497),K(-.42,1.24,lt*.85,.085,.51,.04,2236967),K(1.01,1.04,lt*.956,.19,.115,.18,N);for(let ct of[-1.29,.02])K(ct,.876,lt*.919,.174,.033,.03,10000789);for(let ct of[-1.37,1.35])c(S+E*ct,.32,G+lt*.83,.32,.32,.26,2237222,s),c(S+E*ct,.32,G+lt*.97,.19,.19,.028,9606293,s)}}function R(S,G,E,N,K){let lt=K??[3750728,8409676,11974062,4217459][Math.abs(N)%4],ct=(ft,Ct,it,Q,ot,_t,xt)=>c(S+E*ft,Ct+3.1,G+it,Q,ot,_t,xt);ct(0,.34,0,1.46,.18,.48,u),c(S-E*.39,3.65,G,.55,.23,.31,lt,i),c(S-E*.31,3.85,G,.52,.095,.286,2237223,i),ct(.54,.63,0,.19,.64,.46,lt),ct(.54,1.03,0,.14,.095,.72,u),ct(.65,.95,0,.09,.14,.21,f);for(let ft of[-1,1])ct(.54,1.18,ft*.29,.022,.34,.024,u),c(S+E*.54,4.46,G+ft*.29,.047,.061,.105,2369062,i),c(S+ft*.57,3.36,G,.26,.26,.15,2434858,s);ct(-.919,.61,0,.055,.105,.36,10890793),ct(-.91,.45,0,.032,.14,.27,14079179),N%3&&(c(S-E*.55,4.105,G,.17,.17,.154,[13223606,u,10579328,15062163][Math.abs(N)%4],i),ct(-.41,1.01,0,.042,.098,.235,4408394))}let O=new Set([8,16,17,23,29,30,31,38]);for(let S=-14;S<=Bn;S++)c(9.56,3.114,S,2.6,.016,.045,f),S%5&&S%5!==-1&&S>=-10&&!O.has(S)&&S!==-9&&S!==-8&&R(9.62,S+.5,S%7?1:-1,S),(S>=-10&&S<-4||S>=4&&S<=40)&&(c(4.52,3.114,S,2.4,.016,.045,f),S%5&&S%5!==-1&&S!==32&&S!==31&&R(4.52,S+.5,S%6?-1:1,S+3,S===-9?2049429:void 0));c(8.26,3.113,13,.063,.014,54,f);for(let[S,G]of[[-10,-5],[4,40]])c(5.72,3.113,(S+G)/2,.063,.014,G-S,f);for(let[S,G]of[[Bn,Kn],[Kn,Pr]]){let E=(S+G)/2,N=G-S;c((11+pn)/2,2.96,E,11-pn,.28,N,l),c(pn+.1,2.68,E,.35,.31,N,f);for(let lt=0;lt<5;lt++)c(pn,3.29+lt*.225,E,.042,.043,N,d);for(let lt=0;lt<=4;lt++){let ct=S+.16+lt*(N-.32)/4;for(let ft of[-.045,.045])c(pn,3.64,ct+ft,.039,1.11,.037,d)}let K=S;c(9.59,4.51,K,2.82,2.82,.48,f),c(9.59,5.58,E,2.82,.67,N,f),c(pn+.08,5.63,E,.26,.53,N,f),c(6.77,5.58,K,3.3,.59,.46,f)}c(pn+.03,4.5,Kn,.92,2.8,.54,f);let D=15951385;for(let S of[3.88,5.18]){let G=pn-.075-(S>4?.23:0);c(G,S,(Pr+Kn)/2,.092,.092,Pr-Kn,D,s),c(G,S/2+1.55,Kn+.37,.095,S-3.1,.095,D,n),c(G,S,Kn+.37,.104,.104,.104,D,i);for(let E=0;E<4;E++)c(G,S,Kn+.74+E*1.65,.106,.106,.046,u,s);c(G,3.55,Kn+.37,.1,.34,.1,f,n)}c(pn-.39,5.19,(Bn+Kn)/2,.087,.087,Kn-Bn,D,s),c(pn-.39,5.19,Bn,.087,.087,.087,D,i),c(pn-1.1,5.19,Bn,.087,1.42,.087,D,n,Math.PI/2),c(4.43,4.5,Bn,2.11,2.79,.48,f),c(5.66,3.42,Bn+.24,.124,.63,.124,h,n),c(5.66,3.78,Bn+.24,.123,.078,.12,u);for(let[S,G,E]of[[Bn+.28,Kn-.28,6],[Kn+.28,Pr-.28,6]]){let N=(G-S)/E;c(8.26,3.113,(S+G)/2,.062,.014,G-S,f);for(let K=0;K<=E;K++)c(9.56,3.114,S+K*N,2.6,.016,.045,f),!(K>=E||K===0||K===E-1||S>Kn&&K===1)&&R(9.62,S+(K+.5)*N,1,41+K,S>Kn&&K===2?14083112:void 0)}for(let S of[-10,5,10,15,20,25,30,35]){c(4.37,4.51,S,1.58,2.82,.48,f);for(let G of[-.11,.11])c(5.21,4.49,S+G,.049,2.78,.049,13869631),c(5.25,4.51,S+G,.085,.155,.13,h),c(5.3,4.51,S+G,.021,.073,.073,10364723)}c(4.31,4.5,-5,2.34,2.8,.49,f),c(4.82,4.23,-4.6,.96,1.76,.32,12433836),c(4.82,4.07,-4.426,.915,1.39,.035,14933968),c(4.82,4.964,-4.426,.915,.295,.035,14078662),c(4.43,4.06,-4.39,.037,.13,.025,u);let W=document.createElement("canvas");W.width=384,W.height=512;let z=W.getContext("2d");z.fillStyle="#732523",z.textAlign="center",z.font="bold 87px sans-serif",z.fillText("\u6D88\u9632\u6813",192,104),z.font="bold 46px sans-serif",z.fillText("HYDRANT",192,160),z.strokeStyle="#8d5547",z.lineWidth=4;for(let S=0;S<3;S++){let G=194+S*94;z.strokeRect(48,G,288,94),z.fillText(String(S+1),88,G+65);for(let E=0;E<3;E++)z.fillRect(139,G+24+E*16,148-17*E,5)}let k=new Qe(W);k.colorSpace=Pe;let F=new St(new je(.51,.68),new xn({map:k,transparent:!0}));F.position.set(4.82,4.25,-4.404),e.add(F),c(5.05,4.96,-4.388,.096,.096,.047,9771050,s),c(5.05,4.96,-4.355,.039,.039,.028,u,s);let U=new St(new fs(.064,12,8),new xn({color:16720181}));U.position.set(4.57,4.96,-4.386),e.add(U);let H=new _i(16717606,.14,.55);H.position.set(4.57,4.96,-4.29),e.add(H);for(let S=0;S<4;S++)for(let G=0;G<5;G++)c(4.77+S*.026,4.91+G*.019,-4.403,.009,.009,.01,u);c(5.38,5.23,-4.65,.037,1.35,.037,h,n),c(5.33,4.57,-4.65,.035,.15,.035,h,n,Math.PI/2),c(5.14,3.3,-4.63,.027,.21,.027,u,n),c(4.93,3.2,-4.63,.029,.47,.029,u,n,Math.PI/2);for(let S of[-.105,.105])c(5.596,3.59,-5+S,.094,.55,.094,h,n),c(5.596,3.86,-5+S,.092,.068,.092,h,i),c(5.596,3.955,-5+S,.16,.043,.048,u),c(5.684,3.62,-5+S,.012,.19,.068,f);c(5.491,4.39,-5,.018,.38,.116,h);let Y=new ii(.326,.019,6,24);function j(S,G,E=4.57,N=1){let K=[5404011,14402129,4474705,8552075][G%4];function lt(ct,ft,Ct,it,Q,ot=.033){c(E+N*(ct+Ct)/2,3.1+N*(ft+it)/2,S,N*Math.hypot(Ct-ct,it-ft),ot,ot,Q,t,Math.atan2(it-ft,Ct-ct))}for(let ct of[-.54,.54]){c(E+N*ct,3.1+N*.345,S,N,N,N,2368297,Y);for(let ft=0;ft<6;ft++)c(E+N*ct,3.1+N*.345,S,N*.63,.007,.007,12041143,t,ft*Math.PI/6)}for(let[ct,ft,Ct,it]of[[-.54,.345,-.18,.79],[-.54,.345,0,.31],[0,.31,-.23,.92],[0,.31,.36,.79],[-.18,.79,.36,.79],[.54,.345,.29,1.05]])lt(ct,ft,Ct,it,K);c(E-N*.23,3.1+N*.93,S,.24,.07,.16,u),c(E+N*.29,3.1+N*1.05,S,.045,.042,.53,u)}for(let S=0;S<6;S++)j(-13.48+S*.574,S);for(let S=0;S<3;S++)j(-10.58-S*.62,S+1,9.59);j(-12.49,3,9.03,.72);for(let S=0;S<=6;S++)c(4.43,3.114,-13.8+S*.574,2.55,.015,.032,f);c(5.72,3.113,-12.08,.056,.016,3.45,f),c(5.07,4.51,Qs,.94,2.82,.55,f),c(9.75,4.51,Qs,2.5,2.82,.26,f);for(let[S,G]of[[3.08,4.6],[5.54,8.5]]){for(let E=0;E<5;E++)c((S+G)/2,3.29+E*.22,Qs,G-S,.042,.045,d);for(let E=0;E<=2;E++)c(S+(G-S)*E/2,3.65,Qs,.048,1.1,.055,d)}c(9.69,4.97,-14.62,2.92,.14,.15,l,t,-.69);for(let S of[5.32,5.45])c(6.95,S,-14.43,7.76,.042,.046,14856783);for(let S=0;S<3;S++)c(8.01+S*.98,3.18,-13.86,.16,.15,1.38,8414278);for(let S=0;S<7;S++)c(9,3.277,-14.43+S*.19,2.29,.07,.142,10518610);for(let S=0;S<4;S++){let G=8.24+S*.51,E=-13.78-S%2*.13;c(G,3.46,E,.56,.28,.88,11971997),c(G,3.685,E,.5,.17,.83,13878960,t,.06-S*.04),S!==0&&(c(G,3.96,E,.49,.38,.58,10845004,t,.13-S*.09),c(G,4.16,E,.06,.019,.58,12755574,t,.13-S*.09))}for(let S of[-10,5,15,25,35])c(5.37,3.43,S,.21,.66,.21,h),c(5.37,3.8,S,.13,.1,.14,u),c(5.18,4.31,S,.022,.44,.15,h),c(3.56,4.54,S+.31,.066,2.84,.066,14726224);for(let S of[5.88,8.05])c(S,5.43,13,.075,.084,55,14200654);for(let S=-12.5;S<50;S+=5){c(7,5.5,S,1.58,.055,.56,16382708);let G=new _i(16776688,10,6);G.position.set(7,5.32,S),e.add(G)}let q=Su(),$=q.onBeforeCompile;q.onBeforeCompile=S=>{$(S),S.vertexShader=`varying vec3 garagePoint;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 garagePoint=(instanceMatrix*vec4(position,1.)).xyz;`),S.fragmentShader=`varying vec3 garagePoint;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
    diffuseColor.rgb*=1.+3.35*spill;`)};for(let[S,G]of o){let E=new ls(S,S===r?q:S===a?new xn({toneMapped:!1}):new Ot,G.length);G.forEach(([N,K],lt)=>{E.setMatrixAt(lt,N);let[ct,ft,Ct]=N.elements.slice(12,15),it=S!==r&&K!==D&&K!==16741413&&ct>3&&ft>=2.95?Math.max(0,Math.min(1,(Ct-25)/11)):0,Q=ft>=2.95?.94-.52*it:.64,ot=S!==r&&ft<2.26&&Math.abs(ct)>3.8&&Math.abs(Ct)>5.2,_t=ft<.05&&Math.abs(ct)<1.7&&N.elements[10]>40,xt=S===a?1.35:_t?.33:ot?.21:ft===2.96?.87:Q*(1-.18*Math.abs(ct)/8+.06*Math.cos(Ct*1.25));E.setColorAt(lt,new jt(K).multiplyScalar(xt))}),E.castShadow=E.receiveShadow=!0,e.add(E)}return e}function H1(e,t,n){if(e===-1&&-t>Bn-.58&&-t<Pr+.58){let i=n-6,s=-t;return s>Pr-.58?i>6.48&&i<7.76:Math.abs(s-Bn)<.58?i>6.16&&i<7.83:Math.abs(s-Kn)<.63?i>5.98&&i<7.83:i>pn+.36&&i<8.02}return e===-1&&t>12.1&&t<=13.1&&n>14.04||e===-1&&t>13.1&&(n>13.51||t>14.16&&n<11.88)||e===-1&&t>4.42&&t<5.58&&n<=12.04?!1:e===-1&&t<-Pr-.58&&t>-57.55?n>pn+6.36&&n<14.19:e===-1&&t<-4.4&&Math.abs(t-5*Math.round(t/5))<.58&&n>=13.83?!1:e===-1?Math.abs(t)<3.39&&n>0&&n<13.65||t>-58.3&&t<-Qs-.38&&n>(t<-51?12.44:11.84)&&n<14.26:Math.abs(t)<2.06&&n<.72||t<-1.76&&n<2.78||t<-3.05&&n<3.5?!1:Math.abs(t)<3.39&&n>0&&n<8.54||t>-46.8&&t<34.9&&n>3.5&&n<8.54}var Qs,Pr,Kn,Bn,pn,W1=Te(()=>{bo();Cn();Qs=-14.79,Pr=53,Kn=46.5,Bn=40,pn=4.82});function q1(e,t){return e<46||e>48.2?!1:!!(e<46.94&&Ir.some(n=>Math.abs(t-n)<1.39)||e>47.32&&X1.some(n=>Math.abs(t-n)<1.41)||e>47.35&&Math.abs(t-14.2)<.62)}function Y1(e,t){let o=(f,h,d,u,m,x,g)=>e(f,t+h,d,u,m,x,g),l=3.5633333333333335;for(let f=0;f<15;f++){let h=-25.45+(f+.5)*l;o(48.18,1.37,h,.18,2.74,l,14933970),o(48,.06,h,.22,.12,l,3683895),o(48.032,1.65,h,.1,1.35,l-.34,5398880),o(47.97,.96,h,.28,.062,l-.34,14933970);for(let u=0;u<5;u++)o(47.96,1.65,h+(u-2)*(l-.34)/4,.065,1.36,.042,12567228);for(let u of[1,2.03,2.31])o(47.95,u,h,.06,.04,l-.34,12567228);for(let u=1;u<=9;u++)o(48.083,.115+u*.086,h,.017,.009,l,7829103);for(let u=-5;u<=5;u++)o(48.081,.51,h+u*.316,.019,.81,.01,7829103);let d=h-l/2;o(47.95,1.37,d,.45,2.74,.39,14933970),o(47.95,.062,d,.47,.124,.41,3683895);for(let u=1;u<=7;u++)o(47.718,.12+u*.35,d,.016,.009,.4,7829103);for(let u=-2;u<=2;u++)o(47.718,1.42,d+u*.074,.016,2.56,.009,7829103);for(let u of[-1,1])for(let m=0;m<6;m++)o(47.76+m*.075,1.42,d+u*.198,.009,2.56,.01,7829103);o(47.08,2.64,d,2.19,.28,.32,14933970),o(47.11,2.74,h,.19,.065,1.12,16776173),(f===2||f===13)&&(o(47.69,.4,d,.12,.56,.16,11482161),o(47.69,.57,d,.13,.13,.17,3683895),o(47.706,1.47,d,.028,.42,.15,11612720))}for(let[f,h]of[[-25.45,Ir[0]-1.06],[Ir[0]+1.06,Ir[1]-1.06],[Ir[1]+1.06,28.1]]){let d=(f+h)/2,u=h-f;o(46.05,.36,d,.16,.72,u,14933970);for(let x=1;x<9;x++)o(46.136,x*.083,d,.015,.008,u,7829103);for(let x=f+.16;x<h;x+=.34)o(46.136,.36,x,.015,.72,.009,7829103);for(let x of[.87,1.17])o(46.05,x,d,.053,.05,u,12567228);let m=Math.ceil(u/1.28);for(let x=0;x<=m;x++)o(46.05,.95,f+x*u/m,.045,.46,.045,12567228)}for(let f of Ir){o(46.1,.625,f,.14,1.25,2.12,10262928),o(46.37,.58,f,.56,.13,2.12,10262928),o(46.37,.65,f,.43,.022,1.89,4868421),o(46.62,.72,f,.1,.29,2.12,10262928);for(let h of[-1,1]){o(46.36,.64,f+h,.63,1.28,.12,10262928);let d=f+h*.54;o(46.19,1.19,d,.037,.23,.037,4610668),o(46.13,1.3,d,.15,.034,.034,12567228),o(46.29,1.09,d,.22,.048,.046,12567228),o(46.4,1.055,d,.045,.089,.045,12567228),o(46.24,1.16,d,.028,.029,.136,5861495),o(46.24,1.126,d,.028,.078,.028,12567228)}o(46.182,1.11,f,.024,.16,.39,6524569)}for(let f of X1){o(47.8,.77,f,.49,.049,2.04,11250080),o(47.8,.706,f,.4,.076,1.97,3683895);for(let h of[-1,1])for(let d of[47.61,47.99])o(d,.35,f+h*.88,.039,.7,.039,3683895)}o(47.81,.46,14.2,.41,.055,.48,10385741),o(48,.73,14.2,.046,.51,.48,10385741);for(let f of[47.65,47.98])for(let h of[14.02,14.38])o(f,.22,h,.033,.44,.033,3683895);o(46.1,2.67,1.33,.25,.2,53.55,14933970);for(let f=-24;f<28;f+=3.56){let h=Ir.find(u=>Math.abs(u-f)<1.15),d=h===void 0?f:h+Math.sign(f-h)*1.18;o(46.12,1.36,d,.112,2.72,.13,14933970)}for(let f=0;f<10;f++)o(46.1,1.96+.063*f,12.57,.142,.041,30.92,12960693)}var Ir,X1,Z1=Te(()=>{Ir=[-5.6,22.65],X1=[-5.6,22.65,28.87]});function Hu(e,t){return t>-33.9&&t<-32.38&&e>7.18&&e<12.22?!0:e>7.18&&e<10.44&&t>=-32.38&&t<-30.21}function J1(e,t){let n=(h,d,u,m,x,g,_,w)=>e(h,d+t,u,m,x,g,_,w);n(9.27,-.11,-30.99,4.94,.22,6.62,12433316),n(9.27,2.87,-30.99,4.94,.15,6.62,15394264),n(12.88,.015,Qa,2.28,.03,.14,10857128),n(12.88,2.55,Qa,2.28,.44,.18,15394264),n(12.88,.004,-30.875,2.28,.008,6.39,12433316);for(let h of[11.79,13.96])n(h,1.24,Qa,.1,2.48,.16,3750974);n(14.01,2.46,-31.01,.12,.72,6.72,15394264),n(11.76,2.46,-35.47,.14,.72,2.65,15394264),n(14.01,2.46,-35.47,.14,.72,2.65,15394264),n(12.88,2.53,-27.69,2.3,.54,.18,13748911),n(13.97,1.36,-27.82,.16,2.72,.26,13748911),n(12.88,.012,Qa-.58,2.28,.024,1.01,5460820),n(12.88,.032,Qa,2.26,.035,.115,10857128),n(9.21,.36,-27.77,4.82,.72,.16,13748911),n(9.21,.74,-27.8,4.82,.05,.27,15394264);for(let h=0;h<=6;h++)n(6.83+h*.79,1.73,-27.77,.055,2.08,.1,10857128);for(let h of[1.92,2.66])n(9.21,h,-27.77,4.82,.055,.1,10857128);n(8.95,.76,-28.55,3.36,.075,.76,8477758);for(let h of[7.46,10.44])n(h,.36,-28.55,.065,.72,.59,3750974);for(let h of[7.88,8.95,10.02]){n(h,.45,-29.28,.47,.06,.43,13476683),n(h,.72,-29.49,.47,.45,.055,13476683);for(let d of[-1,1])for(let u of[-1,1])n(h+d*.18,.22,-29.28+u*.17,.032,.44,.032,3750974)}n(9.15,2.74,-31.15,1.36,.08,.21,16775132),n(11.03,.24,-31.04,.86,.48,1.94,8477758),n(11.03,.49,-31.04,.9,.04,1.97,15394264);let c=-32.05,l=4.32,f=l/5;for(let h of[c,c+l])n(11.65,1.36,h,.57,2.72,.11,13748911);for(let h of[.055,2.65])n(11.65,h,c+l/2,.54,.11,l,8477758);for(let h of[-1,1]){let d=new Kt(1,.046,Math.SQRT2).rotateX(h*Math.PI/4);for(let u=0;u<5;u++)for(let m=0;m<3;m++){if((m+u)%2!==(h>0?0:1))continue;let x=.06+(m+.5)*f,g=c+(u+.5)*f;n(11.64,x,g,.51,f+.03,f+.03,8477758,d),n(11.91,x,g,.032,f+.03,f+.03,15394264,d)}}n(11.75,1.38,-26.57,.16,2.76,2.24,13748911),n(11.94,2.54,-26.56,.48,.51,2.22,13748911),n(12.88,.007,-27.63,2.26,.014,.09,11314839),n(12.71,.375,-25.51,2.8,.75,.18,13748911);for(let h=1;h<9;h++)n(12.71,h*.077,-25.606,2.8,.008,.014,6841947);for(let h=0;h<8;h++)n(11.38+h*.36,.35,-25.606,.009,.7,.014,6841947);for(let h of[11.4,12.78,14.03])n(h,.95,-25.51,.042,.5,.045,10857128);for(let h of[.85,1.19])n(12.66,h,-25.49,2.7,.052,.071,10857128)}var j1,Qa,$1=Te(()=>{Cn();j1=[6.8,11.75,12.4,15.24,-34.3,-27.68],Qa=-34.14});function em(e,t){return Hu(e,t)?!0:e<12.19&&e>11.74&&t>-32.38&&t<-27.45||t>-26.2&&t<-25.4&&tm.some(n=>Math.abs(e-n)<1.02)||Math.abs(e-Q1)<1.32&&t>-26.44&&t<-25.4||q1(e,t)?!1:e>39.42&&e<47.8&&t>32.6&&t<34.18||e>44.18&&e<45.7&&t>28.45&&t<33.36||e>44.18&&e<47.82&&t>28.45&&t<29.59?!0:K1.slice(0,3).some(([n,i,s,r])=>e>n+.32&&e<i-.32&&t>s+.32&&t<r-.32)}function nm(e,t){return Hu(e,t)?Wu:e<11.74||t>=tr?0:t<=28.1||e>=46.04?Wu:e<43.84?0:Lr*Math.min(Dr,Math.ceil((tr-t)/Tf))}function im(e,t,n=[]){let i=K1.map(([s,r,a,o],c)=>[s,r,11.08,c===4?14.18:15.24,a,o]);i.push(j1,[48.16,48.35,12.45,15.24,-25.45,28.1],...n),i.push([43.9,46.05,13.17,14.92,-24.9,27.8],[48.16,53.2,11.08,14.18,32.28,34.56],[41.2,43.84,12.28,16.6,28.1,29.88],[46.04,48.17,12.42,15.18,30.04,32.28]),Ef(e,t,i)}function Ef(e,t,n){let i=Math.min(...n.map(r=>r[2])),s=Math.max(...n.map(r=>r[3]));for(let r of t){let a=e.get(r);if(!a)continue;let o=[];for(let c of a){let[l,f]=c,h=l.elements;if(h[1]||h[2]||h[4]||h[6]||h[8]||h[9]||h[13]+h[5]/2<=i||h[13]-h[5]/2>=s){o.push(c);continue}let d=[[h[12]-h[0]/2,h[12]+h[0]/2,h[13]-h[5]/2,h[13]+h[5]/2,h[14]-h[10]/2,h[14]+h[10]/2]],u=d[0];for(let m of n){let x=[];for(let g of d){if([0,2,4].some(w=>g[w]>=m[w+1]||g[w+1]<=m[w])){x.push(g);continue}let _=g.slice();for(let w of[0,2,4]){if(_[w]<m[w]){let A=_.slice();A[w+1]=_[w]=m[w],x.push(A)}if(_[w+1]>m[w+1]){let A=_.slice();A[w]=_[w+1]=m[w+1],x.push(A)}}}d=x}for(let m of d){if(m===u){o.push(c);continue}let[x,g,_,w,A,p]=m;Math.min(g-x,w-_,p-A)>.001&&o.push([new fe().makeScale(g-x,w-_,p-A).setPosition((x+g)/2,(_+w)/2,(A+p)/2),f])}}e.set(r,o)}}function sm(e){function i(s,r,a,o,c){e((s+r)/2,c-.11,(a+o)/2,r-s,.22,o-a,9604741),e((s+r)/2,c+2.87,(a+o)/2,r-s,.15,o-a,14209730)}i(11.74,14.02,-52,-27.68,ke),i(11.74,48.17,-27.68,-25.45,ke),i(46.04,48.17,-25.45,30.04,ke),i(39.1,48.17,tr,34.56,11.1),J1(e,ke),R_(e),P_(e);for(let[s,r]of[[14,19.82],[21.78,28.9],[32.7,46.05]]){let a=r-s,o=Math.ceil(a/1.14),c=(s+r)/2;for(let l=0;l<=o;l++)e(s+l*a/o,ke+.965,-25.5,.044,.45,.044,11646651);for(let l of[.86,1.18])e(c,ke+l,-25.5,a,.052,.062,11646651)}e(30.025,ke+.37,-25.49,32.05,.74,.17,14209730),e(30.025,ke+.754,-25.49,32.05,.028,.194,15261899),e(46.05,ke+.36,-25.2,.16,.72,.55,14209730);for(let s of[.88,1.19])e(46.05,ke+s,-25.21,.068,.054,.62,11646651);Y1(e,ke);for(let s=-50;s<-34.5;s+=3.45){e(12.88,ke+2.41,s,1.18,.06,.2,16119015);for(let r of[11.76,14])e(r,ke+1.28,s,.055,2.56,.12,11646651)}}function R_(e){let t=(o,c,l,f,h,d,u)=>e(o,ke+c,l,f,h,d,u);for(let o=16;o<46;o+=5.9){t(o,2.63,-26.56,.34,.35,2.24,14933452),t(o,2.52,-27.63,5.9,.58,.16,14933452),t(o,2.61,-25.5,5.9,.4,.18,14933452),t(o,1.35,-27.53,.42,2.7,.26,14933452),t(o,.075,-27.53,.44,.15,.29,4540745);for(let c=1;c<22;c++)t(o,.12*c,-27.391,.42,.007,.013,10065548);t(o+2.9,2.76,-26.55,1.25,.08,.18,16775906)}for(let o=1;o<10;o++)t(30.025,.077*o,-25.582,32.05,.009,.012,10065548);for(let o=0;o<90;o++)t(14+.355*o,.37,-25.582,.009,.74,.012,10065548);for(let o of[.9,2.39])t(30.8,o,-25.52,3.8,.29,.23,14933452);for(let o of[-1,1]){t(30.8+o*1.67,1.65,-25.52,.46,1.24,.23,14933452);for(let c=0;c<16;c++){let f=.32*(c+.5)/16,h=.32-Math.sqrt(.32*.32-f*f);for(let d of[-1,1])t(30.8+o*(1.44-.32+f),1.645+d*(.6-h/2),-25.52,.32/16,h,.23,14933452)}}let a=Q1;t(a,.78,-25.86,1.96,.12,.64,10065548),t(a,.85,-25.86,1.73,.035,.48,4540745),t(a,1.03,-25.56,1.96,.53,.13,10065548);for(let o of[-1,1])t(a+o*.94,.65,-25.85,.11,1.3,.66,10065548),t(a+o*.43,1.12,-25.75,.047,.05,.26,11515574),t(a+o*.43,1.08,-25.88,.05,.11,.045,11515574);for(let o of tm){for(let c of[.37,.54,.72])t(o,c,-25.9,1.39,.024,.026,11515574);for(let c of[0,.14,.28])t(o,.37,-25.9+c,1.39,.022,.026,11515574);for(let c of[-.68,0,.68]){t(o+c,.55,-25.9,.028,.38,.027,11515574);for(let l of[.37,.72])t(o+c,l,-25.74,.025,.028,.34,11515574)}if(o===33.6)for(let c=-2;c<=2;c++)t(o+c*.26,.54,-25.74,.235,.3,.23,9849906),t(o+c*.26,.73,-25.74,.24,.16,.21,5268788)}t(48,1.27,-26.55,.12,2.54,2.12,3624018);for(let o of[-27.54,-26.58,-26.49,-25.54])t(47.91,1.25,o,.07,2.5,.064,11515574);for(let o of[.1,1.01,2.46])t(47.91,o,-26.54,.07,.08,2.05,11515574);for(let o of[-26.69,-26.39])t(47.85,1.13,o,.06,.34,.035,4540745)}function P_(e){e(43.85,11.11,33.42,9.5,.02,2.25,4736844);for(let o=0;o<33;o++)e(39.23+o*.28,11.123,33.42,.008,.004,2.25,7829113);for(let o=0;o<8;o++)e(43.85,11.123,32.42+o*.28,9.5,.004,.008,7829113);e(40.5,11.13,33.42,.53,.018,2.25,12434096),e(43.53,12.6,32.15,.6,3,.46,10262928),e(43.43,12.63,34.64,9.78,3.06,.19,10262928),e(46.09,13.21,31.14,.14,4.22,2.32,15263455),e(47.12,12.59,32.18,2.11,3.03,.19,15263455),e(50.68,11.04,33.42,5.06,.12,2.28,2697517);for(let o of[32.22,34.62])e(50.68,12.63,o,5.06,3.1,.12,8552311);e(50.68,14.17,33.42,5.06,.1,2.28,10262928),e(53.16,12.64,33.42,.08,3.1,2.28,3684411);for(let o=0;o<9;o++)e(50.82+o*.27,11.16+o*.15,33.42,.27,.16,2.12,6447713);for(let o of[41.75,42.44])e(o,11.96,32.31,.62,1.68,.58,11646651),e(o,12.25,32.61,.47,.68,.025,3618876),e(o,12.31,32.66,.081,.19,.11,11646651),e(o,11.91,32.68,.47,.046,.21,2697517),e(o,12.65,32.63,.19,.048,.033,11679054);e(45.24,12.54,34.47,.12,2.88,.12,11544624),e(44.72,12.51,34.46,.72,.93,.16,14867405);for(let o of[44.52,44.83])e(o,12.82,34.36,.086,.086,.04,13580598);e(43.76,13.34,31.04,.15,4.48,2.34,10262928);for(let o=0;o<6;o++)e(43.84,11.44+o*.58,31.04,.012,.014,2.33,7499624);for(let o of[30.07,31.91])e(43.9,11.99+(32-o)*.5,o,.16,.06,.056,11646651);e(43.88,12,32.24,.18,.055,.06,11646651),e(43.96,12,32.14,.06,.056,.25,11646651);for(let o of[43.32,46.9]){e(o,12.31,34.48,1.58,2.39,.09,11646651);for(let c=0;c<18;c++)e(o-.71+c*.083,12.34,34.42,.076,2.17,.045,c%2?9602420:11773077);e(o,12.41,34.38,1.59,.056,.053,11646651),e(o,12.27,34.38,.061,2.31,.054,11646651)}for(let o of[12.15,12.49,12.93])e(45.24,o,34.38,.16,.08,.18,10761769);e(44.94,12.21,34.34,.26,.22,.032,15591131),e(Eo,gs-.12,(28.1+bf)/2,2.2,.24,bf-28.1,10262928),e(Eo,15.24,30.26,2.2,.17,4.32,15263455);for(let o=0;o<Dr;o++){let c=tr-Tf*(o+.5),l=11.1+(o+1)*Lr;e(Eo,l-.12,c,2.2,.24,Tf,10262928),e(Eo,l+.003,c+.125,2.18,.007,.029,12434096)}let r=tr-bf,a=new ae(.029,.029,Math.hypot(r,Lr*Dr),12);a.rotateX(-Math.atan2(r,Lr*Dr)),e(43.96,(11.1+gs)/2+.91,(tr+bf)/2,1,1,1,7566969,a);for(let o of[30.07,31.91])e(43.96,12.01+(tr-o)*.5,o,.05,.12,.05,11646651);e(43.86,12.23,31.84,.045,.13,.16,14601641),e(Eo,gs+.18,28.15,2.2,.36,.15,10262928);for(let o=0;o<4;o++)e(Eo,gs+.47+o*.2,28.15,2.2,.047,.05,11646651);for(let o of[43.92,45,46])e(o,gs+.72,28.15,.046,.76,.046,11646651);e(46.035,gs+.075,29.06,.055,.15,1.79,10262928),e(46.04,ke+.005,29.06,.055,.015,1.79,11646651);for(let o=0;o<13;o++)e(46.09,ke+1.83+o*.064,26.04,.13,.039,4.06,13092024);e(46.09,ke+1.38,28.045,.13,2.76,.114,15263455),e(46.09,ke+2.16,26.04,.15,.85,.068,15263455),e(47.91,ke+1.38,28.03,.46,2.76,.39,15263455),e(47.91,ke+.063,28.03,.49,.126,.41,2697517);for(let o=0;o<8;o++)e(47.675,ke+.2+o*.35,28.03,.016,.009,.39,8157555);for(let o=0;o<5;o++)e(47.674,ke+1.41,27.88+o*.075,.016,2.56,.009,8157555);for(let o=0;o<10;o++)e(48.062,ke+.07+o*.088,29.17,.022,.008,1.78,8157555);for(let o=0;o<7;o++){let c=43.69-o*.3,l=gs+Lr*(o+1);e(c,l-.12,28.99,.3,.24,1.78,10262928);for(let f of[28.16,29.81]){e(c,l+.2,f,.31,.54,.12,10262928);for(let h=0;h<4;h++)e(c+.115-h*.075,l+.95+h*.0375,f,.087,.06,.055,11646651)}}e(42.57,14.04,29.89,2.67,3.47,.16,10262928);for(let o=0;o<5;o++)e(42.57,12.42+o*.57,29.802,2.67,.015,.02,7695976);e(43.84,13.19,29.96,.22,.06,.06,11646651),e(43.92,13.19,29.87,.057,.055,.18,11646651),e(41.47,gs+.93,28.98,.62,.24,1.82,10262928),e(41.21,gs+1.27,28.98,.12,.44,1.82,10262928);for(let o=0;o<3;o++)e(41.21,gs+1.59+o*.22,28.98,.05,.05,1.82,11646651);e(48.15,ke+1.33,29.07,.16,2.66,1.94,15263455),e(48.04,ke+1.65,29.07,.1,1.36,1.84,5859689);for(let o of[28.18,29.07,29.96])e(47.97,ke+1.65,o,.06,1.38,.044,11646651);e(47.12,ke+.006,1.17,1.93,.011,55.35,10262928)}var Eo,tr,Dr,Tf,Lr,bf,gs,Wu,ke,K1,Q1,tm,rm=Te(()=>{Z1();$1();Cn();Eo=44.94,tr=32.28,Dr=8,Tf=.3,Lr=.15,bf=tr-Dr*Tf,gs=11.1+Dr*Lr,Wu=(Dr+1)*Lr,ke=11.1+Wu,K1=[[11.74,14.02,-52,-25.45],[11.74,48.17,-27.68,-25.45],[46.04,48.17,-27.68,30.04],[43.84,46.04,28.1,32.6],[39.1,48.17,32.28,34.56]],Q1=20.8,tm=[24.4,27.2,33.6,44.65]});function hi(e,t){if(e.lowerRun){let n=e.end-e.lowerRun,i=e.lowerRun*e.lowerGrade;return t>=n?-e.drop+Math.max(0,e.end-t)*e.lowerGrade:-(e.drop-i)*Math.max(0,t-e.start)/(n-e.start)}return-e.drop*Math.max(0,Math.min(1,(t-e.start)/(e.end-e.start)))}function Xu(e,t){return Si.find(n=>e>=n.start&&e<=n.end&&Math.abs(t-n.z)<n.half-.24)}function om(e,t,n){for(let i of Si){if(e===i.level&&t<i.end+.15)return t>=i.start-.16&&Math.abs(n-i.z)<i.half-.24;if(e===0){if(t>-84.9&&t<i.start&&Math.abs(n-i.z)<i.half-.24)return!(i.level===-2&&Math.abs(t+81)<.48&&Math.abs(n-i.z)<.37);if(t>=i.start&&t<i.end&&Math.abs(n-i.z)<i.half+.2)return!1}}return e===0&&t>=Si[0].start-.3&&t<=Si[0].end+.3&&n>49.11&&n<50.43||e===0&&(t>-76.96&&t<-65.92&&Math.abs(n-54.21)<.45||t>-78.89&&t<-65.51&&Math.abs(n-56.86)<.45||Math.abs(t+65.89)<.44&&n>55.38&&n<57.27||n>49.48&&n<56.55&&t<-80.16&&t>-80.96)?!1:e===0&&t>-80.56&&t<-78.83&&n>47.4&&n<56.64||e===0&&t>-80.56&&t<-66&&n>54.4&&n<56.64?!0:null}function am(e,t,n){function o(m,x,g,_,w,A,p,y){let b=m.end-m.lowerRun;if(m.lowerRun&&x<b&&b<g){o(m,x,b,_,w,A,p,y),o(m,b,g,_,w,A,p,y);return}let v=hi(m,g)-hi(m,x),M=Math.atan2(v,g-x),P=new St(new Kt(Math.hypot(g-x,v),p,w),new Ot({color:y,roughness:.87}));P.rotation.z=M,P.position.set((x+g)/2+Math.sin(M)*p/2,(hi(m,x)+hi(m,g))/2+A-Math.cos(M)*p/2,_),P.receiveShadow=P.castShadow=!0,e.add(P)}for(let m of Si){let R=function(E,N,K,lt,ct){let ft=Math.round((N-E)/.162),Ct=Math.round((lt-K)/.162);for(let it=0;it<=ft;it++)t(E+it*(N-E)/ft,(lt+K)/2,v-ct,.062,lt-K,.148,10262928);for(let it=0;it<=Ct;it++)C(E,N,K+it*(lt-K)/Ct,ct,.063,.15)},D=function(E,N,K,lt,ct,ft){let Ct=new Kt,it=Ct.attributes.position;for(let Q=0;Q<it.count;Q++){let ot=it.getX(Q)<0?E:N;it.setY(Q,it.getY(Q)<0?ct(ot):ft(ot))}Ct.computeVertexNormals(),t((E+N)/2,0,K,N-E,1,lt,10262928,Ct)},F=function(E,N){let K=N.clone().sub(E),lt=E.clone().lerp(N,.5);t(lt.x,lt.y,lt.z,1,K.length(),1,12007720,z)[0].makeRotationFromQuaternion(new Wn().setFromUnitVectors(new V(0,1,0),K.normalize())).scale(new V(1,E.distanceTo(N),1)).setPosition(lt)},{start:x,end:g,half:_,z:w,drop:A}=m,p=(x+g)/2,y=g-x,b=m.level===-2;o(m,x,g,w,_*2,0,.16,b?9472898:11183515),t((-82+x)/2,-.07,w,x+82,.14,2*_,10262928);for(let E of[-1,1]){let N=w+E*(_+.09);if(b&&E===1){let K=Si[0].end;t((x+K)/2,-A/2-.01,N,K-x,A+.07,.18,10262928);let lt=new ni;lt.moveTo(K,-A-.1);for(let ct of[K,g-m.lowerRun,g])lt.lineTo(ct,hi(m,ct));lt.lineTo(g,-A-.1),lt.closePath(),t(0,0,N-.09,1,1,1,10262928,new Ii(lt,{depth:.18,bevelEnabled:!1}))}else b&&t(p,-A/2-.01,N,y,A+.07,.18,10262928);o(m,x,g,w+E*(_-.08),.16,.09,.1,12695978),b&&t(p,1.52,N,y,3.08,.18,10262928)}t(g-.1,-A+.026,w,.24,.036,2*_,3618873);for(let E=-_+.06;E<_;E+=.047)t(g-.1,-A+.05,w+E,.24,.017,.014,7828323);if(b){for(let N=g-.51;N>x+.12;N-=.42)o(m,N,N+.112,w,5.68,.007,.01,5459537);for(let N=x+.5;N<Si[0].end-1.2;N+=2.4)o(m,N,N+1.2,w,.09,.014,.012,15458733);for(let N of[-1,1])o(m,x,Si[0].end,w+N*2.64,.08,.017,.012,15131355);for(let N=x+3;N<-44.56;N+=5){let lt=(N<Si[0].end?3.12:-.285)-.145;t(N,lt,w,.28,.29,5.96,10262928),t(N,lt-.17,w,.12,.065,1.24,16776423)}let E=new _i(16772828,46,18,1.7);E.position.set(x+10,hi(m,x+10)+2.24,w),e.add(E),t(-70,3.23,w,20,.22,6.02,10262928);continue}let v=w-_,M=-80.78,P=x+4.58,T=P+.19,C=(E,N,K,lt,ct,ft,Ct=10262928)=>t((E+N)/2,K,v-lt,N-E,ct,ft,Ct);C(M,x,.166,.18,.34,.36),C(M,T,.945,.18,.57,.36),R(M,T,.34,.66,.41),R(M,T,1.23,3.21,.15),C(M,T,3.31,.23,.2,.5),C(M,T,1.65,.61,3.35,.08,4736836),C(P-.18,T,.33,.18,.88,.36),C(T,g,1.95,.295,2.82,.33),C(x,T,-1.49,.39,3.32,.16);let O=g-1.14,W=E=>hi(m,E)-.16;D(x,T,v-.12,.24,W,()=>.335),D(T,g,v-.079,.158,W,E=>hi(m,E)+.84),D(T,g,v-.14,.28,E=>hi(m,E)+1.42,()=>.64),D(T,g,v-.33,.08,W,()=>.64);let z=new ae(.068,.068,1,12),k=new V(O,hi(m,O)+1.02,v-.19);F(new V(T,hi(m,T)+1.02,v-.19),k),F(k,k.clone().setZ(v-.39)),t(O,k.y,v-.28,.186,.186,.046,7828323,new ae(.5,.5,1,16).rotateX(Math.PI/2)),t(g-.6,hi(m,g-.6)+1.24,v-.27,.18,.15,.09,15131355),t(M+.11,.77,v+.05,.24,1.54,.12,7828323);let U=v+.015;t(g-.05,.17,w,.46,.56,2.94,10262928),t(g+.12,.461,w,.17,.046,2.95,7828323),n(g-.05,w,.46,2.94);let H=[x+1,g-5.45,g-.18];for(let E of H){t(E,1.68,w+_+.27,.52,3.36,.52,10262928);for(let N=1;N<6;N++)t(E,N*.565,w+_+.27,.526,.012,.526,7828323);n(E,w+_+.27,.52,.52)}for(let E of[g,g+5.8,g+11.6]){t(E,1.72,U,.55,3.44,.56,10262928),n(E,U,.55,.56),t(E,3.14,w,.54,.43,3.68,10262928);for(let N=1;N<6;N++)t(E,N*.565,U,.556,.012,.566,7828323)}t(g+5.8,3.44,w,12.14,.22,3.81,10262928),t(g+5.8,3.19,w+_+.22,12.14,.34,.47,10262928);for(let E of[-.29,.29])t(g+5.8,2.87,w+E,12,.077,.045,7828323);for(let E=0;E<47;E++)t(g+E*.255,2.85,w,.035,.048,.6,7828323);for(let E=0;E<4;E++)t(g+5.8,2.94,w-.19+E*.12,12,.058,.073,4802113);for(let E=0;E<3;E++)t(g-3.45,.618+E*.052,v+.017,6.3,.04,.04,7828323);t(g-.37,1.98,v-.038,.043,2.81,.043,7828323);let Y=document.createElement("canvas");Y.width=192,Y.height=512;let j=Y.getContext("2d");j.fillStyle="#efce52",j.fillRect(0,0,192,512),j.fillStyle="#953737",j.font="bold 50px sans-serif",j.textAlign="center";for(let[E,N]of["\u5B78\u7FD2\u751F\u6D3B\u79E9\u5E8F","\u91CD\u8996\u4EA4\u901A\u5B89\u5168"].entries())Array.from(N).forEach((K,lt)=>j.fillText(K,137-E*82,62+lt*57));j.fillStyle="#373239";for(let E of[52,137])j.fillRect(E-16,445,32,30);j.fillRect(48,417,94,22),j.fillRect(43,385,21,45);let q=new Qe(Y);q.colorSpace=Pe;let $=new St(new je(.43,1.15),new xn({map:q}));$.position.set(g-.283,1.34,U),$.rotation.y=-Math.PI/2,e.add($);let S=E=>.25-1.66*(E-x)/y;D(x,g,w+_+.085,.17,W,S),D(x,g,w+_+.195,.39,E=>S(E)-.085,E=>S(E)+.02),D(x,g,w+_+.56,.76,E=>S(E)-.48,S),D(x,g,w+_+.97,.15,E=>S(E)-.48,()=>.42);for(let E of H)t(E,S(E)/2,w+_+.27,.52,.6-S(E),.52,10262928);let G=new Ea(1,0);for(let E=0;E<54;E++){let N=x+.31+E*.302;if(!H.some(K=>Math.abs(K-N)<.52)){t(N,S(N)+.24,w+_+.56,.36,.48,.52,4677429);for(let K=0;K<7;K++){let lt=E*7+K;t(N+.15*Math.cos(lt*3.12),S(N)+.42+.14*Math.sin(lt*3.7),w+_+.52+.22*Math.cos(lt*2.4),.205,.218,.222,[4349240,5667393,5795902,6520907][lt%4],G)}}}for(let E of[-1,1])t(g,-1.44,w+E*1.31,.46,3.4,.22,10262928);t(g,-.39,w,.52,.44,2.75,11774880),t(g-.28,-.39,w,.07,.39,2.73,7828323);for(let E of[-1,1])t(g-.322,-.39,w+E*1.356,.026,.39,.043,15131355);t(g-.34,-.39,w,.026,.24,.33,15131355),t(g+1,-.14,w,2,.26,2.75,10262928),t(g+1,-1.56,w+1.36,2,3,.18,12502456)}for(let m of[37.62,40.8,43.98,46.24,49.35])t(-81,1.59,m,.45,3.22,m===40.8?.23:.32,10262928),n(-81,m,.45,.26);for(let[m,x]of[[39.22,2.93],[42.38,2.93],[47.8,2.72]]){t(-81,2.69,m,.37,.48,x,12040629),t(-81.22,2.85,m,.07,.21,.36,3354164),t(-81.27,2.85,m,.036,.09,.07,14502215);for(let g=0;g<4;g++)t(-81.22,2.45+g*.057,m,.04,.013,x,7828323)}t(-81,1.5,45.12,.41,3,2.04,10262928),t(-81.23,1.64,45.16,.05,.65,1.16,15131355);let c=document.createElement("canvas");c.width=512,c.height=288;let l=c.getContext("2d");l.fillStyle="#eeeae5",l.fillRect(0,0,512,288),l.textAlign="center",l.fillStyle="#253e65",l.font="bold 83px sans-serif",l.fillText("\u8ECA\u8F1B\u51FA\u5165\u53E3",256,108),l.fillText("\u8ACB\u52FF\u505C\u8ECA",256,210),l.font="41px sans-serif",l.fillText("\u5BB6\u9F4A\u9AD8\u4E2D",394,267);let f=new Qe(c);f.colorSpace=Pe;let h=new St(new je(1.16,.65),new xn({map:f}));h.position.set(-81.265,1.64,45.16),h.rotation.y=-Math.PI/2,e.add(h),t(-81.25,1.02,45.15,.08,.33,.16,7828323),t(-81.27,2.27,46.19,.1,.2,.14,12466483),t(-80.62,1.14,49.45,.92,2.28,.09,3422525),t(-80.15,1.13,49.49,.056,2.26,.07,7828323),t(-80.44,1.71,49.51,.31,.18,.02,15131355),t(-72.43,.039,55.51,12.86,.062,2.21,12170409),t(-79.57,.039,52.91,1.92,.062,7.41,12170409),t(-79.48,.073,49.56,1.94,.015,.31,4472632);for(let m=0;m<44;m++)t(-80.41+m*.043,.088,49.56,.018,.019,.3,7828323);for(let m=0;m<33;m++)t(-80.43+m*.445,1.14,56.94,.22,1.54,.23,10262928);t(-79.55,.215,56.86,2.16,.43,.24,10262928),t(-80.62,.225,53.1,.23,.45,7.46,10262928),t(-80.62,1.1,51.2,.24,2.2,3.3,10262928);for(let m=0;m<9;m++)t(-80.62,1.14,52.99+m*.44,.24,1.54,.226,10262928);for(let m of[.18,.257])t(-80.47,m,53.04,.034,.034,7.14,7828323),t(-73.28,m,56.61,14.4,.034,.034,7828323);t(-77.46,1.8,49.32,1.98,.56,.31,10262928);for(let m=0;m<9;m++)t(-78.37+m*.226,2.69,49.32,.071,1.38,.25,10262928);for(let m=0;m<7;m++)t(-77.46,2.08+m*.213,49.32,1.98,.062,.25,10262928);n(-77.48,52.02,1.74,4.38),t(-77.48,.18,52.02,1.74,.36,4.38,10262928);let d=new ae(1,1,1,24);t(-77.62,.404,53.32,.56,.105,.56,9481404,d),t(-77.62,1.69,53.32,.087,2.51,.087,9677232,d),t(-77.62,.74,53.32,.092,.64,.092,8431295,d);let u=d.clone().rotateZ(Math.PI/2);t(-77.62,2.96,53.32,.14,.5,.5,10262928,u),t(-77.54,2.96,53.32,.022,.445,.445,9544613,u),t(-77.38,1.84,51.83,.46,3.68,.49,10262928),t(-77.38,.57,50.46,.45,.35,2.3,10262928);for(let m=0;m<=10;m++)t(-77.38,2.15,49.39+m*.22,.19,2.86,.069,10262928);for(let m=0;m<=13;m++)t(-77.38,.79+m*.215,50.49,.19,.07,2.33,10262928)}var Si,cm=Te(()=>{Cn();Si=[{level:-1,z:47.8,half:1.35,start:-78.5,end:-61.56,drop:3.1},{level:-2,z:40.8,half:3,start:-79,end:-50.06,drop:6.2,lowerRun:7,lowerGrade:.15}]});function tc(e,t){return!(t>=41.26&&t<=46.31&&e>=-50.13&&e<-48.56)&&Math.abs(e- -46.1)>2.46||t<31.46||t>53.39?null:t>49.4?.07+.32*(53.39-t)/3.99:.39*Math.min(1,(t-31.46)/13.34)}function hm(e,t){return t>=41.26&&t<=46.31&&e>=-46.1-2.46-1.57&&e<-46.1-2.46+.48?t>41.64&&t<45.39&&e>-46.1-2.46-1.19:t<30||t>50.05||Math.abs(e- -46.1)>2.46+.14?null:Math.abs(e- -46.1)<2.46-.48}function dm(e,t){for(let c=0;c<5;c++){let l=11.2+3.92*c,f=l+3.92/2,h=t(-48.32,l);e(-48.32,(h+2.79)/2,l,.31,2.79-h,.34,10262928),c>=3&&e(-48.32,h+.97,l,.43,1.94,.45,2512957),e(-48.82,2.67,l,1.49,.32,.37,12434096),e(-49.2,1.03,f,.15,3.31,3.92-.15,7960941);for(let d=0;d<25;d++)e(-49.11,-.4+d*.117,f,.046,.039,3.92-.24,11250325);e(-48.9,-.46,f,.81,.63,3.92-.16,12434096),e(-48.78,2.63,f,1.12,.19,3.92,12434096)}e(-48.13,2.8,21,.22,.22,19.6,6576721);let a=(53.39-31.46)/110;for(let c=0;c<110;c++){let l=31.46+(c+.5)*a,f=tc(-46.1,l);e(-46.1,f-.034,l,2*2.46,.068,a+2e-4,l<33?12156521:12434096)}for(let c of[-1,1]){let l=-46.1+c*2.378;if(c>0)e(l,1.65,38.5,.164,3.24,15.6,10262928);else{e(l,1.65,35.98,.164,3.24,10.56,10262928),e(l-1.57,1.65,43.78,.164,3.24,5.04,10262928),e(l-.77,1.65,41.26,1.57,3.24,.16,10262928),e(l-.77,3.31,43.78,1.57,.24,5.04,12434096);for(let f=0;f<26;f++){let h=41.26+(f+.5)*5.05/26;e(l-.77,tc(l-.77,h)-.17,h,1.57,.34,5.05/26+2e-4,12434096)}e(l-.89,.57,46.11,1.28,1.13,.42,10262928);for(let f of[-1.28,-.85,-.46]){e(l+f,1.27,46.11,.29,.27,.29,9983039);for(let h=0;h<7;h++)e(l+f+.09*Math.sin(h*2.4),1.49+h%3*.06,46.11+.09*Math.cos(h*2.4),.115,.16,.104,h%2?4809271:7576642)}}e(l,.59,47.97,.164,1.15,3.92,10262928),e(l,1.19,47.97,.22,.065,3.92,12434096);for(let f of[31,35.98,40.96,46.03])e(l,1.74,f,.39,3.48,.55,10262928)}for(let c of[31,35.98,40.96,46.03])if(e(-46.1,3.11,c,4.92,.4,.55,10262928),c<45)for(let l of[-1,1])e(-46.1+l*.94,3.15,c+2.48,1.27,.076,.21,16775134);e(-46.1,3.31,38.6,4.92,.24,15.4,12236463);for(let c of[45.62,46.17]){e(-46.1,2.69,c,4.77,.065,.05,5658197);for(let l of[-2.29,0,2.29])e(-46.1+l,2.9,c,.043,.39,.04,10262928)}for(let c=-10;c<=10;c++)e(-46.1+c*.235,2.74,45.895,.035,.056,.64,7697265);for(let c=0;c<4;c++)e(-46.1,2.81,45.72+c*.11,4.76,.072,.074,4539209);let o=-46.1-2.46;e(o+.25,1.57,34.92,.114,3.14,.114,9778731),e(o+.28,1.19,34.27,.25,1.41,.87,14078660);for(let c of[34.05,34.43])e(o+.42,1.72,c,.04,.12,.13,11218468);for(let c of[-1,1])for(let l=1;l<=4;l++)e(-46.1+c*(2.46-.164),l*.64,c<0?35.98:38.5,.016,.014,c<0?10.56:15.52,7761768);for(let c=0;c<103;c++){let l=31.95+c*.175,f=tc(-46.1,l)+.87;e(-46.1+2.46-.4,f,l,.058,.058,.18,7828323),c%5===0&&e(-46.1+2.46-.27,f-.044,l,.28,.05,.05,7828323)}for(let c of[39.66]){e(o+.206,2.18,c,.072,.74,1.59,6517888);for(let l of[1.79,2.57])e(o+.273,l,c,.143,.058,1.7,12434096)}for(let c of[37.8,35.8])e(-46.1-2.46+.21,1.54,c,.06,2.47,1.52,6380885),e(-46.1-2.46+.26,2.14,c,.045,.71,1.32,6517888);e(-46.1-2.46+.32,.67,36.92,.22,.65,.22,11810598),e(-46.1-2.46+.32,1.04,36.92,.13,.1,.11,5198419)}var lm,fm,um,pm=Te(()=>{lm=[-48.56,-43.64,.004,3.19,30,53.39],fm=[-46.1-2.46-1.57,-46.1-2.46+.04,.004,3.19,41.26,46.31];um=[-49.29,-47.08,-1.08,2.69,11.15,30.02]});function mm(e,t,n){let i=new Map,s=(r,a,o)=>r*1e4+(a+20)*100+o;for(let r of t)for(let[a]of e.get(r)||[]){let o=a.elements;if(o[1]||o[2]||o[4]||o[6]||o[8]||o[9])continue;let c=Math.abs(o[0])/2+.16,l=Math.abs(o[10])/2+.16,f=Math.abs(o[5])/2,h=Math.max(-20.6,o[12]-c),d=Math.min(18,o[12]+c),u=Math.max(29.9,o[14]-l),m=Math.min(48,o[14]+l);if(h>d||u>m)continue;let x=[h,d,u,m];for(let g=1;g<=4;g++){let _=n(g);if(!(o[13]+f<=_+.23||o[13]-f>=_+1.8))for(let w=Math.floor(h);w<=d;w++)for(let A=Math.floor(u);A<=m;A++){let p=s(g,w,A);i.has(p)||i.set(p,[]),i.get(p).push(x)}}}return(r,a,o)=>{if(a<-20.6||a>18||o<29.9||o>48)return!1;let c=i.get(s(r,Math.floor(a),Math.floor(o)));return!!c&&c.some(([l,f,h,d])=>a>=l&&a<=f&&o>=h&&o<=d)}}var gm=Te(()=>{});function xm(e,t,n,i){let s=(p,y,b)=>Math.min(b,Math.max(y,p)),r={x:0,z:4,zoom:1,forward:0,right:0},a=new Map,o=document.querySelector("#pad"),c=o.firstElementChild,l=document.querySelector("#resetView"),f=document.querySelector("#more");function h(p){document.body.classList.toggle("expanded",p),f.setAttribute("aria-expanded",String(p)),f.setAttribute("aria-label",p?"\u6536\u8D77\u5730\u9EDE\u9078\u55AE":"\u5C55\u958B\u5730\u9EDE\u9078\u55AE"),f.textContent=p?"\xD7":"\u2022\u2022\u2022"}f.onclick=()=>{w(),h(!document.body.classList.contains("expanded"))},document.querySelector("footer").addEventListener("click",()=>h(!1)),document.querySelector("select").addEventListener("change",()=>h(!1)),addEventListener("keydown",p=>{p.key==="Escape"&&h(!1)});let d=null,u=()=>Math.max(178/innerWidth,150/Math.max(1,innerHeight-94))/r.zoom;function m(p,y,b,v,M){if(!t().active){M!==1&&(l.hidden=i(M)===1);return}let P=u();r.zoom=s(r.zoom*M,1,16);let T=u(),C=t().tilted?Math.hypot(160,79)/160:1;r.x=s(r.x+(p-innerWidth/2)*P-(b-innerWidth/2)*T,-91,91),r.z=s(r.z+((y-innerHeight/2)*P-(v-innerHeight/2)*T)*C,-74,82),r.zoom===1&&M<1&&(r.x=0,r.z=4)}function x(){let[p,y]=a.values();return y?[(p.x+y.x)/2,(p.y+y.y)/2,Math.max(12,Math.hypot(p.x-y.x,p.y-y.y))]:[p.x,p.y,0]}e.onpointerdown=p=>{p.button!==0||a.size>=2||(h(!1),e.setPointerCapture(p.pointerId),a.set(p.pointerId,{x:p.clientX,y:p.clientY}))},e.onpointermove=p=>{if(!a.has(p.pointerId))return;let[y,b,v]=x();a.set(p.pointerId,{x:p.clientX,y:p.clientY});let[M,P,T]=x();v||t().active?m(y,b,M,P,v?T/v:1):n(M-y,P-b)},e.onpointerup=e.onpointercancel=e.onlostpointercapture=p=>a.delete(p.pointerId),e.addEventListener("wheel",p=>{!t().active||p.ctrlKey||(p.preventDefault(),m(p.clientX,p.clientY,p.clientX,p.clientY,Math.exp(-s(p.deltaY*(p.deltaMode?16:1),-250,250)*.002)))},{passive:!1});function g(){o.classList.remove("held"),d=null,r.right=r.forward=0,c.style.transform=""}function _(p){if(p.pointerId!==d)return;let y=o.getBoundingClientRect(),b=p.clientX-y.left-y.width/2,v=p.clientY-y.top-y.height/2,M=y.width*.33,P=Math.hypot(b,v),T=s((P-5)/(M-5),0,1)/Math.max(P,1);r.forward=-v*T,r.right=b*T,c.style.transform="translate("+b*T*M+"px,"+v*T*M+"px)"}o.onpointerdown=p=>{d===null&&(o.classList.add("held"),d=p.pointerId,o.setPointerCapture(d),_(p))},o.onpointermove=_,o.onpointerup=o.onpointercancel=o.onlostpointercapture=p=>{p.pointerId===d&&g()};function w(){a.clear(),g()}function A(){w(),t().active?(r.x=0,r.z=4,r.zoom=1):(i(0),l.hidden=!0)}return l.onpointerup=p=>{if(p.pointerType!=="touch")return;let y=l.getBoundingClientRect();p.clientX>=y.left&&p.clientX<=y.right&&p.clientY>=y.top&&p.clientY<=y.bottom&&A()},l.onclick=A,addEventListener("blur",w),addEventListener("resize",w),document.addEventListener("visibilitychange",w),{view:r,scale:u,home:A,switchMode(){w(),h(!1),l.textContent=t().active?"\u91CD\u8A2D\u9CE5\u77B0":"\u91CD\u8A2D\u7E2E\u653E",l.hidden=!t().active&&i(1)===1}}}var _m=Te(()=>{});var Y_=r2(()=>{wd();kp();Xp();Yp();Jp();Cn();bo();$p();Kp();Ja();o1();c1();Uu();d1();m1();Bu();N1();F1();B1();Gu();G1();W1();rm();cm();pm();gm();_m();var $e=new la,bi=new Hn(55,1,.06,600),Ls=new ff({antialias:!0});document.body.append(Ls.domElement);function Am(){bi.fov=innerWidth<innerHeight?69:55,Ls.setPixelRatio(Math.min(1.6,devicePixelRatio)),Ls.setSize(innerWidth,innerHeight),bi.aspect=innerWidth/innerHeight,bi.updateProjectionMatrix()}onresize=Am;Am();Cp($e,Ls);var ai=Rp(),ki=new Map,Lf=[],er=new Kt;function st(e,t,n,i,s,r,a,o=er){o===er&&(o=ai.kind(a,i,s,r,er)),ki.has(o)||ki.set(o,[]);let c=[new fe().makeScale(i,s,r).setPosition(e,t,n),new jt(a)];return ki.get(o).push(c),c}function Jt(e,t,n,i){Lf.push([e,t,n/2+.34,i/2+.34])}var{metersPerPixel:We,originPixel:[Cm,I_]}=Lu,Xe=e=>(e-Cm)*We,ln=e=>(e-I_)*We,ge=11774617,nn=14209730,en=7828323,Ae=i1(Du,Lu),Ln=Ae.west.bay,ym=([e,t,...n])=>[e+Ln,t+Ln,...n],td=Du.map(({name:e,boundsPx:t,floors:n})=>[e,...t,n]),Po=15194555,ye=16183519,L_=11032899,Or=4548212,D_=2570054;for(let[e,t,n,i,s,r]of td){let g=function(y,b,v,M,P,T,C){st(Xe((y+v)/2),u+P,ln((b+M)/2),(v-y)*We,T,(M-b)*We,C)},_=function(y,b,v,M,P){let T=Xe((y+v)/2),C=ln((b+M)/2),R=(v-y)*We,O=(M-b)*We;for(let D of[-1,1])for(let W of[!1,!0]){let z=W?.31:.19,k=u+.24+(W?P:P/2),F=W?.085:P,U=W?15065038:13025711;st(T+D*R/2,k,C,z,F,O+z,U),st(T,k,C+D*O/2,R,F,z,U)}},A=function(y,b,v,M,P){g(y,b,v,M,.25+P/2,P,13683899),g(y-.7,b-.7,v+.7,M+.7,P+.18,.15,9539204),g(y-1,b-1,v+1,M+1,P+.34,.18,ye);let T=Xe((y+v)/2),C=ln(M)+.04;st(T,u+1.31,C,1.18,2.12,.09,6450025);for(let R=0;R<5;R++)st(T,u+1.68+R*.08,C+.06,.91,.044,.08,10396827)},a=e.startsWith("\u5FE0\u5B5D\u6A13"),o=a?e.endsWith("\u6771\u68DF")?Ae.east:Ae.west:null,c=o===Ae.east?16.8:Xe(t),l=(c+Xe(i))/2,f=Xe(i)-c,h=o?o.body:(s-n)*We,d=o?o.north+o.walk+h/2:ln((n+s)/2),u=r*3.7;o===Ae.west?(Jt(l-1.9,d,f-3.8,h),Jt(c+f-1.9,(34.6+42.5)/2,3.8,42.5-34.6)):Jt(l,d,f,h),o===Ae.east?t1(st,d-h/2,d+h/2,u,c+f,ge):o===Ae.west?(st(l,(u+3.7)/2,d,f,u-3.7,h,ge),st(l-1.9,1.85,d,f-3.8,3.7,h,ge)):st(l,u/2,d,f,u,h,a?ge:Po);for(let y=0;y<r;y++){let b=y*3.7;o===Ae.east?st(l+.225,b+3.55,d,f+.45,.32,h+.9,ge):st(l,b+3.55,d,f+.9,.32,h+.9,ye);for(let v of[-1,1])for(let M of[!0,!1]){let R=function(j,q,$,S,G,E,N){let K=v*((M?f:h)/2+$);st(l+(M?K:j),b+q,d+(M?j:K),M?E:S,G,M?S:E,N)};if(o===Ae.east&&M&&v===-1||o===Ae.west&&M&&v===1&&y<=1)continue;let P=M?h:f,T=Math.round(P/4),C=P/T,O=e==="\u96C1\u7FD4\u6A13",D=e==="\u56DB\u7DAD\u6A13",W=e==="\u4FE1\u7FA9\u6A13",z=e==="\u6559\u8CC7\u9928",k=e==="\u79D1\u5BE6\u6A13",F=e==="\u5370\u67D3\u5927\u6A13",U=e==="\u6559\u8CC7\u4E2D\u5FC3";if(M?v<0?O:!a&&!O&&!D&&!U:v<0&&(D||U)){let G=function(E){let N=new ni,K=S/2-.19;N.moveTo(-K,0),N.quadraticCurveTo(0,1.25,K,0),N.lineTo(K,.67),N.lineTo(-K,.67);let lt=new St(new Ii(N,{depth:.23,bevelEnabled:!1}),new Ot({color:j}));lt.position.set(M?l-f/2-1.03:l+E,b+2.78,M?d+E:d-h/2-.38),M&&(lt.rotation.y=Math.PI/2),lt.castShadow=lt.receiveShadow=!0,$e.add(lt)},j=O?14013385:D?13546913:U?11184547:k?9673892:13158847,q=k?5661038:D?5323584:14342346;R(0,1.85,.03,P,3.69,.06,D?15920867:j),R(0,3.49,.29,P,.38,.68,D?ye:j);let $=Math.round(P/(D?6:4.25)),S=P/$;for(let E=0;E<$;E++){let N=(E+.5)*S-P/2,K=N-S/2+.15;if(R(K,1.85,O?.52:.31,.31,3.7,O?1.1:.67,j),U&&Math.abs(N)<S*.6){for(let ft=1;ft<=3;ft++)R(N,ft,.14,S,.065,.19,j);continue}if(z&&y===2){R(N,1.83,.32,S-.18,3.2,.62,11316900);let ft=new St(new Ca(1.04,1.15,48),new Ot({color:14803158}));ft.rotation.y=Math.PI/2,ft.position.set(l+f/2+.65,b+1.85,d+N),$e.add(ft);let Ct=new St(new xa(1.05,48),new Ot({color:3752004}));Ct.rotation.copy(ft.rotation),Ct.position.copy(ft.position),$e.add(Ct);continue}let lt=S*(U?.65:D?.94:.84),ct=D&&y===2?1.05:O&&y>=3?1.23:1.9;R(N,2,.1,lt,ct,.08,E%3===1?6517888:4478051);for(let ft=0;ft<=4;ft++)R(N+lt*(ft/4-.5),2,.17,.058,ct,.07,q);if(R(N,2+ct*.24,.18,lt,.067,.08,q),O&&(R(N,.52,.55,S,1.04,1.12,j),(y===3||y===2&&N<0)&&G(N),y===1||y===2&&N>0))for(let ft=1;ft<4;ft++)R(K+ft*S/4,1.89,.54,.12,3.12,1.15,j);if(D&&y===1){R(N,.06,1,S,.34,2.2,ye),R(K,1.85,1.9,.35,3.7,.42,j),R(N,.72,1.96,S-.3,.85,.05,12240325);for(let ft of[.26,1.12,1.31])R(N,ft,2,S,.065,.095,q);for(let ft=0;ft<5;ft++)R(K+ft*S/5,.76,2,.06,1.12,.09,q);R(N,3.15,1.74,S,.069,.069,10042162)}if(U&&y===0&&Math.abs(N)>S*1.6&&G(N),k)for(let ft=1;ft<=2;ft++)R(K+ft*S/3,1.85,.46,.135,3.7,.56,q);if(U||O&&y>=3||D&&y===2||k&&E%3===1){let ft=N+lt*.27;R(ft,1.18,.65,.92,.7,.66,ye);for(let Ct=0;Ct<7;Ct++)R(ft,.96+Ct*.073,1,.54,.044,.035,7633017)}}if(U&&y===1){let E=new po,N=[[-1.1,2.95],[1.1,2.95],[0,.93],[-1.1,2.95]].map(([ct,ft])=>new V(l+ct,b+ft,d-h/2-.39));for(let ct=1;ct<4;ct++)E.add(new uo(N[ct-1],N[ct]));let K=new Ot({color:14870254});$e.add(new St(new xr(E,60,.068,8,!0),K));let lt=new St(new ii(.3,.053,8,24),K);lt.position.set(l,b+2.46,d-h/2-.39),$e.add(lt)}if(U)for(let E of[-1,1])for(let N=0;N<11;N++)R(E*(2.24+N*.16),1.85,.67,.069,3.7,.28,6909590);if(F)for(let E=0;E<8;E++)R(0,.1+E*.11,.09,P,.012,.09,9606281);continue}if(a&&v===1&&!M){if(o===Ae.west&&y===0)continue;if(o===Ae.east){r1(R,f,y,r,o.setback);continue}P1(st,y,c,c+f-18,o.south);continue}let Y=e==="\u4EC1\u611B\u6A13";if(M?O&&v===1||Y&&v===-1:v===(a||k?-1:1)&&(a||k||D||z||W)){let j=a||k?12104874:O?14800827:W?13880501:14342089,q=a?o.walk:O?1.32:Y&&y===3?2.4:Y?1.12:1.7,$=Math.round(P/(O?4.3:W?5.6:4.9)),S=P/$;R(0,1.85,.035,P,3.69,.07,j),R(0,3.52,q/2,P,.32,q+.25,j);for(let G=0;G<$;G++){let E=(G+.5)*S-P/2;if(O&&(G<9||y===2&&G<=10)){Sd(R,E,S,y,G);continue}if(W&&(G===3||G===10)){y||Jt(l+E,d+h/2+q+.35,4,.42);let Q=new ni;if(Q.moveTo(-2,0),Q.lineTo(2,0),Q.lineTo(2,3.7),Q.lineTo(-2,3.7),Q.closePath(),y||G===3){let _t=y?1.9:2.13,xt=new mr;xt.absarc(0,_t,.42,0,2*Math.PI,!0),Q.holes.push(xt);for(let Bt=-3;Bt<=3;Bt++)R(E+Bt*.1,_t,q+.14,.022,.86,.025,3684919)}for(let _t of[-1.94,1.94])R(E+_t,1.85,q+.53,.065,3.7,.062,11577757);G===3&&R(E+2.08,1.85,q+.43,.084,3.7,.09,9127484);let ot=new St(new Ii(Q,{depth:.32,bevelEnabled:!1}),new Ot({color:14801094}));ot.position.set(l+E,b,d+h/2+q+.2),ot.castShadow=ot.receiveShadow=!0,$e.add(ot),R(E,1.85,.18,4.1,3.68,.11,3618866),R(E+2.95,1.85,.14,1.92,3.64,.1,2505529);for(let _t=0;_t<11;_t++)R(E+2.95,.15+_t*.17,1.58-_t*.13,1.82,.17,.16,8094590);for(let _t=0;_t<3;_t++)R(E+2.96,.78+_t*.16,1.85,1.92,.04,.04,12369333);if(y===3){let _t=G===3?-7.25:.28;R(E+_t,4.97,-.88,4.6,2.83,3.9,j),R(E+_t,6.41,-.88,5,.21,4.15,ye);let xt=new St(new ae(1.03,1.03,.14,40),new Ot({color:13673555}));xt.rotation.x=Math.PI/2,xt.position.set(l+E+_t+1.09,b+5.23,d+h/2+1.16),$e.add(xt),R(E,3.7,1.05,4.2,.26,2.55,j)}continue}if(W){y||Jt(l+E-S/2+.16,d+h/2+q-.09,.34,.51);let Q=y?0:1.125,ot=3.38-Q;R(E,Q+ot/2,.14,S-.1,ot,.09,y?7499362:14012867);let _t=E-S/2+.16;R(_t,Q+ot/2,q-.09,.38,ot,.51,j);let xt=E-S/2+1.03;R(xt,Q+ot*.45,.24,1.08,ot*.9,.12,3750967),(G!==1||y)&&(R(xt,Q+ot*.44,.326,.91,ot*.86,.06,8485233),R(xt,Q+ot*.65,.373,.72,ot*.27,.048,5660253));let Bt=E+.6,Ft=S-1.94,ie=y?1.79:1.15,Ht=Q+(y?1.03:.83);R(Bt,Ht+ie/2,.265,Ft,ie,.084,4608597);for(let qt=0;qt<=5;qt++)R(Bt+Ft*(qt/5-.5),Ht+ie/2,.34,.05,ie,.05,11909295);for(let qt of[0,ie*.74,ie])R(Bt,Ht+qt,.34,Ft,.052,.05,14013382);if(R(Bt,Ht-.065,.36,Ft+.16,.096,.32,j),R(E,3.24,q-.16,S,.082,.082,y?4933955:8865585),y){R(E,.37,q,S,.74,.2,12829357);for(let qt=0;qt<3;qt++)R(E,.78+qt*.16,q,S,.039,.05,7829613);for(let qt=0;qt<6;qt++)R(E+(qt-2.5)*S/6,.93,q,.038,.37,.05,7829613)}if(y===3)for(let qt of[-1,1])R(E+qt*S/4,3.71,q,S/2,.8,.23,j),R(E+qt*S/4,3.72,q+.12,S/2-.4,.51,.05,11182477),R(E+qt*S/4,3.72,q+.16,S/2-.53,.4,.055,j);continue}if(Y){if(R(E,1.65,.12,S,3.24,.1,12433063),R(E,2.54,.31,S-1.35,.065,.074,ye),R(E,1.27,.32,S-1.3,.092,.19,nn),R(E-S*.39,2.17,.37,.64,.73,.055,4675925),R(E-S*.39+.3,1.36,.37,.045,.2,.06,14011840),y)for(let Q=0;Q<5;Q++)R(E+(Q-2)*S/5,1.13,q,.043,.37,.06,en);R(E,2.05,.2,S-1.42,1.53,.09,4806996);for(let Q=0;Q<5;Q++)R(E+(Q-2)*.79,2.05,.27,.067,1.53,.08,ye);if(R(E-S*.39,1.61,.28,.91,2.95,.13,7297092),R(E-S/2+.16,1.85,q,.35,3.7,.39,j),y){R(E,.49,q,S,.97,.2,j);for(let Q=0;Q<3;Q++)R(E,1+Q*.13,q,S,.04,.05,en)}if(R(E,3.5,q+.13,S,.39,.16,12236463),R(E,3.28,q+.14,S,.065,.17,7367785),y){R(E,.96,q+.12,S,.095,.13,ye);for(let Q=0;Q<8;Q++)R(E+(Q-3.5)*S/8,.48,q+.105,.015,.89,.018,11578276)}if(y>=2){for(let Q of[-.5,0])R(E+Q*S,2.54,q+.36,.083,1.81,.12,ye);for(let Q=y===3?5:0;Q<16;Q++)R(E,1.74+Q*.107,q+.22,S-.03,.078,.27,15657700);R(E,y===3?2.22:1.69,q+.22,S,.065,.35,ye)}y===3&&(R(E,4.08,q,S,.8,.31,13091770),R(E,4.5,q,S,.09,.45,en),R(E-S/2,4.09,q+.16,.026,.78,.023,8683901));continue}let N=o===Ae.west&&y===2&&(G===5||G===6);if(a&&(s1(R,E,S,q,!N),!y&&o===Ae.east)){R(E,.94,q,S,4,.24,11183513),R(E,1.64,q+.14,S-.29,1.78,.09,5792871);for(let Q=0;Q<=4;Q++)R(E+(Q/4-.5)*(S-.29),1.64,q+.21,.065,1.8,.07,ye);R(E,1.98,q+.22,S,.066,.06,ye);for(let Q of[-.24,.24]){R(E+Q*S,-.48,q+.17,S*.41,.64,.08,4670269);for(let ot=0;ot<6;ot++)R(E+Q*S,-.73+ot*.1,q+.2,S*.41,.045,.08,11182999)}R(E-S/2+.15,1.38,q+.18,.35,4.84,.38,j);continue}let K=O&&(G===0||G===$-1||G===Math.floor($/2)),lt=O&&y===2||K,ct=lt?q:.13;R(E,1.85,ct,S-.1,3.3,.12,lt?j:7565154);let ft=K?1.7:S-.55,Ct=K?3.22:lt?1.34:1.85;R(E,1.95,ct+.09,ft,Ct,.07,lt?6452611:3425866);let it=K?2:lt?6:4;for(let Q=0;Q<=it;Q++)R(E+ft*(Q/it-.5),1.95,ct+.14,.065,Ct,.06,ye);if(R(E,2.32,ct+.15,ft,.065,.06,ye),N||R(E-S/2+.16,1.85,q-.09,a?.68:.34,3.7,a?.69:.51,j),a&&y){let Q=o===Ae.west&&y===2&&G>=6&&G<=8,ot=o===Ae.west&&y===1;R(E,N||ot?-.0175:.014,q*.53,S,.035,q-.15,ot?6645354:N||Q?9538693:y===4&&o===Ae.west?12367790:5790561),R(E,1.44,.24,S-.03,2.86,.06,11315614);let _t=o===Ae.west&&y===2;_t&&G===7&&qp(R,E-S/2,q);let xt=G%2===0&&!(_t&&(G===5||G===6||G===8)),Bt=S-(xt?1.38:.36),Ft=E+(xt?.54:0);R(Ft,1.92,.289,Bt,1.49,.062,6452611);let ie=Math.round(Bt/.75);for(let Ht=0;Ht<=ie;Ht++)R(Ft+Bt*(Ht/ie-.5),1.92,.33,.048,1.55,.062,ye);for(let Ht of[1.16,2.32,2.67])R(Ft,Ht,.33,Bt+.07,.045,.095,ye);if(xt){let Ht=E-S/2+.59;R(Ht,1.33,.305,1.05,2.66,.08,ye),R(Ht,1.32,.36,.91,2.44,.06,7967128);for(let Z of[.42,1.02,2.22])R(Ht,Z,.4,.94,.065,.04,ye);R(Ht+.36,1.13,.43,.13,.04,.065,en);let qt=.72;R(Ft,.32,.435,Bt*qt,.59,.31,13287326);for(let Z=0;Z<3;Z++)R(Ft,.13+.18*Z,.596,Bt*(qt-.03),.137,.015,8484962)}if(Q?(N||R(E-S/2+.16,.036,q/2,.49,.01,q-.24,11973030),R(Ft,1.72,.33,Bt,.78,.015,11451325),R(Ft,1.215,.33,Bt,.16,.015,9545388)):N||R(E-S/2,ot?-.003:.036,q/2,.28,.01,q-.24,ot?10262928:11973030),R(E,3.22,q-.11,S,.12,.22,9538693),y===4&&o===Ae.west){R(E,.59,q,S,1.18,.19,j),R(E,1.18,q,S,.062,.24,ge);continue}if(y<=3){if(o===Ae.west&&y===2&&G===$-1)continue;let Ht=.54,qt=6641547;R(E,Ht/2,q,S,Ht,.21,10262928),R(E,Ht,q,S,.05,.25,nn);for(let Re=0;Re<4;Re++)R(E+(Re/4-.5)*S,(1.23+Ht)/2,q,.057,1.23-Ht,.066,qt);let Z=_t?3:4;for(let Re=0;Re<Z;Re++)R(E,1.23-Re*(1.23-Ht)/Z,q,S,Re?.043:.075,Re?.055:.092,qt);continue}}if(!lt&&y){let Q=O||W||z;Q&&R(E,.46,q,S,.92,.19,j);for(let ot=Q?3:0;ot<=4;ot++)R(E,.14+ot*.255,q,S,.052,.08,10790558);for(let ot=0;ot<4;ot++)R(E+S*(ot/4-.5),.61,q,.049,1.16,.055,8948869)}if(!y&&O){R(E,1.55,q,S-.3,2.93,.09,6774609);for(let Q=0;Q<13;Q++)R(E,.17+Q*.23,q+.07,S,.078,.12,j);for(let Q=0;Q<17;Q++)R(E+S*(Q/17-.5),1.55,q+.07,.068,2.91,.12,j)}}!y&&o===Ae.west?Jt(l-1.9,d-q/2,P-3.8,q+.4):y||Jt(l+(M?v*q/2:0),d+(M?0:v*q/2),M?q+.4:P,M?P:q+.4);continue}R(0,.55,.03,P,.95,.09,L_);for(let j=0;j<T;j++){let q=(j+.5)*C-P/2;R(q,2.05,.06,C-.48,1.97,.12,Or),R(q,2.05,.14,.08,2,.07,ye),R(q,2.58,.14,C-.4,.065,.07,ye),R(q-C/2,1.8,.18,.31,3.6,.38,Po),R(q,1.05,.18,C-.35,.15,.4,ye)}}}let m=t===235||t===463,x=t===242?12897460:t===234?9937562:m?10855324:12368561,w=o===Ae.east?Cm+c/We:t;if(g(w-1,n-1,i+1,s+1,.1,.3,x),_(w,n,i,s,m?.52:t===365?.43:.73),t===387&&A(453,66,466,82,2.1),t===235&&A(239,310,263,336,2.65),t===234&&A(239,155,260,170,2.55),t===242&&(g(341,66,364,149,.32,.13,6789515),g(344,80,354,91,.64,.55,13883588),g(344,98,354,108,.64,.55,13883588)),t===234&&g(236,290,282,302,.37,.22,7903370),t===365&&(A(388,96,399,122,1.45),A(526,97,536,127,2.35),g(366,101,385,137,.42,.35,10001301)),t===560&&A(565,130,598,148,2.65),t===562){A(567,155,588,173,2.6),A(566,274,593,292,2.75),g(561,294,600,302,.03,.42,nn);for(let y=1;y<=3;y++){g(562,294,600,301,y*3.7-u,.23,nn);for(let b of[562,599])for(let v of[.95,1.17])g(b,294,b+.24,301,y*3.7-u+v,.06,en)}}if(t===547){A(552,316,576,341,2.85),g(548,302,599,313,.45,.4,15066068),g(582,321,598,345,.34,.18,8489342),g(601,351,644,363,-u/2,u,12237228),g(600,351,645,364,.1,.3,8885622),_(601,351,644,363,.52),Jt(Xe(622.5),ln(357),43*We,12*We),g(601,302,619,351,.31,.09,8426855);for(let y=0;y<4;y++){g(601,362.9,644,363.3,2+3.7*y-u,1.67,Or),g(601,363,644,364,3.4+3.7*y-u,.23,nn);for(let b=601;b<644;b+=4)g(b,363,b+.34,363.7,2+3.7*y-u,1.85,ye)}g(601,281,641,301,-u/2,u,11908782),g(600,280,642,301,.1,.3,x),_(601,281,641,301,.62),Jt(Xe(621),ln(291),40*We,20*We);for(let y=0;y<4;y++){st(Xe(641),y*3.7+2,ln(291),.14,1.85,6.4,Or);for(let b=0;b<8;b++)st(Xe(641)+.1,y*3.7+2,ln(291)+(b-3.5)*.9,.21,2,.09,ye);st(Xe(641),y*3.7+3.48,ln(291),.85,.25,7.5,nn)}}let p={387:[[421,65,449,82,2,1],[488,65,536,84,3,1]],235:[[270,314,388,336,3,1]],463:[[477,320,526,338,1,2]],234:[[237,176,279,286,1,5]],242:[[246,76,337,124,4,3]],365:[[414,99,525,130,2,2]],560:[[564,83,619,126,4,1]],562:[[568,184,594,264,2,6]],601:[[603,157,643,197,1,1]],547:[[604,284,635,299,2,1],[619,306,636,360,1,2]]};for(let[y,b,v,M,P,T]of p[t]||[]){let C=m?1.55:t===234?.98:.5;for(let z=0;z<P;z++){let k=Xe(y+(z+.5)*(v-y)/P);for(let F of[-1,1]){let U=k+F*(v-y)*We/P*.38;st(U,u+C+.02,ln((M+b)/2),.13,.16,(M-b)*We-.55,en);for(let H=0;H<=T;H++)st(U,u+.125+C/2,ln(b+(M-b)*H/T)-.42*(2*H/T-1),.12,C-.25,.12,en)}}let R=(v-y)*We/P,O=(M-b)*We/T,D=Math.ceil(R/1.7),W=Math.ceil(O/2.2);for(let z=0;z<P;z++)for(let k=0;k<T;k++)for(let F=0;F<D;F++)for(let U=0;U<W;U++)st(Xe(y)+(z+(F+.5)/D)*R,u+C+.19,ln(b)+(k+(U+.5)/W)*O,(R-.48)/D-.035,.23,(O-.48)/W-.035,D_)}}var Rm=[[618,128,642,153,3.2],[361,86,388,95,10.9],[539,88,561,99,10.9],[603,199,616,268,3.32],[557,298,597,315,15.85]];for(let[e,t,n,i,s]of Rm){let r=(n-e)*We,a=(i-t)*We,o=Xe((e+n)/2),c=ln((t+i)/2);st(o,s,c,r,.23,a,s>10?14210505:12106408);for(let l of[-1,1]){if(st(o,s-.16,c+l*a/2,r,.19,.13,en),s>10)continue;let f=Math.ceil(Math.max(r,a)/5);for(let h=0;h<=f;h++){let d=o+(r>a?h/f-.5:l*.43)*r,u=c+(r>a?l*.43:h/f-.5)*a;st(d,s/2,u,.22,s,.22,ge),Jt(d,u,.22,.22)}}}function ed(e,t,n,i,s,r,a,o){let[c]=st(0,0,0,Math.hypot(t-e,i-n),r,a,o);c.makeRotationZ(Math.atan2(i-n,t-e)).scale(new V(Math.hypot(t-e,i-n),r,a)).setPosition((e+t)/2,(n+i)/2,s)}var Br=Xe(364),sc=Xe(440),Io=2.68,Df=3.57,Pm=-24.68;ed(Br,sc,Io,Df,-25.55,.22,1.82,nn);for(let[e,t,n]of[[-.09,.15,15460055],[.08,.09,5328713],[.24,.04,en],[.48,.043,en],[.73,.043,en],[1.13,.058,ye]])ed(Br,sc,Io+e,Df+e,Pm,t,.068,n);for(let e=0;e<=20;e++){let t=Br+(sc-Br)*e/20,n=Io+(Df-Io)*e/20;st(t,n+.6,Pm,.048,1.08,.064,ye),e%5===0&&(st(t,n/2,-24.98,.255,n,.26,nn),Jt(t,-24.98,.255,.26),st(t,n-.18,-25.55,.31,.18,1.91,ge))}function N_(e,t){if(e<Br-.2||e>sc+.2||t<-26.66||t>-24.43)return!1;let n=(e-Br)/(sc-Br);return Io+(Df-Io)*n-(Math.abs(n*4-Math.round(n*4))<.06?.27:.11)-Vm(e,t)<1.93}function Im(e,t,n,i,s){for(let r=1;r<=s;r++){let a=3.7*r-.15;if(st(e,a,t,n,.3,i,nn),r!==s)for(let o of[-1,1])st(e,a+.57,t+o*i/2,n,.85,.15,Po),st(e,a+1.15,t+o*i/2,n,.055,.065,en)}for(let r of[-1,1])for(let a of[-1,1]){let o=e+r*(n/2-.16),c=t+a*(i/2-.16);st(o,s*1.85,c,.31,s*3.7,.31,nn),Jt(o,c,.31,.31)}}Im(Xe(580),ln(297.5),37*We,7*We,4);Im(Xe(465),ln(92),5.9,1.53,4);st(Xe(465),14.96,ln(92),6.35,.31,2.38,ge);a1(st,Jt);var Ti=Xe(435);function wn(e,t,n,i,s,r,a){st(Ti+e,t,n,i,s,r,a)}function Lo(e,t,n,i,s,r,a){let o=document.createElement("canvas");o.width=1024,o.height=256,e.length===1&&(o.width=256);let c=o.getContext("2d");c.fillStyle=a,c.font='bold 216px "Kaiti TC",serif',c.textAlign="center",Array.from(e).forEach((h,d)=>c.fillText(h,(d+.5)*o.width/e.length,206));let l=new Qe(o);l.colorSpace=Pe;let f=new St(new je(s,r),new xn({map:l,transparent:!0}));f.position.set(Ti+t,n,i),$e.add(f)}var lc=Xe(644),Do=ln(363),Zu=5397350,Lm=14207923;function Ye(e,t,n,i,s,r,a){st(lc+e,t,Do+n,i,s,r,a)}Ye(-7.9,7.68,.47,16.1,15.36,.76,10920859);for(let e of[-13.1,-3.1]){for(let t=0;t<4;t++){let n=3.7*t+2;Ye(e,n,.9,5.14,2.08,.14,5069664);for(let i=-3;i<=3;i++)Ye(e+i*.78,n,1.01,.048,2.08,.1,12499888);for(let i=0;i<3;i++)Ye(e,n-.93+i*.16,1.12,5.1,.035,.08,Zu);Ye(e,n+.57,1.04,5.1,.065,.1,nn)}for(let t=-2;t<=2;t++)Ye(e+t*1.28,7.42,1.08,.15,14.84,.52,Zu)}for(let e of[-15.72,-10.3,-6,-.38])Ye(e,7.72,1.04,.53,15.44,.85,9474188);Ye(-8.15,7.6,1.01,3.78,15.2,.41,Lm);Ye(-8,15.21,1.03,16.55,.59,1,10986910);for(let e=0;e<4;e++){let t=lc-8.15-Ti,n=11.1-e*1.85;Lo("\u5BB6\u9F4A\u9AD8\u4E2D"[e],t+.045,n-.05,Do+1.25,1.42,1.42,"#60482a"),Lo("\u5BB6\u9F4A\u9AD8\u4E2D"[e],t,n,Do+1.27,1.42,1.42,"#d5ac55")}Lo("\u25BD",lc-8.15-Ti,13.52,Do+1.26,1.66,1.55,"#886d32");Lo("Chia Chi",lc-8.15-Ti,12.66,Do+1.28,1.87,.38,"#886d32");Jt(lc-8,Do+.72,16,1.5);for(let e=0;e<4;e++){let t=2+3.7*e;Ye(.19,t,-1.98,.28,2.08,4.46,6583162),Ye(.28,t+.51,-1.98,.25,.064,4.52,nn),Ye(.17,t+1.49,-1.98,.36,.74,4.54,Lm);for(let n=0;n<3;n++)Ye(.46,t-.91+n*.15,-1.98,.065,.042,4.45,Zu)}for(let e=0;e<=5;e++)Ye(.44,7.56,.29-e*.905,.72,15.12,.17,7830912);Ye(.26,15.14,-1.8,1,.58,5.72,10986910);for(let e=0;e<4;e++)Ye(-8.15,11.1-e*1.85,1.223,3.62,.022,.016,11838087);for(let e of[-25,-22])Ye(e,8.77,-4.85,.48,17.54,.51,ge),Ye(e,16.15,-8.3,.44,.46,7.4,ge);for(let e=0;e<30;e++)Ye(-23.5,6+e*.36,-4.57,2.66,.13,.37,nn);Ye(-23.5,17.03,-4.87,3.45,.44,.52,ge);for(let e=0;e<4;e++){let t=3.7*e;Ye(-30.4,t+3.36,-4.09,10.2,.47,1.42,ge),Ye(-30.4,t+.54,-4.24,10.15,1.05,.49,11905944);for(let n of[-28,-32.5]){Ye(n,t+1.3,-3.82,1.08,.73,.55,ye);for(let i=0;i<5;i++)Ye(n,t+1.05+i*.12,-3.52,.81,.045,.06,en)}Ye(-30.4,t+2,-4.28,10.1,1.65,.35,Or);for(let n=0;n<12;n++)Ye(-35+n*.84,t+2,-4.05,.064,1.7,.12,en)}var Vr=Ae.west.right,Nf=cn,fc=Nf-Vr,hc=(Vr+Nf)/2;for(let e of[Vr+.14,Nf-.44]){if(e<0){st(e,5.53,Mi-.52,.89,3.86,1.18,ge);continue}st(e,3.73,Mi-.52,.89,7.46,1.18,ge),Jt(e,Mi-.52,.89,1.18),st(e,7.65,(He+Mi)/2,.54,.6,Mi-He,ge)}for(let e of[39.52,41.83,43.87])st(hc,6.94,e,fc,.69,.67,ge);for(let e of[Vr+.14,-6.65,Nf-.44])st(e,6.96,41.61,.76,.65,5.14,ge);st(-6.65,5.4,43.66,.86,3.8,1.15,ge);st(hc,7.22,41.61,fc,.13,5.14,14604490);st(hc,3.5,Mi-.2,fc,.38,.41,ge);u1(st,Jt,Vr,Ae.west.south);l1(st,Lo,Ti,Vr,cn,Mi,Ka,He);st(Vr+.16,16.53,41.16,.32,3.46,4.54,ge);st(hc,18.48,41.16,fc,.18,4.54,nn);st(hc,18.83,43.23,fc,.62,.19,ge);st(.23,18.83,41.06,.18,.62,4.38,ge);var U_=3679863;for(let e=0;e<6;e++)st(12.33+e*.13,1.56,40.73,.057,3.12,.15,U_);for(let e=1;e<=3;e++)st(Vu,3.7*e+1.84,Yt,.062,3.68,.074,8878752);f1($e,st,cn,Pn,Yt,He+.46);p1(st,Jt);st(14.1,18.37,35.66,5.45,.26,7.7,nn);for(let e of[13.18,16.8])st(e,9.18,31.94,.87,18.36,.93,ge),Jt(e,31.94,.87,.93);for(let e=1;e<=5;e++)if(st(14.98,3.7*e-.32,31.94,4.46,.64,.9,ge),e<5){st(14.98,3.7*e+.27,31.89,3.6,.54,.19,ge);for(let t=0;t<4;t++)st(14.98,3.7*e+.58+t*.19,31.89,3.6,.045,.06,7892358)}_1(st,$e,V1);var or=(...e)=>y1(st,...e);Jt(Le,Yt-2.4,7.6,4.8);h1(st,Le,Yt);Ef(ki,[er,...Array.from(ai.mats.keys()).filter(e=>e!==ai.sprig)],[Vp,ym(Fp),...Op.map(ym),[-20.14,-9.68,7.4,10.74,31.26,39.16]]);zp((e,...t)=>st(e+Ln,...t),{add(e){e.position.x+=Ln,$e.add(e)}});D1(st,Ae,$e);st(13.16,1.65,35.74,.72,3.3,.72,ge);Jt(13.16,35.74,.72,.72);st(14.87,3.28,34.42,4.28,.54,5.35,ge);I1(st,Jt);st(16.68,1.75,36.85,.24,3.5,5.3,ge);for(let e=0;e<6;e++){let t=35.22+e*.66;st(16.15,.47,t,.46,.08,.54,9266506),st(16.4,.74,t,.06,.48,.54,8610377);for(let n of[-.2,.2])for(let i of[-.2,.2])st(16.15+n,.22,t+i,.04,.44,.04,en)}Jt(16.24,36.9,.75,4.2);st(16.53,1.78,37.1,.05,1.13,4.12,8546131);st(16.49,1.78,37.1,.04,.98,3.99,14206366);var ir=Le-.52;for(let e of[.54,ir])st(e,1.77,40.18,.94,3.54,1.02,ge),Jt(e,40.18,.94,1.02);for(let e=0;e<9;e++)st(ir+(e-4)*.128,.429,38.53,.123,.058,2.36,6706506);for(let e of[37.4,38.51,39.64]){st(ir,.39,e,1.18,.065,.066,3486260);for(let t of[-1,1])st(ir+t*.555,.21,e,.069,.38,.07,3486260)}for(let e of[-1,1]){st(ir+e*.56,.08,38.51,.065,.07,2.32,3486260);for(let t=0;t<4;t++)st(ir+e*.475,.75+t*.59,40.18,.013,.012,1.02,6906717)}Jt(ir,38.53,1.18,2.36);st(ir-.482,.49,40.19,.14,.69,.21,11350058);or(3.15,.013,37.61,26.9,.014,5.62,12037024);for(let e=-16;e<28;e++)or(e*.6,.022,37.61,.012,.004,5.62,9537662);for(let e=0;e<10;e++)or(3.15,.022,34.9+.6*e,26.9,.004,.012,9537662);st(2.84,.031,48.91,26.32,.014,16.98,10576459);for(let e=0;e<84;e++)st(2.84,.039,40.45+.2*e,26.32,.005,.012,13472375);for(let e=0;e<65;e++)st(-10+e*.4,.039,48.91,.009,.005,16.98,11828068);for(let e of[35.02,37.68,40.18]){st(-4.55,3.04,e,10.9,.5,.38,ge);for(let t of[-7.65,-3.56,-.14])st(t,3.37,e+.86,1.23,.07,.17,16774877)}for(let e of[-9.9,.47])st(e,3.07,37.56,.47,.59,5.91,ge);Zp(st,Jt,$e);jp(st,Jt,$e);wn(0,.036,59.4,18,.024,2.18,9337192);for(let e=-9;e<9;e++){let t=59.4+(e%2?.43:-.43);wn(e+.5,.054,t,1.16,.012,.17,ye),wn(e,.054,59.4,.16,.012,1,ye),wn(e+.5,.055,118.8-t,.54,.012,.44,5394249)}for(let e of[-1,1]){let t=e*10;wn(t,1.3,58,1.1,2.6,1.15,6512469),Jt(Ti+t,58,1.1,1.15),wn(t,2.97,58,.34,.55,.34,ye),wn(t,3.3,58,.52,.15,.52,en);let n=e>0?62-Ti-10.5:61,i=e*(10.5+n/2);wn(i,.42,58,n,.84,.55,ge),Jt(Ti+i,58,n,.55);for(let s=0;s<(e>0?106:128);s++)wn(e*(10.7+s*.47),1.33,58,.2,1.3,.32,nn);wn(e*13.9,1.57,58,6.3,2,.65,3692886),wn(e*13.9,2.65,58,6.7,.15,1,en);for(let s=0;s<6;s++)wn(e*(11.42+s),1.54,58.34,.83,1.35,.04,ye);for(let s=0;s<40;s++){let r=1.8+1.15*Math.cos(s/39*Math.PI/2)**2;wn(e*(2.2+s*.18),r/2,58,.032,r,.045,9800040),wn(e*(2.2+s*.18),r,58,.19,.09,.12,en)}for(let s of[.2,.62,1.73])wn(e*5.75,s,58,7.16,.065,.12,en);Jt(Ti+e*5.75,58,7.16,.12),Lo(e<0?"\u5BB6":"\u9F4A",e*3.4,1.3,58.11,1.43,1.25,"#f3d799")}var Uf=7,Ff=.14,rc=.32,No=.075,De=Ff*Uf+No,sr=28.64,Of=sr+.58,ui=Of+rc*Uf,Gi=8.2,Uo=16.8,Fo=(Gi+Uo)/2,Oo=Uo-Gi,Af=[-52,-47.5,Uo,Uo+.04,41.9,42,43.5,44],vm=[-22,-14.1,sr,ui];function Ds(e,t){return e>Uo&&e<42&&t>=sr&&t<ui?-De:-De*Math.max(0,Math.min(1,(e+52)/4.5,(44-e)/.5,(t+22)/7.9,(ui-t)/(ui-sr)))}function Bf(e,t,n,i,s,r,a){let o=e-i/2,c=e+i/2,l=n-r/2,f=n+r/2;function h(d,u,m,x){m>d&&x>u&&or((d+m)/2,t,(u+x)/2,m-d,s,x-u,a)}h(o,l,c,Math.min(f,-22)),h(o,Math.max(l,ui),c,f),h(o,Math.max(l,-22),Math.min(c,-52),Math.min(f,ui)),h(Math.max(o,44),Math.max(l,-22),c,Math.min(f,ui))}Bf(0,-.15,0,650,.15,650,12569264);Bf(0,-.06,0,162,.11,124,13945785);for(let e=-80;e<81;e+=3)Bf(e,.002,0,.018,.003,124,10985362);for(let e=-60;e<61;e+=3)Bf(0,.002,e,162,.003,.018,10985362);var ec=[];for(let e=0;e<Af.length-1;e++)for(let t=0;t<3;t++){let n=Af[e],i=Af[e+1],s=vm[t],r=vm[t+1];if(t===2&&e===1){let h=function(d,u,m){let x=Ds(d,m);ec.push(d,-De,s,d,x,m,u,-De,s,u,-De,s,d,x,m,u,x,m)},o=Gi,c=Le-$a,l=Le+$a,f=Yt-g1;h(n,c,r),h(c,l,f),h(l,o,r),ec.push(o,-De,s,o,-De,r,i,-De,r,o,-De,s,i,-De,r,i,-De,s);continue}if(t===2&&e===3){ec.push(n,-De,s,n,-De,r,i,-De,r,n,-De,s,i,-De,r,i,-De,s);continue}let a=[[n,s],[n,r],[i,r],[i,s]];(e===0&&t===2||e===Af.length-2&&t===0)&&a.push(a.shift());for(let o of[0,1,2,0,2,3]){let[c,l]=a[o];ec.push(c,Ds(c,l)-.005,l)}}var nd=new an;nd.setAttribute("position",new ee(ec,3));nd.computeVertexNormals();var Dm=new St(nd,new Ot({color:13945785}));Dm.receiveShadow=!0;$e.add(Dm);wn(0,.012,56,25,.014,12,12156521);for(let e=-25;e<=25;e++)wn(e*.5,.022,56,.012,.005,12,nn);for(let e=0;e<24;e++)wn(0,.023,50+e*.5,25,.005,.012,nn);st(0,-.02,72,162,.04,20,5592404);for(let e=0;e<12;e++)wn(12,.026,63+e*1.5,5,.01,.66,ye);var rr=document.createElement("canvas");rr.width=2048;rr.height=1024;var ut=rr.getContext("2d"),ar=91,Vo=42.6,ns=-2,nr=7.2,Ai=Vo/2,es=ar/2-Ai,oi=rr.width/ar,yn=rr.height/Vo,id=6,sd=1.03,Nm=.11,Ei=Nm+id*sd+.38,ju=-46,Um=41,Bo=1024+(ju-ns)*oi,zf=1024+(Um-ns)*oi,Rf=13.05,Fr=7.461,Fm=1.135,oc=[-8.048,7.352,23.902].map(e=>1024+(e-ns)*oi);function kf(e,t){let n=Ai-t;e.beginPath(),e.moveTo(-es,-n),e.lineTo(es,-n),e.arc(es,0,n,-Math.PI/2,Math.PI/2),e.lineTo(-es,n),e.arc(-es,0,n,Math.PI/2,3*Math.PI/2),e.closePath()}function rd(e,t,n=!0){ut.save(),ut.translate(rr.width/2,rr.height/2),ut.scale(oi,yn),kf(ut,e),ut.fillStyle=ut.strokeStyle=t,ut.lineWidth=.105,n?ut.fill():ut.stroke(),ut.restore()}function Om(e,t){return Math.hypot(Math.max(0,Math.abs(e-1024)/oi-es),(t-512)/yn)}ut.save();ut.translate(1024,512);ut.scale(oi,yn);var Bm=ut.createRadialGradient(-es,0,Ai,-es,0,Ai+9);for(let[e,t]of[[0,"#7d815b"],[.12,"#85845e"],[.16,"#817e69"],[.35,"#888377"],[1,"#888377"]])Bm.addColorStop(e,t);ut.fillStyle=Bm;ut.fillRect(-ar/2,-Ai,Ai,Ai);ut.restore();rd(0,"#ac5050");rd(Ei,"#918576");ut.fillStyle="#ac5050";ut.fillRect(Bo,1024-Ei*yn,zf-Bo,Ei*yn);var Mm=137;function zr(){return(Mm=Mm*16807%2147483647)/2147483647}for(let e=0;e<6e4;e++){let t=zr()*2048,n=zr()*1024;Om(t,n)<Ai-Ei&&(ut.fillStyle=e%2?"#b39d84a0":"#70775280",ut.fillRect(t,n,4,3))}ut.save();ut.translate(1024,512);ut.scale(oi,yn);kf(ut,Ei);ut.clip();for(let e=0;e<410;e++){let t=zr()*78-39,n=zr()*30-15,i=.25+zr()*2.3,s=ut.createRadialGradient(t,n,0,t,n,i);s.addColorStop(0,e%3?"#e3c9ad65":"#62705160"),s.addColorStop(1,"#aa996000"),ut.fillStyle=s,ut.fillRect(t-i,n-i,2*i,2*i)}for(let e=0;e<6;e++)ut.strokeStyle="#65764c26",ut.lineWidth=.4+e*.24,ut.stroke();ut.restore();ut.save();ut.translate(1024,512);ut.scale(oi,yn);kf(ut,Ei);ut.clip();var zm=-18.74-ns;ut.fillStyle="#91b689";ut.fillRect(zm,-Ai,ar,Vo);ut.beginPath();ut.rect(zm,-Ai,ar,Vo);ut.clip();for(let[e,t,n]of[[-2.69,12.43,1.3],[14.6,1.12,1.5],[-1.08,6.06,.75],[-10.63,-.23,.64],[3.26,17.41,.82]])for(let i=0;i<11;i++){let s=e-ns+n*Math.sin(5*i)*.72,r=t-nr+n*Math.sin(2*i)*.46,a=n*(.32+.06*(i%5)),o=ut.createRadialGradient(s,r,0,s,r,a);o.addColorStop(0,"#473f4352"),o.addColorStop(1,"#65555400"),ut.fillStyle=o,ut.fillRect(s-a,r-a,2*a,2*a)}ut.restore();ut.strokeStyle="#fbf3da";ut.lineWidth=2;var km=[];for(let e of oc){let t=e===oc[2];for(let n of[-1,1]){let a=function(l,f,h,d){ut.beginPath(),ut.arc(0,l,f,h,d),ut.stroke()},i=t?512+n*Fm*yn:512+n*Rf*yn,s=t?n:-n;ut.save(),ut.translate(e,i),ut.scale((t?.8:1)*Fr*oi/170,s);let r=t?210:Rf*yn;ut.fillStyle="#b95861",ut.fillRect(-56,0,112,131),ut.strokeRect(-170,0,340,r),ut.strokeRect(-56,0,112,131),a(131,41,0,Math.PI*2),a(36,150,0,Math.PI);for(let l of[-1,1])ut.strokeRect(l*150,0,.5,36);t||(ut.fillRect(-40,r,80,1),a(r,41,Math.PI,Math.PI*2)),ut.restore();let o=ns+(e-1024)*ar/2048,c=nr+(i-512)*Vo/1024;km.push({bx:o,bz:c,dir:s,split:t})}t||(ut.fillStyle="#b95861",ut.beginPath(),ut.arc(e,512,40,0,Math.PI*2),ut.fill(),ut.beginPath(),ut.moveTo(e-Fr*oi,512),ut.lineTo(e+Fr*oi,512),ut.stroke())}ut.save();ut.translate(oc[0],512);ut.scale(oi,yn);ut.lineWidth=.052;ut.strokeStyle="#f2db83";ut.strokeRect(-4.5,-8.1,9,16.2);for(let e of[-3,0,3])ut.beginPath(),ut.moveTo(-4.5,e),ut.lineTo(4.5,e),ut.stroke();ut.strokeStyle="#507992";ut.lineWidth=.04;ut.strokeRect(-5.24,-10.74,10.48,21.48);ut.restore();ut.save();var Gf=-20.68,Vf=20.13;ut.translate(1024+(Gf-ns)*oi,512+(Vf-nr)*yn);ut.scale(oi,yn);ut.beginPath();ut.arc(0,0,1.13,0,2*Math.PI);ut.fillStyle="#817f7b";ut.fill();ut.strokeStyle="#454447";ut.lineWidth=.075;ut.stroke();ut.strokeStyle="#cdc8bf";ut.lineWidth=.026;ut.setLineDash([.12,.18]);ut.beginPath();ut.arc(0,0,.85,0,Math.PI*2);ut.stroke();ut.setLineDash([]);ut.strokeStyle="#eae4d4";ut.lineWidth=.055;ut.beginPath();ut.moveTo(-.97,.56);ut.lineTo(.97,-.56);ut.stroke();ut.restore();for(let e=0;e<95e3;e++){let t=zr()*2048,n=zr()*1024;(Om(t,n)<Ai-.08||t>Bo&&t<zf&&n>1024-Ei*yn)&&(ut.fillStyle=e%2?"#ffffff12":"#00000014",ut.fillRect(t,n,2,2))}var qu=Ai-Ei+.18;ut.save();ut.translate(1024,512);ut.scale(oi,yn);ut.fillStyle="#98948c";for(let e of[-1,1]){for(let t=-es+1;t<es;t+=3.1)ut.fillRect(t-.29,e*qu-.13,.58,.26);for(let t=0;t<15;t++){let n=(t+.5)*Math.PI/15-Math.PI/2;ut.save(),ut.translate(e*(es+Math.cos(n)*qu),Math.sin(n)*qu),ut.rotate(e*n),ut.fillRect(-.13,-.29,.26,.58),ut.fillStyle="#45494a";for(let i=-3;i<=3;i++)ut.fillRect(-.105,i*.074,.21,.042);ut.restore()}}ut.restore();for(let e=0;e<=id;e++){let t=Nm+e*sd;rd(t,"#fff2dc",!1),ut.fillStyle="#fff2dc",ut.fillRect(Bo,1024-(t+.0525)*yn,zf-Bo,.105*yn)}for(let e of[Bo+1,zf-4])ut.fillRect(e,1024-(Ei-.38)*yn,2.5,sd*id*yn);var od=new Qe(rr);od.colorSpace=Pe;od.anisotropy=8;U1(km,nr,De,st,Jt,$e);st(Gf-.91,.37-De,Vf-1.51,.052,.74,.052,5722186);st(Gf-.91,.055-De,Vf-1.51,.27,.1,.27,ye);Jt(Gf-.91,Vf-1.51,.08,.08);var Hf=new St(new je(ar,Vo),new Ot({map:od,alphaTest:.5}));Hf.rotation.x=-Math.PI/2;Hf.position.set(ns,.018-De,nr);Hf.receiveShadow=!0;$e.add(Hf);var Gm=[];function Pf(e,t,n,i,s,r){st(e,s/2,t,n,s,i,r),Gm.push([e,t,n/2,i/2,s])}Wp(st,Jt,$e,Ds);function Vm(e,t){let n=tc(e,t);if(n!==null)return n;let i=Hp(e,t);if(i)return i;let s=Ds(e,t);if(e>=-68&&e<=-10&&t>=47.42&&t<=53.18)return zu(e);if(e<=-43.6&&e>=-66&&t>53.18&&t<=55.48||e<-66&&e>=-79&&t>=54.39&&t<=56.61||e<-78.9&&e>=-80.35&&t>=48.72&&t<=56.6)return .07;if(s<0)return e>=Gi&&e<=Uo&&t>=sr&&t<ui?-De+No+Ff*Math.max(0,1+Math.floor((t-Of)/rc)):s;let r=F_(e,t);for(let[a,o,c,l,f]of Gm)Math.abs(e-a)<=c&&Math.abs(t-o)<=l&&(r=Math.max(r,f));return r}st(Fo,-De+.013,sr-.14,Oo,.026,.25,en);for(let e=0;e<86;e++)st(Gi+.05+e*.1,-De+.028,sr-.14,.042,.008,.19,3422012);st(Fo,-De+No/2,sr+.29,Oo,No,.58,ge);for(let e=0;e<Uf;e++){let t=No+Ff*(e+1),n=Of+(e+.5)*rc;st(Fo,t/2-De,n,Oo,t,rc,9538693),st(Fo,t-De+.005,n-.13,Oo,.011,.045,13420735)}or(6,-.065,(ui+34.8)/2,21.6,.13,34.8-ui,11709346);st(7.25,.072,31.34,1.88,.144,.24,10262928);Jt(7.25,31.34,1.88,.24);for(let e=0;e<6;e++)or(6,.003,ui+e*.6,21.6,.007,.015,8748146);for(let e=0;e<28;e++)or(.45+e*.6,.003,(ui+34.8)/2,.014,.007,34.8-ui,8748146);var Hm=-10,ad=Gi-Hm,cd=(Hm+Gi)/2;or(cd,-De/2,29.94,ad,De,2.6,ge);st(cd,.07,28.95,ad,.14,.62,11906209);st(Gi-.13,.07,30.13,.26,.14,2.68,ge);for(let e=0;e<5;e++)st(Gi-.016,-.49,29.1+e*.51,.035,1.01,.498,11183254);for(let e=0;e<3;e++)st(Gi-.011,-.23-e*.255,30.07,.04,.012,2.56,8486263);for(let e=0;e<9;e++)st(Gi-.4-e*.18,.076,29.23,.174,.154,.42,11644323);st(Fo,.008,ui+.035,Oo,.014,.095,15248677);for(let e=0;e<Uf;e++)for(let t of[.03,.065])st(Fo,No+Ff*(e+1)-De+.003,Of+e*rc+t,Oo,.006,.012,7499626);Jt(cd,29.94,ad,2.6);for(let e=0;e<8;e++)st(Gi-1.18-e*2.08,-.6,28.62,1.34,.2,.045,5715797);var is=Math.SQRT1_2,ac=43.25,zo=-24.25,Wm=[];function Xm(e,t){return[ac+(e-t)*is,zo+(e+t)*is]}function Ne(e,t,n,i,s,r,a,o=0){let c=t-s/2,l=t+s/2;if(!o&&l>12.45&&c<15.24){c<12.45&&Cf(e,(c+12.45)/2,n,i,12.45-c,r,a),l>15.24&&Cf(e,(l+15.24)/2,n,i,l-15.24,r,a);let f=Math.max(12.45,c),h=Math.min(15.24,l),d=(-27.68-zo)/is-n-r/2,u=(-25.45-zo)/is-n+r/2,m=(46.04-ac)/is+n-r/2;for(let[x,g]of[[e-i/2,Math.min(d,e+i/2)],[Math.max(e-i/2,u),Math.min(m,e+i/2)]])g>x&&Cf((x+g)/2,(f+h)/2,n,g-x,h-f,r,a);return}Cf(e,t,n,i,s,r,a,o)}function Cf(e,t,n,i,s,r,a,o=0){let[c,l]=Xm(e,n),f=ai.kind(a,i,s,r,er),h=st(c,t,l,i,s,r,a,f);a===Wf&&h[1].multiplyScalar(1.65);let d=h[0];d.makeRotationY(-Math.PI/4).multiply(new fe().makeRotationX(o)),d.scale(new V(i,s,r)).setPosition(c,t,l)}function qm(e,t,n,i){let[s,r]=Xm(e,t);Lf.push([s,r,n/2+.34,i/2+.34,!0])}function Ym(e,t,n,i,s){Ne(0,i/2,e,t,i,n,s),Wm.push([e,t/2,n/2,i])}function F_(e,t){let n=(e-ac+t-zo)*is,i=(t-zo-e+ac)*is,s=0;for(let[r,a,o,c]of Wm)Math.abs(n)<=a&&Math.abs(i-r)<=o&&(s=Math.max(s,c));return s}var Wf=16758037,Ju=14539471,Gr=9410196;Ne(0,7.4,-.25,12.6,14.8,.48,14342089);qm(0,-.5,12.5,1.16);Ne(0,2.25,.09,5.1,2.45,.19,Wf);Ne(0,2.03,.205,3.64,1.87,.065,Or);for(let e of[-1.8,-.9,0,.9,1.8])Ne(e,2.04,.262,.052,1.86,.06,Ju);for(let e of[1.2,2.66,2.94])Ne(0,e,.27,3.65,.05,.06,ye);for(let e of[-1,1])Ne(e*.11,1.98,.323,.038,.48,.06,en),Ne(e*2.53,2.28,.24,.16,2.49,.49,Wf),Ne(e*3.54,2.07,.05,1.22,1.99,.11,5852486),Ne(e*3.54,2.38,.15,.98,.74,.07,Or),Ne(e*4.34,1.83,.17,.36,3.65,.47,Po);Ne(0,3.19,.245,5.18,.49,.26,Wf);for(let e of[-1,1]){Ne(e*2.04,2.03,.215,.38,1.85,.085,5069664);for(let t=0;t<6;t++)Ne(e*2.04,1.45+t*.2,.27,.32,.025,.02,ye);Ne(e*2.92,2.12,.17,.24,.42,.08,9120035),Ne(e*2.92,2.12,.22,.14,.065,.02,ye)}for(let e=-2;e<=2;e++)Ne(e*1.83,3.31,1.06,.7,.055,.13,16776163);var Xf=document.createElement("canvas");Xf.width=1024;Xf.height=128;var qf=Xf.getContext("2d");qf.fillStyle="#fffce8";qf.font="600 82px Georgia,serif";qf.textAlign="center";qf.fillText("Y O U R   L I B R A R Y",512,92,982);var Zm=new Qe(Xf);Zm.colorSpace=Pe;var ld=new St(new je(3.56,.43),new xn({map:Zm,transparent:!0}));ld.rotation.y=-Math.PI/4;ld.position.set(ac-.39*is,3.2,zo+.39*is);$e.add(ld);for(let e=1;e<=4;e++){let t=e*3.7;if(Ne(0,t-.15,.84,11.8,.3,2.02,Po),Ne(0,t-.36,1.7,11.85,.13,.22,ge),e===4)break;Ne(0,t+1.93,.07,8,1.65,.14,Or);for(let n=-5;n<=5;n++)Ne(n*.79,t+1.93,.16,.06,1.68,.06,ye);Ne(0,t+.44,1.75,10.52,.9,.19,14342089);for(let n=0;n<3;n++)Ne(0,t+.94+n*.14,1.76,10.5,.04,.052,Gr);for(let n=-6;n<=6;n++)Ne(n*.84,t+1.05,1.76,.046,.46,.06,en);for(let n of[-1,1])Ne(n*4.81,t+.47,1.7,.34,.96,.26,nn),Ne(n*4.33,t-.19,.88,.23,.49,1.82,nn);for(let n of[-3.8,3.8])Ne(n,t+1.84,.42,.28,3.68,.37,Po)}var jm=.125,nc=.33,fd=1.125;for(let e=0;e<9;e++){let t=(8.5-e)*nc,n=(e+1)*jm;Pf(8.7,-26.5+t,65.4,nc+.001,n,9407105),Pf(47-t,2.1,nc+.001,48.2,n,9604741);let i=1.5+t,s=9.7-.82*i;Ym(i,s,nc+.003,n+.004,11709346),Ne(0,n+.009,i+.128,s,.011,.044,14538440),st(8.7,n+.005,-26.36+t,65.4,.012,.04,Ju),st(46.86-t,n+.005,2.1,.04,.012,48.2,Ju)}Ym(.75,10.55,1.51,fd+.004,11709346);Pf(10,-27.62,68,2.27,fd,ge);Pf(47.84,1,1.68,51,fd,ge);for(let e of[-1.55,1.55]){for(let t=0;t<4;t++)Ne(e,1.57-t*.375,1.45+t*.99,.056,.98,.056,Gr);for(let t of[1.45,1.7,1.95])Ne(e,t-.54,2.93,.057,.057,3.35,Gr,Math.atan(jm/nc));qm(e,2.9,.06,3.1)}for(let e of[21,37.35]){for(let t=0;t<4;t++)st(e,.51+t*.36,-23.61-t*.96,.057,.97,.057,Gr);for(let t of[.45,.72,.96]){let[n]=st(e,0,0,.055,.055,3.25,Gr);n.makeRotationX(.355).scale(new V(.055,.055,3.25)).setPosition(e,t+.565,-25.07)}Jt(e,-25.07,.06,3.07)}for(let e of[-11,3,17]){for(let t=0;t<4;t++)st(44.12+t*.96,.51+t*.36,e,.057,.97,.057,Gr);for(let t of[.45,.72,.96])ed(44.06,47.1,t,t+1.13,e,.054,.054,Gr);Jt(45.58,e,3.08,.06)}var $u=6768946;for(let e of[39.25,42.5]){st(e,3.08,-12,.19,.26,8.4,$u);for(let t of[-16,-12,-8])st(e,1.52,t,.17,3.04,.17,$u),Jt(e,t,.17,.17),st(e,.16,t,.29,.32,.29,en)}for(let e=0;e<21;e++)st(40.88,3.28,-16.35+e*.435,4.07,.16,.105,7953211);for(let e of[-14,-10]){st(42.12,.47,e,.57,.12,2.84,$u);for(let t of[-1,1])st(42.12,.21,e+t*1.1,.41,.42,.24,en);Jt(42.12,e,.57,2.84)}for(let e of[-18,-3.15,16,29])st(e,.55,-24.8,2.5,1.1,1.25,nn),st(e,1.34,-24.8,2.35,.49,1.13,5472821),Jt(e,-24.8,2.5,1.25);var ko=31;function fn(){return(ko=ko*16807%2147483647)/2147483647}var O_=new ae(.69,.72,.065,24),B_=new ii(.71,.047,6,28).rotateX(Math.PI/2);function Yf(e,t){st(e,.023,t,1,1,1,5785401,O_),st(e,.062,t,1,1,1,9932414,B_);for(let n=0;n<5;n++){let i=1.257*n+e;hn(new V(e+.54*Math.sin(i),.05,t+.54*Math.cos(i)),new V(e,.45,t),.2)}}var Co=[];ki.set(ai.sprig,Co);function ci(e,t,n,i,s=-1/0){for(let r=0;r<9;r++){let a=r*2.4+fn()*.68,o=fn()*1.8-.75,c=.62*i,l=i*(1.15+fn()*.66),f=new fe().makeRotationFromEuler(new Pi(-o,a,fn()*3,"YXZ"));f.scale(new V(l,l*.85,1));let h=(Math.abs(f.elements[0])+Math.abs(f.elements[4]))*.5;f.setPosition(Math.max(s+h,e+Math.sin(a)*c),t+o*c*.84,n+Math.cos(a)*c),Co.push([f,new jt([6389847,9547110,4485714,7968854][r%4]).multiplyScalar(.9+o*.28)])}}function cc(e,t){let n=4.7+fn()*2.6;Jt(e,t,.5,.5),Yf(e,t);let i=new V(e+.26,n*.48,t-.14);hn(new V(e,0,t),i,.56);for(let s=0;s<10;s++){let r=s*2.4,a=s<7?1.6+fn()*.82:fn()*1.12,o=new V(e+a*Math.cos(r),n+fn()*1.4-a*.57,t+a*Math.sin(r)),c=i.clone().lerp(o,.57);c.y-=.48,hn(i,c,.23),hn(c,o,.13),ci(o.x,o.y,o.z,1.32+fn()*.75)}}for(let e=0;e<480;e++)fn();var Yu=new ae(.32,.5,1,8);function hn(e,t,n){let i=t.clone().sub(e),s=new fe().compose(e.clone().lerp(t,.5),new Wn().setFromUnitVectors(new V(0,1,0),i.clone().normalize()),new V(n,i.length(),n));ki.has(Yu)||ki.set(Yu,[]),ki.get(Yu).push([s,new jt(6837062)])}var z_=ko;for(let[e,t]of[...[-3,5,12,19].map(n=>[43,n]),...[-29,-20,-12,0,9,18,26,32].map(n=>[n,-22])]){let n=(t===-22?8.8:9.6)+fn()*2.55;Jt(e,t,.62,.62),Yf(e,t),hn(new V(e,0,t),new V(e,6,t),.64);for(let i=0;i<6;i++){let s=i*2.4+e*.6,r=new V(e+Math.cos(s)*(1.3+fn()*1.6),n+fn()*2.1,t+Math.sin(s)*2.1),a=new V(e+(r.x-e)*.52,6.9+fn(),t+(r.z-t)*.53);hn(new V(e,4+fn()*2,t),a,.31),hn(a,r,.22);let o=r.clone().add(new V(1.48*Math.sin(s),-1.15,-1.48*Math.cos(s)));hn(a,o,.124),ci(o.x,o.y,o.z,t===-22?1.52:1.06),ci(r.x,r.y,r.z,(t===-22?2.26:1.75)+fn()*.68)}}Yf(37.6,-13.85);Jt(37.6,-13.85,.42,.42);hn(new V(37.6,0,-13.85),new V(37.7,3.6,-13.85),.31);for(let e=0;e<8;e++){let t=37.7+1.42*Math.cos(e*2.4),n=-13.85+Math.sin(e*2.4)*1.3,i=4.4+fn()*1.55;hn(new V(37.7,2.45,-13.85),new V(t,i,n),.11),ci(t,i,n,1.23)}for(let[e,t,n]of[[-44.3,-22.5,8.6],[-31,-20.42,7.4]]){cc(e,t);for(let i=0;i<7;i++){let s=i*2.4,r=new V(e+1.52*Math.sin(s),n+Math.sin(3*s),t+1.47*Math.cos(s));hn(new V(e,3,t),r,.21),ci(r.x,r.y,r.z,2.04)}}var If=Ln-53.78;{Jt(-48.15,17.2,.46,.46),hn(new V(-48.15,Ds(-48.15,17.2),17.2),new V(-48.15,4,17.2),.48);for(let n=0;n<12;n++){let i=new V(-48.15+Math.cos(n*2.4)*1.86,5.01+Math.sin(n*1.7),17.2+Math.sin(n*2.4)*1.7);i.x=Math.max(i.x,If+.16),hn(new V(-48.15,3,17.2),i,.18),ci(i.x,i.y,i.z,2.05,If)}}{let n=Ds(-47.49,22.7);Jt(-47.49,22.7,.42,.42),hn(new V(-47.49,n,22.7),new V(-47.49,2.35,22.7),.32);for(let i=0;i<11;i++){let s=i*2.4,r=new V(-47.49+1.23*Math.cos(s),3.08+Math.sin(i*1.67),22.7+1.6*Math.sin(s));r.x=Math.max(r.x,If+.16),hn(new V(-47.49,1.12,22.7),r,.115),ci(r.x,r.y,r.z,1.6,If)}ci(-47.49,n+.72,22.7,.7)}for(let[e,t]of[[29,-15.4],[34.4,-12.5]]){let n=Ds(e,t);Jt(e,t,.36,.36),hn(new V(e,n,t),new V(e,n+2.5,t),.28);for(let i=0;i<10;i++){let s=new V(e+1.7*Math.cos(i*2.4),n+2.85+Math.sin(i*1.7)*.63,t+1.67*Math.sin(i*2.4));hn(new V(e,n+1.38,t),s,.098),ci(s.x,s.y,s.z,1.84)}ci(e,n+4.33,t,1.86)}O1($e,Ds,st,Jt,hn,ci);ko=z_;for(let e=0;e<240;e++)fn();var Jm=[[-4.35,8.7],[12.6,15.8]];for(let[e,t]of Jm){if(Jt(74,e,7,t),e>0)for(let n=0;n<3;n++)st(77,8.16,e+(n-1)*5.6,6.2,.16,5.43,14869974);for(let n=0;n<=3;n++){let i=n*2.65;if(st(74,i+.12,e,7.35,.24,t+.25,n===3?9017995:12434353),n!==3){for(let s of[70.6,77.4]){for(let r=-2;r<=2;r++)st(s,i+1.4,e+r*(t-.26)/4,.22,2.65,.22,5794408);for(let r=0;r<5;r++)st(s,i+.4+r*.19,e,.09,.06,t,12174269)}for(let s of[-1,1])st(74,i+.68,e+s*t/2,7,.94,.16,11909295)}}}for(let e=-51;e<50;e+=9)e<-11&&e%3===0&&Math.abs(e+24)>5&&Math.abs(e-39)>5&&Math.abs(e-9)>5&&cc(73,e),Math.abs(e-5)>6&&e<35&&cc(-76,e);T1(st,Jt);for(let e=-60;e<60;e+=10)Math.abs(e)>15&&cc(e,e<=-50?56.49:55);var k_=ko;for(let e=-65;e<-14;e+=10){cc(e,e<-50?56.82:e===-45?57.2:55.3);for(let t=0;t<7;t++)Math.abs(e+t*.84+46.1)>3&&ci(e+t*.84,.64,56.5,.63)}ko=k_;z1(st,Jt);k1(st);for(let[e,t]of[[-71.65,58.65],[-81.9,50],[-81.85,38.6]]){Yf(e,t),Jt(e,t,.68,.68);let n=new V(e,0,t),i=new V(e-.12,3.4,t);hn(n,i,.95);for(let s=0;s<13;s++){let r=s*2.4,a=Math.cos(r),o=Math.sin(r),c=new V(e+a*2,4.4+fn(),t+o*2),l=new V(e+a*4.3,5.7+fn()*2,t+o*4.3);hn(i,c,.36),hn(c,l,.18),ci(l.x,l.y,l.z,2.45),ci(c.x,c.y+1.6,c.z,2);for(let f=0;f<5;f++){let h=c.clone().lerp(l,f*.08);hn(h,h.clone().add(new V(.07,-.45-fn()*1.92,.04)),.021+fn()*.022)}}}for(let e=0;e<22;e++)st(-84.94,.067,61.5-e,.17,.13,.984,12434096);for(let e=0;e<19;e++)st(-84.5+e,.067,61.94,.984,.13,.17,12434096);var $m=new ae(.052,.065,3.9,12);st(-81.55,1.95,49.64,1,1,1,7567473,$m);for(let[e,t,n]of[[.49,.12,9980470],[.439,.14,8756129]]){let i=new ae(e,e,t,40).rotateZ(1.46).rotateY(.4);st(-81.55,3.34,49.64,1,1,1,n,i)}Jt(-81.55,49.64,.14,.14);st(-84.54,1.95,59,1,1,1,8882308,$m);var G_=new ae(.069,.069,.21,10);for(let e=0;e<9;e++)st(-84.54,.37+e*.21,59,1,1,1,e%2?3420978:15118658,G_);Jt(-84.54,59,.14,.14);for(let e of[-1,1])st(e*90,-.026,0,18,.05,162,6579300),st(e*90,.003,3,.1,.01,154,14993291),st(e*81,1,e<0?-11.25:0,.32,2,e<0?93.5:116,e===1?12365456:11183773),Jt(e*81,0,.32,116);for(let e=-56;e<58&&(st(81.18,1,e,.1,2.1,.3,nn),!(e+4>58));e+=4){for(let t of[.37,1.64])st(81.19,t,e+2,.1,.11,3.42,nn);for(let t of[.3,3.7])st(81.19,1,e+t,.1,1.34,.11,nn)}st(0,-.025,-71,162,.045,18,6513506);st(0,.002,-71,162,.009,.1,14993291);st(-48,1,-59,65,2,.35,11183773);Jt(-48,-59,65,.35);var Xt=0,In=null,Ao=document.querySelector("#routeHint"),Ku=[["\u64CD\u5834\u671D\u5317 \xB7 \u4FE1\u7FA9\u6A13",11,-6,0,.27],["\u64CD\u5834\u671D\u897F \xB7 \u96C1\u7FD4\u6A13",-18,6,Math.PI/2,.16],["\u64CD\u5834\u671D\u6771 \xB7 \u4EC1\u611B\u6A13",4,6,-Math.PI/2,.12],["\u64CD\u5834\u671D\u5357 \xB7 \u5FE0\u5B5D\u6A13\u8207\u53F8\u4EE4\u81FA",6,-4,Math.PI,.16],["\u6C38\u798F\u8DEF \xB7 \u96C1\u7FD4\u6A13",-95,5,-Math.PI/2,.31],["\u4E94\u5983\u8857 \xB7 \u56DB\u7DAD\u6A13",-46,-76,Math.PI,.21],["\u4E94\u5983\u8857 \xB7 \u6559\u8CC7\u4E2D\u5FC3",11,-76,Math.PI,.21],["\u5FE0\u7FA9\u8DEF \xB7 \u6771\u5317\u89D2",96,-27,Math.PI/2,.22],["\u5FE0\u7FA9\u8DEF \xB7 \u4EC1\u611B\u6A13",96,9,Math.PI/2,.16],["\u5FE0\u7FA9\u8DEF \xB7 \u79D1\u5BE6\u6A13",96,39,Math.PI/2,.2],["\u53F8\u4EE4\u81FA \xB7 \u6B63\u9762",7,17,Math.PI-.25,.32],["\u7A7F\u5802 \xB7 \u671D\u64CD\u5834",9.25,44,0,.01],["\u4EC1\u611B\u6A13 \xB7 \u659C\u770B\u8D70\u5ECA",31,18,-.88,.19],["\u6821\u6176\u5F71\u7247 \xB7 \u9AD8\u8655\u4FEF\u770B",40,-21,Math.PI-.55,-.18,14],["\u6821\u9580\u5167 \xB7 \u7A7F\u5802\u5165\u53E3",-2.5,55.8,.02,.2],["\u8DD1\u9053 \xB7 \u53F8\u4EE4\u81FA\u5074\u9762",17,24,1.97,.085],["\u64CD\u5834 \xB7 \u4EC1\u611B\u6A13\u6B63\u9762",16,1,-Math.PI/2,.155],["\u7A7F\u5802 \xB7 \u56DE\u671B\u6821\u9580",5,36,Math.PI,.05],["\u53F8\u4EE4\u81FA \xB7 \u8DD1\u9053\u659C\u770B\u78DA\u5854",10,19,2.28,.19],["\u7A7F\u5802\u4E2D\u592E \xB7 \u671D\u64CD\u5834",Ti+2,39,0,-.055],["\u4EC1\u611B\u6A13 \xB7 \u5168\u666F",-6,2,-Math.PI/2,.12,5],["\u5357\u5074\u8DD1\u9053 \xB7 \u4EC1\u611B\u6A13\u8207\u4FE1\u7FA9\u6A13",-10,26,-1.03,.105],["\u6771\u5357\u89D2 \xB7 \u5C4B\u9802\u7FA4",93,66,.78,-.62,52],["\u5FE0\u5B5D\u6A13 \xB7 \u5C4B\u9802\u8207\u5854\u6A13",-16,-5,Math.PI+.38,-.36,36],["\u4FE1\u7FA9\u6A13 \xB7 \u5C4B\u9802",-2,4,-.13,-.43,35],["\u4EC1\u611B\u6A13\u6771\u5074 \xB7 \u6A5F\u8E0F\u8ECA\u505C\u8ECA\u68DA",66,19,-.45,.15],["\u4E94\u5983\u8857\u4E0A\u7A7A \xB7 \u4FE1\u7FA9\u6A13\u8207\u5F8C\u68DF",-10,-78,-2.5,-.59,38],["\u4FE1\u7FA9\u6A13 \xB7 \u897F\u6BB5\u659C\u5ECA",-5.95,-9,0,.18],["\u6771\u5317\u89D2 \xB7 \u8F49\u89D2\u9023\u5ECA",28,-12,-.89,.04,6],["\u6771\u5357\u89D2 \xB7 \u6CBF\u8857\u68DA\u9802",93,73,.77,-.57,27],["\u5065\u5EB7\u8DEF\u53E3 \xB7 \u6771\u5357\u89D2\u6821\u540D",85,70,.65,.45],["\u5065\u5EB7\u8DEF \xB7 \u5FE0\u5B5D\u6A13\u683C\u67F5",10,68,.51,.46],["\u5716\u66F8\u9928 \xB7 \u9EC3\u8272\u5165\u53E3",34.76,-15.76,-Math.PI/4,.135],["\u5716\u66F8\u9928 \xB7 \u968E\u68AF\u5EE3\u5834",34.6,-21.9,-1.54,.04,3.55],["\u5716\u66F8\u9928 \xB7 \u82B1\u67B6\u4E0B",40.74,-9.3,-.15,.09],["\u5716\u66F8\u9928 \xB7 \u56DE\u671B\u64CD\u5834",42.58,-23.58,2.38,-.08],["\u64CD\u5834 \xB7 \u8DD1\u9053\u8207\u7403\u5834",-2,7.72,0,-Math.PI/2,62],["\u5357\u5074\u76F4\u9053 \xB7 \u671D\u897F",36,25,Math.PI/2,-.14,5.8],["\u6771\u5F4E \xB7 \u4FEF\u770B\u5206\u9053",12,-8,-2.32,-.86,28],["\u897F\u5F4E \xB7 \u4FEF\u770B\u5206\u9053",-14,-8,2.32,-.86,28],["\u5065\u5EB7\u8DEF \xB7 \u897F\u5357\u89D2\u77F3\u6905",-72.5,61.65,.87,.08],["\u6C38\u798F\u8DEF \xB7 \u8ECA\u5EAB\u5916\u89C0",-89,46,-1.05,.17],["B1 \xB7 \u6A5F\u8ECA\u5340\uFF08\u5C40\u90E8\u793A\u610F\uFF09",-28,13,-1.54,-.15,0,1],["B2 \xB7 \u6C7D\u8ECA\u5340\uFF08\u5C40\u90E8\u793A\u610F\uFF09",-12,6,-1.54,.08,0,2],["\u5065\u5EB7\u8DEF\u5074 \xB7 B1 \u8D70\u4E0A\u56DB\u6A13",2.72,1.45,0,.14,0,1],["\u5065\u5EB7\u8DEF\u5074 \xB7 \u4E09\u6A13\u770B\u64CD\u5834",-28.4,Ae.west.aisle,-.72,-.33,9.05,0,!0],["\u5065\u5EB7\u8DEF\u5074 \xB7 \u56DB\u6A13\u6CBF\u5ECA",-29.5,Ae.west.aisle,-1.39,-.14,12.75,0,!0],["\u4E8C\u6A13 \xB7 \u6D17\u624B\u81FA\u8207\u8D70\u5ECA",-26,Ae.west.aisle,-1.46,-.07,5.35,0,!0],["\u56DB\u6A13 \xB7 \u7D2B\u8272\u9023\u6A4B\u5F80\u96FB\u68AF",10.6,Oe,Math.PI/2,-.08,12.75,0,!0],["\u4E09\u6A13 \xB7 \u96FB\u68AF\u524D\u5E73\u53F0",Le,Yt+1.9,0,-.2,9.05,0,!0],["\u4E8C\u6A13 \xB7 \u6771\u68DF\u5F80\u64CD\u5834",23,Ae.east.aisle,.56,-.22,5.35,0,!0],["B1 \xB7 \u96FB\u68AF\u8207\u6A13\u68AF\u5165\u53E3",0,4,.065,.03,0,1],["\u56DB\u6A13 \xB7 \u6559\u8CC7\u4E2D\u5FC3\u5F80\u4EC1\u611B\u6A13\uFF08\u8D77\u9EDE\u63A8\u4F30\uFF09",12.78,-35.22,2.94,-.17,14.1,0,!0],["\u56DB\u6A13 \xB7 \u4EC1\u611B\u6A13\u5357\u884C",47.12,-16.4,Math.PI+.28,-.09,12.75,0,!0],["\u56DB\u6A13 \xB7 \u6771\u5357\u77ED\u968E\uFF08\u63A8\u4F30\uFF09",47.12,24.35,Math.PI,-.34,12.75,0,!0],["\u4E00\u6A13 \xB7 \u6821\u9580\u770B\u96FB\u68AF",-3.56,55,0,.06],["\u5FE0\u5B5D\u6A13 \xB7 \u897F\u68DF\u6CBF\u8857\u770B\u9032\u6DF1",-88,52,-1.2,-.46,28],["\u5FE0\u5B5D\u6A13 \xB7 \u6771\u68DF\u6CBF\u8857\u770B\u9032\u6DF1",5,59.6,-.91,-.53,30],["\u5065\u5EB7\u8DEF \xB7 \u6771\u68DF\u8A2D\u5099\u5E73\u53F0",14,56,-.44,.14,10],["\u56DB\u6A13 \xB7 \u5F9E\u96FB\u68AF\u5DE6\u5074\u4E0B\u4E09\u6A13",Le-2.72,Yt+1.45,0,-.5,12.75,0,!0],["\u7A7F\u5802\u51FA\u53E3 \xB7 \u4E0B\u968E\u5F80\u64CD\u5834",9.25,33.2,0,-.52],["\u56DB\u6A13 \xB7 \u6A4B\u4E0A\u53F3\u770B\u64CD\u5834",7,Oe,.45,-.27,12.75,0,!0],["\u7A7F\u5802 \xB7 \u516C\u544A\u677F\u8207\u6A4B\u53F3\u5074",2.1,32,-2.34,.32],["\u4E00\u6A13 \xB7 B1 \u68AF\u53E3\u770B\u516C\u544A\u677F",-.84,Yt+1.45,-1.02,-.12],["\u7A7F\u5802 \xB7 \u56DE\u770B\u516C\u544A\u677F\u8207\u64CD\u5834",3.89,44.85,-.56,-.16],["\u6821\u9580\u5F80\u5167 \xB7 \u516C\u544A\u677F\u6B63\u9762",5.92,53,0,.035],["\u5F71\u7247\u5C0D\u7167 \xB7 \u7A7F\u5802\u5F80\u516C\u544A\u677F",-.91,Yt+1.44,-1.35,-.14],["\u5F71\u7247\u5C0D\u7167 \xB7 \u4E8C\u6A13\u6A4B\u982D",-2.56,Yt+.65,-1.74,-.27,5.35,0,!0],["\u5F71\u7247\u5C0D\u7167 \xB7 \u56DB\u6A13\u904E\u6A4B",11,Oe,1.47,-.25,12.75,0,!0],["16:27 \xB7 \u8DD1\u9053\u56DE\u671B\u7A7F\u5802",18.55,18.74,2.391,-.02],["16:27 \xB7 \u9EC3\u7DDA\u8207\u516C\u544A\u677F\u80CC\u9762",10.6,29.5,2.4,.12],["16:40 \xB7 \u56DB\u6A13\u904E\u6A4B\u770B\u6771\u68DF",-1,Oe,-1.56,-.08,12.75,0,!0],["04:18 \xB7 \u4E94\u6A13\u9732\u5929\u9023\u6A4B",-3.31,36.88,-1.268,-.17,16.45,0,!0],["04:21 \xB7 \u4E94\u6A13\u96FB\u68AF\u8207\u6A13\u68AF",Le,37.24,0,-.09,16.45,0,!0],["03:33 \xB7 \u56DB\u6A13\u6709\u9802\u9023\u6A4B",-3.55,36.09,-1.68,-.13,12.75,0,!0],["\u56DB\u6A13 \xB7 \u6771\u68DF\u6881\u67F1\u8207\u7DDA\u69FD",18.2,33.17,-1.49,-.04,12.75,0,!0],["\u56DB\u6A13 \xB7 \u897F\u68DF\u6881\u67F1\u8207\u7DDA\u69FD",-11.3,33.28,1.42,.07,12.75,0,!0],["\u4E09\u6A13 \xB7 \u9023\u6A4B\u92FC\u6881\u8207\u71C8\u5177",3.55,Oe,-1.53,.61,9.05,0,!0],["\u56DB\u6A13 00:03 \xB7 \u68AF\u53E3\u6A6B\u6881\u8207\u77EE\u7246",-4.18,36.46,-1.649,-.172,12.75,0,!0],["\u56DB\u6A13 00:13 \xB7 \u6771\u7AEF\u9580\u6ABB",4.49,38.47,-1.657,-.039,12.75,0,!0],["\u56DB\u6A13 01:44 \xB7 \u56DE\u770B\u96FB\u68AF\u5EF3",4.8,38.32,1.283,-.16,12.75,0,!0],["00:54 \xB7 \u98F2\u6C34\u6A5F\u65C1\u5DE6\u8F49",40.62,33.41,-1.42,-.21,12.75,0,!0],["00:56 \xB7 \u6771\u68DF\u4E0A\u884C\u77ED\u968E",43.48,33.94,-.49,-.17,12.75,0,!0],["01:01 \xB7 \u5E73\u81FA\u53F3\u8F49\u770B\u9AD8\u5DEE",44.97,29.54,-1.12,-.35,12.75,0,!0],["01:05 \xB7 \u4EC1\u611B\u6A13\u6CBF\u5ECA",47.08,27.74,-.04,-.16,12.75,0,!0],["16:23 \xB7 \u6A4B\u5E95\u4EF0\u8996",9.58,31.65,2.56,1.09],["16:27 \xB7 \u96FB\u68AF\u8207\u65B9\u5B54\u7246",-5.36,38.07,-.49,-.1],["16:28 \xB7 \u897F\u68DF\u7D05\u78DA\u8DEF",-16,50.3,1.57,-.15],["16:28 \xB7 B1 \u6A5F\u8ECA\u67F1\u5217",-39,13,-1.57,-.19,0,1],["16:28 \xB7 B2 \u56DE\u671B\u4E0A\u5C64\u8ECA\u4F4D",-9,6,-1.72,.12,0,2],["16:33 \xB7 \u8B66\u885B\u5BA4\u4E0A\u65B9 \xB7 \u4E8C\u6A13\u958B\u653E\u5E73\u53F0",-7.42,36.48,3.02,-.24,5.35,0,!0],["16:33 \xB7 \u4E09\u6A13\u95B1\u5831\u5340",-10.36,36.18,1.65,-.14,9.05,0,!0],["16:33 \xB7 \u4E09\u6A13\u5C55\u677F\u8207\u6A4B\u53E3",-6.13,37.88,-1.58,-.11,9.05,0,!0],["16:40 \xB7 \u6771\u5ECA\u82B1\u76C6\u53CA\u6C34\u69FD",32.25,33.45,-1.58,-.15,12.75,0,!0],["16:40 \xB7 \u8F49\u89D2\u6298\u8FD4",45.58,29.02,2.15,-.19,12.75,0,!0],["02:57 \xB7 B1 \u5DE6\u4E0B\u53F3\u4E0A",-.83,5.3,0,-.07,0,1],["02:59 \xB7 B1 \u770B\u897F\u5074\u4EAE\u53E3",-2.44,5.67,1.57,-.26,0,1],["03:19 \xB7 B2 \u56DE\u770B\u96FB\u68AF",.56,4.76,-.12,-.02,0,2],["03:21 \xB7 B2 \u897F\u5411\u8ECA\u9053",-.44,6,1.55,-.02,0,2],["03:33 \xB7 B2 \u6771\u5411\u8ECA\u9053",4.6,6,-1.69,.12,0,2],["01:27 \xB7 \u6CBF\u570D\u7246\u5F80\u6C38\u798F\u8DEF",-73,55.6,Math.PI/2,-.12],["01:35 \xB7 B1 \u6A5F\u8ECA\u5761\u9053\u5165\u53E3",-79.36,47.8,-Math.PI/2,-.22],["01:40 \xB7 B1 \u6A6B\u5411\u6392\u6C34\u6E9D",-65-Le,13,-Math.PI/2,-.28,0,1],["01:43 \xB7 B1 \u5DE6\u770B\u6C7D\u8ECA\u9053",-56,13,-.89,-.37,0,1],["\u6C38\u798F\u8DEF \xB7 \u8ECA\u8F1B\u51FA\u5165\u53E3",-89,45,-1.32,.085],["\u6C7D\u8ECA\u5761\u9053 \xB7 \u5F80 B2",-83,42.22,-Math.PI/2,-.17],["B2 \xB7 \u4E0A\u5761\u56DE\u6C38\u798F\u8DEF",-38,7.42,Math.PI/2,.09,0,2],["\u4E09\u6A13 \xB7 \u51FA\u96FB\u68AF\u770B\u623F\u9593",Le,35.69,3.02,-.11,9.05,0,!0],["02:08 \xB7 \u4E09\u6A13\u623F\u9580\u5F80\u9023\u6A4B",-7.64,37.61,-1.89,-.105,9.05,0,!0],["\u5065\u5EB7\u8DEF \xB7 \u6821\u540D\u8207\u4E0A\u5C64\u7ACB\u9762",-5,72,0,.31],["\u6821\u9580 \xB7 \u4EF0\u770B\u4E09\u6A13\u8207\u6A4B\u982D",6,56,.45,.52],["\u64CD\u5834 \xB7 \u56DE\u770B\u9023\u6A4B\u8207\u65B9\u5B54\u7246",14.7,9.4,2.82,.29],["02:06 \xB7 \u4E09\u6A13\u6AC3\u53F0\u8207\u5F71\u5370\u6A5F",-11.33,36.45,-1.97,-.15,9.05,0,!0],["03:12 \xB7 \u56DB\u6A13\u62C9\u7C3E\u9580\u8207\u9AD8\u7A97",-4.94,35.78,3.14,-.23,12.75,0,!0],["03:55 \xB7 \u4E94\u6A13\u5C55\u793A\u6AC3\u8207\u958B\u653E\u5E73\u53F0",-5.74,35.23,3.1,-.36,16.45,0,!0],["04:15 \xB7 \u4E94\u6A13\u4FEF\u770B\u5065\u5EB7\u8DEF",-4.9,39.65,3.06,-.22,16.45,0,!0],["\u5065\u5EB7\u8DEF \xB7 \u5C0D\u7167\u6821\u9580\u5916\u89C0",.12,77.59,.203,.082],["\u4E94\u6A13 \xB7 \u5C55\u793A\u6AC3\u65C1\u8F49\u5411\u897F\u5ECA",-6.25,35.57,1.87,-.18,16.45,0,!0],["\u6821\u9580 \xB7 \u4EF0\u770B\u6771\u68DF\u8F49\u89D2",0,48,-1.16,.64],["\u6821\u9580 \xB7 \u6771\u68DF\u6A4B\u4E0B",0,48,-1.16,.13],["\u4E8C\u6A13 \xB7 \u6771\u6A4B\u982D\u9580\u53E3",5,37.8,-1.55,-.08,5.35,0,!0],["\u4E09\u6A13 \xB7 \u6771\u6A4B\u982D\u5F80\u6821\u9580",14.55,38.05,3.14,-.24,9.05,0,!0],["\u56DB\u6A13 \xB7 \u6A4B\u53E3\u770B\u8F49\u89D2\u82B1\u76C6",12.06,38.27,-2.21,-.26,12.75,0,!0],["\u56DB\u6A13 \xB7 \u6821\u9580\u5074\u56DE\u770B\u6A4B\u53E3",14.55,42.94,.33,-.22,12.75,0,!0],["\u4E94\u6A13 \xB7 \u9732\u5929\u6A4B\u5F80\u6771\u7AEF",6,37.94,-1.57,-.08,16.45,0,!0],["\u4E94\u6A13 \xB7 \u6771\u7AEF\u77ED\u5E73\u53F0",12.33,39.92,.2,-.22,16.45,0,!0],["\u4E09\u6A13 \xB7 \u62D6\u628A\u69FD\u65C1\u770B\u897F\u5F4E\u9053",Ae.west.right-6*Ln-1.65,32.09,-.46,-.32,9.05,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u9762\u5411\u6AC3\u7246\uFF08\u53F3\u767D\u78DA\u68AF\u3001\u5DE6\u65B9\u5B54\u7246\u68AF\uFF09",Ln-55,33.26,1.57,-.12,5.35,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u64CD\u5834\u5074\u767D\u78DA\u68AF",Ln-57.44,30,1.57,-.06,5.35,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E09\u6A13\u5065\u5EB7\u8DEF\u5074\u65B9\u5B54\u7246\u68AF",Ln-58.2,36.52+Pu,1.57,-.43,9.05,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u6728\u5730\u677F\u671B\u767D\u78DA\u901A\u9053",Ln-55.25,33.26,0,-.14,5.35,0,!0],["\u897F\u5F4E\u9053 \xB7 \u56DB\u7DAD\u6A13",-38.55,-8,0,.26],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u767D\u78DA\u901A\u9053\u5165\u53E3",Ln-55.36,29.95,0,-.11,5.35,0,!0]],V_=[[-82,-59.8,-.38,3.1,37.8,43.8],[-82,-61.56,-.38,3.12,46.24,49.15],[-78.5,-61.56,-1.92,.55,49.15,50.12],[-80.78,-61.56,-3.11,3.37,45.78,46.47],[-80.6,-78.6,-.01,2.9,49.1,56.6],[-80.6,-66,.01,2.9,54.25,56.65]];im(ki,[er,...Array.from(ai.mats.keys()).filter(e=>e!==ai.sprig)],V_);am($e,st,Jt);Ef(ki,[er,...Array.from(ai.mats.keys()).filter(e=>e!==ai.sprig)],[lm,fm,um]);dm(st,Ds);sm(st);var H_=mm(ki,[er,...Array.from(ai.mats.keys()).filter(e=>e!==ai.sprig)],Rn);for(let e=Co.length-1;e>=0;e--){let t=Co[e][0].elements;if(t[12]>11&&t[12]<48&&t[13]>11.7&&t[14]>-28&&t[14]<-25.2){Co.splice(e,1);continue}t[12]>44&&t[13]>10&&t[14]>-28&&t[14]<29&&t[12]<49&&Co.splice(e,1)}var Ro=document.querySelector("select");for(let e of[109,110,111,107,108,100,101,102,103,104,105,106,95,96,97,98,99,85,86,87,88,89,90,91,92,93,94,81,82,83,84,78,79,80,74,75,76,77,72,73,66,67,68,44,52,53,54,55,...Ku.keys()].filter((t,n,i)=>i.indexOf(t)===n))Ro.add(new Option(Ku[e][0],e));Ro.onchange=()=>{let[e,t,n,i,s,r,a=0,o=!1]=Ku[+Ro.value];Xt=a?-a:o?Math.round((r-1.65)/3.7):0,In=null,ic=o?0:r||0,Ge=a?Le+t:t,qe=a?Yt+n:n,xs=i,Go=s,zi&&Zf(),uc.home(),Ro.selectedIndex=0,Ro.blur()};for(let e of[-18,-3.15,16,29])for(let t=-2;t<=2;t++)ci(e+t*.46,1.53,-24.8,.47);ai.bakeContacts(Lf);var Km;for(let[e,t]of ki){let n=new ls(e,ai.mats.get(e)||new Ot,t.length);e===ai.pane&&(Km=n),t.forEach(([i,s],r)=>{n.setMatrixAt(r,i),n.setColorAt(r,s)}),n.castShadow=n.receiveShadow=!0,$e.add(n)}ai.capture(Ls,$e,Km,Ln);var Qm=document.querySelector("#mode"),Zt=document.querySelector("#map").getContext("2d"),ic=0,Ge=Ti,qe=77,xs=0,Go=.27,zi=!1,wi={},Nr=new _r(-1,1,1,-1,.1,500),Sm=document.querySelector("#names"),W_=[...td.map(([e,t,n,i,s,r])=>[e,Xe((t+i)/2),r*3.7,ln((n+s)/2)]),["\u6A5F\u8E0F\u8ECA\u505C\u8ECA\u68DA",74,8,7],["\u5716\u66F8\u9928\u5165\u53E3",30,1,-17]].map(([e,t,n,i])=>{let s=document.createElement("span");return s.textContent=e,s.className="tag",document.body.append(s),[s,new V(t,n,i)]});Sm.onclick=()=>{let e=document.body.classList.toggle("noNames");Sm.textContent=e?"\u986F\u793A\u6A13\u540D":"\u96B1\u85CF\u6A13\u540D"};var wm=document.querySelector("#angle"),kr=!1;wm.onclick=()=>{kr=!kr,wm.textContent=kr?"\u5207\u63DB\u6B63\u4FEF\u8996":"\u5207\u63DB\u659C\u8996"};function Zf(){zi=!zi,uc.switchMode(),document.body.classList.toggle("air",zi),Qm.textContent=zi?"\u56DE\u5230\u6B65\u884C":"\u9CE5\u77B0"}Qm.onclick=Zf;document.querySelectorAll("footer button:not(#mode)").forEach((e,t)=>e.onclick=()=>{Xt=0,In=null,ic=0,[Ge,qe,xs,Go]=[[Ti,77,0,.27],[-2,26,0,.04],[0,-15,0,.25],[36,4,-Math.PI/2,.23]][t],zi&&Zf(),uc.home()});onkeydown=e=>{e.target!==Ro&&(wi[e.code]=!0,e.code==="KeyM"&&!e.repeat&&Zf())};onkeyup=e=>wi[e.code]=!1;onblur=()=>{wi={}};var uc=xm(Ls.domElement,()=>({active:zi,tilted:kr}),(e,t)=>{xs-=e*.005/bi.zoom,Go=of.clamp(Go-t*.005/bi.zoom,-1.3,1.3)},e=>(bi.zoom=of.clamp(bi.zoom*e,1,4),bi.updateProjectionMatrix(),bi.zoom)),Ur=uc.view;function X_(e,t){let n=Iu(Xt,Ge-Ln,qe,e-Ln,t);if(n!==null)return!!n;let i=e-Le,s=Yt-t;if(In!==null)return!!Mf(Xt,In,i,s);if(Math.abs(i)<3.82&&s>=0&&s<4.84)return qe>Yt&&s<.1&&!!Mf(Xt,null,i,s);let r=Xt===0?hm(e,t):null;if(r!==null)return r;if(Xt<=0&&e<-42){let a=Xu(e,t);if(a&&(Xt===a.level||Xt===0&&Ge<=a.start+.08))return!0;let o=om(Xt,e,t);if(o!==null)return o}return Xt<0?H1(Xt,i,-s):Xt>0&&H_(Xt,e,t)||Xt===3&&Math.abs(Math.abs(i)-1.43)<.53&&s>-.74&&s<0?!1:Xt===3&&em(e,t)?!0:Xt>0?L1(e,t,Ae,Xt)||Math.abs(i)<3.45&&s<0&&s>-1.85:Math.abs(i)<3.45&&s<0&&s>-1.85?!0:N_(e,t)?!1:Math.abs(e)<98&&t>-79&&t<81&&!Lf.some(([a,o,c,l,f])=>f?Math.abs((e-a+t-o)*is)<c&&Math.abs((t-o-e+a)*is)<l:Math.abs(e-a)<c&&Math.abs(t-o)<l)}function bm(e,t){if(X_(e,t)){if(Xt=Iu(Xt,Ge-Ln,qe,e-Ln,t)??Xt,In!==null||t<=Yt&&qe>Yt&&Math.abs(e-Le)<3.82){let n=Mf(Xt,In,e-Le,Yt-t);if(!n)return;Xt=n.deck,In=n.active}if(In===null&&Xt<=0){let n=Xu(e,t);Xt===0&&n&&Ge<=n.start+.08?Xt=n.level:Xt<0&&e<Si[-Xt-1].start&&(Xt=0)}Ge=e,qe=t}}function q_(){let e=Ge-Ln;if((e<-56||Xt===2&&Ru(e,qe)||Xt===1&&e<-53.3&&qe<31.06)&&(Xt===1||Xt===2))return xf(Xt,e,qe);if(In!==null)return Is(In,Ge-Le,Yt-qe);if(Xt<0){let t=Si[-Xt-1];if(Ge<t.end)return hi(t,Ge)}return Xt===3?Rn(3)+nm(Ge,qe):Xt===-2?-6.2:Xt===0?Vm(Ge,qe):Rn(Xt)}var Tm=performance.now(),Em;function Qu(e){let t=Math.max(0,Math.min(.075,(e-Tm)/1e3));Tm=e;let n=Ur.forward+ +!!(wi.KeyW||wi.ArrowUp)-+!!(wi.KeyS||wi.ArrowDown),i=Ur.right+ +!!(wi.KeyD||wi.ArrowRight)-+!!(wi.KeyA||wi.ArrowLeft),s=t*(wi.ShiftLeft||wi.ShiftRight?10:4.8)/Math.max(1,Math.hypot(n,i)),r=s*(i*Math.cos(xs)-n*Math.sin(xs)),a=s*(-n*Math.cos(xs)-i*Math.sin(xs)),o=[Xt,In,Ge,qe,xs,Go,ic,zi,kr,Ur.x,Ur.z,Ur.zoom,bi.zoom,innerWidth,innerHeight].join(",");if((zi||!n&&!i)&&o===Em){requestAnimationFrame(Qu);return}if(Em=o,zi){let f=uc.scale(),h=innerWidth*f/2,d=innerHeight*f/2;Object.assign(Nr,{left:-h,right:h,top:d,bottom:-d}),Nr.position.set(Ur.x,160,Ur.z+(kr?79:0)),Nr.rotation.set(kr?-Math.atan2(160,79):-Math.PI/2,0,0),Nr.updateProjectionMatrix(),Nr.updateMatrixWorld();for(let[u,m]of W_){let x=m.clone().project(Nr);u.style.left=(1+x.x)*50+"%",u.style.top=(1-x.y)*50+"%"}}else{let f=Math.max(1,Math.ceil(Math.hypot(r,a)/.075));for(let h=0;h<f;h++)bm(Ge+r/f,qe),bm(Ge,qe+a/f);(n||i)&&(ic=0),bi.position.set(Ge,ic||1.65+q_(),qe),bi.rotation.set(Go,xs,0,"YXZ")}Zt.setTransform(.9,0,0,.9,104,80),Zt.clearRect(-116,-90,232,180),Zt.fillStyle="#93b89d";for(let[,f,h,d,u]of td)Zt.fillRect(Xe(f),ln(h),(d-f)*We,(u-h)*We);for(let[f,h,d,u]of Rm)Zt.fillRect(Xe(f),ln(h),(d-f)*We,(u-h)*We);Zt.fillRect(68,50.4,9.9,9.7),Zt.fillRect(Xe(465)-3,ln(90),6,1.6),Zt.fillStyle="#ffc447",Zt.beginPath(),Zt.moveTo(39,-28.7),Zt.lineTo(48,-28.7),Zt.lineTo(48,-19.7),Zt.fill(),Zt.fillStyle="#93b89d",Zt.fillRect(Xe(601),ln(281),43*We,82*We);for(let[f,h]of Jm)Zt.fillRect(70.5,f-h/2,7,h);Zt.strokeStyle="#eda482",Zt.save(),Zt.translate(ns,nr),Zt.fillStyle=Zt.strokeStyle,Zt.fillRect(ju-ns,Ai-Ei,Um-ju,Ei),Zt.lineWidth=Ei,kf(Zt,Ei/2),Zt.stroke(),Zt.restore(),Zt.strokeStyle="#b7e6cc",Zt.lineWidth=.7;for(let f of oc){let h=ns+(f-1024)*ar/2048;if(f===oc[2])for(let d of[-1,1])Zt.strokeRect(h-.8*Fr,nr+d*Fm,1.6*Fr,d*210/yn);else Zt.strokeRect(h-Fr,nr-Rf,2*Fr,2*Rf)}Zt.fillStyle="white",Zt.textAlign="center",Zt.font="10px sans-serif";for(let[f,h,d]of[["\u64CD\u5834",-30,9],["\u6821\u9580",2,62],["\u4FE1\u7FA9\u6A13",4,-30],["\u4EC1\u611B\u6A13",55,5],["\u5716\u66F8\u9928",33,-16],["\u5317 \u2191",68,-54]])Zt.fillText(f,h,d);let c=Math.abs(Ge-Le)<5&&Math.abs(qe-Yt)<6,l=Xt===-2?"B2":vf(Xt);if(Ao.hidden=zi||!c&&Xt===0,Ao.textContent=In!==null?vf(In)+" \u2194 "+vf(In+1)+"\u3000"+(qe<Yt-2.93?Math.abs(Ge-Le)<1.36?"\u4E2D\u6BB5\u968E\u68AF \xB7 \u5F80\u897F\u4E0A\u6A13\uFF0C\u5F80\u6771\u4E0B\u6A13":Ge>Le?"\u5F80\u897F\u8F49\u5F4E\u4E0A\u6A13 \xB7 \u5F80\u5357\u4E0B\u6A13":"\u5F80\u5357\u4E0A\u6A13 \xB7 \u5F80\u6771\u8F49\u5F4E\u4E0B\u6A13":Ge>Le?"\u5F80\u5317\u4E0A\u968E":"\u5F80\u5357\u4E0A\u968E"):l+"\u3000"+(c?Xt===4?"\u4E94\u6A13 \xB7 \u5DE6\u5074\u4E0B\u6A13":Xt===3?"\u53F3\u4E0A\u4E94\u6A13 \xB7 \u5DE6\u4E0B\u4E09\u6A13":Xt===-2?"\u9762\u5411\u96FB\u68AF\uFF0C\u53F3\u5074\u4E0A B1":Xt===-1?"\u5DE6\u4E0B B2 \xB7 \u53F3\u4E0A 1F":"\u9762\u5411\u96FB\u68AF\uFF0C\u53F3\u4E0A\u5DE6\u4E0B":Xt<0?"\u5730\u4E0B\u505C\u8ECA\u5340":"\u6CBF\u5ECA\u53EF\u8D70\u5F80\u9023\u6A4B"),Ge-Ln<-56&&(Xt===1||Xt===2)&&(Ao.textContent=(qe<32.16?"\u64CD\u5834\u5074\u767D\u78DA\u68AF":qe>34.52?"\u5065\u5EB7\u8DEF\u5074\u65B9\u5B54\u7246\u68AF":"\u6C38\u798F\u8DEF\u7AEF \xB7 \u5F80\u5317\u767D\u78DA\u68AF\uFF0C\u5F80\u5357\u65B9\u5B54\u7246\u68AF")+"\u30002F \u2194 3F \xB7 \u4F4D\u7F6E\u63A8\u4F30"),Xt<0&&In===null){let f=Yt+(Xt===-1?13:6),h=Si[-Xt-1];Ge<h.end&&(Ao.textContent=l+"\u3000\u5F80\u897F\u4E0A\u5761\u81F3\u6C38\u798F\u8DEF \xB7 \u5F80\u6771\u4E0B\u5761\u81F3\u505C\u8ECA\u5340"),Zt.beginPath(),Zt.moveTo(Le,Yt),Zt.lineTo(Le,f),Zt.moveTo(-81,f),Zt.lineTo(Le+15,f),Zt.strokeStyle="#ffdd74",Zt.lineWidth=2,Zt.stroke()}if(Xt===2&&In===null&&Ge>dn.end&&qe>dn.wall&&(Ao.textContent=Ge>dn.screenBack-2?"3F\u3000\u65B9\u5B54\u7246\u5074 \xB7 \u63A5\u9EDE\u5F85\u78BA\u8A8D\uFF0C\u8ACB\u539F\u8DEF\u6298\u8FD4":"3F\u3000\u5065\u5EB7\u8DEF\u5074 \xB7 \u683C\u67F5\u5F8C\u901A\u884C\u7BC4\u570D\u70BA\u63A8\u4F30"),Xt===3&&In===null&&qe<30&&(Ao.textContent=qe>25?"4F\u3000\u6771\u5357\u8F49\u89D2 \xB7 \u9AD8\u5DEE\u63A8\u4F30":Ge>45?"4F\u3000\u4EC1\u611B\u6A13 \xB7 \u64CD\u5834\u5728\u897F\u5074":qe<-30?"4F\u3000\u6559\u8CC7\u4E2D\u5FC3\u5F80\u5357 \xB7 \u63A5\u9EDE\u63A8\u4F30":"4F\u3000\u5317\u5074\u9023\u5ECA\u5F80\u6771"),Xt===3&&In===null){Zt.beginPath();for(let[f,h]of[[Le,Yt+1.45],[Le,Oe],[13,Oe],[13,Ae.east.aisle],[44.94,Ae.east.aisle],[44.94,29.37],[47.12,29.37],[47.12,-26.58],[12.88,-26.58],[12.88,-50.58]])Zt.lineTo(f,h);Zt.strokeStyle="#ffdd74",Zt.lineWidth=2.3,Zt.stroke()}Zt.translate(Ge,qe),Zt.rotate(-xs),Zt.beginPath(),Zt.moveTo(0,-8),Zt.lineTo(-5,5),Zt.lineTo(5,5),Zt.closePath(),Zt.fillStyle="#ffda55",Zt.fill(),Ls.render($e,zi?Nr:bi),Ls.shadowMap.autoUpdate&&(Ls.shadowMap.autoUpdate=!1),requestAnimationFrame(Qu)}requestAnimationFrame(Qu)});Y_();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

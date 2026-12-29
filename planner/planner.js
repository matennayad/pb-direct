var re=(i,t)=>()=>(i&&(t=i(i=0)),t);function Jf({data:i,width:t,height:e},n){let s=new Float32Array(t),r=Math.round(.06*e),o=Math.round(.94*e);for(let d=0;d<t;d++){let u=0;for(let m=r;m<o;m++){let x=(m*t+d)*4;Math.min(i[x],i[x+1],i[x+2])<205&&u++}s[d]=u/(o-r)}let a=(d,u)=>{let m=0,x=0;for(let p=r;p<o;p+=2)for(let g=d;g<u;g+=2){let M=(p*t+g)*4;m+=Math.min(i[M],i[M+1],i[M+2]),x++}return m/Math.max(1,x)},l=(d,u)=>{let m=0;for(let x=d;x<u;x++)m+=s[x];return m/Math.max(1,u-d)},c=Math.round(.05*t),h=Math.max(3,Math.round(.02*t)),f=null;for(let d of[!0,!1])for(let u=Math.round(.12*t);u<=Math.round(.6*t);u++){let m=d?t-u:u,[x,p]=d?[m+1,m+1+h]:[m-1-h,m-1],[g,M]=d?[m-1-h,m-1]:[m+1,m+1+h];if(l(x,p)<.9||l(g,M)>.3)continue;let y=d?l(m+1,t-c):l(c,m-1),_=d?l(c,m-1):l(m+1,t-c);y<.75||_>.45||(d?a(m+1,t-c):a(c,m-1))>150||(!f||u>f.i)&&(f={i:u,x:d?0:m+1,w:d?m-1:t-m-1})}return f&&{x:Math.round(f.x*n),y:0,w:Math.round(f.w*n),h:Math.round(e*n)}}var Qf=re(()=>{});function w0(i){let t=String(i||"").trim();return t==="0"?"zero":v0.test(t)?"":M0.test(t)?"wall":_0.test(t)?"opening":""}async function tu(i,t,e,n){let s=await t.getOptionalContentConfig(),r=s.getGroups();if(!r)return null;let o={};for(let y in r)o[y]=w0(r[y].name);let a=new Set(Object.keys(o).filter(y=>o[y]==="wall"&&r[y].visible!==!1));if(!a.size)return null;let l=await e.getOperatorList(),c=i.OPS,h=[],f=0;for(let y=0;y<l.fnArray.length;y++){let _=l.fnArray[y],b=l.argsArray[y];_===c.beginMarkedContentProps?h.push(!!(b[1]&&a.has(b[1].id))):_===c.beginMarkedContent?h.push(!1):_===c.endMarkedContent?h.pop():_===c.constructPath&&h.includes(!0)&&(f+=b[0].length)}if(f<40)return null;let d=async y=>{let _=await t.getOptionalContentConfig();for(let S in r)y(o[S])||_.setVisibility(S,!1);let b=document.createElement("canvas");b.width=Math.round(n.width),b.height=Math.round(n.height);let A=b.getContext("2d",{willReadFrequently:!0});return A.fillStyle="#fff",A.fillRect(0,0,b.width,b.height),await e.render({canvasContext:A,viewport:n,optionalContentConfigPromise:Promise.resolve(_)}).promise,{c:b,g:A}},u=await d(y=>y==="wall"),{c:m,g:x}=await d(y=>y),p=m.width,g=m.height,M=b0(u.g.getImageData(0,0,p,g).data,p,g);if(M){let y=x.getImageData(0,0,p,g);for(let _=0;_<M.length;_++)M[_]&&(y.data[_*4]=y.data[_*4+1]=y.data[_*4+2]=0);x.putImageData(y,0,0)}return m}function b0(i,t,e){let n=t*e,s=new Int32Array(n),r=new Int32Array(n),o=[null];for(let x=0;x<n;x++)i[x*4]+i[x*4+1]+i[x*4+2]<600&&(s[x]=-1);for(let x=0;x<n;x++){if(s[x])continue;let p=o.length,g=0,M=0,y=0,_=!1,b=t,A=0,S=e,O=0;for(r[g++]=x,s[x]=p;g;){let v=r[--g],w=v%t,D=(v-w)/t;M++,w<b&&(b=w),w>A&&(A=w),D<S&&(S=D),D>O&&(O=D),(w===0||w===t-1||v<t||v>=n-t)&&(_=!0),w>0&&(s[v-1]?s[v-1]<0&&y++:(s[v-1]=p,r[g++]=v-1)),w<t-1&&(s[v+1]?s[v+1]<0&&y++:(s[v+1]=p,r[g++]=v+1)),v>=t&&(s[v-t]?s[v-t]<0&&y++:(s[v-t]=p,r[g++]=v-t)),v<n-t&&(s[v+t]?s[v+t]<0&&y++:(s[v+t]=p,r[g++]=v+t))}o.push({area:M,width:y?2*M/y:1e9,len:y/2,edge:_,a:Math.min(A-b,O-S),b:Math.max(A-b,O-S)})}let a=o.filter(x=>x&&!x.edge&&x.width>3&&x.len>8*x.width).sort((x,p)=>x.width-p.width),l=a.reduce((x,p)=>x+p.len,0);if(a.length<4||l<.5*t)return null;let c=0,h=0;for(let x of a)if(c+=x.len,c>=l/2){h=x.width;break}let f=x=>!x.edge&&(x.width<=2.2*h||x.a<=8*h&&x.b<=12*h),d=new Uint8Array(n);for(let x=0;x<n;x++)s[x]>0&&f(o[s[x]])&&(d[x]=1);let u=1.6*Math.max(h,...a.filter(x=>x.width<=2.2*h&&x.len>.04*l).map(x=>x.width)),m=3*u;for(let[x,p,g,M]of[[t,e,1,t],[e,t,t,1]]){let y=new Uint8Array(n);for(let _=0;_<x;_++){let b=-1;for(let A=0;A<p;A++)if(s[_*g+A*M]<0){if(b>=0&&A-b>1&&A-b-1<=u)for(let S=b+1;S<A;S++)y[_*g+S*M]=1;b=A}}for(let _=0;_<p;_++){let b=0;for(let A=0;A<=x;A++){if(A<x&&y[A*g+_*M]){b++;continue}if(b>=m)for(let S=A-b;S<A;S++)d[S*g+_*M]=1;b=0}}}return d}var M0,_0,v0,eu=re(()=>{M0=/wall|קיר|קירות|colum|עמודים/i,_0=/door|דלת|window|חלונ|חלון|glaz|זכוכית|ויטרינ/i,v0=/demo|הריס|text|txt|טקסט|dim|מידות|hatch|patt|ריצוף|finish|tile|paper|furn|ריהוט|elec|חשמל|legend|מקרא/i});function nu(i){let t=/(?:^|[^\d/.])(\d{3})\s*[/xX×*]\s*(\d{3})(?![\d/.])/.exec(i||"");if(!t)return null;let e=+t[1],n=+t[2];return e>=100&&n>=100&&e<=990&&n<=990?{w:e,d:n}:null}function ko(i,t,e){let n=[...i,...t],s=[],r=(d,u,m)=>{let x=-1/0,p=1/0;for(let g of n){let M=m?g.y:g.x,y=M+(m?g.h:g.w),_=m?g.x:g.y,b=_+(m?g.w:g.h),A=m?u:d,S=m?d:u;if(!(A<M||A>y))if(b<=S)x=Math.max(x,b);else if(_>=S)p=Math.min(p,_);else return 0}return isFinite(x)&&isFinite(p)?p-x:0},o=Math.max(...i.map(d=>Math.max(d.x+d.w,d.y+d.h)),1),a=o/60;e.forEach((d,u)=>{let m=x=>[...new Set([0,-1,1,-2,2].map(p=>x?r(d.cx,d.cy+p*a,!0):r(d.cx+p*a,d.cy,!1)))].filter(p=>p>8);for(let x of m(!0))for(let p of m(!1))for(let[g,M]of[[d.w,d.d],[d.d,d.w]]){let y=g/x,_=M/p;Math.abs(y/_-1)<.07&&s.push({i:u,cm:(g+M)/(x+p),off:Math.abs(y/_-1)})}});let l=[];for(let d of s){let u=new Map;for(let x of s)Math.abs(x.cm/d.cm-1)<.045&&!(u.has(x.i)&&u.get(x.i).off<=x.off)&&u.set(x.i,x);let m=[...u.values()];(m.length>l.length||m.length===l.length&&m.reduce((x,p)=>x+p.off,0)<l.reduce((x,p)=>x+p.off,0))&&(l=m)}let c=l.map(d=>d.cm).sort((d,u)=>d-u),h={ok:l.length>=2&&l.length>=.5*e.length,cmPerPx:c.length?c[c.length>>1]:0,used:l.length,rooms:e.length},f=l.filter(d=>d.off<.035);if(!h.ok&&e.length<=6&&f.length>=2&&Math.max(...c)/Math.min(...c)<1.025&&(h.ok=!0),!h.ok&&e.length<=2){let d=e.map((u,m)=>{let x=r(u.cx,u.cy,!0),p=r(u.cx,u.cy,!1);return x>8&&p>8?{a:u.w/x,b:u.d/p,cm:(u.w+u.d)/(x+p)}:null}).filter(u=>u&&Math.abs(u.a/u.b-1)<.06);if(d.length&&(d.length===1||Math.abs(d[0].cm/d[1].cm-1)<.06))return{ok:!0,cmPerPx:d[0].cm,used:d.length,rooms:e.length,alone:!0}}return h.ok?h:S0(e,r,a)||E0(e,r,a)||h}function S0(i,t,e){let n=null;for(let s of[!1,!0]){let r=[];i.forEach((o,a)=>{for(let l of[!0,!1])for(let c of[0,-1,1,-2,2]){let h=l?t(o.cx,o.cy+c*e,!0):t(o.cx+c*e,o.cy,!1);h>8&&r.push({i:a,side:a*2+(l?0:1),cm:(l!==s?o.w:o.d)/h})}});for(let o of r){let a=r.filter(f=>Math.abs(f.cm/o.cm-1)<.05),l=new Set(a.map(f=>f.side)).size,c=new Set(a.map(f=>f.i)).size,h=a.reduce((f,d)=>f+Math.abs(d.cm/o.cm-1),0)/a.length;(!n||l>n.sides||l===n.sides&&h<n.away)&&(n={sides:l,rooms:c,away:h,cms:a.map(f=>f.cm).sort((f,d)=>f-d)})}}return!n||n.sides<6||n.rooms<3||n.sides<1.1*i.length?null:{ok:!0,cmPerPx:n.cms[n.cms.length>>1],used:n.rooms,rooms:i.length,sides:n.sides}}function E0(i,t,e){let n=null;for(let s of[!1,!0]){let r=l=>{let c=[],h=null;i.forEach((f,d)=>{for(let u of[0,-1,1,-2,2]){let m=l?t(f.cx,f.cy+u*e,!0):t(f.cx+u*e,f.cy,!1);m>8&&c.push({i:d,cm:(l!==s?f.w:f.d)/m})}});for(let f of c){let d=c.filter(m=>Math.abs(m.cm/f.cm-1)<.045),u=new Set(d.map(m=>m.i)).size;(!h||u>h.rooms||u===h.rooms&&d.length>h.n)&&(h={rooms:u,n:d.length,cms:d.map(m=>m.cm).sort((m,x)=>m-x)})}return h&&h.rooms>=3&&h.rooms>=.5*new Set(c.map(f=>f.i)).size?{cm:h.cms[h.cms.length>>1],rooms:h.rooms}:null},o=r(!0),a=r(!1);o&&a&&o.cm/a.cm<1.18&&a.cm/o.cm<1.18&&!(n&&n.sides>=o.rooms+a.rooms)&&(n={ok:!0,cmPerPx:Math.sqrt(o.cm*a.cm),used:Math.min(o.rooms,a.rooms),rooms:i.length,sides:o.rooms+a.rooms,stretch:o.cm/a.cm})}return n}function iu(i,t,e,n,s){return su(i,t,e,n,s).map(r=>r.length)}function su(i,t,e,n,s){let r=new Uint8Array(t*e);for(let h=0;h<r.length;h++)r[h]=i[h]<215?1:0;let o=new Uint32Array((t+1)*e),a=new Uint32Array(t*(e+1));for(let h=1;h<e-1;h++)for(let f=0;f<t;f++)o[h*(t+1)+f+1]=o[h*(t+1)+f]+(r[(h-1)*t+f]|r[h*t+f]|r[(h+1)*t+f]);for(let h=1;h<t-1;h++)for(let f=0;f<e;f++)a[(f+1)*t+h]=a[f*t+h]+(r[f*t+h-1]|r[f*t+h]|r[f*t+h+1]);let l=(h,f,d)=>(o[h*(t+1)+d]-o[h*(t+1)+f])/(d-f),c=(h,f,d)=>(a[d*t+h]-a[f*t+h])/(d-f);return s.map(h=>{let f=[];for(let d of n){let u=0,m=null;for(let[x,p]of d.w===d.d?[[d.w,d.d]]:[[d.w,d.d],[d.d,d.w]]){let g=Math.round(x/h),M=Math.round(p/h),y=110/h;if(g<12||M<12)continue;let _=Math.round(g*.12),b=Math.round(M*.12),A=Math.max(1,Math.round(d.cy-M-y)),S=Math.min(e-M-2,Math.round(d.cy+y)),O=Math.max(1,Math.round(d.cx-g-y)),v=Math.min(t-g-2,Math.round(d.cx+y));for(let w=A;w<=S;w++)for(let D=O;D<=v;D++){let X=l(w,D+_,D+g-_);if(X<.85)continue;let nt=Math.min(X,l(w+M,D+_,D+g-_),c(D,w+b,w+M-b),c(D+g,w+b,w+M-b));nt>u&&(u=nt,m={x:D,y:w,w:g,h:M})}}u>.85&&f.push(m)}return f})}var Hl=re(()=>{});function _n(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function yh(i,t){return(i%t+t)%t}function Sg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Eg(i,t,e){return i!==t?(e-i)/(t-i):0}function zr(i,t,e){return(1-e)*i+e*t}function Ag(i,t,e,n){return zr(i,t,1-Math.exp(-e*n))}function Tg(i,t=1){return t-Math.abs(yh(i,t*2)-t)}function Rg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Cg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Pg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Lg(i,t){return i+Math.random()*(t-i)}function Ig(i){return i*(.5-Math.random())}function Ug(i){i!==void 0&&(Vu=i);let t=Vu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dg(i){return i*kr}function Ng(i){return i*rr}function Pc(i){return(i&i-1)===0&&i!==0}function Og(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ba(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function fp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bg(){let i=qr("canvas");return i.style.display="block",i}function Hr(i){i in Gu||(Gu[i]=!0,console.warn(i))}function Qs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Kl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Jl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Jg(i,t,e,n,s,r,o,a){let l;if(t.side===He?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Hn,a),l===null)return null;ia.copy(a),ia.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ia);return c<e.near||c>e.far?null:{distance:c,point:ia.clone(),object:i}}function sa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Hs),i.getVertexPosition(l,Vs),i.getVertexPosition(c,Gs);let h=Jg(i,t,e,n,Hs,Vs,Gs,na);if(h){s&&(Qo.fromBufferAttribute(s,a),ta.fromBufferAttribute(s,l),ea.fromBufferAttribute(s,c),h.uv=qs.getInterpolation(na,Hs,Vs,Gs,Qo,ta,ea,new mt)),r&&(Qo.fromBufferAttribute(r,a),ta.fromBufferAttribute(r,l),ea.fromBufferAttribute(r,c),h.uv1=qs.getInterpolation(na,Hs,Vs,Gs,Qo,ta,ea,new mt),h.uv2=h.uv1),o&&(nd.fromBufferAttribute(o,a),id.fromBufferAttribute(o,l),sd.fromBufferAttribute(o,c),h.normal=qs.getInterpolation(na,Hs,Vs,Gs,nd,id,sd,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new I,materialIndex:0};qs.getNormal(Hs,Vs,Gs,f.normal),h.face=f}return h}function or(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=or(i[e]);for(let s in n)t[s]=n[s]}return t}function Qg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dp(i){return i.getRenderTarget()===null?i.outputColorSpace:se.workingColorSpace}function pp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rx(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let f=c.array,d=c.usage,u=f.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,f,d),c.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:u}}function r(c,h,f){let d=h.array,u=h._updateRange,m=h.updateRanges;if(i.bindBuffer(f,c),u.count===-1&&m.length===0&&i.bufferSubData(f,0,d),m.length!==0){for(let x=0,p=m.length;x<p;x++){let g=m[x];e?i.bufferSubData(f,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count):i.bufferSubData(f,g.start*d.BYTES_PER_ELEMENT,d.subarray(g.start,g.start+g.count))}h.clearUpdateRanges()}u.count!==-1&&(e?i.bufferSubData(f,u.offset*d.BYTES_PER_ELEMENT,d,u.offset,u.count):i.bufferSubData(f,u.offset*d.BYTES_PER_ELEMENT,d.subarray(u.offset,u.offset+u.count)),u.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=n.get(c);if(f===void 0)n.set(c,s(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,c,h),f.version=c.version}}return{get:o,remove:a,update:l}}function k1(i,t,e,n,s,r,o){let a=new Tt(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function m(p,g){let M=!1,y=g.isScene===!0?g.background:null;y&&y.isTexture&&(y=(g.backgroundBlurriness>0?e:t).get(y)),y===null?x(a,l):y&&y.isColor&&(x(y,1),M=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Ka)?(h===void 0&&(h=new Dt(new Ze(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:or(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.toneMapped=se.getTransfer(y.colorSpace)!==ue,(f!==y||d!==y.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,u=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Dt(new pi(2,2),new di({name:"BackgroundMaterial",uniforms:or(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=se.getTransfer(y.colorSpace)!==ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,g){p.getRGB(oa,dp(i)),n.buffers.color.setClear(oa.r,oa.g,oa.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(p,g=1){a.set(p),l=g,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(a,l)},render:m}}function z1(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null),c=l,h=!1;function f(L,T,P,z,F){let B=!1;if(o){let G=x(z,P,T);c!==G&&(c=G,u(c.object)),B=g(L,z,P,F),B&&M(L,z,P,F)}else{let G=T.wireframe===!0;(c.geometry!==z.id||c.program!==P.id||c.wireframe!==G)&&(c.geometry=z.id,c.program=P.id,c.wireframe=G,B=!0)}F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(B||h)&&(h=!1,O(L,T,P,z),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function u(L){return n.isWebGL2?i.bindVertexArray(L):r.bindVertexArrayOES(L)}function m(L){return n.isWebGL2?i.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function x(L,T,P){let z=P.wireframe===!0,F=a[L.id];F===void 0&&(F={},a[L.id]=F);let B=F[T.id];B===void 0&&(B={},F[T.id]=B);let G=B[z];return G===void 0&&(G=p(d()),B[z]=G),G}function p(L){let T=[],P=[],z=[];for(let F=0;F<s;F++)T[F]=0,P[F]=0,z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:z,object:L,attributes:{},index:null}}function g(L,T,P,z){let F=c.attributes,B=T.attributes,G=0,V=P.getAttributes();for(let j in V)if(V[j].location>=0){let U=F[j],$=B[j];if($===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),U===void 0||U.attribute!==$||$&&U.data!==$.data)return!0;G++}return c.attributesNum!==G||c.index!==z}function M(L,T,P,z){let F={},B=T.attributes,G=0,V=P.getAttributes();for(let j in V)if(V[j].location>=0){let U=B[j];U===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(U=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(U=L.instanceColor));let $={};$.attribute=U,U&&U.data&&($.data=U.data),F[j]=$,G++}c.attributes=F,c.attributesNum=G,c.index=z}function y(){let L=c.newAttributes;for(let T=0,P=L.length;T<P;T++)L[T]=0}function _(L){b(L,0)}function b(L,T){let P=c.newAttributes,z=c.enabledAttributes,F=c.attributeDivisors;P[L]=1,z[L]===0&&(i.enableVertexAttribArray(L),z[L]=1),F[L]!==T&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,T),F[L]=T)}function A(){let L=c.newAttributes,T=c.enabledAttributes;for(let P=0,z=T.length;P<z;P++)T[P]!==L[P]&&(i.disableVertexAttribArray(P),T[P]=0)}function S(L,T,P,z,F,B,G){G===!0?i.vertexAttribIPointer(L,T,P,F,B):i.vertexAttribPointer(L,T,P,z,F,B)}function O(L,T,P,z){if(n.isWebGL2===!1&&(L.isInstancedMesh||z.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let F=z.attributes,B=P.getAttributes(),G=T.defaultAttributeValues;for(let V in B){let j=B[V];if(j.location>=0){let k=F[V];if(k===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(k=L.instanceColor)),k!==void 0){let U=k.normalized,$=k.itemSize,Z=e.get(k);if(Z===void 0)continue;let K=Z.buffer,st=Z.type,ut=Z.bytesPerElement,ft=n.isWebGL2===!0&&(st===i.INT||st===i.UNSIGNED_INT||k.gpuType===tp);if(k.isInterleavedBufferAttribute){let wt=k.data,Y=wt.stride,te=k.offset;if(wt.isInstancedInterleavedBuffer){for(let bt=0;bt<j.locationSize;bt++)b(j.location+bt,wt.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let bt=0;bt<j.locationSize;bt++)_(j.location+bt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let bt=0;bt<j.locationSize;bt++)S(j.location+bt,$/j.locationSize,st,U,Y*ut,(te+$/j.locationSize*bt)*ut,ft)}else{if(k.isInstancedBufferAttribute){for(let wt=0;wt<j.locationSize;wt++)b(j.location+wt,k.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let wt=0;wt<j.locationSize;wt++)_(j.location+wt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let wt=0;wt<j.locationSize;wt++)S(j.location+wt,$/j.locationSize,st,U,$*ut,$/j.locationSize*wt*ut,ft)}}else if(G!==void 0){let U=G[V];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(j.location,U);break;case 3:i.vertexAttrib3fv(j.location,U);break;case 4:i.vertexAttrib4fv(j.location,U);break;default:i.vertexAttrib1fv(j.location,U)}}}}A()}function v(){X();for(let L in a){let T=a[L];for(let P in T){let z=T[P];for(let F in z)m(z[F].object),delete z[F];delete T[P]}delete a[L]}}function w(L){if(a[L.id]===void 0)return;let T=a[L.id];for(let P in T){let z=T[P];for(let F in z)m(z[F].object),delete z[F];delete T[P]}delete a[L.id]}function D(L){for(let T in a){let P=a[T];if(P[L.id]===void 0)continue;let z=P[L.id];for(let F in z)m(z[F].object),delete z[F];delete P[L.id]}}function X(){nt(),h=!0,c!==l&&(c=l,u(c.object))}function nt(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:X,resetDefaultState:nt,dispose:v,releaseStatesOfGeometry:w,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:_,disableUnusedAttributes:A}}function H1(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,f){i.drawArrays(r,h,f),e.update(f,r,1)}function l(h,f,d){if(d===0)return;let u,m;if(s)u=i,m="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[m](r,h,f,d),e.update(f,r,d)}function c(h,f,d){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<d;m++)this.render(h[m],f[m]);else{u.multiDrawArraysWEBGL(r,h,0,f,0,d);let m=0;for(let x=0;x<d;x++)m+=f[x];e.update(m,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function V1(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,_=o||t.has("OES_texture_float"),b=y&&_,A=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:p,maxVaryings:g,maxFragmentUniforms:M,vertexTextures:y,floatFragmentTextures:_,floatVertexTextures:b,maxSamples:A}}function G1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new je,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,y=M*4,_=g.clippingState||null;l.value=_,_=h(m,d,y,u);for(let b=0;b!==y;++b)_[b]=e[b];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=u+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,_=u;y!==x;++y,_+=4)o.copy(f[y]).applyMatrix4(M,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function W1(i){let t=new WeakMap;function e(o,a){return a===Ac?o.mapping=er:a===Tc&&(o.mapping=nr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ac||a===Tc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Dc(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function X1(i){let t=[],e=[],n=[],s=i,r=i-Ks+1+rd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ks?l=rd[o-i+Ks-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,x=3,p=2,g=1,M=new Float32Array(x*m*u),y=new Float32Array(p*m*u),_=new Float32Array(g*m*u);for(let A=0;A<u;A++){let S=A%3*2/3-1,O=A>2?0:-1,v=[S,O,0,S+2/3,O,0,S+2/3,O+1,0,S,O,0,S+2/3,O+1,0,S,O+1,0];M.set(v,x*m*A),y.set(d,p*m*A);let w=[A,A,A,A,A,A];_.set(w,g*m*A)}let b=new Fe;b.setAttribute("position",new Se(M,x)),b.setAttribute("uv",new Se(y,p)),b.setAttribute("faceIndex",new Se(_,g)),t.push(b),s>Ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ld(i,t,e){let n=new fi(i,t,e);return n.texture.mapping=Ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Y1(i,t,e){let n=new Float32Array(as),s=new I(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function cd(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function hd(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Mh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function $1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ac||l===Tc,h=l===er||l===nr;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new ki(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(c&&f&&f.height>0||h&&f&&s(f)){e===null&&(e=new ki(i));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function q1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function K1(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let p=0,g=x.length;p<g;p++)t.remove(x[p])}d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let m in d)t.update(d[m],i.ARRAY_BUFFER);let u=f.morphAttributes;for(let m in u){let x=u[m];for(let p=0,g=x.length;p<g;p++)t.update(x[p],i.ARRAY_BUFFER)}}function c(f){let d=[],u=f.index,m=f.attributes.position,x=0;if(u!==null){let M=u.array;x=u.version;for(let y=0,_=M.length;y<_;y+=3){let b=M[y+0],A=M[y+1],S=M[y+2];d.push(b,A,A,S,S,b)}}else if(m!==void 0){let M=m.array;x=m.version;for(let y=0,_=M.length/3-1;y<_;y+=3){let b=y+0,A=y+1,S=y+2;d.push(b,A,A,S,S,b)}}else return;let p=new(fp(d)?Ca:Ra)(d,1);p.version=x;let g=r.get(f);g&&t.remove(g),r.set(f,p)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function j1(i,t,e,n){let s=n.isWebGL2,r;function o(u){r=u}let a,l;function c(u){a=u.type,l=u.bytesPerElement}function h(u,m){i.drawElements(r,m,a,u*l),e.update(m,r,1)}function f(u,m,x){if(x===0)return;let p,g;if(s)p=i,g="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,m,a,u*l,x),e.update(m,r,x)}function d(u,m,x){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<x;g++)this.render(u[g]/l,m[g]);else{p.multiDrawElementsWEBGL(r,m,0,a,u,0,x);let g=0;for(let M=0;M<x;M++)g+=m[M];e.update(g,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function Z1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function J1(i,t){return i[0]-t[0]}function Q1(i,t){return Math.abs(t[1])-Math.abs(i[1])}function tM(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new ce,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,f){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=u!==void 0?u.length:0,x=r.get(h);if(x===void 0||x.count!==m){let L=function(){X.dispose(),r.delete(h),h.removeEventListener("dispose",L)};x!==void 0&&x.texture.dispose();let M=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],S=h.morphAttributes.color||[],O=0;M===!0&&(O=1),y===!0&&(O=2),_===!0&&(O=3);let v=h.attributes.position.count*O,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let D=new Float32Array(v*w*4*m),X=new Aa(D,v,w,m);X.type=ci,X.needsUpdate=!0;let nt=O*4;for(let T=0;T<m;T++){let P=b[T],z=A[T],F=S[T],B=v*w*4*T;for(let G=0;G<P.count;G++){let V=G*nt;M===!0&&(o.fromBufferAttribute(P,G),D[B+V+0]=o.x,D[B+V+1]=o.y,D[B+V+2]=o.z,D[B+V+3]=0),y===!0&&(o.fromBufferAttribute(z,G),D[B+V+4]=o.x,D[B+V+5]=o.y,D[B+V+6]=o.z,D[B+V+7]=0),_===!0&&(o.fromBufferAttribute(F,G),D[B+V+8]=o.x,D[B+V+9]=o.y,D[B+V+10]=o.z,D[B+V+11]=F.itemSize===4?o.w:1)}}x={count:m,texture:X,size:new mt(v,w)},r.set(h,x),h.addEventListener("dispose",L)}let p=0;for(let M=0;M<d.length;M++)p+=d[M];let g=h.morphTargetsRelative?1:1-p;f.getUniforms().setValue(i,"morphTargetBaseInfluence",g),f.getUniforms().setValue(i,"morphTargetInfluences",d),f.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let u=d===void 0?0:d.length,m=n[h.id];if(m===void 0||m.length!==u){m=[];for(let y=0;y<u;y++)m[y]=[y,0];n[h.id]=m}for(let y=0;y<u;y++){let _=m[y];_[0]=y,_[1]=d[y]}m.sort(Q1);for(let y=0;y<8;y++)y<u&&m[y][1]?(a[y][0]=m[y][0],a[y][1]=m[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(J1);let x=h.morphAttributes.position,p=h.morphAttributes.normal,g=0;for(let y=0;y<8;y++){let _=a[y],b=_[0],A=_[1];b!==Number.MAX_SAFE_INTEGER&&A?(x&&h.getAttribute("morphTarget"+y)!==x[b]&&h.setAttribute("morphTarget"+y,x[b]),p&&h.getAttribute("morphNormal"+y)!==p[b]&&h.setAttribute("morphNormal"+y,p[b]),s[y]=A,g+=A):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let M=h.morphTargetsRelative?1:1-g;f.getUniforms().setValue(i,"morphTargetBaseInfluence",M),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function eM(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=fd[s];if(r===void 0&&(r=new Float32Array(s),fd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ja(i,t){let e=ud[t];e===void 0&&(e=new Int32Array(t),ud[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function nM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function iM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function sM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function rM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function oM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ae(e,n))return;md.set(n),i.uniformMatrix2fv(this.addr,!1,md),Te(e,n)}}function aM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ae(e,n))return;pd.set(n),i.uniformMatrix3fv(this.addr,!1,pd),Te(e,n)}}function lM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ae(e,n))return;dd.set(n),i.uniformMatrix4fv(this.addr,!1,dd),Te(e,n)}}function cM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function fM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function uM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function dM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function mM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function gM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function xM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?gp:mp;e.setTexture2D(t||r,s)}function yM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yp,s)}function MM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Mp,s)}function _M(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xp,s)}function vM(i){switch(i){case 5126:return nM;case 35664:return iM;case 35665:return sM;case 35666:return rM;case 35674:return oM;case 35675:return aM;case 35676:return lM;case 5124:case 35670:return cM;case 35667:case 35671:return hM;case 35668:case 35672:return fM;case 35669:case 35673:return uM;case 5125:return dM;case 36294:return pM;case 36295:return mM;case 36296:return gM;case 35678:case 36198:case 36298:case 36306:case 35682:return xM;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return _M}}function wM(i,t){i.uniform1fv(this.addr,t)}function bM(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function SM(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function EM(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function AM(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function TM(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function RM(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function CM(i,t){i.uniform1iv(this.addr,t)}function PM(i,t){i.uniform2iv(this.addr,t)}function LM(i,t){i.uniform3iv(this.addr,t)}function IM(i,t){i.uniform4iv(this.addr,t)}function UM(i,t){i.uniform1uiv(this.addr,t)}function DM(i,t){i.uniform2uiv(this.addr,t)}function NM(i,t){i.uniform3uiv(this.addr,t)}function OM(i,t){i.uniform4uiv(this.addr,t)}function FM(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||mp,r[o])}function BM(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yp,r[o])}function kM(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Mp,r[o])}function zM(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xp,r[o])}function HM(i){switch(i){case 5126:return wM;case 35664:return bM;case 35665:return SM;case 35666:return EM;case 35674:return AM;case 35675:return TM;case 35676:return RM;case 5124:case 35670:return CM;case 35667:case 35671:return PM;case 35668:case 35672:return LM;case 35669:case 35673:return IM;case 5125:return UM;case 36294:return DM;case 36295:return NM;case 36296:return OM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return BM;case 35680:case 36300:case 36308:case 36293:return kM;case 36289:case 36303:case 36311:case 36292:return zM}}function gd(i,t){i.seq.push(t),i.map[t.id]=t}function VM(i,t,e){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),o=mc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){gd(e,c===void 0?new Nc(a,i,t):new Oc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Fc(a),gd(e,f)),e=f}}}function xd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function XM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function YM(i){let t=se.getPrimaries(se.workingColorSpace),e=se.getPrimaries(i),n;switch(t===e?n="":t===va&&e===_a?n="LinearDisplayP3ToLinearSRGB":t===_a&&e===va&&(n="LinearSRGBToLinearDisplayP3"),i){case Ee:case Za:return[n,"LinearTransferOETF"];case oe:case xh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function yd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+XM(i.getShaderSource(t),o)}else return s}function $M(i,t){let e=YM(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function qM(i,t){let e;switch(t){case Q0:e="Linear";break;case tg:e="Reinhard";break;case eg:e="OptimizedCineon";break;case ho:e="ACESFilmic";break;case ig:e="AgX";break;case ng:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function KM(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(js).join(`
`)}function jM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(js).join(`
`)}function ZM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function JM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function js(i){return i!==""}function Md(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _d(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Bc(i){return i.replace(QM,e_)}function e_(i,t){let e=Ht[t];if(e===void 0){let n=t_.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bc(e)}function vd(i){return i.replace(n_,i_)}function i_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wd(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function s_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===co?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function r_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case Ka:t="ENVMAP_TYPE_CUBE_UV";break}return t}function o_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case nr:t="ENVMAP_MODE_REFRACTION";break}return t}function a_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jd:t="ENVMAP_BLENDING_MULTIPLY";break;case Z0:t="ENVMAP_BLENDING_MIX";break;case J0:t="ENVMAP_BLENDING_ADD";break}return t}function l_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function c_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=s_(e),c=r_(e),h=o_(e),f=a_(e),d=l_(e),u=e.isWebGL2?"":KM(e),m=jM(e),x=ZM(r),p=s.createProgram(),g,M,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(js).join(`
`),g.length>0&&(g+=`
`),M=[u,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(js).join(`
`),M.length>0&&(M+=`
`)):(g=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),M=[u,wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Oi?qM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,$M("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),o=Bc(o),o=Md(o,e),o=_d(o,e),a=Bc(a),a=Md(a,e),a=_d(a,e),o=vd(o),a=vd(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,M=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let _=y+g+o,b=y+M+a,A=xd(s,s.VERTEX_SHADER,_),S=xd(s,s.FRAGMENT_SHADER,b);s.attachShader(p,A),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function O(X){if(i.debug.checkShaderErrors){let nt=s.getProgramInfoLog(p).trim(),L=s.getShaderInfoLog(A).trim(),T=s.getShaderInfoLog(S).trim(),P=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,A,S);else{let F=yd(s,A,"vertex"),B=yd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+nt+`
`+F+`
`+B)}else nt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",nt):(L===""||T==="")&&(z=!1);z&&(X.diagnostics={runnable:P,programLog:nt,vertexShader:{log:L,prefix:g},fragmentShader:{log:T,prefix:M}})}s.deleteShader(A),s.deleteShader(S),v=new tr(s,p),w=JM(s,p)}let v;this.getUniforms=function(){return v===void 0&&O(this),v};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,GM)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=WM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=S,this}function f_(i,t,e,n,s,r,o){let a=new Kr,l=new kc,c=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function p(v,w,D,X,nt){let L=X.fog,T=nt.geometry,P=v.isMeshStandardMaterial?X.environment:null,z=(v.isMeshStandardMaterial?e:t).get(v.envMap||P),F=z&&z.mapping===Ka?z.image.height:null,B=m[v.type];v.precision!==null&&(u=s.getMaxPrecision(v.precision),u!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let G=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,V=G!==void 0?G.length:0,j=0;T.morphAttributes.position!==void 0&&(j=1),T.morphAttributes.normal!==void 0&&(j=2),T.morphAttributes.color!==void 0&&(j=3);let k,U,$,Z;if(B){let Xe=kn[B];k=Xe.vertexShader,U=Xe.fragmentShader}else k=v.vertexShader,U=v.fragmentShader,l.update(v),$=l.getVertexShaderID(v),Z=l.getFragmentShaderID(v);let K=i.getRenderTarget(),st=nt.isInstancedMesh===!0,ut=nt.isBatchedMesh===!0,ft=!!v.map,wt=!!v.matcap,Y=!!z,te=!!v.aoMap,bt=!!v.lightMap,_t=!!v.bumpMap,Mt=!!v.normalMap,le=!!v.displacementMap,Lt=!!v.emissiveMap,C=!!v.metalnessMap,E=!!v.roughnessMap,J=v.anisotropy>0,ct=v.clearcoat>0,at=v.iridescence>0,lt=v.sheen>0,At=v.transmission>0,vt=J&&!!v.anisotropyMap,Et=ct&&!!v.clearcoatMap,Ut=ct&&!!v.clearcoatNormalMap,kt=ct&&!!v.clearcoatRoughnessMap,ot=at&&!!v.iridescenceMap,Kt=at&&!!v.iridescenceThicknessMap,N=lt&&!!v.sheenColorMap,rt=lt&&!!v.sheenRoughnessMap,xt=!!v.specularMap,ht=!!v.specularColorMap,Rt=!!v.specularIntensityMap,Xt=At&&!!v.transmissionMap,jt=At&&!!v.thicknessMap,Vt=!!v.gradientMap,gt=!!v.alphaMap,H=v.alphaTest>0,dt=!!v.alphaHash,pt=!!v.extensions,It=!!T.attributes.uv1,Ct=!!T.attributes.uv2,ee=!!T.attributes.uv3,ie=Oi;return v.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ie=i.toneMapping),{isWebGL2:h,shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:k,fragmentShader:U,defines:v.defines,customVertexShaderID:$,customFragmentShaderID:Z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:ut,instancing:st,instancingColor:st&&nt.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ee,map:ft,matcap:wt,envMap:Y,envMapMode:Y&&z.mapping,envMapCubeUVHeight:F,aoMap:te,lightMap:bt,bumpMap:_t,normalMap:Mt,displacementMap:d&&le,emissiveMap:Lt,normalMapObjectSpace:Mt&&v.normalMapType===gg,normalMapTangentSpace:Mt&&v.normalMapType===cp,metalnessMap:C,roughnessMap:E,anisotropy:J,anisotropyMap:vt,clearcoat:ct,clearcoatMap:Et,clearcoatNormalMap:Ut,clearcoatRoughnessMap:kt,iridescence:at,iridescenceMap:ot,iridescenceThicknessMap:Kt,sheen:lt,sheenColorMap:N,sheenRoughnessMap:rt,specularMap:xt,specularColorMap:ht,specularIntensityMap:Rt,transmission:At,transmissionMap:Xt,thicknessMap:jt,gradientMap:Vt,opaque:v.transparent===!1&&v.blending===Js,alphaMap:gt,alphaTest:H,alphaHash:dt,combine:v.combine,mapUv:ft&&x(v.map.channel),aoMapUv:te&&x(v.aoMap.channel),lightMapUv:bt&&x(v.lightMap.channel),bumpMapUv:_t&&x(v.bumpMap.channel),normalMapUv:Mt&&x(v.normalMap.channel),displacementMapUv:le&&x(v.displacementMap.channel),emissiveMapUv:Lt&&x(v.emissiveMap.channel),metalnessMapUv:C&&x(v.metalnessMap.channel),roughnessMapUv:E&&x(v.roughnessMap.channel),anisotropyMapUv:vt&&x(v.anisotropyMap.channel),clearcoatMapUv:Et&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Kt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:N&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:rt&&x(v.sheenRoughnessMap.channel),specularMapUv:xt&&x(v.specularMap.channel),specularColorMapUv:ht&&x(v.specularColorMap.channel),specularIntensityMapUv:Rt&&x(v.specularIntensityMap.channel),transmissionMapUv:Xt&&x(v.transmissionMap.channel),thicknessMapUv:jt&&x(v.thicknessMap.channel),alphaMapUv:gt&&x(v.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Mt||J),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,vertexUv1s:It,vertexUv2s:Ct,vertexUv3s:ee,pointsUvs:nt.isPoints===!0&&!!T.attributes.uv&&(ft||gt),fog:!!L,useFog:v.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:nt.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:j,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,useLegacyLights:i._useLegacyLights,decodeVideoTexture:ft&&v.map.isVideoTexture===!0&&se.getTransfer(v.map.colorSpace)===ue,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Un,flipSided:v.side===He,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:pt&&v.extensions.derivatives===!0,extensionFragDepth:pt&&v.extensions.fragDepth===!0,extensionDrawBuffers:pt&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:pt&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pt&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function g(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)w.push(D),w.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(M(w,v),y(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function M(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function y(v,w){a.disableAll(),w.isWebGL2&&a.enable(0),w.supportsVertexTextures&&a.enable(1),w.instancing&&a.enable(2),w.instancingColor&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.skinning&&a.enable(4),w.morphTargets&&a.enable(5),w.morphNormals&&a.enable(6),w.morphColors&&a.enable(7),w.premultipliedAlpha&&a.enable(8),w.shadowMapEnabled&&a.enable(9),w.useLegacyLights&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function _(v){let w=m[v.type],D;if(w){let X=kn[w];D=tx.clone(X.uniforms)}else D=v.uniforms;return D}function b(v,w){let D;for(let X=0,nt=c.length;X<nt;X++){let L=c[X];if(L.cacheKey===w){D=L,++D.usedTimes;break}}return D===void 0&&(D=new c_(i,w,v,r),c.push(D)),D}function A(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),v.destroy()}}function S(v){l.remove(v)}function O(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:_,acquireProgram:b,releaseProgram:A,releaseShaderCache:S,programs:c,dispose:O}}function u_(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function d_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,u,m,x,p){let g=i[t];return g===void 0?(g={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:x,group:p},i[t]=g):(g.id=f.id,g.object=f,g.geometry=d,g.material=u,g.groupOrder=m,g.renderOrder=f.renderOrder,g.z=x,g.group=p),t++,g}function a(f,d,u,m,x,p){let g=o(f,d,u,m,x,p);u.transmission>0?n.push(g):u.transparent===!0?s.push(g):e.push(g)}function l(f,d,u,m,x,p){let g=o(f,d,u,m,x,p);u.transmission>0?n.unshift(g):u.transparent===!0?s.unshift(g):e.unshift(g)}function c(f,d){e.length>1&&e.sort(f||d_),n.length>1&&n.sort(d||bd),s.length>1&&s.sort(d||bd)}function h(){for(let f=t,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function p_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Sd,i.set(n,[o])):s>=r.length?(o=new Sd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function m_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Tt};break;case"SpotLight":e={position:new I,direction:new I,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function g_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function y_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function M_(i,t){let e=new m_,n=g_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,o=new Bt,a=new Bt;function l(h,f){let d=0,u=0,m=0;for(let X=0;X<9;X++)s.probe[X].set(0,0,0);let x=0,p=0,g=0,M=0,y=0,_=0,b=0,A=0,S=0,O=0,v=0;h.sort(y_);let w=f===!0?Math.PI:1;for(let X=0,nt=h.length;X<nt;X++){let L=h[X],T=L.color,P=L.intensity,z=L.distance,F=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=T.r*P*w,u+=T.g*P*w,m+=T.b*P*w;else if(L.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(L.sh.coefficients[B],P);v++}else if(L.isDirectionalLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity*w),L.castShadow){let G=L.shadow,V=n.get(L);V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,s.directionalShadow[x]=V,s.directionalShadowMap[x]=F,s.directionalShadowMatrix[x]=L.shadow.matrix,_++}s.directional[x]=B,x++}else if(L.isSpotLight){let B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(T).multiplyScalar(P*w),B.distance=z,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,s.spot[g]=B;let G=L.shadow;if(L.map&&(s.spotLightMap[S]=L.map,S++,G.updateMatrices(L),L.castShadow&&O++),s.spotLightMatrix[g]=G.matrix,L.castShadow){let V=n.get(L);V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,s.spotShadow[g]=V,s.spotShadowMap[g]=F,A++}g++}else if(L.isRectAreaLight){let B=e.get(L);B.color.copy(T).multiplyScalar(P),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),s.rectArea[M]=B,M++}else if(L.isPointLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity*w),B.distance=L.distance,B.decay=L.decay,L.castShadow){let G=L.shadow,V=n.get(L);V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,s.pointShadow[p]=V,s.pointShadowMap[p]=F,s.pointShadowMatrix[p]=L.shadow.matrix,b++}s.point[p]=B,p++}else if(L.isHemisphereLight){let B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(P*w),B.groundColor.copy(L.groundColor).multiplyScalar(P*w),s.hemi[y]=B,y++}}M>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=yt.LTC_FLOAT_1,s.rectAreaLTC2=yt.LTC_FLOAT_2):(s.rectAreaLTC1=yt.LTC_HALF_1,s.rectAreaLTC2=yt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=yt.LTC_FLOAT_1,s.rectAreaLTC2=yt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=yt.LTC_HALF_1,s.rectAreaLTC2=yt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=u,s.ambient[2]=m;let D=s.hash;(D.directionalLength!==x||D.pointLength!==p||D.spotLength!==g||D.rectAreaLength!==M||D.hemiLength!==y||D.numDirectionalShadows!==_||D.numPointShadows!==b||D.numSpotShadows!==A||D.numSpotMaps!==S||D.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=g,s.rectArea.length=M,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=A+S-O,s.spotLightMap.length=S,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=v,D.directionalLength=x,D.pointLength=p,D.spotLength=g,D.rectAreaLength=M,D.hemiLength=y,D.numDirectionalShadows=_,D.numPointShadows=b,D.numSpotShadows=A,D.numSpotMaps=S,D.numLightProbes=v,s.version=x_++)}function c(h,f){let d=0,u=0,m=0,x=0,p=0,g=f.matrixWorldInverse;for(let M=0,y=h.length;M<y;M++){let _=h[M];if(_.isDirectionalLight){let b=s.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),d++}else if(_.isSpotLight){let b=s.spot[m];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let b=s.rectArea[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),a.identity(),o.copy(_.matrixWorld),o.premultiply(g),a.extractRotation(o),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let b=s.point[u];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let b=s.hemi[p];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:l,setupView:c,state:s}}function Ed(i,t){let e=new M_(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(f){n.push(f)}function a(f){s.push(f)}function l(f){e.setup(n,f)}function c(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function __(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Ed(i,t),e.set(r,[l])):o>=a.length?(l=new Ed(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}function b_(i,t,e){let n=new jr,s=new mt,r=new mt,o=new ce,a=new Hc({depthPacking:mg}),l=new Vc,c={},h=e.maxTextureSize,f={[Hn]:He,[He]:Hn,[Un]:Un},d=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:v_,fragmentShader:w_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new Fe;m.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Dt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zd;let g=this.type;this.render=function(A,S,O){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let v=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Ni),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let nt=g!==li&&this.type===li,L=g===li&&this.type!==li;for(let T=0,P=A.length;T<P;T++){let z=A[T],F=z.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let B=F.getFrameExtents();if(s.multiply(B),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,F.mapSize.y=r.y)),F.map===null||nt===!0||L===!0){let V=this.type!==li?{minFilter:we,magFilter:we}:{};F.map!==null&&F.map.dispose(),F.map=new fi(s.x,s.y,V),F.map.texture.name=z.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let G=F.getViewportCount();for(let V=0;V<G;V++){let j=F.getViewport(V);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),X.viewport(o),F.updateMatrices(z,V),n=F.getFrustum(),_(S,O,F.camera,z,this.type)}F.isPointLightShadow!==!0&&this.type===li&&M(F,O),F.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(v,w,D)};function M(A,S){let O=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new fi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(S,null,O,d,x,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(S,null,O,u,x,null)}function y(A,S,O,v){let w=null,D=O.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)w=D;else if(w=O.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let X=w.uuid,nt=S.uuid,L=c[X];L===void 0&&(L={},c[X]=L);let T=L[nt];T===void 0&&(T=w.clone(),L[nt]=T,S.addEventListener("dispose",b)),w=T}if(w.visible=S.visible,w.wireframe=S.wireframe,v===li?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:f[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,O.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let X=i.properties.get(w);X.light=O}return w}function _(A,S,O,v,w){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===li)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,A.matrixWorld);let nt=t.update(A),L=A.material;if(Array.isArray(L)){let T=nt.groups;for(let P=0,z=T.length;P<z;P++){let F=T[P],B=L[F.materialIndex];if(B&&B.visible){let G=y(A,B,v,w);A.onBeforeShadow(i,A,S,O,nt,G,F),i.renderBufferDirect(O,null,nt,G,A,F),A.onAfterShadow(i,A,S,O,nt,G,F)}}}else if(L.visible){let T=y(A,L,v,w);A.onBeforeShadow(i,A,S,O,nt,T,null),i.renderBufferDirect(O,null,nt,T,A,null),A.onAfterShadow(i,A,S,O,nt,T,null)}}let X=A.children;for(let nt=0,L=X.length;nt<L;nt++)_(X[nt],S,O,v,w)}function b(A){A.target.removeEventListener("dispose",b);for(let O in c){let v=c[O],w=A.target.uuid;w in v&&(v[w].dispose(),delete v[w])}}}function S_(i,t,e){let n=e.isWebGL2;function s(){let H=!1,dt=new ce,pt=null,It=new ce(0,0,0,0);return{setMask:function(Ct){pt!==Ct&&!H&&(i.colorMask(Ct,Ct,Ct,Ct),pt=Ct)},setLocked:function(Ct){H=Ct},setClear:function(Ct,ee,ie,Pe,Xe){Xe===!0&&(Ct*=Pe,ee*=Pe,ie*=Pe),dt.set(Ct,ee,ie,Pe),It.equals(dt)===!1&&(i.clearColor(Ct,ee,ie,Pe),It.copy(dt))},reset:function(){H=!1,pt=null,It.set(-1,0,0,0)}}}function r(){let H=!1,dt=null,pt=null,It=null;return{setTest:function(Ct){Ct?ut(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(Ct){dt!==Ct&&!H&&(i.depthMask(Ct),dt=Ct)},setFunc:function(Ct){if(pt!==Ct){switch(Ct){case W0:i.depthFunc(i.NEVER);break;case X0:i.depthFunc(i.ALWAYS);break;case Y0:i.depthFunc(i.LESS);break;case xa:i.depthFunc(i.LEQUAL);break;case $0:i.depthFunc(i.EQUAL);break;case q0:i.depthFunc(i.GEQUAL);break;case K0:i.depthFunc(i.GREATER);break;case j0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=Ct}},setLocked:function(Ct){H=Ct},setClear:function(Ct){It!==Ct&&(i.clearDepth(Ct),It=Ct)},reset:function(){H=!1,dt=null,pt=null,It=null}}}function o(){let H=!1,dt=null,pt=null,It=null,Ct=null,ee=null,ie=null,Pe=null,Xe=null;return{setTest:function(he){H||(he?ut(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(he){dt!==he&&!H&&(i.stencilMask(he),dt=he)},setFunc:function(he,Ye,Bn){(pt!==he||It!==Ye||Ct!==Bn)&&(i.stencilFunc(he,Ye,Bn),pt=he,It=Ye,Ct=Bn)},setOp:function(he,Ye,Bn){(ee!==he||ie!==Ye||Pe!==Bn)&&(i.stencilOp(he,Ye,Bn),ee=he,ie=Ye,Pe=Bn)},setLocked:function(he){H=he},setClear:function(he){Xe!==he&&(i.clearStencil(he),Xe=he)},reset:function(){H=!1,dt=null,pt=null,It=null,Ct=null,ee=null,ie=null,Pe=null,Xe=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,f=new WeakMap,d={},u={},m=new WeakMap,x=[],p=null,g=!1,M=null,y=null,_=null,b=null,A=null,S=null,O=null,v=new Tt(0,0,0),w=0,D=!1,X=null,nt=null,L=null,T=null,P=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,B=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=B>=1):G.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=B>=2);let V=null,j={},k=i.getParameter(i.SCISSOR_BOX),U=i.getParameter(i.VIEWPORT),$=new ce().fromArray(k),Z=new ce().fromArray(U);function K(H,dt,pt,It){let Ct=new Uint8Array(4),ee=i.createTexture();i.bindTexture(H,ee),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<pt;ie++)n&&(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)?i.texImage3D(dt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(dt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return ee}let st={};st[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(st[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ut(i.DEPTH_TEST),l.setFunc(xa),Lt(!1),C(ru),ut(i.CULL_FACE),Mt(Ni);function ut(H){d[H]!==!0&&(i.enable(H),d[H]=!0)}function ft(H){d[H]!==!1&&(i.disable(H),d[H]=!1)}function wt(H,dt){return u[H]!==dt?(i.bindFramebuffer(H,dt),u[H]=dt,n&&(H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=dt),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=dt)),!0):!1}function Y(H,dt){let pt=x,It=!1;if(H)if(pt=m.get(dt),pt===void 0&&(pt=[],m.set(dt,pt)),H.isWebGLMultipleRenderTargets){let Ct=H.texture;if(pt.length!==Ct.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,ie=Ct.length;ee<ie;ee++)pt[ee]=i.COLOR_ATTACHMENT0+ee;pt.length=Ct.length,It=!0}}else pt[0]!==i.COLOR_ATTACHMENT0&&(pt[0]=i.COLOR_ATTACHMENT0,It=!0);else pt[0]!==i.BACK&&(pt[0]=i.BACK,It=!0);It&&(e.isWebGL2?i.drawBuffers(pt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(pt))}function te(H){return p!==H?(i.useProgram(H),p=H,!0):!1}let bt={[os]:i.FUNC_ADD,[C0]:i.FUNC_SUBTRACT,[P0]:i.FUNC_REVERSE_SUBTRACT};if(n)bt[cu]=i.MIN,bt[hu]=i.MAX;else{let H=t.get("EXT_blend_minmax");H!==null&&(bt[cu]=H.MIN_EXT,bt[hu]=H.MAX_EXT)}let _t={[L0]:i.ZERO,[I0]:i.ONE,[U0]:i.SRC_COLOR,[Sc]:i.SRC_ALPHA,[k0]:i.SRC_ALPHA_SATURATE,[F0]:i.DST_COLOR,[N0]:i.DST_ALPHA,[D0]:i.ONE_MINUS_SRC_COLOR,[Ec]:i.ONE_MINUS_SRC_ALPHA,[B0]:i.ONE_MINUS_DST_COLOR,[O0]:i.ONE_MINUS_DST_ALPHA,[z0]:i.CONSTANT_COLOR,[H0]:i.ONE_MINUS_CONSTANT_COLOR,[V0]:i.CONSTANT_ALPHA,[G0]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(H,dt,pt,It,Ct,ee,ie,Pe,Xe,he){if(H===Ni){g===!0&&(ft(i.BLEND),g=!1);return}if(g===!1&&(ut(i.BLEND),g=!0),H!==R0){if(H!==M||he!==D){if((y!==os||A!==os)&&(i.blendEquation(i.FUNC_ADD),y=os,A=os),he)switch(H){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ou:i.blendFunc(i.ONE,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ou:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,b=null,S=null,O=null,v.set(0,0,0),w=0,M=H,D=he}return}Ct=Ct||dt,ee=ee||pt,ie=ie||It,(dt!==y||Ct!==A)&&(i.blendEquationSeparate(bt[dt],bt[Ct]),y=dt,A=Ct),(pt!==_||It!==b||ee!==S||ie!==O)&&(i.blendFuncSeparate(_t[pt],_t[It],_t[ee],_t[ie]),_=pt,b=It,S=ee,O=ie),(Pe.equals(v)===!1||Xe!==w)&&(i.blendColor(Pe.r,Pe.g,Pe.b,Xe),v.copy(Pe),w=Xe),M=H,D=!1}function le(H,dt){H.side===Un?ft(i.CULL_FACE):ut(i.CULL_FACE);let pt=H.side===He;dt&&(pt=!pt),Lt(pt),H.blending===Js&&H.transparent===!1?Mt(Ni):Mt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),a.setMask(H.colorWrite);let It=H.stencilWrite;c.setTest(It),It&&(c.setMask(H.stencilWriteMask),c.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),c.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),J(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(H){X!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),X=H)}function C(H){H!==A0?(ut(i.CULL_FACE),H!==nt&&(H===ru?i.cullFace(i.BACK):H===T0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),nt=H}function E(H){H!==L&&(F&&i.lineWidth(H),L=H)}function J(H,dt,pt){H?(ut(i.POLYGON_OFFSET_FILL),(T!==dt||P!==pt)&&(i.polygonOffset(dt,pt),T=dt,P=pt)):ft(i.POLYGON_OFFSET_FILL)}function ct(H){H?ut(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function at(H){H===void 0&&(H=i.TEXTURE0+z-1),V!==H&&(i.activeTexture(H),V=H)}function lt(H,dt,pt){pt===void 0&&(V===null?pt=i.TEXTURE0+z-1:pt=V);let It=j[pt];It===void 0&&(It={type:void 0,texture:void 0},j[pt]=It),(It.type!==H||It.texture!==dt)&&(V!==pt&&(i.activeTexture(pt),V=pt),i.bindTexture(H,dt||st[H]),It.type=H,It.texture=dt)}function At(){let H=j[V];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function vt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ut(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Kt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function N(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ht(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Rt(H){$.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),$.copy(H))}function Xt(H){Z.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Z.copy(H))}function jt(H,dt){let pt=f.get(dt);pt===void 0&&(pt=new WeakMap,f.set(dt,pt));let It=pt.get(H);It===void 0&&(It=i.getUniformBlockIndex(dt,H.name),pt.set(H,It))}function Vt(H,dt){let It=f.get(dt).get(H);h.get(dt)!==It&&(i.uniformBlockBinding(dt,It,H.__bindingPointIndex),h.set(dt,It))}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},V=null,j={},u={},m=new WeakMap,x=[],p=null,g=!1,M=null,y=null,_=null,b=null,A=null,S=null,O=null,v=new Tt(0,0,0),w=0,D=!1,X=null,nt=null,L=null,T=null,P=null,$.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ut,disable:ft,bindFramebuffer:wt,drawBuffers:Y,useProgram:te,setBlending:Mt,setMaterial:le,setFlipSided:Lt,setCullFace:C,setLineWidth:E,setPolygonOffset:J,setScissorTest:ct,activeTexture:at,bindTexture:lt,unbindTexture:At,compressedTexImage2D:vt,compressedTexImage3D:Et,texImage2D:xt,texImage3D:ht,updateUBOMapping:jt,uniformBlockBinding:Vt,texStorage2D:N,texStorage3D:rt,texSubImage2D:Ut,texSubImage3D:kt,compressedTexSubImage2D:ot,compressedTexSubImage3D:Kt,scissor:Rt,viewport:Xt,reset:gt}}function E_(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return u?new OffscreenCanvas(C,E):qr("canvas")}function x(C,E,J,ct){let at=1;if((C.width>ct||C.height>ct)&&(at=ct/Math.max(C.width,C.height)),at<1||E===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let lt=E?ba:Math.floor,At=lt(at*C.width),vt=lt(at*C.height);f===void 0&&(f=m(At,vt));let Et=J?m(At,vt):f;return Et.width=At,Et.height=vt,Et.getContext("2d").drawImage(C,0,0,At,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+At+"x"+vt+")."),Et}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function p(C){return Pc(C.width)&&Pc(C.height)}function g(C){return a?!1:C.wrapS!==fn||C.wrapT!==fn||C.minFilter!==we&&C.minFilter!==Ke}function M(C,E){return C.generateMipmaps&&E&&C.minFilter!==we&&C.minFilter!==Ke}function y(C){i.generateMipmap(C)}function _(C,E,J,ct,at=!1){if(a===!1)return E;if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let lt=E;if(E===i.RED&&(J===i.FLOAT&&(lt=i.R32F),J===i.HALF_FLOAT&&(lt=i.R16F),J===i.UNSIGNED_BYTE&&(lt=i.R8)),E===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(lt=i.R8UI),J===i.UNSIGNED_SHORT&&(lt=i.R16UI),J===i.UNSIGNED_INT&&(lt=i.R32UI),J===i.BYTE&&(lt=i.R8I),J===i.SHORT&&(lt=i.R16I),J===i.INT&&(lt=i.R32I)),E===i.RG&&(J===i.FLOAT&&(lt=i.RG32F),J===i.HALF_FLOAT&&(lt=i.RG16F),J===i.UNSIGNED_BYTE&&(lt=i.RG8)),E===i.RGBA){let At=at?Ma:se.getTransfer(ct);J===i.FLOAT&&(lt=i.RGBA32F),J===i.HALF_FLOAT&&(lt=i.RGBA16F),J===i.UNSIGNED_BYTE&&(lt=At===ue?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function b(C,E,J){return M(C,J)===!0||C.isFramebufferTexture&&C.minFilter!==we&&C.minFilter!==Ke?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function A(C){return C===we||C===ya||C===Br?i.NEAREST:i.LINEAR}function S(C){let E=C.target;E.removeEventListener("dispose",S),v(E),E.isVideoTexture&&h.delete(E)}function O(C){let E=C.target;E.removeEventListener("dispose",O),D(E)}function v(C){let E=n.get(C);if(E.__webglInit===void 0)return;let J=C.source,ct=d.get(J);if(ct){let at=ct[E.__cacheKey];at.usedTimes--,at.usedTimes===0&&w(C),Object.keys(ct).length===0&&d.delete(J)}n.remove(C)}function w(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let J=C.source,ct=d.get(J);delete ct[E.__cacheKey],o.memory.textures--}function D(C){let E=C.texture,J=n.get(C),ct=n.get(E);if(ct.__webglTexture!==void 0&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(J.__webglFramebuffer[at]))for(let lt=0;lt<J.__webglFramebuffer[at].length;lt++)i.deleteFramebuffer(J.__webglFramebuffer[at][lt]);else i.deleteFramebuffer(J.__webglFramebuffer[at]);J.__webglDepthbuffer&&i.deleteRenderbuffer(J.__webglDepthbuffer[at])}else{if(Array.isArray(J.__webglFramebuffer))for(let at=0;at<J.__webglFramebuffer.length;at++)i.deleteFramebuffer(J.__webglFramebuffer[at]);else i.deleteFramebuffer(J.__webglFramebuffer);if(J.__webglDepthbuffer&&i.deleteRenderbuffer(J.__webglDepthbuffer),J.__webglMultisampledFramebuffer&&i.deleteFramebuffer(J.__webglMultisampledFramebuffer),J.__webglColorRenderbuffer)for(let at=0;at<J.__webglColorRenderbuffer.length;at++)J.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(J.__webglColorRenderbuffer[at]);J.__webglDepthRenderbuffer&&i.deleteRenderbuffer(J.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let at=0,lt=E.length;at<lt;at++){let At=n.get(E[at]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(E[at])}n.remove(E),n.remove(C)}let X=0;function nt(){X=0}function L(){let C=X;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function T(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function P(C,E){let J=n.get(C);if(C.isVideoTexture&&le(C),C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){let ct=C.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(J,C,E);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+E)}function z(C,E){let J=n.get(C);if(C.version>0&&J.__version!==C.version){$(J,C,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+E)}function F(C,E){let J=n.get(C);if(C.version>0&&J.__version!==C.version){$(J,C,E);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+E)}function B(C,E){let J=n.get(C);if(C.version>0&&J.__version!==C.version){Z(J,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+E)}let G={[Dn]:i.REPEAT,[fn]:i.CLAMP_TO_EDGE,[Yr]:i.MIRRORED_REPEAT},V={[we]:i.NEAREST,[ya]:i.NEAREST_MIPMAP_NEAREST,[Br]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[mh]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},j={[xg]:i.NEVER,[bg]:i.ALWAYS,[yg]:i.LESS,[hp]:i.LEQUAL,[Mg]:i.EQUAL,[wg]:i.GEQUAL,[_g]:i.GREATER,[vg]:i.NOTEQUAL};function k(C,E,J){if(J?(i.texParameteri(C,i.TEXTURE_WRAP_S,G[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,G[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,G[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,V[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,V[E.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(E.wrapS!==fn||E.wrapT!==fn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(C,i.TEXTURE_MAG_FILTER,A(E.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,A(E.minFilter)),E.minFilter!==we&&E.minFilter!==Ke&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,j[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ct=t.get("EXT_texture_filter_anisotropic");if(E.magFilter===we||E.minFilter!==Br&&E.minFilter!==Bi||E.type===ci&&t.has("OES_texture_float_linear")===!1||a===!1&&E.type===$r&&t.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(i.texParameterf(C,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function U(C,E){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",S));let ct=E.source,at=d.get(ct);at===void 0&&(at={},d.set(ct,at));let lt=T(E);if(lt!==C.__cacheKey){at[lt]===void 0&&(at[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),at[lt].usedTimes++;let At=at[C.__cacheKey];At!==void 0&&(at[C.__cacheKey].usedTimes--,At.usedTimes===0&&w(E)),C.__cacheKey=lt,C.__webglTexture=at[lt].texture}return J}function $(C,E,J){let ct=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ct=i.TEXTURE_3D);let at=U(C,E),lt=E.source;e.bindTexture(ct,C.__webglTexture,i.TEXTURE0+J);let At=n.get(lt);if(lt.version!==At.__version||at===!0){e.activeTexture(i.TEXTURE0+J);let vt=se.getPrimaries(se.workingColorSpace),Et=E.colorSpace===Mn?null:se.getPrimaries(E.colorSpace),Ut=E.colorSpace===Mn||vt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let kt=g(E)&&p(E.image)===!1,ot=x(E.image,kt,!1,s.maxTextureSize);ot=Lt(E,ot);let Kt=p(ot)||a,N=r.convert(E.format,E.colorSpace),rt=r.convert(E.type),xt=_(E.internalFormat,N,rt,E.colorSpace,E.isVideoTexture);k(ct,E,Kt);let ht,Rt=E.mipmaps,Xt=a&&E.isVideoTexture!==!0&&xt!==op,jt=At.__version===void 0||at===!0,Vt=b(E,ot,Kt);if(E.isDepthTexture)xt=i.DEPTH_COMPONENT,a?E.type===ci?xt=i.DEPTH_COMPONENT32F:E.type===Ui?xt=i.DEPTH_COMPONENT24:E.type===ls?xt=i.DEPTH24_STENCIL8:xt=i.DEPTH_COMPONENT16:E.type===ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===cs&&xt===i.DEPTH_COMPONENT&&E.type!==gh&&E.type!==Ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Ui,rt=r.convert(E.type)),E.format===ir&&xt===i.DEPTH_COMPONENT&&(xt=i.DEPTH_STENCIL,E.type!==ls&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=ls,rt=r.convert(E.type))),jt&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,xt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,xt,ot.width,ot.height,0,N,rt,null));else if(E.isDataTexture)if(Rt.length>0&&Kt){Xt&&jt&&e.texStorage2D(i.TEXTURE_2D,Vt,xt,Rt[0].width,Rt[0].height);for(let gt=0,H=Rt.length;gt<H;gt++)ht=Rt[gt],Xt?e.texSubImage2D(i.TEXTURE_2D,gt,0,0,ht.width,ht.height,N,rt,ht.data):e.texImage2D(i.TEXTURE_2D,gt,xt,ht.width,ht.height,0,N,rt,ht.data);E.generateMipmaps=!1}else Xt?(jt&&e.texStorage2D(i.TEXTURE_2D,Vt,xt,ot.width,ot.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,N,rt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,xt,ot.width,ot.height,0,N,rt,ot.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Xt&&jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,xt,Rt[0].width,Rt[0].height,ot.depth);for(let gt=0,H=Rt.length;gt<H;gt++)ht=Rt[gt],E.format!==yn?N!==null?Xt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,ht.width,ht.height,ot.depth,N,ht.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,xt,ht.width,ht.height,ot.depth,0,ht.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,ht.width,ht.height,ot.depth,N,rt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,xt,ht.width,ht.height,ot.depth,0,N,rt,ht.data)}else{Xt&&jt&&e.texStorage2D(i.TEXTURE_2D,Vt,xt,Rt[0].width,Rt[0].height);for(let gt=0,H=Rt.length;gt<H;gt++)ht=Rt[gt],E.format!==yn?N!==null?Xt?e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,ht.width,ht.height,N,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,xt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?e.texSubImage2D(i.TEXTURE_2D,gt,0,0,ht.width,ht.height,N,rt,ht.data):e.texImage2D(i.TEXTURE_2D,gt,xt,ht.width,ht.height,0,N,rt,ht.data)}else if(E.isDataArrayTexture)Xt?(jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,xt,ot.width,ot.height,ot.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,N,rt,ot.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,ot.width,ot.height,ot.depth,0,N,rt,ot.data);else if(E.isData3DTexture)Xt?(jt&&e.texStorage3D(i.TEXTURE_3D,Vt,xt,ot.width,ot.height,ot.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,N,rt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,xt,ot.width,ot.height,ot.depth,0,N,rt,ot.data);else if(E.isFramebufferTexture){if(jt)if(Xt)e.texStorage2D(i.TEXTURE_2D,Vt,xt,ot.width,ot.height);else{let gt=ot.width,H=ot.height;for(let dt=0;dt<Vt;dt++)e.texImage2D(i.TEXTURE_2D,dt,xt,gt,H,0,N,rt,null),gt>>=1,H>>=1}}else if(Rt.length>0&&Kt){Xt&&jt&&e.texStorage2D(i.TEXTURE_2D,Vt,xt,Rt[0].width,Rt[0].height);for(let gt=0,H=Rt.length;gt<H;gt++)ht=Rt[gt],Xt?e.texSubImage2D(i.TEXTURE_2D,gt,0,0,N,rt,ht):e.texImage2D(i.TEXTURE_2D,gt,xt,N,rt,ht);E.generateMipmaps=!1}else Xt?(jt&&e.texStorage2D(i.TEXTURE_2D,Vt,xt,ot.width,ot.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,N,rt,ot)):e.texImage2D(i.TEXTURE_2D,0,xt,N,rt,ot);M(E,Kt)&&y(ct),At.__version=lt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Z(C,E,J){if(E.image.length!==6)return;let ct=U(C,E),at=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+J);let lt=n.get(at);if(at.version!==lt.__version||ct===!0){e.activeTexture(i.TEXTURE0+J);let At=se.getPrimaries(se.workingColorSpace),vt=E.colorSpace===Mn?null:se.getPrimaries(E.colorSpace),Et=E.colorSpace===Mn||At===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Ut=E.isCompressedTexture||E.image[0].isCompressedTexture,kt=E.image[0]&&E.image[0].isDataTexture,ot=[];for(let gt=0;gt<6;gt++)!Ut&&!kt?ot[gt]=x(E.image[gt],!1,!0,s.maxCubemapSize):ot[gt]=kt?E.image[gt].image:E.image[gt],ot[gt]=Lt(E,ot[gt]);let Kt=ot[0],N=p(Kt)||a,rt=r.convert(E.format,E.colorSpace),xt=r.convert(E.type),ht=_(E.internalFormat,rt,xt,E.colorSpace),Rt=a&&E.isVideoTexture!==!0,Xt=lt.__version===void 0||ct===!0,jt=b(E,Kt,N);k(i.TEXTURE_CUBE_MAP,E,N);let Vt;if(Ut){Rt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,ht,Kt.width,Kt.height);for(let gt=0;gt<6;gt++){Vt=ot[gt].mipmaps;for(let H=0;H<Vt.length;H++){let dt=Vt[H];E.format!==yn?rt!==null?Rt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,H,0,0,dt.width,dt.height,rt,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,H,ht,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,H,0,0,dt.width,dt.height,rt,xt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,H,ht,dt.width,dt.height,0,rt,xt,dt.data)}}}else{Vt=E.mipmaps,Rt&&Xt&&(Vt.length>0&&jt++,e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,ht,ot[0].width,ot[0].height));for(let gt=0;gt<6;gt++)if(kt){Rt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ot[gt].width,ot[gt].height,rt,xt,ot[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ht,ot[gt].width,ot[gt].height,0,rt,xt,ot[gt].data);for(let H=0;H<Vt.length;H++){let pt=Vt[H].image[gt].image;Rt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,H+1,0,0,pt.width,pt.height,rt,xt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,H+1,ht,pt.width,pt.height,0,rt,xt,pt.data)}}else{Rt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,rt,xt,ot[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ht,rt,xt,ot[gt]);for(let H=0;H<Vt.length;H++){let dt=Vt[H];Rt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,H+1,0,0,rt,xt,dt.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,H+1,ht,rt,xt,dt.image[gt])}}}M(E,N)&&y(i.TEXTURE_CUBE_MAP),lt.__version=at.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function K(C,E,J,ct,at,lt){let At=r.convert(J.format,J.colorSpace),vt=r.convert(J.type),Et=_(J.internalFormat,At,vt,J.colorSpace);if(!n.get(E).__hasExternalTextures){let kt=Math.max(1,E.width>>lt),ot=Math.max(1,E.height>>lt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,lt,Et,kt,ot,E.depth,0,At,vt,null):e.texImage2D(at,lt,Et,kt,ot,0,At,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Mt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,at,n.get(J).__webglTexture,0,_t(E)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,at,n.get(J).__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(C,E,J){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer&&!E.stencilBuffer){let ct=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(J||Mt(E)){let at=E.depthTexture;at&&at.isDepthTexture&&(at.type===ci?ct=i.DEPTH_COMPONENT32F:at.type===Ui&&(ct=i.DEPTH_COMPONENT24));let lt=_t(E);Mt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,ct,E.width,E.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,ct,E.width,E.height)}else i.renderbufferStorage(i.RENDERBUFFER,ct,E.width,E.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(E.depthBuffer&&E.stencilBuffer){let ct=_t(E);J&&Mt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,E.width,E.height):Mt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{let ct=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let at=0;at<ct.length;at++){let lt=ct[at],At=r.convert(lt.format,lt.colorSpace),vt=r.convert(lt.type),Et=_(lt.internalFormat,At,vt,lt.colorSpace),Ut=_t(E);J&&Mt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,Et,E.width,E.height):Mt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,Et,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Et,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),P(E.depthTexture,0);let ct=n.get(E.depthTexture).__webglTexture,at=_t(E);if(E.depthTexture.format===cs)Mt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(E.depthTexture.format===ir)Mt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function ft(C){let E=n.get(C),J=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");ut(E.__webglFramebuffer,C)}else if(J){E.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ct]),E.__webglDepthbuffer[ct]=i.createRenderbuffer(),st(E.__webglDepthbuffer[ct],C,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=i.createRenderbuffer(),st(E.__webglDepthbuffer,C,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(C,E,J){let ct=n.get(C);E!==void 0&&K(ct.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ft(C)}function Y(C){let E=C.texture,J=n.get(C),ct=n.get(E);C.addEventListener("dispose",O),C.isWebGLMultipleRenderTargets!==!0&&(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=E.version,o.memory.textures++);let at=C.isWebGLCubeRenderTarget===!0,lt=C.isWebGLMultipleRenderTargets===!0,At=p(C)||a;if(at){J.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(a&&E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer[vt]=[];for(let Et=0;Et<E.mipmaps.length;Et++)J.__webglFramebuffer[vt][Et]=i.createFramebuffer()}else J.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer=[];for(let vt=0;vt<E.mipmaps.length;vt++)J.__webglFramebuffer[vt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(lt)if(s.drawBuffers){let vt=C.texture;for(let Et=0,Ut=vt.length;Et<Ut;Et++){let kt=n.get(vt[Et]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&Mt(C)===!1){let vt=lt?E:[E];J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Et=0;Et<vt.length;Et++){let Ut=vt[Et];J.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Et]);let kt=r.convert(Ut.format,Ut.colorSpace),ot=r.convert(Ut.type),Kt=_(Ut.internalFormat,kt,ot,Ut.colorSpace,C.isXRRenderTarget===!0),N=_t(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,N,Kt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,J.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),st(J.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),k(i.TEXTURE_CUBE_MAP,E,At);for(let vt=0;vt<6;vt++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let Et=0;Et<E.mipmaps.length;Et++)K(J.__webglFramebuffer[vt][Et],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Et);else K(J.__webglFramebuffer[vt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);M(E,At)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){let vt=C.texture;for(let Et=0,Ut=vt.length;Et<Ut;Et++){let kt=vt[Et],ot=n.get(kt);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),k(i.TEXTURE_2D,kt,At),K(J.__webglFramebuffer,C,kt,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),M(kt,At)&&y(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?vt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(vt,ct.__webglTexture),k(vt,E,At),a&&E.mipmaps&&E.mipmaps.length>0)for(let Et=0;Et<E.mipmaps.length;Et++)K(J.__webglFramebuffer[Et],C,E,i.COLOR_ATTACHMENT0,vt,Et);else K(J.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,vt,0);M(E,At)&&y(vt),e.unbindTexture()}C.depthBuffer&&ft(C)}function te(C){let E=p(C)||a,J=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ct=0,at=J.length;ct<at;ct++){let lt=J[ct];if(M(lt,E)){let At=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,vt=n.get(lt).__webglTexture;e.bindTexture(At,vt),y(At),e.unbindTexture()}}}function bt(C){if(a&&C.samples>0&&Mt(C)===!1){let E=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],J=C.width,ct=C.height,at=i.COLOR_BUFFER_BIT,lt=[],At=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(C),Et=C.isWebGLMultipleRenderTargets===!0;if(Et)for(let Ut=0;Ut<E.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Ut=0;Ut<E.length;Ut++){lt.push(i.COLOR_ATTACHMENT0+Ut),C.depthBuffer&&lt.push(At);let kt=vt.__ignoreDepthValues!==void 0?vt.__ignoreDepthValues:!1;if(kt===!1&&(C.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),Et&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Ut]),kt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[At]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[At])),Et){let ot=n.get(E[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,J,ct,0,0,J,ct,at,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Ut=0;Ut<E.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Ut]);let kt=n.get(E[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}}function _t(C){return Math.min(s.maxSamples,C.samples)}function Mt(C){let E=n.get(C);return a&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function le(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Lt(C,E){let J=C.colorSpace,ct=C.format,at=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Cc||J!==Ee&&J!==Mn&&(se.getTransfer(J)===ue?a===!1?t.has("EXT_sRGB")===!0&&ct===yn?(C.format=Cc,C.minFilter=Ke,C.generateMipmaps=!1):E=Sa.sRGBToLinear(E):(ct!==yn||at!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),E}this.allocateTextureUnit=L,this.resetTextureUnits=nt,this.setTexture2D=P,this.setTexture2DArray=z,this.setTexture3D=F,this.setTextureCube=B,this.rebindTextures=wt,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Mt}function A_(i,t,e){let n=e.isWebGL2;function s(r,o=Mn){let a,l=se.getTransfer(o);if(r===Fi)return i.UNSIGNED_BYTE;if(r===ep)return i.UNSIGNED_SHORT_4_4_4_4;if(r===np)return i.UNSIGNED_SHORT_5_5_5_1;if(r===rg)return i.BYTE;if(r===og)return i.SHORT;if(r===gh)return i.UNSIGNED_SHORT;if(r===tp)return i.INT;if(r===Ui)return i.UNSIGNED_INT;if(r===ci)return i.FLOAT;if(r===$r)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===ag)return i.ALPHA;if(r===yn)return i.RGBA;if(r===lg)return i.LUMINANCE;if(r===cg)return i.LUMINANCE_ALPHA;if(r===cs)return i.DEPTH_COMPONENT;if(r===ir)return i.DEPTH_STENCIL;if(r===Cc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===hg)return i.RED;if(r===ip)return i.RED_INTEGER;if(r===fg)return i.RG;if(r===sp)return i.RG_INTEGER;if(r===rp)return i.RGBA_INTEGER;if(r===Vl||r===Gl||r===Wl||r===Xl)if(l===ue)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Vl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Gl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Wl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Xl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Vl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Gl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Wl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Xl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===uu||r===du||r===pu||r===mu)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===uu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===du)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===pu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===mu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===op)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===gu||r===xu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===gu)return l===ue?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===xu)return l===ue?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===yu||r===Mu||r===_u||r===vu||r===wu||r===bu||r===Su||r===Eu||r===Au||r===Tu||r===Ru||r===Cu||r===Pu||r===Lu)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===yu)return l===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Mu)return l===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===_u)return l===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===vu)return l===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===wu)return l===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bu)return l===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Su)return l===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Eu)return l===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Au)return l===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Tu)return l===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ru)return l===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cu)return l===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Pu)return l===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Lu)return l===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Yl||r===Iu||r===Uu)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Yl)return l===ue?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Iu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Uu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ug||r===Du||r===Nu||r===Ou)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Yl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Du)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Nu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ou)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ls?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}function R_(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,dp(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,M,y,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&u(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,M,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===He&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===He&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M=t.get(g).envMap;if(M&&(p.envMap.value=M,p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap){p.lightMap.value=g.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=g.lightMapIntensity*y,e(g.lightMap,p.lightMapTransform)}g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),t.get(g).envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,M){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===He&&p.clearcoatNormalScale.value.negate())),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let M=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C_(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,y){let _=y.program;n.uniformBlockBinding(M,_)}function c(M,y){let _=s[M.id];_===void 0&&(m(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",p));let b=y.program;n.updateUBOMapping(M,b);let A=t.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){let y=f();M.__bindingPointIndex=y;let _=i.createBuffer(),b=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let y=s[M.id],_=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,S=_.length;A<S;A++){let O=Array.isArray(_[A])?_[A]:[_[A]];for(let v=0,w=O.length;v<w;v++){let D=O[v];if(u(D,A,v,b)===!0){let X=D.__offset,nt=Array.isArray(D.value)?D.value:[D.value],L=0;for(let T=0;T<nt.length;T++){let P=nt[T],z=x(P);typeof P=="number"||typeof P=="boolean"?(D.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,X+L,D.__data)):P.isMatrix3?(D.__data[0]=P.elements[0],D.__data[1]=P.elements[1],D.__data[2]=P.elements[2],D.__data[3]=0,D.__data[4]=P.elements[3],D.__data[5]=P.elements[4],D.__data[6]=P.elements[5],D.__data[7]=0,D.__data[8]=P.elements[6],D.__data[9]=P.elements[7],D.__data[10]=P.elements[8],D.__data[11]=0):(P.toArray(D.__data,L),L+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,y,_,b){let A=M.value,S=y+"_"+_;if(b[S]===void 0)return typeof A=="number"||typeof A=="boolean"?b[S]=A:b[S]=A.clone(),!0;{let O=b[S];if(typeof A=="number"||typeof A=="boolean"){if(O!==A)return b[S]=A,!0}else if(O.equals(A)===!1)return O.copy(A),!0}return!1}function m(M){let y=M.uniforms,_=0,b=16;for(let S=0,O=y.length;S<O;S++){let v=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,D=v.length;w<D;w++){let X=v[w],nt=Array.isArray(X.value)?X.value:[X.value];for(let L=0,T=nt.length;L<T;L++){let P=nt[L],z=x(P),F=_%b;F!==0&&b-F<z.boundary&&(_+=b-F),X.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=_,_+=z.storage}}}let A=_%b;return A>0&&(_+=b-A),M.__size=_,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function p(M){let y=M.target;y.removeEventListener("dispose",p);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}function zd(i,t,e,n,s,r,o){let a=$c.distanceSqToPoint(i);if(a<e){let l=new I;$c.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}function _h(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}function Hd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function U_(i,t){let e=1-i;return e*e*t}function D_(i,t){return 2*(1-i)*i*t}function N_(i,t){return i*i*t}function Gr(i,t,e,n){return U_(i,t)+D_(i,e)+N_(i,n)}function O_(i,t){let e=1-i;return e*e*e*t}function F_(i,t){let e=1-i;return 3*e*e*i*t}function B_(i,t){return 3*(1-i)*i*i*t}function k_(i,t){return i*i*i*t}function Wr(i,t,e,n,s){return O_(i,t)+F_(i,e)+B_(i,n)+k_(i,s)}function _p(i,t,e,n,s){let r,o;if(s===nv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Gd(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Gd(r,i[r],i[r+1],o);return o&&Qa(o,o.next)&&(ro(o),o=o.next),o}function gs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qa(e,e.next)||ge(e.prev,e,e.next)===0)){if(ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function io(i,t,e,n,s,r,o){if(!i)return;!o&&r&&j_(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?V_(i,n,s,r):H_(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ro(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=G_(gs(i),t,e),io(i,t,e,n,s,r,2)):o===2&&W_(i,t,e,n,s,r):io(gs(i),t,e,n,s,r,1);break}}}function H_(i){let t=i.prev,e=i,n=i.next;if(ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,u=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&Zs(s,a,r,l,o,c,m.x,m.y)&&ge(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function V_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ge(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,u=a<l?a<c?a:c:l<c?l:c,m=h<f?h<d?h:d:f<d?f:d,x=a>l?a>c?a:c:l>c?l:c,p=h>f?h>d?h:d:f>d?f:d,g=th(u,m,t,e,n),M=th(x,p,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=g&&_&&_.z<=M;){if(y.x>=u&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&Zs(a,h,l,f,c,d,y.x,y.y)&&ge(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=u&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&Zs(a,h,l,f,c,d,_.x,_.y)&&ge(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=u&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&Zs(a,h,l,f,c,d,y.x,y.y)&&ge(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=M;){if(_.x>=u&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&Zs(a,h,l,f,c,d,_.x,_.y)&&ge(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function G_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Qa(s,r)&&vp(s,n,n.next,r)&&so(s,r)&&so(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ro(n),ro(n.next),n=i=r),n=n.next}while(n!==i);return gs(n)}function W_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Q_(o,a)){let l=wp(o,a);o=gs(o,o.next),l=gs(l,l.next),io(o,t,e,n,s,r,0),io(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function X_(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=_p(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(J_(c));for(s.sort(Y_),r=0;r<s.length;r++)e=$_(s[r],e);return e}function Y_(i,t){return i.x-t.x}function $_(i,t){let e=q_(i,t);if(!e)return t;let n=wp(e,i);return gs(n,n.next),gs(e,e.next)}function q_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Zs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),so(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&K_(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function K_(i,t){return ge(i.prev,i,t.prev)<0&&ge(t.next,i,i.next)<0}function j_(i,t,e,n){let s=i;do s.z===0&&(s.z=th(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Z_(s)}function Z_(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function th(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function J_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Zs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Q_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!tv(i,t)&&(so(i,t)&&so(t,i)&&ev(i,t)&&(ge(i.prev,i,t.prev)||ge(i,t.prev,t))||Qa(i,t)&&ge(i.prev,i,i.next)>0&&ge(t.prev,t,t.next)>0)}function ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qa(i,t){return i.x===t.x&&i.y===t.y}function vp(i,t,e,n){let s=ma(ge(i,t,e)),r=ma(ge(i,t,n)),o=ma(ge(e,n,i)),a=ma(ge(e,n,t));return!!(s!==r&&o!==a||s===0&&pa(i,e,t)||r===0&&pa(i,n,t)||o===0&&pa(e,i,n)||a===0&&pa(e,t,n))}function pa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ma(i){return i>0?1:i<0?-1:0}function tv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function so(i,t){return ge(i.prev,i,i.next)<0?ge(i,t,i.next)>=0&&ge(i,i.prev,t)>=0:ge(i,t,i.prev)<0||ge(i,i.next,t)<0}function ev(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wp(i,t){let e=new eh(i.i,i.x,i.y),n=new eh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gd(i,t,e,n){let s=new eh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function nv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function Wd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Xd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function iv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function ga(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rv(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Yd(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function bp(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}function ov(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xi;case"vector":case"vector2":case"vector3":case"vector4":return yi;case"color":return Xa;case"quaternion":return Gn;case"bool":case"boolean":return Vi;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function av(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=ov(i.type);if(i.times===void 0){let e=[],n=[];bp(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}function jd(i,t){return i.distance-t.distance}function dh(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)dh(s[r],t,e,!0)}}var ph,xs,ys,A0,ru,T0,Zd,co,li,Hn,He,Un,Ni,Js,ou,au,lu,R0,os,C0,P0,cu,hu,L0,I0,U0,D0,Sc,Ec,N0,O0,F0,B0,k0,z0,H0,V0,G0,W0,X0,Y0,xa,$0,q0,K0,j0,Jd,Z0,J0,Oi,Q0,tg,eg,ho,ng,ig,fu,sg,Qd,er,nr,Ac,Tc,Ka,Dn,fn,Yr,we,ya,Br,Ke,mh,Bi,Fi,rg,og,gh,tp,Ui,ci,$r,ep,np,ls,ag,yn,lg,cg,cs,ir,hg,ip,fg,sp,rp,Vl,Gl,Wl,Xl,uu,du,pu,mu,op,gu,xu,yu,Mu,_u,vu,wu,bu,Su,Eu,Au,Tu,Ru,Cu,Pu,Lu,Yl,Iu,Uu,ug,Du,Nu,Ou,sr,fs,$l,Fu,Bu,ku,dg,ap,ja,fo,lp,hs,pg,mg,cp,gg,Mn,oe,Ee,xh,Za,Ma,ue,_a,va,Ls,zu,xg,yg,Mg,hp,_g,vg,wg,bg,Rc,Hu,Cc,hi,wa,Vn,ke,Vu,kr,rr,Je,mt,$t,ql,Gu,Wu,Xu,zo,kg,se,Is,Sa,zg,Ea,Hg,Oe,ce,Lc,fi,Aa,Ic,sn,I,Zl,Yu,rn,ni,Pn,Ho,Us,Ds,Ns,Ri,Ci,es,Lr,Vo,Go,ns,Vg,Ir,Ql,un,ii,tc,Wo,Pi,ec,Xo,nc,ui,Bt,Os,Ln,Gg,Wg,Li,Yo,cn,$u,qu,Ta,Kr,Xg,Ku,Fs,si,$o,Ur,Yg,$g,ju,Zu,Ju,qg,Kg,de,In,ri,ic,oi,Bs,ks,Qu,sc,rc,oc,qo,qs,up,Ii,Ko,Tt,ze,jg,dn,on,ve,jo,Se,Ra,Ca,Ue,Zg,xn,lc,zs,hn,Dr,Ie,Fe,td,is,Zo,ed,Hs,Vs,Gs,cc,Jo,Qo,ta,ea,nd,id,sd,na,ia,Dt,Ze,tx,ex,nx,di,Pa,_e,Ws,Xs,Uc,La,Dc,hc,ix,sx,je,ss,ra,jr,pi,ox,ax,lx,cx,hx,fx,ux,dx,px,mx,gx,xx,yx,Mx,_x,vx,wx,bx,Sx,Ex,Ax,Tx,Rx,Cx,Px,Lx,Ix,Ux,Dx,Nx,Ox,Fx,Bx,kx,zx,Hx,Vx,Gx,Wx,Xx,Yx,$x,qx,Kx,jx,Zx,Jx,Qx,ty,ey,ny,iy,sy,ry,oy,ay,ly,cy,hy,fy,uy,dy,py,my,gy,xy,yy,My,_y,vy,wy,by,Sy,Ey,Ay,Ty,Ry,Cy,Py,Ly,Iy,Uy,Dy,Ny,Oy,Fy,By,ky,zy,Hy,Vy,Gy,Wy,Xy,Yy,$y,qy,Ky,jy,Zy,Jy,Qy,t1,e1,n1,i1,s1,r1,o1,a1,l1,c1,h1,f1,u1,d1,p1,m1,g1,x1,y1,M1,_1,v1,w1,b1,S1,E1,A1,T1,R1,C1,P1,L1,I1,U1,D1,N1,O1,F1,B1,Ht,yt,kn,oa,ar,Ks,rd,as,fc,od,uc,dc,pc,rs,Ys,ad,ki,Ia,mp,gp,xp,yp,Mp,fd,ud,dd,pd,md,Nc,Oc,Fc,mc,tr,GM,WM,QM,t_,n_,h_,kc,zc,x_,Hc,Vc,v_,w_,Gc,ne,T_,Vr,Wc,us,Xc,zi,Zr,$e,Jr,Ad,Td,Rd,P_,Cd,la,gc,Pd,xc,Ua,Qr,Yc,Ld,L_,Da,ds,$s,Id,ca,Ud,I_,Nr,Or,Na,ps,Dd,Nd,Od,yc,ha,mi,Fd,Bd,Oa,Fa,to,kd,$c,fa,ua,Ba,ms,vn,eo,qc,da,Mc,_c,vc,Kc,ka,jc,za,Zc,Ha,Jc,Va,Vd,Qc,Ga,gi,no,z_,Xr,Wa,Zt,wn,Hi,nh,ih,sh,bn,Vi,Xa,xi,rh,Gn,Gi,yi,Ya,Di,oh,lv,Mi,ai,ah,oo,lh,lr,cr,hr,wc,$d,qd,ao,ch,$a,Kd,Fr,bc,hh,fr,fh,Wi,Xi,qa,vh,cv,wh,hv,fv,uv,dv,pv,mv,gv,uh,fe,Gw,ur,lo,Wn=re(()=>{ph="160",xs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},A0=0,ru=1,T0=2,Zd=1,co=2,li=3,Hn=0,He=1,Un=2,Ni=0,Js=1,ou=2,au=3,lu=4,R0=5,os=100,C0=101,P0=102,cu=103,hu=104,L0=200,I0=201,U0=202,D0=203,Sc=204,Ec=205,N0=206,O0=207,F0=208,B0=209,k0=210,z0=211,H0=212,V0=213,G0=214,W0=0,X0=1,Y0=2,xa=3,$0=4,q0=5,K0=6,j0=7,Jd=0,Z0=1,J0=2,Oi=0,Q0=1,tg=2,eg=3,ho=4,ng=5,ig=6,fu="attached",sg="detached",Qd=300,er=301,nr=302,Ac=303,Tc=304,Ka=306,Dn=1e3,fn=1001,Yr=1002,we=1003,ya=1004,Br=1005,Ke=1006,mh=1007,Bi=1008,Fi=1009,rg=1010,og=1011,gh=1012,tp=1013,Ui=1014,ci=1015,$r=1016,ep=1017,np=1018,ls=1020,ag=1021,yn=1023,lg=1024,cg=1025,cs=1026,ir=1027,hg=1028,ip=1029,fg=1030,sp=1031,rp=1033,Vl=33776,Gl=33777,Wl=33778,Xl=33779,uu=35840,du=35841,pu=35842,mu=35843,op=36196,gu=37492,xu=37496,yu=37808,Mu=37809,_u=37810,vu=37811,wu=37812,bu=37813,Su=37814,Eu=37815,Au=37816,Tu=37817,Ru=37818,Cu=37819,Pu=37820,Lu=37821,Yl=36492,Iu=36494,Uu=36495,ug=36283,Du=36284,Nu=36285,Ou=36286,sr=2300,fs=2301,$l=2302,Fu=2400,Bu=2401,ku=2402,dg=2500,ap=0,ja=1,fo=2,lp=3e3,hs=3001,pg=3200,mg=3201,cp=0,gg=1,Mn="",oe="srgb",Ee="srgb-linear",xh="display-p3",Za="display-p3-linear",Ma="linear",ue="srgb",_a="rec709",va="p3",Ls=7680,zu=519,xg=512,yg=513,Mg=514,hp=515,_g=516,vg=517,wg=518,bg=519,Rc=35044,Hu="300 es",Cc=1035,hi=2e3,wa=2001,Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=1234567,kr=Math.PI/180,rr=180/Math.PI;Je={DEG2RAD:kr,RAD2DEG:rr,generateUUID:_n,clamp:be,euclideanModulo:yh,mapLinear:Sg,inverseLerp:Eg,lerp:zr,damp:Ag,pingpong:Tg,smoothstep:Rg,smootherstep:Cg,randInt:Pg,randFloat:Lg,randFloatSpread:Ig,seededRandom:Ug,degToRad:Dg,radToDeg:Ng,isPowerOfTwo:Pc,ceilPowerOfTwo:Og,floorPowerOfTwo:ba,setQuaternionFromProperEuler:Fg,normalize:ae,denormalize:zn},mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],x=s[0],p=s[3],g=s[6],M=s[1],y=s[4],_=s[7],b=s[2],A=s[5],S=s[8];return r[0]=o*x+a*M+l*b,r[3]=o*p+a*y+l*A,r[6]=o*g+a*_+l*S,r[1]=c*x+h*M+f*b,r[4]=c*p+h*y+f*A,r[7]=c*g+h*_+f*S,r[2]=d*x+u*M+m*b,r[5]=d*p+u*y+m*A,r[8]=d*g+u*_+m*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,m=e*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ql.makeScale(t,e)),this}rotate(t){return this.premultiply(ql.makeRotation(-t)),this}translate(t,e){return this.premultiply(ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ql=new $t;Gu={};Wu=new $t().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Xu=new $t().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),zo={[Ee]:{transfer:Ma,primaries:_a,toReference:i=>i,fromReference:i=>i},[oe]:{transfer:ue,primaries:_a,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Za]:{transfer:Ma,primaries:va,toReference:i=>i.applyMatrix3(Xu),fromReference:i=>i.applyMatrix3(Wu)},[xh]:{transfer:ue,primaries:va,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Xu),fromReference:i=>i.applyMatrix3(Wu).convertLinearToSRGB()}},kg=new Set([Ee,Za]),se={enabled:!0,_workingColorSpace:Ee,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!kg.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=zo[t].toReference,s=zo[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return zo[i].primaries},getTransfer:function(i){return i===Mn?Ma:zo[i].transfer}};Sa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Is===void 0&&(Is=qr("canvas")),Is.width=t.width,Is.height=t.height;let n=Is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qs(e[n]/255)*255):e[n]=Qs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zg=0,Ea=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=_n(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Hg=0,Oe=class i extends Vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fn,s=fn,r=Ke,o=Bi,a=yn,l=Fi,c=i.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=_n(),this.name="",this.source=new Ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===hs?oe:Mn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case Yr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case Yr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===oe?hs:lp}set encoding(t){Hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===hs?oe:Mn}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Qd;Oe.DEFAULT_ANISOTROPY=1;ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(u+1)/2,b=(g+1)/2,A=(h+d)/4,S=(f+x)/4,O=(m+p)/4;return y>_&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=S/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=O/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=S/r,s=O/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(f-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+u+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lc=class extends Vn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Hr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===hs?oe:Mn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Oe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ea(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Lc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Aa=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ic=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==d||c!==u||h!==m){let p=1-a,g=l*d+c*u+h*m+f*x,M=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let b=Math.sqrt(y),A=Math.atan2(b,g*M);p=Math.sin(p*A)/b,a=Math.sin(a*A)/b}let _=a*M;if(l=l*p+d*_,c=c*p+u*_,h=h*p+m*_,f=f*p+x*_,p===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-a*u,t[e+2]=c*m+h*u+a*d-l*f,t[e+3]=h*m-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zl.copy(this).projectOnVector(t),this.sub(Zl)}reflect(t){return this.sub(Zl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new I,Yu=new sn,rn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),Vo.subVectors(this.max,Lr),Us.subVectors(t.a,Lr),Ds.subVectors(t.b,Lr),Ns.subVectors(t.c,Lr),Ri.subVectors(Ds,Us),Ci.subVectors(Ns,Ds),es.subVectors(Us,Ns);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-es.z,es.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,es.z,0,-es.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-es.y,es.x,0];return!Jl(e,Us,Ds,Ns,Vo)||(e=[1,0,0,0,1,0,0,0,1],!Jl(e,Us,Ds,Ns,Vo))?!1:(Go.crossVectors(Ri,Ci),e=[Go.x,Go.y,Go.z],Jl(e,Us,Ds,Ns,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ni=[new I,new I,new I,new I,new I,new I,new I,new I],Pn=new I,Ho=new rn,Us=new I,Ds=new I,Ns=new I,Ri=new I,Ci=new I,es=new I,Lr=new I,Vo=new I,Go=new I,ns=new I;Vg=new rn,Ir=new I,Ql=new I,un=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Ql)),this.expandByPoint(Ir.copy(t.center).sub(Ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new I,tc=new I,Wo=new I,Pi=new I,ec=new I,Xo=new I,nc=new I,ui=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tc.copy(t).add(e).multiplyScalar(.5),Wo.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(tc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wo),a=Pi.dot(this.direction),l=-Pi.dot(Wo),c=Pi.lengthSq(),h=Math.abs(1-o*o),f,d,u,m;if(h>0)if(f=o*l-a,d=o*a-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tc).addScaledVector(Wo,d),u}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,r){ec.subVectors(e,t),Xo.subVectors(n,t),nc.crossVectors(ec,Xo);let o=this.direction.dot(nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);let l=a*this.direction.dot(Xo.crossVectors(Pi,Xo));if(l<0)return null;let c=a*this.direction.dot(ec.cross(Pi));if(c<0||l+c>o)return null;let h=-a*Pi.dot(nc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,d,u,m,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,d,u,m,x,p)}set(t,e,n,s,r,o,a,l,c,h,f,d,u,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),o=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,m=c*h,x=c*f;e[0]=d+x*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,m=c*h,x=c*f;e[0]=d-x*a,e[4]=-o*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-d*f,e[8]=m*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*l,u=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gg,t,Wg)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Li.crossVectors(n,cn),Li.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Li.crossVectors(n,cn)),Li.normalize(),Yo.crossVectors(cn,Li),s[0]=Li.x,s[4]=Yo.x,s[8]=cn.x,s[1]=Li.y,s[5]=Yo.y,s[9]=cn.y,s[2]=Li.z,s[6]=Yo.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],x=n[6],p=n[10],g=n[14],M=n[3],y=n[7],_=n[11],b=n[15],A=s[0],S=s[4],O=s[8],v=s[12],w=s[1],D=s[5],X=s[9],nt=s[13],L=s[2],T=s[6],P=s[10],z=s[14],F=s[3],B=s[7],G=s[11],V=s[15];return r[0]=o*A+a*w+l*L+c*F,r[4]=o*S+a*D+l*T+c*B,r[8]=o*O+a*X+l*P+c*G,r[12]=o*v+a*nt+l*z+c*V,r[1]=h*A+f*w+d*L+u*F,r[5]=h*S+f*D+d*T+u*B,r[9]=h*O+f*X+d*P+u*G,r[13]=h*v+f*nt+d*z+u*V,r[2]=m*A+x*w+p*L+g*F,r[6]=m*S+x*D+p*T+g*B,r[10]=m*O+x*X+p*P+g*G,r[14]=m*v+x*nt+p*z+g*V,r[3]=M*A+y*w+_*L+b*F,r[7]=M*S+y*D+_*T+b*B,r[11]=M*O+y*X+_*P+b*G,r[15]=M*v+y*nt+_*z+b*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],x=t[7],p=t[11],g=t[15];return m*(+r*l*f-s*c*f-r*a*d+n*c*d+s*a*u-n*l*u)+x*(+e*l*u-e*c*d+r*o*d-s*o*u+s*c*h-r*l*h)+p*(+e*c*f-e*a*u-r*o*f+n*o*u+r*a*h-n*c*h)+g*(-s*a*h-e*l*f+e*a*d+s*o*f-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],x=t[13],p=t[14],g=t[15],M=f*p*c-x*d*c+x*l*u-a*p*u-f*l*g+a*d*g,y=m*d*c-h*p*c-m*l*u+o*p*u+h*l*g-o*d*g,_=h*x*c-m*f*c+m*a*u-o*x*u-h*a*g+o*f*g,b=m*f*l-h*x*l-m*a*d+o*x*d+h*a*p-o*f*p,A=e*M+n*y+s*_+r*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/A;return t[0]=M*S,t[1]=(x*d*r-f*p*r-x*s*u+n*p*u+f*s*g-n*d*g)*S,t[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*g+n*l*g)*S,t[3]=(f*l*r-a*d*r-f*s*c+n*d*c+a*s*u-n*l*u)*S,t[4]=y*S,t[5]=(h*p*r-m*d*r+m*s*u-e*p*u-h*s*g+e*d*g)*S,t[6]=(m*l*r-o*p*r-m*s*c+e*p*c+o*s*g-e*l*g)*S,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*u+e*l*u)*S,t[8]=_*S,t[9]=(m*f*r-h*x*r-m*n*u+e*x*u+h*n*g-e*f*g)*S,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*g+e*a*g)*S,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*u-e*a*u)*S,t[12]=b*S,t[13]=(h*x*s-m*f*s+m*n*d-e*x*d-h*n*p+e*f*p)*S,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*p-e*a*p)*S,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*d+e*a*d)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,m=r*f,x=o*h,p=o*f,g=a*f,M=l*c,y=l*h,_=l*f,b=n.x,A=n.y,S=n.z;return s[0]=(1-(x+g))*b,s[1]=(u+_)*b,s[2]=(m-y)*b,s[3]=0,s[4]=(u-_)*A,s[5]=(1-(d+g))*A,s[6]=(p+M)*A,s[7]=0,s[8]=(m+y)*S,s[9]=(p-M)*S,s[10]=(1-(d+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),a=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ln.copy(this);let c=1/r,h=1/o,f=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=f,Ln.elements[9]*=f,Ln.elements[10]*=f,e.setFromRotationMatrix(Ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=hi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),u,m;if(a===hi)u=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===wa)u=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),d=(e+t)*c,u=(n+s)*h,m,x;if(a===hi)m=(o+r)*f,x=-2*f;else if(a===wa)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new I,Ln=new Bt,Gg=new I(0,0,0),Wg=new I(1,1,1),Li=new I,Yo=new I,cn=new I,$u=new Bt,qu=new sn,Ta=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $u.makeRotationFromQuaternion(t),this.setFromRotationMatrix($u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qu.setFromEuler(this),this.setFromQuaternion(qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ta.DEFAULT_ORDER="XYZ";Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xg=0,Ku=new I,Fs=new sn,si=new Bt,$o=new I,Ur=new I,Yg=new I,$g=new sn,ju=new I(1,0,0),Zu=new I(0,1,0),Ju=new I(0,0,1),qg={type:"added"},Kg={type:"removed"},de=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=_n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Ta,n=new sn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new $t}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis(Zu,t)}rotateZ(t){return this.rotateOnAxis(Ju,t)}translateOnAxis(t,e){return Ku.copy(t).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis(Zu,t)}translateZ(t){return this.translateOnAxis(Ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$o.copy(t):$o.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Ur,$o,this.up):si.lookAt($o,Ur,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(si),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(qg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kg)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Yg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,$g,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};de.DEFAULT_UP=new I(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;In=new I,ri=new I,ic=new I,oi=new I,Bs=new I,ks=new I,Qu=new I,sc=new I,rc=new I,oc=new I,qo=!1,qs=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ri.subVectors(n,e),ic.subVectors(t,e);let o=In.dot(In),a=In.dot(ri),l=In.dot(ic),c=ri.dot(ri),h=ri.dot(ic),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getUV(t,e,n,s,r,o,a,l){return qo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),qo=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ri.subVectors(t,e),In.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),In.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return qo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),qo=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Bs.subVectors(s,n),ks.subVectors(r,n),sc.subVectors(t,n);let l=Bs.dot(sc),c=ks.dot(sc);if(l<=0&&c<=0)return e.copy(n);rc.subVectors(t,s);let h=Bs.dot(rc),f=ks.dot(rc);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Bs,o);oc.subVectors(t,r);let u=Bs.dot(oc),m=ks.dot(oc);if(m>=0&&u<=m)return e.copy(r);let x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(ks,a);let p=h*m-u*f;if(p<=0&&f-h>=0&&u-m>=0)return Qu.subVectors(r,s),a=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(Qu,a);let g=1/(p+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(Bs,o).addScaledVector(ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Ko={h:0,s:0,l:0};Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=yh(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ac(o,r,t+1/3),this.g=ac(o,r,t),this.b=ac(o,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oe){let n=up[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}copyLinearToSRGB(t){return this.r=Kl(t.r),this.g=Kl(t.g),this.b=Kl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oe){return se.fromWorkingColorSpace(ze.copy(this),t),Math.round(be(ze.r*255,0,255))*65536+Math.round(be(ze.g*255,0,255))*256+Math.round(be(ze.b*255,0,255))}getHexString(t=oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(ze.copy(this),e);let n=ze.r,s=ze.g,r=ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=oe){se.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,s=ze.b;return t!==oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(Ko);let n=zr(Ii.h,Ko.h,e),s=zr(Ii.s,Ko.s,e),r=zr(Ii.l,Ko.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Tt;Tt.NAMES=up;jg=0,dn=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=_n(),this.name="",this.type="Material",this.blending=Js,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=Ec,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ec&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},on=class extends dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Jd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ve=new I,jo=new mt,Se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rc&&(t.usage=this.usage),t}},Ra=class extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Ca=class extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Ue=class extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zg=0,xn=new Bt,lc=new de,zs=new I,hn=new rn,Dr=new rn,Ie=new I,Fe=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=_n(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fp(t)?Ca:Ra)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ue(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(hn.min,Dr.min),hn.expandByPoint(Ie),Ie.addVectors(hn.max,Dr.max),hn.expandByPoint(Ie)):(hn.expandByPoint(Dr.min),hn.expandByPoint(Dr.max))}hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(t,c),Ie.add(zs)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<a;w++)c[w]=new I,h[w]=new I;let f=new I,d=new I,u=new I,m=new mt,x=new mt,p=new mt,g=new I,M=new I;function y(w,D,X){f.fromArray(s,w*3),d.fromArray(s,D*3),u.fromArray(s,X*3),m.fromArray(o,w*2),x.fromArray(o,D*2),p.fromArray(o,X*2),d.sub(f),u.sub(f),x.sub(m),p.sub(m);let nt=1/(x.x*p.y-p.x*x.y);isFinite(nt)&&(g.copy(d).multiplyScalar(p.y).addScaledVector(u,-x.y).multiplyScalar(nt),M.copy(u).multiplyScalar(x.x).addScaledVector(d,-p.x).multiplyScalar(nt),c[w].add(g),c[D].add(g),c[X].add(g),h[w].add(M),h[D].add(M),h[X].add(M))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let w=0,D=_.length;w<D;++w){let X=_[w],nt=X.start,L=X.count;for(let T=nt,P=nt+L;T<P;T+=3)y(n[T+0],n[T+1],n[T+2])}let b=new I,A=new I,S=new I,O=new I;function v(w){S.fromArray(r,w*3),O.copy(S);let D=c[w];b.copy(D),b.sub(S.multiplyScalar(S.dot(D))).normalize(),A.crossVectors(O,D);let nt=A.dot(h[w])<0?-1:1;l[w*4]=b.x,l[w*4+1]=b.y,l[w*4+2]=b.z,l[w*4+3]=nt}for(let w=0,D=_.length;w<D;++w){let X=_[w],nt=X.start,L=X.count;for(let T=nt,P=nt+L;T<P;T+=3)v(n[T+0]),v(n[T+1]),v(n[T+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,f=new I;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let g=0;g<h;g++)d[m++]=c[u++]}return new Se(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},td=new Bt,is=new ui,Zo=new un,ed=new I,Hs=new I,Vs=new I,Gs=new I,cc=new I,Jo=new I,Qo=new mt,ta=new mt,ea=new mt,nd=new I,id=new I,sd=new I,na=new I,ia=new I,Dt=class extends de{constructor(t=new Fe,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Jo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(cc.fromBufferAttribute(f,t),o?Jo.addScaledVector(cc,h):Jo.addScaledVector(cc.sub(e),h))}e.add(Jo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(Zo.containsPoint(is.origin)===!1&&(is.intersectSphere(Zo,ed)===null||is.origin.distanceToSquared(ed)>(t.far-t.near)**2))&&(td.copy(r).invert(),is.copy(t.ray).applyMatrix4(td),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],M=Math.max(p.start,u.start),y=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let _=M,b=y;_<b;_+=3){let A=a.getX(_),S=a.getX(_+1),O=a.getX(_+2);s=sa(this,g,t,n,c,h,f,A,S,O),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){let M=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);s=sa(this,o,t,n,c,h,f,M,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],M=Math.max(p.start,u.start),y=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let _=M,b=y;_<b;_+=3){let A=_,S=_+1,O=_+2;s=sa(this,g,t,n,c,h,f,A,S,O),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){let M=p,y=p+1,_=p+2;s=sa(this,o,t,n,c,h,f,M,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};Ze=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(f,2));function m(x,p,g,M,y,_,b,A,S,O,v){let w=_/S,D=b/O,X=_/2,nt=b/2,L=A/2,T=S+1,P=O+1,z=0,F=0,B=new I;for(let G=0;G<P;G++){let V=G*D-nt;for(let j=0;j<T;j++){let k=j*w-X;B[x]=k*M,B[p]=V*y,B[g]=L,c.push(B.x,B.y,B.z),B[x]=0,B[p]=0,B[g]=A>0?1:-1,h.push(B.x,B.y,B.z),f.push(j/S),f.push(1-G/O),z+=1}}for(let G=0;G<O;G++)for(let V=0;V<S;V++){let j=d+V+T*G,k=d+V+T*(G+1),U=d+(V+1)+T*(G+1),$=d+(V+1)+T*G;l.push(j,k,$),l.push(k,U,$),F+=6}a.addGroup(u,F,v),u+=F,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};tx={clone:or,merge:qe},ex=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ex,this.fragmentShader=nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=Qg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Pa=class extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_e=class extends Pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ws=-90,Xs=1,Uc=class extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _e(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new _e(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let o=new _e(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let a=new _e(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let l=new _e(Ws,Xs,t,e);l.layers=this.layers,this.add(l);let c=new _e(Ws,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},La=class extends Oe{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:er,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dc=class extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Hr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===hs?oe:Mn),this.texture=new La(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ke}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Ni});r.uniforms.tEquirect.value=e;let o=new Dt(s,r),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Ke),new Uc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},hc=new I,ix=new I,sx=new $t,je=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hc.subVectors(n,e).cross(ix.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(hc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sx.getNormalMatrix(t),s=this.coplanarPoint(hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new un,ra=new I,jr=class{constructor(t=new je,e=new je,n=new je,s=new je,r=new je,o=new je){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],u=s[8],m=s[9],x=s[10],p=s[11],g=s[12],M=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,p-u,_-g).normalize(),n[1].setComponents(l+r,d+c,p+u,_+g).normalize(),n[2].setComponents(l+o,d+h,p+m,_+M).normalize(),n[3].setComponents(l-o,d-h,p-m,_-M).normalize(),n[4].setComponents(l-a,d-f,p-x,_-y).normalize(),e===hi)n[5].setComponents(l+a,d+f,p+x,_+y).normalize();else if(e===wa)n[5].setComponents(a,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ra.x=s.normal.x>0?t.max.x:t.min.x,ra.y=s.normal.y>0?t.max.y:t.min.y,ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};pi=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let M=g*d-o;for(let y=0;y<c;y++){let _=y*f-r;m.push(_,-M,0),x.push(0,0,1),p.push(y/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let y=M+c*g,_=M+c*(g+1),b=M+1+c*(g+1),A=M+1+c*g;u.push(y,_,A),u.push(_,b,A)}this.setIndex(u),this.setAttribute("position",new Ue(m,3)),this.setAttribute("normal",new Ue(x,3)),this.setAttribute("uv",new Ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ax=`#ifdef USE_ALPHAHASH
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
#endif`,lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ux=`#ifdef USE_AOMAP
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
#endif`,dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,px=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mx=`#ifdef USE_IRIDESCENCE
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
#endif`,_x=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Rx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Cx=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Px=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Lx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fx=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Bx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$x=`#ifdef USE_GRADIENTMAP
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
}`,qx=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jx=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,Qx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ny=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,ry=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,oy=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ay=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ly=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,uy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,py=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,my=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gy=`#if defined( USE_POINTS_UV )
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
#endif`,xy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,My=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_y=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,vy=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,by=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ry=`#ifdef USE_NORMALMAP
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
#endif`,Cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ny=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Oy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,By=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ky=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Vy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Wy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yy=`#ifdef USE_SKINNING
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
#endif`,$y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,Ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jy=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qy=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,t1=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o1=`uniform sampler2D t2D;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,u1=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,d1=`#define DISTANCE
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
}`,p1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,y1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,M1=`#include <common>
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
}`,_1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,v1=`#define LAMBERT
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
}`,w1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,b1=`#define MATCAP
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
}`,S1=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,E1=`#define NORMAL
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
}`,A1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,T1=`#define PHONG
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
}`,R1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,C1=`#define STANDARD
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
}`,P1=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,L1=`#define TOON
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
}`,I1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,U1=`uniform float size;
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
}`,D1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,N1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,O1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,F1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,B1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ht={alphahash_fragment:ox,alphahash_pars_fragment:ax,alphamap_fragment:lx,alphamap_pars_fragment:cx,alphatest_fragment:hx,alphatest_pars_fragment:fx,aomap_fragment:ux,aomap_pars_fragment:dx,batching_pars_vertex:px,batching_vertex:mx,begin_vertex:gx,beginnormal_vertex:xx,bsdfs:yx,iridescence_fragment:Mx,bumpmap_pars_fragment:_x,clipping_planes_fragment:vx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:bx,clipping_planes_vertex:Sx,color_fragment:Ex,color_pars_fragment:Ax,color_pars_vertex:Tx,color_vertex:Rx,common:Cx,cube_uv_reflection_fragment:Px,defaultnormal_vertex:Lx,displacementmap_pars_vertex:Ix,displacementmap_vertex:Ux,emissivemap_fragment:Dx,emissivemap_pars_fragment:Nx,colorspace_fragment:Ox,colorspace_pars_fragment:Fx,envmap_fragment:Bx,envmap_common_pars_fragment:kx,envmap_pars_fragment:zx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:Qx,envmap_vertex:Vx,fog_vertex:Gx,fog_pars_vertex:Wx,fog_fragment:Xx,fog_pars_fragment:Yx,gradientmap_pars_fragment:$x,lightmap_fragment:qx,lightmap_pars_fragment:Kx,lights_lambert_fragment:jx,lights_lambert_pars_fragment:Zx,lights_pars_begin:Jx,lights_toon_fragment:ty,lights_toon_pars_fragment:ey,lights_phong_fragment:ny,lights_phong_pars_fragment:iy,lights_physical_fragment:sy,lights_physical_pars_fragment:ry,lights_fragment_begin:oy,lights_fragment_maps:ay,lights_fragment_end:ly,logdepthbuf_fragment:cy,logdepthbuf_pars_fragment:hy,logdepthbuf_pars_vertex:fy,logdepthbuf_vertex:uy,map_fragment:dy,map_pars_fragment:py,map_particle_fragment:my,map_particle_pars_fragment:gy,metalnessmap_fragment:xy,metalnessmap_pars_fragment:yy,morphcolor_vertex:My,morphnormal_vertex:_y,morphtarget_pars_vertex:vy,morphtarget_vertex:wy,normal_fragment_begin:by,normal_fragment_maps:Sy,normal_pars_fragment:Ey,normal_pars_vertex:Ay,normal_vertex:Ty,normalmap_pars_fragment:Ry,clearcoat_normal_fragment_begin:Cy,clearcoat_normal_fragment_maps:Py,clearcoat_pars_fragment:Ly,iridescence_pars_fragment:Iy,opaque_fragment:Uy,packing:Dy,premultiplied_alpha_fragment:Ny,project_vertex:Oy,dithering_fragment:Fy,dithering_pars_fragment:By,roughnessmap_fragment:ky,roughnessmap_pars_fragment:zy,shadowmap_pars_fragment:Hy,shadowmap_pars_vertex:Vy,shadowmap_vertex:Gy,shadowmask_pars_fragment:Wy,skinbase_vertex:Xy,skinning_pars_vertex:Yy,skinning_vertex:$y,skinnormal_vertex:qy,specularmap_fragment:Ky,specularmap_pars_fragment:jy,tonemapping_fragment:Zy,tonemapping_pars_fragment:Jy,transmission_fragment:Qy,transmission_pars_fragment:t1,uv_pars_fragment:e1,uv_pars_vertex:n1,uv_vertex:i1,worldpos_vertex:s1,background_vert:r1,background_frag:o1,backgroundCube_vert:a1,backgroundCube_frag:l1,cube_vert:c1,cube_frag:h1,depth_vert:f1,depth_frag:u1,distanceRGBA_vert:d1,distanceRGBA_frag:p1,equirect_vert:m1,equirect_frag:g1,linedashed_vert:x1,linedashed_frag:y1,meshbasic_vert:M1,meshbasic_frag:_1,meshlambert_vert:v1,meshlambert_frag:w1,meshmatcap_vert:b1,meshmatcap_frag:S1,meshnormal_vert:E1,meshnormal_frag:A1,meshphong_vert:T1,meshphong_frag:R1,meshphysical_vert:C1,meshphysical_frag:P1,meshtoon_vert:L1,meshtoon_frag:I1,points_vert:U1,points_frag:D1,shadow_vert:N1,shadow_frag:O1,sprite_vert:F1,sprite_frag:B1},yt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},kn={basic:{uniforms:qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:qe([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:qe([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:qe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:qe([yt.points,yt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:qe([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:qe([yt.common,yt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:qe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:qe([yt.sprite,yt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:qe([yt.common,yt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:qe([yt.lights,yt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};kn.physical={uniforms:qe([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};oa={r:0,b:0,g:0};ar=class extends Pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ks=4,rd=[.125,.215,.35,.446,.526,.582],as=20,fc=new ar,od=new Tt,uc=null,dc=0,pc=0,rs=(1+Math.sqrt(5))/2,Ys=1/rs,ad=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,rs,Ys),new I(0,rs,-Ys),new I(Ys,0,rs),new I(-Ys,0,rs),new I(rs,Ys,0),new I(-rs,Ys,0)],ki=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uc,dc,pc),t.scissorTest=!1,aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:$r,format:yn,colorSpace:Ee,depthBuffer:!1},s=ld(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=X1(r)),this._blurMaterial=Y1(r,t,e)}return s}_compileMaterial(t){let e=new Dt(this._lodPlanes[0],t);this._renderer.compile(e,fc)}_sceneToCubeUV(t,e,n,s){let a=new _e(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(od),h.toneMapping=Oi,h.autoClear=!1;let u=new on({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),m=new Dt(new Ze,u),x=!1,p=t.background;p?p.isColor&&(u.color.copy(p),t.background=null,x=!0):(u.color.copy(od),x=!0);for(let g=0;g<6;g++){let M=g%3;M===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):M===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let y=this._cubeSize;aa(s,M*y,g>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===er||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;aa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,fc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ad[(s-1)%ad.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Dt(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*as-1),x=r/m,p=isFinite(r)?1+Math.floor(h*x):as;p>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${as}`);let g=[],M=0;for(let S=0;S<as;++S){let O=S/x,v=Math.exp(-O*O/2);g.push(v),S===0?M+=v:S<p&&(M+=2*v)}for(let S=0;S<g.length;S++)g[S]=g[S]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let _=this._sizeLods[s],b=3*_*(s>y-Ks?s-y+Ks:0),A=4*(this._cubeSize-_);aa(e,b,A,3*_,2*_),l.setRenderTarget(e),l.render(f,fc)}};Ia=class extends Oe{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:cs,h!==cs&&h!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=Ui),n===void 0&&h===ir&&(n=ls),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:we,this.minFilter=l!==void 0?l:we,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mp=new Oe,gp=new Ia(1,1);gp.compareFunction=hp;xp=new Aa,yp=new Ic,Mp=new La,fd=[],ud=[],dd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);Nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vM(e.type)}},Oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=HM(e.type)}},Fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);VM(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};GM=37297,WM=0;QM=/^[ \t]*#include +<([\w\d./]+)>/gm;t_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);n_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;h_=0,kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zc(t),e.set(t,n)),n}},zc=class{constructor(t){this.id=h_++,this.code=t,this.usedTimes=0}};x_=0;Hc=class extends dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vc=class extends dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;Gc=class extends _e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ne=class extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}},T_={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wc=class extends Vn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,x=e.getContextAttributes(),p=null,g=null,M=[],y=[],_=new mt,b=null,A=new _e;A.layers.enable(1),A.viewport=new ce;let S=new _e;S.layers.enable(2),S.viewport=new ce;let O=[A,S],v=new Gc;v.layers.enable(1),v.layers.enable(2);let w=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let U=M[k];return U===void 0&&(U=new Vr,M[k]=U),U.getTargetRaySpace()},this.getControllerGrip=function(k){let U=M[k];return U===void 0&&(U=new Vr,M[k]=U),U.getGripSpace()},this.getHand=function(k){let U=M[k];return U===void 0&&(U=new Vr,M[k]=U),U.getHandSpace()};function X(k){let U=y.indexOf(k.inputSource);if(U===-1)return;let $=M[U];$!==void 0&&($.update(k.inputSource,k.frame,c||o),$.dispatchEvent({type:k.type,data:k.inputSource}))}function nt(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",L);for(let k=0;k<M.length;k++){let U=y[k];U!==null&&(y[k]=null,M[k].disconnect(U))}w=null,D=null,t.setRenderTarget(p),u=null,d=null,f=null,s=null,g=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let U={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,U),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),g=new fi(u.framebufferWidth,u.framebufferHeight,{format:yn,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let U=null,$=null,Z=null;x.depth&&(Z=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,U=x.stencil?ir:cs,$=x.stencil?ls:Ui);let K={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(K),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),g=new fi(d.textureWidth,d.textureHeight,{format:yn,type:Fi,depthTexture:new Ia(d.textureWidth,d.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let st=t.properties.get(g);st.__ignoreDepthValues=d.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(k){for(let U=0;U<k.removed.length;U++){let $=k.removed[U],Z=y.indexOf($);Z>=0&&(y[Z]=null,M[Z].disconnect($))}for(let U=0;U<k.added.length;U++){let $=k.added[U],Z=y.indexOf($);if(Z===-1){for(let st=0;st<M.length;st++)if(st>=y.length){y.push($),Z=st;break}else if(y[st]===null){y[st]=$,Z=st;break}if(Z===-1)break}let K=M[Z];K&&K.connect($)}}let T=new I,P=new I;function z(k,U,$){T.setFromMatrixPosition(U.matrixWorld),P.setFromMatrixPosition($.matrixWorld);let Z=T.distanceTo(P),K=U.projectionMatrix.elements,st=$.projectionMatrix.elements,ut=K[14]/(K[10]-1),ft=K[14]/(K[10]+1),wt=(K[9]+1)/K[5],Y=(K[9]-1)/K[5],te=(K[8]-1)/K[0],bt=(st[8]+1)/st[0],_t=ut*te,Mt=ut*bt,le=Z/(-te+bt),Lt=le*-te;U.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Lt),k.translateZ(le),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();let C=ut+le,E=ft+le,J=_t-Lt,ct=Mt+(Z-Lt),at=wt*ft/E*C,lt=Y*ft/E*C;k.projectionMatrix.makePerspective(J,ct,at,lt,C,E),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function F(k,U){U===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(U.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;v.near=S.near=A.near=k.near,v.far=S.far=A.far=k.far,(w!==v.near||D!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,D=v.far);let U=k.parent,$=v.cameras;F(v,U);for(let Z=0;Z<$.length;Z++)F($[Z],U);$.length===2?z(v,A,S):v.projectionMatrix.copy(A.projectionMatrix),B(k,v,U)};function B(k,U,$){$===null?k.matrix.copy(U.matrixWorld):(k.matrix.copy($.matrixWorld),k.matrix.invert(),k.matrix.multiply(U.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(U.projectionMatrix),k.projectionMatrixInverse.copy(U.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=rr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=k)};let G=null;function V(k,U){if(h=U.getViewerPose(c||o),m=U,h!==null){let $=h.views;u!==null&&(t.setRenderTargetFramebuffer(g,u.framebuffer),t.setRenderTarget(g));let Z=!1;$.length!==v.cameras.length&&(v.cameras.length=0,Z=!0);for(let K=0;K<$.length;K++){let st=$[K],ut=null;if(u!==null)ut=u.getViewport(st);else{let wt=f.getViewSubImage(d,st);ut=wt.viewport,K===0&&(t.setRenderTargetTextures(g,wt.colorTexture,d.ignoreDepthValues?void 0:wt.depthStencilTexture),t.setRenderTarget(g))}let ft=O[K];ft===void 0&&(ft=new _e,ft.layers.enable(K),ft.viewport=new ce,O[K]=ft),ft.matrix.fromArray(st.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(st.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(ut.x,ut.y,ut.width,ut.height),K===0&&(v.matrix.copy(ft.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Z===!0&&v.cameras.push(ft)}}for(let $=0;$<M.length;$++){let Z=y[$],K=M[$];Z!==null&&K!==void 0&&K.update(Z,U,c||o)}G&&G(k,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),m=null}let j=new pp;j.setAnimationLoop(V),this.setAnimationLoop=function(k){G=k},this.dispose=function(){}}};us=class{constructor(t={}){let{canvas:e=Bg(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let u=new Uint32Array(4),m=new Int32Array(4),x=null,p=null,g=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=oe,this._useLegacyLights=!1,this.toneMapping=Oi,this.toneMappingExposure=1;let y=this,_=!1,b=0,A=0,S=null,O=-1,v=null,w=new ce,D=new ce,X=null,nt=new Tt(0),L=0,T=e.width,P=e.height,z=1,F=null,B=null,G=new ce(0,0,T,P),V=new ce(0,0,T,P),j=!1,k=new jr,U=!1,$=!1,Z=null,K=new Bt,st=new mt,ut=new I,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function wt(){return S===null?z:1}let Y=n;function te(R,q){for(let tt=0;tt<R.length;tt++){let et=R[tt],Q=e.getContext(et,q);if(Q!==null)return Q}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ph}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",H,!1),e.addEventListener("webglcontextcreationerror",dt,!1),Y===null){let q=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&q.shift(),Y=te(q,R),Y===null)throw te(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Y instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Y.getShaderPrecisionFormat===void 0&&(Y.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let bt,_t,Mt,le,Lt,C,E,J,ct,at,lt,At,vt,Et,Ut,kt,ot,Kt,N,rt,xt,ht,Rt,Xt;function jt(){bt=new q1(Y),_t=new V1(Y,bt,t),bt.init(_t),ht=new A_(Y,bt,_t),Mt=new S_(Y,bt,_t),le=new Z1(Y),Lt=new u_,C=new E_(Y,bt,Mt,Lt,_t,ht,le),E=new W1(y),J=new $1(y),ct=new rx(Y,_t),Rt=new z1(Y,bt,ct,_t),at=new K1(Y,ct,le,Rt),lt=new eM(Y,at,ct,le),N=new tM(Y,_t,C),kt=new G1(Lt),At=new f_(y,E,J,bt,_t,Rt,kt),vt=new R_(y,Lt),Et=new p_,Ut=new __(bt,_t),Kt=new k1(y,E,J,Mt,lt,d,l),ot=new b_(y,lt,_t),Xt=new C_(Y,le,_t,Mt),rt=new H1(Y,bt,le,_t),xt=new j1(Y,bt,le,_t),le.programs=At.programs,y.capabilities=_t,y.extensions=bt,y.properties=Lt,y.renderLists=Et,y.shadowMap=ot,y.state=Mt,y.info=le}jt();let Vt=new Wc(y,Y);this.xr=Vt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let R=bt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=bt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(T,P,!1))},this.getSize=function(R){return R.set(T,P)},this.setSize=function(R,q,tt=!0){if(Vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=R,P=q,e.width=Math.floor(R*z),e.height=Math.floor(q*z),tt===!0&&(e.style.width=R+"px",e.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(T*z,P*z).floor()},this.setDrawingBufferSize=function(R,q,tt){T=R,P=q,z=tt,e.width=Math.floor(R*tt),e.height=Math.floor(q*tt),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(G)},this.setViewport=function(R,q,tt,et){R.isVector4?G.set(R.x,R.y,R.z,R.w):G.set(R,q,tt,et),Mt.viewport(w.copy(G).multiplyScalar(z).floor())},this.getScissor=function(R){return R.copy(V)},this.setScissor=function(R,q,tt,et){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,q,tt,et),Mt.scissor(D.copy(V).multiplyScalar(z).floor())},this.getScissorTest=function(){return j},this.setScissorTest=function(R){Mt.setScissorTest(j=R)},this.setOpaqueSort=function(R){F=R},this.setTransparentSort=function(R){B=R},this.getClearColor=function(R){return R.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor.apply(Kt,arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha.apply(Kt,arguments)},this.clear=function(R=!0,q=!0,tt=!0){let et=0;if(R){let Q=!1;if(S!==null){let St=S.texture.format;Q=St===rp||St===sp||St===ip}if(Q){let St=S.texture.type,Pt=St===Fi||St===Ui||St===gh||St===ls||St===ep||St===np,Nt=Kt.getClearColor(),Ot=Kt.getClearAlpha(),Gt=Nt.r,Ft=Nt.g,zt=Nt.b;Pt?(u[0]=Gt,u[1]=Ft,u[2]=zt,u[3]=Ot,Y.clearBufferuiv(Y.COLOR,0,u)):(m[0]=Gt,m[1]=Ft,m[2]=zt,m[3]=Ot,Y.clearBufferiv(Y.COLOR,0,m))}else et|=Y.COLOR_BUFFER_BIT}q&&(et|=Y.DEPTH_BUFFER_BIT),tt&&(et|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",H,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Et.dispose(),Ut.dispose(),Lt.dispose(),E.dispose(),J.dispose(),lt.dispose(),Rt.dispose(),Xt.dispose(),At.dispose(),Vt.dispose(),Vt.removeEventListener("sessionstart",Xe),Vt.removeEventListener("sessionend",he),Z&&(Z.dispose(),Z=null),Ye.stop()};function gt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let R=le.autoReset,q=ot.enabled,tt=ot.autoUpdate,et=ot.needsUpdate,Q=ot.type;jt(),le.autoReset=R,ot.enabled=q,ot.autoUpdate=tt,ot.needsUpdate=et,ot.type=Q}function dt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pt(R){let q=R.target;q.removeEventListener("dispose",pt),It(q)}function It(R){Ct(R),Lt.remove(R)}function Ct(R){let q=Lt.get(R).programs;q!==void 0&&(q.forEach(function(tt){At.releaseProgram(tt)}),R.isShaderMaterial&&At.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,tt,et,Q,St){q===null&&(q=ft);let Pt=Q.isMesh&&Q.matrixWorld.determinant()<0,Nt=m0(R,q,tt,et,Q);Mt.setMaterial(et,Pt);let Ot=tt.index,Gt=1;if(et.wireframe===!0){if(Ot=at.getWireframeAttribute(tt),Ot===void 0)return;Gt=2}let Ft=tt.drawRange,zt=tt.attributes.position,Me=Ft.start*Gt,ln=(Ft.start+Ft.count)*Gt;St!==null&&(Me=Math.max(Me,St.start*Gt),ln=Math.min(ln,(St.start+St.count)*Gt)),Ot!==null?(Me=Math.max(Me,0),ln=Math.min(ln,Ot.count)):zt!=null&&(Me=Math.max(Me,0),ln=Math.min(ln,zt.count));let Le=ln-Me;if(Le<0||Le===1/0)return;Rt.setup(Q,et,Nt,tt,Ot);let ei,me=rt;if(Ot!==null&&(ei=ct.get(Ot),me=xt,me.setIndex(ei)),Q.isMesh)et.wireframe===!0?(Mt.setLineWidth(et.wireframeLinewidth*wt()),me.setMode(Y.LINES)):me.setMode(Y.TRIANGLES);else if(Q.isLine){let Yt=et.linewidth;Yt===void 0&&(Yt=1),Mt.setLineWidth(Yt*wt()),Q.isLineSegments?me.setMode(Y.LINES):Q.isLineLoop?me.setMode(Y.LINE_LOOP):me.setMode(Y.LINE_STRIP)}else Q.isPoints?me.setMode(Y.POINTS):Q.isSprite&&me.setMode(Y.TRIANGLES);if(Q.isBatchedMesh)me.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else if(Q.isInstancedMesh)me.renderInstances(Me,Le,Q.count);else if(tt.isInstancedBufferGeometry){let Yt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Fl=Math.min(tt.instanceCount,Yt);me.renderInstances(Me,Le,Fl)}else me.render(Me,Le)};function ee(R,q,tt){R.transparent===!0&&R.side===Un&&R.forceSinglePass===!1?(R.side=He,R.needsUpdate=!0,Bo(R,q,tt),R.side=Hn,R.needsUpdate=!0,Bo(R,q,tt),R.side=Un):Bo(R,q,tt)}this.compile=function(R,q,tt=null){tt===null&&(tt=R),p=Ut.get(tt),p.init(),M.push(p),tt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),R!==tt&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),p.setupLights(y._useLegacyLights);let et=new Set;return R.traverse(function(Q){let St=Q.material;if(St)if(Array.isArray(St))for(let Pt=0;Pt<St.length;Pt++){let Nt=St[Pt];ee(Nt,tt,Q),et.add(Nt)}else ee(St,tt,Q),et.add(St)}),M.pop(),p=null,et},this.compileAsync=function(R,q,tt=null){let et=this.compile(R,q,tt);return new Promise(Q=>{function St(){if(et.forEach(function(Pt){Lt.get(Pt).currentProgram.isReady()&&et.delete(Pt)}),et.size===0){Q(R);return}setTimeout(St,10)}bt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ie=null;function Pe(R){ie&&ie(R)}function Xe(){Ye.stop()}function he(){Ye.start()}let Ye=new pp;Ye.setAnimationLoop(Pe),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(R){ie=R,Vt.setAnimationLoop(R),R===null?Ye.stop():Ye.start()},Vt.addEventListener("sessionstart",Xe),Vt.addEventListener("sessionend",he),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Vt.enabled===!0&&Vt.isPresenting===!0&&(Vt.cameraAutoUpdate===!0&&Vt.updateCamera(q),q=Vt.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,q,S),p=Ut.get(R,M.length),p.init(),M.push(p),K.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k.setFromProjectionMatrix(K),$=this.localClippingEnabled,U=kt.init(this.clippingPlanes,$),x=Et.get(R,g.length),x.init(),g.push(x),Bn(R,q,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(F,B),this.info.render.frame++,U===!0&&kt.beginShadows();let tt=p.state.shadowsArray;if(ot.render(tt,R,q),U===!0&&kt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Kt.render(x,R),p.setupLights(y._useLegacyLights),q.isArrayCamera){let et=q.cameras;for(let Q=0,St=et.length;Q<St;Q++){let Pt=et[Q];Yf(x,R,Pt,Pt.viewport)}}else Yf(x,R,q);S!==null&&(C.updateMultisampleRenderTarget(S),C.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(y,R,q),Rt.resetDefaultState(),O=-1,v=null,M.pop(),M.length>0?p=M[M.length-1]:p=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function Bn(R,q,tt,et){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)tt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||k.intersectsSprite(R)){et&&ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(K);let Pt=lt.update(R),Nt=R.material;Nt.visible&&x.push(R,Pt,Nt,tt,ut.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||k.intersectsObject(R))){let Pt=lt.update(R),Nt=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ut.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),ut.copy(Pt.boundingSphere.center)),ut.applyMatrix4(R.matrixWorld).applyMatrix4(K)),Array.isArray(Nt)){let Ot=Pt.groups;for(let Gt=0,Ft=Ot.length;Gt<Ft;Gt++){let zt=Ot[Gt],Me=Nt[zt.materialIndex];Me&&Me.visible&&x.push(R,Pt,Me,tt,ut.z,zt)}}else Nt.visible&&x.push(R,Pt,Nt,tt,ut.z,null)}}let St=R.children;for(let Pt=0,Nt=St.length;Pt<Nt;Pt++)Bn(St[Pt],q,tt,et)}function Yf(R,q,tt,et){let Q=R.opaque,St=R.transmissive,Pt=R.transparent;p.setupLightsView(tt),U===!0&&kt.setGlobalState(y.clippingPlanes,tt),St.length>0&&p0(Q,St,q,tt),et&&Mt.viewport(w.copy(et)),Q.length>0&&Fo(Q,q,tt),St.length>0&&Fo(St,q,tt),Pt.length>0&&Fo(Pt,q,tt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function p0(R,q,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;let St=_t.isWebGL2;Z===null&&(Z=new fi(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")?$r:Fi,minFilter:Bi,samples:St?4:0})),y.getDrawingBufferSize(st),St?Z.setSize(st.x,st.y):Z.setSize(ba(st.x),ba(st.y));let Pt=y.getRenderTarget();y.setRenderTarget(Z),y.getClearColor(nt),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear();let Nt=y.toneMapping;y.toneMapping=Oi,Fo(R,tt,et),C.updateMultisampleRenderTarget(Z),C.updateRenderTargetMipmap(Z);let Ot=!1;for(let Gt=0,Ft=q.length;Gt<Ft;Gt++){let zt=q[Gt],Me=zt.object,ln=zt.geometry,Le=zt.material,ei=zt.group;if(Le.side===Un&&Me.layers.test(et.layers)){let me=Le.side;Le.side=He,Le.needsUpdate=!0,$f(Me,tt,et,ln,Le,ei),Le.side=me,Le.needsUpdate=!0,Ot=!0}}Ot===!0&&(C.updateMultisampleRenderTarget(Z),C.updateRenderTargetMipmap(Z)),y.setRenderTarget(Pt),y.setClearColor(nt,L),y.toneMapping=Nt}function Fo(R,q,tt){let et=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,St=R.length;Q<St;Q++){let Pt=R[Q],Nt=Pt.object,Ot=Pt.geometry,Gt=et===null?Pt.material:et,Ft=Pt.group;Nt.layers.test(tt.layers)&&$f(Nt,q,tt,Ot,Gt,Ft)}}function $f(R,q,tt,et,Q,St){R.onBeforeRender(y,q,tt,et,Q,St),R.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(y,q,tt,et,R,St),Q.transparent===!0&&Q.side===Un&&Q.forceSinglePass===!1?(Q.side=He,Q.needsUpdate=!0,y.renderBufferDirect(tt,q,et,Q,R,St),Q.side=Hn,Q.needsUpdate=!0,y.renderBufferDirect(tt,q,et,Q,R,St),Q.side=Un):y.renderBufferDirect(tt,q,et,Q,R,St),R.onAfterRender(y,q,tt,et,Q,St)}function Bo(R,q,tt){q.isScene!==!0&&(q=ft);let et=Lt.get(R),Q=p.state.lights,St=p.state.shadowsArray,Pt=Q.state.version,Nt=At.getParameters(R,Q.state,St,q,tt),Ot=At.getProgramCacheKey(Nt),Gt=et.programs;et.environment=R.isMeshStandardMaterial?q.environment:null,et.fog=q.fog,et.envMap=(R.isMeshStandardMaterial?J:E).get(R.envMap||et.environment),Gt===void 0&&(R.addEventListener("dispose",pt),Gt=new Map,et.programs=Gt);let Ft=Gt.get(Ot);if(Ft!==void 0){if(et.currentProgram===Ft&&et.lightsStateVersion===Pt)return Kf(R,Nt),Ft}else Nt.uniforms=At.getUniforms(R),R.onBuild(tt,Nt,y),R.onBeforeCompile(Nt,y),Ft=At.acquireProgram(Nt,Ot),Gt.set(Ot,Ft),et.uniforms=Nt.uniforms;let zt=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=kt.uniform),Kf(R,Nt),et.needsLights=x0(R),et.lightsStateVersion=Pt,et.needsLights&&(zt.ambientLightColor.value=Q.state.ambient,zt.lightProbe.value=Q.state.probe,zt.directionalLights.value=Q.state.directional,zt.directionalLightShadows.value=Q.state.directionalShadow,zt.spotLights.value=Q.state.spot,zt.spotLightShadows.value=Q.state.spotShadow,zt.rectAreaLights.value=Q.state.rectArea,zt.ltc_1.value=Q.state.rectAreaLTC1,zt.ltc_2.value=Q.state.rectAreaLTC2,zt.pointLights.value=Q.state.point,zt.pointLightShadows.value=Q.state.pointShadow,zt.hemisphereLights.value=Q.state.hemi,zt.directionalShadowMap.value=Q.state.directionalShadowMap,zt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,zt.spotShadowMap.value=Q.state.spotShadowMap,zt.spotLightMatrix.value=Q.state.spotLightMatrix,zt.spotLightMap.value=Q.state.spotLightMap,zt.pointShadowMap.value=Q.state.pointShadowMap,zt.pointShadowMatrix.value=Q.state.pointShadowMatrix),et.currentProgram=Ft,et.uniformsList=null,Ft}function qf(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=tr.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Kf(R,q){let tt=Lt.get(R);tt.outputColorSpace=q.outputColorSpace,tt.batching=q.batching,tt.instancing=q.instancing,tt.instancingColor=q.instancingColor,tt.skinning=q.skinning,tt.morphTargets=q.morphTargets,tt.morphNormals=q.morphNormals,tt.morphColors=q.morphColors,tt.morphTargetsCount=q.morphTargetsCount,tt.numClippingPlanes=q.numClippingPlanes,tt.numIntersection=q.numClipIntersection,tt.vertexAlphas=q.vertexAlphas,tt.vertexTangents=q.vertexTangents,tt.toneMapping=q.toneMapping}function m0(R,q,tt,et,Q){q.isScene!==!0&&(q=ft),C.resetTextureUnits();let St=q.fog,Pt=et.isMeshStandardMaterial?q.environment:null,Nt=S===null?y.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Ee,Ot=(et.isMeshStandardMaterial?J:E).get(et.envMap||Pt),Gt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Ft=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),zt=!!tt.morphAttributes.position,Me=!!tt.morphAttributes.normal,ln=!!tt.morphAttributes.color,Le=Oi;et.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Le=y.toneMapping);let ei=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,me=ei!==void 0?ei.length:0,Yt=Lt.get(et),Fl=p.state.lights;if(U===!0&&($===!0||R!==v)){let gn=R===v&&et.id===O;kt.setState(et,R,gn)}let ye=!1;et.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Fl.state.version||Yt.outputColorSpace!==Nt||Q.isBatchedMesh&&Yt.batching===!1||!Q.isBatchedMesh&&Yt.batching===!0||Q.isInstancedMesh&&Yt.instancing===!1||!Q.isInstancedMesh&&Yt.instancing===!0||Q.isSkinnedMesh&&Yt.skinning===!1||!Q.isSkinnedMesh&&Yt.skinning===!0||Q.isInstancedMesh&&Yt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Yt.instancingColor===!1&&Q.instanceColor!==null||Yt.envMap!==Ot||et.fog===!0&&Yt.fog!==St||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==kt.numPlanes||Yt.numIntersection!==kt.numIntersection)||Yt.vertexAlphas!==Gt||Yt.vertexTangents!==Ft||Yt.morphTargets!==zt||Yt.morphNormals!==Me||Yt.morphColors!==ln||Yt.toneMapping!==Le||_t.isWebGL2===!0&&Yt.morphTargetsCount!==me)&&(ye=!0):(ye=!0,Yt.__version=et.version);let Qi=Yt.currentProgram;ye===!0&&(Qi=Bo(et,q,Q));let jf=!1,Pr=!1,Bl=!1,Be=Qi.getUniforms(),ts=Yt.uniforms;if(Mt.useProgram(Qi.program)&&(jf=!0,Pr=!0,Bl=!0),et.id!==O&&(O=et.id,Pr=!0),jf||v!==R){Be.setValue(Y,"projectionMatrix",R.projectionMatrix),Be.setValue(Y,"viewMatrix",R.matrixWorldInverse);let gn=Be.map.cameraPosition;gn!==void 0&&gn.setValue(Y,ut.setFromMatrixPosition(R.matrixWorld)),_t.logarithmicDepthBuffer&&Be.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Be.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,Pr=!0,Bl=!0)}if(Q.isSkinnedMesh){Be.setOptional(Y,Q,"bindMatrix"),Be.setOptional(Y,Q,"bindMatrixInverse");let gn=Q.skeleton;gn&&(_t.floatVertexTextures?(gn.boneTexture===null&&gn.computeBoneTexture(),Be.setValue(Y,"boneTexture",gn.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Q.isBatchedMesh&&(Be.setOptional(Y,Q,"batchingTexture"),Be.setValue(Y,"batchingTexture",Q._matricesTexture,C));let kl=tt.morphAttributes;if((kl.position!==void 0||kl.normal!==void 0||kl.color!==void 0&&_t.isWebGL2===!0)&&N.update(Q,tt,Qi),(Pr||Yt.receiveShadow!==Q.receiveShadow)&&(Yt.receiveShadow=Q.receiveShadow,Be.setValue(Y,"receiveShadow",Q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(ts.envMap.value=Ot,ts.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),Pr&&(Be.setValue(Y,"toneMappingExposure",y.toneMappingExposure),Yt.needsLights&&g0(ts,Bl),St&&et.fog===!0&&vt.refreshFogUniforms(ts,St),vt.refreshMaterialUniforms(ts,et,z,P,Z),tr.upload(Y,qf(Yt),ts,C)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(tr.upload(Y,qf(Yt),ts,C),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Be.setValue(Y,"center",Q.center),Be.setValue(Y,"modelViewMatrix",Q.modelViewMatrix),Be.setValue(Y,"normalMatrix",Q.normalMatrix),Be.setValue(Y,"modelMatrix",Q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let gn=et.uniformsGroups;for(let zl=0,y0=gn.length;zl<y0;zl++)if(_t.isWebGL2){let Zf=gn[zl];Xt.update(Zf,Qi),Xt.bind(Zf,Qi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Qi}function g0(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function x0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,q,tt){Lt.get(R.texture).__webglTexture=q,Lt.get(R.depthTexture).__webglTexture=tt;let et=Lt.get(R);et.__hasExternalTextures=!0,et.__hasExternalTextures&&(et.__autoAllocateDepthBuffer=tt===void 0,et.__autoAllocateDepthBuffer||bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,q){let tt=Lt.get(R);tt.__webglFramebuffer=q,tt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,tt=0){S=R,b=q,A=tt;let et=!0,Q=null,St=!1,Pt=!1;if(R){let Ot=Lt.get(R);Ot.__useDefaultFramebuffer!==void 0?(Mt.bindFramebuffer(Y.FRAMEBUFFER,null),et=!1):Ot.__webglFramebuffer===void 0?C.setupRenderTarget(R):Ot.__hasExternalTextures&&C.rebindTextures(R,Lt.get(R.texture).__webglTexture,Lt.get(R.depthTexture).__webglTexture);let Gt=R.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Pt=!0);let Ft=Lt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ft[q])?Q=Ft[q][tt]:Q=Ft[q],St=!0):_t.isWebGL2&&R.samples>0&&C.useMultisampledRTT(R)===!1?Q=Lt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ft)?Q=Ft[tt]:Q=Ft,w.copy(R.viewport),D.copy(R.scissor),X=R.scissorTest}else w.copy(G).multiplyScalar(z).floor(),D.copy(V).multiplyScalar(z).floor(),X=j;if(Mt.bindFramebuffer(Y.FRAMEBUFFER,Q)&&_t.drawBuffers&&et&&Mt.drawBuffers(R,Q),Mt.viewport(w),Mt.scissor(D),Mt.setScissorTest(X),St){let Ot=Lt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ot.__webglTexture,tt)}else if(Pt){let Ot=Lt.get(R.texture),Gt=q||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ot.__webglTexture,tt||0,Gt)}O=-1},this.readRenderTargetPixels=function(R,q,tt,et,Q,St,Pt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt){Mt.bindFramebuffer(Y.FRAMEBUFFER,Nt);try{let Ot=R.texture,Gt=Ot.format,Ft=Ot.type;if(Gt!==yn&&ht.convert(Gt)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let zt=Ft===$r&&(bt.has("EXT_color_buffer_half_float")||_t.isWebGL2&&bt.has("EXT_color_buffer_float"));if(Ft!==Fi&&ht.convert(Ft)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ft===ci&&(_t.isWebGL2||bt.has("OES_texture_float")||bt.has("WEBGL_color_buffer_float")))&&!zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-et&&tt>=0&&tt<=R.height-Q&&Y.readPixels(q,tt,et,Q,ht.convert(Gt),ht.convert(Ft),St)}finally{let Ot=S!==null?Lt.get(S).__webglFramebuffer:null;Mt.bindFramebuffer(Y.FRAMEBUFFER,Ot)}}},this.copyFramebufferToTexture=function(R,q,tt=0){let et=Math.pow(2,-tt),Q=Math.floor(q.image.width*et),St=Math.floor(q.image.height*et);C.setTexture2D(q,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,tt,0,0,R.x,R.y,Q,St),Mt.unbindTexture()},this.copyTextureToTexture=function(R,q,tt,et=0){let Q=q.image.width,St=q.image.height,Pt=ht.convert(tt.format),Nt=ht.convert(tt.type);C.setTexture2D(tt,0),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,tt.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,tt.unpackAlignment),q.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,et,R.x,R.y,Q,St,Pt,Nt,q.image.data):q.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,et,R.x,R.y,q.mipmaps[0].width,q.mipmaps[0].height,Pt,q.mipmaps[0].data):Y.texSubImage2D(Y.TEXTURE_2D,et,R.x,R.y,Pt,Nt,q.image),et===0&&tt.generateMipmaps&&Y.generateMipmap(Y.TEXTURE_2D),Mt.unbindTexture()},this.copyTextureToTexture3D=function(R,q,tt,et,Q=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let St=R.max.x-R.min.x+1,Pt=R.max.y-R.min.y+1,Nt=R.max.z-R.min.z+1,Ot=ht.convert(et.format),Gt=ht.convert(et.type),Ft;if(et.isData3DTexture)C.setTexture3D(et,0),Ft=Y.TEXTURE_3D;else if(et.isDataArrayTexture||et.isCompressedArrayTexture)C.setTexture2DArray(et,0),Ft=Y.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,et.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,et.unpackAlignment);let zt=Y.getParameter(Y.UNPACK_ROW_LENGTH),Me=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),ln=Y.getParameter(Y.UNPACK_SKIP_PIXELS),Le=Y.getParameter(Y.UNPACK_SKIP_ROWS),ei=Y.getParameter(Y.UNPACK_SKIP_IMAGES),me=tt.isCompressedTexture?tt.mipmaps[Q]:tt.image;Y.pixelStorei(Y.UNPACK_ROW_LENGTH,me.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,me.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,R.min.x),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,R.min.y),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,R.min.z),tt.isDataTexture||tt.isData3DTexture?Y.texSubImage3D(Ft,Q,q.x,q.y,q.z,St,Pt,Nt,Ot,Gt,me.data):tt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Y.compressedTexSubImage3D(Ft,Q,q.x,q.y,q.z,St,Pt,Nt,Ot,me.data)):Y.texSubImage3D(Ft,Q,q.x,q.y,q.z,St,Pt,Nt,Ot,Gt,me),Y.pixelStorei(Y.UNPACK_ROW_LENGTH,zt),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Me),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,ln),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Le),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,ei),Q===0&&et.generateMipmaps&&Y.generateMipmap(Ft),Mt.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),Mt.unbindTexture()},this.resetState=function(){b=0,A=0,S=null,Mt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===xh?"display-p3":"srgb",e.unpackColorSpace=se.workingColorSpace===Za?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===oe?hs:lp}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===hs?oe:Ee}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Xc=class extends us{};Xc.prototype.isWebGL1Renderer=!0;zi=class extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Zr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$e=new I,Jr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ad=new I,Td=new ce,Rd=new ce,P_=new I,Cd=new Bt,la=new I,gc=new un,Pd=new Bt,xc=new ui,Ua=class extends Dt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fu,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new rn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,la),this.boundingBox.expandByPoint(la)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new un),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,la),this.boundingSphere.expandByPoint(la)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gc.copy(this.boundingSphere),gc.applyMatrix4(s),t.ray.intersectsSphere(gc)!==!1&&(Pd.copy(s).invert(),xc.copy(t.ray).applyMatrix4(Pd),!(this.boundingBox!==null&&xc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,xc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===fu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Td.fromBufferAttribute(s.attributes.skinIndex,t),Rd.fromBufferAttribute(s.attributes.skinWeight,t),Ad.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Rd.getComponent(r);if(o!==0){let a=Td.getComponent(r);Cd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(P_.copy(Ad).applyMatrix4(Cd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}},Qr=class extends de{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yc=class extends Oe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=we,h=we,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ld=new Bt,L_=new Bt,Da=class i{constructor(t=[],e=[]){this.uuid=_n(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Bt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Bt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:L_;Ld.multiplyMatrices(a,e[r]),Ld.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Yc(e,t,t,yn,ci);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Qr),this.bones.push(o),this.boneInverses.push(new Bt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},ds=class extends Se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new Bt,Id=new Bt,ca=[],Ud=new rn,I_=new Bt,Nr=new Dt,Or=new un,Na=class extends Dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,I_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Ud.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(Ud)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Or.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Id.multiplyMatrices(n,$s),Nr.matrixWorld=Id,Nr.raycast(t,ca);for(let o=0,a=ca.length;o<a;o++){let l=ca[o];l.instanceId=r,l.object=this,e.push(l)}ca.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},ps=class extends dn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Dd=new I,Nd=new I,Od=new Bt,yc=new ui,ha=new un,mi=class extends de{constructor(t=new Fe,e=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Dd.fromBufferAttribute(e,s-1),Nd.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Dd.distanceTo(Nd);t.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,t.ray.intersectsSphere(ha)===!1)return;Od.copy(s).invert(),yc.copy(t.ray).applyMatrix4(Od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new I,h=new I,f=new I,d=new I,u=this.isLineSegments?2:1,m=n.index,p=n.attributes.position;if(m!==null){let g=Math.max(0,o.start),M=Math.min(m.count,o.start+o.count);for(let y=g,_=M-1;y<_;y+=u){let b=m.getX(y),A=m.getX(y+1);if(c.fromBufferAttribute(p,b),h.fromBufferAttribute(p,A),yc.distanceSqToSegment(c,h,d,f)>l)continue;d.applyMatrix4(this.matrixWorld);let O=t.ray.origin.distanceTo(d);O<t.near||O>t.far||e.push({distance:O,point:f.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let g=Math.max(0,o.start),M=Math.min(p.count,o.start+o.count);for(let y=g,_=M-1;y<_;y+=u){if(c.fromBufferAttribute(p,y),h.fromBufferAttribute(p,y+1),yc.distanceSqToSegment(c,h,d,f)>l)continue;d.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(d);A<t.near||A>t.far||e.push({distance:A,point:f.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Fd=new I,Bd=new I,Oa=class extends mi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Fd.fromBufferAttribute(e,s),Bd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fd.distanceTo(Bd);t.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fa=class extends mi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},to=class extends dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kd=new Bt,$c=new ui,fa=new un,ua=new I,Ba=class extends de{constructor(t=new Fe,e=new to){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,t.ray.intersectsSphere(fa)===!1)return;kd.copy(s).invert(),$c.copy(t.ray).applyMatrix4(kd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=d,x=u;m<x;m++){let p=c.getX(m);ua.fromBufferAttribute(f,p),zd(ua,p,l,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let m=d,x=u;m<x;m++)ua.fromBufferAttribute(f,m),zd(ua,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ms=class extends Oe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new mt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],o=[],a=new I,l=new Bt;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(be(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(be(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},eo=class extends vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let n=e||new mt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qc=class extends eo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};da=new I,Mc=new _h,_c=new _h,vc=new _h,Kc=class extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(da.subVectors(s[0],s[1]).add(s[0]),c=da);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(da.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=da),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Mc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,x,p),_c.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,x,p),vc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Mc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),_c.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),vc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Mc.calc(l),_c.calc(l),vc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};ka=class extends vn{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jc=class extends vn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y),Wr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},za=class extends vn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zc=class extends vn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends vn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jc=class extends vn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y),Gr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Hd(a,l.x,c.x,h.x,f.x),Hd(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Vd=Object.freeze({__proto__:null,ArcCurve:qc,CatmullRomCurve3:Kc,CubicBezierCurve:ka,CubicBezierCurve3:jc,EllipseCurve:eo,LineCurve:za,LineCurve3:Zc,QuadraticBezierCurve:Ha,QuadraticBezierCurve3:Jc,SplineCurve:Va}),Qc=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Vd[s.type]().fromJSON(s))}return this}},Ga=class extends Qc{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new za(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ha(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ka(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Va(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new eo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gi=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,x=[],p=n/2,g=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(u,2));function M(){let _=new I,b=new I,A=0,S=(e-t)/n;for(let O=0;O<=r;O++){let v=[],w=O/r,D=w*(e-t)+t;for(let X=0;X<=s;X++){let nt=X/s,L=nt*l+a,T=Math.sin(L),P=Math.cos(L);b.x=D*T,b.y=-w*n+p,b.z=D*P,f.push(b.x,b.y,b.z),_.set(T,S,P).normalize(),d.push(_.x,_.y,_.z),u.push(nt,1-w),v.push(m++)}x.push(v)}for(let O=0;O<s;O++)for(let v=0;v<r;v++){let w=x[v][O],D=x[v+1][O],X=x[v+1][O+1],nt=x[v][O+1];h.push(w,D,nt),h.push(D,X,nt),A+=6}c.addGroup(g,A,0),g+=A}function y(_){let b=m,A=new mt,S=new I,O=0,v=_===!0?t:e,w=_===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,p*w,0),d.push(0,w,0),u.push(.5,.5),m++;let D=m;for(let X=0;X<=s;X++){let L=X/s*l+a,T=Math.cos(L),P=Math.sin(L);S.x=v*P,S.y=p*w,S.z=v*T,f.push(S.x,S.y,S.z),d.push(0,w,0),A.x=T*.5+.5,A.y=P*.5*w+.5,u.push(A.x,A.y),m++}for(let X=0;X<s;X++){let nt=b+X,L=D+X;_===!0?h.push(L,L+1,nt):h.push(L+1,L,nt),O+=3}c.addGroup(g,O,_===!0?1:2),g+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},no=class extends Ga{constructor(t){super(t),this.uuid=_n(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ga().fromJSON(s))}return this}},z_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_p(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,d,u;if(n&&(r=X_(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)f=i[m],d=i[m+1],f<a&&(a=f),d<l&&(l=d),f>c&&(c=f),d>h&&(h=d);u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return io(r,o,e,a,l,u,0),o}};Xr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Wd(t),Xd(n,t);let o=t.length;e.forEach(Wd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Xd(n,e[l]);let a=z_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Wa=class i extends Fe{constructor(t=new no([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(r,3)),this.setAttribute("uv",new Ue(o,2));function c(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,m=d.holes;Xr.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,g=m.length;p<g;p++){let M=m[p];Xr.isClockWise(M)===!0&&(m[p]=M.reverse())}let x=Xr.triangulateShape(u,m);for(let p=0,g=m.length;p<g;p++){let M=m[p];u=u.concat(M)}for(let p=0,g=u.length;p<g;p++){let M=u[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,g=x.length;p<g;p++){let M=x[p],y=M[0]+f,_=M[1]+f,b=M[2]+f;n.push(y,_,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return iv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};Zt=class extends dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cp,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wn=class extends Zt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};Hi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nh=class extends Hi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bu:r=t,a=2*e-n;break;case ku:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bu:o=t,l=2*n-e;break;case ku:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,M=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-u)*p+(1.5+u)*x+.5*m,_=u*p-u*x;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+M*o[c+b]+y*o[l+b]+_*o[f+b];return r}},ih=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},sh=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ga(e,this.TimeBufferType),this.values=ga(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ga(t.times,Array),values:ga(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sr:e=this.InterpolantFactoryMethodDiscrete;break;case fs:e=this.InterpolantFactoryMethodLinear;break;case $l:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return fs;case this.InterpolantFactoryMethodSmooth:return $l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&sv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$l,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[d+m]||x!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=fs;Vi=class extends bn{};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=sr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;Xa=class extends bn{};Xa.prototype.ValueTypeName="color";xi=class extends bn{};xi.prototype.ValueTypeName="number";rh=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Gn=class extends bn{InterpolantFactoryMethodLinear(t){return new rh(this.times,this.values,this.getValueSize(),t)}};Gn.prototype.ValueTypeName="quaternion";Gn.prototype.DefaultInterpolation=fs;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;Gi=class extends bn{};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=sr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;yi=class extends bn{};yi.prototype.ValueTypeName="vector";Ya=class{constructor(t,e=-1,n,s=dg){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=_n(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(av(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=rv(l);l=Yd(l,1,h),c=Yd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new xi(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let f=h[1],d=s[f];d||(s[f]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,d,u,m,x){if(u.length!==0){let p=[],g=[];bp(u,p,g,m),p.length!==0&&x.push(new f(d,p,g))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let f=0;f<c.length;f++){let d=c[f].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let u={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)u[d[m].morphTargets[x]]=-1;for(let x in u){let p=[],g=[];for(let M=0;M!==d[m].morphTargets.length;++M){let y=d[m];p.push(y.time),g.push(y.morphTarget===x?1:0)}s.push(new xi(".morphTargetInfluence["+x+"]",p,g))}l=u.length*o}else{let u=".bones["+e[f].name+"]";n(yi,u+".position",d,"pos",s),n(Gn,u+".quaternion",d,"rot",s),n(yi,u+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Di={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},oh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null}}},lv=new oh,Mi=class{constructor(t){this.manager=t!==void 0?t:lv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";ai={},ah=class extends Error{constructor(t,e){super(t),this.response=e}},oo=class extends Mi{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Di.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ai[t]!==void 0){ai[t].push({onLoad:e,onProgress:n,onError:s});return}ai[t]=[],ai[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ai[t],f=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),u=d?parseInt(d):0,m=u!==0,x=0,p=new ReadableStream({start(g){M();function M(){f.read().then(({done:y,value:_})=>{if(y)g.close();else{x+=_.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:u});for(let A=0,S=h.length;A<S;A++){let O=h[A];O.onProgress&&O.onProgress(b)}g.enqueue(_),M()}})}}});return new Response(p)}else throw new ah(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,u=new TextDecoder(d);return c.arrayBuffer().then(m=>u.decode(m))}}}).then(c=>{Di.add(t,c);let h=ai[t];delete ai[t];for(let f=0,d=h.length;f<d;f++){let u=h[f];u.onLoad&&u.onLoad(c)}}).catch(c=>{let h=ai[t];if(h===void 0)throw this.manager.itemError(t),c;delete ai[t];for(let f=0,d=h.length;f<d;f++){let u=h[f];u.onError&&u.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}},lh=class extends Mi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Di.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=qr("img");function l(){h(),Di.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}},lr=class extends Mi{constructor(t){super(t)}load(t,e,n,s){let r=new Oe,o=new lh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},cr=class extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},hr=class extends cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wc=new Bt,$d=new I,qd=new I,ao=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;$d.setFromMatrixPosition(t.matrixWorld),e.position.copy($d),qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qd),e.updateMatrixWorld(),wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ch=class extends ao{constructor(){super(new _e(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=rr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},$a=class extends cr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ch}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Kd=new Bt,Fr=new I,bc=new I,hh=class extends ao{constructor(){super(new _e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fr),bc.copy(n.position),bc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(bc),n.updateMatrixWorld(),s.makeTranslation(-Fr.x,-Fr.y,-Fr.z),Kd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kd)}},fr=class extends cr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},fh=class extends ao{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wi=class extends cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new fh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Xi=class{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},qa=class extends Mi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Di.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Di.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Di.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Di.add(t,l),r.manager.itemStart(t)}},vh="\\[\\]\\.:\\/",cv=new RegExp("["+vh+"]","g"),wh="[^"+vh+"]",hv="[^"+vh.replace("\\.","")+"]",fv=/((?:WC+[\/:])*)/.source.replace("WC",wh),uv=/(WCOD+)?/.source.replace("WCOD",hv),dv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),pv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),mv=new RegExp("^"+fv+uv+dv+pv+"$"),gv=["material","materials","bones","map"],uh=class{constructor(t,e,n){let s=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cv,"")}static parseTrackName(t){let e=mv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=uh;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Gw=new Float32Array(1),ur=class{constructor(t,e,n=0,s=1/0){this.ray=new ui(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return dh(t,this,n,e),n.sort(jd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)dh(t[s],this,n,e);return n.sort(jd),n}};lo=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ph}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ph)});var Sp,Sh,Ep,tl,Ap,xv,pr,Eh=re(()=>{Wn();Sp={type:"change"},Sh={type:"start"},Ep={type:"end"},tl=new ui,Ap=new je,xv=Math.cos(70*Je.DEG2RAD),pr=class extends Vn{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xs.ROTATE,MIDDLE:xs.DOLLY,RIGHT:xs.PAN},this.touches={ONE:ys.ROTATE,TWO:ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(N){N.addEventListener("keydown",lt),this._domElementKeyEvents=N},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",lt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Sp),n.update(),r=s.NONE},this.update=function(){let N=new I,rt=new sn().setFromUnitVectors(t.up,new I(0,1,0)),xt=rt.clone().invert(),ht=new I,Rt=new sn,Xt=new I,jt=2*Math.PI;return function(gt=null){let H=n.object.position;N.copy(H).sub(n.target),N.applyQuaternion(rt),a.setFromVector3(N),n.autoRotate&&r===s.NONE&&D(v(gt)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let dt=n.minAzimuthAngle,pt=n.maxAzimuthAngle;isFinite(dt)&&isFinite(pt)&&(dt<-Math.PI?dt+=jt:dt>Math.PI&&(dt-=jt),pt<-Math.PI?pt+=jt:pt>Math.PI&&(pt-=jt),dt<=pt?a.theta=Math.max(dt,Math.min(pt,a.theta)):a.theta=a.theta>(dt+pt)/2?Math.max(dt,a.theta):Math.min(pt,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&A||n.object.isOrthographicCamera?a.radius=B(a.radius):a.radius=B(a.radius*c),N.setFromSpherical(a),N.applyQuaternion(xt),H.copy(n.target).add(N),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let It=!1;if(n.zoomToCursor&&A){let Ct=null;if(n.object.isPerspectiveCamera){let ee=N.length();Ct=B(ee*c);let ie=ee-Ct;n.object.position.addScaledVector(_,ie),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let ee=new I(b.x,b.y,0);ee.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),It=!0;let ie=new I(b.x,b.y,0);ie.unproject(n.object),n.object.position.sub(ie).add(ee),n.object.updateMatrixWorld(),Ct=N.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Ct!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Ct).add(n.object.position):(tl.origin.copy(n.object.position),tl.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(tl.direction))<xv?t.lookAt(n.target):(Ap.setFromNormalAndCoplanarPoint(n.object.up,n.target),tl.intersectPlane(Ap,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),It=!0);return c=1,A=!1,It||ht.distanceToSquared(n.object.position)>o||8*(1-Rt.dot(n.object.quaternion))>o||Xt.distanceToSquared(n.target)>0?(n.dispatchEvent(Sp),ht.copy(n.object.position),Rt.copy(n.object.quaternion),Xt.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Et),n.domElement.removeEventListener("pointerdown",Lt),n.domElement.removeEventListener("pointercancel",E),n.domElement.removeEventListener("wheel",at),n.domElement.removeEventListener("pointermove",C),n.domElement.removeEventListener("pointerup",E),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",lt),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new lo,l=new lo,c=1,h=new I,f=new mt,d=new mt,u=new mt,m=new mt,x=new mt,p=new mt,g=new mt,M=new mt,y=new mt,_=new I,b=new mt,A=!1,S=[],O={};function v(N){return N!==null?2*Math.PI/60*n.autoRotateSpeed*N:2*Math.PI/60/60*n.autoRotateSpeed}function w(N){let rt=Math.abs(N)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*rt)}function D(N){l.theta-=N}function X(N){l.phi-=N}let nt=function(){let N=new I;return function(xt,ht){N.setFromMatrixColumn(ht,0),N.multiplyScalar(-xt),h.add(N)}}(),L=function(){let N=new I;return function(xt,ht){n.screenSpacePanning===!0?N.setFromMatrixColumn(ht,1):(N.setFromMatrixColumn(ht,0),N.crossVectors(n.object.up,N)),N.multiplyScalar(xt),h.add(N)}}(),T=function(){let N=new I;return function(xt,ht){let Rt=n.domElement;if(n.object.isPerspectiveCamera){let Xt=n.object.position;N.copy(Xt).sub(n.target);let jt=N.length();jt*=Math.tan(n.object.fov/2*Math.PI/180),nt(2*xt*jt/Rt.clientHeight,n.object.matrix),L(2*ht*jt/Rt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(nt(xt*(n.object.right-n.object.left)/n.object.zoom/Rt.clientWidth,n.object.matrix),L(ht*(n.object.top-n.object.bottom)/n.object.zoom/Rt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function P(N){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=N:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function z(N){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=N:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function F(N,rt){if(!n.zoomToCursor)return;A=!0;let xt=n.domElement.getBoundingClientRect(),ht=N-xt.left,Rt=rt-xt.top,Xt=xt.width,jt=xt.height;b.x=ht/Xt*2-1,b.y=-(Rt/jt)*2+1,_.set(b.x,b.y,1).unproject(n.object).sub(n.object.position).normalize()}function B(N){return Math.max(n.minDistance,Math.min(n.maxDistance,N))}function G(N){f.set(N.clientX,N.clientY)}function V(N){F(N.clientX,N.clientX),g.set(N.clientX,N.clientY)}function j(N){m.set(N.clientX,N.clientY)}function k(N){d.set(N.clientX,N.clientY),u.subVectors(d,f).multiplyScalar(n.rotateSpeed);let rt=n.domElement;D(2*Math.PI*u.x/rt.clientHeight),X(2*Math.PI*u.y/rt.clientHeight),f.copy(d),n.update()}function U(N){M.set(N.clientX,N.clientY),y.subVectors(M,g),y.y>0?P(w(y.y)):y.y<0&&z(w(y.y)),g.copy(M),n.update()}function $(N){x.set(N.clientX,N.clientY),p.subVectors(x,m).multiplyScalar(n.panSpeed),T(p.x,p.y),m.copy(x),n.update()}function Z(N){F(N.clientX,N.clientY),N.deltaY<0?z(w(N.deltaY)):N.deltaY>0&&P(w(N.deltaY)),n.update()}function K(N){let rt=!1;switch(N.code){case n.keys.UP:N.ctrlKey||N.metaKey||N.shiftKey?X(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):T(0,n.keyPanSpeed),rt=!0;break;case n.keys.BOTTOM:N.ctrlKey||N.metaKey||N.shiftKey?X(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):T(0,-n.keyPanSpeed),rt=!0;break;case n.keys.LEFT:N.ctrlKey||N.metaKey||N.shiftKey?D(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):T(n.keyPanSpeed,0),rt=!0;break;case n.keys.RIGHT:N.ctrlKey||N.metaKey||N.shiftKey?D(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):T(-n.keyPanSpeed,0),rt=!0;break}rt&&(N.preventDefault(),n.update())}function st(N){if(S.length===1)f.set(N.pageX,N.pageY);else{let rt=Kt(N),xt=.5*(N.pageX+rt.x),ht=.5*(N.pageY+rt.y);f.set(xt,ht)}}function ut(N){if(S.length===1)m.set(N.pageX,N.pageY);else{let rt=Kt(N),xt=.5*(N.pageX+rt.x),ht=.5*(N.pageY+rt.y);m.set(xt,ht)}}function ft(N){let rt=Kt(N),xt=N.pageX-rt.x,ht=N.pageY-rt.y,Rt=Math.sqrt(xt*xt+ht*ht);g.set(0,Rt)}function wt(N){n.enableZoom&&ft(N),n.enablePan&&ut(N)}function Y(N){n.enableZoom&&ft(N),n.enableRotate&&st(N)}function te(N){if(S.length==1)d.set(N.pageX,N.pageY);else{let xt=Kt(N),ht=.5*(N.pageX+xt.x),Rt=.5*(N.pageY+xt.y);d.set(ht,Rt)}u.subVectors(d,f).multiplyScalar(n.rotateSpeed);let rt=n.domElement;D(2*Math.PI*u.x/rt.clientHeight),X(2*Math.PI*u.y/rt.clientHeight),f.copy(d)}function bt(N){if(S.length===1)x.set(N.pageX,N.pageY);else{let rt=Kt(N),xt=.5*(N.pageX+rt.x),ht=.5*(N.pageY+rt.y);x.set(xt,ht)}p.subVectors(x,m).multiplyScalar(n.panSpeed),T(p.x,p.y),m.copy(x)}function _t(N){let rt=Kt(N),xt=N.pageX-rt.x,ht=N.pageY-rt.y,Rt=Math.sqrt(xt*xt+ht*ht);M.set(0,Rt),y.set(0,Math.pow(M.y/g.y,n.zoomSpeed)),P(y.y),g.copy(M);let Xt=(N.pageX+rt.x)*.5,jt=(N.pageY+rt.y)*.5;F(Xt,jt)}function Mt(N){n.enableZoom&&_t(N),n.enablePan&&bt(N)}function le(N){n.enableZoom&&_t(N),n.enableRotate&&te(N)}function Lt(N){n.enabled!==!1&&(S.length===0&&(n.domElement.setPointerCapture(N.pointerId),n.domElement.addEventListener("pointermove",C),n.domElement.addEventListener("pointerup",E)),Ut(N),N.pointerType==="touch"?At(N):J(N))}function C(N){n.enabled!==!1&&(N.pointerType==="touch"?vt(N):ct(N))}function E(N){kt(N),S.length===0&&(n.domElement.releasePointerCapture(N.pointerId),n.domElement.removeEventListener("pointermove",C),n.domElement.removeEventListener("pointerup",E)),n.dispatchEvent(Ep),r=s.NONE}function J(N){let rt;switch(N.button){case 0:rt=n.mouseButtons.LEFT;break;case 1:rt=n.mouseButtons.MIDDLE;break;case 2:rt=n.mouseButtons.RIGHT;break;default:rt=-1}switch(rt){case xs.DOLLY:if(n.enableZoom===!1)return;V(N),r=s.DOLLY;break;case xs.ROTATE:if(N.ctrlKey||N.metaKey||N.shiftKey){if(n.enablePan===!1)return;j(N),r=s.PAN}else{if(n.enableRotate===!1)return;G(N),r=s.ROTATE}break;case xs.PAN:if(N.ctrlKey||N.metaKey||N.shiftKey){if(n.enableRotate===!1)return;G(N),r=s.ROTATE}else{if(n.enablePan===!1)return;j(N),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Sh)}function ct(N){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;k(N);break;case s.DOLLY:if(n.enableZoom===!1)return;U(N);break;case s.PAN:if(n.enablePan===!1)return;$(N);break}}function at(N){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(N.preventDefault(),n.dispatchEvent(Sh),Z(N),n.dispatchEvent(Ep))}function lt(N){n.enabled===!1||n.enablePan===!1||K(N)}function At(N){switch(ot(N),S.length){case 1:switch(n.touches.ONE){case ys.ROTATE:if(n.enableRotate===!1)return;st(N),r=s.TOUCH_ROTATE;break;case ys.PAN:if(n.enablePan===!1)return;ut(N),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case ys.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;wt(N),r=s.TOUCH_DOLLY_PAN;break;case ys.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Y(N),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Sh)}function vt(N){switch(ot(N),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;te(N),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;bt(N),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Mt(N),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;le(N),n.update();break;default:r=s.NONE}}function Et(N){n.enabled!==!1&&N.preventDefault()}function Ut(N){S.push(N.pointerId)}function kt(N){delete O[N.pointerId];for(let rt=0;rt<S.length;rt++)if(S[rt]==N.pointerId){S.splice(rt,1);return}}function ot(N){let rt=O[N.pointerId];rt===void 0&&(rt=new mt,O[N.pointerId]=rt),rt.set(N.pageX,N.pageY)}function Kt(N){let rt=N.pointerId===S[0]?S[1]:S[0];return O[rt]}n.domElement.addEventListener("contextmenu",Et),n.domElement.addEventListener("pointerdown",Lt),n.domElement.addEventListener("pointercancel",E),n.domElement.addEventListener("wheel",at,{passive:!1}),this.update()}}});function mr(i){let t=new on;return t.color.setScalar(i),t}var gr,Ah=re(()=>{Wn();gr=class extends zi{constructor(t=null){super();let e=new Ze;e.deleteAttribute("uv");let n=new Zt({side:He}),s=new Zt,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let o=new fr(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new Dt(e,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new Dt(e,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new Dt(e,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new Dt(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let f=new Dt(e,s);f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),this.add(f);let d=new Dt(e,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let u=new Dt(e,s);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let m=new Dt(e,mr(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);let x=new Dt(e,mr(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let p=new Dt(e,mr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let g=new Dt(e,mr(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let M=new Dt(e,mr(20));M.position.set(3.235,11.486,-12.541),M.scale.set(2.5,2,.1),this.add(M);let y=new Dt(e,mr(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function Sn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;uo.copy(t),uo[n]=0,uo.normalize();let c=.5*o/(o+a),h=1-uo.angleTo(i)/l;return Math.sign(uo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var uo,el,Tp=re(()=>{Wn();uo=new I;el=class extends Ze{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new I,l=new I,c=new I(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,u=h.length/6,m=new I,x=.5/s;for(let p=0,g=0;p<h.length;p+=3,g+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*r,h[p+1]=c.y*Math.sign(a.y)+l.y*r,h[p+2]=c.z*Math.sign(a.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/u)){case 0:m.set(1,0,0),d[g+0]=Sn(m,l,"z","y",r,n),d[g+1]=1-Sn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),d[g+0]=1-Sn(m,l,"z","y",r,n),d[g+1]=1-Sn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),d[g+0]=1-Sn(m,l,"x","z",r,t),d[g+1]=Sn(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),d[g+0]=1-Sn(m,l,"x","z",r,t),d[g+1]=1-Sn(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),d[g+0]=1-Sn(m,l,"x","y",r,t),d[g+1]=1-Sn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),d[g+0]=Sn(m,l,"x","y",r,t),d[g+1]=1-Sn(m,l,"y","x",r,e);break}}}});function Th(i,t){if(t===ap)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===fo||t===ja){let e=i.getIndex();if(e===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===fo)for(let o=1;o<=n;o++)s.push(e.getX(0)),s.push(e.getX(o)),s.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(e.getX(o)),s.push(e.getX(o+1)),s.push(e.getX(o+2))):(s.push(e.getX(o+2)),s.push(e.getX(o+1)),s.push(e.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}var Rp=re(()=>{Wn()});function yv(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function vv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),i.DefaultMaterial}function Ms(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function $i(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function wv(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let f=t[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let f=t[c];if(n){let d=f.POSITION!==void 0?e.getDependency("accessor",f.POSITION):i.attributes.position;o.push(d)}if(s){let d=f.NORMAL!==void 0?e.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=f.COLOR_0!==void 0?e.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function bv(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Sv(i){let t,e=i.extensions&&i.extensions[qt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Ph(e.attributes):t=i.indices+":"+Ph(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Ph(i.targets[n]);return t}function Ph(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function tf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ev(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}function Tv(i,t,e){let n=t.attributes,s=new rn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){let h=tf(xr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let d=e.json.accessors[f.POSITION],u=d.min,m=d.max;if(u!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(u[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(u[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(u[2]),Math.abs(m[2]))),d.normalized){let x=tf(xr[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new un;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Ip(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Qh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return se.workingColorSpace!==Ee&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${se.workingColorSpace}" not supported.`),$i(i,t),Tv(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?wv(i,t.targets,e):i})}var nl,qt,Lh,Ih,Uh,Dh,Nh,Oh,Fh,Bh,kh,zh,Hh,Vh,Gh,Wh,Xh,Yh,$h,Up,po,Cp,qh,Kh,jh,Zh,il,Mv,Jh,En,xr,Pp,Lp,Rh,Qh,Yi,_v,Ch,Av,ef,Dp=re(()=>{Wn();Rp();nl=class extends Mi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Dh(e)}),this.register(function(e){return new Gh(e)}),this.register(function(e){return new Wh(e)}),this.register(function(e){return new Xh(e)}),this.register(function(e){return new Oh(e)}),this.register(function(e){return new Fh(e)}),this.register(function(e){return new Bh(e)}),this.register(function(e){return new kh(e)}),this.register(function(e){return new Uh(e)}),this.register(function(e){return new zh(e)}),this.register(function(e){return new Nh(e)}),this.register(function(e){return new Vh(e)}),this.register(function(e){return new Hh(e)}),this.register(function(e){return new Lh(e)}),this.register(function(e){return new Yh(e)}),this.register(function(e){return new $h(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Xi.extractUrlBase(t);o=Xi.resolveURL(c,this.path)}else o=Xi.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new oo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Up){try{o[qt.KHR_BINARY_GLTF]=new qh(t)}catch(f){s&&s(f);return}r=JSON.parse(o[qt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ef(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(f){case qt.KHR_MATERIALS_UNLIT:o[f]=new Ih;break;case qt.KHR_DRACO_MESH_COMPRESSION:o[f]=new Kh(r,this.dracoLoader);break;case qt.KHR_TEXTURE_TRANSFORM:o[f]=new jh;break;case qt.KHR_MESH_QUANTIZATION:o[f]=new Zh;break;default:d.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};qt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Lh=class{constructor(t){this.parser=t,this.name=qt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new Tt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ee);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Wi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fr(h),c.distance=f;break;case"spot":c=new $a(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,$i(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},Ih=class{constructor(){this.name=qt.KHR_MATERIALS_UNLIT}getMaterialType(){return on}extendParams(t,e,n){let s=[];t.color=new Tt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Ee),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,oe))}return Promise.all(s)}},Uh=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},Dh=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new mt(a,a)}return Promise.all(r)}},Nh=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Oh=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new Tt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Ee)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,oe)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Fh=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Bh=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Tt().setRGB(a[0],a[1],a[2],Ee),Promise.all(r)}},kh=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},zh=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new Tt().setRGB(a[0],a[1],a[2],Ee),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,oe)),Promise.all(r)}},Hh=class{constructor(t){this.parser=t,this.name=qt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Vh=class{constructor(t){this.parser=t,this.name=qt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Gh=class{constructor(t){this.parser=t,this.name=qt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},Wh=class{constructor(t){this.parser=t,this.name=qt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Xh=class{constructor(t){this.parser=t,this.name=qt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Yh=class{constructor(t){this.name=qt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,d,s.mode,s.filter).then(function(u){return u.buffer}):o.ready.then(function(){let u=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(u),h,f,d,s.mode,s.filter),u})})}else return null}},$h=class{constructor(t){this.name=qt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==En.TRIANGLES&&c.mode!==En.TRIANGLE_STRIP&&c.mode!==En.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],d=c[0].count,u=[];for(let m of f){let x=new Bt,p=new I,g=new sn,M=new I(1,1,1),y=new Na(m.geometry,m.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,_),l.SCALE&&M.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(p,g,M));for(let _ in l)if(_==="_COLOR_0"){let b=l[_];y.instanceColor=new ds(b.array,b.itemSize,b.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,l[_]);de.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),u.push(y)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}},Up="glTF",po=12,Cp={JSON:1313821514,BIN:5130562},qh=class{constructor(t){this.name=qt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,po),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Up)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-po,r=new DataView(t,po),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Cp.JSON){let c=new Uint8Array(t,po+o,a);this.content=n.decode(c)}else if(l===Cp.BIN){let c=po+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Kh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let f=Qh[h]||h.toLowerCase();a[f]=o[h]}for(let h in t.attributes){let f=Qh[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[t.attributes[h]],u=xr[d.componentType];c[f]=u.name,l[f]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(f,d){s.decodeDracoFile(h,function(u){for(let m in u.attributes){let x=u.attributes[m],p=l[m];p!==void 0&&(x.normalized=p)}f(u)},a,c,Ee,d)})})}},jh=class{constructor(){this.name=qt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Zh=class{constructor(){this.name=qt.KHR_MESH_QUANTIZATION}},il=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-e,f=(n-e)/h,d=f*f,u=d*f,m=t*c,x=m-c,p=-2*u+3*d,g=u-d,M=1-p,y=g-d+f;for(let _=0;_!==a;_++){let b=o[x+_+a],A=o[x+_+l]*h,S=o[m+_+a],O=o[m+_]*h;r[_]=M*b+y*A+p*S+g*O}return r}},Mv=new sn,Jh=class extends il{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return Mv.fromArray(r).normalize().toArray(r),r}},En={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pp={9728:we,9729:Ke,9984:ya,9985:mh,9986:Br,9987:Bi},Lp={33071:fn,33648:Yr,10497:Dn},Rh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_v={CUBICSPLINE:void 0,LINEAR:fs,STEP:sr},Ch={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};Av=new Bt,ef=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new yv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||s&&r<98?this.textureLoader=new lr(this.options.manager):this.textureLoader=new qa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new oo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ms(r,a,s),$i(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[qt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Xi.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=Rh[s.type],a=xr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Se(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Rh[s.type],c=xr[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,d=s.byteOffset||0,u=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,p;if(u&&u!==f){let g=Math.floor(d/u),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,y=e.cache.get(M);y||(x=new c(a,g*u,s.count*u/h),y=new Zr(x,u/h),e.cache.add(M,y)),p=new Jr(y,l,d%u/h,m)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),p=new Se(x,l,m);if(s.sparse!==void 0){let g=Rh.SCALAR,M=xr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,b=new M(o[1],y,s.sparse.count*g),A=new c(o[2],_,s.sparse.count*l);a!==null&&(p=new Se(p.array.slice(),p.itemSize,p.normalized));for(let S=0,O=b.length;S<O;S++){let v=b[S];if(p.setX(v,A[S*l]),l>=2&&p.setY(v,A[S*l+1]),l>=3&&p.setZ(v,A[S*l+2]),l>=4&&p.setW(v,A[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Pp[d.magFilter]||Ke,h.minFilter=Pp[d.minFilter]||Bi,h.wrapS=Lp[d.wrapS]||Dn,h.wrapT=Lp[d.wrapT]||Dn,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());let o=s.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(f){return new Promise(function(d,u){let m=d;e.isImageBitmapLoader===!0&&(m=function(x){let p=new Oe(x);p.needsUpdate=!0,d(p)}),e.load(Xi.resolveURL(f,r.path),m,void 0,u)})}).then(function(f){return c===!0&&a.revokeObjectURL(l),f.userData.mimeType=o.mimeType||Ev(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[t]=h,h}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[qt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[qt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[qt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new to,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ps,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Zt}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},l=r.extensions||{},c=[];if(l[qt.KHR_MATERIALS_UNLIT]){let f=s[qt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,e))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Tt(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ee),a.opacity=d[3]}f.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",f.baseColorTexture,oe)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Un);let h=r.alphaMode||Ch.OPAQUE;if(h===Ch.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ch.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==on&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new mt(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==on&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==on){let f=r.emissiveFactor;a.emissive=new Tt().setRGB(f[0],f[1],f[2],Ee)}return r.emissiveTexture!==void 0&&o!==on&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,oe)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),$i(f,r),e.associations.set(f,{materials:t}),r.extensions&&Ms(s,f,r),f})}createUniqueName(t){let e=fe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[qt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Ip(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=Sv(c),f=s[h];if(f)o.push(f.promise);else{let d;c.extensions&&c.extensions[qt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Ip(new Fe,c,e),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?vv(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let u=0,m=h.length;u<m;u++){let x=h[u],p=o[u],g,M=c[u];if(p.mode===En.TRIANGLES||p.mode===En.TRIANGLE_STRIP||p.mode===En.TRIANGLE_FAN||p.mode===void 0)g=r.isSkinnedMesh===!0?new Ua(x,M):new Dt(x,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),p.mode===En.TRIANGLE_STRIP?g.geometry=Th(g.geometry,ja):p.mode===En.TRIANGLE_FAN&&(g.geometry=Th(g.geometry,fo));else if(p.mode===En.LINES)g=new Oa(x,M);else if(p.mode===En.LINE_STRIP)g=new mi(x,M);else if(p.mode===En.LINE_LOOP)g=new Fa(x,M);else if(p.mode===En.POINTS)g=new Ba(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&bv(g,r),g.name=e.createUniqueName(r.name||"mesh_"+t),$i(g,r),p.extensions&&Ms(s,g,p),e.assignFinalMaterial(g),f.push(g)}for(let u=0,m=f.length;u<m;u++)e.associations.set(f[u],{meshes:t,primitives:u});if(f.length===1)return r.extensions&&Ms(s,f[0],r),f[0];let d=new ne;r.extensions&&Ms(s,d,r),e.associations.set(d,{meshes:t});for(let u=0,m=f.length;u<m;u++)d.add(f[u]);return d})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new _e(Je.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new ar(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),$i(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let f=o[c];if(f){a.push(f);let d=new Bt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Da(a,l)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let f=0,d=s.channels.length;f<d;f++){let u=s.channels[f],m=s.samplers[u.sampler],x=u.target,p=x.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,M=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",M)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let d=f[0],u=f[1],m=f[2],x=f[3],p=f[4],g=[];for(let M=0,y=d.length;M<y;M++){let _=d[M],b=u[M],A=m[M],S=x[M],O=p[M];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let v=n._createAnimationTracks(_,b,A,S,O);if(v)for(let w=0;w<v.length;w++)g.push(v[w])}return new Ya(r,void 0,g)})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],f=c[1],d=c[2];d!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(d,Av)});for(let u=0,m=f.length;u<m;u++)h.add(f[u]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Qr:c.length>1?h=new ne:c.length===1?h=c[0]:h=new de,h!==c[0])for(let f=0,d=c.length;f<d;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=o),$i(h,r),r.extensions&&Ms(n,h,r),r.matrix!==void 0){let f=new Bt;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new ne;n.name&&(r.name=s.createUniqueName(n.name)),$i(r,n),n.extensions&&Ms(e,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,f=l.length;h<f;h++)r.add(l[h]);let c=h=>{let f=new Map;for(let[d,u]of s.associations)(d instanceof dn||d instanceof Oe)&&f.set(d,u);return h.traverse(d=>{let u=s.associations.get(d);u!=null&&f.set(d,u)}),f};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,l=[];Yi[r.path]===Yi.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Yi[r.path]){case Yi.weights:c=xi;break;case Yi.rotation:c=Gn;break;case Yi.position:case Yi.scale:c=yi;break;default:switch(n.itemSize){case 1:c=xi;break;case 2:case 3:default:c=yi;break}break}let h=s.interpolation!==void 0?_v[s.interpolation]:fs,f=this._getArrayFromAccessor(n);for(let d=0,u=l.length;d<u;d++){let m=new c(l[d]+"."+Yi[r.path],e.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=tf(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Gn?Jh:il;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function rl(i,t){let e=new Tt(i),n={};return e.getHSL(n),e.setHSL(n.h,Math.min(1,n.s*1.1),Math.min(.92,n.l*1.18)),new Zt({color:e,roughness:t?.42:.92,metalness:0,envMapIntensity:t?.8:.35})}function Jt(i,t,e,n,s=2){let r=new Dt(new el(i*it,t*it,e*it,4,Math.min(s,i/2-.1,t/2-.1,e/2-.1)*it),n);return r.castShadow=r.receiveShadow=!0,r}function Wt(i,t,e,n){return i.position.set(t*it,e*it,n*it),i}function yr(i,t,e,n,s=8){for(let r of[-1,1])for(let o of[-1,1]){let a=new Dt(new gi(1.6*it,1.1*it,n*it,12),Np);a.castShadow=!0,i.add(Wt(a,r*(t/2-s),n/2,o*(e/2-s)))}}function mo({w:i,d:t,h:e},n,s=!1){let r=new ne,o=10,a=44;e=Math.max(e,62);let l=s?Math.min(16,i*.16):Math.min(20,Math.max(12,i*.07)),c=Math.min(e*.82,64),h=Math.min(22,t*.24);yr(r,i,t,o,10),r.add(Wt(Jt(i,18,t,n,4),0,o+9,0));for(let m of[-1,1])r.add(Wt(Jt(l,c-o,t,n,6),m*(i/2-l/2),o+(c-o)/2,0));let f=i-2*l;r.add(Wt(Jt(f,e-o-14,h,n,6),0,o+14+(e-o-14)/2,-t/2+h/2));let d=s?1:Math.max(1,Math.round(f/78)),u=f/d;for(let m=0;m<d;m++){let x=-f/2+u*(m+.5);r.add(Wt(Jt(u-1.5,a-(o+18),t-h-3,n,7),x,o+18+(a-o-18)/2,h/2+1));let p=Math.max(20,(e-a)*.95),g=Wt(Jt(u-2,p,16,n,7),x,a+p/2-1,-t/2+h+7);g.rotation.x=-.12,r.add(g)}return r}function sf({w:i,d:t,h:e,round:n},s){let r=new ne,o=4,a=s.clone();if(a.roughness=.35,a.envMapIntensity=.6,n||Math.abs(i-t)<1&&i<=70){let l=new Dt(new gi(i/2*it,i/2*it,o*it,64),a);l.castShadow=l.receiveShadow=!0,r.add(Wt(l,0,e-o/2,0));let c=new Dt(new gi(i*.32*it,i*.36*it,(e-o)*it,48),a);c.castShadow=!0,r.add(Wt(c,0,(e-o)/2,0))}else r.add(Wt(Jt(i,o,t,a,1.5),0,e-o/2,0)),r.add(Wt(Jt(i*.86,(e-o)*.55,t*.8,a,1),0,(e-o)*.55/2+(e-o)*.12,0)),yr(r,i,t,e-o,6);return r}function rf({w:i,d:t,h:e},n){let s=new ne,r=8,o=n.clone();o.roughness=.55,s.add(Wt(Jt(i,e-r,t,o,1),0,r+(e-r)/2,0));let a=new Zt({color:new Tt(n.color).multiplyScalar(.82),roughness:.6}),l=Math.max(2,Math.round(i/55)),c=i/l;for(let h=0;h<l;h++)s.add(Wt(Jt(c-1.4,e-r-4,1,a,.4),-i/2+c*(h+.5),r+(e-r)/2,t/2+.4));return yr(s,i,t,r,6),s}function ol(i){return nf.has(i)||nf.set(i,Rv.loadAsync(i).then(t=>t.scene).catch(()=>null)),nf.get(i)}function al(i,{w:t,d:e,h:n}){let s=i.clone(!0);s.traverse(h=>{h.isMesh&&(h.material=h.material.clone(),h.material.metalness=0,h.material.roughness=.9,h.castShadow=h.receiveShadow=!0)});let r=new rn().setFromObject(s),o=r.getSize(new I),a=r.getCenter(new I),l=new ne;s.position.sub(a),l.add(s),l.scale.set(t*it/o.x,n*it/o.y,e*it/o.z),l.position.y=n*it/2;let c=new ne;return c.add(l),c}function go(i){let t=i.clone();return t.roughness=.5,t.envMapIntensity=.5,t}function Cv({w:i,d:t,h:e},n){let s=new ne,r=8,o=26,a=22;e=Math.max(e,70),yr(s,i,t,r,10),s.add(Wt(Jt(i,o,t,n,4),0,r+o/2,0)),s.add(Wt(Jt(i-8,a,t-14,sl,6),0,r+o+a/2-4,6)),s.add(Wt(Jt(i,e-r,10,n,4),0,r+(e-r)/2,-t/2+5));for(let l of[-1,1])s.add(Wt(Jt(Math.min(55,i*.32),12,34,sl,5),l*i*.22,r+o+a+2,-t/2+32));return s}function Pv({w:i,d:t,h:e},n){let s=new ne,r=go(n),o=6;for(let a of[-1,1])for(let l of[-1,1])s.add(Wt(Jt(o,e,o,r,1),a*(i/2-o/2),e/2,l*(t/2-o/2)));for(let a of[22,e*.58]){s.add(Wt(Jt(i,8,t,r,1),0,a,0)),s.add(Wt(Jt(i-10,16,t-10,sl,5),0,a+12,0));for(let l of[-1,1])s.add(Wt(Jt(3,20,t,r,1),l*(i/2-1.5),a+20,0))}for(let a=30;a<e*.58;a+=28)s.add(Wt(Jt(3,3,40,r,1),i/2+2,a,t/2-30));return s}function Lv({w:i,d:t,h:e}){let n=new ne;return n.add(Wt(Jt(i,e,t,sl,6),0,e/2,0)),n}function Iv({w:i,d:t,h:e,round:n},s){if(n)return Op({w:i,d:t,h:e},s);let r=new ne,o=go(s),a=4;r.add(Wt(Jt(i,a,t,o,1.5),0,e-a/2,0));for(let l of[-1,1])for(let c of[-1,1])r.add(Wt(Jt(5,e-a,5,o,1),l*(i/2-8),(e-a)/2,c*(t/2-8)));return r}function Op({w:i,h:t},e){let n=new ne,s=go(e),r=4,o=new Dt(new gi(i/2*it,i/2*it,r*it,64),s);o.castShadow=o.receiveShadow=!0,n.add(Wt(o,0,t-r/2,0));let a=new Dt(new gi(7*it,9*it,(t-r)*it,32),s);a.castShadow=!0,n.add(Wt(a,0,(t-r)/2,0));let l=new Dt(new gi(i*.25*it,i*.27*it,3*it,48),s);return l.castShadow=!0,n.add(Wt(l,0,1.5,0)),n}function Uv({w:i,d:t,h:e},n){let s=new ne,r=46;return yr(s,i,t,r-6,4),s.add(Wt(Jt(i,7,t,n,3),0,r-3.5,0)),s.add(Wt(Jt(i,e-r,6,n,3),0,r+(e-r)/2,-t/2+3)),s}function Dv({w:i,d:t,h:e},n){let s=new ne,r=go(n),o=Math.min(10,e*.12);s.add(Wt(Jt(i,e-o,t,r,1),0,o+(e-o)/2,0));let a=new Zt({color:new Tt(n.color).multiplyScalar(.85),roughness:.6}),l=e>90?3:e>50?2:1,c=Math.max(1,Math.round(i/60)),h=(e-o-4)/l,f=(i-2)/c;for(let d=0;d<l;d++)for(let u=0;u<c;u++)s.add(Wt(Jt(f-1.4,h-1.4,1,a,.4),-i/2+1+f*(u+.5),o+2+h*(d+.5),t/2+.4));return yr(s,i,t,o,5),s}function Nv({w:i,d:t,h:e},n){let s=new ne,r=go(n);s.add(Wt(Jt(i,e-4,t,r,1),0,2+(e-4)/2,0));let o=new Zt({color:new Tt(n.color).multiplyScalar(.9),roughness:.55}),a=Math.max(2,Math.round(i/50)),l=i/a;for(let c=0;c<a;c++)s.add(Wt(Jt(l-1,e-8,1.2,o,.4),-i/2+l*(c+.5),4+(e-8)/2,t/2+.6)),s.add(Wt(Jt(1.5,30,2.5,Np,.5),-i/2+l*(c+.5)+(c%2?-1:1)*(l/2-5),e*.5,t/2+2));return s}var it,Np,Xn,Rv,nf,sl,Fp,of=re(()=>{Wn();Tp();Dp();it=.01;Np=new Zt({color:"#2a2622",roughness:.5,metalness:.4}),Xn=(()=>{let i=document.createElement("canvas");i.width=512,i.height=512;let t=i.getContext("2d");for(let n=0;n<8;n++){let s=190+Math.random()*20;t.fillStyle=`rgb(${s},${s*.78|0},${s*.58|0})`,t.fillRect(0,n*64,512,64);for(let r=0;r<40;r++){t.strokeStyle=`rgba(110,75,45,${Math.random()*.12})`,t.beginPath();let o=n*64+Math.random()*64;t.moveTo(0,o),t.bezierCurveTo(170,o+4,340,o-4,512,o+2),t.stroke()}t.fillStyle="rgba(80,55,35,.35)",t.fillRect(0,n*64,512,1.5)}let e=new ms(i);return e.wrapS=e.wrapT=Dn,e.colorSpace=oe,e.anisotropy=8,e})();Rv=new nl,nf=new Map;sl=new Zt({color:"#F3F0EA",roughness:.95});Fp={sofa:(i,t)=>mo(i,t),chair:(i,t)=>mo(i,t,!0),coffee:sf,tv:rf,bed:Cv,bunk:Pv,mattress:Lv,table:Iv,round:Op,dchair:Uv,cabinet:Dv,wardrobe:Nv}});var Bp=re(()=>{});var kp=re(()=>{});var zp=re(()=>{});var Hp=re(()=>{});function af(i,t,e,n){let{cell:s,cols:r,rows:o,bits:a}=i,l=(s*e)**2/1e4,c=0,h=!1;for(let g of a)g&&c++;if(!t||!t.length)return!1;let f=a.slice();for(let g of n)for(let M=Math.max(0,Math.floor(g.y/s));M<=Math.min(o-1,Math.floor((g.y+g.h-1)/s));M++)for(let y=Math.max(0,Math.floor(g.x/s));y<=Math.min(r-1,Math.floor((g.x+g.w-1)/s));y++)f[M*r+y]=0;let d=new Int32Array((r+1)*(o+1)),u=(g,M)=>d[M*(r+1)+g];for(let g=0;g<o;g++)for(let M=0;M<r;M++)d[(g+1)*(r+1)+M+1]=u(M,g+1)+u(M+1,g)-u(M,g)+(f[g*r+M]?1:0);let m=g=>{let M=new Uint8Array(a.length);for(let y=g;y<o-g;y++)for(let _=g;_<r-g;_++)u(_+g+1,y+g+1)-u(_-g,y+g+1)-u(_+g+1,y-g)+u(_-g,y-g)===(2*g+1)**2&&(M[y*r+_]=1);return M},x=[...new Set([25,35,45,60].map(g=>Math.max(1,Math.round(g/e/s))))],p=[];for(let{cx:g,cy:M}of t)for(let y=0;y<x.length;y++){let _=x[y],b=p[y]||(p[y]=m(_)),A=Math.floor(g/s),S=Math.floor(M/s),O=-1,v=(2*_+1)**2;for(let L=Math.max(0,S-2*_);L<=Math.min(o-1,S+2*_);L++)for(let T=Math.max(0,A-2*_);T<=Math.min(r-1,A+2*_);T++)b[L*r+T]&&(T-A)**2+(L-S)**2<v&&(v=(T-A)**2+(L-S)**2,O=L*r+T);if(O<0)break;let w=[O],D=new Uint8Array(a.length),X=12/l;D[w[0]]=1;for(let L=0;L<w.length&&w.length<=X;L++){let T=w[L],P=T%r,z=T/r|0;for(let[F,B]of[[T-1,P>0],[T+1,P<r-1],[T-r,z>0],[T+r,z<o-1]])B&&!D[F]&&b[F]&&(D[F]=1,w.push(F))}if(w.length>X||w.length>.2*c){let L=300/e,T=[null,null,null,null];for(let V of n){let j=M>V.y&&M<V.y+V.h,k=g>V.x&&g<V.x+V.w,U=($,Z)=>{Z>=0&&Z<L&&(!T[$]||Z<T[$].d)&&(T[$]={d:Z,r:V})};j&&(U(0,g-V.x-V.w),U(1,V.x-g)),k&&(U(2,M-V.y-V.h),U(3,V.y-M))}if(T.filter(Boolean).length!==3)break;let[P,z,F,B]=T.map(V=>V&&V.r),G=[P?P.x+P.w:Math.max(F.x,B.x),F?F.y+F.h:Math.max(P.y,z.y),z?z.x:Math.min(F.x+F.w,B.x+B.w),B?B.y:Math.min(P.y+P.h,z.y+z.h)];if(g<=G[0]||g>=G[2]||M<=G[1]||M>=G[3]||(G[2]-G[0])*(G[3]-G[1])*e*e/1e4>12)break;for(let V=Math.ceil(G[1]/s);V<G[3]/s;V++)for(let j=Math.ceil(G[0]/s);j<G[2]/s;j++)a[V*r+j]=0;h=!0;break}if(!n.some(L=>{if(!L.swing)return!1;let T=L.w>=L.h,P=L.x+L.w/2,z=L.y+L.h/2,F=45/e;return Math.hypot(P-g,z-M)*e<150?!1:[-1,1].some(B=>{let G=Math.floor((P+(T?0:B*(L.w/2+F)))/s),V=Math.floor((z+(T?B*(L.h/2+F):0))/s);return G>=0&&V>=0&&G<r&&V<o&&D[V*r+G]})})){for(let L of w){let T=L%r,P=L/r|0;for(let z=P-_;z<=P+_;z++)for(let F=T-_;F<=T+_;F++)a[z*r+F]=0}h=!0;break}}return h}var lf=re(()=>{});var Vp=re(()=>{});var Gp=re(()=>{});var Wp=re(()=>{});var Xp=re(()=>{});var Yp=re(()=>{});function ll(i,t,e,n,s,r=0){for(let o of i||[]){let a=o.t/2+Math.max(t,r),l=o.t/2+t;for(let c=Math.max(0,Math.floor((Math.min(o.y1,o.y2)-a-l)/t));c<Math.min(n,(Math.max(o.y1,o.y2)+a+l)/t);c++)for(let h=Math.max(0,Math.floor((Math.min(o.x1,o.x2)-a-l)/t));h<Math.min(e,(Math.max(o.x1,o.x2)+a+l)/t);h++){let f=$p(o,(h+.5)*t,(c+.5)*t);f.off<=a&&f.along>=-l&&f.along<=f.L+l&&s(c*e+h)}}}var $p,qp,cl=re(()=>{Yp();$p=(i,t,e)=>{let n=Math.hypot(i.x2-i.x1,i.y2-i.y1),s=(i.x2-i.x1)/n,r=(i.y2-i.y1)/n;return{along:(t-i.x1)*s+(e-i.y1)*r,off:Math.abs((e-i.y1)*s-(t-i.x1)*r),L:n}},qp=(i,t,e,n=0)=>{let s=$p(i,t,e);return s.off<=i.t/2+n&&s.along>=-n&&s.along<=s.L+n}});var Kp=re(()=>{});var jp=re(()=>{});var Zp=re(()=>{hl()});function Jp(i,t,e,n,s){if(n<=1)return i;let r=Math.floor((n-1)/2),o=n-1-r,a=new Uint8Array(t*e),l=new Uint8Array(t*e);for(let h=0,f=t;h<t*e;h+=t,f+=t)for(let d=h;d<f;){for(;d<f&&!i[d];)d++;if(d>=f)break;let u=d;for(;d<f&&i[d];)d++;if(s)a.fill(1,Math.max(h,u-o),Math.min(f,d+r));else{let m=u===h?u:u+r,x=d===f?d:d-o;x>m&&a.fill(1,m,x)}}let c=new Int32Array(t);for(let h=0;h<=o&&h<e;h++)for(let f=0,d=h*t;f<t;f++)c[f]+=a[d+f];for(let h=0;h<e;h++){let f=h*t,d=s?1:Math.min(e-1,h+o)-Math.max(0,h-r)+1;for(let u=0;u<t;u++)c[u]>=d&&(l[f+u]=1);if(h>=r)for(let u=0,m=(h-r)*t;u<t;u++)c[u]-=a[m+u];if(h+o+1<e)for(let u=0,m=(h+o+1)*t;u<t;u++)c[u]+=a[m+u]}return l}function hf(i,t,e){let n=new Int32Array(t*e),s=[],r=[],o=0;for(let a=0;a<t*e;a++){if(!i[a]||n[a])continue;o++;let l=t,c=e,h=-1,f=-1,d=0;for(r.push(a),n[a]=o;r.length;){let u=r.pop(),m=u%t,x=u/t|0;d++,m<l&&(l=m),m>h&&(h=m),x<c&&(c=x),x>f&&(f=x),m>0&&i[u-1]&&!n[u-1]&&(n[u-1]=o,r.push(u-1)),m<t-1&&i[u+1]&&!n[u+1]&&(n[u+1]=o,r.push(u+1)),x>0&&i[u-t]&&!n[u-t]&&(n[u-t]=o,r.push(u-t)),x<e-1&&i[u+t]&&!n[u+t]&&(n[u+t]=o,r.push(u+t))}s.push({x:l,y:c,w:h-l+1,h:f-c+1,n:d})}return s}function fl(i,t,e,n=1/0){let s=new Uint8Array(t*e),r=(o,a)=>{let l=-1;for(let c=0;c<o;c++){let h=a(c);i[h]&&(l=c),l>=0&&c-l<=n&&s[h]++}l=-1;for(let c=o-1;c>=0;c--){let h=a(c);i[h]&&(l=c),l>=0&&l-c<=n&&s[h]++}};for(let o=0;o<e;o++)r(t,a=>o*t+a);for(let o=0;o<t;o++)r(e,a=>a*t+o);return s}function Qp(i,t,{w:e,h:n,thin:s,thick:r,cmPerPx:o,yard:a,sky:l,scope:c,slants:h,debug:f}){let d=Math.max(2,Math.round(s/2)),u=Math.ceil(e/d),m=Math.ceil(n/d),x=new Uint8Array(u*m);for(let T of[...i,...t])for(let P=Math.floor(T.y/d);P<=Math.floor((T.y+T.h-1)/d);P++)for(let z=Math.floor(T.x/d);z<=Math.floor((T.x+T.w-1)/d);z++)x[P*u+z]=1;ll(h,d,u,m,T=>{x[T]=1});let p=(T,P)=>c.bits[Math.min(c.rows-1,(P+.5)*d/c.B|0)*c.cols+Math.min(c.cols-1,(T+.5)*d/c.B|0)];if(c){for(let T=0;T<c.rows;T++)for(let P=0;P<c.cols;P++)if(c.bits[T*c.cols+P]===2)for(let z=Math.floor(T*c.B/d);z<=Math.min(m-1,Math.floor(((T+1)*c.B-1)/d));z++)for(let F=Math.floor(P*c.B/d);F<=Math.min(u-1,Math.floor(((P+1)*c.B-1)/d));F++)x[z*u+F]=1}let g=T=>{let P=new Uint8Array(u*m),z=[],F=V=>{!T[V]&&!P[V]&&(P[V]=1,z.push(V))};for(let V=0;V<u;V++)F(V),F((m-1)*u+V);for(let V=0;V<m;V++)F(V*u),F(V*u+u-1);for(;z.length;){let V=z.pop(),j=V%u,k=V/u|0;j>0&&F(V-1),j<u-1&&F(V+1),k>0&&F(V-u),k<m-1&&F(V+u)}let B=new Uint8Array(u*m),G=0;for(let V=0;V<B.length;V++)!P[V]&&!T[V]&&(B[V]=1,G++);return{ins:B,n:G}},M=e,y=n,_=0,b=0;for(let T of i)M=Math.min(M,T.x),y=Math.min(y,T.y),_=Math.max(_,T.x+T.w),b=Math.max(b,T.y+T.h);let A=Math.max(1,(_-M)*(b-y)/(d*d)),S=(T,P)=>{let z=fl(P,u,m);for(let V=0;V<T.ins.length;V++)!T.ins[V]&&!P[V]&&z[V]===4&&(T.ins[V]=1,T.n++);let F=fl(P,u,m,Math.round(500/o/d)),B=new Uint8Array(u*m),G=Math.ceil(150/o/d);for(let V=0;V<B.length;V++)B[V]=!T.ins[V]&&!P[V]&&F[V]>=3?1:0;for(let V=0;V<B.length;V++){if(B[V]!==1)continue;let j=[V],k=[],U=0,$=0;for(B[V]=2;j.length;){let Z=j.pop(),K=Z%u,st=Z/u|0;k.push(Z);for(let[ut,ft]of[[1,0],[-1,0],[0,1],[0,-1]]){let wt=K+ut,Y=st+ft;if(wt<0||Y<0||wt>=u||Y>=m)continue;let te=Y*u+wt;if(B[te]===1){B[te]=2,j.push(te);continue}if(B[te]!==2){$++;for(let bt=0,_t=wt,Mt=Y;bt<3&&_t>=0&&Mt>=0&&_t<u&&Mt<m&&!x[Mt*u+_t];bt++,_t+=ut,Mt+=ft)if(T.ins[Mt*u+_t]===1){U++;break}}}}if(U>=G&&U>=.4*$)for(let Z of k)T.ins[Z]=2,T.n++}for(let V=0;V<T.ins.length;V++)T.ins[V]&&(T.ins[V]=1)},O=g(x),{ins:v,n:w}=O,D="closed",X=0;if(w>=.5*A&&(S(O,x),w=O.n),w<.5*A){let T=x.slice(),P=Math.round(450/o/d);for(let k of i){let U=k.dir==="h",$=Math.floor(U?(k.y+k.h/2)/d:(k.x+k.w/2)/d),Z=Math.floor((U?k.x:k.y)/d),K=Math.floor(((U?k.x+k.w:k.y+k.h)-1)/d),st=(bt,_t=0)=>U?($+_t)*u+bt:bt*u+$+_t,ut=U?u:m,ft=U?m:u,wt=Math.ceil(r/d),Y=0,te=bt=>{for(let _t=0;_t<=wt;_t++)for(let Mt of _t?[-_t,_t]:[0])if($+Mt>=0&&$+Mt<ft&&x[st(bt,Mt)])return Y=Mt,!0;return!1};for(let bt of[-1,1]){let _t=(bt<0?Z:K)+bt,Mt=0;for(;_t>=0&&_t<ut&&Mt<=P&&x[st(_t)];)_t+=bt,Mt++;if(Mt)continue;let le=_t;for(;_t>=0&&_t<ut&&Mt<=P&&!te(_t);)_t+=bt,Mt++;if(_t>=0&&_t<ut&&Mt<=P&&Mt>0){for(let Lt=le;Lt!==_t+bt;Lt+=bt)T[st(Lt)]=1;for(let Lt=Math.min(0,Y);Lt<=Math.max(0,Y);Lt++)T[st(_t,Lt)]=T[st(_t-bt,Lt)]=1}}}let z=g(T).n,F=k=>k*o,B=k=>k.dir==="h"?[k.x,k.x+k.w]:[k.y,k.y+k.h],G=k=>k.dir==="h"?k.y:k.x,V=k=>k.dir==="h"?k.y+k.h:k.x+k.w;for(let k of i)for(let U of i){if(k===U||k.dir!==U.dir||G(k)>=G(U))continue;let $=G(U)-V(k);if(F($)<80||F($)>230)continue;let Z=B(k),K=B(U);if(!(F(Math.min(Z[1],K[1])-Math.max(Z[0],K[0]))<100))for(let st of[0,1]){if(F(Math.abs(Z[st]-K[st]))>30)continue;let ut=Math.floor((st?Math.min(Z[1],K[1])-1:Math.max(Z[0],K[0]))/d);for(let ft=Math.floor(V(k)/d)-1;ft<=Math.ceil(G(U)/d);ft++){let wt=k.dir==="h"?ft*u+ut:ut*u+ft;wt>=0&&wt<T.length&&(T[wt]=1)}}}let j=g(T);if(f&&(f.bridged=T,f.bins=j.ins,f.cols=u,f.rows=m,f.cell=d),j.n>=.5*A){if(S(j,T),z<.5*A){let k=fl(x,u,m,Math.round(1e3/o/d));for(let U=0;U<j.ins.length;U++)!j.ins[U]&&!x[U]&&k[U]>=3&&(j.ins[U]=1,j.n++)}v=j.ins,w=j.n,D="bridged"}}if(w<.5*A){D="surrounded";let T=fl(x,u,m,Math.round(1e3/o/d));v=new Uint8Array(u*m),w=0;for(let P=0;P<v.length;P++)!x[P]&&T[P]>=3&&(v[P]=1,w++);if(l){let P=Z=>Z*d*d*o*o/1e4,z=new Uint8Array(u*m),F=0;for(let Z=0;Z<m;Z++)for(let K=0;K<u;K++)v[Z*u+K]&&l.bits[Math.min(l.rows-1,(Z+.5)*d/l.B|0)*l.cols+Math.min(l.cols-1,(K+.5)*d/l.B|0)]&&(z[Z*u+K]=1);let B=hf(z,u,m).filter(Z=>P(Z.n)>=6);for(let Z of B)F+=Z.n;let G=100/o/d,V=Z=>B.some(K=>Z.x<=K.x+K.w+G&&Z.x+Z.w>=K.x-G&&Z.y<=K.y+K.h+G&&Z.y+Z.h>=K.y-G);if(F&&F<.5*w){let Z=v.slice();for(let K of hf(z,u,m))if(V(K))for(let st=K.y;st<K.y+K.h;st++)for(let ut=K.x;ut<K.x+K.w;ut++)z[st*u+ut]&&(Z[st*u+ut]=0);for(let K of hf(Z,u,m))if(P(K.n)<2&&B.some(st=>K.x>=st.x&&K.y>=st.y&&K.x+K.w<=st.x+st.w&&K.y+K.h<=st.y+st.h))for(let st=K.y;st<K.y+K.h;st++)for(let ut=K.x;ut<K.x+K.w;ut++)Z[st*u+ut]=0;v=Z,w=0;for(let K of v)w+=K}let j=new Uint8Array(u*m),k=Math.ceil(100/o/d),U=Z=>!v[Z]&&!x[Z]&&l.shut[Math.min(l.rows-1,((Z/u|0)+.5)*d/l.B|0)*l.cols+Math.min(l.cols-1,(Z%u+.5)*d/l.B|0)],$=[];for(let Z=0;Z<v.length;Z++){if(j[Z]||!U(Z))continue;let K=[],st=[Z],ut=0;for(j[Z]=1;st.length;){let ft=st.pop(),wt=ft%u;K.push(ft);for(let Y of[wt?ft-1:-1,wt<u-1?ft+1:-1,ft-u,ft+u<v.length?ft+u:-1])Y>=0&&(v[Y]?ut++:!j[Y]&&U(Y)&&(j[Y]=1,st.push(Y)))}ut>=k&&P(K.length)<15&&$.push(...K)}for(let Z of $)v[Z]=1;w+=$.length,X=$.length}}let nt=new Uint8Array(u*m);if(a){let T=(B,G)=>B>=0&&G>=0&&B<a.cols&&G<a.rows&&a.bits[G*a.cols+B],P=[],z=(B,G)=>{!x[B]&&!nt[B]&&(nt[B]=1,P.push(B,G))},F=Math.ceil(a.B/d);for(let B=0;B<a.rows;B++)for(let G=0;G<a.cols;G++){let V=Math.floor((G+.5)*a.B/d),j=Math.floor((B+.5)*a.B/d);T(G,B)&&V<u&&j<m&&z(j*u+V,F)}for(let B=0;B<P.length;B+=2){let G=P[B],V=P[B+1],j=G%u,k=G/u|0;V&&(j>0&&z(G-1,V-1),j<u-1&&z(G+1,V-1),k>0&&z(G-u,V-1),k<m-1&&z(G+u,V-1))}for(let B=0;B<v.length;B++)nt[B]&&v[B]&&(v[B]=0,w--)}for(let T of t)if(T.front){let P=T.dir==="h",z=-T.swing.side*((P?T.h:T.w)/2+2*d),F=Math.floor((T.y+T.h/2+(P?z:0))/d)*u+Math.floor((T.x+T.w/2+(P?0:z))/d);if(!v[F])continue;let B=[F],G=new Uint8Array(u*m);G[F]=1;for(let j=0;j<B.length;j++){let k=B[j],U=k%u;for(let $ of[U?k-1:-1,U<u-1?k+1:-1,k-u,k+u])$>=0&&$<v.length&&v[$]&&!G[$]&&(G[$]=1,B.push($))}if(B.length>.25*w||B.length*(d*o)**2>3e5)continue;if(t.some(j=>{let k=j.dir==="h";if(j.swing||j.user||j.pane||j.kind!=="door"||(k?j.w:j.h)*o<150)return!1;let U=(k?j.h:j.w)/2+2*d,$=Z=>Math.floor((j.y+j.h/2+(k?Z*U:0))/d)*u+Math.floor((j.x+j.w/2+(k?0:Z*U))/d);return G[$(1)]&&!v[$(-1)]||G[$(-1)]&&!v[$(1)]})){for(let j of B)v[j]=0,nt[j]=1;w-=B.length}}if(l&&l.inner)for(let T of t)for(let P of T.swing?[T.swing.side]:[1,-1]){let z=T.dir==="h",F=(z?T.w:T.h)*o;if(!T.swing&&(T.kind!=="door"||F<55||F>120))continue;let B=P*((z?T.h:T.w)/2+2*d),G=Math.floor((T.x+T.w/2+(z?0:B))/d),V=Math.floor((T.y+T.h/2+(z?B:0))/d),j=Math.floor((T.y+T.h/2-(z?B:0))/d)*u+Math.floor((T.x+T.w/2-(z?0:B))/d),k=(K,st)=>K>=0&&st>=0&&K<u&&st<m&&!v[st*u+K]&&!x[st*u+K]&&!nt[st*u+K]&&l.inner[Math.min(l.rows-1,(st+.5)*d/l.B|0)*l.cols+Math.min(l.cols-1,(K+.5)*d/l.B|0)];if(!v[j]||!k(G,V))continue;let U=(T.swing?1e5:6e4)/(d*o)**2,$=[V*u+G],Z=new Set($);for(let K=0;K<$.length&&$.length<=U;K++){let st=$[K]%u,ut=$[K]/u|0;for(let[ft,wt]of[[st-1,ut],[st+1,ut],[st,ut-1],[st,ut+1]])!Z.has(wt*u+ft)&&k(ft,wt)&&(Z.add(wt*u+ft),$.push(wt*u+ft))}if(!($.length>U||$.length<.1*U)){for(let K of $)v[K]=1;w+=$.length,X+=$.length}}{let T=Math.ceil(Math.max(r*1.6,60/o)/d),P=[],z=(F,B,G,V)=>{for(let j=1;j<=T;j++){let k=F+G*j,U=B+V*j;if(k<0||U<0||k>=u||U>=m)return!1;if(v[U*u+k])return!0}return!1};for(let F=0;F<2;F++){P.length=0;for(let B=0;B<m;B++)for(let G=0;G<u;G++)v[B*u+G]||nt[B*u+G]||(z(G,B,-1,0)&&z(G,B,1,0)||z(G,B,0,-1)&&z(G,B,0,1))&&P.push(B*u+G);for(let B of P)v[B]=1,w++}}{let T=new Uint8Array(u*m),P=[],z=F=>{!v[F]&&!x[F]&&!T[F]&&(T[F]=1,P.push(F))};for(let F=0;F<u;F++)z(F),z((m-1)*u+F);for(let F=0;F<m;F++)z(F*u),z(F*u+u-1);for(let F=0;F<nt.length;F++)nt[F]&&z(F);for(;P.length;){let F=P.pop(),B=F%u,G=F/u|0;B>0&&z(F-1),B<u-1&&z(F+1),G>0&&z(F-u),G<m-1&&z(F+u)}for(let F=0;F<v.length;F++)!v[F]&&!x[F]&&!T[F]&&(v[F]=1,w++)}if(c)for(let T=0;T<m;T++)for(let P=0;P<u;P++)v[T*u+P]&&!p(P,T)&&(v[T*u+P]=0,w--);let L=(T,P)=>{let z=Math.floor(T/d),F=Math.floor(P/d);return z>=0&&F>=0&&z<u&&F<m&&v[F*u+z]};for(let T=t.length-1;T>=0;T--){let P=t[T],z=P.dir==="h",F=(z?P.h:P.w)/2+2*d+2;if(P.user)continue;let B=0,G=0;for(let V of[.25,.5,.75]){let j=z?P.x+P.w*V:P.x+P.w/2,k=z?P.y+P.h/2:P.y+P.h*V;L(z?j:j-F,z?k-F:k)&&B++,L(z?j:j+F,z?k+F:k)&&G++}P.pane||(P.kind==="window"&&B>=2&&G>=2?(z?P.w:P.h)*o>150?t.splice(T,1):P.kind="door":P.kind==="door"&&!B&&!G?t.splice(T,1):P.kind==="door"&&(P.open=!P.user&&!P.swing&&B>=2&&G>=2&&(z?P.w:P.h)*o>150))}return{added:X,ins:v,n:w,floorMode:D,cell:d,cols:u,rows:m,bboxCells:A,bx0:M,by0:y,bx1:_,by1:b}}var cf,hl=re(()=>{Bp();kp();zp();Hp();lf();Vp();Gp();Wp();Xp();cl();Kp();jp();Zp();Hl();cf=(i,t,e,n)=>Jp(Jp(i,t,e,n,!1),t,e,n,!0)});function tm(i,t){let{deck:e,inside:n}=i;if(!e)return[];let{cell:s,cols:r,rows:o}=e,a=r*o,l=s*t,c=new Uint8Array(a),h=M=>{for(let y=Math.max(0,Math.floor(M.y/s));y<Math.min(o,Math.ceil((M.y+M.h)/s));y++)for(let _=Math.max(0,Math.floor(M.x/s));_<Math.min(r,Math.ceil((M.x+M.w)/s));_++)c[y*r+_]=1};for(let M=0;M<o;M++)for(let y=0;y<r;y++){let _=Math.floor((y+.5)*s/n.cell),b=Math.floor((M+.5)*s/n.cell);_<n.cols&&b<n.rows&&n.bits[b*n.cols+_]&&(c[M*r+y]=1)}i.walls.forEach(h),i.openings.forEach(h),ll(i.slants,s,r,o,M=>{c[M]=1});let f=new Uint8Array(a);for(let M=0;M<a;M++)f[M]=e.bits[M]&&!c[M]?1:0;let d=Math.ceil(45/l),u=Math.ceil(180/l),m=f.slice(),x=(M,y)=>{let _=-1;for(let b=0;b<M;b++){let A=y(b),S=f[A]?1:c[A]?2:0;if(!S)continue;let O=_>=0?S+(f[y(_)]?1:2):0;if(b-_>1&&b-_-1<=(O===3?d:O===2?u:0))for(let v=_+1;v<b;v++)m[y(v)]=1;_=b}};for(let M=0;M<o;M++)x(r,y=>M*r+y);for(let M=0;M<r;M++)x(o,y=>y*r+M);f=cf(m,r,o,2*Math.max(1,Math.round(30/l))+1);let p=new Uint8Array(a),g=[];for(let M=0;M<a;M++){if(!f[M]||p[M])continue;let y=[M];p[M]=1;let _=0;for(let v=0;v<y.length;v++){let w=y[v],D=w%r,X=w/r|0;for(let[nt,L]of[[D-1,X],[D+1,X],[D,X-1],[D,X+1]]){if(nt<0||L<0||nt>=r||L>=o)continue;let T=L*r+nt;c[T]?_++:f[T]&&!p[T]&&(p[T]=1,y.push(T))}}let b=y.length*(l/100)**2;if(b<3||_*l<80)continue;let A=new Uint8Array(a);for(let v of y)A[v]=1;let S=Fv(Ov(A,r,o,M),14/l);if(S.length<3)continue;let O=0;for(let v of y)e.bits[v]===1&&O++;g.push({area:b,boards:O>.3*y.length,pts:S.map(([v,w])=>({x:v*s,y:w*s})),rails:Bv(S,c,r,o,l).map(([v,w])=>[{x:v[0]*s,y:v[1]*s},{x:w[0]*s,y:w[1]*s}])})}return g}function Ov(i,t,e,n){let s=(u,m)=>u>=0&&m>=0&&u<t&&m<e&&i[m*t+u],r=n%t,o=n/t|0,a=[1,0,-1,0],l=[0,1,0,-1],c=[],h=r,f=o,d=0;do{c.push([h,f]),h+=a[d],f+=l[d];let u=[s(h,f-1),s(h,f),s(h-1,f),s(h-1,f-1)][d],m=[s(h,f),s(h-1,f),s(h-1,f-1),s(h,f-1)][d];u?d=(d+3)%4:m||(d=(d+1)%4)}while((h!==r||f!==o||d!==0)&&c.length<4*i.length);return c}function Fv(i,t){let e=(o,a)=>{let l=0,c=-1,[h,f]=i[o],[d,u]=i[a%i.length],m=Math.hypot(d-h,u-f);for(let x=o+1;x<a;x++){let[p,g]=i[x],M=m?Math.abs((d-h)*(g-f)-(u-f)*(p-h))/m:Math.hypot(p-h,g-f);M>l&&(l=M,c=x)}return[l,c]},n=(o,a)=>{let[l,c]=e(o,a);return l>t?[...n(o,c),...n(c,a)]:[i[o]]},s=0;for(let o=0;o<i.length;o++)i[o][0]+i[o][1]>i[s][0]+i[s][1]&&(s=o);i=i.slice(s).concat(i.slice(0,s));let r=0;for(let o=0;o<i.length;o++)Math.hypot(i[o][0]-i[0][0],i[o][1]-i[0][1])>Math.hypot(i[r][0]-i[0][0],i[r][1]-i[0][1])&&(r=o);return[...n(0,r),...n(r,i.length)]}function Bv(i,t,e,n,s){let r=[],o=Math.max(1,10/s),a=Math.ceil(35/s);return i.forEach((l,c)=>{let h=i[(c+1)%i.length],f=Math.hypot(h[0]-l[0],h[1]-l[1]),d=(h[0]-l[0])/f,u=(h[1]-l[1])/f,m=Math.max(1,Math.round(f/o)),x=M=>{for(let y=-1;y<=a;y++){let _=Math.floor(l[0]+d*M+u*y),b=Math.floor(l[1]+u*M-d*y);if(_>=0&&b>=0&&_<e&&b<n&&t[b*e+_])return!1}return!0},p=M=>[l[0]+d*M,l[1]+u*M],g=-1;for(let M=0;M<=m;M++){let y=M<m&&x((M+.5)*f/m);y&&g<0&&(g=M),!y&&g>=0&&((M-g)*f/m*s>=30&&r.push([p(g*f/m),p(M*f/m)]),g=-1)}}),r}var em=re(()=>{hl();cl()});function sm(i,t,e){let n=new Float64Array(256);for(let U of i)n[U]++;let s=0;for(let U=0;U<256;U++)s+=U*n[U];let r=0,o=0,a=0,l=128;for(let U=0;U<256;U++){if(o+=n[U],!o)continue;let $=i.length-o;if(!$)break;r+=U*n[U];let Z=r/o,K=(s-r)/$,st=o*$*(Z-K)**2;st>a&&(a=st,l=U)}let c=0,h=0,f=0,d=0;for(let U of i)U>l?(c+=U,h++):(f+=U,d++);if(!h||!d||c/h-f/d<40)return null;let u=new Uint8Array(t*e);for(let U=0;U<u.length;U++)u[U]=i[U]>l?1:0;let m=Math.max(1,Math.round(Math.max(t,e)/150)),x=(U,$)=>{let Z=new Uint8Array(t*e);for(let K=0;K<e;K++)for(let st=0;st<t;st++){let ut=!$;for(let ft=-m;ft<=m&&ut!==$;ft++)for(let wt=-m;wt<=m;wt++){let Y=st+wt,te=K+ft,bt=Y<0||te<0||Y>=t||te>=e?0:U[te*t+Y];if($?bt:!bt){ut=$;break}}Z[K*t+st]=ut?1:0}return Z},p=x(x(u,!0),!1),g=new Int32Array(t*e).fill(-1),M=-1,y=0;for(let U=0,$=0;U<t*e;U++){if(!p[U]||g[U]>=0)continue;let Z=[U];g[U]=$;let K=0;for(;Z.length;){let st=Z.pop();K++;let ut=st%t,ft=st/t|0;for(let wt of[ut>0?st-1:-1,ut<t-1?st+1:-1,ft>0?st-t:-1,ft<e-1?st+t:-1])wt>=0&&p[wt]&&g[wt]<0&&(g[wt]=$,Z.push(wt))}K>y&&(y=K,M=$),$++}if(y<.2*t*e||y>.95*t*e)return null;let _=new Int32Array(t).fill(-1),b=new Int32Array(t).fill(-1),A=new Int32Array(e).fill(-1),S=new Int32Array(e).fill(-1);for(let U=0;U<e;U++)for(let $=0;$<t;$++)g[U*t+$]===M&&(_[$]<0&&(_[$]=U),b[$]=U,A[U]<0&&(A[U]=$),S[U]=$);let O=0;for(let U=0;U<t;U++)_[U]>=0&&_[U]<=m+1&&O++,b[U]>=e-2-m&&O++;for(let U=0;U<e;U++)A[U]>=0&&A[U]<=m+1&&O++,S[U]>=t-2-m&&O++;let v=U=>g[U]===M;if(O>.03*(t+e))return nm(v,y,_,b,A,S,t,e,m);let w=[null,null,null,null],D=[-1/0,-1/0,-1/0,-1/0];for(let U=0;U<e;U++)for(let $ of[A[U],S[U]])if($>=0){let Z=[-$-U,$-U,$+U,U-$];for(let K=0;K<4;K++)Z[K]>D[K]&&(D[K]=Z[K],w[K]=[$,U])}if(w.some(([U,$])=>U<=1||$<=1||U>=t-2||$>=e-2))return nm(v,y,_,b,A,S,t,e,m);let X=U=>{let $=0,Z=0,K=0,st=0,ut=0;for(let[Y,te]of U)$++,Z+=Y,K+=te,st+=Y*Y,ut+=Y*te;let ft=$*st-Z*Z;if($<5||!ft)return null;let wt=($*ut-Z*K)/ft;return[wt,(K-wt*Z)/$]},nt=(U,$,Z)=>{let K=[],st=Math.min(U,$),ut=Math.max(U,$),ft=(ut-st)*.15;for(let wt=Math.ceil(st+ft);wt<=ut-ft;wt++){let Y=Z(wt);Y>=0&&K.push([wt,Y])}return K},L=X(nt(w[0][0],w[1][0],U=>_[U])),T=X(nt(w[3][0],w[2][0],U=>b[U])),P=X(nt(w[0][1],w[3][1],U=>A[U])),z=X(nt(w[1][1],w[2][1],U=>S[U]));if(!L||!T||!P||!z)return null;let F=(U,$)=>{let Z=(U[0]*$[1]+U[1])/(1-U[0]*$[0]);return[$[0]*Z+$[1],Z]},B=[F(L,P),F(L,z),F(T,z),F(T,P)],G=0;for(let U=0;U<4;U++){let[$,Z]=B[U],[K,st]=B[(U+1)%4];G+=$*st-K*Z}if(G=Math.abs(G)/2,G<.2*t*e||y<.9*G||y>1.08*G)return null;let V=B.map(U=>U[0]),j=B.map(U=>U[1]),k=.015*Math.max(t,e);return Math.abs(V[0]-V[3])<k&&Math.abs(V[1]-V[2])<k&&Math.abs(j[0]-j[1])<k&&Math.abs(j[3]-j[2])<k?null:B}function nm(i,t,e,n,s,r,o,a,l){let c=l+3,h=(_,b,A)=>{let S=[];for(let P=c;P<b-c;P++)_[P]>c&&_[P]<A-1-c&&S.push([P,_[P]]);let O=null,v=0;for(let P=0;P<S.length;P+=6)for(let z=P+24;z<S.length;z+=6){let F=(S[z][1]-S[P][1])/(S[z][0]-S[P][0]);if(Math.abs(F)>.6)continue;let B=S[P][1]-F*S[P][0],G=0;for(let[V,j]of S)Math.abs(j-F*V-B)<1.6&&G++;G>v&&(v=G,O=[F,B])}if(v<.2*b)return null;let w=0,D=0,X=0,nt=0,L=0;for(let[P,z]of S)Math.abs(z-O[0]*P-O[1])<1.6&&(w++,D+=P,X+=z,nt+=P*P,L+=P*z);let T=(w*L-D*X)/(w*nt-D*D);return[T,(X-T*D)/w]},f=h(e,o,a),d=h(n,o,a),u=h(s,a,o),m=h(r,a,o),x=[f,d,u,m].filter(_=>!_).length;if(x>1||(u?m?f?d||(d=ul(u,m,f,n,o,a,!0)):f=ul(u,m,d,e,o,a,!1):m=ul(f,d,u,r,a,o,!0):u=ul(f,d,m,s,a,o,!1),!f||!d||!u||!m))return null;let p=(_,b)=>{let A=(_[0]*b[1]+_[1])/(1-_[0]*b[0]);return[b[0]*A+b[1],A]},g=[p(f,u),p(f,m),p(d,m),p(d,u)];if(g.some(([_,b])=>_<-.4*o||_>1.4*o||b<-.4*a||b>1.4*a))return null;let M=0,y=0;for(let _=0;_<a;_++)for(let b=0;b<o;b++)_<f[0]*b+f[1]||_>d[0]*b+d[1]||b<u[0]*_+u[1]||b>m[0]*_+m[1]||(M++,i(_*o+b)&&y++);return M<.2*o*a||y<.9*M||y<.94*t?null:(g.cut=x>0,g)}function ul(i,t,e,n,s,r,o){let a=r/2,l=s/2,c=.8*Math.max(s,r),h=i[0]*a+i[1]-l,f=t[0]*a+t[1]-l,d=f-h,u=i[0]*f-t[0]*h,m=i[0]-t[0],x=e[0],p=e[0]*l+e[1]-a,g=d*x+u,M=-(d*p+m*c*c),y=null,_=0;for(let b=0;b<s;b++){if(n[b]<0)continue;let A=b-l,S=n[b]-a,O=x*M+p*g-S*g,v=M-A*g;if(Math.abs(v)<1e-9)continue;let w=O/v,D=S-w*A;Math.abs(w)>1||(!y||(o?D>_:D<_))&&(_=D,y=[w,D-w*l+a])}return y}function rm(i,t,e,n=!i.cut){let s=(h,f)=>Math.hypot(h[0]-f[0],h[1]-f[1]),r=Math.max(s(i[0],i[1]),s(i[3],i[2])),o=r/Math.max(s(i[0],i[3]),s(i[1],i[2])),a=im(i,t/2,e/2,Math.max(t,e)),l=im(i,t/2,e/2,Math.max(t,e),!0),c=r/(a||o);if(n){let h=(f,d)=>Math.abs(f/d-1)<.1;a&&h(a,Math.SQRT2)||l&&h(l,Math.SQRT2)||h(o,Math.SQRT2)?c=r/Math.SQRT2:(a&&h(a,Math.SQRT1_2)||l&&h(l,Math.SQRT1_2)||h(o,Math.SQRT1_2))&&(c=r*Math.SQRT2)}return[Math.round(r),Math.round(c)]}function im(i,t,e,n,s){let r=(y,_,b,A)=>Math.abs(Math.atan2(_[1]-y[1],_[0]-y[0])-Math.atan2(A[1]-b[1],A[0]-b[0]));Math.min(r(i[0],i[1],i[3],i[2]),r(i[0],i[3],i[1],i[2]))<.03&&(s=!0);let o=y=>[y[0]-t,y[1]-e,1],[a,l,c,h]=i.map(o),f=(y,_)=>[y[1]*_[2]-y[2]*_[1],y[2]*_[0]-y[0]*_[2],y[0]*_[1]-y[1]*_[0]],d=(y,_)=>y[0]*_[0]+y[1]*_[1]+y[2]*_[2],u=d(f(a,c),h)/d(f(l,c),h),m=d(f(a,c),l)/d(f(h,c),l),x=l.map((y,_)=>u*y-a[_]),p=h.map((y,_)=>m*y-a[_]);if(!isFinite(u)||!isFinite(m)||Math.abs(x[2])<1e-6&&Math.abs(p[2])<1e-6)return null;let g=Math.abs(x[2]*p[2])>1e-12?-(x[0]*p[0]+x[1]*p[1])/(x[2]*p[2]):NaN;(s||!(g>(.5*n)**2&&g<(2.5*n)**2))&&(g=(.85*n)**2);let M=Math.sqrt((x[0]**2+x[1]**2+g*x[2]**2)/(p[0]**2+p[1]**2+g*p[2]**2));return M>.2&&M<5?M:null}function om(i,t,e,n,s,r){let o=[[0,0],[s,0],[s,r],[0,r]],a=[],l=[];for(let y=0;y<4;y++){let[_,b]=o[y],[A,S]=n[y];a.push([_,b,1,0,0,0,-A*_,-A*b]),l.push(A),a.push([0,0,0,_,b,1,-S*_,-S*b]),l.push(S)}let c=kv(a,l);if(!c)return null;let[h,f,d,u,m,x,p,g]=c,M=new Uint8ClampedArray(s*r*4);for(let y=0;y<r;y++)for(let _=0;_<s;_++){let b=p*_+g*y+1,A=(h*_+f*y+d)/b,S=(u*_+m*y+x)/b,O=(y*s+_)*4,v=Math.floor(A),w=Math.floor(S),D=A-v,X=S-w;if(v<0||w<0||v>=t-1||w>=e-1){M[O]=M[O+1]=M[O+2]=M[O+3]=255;continue}let nt=(w*t+v)*4,L=nt+4,T=nt+t*4,P=T+4;for(let z=0;z<3;z++)M[O+z]=(i[nt+z]*(1-D)+i[L+z]*D)*(1-X)+(i[T+z]*(1-D)+i[P+z]*D)*X;M[O+3]=255}return{data:M,W:s,H:r}}function kv(i,t){let e=t.length,n=i.map((s,r)=>[...s,t[r]]);for(let s=0;s<e;s++){let r=s;for(let o=s+1;o<e;o++)Math.abs(n[o][s])>Math.abs(n[r][s])&&(r=o);if(Math.abs(n[r][s])<1e-12)return null;[n[s],n[r]]=[n[r],n[s]];for(let o=0;o<e;o++)if(o!==s){let a=n[o][s]/n[s][s];for(let l=s;l<=e;l++)n[o][l]-=a*n[s][l]}}return n.map((s,r)=>s[e]/s[r])}function am(i){let t=0,e=0;for(let n=0;n<i.length;n+=3){let s=i[n];s>180&&(t++,s>=250&&e++)}return t>0&&e<.4*t}var lm=re(()=>{});var Iw={};function xm(i,t){let e=document.createElement("canvas");e.width=e.height=512,t(e.getContext("2d"),512);let n=new ms(e);return n.wrapS=n.wrapT=Dn,n.colorSpace=oe,n.anisotropy=8,n.repeat.set(160/i,160/i),n.userData.preview=e,n}function pl(i,t){return xm(160,(e,n)=>{for(let s=0;s<8;s++){let r=Qe(.9,1.08),[o,a,l]=i.map(h=>Math.min(255,h*r|0));e.fillStyle=`rgb(${o},${a},${l})`,e.fillRect(0,s*n/8,n,n/8);for(let h=0;h<40;h++){e.strokeStyle=`rgba(${t},${Qe(.03,.12)})`,e.beginPath();let f=s*n/8+Qe(0,n/8);e.moveTo(0,f),e.bezierCurveTo(n/3,f+4,n*2/3,f-4,n,f+2),e.stroke()}let c=Qe(.2,.8)*n;e.fillStyle=`rgba(${t},.35)`,e.fillRect(c,s*n/8,1.5,n/8),e.fillRect(0,s*n/8,n,1.5)}})}function Mo(i,t,e,n){return xm(i*2,(s,r)=>{for(let a=0;a<2;a++)for(let l=0;l<2;l++){let c=Qe(.97,1.03),[h,f,d]=t.map(u=>Math.min(255,u*c|0));s.fillStyle=`rgb(${h},${f},${d})`,s.fillRect(a*r/2,l*r/2,r/2,r/2);for(let u=0;u<(n?7:120);u++)if(n){s.strokeStyle=`rgba(120,115,110,${Qe(.08,.25)})`,s.lineWidth=Qe(.5,2),s.beginPath();let m=a*r/2+Qe(0,r/2),x=l*r/2;for(s.moveTo(m,x);x<(l+1)*r/2;)m+=Qe(-14,14),x+=Qe(8,20),s.lineTo(m,x);s.stroke()}else s.fillStyle=`rgba(0,0,0,${Qe(.01,.04)})`,s.fillRect(a*r/2+Qe(0,r/2),l*r/2+Qe(0,r/2),Qe(2,6),Qe(2,6))}s.fillStyle=e;let o=Math.max(1.5,r/(i*2)*.4);for(let a=0;a<=2;a++)s.fillRect(a*r/2-o/2,0,o,r),s.fillRect(0,a*r/2-o/2,r,o)})}function _m(i){Wv=i;let t=ym[i];t.tex=t.tex||t.make(),t.tex===Xn&&Xn.repeat.set(1,1),ml.map=t.tex,ml.roughness=t.rough,ml.needsUpdate=!0,document.querySelectorAll("#floors button").forEach((e,n)=>e.setAttribute("aria-pressed",n===i))}function vm(i){Xv=i,Sr.color.set(Mm[i].hex),document.querySelectorAll("#paints button").forEach((t,e)=>t.setAttribute("aria-pressed",e===i))}function wm(i,t,e){let n=document.createElement("button");n.type="button",n.setAttribute("aria-pressed","false");let s=document.createElement("span");s.className="chipc",e(s);let r=document.createElement("span");return r.textContent=i,n.append(s,r),n.onclick=t,n}function Em(i){bm.hidden=!i,Sm.setAttribute("aria-expanded",i)}function cm(i,t,e,n,s,r,o){let a=We(i,t),l=We(i+e,t+n),c=l.x-a.x,h=l.z-a.z,f=r-s;if(c<=0||h<=0||f<=0)return null;let d=new Dt(new Ze(c*it,f*it,h*it),o);return d.position.set((a.x+c/2)*it,(s+f/2)*it,(a.z+h/2)*it),d.castShadow=d.receiveShadow=!0,Rn.add(d),d}function Yv(i){let t=We(i.x,i.y),e=We(i.x+i.w,i.y+i.h);return{x0:t.x,z0:t.z,x1:e.x,z1:e.z}}function Kv(i){let t=i.pts.map(o=>We(o.x,o.y)),e=new Wa(new no(t.map(o=>new mt(o.x*it,-o.z*it)))),n=e.attributes.uv,s=e.attributes.position;for(let o=0;o<n.count;o++)n.setXY(o,s.getX(o)/it/160,s.getY(o)/it/160);let r=new Dt(e,i.boards?$v:qv);r.rotation.x=-Math.PI/2,r.position.y=-.002,r.receiveShadow=!0,Rn.add(r);for(let[o,a]of i.rails){let l=We(o.x,o.y),c=We(a.x,a.y),h=Math.hypot(c.x-l.x,c.z-l.z),f=new ne,d=(p,g,M,y,_,b)=>{let A=new Dt(new Ze(p*it,g*it,M*it),b);A.position.set(y*it,_*it,0),A.castShadow=b!==uf,f.add(A)};d(h,xo-12,1.2,0,(xo-12)/2+6,uf),d(h+4,4,5,0,xo-2,hm);let u=Math.max(1,Math.round(h/120));for(let p=0;p<=u;p++)d(4,xo-2,4,-h/2+p*h/u,(xo-2)/2,hm);f.position.set((l.x+c.x)/2*it,0,(l.z+c.z)/2*it),f.rotation.y=-Math.atan2(c.z-l.z,c.x-l.x),Rn.add(f);let m=Math.min(Math.abs(c.x-l.x),Math.abs(c.z-l.z))<3,x=m?1:Math.ceil(h/15);for(let p=0;p<x;p++){let g=l.x+(c.x-l.x)*p/x,M=l.x+(c.x-l.x)*(p+1)/x,y=l.z+(c.z-l.z)*p/x,_=l.z+(c.z-l.z)*(p+1)/x;yl.push({x0:Math.min(g,M)-2,x1:Math.max(g,M)+2,z0:Math.min(y,_)-2,z1:Math.max(y,_)+2})}}for(let o of t)Qt.x0=Math.min(Qt.x0,o.x),Qt.x1=Math.max(Qt.x1,o.x),Qt.z0=Math.min(Qt.z0,o.z),Qt.z1=Math.max(Qt.z1,o.z)}function Sf(){if(Rn.clear(),Qt={x0:-Ss/2,z0:-vo/2,x1:Ss/2,z1:vo/2},yl=W?[...W.walls,...W.openings.filter(f=>f.kind==="window")].map(Yv):[],W)for(let f of W.slants||[])yl.push(...tw(f));let i=vi?wf:gm,t=new Dt(new pi(Ss*3*it,vo*3*it),Gv);if(t.rotation.x=-Math.PI/2,t.position.y=-.012,t.receiveShadow=!0,Rn.add(t),!W)return;let{cell:e,cols:n,rows:s,bits:r}=W.inside,o=new Uint8Array(r.length);for(let f=0;f<s;f++)for(let d=0;d<n;d++){let u=f*n+d;if(!r[u]||o[u])continue;let m=d;for(;m+1<n&&r[f*n+m+1]&&!o[f*n+m+1];)m++;let x=f;t:for(;x+1<s;){for(let S=d;S<=m;S++){let O=(x+1)*n+S;if(!r[O]||o[O])break t}x++}for(let S=f;S<=x;S++)for(let O=d;O<=m;O++)o[S*n+O]=1;let p=We(d*e,f*e),g=We((m+1)*e,(x+1)*e),M=g.x-p.x,y=g.z-p.z,_=new pi(M*it,y*it),b=_.attributes.uv;for(let S=0;S<b.count;S++)b.setXY(S,(p.x+b.getX(S)*M)/160,-(p.z+(1-b.getY(S))*y)/160);let A=new Dt(_,ml);A.rotation.x=-Math.PI/2,A.position.set((p.x+M/2)*it,.001,(p.z+y/2)*it),A.receiveShadow=!0,Rn.add(A)}for(let f of W.walls)cm(f.x,f.y,f.w,f.h,0,i,Sr),vi||cm(f.x,f.y,f.w,f.h,i,i+1.5,bf);for(let f of W.openings)(f.kind==="window"?Rm:ew)(f,i);for(let f of W.slants||[])Qv(f,i);W.decks=tm(W,pe),W.decks.forEach(Kv);for(let f of W.roomLabels||[]){if(f.out)continue;let d=Math.floor(f.cx/e),u=Math.floor(f.cy/e);!(d>=0&&u>=0&&d<n&&u<s&&r[u*n+d])&&!W.decks.some(m=>Am(m.pts,f.cx,f.cy))||Rn.add(jv(f.name,We(f.cx,f.cy)))}let a=Math.max(Qt.x1-Qt.x0,Qt.z1-Qt.z0)*it,l=(Qt.x0+Qt.x1)/2*it,c=(Qt.z0+Qt.z1)/2*it;Yn.position.set(l-a*.5,a*1.2,c+a*.7),Yn.target.position.set(l,0,c),Yn.target.updateMatrixWorld();let h=Yn.shadow.camera;h.left=h.bottom=-a*.75,h.right=h.top=a*.75,h.far=a*4,h.updateProjectionMatrix()}function Am(i,t,e){let n=!1;return i.forEach((s,r)=>{let o=i[(r+1)%i.length];s.y>e!=o.y>e&&t<s.x+(o.x-s.x)*(e-s.y)/(o.y-s.y)&&(n=!n)}),n}function jv(i,t){let e=document.createElement("canvas"),n=e.getContext("2d"),s=64,r=i.split(`
`),o=s*1.3;n.font=`600 ${s}px Assistant, Arial, sans-serif`;let a=Math.ceil(Math.max(...r.map(d=>n.measureText(d).width)))+s;e.width=a,e.height=Math.ceil(o*r.length+s*.4),n.font=`600 ${s}px Assistant, Arial, sans-serif`,n.direction="rtl",n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(55,46,38,0.78)",r.forEach((d,u)=>n.fillText(d,a/2,s*.2+o*(u+.5)));let l=new ms(e);l.colorSpace=oe,l.anisotropy=4;let c=e.height*28/s,h=c*a/e.height,f=new Dt(new pi(h*it,c*it),new on({map:l,transparent:!0,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f.position.set(t.x*it,.004,t.z*it),f.raycast=()=>{},f}function Qv(i,t){let e=We(i.x1,i.y1),n=We(i.x2,i.y2),s=Math.hypot(n.x-e.x,n.z-e.z),r=i.t*pe,o={H:!0,s0:-s/2,s1:s/2,c0:-r/2,c1:r/2},a=new ne;a.position.set((e.x+n.x)/2*it,0,(e.z+n.z)/2*it),a.rotation.y=-Math.atan2(n.z-e.z,n.x-e.x),Rn.add(a),df=a,i.kind==="window"?Rm(null,t,o):(tn(o,o.s0,o.s1,o.c0,o.c1,0,t,Sr),vi||tn(o,o.s0,o.s1,o.c0,o.c1,t,t+1.5,bf)),df=Rn}function tw(i){let t=We(i.x1,i.y1),e=We(i.x2,i.y2),n=Math.max(4,i.t*pe/2),s=Math.max(1,Math.ceil(Math.hypot(e.x-t.x,e.z-t.z)/8));return Array.from({length:s+1},(r,o)=>{let a=t.x+(e.x-t.x)*o/s,l=t.z+(e.z-t.z)*o/s;return{x0:a-n,x1:a+n,z0:l-n,z1:l+n}})}function Tm(i){let t=We(i.x,i.y),e=We(i.x+i.w,i.y+i.h),n=i.dir==="h";return{H:n,s0:n?t.x:t.z,s1:n?e.x:e.z,c0:n?t.z:t.x,c1:n?e.z:e.x}}function tn(i,t,e,n,s,r,o,a,l=!0){let[c,h,f,d]=i.H?[t,e,n,s]:[n,s,t,e],u=h-c,m=d-f,x=o-r;if(u<=0||m<=0||x<=0)return null;let p=new Dt(new Ze(u*it,x*it,m*it),a);return p.position.set((c+u/2)*it,(r+x/2)*it,(f+m/2)*it),p.castShadow=l,p.receiveShadow=!0,df.add(p),p}function ew(i,t){if(i.open&&!i.swing)return;let e=Tm(i),n=e.s1-e.s0,s=Math.min(bs,t),r=5;if(n<40)return;let o=e.c0-1.5,a=e.c1+1.5;if(tn(e,e.s0,e.s0+r,o,a,0,s,ff),tn(e,e.s1-r,e.s1,o,a,0,s,ff),s>=bs&&tn(e,e.s0,e.s1,o,a,s-r,s,ff),vi&&tn(e,e.s0,e.s1,e.c0,e.c1,bs,wf,Sr),n>140)return;let l=n-2*r,c=4,h=65*Math.PI/180,f=(e.c0+e.c1)/2,d=new Dt(new Ze(l*it,(s-2)*it,c*it),Zv);d.castShadow=d.receiveShadow=!0;let u=new ne;u.add(d),d.position.set(l/2*it,(s-2)/2*it,c/2*it);let m=new Dt(new Ze(12*it,3*it,10*it),bf);m.position.set((l-8)*it,100*it,c/2*it),s>105&&u.add(m);let x=i.swing||{hinge:0,side:e.H?-1:1},p=x.hinge?e.s1-r:e.s0+r,g=(x.hinge?-1:1)*Math.cos(h),M=x.side*Math.sin(h);u.position.set((e.H?p:f)*it,0,(e.H?f:p)*it),u.rotation.y=e.H?Math.atan2(-M,g):Math.atan2(-g,M),Rn.add(u)}function Rm(i,t,e=Tm(i)){let n=e.s1-e.s0,s=(e.c0+e.c1)/2,r=5,o=Math.min(bs,t),a=Math.min(Vv,t);if(tn(e,e.s0,e.s1,e.c0,e.c1,0,a,Sr),tn(e,e.s0-3,e.s1+3,e.c0-4,e.c1+4,a,a+3,Jv),vi&&tn(e,e.s0,e.s1,e.c0,e.c1,bs,wf,Sr),o<=a+10)return;let l=s-3,c=s+3,h=a+3;if(tn(e,e.s0,e.s0+r,l,c,h,o,yo),tn(e,e.s1-r,e.s1,l,c,h,o,yo),tn(e,e.s0,e.s1,l,c,h,h+r,yo),o>=bs&&tn(e,e.s0,e.s1,l,c,o-r,o,yo),n>90){let f=(e.s0+e.s1)/2;tn(e,f-3,f+3,l,c,h,o,yo)}tn(e,e.s0+r,e.s1-r,s-.6,s+.6,h+r,o-(o>=bs?r:0),uf,!1)}function De(i,t){gl.textContent=i,gl.hidden=!i,gl.classList.toggle("warn",!!t)}function Mr(i,t){let e=()=>sw(i,t),n=fm.then(e,e);return fm=n.catch(()=>{}),n}function sw(i,t){return _s=_s||new Worker("plan-worker.js"),new Promise((e,n)=>{_s.onmessage=s=>s.data.ok?e(s.data.r):n(new Error(s.data.error)),_s.onerror=s=>{_s.terminate(),_s=null,n(s)},_s.postMessage({data:i.data,width:i.width,height:i.height,opts:t},[i.data.buffer])})}async function Af(i,t){if(qn)return;if(!t){qn=!0,Es=!1,Ef=So="",Ce=[],Ve=-1,Nn=null,To(),pf();try{await Cm(i)}finally{qn=!1}return}let e=new Image;e.src=i;try{await e.decode()}catch{De("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05E0\u05E1\u05D5 \u05E7\u05D5\u05D1\u05E5 JPG, PNG \u05D0\u05D5 PDF.",!0);return}So=t,Nn=null,await Rf([{img:rw(e),page:0}])}function rw(i){Es=!1;try{let t=i.naturalWidth||i.width,e=i.naturalHeight||i.height,n=500/Math.max(t,e),s=Eo(i,Math.round(t*n),Math.round(e*n)),r=new Uint8Array(s.width*s.height);for(let p=0;p<r.length;p++)r[p]=Math.min(s.data[p*4],s.data[p*4+1],s.data[p*4+2]);let o=sm(r,s.width,s.height);if(!o)return am(r)&&(Es="none"),i;let a=Math.min(1,4e3/Math.max(t,e)),l=Math.round(t*a),c=Math.round(e*a),h=document.createElement("canvas");h.width=l,h.height=c;let f=h.getContext("2d",{willReadFrequently:!0});f.drawImage(i,0,0,l,c);let d=o.map(([p,g])=>[p/s.width*l,g/s.height*c]);d.cut=o.cut;let[u,m]=rm(d,l,c),x=om(f.getImageData(0,0,l,c).data,l,c,d,u,m);return x?(h.width=x.W,h.height=x.H,h.getContext("2d").putImageData(new ImageData(x.data,x.W,x.H),0,0),Es=o.cut?"part":"paper",h):i}catch{return i}}function Eo(i,t,e){let n=i.naturalWidth||i.width,s=i.naturalHeight||i.height,r=document.createElement("canvas"),o=(m,x)=>{r.width=m,r.height=x;let p=r.getContext("2d",{willReadFrequently:!0});return p.fillStyle="#fff",p.fillRect(0,0,m,x),p.drawImage(i,0,0,m,x),p.getImageData(0,0,m,x)};if(t>=n)return o(t,e);let a=o(n,s).data,l=new ImageData(t,e),c=l.data,h=n/t,f=s/e,d=[];for(let m=0;m<t;m++){let x=m*h,p=x+h,g=Math.floor(x),M=Math.min(n,Math.ceil(p)),y=[];for(let _=g;_<M;_++)y.push(Math.min(p,_+1)-Math.max(x,_));d.push([g,y])}let u=new Float32Array(t*3);for(let m=0;m<e;m++){u.fill(0);let x=m*f,p=x+f,g=Math.floor(x),M=Math.min(s,Math.ceil(p));for(let _=g;_<M;_++){let b=Math.min(p,_+1)-Math.max(x,_),A=_*n;for(let S=0;S<t;S++){let[O,v]=d[S],w=0,D=0,X=0;for(let nt=0;nt<v.length;nt++){let L=(A+O+nt)*4,T=v[nt];w+=a[L]*T,D+=a[L+1]*T,X+=a[L+2]*T}u[S*3]+=w*b,u[S*3+1]+=D*b,u[S*3+2]+=X*b}}let y=1/(h*f);for(let _=0;_<t;_++){let b=(m*t+_)*4;c[b]=u[_*3]*y,c[b+1]=u[_*3+1]*y,c[b+2]=u[_*3+2]*y,c[b+3]=255}}return l}async function Cm(i,t={}){De("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D5\u05DE\u05D6\u05D4\u05D4 \u05E7\u05D9\u05E8\u05D5\u05EA\u2026");let e=i;if(typeof i=="string"){e=new Image,e.src=i;try{await e.decode()}catch{return De("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05E0\u05E1\u05D5 \u05E7\u05D5\u05D1\u05E5 JPG, PNG \u05D0\u05D5 PDF.",!0),!1}}let n=e.naturalWidth||e.width,s=e.naturalHeight||e.height,r=Math.max(n,s),o=r<1e3?1e3/r:Math.min(1,iw/r),a=Eo(e,Math.round(n*o),Math.round(s*o)),l={width:a.width,height:a.height},c=!!t.clean,h=c?Eo(t.clean,l.width,l.height):a,f=new Uint8ClampedArray(h.data),d=null;if(c){d=new Uint8Array(l.width*l.height);for(let O=0;O<d.length;O++)d[O]=.299*a.data[O*4]+.587*a.data[O*4+1]+.114*a.data[O*4+2]}let u,m=(t.words||[]).map(O=>({x0:O.x0*o,y0:O.y0*o,x1:O.x1*o,y1:O.y1*o})),x=(t.furn||[]).map(O=>({...O,cx:O.cx*o,cy:O.cy*o})),p=Tf({roomLabels:t.rooms}).map(O=>({cx:O.cx*o,cy:O.cy*o})),g=t.cmPerSrc?{cmPerPx:t.cmPerSrc/o}:{},M=(t.sizes||[]).map(O=>({...O,cx:O.cx*o,cy:O.cy*o})),y=null,_=0,b=t.cmPerSrc?t.byDims?"dims":"sheet":"",A=(O,v,w)=>{let D=t.cm50/o,X=[50,25,100,75,20],nt=iu(O,v,w,x,X.map(P=>D*P/50)),L=Math.max(...nt),T=nt.indexOf(L);return L>=3&&L>=.4*x.length&&nt.every((P,z)=>z===T||P<=L/2)?{cm:D*X[T]/50,fit:{hits:L,of:x.length,scale:X[T]}}:null},S=!b&&t.cm50&&x.length>3;try{let O=null;if(S&&M.length<2){let w=d||new Uint8Array(l.width*l.height);if(!d)for(let D=0;D<w.length;D++)w[D]=.299*f[D*4]+.587*f[D*4+1]+.114*f[D*4+2];O=A(w,l.width,l.height)}if(O){let w=await Mr({data:new Uint8ClampedArray(f),width:l.width,height:l.height},{cmPerPx:O.cm,words:m,furn:x,outside:p,layered:c});w.walls.length&&w.quality>=.25&&(u=w,b="furn",u.furnFit=O.fit)}if(u||(u=await Mr(h,{...g,words:m,furn:x,outside:p,layered:c})),c&&!(u.walls.length&&u.quality>=.4)){let w=new Uint8ClampedArray(a.data),D=await Mr(a,{...g,words:m,furn:x,outside:p});D.walls.length&&D.quality>u.quality&&(u=D,f=w,c=!1,d=null,b=t.cmPerSrc?t.byDims?"dims":"sheet":"")}let v=async w=>{let D=await Mr({data:new Uint8ClampedArray(f),width:l.width,height:l.height},{cmPerPx:w,words:m,furn:x,outside:p,layered:c});return D.walls.length&&D.quality>=Math.min(.25,u.quality*.8)?D:null};if(!t.cmPerSrc&&t.split&&u.buildings&&u.buildings.length>=2){De("\u05D1\u05D5\u05D3\u05E7 \u05D0\u05EA \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u2026");let w=await um(e,t.words,l.width);if(w&&w.ok&&w.scaleOk){let D=w.cmPerPx/u.cmPerPx;if(D>.4&&D<2.5&&(y=w,b="dims",!u.known||Math.abs(D-1)>=.08)){let X=await v(w.cmPerPx);X&&(X.redone={before:{walls:u.walls.length,quality:u.quality,cmPerPx:u.cmPerPx}},u=X)}}}if(t.cmPerSrc&&t.split&&(t.words||[]).length>5&&u.walls.length){let w=await um(e,t.words,l.width),D=w&&w.ok&&w.scaleOk?w.cmPerPx/u.cmPerPx:1;if(Math.abs(D-1)>=.25&&D>.2&&D<5){let X=await v(w.cmPerPx);X&&(X.redone={before:{walls:u.walls.length,quality:u.quality,cmPerPx:u.cmPerPx}},u=X,y=w,b="dims")}}if(!b&&M.length&&u.walls.length){let w=ko(u.walls,u.openings,M);if(w.ok){let D=await Mr({data:new Uint8ClampedArray(f),width:l.width,height:l.height},{cmPerPx:w.cmPerPx,words:m,furn:x,outside:p,layered:c}),X=ko(D.walls,D.openings,M);D.walls.length&&X.ok&&Math.abs(X.cmPerPx/w.cmPerPx-1)<.06&&(D.redone={before:{walls:u.walls.length,quality:u.quality,cmPerPx:u.cmPerPx}},u=D,u.cmPerPx=X.cmPerPx,b="rooms",_=X.used)}}if(S&&!b&&u.gray){let w=A(d||u.gray,u.width,u.height),D=w&&await v(w.cm);D&&(D.redone={before:{walls:u.walls.length,quality:u.quality,cmPerPx:u.cmPerPx}},u=D,b="furn",u.furnFit=w.fit)}if(!b&&t.area&&u.walls.length&&u.quality>=.5&&(u.buildings||[]).length<2){let w={walls:u.walls.length,quality:u.quality,cmPerPx:u.cmPerPx},D=L=>L.cmPerPx*Math.sqrt(t.area*ow/Pm(L,L.cmPerPx)),X=D(u),nt=X/u.cmPerPx;if(nt>.4&&nt<2.5){let L=(!u.known||Math.abs(nt-1)>=.08)&&await v(X);L&&Math.abs(D(L)/X-1)<.15?(u=L,u.redone={before:w},u.cmPerPx=D(L)):(L&&D(L)>X&&D(L)/X<1.3&&(u=L,u.redone={before:w}),u.cmPerPx=X),b="area"}}if(!b&&t.cm50&&u.walls.length){let w=bl(u.walls),D=Math.max(w.bw,w.bh)*u.cmPerPx,X=t.cm50/o,nt=X/u.cmPerPx,L=D>3e3||D<400,T=t.sheetA&&nt>.66&&nt<1.5&&(u.close||u.thick*X<50);if((L||T)&&(!u.known||Math.abs(nt-1)>=.08)){let P=await v(X);P&&(P.redone={before:{walls:u.walls.length,quality:u.quality,cmPerPx:u.cmPerPx}},u=P,b="paper",u.paperWhy=L?"wild":"near")}}}catch{return De("\u05DE\u05E9\u05D4\u05D5 \u05D4\u05E9\u05EA\u05D1\u05E9 \u05D1\u05D6\u05D9\u05D4\u05D5\u05D9 \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA. \u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1 \u05D0\u05D5 \u05E7\u05D5\u05D1\u05E5 \u05D0\u05D7\u05E8.",!0),!1}if(t.split&&u.buildings&&u.buildings.length>=2){De("");let O=220/(u.cmPerPx*o);return{cm:b==="dims"?u.cmPerPx*o:0,split:u.buildings.map(v=>({...Ml({x:v.x/o-O,y:v.y/o-O,w:v.w/o+2*O,h:v.h/o+2*O},n,s),core:{x:v.x/o,y:v.y/o,w:v.w/o,h:v.h/o}}))}}if(!u.walls.length||u.quality<.25)return De("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05D6\u05D4\u05D5\u05EA \u05E7\u05D9\u05E8\u05D5\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D4\u05D6\u05D5. \u05E2\u05D5\u05D1\u05D3 \u05D4\u05DB\u05D9 \u05D8\u05D5\u05D1 \u05E2\u05DD \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E9\u05D1\u05D4 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05DE\u05E1\u05D5\u05DE\u05E0\u05D9\u05DD \u05D1\u05E7\u05D5 \u05E2\u05D1\u05D4 \u05D5\u05DB\u05D4\u05D4."+(Es==="none"?" \u05D0\u05DD \u05E6\u05D9\u05DC\u05DE\u05EA\u05DD: \u05D4\u05E0\u05D9\u05D7\u05D5 \u05D0\u05EA \u05D4\u05D3\u05E3 \u05E2\u05DC \u05E9\u05D5\u05DC\u05D7\u05DF \u05DB\u05D4\u05D4 \u05DE\u05DE\u05E0\u05D5 \u05D5\u05E6\u05DC\u05DE\u05D5 \u05DB\u05DA \u05E9\u05DB\u05DC \u05D0\u05E8\u05D1\u05E2 \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4.":""),!0),!1;W=u,pe=u.cmPerPx,W.fileName=Ef,W.img=e,W.detW=l.width,W.srcW=n,W.srcH=s,W.full=d,W.layers=c,W.words=t.words||null,W.page=t.page||0,W.crop=!!t.crop,W.k=o,W.pix={data:f,width:l.width,height:l.height},W.textBoxes=m,W.furnBoxes=x,W.paperFixed=Es,W.roomLabels=(t.rooms||[]).map(O=>({...O,cx:O.cx*o,cy:O.cy*o})),W.pix0={data:new Uint8ClampedArray(f),width:l.width,height:l.height},W.scaleFrom=b,W.sheet=t.sheet||0,W.area=t.area||0,W.roomsUsed=_,aw();for(let O of xe)Ge.remove(O.group);return xe.length=0,Zi(null),Io(),nw.hidden=!0,document.getElementById("scaleBox").hidden=!1,document.getElementById("wallsToggle").hidden=!1,document.getElementById("styleToggle").hidden=!1,El(),De(""),Ar(),y?(W.dims={state:"ok",...y},W.img=null,W.pix=null,Ts()):W.fileName?hw(W):W.pix=null,!0}function bl(i){let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let r of i)t=Math.min(t,r.x),e=Math.min(e,r.y),n=Math.max(n,r.x+r.w),s=Math.max(s,r.y+r.h);return{cx:(t+n)/2,cy:(e+s)/2,bw:n-t,bh:s-e}}function aw(){let i=bl(W.walls);Kn=i.cx,jn=i.cy,W.bw=i.bw,W.bh=i.bh}async function Lm(i,t,e,n){let s=i.pix;if(i.pix=null,!s||!e&&i.known&&Math.abs(t/i.cmPerPx-1)<.08)return;let r;try{r=await Mr(s,{cmPerPx:t,soft:n,words:i.textBoxes,furn:i.furnBoxes,outside:Tf(i),layered:i.layers})}catch{return}if(!r.walls.length||r.quality<Math.min(.25,i.quality*.8))return;let o=["fileName","detW","srcW","srcH","words","page","crop","k","dims","textBoxes","pix0","full","layers","scaleFrom","sheet","area","roomsUsed","furnFit","userMark","paperWhy","furnBoxes","paperFixed","roomLabels"];for(let l of o)r[l]=i[l];n&&!r.guessed&&(r.guessed=i.guessed,r.doorsUsed=i.doorsUsed),r.redone={before:{walls:i.walls.length,quality:i.quality,cmPerPx:i.cmPerPx}};let a=bl(r.walls);if(r.bw=a.bw,r.bh=a.bh,i===W){let l=(Kn-a.cx)*pe,c=(jn-a.cy)*pe;W=r,Kn=a.cx,jn=a.cy;for(let h of xe)h.pos.x+=l,h.pos.z+=c,h.group.position.set(h.pos.x*it,0,h.pos.z*it);n&&!Zn?Sl(r.cmPerPx/pe):(Io(),xe.forEach(Cs),Ar()),El()}else{let l=Ce.find(u=>u.st&&u.st.plan===i);if(!l)return;let c=l.st,h=(c.cx-a.cx)*c.cmPerPx,f=(c.cy-a.cy)*c.cmPerPx;c.plan=r,c.cx=a.cx,c.cy=a.cy;let d=n&&!c.userScaled?r.cmPerPx/c.cmPerPx:1;c.cmPerPx*=d;for(let u of c.placed)u.pos.x=(u.pos.x+h)*d,u.pos.z=(u.pos.z+f)*d}}function cw(i){let t=i.data,e=wo.get(t.id);if(wo.delete(t.id),!e)return;if(e.quick){e.quick(t);return}if(!t.ok){e.dims={state:"error",why:t.error},e.pix=null,e===W&&Ts();return}if(!t.scaleOk&&t.sizes&&t.sizes.length&&!["sheet","rooms","furn","user"].includes(e.scaleFrom)){let l=ko(e.walls,e.openings,t.sizes);l.ok&&(t.scaleOk=!0,t.cmPerPx=l.cmPerPx,t.byRooms=l.used,e.scaleFrom="rooms",e.roomsUsed=l.used)}let n=t.cmPerPx/e.cmPerPx;if(!t.scaleOk)e.dims={state:"fail",...t};else if(n<.4||n>2.5)e.dims={state:"odd",...t};else if(e.dims={state:"ok",...t},e===W)Zn||Sl(t.cmPerPx/pe);else{let l=Ce.find(c=>c.st&&c.st.plan===e);if(l&&!l.st.userScaled){let c=t.cmPerPx/l.st.cmPerPx;l.st.cmPerPx=t.cmPerPx;for(let h of l.st.placed)h.pos.x*=c,h.pos.z*=c}}e===W&&Ts();let s=t.boxes&&t.boxes.length>=3&&!(e.textBoxes&&e.textBoxes.length)&&(e.dims.state==="ok"||e.scaleFrom==="sheet"||e.scaleFrom==="area"||e.scaleFrom==="paper"||e.scaleFrom==="furn");s&&(e.textBoxes=t.boxes);let r=e===W?Zn:Ce.some(l=>l.st&&l.st.plan===e&&l.st.userScaled),o=e.dims.state!=="ok"&&!e.scaleFrom,a=!e.known||o&&!!e.guessed;!e.edits&&!r&&(e.dims.state==="ok"||s||a)?Lm(e,e.dims.state==="ok"?t.cmPerPx:e.cmPerPx,s||a,o):e.pix=null}function hw(i){Zn=!1,i.dims={state:"reading"},Ts(),Im(i)}function um(i,t,e){return new Promise(n=>{try{Im({img:i,words:t,detW:e,quick:n})}catch{n(null)}})}function Im(i){vs||(vs=new Worker("ocr-worker.js"),vs.onmessage=cw,vs.onerror=()=>{vs.terminate(),vs=null;for(let h of wo.values())h.quick?h.quick(null):h.dims={state:"error",why:"worker"};wo.clear(),W&&Ts()});let t=i.img,e=t.naturalWidth||t.width,n=t.naturalHeight||t.height,s=3800/Math.max(e,n),r=Eo(t,Math.round(e*s),Math.round(n*s)),o=r.data,a=new Uint8Array(r.width*r.height);for(let h=0;h<a.length;h++)a[h]=Math.min(o[h*4],o[h*4+1],o[h*4+2]);i.img=null;let l=i.words&&i.words.length>=8?i.words.map(h=>({...h,x0:Math.round(h.x0*s),x1:Math.round(h.x1*s),y0:Math.round(h.y0*s),y1:Math.round(h.y1*s)})):null,c=++lw;wo.set(c,i),vs.postMessage({id:c,gray:a,width:r.width,height:r.height,k:r.width/i.detW,words:l},[a.buffer])}function Sl(i){pe*=i;for(let t of xe)t.pos.x*=i,t.pos.z*=i,t.group.position.set(t.pos.x*it,0,t.pos.z*it);Io(),xe.forEach(Cs),Ar()}function fw(){let i=W.dims||{};return Zn?W.userMark?`\u05D4\u05DE\u05D9\u05D3\u05D4 \u05DC\u05E4\u05D9 \u05D4\u05E7\u05D5 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05DD (${W.userMark.cm} \u05E1"\u05DE).`:"\u05D4\u05DE\u05D9\u05D3\u05D4 \u05DC\u05E4\u05D9 \u05D4\u05E8\u05D5\u05D7\u05D1 \u05E9\u05D4\u05D6\u05E0\u05EA\u05DD.":i.state?i.state==="reading"?"\u05E7\u05D5\u05E8\u05D0 \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D0\u05EA \u05DE\u05E1\u05E4\u05E8\u05D9 \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA, \u05DB\u05D3\u05D9 \u05DC\u05D3\u05D9\u05D9\u05E7 \u05D0\u05EA \u05D4\u05D2\u05D5\u05D3\u05DC\u2026":W.scaleFrom==="rooms"&&(i.state!=="ok"||i.byRooms)?`\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA \u05D4\u05D7\u05D3\u05E8\u05D9\u05DD \u05E9\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA (${W.roomsUsed===1?"\u05D7\u05D3\u05E8 \u05D0\u05D7\u05D3":W.roomsUsed+" \u05D7\u05D3\u05E8\u05D9\u05DD \u05DE\u05E1\u05DB\u05D9\u05DE\u05D9\u05DD"}). \u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05DC\u05DE\u05E2\u05DC\u05D4.`:i.state==="ok"?`\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9 \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA (${i.used} \u05DE\u05D9\u05D3\u05D5\u05EA \u05DE\u05E1\u05DB\u05D9\u05DE\u05D5\u05EA). \u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05DC\u05DE\u05E2\u05DC\u05D4.`:W.scaleFrom==="sheet"?`\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DB\u05EA\u05D5\u05D1 \u05E2\u05DC \u05D4\u05D3\u05E3 (1:${W.sheet}). \u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05DC\u05DE\u05E2\u05DC\u05D4.`:W.scaleFrom==="area"?`\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05E9\u05D8\u05D7 \u05D4\u05D3\u05D9\u05E8\u05D4 \u05E9\u05DB\u05EA\u05D5\u05D1 \u05E2\u05DC \u05D4\u05D3\u05E3 (${W.area} \u05DE"\u05E8). \u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05DC\u05DE\u05E2\u05DC\u05D4.`:W.scaleFrom==="furn"?`\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05D4\u05E8\u05D4\u05D9\u05D8\u05D9\u05DD \u05E9\u05DE\u05E6\u05D5\u05D9\u05E8\u05D9\u05DD \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA (${W.furnFit.hits} \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD \u05D1\u05D3\u05D9\u05D5\u05E7 \u05D1\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DB\u05EA\u05D5\u05D1\u05D4 \u05DC\u05D9\u05D3\u05DD). \u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05DC\u05DE\u05E2\u05DC\u05D4.`:W.scaleFrom==="paper"?"\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D3\u05E3, \u05D1\u05D4\u05E0\u05D7\u05D4 \u05E9\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05D4\u05D5\u05D0 1:50. \u05D0\u05DD \u05E8\u05D5\u05D7\u05D1 \u05D4\u05D3\u05D9\u05E8\u05D4 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E9\u05D5\u05E0\u05D4, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D5\u05D4\u05DB\u05DC \u05D9\u05EA\u05E2\u05D3\u05DB\u05DF.":W.doorsUsed?`\u05DC\u05D0 \u05DE\u05E6\u05D0\u05EA\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA \u05DB\u05EA\u05D5\u05D1\u05D5\u05EA, \u05D0\u05D6 \u05D4\u05D2\u05D5\u05D3\u05DC \u05D4\u05D5\u05D0 \u05D4\u05E2\u05E8\u05DB\u05D4 \u05DC\u05E4\u05D9 ${W.doorsUsed} \u05D3\u05DC\u05EA\u05D5\u05EA \u05E9\u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA (\u05E4\u05EA\u05D7 \u05E9\u05DC \u05D3\u05DC\u05EA \u05D4\u05D5\u05D0 \u05D1\u05E2\u05E8\u05DA 80 \u05E1"\u05DE). \u05D0\u05DD \u05E8\u05D5\u05D7\u05D1 \u05D4\u05D3\u05D9\u05E8\u05D4 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E9\u05D5\u05E0\u05D4, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D5\u05D4\u05DB\u05DC \u05D9\u05EA\u05E2\u05D3\u05DB\u05DF.`:"\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D0\u05EA \u05DE\u05E1\u05E4\u05E8\u05D9 \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA, \u05D0\u05D6 \u05D4\u05D2\u05D5\u05D3\u05DC \u05D4\u05D5\u05D0 \u05D4\u05E2\u05E8\u05DB\u05D4 \u05DC\u05E4\u05D9 \u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA. \u05D0\u05DD \u05E8\u05D5\u05D7\u05D1 \u05D4\u05D3\u05D9\u05E8\u05D4 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E9\u05D5\u05E0\u05D4, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D5\u05D4\u05DB\u05DC \u05D9\u05EA\u05E2\u05D3\u05DB\u05DF.":"\u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4 \u05D4\u05D2\u05D5\u05D3\u05DC \u05D4\u05D5\u05D0 \u05D4\u05E2\u05E8\u05DB\u05D4 \u05DC\u05E4\u05D9 \u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA."}function Ts(){if(!W)return;let i=Pm(W,pe);document.getElementById("checkNote").textContent=`\u05D6\u05D5\u05D4\u05D5 ${W.walls.length} \u05E7\u05D8\u05E2\u05D9 \u05E7\u05D9\u05E8 \u05D5-${W.openings.length} \u05E4\u05EA\u05D7\u05D9\u05DD. \u05E9\u05D8\u05D7 \u05D4\u05E8\u05E6\u05E4\u05D4 \u05D1\u05E2\u05E8\u05DA ${Math.round(i)} \u05DE"\u05E8. `+(i>350&&W.walls.length>100?'\u05E0\u05E8\u05D0\u05D4 \u05E9\u05D6\u05D5 \u05E7\u05D5\u05DE\u05D4 \u05E9\u05DC\u05DE\u05D4 \u05E9\u05DC \u05D1\u05E0\u05D9\u05D9\u05DF, \u05E2\u05DD \u05DB\u05DE\u05D4 \u05D3\u05D9\u05E8\u05D5\u05EA. \u05DB\u05D3\u05D9 \u05DC\u05D1\u05E0\u05D5\u05EA \u05E8\u05E7 \u05D0\u05EA \u05D4\u05D3\u05D9\u05E8\u05D4 \u05E9\u05DC\u05DB\u05DD, \u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC "\u05D7\u05DC\u05D5\u05E7\u05D4 \u05DC\u05E7\u05D5\u05DE\u05D5\u05EA" \u05D5\u05E1\u05DE\u05E0\u05D5 \u05D0\u05D5\u05EA\u05D4 \u05D1\u05DE\u05E1\u05D2\u05E8\u05EA. ':"")+fw(),document.getElementById("report").textContent=uw(i)}function Io(){Ss=W.bw*pe,vo=W.bh*pe,document.getElementById("aptW").value=(Ss/100).toFixed(1),Sf(),Ts()}function uw(i){let t=W,e=c=>Math.round(c*pe),n=t.walls.filter(c=>c.ext).length,s=t.openings.filter(c=>c.kind==="door"&&c.open&&!c.swing).length,r=t.openings.filter(c=>c.kind==="door").length-s,o=t.openings.length-r-s,a=c=>Math.round(c*100)+"%";return[`\u05E7\u05D5\u05D1\u05E5: ${t.fileName||"\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4"}${t.page?` \xB7 \u05E2\u05DE\u05D5\u05D3 ${t.page}`:""}${t.crop?" (\u05DE\u05E1\u05D2\u05E8\u05EA \u05DE\u05EA\u05D5\u05DA \u05D4\u05E2\u05DE\u05D5\u05D3)":""} \xB7 ${t.srcW}\xD7${t.srcH} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD, \u05E0\u05D1\u05D3\u05E7 \u05D1\u05D2\u05D5\u05D3\u05DC ${t.width}\xD7${t.height}`,...t.paperFixed==="part"?["\u05E6\u05D9\u05DC\u05D5\u05DD \u05D1\u05D6\u05D5\u05D5\u05D9\u05EA: \u05E6\u05D3 \u05D0\u05D7\u05D3 \u05E9\u05DC \u05D4\u05D3\u05E3 \u05DE\u05D7\u05D5\u05E5 \u05DC\u05EA\u05DE\u05D5\u05E0\u05D4. \u05D9\u05D9\u05E9\u05E8\u05EA\u05D9 \u05DC\u05E4\u05D9 \u05E9\u05DC\u05D5\u05E9\u05EA \u05D4\u05E6\u05D3\u05D3\u05D9\u05DD \u05D4\u05D0\u05D7\u05E8\u05D9\u05DD, \u05D5\u05DC\u05DB\u05DF \u05D4\u05D2\u05D5\u05D3\u05DC \u05E4\u05D7\u05D5\u05EA \u05DE\u05D3\u05D5\u05D9\u05E7. \u05E2\u05D3\u05D9\u05E3 \u05DC\u05E6\u05DC\u05DD \u05DB\u05DA \u05E9\u05DB\u05DC \u05D0\u05E8\u05D1\u05E2 \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4."]:t.paperFixed==="paper"?["\u05E6\u05D9\u05DC\u05D5\u05DD \u05D1\u05D6\u05D5\u05D5\u05D9\u05EA: \u05DE\u05E6\u05D0\u05EA\u05D9 \u05D0\u05EA \u05D0\u05E8\u05D1\u05E2 \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA \u05E9\u05DC \u05D4\u05D3\u05E3 \u05D5\u05DE\u05EA\u05D7\u05EA\u05D9 \u05D0\u05D5\u05EA\u05D5 \u05D1\u05D7\u05D6\u05E8\u05D4 \u05DC\u05DE\u05DC\u05D1\u05DF."]:t.paperFixed==="none"?["\u05E6\u05D9\u05DC\u05D5\u05DD: \u05DC\u05D0 \u05DE\u05E6\u05D0\u05EA\u05D9 \u05D0\u05EA \u05E4\u05D9\u05E0\u05D5\u05EA \u05D4\u05D3\u05E3, \u05D0\u05D6 \u05DC\u05D0 \u05D9\u05D9\u05E9\u05E8\u05EA\u05D9 \u05D0\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA. \u05DC\u05EA\u05D5\u05E6\u05D0\u05D4 \u05D4\u05DB\u05D9 \u05D8\u05D5\u05D1\u05D4: \u05D4\u05E0\u05D9\u05D7\u05D5 \u05D0\u05EA \u05D4\u05D3\u05E3 \u05E2\u05DC \u05E9\u05D5\u05DC\u05D7\u05DF \u05DB\u05D4\u05D4 \u05DE\u05DE\u05E0\u05D5, \u05D5\u05E6\u05DC\u05DE\u05D5 \u05DB\u05DA \u05E9\u05DB\u05DC \u05D0\u05E8\u05D1\u05E2 \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4."]:[],...t.layers?["\u05E9\u05DB\u05D1\u05D5\u05EA: \u05D4\u05E7\u05D5\u05D1\u05E5 \u05E9\u05D5\u05DE\u05E8 \u05D0\u05EA \u05D4\u05E9\u05DB\u05D1\u05D5\u05EA \u05E9\u05DC \u05D4\u05D0\u05D3\u05E8\u05D9\u05DB\u05DC, \u05D5\u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05D5\u05D4\u05E4\u05EA\u05D7\u05D9\u05DD \u05E0\u05E7\u05E8\u05D0\u05D5 \u05D9\u05E9\u05E8 \u05DE\u05D4\u05E9\u05DB\u05D1\u05D5\u05EA \u05E9\u05DC\u05D4\u05DD, \u05D1\u05DC\u05D9 \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD \u05D5\u05D8\u05E7\u05E1\u05D8."]:[],t.angle?`\u05D9\u05D9\u05E9\u05D5\u05E8: \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E7\u05D5\u05DE\u05D4 \u05D1-${Math.abs(t.angle)}\xB0, \u05D5\u05D9\u05D5\u05E9\u05E8\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D6\u05D9\u05D4\u05D5\u05D9.`:"\u05D9\u05D9\u05E9\u05D5\u05E8: \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D9\u05E9\u05E8\u05D4.",`\u05E2\u05D5\u05D1\u05D9 \u05E7\u05D9\u05E8\u05D5\u05EA: ${t.thin===t.thick?`\u05E1\u05D5\u05D2 \u05D0\u05D7\u05D3, ${t.thin} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD`:`\u05E7\u05D9\u05E8 \u05D3\u05E7 ${t.thin} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD, \u05E7\u05D9\u05E8 \u05E2\u05D1\u05D4 ${t.thick} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD`}.`,t.scaleFrom==="sheet"?`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4: \u05DB\u05EA\u05D5\u05D1 \u05E2\u05DC \u05D4\u05D3\u05E3 1:${t.sheet}, \u05D5\u05DC\u05E4\u05D9 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D3\u05E3 \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4: ${t.doorsUsed?`\u05D4\u05E2\u05E8\u05DB\u05EA\u05D9 \u05DC\u05E4\u05D9 ${t.doorsUsed} \u05D3\u05DC\u05EA\u05D5\u05EA (\u05E4\u05EA\u05D7 \u05E9\u05DC \u05D3\u05DC\u05EA \u05D4\u05D5\u05D0 \u05D1\u05E2\u05E8\u05DA 80 \u05E1"\u05DE)${t.guessed==="both"?" \u05D9\u05D7\u05D3 \u05E2\u05DD \u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA":""}`:t.guessed==="doors"?'\u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05DC\u05D0 \u05DE\u05E1\u05E4\u05D9\u05E7 \u05DB\u05D3\u05D9 \u05DC\u05D3\u05E2\u05EA \u05D0\u05EA \u05D4\u05D2\u05D5\u05D3\u05DC, \u05D0\u05D6 \u05D4\u05E2\u05E8\u05DB\u05EA\u05D9 \u05DC\u05E4\u05D9 \u05D4\u05D3\u05DC\u05EA\u05D5\u05EA (\u05D3\u05DC\u05EA \u05D4\u05D9\u05D0 \u05D1\u05E2\u05E8\u05DA 78 \u05E1"\u05DE)':t.guessed==="strips"?'\u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05DE\u05E6\u05D5\u05D9\u05E8\u05D9\u05DD \u05D1\u05E7\u05D5\u05D5\u05D9\u05DD \u05D3\u05E7\u05D9\u05DD, \u05D0\u05D6 \u05D4\u05E2\u05E8\u05DB\u05EA\u05D9 \u05DC\u05E4\u05D9 \u05D4\u05E8\u05D5\u05D5\u05D7 \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DC \u05D4\u05E7\u05D9\u05E8 (\u05D1\u05E2\u05E8\u05DA 21 \u05E1"\u05DE)':t.thin===t.thick||t.thick/t.thin<=1.35?'\u05D4\u05E0\u05D7\u05EA\u05D9 \u05E9\u05D4\u05E7\u05D9\u05E8 \u05D4\u05D5\u05D0 20 \u05E1"\u05DE':t.thin<=6*Math.max(t.width,t.height)/1800&&t.thick>2.6*t.thin?'\u05D4\u05E0\u05D7\u05EA\u05D9 \u05E9\u05D4\u05E7\u05D9\u05E8 \u05D4\u05E2\u05D1\u05D4 \u05D4\u05D5\u05D0 \u05D1\u05E2\u05E8\u05DA 26 \u05E1"\u05DE':12*t.thick/t.thin>50?'\u05D4\u05E0\u05D7\u05EA\u05D9 \u05E9\u05D4\u05E7\u05D9\u05E8 \u05D4\u05E2\u05D1\u05D4 \u05D4\u05D5\u05D0 \u05D1\u05E2\u05E8\u05DA 42 \u05E1"\u05DE':'\u05D4\u05E0\u05D7\u05EA\u05D9 \u05E9\u05D4\u05E7\u05D9\u05E8 \u05D4\u05D3\u05E7 \u05D4\u05D5\u05D0 12 \u05E1"\u05DE'}${t.redone?` (\u05E4\u05D9\u05E7\u05E1\u05DC = ${t.redone.before.cmPerPx.toFixed(2)} \u05E1"\u05DE)`:`, \u05D5\u05DC\u05DB\u05DF \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(2)} \u05E1"\u05DE`}.`+(t.scaleFrom==="paper"?t.paperWhy==="near"?` \u05D6\u05D4 \u05E7\u05E8\u05D5\u05D1 \u05DC\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 1:50 (\u05D4\u05E0\u05E4\u05D5\u05E5 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05D5\u05EA \u05D3\u05D9\u05E8\u05D4), \u05D0\u05D6 \u05E7\u05D1\u05E2\u05EA\u05D9 1:50 \u05DC\u05E4\u05D9 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D3\u05E3: \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:` \u05D6\u05D4 \u05E0\u05EA\u05DF \u05D3\u05D9\u05E8\u05D4 \u05D1\u05D2\u05D5\u05D3\u05DC \u05DC\u05D0 \u05D0\u05E4\u05E9\u05E8\u05D9, \u05D0\u05D6 \u05D4\u05E0\u05D7\u05EA\u05D9 \u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 1:50 \u05DC\u05E4\u05D9 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D3\u05E3: \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:"")+(t.scaleFrom==="area"?` \u05E2\u05DC \u05D4\u05D3\u05E3 \u05DB\u05EA\u05D5\u05D1 \u05E9\u05D8\u05D7 \u05D3\u05D9\u05E8\u05D4 ${t.area} \u05DE"\u05E8 (\u05DB\u05D5\u05DC\u05DC \u05E7\u05D9\u05E8\u05D5\u05EA, \u05D4\u05E8\u05E6\u05E4\u05D4 \u05E2\u05E6\u05DE\u05D4 \u05D4\u05D9\u05D0 \u05D1\u05E2\u05E8\u05DA 87% \u05DE\u05DE\u05E0\u05D5), \u05D5\u05E7\u05D1\u05E2\u05EA\u05D9 \u05D0\u05EA \u05D4\u05D2\u05D5\u05D3\u05DC \u05DC\u05E4\u05D9 \u05D6\u05D4: \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:"")+(t.scaleFrom==="furn"?` ${t.furnFit.hits} \u05DE\u05EA\u05D5\u05DA ${t.furnFit.of} \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD \u05DE\u05E6\u05D5\u05D9\u05E8\u05D9\u05DD \u05D1\u05D3\u05D9\u05D5\u05E7 \u05D1\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DB\u05EA\u05D5\u05D1\u05D4 \u05DC\u05D9\u05D3\u05DD \u05D1\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 1:${t.furnFit.scale}: \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:"")+(t.scaleFrom==="rooms"?` \u05DC\u05E4\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05D1\u05EA\u05D5\u05DA ${t.roomsUsed===1?"\u05D7\u05D3\u05E8 \u05D0\u05D7\u05D3":t.roomsUsed+" \u05D7\u05D3\u05E8\u05D9\u05DD"}, \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:"")+(t.scaleFrom==="dims"?" \u05DE\u05E6\u05D0\u05EA\u05D9 \u05D1\u05E2\u05DE\u05D5\u05D3 \u05DB\u05DE\u05D4 \u05D7\u05DC\u05E7\u05D9\u05DD, \u05D0\u05D6 \u05E7\u05E8\u05D0\u05EA\u05D9 \u05E7\u05D5\u05D3\u05DD \u05D0\u05EA \u05DE\u05E1\u05E4\u05E8\u05D9 \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05D5\u05D6\u05D9\u05D4\u05D9\u05EA\u05D9 \u05DC\u05E4\u05D9\u05D4\u05DD.":""),dw(t),`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 \u05D1\u05E4\u05D5\u05E2\u05DC: \u05E4\u05D9\u05E7\u05E1\u05DC = ${pe.toFixed(3)} \u05E1"\u05DE${Zn?t.userMark?` (\u05DC\u05E4\u05D9 \u05E7\u05D5 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA: ${t.userMark.px} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD = ${t.userMark.cm} \u05E1"\u05DE)`:" (\u05DC\u05E4\u05D9 \u05D4\u05E8\u05D5\u05D7\u05D1 \u05E9\u05D4\u05D6\u05E0\u05EA)":""}.`,...t.edits?[`\u05EA\u05D9\u05E7\u05D5\u05E0\u05D9\u05DD \u05D9\u05D3\u05E0\u05D9\u05D9\u05DD: ${t.edits} (\u05E7\u05D9\u05E8\u05D5\u05EA \u05D5\u05E4\u05EA\u05D7\u05D9\u05DD \u05E9\u05E0\u05DE\u05D7\u05E7\u05D5 \u05D0\u05D5 \u05E0\u05D5\u05E1\u05E4\u05D5 \u05D1\u05D9\u05D3).`]:[],...t.redone?[`\u05D6\u05D9\u05D4\u05D5\u05D9 \u05E9\u05E0\u05D9: \u05D4\u05D4\u05E2\u05E8\u05DB\u05D4 \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 (\u05E4\u05D9\u05E7\u05E1\u05DC = ${t.redone.before.cmPerPx.toFixed(2)} \u05E1"\u05DE) ${t.doorsUsed?"\u05E9\u05D9\u05DE\u05E9\u05D4 \u05DC\u05D4\u05EA\u05D7\u05DC\u05D4, \u05D5\u05D0\u05D6 \u05D6\u05D9\u05D4\u05D9\u05EA\u05D9 \u05E9\u05D5\u05D1 \u05D5\u05D3\u05D9\u05D9\u05E7\u05EA\u05D9":"\u05D4\u05D9\u05D9\u05EA\u05D4 \u05E8\u05D7\u05D5\u05E7\u05D4 \u05DE\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05D4\u05D0\u05DE\u05D9\u05EA\u05D9, \u05D0\u05D6 \u05D6\u05D9\u05D4\u05D9\u05EA\u05D9 \u05E9\u05D5\u05D1 \u05DC\u05E4\u05D9\u05D5"}. \u05E7\u05D5\u05D3\u05DD: ${t.redone.before.walls} \u05E7\u05D9\u05E8\u05D5\u05EA, \u05E6\u05D9\u05D5\u05DF ${a(t.redone.before.quality)}.`]:[],`\u05DE\u05D9\u05DC\u05D5\u05D9 \u05E7\u05D5\u05D5\u05E7\u05D5\u05D5: ${t.close?`\u05DB\u05DF (${t.close} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD), \u05DB\u05D9 \u05D1\u05DC\u05D9 \u05DE\u05D9\u05DC\u05D5\u05D9 \u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D4 \u05D3\u05D9\u05E8\u05D4 \u05E1\u05D1\u05D9\u05E8\u05D4`:"\u05DC\u05D0 \u05D4\u05D9\u05D4 \u05E6\u05E8\u05D9\u05DA"}.`,`\u05E0\u05D9\u05E1\u05D9\u05D5\u05E0\u05D5\u05EA: ${t.tries.map(c=>`${c.hollowed==="pen"?"\u05E7\u05D9\u05E8\u05D5\u05EA \u05DC\u05E4\u05D9 \u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D5":c.hollowed?"\u05E7\u05D9\u05E8\u05D5\u05EA \u05D7\u05DC\u05D5\u05DC\u05D9\u05DD":c.free?"\u05E7\u05D9\u05E8\u05D5\u05EA \u05D1\u05E9\u05E0\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05DB\u05DC \u05D4\u05D3\u05E3":c.close?"\u05DE\u05D9\u05DC\u05D5\u05D9 "+c.close:"\u05E8\u05D2\u05D9\u05DC"}: ${c.walls} \u05E7\u05D9\u05E8\u05D5\u05EA, \u05E6\u05D9\u05D5\u05DF ${c.quality}`).join(" \xB7 ")}`,`\u05E7\u05D9\u05E8\u05D5\u05EA: ${t.walls.length} \u05E7\u05D8\u05E2\u05D9\u05DD (${n} \u05D7\u05D9\u05E6\u05D5\u05E0\u05D9\u05D9\u05DD/\u05E2\u05D1\u05D9\u05DD, ${t.walls.length-n} \u05E4\u05E0\u05D9\u05DE\u05D9\u05D9\u05DD/\u05D3\u05E7\u05D9\u05DD)`+(()=>{let c=t.walls.filter(u=>u.outline&&!u.single).length,h=t.walls.filter(u=>u.single).length,f=[];c&&f.push(`${c} \u05DE\u05E6\u05D5\u05D9\u05E8\u05D9\u05DD \u05D1\u05E9\u05E0\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD \u05D3\u05E7\u05D9\u05DD (\u05E8\u05D9\u05E7\u05D9\u05DD \u05D0\u05D5 \u05D1\u05E7\u05D5\u05D5\u05E7\u05D5\u05D5)`),h&&f.push(`${h} \u05DE\u05E6\u05D5\u05D9\u05E8\u05D9\u05DD \u05D1\u05E7\u05D5 \u05D1\u05D5\u05D3\u05D3`);let d=t.slants||[];return d.length&&f.push(`${d.length} \u05D1\u05D0\u05DC\u05DB\u05E1\u05D5\u05DF (\u05E0\u05D5\u05E1\u05E4\u05D9\u05DD \u05E2\u05DC \u05D4\u05E1\u05E4\u05D9\u05E8\u05D4)`),f.length?`, \u05DE\u05EA\u05D5\u05DB\u05DD ${f.join(" \u05D5-")}.`:"."})(),`\u05E4\u05EA\u05D7\u05D9\u05DD: ${r} \u05D3\u05DC\u05EA\u05D5\u05EA/\u05DE\u05E2\u05D1\u05E8\u05D9\u05DD, ${o} \u05D7\u05DC\u05D5\u05E0\u05D5\u05EA${s?`, ${s} \u05DE\u05E2\u05D1\u05E8\u05D9\u05DD \u05E8\u05D7\u05D1\u05D9\u05DD \u05E9\u05E0\u05E9\u05D0\u05E8\u05D5 \u05E4\u05EA\u05D5\u05D7\u05D9\u05DD`:""}. \u05E4\u05EA\u05D7 = \u05E8\u05D5\u05D5\u05D7 \u05E9\u05DC 55 \u05E2\u05D3 330 \u05E1"\u05DE \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05E7\u05D8\u05E2\u05D9 \u05E7\u05D9\u05E8 \u05D1\u05D0\u05D5\u05EA\u05D5 \u05E7\u05D5; \u05D7\u05DC\u05D5\u05DF = \u05D9\u05E9 \u05D1\u05D5 \u05E7\u05D5 \u05D3\u05E7 \u05DC\u05D0\u05D5\u05E8\u05DB\u05D5.`,`\u05D2\u05D5\u05D3\u05DC \u05D4\u05D3\u05D9\u05E8\u05D4: ${(Ss/100).toFixed(1)} \xD7 ${(vo/100).toFixed(1)} \u05DE' (\u05DC\u05E4\u05D9 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05D4\u05E7\u05D9\u05E6\u05D5\u05E0\u05D9\u05D9\u05DD), \u05E8\u05E6\u05E4\u05D4 \u05D1\u05E2\u05E8\u05DA ${Math.round(i)} \u05DE"\u05E8.`,`\u05E8\u05E6\u05E4\u05D4: ${t.floorMode==="closed"?"\u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05E1\u05D5\u05D2\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05D3\u05D9\u05E8\u05D4, \u05D5\u05D4\u05E8\u05E6\u05E4\u05D4 \u05D4\u05D9\u05D0 \u05DB\u05DC \u05DE\u05D4 \u05E9\u05D1\u05E4\u05E0\u05D9\u05DD.":t.floorMode==="bridged"?"\u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D4\u05D7\u05D9\u05E6\u05D5\u05E0\u05D9\u05D9\u05DD \u05DC\u05D0 \u05E1\u05D2\u05D5\u05E8\u05D9\u05DD, \u05D0\u05D6 \u05D4\u05DE\u05E9\u05DB\u05EA\u05D9 \u05DB\u05DC \u05E7\u05D9\u05E8 \u05E9\u05E0\u05E7\u05D8\u05E2 \u05D1\u05E7\u05D5 \u05D9\u05E9\u05E8 \u05E2\u05D3 \u05D4\u05E7\u05D9\u05E8 \u05D4\u05D1\u05D0 (\u05E2\u05D3 4.5 \u05DE'), \u05D5\u05D4\u05E8\u05E6\u05E4\u05D4 \u05D4\u05D9\u05D0 \u05DE\u05D4 \u05E9\u05D1\u05E4\u05E0\u05D9\u05DD. \u05DB\u05DA \u05DE\u05E8\u05E4\u05E1\u05EA \u05D0\u05D5 \u05D7\u05D3\u05E8 \u05DE\u05D3\u05E8\u05D2\u05D5\u05EA \u05E4\u05EA\u05D5\u05D7\u05D9\u05DD \u05DC\u05D0 \u05E0\u05D7\u05E9\u05D1\u05D9\u05DD \u05D7\u05DC\u05E7 \u05DE\u05D4\u05D3\u05D9\u05E8\u05D4.":"\u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D4\u05D7\u05D9\u05E6\u05D5\u05E0\u05D9\u05D9\u05DD \u05DC\u05D0 \u05E1\u05D2\u05D5\u05E8\u05D9\u05DD (\u05E4\u05EA\u05D7 \u05D2\u05D3\u05D5\u05DC \u05D0\u05D5 \u05E6\u05D3 \u05E9\u05DE\u05E6\u05D5\u05D9\u05E8 \u05D1\u05E7\u05D5 \u05D3\u05E7), \u05D5\u05DC\u05DB\u05DF \u05E8\u05E6\u05E4\u05D4 = \u05DE\u05E7\u05D5\u05DD \u05E9\u05D9\u05E9 \u05E7\u05D9\u05E8 \u05D1\u05DC\u05E4\u05D7\u05D5\u05EA 3 \u05DE\u05EA\u05D5\u05DA 4 \u05D4\u05DB\u05D9\u05D5\u05D5\u05E0\u05D9\u05DD."}`,...(t.decks||[]).length?[`\u05DE\u05E8\u05E4\u05E1\u05D5\u05EA \u05E4\u05EA\u05D5\u05D7\u05D5\u05EA: ${t.decks.length} (${t.decks.map(c=>`${Math.round(c.area)} \u05DE"\u05E8, ${c.boards?"\u05DC\u05E4\u05D9 \u05E8\u05D9\u05E6\u05D5\u05E3 \u05E7\u05E8\u05E9\u05D9\u05DD":"\u05DC\u05E4\u05D9 \u05E7\u05D5 \u05D4\u05DE\u05E2\u05E7\u05D4 \u05D5\u05D4\u05E4\u05EA\u05D7 \u05E9\u05D9\u05D5\u05E6\u05D0 \u05D0\u05DC\u05D9\u05D4"}`).join("; ")}). \u05D1\u05E0\u05D9\u05EA\u05D9 \u05DB\u05DC \u05D0\u05D7\u05EA \u05DB\u05E8\u05E6\u05E4\u05D4 \u05E0\u05E4\u05E8\u05D3\u05EA \u05E2\u05DD \u05DE\u05E2\u05E7\u05D4. \u05D4\u05DF \u05DC\u05D0 \u05E0\u05E1\u05E4\u05E8\u05D5\u05EA \u05D1\u05E9\u05D8\u05D7 \u05D4\u05D3\u05D9\u05E8\u05D4.`]:[],...t.garden?["\u05D7\u05E6\u05E8: \u05DE\u05E6\u05D0\u05EA\u05D9 \u05E9\u05D8\u05D7 \u05D2\u05D3\u05D5\u05DC \u05E9\u05DE\u05E6\u05D5\u05D9\u05E8 \u05D1\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E7\u05D8\u05E0\u05D5\u05EA. \u05D4\u05D5\u05D0 \u05DC\u05D0 \u05E0\u05D7\u05E9\u05D1 \u05E8\u05E6\u05E4\u05D4, \u05D5\u05D2\u05D3\u05E8 \u05DE\u05E0\u05D5\u05EA\u05E7\u05EA \u05DE\u05D4\u05D1\u05D9\u05EA \u05E9\u05E2\u05D5\u05DE\u05D3\u05EA \u05DC\u05D9\u05D3\u05D5 \u05DC\u05D0 \u05E0\u05D7\u05E9\u05D1\u05EA \u05E7\u05D9\u05E8."]:[],`\u05E6\u05D9\u05D5\u05DF \u05DB\u05DC\u05DC\u05D9: ${a(t.quality)} \u05DE\u05D4\u05DE\u05DC\u05D1\u05DF \u05E9\u05E1\u05D1\u05D9\u05D1 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05D4\u05D5\u05D0 \u05E8\u05E6\u05E4\u05D4. \u05DE\u05EA\u05D7\u05EA \u05DC-25% \u05D4\u05E2\u05DE\u05D5\u05D3 \u05DE\u05D5\u05D5\u05EA\u05E8.`,`\u05DC\u05D0 \u05E0\u05D1\u05D3\u05E7: ${(t.roomLabels||[]).some(c=>!c.out)?"\u05E9\u05DE\u05D5\u05EA \u05D7\u05D3\u05E8\u05D9\u05DD \u05E9\u05DC\u05D0 \u05DB\u05EA\u05D5\u05D1\u05D9\u05DD \u05DB\u05D8\u05E7\u05E1\u05D8":"\u05E9\u05DE\u05D5\u05EA \u05D7\u05D3\u05E8\u05D9\u05DD"}${t.words&&t.words.length>=3?"":", \u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05DB\u05EA\u05D5\u05D1\u05D9\u05DD \u05DC\u05D0\u05D5\u05E8\u05DA (\u05DE\u05E1\u05D5\u05D1\u05D1\u05D9\u05DD)"}. \u05E7\u05D9\u05E8 \u05D1\u05E7\u05D5 \u05D1\u05D5\u05D3\u05D3 \u05E0\u05DE\u05E6\u05D0 \u05E8\u05E7 \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D9\u05E9\u05E8, \u05D1\u05D0\u05D5\u05E8\u05DA \u05DE\u05D8\u05E8 \u05DC\u05E4\u05D7\u05D5\u05EA, \u05D5\u05E0\u05D5\u05D2\u05E2 \u05D1\u05E7\u05D9\u05E8\u05D5\u05EA \u05D1\u05E9\u05E0\u05D9 \u05E7\u05E6\u05D5\u05EA\u05D9\u05D5.`].join(`
`)}function dw(i){let t=i.dims||{},e=t.ms?` (${(t.ms/1e3).toFixed(1)} \u05E9\u05E0\u05D9\u05D5\u05EA)`:"";if(!t.state)return"\u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA: \u05DC\u05D0 \u05E0\u05E7\u05E8\u05D0\u05D5 (\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4).";if(t.state==="reading")return"\u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA: \u05E2\u05D5\u05D3 \u05E7\u05D5\u05E8\u05D0\u2026";if(t.state==="error")return`\u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA: \u05D4\u05E7\u05E8\u05D9\u05D0\u05D4 \u05E0\u05DB\u05E9\u05DC\u05D4 (${t.why}). \u05E0\u05E9\u05D0\u05E8\u05EA\u05D9 \u05E2\u05DD \u05D4\u05D4\u05E2\u05E8\u05DB\u05D4.`;let n=t.source==="pdf"?`\u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA: \u05E7\u05E8\u05D0\u05EA\u05D9 ${t.nums} \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05D4\u05D8\u05E7\u05E1\u05D8 \u05E9\u05D1\u05E7\u05D5\u05D1\u05E5 \u05D4-PDF (\u05DE\u05D3\u05D5\u05D9\u05E7, \u05D1\u05DC\u05D9 \u05DC\u05E0\u05D7\u05E9 \u05DE\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4, \u05DB\u05D5\u05DC\u05DC \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DC\u05D0\u05D5\u05E8\u05DA), \u05DC-${t.lines} \u05DE\u05D4\u05DD \u05DE\u05E6\u05D0\u05EA\u05D9 \u05E7\u05D5 \u05DE\u05D9\u05D3\u05D4 \u05E2\u05DD \u05E1\u05D9\u05DE\u05E0\u05D9 \u05E7\u05E6\u05D4`:`\u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA: \u05D6\u05D9\u05D4\u05D9\u05EA\u05D9 ${t.nums} \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD, \u05DC-${t.lines} \u05DE\u05D4\u05DD \u05DE\u05E6\u05D0\u05EA\u05D9 \u05E7\u05D5 \u05DE\u05D9\u05D3\u05D4 \u05E2\u05DD \u05E1\u05D9\u05DE\u05E0\u05D9 \u05E7\u05E6\u05D4`;return t.state==="ok"?`${n}, \u05D5-${t.used} \u05DE\u05E1\u05DB\u05D9\u05DE\u05D9\u05DD \u05D1\u05D9\u05E0\u05D9\u05D4\u05DD: \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(3)} \u05E1"\u05DE. \u05DC\u05E4\u05D9 \u05D6\u05D4 \u05E7\u05D1\u05E2\u05EA\u05D9 \u05D0\u05EA \u05D4\u05D2\u05D5\u05D3\u05DC${e}.`:t.state==="odd"?`${n}. \u05D9\u05E6\u05D0 \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(3)} \u05E1"\u05DE, \u05E8\u05D7\u05D5\u05E7 \u05DE\u05D3\u05D9 \u05DE\u05D4\u05D4\u05E2\u05E8\u05DB\u05D4, \u05D0\u05D6 \u05DC\u05D0 \u05D4\u05E9\u05EA\u05DE\u05E9\u05EA\u05D9 \u05D1\u05D6\u05D4${e}.`:`${n}. ${t.why||"\u05DC\u05D0 \u05DE\u05E1\u05E4\u05D9\u05E7 \u05DE\u05E1\u05DB\u05D9\u05DE\u05D9\u05DD"}, \u05D0\u05D6 \u05E0\u05E9\u05D0\u05E8\u05EA\u05D9 \u05E2\u05DD \u05D4\u05D4\u05E2\u05E8\u05DB\u05D4${e}.`}async function pw(){return $n||($n=await import(new URL("pdf/pdf.js",import.meta.url).href),$n.GlobalWorkerOptions.workerSrc=new URL("pdf/pdf.worker.js",import.meta.url).href),$n}async function Um(i,t){let e=await Nn.getPage(i),n=e.getViewport({scale:1}),s=e.getViewport({scale:t/Math.max(n.width,n.height)}),r=document.createElement("canvas");r.width=Math.round(s.width),r.height=Math.round(s.height);let o=r.getContext("2d",{willReadFrequently:!0});return o.fillStyle="#fff",o.fillRect(0,0,r.width,r.height),await e.render({canvasContext:o,viewport:s}).promise,{c:r,page:e,vp:s}}async function mw(i,t){let e=await i.getTextContent(),n=[],s=[],r=[],o=[],a=gw(e.items,t);for(let h of e.items){let f=nu(h.str);if(f){let _=$n.Util.transform(t.transform,h.transform),b=Math.hypot(_[2],_[3]);_[0]>0&&o.push({...f,cx:_[4]+((h.width||0)*t.scale||h.str.length*b*.5)/2,cy:_[5]-b*.36})}if(/[\u05D0-\u05EA]/.test(h.str||"")){let _=$n.Util.transform(t.transform,h.transform),b=Math.hypot(_[2],_[3]),A=Math.hypot(_[0],_[1]);b&&A&&Math.abs(_[0]/A)>.95&&r.push({str:h.str.trim(),x0:_[4],x1:_[4]+((h.width||0)*t.scale||h.str.length*b*.5),y:_[5],fh:b});continue}let d=(h.str||"").replace(/\s+/g,""),u=/^(\d{2,3})\/(\d{2,3})(?:[-/]\d{2,3})?$/.exec(d);if(u){let _=$n.Util.transform(t.transform,h.transform),b=Math.hypot(_[2],_[3]),A=(h.width||0)*t.scale||d.length*b*.55;s.push({cx:_[4]+A/2,cy:_[5]-b*.36,w:+u[1],d:+u[2]});continue}if(!d||!/^[\d.,]+$/.test(d))continue;let m=$n.Util.transform(t.transform,h.transform),x=Math.hypot(m[2],m[3]),p=Math.hypot(m[0],m[1]);if(!x||!p)continue;let g=m[0]/p,M=m[1]/p,y=(h.width||0)*t.scale||d.length*x*.55;Math.abs(g)<.95&&Math.abs(M)<.95||n.push({str:d,ox:m[4],oy:m[5],dx:g,dy:M,len:y,fh:x})}n.sort((h,f)=>Math.abs(h.dx)>.5?h.oy-f.oy||h.ox-f.ox:h.ox-f.ox||h.oy-f.oy);let l=[];for(let h of n){let f=l[l.length-1];if(f&&f.dx===h.dx&&f.dy===h.dy&&Math.abs(f.fh-h.fh)<.2*h.fh){let d=f.ox+f.dx*f.len,u=f.oy+f.dy*f.len,m=(h.ox-d)*h.dx+(h.oy-u)*h.dy,x=Math.abs((h.ox-d)*h.dy-(h.oy-u)*h.dx);if(m>-.3*h.fh&&m<.35*h.fh&&x<.25*h.fh){f.str+=h.str,f.len=m+h.len+f.len;continue}}l.push({...h})}let c=[];for(let h of l){let f=h.str.replace(",",".");if(/^\d{1,2}\.\d{2}$/.test(f)&&(f=String(Math.round(+f*100))),!/^\d{2,4}$/.test(f))continue;let d=h.dy,u=-h.dx,m=.72*h.fh,x=[h.ox,h.ox+h.dx*h.len,h.ox+d*m,h.ox+h.dx*h.len+d*m],p=[h.oy,h.oy+h.dy*h.len,h.oy+u*m,h.oy+h.dy*h.len+u*m];c.push({t:f,c:100,vertical:Math.abs(h.dy)>.5,x0:Math.round(Math.min(...x)),x1:Math.round(Math.max(...x)),y0:Math.round(Math.min(...p)),y1:Math.round(Math.max(...p))})}return{words:c,furn:s,rooms:Mw(r),area:a,sizes:s.filter(h=>Math.min(h.w,h.d)<100).length>2?[]:o}}function gw(i,t){let e=[],n=i.filter(r=>(r.str||"").trim()).map(r=>{let o=$n.Util.transform(t.transform,r.transform),a=Math.hypot(o[2],o[3]);return{str:r.str.trim(),x0:o[4],x1:o[4]+((r.width||0)*t.scale||r.str.length*a*.5),y:o[5],fh:a}}).sort((r,o)=>r.x0-o.x0);for(let r of n){let o=e.find(a=>Math.abs(a.y-r.y)<.3*r.fh&&Math.abs(a.fh-r.fh)<.3*r.fh&&r.x0-a.x1<1.5*r.fh);o?(o.t+=" "+r.str,o.x1=Math.max(o.x1,r.x1)):e.push({y:r.y,fh:r.fh,x1:r.x1,t:r.str})}let s=new Set;for(let{t:r}of e){let o=r.replace(/\s/g,"");if(!/שטחה?דירה|הריד(?:ה)?חטש/.test(o)&&!(/שטח/.test(o)&&/דירה/.test(o)&&o.length<24))continue;let a=(r.match(/\d+(?:\.\d+)?/g)||[]).map(Number).filter(l=>l>=25&&l<=400);a.length===1&&s.add(a[0])}return s.size===1?[...s][0]:0}function Mw(i){i.sort((c,h)=>c.y-h.y||c.x0-h.x0);let t=[];for(let c of i){let h=t.find(f=>Math.abs(f.y-c.y)<.3*c.fh&&Math.abs(f.fh-c.fh)<.3*c.fh&&c.x0-f.x1<1.2*c.fh&&f.x0-c.x1<1.2*c.fh);h?(h.parts.push(c),h.x0=Math.min(h.x0,c.x0),h.x1=Math.max(h.x1,c.x1)):t.push({y:c.y,fh:c.fh,x0:c.x0,x1:c.x1,parts:[c]})}let e=c=>c.replace(/[^\u05D0-\u05EA]/g,"").replace(/ם/g,"\u05DE").replace(/ן/g,"\u05E0").replace(/ץ/g,"\u05E6").replace(/ף/g,"\u05E4").replace(/ך/g,"\u05DB"),n=xw.map(e),s=c=>n.some(h=>e(c).includes(h)),r=[],o=[],a=yw.map(e);for(let c of t){let h=[...c.parts].sort((m,x)=>x.x0-m.x0).map(m=>m.str).join(" ").replace(/\s+/g," ").trim(),f=[...[...c.parts].sort((m,x)=>m.x0-x.x0).map(m=>m.str).join(" ")].reverse().join("").replace(/\s+/g," ").trim();if(a.includes(e(h))||a.includes(e(f))){o.push({cx:(c.x0+c.x1)/2,cy:c.y-c.fh*.35,name:"",out:!0});continue}let d=s(h)?h:s(f)?f:null;if(!d||d.split(" ").length>4)continue;let u=e(d);for(let m of[...n].sort((x,p)=>p.length-x.length))u=u.split(m).join("");u.replace(/חדר|שירות|ו/g,"").length>2||r.push({cx:(c.x0+c.x1)/2,cy:c.y-c.fh*.35,fh:c.fh,name:d.replace(/ממ\s*"?\s*ד/g,'\u05DE\u05DE"\u05D3')})}r.sort((c,h)=>c.cy-h.cy);let l=[];for(let c of r){let h=l.find(f=>c.cy-f.last<1.9*c.fh&&Math.abs(c.cx-f.cx)<3*c.fh);h?(h.lines.push(c.name),h.last=c.cy,h.cy=(h.first+c.cy)/2):l.push({cx:c.cx,cy:c.cy,first:c.cy,last:c.cy,lines:[c.name]})}return l.map(c=>({cx:c.cx,cy:c.cy,name:c.lines.join(`
`)})).concat(o)}async function _w(i){if(!qn){De("\u05E4\u05D5\u05EA\u05D7 \u05D0\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D4-PDF\u2026");try{let t=await pw();Es=!1,Nn=await t.getDocument({data:new Uint8Array(await i.arrayBuffer()),isEvalSupported:!1}).promise}catch{Nn=null,De("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D4-PDF. \u05D0\u05DD \u05D4\u05D5\u05D0 \u05E0\u05E2\u05D5\u05DC \u05D1\u05E1\u05D9\u05E1\u05DE\u05D4, \u05E9\u05DE\u05E8\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05D1\u05DC\u05D9 \u05E1\u05D9\u05E1\u05DE\u05D4, \u05D0\u05D5 \u05E6\u05DC\u05DE\u05D5 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA.",!0);return}if(So=i.name,De(""),Nn.numPages===1){Rf([{page:1}]);return}vw()}}async function vw(){let i=Nn.numPages,t=Nn;wr.replaceChildren(),document.getElementById("pagesCount").textContent=`\u05D1\u05E7\u05D5\u05D1\u05E5 ${i} \u05E2\u05DE\u05D5\u05D3\u05D9\u05DD.`;let e=[],n=[];for(let s=1;s<=i;s++){let r=document.createElement("label");r.className="pg";let o=document.createElement("input");o.type="checkbox",o.value=s;let a=document.createElement("canvas");a.width=180,a.height=128;let l=document.createElement("span");l.textContent=`\u05E2\u05DE\u05D5\u05D3 ${s}`;let c=document.createElement("em");c.textContent="\u05D1\u05D5\u05D3\u05E7\u2026",r.append(o,a,l,c),wr.append(r),e.push({box:o,cv:a,tag:c})}xl(),Ao.showModal(),qi=qi||new Worker("plan-worker.js");for(let s=1;s<=i;s++){if(Nn!==t||!Ao.open)return;let{box:r,cv:o,tag:a}=e[s-1],l;try{l=await Um(s,1200),o.width=360,o.height=Math.round(360*l.c.height/l.c.width),o.getContext("2d").drawImage(l.c,0,0,o.width,o.height);let c=l.c.getContext("2d").getImageData(0,0,l.c.width,l.c.height),h=await new Promise((p,g)=>{qi.onmessage=M=>M.data.ok?p(M.data.r):g(new Error(M.data.error)),qi.onerror=g,qi.postMessage({data:c.data,width:c.width,height:c.height},[c.data.buffer])}),f="";try{f=(await(await Nn.getPage(s)).getTextContent()).items.map(p=>p.str).join(" ").replace(/\s+/g," ")}catch{}let u=!/(תכנית|תוכנית)\s*(בניה|בנייה|קומה|קומת|מפלס|דירה|ריהוט|העמדה|חלוקה|אדריכלית)/.test(f)&&/פרטים|פרטי |חזית|חתך|חתכים/.test(f),m=h.walls.length>=8&&h.quality>=.3&&!u,x=m&&h.openings.filter(p=>p.swing||p.kind==="window").length>=3;m&&!x&&n.push(r),a.textContent=x?"\u05E0\u05E8\u05D0\u05D4 \u05DB\u05DE\u05D5 \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA":u?"\u05D3\u05E3 \u05E4\u05E8\u05D8\u05D9\u05DD \u05D0\u05D5 \u05D7\u05D6\u05D9\u05EA\u05D5\u05EA, \u05DC\u05D0 \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA":"\u05DC\u05D0 \u05E0\u05E8\u05D0\u05D4 \u05DB\u05DE\u05D5 \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA",a.classList.toggle("yes",x),x&&!r.dataset.touched&&(r.checked=!0)}catch{a.textContent="\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7"}xl()}if(!wr.querySelector("input:checked")){for(let s of n)s.dataset.touched||(s.checked=!0);xl()}}function xl(){let i=wr.querySelectorAll("input:checked").length,t=document.getElementById("buildPages");t.disabled=!i,t.textContent=i?i===1?"\u05D1\u05E0\u05D9\u05D9\u05EA \u05D4\u05E2\u05DE\u05D5\u05D3 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05D9":`\u05D1\u05E0\u05D9\u05D9\u05EA ${i} \u05D4\u05E7\u05D5\u05DE\u05D5\u05EA \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05D9`:"\u05E1\u05DE\u05E0\u05D5 \u05DC\u05E4\u05D7\u05D5\u05EA \u05E2\u05DE\u05D5\u05D3 \u05D0\u05D7\u05D3"}async function Rf(i){Ve>=0&&Dm(),Ce=i.map(t=>({page:0,img:null,crop:null,...t,st:null,failed:!1})),Cf(),Ve=-1;for(let t of xe)Ge.remove(t.group);xe.length=0,Zi(null),await Uo(0)}function Cf(){Ce.forEach((i,t)=>{i.name=Ce.length>1?`\u05E7\u05D5\u05DE\u05D4 ${t+1}`:i.page?`\u05E2\u05DE\u05D5\u05D3 ${i.page}`:""})}function Ml(i,t,e){let n=Math.max(0,Math.round(i.x)),s=Math.max(0,Math.round(i.y)),r=Math.min(t,Math.round(i.x+i.w)),o=Math.min(e,Math.round(i.y+i.h));return{x:n,y:s,w:Math.max(1,r-n),h:Math.max(1,o-s)}}function Dm(){let i=Ce[Ve];if(!(!i||!W)){i.st={plan:W,cmPerPx:pe,cx:Kn,cy:jn,userScaled:Zn,placed:xe.splice(0)};for(let t of i.st.placed)Ge.remove(t.group);Zi(null)}}async function Nm(i){let t,e=null,n=[],s=[],r=[],o=0,a=[],l={};if(i.page){let h=await Um(i.page,3800);t=h.c;try{({words:n,furn:s,rooms:r,area:o,sizes:a}=await mw(h.page,h.vp))}catch{}try{l=await bw(h.page,h.c.width)}catch{}try{e=await tu($n,Nn,h.page,h.vp)}catch{}}else t=i.img;let c=ww(t);return c&&({src:t,clean:e,words:n,furn:s,rooms:r,sizes:a}=dm({src:t,clean:e,words:n,furn:s,rooms:r,sizes:a},c)),i.crop?{...dm({src:t,clean:e,words:n,furn:s,rooms:r,sizes:a},i.crop,i.others),...l}:{src:t,clean:e,words:n,furn:s,rooms:r,area:o,sizes:a,...l}}function ww(i){let t=i.naturalWidth||i.width,e=i.naturalHeight||i.height,n=450,s=Math.round(e*n/t);if(t<900||s<100||s>1200)return null;let r=Eo(i,n,s);return Jf(r,t/n)}function dm({src:i,clean:t,words:e,furn:n,rooms:s,sizes:r},o,a){let{x:l,y:c,w:h,h:f}=o,d=x=>{let p=document.createElement("canvas");p.width=h,p.height=f;let g=p.getContext("2d",{willReadFrequently:!0});if(g.fillStyle="#fff",g.fillRect(0,0,h,f),g.drawImage(x,l,c,h,f,0,0,h,f),a&&a.length){let M=o.core,y=12;for(let _ of a)g.fillRect(_.x-l-y,_.y-c-y,_.w+2*y,_.h+2*y);g.drawImage(x,M.x-y,M.y-y,M.w+2*y,M.h+2*y,M.x-l-y,M.y-c-y,M.w+2*y,M.h+2*y)}return p},u=d(i);t&&(t=d(t)),e=e.filter(x=>{let p=(x.x0+x.x1)/2,g=(x.y0+x.y1)/2;return p>l&&p<l+h&&g>c&&g<c+f}).map(x=>({...x,x0:x.x0-l,x1:x.x1-l,y0:x.y0-c,y1:x.y1-c}));let m=x=>x.filter(p=>p.cx>l&&p.cx<l+h&&p.cy>c&&p.cy<c+f).map(p=>({...p,cx:p.cx-l,cy:p.cy-c}));return n=m(n),s=m(s),r=m(r),{src:u,clean:t,words:e,furn:n,rooms:s,sizes:r}}async function bw(i,t){let e=i.getViewport({scale:1}),n=2.54/72,s=Math.max(e.width,e.height)/Math.min(e.width,e.height),r={cm50:e.width*n*50/t,sheetA:Math.abs(s/Math.SQRT2-1)<.05},o=await i.getTextContent(),a=o.items.map(c=>c.str||"").join(" "),l=new Map;for(let c of a.matchAll(/(?:^|[^\d.])1\s*:\s*(\d{2,3})(?![\d.])/g)){let h=+c[1];h>=20&&h<=500&&l.set(h,(l.get(h)||0)+1)}if(l.size){let c=[...l].sort((h,f)=>f[1]-h[1]||h[0]-f[0])[0][0];r.sheet=c,r.cmPerSrc=e.width*n*c/t}return r}async function Uo(i){if(qn||i===Ve)return;qn=!0;let t=null;try{let e=Ve;Ve>=0&&Dm(),Ve=i,To();let n=Ce[i];if(n.st){({plan:W,cmPerPx:pe,cx:Kn,cy:jn,userScaled:Zn}=n.st),xe.push(...n.st.placed),n.st=null;for(let p of xe)p.group.position.set(p.pos.x*it,0,p.pos.z*it),Ge.add(p.group);Io(),El(),xe.forEach(Cs),Ar(),De(""),pf();return}De(n.page?`\u05DE\u05E6\u05D9\u05D9\u05E8 \u05D0\u05EA \u05E2\u05DE\u05D5\u05D3 ${n.page}\u2026`:"\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u2026");let{src:s,clean:r,words:o,furn:a,rooms:l,area:c,sizes:h,cmPerSrc:f,cm50:d,sheetA:u,sheet:m}=await Nm(n);Ef=Ce.length>1?`${So} \xB7 ${n.name}`:So;let x=await Cm(s,{clean:r,words:o,furn:a,rooms:l,area:c,sizes:h,page:n.page,crop:n.crop,split:!n.crop&&!n.whole,cmPerSrc:n.cm||f,byDims:!!n.cm,cm50:d,sheetA:u,sheet:m});if(x&&x.split)Ve=-1,t=()=>Sw(i,s,x.split,e,x.cm);else if(!x){if(n.failed=!0,e>=0&&Ce[e]&&Ce[e].st){let p=gl.textContent;Ve=-1,t=async()=>{await Uo(e),De(p,!0)}}else Ve=-1;To()}pf()}finally{qn=!1}t&&await t()}async function Sw(i,t,e,n,s=0){let r=await Fm(t,e),o=Ce[i];r?(Ce.splice(i,1,...r.map(a=>({page:o.page,img:o.img,crop:a,others:a.core?e.map(l=>l.core).filter(l=>l&&(l.x!==a.core.x||l.y!==a.core.y)):[],cm:s,st:null,failed:!1}))),Cf()):o.whole=!0,To(),await Uo(i)}function pf(){let i=Ce[Ve];Om.hidden=!i||!!i.crop||!W}function Fm(i,t,e){let n=i.naturalWidth||i.width,s=i.naturalHeight||i.height,r=Math.min(1100,innerWidth-64),o=Math.max(240,innerHeight-260),a=Math.min(r/n,o/s,1);An.width=Math.round(n*a),An.height=Math.round(s*a);let l=document.createElement("canvas");l.width=An.width,l.height=An.height;let c=l.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,l.width,l.height),c.imageSmoothingQuality="high",c.drawImage(i,0,0,l.width,l.height);let h=t.map(p=>({...p})),f=t.map(p=>({...p})),d=null;document.getElementById("splitText").textContent=e?"\u05D2\u05E8\u05E8\u05D5 \u05E2\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DB\u05D3\u05D9 \u05DC\u05E1\u05DE\u05DF \u05DE\u05E1\u05D2\u05E8\u05EA \u05E1\u05D1\u05D9\u05D1 \u05DB\u05DC \u05E7\u05D5\u05DE\u05D4. \u05D4-\xD7 \u05D1\u05E4\u05D9\u05E0\u05D4 \u05DE\u05D5\u05D7\u05E7 \u05DE\u05E1\u05D2\u05E8\u05EA.":`\u05DE\u05E6\u05D0\u05EA\u05D9 \u05D1\u05E2\u05DE\u05D5\u05D3 ${t.length} \u05EA\u05D5\u05DB\u05E0\u05D9\u05D5\u05EA \u05E0\u05E4\u05E8\u05D3\u05D5\u05EA. \u05DB\u05DC \u05DE\u05E1\u05D2\u05E8\u05EA \u05EA\u05D4\u05D9\u05D4 \u05E7\u05D5\u05DE\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05DE\u05E1\u05D2\u05E8\u05EA (\u05D4-\xD7 \u05D1\u05E4\u05D9\u05E0\u05D4), \u05D0\u05D5 \u05DC\u05D2\u05E8\u05D5\u05E8 \u05E2\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DB\u05D3\u05D9 \u05DC\u05E1\u05DE\u05DF \u05DE\u05E1\u05D2\u05E8\u05EA \u05D7\u05D3\u05E9\u05D4.`;let u=18,m=()=>{let p=An.getContext("2d");p.drawImage(l,0,0),(d?f.concat([d]):f).forEach((_,b)=>{let A=_.x*a,S=_.y*a,O=_.w*a,v=_.h*a;p.fillStyle="rgba(31,111,235,.08)",p.fillRect(A,S,O,v),p.strokeStyle="#1F6FEB",p.lineWidth=2.5,p.strokeRect(A,S,O,v),_!==d&&(p.fillStyle="#1F6FEB",p.fillRect(A+O-64,S,64,24),p.fillStyle="#fff",p.font="600 14px system-ui, sans-serif",p.textAlign="center",p.textBaseline="middle",p.fillText(`\u05E7\u05D5\u05DE\u05D4 ${b+1}`,A+O-32,S+12),p.fillStyle="#B33A3A",p.fillRect(A,S,u+6,u+6),p.fillStyle="#fff",p.font="700 16px system-ui, sans-serif",p.fillText("\xD7",A+(u+6)/2,S+(u+6)/2+1))});let M=f.length,y=document.getElementById("splitOk");y.disabled=!M,y.textContent=M?M===1?"\u05D1\u05E0\u05D9\u05D9\u05EA \u05D4\u05E7\u05D5\u05DE\u05D4 \u05E9\u05D1\u05DE\u05E1\u05D2\u05E8\u05EA":`\u05D1\u05E0\u05D9\u05D9\u05EA ${M} \u05E7\u05D5\u05DE\u05D5\u05EA`:"\u05E1\u05DE\u05E0\u05D5 \u05DC\u05E4\u05D7\u05D5\u05EA \u05DE\u05E1\u05D2\u05E8\u05EA \u05D0\u05D7\u05EA"},x=p=>{let g=An.getBoundingClientRect();return{x:(p.clientX-g.left)*(An.width/g.width)/a,y:(p.clientY-g.top)*(An.height/g.height)/a}};return An.onpointerdown=p=>{let g=x(p),M=u/a+6/a,y=f.findIndex(_=>g.x>=_.x&&g.x<=_.x+M&&g.y>=_.y&&g.y<=_.y+M);if(y>=0){f.splice(y,1),m();return}d={x:g.x,y:g.y,w:0,h:0,x0:g.x,y0:g.y},An.setPointerCapture(p.pointerId)},An.onpointermove=p=>{if(!d)return;let g=x(p);d.x=Math.min(d.x0,g.x),d.y=Math.min(d.y0,g.y),d.w=Math.abs(g.x-d.x0),d.h=Math.abs(g.y-d.y0),m()},An.onpointerup=()=>{d&&(d.w*a>30&&d.h*a>30&&f.push(Ml(d,n,s)),d=null,m())},document.getElementById("splitWhole").textContent=e?"\u05D1\u05D9\u05D8\u05D5\u05DC":"\u05DB\u05DC \u05D4\u05E2\u05DE\u05D5\u05D3 \u05D4\u05D5\u05D0 \u05E7\u05D5\u05DE\u05D4 \u05D0\u05D7\u05EA",document.getElementById("splitReset").onclick=()=>{f=h.map(p=>({...p})),m()},m(),dl.showModal(),new Promise(p=>{let g=M=>{dl.onclose=null,dl.close(),p(M)};document.getElementById("splitOk").onclick=()=>g(f.map(M=>({...Ml(M,n,s),core:M.core}))),document.getElementById("splitWhole").onclick=()=>g(null),dl.onclose=()=>p(null)})}function To(){let i=document.getElementById("floorTabs");i.hidden=Ce.length<2,i.replaceChildren(...Ce.map((t,e)=>{let n=document.createElement("button");return n.type="button",n.className="chip",n.textContent=t.name+(t.failed?" \u2715":""),n.title=(t.page?`\u05E2\u05DE\u05D5\u05D3 ${t.page} \u05D1\u05E7\u05D5\u05D1\u05E5`:"\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05E9\u05D4\u05D5\u05E2\u05DC\u05EA\u05D4")+(t.crop?", \u05DE\u05E1\u05D2\u05E8\u05EA \u05DE\u05EA\u05D5\u05DA \u05D4\u05E2\u05DE\u05D5\u05D3":"")+(t.failed?": \u05DC\u05D0 \u05D6\u05D5\u05D4\u05D5 \u05D1\u05D5 \u05E7\u05D9\u05E8\u05D5\u05EA":""),n.setAttribute("aria-pressed",e===Ve),n.onclick=()=>Uo(e),n}))}function Bm(i){let t=i.getContext("2d"),e=i.width/W.width;if(i.height=Math.round(W.height*e),!W.bg||W.bg.gray!==W.gray){let s=new ImageData(W.width,W.height),r=s.data,o=W.full||W.gray;for(let l=0;l<o.length;l++){let c=180+o[l]*.29;r[l*4]=r[l*4+1]=r[l*4+2]=c,r[l*4+3]=255}let a=document.createElement("canvas");a.width=W.width,a.height=W.height,a.getContext("2d").putImageData(s,0,0),W.bg={gray:W.gray,c:a}}t.imageSmoothingQuality="high",t.drawImage(W.bg.c,0,0,i.width,i.height),t.fillStyle="rgba(150,104,62,.35)";for(let s of W.decks||[])t.beginPath(),s.pts.forEach((r,o)=>o?t.lineTo(r.x*e,r.y*e):t.moveTo(r.x*e,r.y*e)),t.fill();let n=Math.max(1,e*1.2);t.fillStyle="rgba(179,58,58,.85)";for(let s of W.walls)t.fillRect(s.x*e,s.y*e,Math.max(n,s.w*e),Math.max(n,s.h*e));for(let s of W.openings)t.fillStyle=s.kind==="window"?"#2BA7D8":"#E9A23B",t.fillRect(s.x*e,s.y*e,Math.max(n*1.5,s.w*e),Math.max(n*1.5,s.h*e));for(let s of W.slants||[])t.strokeStyle=s.kind==="window"?"#2BA7D8":"rgba(179,58,58,.85)",t.lineWidth=Math.max(n,s.t*e),t.beginPath(),t.moveTo(s.x1*e,s.y1*e),t.lineTo(s.x2*e,s.y2*e),t.stroke()}function El(){Bm(document.getElementById("preview")),document.getElementById("check").hidden=!1}function Pf(i){nn=i===nn?"":i,en=null,Rs=null,Er.hidden=!0;for(let t of km.querySelectorAll("[data-mode]"))t.setAttribute("aria-pressed",t.dataset.mode===nn);Ki.classList.toggle("editing",!!nn),Ro.textContent=zm[nn],W&&Ki.open&&Si()}function Si(){Bm(bi);let i=en||Rs;if(!i)return;let t=bi.getContext("2d"),e=bi.width/W.width,n=i.a,s=i.b;if(t.strokeStyle=nn==="scale"?"#1F6FD1":"#B33A3A",t.lineWidth=Math.max(2,W.width/500),t.setLineDash(nn==="scale"?[8,5]:[]),t.beginPath(),t.moveTo(n.x*e,n.y*e),t.lineTo(s.x*e,s.y*e),t.stroke(),t.setLineDash([]),nn==="scale"){t.fillStyle="#1F6FD1";for(let r of[n,s])t.beginPath(),t.arc(r.x*e,r.y*e,t.lineWidth*2,0,7),t.fill()}}function Lf(i,t){let e=Math.abs(t.x-i.x)>=Math.abs(t.y-i.y);return e?{H:e,c:i.y,s0:Math.min(i.x,t.x),s1:Math.max(i.x,t.x)}:{H:e,c:i.x,s0:Math.min(i.y,t.y),s1:Math.max(i.y,t.y)}}function If(){As.push({plan:W,walls:W.walls.map(i=>({...i})),openings:W.openings.map(i=>({...i})),slants:W.slants,inside:W.inside,floorMode:W.floorMode,edits:W.edits||0}),As.length>40&&As.shift(),mf.disabled=!1}function Ew(i){let t=Al(),e=o=>o.w*o.h,n=W.openings.filter(o=>xf(o,i,t)).sort((o,a)=>e(o)-e(a))[0],s=!n&&W.walls.filter(o=>xf(o,i,t)).sort((o,a)=>e(o)-e(a))[0],r=!n&&!s&&(W.slants||[]).find(o=>qp(o,i.x,i.y,t));if(!(!n&&!s&&!r)){if(If(),r){W.slants=W.slants.filter(o=>o!==r),Co(!0);return}n?W.openings.splice(W.openings.indexOf(n),1):W.walls.splice(W.walls.indexOf(s),1),Co(!0)}}function Aw(i,t){let e=Lf(i,t),n=Math.max(3,W.thin||3),s=Al();for(let r of W.walls){if(r.dir==="h"!==e.H)continue;let o=e.H?r.y+r.h/2:r.x+r.w/2,a=e.H?r.x:r.y,l=e.H?r.x+r.w:r.y+r.h;if(Math.abs(o-e.c)<s&&l>e.s0-s&&a<e.s1+s){e.c=o;break}}for(let r of["s0","s1"]){let o=null;for(let a of W.walls){let l=e.H?a.y:a.x,c=e.H?a.y+a.h:a.x+a.w;if(e.c<l-s||e.c>c+s)continue;let h=e.H?a.x:a.y,f=e.H?a.x+a.w:a.y+a.h;for(let d of[h,f]){let u=Math.abs(d-e[r]);u<2.5*s&&(!o||u<o.d)&&(o={d:u,v:d})}}o&&(e[r]=o.v)}e.s1-e.s0<2||(If(),W.walls.push(e.H?{x:e.s0,y:e.c-n/2,w:e.s1-e.s0,h:n,dir:"h",user:!0}:{x:e.c-n/2,y:e.s0,w:n,h:e.s1-e.s0,dir:"v",user:!0}),Co(!0))}function Tw(i,t){let e=Lf(i,t),n=Al(),s=e.H?{x:(e.s0+e.s1)/2,y:e.c}:{x:e.c,y:(e.s0+e.s1)/2},r=W.walls.filter(u=>u.dir==="h"===e.H&&xf(u,s,n)).sort((u,m)=>u.w*u.h-m.w*m.h)[0];if(!r){Ro.textContent="\u05DC\u05D0 \u05DE\u05E6\u05D0\u05EA\u05D9 \u05E7\u05D9\u05E8 \u05D1\u05DE\u05E7\u05D5\u05DD \u05D4\u05D6\u05D4. \u05D2\u05E8\u05E8\u05D5 \u05D1\u05D3\u05D9\u05D5\u05E7 \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05E7\u05D9\u05E8 \u05D4\u05D0\u05D3\u05D5\u05DD.";return}let o=e.H?r.x:r.y,a=e.H?r.x+r.w:r.y+r.h,l=Math.max(o,e.s0),c=Math.min(a,e.s1);if(c-l<2)return;If();let h=(u,m)=>e.H?{...r,x:u,w:m-u}:{...r,y:u,h:m-u},f=W.walls.indexOf(r),d=[];l-o>=2&&d.push(h(o,l)),a-c>=2&&d.push(h(c,a)),W.walls.splice(f,1,...d),W.openings.push({...h(l,c),kind:"door",user:!0}),Co(!0)}function Co(i){if(i&&(W.edits=(W.edits||0)+1),W.walls.length){if(i){let s=(c,h,f)=>{let d=Qp(c,h,{w:W.width,h:W.height,thin:W.thin,thick:W.thick,cmPerPx:pe,yard:W.yard,sky:W.sky,scope:W.scope,slants:f}),u={cell:d.cell,cols:d.cols,rows:d.rows,bits:d.ins};return af(u,Tf(W),pe,[...c,...h]),{inside:u,mode:d.floorMode}},r=As[As.length-1],o=s(r.walls,r.openings,r.slants),a=s(W.walls,W.openings,W.slants),l=Uint8Array.from(W.inside.bits);for(let c=0;c<l.length;c++)!o.inside.bits[c]!=!a.inside.bits[c]&&(l[c]=a.inside.bits[c]);W.inside={...a.inside,bits:l},W.floorMode=a.mode}let t=bl(W.walls),e=(Kn-t.cx)*pe,n=(jn-t.cy)*pe;Kn=t.cx,jn=t.cy,W.bw=t.bw,W.bh=t.bh;for(let s of xe)s.pos.x+=e,s.pos.z+=n,s.group.position.set(s.pos.x*it,0,s.pos.z*it)}Io(),xe.forEach(Cs),El(),Si(),Ro.textContent=zm[nn]}function _l(i){return i.sizes[i.sizeIdx]}function Rw(i){let t=_l(i);return Math.round(i.rot/(Math.PI/2))%2!==0?[t.d/2,t.w/2]:[t.w/2,t.d/2]}function _r(i,t,e){let[n,s]=Rw(i),r=.5;return yl.some(o=>t+n-r>o.x0&&t-n+r<o.x1&&e+s-r>o.z0&&e-s+r<o.z1)}function pm(i,t){if(!W)return!0;let e=i/pe+Kn,n=t/pe+jn,{cell:s,cols:r,rows:o,bits:a}=W.inside,l=Math.floor(e/s),c=Math.floor(n/s);return!!(l>=0&&c>=0&&l<r&&c<o&&a[c*r+l])||(W.decks||[]).some(h=>Am(h.pts,e,n))}function Cw(i,t,e){if(!_r(i,t,e))return{x:t,z:e};let n=pm(t,e);for(let s=10;s<=400;s+=10)for(let r=0;r<16;r++){let o=r/16*Math.PI*2,a=t+Math.cos(o)*s,l=e+Math.sin(o)*s;if(!_r(i,a,l)&&(!n||pm(a,l)))return{x:a,z:l}}return{x:t,z:e}}function yf(i,t,e){i.pos.x=t,i.pos.z=e,i.group.position.set(t*it,0,e*it)}function Cs(i){let t=Cw(i,i.pos.x,i.pos.z);yf(i,t.x,t.z)}function Vm(i){i.group&&Ge.remove(i.group);let t=_l(i),e=Fp[i.it.k](t,rl(i.it.col,!1));if(i.real=!1,i.it.glb){let n=i.it.id+":"+i.sizeIdx;i.want=n,ol(i.it.glb).then(s=>{if(!s||i.want!==n||!i.group||!xe.includes(i))return;let r=al(s,_l(i));r.position.copy(i.group.position),r.rotation.y=i.rot,r.userData.slot=i,Ge.remove(i.group),i.group=r,Ge.add(r),i.real=!0,Mf()})}e.position.set(i.pos.x*it,0,i.pos.z*it),e.rotation.y=i.rot,e.userData.slot=i,i.group=e,Ge.add(e),Mf()}function Pw(i){return i.length<2?0:i.map((e,n)=>[e.w*e.d,n]).sort((e,n)=>n[0]-e[0])[1][1]}function Gm(i,t,e){let n=On.target,s={it:i,sizes:zv(i),sizeIdx:0,pos:{x:t??n.x/it,z:e??n.z/it},rot:0,group:null};s.sizeIdx=Pw(s.sizes),W&&(s.pos.x=Je.clamp(s.pos.x,Qt.x0+40,Qt.x1-40),s.pos.z=Je.clamp(s.pos.z,Qt.z0+40,Qt.z1-40)),xe.push(s),Vm(s),Cs(s),Zi(s)}function Lw(i){Po=i,document.body.classList.add("placing"),De(`\u05DC\u05D7\u05E6\u05D5 \u05D1\u05DE\u05E7\u05D5\u05DD \u05D1\u05D3\u05D9\u05E8\u05D4 \u05E9\u05D1\u05D5 \u05DC\u05E9\u05D9\u05DD \u05D0\u05EA \u05D3\u05D2\u05DD ${i.m}. \u05D1\u05D9\u05D8\u05D5\u05DC: Esc`)}function Wm(){Po=null,document.body.classList.remove("placing"),De("")}function Mf(){for(let i of xe)i.group&&i.group.traverse(t=>{t.isMesh&&t.material.emissive&&t.material.emissive.set(i===ji?"#2a1d06":"#000000")})}function Zi(i){ji=i,Mf(),Xm(),i&&ws.scrollIntoView({block:"nearest",behavior:"smooth"})}function Xm(){if(!ji){ws.hidden=!0;return}let i=ji,t=i.it,e=_l(i);ws.hidden=!1,ws.innerHTML=`
    <img class="photo" src="../img/t/${t.id}.webp" alt="">
    <h2>${bo(t.m)}</h2>
    <p class="cat">${bo(vr.cats[t.c])}</p>
    <p class="shape">${i.real?"\u05D1\u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3: \u05D3\u05D2\u05DD \u05E9\u05E0\u05D1\u05E0\u05D4 \u05DE\u05EA\u05DE\u05D5\u05E0\u05EA \u05D4\u05DE\u05D5\u05E6\u05E8, \u05D1\u05DE\u05D9\u05D3\u05D5\u05EA \u05D4\u05DE\u05D3\u05D5\u05D9\u05E7\u05D5\u05EA":"\u05D1\u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3: \u05E6\u05D5\u05E8\u05D4 \u05DB\u05DC\u05DC\u05D9\u05EA \u05D1\u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05DC \u05D4\u05D3\u05D2\u05DD"}</p>
    ${e.approx?'<p class="approx">\u05DC\u05D3\u05D2\u05DD \u05D4\u05D6\u05D4 \u05D0\u05D9\u05DF \u05DE\u05D9\u05D3\u05D5\u05EA \u05D1\u05E7\u05D8\u05DC\u05D5\u05D2, \u05D5\u05DC\u05DB\u05DF \u05D4\u05D5\u05D0 \u05DE\u05D5\u05E6\u05D2 \u05D1\u05DE\u05D9\u05D3\u05D4 \u05DE\u05E9\u05D5\u05E2\u05E8\u05EA.</p>':""}
    ${i.sizes.length>1||!e.approx?`<div class="sizes" role="group" aria-label="\u05DE\u05D9\u05D3\u05D5\u05EA">${i.sizes.map((n,s)=>`<button type="button" data-size="${s}" aria-pressed="${s===i.sizeIdx}">${n.w}\xD7${n.d}\xD7${n.h}</button>`).join("")}</div>`:""}
    <div class="row">
      <button class="btn" type="button" id="rotate">\u05E1\u05D9\u05D1\u05D5\u05D1 90\xB0</button>
      <button class="btn" type="button" id="remove">\u05D4\u05E1\u05E8\u05D4</button>
    </div>
    <div class="row"><a class="btn primary linkbtn" href="../p/${t.id}.html" target="_blank" rel="noopener">\u05DC\u05D3\u05E3 \u05D4\u05D3\u05D2\u05DD</a></div>`,ws.querySelectorAll("[data-size]").forEach(n=>n.onclick=()=>{i.sizeIdx=+n.dataset.size,Vm(i),Cs(i),Xm()}),ws.querySelector("#rotate").onclick=()=>Ym(i),ws.querySelector("#remove").onclick=()=>$m(i)}function Ym(i){i.rot+=Math.PI/2,i.group.rotation.y=i.rot,Cs(i)}function $m(i){Ge.remove(i.group),xe.splice(xe.indexOf(i),1),Zi(null)}function Tl(){let i=+Uf.value,t=Df.value.trim().toLowerCase(),e=wl.filter(n=>t?n.m.toLowerCase().includes(t):n.c===i);qm.innerHTML=e.slice(0,br).map(n=>`<button type="button" data-id="${n.id}" aria-label="${bo(n.m)}"><img loading="lazy" src="../img/t/${n.id}.webp" alt=""><span>${bo(n.m)}</span></button>`).join(""),_f.hidden=e.length<=br,_f.textContent=`\u05E2\u05D5\u05D3 ${Math.min(30,e.length-br)} \u05D3\u05D2\u05DE\u05D9\u05DD`}function vl(i){let t=Re.domElement.getBoundingClientRect();mm.set((i.clientX-t.left)/t.width*2-1,-((i.clientY-t.top)/t.height)*2+1),Lo.setFromCamera(mm,wi);let e=Lo.intersectObjects(xe.map(s=>s.group),!0);if(!e.length)return null;let n=e[0].object;for(;n&&!n.userData.slot;)n=n.parent;return n&&n.userData.slot}function Ar(){let i=Math.tan(Je.degToRad(wi.fov/2)),t=(Qt.x0+Qt.x1)/2*it,e=(Qt.z0+Qt.z1)/2*it;On.target.set(t,0,e);let n=_o?new I(0,1,1e-4).normalize():new I(.28,.82,.62).normalize(),s=new I(0,1,0).cross(n).normalize(),r=n.clone().cross(s),o=0;for(let a of[Qt.x0,Qt.x1])for(let l of[Qt.z0,Qt.z1])for(let c of[0,gm]){let h=new I(a*it-t,c*it,l*it-e),f=h.dot(r);o=Math.max(o,h.dot(n)+Math.max(Math.abs(h.dot(s))/(i*wi.aspect*.93),Math.abs(f)/(i*(f>0?.78:.9))))}wi.position.copy(n.multiplyScalar(o)).add(On.target),On.update()}function Km(){let i=vf.getBoundingClientRect();Re.setSize(i.width,i.height),wi.aspect=i.width/i.height,wi.updateProjectionMatrix()}var vr,wl,bo,zv,vf,Re,Ge,Hv,wi,On,Yn,Rn,W,pe,Kn,jn,Ss,vo,vi,wf,gm,bs,Vv,Sr,bf,uf,Gv,Qe,ym,Mm,Wv,Xv,ml,bm,Sm,We,yl,Qt,$v,qv,hm,xo,yo,Zv,ff,Jv,df,gl,nw,iw,_s,fm,qn,Ef,So,Es,ow,Pm,Tf,vs,Zn,wo,lw,$n,Nn,Ce,Ve,xw,yw,Ao,wr,qi,Om,dl,An,Ki,bi,nn,en,Rs,As,km,mf,Ro,Er,gf,zm,Hm,Al,xf,xe,Po,ji,ws,Uf,Df,qm,_f,br,Lo,mm,Nf,Tn,_i,_o,jm=re(async()=>{Qf();eu();Hl();Wn();Eh();Ah();of();hl();lf();em();cl();lm();vr=await fetch("catalog.json").then(i=>i.json()),wl=vr.items,bo=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),zv=i=>i.s?i.s.map(([t,e,n,s,r])=>({w:t,d:e,h:n,label:s,round:!!r})):[{w:vr.default[i.k][0],d:vr.default[i.k][1],h:vr.default[i.k][2],label:"",approx:!0}],vf=document.getElementById("view"),Re=new us({antialias:!0});Re.setPixelRatio(Math.min(devicePixelRatio,2));Re.shadowMap.enabled=!0;Re.shadowMap.type=co;Re.toneMapping=ho;Re.toneMappingExposure=1.05;vf.appendChild(Re.domElement);Ge=new zi;Ge.background=new Tt("#8E8880");Hv=new ki(Re);Ge.environment=Hv.fromScene(new gr,.04).texture;wi=new _e(40,1,.05,200),On=new pr(wi,Re.domElement);On.enableDamping=!0;On.maxPolarAngle=Math.PI*.49;On.minDistance=1.5;On.maxDistance=60;Ge.add(new hr("#ffffff","#b9ada0",.65));Yn=new Wi("#fff6ea",1.4);Yn.castShadow=!0;Yn.shadow.mapSize.set(2048,2048);Yn.shadow.bias=-4e-4;Yn.shadow.radius=4;Ge.add(Yn,Yn.target);Rn=new ne;Ge.add(Rn);W=null,pe=1,Kn=0,jn=0,Ss=1e3,vo=800,vi=!1,wf=260,gm=110,bs=210,Vv=90,Sr=new Zt({color:"#F4F3EF",roughness:.95}),bf=new Zt({color:"#3A3632",roughness:.9}),uf=new Zt({color:"#BFD9E6",roughness:.1,transparent:!0,opacity:.35}),Gv=new Zt({color:"#7E786F",roughness:1});Qe=(i,t)=>i+Math.random()*(t-i);ym=[{name:"\u05D0\u05DC\u05D5\u05DF \u05D1\u05D4\u05D9\u05E8",make:()=>Xn,rough:.62},{name:"\u05D0\u05DC\u05D5\u05DF \u05D8\u05D1\u05E2\u05D9",make:()=>pl([176,132,88],"90,60,35"),rough:.6},{name:"\u05D0\u05D2\u05D5\u05D6 \u05DB\u05D4\u05D4",make:()=>pl([104,72,48],"40,25,15"),rough:.55},{name:"\u05D0\u05DC\u05D5\u05DF \u05D0\u05E4\u05D5\u05E8",make:()=>pl([168,160,150],"70,65,60"),rough:.6},{name:"\u05D0\u05E8\u05D9\u05D7 \u05DC\u05D1\u05DF 60",make:()=>Mo(60,[236,233,227],"#c9c3ba"),rough:.35},{name:"\u05D0\u05E8\u05D9\u05D7 \u05D0\u05E4\u05D5\u05E8 80",make:()=>Mo(80,[178,176,171],"#8f8c86"),rough:.4},{name:"\u05D0\u05E8\u05D9\u05D7 \u05D1\u05D6\u05F3 60",make:()=>Mo(60,[214,199,176],"#b3a48c"),rough:.4},{name:"\u05E9\u05D9\u05E9 \u05DC\u05D1\u05DF",make:()=>Mo(80,[242,240,236],"#d8d4cd",!0),rough:.18}],Mm=[{name:"\u05DC\u05D1\u05DF",hex:"#F4F3EF"},{name:"\u05E9\u05DE\u05E0\u05EA",hex:"#EFE6D6"},{name:"\u05D0\u05E4\u05D5\u05E8 \u05D1\u05D4\u05D9\u05E8",hex:"#D9D9D6"},{name:"\u05D9\u05E8\u05D5\u05E7 \u05DE\u05E8\u05D5\u05D5\u05D4",hex:"#B9C4AE"},{name:"\u05DB\u05D7\u05D5\u05DC \u05E2\u05DE\u05D5\u05DD",hex:"#AFC1CF"},{name:"\u05D1\u05D6\u05F3 \u05D7\u05DD",hex:"#D8C3A5"},{name:"\u05D8\u05E8\u05E7\u05D5\u05D8\u05D4",hex:"#C98B6B"},{name:"\u05D0\u05E0\u05EA\u05E8\u05E6\u05D9\u05D8",hex:"#4A4C4F"}],Wv=0,Xv=0,ml=new Zt({map:Xn,roughness:.62});document.getElementById("floors").append(...ym.map((i,t)=>wm(i.name,()=>_m(t),e=>{i.tex=i.tex||i.make();let n=i.tex.userData.preview||i.tex.image,s=document.createElement("canvas");s.width=s.height=96,s.getContext("2d").drawImage(n,0,0,512*(i.tex===Xn?.6:1),512*(i.tex===Xn?.6:1),0,0,96,96),e.style.backgroundImage=`url(${s.toDataURL()})`})));bm=document.getElementById("style"),Sm=document.getElementById("styleToggle");Sm.onclick=()=>Em(bm.hidden);document.getElementById("styleClose").onclick=()=>Em(!1);document.getElementById("paints").append(...Mm.map((i,t)=>wm(i.name,()=>vm(t),e=>{e.style.backgroundColor=i.hex})));We=(i,t)=>({x:(i-Kn)*pe,z:(t-jn)*pe});yl=[];Qt={x0:-500,z0:-400,x1:500,z1:400},$v=new Zt({map:pl([150,116,84],"70,48,30"),roughness:.8}),qv=new Zt({map:Mo(60,[206,200,190],"#a49c90"),roughness:.75}),hm=new Zt({color:"#4A4C4F",roughness:.5,metalness:.3}),xo=105;yo=new Zt({color:"#F7F7F5",roughness:.5}),Zv=new Zt({color:"#B8946A",roughness:.7}),ff=new Zt({color:"#8C6A48",roughness:.7}),Jv=new Zt({color:"#D9D3C7",roughness:.8}),df=Rn;gl=document.getElementById("status"),nw=document.getElementById("empty");iw=1800,_s=null,fm=Promise.resolve();qn=!1,Ef="",So="";Es=!1;ow=.87,Pm=(i,t)=>i.inside.bits.reduce((e,n)=>e+n,0)*(i.inside.cell*t/100)**2;Tf=i=>(i.roomLabels||[]).filter(t=>t.out).map(t=>({cx:t.cx,cy:t.cy}));vs=null,Zn=!1,wo=new Map,lw=0;document.getElementById("copyReport").onclick=async i=>{let t=document.getElementById("report").textContent,e=i.currentTarget;try{await navigator.clipboard.writeText(t),e.textContent="\u05D4\u05D5\u05E2\u05EA\u05E7 \u2713"}catch{getSelection().selectAllChildren(document.getElementById("report")),e.textContent="\u05E1\u05DE\u05E0\u05EA\u05D9, \u05D4\u05E2\u05EA\u05D9\u05E7\u05D5 \u05E2\u05DD Ctrl+C"}setTimeout(()=>{e.textContent="\u05D4\u05E2\u05EA\u05E7\u05EA \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD"},2500)};document.getElementById("aptW").onchange=i=>{if(!W)return;let t=Math.min(60,Math.max(3,+i.target.value||0));Zn=!0,Sl(t*100/Ss)};document.getElementById("planFile").onchange=i=>{let t=i.target.files[0];t&&(i.target.value="",t.type==="application/pdf"||/\.pdf$/i.test(t.name)?_w(t):Af(URL.createObjectURL(t),t.name))};document.getElementById("demoPlan").onclick=()=>Af("samples/plan-demo.png");$n=null,Nn=null,Ce=[],Ve=-1;xw=["\u05D7\u05D3\u05E8\u05E9\u05D9\u05E0\u05D4\u05D4\u05D5\u05E8\u05D9\u05DD","\u05D7\u05D3\u05E8\u05D4\u05D5\u05E8\u05D9\u05DD","\u05D9\u05D7\u05D9\u05D3\u05EA\u05D4\u05D5\u05E8\u05D9\u05DD","\u05D7\u05D3\u05E8\u05E9\u05D9\u05E0\u05D4","\u05DE\u05DE\u05D3","\u05E1\u05DC\u05D5\u05DF","\u05DE\u05D8\u05D1\u05D7","\u05E4\u05D9\u05E0\u05EA\u05D0\u05D5\u05DB\u05DC","\u05D7\u05D3\u05E8\u05E8\u05D7\u05E6\u05D4","\u05D0\u05DE\u05D1\u05D8\u05D9\u05D4","\u05DE\u05E7\u05DC\u05D7\u05EA","\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD","\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05D0\u05D5\u05E8\u05D7\u05D9\u05DD","\u05DE\u05E8\u05E4\u05E1\u05EA","\u05DE\u05D1\u05D5\u05D0\u05D4","\u05DB\u05E0\u05D9\u05E1\u05D4","\u05D7\u05D3\u05E8\u05E2\u05D1\u05D5\u05D3\u05D4","\u05D7\u05D3\u05E8\u05DE\u05E9\u05D7\u05E7\u05D9\u05DD","\u05D7\u05D3\u05E8\u05D0\u05E8\u05D5\u05E0\u05D5\u05EA","\u05DE\u05D7\u05E1\u05DF","\u05DB\u05D1\u05D9\u05E1\u05D4","\u05D7\u05D3\u05E8\u05D9\u05DC\u05D3\u05D9\u05DD","\u05E4\u05E8\u05D5\u05D6\u05D3\u05D5\u05E8"],yw=["\u05E4\u05D9\u05E8\u05DE\u05E2\u05DC\u05D9\u05EA","\u05DE\u05E2\u05DC\u05D9\u05EA","\u05E4\u05D9\u05E8","\u05DE\u05E1\u05EA\u05D5\u05E8\u05DB\u05D1\u05D9\u05E1\u05D4","\u05DE\u05E1\u05EA\u05D5\u05E8"];Ao=document.getElementById("pages"),wr=document.getElementById("pageGrid"),qi=null;wr.addEventListener("change",i=>{i.target.dataset.touched="1",xl()});document.getElementById("buildPages").onclick=()=>{let i=[...wr.querySelectorAll("input:checked")].map(t=>+t.value);Ao.close(),i.length&&Rf(i.map(t=>({page:t})))};document.getElementById("cancelPages").onclick=()=>Ao.close();Ao.addEventListener("close",()=>{qi&&(qi.terminate(),qi=null)});Om=document.getElementById("splitBtn");Om.onclick=async()=>{let i=Ce[Ve];if(!i||i.crop||qn||!W)return;qn=!0;let t;try{De("\u05DE\u05DB\u05D9\u05DF \u05D0\u05EA \u05D4\u05E2\u05DE\u05D5\u05D3\u2026"),{src:t}=await Nm(i),De("")}finally{qn=!1}let e=t.naturalWidth||t.width,n=t.naturalHeight||t.height,s=W.k,r=220/(W.cmPerPx*s),o=Ml({x:(Kn-W.bw/2)/s-r,y:(jn-W.bh/2)/s-r,w:W.bw/s+2*r,h:W.bh/s+2*r},e,n),a=await Fm(t,[o],!0);if(!a)return;let l=Ve;for(let c of xe)Ge.remove(c.group);xe.length=0,Zi(null),Ce.splice(l,1,...a.map(c=>({page:i.page,img:i.img,crop:c,st:null,failed:!1}))),Cf(),Ve=-1,To(),await Uo(l)};dl=document.getElementById("split"),An=document.getElementById("sheet");document.getElementById("wallsToggle").onclick=i=>{vi=!vi,i.currentTarget.setAttribute("aria-pressed",vi),i.currentTarget.textContent=vi?"\u05E7\u05D9\u05E8\u05D5\u05EA \u05E0\u05DE\u05D5\u05DB\u05D9\u05DD":"\u05E7\u05D9\u05E8\u05D5\u05EA \u05DE\u05DC\u05D0\u05D9\u05DD",Sf()};Ki=document.getElementById("planBig"),bi=document.getElementById("previewBig");document.getElementById("zoomPlan").onclick=()=>{W&&(bi.width=W.width,Si(),Ki.showModal())};document.getElementById("closeBig").onclick=()=>Ki.close();Ki.onclick=i=>{i.target===Ki&&Ki.close()};Ki.onclose=()=>Pf("");nn="",en=null,Rs=null,As=[],km=document.getElementById("editTools"),mf=document.getElementById("undoEdit"),Ro=document.getElementById("editHint"),Er=document.getElementById("scaleForm"),gf=document.getElementById("scaleLen"),zm={"":"\u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF? \u05D1\u05D7\u05E8\u05D5 \u05DB\u05DC\u05D9 \u05D5\u05EA\u05E7\u05E0\u05D5 \u05E2\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA. \u05D4\u05D3\u05D9\u05E8\u05D4 \u05D1\u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3 \u05DE\u05EA\u05E2\u05D3\u05DB\u05E0\u05EA \u05DE\u05D9\u05D3.",del:"\u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05E7\u05D9\u05E8 (\u05D0\u05D3\u05D5\u05DD) \u05D0\u05D5 \u05E2\u05DC \u05E4\u05EA\u05D7 (\u05DB\u05EA\u05D5\u05DD \u05D0\u05D5 \u05DB\u05D7\u05D5\u05DC) \u05DB\u05D3\u05D9 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D5.",wall:"\u05D2\u05E8\u05E8\u05D5 \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05DE\u05E7\u05D5\u05DD \u05E9\u05D1\u05D5 \u05D7\u05E1\u05E8 \u05E7\u05D9\u05E8. \u05D4\u05E7\u05D9\u05E8 \u05D9\u05D5\u05E6\u05D0 \u05D9\u05E9\u05E8, \u05D0\u05D5\u05E4\u05E7\u05D9 \u05D0\u05D5 \u05D0\u05E0\u05DB\u05D9, \u05D5\u05E0\u05E6\u05DE\u05D3 \u05DC\u05E7\u05D9\u05E8\u05D5\u05EA \u05E9\u05DC\u05D9\u05D3\u05D5.",door:"\u05D2\u05E8\u05E8\u05D5 \u05DC\u05D0\u05D5\u05E8\u05DA \u05E7\u05D9\u05E8 \u05E7\u05D9\u05D9\u05DD, \u05D1\u05DE\u05E7\u05D5\u05DD \u05E9\u05D1\u05D5 \u05D9\u05E9 \u05D3\u05DC\u05EA \u05D0\u05D5 \u05DE\u05E2\u05D1\u05E8.",scale:"\u05D2\u05E8\u05E8\u05D5 \u05E7\u05D5 \u05DC\u05D0\u05D5\u05E8\u05DA \u05DE\u05E9\u05D4\u05D5 \u05E9\u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DC\u05D5 \u05D9\u05D3\u05D5\u05E2\u05D4, \u05DC\u05DE\u05E9\u05DC \u05E7\u05D9\u05E8 \u05E9\u05DB\u05EA\u05D5\u05D1 \u05E2\u05DC\u05D9\u05D5 \u05DE\u05E1\u05E4\u05E8, \u05D5\u05D0\u05D6 \u05D4\u05E7\u05DC\u05D9\u05D3\u05D5 \u05DB\u05DE\u05D4 \u05D4\u05D5\u05D0 \u05D1\u05D0\u05D5\u05E8\u05DA."};km.onclick=i=>{let t=i.target.closest("[data-mode]");t&&Pf(t.dataset.mode)};Hm=i=>{let t=bi.getBoundingClientRect();return{x:(i.clientX-t.left)*W.width/t.width,y:(i.clientY-t.top)*W.height/t.height}},Al=()=>Math.max(4,W.thick||4,W.width/250),xf=(i,t,e)=>t.x>=i.x-e&&t.x<=i.x+i.w+e&&t.y>=i.y-e&&t.y<=i.y+i.h+e;bi.addEventListener("pointerdown",i=>{if(!nn||!W)return;let t=Hm(i);if(nn==="del"){Ew(t);return}bi.setPointerCapture(i.pointerId),Rs=null,Er.hidden=!0,en={a:t,b:t},Si()});bi.addEventListener("pointermove",i=>{if(!en)return;let t=Hm(i);(nn!=="scale"||Math.abs(t.x-en.a.x)<.08*Math.abs(t.y-en.a.y)||Math.abs(t.y-en.a.y)<.08*Math.abs(t.x-en.a.x))&&(t=Lf(en.a,t).H?{x:t.x,y:en.a.y}:{x:en.a.x,y:t.y}),en.b=t,Si()});bi.addEventListener("pointerup",()=>{if(!en)return;let{a:i,b:t}=en;if(en=null,Math.hypot(t.x-i.x,t.y-i.y)<Al()){Si();return}nn==="wall"?Aw(i,t):nn==="door"?Tw(i,t):nn==="scale"&&(Rs={a:i,b:t},Si(),Er.hidden=!1,gf.value="",gf.focus())});mf.onclick=()=>{let i;for(;(i=As.pop())&&i.plan!==W;);i&&(W.walls=i.walls,W.openings=i.openings,W.slants=i.slants,W.inside=i.inside,W.edits=i.edits,W.floorMode=i.floorMode,Co(!1)),mf.disabled=!As.some(t=>t.plan===W)};Er.onsubmit=async i=>{i.preventDefault();let t=+gf.value,e=Rs;if(!e||!(t>0))return;let n=Math.hypot(e.b.x-e.a.x,e.b.y-e.a.y),s=t/n;Rs=null,Er.hidden=!0,Zn=!0,W.scaleFrom="user",W.userMark={cm:t,px:Math.round(n)},Sl(s/pe),!W.edits&&W.pix0&&(Ro.textContent="\u05DE\u05D6\u05D4\u05D4 \u05E9\u05D5\u05D1 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D1\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05DD\u2026",W.pix={...W.pix0,data:new Uint8ClampedArray(W.pix0.data)},await Lm(W,s,!0)),Pf(""),Si(),Ts(),Ro.textContent=`\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E0\u05E7\u05D1\u05E2: ${t} \u05E1"\u05DE \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05E7\u05D5 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05DD.`};document.getElementById("scaleCancel").onclick=()=>{Rs=null,Er.hidden=!0,Si()};xe=[];Po=null;ji=null;ws=document.getElementById("detail");addEventListener("keydown",i=>{if(i.key==="Escape"&&Po){Wm();return}!ji||i.target.closest("input,select,textarea")||((i.key==="Delete"||i.key==="Backspace")&&(i.preventDefault(),$m(ji)),(i.key==="r"||i.key==="R"||i.key==="\u05E8")&&Ym(ji))});Uf=document.getElementById("cat"),Df=document.getElementById("q"),qm=document.getElementById("grid"),_f=document.getElementById("more");Uf.innerHTML=vr.cats.map((i,t)=>`<option value="${t}">${bo(i)} (${wl.filter(e=>e.c===t).length})</option>`).join("");br=30;qm.onclick=i=>{let t=i.target.closest("[data-id]");t&&Lw(wl.find(e=>e.id===t.dataset.id))};Uf.onchange=()=>{br=30,Df.value="",Tl()};Df.oninput=()=>{br=30,Tl()};_f.onclick=()=>{br+=30,Tl()};Lo=new ur,mm=new mt,Nf=new je(new I(0,1,0),0),Tn=null,_i=null;Re.domElement.addEventListener("pointerdown",i=>{_i={x:i.clientX,y:i.clientY};let t=vl(i);if(t){let e=new I;Lo.ray.intersectPlane(Nf,e),Tn={s:t,moved:!1,dx:t.pos.x-e.x/it,dz:t.pos.z-e.z/it},On.enabled=!1,Re.domElement.setPointerCapture(i.pointerId)}});Re.domElement.addEventListener("pointermove",i=>{if(!Tn){Re.domElement.style.cursor=vl(i)?"grab":"default";return}if(Math.hypot(i.clientX-_i.x,i.clientY-_i.y)>4&&(Tn.moved=!0),!Tn.moved)return;let t=new I;if(vl(i),!Lo.ray.intersectPlane(Nf,t))return;let e=Tn.s,n=t.x/it+Tn.dx,s=t.z/it+Tn.dz;if(W&&(n=Je.clamp(n,Qt.x0,Qt.x1),s=Je.clamp(s,Qt.z0,Qt.z1)),!_r(e,n,s)){yf(e,n,s),Re.domElement.style.cursor="grabbing";return}let r=Math.max(1,Math.ceil(Math.hypot(n-e.pos.x,s-e.pos.z)/5)),o=(n-e.pos.x)/r,a=(s-e.pos.z)/r,l=e.pos.x,c=e.pos.z;for(let h=0;h<r;h++)_r(e,l+o,c+a)?_r(e,l+o,c)?_r(e,l,c+a)||(c+=a):l+=o:(l+=o,c+=a);yf(e,l,c),Re.domElement.style.cursor="grabbing"});Re.domElement.addEventListener("pointerup",i=>{if(Po&&!Tn&&_i&&Math.hypot(i.clientX-_i.x,i.clientY-_i.y)<6){vl(i);let t=new I;if(Lo.ray.intersectPlane(Nf,t)){let e=Po;Wm(),Gm(e,t.x/it,t.z/it)}return}if(Tn){Tn.s!==ji&&Zi(Tn.s),Tn=null,On.enabled=!0;return}_i&&Math.hypot(i.clientX-_i.x,i.clientY-_i.y)<4&&Zi(null)});_o=!1;document.getElementById("viewToggle").onclick=i=>{_o=!_o,i.currentTarget.setAttribute("aria-pressed",_o),i.currentTarget.textContent=_o?"\u05DE\u05D1\u05D8 \u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3\u05D9":"\u05DE\u05D1\u05D8 \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",Ar()};new ResizeObserver(Km).observe(vf);_m(0);vm(0);Sf();Tl();Km();Ar();Re.setAnimationLoop(()=>{On.update(),Re.render(Ge,wi)});window.__apt={camera:wi,placed:xe,get plan(){return W},loadPlan:Af,add:Gm,ITEMS:wl}});var Rl,Tr,Zm,Jm,Qm,t0,Cl,e0=re(()=>{Wn();Rl=class extends de{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new mt(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof Element&&e.element.parentNode!==null&&e.element.parentNode.removeChild(e.element)})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}},Tr=new I,Zm=new Bt,Jm=new Bt,Qm=new I,t0=new I,Cl=class{constructor(t={}){let e=this,n,s,r,o,a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:n,height:s}},this.render=function(u,m){u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),m.parent===null&&m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),Zm.copy(m.matrixWorldInverse),Jm.multiplyMatrices(m.projectionMatrix,Zm),c(u,u,m),d(u)},this.setSize=function(u,m){n=u,s=m,r=n/2,o=s/2,l.style.width=u+"px",l.style.height=m+"px"};function c(u,m,x){if(u.isCSS2DObject){Tr.setFromMatrixPosition(u.matrixWorld),Tr.applyMatrix4(Jm);let p=u.visible===!0&&Tr.z>=-1&&Tr.z<=1&&u.layers.test(x.layers)===!0;if(u.element.style.display=p===!0?"":"none",p===!0){u.onBeforeRender(e,m,x);let M=u.element;M.style.transform="translate("+-100*u.center.x+"%,"+-100*u.center.y+"%)translate("+(Tr.x*r+r)+"px,"+(-Tr.y*o+o)+"px)",M.parentNode!==l&&l.appendChild(M),u.onAfterRender(e,m,x)}let g={distanceToCameraSquared:h(x,u)};a.objects.set(u,g)}for(let p=0,g=u.children.length;p<g;p++)c(u.children[p],m,x)}function h(u,m){return Qm.setFromMatrixPosition(u.matrixWorld),t0.setFromMatrixPosition(m.matrixWorld),Qm.distanceToSquared(t0)}function f(u){let m=[];return u.traverse(function(x){x.isCSS2DObject&&m.push(x)}),m}function d(u){let m=f(u).sort(function(p,g){if(p.renderOrder!==g.renderOrder)return g.renderOrder-p.renderOrder;let M=a.objects.get(p).distanceToCameraSquared,y=a.objects.get(g).distanceToCameraSquared;return M-y}),x=m.length;for(let p=0,g=m.length;p<g;p++)m[p].element.style.zIndex=x-p}}}});var Bw={};function l0(){Ps.clear();let i=Il?new Zt({map:Il,roughness:.9}):new Zt({map:Xn,roughness:.62});Il||Xn.repeat.set(pn/160,Cn/160);let t=new Dt(new pi(pn*it,Cn*it),i);t.rotation.x=-Math.PI/2,t.receiveShadow=!0,t.name="floor",Ps.add(t);let e=new Zt({color:"#F4F3EF",roughness:.95}),n=260,s=12,r=Jt(pn+2*s,n,s,e,.5);Ps.add(Wt(r,0,n/2,-Cn/2-s/2));let o=Jt(s,n,Cn,e,.5);Ps.add(Wt(o,pn/2+s/2,n/2,0));let a=new Zt({color:"#D5D9D3",roughness:1});Ps.add(Wt(Jt(pn+2*s,6,s,a,.5),0,3,Cn/2+s/2)),Ps.add(Wt(Jt(s,6,Cn,a,.5),-pn/2-s/2,3,0))}function Dl(i,t){let e=0,n=1e9;return i.sizes.forEach((s,r)=>{let o=Math.abs(s.w-t);o<n&&(n=o,e=r)}),e}function Pl(i,t,e){let n=a0(i),s=n.filter(e||(()=>!0));return(s.length?s:n).reduce((o,a)=>Math.abs(a.sizes[Dl(a,t)].w-t)<Math.abs(o.sizes[Dl(o,t)].w-t)?a:o)}function Ff(i){let t=new Tt(i);return .3*t.r+.59*t.g+.11*t.b}function Nw(){let i=Pl("sofa",Math.min(260,pn*.55),s=>Ff(s.color)>.25&&Ff(s.color)<.85),t=Pl("coffee",100),e=Pl("tv",Math.min(220,pn*.5)),n=Pl("chair",80,s=>Ff(s.color)>.15);Ji.length=0;for(let[s,r,o]of[["sofa",i,260],["coffee",t,100],["tv",e,220],["chair",n,80]])Ji.push({kind:s,item:r,sizeIdx:Dl(r,o),group:null,pos:null,rot:0});c0()}function Qn(i){return i.item.sizes[i.sizeIdx]}function c0(){let[i,t,e,n]=Ji,s=Qn(i),r=Qn(t),o=Qn(e),a=Qn(n);i.pos={x:0,z:-Cn/2+s.d/2+6},i.rot=0,t.pos={x:0,z:i.pos.z+s.d/2+42+r.d/2},t.rot=0,e.pos={x:0,z:Cn/2-o.d/2-6},e.rot=Math.PI,n.pos={x:Math.min(pn/2-a.d/2-20,r.w/2+50+a.d/2),z:t.pos.z},n.rot=-Math.PI/2,Ji.forEach(Ul)}function Ul(i){i.group&&mn.remove(i.group);let t=rl(i.item.color,i.item.leather),e=Dw[i.kind](Qn(i),t);if(i.real=!1,i.item.glb){let n=i.item.id+":"+i.sizeIdx;i.want=n,ol(i.item.glb).then(s=>{if(!s||i.want!==n||!i.group)return;let r=al(s,Qn(i));r.position.copy(i.group.position),r.rotation.y=i.rot,r.userData.slot=i,mn.remove(i.group),i.group=r,mn.add(r),i.real=!0,i===an&&Ti(i)})}e.position.set(i.pos.x*it,0,i.pos.z*it),e.rotation.y=i.rot,e.userData.slot=i,i.group=e,mn.add(e),i===an&&Vf()}function Bf(i,t,e){let n=new Fe().setFromPoints([i,t]);Rr.add(new mi(n,i0));let s=new I().subVectors(t,i).normalize(),r=new I(0,1,0);for(let l of[i,t]){let c=new I().crossVectors(s,r).multiplyScalar(.06);Rr.add(new mi(new Fe().setFromPoints([l.clone().add(c),l.clone().sub(c)]),i0))}let o=document.createElement("div");o.className="dimlabel",o.textContent=e;let a=new Rl(o);a.position.copy(i).lerp(t,.5),Rr.add(a)}function Vf(){if(Rr.children.slice().forEach(a=>{a.element&&a.element.remove(),Rr.remove(a)}),!an)return;let i=Qn(an),t=an.group,e=.015,n=(a,l)=>new I(a*it,e,l*it).applyAxisAngle(new I(0,1,0),t.rotation.y).add(t.position),s=18;Bf(n(-i.w/2,i.d/2+s),n(i.w/2,i.d/2+s),`${i.w} \u05E1"\u05DE`),Bf(n(i.w/2+s,-i.d/2),n(i.w/2+s,i.d/2),`${i.d} \u05E1"\u05DE`);let r=n(-i.w/2-s,-i.d/2),o=r.clone();o.y=i.h*it,Bf(r,o,`${i.h} \u05E1"\u05DE`)}function Ti(i){an=i,mn.traverse(t=>{t.isMesh&&t.material&&t.userData.baseEmissive===void 0&&(t.userData.baseEmissive=0)}),Ji.forEach(t=>t.group&&t.group.traverse(e=>{e.isMesh&&e.material.emissive&&e.material.emissive.set(t===i?"#2a1d06":"#000000")})),Vf(),h0(),kf()}function h0(){s0.innerHTML="";for(let i of Ji){let t=document.createElement("li"),e=document.createElement("button");e.setAttribute("aria-current",i===an),e.innerHTML=`<img src="img/${i.item.id}.webp" alt=""><span><b>${Ll[i.kind]}</b><span dir="ltr">${i.item.model}</span></span>`,e.onclick=()=>{Ti(i),Fw(i)},t.appendChild(e),s0.appendChild(t)}}function kf(){if(!an){Ei.hidden=!0;return}let i=an,t=i.item;Ei.hidden=!1;let e=n0?`https://wa.me/${n0}?text=${encodeURIComponent(`\u05E9\u05DC\u05D5\u05DD, \u05D0\u05E9\u05DE\u05D7 \u05DC\u05E4\u05E8\u05D8\u05D9\u05DD \u05E2\u05DC ${Ll[i.kind]} \u05D3\u05D2\u05DD ${t.model}, \u05DE\u05D9\u05D3\u05D4 ${Qn(i).label}`)}`:"",n=a0(i.kind).filter(o=>!No||o.model.toLowerCase().includes(No)||o.desc.includes(No));Ei.innerHTML=`
    <img class="photo" src="img/${t.id}.webp" alt="${Ll[i.kind]} \u05D3\u05D2\u05DD ${t.model}">
    <h2>${t.model}</h2>
    <p class="cat">${t.cat}</p>
    <p class="shape">${i.real?"\u05D1\u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3: \u05D3\u05D2\u05DD \u05E9\u05E0\u05D1\u05E0\u05D4 \u05DE\u05EA\u05DE\u05D5\u05E0\u05EA \u05D4\u05DE\u05D5\u05E6\u05E8, \u05D1\u05DE\u05D9\u05D3\u05D5\u05EA \u05D4\u05DE\u05D3\u05D5\u05D9\u05E7\u05D5\u05EA":"\u05D1\u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3: \u05E6\u05D5\u05E8\u05D4 \u05DB\u05DC\u05DC\u05D9\u05EA \u05D1\u05DE\u05D9\u05D3\u05D5\u05EA \u05D4\u05DE\u05D3\u05D5\u05D9\u05E7\u05D5\u05EA \u05E9\u05DC \u05D4\u05D3\u05D2\u05DD"}</p>
    ${t.desc?`<p class="desc">${t.desc}</p>`:""}
    <div class="sizes" role="group" aria-label="\u05DE\u05D9\u05D3\u05D5\u05EA">${t.sizes.map((o,a)=>`<button data-size="${a}" aria-pressed="${a===i.sizeIdx}">${o.w}\xD7${o.d}\xD7${o.h}</button>`).join("")}</div>
    <div class="actions">
      <button class="btn" id="rotate">\u05E1\u05D9\u05D1\u05D5\u05D1 90\xB0</button>
      ${e?`<a class="btn wa" href="${e}" target="_blank" rel="noopener">\u05E9\u05D0\u05DC\u05D4 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4</a>`:'<button class="btn primary" disabled title="\u05D9\u05D5\u05E4\u05E2\u05DC \u05DB\u05E9\u05D9\u05EA\u05E7\u05D1\u05DC \u05DE\u05E1\u05E4\u05E8 \u05D4\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4">\u05E9\u05D0\u05DC\u05D4 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4</button>'}
    </div>
    <div class="swap">
      <h3>\u05D4\u05D7\u05DC\u05E4\u05D4 \u05D1${Ll[i.kind]} \u05D0\u05D7\u05E8\u05EA (${n.length})</h3>
      <input type="search" id="swapSearch" placeholder="\u05D7\u05D9\u05E4\u05D5\u05E9 \u05DC\u05E4\u05D9 \u05D3\u05D2\u05DD \u05D0\u05D5 \u05D7\u05D5\u05DE\u05E8" value="${No}">
      <div class="grid">${n.slice(0,Do).map(o=>`<button data-id="${o.id}" aria-current="${o.id===t.id}" aria-label="${o.model}"><img loading="lazy" src="img/${o.id}.webp" alt=""><span>${o.model}</span></button>`).join("")}</div>
      ${n.length>Do?`<button class="btn more" id="more">\u05E2\u05D5\u05D3 ${Math.min(24,n.length-Do)}</button>`:""}
    </div>`,Ei.querySelectorAll("[data-size]").forEach(o=>o.onclick=()=>{i.sizeIdx=+o.dataset.size,Ul(i),Ti(i)}),Ei.querySelector("#rotate").onclick=()=>{i.rot+=Math.PI/2,Ul(i),Ti(i)},Ei.querySelectorAll("[data-id]").forEach(o=>o.onclick=()=>{let a=Qn(i).w;i.item=o0.find(l=>l.id===o.dataset.id),i.sizeIdx=Dl(i.item,a),Ul(i),Ti(i)});let s=Ei.querySelector("#more");s&&(s.onclick=()=>{Do+=24,kf()});let r=Ei.querySelector("#swapSearch");r.oninput=()=>{No=r.value.trim().toLowerCase(),Do=24,kf();let o=Ei.querySelector("#swapSearch");o.focus(),o.setSelectionRange(o.value.length,o.value.length)}}function Hf(i){let t=Ne.domElement.getBoundingClientRect();r0.set((i.clientX-t.left)/t.width*2-1,-((i.clientY-t.top)/t.height)*2+1),zf.setFromCamera(r0,Ai);let e=zf.intersectObjects(Ji.map(s=>s.group),!0);if(!e.length)return null;let n=e[0].object;for(;n&&!n.userData.slot;)n=n.parent;return n&&n.userData.slot}function Gf(){let i=Math.max(pn,Cn)*it;Fn.target.set(0,.35,0);let t=Math.max(1,1.5/Math.max(Ai.aspect,.3));Oo?Ai.position.set(.001,i*1.55*t,.001):Ai.position.set(i*.6*t,i*.85*t,i*1.25*t),Fn.update()}function Fw(i){Fn.target.set(i.pos.x*it,.35,i.pos.z*it),Fn.update()}function f0(){pn=Je.clamp(+Wf.value||5,2.5,12)*100,Cn=Je.clamp(+Xf.value||4,2.5,12)*100,l0(),c0(),Gf(),an&&Ti(an)}function u0(){let i=Nl.getBoundingClientRect();Ne.setSize(i.width,i.height),Ol.setSize(i.width,i.height),Ai.aspect=i.width/i.height,Ai.updateProjectionMatrix()}var Of,n0,Ll,o0,a0,Nl,Ne,Ol,mn,Uw,Ai,Fn,ti,Dw,Ps,pn,Cn,Il,Ji,an,Rr,i0,s0,Ei,Do,No,zf,r0,Ow,Jn,Cr,Oo,Wf,Xf,d0=re(async()=>{Wn();Eh();Ah();e0();of();Of=window.SITE||{},n0=/^9725\d{8}$/.test(Of.whatsapp||"")&&Of.whatsapp!=="972500000000"?Of.whatsapp:"",Ll={sofa:"\u05E1\u05E4\u05D4",coffee:"\u05E9\u05D5\u05DC\u05D7\u05DF \u05E1\u05DC\u05D5\u05DF",tv:"\u05DE\u05D6\u05E0\u05D5\u05DF \u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4",chair:"\u05DB\u05D5\u05E8\u05E1\u05D4"},o0=await fetch("data.json").then(i=>i.json()),a0=i=>o0.filter(t=>t.kind===i),Nl=document.getElementById("view"),Ne=new us({antialias:!0});Ne.setPixelRatio(Math.min(devicePixelRatio,2));Ne.shadowMap.enabled=!0;Ne.shadowMap.type=co;Ne.toneMapping=ho;Ne.toneMappingExposure=1.05;Nl.appendChild(Ne.domElement);Ol=new Cl;Ol.domElement.style.cssText="position:absolute;inset:0;pointer-events:none;direction:ltr";Nl.appendChild(Ol.domElement);mn=new zi;mn.background=new Tt("#F7F4EF");Uw=new ki(Ne);mn.environment=Uw.fromScene(new gr,.04).texture;Ai=new _e(40,1,.05,100),Fn=new pr(Ai,Ne.domElement);Fn.enableDamping=!0;Fn.maxPolarAngle=Math.PI*.49;Fn.minDistance=2;Fn.maxDistance=16;mn.add(new hr("#ffffff","#b9ada0",.55));ti=new Wi("#fff6ea",1.6);ti.position.set(-3,6,4);ti.castShadow=!0;ti.shadow.mapSize.set(2048,2048);ti.shadow.camera.left=ti.shadow.camera.bottom=-7;ti.shadow.camera.right=ti.shadow.camera.top=7;ti.shadow.bias=-4e-4;ti.shadow.radius=4;mn.add(ti);Dw={sofa:(i,t)=>mo(i,t),chair:(i,t)=>mo(i,t,!0),coffee:sf,tv:rf},Ps=new ne;mn.add(Ps);pn=520,Cn=440,Il=null;Ji=[];an=null,Rr=new ne;mn.add(Rr);i0=new ps({color:"#8A6424"});s0=document.getElementById("roomList"),Ei=document.getElementById("detail");Do=24,No="";zf=new ur,r0=new mt,Ow=new je(new I(0,1,0),0),Jn=null,Cr=null;Ne.domElement.addEventListener("pointerdown",i=>{Cr={x:i.clientX,y:i.clientY};let t=Hf(i);t&&(Jn={s:t,moved:!1},Fn.enabled=!1,Ne.domElement.setPointerCapture(i.pointerId))});Ne.domElement.addEventListener("pointermove",i=>{if(!Jn){Ne.domElement.style.cursor=Hf(i)?"grab":"default";return}if(Math.hypot(i.clientX-Cr.x,i.clientY-Cr.y)>4&&(Jn.moved=!0),!Jn.moved)return;let t=new I;Hf(i),zf.ray.intersectPlane(Ow,t);let e=Jn.s,n=Qn(e),s=Math.abs(Math.sin(e.rot))>.5,r=(s?n.d:n.w)/2,o=(s?n.w:n.d)/2;e.pos.x=Je.clamp(t.x/it,-pn/2+r,pn/2-r),e.pos.z=Je.clamp(t.z/it,-Cn/2+o,Cn/2-o),e.group.position.set(e.pos.x*it,0,e.pos.z*it),e===an&&Vf(),Ne.domElement.style.cursor="grabbing"});Ne.domElement.addEventListener("pointerup",i=>{if(Jn){(!Jn.moved||Jn.s!==an)&&Ti(Jn.s),Jn=null,Fn.enabled=!0;return}Cr&&Math.hypot(i.clientX-Cr.x,i.clientY-Cr.y)<4&&(an=null,Ti(null))});Oo=!1;document.getElementById("viewToggle").onclick=i=>{Oo=!Oo,i.currentTarget.setAttribute("aria-pressed",Oo),i.currentTarget.textContent=Oo?"\u05DE\u05D1\u05D8 \u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3\u05D9":"\u05DE\u05D1\u05D8 \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",Gf()};Wf=document.getElementById("roomW"),Xf=document.getElementById("roomL");Wf.onchange=Xf.onchange=f0;document.getElementById("planFile").onchange=i=>{let t=i.target.files[0];if(!t)return;let e=URL.createObjectURL(t);new lr().load(e,n=>{n.colorSpace=oe,Il=n;let s=n.image.width/n.image.height;Xf.value=(+Wf.value/s).toFixed(1),document.getElementById("hint").textContent="\u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DE\u05D5\u05E6\u05D2\u05EA \u05E2\u05DC \u05D4\u05E8\u05E6\u05E4\u05D4. \u05DB\u05D5\u05D5\u05E0\u05D5 \u05E8\u05D5\u05D7\u05D1 \u05D5\u05D0\u05D5\u05E8\u05DA \u05D1\u05DE\u05D8\u05E8\u05D9\u05DD \u05DC\u05E4\u05D9 \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA.",f0()})};new ResizeObserver(u0).observe(Nl);l0();Nw();u0();Gf();h0();Ne.setAnimationLoop(()=>{Fn.update(),Ne.render(mn,Ai),Ol.render(mn,Ai)});window.__planner={slots:Ji,select:Ti}});document.getElementById("aptW")?await jm().then(()=>Iw):await d0().then(()=>Bw);
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */

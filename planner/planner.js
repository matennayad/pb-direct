var Ne=(i,t)=>()=>(i&&(t=i(i=0)),t);function Wu(i){let t=/(?:^|[^\d/.])(\d{3})\s*[/xX×*]\s*(\d{3})(?![\d/.])/.exec(i||"");if(!t)return null;let e=+t[1],n=+t[2];return e>=100&&n>=100&&e<=990&&n<=990?{w:e,d:n}:null}function Oo(i,t,e){let n=[...i,...t],s=[],r=(u,f,d)=>{let g=-1/0,x=1/0;for(let p of n){let m=d?p.y:p.x,_=m+(d?p.h:p.w),y=d?p.x:p.y,M=y+(d?p.w:p.h),S=d?f:u,E=d?u:f;if(!(S<m||S>_))if(M<=E)g=Math.max(g,M);else if(y>=E)x=Math.min(x,y);else return 0}return isFinite(g)&&isFinite(x)?x-g:0},o=Math.max(...i.map(u=>Math.max(u.x+u.w,u.y+u.h)),1),a=o/60;e.forEach((u,f)=>{let d=g=>[...new Set([0,-1,1,-2,2].map(x=>g?r(u.cx,u.cy+x*a,!0):r(u.cx+x*a,u.cy,!1)))].filter(x=>x>8);for(let g of d(!0))for(let x of d(!1))for(let[p,m]of[[u.w,u.d],[u.d,u.w]]){let _=p/g,y=m/x;Math.abs(_/y-1)<.07&&s.push({i:f,cm:(p+m)/(g+x),off:Math.abs(_/y-1)})}});let c=[];for(let u of s){let f=new Map;for(let g of s)Math.abs(g.cm/u.cm-1)<.045&&!(f.has(g.i)&&f.get(g.i).off<=g.off)&&f.set(g.i,g);let d=[...f.values()];(d.length>c.length||d.length===c.length&&d.reduce((g,x)=>g+x.off,0)<c.reduce((g,x)=>g+x.off,0))&&(c=d)}let h=c.map(u=>u.cm).sort((u,f)=>u-f),l={ok:c.length>=2&&c.length>=.5*e.length,cmPerPx:h.length?h[h.length>>1]:0,used:c.length,rooms:e.length};return l.ok?l:Km(e,r,a)||l}function Km(i,t,e){let n=null;for(let s of[!1,!0]){let r=[];i.forEach((o,a)=>{for(let c of[!0,!1])for(let h of[0,-1,1,-2,2]){let l=c?t(o.cx,o.cy+h*e,!0):t(o.cx+h*e,o.cy,!1);l>8&&r.push({i:a,side:a*2+(c?0:1),cm:(c!==s?o.w:o.d)/l})}});for(let o of r){let a=r.filter(u=>Math.abs(u.cm/o.cm-1)<.05),c=new Set(a.map(u=>u.side)).size,h=new Set(a.map(u=>u.i)).size,l=a.reduce((u,f)=>u+Math.abs(f.cm/o.cm-1),0)/a.length;(!n||c>n.sides||c===n.sides&&l<n.away)&&(n={sides:c,rooms:h,away:l,cms:a.map(u=>u.cm).sort((u,f)=>u-f)})}}return!n||n.sides<6||n.rooms<3||n.sides<1.1*i.length?null:{ok:!0,cmPerPx:n.cms[n.cms.length>>1],used:n.rooms,rooms:i.length,sides:n.sides}}function Xu(i,t,e,n,s){return Yu(i,t,e,n,s).map(r=>r.length)}function Yu(i,t,e,n,s){let r=new Uint8Array(t*e);for(let l=0;l<r.length;l++)r[l]=i[l]<215?1:0;let o=new Uint32Array((t+1)*e),a=new Uint32Array(t*(e+1));for(let l=1;l<e-1;l++)for(let u=0;u<t;u++)o[l*(t+1)+u+1]=o[l*(t+1)+u]+(r[(l-1)*t+u]|r[l*t+u]|r[(l+1)*t+u]);for(let l=1;l<t-1;l++)for(let u=0;u<e;u++)a[(u+1)*t+l]=a[u*t+l]+(r[u*t+l-1]|r[u*t+l]|r[u*t+l+1]);let c=(l,u,f)=>(o[l*(t+1)+f]-o[l*(t+1)+u])/(f-u),h=(l,u,f)=>(a[f*t+l]-a[u*t+l])/(f-u);return s.map(l=>{let u=[];for(let f of n){let d=0,g=null;for(let[x,p]of f.w===f.d?[[f.w,f.d]]:[[f.w,f.d],[f.d,f.w]]){let m=Math.round(x/l),_=Math.round(p/l),y=110/l;if(m<12||_<12)continue;let M=Math.round(m*.12),S=Math.round(_*.12),E=Math.max(1,Math.round(f.cy-_-y)),b=Math.min(e-_-2,Math.round(f.cy+y)),H=Math.max(1,Math.round(f.cx-m-y)),v=Math.min(t-m-2,Math.round(f.cx+y));for(let A=E;A<=b;A++)for(let G=H;G<=v;G++){let N=c(A,G+M,G+m-M);if(N<.85)continue;let k=Math.min(N,c(A+_,G+M,G+m-M),h(G,A+S,A+_-S),h(G+m,A+S,A+_-S));k>d&&(d=k,g={x:G,y:A,w:m,h:_})}}d>.85&&u.push(g)}return u})}var Nc=Ne(()=>{});function _n(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function fh(i,t){return(i%t+t)%t}function Z0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function K0(i,t,e){return i!==t?(e-i)/(t-i):0}function Or(i,t,e){return(1-e)*i+e*t}function j0(i,t,e,n){return Or(i,t,1-Math.exp(-e*n))}function J0(i,t=1){return t-Math.abs(fh(i,t*2)-t)}function Q0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function tg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function eg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ng(i,t){return i+Math.random()*(t-i)}function ig(i){return i*(.5-Math.random())}function sg(i){i!==void 0&&(Lf=i);let t=Lf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rg(i){return i*Nr}function og(i){return i*sr}function Sl(i){return(i&i-1)===0&&i!==0}function ag(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ma(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),l=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*l,c*u,c*f,a*h);break;case"YZY":i.set(c*f,a*l,c*u,a*h);break;case"ZXZ":i.set(c*u,c*f,a*l,a*h);break;case"XZX":i.set(a*l,c*g,c*d,a*h);break;case"YXY":i.set(c*d,a*l,c*g,a*h);break;case"ZYZ":i.set(c*g,c*d,a*l,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function tp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lg(){let i=Wr("canvas");return i.style.display="block",i}function Fr(i){i in If||(If[i]=!0,console.warn(i))}function Js(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Yc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=t.dot(ns),h=e.dot(ns),l=n.dot(ns);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}function el(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function wg(i,t,e,n,s,r,o,a){let c;if(t.side===He?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===zn,a),c===null)return null;ta.copy(a),ta.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ta);return h<e.near||h>e.far?null:{distance:h,point:ta.clone(),object:i}}function ea(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,ks),i.getVertexPosition(c,Hs),i.getVertexPosition(h,Vs);let l=wg(i,t,e,n,ks,Hs,Vs,Qo);if(l){s&&(Ko.fromBufferAttribute(s,a),jo.fromBufferAttribute(s,c),Jo.fromBufferAttribute(s,h),l.uv=qs.getInterpolation(Qo,ks,Hs,Vs,Ko,jo,Jo,new ft)),r&&(Ko.fromBufferAttribute(r,a),jo.fromBufferAttribute(r,c),Jo.fromBufferAttribute(r,h),l.uv1=qs.getInterpolation(Qo,ks,Hs,Vs,Ko,jo,Jo,new ft),l.uv2=l.uv1),o&&(Xf.fromBufferAttribute(o,a),Yf.fromBufferAttribute(o,c),qf.fromBufferAttribute(o,h),l.normal=qs.getInterpolation(Qo,ks,Hs,Vs,Xf,Yf,qf,new L),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:c,c:h,normal:new L,materialIndex:0};qs.getNormal(ks,Hs,Vs,u.normal),l.face=u}return l}function rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=rr(i[e]);for(let s in n)t[s]=n[s]}return t}function Sg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function np(i){return i.getRenderTarget()===null?i.outputColorSpace:ie.workingColorSpace}function ip(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pg(i,t){let e=t.isWebGL2,n=new WeakMap;function s(h,l){let u=h.array,f=h.usage,d=u.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,u,f),h.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:d}}function r(h,l,u){let f=l.array,d=l._updateRange,g=l.updateRanges;if(i.bindBuffer(u,h),d.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];e?i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}l.clearUpdateRanges()}d.count!==-1&&(e?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),l.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let l=n.get(h);l&&(i.deleteBuffer(l.buffer),n.delete(h))}function c(h,l){if(h.isGLBufferAttribute){let f=n.get(h);(!f||f.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let u=n.get(h);if(u===void 0)n.set(h,s(h,l));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,h,l),u.version=h.version}}return{get:o,remove:a,update:c}}function h_(i,t,e,n,s,r,o){let a=new At(0),c=r===!0?0:1,h,l,u=null,f=0,d=null;function g(p,m){let _=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?e:t).get(y)),y===null?x(a,c):y&&y.isColor&&(x(y,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Ya)?(l===void 0&&(l=new Ut(new Ke(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:rr(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=ie.getTransfer(y.colorSpace)!==ue,(u!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new Ut(new fi(2,2),new ui({name:"BackgroundMaterial",uniforms:rr(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=ie.getTransfer(y.colorSpace)!==ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null))}function x(p,m){p.getRGB(ia,np(i)),n.buffers.color.setClear(ia.r,ia.g,ia.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),c=m,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,x(a,c)},render:g}}function u_(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=p(null),h=c,l=!1;function u(C,I,D,W,F){let X=!1;if(o){let V=x(W,D,I);h!==V&&(h=V,d(h.object)),X=m(C,W,D,F),X&&_(C,W,D,F)}else{let V=I.wireframe===!0;(h.geometry!==W.id||h.program!==D.id||h.wireframe!==V)&&(h.geometry=W.id,h.program=D.id,h.wireframe=V,X=!0)}F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(X||l)&&(l=!1,H(C,I,D,W),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(C){return n.isWebGL2?i.bindVertexArray(C):r.bindVertexArrayOES(C)}function g(C){return n.isWebGL2?i.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function x(C,I,D){let W=D.wireframe===!0,F=a[C.id];F===void 0&&(F={},a[C.id]=F);let X=F[I.id];X===void 0&&(X={},F[I.id]=X);let V=X[W];return V===void 0&&(V=p(f()),X[W]=V),V}function p(C){let I=[],D=[],W=[];for(let F=0;F<s;F++)I[F]=0,D[F]=0,W[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:W,object:C,attributes:{},index:null}}function m(C,I,D,W){let F=h.attributes,X=I.attributes,V=0,Q=D.getAttributes();for(let nt in Q)if(Q[nt].location>=0){let P=F[nt],$=X[nt];if($===void 0&&(nt==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),nt==="instanceColor"&&C.instanceColor&&($=C.instanceColor)),P===void 0||P.attribute!==$||$&&P.data!==$.data)return!0;V++}return h.attributesNum!==V||h.index!==W}function _(C,I,D,W){let F={},X=I.attributes,V=0,Q=D.getAttributes();for(let nt in Q)if(Q[nt].location>=0){let P=X[nt];P===void 0&&(nt==="instanceMatrix"&&C.instanceMatrix&&(P=C.instanceMatrix),nt==="instanceColor"&&C.instanceColor&&(P=C.instanceColor));let $={};$.attribute=P,P&&P.data&&($.data=P.data),F[nt]=$,V++}h.attributes=F,h.attributesNum=V,h.index=W}function y(){let C=h.newAttributes;for(let I=0,D=C.length;I<D;I++)C[I]=0}function M(C){S(C,0)}function S(C,I){let D=h.newAttributes,W=h.enabledAttributes,F=h.attributeDivisors;D[C]=1,W[C]===0&&(i.enableVertexAttribArray(C),W[C]=1),F[C]!==I&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,I),F[C]=I)}function E(){let C=h.newAttributes,I=h.enabledAttributes;for(let D=0,W=I.length;D<W;D++)I[D]!==C[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function b(C,I,D,W,F,X,V){V===!0?i.vertexAttribIPointer(C,I,D,F,X):i.vertexAttribPointer(C,I,D,W,F,X)}function H(C,I,D,W){if(n.isWebGL2===!1&&(C.isInstancedMesh||W.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let F=W.attributes,X=D.getAttributes(),V=I.defaultAttributeValues;for(let Q in X){let nt=X[Q];if(nt.location>=0){let B=F[Q];if(B===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(B=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(B=C.instanceColor)),B!==void 0){let P=B.normalized,$=B.itemSize,et=e.get(B);if(et===void 0)continue;let it=et.buffer,dt=et.type,yt=et.bytesPerElement,_t=n.isWebGL2===!0&&(dt===i.INT||dt===i.UNSIGNED_INT||B.gpuType===Gd);if(B.isInterleavedBufferAttribute){let Mt=B.data,z=Mt.stride,Ot=B.offset;if(Mt.isInstancedInterleavedBuffer){for(let St=0;St<nt.locationSize;St++)S(nt.location+St,Mt.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let St=0;St<nt.locationSize;St++)M(nt.location+St);i.bindBuffer(i.ARRAY_BUFFER,it);for(let St=0;St<nt.locationSize;St++)b(nt.location+St,$/nt.locationSize,dt,P,z*yt,(Ot+$/nt.locationSize*St)*yt,_t)}else{if(B.isInstancedBufferAttribute){for(let Mt=0;Mt<nt.locationSize;Mt++)S(nt.location+Mt,B.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Mt=0;Mt<nt.locationSize;Mt++)M(nt.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Mt=0;Mt<nt.locationSize;Mt++)b(nt.location+Mt,$/nt.locationSize,dt,P,$*yt,$/nt.locationSize*Mt*yt,_t)}}else if(V!==void 0){let P=V[Q];if(P!==void 0)switch(P.length){case 2:i.vertexAttrib2fv(nt.location,P);break;case 3:i.vertexAttrib3fv(nt.location,P);break;case 4:i.vertexAttrib4fv(nt.location,P);break;default:i.vertexAttrib1fv(nt.location,P)}}}}E()}function v(){N();for(let C in a){let I=a[C];for(let D in I){let W=I[D];for(let F in W)g(W[F].object),delete W[F];delete I[D]}delete a[C]}}function A(C){if(a[C.id]===void 0)return;let I=a[C.id];for(let D in I){let W=I[D];for(let F in W)g(W[F].object),delete W[F];delete I[D]}delete a[C.id]}function G(C){for(let I in a){let D=a[I];if(D[C.id]===void 0)continue;let W=D[C.id];for(let F in W)g(W[F].object),delete W[F];delete D[C.id]}}function N(){k(),l=!0,h!==c&&(h=c,d(h.object))}function k(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:N,resetDefaultState:k,dispose:v,releaseStatesOfGeometry:A,releaseStatesOfProgram:G,initAttributes:y,enableAttribute:M,disableUnusedAttributes:E}}function f_(i,t,e,n){let s=n.isWebGL2,r;function o(l){r=l}function a(l,u){i.drawArrays(r,l,u),e.update(u,r,1)}function c(l,u,f){if(f===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,l,u,f),e.update(u,r,f)}function h(l,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(l[g],u[g]);else{d.multiDrawArraysWEBGL(r,l,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function d_(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let h=o||t.has("WEBGL_draw_buffers"),l=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,M=o||t.has("OES_texture_float"),S=y&&M,E=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:l,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:S,maxSamples:E}}function p_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ze,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=l(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?l(null):h();else{let _=r?0:n,y=_*4,M=m.clippingState||null;c.value=M,M=l(g,f,y,d);for(let S=0;S!==y;++S)M[S]=e[S];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,M=d;y!==x;++y,M+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function m_(i){let t=new WeakMap;function e(o,a){return a===Ml?o.mapping=tr:a===vl&&(o.mapping=er),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ml||a===vl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new Rl(c.height/2);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function g_(i){let t=[],e=[],n=[],s=i,r=i-$s+1+$f.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-$s?c=$f[o-i+$s-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),l=-h,u=1+h,f=[l,l,u,l,u,u,l,l,u,u,l,u],d=6,g=6,x=3,p=2,m=1,_=new Float32Array(x*g*d),y=new Float32Array(p*g*d),M=new Float32Array(m*g*d);for(let E=0;E<d;E++){let b=E%3*2/3-1,H=E>2?0:-1,v=[b,H,0,b+2/3,H,0,b+2/3,H+1,0,b,H,0,b+2/3,H+1,0,b,H+1,0];_.set(v,x*g*E),y.set(f,p*g*E);let A=[E,E,E,E,E,E];M.set(A,m*g*E)}let S=new Fe;S.setAttribute("position",new we(_,x)),S.setAttribute("uv",new we(y,p)),S.setAttribute("faceIndex",new we(M,m)),t.push(S),s>$s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jf(i,t,e){let n=new li(i,t,e);return n.texture.mapping=Ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function x_(i,t,e){let n=new Float32Array(as),s=new L(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Jf(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Qf(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function dh(){return`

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
	`}function y_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Ml||c===vl,l=c===tr||c===er;if(h||l)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Bi(i)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(h&&u&&u.height>0||l&&u&&s(u)){e===null&&(e=new Bi(i));let f=h?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function __(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function M_(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],i.ARRAY_BUFFER)}}function h(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,M=_.length;y<M;y+=3){let S=_[y+0],E=_[y+1],b=_[y+2];f.push(S,E,E,b,b,S)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,M=_.length/3-1;y<M;y+=3){let S=y+0,E=y+1,b=y+2;f.push(S,E,E,b,b,S)}}else return;let p=new(tp(f)?Aa:Ea)(f,1);p.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function l(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:l}}function v_(i,t,e,n){let s=n.isWebGL2,r;function o(d){r=d}let a,c;function h(d){a=d.type,c=d.bytesPerElement}function l(d,g){i.drawElements(r,g,a,d*c),e.update(g,r,1)}function u(d,g,x){if(x===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,d*c,x),e.update(g,r,x)}function f(d,g,x){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(d[m]/c,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,d,0,x);let m=0;for(let _=0;_<x;_++)m+=g[_];e.update(m,r,1)}}this.setMode=o,this.setIndex=h,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function b_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function w_(i,t){return i[0]-t[0]}function S_(i,t){return Math.abs(t[1])-Math.abs(i[1])}function E_(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new ae,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function c(h,l,u){let f=h.morphTargetInfluences;if(t.isWebGL2===!0){let d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=d!==void 0?d.length:0,x=r.get(l);if(x===void 0||x.count!==g){let C=function(){N.dispose(),r.delete(l),l.removeEventListener("dispose",C)};x!==void 0&&x.texture.dispose();let _=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,S=l.morphAttributes.position||[],E=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],H=0;_===!0&&(H=1),y===!0&&(H=2),M===!0&&(H=3);let v=l.attributes.position.count*H,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let G=new Float32Array(v*A*4*g),N=new wa(G,v,A,g);N.type=ai,N.needsUpdate=!0;let k=H*4;for(let I=0;I<g;I++){let D=S[I],W=E[I],F=b[I],X=v*A*4*I;for(let V=0;V<D.count;V++){let Q=V*k;_===!0&&(o.fromBufferAttribute(D,V),G[X+Q+0]=o.x,G[X+Q+1]=o.y,G[X+Q+2]=o.z,G[X+Q+3]=0),y===!0&&(o.fromBufferAttribute(W,V),G[X+Q+4]=o.x,G[X+Q+5]=o.y,G[X+Q+6]=o.z,G[X+Q+7]=0),M===!0&&(o.fromBufferAttribute(F,V),G[X+Q+8]=o.x,G[X+Q+9]=o.y,G[X+Q+10]=o.z,G[X+Q+11]=F.itemSize===4?o.w:1)}}x={count:g,texture:N,size:new ft(v,A)},r.set(l,x),l.addEventListener("dispose",C)}let p=0;for(let _=0;_<f.length;_++)p+=f[_];let m=l.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,g=n[l.id];if(g===void 0||g.length!==d){g=[];for(let y=0;y<d;y++)g[y]=[y,0];n[l.id]=g}for(let y=0;y<d;y++){let M=g[y];M[0]=y,M[1]=f[y]}g.sort(S_);for(let y=0;y<8;y++)y<d&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(w_);let x=l.morphAttributes.position,p=l.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let M=a[y],S=M[0],E=M[1];S!==Number.MAX_SAFE_INTEGER&&E?(x&&l.getAttribute("morphTarget"+y)!==x[S]&&l.setAttribute("morphTarget"+y,x[S]),p&&l.getAttribute("morphNormal"+y)!==p[S]&&l.setAttribute("morphNormal"+y,p[S]),s[y]=E,m+=E):(x&&l.hasAttribute("morphTarget"+y)===!0&&l.deleteAttribute("morphTarget"+y),p&&l.hasAttribute("morphNormal"+y)===!0&&l.deleteAttribute("morphNormal"+y),s[y]=0)}let _=l.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function A_(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,l=c.geometry,u=t.get(c,l);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}function fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=td[s];if(r===void 0&&(r=new Float32Array(s),td[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Za(i,t){let e=ed[t];e===void 0&&(e=new Int32Array(t),ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function T_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function L_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;sd.set(n),i.uniformMatrix2fv(this.addr,!1,sd),Ae(e,n)}}function I_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;id.set(n),i.uniformMatrix3fv(this.addr,!1,id),Ae(e,n)}}function U_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;nd.set(n),i.uniformMatrix4fv(this.addr,!1,nd),Ae(e,n)}}function D_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function B_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function V_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?rp:sp;e.setTexture2D(t||r,s)}function G_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ap,s)}function W_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||cp,s)}function X_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||op,s)}function Y_(i){switch(i){case 5126:return T_;case 35664:return R_;case 35665:return C_;case 35666:return P_;case 35674:return L_;case 35675:return I_;case 35676:return U_;case 5124:case 35670:return D_;case 35667:case 35671:return N_;case 35668:case 35672:return O_;case 35669:case 35673:return F_;case 5125:return B_;case 36294:return z_;case 36295:return k_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}function q_(i,t){i.uniform1fv(this.addr,t)}function $_(i,t){let e=fr(t,this.size,2);i.uniform2fv(this.addr,e)}function Z_(i,t){let e=fr(t,this.size,3);i.uniform3fv(this.addr,e)}function K_(i,t){let e=fr(t,this.size,4);i.uniform4fv(this.addr,e)}function j_(i,t){let e=fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function J_(i,t){let e=fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Q_(i,t){let e=fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tM(i,t){i.uniform1iv(this.addr,t)}function eM(i,t){i.uniform2iv(this.addr,t)}function nM(i,t){i.uniform3iv(this.addr,t)}function iM(i,t){i.uniform4iv(this.addr,t)}function sM(i,t){i.uniform1uiv(this.addr,t)}function rM(i,t){i.uniform2uiv(this.addr,t)}function oM(i,t){i.uniform3uiv(this.addr,t)}function aM(i,t){i.uniform4uiv(this.addr,t)}function cM(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sp,r[o])}function lM(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ap,r[o])}function hM(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||cp,r[o])}function uM(i,t,e){let n=this.cache,s=t.length,r=Za(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||op,r[o])}function fM(i){switch(i){case 5126:return q_;case 35664:return $_;case 35665:return Z_;case 35666:return K_;case 35674:return j_;case 35675:return J_;case 35676:return Q_;case 5124:case 35670:return tM;case 35667:case 35671:return eM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return oM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return uM}}function rd(i,t){i.seq.push(t),i.map[t.id]=t}function dM(i,t,e){let n=i.name,s=n.length;for(ll.lastIndex=0;;){let r=ll.exec(n),o=ll.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){rd(e,h===void 0?new Cl(a,i,t):new Pl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ll(a),rd(e,u)),e=u}}}function od(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function gM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function xM(i){let t=ie.getPrimaries(ie.workingColorSpace),e=ie.getPrimaries(i),n;switch(t===e?n="":t===ya&&e===xa?n="LinearDisplayP3ToLinearSRGB":t===xa&&e===ya&&(n="LinearSRGBToLinearDisplayP3"),i){case Se:case $a:return[n,"LinearTransferOETF"];case re:case uh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+gM(i.getShaderSource(t),o)}else return s}function yM(i,t){let e=xM(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function _M(i,t){let e;switch(t){case S0:e="Linear";break;case E0:e="Reinhard";break;case A0:e="OptimizedCineon";break;case oo:e="ACESFilmic";break;case R0:e="AgX";break;case T0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function MM(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zs).join(`
`)}function vM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Zs).join(`
`)}function bM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Zs(i){return i!==""}function cd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Il(i){return i.replace(SM,AM)}function AM(i,t){let e=Vt[t];if(e===void 0){let n=EM.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Il(e)}function hd(i){return i.replace(TM,RM)}function RM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function CM(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ro?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function PM(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case tr:case er:t="ENVMAP_TYPE_CUBE";break;case Ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function LM(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case er:t="ENVMAP_MODE_REFRACTION";break}return t}function IM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hd:t="ENVMAP_BLENDING_MULTIPLY";break;case b0:t="ENVMAP_BLENDING_MIX";break;case w0:t="ENVMAP_BLENDING_ADD";break}return t}function UM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function DM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=CM(e),h=PM(e),l=LM(e),u=IM(e),f=UM(e),d=e.isWebGL2?"":MM(e),g=vM(e),x=bM(r),p=s.createProgram(),m,_,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Zs).join(`
`),m.length>0&&(m+=`
`),_=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Zs).join(`
`),_.length>0&&(_+=`
`)):(m=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),_=[d,ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Ni?_M("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,yM("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),o=Il(o),o=cd(o,e),o=ld(o,e),a=Il(a),a=cd(a,e),a=ld(a,e),o=hd(o),a=hd(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=y+m+o,S=y+_+a,E=od(s,s.VERTEX_SHADER,M),b=od(s,s.FRAGMENT_SHADER,S);s.attachShader(p,E),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function H(N){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(p).trim(),C=s.getShaderInfoLog(E).trim(),I=s.getShaderInfoLog(b).trim(),D=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,E,b);else{let F=ad(s,E,"vertex"),X=ad(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+k+`
`+F+`
`+X)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(C===""||I==="")&&(W=!1);W&&(N.diagnostics={runnable:D,programLog:k,vertexShader:{log:C,prefix:m},fragmentShader:{log:I,prefix:_}})}s.deleteShader(E),s.deleteShader(b),v=new Qs(s,p),A=wM(s,p)}let v;this.getUniforms=function(){return v===void 0&&H(this),v};let A;this.getAttributes=function(){return A===void 0&&H(this),A};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(p,pM)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=b,this}function OM(i,t,e,n,s,r,o){let a=new Xr,c=new Ul,h=[],l=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function p(v,A,G,N,k){let C=N.fog,I=k.geometry,D=v.isMeshStandardMaterial?N.environment:null,W=(v.isMeshStandardMaterial?e:t).get(v.envMap||D),F=W&&W.mapping===Ya?W.image.height:null,X=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=V!==void 0?V.length:0,nt=0;I.morphAttributes.position!==void 0&&(nt=1),I.morphAttributes.normal!==void 0&&(nt=2),I.morphAttributes.color!==void 0&&(nt=3);let B,P,$,et;if(X){let We=Fn[X];B=We.vertexShader,P=We.fragmentShader}else B=v.vertexShader,P=v.fragmentShader,c.update(v),$=c.getVertexShaderID(v),et=c.getFragmentShaderID(v);let it=i.getRenderTarget(),dt=k.isInstancedMesh===!0,yt=k.isBatchedMesh===!0,_t=!!v.map,Mt=!!v.matcap,z=!!W,Ot=!!v.aoMap,St=!!v.lightMap,Pt=!!v.bumpMap,wt=!!v.normalMap,he=!!v.displacementMap,Ft=!!v.emissiveMap,R=!!v.metalnessMap,w=!!v.roughnessMap,Z=v.anisotropy>0,ct=v.clearcoat>0,ot=v.iridescence>0,at=v.sheen>0,Et=v.transmission>0,xt=Z&&!!v.anisotropyMap,bt=ct&&!!v.clearcoatMap,It=ct&&!!v.clearcoatNormalMap,kt=ct&&!!v.clearcoatRoughnessMap,rt=ot&&!!v.iridescenceMap,Kt=ot&&!!v.iridescenceThicknessMap,U=at&&!!v.sheenColorMap,st=at&&!!v.sheenRoughnessMap,mt=!!v.specularMap,lt=!!v.specularColorMap,Tt=!!v.specularIntensityMap,Yt=Et&&!!v.transmissionMap,jt=Et&&!!v.thicknessMap,Gt=!!v.gradientMap,pt=!!v.alphaMap,O=v.alphaTest>0,ht=!!v.alphaHash,ut=!!v.extensions,Lt=!!I.attributes.uv1,Rt=!!I.attributes.uv2,ee=!!I.attributes.uv3,ne=Ni;return v.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ne=i.toneMapping),{isWebGL2:l,shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:B,fragmentShader:P,defines:v.defines,customVertexShaderID:$,customFragmentShaderID:et,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:yt,instancing:dt,instancingColor:dt&&k.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Se,map:_t,matcap:Mt,envMap:z,envMapMode:z&&W.mapping,envMapCubeUVHeight:F,aoMap:Ot,lightMap:St,bumpMap:Pt,normalMap:wt,displacementMap:f&&he,emissiveMap:Ft,normalMapObjectSpace:wt&&v.normalMapType===H0,normalMapTangentSpace:wt&&v.normalMapType===Jd,metalnessMap:R,roughnessMap:w,anisotropy:Z,anisotropyMap:xt,clearcoat:ct,clearcoatMap:bt,clearcoatNormalMap:It,clearcoatRoughnessMap:kt,iridescence:ot,iridescenceMap:rt,iridescenceThicknessMap:Kt,sheen:at,sheenColorMap:U,sheenRoughnessMap:st,specularMap:mt,specularColorMap:lt,specularIntensityMap:Tt,transmission:Et,transmissionMap:Yt,thicknessMap:jt,gradientMap:Gt,opaque:v.transparent===!1&&v.blending===js,alphaMap:pt,alphaTest:O,alphaHash:ht,combine:v.combine,mapUv:_t&&x(v.map.channel),aoMapUv:Ot&&x(v.aoMap.channel),lightMapUv:St&&x(v.lightMap.channel),bumpMapUv:Pt&&x(v.bumpMap.channel),normalMapUv:wt&&x(v.normalMap.channel),displacementMapUv:he&&x(v.displacementMap.channel),emissiveMapUv:Ft&&x(v.emissiveMap.channel),metalnessMapUv:R&&x(v.metalnessMap.channel),roughnessMapUv:w&&x(v.roughnessMap.channel),anisotropyMapUv:xt&&x(v.anisotropyMap.channel),clearcoatMapUv:bt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:It&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Kt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:U&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:st&&x(v.sheenRoughnessMap.channel),specularMapUv:mt&&x(v.specularMap.channel),specularColorMapUv:lt&&x(v.specularColorMap.channel),specularIntensityMapUv:Tt&&x(v.specularIntensityMap.channel),transmissionMapUv:Yt&&x(v.transmissionMap.channel),thicknessMapUv:jt&&x(v.thicknessMap.channel),alphaMapUv:pt&&x(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(wt||Z),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUv1s:Lt,vertexUv2s:Rt,vertexUv3s:ee,pointsUvs:k.isPoints===!0&&!!I.attributes.uv&&(_t||pt),fog:!!C,useFog:v.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:k.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:nt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,useLegacyLights:i._useLegacyLights,decodeVideoTexture:_t&&v.map.isVideoTexture===!0&&ie.getTransfer(v.map.colorSpace)===ue,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===In,flipSided:v.side===He,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:ut&&v.extensions.derivatives===!0,extensionFragDepth:ut&&v.extensions.fragDepth===!0,extensionDrawBuffers:ut&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:ut&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ut&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:l||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function m(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let G in v.defines)A.push(G),A.push(v.defines[G]);return v.isRawShaderMaterial===!1&&(_(A,v),y(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function _(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapCubeUVHeight),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.morphAttributeCount),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function y(v,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function M(v){let A=g[v.type],G;if(A){let N=Fn[A];G=Eg.clone(N.uniforms)}else G=v.uniforms;return G}function S(v,A){let G;for(let N=0,k=h.length;N<k;N++){let C=h[N];if(C.cacheKey===A){G=C,++G.usedTimes;break}}return G===void 0&&(G=new DM(i,A,v,r),h.push(G)),G}function E(v){if(--v.usedTimes===0){let A=h.indexOf(v);h[A]=h[h.length-1],h.pop(),v.destroy()}}function b(v){c.remove(v)}function H(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:S,releaseProgram:E,releaseShaderCache:b,programs:h,dispose:H}}function FM(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function BM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function h(u,f){e.length>1&&e.sort(u||BM),n.length>1&&n.sort(f||fd),s.length>1&&s.sort(f||fd)}function l(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:l,sort:h}}function zM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new dd,i.set(n,[o])):s>=r.length?(o=new dd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function kM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new At};break;case"SpotLight":e={position:new L,direction:new L,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function HM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function GM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function WM(i,t){let e=new kM,n=HM(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)s.probe.push(new L);let r=new L,o=new zt,a=new zt;function c(l,u){let f=0,d=0,g=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let x=0,p=0,m=0,_=0,y=0,M=0,S=0,E=0,b=0,H=0,v=0;l.sort(GM);let A=u===!0?Math.PI:1;for(let N=0,k=l.length;N<k;N++){let C=l[N],I=C.color,D=C.intensity,W=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=I.r*D*A,d+=I.g*D*A,g+=I.b*D*A;else if(C.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(C.sh.coefficients[X],D);v++}else if(C.isDirectionalLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity*A),C.castShadow){let V=C.shadow,Q=n.get(C);Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,s.directionalShadow[x]=Q,s.directionalShadowMap[x]=F,s.directionalShadowMatrix[x]=C.shadow.matrix,M++}s.directional[x]=X,x++}else if(C.isSpotLight){let X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(I).multiplyScalar(D*A),X.distance=W,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,s.spot[m]=X;let V=C.shadow;if(C.map&&(s.spotLightMap[b]=C.map,b++,V.updateMatrices(C),C.castShadow&&H++),s.spotLightMatrix[m]=V.matrix,C.castShadow){let Q=n.get(C);Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,s.spotShadow[m]=Q,s.spotShadowMap[m]=F,E++}m++}else if(C.isRectAreaLight){let X=e.get(C);X.color.copy(I).multiplyScalar(D),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),s.rectArea[_]=X,_++}else if(C.isPointLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity*A),X.distance=C.distance,X.decay=C.decay,C.castShadow){let V=C.shadow,Q=n.get(C);Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,Q.shadowCameraNear=V.camera.near,Q.shadowCameraFar=V.camera.far,s.pointShadow[p]=Q,s.pointShadowMap[p]=F,s.pointShadowMatrix[p]=C.shadow.matrix,S++}s.point[p]=X,p++}else if(C.isHemisphereLight){let X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(D*A),X.groundColor.copy(C.groundColor).multiplyScalar(D*A),s.hemi[y]=X,y++}}_>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=gt.LTC_FLOAT_1,s.rectAreaLTC2=gt.LTC_FLOAT_2):(s.rectAreaLTC1=gt.LTC_HALF_1,s.rectAreaLTC2=gt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=gt.LTC_FLOAT_1,s.rectAreaLTC2=gt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=gt.LTC_HALF_1,s.rectAreaLTC2=gt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let G=s.hash;(G.directionalLength!==x||G.pointLength!==p||G.spotLength!==m||G.rectAreaLength!==_||G.hemiLength!==y||G.numDirectionalShadows!==M||G.numPointShadows!==S||G.numSpotShadows!==E||G.numSpotMaps!==b||G.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=_,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=S,s.pointShadowMap.length=S,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=S,s.spotLightMatrix.length=E+b-H,s.spotLightMap.length=b,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=v,G.directionalLength=x,G.pointLength=p,G.spotLength=m,G.rectAreaLength=_,G.hemiLength=y,G.numDirectionalShadows=M,G.numPointShadows=S,G.numSpotShadows=E,G.numSpotMaps=b,G.numLightProbes=v,s.version=VM++)}function h(l,u){let f=0,d=0,g=0,x=0,p=0,m=u.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){let M=l[_];if(M.isDirectionalLight){let S=s.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),f++}else if(M.isSpotLight){let S=s.spot[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let S=s.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),a.identity(),o.copy(M.matrixWorld),o.premultiply(m),a.extractRotation(o),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let S=s.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let S=s.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:c,setupView:h,state:s}}function pd(i,t){let e=new WM(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){e.setup(n,u)}function h(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a}}function XM(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new pd(i,t),e.set(r,[c])):o>=a.length?(c=new pd(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}function $M(i,t,e){let n=new Yr,s=new ft,r=new ft,o=new ae,a=new Nl({depthPacking:k0}),c=new Ol,h={},l=e.maxTextureSize,u={[zn]:He,[He]:zn,[In]:In},f=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:YM,fragmentShader:qM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ut(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kd;let m=this.type;this.render=function(E,b,H){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let v=i.getRenderTarget(),A=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Di),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=m!==oi&&this.type===oi,C=m===oi&&this.type!==oi;for(let I=0,D=E.length;I<D;I++){let W=E[I],F=W.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let X=F.getFrameExtents();if(s.multiply(X),r.copy(F.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/X.x),s.x=r.x*X.x,F.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/X.y),s.y=r.y*X.y,F.mapSize.y=r.y)),F.map===null||k===!0||C===!0){let Q=this.type!==oi?{minFilter:ve,magFilter:ve}:{};F.map!==null&&F.map.dispose(),F.map=new li(s.x,s.y,Q),F.map.texture.name=W.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let V=F.getViewportCount();for(let Q=0;Q<V;Q++){let nt=F.getViewport(Q);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),N.viewport(o),F.updateMatrices(W,Q),n=F.getFrustum(),M(b,H,F.camera,W,this.type)}F.isPointLightShadow!==!0&&this.type===oi&&_(F,H),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(v,A,G)};function _(E,b){let H=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new li(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(b,null,H,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(b,null,H,d,x,null)}function y(E,b,H,v){let A=null,G=H.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(G!==void 0)A=G;else if(A=H.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let N=A.uuid,k=b.uuid,C=h[N];C===void 0&&(C={},h[N]=C);let I=C[k];I===void 0&&(I=A.clone(),C[k]=I,b.addEventListener("dispose",S)),A=I}if(A.visible=b.visible,A.wireframe=b.wireframe,v===oi?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:u[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,H.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=H}return A}function M(E,b,H,v,A){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===oi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld);let k=t.update(E),C=E.material;if(Array.isArray(C)){let I=k.groups;for(let D=0,W=I.length;D<W;D++){let F=I[D],X=C[F.materialIndex];if(X&&X.visible){let V=y(E,X,v,A);E.onBeforeShadow(i,E,b,H,k,V,F),i.renderBufferDirect(H,null,k,V,E,F),E.onAfterShadow(i,E,b,H,k,V,F)}}}else if(C.visible){let I=y(E,C,v,A);E.onBeforeShadow(i,E,b,H,k,I,null),i.renderBufferDirect(H,null,k,I,E,null),E.onAfterShadow(i,E,b,H,k,I,null)}}let N=E.children;for(let k=0,C=N.length;k<C;k++)M(N[k],b,H,v,A)}function S(E){E.target.removeEventListener("dispose",S);for(let H in h){let v=h[H],A=E.target.uuid;A in v&&(v[A].dispose(),delete v[A])}}}function ZM(i,t,e){let n=e.isWebGL2;function s(){let O=!1,ht=new ae,ut=null,Lt=new ae(0,0,0,0);return{setMask:function(Rt){ut!==Rt&&!O&&(i.colorMask(Rt,Rt,Rt,Rt),ut=Rt)},setLocked:function(Rt){O=Rt},setClear:function(Rt,ee,ne,Ce,We){We===!0&&(Rt*=Ce,ee*=Ce,ne*=Ce),ht.set(Rt,ee,ne,Ce),Lt.equals(ht)===!1&&(i.clearColor(Rt,ee,ne,Ce),Lt.copy(ht))},reset:function(){O=!1,ut=null,Lt.set(-1,0,0,0)}}}function r(){let O=!1,ht=null,ut=null,Lt=null;return{setTest:function(Rt){Rt?yt(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(Rt){ht!==Rt&&!O&&(i.depthMask(Rt),ht=Rt)},setFunc:function(Rt){if(ut!==Rt){switch(Rt){case m0:i.depthFunc(i.NEVER);break;case g0:i.depthFunc(i.ALWAYS);break;case x0:i.depthFunc(i.LESS);break;case pa:i.depthFunc(i.LEQUAL);break;case y0:i.depthFunc(i.EQUAL);break;case _0:i.depthFunc(i.GEQUAL);break;case M0:i.depthFunc(i.GREATER);break;case v0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Rt}},setLocked:function(Rt){O=Rt},setClear:function(Rt){Lt!==Rt&&(i.clearDepth(Rt),Lt=Rt)},reset:function(){O=!1,ht=null,ut=null,Lt=null}}}function o(){let O=!1,ht=null,ut=null,Lt=null,Rt=null,ee=null,ne=null,Ce=null,We=null;return{setTest:function(ce){O||(ce?yt(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(ce){ht!==ce&&!O&&(i.stencilMask(ce),ht=ce)},setFunc:function(ce,Xe,On){(ut!==ce||Lt!==Xe||Rt!==On)&&(i.stencilFunc(ce,Xe,On),ut=ce,Lt=Xe,Rt=On)},setOp:function(ce,Xe,On){(ee!==ce||ne!==Xe||Ce!==On)&&(i.stencilOp(ce,Xe,On),ee=ce,ne=Xe,Ce=On)},setLocked:function(ce){O=ce},setClear:function(ce){We!==ce&&(i.clearStencil(ce),We=ce)},reset:function(){O=!1,ht=null,ut=null,Lt=null,Rt=null,ee=null,ne=null,Ce=null,We=null}}}let a=new s,c=new r,h=new o,l=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,x=[],p=null,m=!1,_=null,y=null,M=null,S=null,E=null,b=null,H=null,v=new At(0,0,0),A=0,G=!1,N=null,k=null,C=null,I=null,D=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=X>=2);let Q=null,nt={},B=i.getParameter(i.SCISSOR_BOX),P=i.getParameter(i.VIEWPORT),$=new ae().fromArray(B),et=new ae().fromArray(P);function it(O,ht,ut,Lt){let Rt=new Uint8Array(4),ee=i.createTexture();i.bindTexture(O,ee),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<ut;ne++)n&&(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)?i.texImage3D(ht,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(ht+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return ee}let dt={};dt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(dt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),h.setClear(0),yt(i.DEPTH_TEST),c.setFunc(pa),Ft(!1),R(qu),yt(i.CULL_FACE),wt(Di);function yt(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function _t(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function Mt(O,ht){return d[O]!==ht?(i.bindFramebuffer(O,ht),d[O]=ht,n&&(O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ht),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ht)),!0):!1}function z(O,ht){let ut=x,Lt=!1;if(O)if(ut=g.get(ht),ut===void 0&&(ut=[],g.set(ht,ut)),O.isWebGLMultipleRenderTargets){let Rt=O.texture;if(ut.length!==Rt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,ne=Rt.length;ee<ne;ee++)ut[ee]=i.COLOR_ATTACHMENT0+ee;ut.length=Rt.length,Lt=!0}}else ut[0]!==i.COLOR_ATTACHMENT0&&(ut[0]=i.COLOR_ATTACHMENT0,Lt=!0);else ut[0]!==i.BACK&&(ut[0]=i.BACK,Lt=!0);Lt&&(e.isWebGL2?i.drawBuffers(ut):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ut))}function Ot(O){return p!==O?(i.useProgram(O),p=O,!0):!1}let St={[os]:i.FUNC_ADD,[t0]:i.FUNC_SUBTRACT,[e0]:i.FUNC_REVERSE_SUBTRACT};if(n)St[ju]=i.MIN,St[Ju]=i.MAX;else{let O=t.get("EXT_blend_minmax");O!==null&&(St[ju]=O.MIN_EXT,St[Ju]=O.MAX_EXT)}let Pt={[n0]:i.ZERO,[i0]:i.ONE,[s0]:i.SRC_COLOR,[yl]:i.SRC_ALPHA,[h0]:i.SRC_ALPHA_SATURATE,[c0]:i.DST_COLOR,[o0]:i.DST_ALPHA,[r0]:i.ONE_MINUS_SRC_COLOR,[_l]:i.ONE_MINUS_SRC_ALPHA,[l0]:i.ONE_MINUS_DST_COLOR,[a0]:i.ONE_MINUS_DST_ALPHA,[u0]:i.CONSTANT_COLOR,[f0]:i.ONE_MINUS_CONSTANT_COLOR,[d0]:i.CONSTANT_ALPHA,[p0]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(O,ht,ut,Lt,Rt,ee,ne,Ce,We,ce){if(O===Di){m===!0&&(_t(i.BLEND),m=!1);return}if(m===!1&&(yt(i.BLEND),m=!0),O!==Qm){if(O!==_||ce!==G){if((y!==os||E!==os)&&(i.blendEquation(i.FUNC_ADD),y=os,E=os),ce)switch(O){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $u:i.blendFunc(i.ONE,i.ONE);break;case Zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $u:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ku:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,S=null,b=null,H=null,v.set(0,0,0),A=0,_=O,G=ce}return}Rt=Rt||ht,ee=ee||ut,ne=ne||Lt,(ht!==y||Rt!==E)&&(i.blendEquationSeparate(St[ht],St[Rt]),y=ht,E=Rt),(ut!==M||Lt!==S||ee!==b||ne!==H)&&(i.blendFuncSeparate(Pt[ut],Pt[Lt],Pt[ee],Pt[ne]),M=ut,S=Lt,b=ee,H=ne),(Ce.equals(v)===!1||We!==A)&&(i.blendColor(Ce.r,Ce.g,Ce.b,We),v.copy(Ce),A=We),_=O,G=!1}function he(O,ht){O.side===In?_t(i.CULL_FACE):yt(i.CULL_FACE);let ut=O.side===He;ht&&(ut=!ut),Ft(ut),O.blending===js&&O.transparent===!1?wt(Di):wt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),a.setMask(O.colorWrite);let Lt=O.stencilWrite;h.setTest(Lt),Lt&&(h.setMask(O.stencilWriteMask),h.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),h.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Z(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(O){N!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),N=O)}function R(O){O!==jm?(yt(i.CULL_FACE),O!==k&&(O===qu?i.cullFace(i.BACK):O===Jm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),k=O}function w(O){O!==C&&(F&&i.lineWidth(O),C=O)}function Z(O,ht,ut){O?(yt(i.POLYGON_OFFSET_FILL),(I!==ht||D!==ut)&&(i.polygonOffset(ht,ut),I=ht,D=ut)):_t(i.POLYGON_OFFSET_FILL)}function ct(O){O?yt(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function ot(O){O===void 0&&(O=i.TEXTURE0+W-1),Q!==O&&(i.activeTexture(O),Q=O)}function at(O,ht,ut){ut===void 0&&(Q===null?ut=i.TEXTURE0+W-1:ut=Q);let Lt=nt[ut];Lt===void 0&&(Lt={type:void 0,texture:void 0},nt[ut]=Lt),(Lt.type!==O||Lt.texture!==ht)&&(Q!==ut&&(i.activeTexture(ut),Q=ut),i.bindTexture(O,ht||dt[O]),Lt.type=O,Lt.texture=ht)}function Et(){let O=nt[Q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function xt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Kt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function U(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(O){$.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),$.copy(O))}function Yt(O){et.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),et.copy(O))}function jt(O,ht){let ut=u.get(ht);ut===void 0&&(ut=new WeakMap,u.set(ht,ut));let Lt=ut.get(O);Lt===void 0&&(Lt=i.getUniformBlockIndex(ht,O.name),ut.set(O,Lt))}function Gt(O,ht){let Lt=u.get(ht).get(O);l.get(ht)!==Lt&&(i.uniformBlockBinding(ht,Lt,O.__bindingPointIndex),l.set(ht,Lt))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},Q=null,nt={},d={},g=new WeakMap,x=[],p=null,m=!1,_=null,y=null,M=null,S=null,E=null,b=null,H=null,v=new At(0,0,0),A=0,G=!1,N=null,k=null,C=null,I=null,D=null,$.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),h.reset()}return{buffers:{color:a,depth:c,stencil:h},enable:yt,disable:_t,bindFramebuffer:Mt,drawBuffers:z,useProgram:Ot,setBlending:wt,setMaterial:he,setFlipSided:Ft,setCullFace:R,setLineWidth:w,setPolygonOffset:Z,setScissorTest:ct,activeTexture:ot,bindTexture:at,unbindTexture:Et,compressedTexImage2D:xt,compressedTexImage3D:bt,texImage2D:mt,texImage3D:lt,updateUBOMapping:jt,uniformBlockBinding:Gt,texStorage2D:U,texStorage3D:st,texSubImage2D:It,texSubImage3D:kt,compressedTexSubImage2D:rt,compressedTexSubImage3D:Kt,scissor:Tt,viewport:Yt,reset:pt}}function KM(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return d?new OffscreenCanvas(R,w):Wr("canvas")}function x(R,w,Z,ct){let ot=1;if((R.width>ct||R.height>ct)&&(ot=ct/Math.max(R.width,R.height)),ot<1||w===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let at=w?Ma:Math.floor,Et=at(ot*R.width),xt=at(ot*R.height);u===void 0&&(u=g(Et,xt));let bt=Z?g(Et,xt):u;return bt.width=Et,bt.height=xt,bt.getContext("2d").drawImage(R,0,0,Et,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Et+"x"+xt+")."),bt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function p(R){return Sl(R.width)&&Sl(R.height)}function m(R){return a?!1:R.wrapS!==ln||R.wrapT!==ln||R.minFilter!==ve&&R.minFilter!==$e}function _(R,w){return R.generateMipmaps&&w&&R.minFilter!==ve&&R.minFilter!==$e}function y(R){i.generateMipmap(R)}function M(R,w,Z,ct,ot=!1){if(a===!1)return w;if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let at=w;if(w===i.RED&&(Z===i.FLOAT&&(at=i.R32F),Z===i.HALF_FLOAT&&(at=i.R16F),Z===i.UNSIGNED_BYTE&&(at=i.R8)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.R8UI),Z===i.UNSIGNED_SHORT&&(at=i.R16UI),Z===i.UNSIGNED_INT&&(at=i.R32UI),Z===i.BYTE&&(at=i.R8I),Z===i.SHORT&&(at=i.R16I),Z===i.INT&&(at=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(at=i.RG32F),Z===i.HALF_FLOAT&&(at=i.RG16F),Z===i.UNSIGNED_BYTE&&(at=i.RG8)),w===i.RGBA){let Et=ot?ga:ie.getTransfer(ct);Z===i.FLOAT&&(at=i.RGBA32F),Z===i.HALF_FLOAT&&(at=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(at=Et===ue?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function S(R,w,Z){return _(R,Z)===!0||R.isFramebufferTexture&&R.minFilter!==ve&&R.minFilter!==$e?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function E(R){return R===ve||R===ma||R===Dr?i.NEAREST:i.LINEAR}function b(R){let w=R.target;w.removeEventListener("dispose",b),v(w),w.isVideoTexture&&l.delete(w)}function H(R){let w=R.target;w.removeEventListener("dispose",H),G(w)}function v(R){let w=n.get(R);if(w.__webglInit===void 0)return;let Z=R.source,ct=f.get(Z);if(ct){let ot=ct[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&A(R),Object.keys(ct).length===0&&f.delete(Z)}n.remove(R)}function A(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let Z=R.source,ct=f.get(Z);delete ct[w.__cacheKey],o.memory.textures--}function G(R){let w=R.texture,Z=n.get(R),ct=n.get(w);if(ct.__webglTexture!==void 0&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(Z.__webglFramebuffer[ot]))for(let at=0;at<Z.__webglFramebuffer[ot].length;at++)i.deleteFramebuffer(Z.__webglFramebuffer[ot][at]);else i.deleteFramebuffer(Z.__webglFramebuffer[ot]);Z.__webglDepthbuffer&&i.deleteRenderbuffer(Z.__webglDepthbuffer[ot])}else{if(Array.isArray(Z.__webglFramebuffer))for(let ot=0;ot<Z.__webglFramebuffer.length;ot++)i.deleteFramebuffer(Z.__webglFramebuffer[ot]);else i.deleteFramebuffer(Z.__webglFramebuffer);if(Z.__webglDepthbuffer&&i.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let ot=0;ot<Z.__webglColorRenderbuffer.length;ot++)Z.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(Z.__webglColorRenderbuffer[ot]);Z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let ot=0,at=w.length;ot<at;ot++){let Et=n.get(w[ot]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(w[ot])}n.remove(w),n.remove(R)}let N=0;function k(){N=0}function C(){let R=N;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function I(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function D(R,w){let Z=n.get(R);if(R.isVideoTexture&&he(R),R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){let ct=R.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(Z,R,w);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function W(R,w){let Z=n.get(R);if(R.version>0&&Z.__version!==R.version){$(Z,R,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function F(R,w){let Z=n.get(R);if(R.version>0&&Z.__version!==R.version){$(Z,R,w);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function X(R,w){let Z=n.get(R);if(R.version>0&&Z.__version!==R.version){et(Z,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}let V={[Un]:i.REPEAT,[ln]:i.CLAMP_TO_EDGE,[Vr]:i.MIRRORED_REPEAT},Q={[ve]:i.NEAREST,[ma]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[lh]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},nt={[V0]:i.NEVER,[$0]:i.ALWAYS,[G0]:i.LESS,[Qd]:i.LEQUAL,[W0]:i.EQUAL,[q0]:i.GEQUAL,[X0]:i.GREATER,[Y0]:i.NOTEQUAL};function B(R,w,Z){if(Z?(i.texParameteri(R,i.TEXTURE_WRAP_S,V[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,V[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,V[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Q[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Q[w.minFilter])):(i.texParameteri(R,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(R,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(w.wrapS!==ln||w.wrapT!==ln)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(R,i.TEXTURE_MAG_FILTER,E(w.magFilter)),i.texParameteri(R,i.TEXTURE_MIN_FILTER,E(w.minFilter)),w.minFilter!==ve&&w.minFilter!==$e&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,nt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ct=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===ve||w.minFilter!==Dr&&w.minFilter!==Fi||w.type===ai&&t.has("OES_texture_float_linear")===!1||a===!1&&w.type===Gr&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(i.texParameterf(R,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function P(R,w){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",b));let ct=w.source,ot=f.get(ct);ot===void 0&&(ot={},f.set(ct,ot));let at=I(w);if(at!==R.__cacheKey){ot[at]===void 0&&(ot[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ot[at].usedTimes++;let Et=ot[R.__cacheKey];Et!==void 0&&(ot[R.__cacheKey].usedTimes--,Et.usedTimes===0&&A(w)),R.__cacheKey=at,R.__webglTexture=ot[at].texture}return Z}function $(R,w,Z){let ct=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ct=i.TEXTURE_3D);let ot=P(R,w),at=w.source;e.bindTexture(ct,R.__webglTexture,i.TEXTURE0+Z);let Et=n.get(at);if(at.version!==Et.__version||ot===!0){e.activeTexture(i.TEXTURE0+Z);let xt=ie.getPrimaries(ie.workingColorSpace),bt=w.colorSpace===yn?null:ie.getPrimaries(w.colorSpace),It=w.colorSpace===yn||xt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let kt=m(w)&&p(w.image)===!1,rt=x(w.image,kt,!1,s.maxTextureSize);rt=Ft(w,rt);let Kt=p(rt)||a,U=r.convert(w.format,w.colorSpace),st=r.convert(w.type),mt=M(w.internalFormat,U,st,w.colorSpace,w.isVideoTexture);B(ct,w,Kt);let lt,Tt=w.mipmaps,Yt=a&&w.isVideoTexture!==!0&&mt!==Zd,jt=Et.__version===void 0||ot===!0,Gt=S(w,rt,Kt);if(w.isDepthTexture)mt=i.DEPTH_COMPONENT,a?w.type===ai?mt=i.DEPTH_COMPONENT32F:w.type===Ii?mt=i.DEPTH_COMPONENT24:w.type===cs?mt=i.DEPTH24_STENCIL8:mt=i.DEPTH_COMPONENT16:w.type===ai&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===ls&&mt===i.DEPTH_COMPONENT&&w.type!==hh&&w.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Ii,st=r.convert(w.type)),w.format===nr&&mt===i.DEPTH_COMPONENT&&(mt=i.DEPTH_STENCIL,w.type!==cs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=cs,st=r.convert(w.type))),jt&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,mt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,mt,rt.width,rt.height,0,U,st,null));else if(w.isDataTexture)if(Tt.length>0&&Kt){Yt&&jt&&e.texStorage2D(i.TEXTURE_2D,Gt,mt,Tt[0].width,Tt[0].height);for(let pt=0,O=Tt.length;pt<O;pt++)lt=Tt[pt],Yt?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,lt.width,lt.height,U,st,lt.data):e.texImage2D(i.TEXTURE_2D,pt,mt,lt.width,lt.height,0,U,st,lt.data);w.generateMipmaps=!1}else Yt?(jt&&e.texStorage2D(i.TEXTURE_2D,Gt,mt,rt.width,rt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,U,st,rt.data)):e.texImage2D(i.TEXTURE_2D,0,mt,rt.width,rt.height,0,U,st,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Yt&&jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,mt,Tt[0].width,Tt[0].height,rt.depth);for(let pt=0,O=Tt.length;pt<O;pt++)lt=Tt[pt],w.format!==xn?U!==null?Yt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,lt.width,lt.height,rt.depth,U,lt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,mt,lt.width,lt.height,rt.depth,0,lt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,lt.width,lt.height,rt.depth,U,st,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,mt,lt.width,lt.height,rt.depth,0,U,st,lt.data)}else{Yt&&jt&&e.texStorage2D(i.TEXTURE_2D,Gt,mt,Tt[0].width,Tt[0].height);for(let pt=0,O=Tt.length;pt<O;pt++)lt=Tt[pt],w.format!==xn?U!==null?Yt?e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,lt.width,lt.height,U,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,mt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,lt.width,lt.height,U,st,lt.data):e.texImage2D(i.TEXTURE_2D,pt,mt,lt.width,lt.height,0,U,st,lt.data)}else if(w.isDataArrayTexture)Yt?(jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,mt,rt.width,rt.height,rt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,U,st,rt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,rt.width,rt.height,rt.depth,0,U,st,rt.data);else if(w.isData3DTexture)Yt?(jt&&e.texStorage3D(i.TEXTURE_3D,Gt,mt,rt.width,rt.height,rt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,U,st,rt.data)):e.texImage3D(i.TEXTURE_3D,0,mt,rt.width,rt.height,rt.depth,0,U,st,rt.data);else if(w.isFramebufferTexture){if(jt)if(Yt)e.texStorage2D(i.TEXTURE_2D,Gt,mt,rt.width,rt.height);else{let pt=rt.width,O=rt.height;for(let ht=0;ht<Gt;ht++)e.texImage2D(i.TEXTURE_2D,ht,mt,pt,O,0,U,st,null),pt>>=1,O>>=1}}else if(Tt.length>0&&Kt){Yt&&jt&&e.texStorage2D(i.TEXTURE_2D,Gt,mt,Tt[0].width,Tt[0].height);for(let pt=0,O=Tt.length;pt<O;pt++)lt=Tt[pt],Yt?e.texSubImage2D(i.TEXTURE_2D,pt,0,0,U,st,lt):e.texImage2D(i.TEXTURE_2D,pt,mt,U,st,lt);w.generateMipmaps=!1}else Yt?(jt&&e.texStorage2D(i.TEXTURE_2D,Gt,mt,rt.width,rt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,U,st,rt)):e.texImage2D(i.TEXTURE_2D,0,mt,U,st,rt);_(w,Kt)&&y(ct),Et.__version=at.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function et(R,w,Z){if(w.image.length!==6)return;let ct=P(R,w),ot=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Z);let at=n.get(ot);if(ot.version!==at.__version||ct===!0){e.activeTexture(i.TEXTURE0+Z);let Et=ie.getPrimaries(ie.workingColorSpace),xt=w.colorSpace===yn?null:ie.getPrimaries(w.colorSpace),bt=w.colorSpace===yn||Et===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let It=w.isCompressedTexture||w.image[0].isCompressedTexture,kt=w.image[0]&&w.image[0].isDataTexture,rt=[];for(let pt=0;pt<6;pt++)!It&&!kt?rt[pt]=x(w.image[pt],!1,!0,s.maxCubemapSize):rt[pt]=kt?w.image[pt].image:w.image[pt],rt[pt]=Ft(w,rt[pt]);let Kt=rt[0],U=p(Kt)||a,st=r.convert(w.format,w.colorSpace),mt=r.convert(w.type),lt=M(w.internalFormat,st,mt,w.colorSpace),Tt=a&&w.isVideoTexture!==!0,Yt=at.__version===void 0||ct===!0,jt=S(w,Kt,U);B(i.TEXTURE_CUBE_MAP,w,U);let Gt;if(It){Tt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,lt,Kt.width,Kt.height);for(let pt=0;pt<6;pt++){Gt=rt[pt].mipmaps;for(let O=0;O<Gt.length;O++){let ht=Gt[O];w.format!==xn?st!==null?Tt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,O,0,0,ht.width,ht.height,st,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,O,lt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,O,0,0,ht.width,ht.height,st,mt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,O,lt,ht.width,ht.height,0,st,mt,ht.data)}}}else{Gt=w.mipmaps,Tt&&Yt&&(Gt.length>0&&jt++,e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,lt,rt[0].width,rt[0].height));for(let pt=0;pt<6;pt++)if(kt){Tt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,rt[pt].width,rt[pt].height,st,mt,rt[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,lt,rt[pt].width,rt[pt].height,0,st,mt,rt[pt].data);for(let O=0;O<Gt.length;O++){let ut=Gt[O].image[pt].image;Tt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,O+1,0,0,ut.width,ut.height,st,mt,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,O+1,lt,ut.width,ut.height,0,st,mt,ut.data)}}else{Tt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,st,mt,rt[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,lt,st,mt,rt[pt]);for(let O=0;O<Gt.length;O++){let ht=Gt[O];Tt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,O+1,0,0,st,mt,ht.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,O+1,lt,st,mt,ht.image[pt])}}}_(w,U)&&y(i.TEXTURE_CUBE_MAP),at.__version=ot.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function it(R,w,Z,ct,ot,at){let Et=r.convert(Z.format,Z.colorSpace),xt=r.convert(Z.type),bt=M(Z.internalFormat,Et,xt,Z.colorSpace);if(!n.get(w).__hasExternalTextures){let kt=Math.max(1,w.width>>at),rt=Math.max(1,w.height>>at);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,at,bt,kt,rt,w.depth,0,Et,xt,null):e.texImage2D(ot,at,bt,kt,rt,0,Et,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),wt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,ot,n.get(Z).__webglTexture,0,Pt(w)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,ot,n.get(Z).__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(R,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer&&!w.stencilBuffer){let ct=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Z||wt(w)){let ot=w.depthTexture;ot&&ot.isDepthTexture&&(ot.type===ai?ct=i.DEPTH_COMPONENT32F:ot.type===Ii&&(ct=i.DEPTH_COMPONENT24));let at=Pt(w);wt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,ct,w.width,w.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,at,ct,w.width,w.height)}else i.renderbufferStorage(i.RENDERBUFFER,ct,w.width,w.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,R)}else if(w.depthBuffer&&w.stencilBuffer){let ct=Pt(w);Z&&wt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,w.width,w.height):wt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,i.DEPTH24_STENCIL8,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,R)}else{let ct=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ot=0;ot<ct.length;ot++){let at=ct[ot],Et=r.convert(at.format,at.colorSpace),xt=r.convert(at.type),bt=M(at.internalFormat,Et,xt,at.colorSpace),It=Pt(w);Z&&wt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,bt,w.width,w.height):wt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,bt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,bt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),D(w.depthTexture,0);let ct=n.get(w.depthTexture).__webglTexture,ot=Pt(w);if(w.depthTexture.format===ls)wt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(w.depthTexture.format===nr)wt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function _t(R){let w=n.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");yt(w.__webglFramebuffer,R)}else if(Z){w.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ct]),w.__webglDepthbuffer[ct]=i.createRenderbuffer(),dt(w.__webglDepthbuffer[ct],R,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),dt(w.__webglDepthbuffer,R,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(R,w,Z){let ct=n.get(R);w!==void 0&&it(ct.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&_t(R)}function z(R){let w=R.texture,Z=n.get(R),ct=n.get(w);R.addEventListener("dispose",H),R.isWebGLMultipleRenderTargets!==!0&&(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=w.version,o.memory.textures++);let ot=R.isWebGLCubeRenderTarget===!0,at=R.isWebGLMultipleRenderTargets===!0,Et=p(R)||a;if(ot){Z.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(a&&w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[xt]=[];for(let bt=0;bt<w.mipmaps.length;bt++)Z.__webglFramebuffer[xt][bt]=i.createFramebuffer()}else Z.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let xt=0;xt<w.mipmaps.length;xt++)Z.__webglFramebuffer[xt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(at)if(s.drawBuffers){let xt=R.texture;for(let bt=0,It=xt.length;bt<It;bt++){let kt=n.get(xt[bt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&wt(R)===!1){let xt=at?w:[w];Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let bt=0;bt<xt.length;bt++){let It=xt[bt];Z.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[bt]);let kt=r.convert(It.format,It.colorSpace),rt=r.convert(It.type),Kt=M(It.internalFormat,kt,rt,It.colorSpace,R.isXRRenderTarget===!0),U=Pt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,U,Kt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(Z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),B(i.TEXTURE_CUBE_MAP,w,Et);for(let xt=0;xt<6;xt++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)it(Z.__webglFramebuffer[xt][bt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,bt);else it(Z.__webglFramebuffer[xt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);_(w,Et)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){let xt=R.texture;for(let bt=0,It=xt.length;bt<It;bt++){let kt=xt[bt],rt=n.get(kt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),B(i.TEXTURE_2D,kt,Et),it(Z.__webglFramebuffer,R,kt,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),_(kt,Et)&&y(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?xt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(xt,ct.__webglTexture),B(xt,w,Et),a&&w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)it(Z.__webglFramebuffer[bt],R,w,i.COLOR_ATTACHMENT0,xt,bt);else it(Z.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,xt,0);_(w,Et)&&y(xt),e.unbindTexture()}R.depthBuffer&&_t(R)}function Ot(R){let w=p(R)||a,Z=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let ct=0,ot=Z.length;ct<ot;ct++){let at=Z[ct];if(_(at,w)){let Et=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,xt=n.get(at).__webglTexture;e.bindTexture(Et,xt),y(Et),e.unbindTexture()}}}function St(R){if(a&&R.samples>0&&wt(R)===!1){let w=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],Z=R.width,ct=R.height,ot=i.COLOR_BUFFER_BIT,at=[],Et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(R),bt=R.isWebGLMultipleRenderTargets===!0;if(bt)for(let It=0;It<w.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let It=0;It<w.length;It++){at.push(i.COLOR_ATTACHMENT0+It),R.depthBuffer&&at.push(Et);let kt=xt.__ignoreDepthValues!==void 0?xt.__ignoreDepthValues:!1;if(kt===!1&&(R.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),bt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[It]),kt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Et]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Et])),bt){let rt=n.get(w[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,Z,ct,0,0,Z,ct,ot,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let It=0;It<w.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,xt.__webglColorRenderbuffer[It]);let kt=n.get(w[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}}function Pt(R){return Math.min(s.maxSamples,R.samples)}function wt(R){let w=n.get(R);return a&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function he(R){let w=o.render.frame;l.get(R)!==w&&(l.set(R,w),R.update())}function Ft(R,w){let Z=R.colorSpace,ct=R.format,ot=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===wl||Z!==Se&&Z!==yn&&(ie.getTransfer(Z)===ue?a===!1?t.has("EXT_sRGB")===!0&&ct===xn?(R.format=wl,R.minFilter=$e,R.generateMipmaps=!1):w=va.sRGBToLinear(w):(ct!==xn||ot!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}this.allocateTextureUnit=C,this.resetTextureUnits=k,this.setTexture2D=D,this.setTexture2DArray=W,this.setTexture3D=F,this.setTextureCube=X,this.rebindTextures=Mt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=it,this.useMultisampledRTT=wt}function jM(i,t,e){let n=e.isWebGL2;function s(r,o=yn){let a,c=ie.getTransfer(o);if(r===Oi)return i.UNSIGNED_BYTE;if(r===Wd)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Xd)return i.UNSIGNED_SHORT_5_5_5_1;if(r===P0)return i.BYTE;if(r===L0)return i.SHORT;if(r===hh)return i.UNSIGNED_SHORT;if(r===Gd)return i.INT;if(r===Ii)return i.UNSIGNED_INT;if(r===ai)return i.FLOAT;if(r===Gr)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===I0)return i.ALPHA;if(r===xn)return i.RGBA;if(r===U0)return i.LUMINANCE;if(r===D0)return i.LUMINANCE_ALPHA;if(r===ls)return i.DEPTH_COMPONENT;if(r===nr)return i.DEPTH_STENCIL;if(r===wl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===N0)return i.RED;if(r===Yd)return i.RED_INTEGER;if(r===O0)return i.RG;if(r===qd)return i.RG_INTEGER;if(r===$d)return i.RGBA_INTEGER;if(r===Oc||r===Fc||r===Bc||r===zc)if(c===ue)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Oc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Fc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Bc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===zc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Oc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Fc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Bc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===zc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===tf||r===ef||r===nf||r===sf)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===tf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ef)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===nf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===sf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Zd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===rf||r===of)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===rf)return c===ue?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===of)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===af||r===cf||r===lf||r===hf||r===uf||r===ff||r===df||r===pf||r===mf||r===gf||r===xf||r===yf||r===_f||r===Mf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===af)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===cf)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===lf)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===hf)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===uf)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ff)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===df)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===pf)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===mf)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===gf)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===xf)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===yf)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===_f)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Mf)return c===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===kc||r===vf||r===bf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===kc)return c===ue?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===vf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===bf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===F0||r===wf||r===Sf||r===Ef)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===kc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===wf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Sf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ef)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===cs?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}function QM(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,np(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,y,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),l(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,y):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===He&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===He&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m).envMap;if(_&&(p.envMap.value=_,p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*y,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===He&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tv(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,y){let M=y.program;n.uniformBlockBinding(_,M)}function h(_,y){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));let S=y.program;n.updateUBOMapping(_,S);let E=t.render.frame;r[_.id]!==E&&(f(_),r[_.id]=E)}function l(_){let y=u();_.__bindingPointIndex=y;let M=i.createBuffer(),S=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=s[_.id],M=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,b=M.length;E<b;E++){let H=Array.isArray(M[E])?M[E]:[M[E]];for(let v=0,A=H.length;v<A;v++){let G=H[v];if(d(G,E,v,S)===!0){let N=G.__offset,k=Array.isArray(G.value)?G.value:[G.value],C=0;for(let I=0;I<k.length;I++){let D=k[I],W=x(D);typeof D=="number"||typeof D=="boolean"?(G.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,N+C,G.__data)):D.isMatrix3?(G.__data[0]=D.elements[0],G.__data[1]=D.elements[1],G.__data[2]=D.elements[2],G.__data[3]=0,G.__data[4]=D.elements[3],G.__data[5]=D.elements[4],G.__data[6]=D.elements[5],G.__data[7]=0,G.__data[8]=D.elements[6],G.__data[9]=D.elements[7],G.__data[10]=D.elements[8],G.__data[11]=0):(D.toArray(G.__data,C),C+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,G.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,M,S){let E=_.value,b=y+"_"+M;if(S[b]===void 0)return typeof E=="number"||typeof E=="boolean"?S[b]=E:S[b]=E.clone(),!0;{let H=S[b];if(typeof E=="number"||typeof E=="boolean"){if(H!==E)return S[b]=E,!0}else if(H.equals(E)===!1)return H.copy(E),!0}return!1}function g(_){let y=_.uniforms,M=0,S=16;for(let b=0,H=y.length;b<H;b++){let v=Array.isArray(y[b])?y[b]:[y[b]];for(let A=0,G=v.length;A<G;A++){let N=v[A],k=Array.isArray(N.value)?N.value:[N.value];for(let C=0,I=k.length;C<I;C++){let D=k[C],W=x(D),F=M%S;F!==0&&S-F<W.boundary&&(M+=S-F),N.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=W.storage}}}let E=M%S;return E>0&&(M+=S-E),_.__size=M,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function p(_){let y=_.target;y.removeEventListener("dispose",p);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:h,dispose:m}}function Cd(i,t,e,n,s,r,o){let a=Hl.distanceSqToPoint(i);if(a<e){let c=new L;Hl.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}function ph(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,l,u){let f=(o-r)/h-(a-r)/(h+l)+(a-o)/l,d=(a-o)/l-(c-o)/(l+u)+(c-a)/u;f*=l,d*=l,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}function Pd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function sv(i,t){let e=1-i;return e*e*t}function rv(i,t){return 2*(1-i)*i*t}function ov(i,t){return i*i*t}function zr(i,t,e,n){return sv(i,t)+rv(i,e)+ov(i,n)}function av(i,t){let e=1-i;return e*e*e*t}function cv(i,t){let e=1-i;return 3*e*e*i*t}function lv(i,t){return 3*(1-i)*i*i*t}function hv(i,t){return i*i*i*t}function kr(i,t,e,n,s){return av(i,t)+cv(i,e)+lv(i,n)+hv(i,s)}function lp(i,t,e,n,s){let r,o;if(s===Tv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Id(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Id(r,i[r],i[r+1],o);return o&&Ka(o,o.next)&&(eo(o),o=o.next),o}function gs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ka(e,e.next)||pe(e.prev,e,e.next)===0)){if(eo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&vv(i,n,s,r);let a=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?dv(i,n,s,r):fv(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),eo(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=pv(gs(i),t,e),Qr(i,t,e,n,s,r,2)):o===2&&mv(i,t,e,n,s,r):Qr(gs(i),t,e,n,s,r,1);break}}}function fv(i){let t=i.prev,e=i,n=i.next;if(pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,l=s<r?s<o?s:o:r<o?r:o,u=a<c?a<h?a:h:c<h?c:h,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>h?a:h:c>h?c:h,g=n.next;for(;g!==t;){if(g.x>=l&&g.x<=f&&g.y>=u&&g.y<=d&&Ks(s,a,r,c,o,h,g.x,g.y)&&pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(pe(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,l=s.y,u=r.y,f=o.y,d=a<c?a<h?a:h:c<h?c:h,g=l<u?l<f?l:f:u<f?u:f,x=a>c?a>h?a:h:c>h?c:h,p=l>u?l>f?l:f:u>f?u:f,m=$l(d,g,t,e,n),_=$l(x,p,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Ks(a,l,c,u,h,f,y.x,y.y)&&pe(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Ks(a,l,c,u,h,f,M.x,M.y)&&pe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Ks(a,l,c,u,h,f,y.x,y.y)&&pe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Ks(a,l,c,u,h,f,M.x,M.y)&&pe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function pv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ka(s,r)&&hp(s,n,n.next,r)&&to(s,r)&&to(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),eo(n),eo(n.next),n=i=r),n=n.next}while(n!==i);return gs(n)}function mv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sv(o,a)){let c=up(o,a);o=gs(o,o.next),c=gs(c,c.next),Qr(o,t,e,n,s,r,0),Qr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function gv(i,t,e,n){let s=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=lp(i,a,c,n,!1),h===h.next&&(h.steiner=!0),s.push(wv(h));for(s.sort(xv),r=0;r<s.length;r++)e=yv(s[r],e);return e}function xv(i,t){return i.x-t.x}function yv(i,t){let e=_v(i,t);if(!e)return t;let n=up(e,i);return gs(n,n.next),gs(e,e.next)}function _v(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,h=s.y,l=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ks(o<h?r:n,o,c,h,o<h?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),to(e,i)&&(u<l||u===l&&(e.x>s.x||e.x===s.x&&Mv(s,e)))&&(s=e,l=u)),e=e.next;while(e!==a);return s}function Mv(i,t){return pe(i.prev,i,t.prev)<0&&pe(t.next,i,i.next)<0}function vv(i,t,e,n){let s=i;do s.z===0&&(s.z=$l(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,bv(s)}function bv(i){let t,e,n,s,r,o,a,c,h=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(o>1);return i}function $l(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ks(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Sv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ev(i,t)&&(to(i,t)&&to(t,i)&&Av(i,t)&&(pe(i.prev,i,t.prev)||pe(i,t.prev,t))||Ka(i,t)&&pe(i.prev,i,i.next)>0&&pe(t.prev,t,t.next)>0)}function pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ka(i,t){return i.x===t.x&&i.y===t.y}function hp(i,t,e,n){let s=fa(pe(i,t,e)),r=fa(pe(i,t,n)),o=fa(pe(e,n,i)),a=fa(pe(e,n,t));return!!(s!==r&&o!==a||s===0&&ua(i,e,t)||r===0&&ua(i,n,t)||o===0&&ua(e,i,n)||a===0&&ua(e,t,n))}function ua(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fa(i){return i>0?1:i<0?-1:0}function Ev(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function to(i,t){return pe(i.prev,i,i.next)<0?pe(i,t,i.next)>=0&&pe(i,i.prev,t)>=0:pe(i,t,i.prev)<0||pe(i,i.next,t)<0}function Av(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function up(i,t){let e=new Zl(i.i,i.x,i.y),n=new Zl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Id(i,t,e,n){let s=new Zl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Tv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function Ud(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Dd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Rv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function da(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pv(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Nd(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)s[o++]=i[a+c]}return s}function fp(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}function Lv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return gi;case"color":return Va;case"quaternion":return Hn;case"bool":case"boolean":return Hi;case"string":return Vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Iv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Lv(i.type);if(i.times===void 0){let e=[],n=[];fp(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}function zd(i,t){return i.distance-t.distance}function ah(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)ah(s[r],t,e,!0)}}var ch,xs,ys,jm,qu,Jm,kd,ro,oi,zn,He,In,Di,js,$u,Zu,Ku,Qm,os,t0,e0,ju,Ju,n0,i0,s0,r0,yl,_l,o0,a0,c0,l0,h0,u0,f0,d0,p0,m0,g0,x0,pa,y0,_0,M0,v0,Hd,b0,w0,Ni,S0,E0,A0,oo,T0,R0,Qu,C0,Vd,tr,er,Ml,vl,Ya,Un,ln,Vr,ve,ma,Dr,$e,lh,Fi,Oi,P0,L0,hh,Gd,Ii,ai,Gr,Wd,Xd,cs,I0,xn,U0,D0,ls,nr,N0,Yd,O0,qd,$d,Oc,Fc,Bc,zc,tf,ef,nf,sf,Zd,rf,of,af,cf,lf,hf,uf,ff,df,pf,mf,gf,xf,yf,_f,Mf,kc,vf,bf,F0,wf,Sf,Ef,ir,us,Hc,Af,Tf,Rf,B0,Kd,qa,ao,jd,hs,z0,k0,Jd,H0,yn,re,Se,uh,$a,ga,ue,xa,ya,Ps,Cf,V0,G0,W0,Qd,X0,Y0,q0,$0,bl,Pf,wl,ci,_a,kn,ze,Lf,Nr,sr,je,ft,$t,Vc,If,Uf,Df,Fo,hg,ie,Ls,va,ug,ba,fg,Oe,ae,El,li,wa,Al,en,L,Xc,Nf,nn,ti,Cn,Bo,Is,Us,Ds,Ti,Ri,es,Tr,zo,ko,ns,dg,Rr,qc,hn,ei,$c,Ho,Ci,Zc,Vo,Kc,hi,zt,Ns,Pn,pg,mg,Pi,Go,an,Of,Ff,Sa,Xr,gg,Bf,Os,ni,Wo,Cr,xg,yg,zf,kf,Hf,_g,Mg,fe,Ln,ii,jc,si,Fs,Bs,Vf,Jc,Qc,tl,Xo,qs,ep,Li,Yo,At,ke,vg,un,sn,Me,qo,we,Ea,Aa,Ie,bg,gn,nl,zs,cn,Pr,Le,Fe,Gf,is,$o,Wf,ks,Hs,Vs,il,Zo,Ko,jo,Jo,Xf,Yf,qf,Qo,ta,Ut,Ke,Eg,Ag,Tg,ui,Ta,ye,Gs,Ws,Tl,Ra,Rl,sl,Rg,Cg,Ze,ss,na,Yr,fi,Lg,Ig,Ug,Dg,Ng,Og,Fg,Bg,zg,kg,Hg,Vg,Gg,Wg,Xg,Yg,qg,$g,Zg,Kg,jg,Jg,Qg,tx,ex,nx,ix,sx,rx,ox,ax,cx,lx,hx,ux,fx,dx,px,mx,gx,xx,yx,_x,Mx,vx,bx,wx,Sx,Ex,Ax,Tx,Rx,Cx,Px,Lx,Ix,Ux,Dx,Nx,Ox,Fx,Bx,zx,kx,Hx,Vx,Gx,Wx,Xx,Yx,qx,$x,Zx,Kx,jx,Jx,Qx,ty,ey,ny,iy,sy,ry,oy,ay,cy,ly,hy,uy,fy,dy,py,my,gy,xy,yy,_y,My,vy,by,wy,Sy,Ey,Ay,Ty,Ry,Cy,Py,Ly,Iy,Uy,Dy,Ny,Oy,Fy,By,zy,ky,Hy,Vy,Gy,Wy,Xy,Yy,qy,$y,Zy,Ky,jy,Jy,Qy,t_,e_,n_,i_,s_,r_,o_,a_,c_,l_,Vt,gt,Fn,ia,or,$s,$f,as,rl,Zf,ol,al,cl,rs,Xs,Kf,Bi,Ca,sp,rp,op,ap,cp,td,ed,nd,id,sd,Cl,Pl,Ll,ll,Qs,pM,mM,SM,EM,TM,NM,Ul,Dl,VM,Nl,Ol,YM,qM,Fl,se,JM,Br,Bl,fs,zl,zi,qr,Ye,$r,md,gd,xd,ev,yd,ra,hl,_d,ul,Pa,Zr,kl,Md,nv,La,ds,Ys,vd,oa,bd,iv,Lr,Ir,Ia,ps,wd,Sd,Ed,fl,aa,di,Ad,Td,Ua,Da,Kr,Rd,Hl,ca,la,Na,ms,Mn,jr,Vl,ha,dl,pl,ml,Gl,Oa,Wl,Fa,Xl,Ba,Yl,za,Ld,ql,ka,pi,Jr,uv,Hr,Ha,Jt,vn,ki,Kl,jl,Jl,bn,Hi,Va,mi,Ql,Hn,Vi,gi,Ga,Ui,th,Uv,xi,ri,eh,no,nh,ar,cr,lr,gl,Od,Fd,io,ih,Wa,Bd,Ur,xl,sh,hr,rh,Gi,Wi,Xa,mh,Dv,gh,Nv,Ov,Fv,Bv,zv,kv,Hv,oh,le,lb,ur,so,Vn=Ne(()=>{ch="160",xs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jm=0,qu=1,Jm=2,kd=1,ro=2,oi=3,zn=0,He=1,In=2,Di=0,js=1,$u=2,Zu=3,Ku=4,Qm=5,os=100,t0=101,e0=102,ju=103,Ju=104,n0=200,i0=201,s0=202,r0=203,yl=204,_l=205,o0=206,a0=207,c0=208,l0=209,h0=210,u0=211,f0=212,d0=213,p0=214,m0=0,g0=1,x0=2,pa=3,y0=4,_0=5,M0=6,v0=7,Hd=0,b0=1,w0=2,Ni=0,S0=1,E0=2,A0=3,oo=4,T0=5,R0=6,Qu="attached",C0="detached",Vd=300,tr=301,er=302,Ml=303,vl=304,Ya=306,Un=1e3,ln=1001,Vr=1002,ve=1003,ma=1004,Dr=1005,$e=1006,lh=1007,Fi=1008,Oi=1009,P0=1010,L0=1011,hh=1012,Gd=1013,Ii=1014,ai=1015,Gr=1016,Wd=1017,Xd=1018,cs=1020,I0=1021,xn=1023,U0=1024,D0=1025,ls=1026,nr=1027,N0=1028,Yd=1029,O0=1030,qd=1031,$d=1033,Oc=33776,Fc=33777,Bc=33778,zc=33779,tf=35840,ef=35841,nf=35842,sf=35843,Zd=36196,rf=37492,of=37496,af=37808,cf=37809,lf=37810,hf=37811,uf=37812,ff=37813,df=37814,pf=37815,mf=37816,gf=37817,xf=37818,yf=37819,_f=37820,Mf=37821,kc=36492,vf=36494,bf=36495,F0=36283,wf=36284,Sf=36285,Ef=36286,ir=2300,us=2301,Hc=2302,Af=2400,Tf=2401,Rf=2402,B0=2500,Kd=0,qa=1,ao=2,jd=3e3,hs=3001,z0=3200,k0=3201,Jd=0,H0=1,yn="",re="srgb",Se="srgb-linear",uh="display-p3",$a="display-p3-linear",ga="linear",ue="srgb",xa="rec709",ya="p3",Ps=7680,Cf=519,V0=512,G0=513,W0=514,Qd=515,X0=516,Y0=517,q0=518,$0=519,bl=35044,Pf="300 es",wl=1035,ci=2e3,_a=2001,kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lf=1234567,Nr=Math.PI/180,sr=180/Math.PI;je={DEG2RAD:Nr,RAD2DEG:sr,generateUUID:_n,clamp:be,euclideanModulo:fh,mapLinear:Z0,inverseLerp:K0,lerp:Or,damp:j0,pingpong:J0,smoothstep:Q0,smootherstep:tg,randInt:eg,randFloat:ng,randFloatSpread:ig,seededRandom:sg,degToRad:rg,radToDeg:og,isPowerOfTwo:Sl,ceilPowerOfTwo:ag,floorPowerOfTwo:Ma,setQuaternionFromProperEuler:cg,normalize:oe,denormalize:Bn},ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class i{constructor(t,e,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],l=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],_=s[1],y=s[4],M=s[7],S=s[2],E=s[5],b=s[8];return r[0]=o*x+a*_+c*S,r[3]=o*p+a*y+c*E,r[6]=o*m+a*M+c*b,r[1]=h*x+l*_+u*S,r[4]=h*p+l*y+u*E,r[7]=h*m+l*M+u*b,r[2]=f*x+d*_+g*S,r[5]=f*p+d*y+g*E,r[8]=f*m+d*M+g*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8];return e*o*l-e*a*h-n*r*l+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],u=l*o-a*h,f=a*c-l*r,d=h*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*h-l*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(l*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vc=new $t;If={};Uf=new $t().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Df=new $t().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Fo={[Se]:{transfer:ga,primaries:xa,toReference:i=>i,fromReference:i=>i},[re]:{transfer:ue,primaries:xa,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[$a]:{transfer:ga,primaries:ya,toReference:i=>i.applyMatrix3(Df),fromReference:i=>i.applyMatrix3(Uf)},[uh]:{transfer:ue,primaries:ya,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Df),fromReference:i=>i.applyMatrix3(Uf).convertLinearToSRGB()}},hg=new Set([Se,$a]),ie={enabled:!0,_workingColorSpace:Se,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!hg.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Fo[t].toReference,s=Fo[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Fo[i].primaries},getTransfer:function(i){return i===yn?ga:Fo[i].transfer}};va=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ls===void 0&&(Ls=Wr("canvas")),Ls.width=t.width,Ls.height=t.height;let n=Ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ls}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Js(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Js(e[n]/255)*255):e[n]=Js(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ug=0,ba=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=_n(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wc(s[o].image)):r.push(Wc(s[o]))}else r=Wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};fg=0,Oe=class i extends kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ln,s=ln,r=$e,o=Fi,a=xn,c=Oi,h=i.DEFAULT_ANISOTROPY,l=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=_n(),this.name="",this.source=new ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof l=="string"?this.colorSpace=l:(Fr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=l===hs?re:yn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Un:t.x=t.x-Math.floor(t.x);break;case ln:t.x=t.x<0?0:1;break;case Vr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Un:t.y=t.y-Math.floor(t.y);break;case ln:t.y=t.y<0?0:1;break;case Vr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Fr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===re?hs:jd}set encoding(t){Fr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===hs?re:yn}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Vd;Oe.DEFAULT_ANISOTROPY=1;ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],l=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(h+1)/2,M=(d+1)/2,S=(m+1)/2,E=(l+f)/4,b=(u+x)/4,H=(g+p)/4;return y>M&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=b/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=H/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=b/r,s=H/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-l)*(f-l));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-x)/_,this.z=(f-l)/_,this.w=Math.acos((h+d+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},El=class extends kn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Fr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===hs?re:yn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Oe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ba(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends El{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},wa=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Al=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],l=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||h!==d||l!==g){let p=1-a,m=c*f+h*d+l*g+u*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let S=Math.sqrt(y),E=Math.atan2(S,m*_);p=Math.sin(p*E)/S,a=Math.sin(a*E)/S}let M=a*_;if(c=c*p+f*M,h=h*p+d*M,l=l*p+g*M,u=u*p+x*M,p===1-a){let S=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=S,h*=S,l*=S,u*=S}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],l=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+l*u+c*d-h*f,t[e+1]=c*g+l*f+h*u-a*d,t[e+2]=h*g+l*d+a*f-c*u,t[e+3]=l*g-a*u-c*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),l=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*l*u+h*d*g,this._y=h*d*u-f*l*g,this._z=h*l*g+f*d*u,this._w=h*l*u-f*d*g;break;case"YXZ":this._x=f*l*u+h*d*g,this._y=h*d*u-f*l*g,this._z=h*l*g-f*d*u,this._w=h*l*u+f*d*g;break;case"ZXY":this._x=f*l*u-h*d*g,this._y=h*d*u+f*l*g,this._z=h*l*g+f*d*u,this._w=h*l*u-f*d*g;break;case"ZYX":this._x=f*l*u-h*d*g,this._y=h*d*u+f*l*g,this._z=h*l*g-f*d*u,this._w=h*l*u+f*d*g;break;case"YZX":this._x=f*l*u+h*d*g,this._y=h*d*u+f*l*g,this._z=h*l*g-f*d*u,this._w=h*l*u-f*d*g;break;case"XZY":this._x=f*l*u-h*d*g,this._y=h*d*u-f*l*g,this._z=h*l*g+f*d*u,this._w=h*l*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],l=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-c)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(l-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+l)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,l=e._w;return this._x=n*l+o*a+s*h-r*c,this._y=s*l+o*c+r*a-n*h,this._z=r*l+o*h+n*c-s*a,this._w=o*l-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),u=Math.sin((1-e)*l)/h,f=Math.sin(e*l)/h;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),l=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*h+o*u-a*l,this.y=n+c*l+a*h-r*u,this.z=s+c*u+r*l-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xc.copy(this).projectOnVector(t),this.sub(Xc)}reflect(t){return this.sub(Xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xc=new L,Nf=new en,nn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tr),zo.subVectors(this.max,Tr),Is.subVectors(t.a,Tr),Us.subVectors(t.b,Tr),Ds.subVectors(t.c,Tr),Ti.subVectors(Us,Is),Ri.subVectors(Ds,Us),es.subVectors(Is,Ds);let e=[0,-Ti.z,Ti.y,0,-Ri.z,Ri.y,0,-es.z,es.y,Ti.z,0,-Ti.x,Ri.z,0,-Ri.x,es.z,0,-es.x,-Ti.y,Ti.x,0,-Ri.y,Ri.x,0,-es.y,es.x,0];return!Yc(e,Is,Us,Ds,zo)||(e=[1,0,0,0,1,0,0,0,1],!Yc(e,Is,Us,Ds,zo))?!1:(ko.crossVectors(Ti,Ri),e=[ko.x,ko.y,ko.z],Yc(e,Is,Us,Ds,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ti=[new L,new L,new L,new L,new L,new L,new L,new L],Cn=new L,Bo=new nn,Is=new L,Us=new L,Ds=new L,Ti=new L,Ri=new L,es=new L,Tr=new L,zo=new L,ko=new L,ns=new L;dg=new nn,Rr=new L,qc=new L,hn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(qc)),this.expandByPoint(Rr.copy(t.center).sub(qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ei=new L,$c=new L,Ho=new L,Ci=new L,Zc=new L,Vo=new L,Kc=new L,hi=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$c.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub($c);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ho),a=Ci.dot(this.direction),c=-Ci.dot(Ho),h=Ci.lengthSq(),l=Math.abs(1-o*o),u,f,d,g;if(l>0)if(u=o*c-a,f=o*a-c,g=r*l,u>=0)if(f>=-g)if(f<=g){let x=1/l;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+h}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+h;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+h;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+h):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+h):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+h);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($c).addScaledVector(Ho,f),d}intersectSphere(t,e){ei.subVectors(t.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),l>=0?(r=(t.min.y-f.y)*l,o=(t.max.y-f.y)*l):(r=(t.max.y-f.y)*l,o=(t.min.y-f.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,n,s,r){Zc.subVectors(e,t),Vo.subVectors(n,t),Kc.crossVectors(Zc,Vo);let o=this.direction.dot(Kc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,t);let c=a*this.direction.dot(Vo.crossVectors(Ci,Vo));if(c<0)return null;let h=a*this.direction.dot(Zc.cross(Ci));if(h<0||c+h>o)return null;let l=-a*Ci.dot(Kc);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class i{constructor(t,e,n,s,r,o,a,c,h,l,u,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,l,u,f,d,g,x,p)}set(t,e,n,s,r,o,a,c,h,l,u,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=l,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*l,d=o*u,g=a*l,x=a*u;e[0]=c*l,e[4]=-c*u,e[8]=h,e[1]=d+g*h,e[5]=f-x*h,e[9]=-a*c,e[2]=x-f*h,e[6]=g+d*h,e[10]=o*c}else if(t.order==="YXZ"){let f=c*l,d=c*u,g=h*l,x=h*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*h,e[1]=o*u,e[5]=o*l,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*l,d=c*u,g=h*l,x=h*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*l,e[9]=x-f*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*l,d=o*u,g=a*l,x=a*u;e[0]=c*l,e[4]=g*h-d,e[8]=f*h+x,e[1]=c*u,e[5]=x*h+f,e[9]=d*h-g,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*h,g=a*c,x=a*h;e[0]=c*l,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*l,e[9]=-a*l,e[2]=-h*l,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*h,g=a*c,x=a*h;e[0]=c*l,e[4]=-u,e[8]=h*l,e[1]=f*u+x,e[5]=o*l,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*l,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pg,t,mg)}lookAt(t,e,n){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),Pi.crossVectors(n,an),Pi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),Pi.crossVectors(n,an)),Pi.normalize(),Go.crossVectors(an,Pi),s[0]=Pi.x,s[4]=Go.x,s[8]=an.x,s[1]=Pi.y,s[5]=Go.y,s[9]=an.y,s[2]=Pi.z,s[6]=Go.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],l=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],_=n[3],y=n[7],M=n[11],S=n[15],E=s[0],b=s[4],H=s[8],v=s[12],A=s[1],G=s[5],N=s[9],k=s[13],C=s[2],I=s[6],D=s[10],W=s[14],F=s[3],X=s[7],V=s[11],Q=s[15];return r[0]=o*E+a*A+c*C+h*F,r[4]=o*b+a*G+c*I+h*X,r[8]=o*H+a*N+c*D+h*V,r[12]=o*v+a*k+c*W+h*Q,r[1]=l*E+u*A+f*C+d*F,r[5]=l*b+u*G+f*I+d*X,r[9]=l*H+u*N+f*D+d*V,r[13]=l*v+u*k+f*W+d*Q,r[2]=g*E+x*A+p*C+m*F,r[6]=g*b+x*G+p*I+m*X,r[10]=g*H+x*N+p*D+m*V,r[14]=g*v+x*k+p*W+m*Q,r[3]=_*E+y*A+M*C+S*F,r[7]=_*b+y*G+M*I+S*X,r[11]=_*H+y*N+M*D+S*V,r[15]=_*v+y*k+M*W+S*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],l=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*u-s*h*u-r*a*f+n*h*f+s*a*d-n*c*d)+x*(+e*c*d-e*h*f+r*o*f-s*o*d+s*h*l-r*c*l)+p*(+e*h*u-e*a*d-r*o*u+n*o*d+r*a*l-n*h*l)+m*(-s*a*l-e*c*u+e*a*f+s*o*u-n*o*f+n*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],_=u*p*h-x*f*h+x*c*d-a*p*d-u*c*m+a*f*m,y=g*f*h-l*p*h-g*c*d+o*p*d+l*c*m-o*f*m,M=l*x*h-g*u*h+g*a*d-o*x*d-l*a*m+o*u*m,S=g*u*c-l*x*c-g*a*f+o*x*f+l*a*p-o*u*p,E=e*_+n*y+s*M+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/E;return t[0]=_*b,t[1]=(x*f*r-u*p*r-x*s*d+n*p*d+u*s*m-n*f*m)*b,t[2]=(a*p*r-x*c*r+x*s*h-n*p*h-a*s*m+n*c*m)*b,t[3]=(u*c*r-a*f*r-u*s*h+n*f*h+a*s*d-n*c*d)*b,t[4]=y*b,t[5]=(l*p*r-g*f*r+g*s*d-e*p*d-l*s*m+e*f*m)*b,t[6]=(g*c*r-o*p*r-g*s*h+e*p*h+o*s*m-e*c*m)*b,t[7]=(o*f*r-l*c*r+l*s*h-e*f*h-o*s*d+e*c*d)*b,t[8]=M*b,t[9]=(g*u*r-l*x*r-g*n*d+e*x*d+l*n*m-e*u*m)*b,t[10]=(o*x*r-g*a*r+g*n*h-e*x*h-o*n*m+e*a*m)*b,t[11]=(l*a*r-o*u*r-l*n*h+e*u*h+o*n*d-e*a*d)*b,t[12]=S*b,t[13]=(l*x*s-g*u*s+g*n*f-e*x*f-l*n*p+e*u*p)*b,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*p-e*a*p)*b,t[15]=(o*u*s-l*a*s+l*n*c-e*u*c-o*n*f+e*a*f)*b,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,l=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,l*a+n,l*c-s*o,0,h*c-s*a,l*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,l=o+o,u=a+a,f=r*h,d=r*l,g=r*u,x=o*l,p=o*u,m=a*u,_=c*h,y=c*l,M=c*u,S=n.x,E=n.y,b=n.z;return s[0]=(1-(x+m))*S,s[1]=(d+M)*S,s[2]=(g-y)*S,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+m))*E,s[6]=(p+_)*E,s[7]=0,s[8]=(g+y)*b,s[9]=(p-_)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);let h=1/r,l=1/o,u=1/a;return Pn.elements[0]*=h,Pn.elements[1]*=h,Pn.elements[2]*=h,Pn.elements[4]*=l,Pn.elements[5]*=l,Pn.elements[6]*=l,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ci){let c=this.elements,h=2*r/(e-t),l=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===ci)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===_a)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ci){let c=this.elements,h=1/(e-t),l=1/(n-s),u=1/(o-r),f=(e+t)*h,d=(n+s)*l,g,x;if(a===ci)g=(o+r)*u,x=-2*u;else if(a===_a)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ns=new L,Pn=new zt,pg=new L(0,0,0),mg=new L(1,1,1),Pi=new L,Go=new L,an=new L,Of=new zt,Ff=new en,Sa=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],l=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-be(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Of,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ff.setFromEuler(this),this.setFromQuaternion(Ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sa.DEFAULT_ORDER="XYZ";Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gg=0,Bf=new L,Os=new en,ni=new zt,Wo=new L,Cr=new L,xg=new L,yg=new en,zf=new L(1,0,0),kf=new L(0,1,0),Hf=new L(0,0,1),_g={type:"added"},Mg={type:"removed"},fe=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=_n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Sa,n=new en,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new $t}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(zf,t)}rotateY(t){return this.rotateOnAxis(kf,t)}rotateZ(t){return this.rotateOnAxis(Hf,t)}translateOnAxis(t,e){return Bf.copy(t).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zf,t)}translateY(t){return this.translateOnAxis(kf,t)}translateZ(t){return this.translateOnAxis(Hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wo.copy(t):Wo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Cr,Wo,this.up):ni.lookAt(Wo,Cr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(ni),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(_g)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mg)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,xg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),l=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};fe.DEFAULT_UP=new L(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ln=new L,ii=new L,jc=new L,si=new L,Fs=new L,Bs=new L,Vf=new L,Jc=new L,Qc=new L,tl=new L,Xo=!1,qs=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ii.subVectors(n,e),jc.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(ii),c=Ln.dot(jc),h=ii.dot(ii),l=ii.dot(jc),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(h*c-a*l)*f,g=(o*l-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getUV(t,e,n,s,r,o,a,c){return Xo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Xo=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(o,si.y),c.addScaledVector(a,si.z),c)}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ii.subVectors(t,e),Ln.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Ln.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Xo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Xo=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Fs.subVectors(s,n),Bs.subVectors(r,n),Jc.subVectors(t,n);let c=Fs.dot(Jc),h=Bs.dot(Jc);if(c<=0&&h<=0)return e.copy(n);Qc.subVectors(t,s);let l=Fs.dot(Qc),u=Bs.dot(Qc);if(l>=0&&u<=l)return e.copy(s);let f=c*u-l*h;if(f<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(n).addScaledVector(Fs,o);tl.subVectors(t,r);let d=Fs.dot(tl),g=Bs.dot(tl);if(g>=0&&d<=g)return e.copy(r);let x=d*h-c*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(Bs,a);let p=l*g-d*u;if(p<=0&&u-l>=0&&d-g>=0)return Vf.subVectors(r,s),a=(u-l)/(u-l+(d-g)),e.copy(s).addScaledVector(Vf,a);let m=1/(p+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(Fs,o).addScaledVector(Bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Yo={h:0,s:0,l:0};At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=fh(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=el(o,r,t+1/3),this.g=el(o,r,t),this.b=el(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=re){let n=ep[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}copyLinearToSRGB(t){return this.r=Gc(t.r),this.g=Gc(t.g),this.b=Gc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=re){return ie.fromWorkingColorSpace(ke.copy(this),t),Math.round(be(ke.r*255,0,255))*65536+Math.round(be(ke.g*255,0,255))*256+Math.round(be(ke.b*255,0,255))}getHexString(t=re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(ke.copy(this),e);let n=ke.r,s=ke.g,r=ke.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=l<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=re){ie.fromWorkingColorSpace(ke.copy(this),t);let e=ke.r,n=ke.g,s=ke.b;return t!==re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(Yo);let n=Or(Li.h,Yo.h,e),s=Or(Li.s,Yo.s,e),r=Or(Li.l,Yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new At;At.NAMES=ep;vg=0,un=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=_n(),this.name="",this.type="Material",this.blending=js,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=_l,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yl&&(n.blendSrc=this.blendSrc),this.blendDst!==_l&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},sn=class extends un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Me=new L,qo=new ft,we=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bl&&(t.usage=this.usage),t}},Ea=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Aa=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Ie=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},bg=0,gn=new zt,nl=new fe,zs=new L,cn=new nn,Pr=new nn,Le=new L,Fe=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=_n(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tp(t)?Aa:Ea)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return nl.lookAt(t),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ie(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(cn.min,Pr.min),cn.expandByPoint(Le),Le.addVectors(cn.max,Pr.max),cn.expandByPoint(Le)):(cn.expandByPoint(Pr.min),cn.expandByPoint(Pr.max))}cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)Le.fromBufferAttribute(a,h),c&&(zs.fromBufferAttribute(t,h),Le.add(zs)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,h=[],l=[];for(let A=0;A<a;A++)h[A]=new L,l[A]=new L;let u=new L,f=new L,d=new L,g=new ft,x=new ft,p=new ft,m=new L,_=new L;function y(A,G,N){u.fromArray(s,A*3),f.fromArray(s,G*3),d.fromArray(s,N*3),g.fromArray(o,A*2),x.fromArray(o,G*2),p.fromArray(o,N*2),f.sub(u),d.sub(u),x.sub(g),p.sub(g);let k=1/(x.x*p.y-p.x*x.y);isFinite(k)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-x.y).multiplyScalar(k),_.copy(d).multiplyScalar(x.x).addScaledVector(f,-p.x).multiplyScalar(k),h[A].add(m),h[G].add(m),h[N].add(m),l[A].add(_),l[G].add(_),l[N].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let A=0,G=M.length;A<G;++A){let N=M[A],k=N.start,C=N.count;for(let I=k,D=k+C;I<D;I+=3)y(n[I+0],n[I+1],n[I+2])}let S=new L,E=new L,b=new L,H=new L;function v(A){b.fromArray(r,A*3),H.copy(b);let G=h[A];S.copy(G),S.sub(b.multiplyScalar(b.dot(G))).normalize(),E.crossVectors(H,G);let k=E.dot(l[A])<0?-1:1;c[A*4]=S.x,c[A*4+1]=S.y,c[A*4+2]=S.z,c[A*4+3]=k}for(let A=0,G=M.length;A<G;++A){let N=M[A],k=N.start,C=N.count;for(let I=k,D=k+C;I<D;I+=3)v(n[I+0]),v(n[I+1]),v(n[I+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,h=new L,l=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,p),a.add(l),c.add(l),h.add(l),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,c){let h=a.array,l=a.itemSize,u=a.normalized,f=new h.constructor(c.length*l),d=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*l;for(let m=0;m<l;m++)f[g++]=h[d++]}return new we(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let l=0,u=h.length;l<u;l++){let f=h[l],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];l.push(d.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(e))}let r=t.morphAttributes;for(let h in r){let l=[],u=r[h];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,l=o.length;h<l;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gf=new zt,is=new hi,$o=new hn,Wf=new L,ks=new L,Hs=new L,Vs=new L,il=new L,Zo=new L,Ko=new ft,jo=new ft,Jo=new ft,Xf=new L,Yf=new L,qf=new L,Qo=new L,ta=new L,Ut=class extends fe{constructor(t=new Fe,e=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Zo.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=a[c],u=r[c];l!==0&&(il.fromBufferAttribute(u,t),o?Zo.addScaledVector(il,l):Zo.addScaledVector(il.sub(e),l))}e.add(Zo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),is.copy(t.ray).recast(t.near),!($o.containsPoint(is.origin)===!1&&(is.intersectSphere($o,Wf)===null||is.origin.distanceToSquared(Wf)>(t.far-t.near)**2))&&(Gf.copy(r).invert(),is.copy(t.ray).applyMatrix4(Gf),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,S=y;M<S;M+=3){let E=a.getX(M),b=a.getX(M+1),H=a.getX(M+2);s=ea(this,m,t,n,h,l,u,E,b,H),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=a.getX(p),y=a.getX(p+1),M=a.getX(p+2);s=ea(this,o,t,n,h,l,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,S=y;M<S;M+=3){let E=M,b=M+1,H=M+2;s=ea(this,m,t,n,h,l,u,E,b,H),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=p,y=p+1,M=p+2;s=ea(this,o,t,n,h,l,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};Ke=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],l=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ie(h,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(u,2));function g(x,p,m,_,y,M,S,E,b,H,v){let A=M/b,G=S/H,N=M/2,k=S/2,C=E/2,I=b+1,D=H+1,W=0,F=0,X=new L;for(let V=0;V<D;V++){let Q=V*G-k;for(let nt=0;nt<I;nt++){let B=nt*A-N;X[x]=B*_,X[p]=Q*y,X[m]=C,h.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[m]=E>0?1:-1,l.push(X.x,X.y,X.z),u.push(nt/b),u.push(1-V/H),W+=1}}for(let V=0;V<H;V++)for(let Q=0;Q<b;Q++){let nt=f+Q+I*V,B=f+Q+I*(V+1),P=f+(Q+1)+I*(V+1),$=f+(Q+1)+I*V;c.push(nt,B,$),c.push(B,P,$),F+=6}a.addGroup(d,F,v),d+=F,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Eg={clone:rr,merge:qe},Ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ag,this.fragmentShader=Tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=Sg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ta=class extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ye=class extends Ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gs=-90,Ws=1,Tl=class extends fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ye(Gs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new ye(Gs,Ws,t,e);r.layers=this.layers,this.add(r);let o=new ye(Gs,Ws,t,e);o.layers=this.layers,this.add(o);let a=new ye(Gs,Ws,t,e);a.layers=this.layers,this.add(a);let c=new ye(Gs,Ws,t,e);c.layers=this.layers,this.add(c);let h=new ye(Gs,Ws,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_a)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,l]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,l),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ra=class extends Oe{constructor(t,e,n,s,r,o,a,c,h,l){t=t!==void 0?t:[],e=e!==void 0?e:tr,super(t,e,n,s,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rl=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Fr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===hs?re:yn),this.texture=new Ra(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:$e}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Di});r.uniforms.tEquirect.value=e;let o=new Ut(s,r),a=e.minFilter;return e.minFilter===Fi&&(e.minFilter=$e),new Tl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},sl=new L,Rg=new L,Cg=new $t,Ze=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=sl.subVectors(n,e).cross(Rg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cg.getNormalMatrix(t),s=this.coplanarPoint(sl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new hn,na=new L,Yr=class{constructor(t=new Ze,e=new Ze,n=new Ze,s=new Ze,r=new Ze,o=new Ze){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],l=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],p=s[11],m=s[12],_=s[13],y=s[14],M=s[15];if(n[0].setComponents(c-r,f-h,p-d,M-m).normalize(),n[1].setComponents(c+r,f+h,p+d,M+m).normalize(),n[2].setComponents(c+o,f+l,p+g,M+_).normalize(),n[3].setComponents(c-o,f-l,p-g,M-_).normalize(),n[4].setComponents(c-a,f-u,p-x,M-y).normalize(),e===ci)n[5].setComponents(c+a,f+u,p+x,M+y).normalize();else if(e===_a)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};fi=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,l=c+1,u=t/a,f=e/c,d=[],g=[],x=[],p=[];for(let m=0;m<l;m++){let _=m*f-o;for(let y=0;y<h;y++){let M=y*u-r;g.push(M,-_,0),x.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let y=_+h*m,M=_+h*(m+1),S=_+1+h*(m+1),E=_+1+h*m;d.push(y,M,E),d.push(M,S,E)}this.setIndex(d),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fg=`#ifdef USE_AOMAP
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
#endif`,Bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zg=`#ifdef USE_BATCHING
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
#endif`,kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Xg=`#ifdef USE_BUMPMAP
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
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,tx=`#define PI 3.141592653589793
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
} // validated`,ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nx=`vec3 transformedNormal = objectNormal;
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
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",cx=`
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
}`,lx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yx=`#ifdef USE_GRADIENTMAP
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
}`,_x=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wx=`uniform bool receiveShadow;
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
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cx=`PhysicalMaterial material;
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
#endif`,Px=`struct PhysicalMaterial {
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
}`,Lx=`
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Fx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hx=`#if defined( USE_POINTS_UV )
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
#endif`,Vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xx=`#ifdef USE_MORPHNORMALS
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
#endif`,Yx=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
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
#endif`,$x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qx=`#ifdef USE_NORMALMAP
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
#endif`,ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ey=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ry=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ly=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,my=`float getShadowMask() {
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
}`,gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xy=`#ifdef USE_SKINNING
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
#endif`,yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_y=`#ifdef USE_SKINNING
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
#endif`,My=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,by=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ly=`uniform sampler2D t2D;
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
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`#include <common>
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
}`,Fy=`#if DEPTH_PACKING == 3200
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
}`,By=`#define DISTANCE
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
}`,zy=`#define DISTANCE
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
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vy=`uniform float scale;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Wy=`#include <common>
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
}`,Xy=`uniform vec3 diffuse;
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
}`,Yy=`#define LAMBERT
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
}`,qy=`#define LAMBERT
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
}`,$y=`#define MATCAP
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
}`,Zy=`#define MATCAP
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
}`,Ky=`#define NORMAL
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
}`,jy=`#define NORMAL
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
}`,Jy=`#define PHONG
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
}`,Qy=`#define PHONG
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
}`,t_=`#define STANDARD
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
}`,e_=`#define STANDARD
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
}`,n_=`#define TOON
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
}`,i_=`#define TOON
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
}`,s_=`uniform float size;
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
}`,r_=`uniform vec3 diffuse;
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
}`,o_=`#include <common>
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
}`,a_=`uniform vec3 color;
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
}`,c_=`uniform float rotation;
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
}`,l_=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Lg,alphahash_pars_fragment:Ig,alphamap_fragment:Ug,alphamap_pars_fragment:Dg,alphatest_fragment:Ng,alphatest_pars_fragment:Og,aomap_fragment:Fg,aomap_pars_fragment:Bg,batching_pars_vertex:zg,batching_vertex:kg,begin_vertex:Hg,beginnormal_vertex:Vg,bsdfs:Gg,iridescence_fragment:Wg,bumpmap_pars_fragment:Xg,clipping_planes_fragment:Yg,clipping_planes_pars_fragment:qg,clipping_planes_pars_vertex:$g,clipping_planes_vertex:Zg,color_fragment:Kg,color_pars_fragment:jg,color_pars_vertex:Jg,color_vertex:Qg,common:tx,cube_uv_reflection_fragment:ex,defaultnormal_vertex:nx,displacementmap_pars_vertex:ix,displacementmap_vertex:sx,emissivemap_fragment:rx,emissivemap_pars_fragment:ox,colorspace_fragment:ax,colorspace_pars_fragment:cx,envmap_fragment:lx,envmap_common_pars_fragment:hx,envmap_pars_fragment:ux,envmap_pars_vertex:fx,envmap_physical_pars_fragment:Sx,envmap_vertex:dx,fog_vertex:px,fog_pars_vertex:mx,fog_fragment:gx,fog_pars_fragment:xx,gradientmap_pars_fragment:yx,lightmap_fragment:_x,lightmap_pars_fragment:Mx,lights_lambert_fragment:vx,lights_lambert_pars_fragment:bx,lights_pars_begin:wx,lights_toon_fragment:Ex,lights_toon_pars_fragment:Ax,lights_phong_fragment:Tx,lights_phong_pars_fragment:Rx,lights_physical_fragment:Cx,lights_physical_pars_fragment:Px,lights_fragment_begin:Lx,lights_fragment_maps:Ix,lights_fragment_end:Ux,logdepthbuf_fragment:Dx,logdepthbuf_pars_fragment:Nx,logdepthbuf_pars_vertex:Ox,logdepthbuf_vertex:Fx,map_fragment:Bx,map_pars_fragment:zx,map_particle_fragment:kx,map_particle_pars_fragment:Hx,metalnessmap_fragment:Vx,metalnessmap_pars_fragment:Gx,morphcolor_vertex:Wx,morphnormal_vertex:Xx,morphtarget_pars_vertex:Yx,morphtarget_vertex:qx,normal_fragment_begin:$x,normal_fragment_maps:Zx,normal_pars_fragment:Kx,normal_pars_vertex:jx,normal_vertex:Jx,normalmap_pars_fragment:Qx,clearcoat_normal_fragment_begin:ty,clearcoat_normal_fragment_maps:ey,clearcoat_pars_fragment:ny,iridescence_pars_fragment:iy,opaque_fragment:sy,packing:ry,premultiplied_alpha_fragment:oy,project_vertex:ay,dithering_fragment:cy,dithering_pars_fragment:ly,roughnessmap_fragment:hy,roughnessmap_pars_fragment:uy,shadowmap_pars_fragment:fy,shadowmap_pars_vertex:dy,shadowmap_vertex:py,shadowmask_pars_fragment:my,skinbase_vertex:gy,skinning_pars_vertex:xy,skinning_vertex:yy,skinnormal_vertex:_y,specularmap_fragment:My,specularmap_pars_fragment:vy,tonemapping_fragment:by,tonemapping_pars_fragment:wy,transmission_fragment:Sy,transmission_pars_fragment:Ey,uv_pars_fragment:Ay,uv_pars_vertex:Ty,uv_vertex:Ry,worldpos_vertex:Cy,background_vert:Py,background_frag:Ly,backgroundCube_vert:Iy,backgroundCube_frag:Uy,cube_vert:Dy,cube_frag:Ny,depth_vert:Oy,depth_frag:Fy,distanceRGBA_vert:By,distanceRGBA_frag:zy,equirect_vert:ky,equirect_frag:Hy,linedashed_vert:Vy,linedashed_frag:Gy,meshbasic_vert:Wy,meshbasic_frag:Xy,meshlambert_vert:Yy,meshlambert_frag:qy,meshmatcap_vert:$y,meshmatcap_frag:Zy,meshnormal_vert:Ky,meshnormal_frag:jy,meshphong_vert:Jy,meshphong_frag:Qy,meshphysical_vert:t_,meshphysical_frag:e_,meshtoon_vert:n_,meshtoon_frag:i_,points_vert:s_,points_frag:r_,shadow_vert:o_,shadow_frag:a_,sprite_vert:c_,sprite_frag:l_},gt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Fn={basic:{uniforms:qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new At(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:qe([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:qe([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new At(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:qe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:qe([gt.points,gt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:qe([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:qe([gt.common,gt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:qe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:qe([gt.sprite,gt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:qe([gt.common,gt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:qe([gt.lights,gt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Fn.physical={uniforms:qe([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};ia={r:0,b:0,g:0};or=class extends Ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$s=4,$f=[.125,.215,.35,.446,.526,.582],as=20,rl=new or,Zf=new At,ol=null,al=0,cl=0,rs=(1+Math.sqrt(5))/2,Xs=1/rs,Kf=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,rs,Xs),new L(0,rs,-Xs),new L(Xs,0,rs),new L(-Xs,0,rs),new L(rs,Xs,0),new L(-rs,Xs,0)],Bi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ol,al,cl),t.scissorTest=!1,sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===tr||t.mapping===er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:Gr,format:xn,colorSpace:Se,depthBuffer:!1},s=jf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g_(r)),this._blurMaterial=x_(r,t,e)}return s}_compileMaterial(t){let e=new Ut(this._lodPlanes[0],t);this._renderer.compile(e,rl)}_sceneToCubeUV(t,e,n,s){let a=new ye(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,f=l.toneMapping;l.getClearColor(Zf),l.toneMapping=Ni,l.autoClear=!1;let d=new sn({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new Ut(new Ke,d),x=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,x=!0):(d.color.copy(Zf),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,c[m],0),a.lookAt(h[m],0,0)):_===1?(a.up.set(0,0,c[m]),a.lookAt(0,h[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,h[m]));let y=this._cubeSize;sa(s,_*y,m>2?y:0,y,y),l.setRenderTarget(s),x&&l.render(g,a),l.render(t,a)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=f,l.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===tr||t.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;sa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,rl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Kf[(s-1)%Kf.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new Ut(this._lodPlanes[s],h),f=h.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*as-1),x=r/g,p=isFinite(r)?1+Math.floor(l*x):as;p>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${as}`);let m=[],_=0;for(let b=0;b<as;++b){let H=b/x,v=Math.exp(-H*H/2);m.push(v),b===0?_+=v:b<p&&(_+=2*v)}for(let b=0;b<m.length;b++)m[b]=m[b]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let M=this._sizeLods[s],S=3*M*(s>y-$s?s-y+$s:0),E=4*(this._cubeSize-M);sa(e,S,E,3*M,2*M),c.setRenderTarget(e),c.render(u,rl)}};Ca=class extends Oe{constructor(t,e,n,s,r,o,a,c,h,l){if(l=l!==void 0?l:ls,l!==ls&&l!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===ls&&(n=Ii),n===void 0&&l===nr&&(n=cs),super(null,s,r,o,a,c,l,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ve,this.minFilter=c!==void 0?c:ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sp=new Oe,rp=new Ca(1,1);rp.compareFunction=Qd;op=new wa,ap=new Al,cp=new Ra,td=[],ed=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);Cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y_(e.type)}},Pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fM(e.type)}},Ll=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ll=/(\w+)(\])?(\[|\.)?/g;Qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);dM(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};pM=37297,mM=0;SM=/^[ \t]*#include +<([\w\d./]+)>/gm;EM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);TM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;NM=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dl(t),e.set(t,n)),n}},Dl=class{constructor(t){this.id=NM++,this.code=t,this.usedTimes=0}};VM=0;Nl=class extends un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ol=class extends un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},YM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qM=`uniform sampler2D shadow_pass;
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
}`;Fl=class extends ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},se=class extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},JM={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(h,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,g=.005;h.inputState.pinching&&f>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(JM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bl=class extends kn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,u=null,f=null,d=null,g=null,x=e.getContextAttributes(),p=null,m=null,_=[],y=[],M=new ft,S=null,E=new ye;E.layers.enable(1),E.viewport=new ae;let b=new ye;b.layers.enable(2),b.viewport=new ae;let H=[E,b],v=new Fl;v.layers.enable(1),v.layers.enable(2);let A=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let P=_[B];return P===void 0&&(P=new Br,_[B]=P),P.getTargetRaySpace()},this.getControllerGrip=function(B){let P=_[B];return P===void 0&&(P=new Br,_[B]=P),P.getGripSpace()},this.getHand=function(B){let P=_[B];return P===void 0&&(P=new Br,_[B]=P),P.getHandSpace()};function N(B){let P=y.indexOf(B.inputSource);if(P===-1)return;let $=_[P];$!==void 0&&($.update(B.inputSource,B.frame,h||o),$.dispatchEvent({type:B.type,data:B.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",C);for(let B=0;B<_.length;B++){let P=y[B];P!==null&&(y[B]=null,_[B].disconnect(P))}A=null,G=null,t.setRenderTarget(p),d=null,f=null,u=null,s=null,m=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(B){h=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",C),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let P={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,P),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new li(d.framebufferWidth,d.framebufferHeight,{format:xn,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let P=null,$=null,et=null;x.depth&&(et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,P=x.stencil?nr:ls,$=x.stencil?cs:Ii);let it={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(it),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),m=new li(f.textureWidth,f.textureHeight,{format:xn,type:Oi,depthTexture:new Ca(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,P),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let dt=t.properties.get(m);dt.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function C(B){for(let P=0;P<B.removed.length;P++){let $=B.removed[P],et=y.indexOf($);et>=0&&(y[et]=null,_[et].disconnect($))}for(let P=0;P<B.added.length;P++){let $=B.added[P],et=y.indexOf($);if(et===-1){for(let dt=0;dt<_.length;dt++)if(dt>=y.length){y.push($),et=dt;break}else if(y[dt]===null){y[dt]=$,et=dt;break}if(et===-1)break}let it=_[et];it&&it.connect($)}}let I=new L,D=new L;function W(B,P,$){I.setFromMatrixPosition(P.matrixWorld),D.setFromMatrixPosition($.matrixWorld);let et=I.distanceTo(D),it=P.projectionMatrix.elements,dt=$.projectionMatrix.elements,yt=it[14]/(it[10]-1),_t=it[14]/(it[10]+1),Mt=(it[9]+1)/it[5],z=(it[9]-1)/it[5],Ot=(it[8]-1)/it[0],St=(dt[8]+1)/dt[0],Pt=yt*Ot,wt=yt*St,he=et/(-Ot+St),Ft=he*-Ot;P.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ft),B.translateZ(he),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();let R=yt+he,w=_t+he,Z=Pt-Ft,ct=wt+(et-Ft),ot=Mt*_t/w*R,at=z*_t/w*R;B.projectionMatrix.makePerspective(Z,ct,ot,at,R,w),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}function F(B,P){P===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(P.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;v.near=b.near=E.near=B.near,v.far=b.far=E.far=B.far,(A!==v.near||G!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),A=v.near,G=v.far);let P=B.parent,$=v.cameras;F(v,P);for(let et=0;et<$.length;et++)F($[et],P);$.length===2?W(v,E,b):v.projectionMatrix.copy(E.projectionMatrix),X(B,v,P)};function X(B,P,$){$===null?B.matrix.copy(P.matrixWorld):(B.matrix.copy($.matrixWorld),B.matrix.invert(),B.matrix.multiply(P.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=sr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)};let V=null;function Q(B,P){if(l=P.getViewerPose(h||o),g=P,l!==null){let $=l.views;d!==null&&(t.setRenderTargetFramebuffer(m,d.framebuffer),t.setRenderTarget(m));let et=!1;$.length!==v.cameras.length&&(v.cameras.length=0,et=!0);for(let it=0;it<$.length;it++){let dt=$[it],yt=null;if(d!==null)yt=d.getViewport(dt);else{let Mt=u.getViewSubImage(f,dt);yt=Mt.viewport,it===0&&(t.setRenderTargetTextures(m,Mt.colorTexture,f.ignoreDepthValues?void 0:Mt.depthStencilTexture),t.setRenderTarget(m))}let _t=H[it];_t===void 0&&(_t=new ye,_t.layers.enable(it),_t.viewport=new ae,H[it]=_t),_t.matrix.fromArray(dt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(dt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(yt.x,yt.y,yt.width,yt.height),it===0&&(v.matrix.copy(_t.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),et===!0&&v.cameras.push(_t)}}for(let $=0;$<_.length;$++){let et=y[$],it=_[$];et!==null&&it!==void 0&&it.update(et,P,h||o)}V&&V(B,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),g=null}let nt=new ip;nt.setAnimationLoop(Q),this.setAnimationLoop=function(B){V=B},this.dispose=function(){}}};fs=class{constructor(t={}){let{canvas:e=lg(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=re,this._useLegacyLights=!1,this.toneMapping=Ni,this.toneMappingExposure=1;let y=this,M=!1,S=0,E=0,b=null,H=-1,v=null,A=new ae,G=new ae,N=null,k=new At(0),C=0,I=e.width,D=e.height,W=1,F=null,X=null,V=new ae(0,0,I,D),Q=new ae(0,0,I,D),nt=!1,B=new Yr,P=!1,$=!1,et=null,it=new zt,dt=new ft,yt=new L,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Mt(){return b===null?W:1}let z=n;function Ot(T,Y){for(let j=0;j<T.length;j++){let J=T[j],K=e.getContext(J,Y);if(K!==null)return K}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ch}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",ht,!1),z===null){let Y=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&Y.shift(),z=Ot(Y,T),z===null)throw Ot(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let St,Pt,wt,he,Ft,R,w,Z,ct,ot,at,Et,xt,bt,It,kt,rt,Kt,U,st,mt,lt,Tt,Yt;function jt(){St=new __(z),Pt=new d_(z,St,t),St.init(Pt),lt=new jM(z,St,Pt),wt=new ZM(z,St,Pt),he=new b_(z),Ft=new FM,R=new KM(z,St,wt,Ft,Pt,lt,he),w=new m_(y),Z=new y_(y),ct=new Pg(z,Pt),Tt=new u_(z,St,ct,Pt),ot=new M_(z,ct,he,Tt),at=new A_(z,ot,ct,he),U=new E_(z,Pt,R),kt=new p_(Ft),Et=new OM(y,w,Z,St,Pt,Tt,kt),xt=new QM(y,Ft),bt=new zM,It=new XM(St,Pt),Kt=new h_(y,w,Z,wt,at,f,c),rt=new $M(y,at,Pt),Yt=new tv(z,he,Pt,wt),st=new f_(z,St,he,Pt),mt=new v_(z,St,he,Pt),he.programs=Et.programs,y.capabilities=Pt,y.extensions=St,y.properties=Ft,y.renderLists=bt,y.shadowMap=rt,y.state=wt,y.info=he}jt();let Gt=new Bl(y,z);this.xr=Gt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=St.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=St.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(I,D,!1))},this.getSize=function(T){return T.set(I,D)},this.setSize=function(T,Y,j=!0){if(Gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=T,D=Y,e.width=Math.floor(T*W),e.height=Math.floor(Y*W),j===!0&&(e.style.width=T+"px",e.style.height=Y+"px"),this.setViewport(0,0,T,Y)},this.getDrawingBufferSize=function(T){return T.set(I*W,D*W).floor()},this.setDrawingBufferSize=function(T,Y,j){I=T,D=Y,W=j,e.width=Math.floor(T*j),e.height=Math.floor(Y*j),this.setViewport(0,0,T,Y)},this.getCurrentViewport=function(T){return T.copy(A)},this.getViewport=function(T){return T.copy(V)},this.setViewport=function(T,Y,j,J){T.isVector4?V.set(T.x,T.y,T.z,T.w):V.set(T,Y,j,J),wt.viewport(A.copy(V).multiplyScalar(W).floor())},this.getScissor=function(T){return T.copy(Q)},this.setScissor=function(T,Y,j,J){T.isVector4?Q.set(T.x,T.y,T.z,T.w):Q.set(T,Y,j,J),wt.scissor(G.copy(Q).multiplyScalar(W).floor())},this.getScissorTest=function(){return nt},this.setScissorTest=function(T){wt.setScissorTest(nt=T)},this.setOpaqueSort=function(T){F=T},this.setTransparentSort=function(T){X=T},this.getClearColor=function(T){return T.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor.apply(Kt,arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha.apply(Kt,arguments)},this.clear=function(T=!0,Y=!0,j=!0){let J=0;if(T){let K=!1;if(b!==null){let vt=b.texture.format;K=vt===$d||vt===qd||vt===Yd}if(K){let vt=b.texture.type,Ct=vt===Oi||vt===Ii||vt===hh||vt===cs||vt===Wd||vt===Xd,Dt=Kt.getClearColor(),Nt=Kt.getClearAlpha(),Wt=Dt.r,Bt=Dt.g,Ht=Dt.b;Ct?(d[0]=Wt,d[1]=Bt,d[2]=Ht,d[3]=Nt,z.clearBufferuiv(z.COLOR,0,d)):(g[0]=Wt,g[1]=Bt,g[2]=Ht,g[3]=Nt,z.clearBufferiv(z.COLOR,0,g))}else J|=z.COLOR_BUFFER_BIT}Y&&(J|=z.DEPTH_BUFFER_BIT),j&&(J|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),bt.dispose(),It.dispose(),Ft.dispose(),w.dispose(),Z.dispose(),at.dispose(),Tt.dispose(),Yt.dispose(),Et.dispose(),Gt.dispose(),Gt.removeEventListener("sessionstart",We),Gt.removeEventListener("sessionend",ce),et&&(et.dispose(),et=null),Xe.stop()};function pt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let T=he.autoReset,Y=rt.enabled,j=rt.autoUpdate,J=rt.needsUpdate,K=rt.type;jt(),he.autoReset=T,rt.enabled=Y,rt.autoUpdate=j,rt.needsUpdate=J,rt.type=K}function ht(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ut(T){let Y=T.target;Y.removeEventListener("dispose",ut),Lt(Y)}function Lt(T){Rt(T),Ft.remove(T)}function Rt(T){let Y=Ft.get(T).programs;Y!==void 0&&(Y.forEach(function(j){Et.releaseProgram(j)}),T.isShaderMaterial&&Et.releaseShaderCache(T))}this.renderBufferDirect=function(T,Y,j,J,K,vt){Y===null&&(Y=_t);let Ct=K.isMesh&&K.matrixWorld.determinant()<0,Dt=Ym(T,Y,j,J,K);wt.setMaterial(J,Ct);let Nt=j.index,Wt=1;if(J.wireframe===!0){if(Nt=ot.getWireframeAttribute(j),Nt===void 0)return;Wt=2}let Bt=j.drawRange,Ht=j.attributes.position,xe=Bt.start*Wt,on=(Bt.start+Bt.count)*Wt;vt!==null&&(xe=Math.max(xe,vt.start*Wt),on=Math.min(on,(vt.start+vt.count)*Wt)),Nt!==null?(xe=Math.max(xe,0),on=Math.min(on,Nt.count)):Ht!=null&&(xe=Math.max(xe,0),on=Math.min(on,Ht.count));let Pe=on-xe;if(Pe<0||Pe===1/0)return;Tt.setup(K,J,Dt,j,Nt);let Qn,de=st;if(Nt!==null&&(Qn=ct.get(Nt),de=mt,de.setIndex(Qn)),K.isMesh)J.wireframe===!0?(wt.setLineWidth(J.wireframeLinewidth*Mt()),de.setMode(z.LINES)):de.setMode(z.TRIANGLES);else if(K.isLine){let qt=J.linewidth;qt===void 0&&(qt=1),wt.setLineWidth(qt*Mt()),K.isLineSegments?de.setMode(z.LINES):K.isLineLoop?de.setMode(z.LINE_LOOP):de.setMode(z.LINE_STRIP)}else K.isPoints?de.setMode(z.POINTS):K.isSprite&&de.setMode(z.TRIANGLES);if(K.isBatchedMesh)de.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else if(K.isInstancedMesh)de.renderInstances(xe,Pe,K.count);else if(j.isInstancedBufferGeometry){let qt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Lc=Math.min(j.instanceCount,qt);de.renderInstances(xe,Pe,Lc)}else de.render(xe,Pe)};function ee(T,Y,j){T.transparent===!0&&T.side===In&&T.forceSinglePass===!1?(T.side=He,T.needsUpdate=!0,No(T,Y,j),T.side=zn,T.needsUpdate=!0,No(T,Y,j),T.side=In):No(T,Y,j)}this.compile=function(T,Y,j=null){j===null&&(j=T),p=It.get(j),p.init(),_.push(p),j.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),T!==j&&T.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights(y._useLegacyLights);let J=new Set;return T.traverse(function(K){let vt=K.material;if(vt)if(Array.isArray(vt))for(let Ct=0;Ct<vt.length;Ct++){let Dt=vt[Ct];ee(Dt,j,K),J.add(Dt)}else ee(vt,j,K),J.add(vt)}),_.pop(),p=null,J},this.compileAsync=function(T,Y,j=null){let J=this.compile(T,Y,j);return new Promise(K=>{function vt(){if(J.forEach(function(Ct){Ft.get(Ct).currentProgram.isReady()&&J.delete(Ct)}),J.size===0){K(T);return}setTimeout(vt,10)}St.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ne=null;function Ce(T){ne&&ne(T)}function We(){Xe.stop()}function ce(){Xe.start()}let Xe=new ip;Xe.setAnimationLoop(Ce),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(T){ne=T,Gt.setAnimationLoop(T),T===null?Xe.stop():Xe.start()},Gt.addEventListener("sessionstart",We),Gt.addEventListener("sessionend",ce),this.render=function(T,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Gt.enabled===!0&&Gt.isPresenting===!0&&(Gt.cameraAutoUpdate===!0&&Gt.updateCamera(Y),Y=Gt.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,Y,b),p=It.get(T,_.length),p.init(),_.push(p),it.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B.setFromProjectionMatrix(it),$=this.localClippingEnabled,P=kt.init(this.clippingPlanes,$),x=bt.get(T,m.length),x.init(),m.push(x),On(T,Y,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(F,X),this.info.render.frame++,P===!0&&kt.beginShadows();let j=p.state.shadowsArray;if(rt.render(j,T,Y),P===!0&&kt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Kt.render(x,T),p.setupLights(y._useLegacyLights),Y.isArrayCamera){let J=Y.cameras;for(let K=0,vt=J.length;K<vt;K++){let Ct=J[K];Bu(x,T,Ct,Ct.viewport)}}else Bu(x,T,Y);b!==null&&(R.updateMultisampleRenderTarget(b),R.updateRenderTargetMipmap(b)),T.isScene===!0&&T.onAfterRender(y,T,Y),Tt.resetDefaultState(),H=-1,v=null,_.pop(),_.length>0?p=_[_.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function On(T,Y,j,J){if(T.visible===!1)return;if(T.layers.test(Y.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Y);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||B.intersectsSprite(T)){J&&yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(it);let Ct=at.update(T),Dt=T.material;Dt.visible&&x.push(T,Ct,Dt,j,yt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||B.intersectsObject(T))){let Ct=at.update(T),Dt=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),yt.copy(T.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),yt.copy(Ct.boundingSphere.center)),yt.applyMatrix4(T.matrixWorld).applyMatrix4(it)),Array.isArray(Dt)){let Nt=Ct.groups;for(let Wt=0,Bt=Nt.length;Wt<Bt;Wt++){let Ht=Nt[Wt],xe=Dt[Ht.materialIndex];xe&&xe.visible&&x.push(T,Ct,xe,j,yt.z,Ht)}}else Dt.visible&&x.push(T,Ct,Dt,j,yt.z,null)}}let vt=T.children;for(let Ct=0,Dt=vt.length;Ct<Dt;Ct++)On(vt[Ct],Y,j,J)}function Bu(T,Y,j,J){let K=T.opaque,vt=T.transmissive,Ct=T.transparent;p.setupLightsView(j),P===!0&&kt.setGlobalState(y.clippingPlanes,j),vt.length>0&&Xm(K,vt,Y,j),J&&wt.viewport(A.copy(J)),K.length>0&&Do(K,Y,j),vt.length>0&&Do(vt,Y,j),Ct.length>0&&Do(Ct,Y,j),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Xm(T,Y,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;let vt=Pt.isWebGL2;et===null&&(et=new li(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")?Gr:Oi,minFilter:Fi,samples:vt?4:0})),y.getDrawingBufferSize(dt),vt?et.setSize(dt.x,dt.y):et.setSize(Ma(dt.x),Ma(dt.y));let Ct=y.getRenderTarget();y.setRenderTarget(et),y.getClearColor(k),C=y.getClearAlpha(),C<1&&y.setClearColor(16777215,.5),y.clear();let Dt=y.toneMapping;y.toneMapping=Ni,Do(T,j,J),R.updateMultisampleRenderTarget(et),R.updateRenderTargetMipmap(et);let Nt=!1;for(let Wt=0,Bt=Y.length;Wt<Bt;Wt++){let Ht=Y[Wt],xe=Ht.object,on=Ht.geometry,Pe=Ht.material,Qn=Ht.group;if(Pe.side===In&&xe.layers.test(J.layers)){let de=Pe.side;Pe.side=He,Pe.needsUpdate=!0,zu(xe,j,J,on,Pe,Qn),Pe.side=de,Pe.needsUpdate=!0,Nt=!0}}Nt===!0&&(R.updateMultisampleRenderTarget(et),R.updateRenderTargetMipmap(et)),y.setRenderTarget(Ct),y.setClearColor(k,C),y.toneMapping=Dt}function Do(T,Y,j){let J=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,vt=T.length;K<vt;K++){let Ct=T[K],Dt=Ct.object,Nt=Ct.geometry,Wt=J===null?Ct.material:J,Bt=Ct.group;Dt.layers.test(j.layers)&&zu(Dt,Y,j,Nt,Wt,Bt)}}function zu(T,Y,j,J,K,vt){T.onBeforeRender(y,Y,j,J,K,vt),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(y,Y,j,J,T,vt),K.transparent===!0&&K.side===In&&K.forceSinglePass===!1?(K.side=He,K.needsUpdate=!0,y.renderBufferDirect(j,Y,J,K,T,vt),K.side=zn,K.needsUpdate=!0,y.renderBufferDirect(j,Y,J,K,T,vt),K.side=In):y.renderBufferDirect(j,Y,J,K,T,vt),T.onAfterRender(y,Y,j,J,K,vt)}function No(T,Y,j){Y.isScene!==!0&&(Y=_t);let J=Ft.get(T),K=p.state.lights,vt=p.state.shadowsArray,Ct=K.state.version,Dt=Et.getParameters(T,K.state,vt,Y,j),Nt=Et.getProgramCacheKey(Dt),Wt=J.programs;J.environment=T.isMeshStandardMaterial?Y.environment:null,J.fog=Y.fog,J.envMap=(T.isMeshStandardMaterial?Z:w).get(T.envMap||J.environment),Wt===void 0&&(T.addEventListener("dispose",ut),Wt=new Map,J.programs=Wt);let Bt=Wt.get(Nt);if(Bt!==void 0){if(J.currentProgram===Bt&&J.lightsStateVersion===Ct)return Hu(T,Dt),Bt}else Dt.uniforms=Et.getUniforms(T),T.onBuild(j,Dt,y),T.onBeforeCompile(Dt,y),Bt=Et.acquireProgram(Dt,Nt),Wt.set(Nt,Bt),J.uniforms=Dt.uniforms;let Ht=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ht.clippingPlanes=kt.uniform),Hu(T,Dt),J.needsLights=$m(T),J.lightsStateVersion=Ct,J.needsLights&&(Ht.ambientLightColor.value=K.state.ambient,Ht.lightProbe.value=K.state.probe,Ht.directionalLights.value=K.state.directional,Ht.directionalLightShadows.value=K.state.directionalShadow,Ht.spotLights.value=K.state.spot,Ht.spotLightShadows.value=K.state.spotShadow,Ht.rectAreaLights.value=K.state.rectArea,Ht.ltc_1.value=K.state.rectAreaLTC1,Ht.ltc_2.value=K.state.rectAreaLTC2,Ht.pointLights.value=K.state.point,Ht.pointLightShadows.value=K.state.pointShadow,Ht.hemisphereLights.value=K.state.hemi,Ht.directionalShadowMap.value=K.state.directionalShadowMap,Ht.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ht.spotShadowMap.value=K.state.spotShadowMap,Ht.spotLightMatrix.value=K.state.spotLightMatrix,Ht.spotLightMap.value=K.state.spotLightMap,Ht.pointShadowMap.value=K.state.pointShadowMap,Ht.pointShadowMatrix.value=K.state.pointShadowMatrix),J.currentProgram=Bt,J.uniformsList=null,Bt}function ku(T){if(T.uniformsList===null){let Y=T.currentProgram.getUniforms();T.uniformsList=Qs.seqWithValue(Y.seq,T.uniforms)}return T.uniformsList}function Hu(T,Y){let j=Ft.get(T);j.outputColorSpace=Y.outputColorSpace,j.batching=Y.batching,j.instancing=Y.instancing,j.instancingColor=Y.instancingColor,j.skinning=Y.skinning,j.morphTargets=Y.morphTargets,j.morphNormals=Y.morphNormals,j.morphColors=Y.morphColors,j.morphTargetsCount=Y.morphTargetsCount,j.numClippingPlanes=Y.numClippingPlanes,j.numIntersection=Y.numClipIntersection,j.vertexAlphas=Y.vertexAlphas,j.vertexTangents=Y.vertexTangents,j.toneMapping=Y.toneMapping}function Ym(T,Y,j,J,K){Y.isScene!==!0&&(Y=_t),R.resetTextureUnits();let vt=Y.fog,Ct=J.isMeshStandardMaterial?Y.environment:null,Dt=b===null?y.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Se,Nt=(J.isMeshStandardMaterial?Z:w).get(J.envMap||Ct),Wt=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Bt=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ht=!!j.morphAttributes.position,xe=!!j.morphAttributes.normal,on=!!j.morphAttributes.color,Pe=Ni;J.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Pe=y.toneMapping);let Qn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,de=Qn!==void 0?Qn.length:0,qt=Ft.get(J),Lc=p.state.lights;if(P===!0&&($===!0||T!==v)){let mn=T===v&&J.id===H;kt.setState(J,T,mn)}let ge=!1;J.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Lc.state.version||qt.outputColorSpace!==Dt||K.isBatchedMesh&&qt.batching===!1||!K.isBatchedMesh&&qt.batching===!0||K.isInstancedMesh&&qt.instancing===!1||!K.isInstancedMesh&&qt.instancing===!0||K.isSkinnedMesh&&qt.skinning===!1||!K.isSkinnedMesh&&qt.skinning===!0||K.isInstancedMesh&&qt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&qt.instancingColor===!1&&K.instanceColor!==null||qt.envMap!==Nt||J.fog===!0&&qt.fog!==vt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==kt.numPlanes||qt.numIntersection!==kt.numIntersection)||qt.vertexAlphas!==Wt||qt.vertexTangents!==Bt||qt.morphTargets!==Ht||qt.morphNormals!==xe||qt.morphColors!==on||qt.toneMapping!==Pe||Pt.isWebGL2===!0&&qt.morphTargetsCount!==de)&&(ge=!0):(ge=!0,qt.__version=J.version);let Qi=qt.currentProgram;ge===!0&&(Qi=No(J,Y,K));let Vu=!1,Ar=!1,Ic=!1,Be=Qi.getUniforms(),ts=qt.uniforms;if(wt.useProgram(Qi.program)&&(Vu=!0,Ar=!0,Ic=!0),J.id!==H&&(H=J.id,Ar=!0),Vu||v!==T){Be.setValue(z,"projectionMatrix",T.projectionMatrix),Be.setValue(z,"viewMatrix",T.matrixWorldInverse);let mn=Be.map.cameraPosition;mn!==void 0&&mn.setValue(z,yt.setFromMatrixPosition(T.matrixWorld)),Pt.logarithmicDepthBuffer&&Be.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Be.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,Ar=!0,Ic=!0)}if(K.isSkinnedMesh){Be.setOptional(z,K,"bindMatrix"),Be.setOptional(z,K,"bindMatrixInverse");let mn=K.skeleton;mn&&(Pt.floatVertexTextures?(mn.boneTexture===null&&mn.computeBoneTexture(),Be.setValue(z,"boneTexture",mn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}K.isBatchedMesh&&(Be.setOptional(z,K,"batchingTexture"),Be.setValue(z,"batchingTexture",K._matricesTexture,R));let Uc=j.morphAttributes;if((Uc.position!==void 0||Uc.normal!==void 0||Uc.color!==void 0&&Pt.isWebGL2===!0)&&U.update(K,j,Qi),(Ar||qt.receiveShadow!==K.receiveShadow)&&(qt.receiveShadow=K.receiveShadow,Be.setValue(z,"receiveShadow",K.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ts.envMap.value=Nt,ts.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),Ar&&(Be.setValue(z,"toneMappingExposure",y.toneMappingExposure),qt.needsLights&&qm(ts,Ic),vt&&J.fog===!0&&xt.refreshFogUniforms(ts,vt),xt.refreshMaterialUniforms(ts,J,W,D,et),Qs.upload(z,ku(qt),ts,R)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Qs.upload(z,ku(qt),ts,R),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Be.setValue(z,"center",K.center),Be.setValue(z,"modelViewMatrix",K.modelViewMatrix),Be.setValue(z,"normalMatrix",K.normalMatrix),Be.setValue(z,"modelMatrix",K.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let mn=J.uniformsGroups;for(let Dc=0,Zm=mn.length;Dc<Zm;Dc++)if(Pt.isWebGL2){let Gu=mn[Dc];Yt.update(Gu,Qi),Yt.bind(Gu,Qi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Qi}function qm(T,Y){T.ambientLightColor.needsUpdate=Y,T.lightProbe.needsUpdate=Y,T.directionalLights.needsUpdate=Y,T.directionalLightShadows.needsUpdate=Y,T.pointLights.needsUpdate=Y,T.pointLightShadows.needsUpdate=Y,T.spotLights.needsUpdate=Y,T.spotLightShadows.needsUpdate=Y,T.rectAreaLights.needsUpdate=Y,T.hemisphereLights.needsUpdate=Y}function $m(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(T,Y,j){Ft.get(T.texture).__webglTexture=Y,Ft.get(T.depthTexture).__webglTexture=j;let J=Ft.get(T);J.__hasExternalTextures=!0,J.__hasExternalTextures&&(J.__autoAllocateDepthBuffer=j===void 0,J.__autoAllocateDepthBuffer||St.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,Y){let j=Ft.get(T);j.__webglFramebuffer=Y,j.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(T,Y=0,j=0){b=T,S=Y,E=j;let J=!0,K=null,vt=!1,Ct=!1;if(T){let Nt=Ft.get(T);Nt.__useDefaultFramebuffer!==void 0?(wt.bindFramebuffer(z.FRAMEBUFFER,null),J=!1):Nt.__webglFramebuffer===void 0?R.setupRenderTarget(T):Nt.__hasExternalTextures&&R.rebindTextures(T,Ft.get(T.texture).__webglTexture,Ft.get(T.depthTexture).__webglTexture);let Wt=T.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ct=!0);let Bt=Ft.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[Y])?K=Bt[Y][j]:K=Bt[Y],vt=!0):Pt.isWebGL2&&T.samples>0&&R.useMultisampledRTT(T)===!1?K=Ft.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?K=Bt[j]:K=Bt,A.copy(T.viewport),G.copy(T.scissor),N=T.scissorTest}else A.copy(V).multiplyScalar(W).floor(),G.copy(Q).multiplyScalar(W).floor(),N=nt;if(wt.bindFramebuffer(z.FRAMEBUFFER,K)&&Pt.drawBuffers&&J&&wt.drawBuffers(T,K),wt.viewport(A),wt.scissor(G),wt.setScissorTest(N),vt){let Nt=Ft.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Nt.__webglTexture,j)}else if(Ct){let Nt=Ft.get(T.texture),Wt=Y||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.__webglTexture,j||0,Wt)}H=-1},this.readRenderTargetPixels=function(T,Y,j,J,K,vt,Ct){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Dt=Dt[Ct]),Dt){wt.bindFramebuffer(z.FRAMEBUFFER,Dt);try{let Nt=T.texture,Wt=Nt.format,Bt=Nt.type;if(Wt!==xn&&lt.convert(Wt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ht=Bt===Gr&&(St.has("EXT_color_buffer_half_float")||Pt.isWebGL2&&St.has("EXT_color_buffer_float"));if(Bt!==Oi&&lt.convert(Bt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Bt===ai&&(Pt.isWebGL2||St.has("OES_texture_float")||St.has("WEBGL_color_buffer_float")))&&!Ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=T.width-J&&j>=0&&j<=T.height-K&&z.readPixels(Y,j,J,K,lt.convert(Wt),lt.convert(Bt),vt)}finally{let Nt=b!==null?Ft.get(b).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,Nt)}}},this.copyFramebufferToTexture=function(T,Y,j=0){let J=Math.pow(2,-j),K=Math.floor(Y.image.width*J),vt=Math.floor(Y.image.height*J);R.setTexture2D(Y,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,T.x,T.y,K,vt),wt.unbindTexture()},this.copyTextureToTexture=function(T,Y,j,J=0){let K=Y.image.width,vt=Y.image.height,Ct=lt.convert(j.format),Dt=lt.convert(j.type);R.setTexture2D(j,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,j.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,j.unpackAlignment),Y.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,J,T.x,T.y,K,vt,Ct,Dt,Y.image.data):Y.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,J,T.x,T.y,Y.mipmaps[0].width,Y.mipmaps[0].height,Ct,Y.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,J,T.x,T.y,Ct,Dt,Y.image),J===0&&j.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),wt.unbindTexture()},this.copyTextureToTexture3D=function(T,Y,j,J,K=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let vt=T.max.x-T.min.x+1,Ct=T.max.y-T.min.y+1,Dt=T.max.z-T.min.z+1,Nt=lt.convert(J.format),Wt=lt.convert(J.type),Bt;if(J.isData3DTexture)R.setTexture3D(J,0),Bt=z.TEXTURE_3D;else if(J.isDataArrayTexture||J.isCompressedArrayTexture)R.setTexture2DArray(J,0),Bt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,J.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,J.unpackAlignment);let Ht=z.getParameter(z.UNPACK_ROW_LENGTH),xe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),on=z.getParameter(z.UNPACK_SKIP_PIXELS),Pe=z.getParameter(z.UNPACK_SKIP_ROWS),Qn=z.getParameter(z.UNPACK_SKIP_IMAGES),de=j.isCompressedTexture?j.mipmaps[K]:j.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,de.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,de.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,T.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,T.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,T.min.z),j.isDataTexture||j.isData3DTexture?z.texSubImage3D(Bt,K,Y.x,Y.y,Y.z,vt,Ct,Dt,Nt,Wt,de.data):j.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(Bt,K,Y.x,Y.y,Y.z,vt,Ct,Dt,Nt,de.data)):z.texSubImage3D(Bt,K,Y.x,Y.y,Y.z,vt,Ct,Dt,Nt,Wt,de),z.pixelStorei(z.UNPACK_ROW_LENGTH,Ht),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,on),z.pixelStorei(z.UNPACK_SKIP_ROWS,Pe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Qn),K===0&&J.generateMipmaps&&z.generateMipmap(Bt),wt.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),wt.unbindTexture()},this.resetState=function(){S=0,E=0,b=null,wt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===uh?"display-p3":"srgb",e.unpackColorSpace=ie.workingColorSpace===$a?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===re?hs:jd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===hs?re:Se}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},zl=class extends fs{};zl.prototype.isWebGL1Renderer=!0;zi=class extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ye=new L,$r=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},md=new L,gd=new ae,xd=new ae,ev=new L,yd=new zt,ra=new L,hl=new hn,_d=new zt,ul=new hi,Pa=class extends Ut{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qu,this.bindMatrix=new zt,this.bindMatrixInverse=new zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new nn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ra),this.boundingBox.expandByPoint(ra)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ra),this.boundingSphere.expandByPoint(ra)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hl.copy(this.boundingSphere),hl.applyMatrix4(s),t.ray.intersectsSphere(hl)!==!1&&(_d.copy(s).invert(),ul.copy(t.ray).applyMatrix4(_d),!(this.boundingBox!==null&&ul.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ul)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ae,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Qu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===C0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;gd.fromBufferAttribute(s.attributes.skinIndex,t),xd.fromBufferAttribute(s.attributes.skinWeight,t),md.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=xd.getComponent(r);if(o!==0){let a=gd.getComponent(r);yd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(ev.copy(md).applyMatrix4(yd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}},Zr=class extends fe{constructor(){super(),this.isBone=!0,this.type="Bone"}},kl=class extends Oe{constructor(t=null,e=1,n=1,s,r,o,a,c,h=ve,l=ve,u,f){super(null,o,a,c,h,l,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Md=new zt,nv=new zt,La=class i{constructor(t=[],e=[]){this.uuid=_n(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:nv;Md.multiplyMatrices(a,e[r]),Md.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new kl(e,t,t,xn,ai);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Zr),this.bones.push(o),this.boneInverses.push(new zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},ds=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new zt,vd=new zt,oa=[],bd=new nn,iv=new zt,Lr=new Ut,Ir=new hn,Ia=class extends Ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,iv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),bd.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(bd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Ir.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),t.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),vd.multiplyMatrices(n,Ys),Lr.matrixWorld=vd,Lr.raycast(t,oa);for(let o=0,a=oa.length;o<a;o++){let c=oa[o];c.instanceId=r,c.object=this,e.push(c)}oa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},ps=class extends un{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wd=new L,Sd=new L,Ed=new zt,fl=new hi,aa=new hn,di=class extends fe{constructor(t=new Fe,e=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)wd.fromBufferAttribute(e,s-1),Sd.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=wd.distanceTo(Sd);t.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;Ed.copy(s).invert(),fl.copy(t.ray).applyMatrix4(Ed);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=new L,l=new L,u=new L,f=new L,d=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let m=Math.max(0,o.start),_=Math.min(g.count,o.start+o.count);for(let y=m,M=_-1;y<M;y+=d){let S=g.getX(y),E=g.getX(y+1);if(h.fromBufferAttribute(p,S),l.fromBufferAttribute(p,E),fl.distanceSqToSegment(h,l,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let H=t.ray.origin.distanceTo(f);H<t.near||H>t.far||e.push({distance:H,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let y=m,M=_-1;y<M;y+=d){if(h.fromBufferAttribute(p,y),l.fromBufferAttribute(p,y+1),fl.distanceSqToSegment(h,l,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let E=t.ray.origin.distanceTo(f);E<t.near||E>t.far||e.push({distance:E,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Ad=new L,Td=new L,Ua=class extends di{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ad.fromBufferAttribute(e,s),Td.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ad.distanceTo(Td);t.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Da=class extends di{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Kr=class extends un{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rd=new zt,Hl=new hi,ca=new hn,la=new L,Na=class extends fe{constructor(t=new Fe,e=new Kr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;Rd.copy(s).invert(),Hl.copy(t.ray).applyMatrix4(Rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=h.getX(g);la.fromBufferAttribute(u,p),Cd(la,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)la.fromBufferAttribute(u,g),Cd(la,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ms=class extends Oe{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let l=n[s],f=n[s+1]-l,d=(o-l)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ft:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],o=[],a=new L,c=new zt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let h=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=h&&(h=l,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(be(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(be(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},jr=class extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let n=e||new ft,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=h-this.aY;c=f*l-d*u+this.aX,h=f*u+d*l+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vl=class extends jr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};ha=new L,dl=new ph,pl=new ph,ml=new ph,Gl=class extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,l;this.closed||a>0?h=s[(a-1)%r]:(ha.subVectors(s[0],s[1]).add(s[0]),h=ha);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(ha.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=ha),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(l),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),dl.initNonuniformCatmullRom(h.x,u.x,f.x,l.x,g,x,p),pl.initNonuniformCatmullRom(h.y,u.y,f.y,l.y,g,x,p),ml.initNonuniformCatmullRom(h.z,u.z,f.z,l.z,g,x,p)}else this.curveType==="catmullrom"&&(dl.initCatmullRom(h.x,u.x,f.x,l.x,this.tension),pl.initCatmullRom(h.y,u.y,f.y,l.y,this.tension),ml.initCatmullRom(h.z,u.z,f.z,l.z,this.tension));return n.set(dl.calc(c),pl.calc(c),ml.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Oa=class extends Mn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wl=class extends Mn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y),kr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends Mn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xl=class extends Mn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends Mn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends Mn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y),zr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],l=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Pd(a,c.x,h.x,l.x,u.x),Pd(a,c.y,h.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Ld=Object.freeze({__proto__:null,ArcCurve:Vl,CatmullRomCurve3:Gl,CubicBezierCurve:Oa,CubicBezierCurve3:Wl,EllipseCurve:jr,LineCurve:Fa,LineCurve3:Xl,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:Yl,SplineCurve:za}),ql=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ld[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let l=c[h];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ld[s.type]().fromJSON(s))}return this}},ka=class extends ql{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fa(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ba(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Oa(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new za(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let h=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+h,e+l,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let h=new jr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let l=h.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},pi=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(l),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(f,3)),this.setAttribute("uv",new Ie(d,2));function _(){let M=new L,S=new L,E=0,b=(e-t)/n;for(let H=0;H<=r;H++){let v=[],A=H/r,G=A*(e-t)+t;for(let N=0;N<=s;N++){let k=N/s,C=k*c+a,I=Math.sin(C),D=Math.cos(C);S.x=G*I,S.y=-A*n+p,S.z=G*D,u.push(S.x,S.y,S.z),M.set(I,b,D).normalize(),f.push(M.x,M.y,M.z),d.push(k,1-A),v.push(g++)}x.push(v)}for(let H=0;H<s;H++)for(let v=0;v<r;v++){let A=x[v][H],G=x[v+1][H],N=x[v+1][H+1],k=x[v][H+1];l.push(A,G,k),l.push(G,N,k),E+=6}h.addGroup(m,E,0),m+=E}function y(M){let S=g,E=new ft,b=new L,H=0,v=M===!0?t:e,A=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),g++;let G=g;for(let N=0;N<=s;N++){let C=N/s*c+a,I=Math.cos(C),D=Math.sin(C);b.x=v*D,b.y=p*A,b.z=v*I,u.push(b.x,b.y,b.z),f.push(0,A,0),E.x=I*.5+.5,E.y=D*.5*A+.5,d.push(E.x,E.y),g++}for(let N=0;N<s;N++){let k=S+N,C=G+N;M===!0?l.push(C,C+1,k):l.push(C+1,C,k),H+=3}h.addGroup(m,H,M===!0?1:2),m+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jr=class extends ka{constructor(t){super(t),this.uuid=_n(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ka().fromJSON(s))}return this}},uv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=lp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,l,u,f,d;if(n&&(r=gv(i,t,r,e)),i.length>80*e){a=h=i[0],c=l=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>h&&(h=u),f>l&&(l=f);d=Math.max(h-a,l-c),d=d!==0?32767/d:0}return Qr(r,o,e,a,c,d,0),o}};Hr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ud(t),Dd(n,t);let o=t.length;e.forEach(Ud);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Dd(n,e[c]);let a=uv.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};Ha=class i extends Fe{constructor(t=new Jr([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let l=0;l<t.length;l++)h(t[l]),this.addGroup(a,c,l),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(r,3)),this.setAttribute("uv",new Ie(o,2));function h(l){let u=s.length/3,f=l.extractPoints(e),d=f.shape,g=f.holes;Hr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let _=g[p];Hr.isClockWise(_)===!0&&(g[p]=_.reverse())}let x=Hr.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let _=g[p];d=d.concat(_)}for(let p=0,m=d.length;p<m;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,m=x.length;p<m;p++){let _=x[p],y=_[0]+u,M=_[1]+u,S=_[2]+u;n.push(y,M,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Rv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};Jt=class extends un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jd,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vn=class extends Jt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kl=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Af,endingEnd:Af}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tf:r=t,a=2*e-n;break;case Rf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tf:o=t,c=2*n-e;break;case Rf:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,l=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*x+.5*g,M=d*p-d*x;for(let S=0;S!==a;++S)r[S]=m*o[l+S]+_*o[h+S]+y*o[c+S]+M*o[u+S];return r}},jl=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=(n-e)/(s-e),u=1-l;for(let f=0;f!==a;++f)r[f]=o[h+f]*u+o[c+f]*l;return r}},Jl=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=da(e,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:da(t.times,Array),values:da(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ir:e=this.InterpolantFactoryMethodDiscrete;break;case us:e=this.InterpolantFactoryMethodLinear;break;case Hc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return us;case this.InterpolantFactoryMethodSmooth:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Cv(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],l=t[a+1];if(h!==l&&(a!==1||h!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=us;Hi=class extends bn{};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=ir;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;Va=class extends bn{};Va.prototype.ValueTypeName="color";mi=class extends bn{};mi.prototype.ValueTypeName="number";Ql=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let l=h+a;h!==l;h+=4)en.slerpFlat(r,0,o,h-a,o,h,c);return r}},Hn=class extends bn{InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};Hn.prototype.ValueTypeName="quaternion";Hn.prototype.DefaultInterpolation=us;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;Vi=class extends bn{};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=ir;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;gi=class extends bn{};gi.prototype.ValueTypeName="vector";Ga=class{constructor(t,e=-1,n,s=B0){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=_n(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Iv(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],h=[];c.push((a+r-1)%r,a,(a+1)%r),h.push(0,1,0);let l=Pv(c);c=Nd(c,1,l),h=Nd(h,1,l),!s&&c[0]===0&&(c.push(r),h.push(h[0])),o.push(new mi(".morphTargetInfluences["+e[a].name+"]",c,h).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let h=t[a],l=h.name.match(r);if(l&&l.length>1){let u=l[1],f=s[u];f||(s[u]=f=[]),f.push(h)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let p=[],m=[];fp(d,p,m,g),p.length!==0&&x.push(new u(f,p,m))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,h=t.hierarchy||[];for(let u=0;u<h.length;u++){let f=h[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let p=[],m=[];for(let _=0;_!==f[g].morphTargets.length;++_){let y=f[g];p.push(y.time),m.push(y.morphTarget===x?1:0)}s.push(new mi(".morphTargetInfluence["+x+"]",p,m))}c=d.length*o}else{let d=".bones["+e[u].name+"]";n(gi,d+".position",f,"pos",s),n(Hn,d+".quaternion",f,"rot",s),n(gi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Ui={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},th=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],g=h[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return g}return null}}},Uv=new th,xi=class{constructor(t){this.manager=t!==void 0?t:Uv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";ri={},eh=class extends Error{constructor(t,e){super(t),this.response=e}},no=class extends xi{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ui.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ri[t]!==void 0){ri[t].push({onLoad:e,onProgress:n,onError:s});return}ri[t]=[],ri[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let l=ri[t],u=h.body.getReader(),f=h.headers.get("Content-Length")||h.headers.get("X-File-Size"),d=f?parseInt(f):0,g=d!==0,x=0,p=new ReadableStream({start(m){_();function _(){u.read().then(({done:y,value:M})=>{if(y)m.close();else{x+=M.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let E=0,b=l.length;E<b;E++){let H=l[E];H.onProgress&&H.onProgress(S)}m.enqueue(M),_()}})}}});return new Response(p)}else throw new eh(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(c){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(l=>new DOMParser().parseFromString(l,a));case"json":return h.json();default:if(a===void 0)return h.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return h.arrayBuffer().then(g=>d.decode(g))}}}).then(h=>{Ui.add(t,h);let l=ri[t];delete ri[t];for(let u=0,f=l.length;u<f;u++){let d=l[u];d.onLoad&&d.onLoad(h)}}).catch(h=>{let l=ri[t];if(l===void 0)throw this.manager.itemError(t),h;delete ri[t];for(let u=0,f=l.length;u<f;u++){let d=l[u];d.onError&&d.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}},nh=class extends xi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ui.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Wr("img");function c(){l(),Ui.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(u){l(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function l(){a.removeEventListener("load",c,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}},ar=class extends xi{constructor(t){super(t)}load(t,e,n,s){let r=new Oe,o=new nh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},cr=class extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},lr=class extends cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},gl=new zt,Od=new L,Fd=new L,io=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Od.setFromMatrixPosition(t.matrixWorld),e.position.copy(Od),Fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fd),e.updateMatrixWorld(),gl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ih=class extends io{constructor(){super(new ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=sr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Wa=class extends cr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ih}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Bd=new zt,Ur=new L,xl=new L,sh=class extends io{constructor(){super(new ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ur.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ur),xl.copy(n.position),xl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xl),n.updateMatrixWorld(),s.makeTranslation(-Ur.x,-Ur.y,-Ur.z),Bd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bd)}},hr=class extends cr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},rh=class extends io{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new rh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Wi=class{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Xa=class extends xi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ui.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(h=>{e&&e(h),r.manager.itemEnd(t)}).catch(h=>{s&&s(h)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(h){return Ui.add(t,h),e&&e(h),r.manager.itemEnd(t),h}).catch(function(h){s&&s(h),Ui.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Ui.add(t,c),r.manager.itemStart(t)}},mh="\\[\\]\\.:\\/",Dv=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",Nv="[^"+mh.replace("\\.","")+"]",Ov=/((?:WC+[\/:])*)/.source.replace("WC",gh),Fv=/(WCOD+)?/.source.replace("WCOD",Nv),Bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),zv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),kv=new RegExp("^"+Ov+Fv+Bv+zv+"$"),Hv=["material","materials","bones","map"],oh=class{constructor(t,e,n){let s=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dv,"")}static parseTrackName(t){let e=kv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===h){h=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=oh;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];lb=new Float32Array(1),ur=class{constructor(t,e,n=0,s=1/0){this.ray=new hi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return ah(t,this,n,e),n.sort(zd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ah(t[s],this,n,e);return n.sort(zd),n}};so=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ch}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ch)});var dp,yh,pp,ja,mp,Vv,dr,_h=Ne(()=>{Vn();dp={type:"change"},yh={type:"start"},pp={type:"end"},ja=new hi,mp=new Ze,Vv=Math.cos(70*je.DEG2RAD),dr=class extends kn{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xs.ROTATE,MIDDLE:xs.DOLLY,RIGHT:xs.PAN},this.touches={ONE:ys.ROTATE,TWO:ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(U){U.addEventListener("keydown",at),this._domElementKeyEvents=U},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",at),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(dp),n.update(),r=s.NONE},this.update=function(){let U=new L,st=new en().setFromUnitVectors(t.up,new L(0,1,0)),mt=st.clone().invert(),lt=new L,Tt=new en,Yt=new L,jt=2*Math.PI;return function(pt=null){let O=n.object.position;U.copy(O).sub(n.target),U.applyQuaternion(st),a.setFromVector3(U),n.autoRotate&&r===s.NONE&&G(v(pt)),n.enableDamping?(a.theta+=c.theta*n.dampingFactor,a.phi+=c.phi*n.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let ht=n.minAzimuthAngle,ut=n.maxAzimuthAngle;isFinite(ht)&&isFinite(ut)&&(ht<-Math.PI?ht+=jt:ht>Math.PI&&(ht-=jt),ut<-Math.PI?ut+=jt:ut>Math.PI&&(ut-=jt),ht<=ut?a.theta=Math.max(ht,Math.min(ut,a.theta)):a.theta=a.theta>(ht+ut)/2?Math.max(ht,a.theta):Math.min(ut,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(l,n.dampingFactor):n.target.add(l),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&E||n.object.isOrthographicCamera?a.radius=X(a.radius):a.radius=X(a.radius*h),U.setFromSpherical(a),U.applyQuaternion(mt),O.copy(n.target).add(U),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,l.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),l.set(0,0,0));let Lt=!1;if(n.zoomToCursor&&E){let Rt=null;if(n.object.isPerspectiveCamera){let ee=U.length();Rt=X(ee*h);let ne=ee-Rt;n.object.position.addScaledVector(M,ne),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let ee=new L(S.x,S.y,0);ee.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),Lt=!0;let ne=new L(S.x,S.y,0);ne.unproject(n.object),n.object.position.sub(ne).add(ee),n.object.updateMatrixWorld(),Rt=U.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Rt!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Rt).add(n.object.position):(ja.origin.copy(n.object.position),ja.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(ja.direction))<Vv?t.lookAt(n.target):(mp.setFromNormalAndCoplanarPoint(n.object.up,n.target),ja.intersectPlane(mp,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),Lt=!0);return h=1,E=!1,Lt||lt.distanceToSquared(n.object.position)>o||8*(1-Tt.dot(n.object.quaternion))>o||Yt.distanceToSquared(n.target)>0?(n.dispatchEvent(dp),lt.copy(n.object.position),Tt.copy(n.object.quaternion),Yt.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",bt),n.domElement.removeEventListener("pointerdown",Ft),n.domElement.removeEventListener("pointercancel",w),n.domElement.removeEventListener("wheel",ot),n.domElement.removeEventListener("pointermove",R),n.domElement.removeEventListener("pointerup",w),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",at),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new so,c=new so,h=1,l=new L,u=new ft,f=new ft,d=new ft,g=new ft,x=new ft,p=new ft,m=new ft,_=new ft,y=new ft,M=new L,S=new ft,E=!1,b=[],H={};function v(U){return U!==null?2*Math.PI/60*n.autoRotateSpeed*U:2*Math.PI/60/60*n.autoRotateSpeed}function A(U){let st=Math.abs(U)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*st)}function G(U){c.theta-=U}function N(U){c.phi-=U}let k=function(){let U=new L;return function(mt,lt){U.setFromMatrixColumn(lt,0),U.multiplyScalar(-mt),l.add(U)}}(),C=function(){let U=new L;return function(mt,lt){n.screenSpacePanning===!0?U.setFromMatrixColumn(lt,1):(U.setFromMatrixColumn(lt,0),U.crossVectors(n.object.up,U)),U.multiplyScalar(mt),l.add(U)}}(),I=function(){let U=new L;return function(mt,lt){let Tt=n.domElement;if(n.object.isPerspectiveCamera){let Yt=n.object.position;U.copy(Yt).sub(n.target);let jt=U.length();jt*=Math.tan(n.object.fov/2*Math.PI/180),k(2*mt*jt/Tt.clientHeight,n.object.matrix),C(2*lt*jt/Tt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(k(mt*(n.object.right-n.object.left)/n.object.zoom/Tt.clientWidth,n.object.matrix),C(lt*(n.object.top-n.object.bottom)/n.object.zoom/Tt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function D(U){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h/=U:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function W(U){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h*=U:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function F(U,st){if(!n.zoomToCursor)return;E=!0;let mt=n.domElement.getBoundingClientRect(),lt=U-mt.left,Tt=st-mt.top,Yt=mt.width,jt=mt.height;S.x=lt/Yt*2-1,S.y=-(Tt/jt)*2+1,M.set(S.x,S.y,1).unproject(n.object).sub(n.object.position).normalize()}function X(U){return Math.max(n.minDistance,Math.min(n.maxDistance,U))}function V(U){u.set(U.clientX,U.clientY)}function Q(U){F(U.clientX,U.clientX),m.set(U.clientX,U.clientY)}function nt(U){g.set(U.clientX,U.clientY)}function B(U){f.set(U.clientX,U.clientY),d.subVectors(f,u).multiplyScalar(n.rotateSpeed);let st=n.domElement;G(2*Math.PI*d.x/st.clientHeight),N(2*Math.PI*d.y/st.clientHeight),u.copy(f),n.update()}function P(U){_.set(U.clientX,U.clientY),y.subVectors(_,m),y.y>0?D(A(y.y)):y.y<0&&W(A(y.y)),m.copy(_),n.update()}function $(U){x.set(U.clientX,U.clientY),p.subVectors(x,g).multiplyScalar(n.panSpeed),I(p.x,p.y),g.copy(x),n.update()}function et(U){F(U.clientX,U.clientY),U.deltaY<0?W(A(U.deltaY)):U.deltaY>0&&D(A(U.deltaY)),n.update()}function it(U){let st=!1;switch(U.code){case n.keys.UP:U.ctrlKey||U.metaKey||U.shiftKey?N(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):I(0,n.keyPanSpeed),st=!0;break;case n.keys.BOTTOM:U.ctrlKey||U.metaKey||U.shiftKey?N(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):I(0,-n.keyPanSpeed),st=!0;break;case n.keys.LEFT:U.ctrlKey||U.metaKey||U.shiftKey?G(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):I(n.keyPanSpeed,0),st=!0;break;case n.keys.RIGHT:U.ctrlKey||U.metaKey||U.shiftKey?G(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):I(-n.keyPanSpeed,0),st=!0;break}st&&(U.preventDefault(),n.update())}function dt(U){if(b.length===1)u.set(U.pageX,U.pageY);else{let st=Kt(U),mt=.5*(U.pageX+st.x),lt=.5*(U.pageY+st.y);u.set(mt,lt)}}function yt(U){if(b.length===1)g.set(U.pageX,U.pageY);else{let st=Kt(U),mt=.5*(U.pageX+st.x),lt=.5*(U.pageY+st.y);g.set(mt,lt)}}function _t(U){let st=Kt(U),mt=U.pageX-st.x,lt=U.pageY-st.y,Tt=Math.sqrt(mt*mt+lt*lt);m.set(0,Tt)}function Mt(U){n.enableZoom&&_t(U),n.enablePan&&yt(U)}function z(U){n.enableZoom&&_t(U),n.enableRotate&&dt(U)}function Ot(U){if(b.length==1)f.set(U.pageX,U.pageY);else{let mt=Kt(U),lt=.5*(U.pageX+mt.x),Tt=.5*(U.pageY+mt.y);f.set(lt,Tt)}d.subVectors(f,u).multiplyScalar(n.rotateSpeed);let st=n.domElement;G(2*Math.PI*d.x/st.clientHeight),N(2*Math.PI*d.y/st.clientHeight),u.copy(f)}function St(U){if(b.length===1)x.set(U.pageX,U.pageY);else{let st=Kt(U),mt=.5*(U.pageX+st.x),lt=.5*(U.pageY+st.y);x.set(mt,lt)}p.subVectors(x,g).multiplyScalar(n.panSpeed),I(p.x,p.y),g.copy(x)}function Pt(U){let st=Kt(U),mt=U.pageX-st.x,lt=U.pageY-st.y,Tt=Math.sqrt(mt*mt+lt*lt);_.set(0,Tt),y.set(0,Math.pow(_.y/m.y,n.zoomSpeed)),D(y.y),m.copy(_);let Yt=(U.pageX+st.x)*.5,jt=(U.pageY+st.y)*.5;F(Yt,jt)}function wt(U){n.enableZoom&&Pt(U),n.enablePan&&St(U)}function he(U){n.enableZoom&&Pt(U),n.enableRotate&&Ot(U)}function Ft(U){n.enabled!==!1&&(b.length===0&&(n.domElement.setPointerCapture(U.pointerId),n.domElement.addEventListener("pointermove",R),n.domElement.addEventListener("pointerup",w)),It(U),U.pointerType==="touch"?Et(U):Z(U))}function R(U){n.enabled!==!1&&(U.pointerType==="touch"?xt(U):ct(U))}function w(U){kt(U),b.length===0&&(n.domElement.releasePointerCapture(U.pointerId),n.domElement.removeEventListener("pointermove",R),n.domElement.removeEventListener("pointerup",w)),n.dispatchEvent(pp),r=s.NONE}function Z(U){let st;switch(U.button){case 0:st=n.mouseButtons.LEFT;break;case 1:st=n.mouseButtons.MIDDLE;break;case 2:st=n.mouseButtons.RIGHT;break;default:st=-1}switch(st){case xs.DOLLY:if(n.enableZoom===!1)return;Q(U),r=s.DOLLY;break;case xs.ROTATE:if(U.ctrlKey||U.metaKey||U.shiftKey){if(n.enablePan===!1)return;nt(U),r=s.PAN}else{if(n.enableRotate===!1)return;V(U),r=s.ROTATE}break;case xs.PAN:if(U.ctrlKey||U.metaKey||U.shiftKey){if(n.enableRotate===!1)return;V(U),r=s.ROTATE}else{if(n.enablePan===!1)return;nt(U),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(yh)}function ct(U){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;B(U);break;case s.DOLLY:if(n.enableZoom===!1)return;P(U);break;case s.PAN:if(n.enablePan===!1)return;$(U);break}}function ot(U){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(U.preventDefault(),n.dispatchEvent(yh),et(U),n.dispatchEvent(pp))}function at(U){n.enabled===!1||n.enablePan===!1||it(U)}function Et(U){switch(rt(U),b.length){case 1:switch(n.touches.ONE){case ys.ROTATE:if(n.enableRotate===!1)return;dt(U),r=s.TOUCH_ROTATE;break;case ys.PAN:if(n.enablePan===!1)return;yt(U),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case ys.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Mt(U),r=s.TOUCH_DOLLY_PAN;break;case ys.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;z(U),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(yh)}function xt(U){switch(rt(U),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Ot(U),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;St(U),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;wt(U),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;he(U),n.update();break;default:r=s.NONE}}function bt(U){n.enabled!==!1&&U.preventDefault()}function It(U){b.push(U.pointerId)}function kt(U){delete H[U.pointerId];for(let st=0;st<b.length;st++)if(b[st]==U.pointerId){b.splice(st,1);return}}function rt(U){let st=H[U.pointerId];st===void 0&&(st=new ft,H[U.pointerId]=st),st.set(U.pageX,U.pageY)}function Kt(U){let st=U.pointerId===b[0]?b[1]:b[0];return H[st]}n.domElement.addEventListener("contextmenu",bt),n.domElement.addEventListener("pointerdown",Ft),n.domElement.addEventListener("pointercancel",w),n.domElement.addEventListener("wheel",ot,{passive:!1}),this.update()}}});function pr(i){let t=new sn;return t.color.setScalar(i),t}var mr,Mh=Ne(()=>{Vn();mr=class extends zi{constructor(t=null){super();let e=new Ke;e.deleteAttribute("uv");let n=new Jt({side:He}),s=new Jt,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let o=new hr(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new Ut(e,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new Ut(e,s);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let h=new Ut(e,s);h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let l=new Ut(e,s);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let u=new Ut(e,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let f=new Ut(e,s);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let d=new Ut(e,s);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let g=new Ut(e,pr(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new Ut(e,pr(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let p=new Ut(e,pr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new Ut(e,pr(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let _=new Ut(e,pr(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let y=new Ut(e,pr(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function wn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;co.copy(t),co[n]=0,co.normalize();let h=.5*o/(o+a),l=1-co.angleTo(i)/c;return Math.sign(co[e])===1?l*h:a/(o+a)+h+h*(1-l)}var co,Ja,gp=Ne(()=>{Vn();co=new L;Ja=class extends Ke{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),l=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=l.length/6,g=new L,x=.5/s;for(let p=0,m=0;p<l.length;p+=3,m+=2)switch(a.fromArray(l,p),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),l[p+0]=h.x*Math.sign(a.x)+c.x*r,l[p+1]=h.y*Math.sign(a.y)+c.y*r,l[p+2]=h.z*Math.sign(a.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/d)){case 0:g.set(1,0,0),f[m+0]=wn(g,c,"z","y",r,n),f[m+1]=1-wn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),f[m+0]=1-wn(g,c,"z","y",r,n),f[m+1]=1-wn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),f[m+0]=1-wn(g,c,"x","z",r,t),f[m+1]=wn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[m+0]=1-wn(g,c,"x","z",r,t),f[m+1]=1-wn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[m+0]=1-wn(g,c,"x","y",r,t),f[m+1]=1-wn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),f[m+0]=wn(g,c,"x","y",r,t),f[m+1]=1-wn(g,c,"y","x",r,e);break}}}});function vh(i,t){if(t===Kd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===ao||t===qa){let e=i.getIndex();if(e===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===ao)for(let o=1;o<=n;o++)s.push(e.getX(0)),s.push(e.getX(o)),s.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(e.getX(o)),s.push(e.getX(o+1)),s.push(e.getX(o+2))):(s.push(e.getX(o+2)),s.push(e.getX(o+1)),s.push(e.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}var xp=Ne(()=>{Vn()});function Gv(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function Yv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Jt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zn})),i.DefaultMaterial}function _s(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Yi(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function qv(i,t,e){let n=!1,s=!1,r=!1;for(let h=0,l=t.length;h<l;h++){let u=t[h];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let h=0,l=t.length;h<l;h++){let u=t[h];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(h){let l=h[0],u=h[1],f=h[2];return n&&(i.morphAttributes.position=l),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function $v(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Zv(i){let t,e=i.extensions&&i.extensions[Zt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Sh(e.attributes):t=i.indices+":"+Sh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Sh(i.targets[n]);return t}function Sh(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function $h(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Kv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}function Jv(i,t,e){let n=t.attributes,s=new nn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,h=a.max;if(c!==void 0&&h!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(h[0],h[1],h[2])),a.normalized){let l=$h(gr[a.componentType]);s.min.multiplyScalar(l),s.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new L,c=new L;for(let h=0,l=r.length;h<l;h++){let u=r[h];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=$h(gr[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new hn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function vp(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=qh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return ie.workingColorSpace!==Se&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ie.workingColorSpace}" not supported.`),Yi(i,t),Jv(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?qv(i,t.targets,e):i})}var Qa,Zt,Eh,Ah,Th,Rh,Ch,Ph,Lh,Ih,Uh,Dh,Nh,Oh,Fh,Bh,zh,kh,Hh,bp,lo,yp,Vh,Gh,Wh,Xh,tc,Wv,Yh,Sn,gr,_p,Mp,bh,qh,Xi,Xv,wh,jv,Zh,wp=Ne(()=>{Vn();xp();Qa=class extends xi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Rh(e)}),this.register(function(e){return new Fh(e)}),this.register(function(e){return new Bh(e)}),this.register(function(e){return new zh(e)}),this.register(function(e){return new Ph(e)}),this.register(function(e){return new Lh(e)}),this.register(function(e){return new Ih(e)}),this.register(function(e){return new Uh(e)}),this.register(function(e){return new Th(e)}),this.register(function(e){return new Dh(e)}),this.register(function(e){return new Ch(e)}),this.register(function(e){return new Oh(e)}),this.register(function(e){return new Nh(e)}),this.register(function(e){return new Eh(e)}),this.register(function(e){return new kh(e)}),this.register(function(e){return new Hh(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let h=Wi.extractUrlBase(t);o=Wi.resolveURL(h,this.path)}else o=Wi.extractUrlBase(t);this.manager.itemStart(t);let a=function(h){s?s(h):console.error(h),r.manager.itemError(t),r.manager.itemEnd(t)},c=new no(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(h){try{r.parse(h,o,function(l){e(l),r.manager.itemEnd(t)},a)}catch(l){a(l)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===bp){try{o[Zt.KHR_BINARY_GLTF]=new Vh(t)}catch(u){s&&s(u);return}r=JSON.parse(o[Zt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new Zh(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let u=this.pluginCallbacks[l](h);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let l=0;l<r.extensionsUsed.length;++l){let u=r.extensionsUsed[l],f=r.extensionsRequired||[];switch(u){case Zt.KHR_MATERIALS_UNLIT:o[u]=new Ah;break;case Zt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Gh(r,this.dracoLoader);break;case Zt.KHR_TEXTURE_TRANSFORM:o[u]=new Wh;break;case Zt.KHR_MESH_QUANTIZATION:o[u]=new Xh;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}h.setExtensions(o),h.setPlugins(a),h.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};Zt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Eh=class{constructor(t){this.parser=t,this.name=Zt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],h,l=new At(16777215);c.color!==void 0&&l.setRGB(c.color[0],c.color[1],c.color[2],Se);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":h=new Gi(l),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new hr(l),h.distance=u;break;case"spot":h=new Wa(l),h.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,h.angle=c.spot.outerConeAngle,h.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return h.position.set(0,0,0),h.decay=2,Yi(h,c),c.intensity!==void 0&&(h.intensity=c.intensity),h.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(h),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},Ah=class{constructor(){this.name=Zt.KHR_MATERIALS_UNLIT}getMaterialType(){return sn}extendParams(t,e,n){let s=[];t.color=new At(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Se),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,re))}return Promise.all(s)}},Th=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},Rh=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ft(a,a)}return Promise.all(r)}},Ch=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ph=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new At(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Se)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,re)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Lh=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Ih=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new At().setRGB(a[0],a[1],a[2],Se),Promise.all(r)}},Uh=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Dh=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new At().setRGB(a[0],a[1],a[2],Se),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,re)),Promise.all(r)}},Nh=class{constructor(t){this.parser=t,this.name=Zt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Oh=class{constructor(t){this.parser=t,this.name=Zt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:vn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Fh=class{constructor(t){this.parser=t,this.name=Zt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},Bh=class{constructor(t){this.parser=t,this.name=Zt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(c=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},zh=class{constructor(t){this.parser=t,this.name=Zt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(c=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},kh=class{constructor(t){this.name=Zt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,h=s.byteLength||0,l=s.count,u=s.byteStride,f=new Uint8Array(a,c,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(l,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(l*u);return o.decodeGltfBuffer(new Uint8Array(d),l,u,f,s.mode,s.filter),d})})}else return null}},Hh=class{constructor(t){this.name=Zt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let h of s.primitives)if(h.mode!==Sn.TRIANGLES&&h.mode!==Sn.TRIANGLE_STRIP&&h.mode!==Sn.TRIANGLE_FAN&&h.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let h in o)a.push(this.parser.getDependency("accessor",o[h]).then(l=>(c[h]=l,c[h])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(h=>{let l=h.pop(),u=l.isGroup?l.children:[l],f=h[0].count,d=[];for(let g of u){let x=new zt,p=new L,m=new en,_=new L(1,1,1),y=new Ia(g.geometry,g.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,M),c.SCALE&&_.fromBufferAttribute(c.SCALE,M),y.setMatrixAt(M,x.compose(p,m,_));for(let M in c)if(M==="_COLOR_0"){let S=c[M];y.instanceColor=new ds(S.array,S.itemSize,S.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,c[M]);fe.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return l.isGroup?(l.clear(),l.add(...d),l):d[0]}))}},bp="glTF",lo=12,yp={JSON:1313821514,BIN:5130562},Vh=class{constructor(t){this.name=Zt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,lo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==bp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-lo,r=new DataView(t,lo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===yp.JSON){let h=new Uint8Array(t,lo+o,a);this.content=n.decode(h)}else if(c===yp.BIN){let h=lo+o;this.body=t.slice(h,h+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Gh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Zt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},h={};for(let l in o){let u=qh[l]||l.toLowerCase();a[u]=o[l]}for(let l in t.attributes){let u=qh[l]||l.toLowerCase();if(o[l]!==void 0){let f=n.accessors[t.attributes[l]],d=gr[f.componentType];h[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(l){return new Promise(function(u,f){s.decodeDracoFile(l,function(d){for(let g in d.attributes){let x=d.attributes[g],p=c[g];p!==void 0&&(x.normalized=p)}u(d)},a,h,Se,f)})})}},Wh=class{constructor(){this.name=Zt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Xh=class{constructor(){this.name=Zt.KHR_MESH_QUANTIZATION}},tc=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,h=a*3,l=s-e,u=(n-e)/l,f=u*u,d=f*u,g=t*h,x=g-h,p=-2*d+3*f,m=d-f,_=1-p,y=m-f+u;for(let M=0;M!==a;M++){let S=o[x+M+a],E=o[x+M+c]*l,b=o[g+M+a],H=o[g+M]*l;r[M]=_*S+y*E+p*b+m*H}return r}},Wv=new en,Yh=class extends tc{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return Wv.fromArray(r).normalize().toArray(r),r}},Sn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_p={9728:ve,9729:$e,9984:ma,9985:lh,9986:Dr,9987:Fi},Mp={33071:ln,33648:Vr,10497:Un},bh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Xv={CUBICSPLINE:void 0,LINEAR:us,STEP:ir},wh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};jv=new zt,Zh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Gv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||s&&r<98?this.textureLoader=new ar(this.options.manager):this.textureLoader=new Xa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new no(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return _s(r,a,s),Yi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[h,l]of o.children.entries())r(l,a.children[h])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Zt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Wi.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=bh[s.type],a=gr[s.componentType],c=s.normalized===!0,h=new a(s.count*o);return Promise.resolve(new we(h,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=bh[s.type],h=gr[s.componentType],l=h.BYTES_PER_ELEMENT,u=l*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,p;if(d&&d!==u){let m=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,y=e.cache.get(_);y||(x=new h(a,m*d,s.count*d/l),y=new qr(x,d/l),e.cache.add(_,y)),p=new $r(y,c,f%d/l,g)}else a===null?x=new h(s.count*c):x=new h(a,f,s.count*c),p=new we(x,c,g);if(s.sparse!==void 0){let m=bh.SCALAR,_=gr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,S=new _(o[1],y,s.sparse.count*m),E=new h(o[2],M,s.sparse.count*c);a!==null&&(p=new we(p.array.slice(),p.itemSize,p.normalized));for(let b=0,H=S.length;b<H;b++){let v=S[b];if(p.setX(v,E[b*c]),c>=2&&p.setY(v,E[b*c+1]),c>=3&&p.setZ(v,E[b*c+2]),c>=4&&p.setW(v,E[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let h=this.loadImageSource(e,n).then(function(l){l.flipY=!1,l.name=o.name||a.name||"",l.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(l.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return l.magFilter=_p[f.magFilter]||$e,l.minFilter=_p[f.minFilter]||Fi,l.wrapS=Mp[f.wrapS]||Un,l.wrapT=Mp[f.wrapT]||Un,s.associations.set(l,{textures:t}),l}).catch(function(){return null});return this.textureCache[c]=h,h}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=s.images[t],a=self.URL||self.webkitURL,c=o.uri||"",h=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){h=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let l=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(x){let p=new Oe(x);p.needsUpdate=!0,f(p)}),e.load(Wi.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return h===!0&&a.revokeObjectURL(c),u.userData.mimeType=o.mimeType||Kv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=l,l}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Zt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Zt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Zt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Kr,un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ps,un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return Jt}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},h=[];if(c[Zt.KHR_MATERIALS_UNLIT]){let u=s[Zt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),h.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new At(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Se),a.opacity=f[3]}u.baseColorTexture!==void 0&&h.push(e.assignTexture(a,"map",u.baseColorTexture,re)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(h.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),h.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),h.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=In);let l=r.alphaMode||wh.OPAQUE;if(l===wh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,l===wh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==sn&&(h.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ft(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==sn&&(h.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==sn){let u=r.emissiveFactor;a.emissive=new At().setRGB(u[0],u[1],u[2],Se)}return r.emissiveTexture!==void 0&&o!==sn&&h.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,re)),Promise.all(h).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Yi(u,r),e.associations.set(u,{materials:t}),r.extensions&&_s(s,u,r),u})}createUniqueName(t){let e=le.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Zt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return vp(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let h=t[a],l=Zv(h),u=s[l];if(u)o.push(u.promise);else{let f;h.extensions&&h.extensions[Zt.KHR_DRACO_MESH_COMPRESSION]?f=r(h):f=vp(new Fe,h,e),s[l]={primitive:h,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,h=o.length;c<h;c++){let l=o[c].material===void 0?Yv(this.cache):this.getDependency("material",o[c].material);a.push(l)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let h=c.slice(0,c.length-1),l=c[c.length-1],u=[];for(let d=0,g=l.length;d<g;d++){let x=l[d],p=o[d],m,_=h[d];if(p.mode===Sn.TRIANGLES||p.mode===Sn.TRIANGLE_STRIP||p.mode===Sn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Pa(x,_):new Ut(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Sn.TRIANGLE_STRIP?m.geometry=vh(m.geometry,qa):p.mode===Sn.TRIANGLE_FAN&&(m.geometry=vh(m.geometry,ao));else if(p.mode===Sn.LINES)m=new Ua(x,_);else if(p.mode===Sn.LINE_STRIP)m=new di(x,_);else if(p.mode===Sn.LINE_LOOP)m=new Da(x,_);else if(p.mode===Sn.POINTS)m=new Na(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&$v(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Yi(m,r),p.extensions&&_s(s,m,p),e.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&_s(s,u[0],r),u[0];let f=new se;r.extensions&&_s(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new ye(je.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new or(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Yi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let h=0,l=o.length;h<l;h++){let u=o[h];if(u){a.push(u);let f=new zt;r!==null&&f.fromArray(r.array,h*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[h])}return new La(a,c)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],c=[],h=[],l=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",_)),h.push(g),l.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(h),Promise.all(l)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let _=0,y=f.length;_<y;_++){let M=f[_],S=d[_],E=g[_],b=x[_],H=p[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let v=n._createAnimationTracks(M,S,E,b,H);if(v)for(let A=0;A<v.length;A++)m.push(v[A])}return new Ga(r,void 0,m)})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,h=s.weights.length;c<h;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let h=0,l=a.length;h<l;h++)o.push(n.getDependency("node",a[h]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(h){let l=h[0],u=h[1],f=h[2];f!==null&&l.traverse(function(d){d.isSkinnedMesh&&d.bind(f,jv)});for(let d=0,g=u.length;d<g;d++)l.add(u[d]);return l})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(h){return s._getNodeRef(s.cameraCache,r.camera,h)})),s._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(t)}).forEach(function(h){a.push(h)}),this.nodeCache[t]=Promise.all(a).then(function(h){let l;if(r.isBone===!0?l=new Zr:h.length>1?l=new se:h.length===1?l=h[0]:l=new fe,l!==h[0])for(let u=0,f=h.length;u<f;u++)l.add(h[u]);if(r.name&&(l.userData.name=r.name,l.name=o),Yi(l,r),r.extensions&&_s(n,l,r),r.matrix!==void 0){let u=new zt;u.fromArray(r.matrix),l.applyMatrix4(u)}else r.translation!==void 0&&l.position.fromArray(r.translation),r.rotation!==void 0&&l.quaternion.fromArray(r.rotation),r.scale!==void 0&&l.scale.fromArray(r.scale);return s.associations.has(l)||s.associations.set(l,{}),s.associations.get(l).nodes=t,l}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new se;n.name&&(r.name=s.createUniqueName(n.name)),Yi(r,n),n.extensions&&_s(e,r,n);let o=n.nodes||[],a=[];for(let c=0,h=o.length;c<h;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let l=0,u=c.length;l<u;l++)r.add(c[l]);let h=l=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof un||f instanceof Oe)&&u.set(f,d);return l.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=h(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,c=[];Xi[r.path]===Xi.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let h;switch(Xi[r.path]){case Xi.weights:h=mi;break;case Xi.rotation:h=Hn;break;case Xi.position:case Xi.scale:h=gi;break;default:switch(n.itemSize){case 1:h=mi;break;case 2:case 3:default:h=gi;break}break}let l=s.interpolation!==void 0?Xv[s.interpolation]:us,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new h(c[f]+"."+Xi[r.path],e.array,u,l);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=$h(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Hn?Yh:tc;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function nc(i,t){let e=new At(i),n={};return e.getHSL(n),e.setHSL(n.h,Math.min(1,n.s*1.1),Math.min(.92,n.l*1.18)),new Jt({color:e,roughness:t?.42:.92,metalness:0,envMapIntensity:t?.8:.35})}function Qt(i,t,e,n,s=2){let r=new Ut(new Ja(i*tt,t*tt,e*tt,4,Math.min(s,i/2-.1,t/2-.1,e/2-.1)*tt),n);return r.castShadow=r.receiveShadow=!0,r}function Xt(i,t,e,n){return i.position.set(t*tt,e*tt,n*tt),i}function xr(i,t,e,n,s=8){for(let r of[-1,1])for(let o of[-1,1]){let a=new Ut(new pi(1.6*tt,1.1*tt,n*tt,12),Sp);a.castShadow=!0,i.add(Xt(a,r*(t/2-s),n/2,o*(e/2-s)))}}function ho({w:i,d:t,h:e},n,s=!1){let r=new se,o=10,a=44;e=Math.max(e,62);let c=s?Math.min(16,i*.16):Math.min(20,Math.max(12,i*.07)),h=Math.min(e*.82,64),l=Math.min(22,t*.24);xr(r,i,t,o,10),r.add(Xt(Qt(i,18,t,n,4),0,o+9,0));for(let g of[-1,1])r.add(Xt(Qt(c,h-o,t,n,6),g*(i/2-c/2),o+(h-o)/2,0));let u=i-2*c;r.add(Xt(Qt(u,e-o-14,l,n,6),0,o+14+(e-o-14)/2,-t/2+l/2));let f=s?1:Math.max(1,Math.round(u/78)),d=u/f;for(let g=0;g<f;g++){let x=-u/2+d*(g+.5);r.add(Xt(Qt(d-1.5,a-(o+18),t-l-3,n,7),x,o+18+(a-o-18)/2,l/2+1));let p=Math.max(20,(e-a)*.95),m=Xt(Qt(d-2,p,16,n,7),x,a+p/2-1,-t/2+l+7);m.rotation.x=-.12,r.add(m)}return r}function jh({w:i,d:t,h:e,round:n},s){let r=new se,o=4,a=s.clone();if(a.roughness=.35,a.envMapIntensity=.6,n||Math.abs(i-t)<1&&i<=70){let c=new Ut(new pi(i/2*tt,i/2*tt,o*tt,64),a);c.castShadow=c.receiveShadow=!0,r.add(Xt(c,0,e-o/2,0));let h=new Ut(new pi(i*.32*tt,i*.36*tt,(e-o)*tt,48),a);h.castShadow=!0,r.add(Xt(h,0,(e-o)/2,0))}else r.add(Xt(Qt(i,o,t,a,1.5),0,e-o/2,0)),r.add(Xt(Qt(i*.86,(e-o)*.55,t*.8,a,1),0,(e-o)*.55/2+(e-o)*.12,0)),xr(r,i,t,e-o,6);return r}function Jh({w:i,d:t,h:e},n){let s=new se,r=8,o=n.clone();o.roughness=.55,s.add(Xt(Qt(i,e-r,t,o,1),0,r+(e-r)/2,0));let a=new Jt({color:new At(n.color).multiplyScalar(.82),roughness:.6}),c=Math.max(2,Math.round(i/55)),h=i/c;for(let l=0;l<c;l++)s.add(Xt(Qt(h-1.4,e-r-4,1,a,.4),-i/2+h*(l+.5),r+(e-r)/2,t/2+.4));return xr(s,i,t,r,6),s}function ic(i){return Kh.has(i)||Kh.set(i,Qv.loadAsync(i).then(t=>t.scene).catch(()=>null)),Kh.get(i)}function sc(i,{w:t,d:e,h:n}){let s=i.clone(!0);s.traverse(l=>{l.isMesh&&(l.material=l.material.clone(),l.material.metalness=0,l.material.roughness=.9,l.castShadow=l.receiveShadow=!0)});let r=new nn().setFromObject(s),o=r.getSize(new L),a=r.getCenter(new L),c=new se;s.position.sub(a),c.add(s),c.scale.set(t*tt/o.x,n*tt/o.y,e*tt/o.z),c.position.y=n*tt/2;let h=new se;return h.add(c),h}function uo(i){let t=i.clone();return t.roughness=.5,t.envMapIntensity=.5,t}function t1({w:i,d:t,h:e},n){let s=new se,r=8,o=26,a=22;e=Math.max(e,70),xr(s,i,t,r,10),s.add(Xt(Qt(i,o,t,n,4),0,r+o/2,0)),s.add(Xt(Qt(i-8,a,t-14,ec,6),0,r+o+a/2-4,6)),s.add(Xt(Qt(i,e-r,10,n,4),0,r+(e-r)/2,-t/2+5));for(let c of[-1,1])s.add(Xt(Qt(Math.min(55,i*.32),12,34,ec,5),c*i*.22,r+o+a+2,-t/2+32));return s}function e1({w:i,d:t,h:e},n){let s=new se,r=uo(n),o=6;for(let a of[-1,1])for(let c of[-1,1])s.add(Xt(Qt(o,e,o,r,1),a*(i/2-o/2),e/2,c*(t/2-o/2)));for(let a of[22,e*.58]){s.add(Xt(Qt(i,8,t,r,1),0,a,0)),s.add(Xt(Qt(i-10,16,t-10,ec,5),0,a+12,0));for(let c of[-1,1])s.add(Xt(Qt(3,20,t,r,1),c*(i/2-1.5),a+20,0))}for(let a=30;a<e*.58;a+=28)s.add(Xt(Qt(3,3,40,r,1),i/2+2,a,t/2-30));return s}function n1({w:i,d:t,h:e}){let n=new se;return n.add(Xt(Qt(i,e,t,ec,6),0,e/2,0)),n}function i1({w:i,d:t,h:e,round:n},s){if(n)return Ep({w:i,d:t,h:e},s);let r=new se,o=uo(s),a=4;r.add(Xt(Qt(i,a,t,o,1.5),0,e-a/2,0));for(let c of[-1,1])for(let h of[-1,1])r.add(Xt(Qt(5,e-a,5,o,1),c*(i/2-8),(e-a)/2,h*(t/2-8)));return r}function Ep({w:i,h:t},e){let n=new se,s=uo(e),r=4,o=new Ut(new pi(i/2*tt,i/2*tt,r*tt,64),s);o.castShadow=o.receiveShadow=!0,n.add(Xt(o,0,t-r/2,0));let a=new Ut(new pi(7*tt,9*tt,(t-r)*tt,32),s);a.castShadow=!0,n.add(Xt(a,0,(t-r)/2,0));let c=new Ut(new pi(i*.25*tt,i*.27*tt,3*tt,48),s);return c.castShadow=!0,n.add(Xt(c,0,1.5,0)),n}function s1({w:i,d:t,h:e},n){let s=new se,r=46;return xr(s,i,t,r-6,4),s.add(Xt(Qt(i,7,t,n,3),0,r-3.5,0)),s.add(Xt(Qt(i,e-r,6,n,3),0,r+(e-r)/2,-t/2+3)),s}function r1({w:i,d:t,h:e},n){let s=new se,r=uo(n),o=Math.min(10,e*.12);s.add(Xt(Qt(i,e-o,t,r,1),0,o+(e-o)/2,0));let a=new Jt({color:new At(n.color).multiplyScalar(.85),roughness:.6}),c=e>90?3:e>50?2:1,h=Math.max(1,Math.round(i/60)),l=(e-o-4)/c,u=(i-2)/h;for(let f=0;f<c;f++)for(let d=0;d<h;d++)s.add(Xt(Qt(u-1.4,l-1.4,1,a,.4),-i/2+1+u*(d+.5),o+2+l*(f+.5),t/2+.4));return xr(s,i,t,o,5),s}function o1({w:i,d:t,h:e},n){let s=new se,r=uo(n);s.add(Xt(Qt(i,e-4,t,r,1),0,2+(e-4)/2,0));let o=new Jt({color:new At(n.color).multiplyScalar(.9),roughness:.55}),a=Math.max(2,Math.round(i/50)),c=i/a;for(let h=0;h<a;h++)s.add(Xt(Qt(c-1,e-8,1.2,o,.4),-i/2+c*(h+.5),4+(e-8)/2,t/2+.6)),s.add(Xt(Qt(1.5,30,2.5,Sp,.5),-i/2+c*(h+.5)+(h%2?-1:1)*(c/2-5),e*.5,t/2+2));return s}var tt,Sp,Gn,Qv,Kh,ec,Ap,Qh=Ne(()=>{Vn();gp();wp();tt=.01;Sp=new Jt({color:"#2a2622",roughness:.5,metalness:.4}),Gn=(()=>{let i=document.createElement("canvas");i.width=512,i.height=512;let t=i.getContext("2d");for(let n=0;n<8;n++){let s=190+Math.random()*20;t.fillStyle=`rgb(${s},${s*.78|0},${s*.58|0})`,t.fillRect(0,n*64,512,64);for(let r=0;r<40;r++){t.strokeStyle=`rgba(110,75,45,${Math.random()*.12})`,t.beginPath();let o=n*64+Math.random()*64;t.moveTo(0,o),t.bezierCurveTo(170,o+4,340,o-4,512,o+2),t.stroke()}t.fillStyle="rgba(80,55,35,.35)",t.fillRect(0,n*64,512,1.5)}let e=new ms(i);return e.wrapS=e.wrapT=Un,e.colorSpace=re,e.anisotropy=8,e})();Qv=new Qa,Kh=new Map;ec=new Jt({color:"#F3F0EA",roughness:.95});Ap={sofa:(i,t)=>ho(i,t),chair:(i,t)=>ho(i,t,!0),coffee:jh,tv:Jh,bed:t1,bunk:e1,mattress:n1,table:i1,round:Ep,dchair:s1,cabinet:r1,wardrobe:o1}});var Tp=Ne(()=>{});var Rp=Ne(()=>{});var Cp=Ne(()=>{rc()});function Pp(i,t,e,n,s){if(n<=1)return i;let r=Math.floor((n-1)/2),o=n-1-r,a=new Uint8Array(t*e),c=new Uint8Array(t*e);for(let l=0,u=0;l<e;l++,u+=t){let f=0;for(let d=0;d<=o&&d<t;d++)f+=i[u+d];for(let d=0;d<t;d++)a[u+d]=s?f>0?1:0:f===Math.min(t-1,d+o)-Math.max(0,d-r)+1?1:0,d-r>=0&&(f-=i[u+d-r]),d+o+1<t&&(f+=i[u+d+o+1])}let h=new Int32Array(t);for(let l=0;l<=o&&l<e;l++)for(let u=0,f=l*t;u<t;u++)h[u]+=a[f+u];for(let l=0;l<e;l++){let u=l*t,f=Math.min(e-1,l+o)-Math.max(0,l-r)+1,d=l-r>=0?(l-r)*t:-1,g=l+o+1<e?(l+o+1)*t:-1;for(let x=0;x<t;x++){let p=h[x];c[u+x]=s?p>0?1:0:p===f?1:0,h[x]=p-(d>=0?a[d+x]:0)+(g>=0?a[g+x]:0)}}return c}function eu(i,t,e){let n=new Int32Array(t*e),s=[],r=[],o=0;for(let a=0;a<t*e;a++){if(!i[a]||n[a])continue;o++;let c=t,h=e,l=-1,u=-1,f=0;for(r.push(a),n[a]=o;r.length;){let d=r.pop(),g=d%t,x=d/t|0;f++,g<c&&(c=g),g>l&&(l=g),x<h&&(h=x),x>u&&(u=x),g>0&&i[d-1]&&!n[d-1]&&(n[d-1]=o,r.push(d-1)),g<t-1&&i[d+1]&&!n[d+1]&&(n[d+1]=o,r.push(d+1)),x>0&&i[d-t]&&!n[d-t]&&(n[d-t]=o,r.push(d-t)),x<e-1&&i[d+t]&&!n[d+t]&&(n[d+t]=o,r.push(d+t))}s.push({x:c,y:h,w:l-c+1,h:u-h+1,n:f})}return s}function oc(i,t,e,n=1/0){let s=new Uint8Array(t*e),r=(o,a)=>{let c=-1;for(let h=0;h<o;h++){let l=a(h);i[l]&&(c=h),c>=0&&h-c<=n&&s[l]++}c=-1;for(let h=o-1;h>=0;h--){let l=a(h);i[l]&&(c=h),c>=0&&c-h<=n&&s[l]++}};for(let o=0;o<e;o++)r(t,a=>o*t+a);for(let o=0;o<t;o++)r(e,a=>a*t+o);return s}function Lp(i,t,{w:e,h:n,thin:s,thick:r,cmPerPx:o,yard:a,sky:c,debug:h}){let l=Math.max(2,Math.round(s/2)),u=Math.ceil(e/l),f=Math.ceil(n/l),d=new Uint8Array(u*f);for(let N of[...i,...t])for(let k=Math.floor(N.y/l);k<=Math.floor((N.y+N.h-1)/l);k++)for(let C=Math.floor(N.x/l);C<=Math.floor((N.x+N.w-1)/l);C++)d[k*u+C]=1;let g=N=>{let k=new Uint8Array(u*f),C=[],I=F=>{!N[F]&&!k[F]&&(k[F]=1,C.push(F))};for(let F=0;F<u;F++)I(F),I((f-1)*u+F);for(let F=0;F<f;F++)I(F*u),I(F*u+u-1);for(;C.length;){let F=C.pop(),X=F%u,V=F/u|0;X>0&&I(F-1),X<u-1&&I(F+1),V>0&&I(F-u),V<f-1&&I(F+u)}let D=new Uint8Array(u*f),W=0;for(let F=0;F<D.length;F++)!k[F]&&!N[F]&&(D[F]=1,W++);return{ins:D,n:W}},x=e,p=n,m=0,_=0;for(let N of i)x=Math.min(x,N.x),p=Math.min(p,N.y),m=Math.max(m,N.x+N.w),_=Math.max(_,N.y+N.h);let y=Math.max(1,(m-x)*(_-p)/(l*l)),M=(N,k)=>{let C=oc(k,u,f);for(let F=0;F<N.ins.length;F++)!N.ins[F]&&!k[F]&&C[F]===4&&(N.ins[F]=1,N.n++);let I=oc(k,u,f,Math.round(500/o/l)),D=new Uint8Array(u*f),W=Math.ceil(150/o/l);for(let F=0;F<D.length;F++)D[F]=!N.ins[F]&&!k[F]&&I[F]>=3?1:0;for(let F=0;F<D.length;F++){if(D[F]!==1)continue;let X=[F],V=[],Q=0,nt=0;for(D[F]=2;X.length;){let B=X.pop(),P=B%u,$=B/u|0;V.push(B);for(let[et,it]of[[1,0],[-1,0],[0,1],[0,-1]]){let dt=P+et,yt=$+it;if(dt<0||yt<0||dt>=u||yt>=f)continue;let _t=yt*u+dt;if(D[_t]===1){D[_t]=2,X.push(_t);continue}if(D[_t]!==2){nt++;for(let Mt=0,z=dt,Ot=yt;Mt<3&&z>=0&&Ot>=0&&z<u&&Ot<f&&!d[Ot*u+z];Mt++,z+=et,Ot+=it)if(N.ins[Ot*u+z]===1){Q++;break}}}}if(Q>=W&&Q>=.4*nt)for(let B of V)N.ins[B]=2,N.n++}for(let F=0;F<N.ins.length;F++)N.ins[F]&&(N.ins[F]=1)},S=g(d),{ins:E,n:b}=S,H="closed",v=0;if(b>=.5*y&&(M(S,d),b=S.n),b<.5*y){let N=d.slice(),k=Math.round(450/o/l);for(let V of i){let Q=V.dir==="h",nt=Math.floor(Q?(V.y+V.h/2)/l:(V.x+V.w/2)/l),B=Math.floor((Q?V.x:V.y)/l),P=Math.floor(((Q?V.x+V.w:V.y+V.h)-1)/l),$=(Mt,z=0)=>Q?(nt+z)*u+Mt:Mt*u+nt+z,et=Q?u:f,it=Q?f:u,dt=Math.ceil(r/l),yt=0,_t=Mt=>{for(let z=0;z<=dt;z++)for(let Ot of z?[-z,z]:[0])if(nt+Ot>=0&&nt+Ot<it&&d[$(Mt,Ot)])return yt=Ot,!0;return!1};for(let Mt of[-1,1]){let z=(Mt<0?B:P)+Mt,Ot=0;for(;z>=0&&z<et&&Ot<=k&&d[$(z)];)z+=Mt,Ot++;if(Ot)continue;let St=z;for(;z>=0&&z<et&&Ot<=k&&!_t(z);)z+=Mt,Ot++;if(z>=0&&z<et&&Ot<=k&&Ot>0){for(let Pt=St;Pt!==z+Mt;Pt+=Mt)N[$(Pt)]=1;for(let Pt=Math.min(0,yt);Pt<=Math.max(0,yt);Pt++)N[$(z,Pt)]=N[$(z-Mt,Pt)]=1}}}let C=g(N).n,I=V=>V*o,D=V=>V.dir==="h"?[V.x,V.x+V.w]:[V.y,V.y+V.h],W=V=>V.dir==="h"?V.y:V.x,F=V=>V.dir==="h"?V.y+V.h:V.x+V.w;for(let V of i)for(let Q of i){if(V===Q||V.dir!==Q.dir||W(V)>=W(Q))continue;let nt=W(Q)-F(V);if(I(nt)<80||I(nt)>230)continue;let B=D(V),P=D(Q);if(!(I(Math.min(B[1],P[1])-Math.max(B[0],P[0]))<100))for(let $ of[0,1]){if(I(Math.abs(B[$]-P[$]))>30)continue;let et=Math.floor(($?Math.min(B[1],P[1])-1:Math.max(B[0],P[0]))/l);for(let it=Math.floor(F(V)/l)-1;it<=Math.ceil(W(Q)/l);it++){let dt=V.dir==="h"?it*u+et:et*u+it;dt>=0&&dt<N.length&&(N[dt]=1)}}}let X=g(N);if(h&&(h.bridged=N,h.bins=X.ins,h.cols=u,h.rows=f,h.cell=l),X.n>=.5*y){if(M(X,N),C<.5*y){let V=oc(d,u,f,Math.round(1e3/o/l));for(let Q=0;Q<X.ins.length;Q++)!X.ins[Q]&&!d[Q]&&V[Q]>=3&&(X.ins[Q]=1,X.n++)}E=X.ins,b=X.n,H="bridged"}}if(b<.5*y){H="surrounded";let N=oc(d,u,f,Math.round(1e3/o/l));E=new Uint8Array(u*f),b=0;for(let k=0;k<E.length;k++)!d[k]&&N[k]>=3&&(E[k]=1,b++);if(c){let k=B=>B*l*l*o*o/1e4,C=new Uint8Array(u*f),I=0;for(let B=0;B<f;B++)for(let P=0;P<u;P++)E[B*u+P]&&c.bits[Math.min(c.rows-1,(B+.5)*l/c.B|0)*c.cols+Math.min(c.cols-1,(P+.5)*l/c.B|0)]&&(C[B*u+P]=1);let D=eu(C,u,f).filter(B=>k(B.n)>=6);for(let B of D)I+=B.n;let W=100/o/l,F=B=>D.some(P=>B.x<=P.x+P.w+W&&B.x+B.w>=P.x-W&&B.y<=P.y+P.h+W&&B.y+B.h>=P.y-W);if(I&&I<.5*b){let B=E.slice();for(let P of eu(C,u,f))if(F(P))for(let $=P.y;$<P.y+P.h;$++)for(let et=P.x;et<P.x+P.w;et++)C[$*u+et]&&(B[$*u+et]=0);for(let P of eu(B,u,f))if(k(P.n)<2&&D.some($=>P.x>=$.x&&P.y>=$.y&&P.x+P.w<=$.x+$.w&&P.y+P.h<=$.y+$.h))for(let $=P.y;$<P.y+P.h;$++)for(let et=P.x;et<P.x+P.w;et++)B[$*u+et]=0;E=B,b=0;for(let P of E)b+=P}let X=new Uint8Array(u*f),V=Math.ceil(100/o/l),Q=B=>!E[B]&&!d[B]&&c.shut[Math.min(c.rows-1,((B/u|0)+.5)*l/c.B|0)*c.cols+Math.min(c.cols-1,(B%u+.5)*l/c.B|0)],nt=[];for(let B=0;B<E.length;B++){if(X[B]||!Q(B))continue;let P=[],$=[B],et=0;for(X[B]=1;$.length;){let it=$.pop(),dt=it%u;P.push(it);for(let yt of[dt?it-1:-1,dt<u-1?it+1:-1,it-u,it+u<E.length?it+u:-1])yt>=0&&(E[yt]?et++:!X[yt]&&Q(yt)&&(X[yt]=1,$.push(yt)))}et>=V&&k(P.length)<15&&nt.push(...P)}for(let B of nt)E[B]=1;b+=nt.length,v=nt.length}}let A=new Uint8Array(u*f);if(a){let N=(D,W)=>D>=0&&W>=0&&D<a.cols&&W<a.rows&&a.bits[W*a.cols+D],k=[],C=(D,W)=>{!d[D]&&!A[D]&&(A[D]=1,k.push(D,W))},I=Math.ceil(a.B/l);for(let D=0;D<a.rows;D++)for(let W=0;W<a.cols;W++){let F=Math.floor((W+.5)*a.B/l),X=Math.floor((D+.5)*a.B/l);N(W,D)&&F<u&&X<f&&C(X*u+F,I)}for(let D=0;D<k.length;D+=2){let W=k[D],F=k[D+1],X=W%u,V=W/u|0;F&&(X>0&&C(W-1,F-1),X<u-1&&C(W+1,F-1),V>0&&C(W-u,F-1),V<f-1&&C(W+u,F-1))}for(let D=0;D<E.length;D++)A[D]&&E[D]&&(E[D]=0,b--)}if(c&&c.inner)for(let N of t){if(!N.swing)continue;let k=N.dir==="h",C=N.swing.side*((k?N.h:N.w)/2+2*l),I=Math.floor((N.x+N.w/2+(k?0:C))/l),D=Math.floor((N.y+N.h/2+(k?C:0))/l),W=Math.floor((N.y+N.h/2-(k?C:0))/l)*u+Math.floor((N.x+N.w/2-(k?0:C))/l),F=(nt,B)=>nt>=0&&B>=0&&nt<u&&B<f&&!E[B*u+nt]&&!d[B*u+nt]&&!A[B*u+nt]&&c.inner[Math.min(c.rows-1,(B+.5)*l/c.B|0)*c.cols+Math.min(c.cols-1,(nt+.5)*l/c.B|0)];if(!E[W]||!F(I,D))continue;let X=1e5/(l*o)**2,V=[D*u+I],Q=new Set(V);for(let nt=0;nt<V.length&&V.length<=X;nt++){let B=V[nt]%u,P=V[nt]/u|0;for(let[$,et]of[[B-1,P],[B+1,P],[B,P-1],[B,P+1]])!Q.has(et*u+$)&&F($,et)&&(Q.add(et*u+$),V.push(et*u+$))}if(!(V.length>X||V.length<.1*X)){for(let nt of V)E[nt]=1;b+=V.length,v+=V.length}}{let N=Math.ceil(Math.max(r*1.6,60/o)/l),k=[],C=(I,D,W,F)=>{for(let X=1;X<=N;X++){let V=I+W*X,Q=D+F*X;if(V<0||Q<0||V>=u||Q>=f)return!1;if(E[Q*u+V])return!0}return!1};for(let I=0;I<2;I++){k.length=0;for(let D=0;D<f;D++)for(let W=0;W<u;W++)E[D*u+W]||A[D*u+W]||(C(W,D,-1,0)&&C(W,D,1,0)||C(W,D,0,-1)&&C(W,D,0,1))&&k.push(D*u+W);for(let D of k)E[D]=1,b++}}{let N=new Uint8Array(u*f),k=[],C=I=>{!E[I]&&!d[I]&&!N[I]&&(N[I]=1,k.push(I))};for(let I=0;I<u;I++)C(I),C((f-1)*u+I);for(let I=0;I<f;I++)C(I*u),C(I*u+u-1);for(let I=0;I<A.length;I++)A[I]&&C(I);for(;k.length;){let I=k.pop(),D=I%u,W=I/u|0;D>0&&C(I-1),D<u-1&&C(I+1),W>0&&C(I-u),W<f-1&&C(I+u)}for(let I=0;I<E.length;I++)!E[I]&&!d[I]&&!N[I]&&(E[I]=1,b++)}let G=(N,k)=>{let C=Math.floor(N/l),I=Math.floor(k/l);return C>=0&&I>=0&&C<u&&I<f&&E[I*u+C]};for(let N=t.length-1;N>=0;N--){let k=t[N],C=k.dir==="h",I=(C?k.h:k.w)/2+2*l+2;if(k.user)continue;let D=0,W=0;for(let F of[.25,.5,.75]){let X=C?k.x+k.w*F:k.x+k.w/2,V=C?k.y+k.h/2:k.y+k.h*F;G(C?X:X-I,C?V-I:V)&&D++,G(C?X:X+I,C?V+I:V)&&W++}k.pane||(k.kind==="window"&&D>=2&&W>=2?(C?k.w:k.h)*o>150?t.splice(N,1):k.kind="door":k.kind==="door"&&!D&&!W?t.splice(N,1):k.kind==="door"&&(k.open=!k.user&&!k.swing&&D>=2&&W>=2&&(C?k.w:k.h)*o>150))}return{added:v,ins:E,n:b,floorMode:H,cell:l,cols:u,rows:f,bboxCells:y,bx0:x,by0:p,bx1:m,by1:_}}var tu,rc=Ne(()=>{Tp();Rp();Cp();Nc();tu=(i,t,e,n)=>Pp(Pp(i,t,e,n,!1),t,e,n,!0)});function Ip(i,t){let{deck:e,inside:n}=i;if(!e)return[];let{cell:s,cols:r,rows:o}=e,a=r*o,c=s*t,h=new Uint8Array(a),l=_=>{for(let y=Math.max(0,Math.floor(_.y/s));y<Math.min(o,Math.ceil((_.y+_.h)/s));y++)for(let M=Math.max(0,Math.floor(_.x/s));M<Math.min(r,Math.ceil((_.x+_.w)/s));M++)h[y*r+M]=1};for(let _=0;_<o;_++)for(let y=0;y<r;y++){let M=Math.floor((y+.5)*s/n.cell),S=Math.floor((_+.5)*s/n.cell);M<n.cols&&S<n.rows&&n.bits[S*n.cols+M]&&(h[_*r+y]=1)}i.walls.forEach(l),i.openings.forEach(l);let u=new Uint8Array(a);for(let _=0;_<a;_++)u[_]=e.bits[_]&&!h[_]?1:0;let f=Math.ceil(45/c),d=Math.ceil(180/c),g=u.slice(),x=(_,y)=>{let M=-1;for(let S=0;S<_;S++){let E=y(S),b=u[E]?1:h[E]?2:0;if(!b)continue;let H=M>=0?b+(u[y(M)]?1:2):0;if(S-M>1&&S-M-1<=(H===3?f:H===2?d:0))for(let v=M+1;v<S;v++)g[y(v)]=1;M=S}};for(let _=0;_<o;_++)x(r,y=>_*r+y);for(let _=0;_<r;_++)x(o,y=>y*r+_);u=tu(g,r,o,2*Math.max(1,Math.round(30/c))+1);let p=new Uint8Array(a),m=[];for(let _=0;_<a;_++){if(!u[_]||p[_])continue;let y=[_];p[_]=1;let M=0;for(let v=0;v<y.length;v++){let A=y[v],G=A%r,N=A/r|0;for(let[k,C]of[[G-1,N],[G+1,N],[G,N-1],[G,N+1]]){if(k<0||C<0||k>=r||C>=o)continue;let I=C*r+k;h[I]?M++:u[I]&&!p[I]&&(p[I]=1,y.push(I))}}let S=y.length*(c/100)**2;if(S<3||M*c<80)continue;let E=new Uint8Array(a);for(let v of y)E[v]=1;let b=c1(a1(E,r,o,_),14/c);if(b.length<3)continue;let H=0;for(let v of y)e.bits[v]===1&&H++;m.push({area:S,boards:H>.3*y.length,pts:b.map(([v,A])=>({x:v*s,y:A*s})),rails:l1(b,h,r,o,c).map(([v,A])=>[{x:v[0]*s,y:v[1]*s},{x:A[0]*s,y:A[1]*s}])})}return m}function a1(i,t,e,n){let s=(d,g)=>d>=0&&g>=0&&d<t&&g<e&&i[g*t+d],r=n%t,o=n/t|0,a=[1,0,-1,0],c=[0,1,0,-1],h=[],l=r,u=o,f=0;do{h.push([l,u]),l+=a[f],u+=c[f];let d=[s(l,u-1),s(l,u),s(l-1,u),s(l-1,u-1)][f],g=[s(l,u),s(l-1,u),s(l-1,u-1),s(l,u-1)][f];d?f=(f+3)%4:g||(f=(f+1)%4)}while((l!==r||u!==o||f!==0)&&h.length<4*i.length);return h}function c1(i,t){let e=(o,a)=>{let c=0,h=-1,[l,u]=i[o],[f,d]=i[a%i.length],g=Math.hypot(f-l,d-u);for(let x=o+1;x<a;x++){let[p,m]=i[x],_=g?Math.abs((f-l)*(m-u)-(d-u)*(p-l))/g:Math.hypot(p-l,m-u);_>c&&(c=_,h=x)}return[c,h]},n=(o,a)=>{let[c,h]=e(o,a);return c>t?[...n(o,h),...n(h,a)]:[i[o]]},s=0;for(let o=0;o<i.length;o++)i[o][0]+i[o][1]>i[s][0]+i[s][1]&&(s=o);i=i.slice(s).concat(i.slice(0,s));let r=0;for(let o=0;o<i.length;o++)Math.hypot(i[o][0]-i[0][0],i[o][1]-i[0][1])>Math.hypot(i[r][0]-i[0][0],i[r][1]-i[0][1])&&(r=o);return[...n(0,r),...n(r,i.length)]}function l1(i,t,e,n,s){let r=[],o=Math.max(1,10/s),a=Math.ceil(35/s);return i.forEach((c,h)=>{let l=i[(h+1)%i.length],u=Math.hypot(l[0]-c[0],l[1]-c[1]),f=(l[0]-c[0])/u,d=(l[1]-c[1])/u,g=Math.max(1,Math.round(u/o)),x=_=>{for(let y=-1;y<=a;y++){let M=Math.floor(c[0]+f*_+d*y),S=Math.floor(c[1]+d*_-f*y);if(M>=0&&S>=0&&M<e&&S<n&&t[S*e+M])return!1}return!0},p=_=>[c[0]+f*_,c[1]+d*_],m=-1;for(let _=0;_<=g;_++){let y=_<g&&x((_+.5)*u/g);y&&m<0&&(m=_),!y&&m>=0&&((_-m)*u/g*s>=30&&r.push([p(m*u/g),p(_*u/g)]),m=-1)}}),r}var Up=Ne(()=>{rc()});function Op(i,t,e){let n=new Float64Array(256);for(let P of i)n[P]++;let s=0;for(let P=0;P<256;P++)s+=P*n[P];let r=0,o=0,a=0,c=128;for(let P=0;P<256;P++){if(o+=n[P],!o)continue;let $=i.length-o;if(!$)break;r+=P*n[P];let et=r/o,it=(s-r)/$,dt=o*$*(et-it)**2;dt>a&&(a=dt,c=P)}let h=0,l=0,u=0,f=0;for(let P of i)P>c?(h+=P,l++):(u+=P,f++);if(!l||!f||h/l-u/f<40)return null;let d=new Uint8Array(t*e);for(let P=0;P<d.length;P++)d[P]=i[P]>c?1:0;let g=Math.max(1,Math.round(Math.max(t,e)/150)),x=(P,$)=>{let et=new Uint8Array(t*e);for(let it=0;it<e;it++)for(let dt=0;dt<t;dt++){let yt=!$;for(let _t=-g;_t<=g&&yt!==$;_t++)for(let Mt=-g;Mt<=g;Mt++){let z=dt+Mt,Ot=it+_t,St=z<0||Ot<0||z>=t||Ot>=e?0:P[Ot*t+z];if($?St:!St){yt=$;break}}et[it*t+dt]=yt?1:0}return et},p=x(x(d,!0),!1),m=new Int32Array(t*e).fill(-1),_=-1,y=0;for(let P=0,$=0;P<t*e;P++){if(!p[P]||m[P]>=0)continue;let et=[P];m[P]=$;let it=0;for(;et.length;){let dt=et.pop();it++;let yt=dt%t,_t=dt/t|0;for(let Mt of[yt>0?dt-1:-1,yt<t-1?dt+1:-1,_t>0?dt-t:-1,_t<e-1?dt+t:-1])Mt>=0&&p[Mt]&&m[Mt]<0&&(m[Mt]=$,et.push(Mt))}it>y&&(y=it,_=$),$++}if(y<.2*t*e||y>.95*t*e)return null;let M=new Int32Array(t).fill(-1),S=new Int32Array(t).fill(-1),E=new Int32Array(e).fill(-1),b=new Int32Array(e).fill(-1);for(let P=0;P<e;P++)for(let $=0;$<t;$++)m[P*t+$]===_&&(M[$]<0&&(M[$]=P),S[$]=P,E[P]<0&&(E[P]=$),b[P]=$);let H=0;for(let P=0;P<t;P++)M[P]>=0&&M[P]<=g+1&&H++,S[P]>=e-2-g&&H++;for(let P=0;P<e;P++)E[P]>=0&&E[P]<=g+1&&H++,b[P]>=t-2-g&&H++;let v=P=>m[P]===_;if(H>.03*(t+e))return Dp(v,y,M,S,E,b,t,e,g);let A=[null,null,null,null],G=[-1/0,-1/0,-1/0,-1/0];for(let P=0;P<e;P++)for(let $ of[E[P],b[P]])if($>=0){let et=[-$-P,$-P,$+P,P-$];for(let it=0;it<4;it++)et[it]>G[it]&&(G[it]=et[it],A[it]=[$,P])}if(A.some(([P,$])=>P<=1||$<=1||P>=t-2||$>=e-2))return Dp(v,y,M,S,E,b,t,e,g);let N=P=>{let $=0,et=0,it=0,dt=0,yt=0;for(let[z,Ot]of P)$++,et+=z,it+=Ot,dt+=z*z,yt+=z*Ot;let _t=$*dt-et*et;if($<5||!_t)return null;let Mt=($*yt-et*it)/_t;return[Mt,(it-Mt*et)/$]},k=(P,$,et)=>{let it=[],dt=Math.min(P,$),yt=Math.max(P,$),_t=(yt-dt)*.15;for(let Mt=Math.ceil(dt+_t);Mt<=yt-_t;Mt++){let z=et(Mt);z>=0&&it.push([Mt,z])}return it},C=N(k(A[0][0],A[1][0],P=>M[P])),I=N(k(A[3][0],A[2][0],P=>S[P])),D=N(k(A[0][1],A[3][1],P=>E[P])),W=N(k(A[1][1],A[2][1],P=>b[P]));if(!C||!I||!D||!W)return null;let F=(P,$)=>{let et=(P[0]*$[1]+P[1])/(1-P[0]*$[0]);return[$[0]*et+$[1],et]},X=[F(C,D),F(C,W),F(I,W),F(I,D)],V=0;for(let P=0;P<4;P++){let[$,et]=X[P],[it,dt]=X[(P+1)%4];V+=$*dt-it*et}if(V=Math.abs(V)/2,V<.2*t*e||y<.9*V||y>1.08*V)return null;let Q=X.map(P=>P[0]),nt=X.map(P=>P[1]),B=.015*Math.max(t,e);return Math.abs(Q[0]-Q[3])<B&&Math.abs(Q[1]-Q[2])<B&&Math.abs(nt[0]-nt[1])<B&&Math.abs(nt[3]-nt[2])<B?null:X}function Dp(i,t,e,n,s,r,o,a,c){let h=c+3,l=(M,S,E)=>{let b=[];for(let D=h;D<S-h;D++)M[D]>h&&M[D]<E-1-h&&b.push([D,M[D]]);let H=null,v=0;for(let D=0;D<b.length;D+=6)for(let W=D+24;W<b.length;W+=6){let F=(b[W][1]-b[D][1])/(b[W][0]-b[D][0]);if(Math.abs(F)>.6)continue;let X=b[D][1]-F*b[D][0],V=0;for(let[Q,nt]of b)Math.abs(nt-F*Q-X)<1.6&&V++;V>v&&(v=V,H=[F,X])}if(v<.2*S)return null;let A=0,G=0,N=0,k=0,C=0;for(let[D,W]of b)Math.abs(W-H[0]*D-H[1])<1.6&&(A++,G+=D,N+=W,k+=D*D,C+=D*W);let I=(A*C-G*N)/(A*k-G*G);return[I,(N-I*G)/A]},u=l(e,o,a),f=l(n,o,a),d=l(s,a,o),g=l(r,a,o),x=[u,f,d,g].filter(M=>!M).length;if(x>1||(d?g?u?f||(f=ac(d,g,u,n,o,a,!0)):u=ac(d,g,f,e,o,a,!1):g=ac(u,f,d,r,a,o,!0):d=ac(u,f,g,s,a,o,!1),!u||!f||!d||!g))return null;let p=(M,S)=>{let E=(M[0]*S[1]+M[1])/(1-M[0]*S[0]);return[S[0]*E+S[1],E]},m=[p(u,d),p(u,g),p(f,g),p(f,d)];if(m.some(([M,S])=>M<-.4*o||M>1.4*o||S<-.4*a||S>1.4*a))return null;let _=0,y=0;for(let M=0;M<a;M++)for(let S=0;S<o;S++)M<u[0]*S+u[1]||M>f[0]*S+f[1]||S<d[0]*M+d[1]||S>g[0]*M+g[1]||(_++,i(M*o+S)&&y++);return _<.2*o*a||y<.9*_||y<.94*t?null:(m.cut=x>0,m)}function ac(i,t,e,n,s,r,o){let a=r/2,c=s/2,h=.8*Math.max(s,r),l=i[0]*a+i[1]-c,u=t[0]*a+t[1]-c,f=u-l,d=i[0]*u-t[0]*l,g=i[0]-t[0],x=e[0],p=e[0]*c+e[1]-a,m=f*x+d,_=-(f*p+g*h*h),y=null,M=0;for(let S=0;S<s;S++){if(n[S]<0)continue;let E=S-c,b=n[S]-a,H=x*_+p*m-b*m,v=_-E*m;if(Math.abs(v)<1e-9)continue;let A=H/v,G=b-A*E;Math.abs(A)>1||(!y||(o?G>M:G<M))&&(M=G,y=[A,G-A*c+a])}return y}function Fp(i,t,e,n=!i.cut){let s=(l,u)=>Math.hypot(l[0]-u[0],l[1]-u[1]),r=Math.max(s(i[0],i[1]),s(i[3],i[2])),o=r/Math.max(s(i[0],i[3]),s(i[1],i[2])),a=Np(i,t/2,e/2,Math.max(t,e)),c=Np(i,t/2,e/2,Math.max(t,e),!0),h=r/(a||o);if(n){let l=(u,f)=>Math.abs(u/f-1)<.1;a&&l(a,Math.SQRT2)||c&&l(c,Math.SQRT2)||l(o,Math.SQRT2)?h=r/Math.SQRT2:(a&&l(a,Math.SQRT1_2)||c&&l(c,Math.SQRT1_2)||l(o,Math.SQRT1_2))&&(h=r*Math.SQRT2)}return[Math.round(r),Math.round(h)]}function Np(i,t,e,n,s){let r=(y,M,S,E)=>Math.abs(Math.atan2(M[1]-y[1],M[0]-y[0])-Math.atan2(E[1]-S[1],E[0]-S[0]));Math.min(r(i[0],i[1],i[3],i[2]),r(i[0],i[3],i[1],i[2]))<.03&&(s=!0);let o=y=>[y[0]-t,y[1]-e,1],[a,c,h,l]=i.map(o),u=(y,M)=>[y[1]*M[2]-y[2]*M[1],y[2]*M[0]-y[0]*M[2],y[0]*M[1]-y[1]*M[0]],f=(y,M)=>y[0]*M[0]+y[1]*M[1]+y[2]*M[2],d=f(u(a,h),l)/f(u(c,h),l),g=f(u(a,h),c)/f(u(l,h),c),x=c.map((y,M)=>d*y-a[M]),p=l.map((y,M)=>g*y-a[M]);if(!isFinite(d)||!isFinite(g)||Math.abs(x[2])<1e-6&&Math.abs(p[2])<1e-6)return null;let m=Math.abs(x[2]*p[2])>1e-12?-(x[0]*p[0]+x[1]*p[1])/(x[2]*p[2]):NaN;(s||!(m>(.5*n)**2&&m<(2.5*n)**2))&&(m=(.85*n)**2);let _=Math.sqrt((x[0]**2+x[1]**2+m*x[2]**2)/(p[0]**2+p[1]**2+m*p[2]**2));return _>.2&&_<5?_:null}function Bp(i,t,e,n,s,r){let o=[[0,0],[s,0],[s,r],[0,r]],a=[],c=[];for(let y=0;y<4;y++){let[M,S]=o[y],[E,b]=n[y];a.push([M,S,1,0,0,0,-E*M,-E*S]),c.push(E),a.push([0,0,0,M,S,1,-b*M,-b*S]),c.push(b)}let h=h1(a,c);if(!h)return null;let[l,u,f,d,g,x,p,m]=h,_=new Uint8ClampedArray(s*r*4);for(let y=0;y<r;y++)for(let M=0;M<s;M++){let S=p*M+m*y+1,E=(l*M+u*y+f)/S,b=(d*M+g*y+x)/S,H=(y*s+M)*4,v=Math.floor(E),A=Math.floor(b),G=E-v,N=b-A;if(v<0||A<0||v>=t-1||A>=e-1){_[H]=_[H+1]=_[H+2]=_[H+3]=255;continue}let k=(A*t+v)*4,C=k+4,I=k+t*4,D=I+4;for(let W=0;W<3;W++)_[H+W]=(i[k+W]*(1-G)+i[C+W]*G)*(1-N)+(i[I+W]*(1-G)+i[D+W]*G)*N;_[H+3]=255}return{data:_,W:s,H:r}}function h1(i,t){let e=t.length,n=i.map((s,r)=>[...s,t[r]]);for(let s=0;s<e;s++){let r=s;for(let o=s+1;o<e;o++)Math.abs(n[o][s])>Math.abs(n[r][s])&&(r=o);if(Math.abs(n[r][s])<1e-12)return null;[n[s],n[r]]=[n[r],n[s]];for(let o=0;o<e;o++)if(o!==s){let a=n[o][s]/n[s][s];for(let c=s;c<=e;c++)n[o][c]-=a*n[s][c]}}return n.map((s,r)=>s[e]/s[r])}function zp(i){let t=0,e=0;for(let n=0;n<i.length;n+=3){let s=i[n];s>180&&(t++,s>=250&&e++)}return t>0&&e<.4*t}var kp=Ne(()=>{});var tb={};function Zp(i,t){let e=document.createElement("canvas");e.width=e.height=512,t(e.getContext("2d"),512);let n=new ms(e);return n.wrapS=n.wrapT=Un,n.colorSpace=re,n.anisotropy=8,n.repeat.set(160/i,160/i),n.userData.preview=e,n}function lc(i,t){return Zp(160,(e,n)=>{for(let s=0;s<8;s++){let r=Je(.9,1.08),[o,a,c]=i.map(l=>Math.min(255,l*r|0));e.fillStyle=`rgb(${o},${a},${c})`,e.fillRect(0,s*n/8,n,n/8);for(let l=0;l<40;l++){e.strokeStyle=`rgba(${t},${Je(.03,.12)})`,e.beginPath();let u=s*n/8+Je(0,n/8);e.moveTo(0,u),e.bezierCurveTo(n/3,u+4,n*2/3,u-4,n,u+2),e.stroke()}let h=Je(.2,.8)*n;e.fillStyle=`rgba(${t},.35)`,e.fillRect(h,s*n/8,1.5,n/8),e.fillRect(0,s*n/8,n,1.5)}})}function mo(i,t,e,n){return Zp(i*2,(s,r)=>{for(let a=0;a<2;a++)for(let c=0;c<2;c++){let h=Je(.97,1.03),[l,u,f]=t.map(d=>Math.min(255,d*h|0));s.fillStyle=`rgb(${l},${u},${f})`,s.fillRect(a*r/2,c*r/2,r/2,r/2);for(let d=0;d<(n?7:120);d++)if(n){s.strokeStyle=`rgba(120,115,110,${Je(.08,.25)})`,s.lineWidth=Je(.5,2),s.beginPath();let g=a*r/2+Je(0,r/2),x=c*r/2;for(s.moveTo(g,x);x<(c+1)*r/2;)g+=Je(-14,14),x+=Je(8,20),s.lineTo(g,x);s.stroke()}else s.fillStyle=`rgba(0,0,0,${Je(.01,.04)})`,s.fillRect(a*r/2+Je(0,r/2),c*r/2+Je(0,r/2),Je(2,6),Je(2,6))}s.fillStyle=e;let o=Math.max(1.5,r/(i*2)*.4);for(let a=0;a<=2;a++)s.fillRect(a*r/2-o/2,0,o,r),s.fillRect(0,a*r/2-o/2,r,o)})}function Jp(i){m1=i;let t=Kp[i];t.tex=t.tex||t.make(),t.tex===Gn&&Gn.repeat.set(1,1),hc.map=t.tex,hc.roughness=t.rough,hc.needsUpdate=!0,document.querySelectorAll("#floors button").forEach((e,n)=>e.setAttribute("aria-pressed",n===i))}function Qp(i){g1=i,vo.color.set(jp[i].hex),document.querySelectorAll("#paints button").forEach((t,e)=>t.setAttribute("aria-pressed",e===i))}function tm(i,t,e){let n=document.createElement("button");n.type="button",n.setAttribute("aria-pressed","false");let s=document.createElement("span");s.className="chipc",e(s);let r=document.createElement("span");return r.textContent=i,n.append(s,r),n.onclick=t,n}function im(i){em.hidden=!i,nm.setAttribute("aria-expanded",i)}function Hp(i,t,e,n,s,r,o){let a=Tn(i,t),c=Tn(i+e,t+n),h=c.x-a.x,l=c.z-a.z,u=r-s;if(h<=0||l<=0||u<=0)return null;let f=new Ut(new Ke(h*tt,u*tt,l*tt),o);return f.position.set((a.x+h/2)*tt,(s+u/2)*tt,(a.z+l/2)*tt),f.castShadow=f.receiveShadow=!0,Xn.add(f),f}function x1(i){let t=Tn(i.x,i.y),e=Tn(i.x+i.w,i.y+i.h);return{x0:t.x,z0:t.z,x1:e.x,z1:e.z}}function M1(i){let t=i.pts.map(o=>Tn(o.x,o.y)),e=new Ha(new Jr(t.map(o=>new ft(o.x*tt,-o.z*tt)))),n=e.attributes.uv,s=e.attributes.position;for(let o=0;o<n.count;o++)n.setXY(o,s.getX(o)/tt/160,s.getY(o)/tt/160);let r=new Ut(e,i.boards?y1:_1);r.rotation.x=-Math.PI/2,r.position.y=-.002,r.receiveShadow=!0,Xn.add(r);for(let[o,a]of i.rails){let c=Tn(o.x,o.y),h=Tn(a.x,a.y),l=Math.hypot(h.x-c.x,h.z-c.z),u=new se,f=(p,m,_,y,M,S)=>{let E=new Ut(new Ke(p*tt,m*tt,_*tt),S);E.position.set(y*tt,M*tt,0),E.castShadow=S!==iu,u.add(E)};f(l,fo-12,1.2,0,(fo-12)/2+6,iu),f(l+4,4,5,0,fo-2,Vp);let d=Math.max(1,Math.round(l/120));for(let p=0;p<=d;p++)f(4,fo-2,4,-l/2+p*l/d,(fo-2)/2,Vp);u.position.set((c.x+h.x)/2*tt,0,(c.z+h.z)/2*tt),u.rotation.y=-Math.atan2(h.z-c.z,h.x-c.x),Xn.add(u);let g=Math.min(Math.abs(h.x-c.x),Math.abs(h.z-c.z))<3,x=g?1:Math.ceil(l/15);for(let p=0;p<x;p++){let m=c.x+(h.x-c.x)*p/x,_=c.x+(h.x-c.x)*(p+1)/x,y=c.z+(h.z-c.z)*p/x,M=c.z+(h.z-c.z)*(p+1)/x;pu.push({x0:Math.min(m,_)-2,x1:Math.max(m,_)+2,z0:Math.min(y,M)-2,z1:Math.max(y,M)+2})}}for(let o of t)te.x0=Math.min(te.x0,o.x),te.x1=Math.max(te.x1,o.x),te.z0=Math.min(te.z0,o.z),te.z1=Math.max(te.z1,o.z)}function mu(){Xn.clear(),te={x0:-Ss/2,z0:-xo/2,x1:Ss/2,z1:xo/2},pu=q?[...q.walls,...q.openings.filter(u=>u.kind==="window")].map(x1):[];let i=$i?du:qp,t=new Ut(new fi(Ss*3*tt,xo*3*tt),p1);if(t.rotation.x=-Math.PI/2,t.position.y=-.012,t.receiveShadow=!0,Xn.add(t),!q)return;let{cell:e,cols:n,rows:s,bits:r}=q.inside,o=new Uint8Array(r.length);for(let u=0;u<s;u++)for(let f=0;f<n;f++){let d=u*n+f;if(!r[d]||o[d])continue;let g=f;for(;g+1<n&&r[u*n+g+1]&&!o[u*n+g+1];)g++;let x=u;t:for(;x+1<s;){for(let b=f;b<=g;b++){let H=(x+1)*n+b;if(!r[H]||o[H])break t}x++}for(let b=u;b<=x;b++)for(let H=f;H<=g;H++)o[b*n+H]=1;let p=Tn(f*e,u*e),m=Tn((g+1)*e,(x+1)*e),_=m.x-p.x,y=m.z-p.z,M=new fi(_*tt,y*tt),S=M.attributes.uv;for(let b=0;b<S.count;b++)S.setXY(b,(p.x+S.getX(b)*_)/160,-(p.z+(1-S.getY(b))*y)/160);let E=new Ut(M,hc);E.rotation.x=-Math.PI/2,E.position.set((p.x+_/2)*tt,.001,(p.z+y/2)*tt),E.receiveShadow=!0,Xn.add(E)}for(let u of q.walls)Hp(u.x,u.y,u.w,u.h,0,i,vo),$i||Hp(u.x,u.y,u.w,u.h,i,i+1.5,$p);for(let u of q.openings)(u.kind==="window"?E1:S1)(u,i);q.decks=Ip(q,_e),q.decks.forEach(M1);for(let u of q.roomLabels||[]){let f=Math.floor(u.cx/e),d=Math.floor(u.cy/e);!(f>=0&&d>=0&&f<n&&d<s&&r[d*n+f])&&!q.decks.some(g=>sm(g.pts,u.cx,u.cy))||Xn.add(v1(u.name,Tn(u.cx,u.cy)))}let a=Math.max(te.x1-te.x0,te.z1-te.z0)*tt,c=(te.x0+te.x1)/2*tt,h=(te.z0+te.z1)/2*tt;Wn.position.set(c-a*.5,a*1.2,h+a*.7),Wn.target.position.set(c,0,h),Wn.target.updateMatrixWorld();let l=Wn.shadow.camera;l.left=l.bottom=-a*.75,l.right=l.top=a*.75,l.far=a*4,l.updateProjectionMatrix()}function sm(i,t,e){let n=!1;return i.forEach((s,r)=>{let o=i[(r+1)%i.length];s.y>e!=o.y>e&&t<s.x+(o.x-s.x)*(e-s.y)/(o.y-s.y)&&(n=!n)}),n}function v1(i,t){let e=document.createElement("canvas"),n=e.getContext("2d"),s=64,r=i.split(`
`),o=s*1.3;n.font=`600 ${s}px Assistant, Arial, sans-serif`;let a=Math.ceil(Math.max(...r.map(f=>n.measureText(f).width)))+s;e.width=a,e.height=Math.ceil(o*r.length+s*.4),n.font=`600 ${s}px Assistant, Arial, sans-serif`,n.direction="rtl",n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(55,46,38,0.78)",r.forEach((f,d)=>n.fillText(f,a/2,s*.2+o*(d+.5)));let c=new ms(e);c.colorSpace=re,c.anisotropy=4;let h=e.height*28/s,l=h*a/e.height,u=new Ut(new fi(l*tt,h*tt),new sn({map:c,transparent:!0,depthWrite:!1}));return u.rotation.x=-Math.PI/2,u.position.set(t.x*tt,.004,t.z*tt),u.raycast=()=>{},u}function rm(i){let t=Tn(i.x,i.y),e=Tn(i.x+i.w,i.y+i.h),n=i.dir==="h";return{H:n,s0:n?t.x:t.z,s1:n?e.x:e.z,c0:n?t.z:t.x,c1:n?e.z:e.x}}function fn(i,t,e,n,s,r,o,a,c=!0){let[h,l,u,f]=i.H?[t,e,n,s]:[n,s,t,e],d=l-h,g=f-u,x=o-r;if(d<=0||g<=0||x<=0)return null;let p=new Ut(new Ke(d*tt,x*tt,g*tt),a);return p.position.set((h+d/2)*tt,(r+x/2)*tt,(u+g/2)*tt),p.castShadow=c,p.receiveShadow=!0,Xn.add(p),p}function S1(i,t){if(i.open&&!i.swing)return;let e=rm(i),n=e.s1-e.s0,s=Math.min(ws,t),r=5;if(n<40)return;let o=e.c0-1.5,a=e.c1+1.5;if(fn(e,e.s0,e.s0+r,o,a,0,s,nu),fn(e,e.s1-r,e.s1,o,a,0,s,nu),s>=ws&&fn(e,e.s0,e.s1,o,a,s-r,s,nu),$i&&fn(e,e.s0,e.s1,e.c0,e.c1,ws,du,vo),n>140)return;let c=n-2*r,h=4,l=65*Math.PI/180,u=(e.c0+e.c1)/2,f=new Ut(new Ke(c*tt,(s-2)*tt,h*tt),b1);f.castShadow=f.receiveShadow=!0;let d=new se;d.add(f),f.position.set(c/2*tt,(s-2)/2*tt,h/2*tt);let g=new Ut(new Ke(12*tt,3*tt,10*tt),$p);g.position.set((c-8)*tt,100*tt,h/2*tt),s>105&&d.add(g);let x=i.swing||{hinge:0,side:e.H?-1:1},p=x.hinge?e.s1-r:e.s0+r,m=(x.hinge?-1:1)*Math.cos(l),_=x.side*Math.sin(l);d.position.set((e.H?p:u)*tt,0,(e.H?u:p)*tt),d.rotation.y=e.H?Math.atan2(-_,m):Math.atan2(-m,_),Xn.add(d)}function E1(i,t){let e=rm(i),n=e.s1-e.s0,s=(e.c0+e.c1)/2,r=5,o=Math.min(ws,t),a=Math.min(d1,t);if(fn(e,e.s0,e.s1,e.c0,e.c1,0,a,vo),fn(e,e.s0-3,e.s1+3,e.c0-4,e.c1+4,a,a+3,w1),$i&&fn(e,e.s0,e.s1,e.c0,e.c1,ws,du,vo),o<=a+10)return;let c=s-3,h=s+3,l=a+3;if(fn(e,e.s0,e.s0+r,c,h,l,o,po),fn(e,e.s1-r,e.s1,c,h,l,o,po),fn(e,e.s0,e.s1,c,h,l,l+r,po),o>=ws&&fn(e,e.s0,e.s1,c,h,o-r,o,po),n>90){let u=(e.s0+e.s1)/2;fn(e,u-3,u+3,c,h,l,o,po)}fn(e,e.s0+r,e.s1-r,s-.6,s+.6,l+r,o-(o>=ws?r:0),iu,!1)}function Ue(i,t){uc.textContent=i,uc.hidden=!i,uc.classList.toggle("warn",!!t)}function fc(i,t){let e=()=>R1(i,t),n=Gp.then(e,e);return Gp=n.catch(()=>{}),n}function R1(i,t){return Ms=Ms||new Worker("plan-worker.js"),new Promise((e,n)=>{Ms.onmessage=s=>s.data.ok?e(s.data.r):n(new Error(s.data.error)),Ms.onerror=s=>{Ms.terminate(),Ms=null,n(s)},Ms.postMessage({data:i.data,width:i.width,height:i.height,opts:t},[i.data.buffer])})}async function xu(i,t){if(qn)return;if(!t){qn=!0,Es=!1,gu=bo="",Re=[],Ve=-1,Yn=null,Eo(),ru();try{await om(i)}finally{qn=!1}return}let e=new Image;e.src=i;try{await e.decode()}catch{Ue("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05E0\u05E1\u05D5 \u05E7\u05D5\u05D1\u05E5 JPG, PNG \u05D0\u05D5 PDF.",!0);return}bo=t,Yn=null,await Mu([{img:C1(e),page:0}])}function C1(i){Es=!1;try{let t=i.naturalWidth||i.width,e=i.naturalHeight||i.height,n=500/Math.max(t,e),s=yu(i,Math.round(t*n),Math.round(e*n)),r=new Uint8Array(s.width*s.height);for(let p=0;p<r.length;p++)r[p]=Math.min(s.data[p*4],s.data[p*4+1],s.data[p*4+2]);let o=Op(r,s.width,s.height);if(!o)return zp(r)&&(Es="none"),i;let a=Math.min(1,4e3/Math.max(t,e)),c=Math.round(t*a),h=Math.round(e*a),l=document.createElement("canvas");l.width=c,l.height=h;let u=l.getContext("2d",{willReadFrequently:!0});u.drawImage(i,0,0,c,h);let f=o.map(([p,m])=>[p/s.width*c,m/s.height*h]);f.cut=o.cut;let[d,g]=Fp(f,c,h),x=Bp(u.getImageData(0,0,c,h).data,c,h,f,d,g);return x?(l.width=x.W,l.height=x.H,l.getContext("2d").putImageData(new ImageData(x.data,x.W,x.H),0,0),Es=o.cut?"part":"paper",l):i}catch{return i}}function yu(i,t,e){let n=i.naturalWidth||i.width,s=i.naturalHeight||i.height,r=document.createElement("canvas"),o=(g,x)=>{r.width=g,r.height=x;let p=r.getContext("2d",{willReadFrequently:!0});return p.fillStyle="#fff",p.fillRect(0,0,g,x),p.drawImage(i,0,0,g,x),p.getImageData(0,0,g,x)};if(t>=n)return o(t,e);let a=o(n,s).data,c=new ImageData(t,e),h=c.data,l=n/t,u=s/e,f=[];for(let g=0;g<t;g++){let x=g*l,p=x+l,m=Math.floor(x),_=Math.min(n,Math.ceil(p)),y=[];for(let M=m;M<_;M++)y.push(Math.min(p,M+1)-Math.max(x,M));f.push([m,y])}let d=new Float32Array(t*3);for(let g=0;g<e;g++){d.fill(0);let x=g*u,p=x+u,m=Math.floor(x),_=Math.min(s,Math.ceil(p));for(let M=m;M<_;M++){let S=Math.min(p,M+1)-Math.max(x,M),E=M*n;for(let b=0;b<t;b++){let[H,v]=f[b],A=0,G=0,N=0;for(let k=0;k<v.length;k++){let C=(E+H+k)*4,I=v[k];A+=a[C]*I,G+=a[C+1]*I,N+=a[C+2]*I}d[b*3]+=A*S,d[b*3+1]+=G*S,d[b*3+2]+=N*S}}let y=1/(l*u);for(let M=0;M<t;M++){let S=(g*t+M)*4;h[S]=d[M*3]*y,h[S+1]=d[M*3+1]*y,h[S+2]=d[M*3+2]*y,h[S+3]=255}}return c}async function om(i,t={}){Ue("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D5\u05DE\u05D6\u05D4\u05D4 \u05E7\u05D9\u05E8\u05D5\u05EA\u2026");let e=i;if(typeof i=="string"){e=new Image,e.src=i;try{await e.decode()}catch{return Ue("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05E0\u05E1\u05D5 \u05E7\u05D5\u05D1\u05E5 JPG, PNG \u05D0\u05D5 PDF.",!0),!1}}let n=e.naturalWidth||e.width,s=e.naturalHeight||e.height,r=Math.max(n,s),o=r<1e3?1e3/r:Math.min(1,T1/r),a=yu(e,Math.round(n*o),Math.round(s*o)),c={width:a.width,height:a.height},h=new Uint8ClampedArray(a.data),l,u=(t.words||[]).map(_=>({x0:_.x0*o,y0:_.y0*o,x1:_.x1*o,y1:_.y1*o})),f=(t.furn||[]).map(_=>({..._,cx:_.cx*o,cy:_.cy*o})),d=t.cmPerSrc?{cmPerPx:t.cmPerSrc/o}:{},g=(t.sizes||[]).map(_=>({..._,cx:_.cx*o,cy:_.cy*o})),x=null,p=0,m=t.cmPerSrc?t.byDims?"dims":"sheet":"";try{l=await fc(a,{...d,words:u,furn:f});let _=async y=>{let M=await fc({data:new Uint8ClampedArray(h),width:c.width,height:c.height},{cmPerPx:y,words:u,furn:f});return M.walls.length&&M.quality>=Math.min(.25,l.quality*.8)?M:null};if(!t.cmPerSrc&&t.split&&l.buildings&&l.buildings.length>=2){Ue("\u05D1\u05D5\u05D3\u05E7 \u05D0\u05EA \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u2026");let y=await Wp(e,t.words,c.width);if(y&&y.ok&&y.scaleOk){let M=y.cmPerPx/l.cmPerPx;if(M>.4&&M<2.5&&(x=y,m="dims",Math.abs(M-1)>=.08)){let S=await _(y.cmPerPx);S&&(S.redone={before:{walls:l.walls.length,quality:l.quality,cmPerPx:l.cmPerPx}},l=S)}}}if(t.cmPerSrc&&t.split&&(t.words||[]).length>5&&l.walls.length){let y=await Wp(e,t.words,c.width),M=y&&y.ok&&y.scaleOk?y.cmPerPx/l.cmPerPx:1;if(Math.abs(M-1)>=.25&&M>.2&&M<5){let S=await _(y.cmPerPx);S&&(S.redone={before:{walls:l.walls.length,quality:l.quality,cmPerPx:l.cmPerPx}},l=S,x=y,m="dims")}}if(!m&&g.length>1&&l.walls.length){let y=Oo(l.walls,l.openings,g);if(y.ok){let M=await fc({data:new Uint8ClampedArray(h),width:c.width,height:c.height},{cmPerPx:y.cmPerPx,words:u,furn:f}),S=Oo(M.walls,M.openings,g);M.walls.length&&S.ok&&Math.abs(S.cmPerPx/y.cmPerPx-1)<.06&&(M.redone={before:{walls:l.walls.length,quality:l.quality,cmPerPx:l.cmPerPx}},l=M,l.cmPerPx=S.cmPerPx,m="rooms",p=S.used)}}if(!m&&t.cm50&&f.length>3&&l.gray){let y=t.cm50/o,M=[50,25,100,75,20],S=Xu(l.gray,l.width,l.height,f,M.map(H=>y*H/50)),E=Math.max(...S),b=S.indexOf(E);if(E>=3&&E>=.4*f.length&&S.every((H,v)=>v===b||H<=E/2)){let H=await _(y*M[b]/50);H&&(H.redone={before:{walls:l.walls.length,quality:l.quality,cmPerPx:l.cmPerPx}},l=H,m="furn",l.furnFit={hits:E,of:f.length,scale:M[b]})}}if(!m&&t.area&&l.walls.length&&l.quality>=.5&&(l.buildings||[]).length<2){let y={walls:l.walls.length,quality:l.quality,cmPerPx:l.cmPerPx},M=b=>b.cmPerPx*Math.sqrt(t.area*P1/am(b,b.cmPerPx)),S=M(l),E=S/l.cmPerPx;if(E>.4&&E<2.5){let b=Math.abs(E-1)>=.08&&await _(S);b&&Math.abs(M(b)/S-1)<.15?(l=b,l.redone={before:y},l.cmPerPx=M(b)):l.cmPerPx=S,m="area"}}if(!m&&t.cm50&&l.walls.length){let y=xc(l.walls),M=Math.max(y.bw,y.bh)*l.cmPerPx,S=t.cm50/o,E=S/l.cmPerPx,b=M>3e3||M<400,H=E>.66&&E<1.5&&(l.close||l.thick*S<50);if((b||H)&&Math.abs(E-1)>=.08){let v=await _(S);v&&(v.redone={before:{walls:l.walls.length,quality:l.quality,cmPerPx:l.cmPerPx}},l=v,m="paper",l.paperWhy=b?"wild":"near")}}}catch{return Ue("\u05DE\u05E9\u05D4\u05D5 \u05D4\u05E9\u05EA\u05D1\u05E9 \u05D1\u05D6\u05D9\u05D4\u05D5\u05D9 \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA. \u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1 \u05D0\u05D5 \u05E7\u05D5\u05D1\u05E5 \u05D0\u05D7\u05E8.",!0),!1}if(t.split&&l.buildings&&l.buildings.length>=2){Ue("");let _=220/(l.cmPerPx*o);return{cm:m==="dims"?l.cmPerPx*o:0,split:l.buildings.map(y=>dc({x:y.x/o-_,y:y.y/o-_,w:y.w/o+2*_,h:y.h/o+2*_},n,s))}}if(!l.walls.length||l.quality<.25)return Ue("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05D6\u05D4\u05D5\u05EA \u05E7\u05D9\u05E8\u05D5\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D4\u05D6\u05D5. \u05E2\u05D5\u05D1\u05D3 \u05D4\u05DB\u05D9 \u05D8\u05D5\u05D1 \u05E2\u05DD \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E9\u05D1\u05D4 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05DE\u05E1\u05D5\u05DE\u05E0\u05D9\u05DD \u05D1\u05E7\u05D5 \u05E2\u05D1\u05D4 \u05D5\u05DB\u05D4\u05D4."+(Es==="none"?" \u05D0\u05DD \u05E6\u05D9\u05DC\u05DE\u05EA\u05DD: \u05D4\u05E0\u05D9\u05D7\u05D5 \u05D0\u05EA \u05D4\u05D3\u05E3 \u05E2\u05DC \u05E9\u05D5\u05DC\u05D7\u05DF \u05DB\u05D4\u05D4 \u05DE\u05DE\u05E0\u05D5 \u05D5\u05E6\u05DC\u05DE\u05D5 \u05DB\u05DA \u05E9\u05DB\u05DC \u05D0\u05E8\u05D1\u05E2 \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4.":""),!0),!1;q=l,_e=l.cmPerPx,q.fileName=gu,q.img=e,q.detW=c.width,q.srcW=n,q.srcH=s,q.words=t.words||null,q.page=t.page||0,q.crop=!!t.crop,q.k=o,q.pix={data:h,width:c.width,height:c.height},q.textBoxes=u,q.furnBoxes=f,q.paperFixed=Es,q.roomLabels=(t.rooms||[]).map(_=>({..._,cx:_.cx*o,cy:_.cy*o})),q.pix0={data:new Uint8ClampedArray(h),width:c.width,height:c.height},q.scaleFrom=m,q.sheet=t.sheet||0,q.area=t.area||0,q.roomsUsed=p,L1();for(let _ of me)Ge.remove(_.group);return me.length=0,ji(null),Co(),A1.hidden=!0,document.getElementById("scaleBox").hidden=!1,document.getElementById("wallsToggle").hidden=!1,document.getElementById("styleToggle").hidden=!1,yc(),Ue(""),br(),x?(q.dims={state:"ok",...x},q.img=null,q.pix=null,As()):q.fileName?D1(q):q.pix=null,!0}function xc(i){let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let r of i)t=Math.min(t,r.x),e=Math.min(e,r.y),n=Math.max(n,r.x+r.w),s=Math.max(s,r.y+r.h);return{cx:(t+n)/2,cy:(e+s)/2,bw:n-t,bh:s-e}}function L1(){let i=xc(q.walls);$n=i.cx,Zn=i.cy,q.bw=i.bw,q.bh=i.bh}async function cm(i,t,e){let n=i.pix;if(i.pix=null,!n||!e&&Math.abs(t/i.cmPerPx-1)<.08)return;let s;try{s=await fc(n,{cmPerPx:t,words:i.textBoxes,furn:i.furnBoxes})}catch{return}if(!s.walls.length||s.quality<Math.min(.25,i.quality*.8))return;let r=["fileName","detW","srcW","srcH","words","page","crop","k","dims","textBoxes","pix0","scaleFrom","sheet","area","roomsUsed","furnFit","userMark","paperWhy","furnBoxes","paperFixed","roomLabels"];for(let a of r)s[a]=i[a];s.redone={before:{walls:i.walls.length,quality:i.quality,cmPerPx:i.cmPerPx}};let o=xc(s.walls);if(s.bw=o.bw,s.bh=o.bh,i===q){let a=($n-o.cx)*_e,c=(Zn-o.cy)*_e;q=s,$n=o.cx,Zn=o.cy;for(let h of me)h.pos.x+=a,h.pos.z+=c,h.group.position.set(h.pos.x*tt,0,h.pos.z*tt);Co(),me.forEach(Rs),yc(),br()}else{let a=Re.find(u=>u.st&&u.st.plan===i);if(!a)return;let c=a.st,h=(c.cx-o.cx)*c.cmPerPx,l=(c.cy-o.cy)*c.cmPerPx;c.plan=s,c.cx=o.cx,c.cy=o.cy;for(let u of c.placed)u.pos.x+=h,u.pos.z+=l}}function U1(i){let t=i.data,e=yo.get(t.id);if(yo.delete(t.id),!e)return;if(e.quick){e.quick(t);return}if(!t.ok){e.dims={state:"error",why:t.error},e.pix=null,e===q&&As();return}if(!t.scaleOk&&t.sizes&&t.sizes.length>1&&!["sheet","rooms","furn","user"].includes(e.scaleFrom)){let o=Oo(e.walls,e.openings,t.sizes);o.ok&&(t.scaleOk=!0,t.cmPerPx=o.cmPerPx,t.byRooms=o.used,e.scaleFrom="rooms",e.roomsUsed=o.used)}let n=t.cmPerPx/e.cmPerPx;if(!t.scaleOk)e.dims={state:"fail",...t};else if(n<.4||n>2.5)e.dims={state:"odd",...t};else if(e.dims={state:"ok",...t},e===q)bi||_u(t.cmPerPx/_e);else{let o=Re.find(a=>a.st&&a.st.plan===e);if(o&&!o.st.userScaled){let a=t.cmPerPx/o.st.cmPerPx;o.st.cmPerPx=t.cmPerPx;for(let c of o.st.placed)c.pos.x*=a,c.pos.z*=a}}e===q&&As();let s=t.boxes&&t.boxes.length>=3&&!(e.textBoxes&&e.textBoxes.length)&&(e.dims.state==="ok"||e.scaleFrom==="sheet"||e.scaleFrom==="area"||e.scaleFrom==="paper"||e.scaleFrom==="furn");s&&(e.textBoxes=t.boxes);let r=e===q?bi:Re.some(o=>o.st&&o.st.plan===e&&o.st.userScaled);!e.edits&&!r&&(e.dims.state==="ok"||s)?cm(e,e.dims.state==="ok"?t.cmPerPx:e.cmPerPx,s):e.pix=null}function D1(i){bi=!1,i.dims={state:"reading"},As(),lm(i)}function Wp(i,t,e){return new Promise(n=>{try{lm({img:i,words:t,detW:e,quick:n})}catch{n(null)}})}function lm(i){vs||(vs=new Worker("ocr-worker.js"),vs.onmessage=U1,vs.onerror=()=>{vs.terminate(),vs=null;for(let l of yo.values())l.quick?l.quick(null):l.dims={state:"error",why:"worker"};yo.clear(),q&&As()});let t=i.img,e=t.naturalWidth||t.width,n=t.naturalHeight||t.height,s=3800/Math.max(e,n),r=yu(t,Math.round(e*s),Math.round(n*s)),o=r.data,a=new Uint8Array(r.width*r.height);for(let l=0;l<a.length;l++)a[l]=Math.min(o[l*4],o[l*4+1],o[l*4+2]);i.img=null;let c=i.words&&i.words.length>=8?i.words.map(l=>({...l,x0:Math.round(l.x0*s),x1:Math.round(l.x1*s),y0:Math.round(l.y0*s),y1:Math.round(l.y1*s)})):null,h=++I1;yo.set(h,i),vs.postMessage({id:h,gray:a,width:r.width,height:r.height,k:r.width/i.detW,words:c},[a.buffer])}function _u(i){_e*=i;for(let t of me)t.pos.x*=i,t.pos.z*=i,t.group.position.set(t.pos.x*tt,0,t.pos.z*tt);Co(),me.forEach(Rs),br()}function N1(){let i=q.dims||{};return bi?q.userMark?`\u05D4\u05DE\u05D9\u05D3\u05D4 \u05DC\u05E4\u05D9 \u05D4\u05E7\u05D5 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05DD (${q.userMark.cm} \u05E1"\u05DE).`:"\u05D4\u05DE\u05D9\u05D3\u05D4 \u05DC\u05E4\u05D9 \u05D4\u05E8\u05D5\u05D7\u05D1 \u05E9\u05D4\u05D6\u05E0\u05EA\u05DD.":i.state?i.state==="reading"?"\u05E7\u05D5\u05E8\u05D0 \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D0\u05EA \u05DE\u05E1\u05E4\u05E8\u05D9 \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA, \u05DB\u05D3\u05D9 \u05DC\u05D3\u05D9\u05D9\u05E7 \u05D0\u05EA \u05D4\u05D2\u05D5\u05D3\u05DC\u2026":q.scaleFrom==="rooms"&&(i.state!=="ok"||i.byRooms)?`\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA \u05D4\u05D7\u05D3\u05E8\u05D9\u05DD \u05E9\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA (${q.roomsUsed} \u05D7\u05D3\u05E8\u05D9\u05DD \u05DE\u05E1\u05DB\u05D9\u05DE\u05D9\u05DD). \u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05DC\u05DE\u05E2\u05DC\u05D4.`:i.state==="ok"?`\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9 \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA (${i.used} \u05DE\u05D9\u05D3\u05D5\u05EA \u05DE\u05E1\u05DB\u05D9\u05DE\u05D5\u05EA). \u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05DC\u05DE\u05E2\u05DC\u05D4.`:q.scaleFrom==="sheet"?`\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DB\u05EA\u05D5\u05D1 \u05E2\u05DC \u05D4\u05D3\u05E3 (1:${q.sheet}). \u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05DC\u05DE\u05E2\u05DC\u05D4.`:q.scaleFrom==="area"?`\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05E9\u05D8\u05D7 \u05D4\u05D3\u05D9\u05E8\u05D4 \u05E9\u05DB\u05EA\u05D5\u05D1 \u05E2\u05DC \u05D4\u05D3\u05E3 (${q.area} \u05DE"\u05E8). \u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05DC\u05DE\u05E2\u05DC\u05D4.`:q.scaleFrom==="furn"?`\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05D4\u05E8\u05D4\u05D9\u05D8\u05D9\u05DD \u05E9\u05DE\u05E6\u05D5\u05D9\u05E8\u05D9\u05DD \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA (${q.furnFit.hits} \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD \u05D1\u05D3\u05D9\u05D5\u05E7 \u05D1\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DB\u05EA\u05D5\u05D1\u05D4 \u05DC\u05D9\u05D3\u05DD). \u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05DC\u05DE\u05E2\u05DC\u05D4.`:q.scaleFrom==="paper"?"\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D3\u05E3, \u05D1\u05D4\u05E0\u05D7\u05D4 \u05E9\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05D4\u05D5\u05D0 1:50. \u05D0\u05DD \u05E8\u05D5\u05D7\u05D1 \u05D4\u05D3\u05D9\u05E8\u05D4 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E9\u05D5\u05E0\u05D4, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D5\u05D4\u05DB\u05DC \u05D9\u05EA\u05E2\u05D3\u05DB\u05DF.":"\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D0\u05EA \u05DE\u05E1\u05E4\u05E8\u05D9 \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA, \u05D0\u05D6 \u05D4\u05D2\u05D5\u05D3\u05DC \u05D4\u05D5\u05D0 \u05D4\u05E2\u05E8\u05DB\u05D4 \u05DC\u05E4\u05D9 \u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA. \u05D0\u05DD \u05E8\u05D5\u05D7\u05D1 \u05D4\u05D3\u05D9\u05E8\u05D4 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E9\u05D5\u05E0\u05D4, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D5\u05D4\u05DB\u05DC \u05D9\u05EA\u05E2\u05D3\u05DB\u05DF.":"\u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4 \u05D4\u05D2\u05D5\u05D3\u05DC \u05D4\u05D5\u05D0 \u05D4\u05E2\u05E8\u05DB\u05D4 \u05DC\u05E4\u05D9 \u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA."}function As(){if(!q)return;let i=am(q,_e);document.getElementById("checkNote").textContent=`\u05D6\u05D5\u05D4\u05D5 ${q.walls.length} \u05E7\u05D8\u05E2\u05D9 \u05E7\u05D9\u05E8 \u05D5-${q.openings.length} \u05E4\u05EA\u05D7\u05D9\u05DD. \u05E9\u05D8\u05D7 \u05D4\u05E8\u05E6\u05E4\u05D4 \u05D1\u05E2\u05E8\u05DA ${Math.round(i)} \u05DE"\u05E8. `+N1(),document.getElementById("report").textContent=O1(i)}function Co(){Ss=q.bw*_e,xo=q.bh*_e,document.getElementById("aptW").value=(Ss/100).toFixed(1),mu(),As()}function O1(i){let t=q,e=h=>Math.round(h*_e),n=t.walls.filter(h=>h.ext).length,s=t.openings.filter(h=>h.kind==="door"&&h.open&&!h.swing).length,r=t.openings.filter(h=>h.kind==="door").length-s,o=t.openings.length-r-s,a=h=>Math.round(h*100)+"%";return[`\u05E7\u05D5\u05D1\u05E5: ${t.fileName||"\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4"}${t.page?` \xB7 \u05E2\u05DE\u05D5\u05D3 ${t.page}`:""}${t.crop?" (\u05DE\u05E1\u05D2\u05E8\u05EA \u05DE\u05EA\u05D5\u05DA \u05D4\u05E2\u05DE\u05D5\u05D3)":""} \xB7 ${t.srcW}\xD7${t.srcH} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD, \u05E0\u05D1\u05D3\u05E7 \u05D1\u05D2\u05D5\u05D3\u05DC ${t.width}\xD7${t.height}`,...t.paperFixed==="part"?["\u05E6\u05D9\u05DC\u05D5\u05DD \u05D1\u05D6\u05D5\u05D5\u05D9\u05EA: \u05E6\u05D3 \u05D0\u05D7\u05D3 \u05E9\u05DC \u05D4\u05D3\u05E3 \u05DE\u05D7\u05D5\u05E5 \u05DC\u05EA\u05DE\u05D5\u05E0\u05D4. \u05D9\u05D9\u05E9\u05E8\u05EA\u05D9 \u05DC\u05E4\u05D9 \u05E9\u05DC\u05D5\u05E9\u05EA \u05D4\u05E6\u05D3\u05D3\u05D9\u05DD \u05D4\u05D0\u05D7\u05E8\u05D9\u05DD, \u05D5\u05DC\u05DB\u05DF \u05D4\u05D2\u05D5\u05D3\u05DC \u05E4\u05D7\u05D5\u05EA \u05DE\u05D3\u05D5\u05D9\u05E7. \u05E2\u05D3\u05D9\u05E3 \u05DC\u05E6\u05DC\u05DD \u05DB\u05DA \u05E9\u05DB\u05DC \u05D0\u05E8\u05D1\u05E2 \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4."]:t.paperFixed==="paper"?["\u05E6\u05D9\u05DC\u05D5\u05DD \u05D1\u05D6\u05D5\u05D5\u05D9\u05EA: \u05DE\u05E6\u05D0\u05EA\u05D9 \u05D0\u05EA \u05D0\u05E8\u05D1\u05E2 \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA \u05E9\u05DC \u05D4\u05D3\u05E3 \u05D5\u05DE\u05EA\u05D7\u05EA\u05D9 \u05D0\u05D5\u05EA\u05D5 \u05D1\u05D7\u05D6\u05E8\u05D4 \u05DC\u05DE\u05DC\u05D1\u05DF."]:t.paperFixed==="none"?["\u05E6\u05D9\u05DC\u05D5\u05DD: \u05DC\u05D0 \u05DE\u05E6\u05D0\u05EA\u05D9 \u05D0\u05EA \u05E4\u05D9\u05E0\u05D5\u05EA \u05D4\u05D3\u05E3, \u05D0\u05D6 \u05DC\u05D0 \u05D9\u05D9\u05E9\u05E8\u05EA\u05D9 \u05D0\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA. \u05DC\u05EA\u05D5\u05E6\u05D0\u05D4 \u05D4\u05DB\u05D9 \u05D8\u05D5\u05D1\u05D4: \u05D4\u05E0\u05D9\u05D7\u05D5 \u05D0\u05EA \u05D4\u05D3\u05E3 \u05E2\u05DC \u05E9\u05D5\u05DC\u05D7\u05DF \u05DB\u05D4\u05D4 \u05DE\u05DE\u05E0\u05D5, \u05D5\u05E6\u05DC\u05DE\u05D5 \u05DB\u05DA \u05E9\u05DB\u05DC \u05D0\u05E8\u05D1\u05E2 \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4."]:[],t.angle?`\u05D9\u05D9\u05E9\u05D5\u05E8: \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E7\u05D5\u05DE\u05D4 \u05D1-${Math.abs(t.angle)}\xB0, \u05D5\u05D9\u05D5\u05E9\u05E8\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D6\u05D9\u05D4\u05D5\u05D9.`:"\u05D9\u05D9\u05E9\u05D5\u05E8: \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D9\u05E9\u05E8\u05D4.",`\u05E2\u05D5\u05D1\u05D9 \u05E7\u05D9\u05E8\u05D5\u05EA: ${t.thin===t.thick?`\u05E1\u05D5\u05D2 \u05D0\u05D7\u05D3, ${t.thin} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD`:`\u05E7\u05D9\u05E8 \u05D3\u05E7 ${t.thin} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD, \u05E7\u05D9\u05E8 \u05E2\u05D1\u05D4 ${t.thick} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD`}.`,t.scaleFrom==="sheet"?`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4: \u05DB\u05EA\u05D5\u05D1 \u05E2\u05DC \u05D4\u05D3\u05E3 1:${t.sheet}, \u05D5\u05DC\u05E4\u05D9 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D3\u05E3 \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4: ${t.guessed==="doors"?'\u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05DC\u05D0 \u05DE\u05E1\u05E4\u05D9\u05E7 \u05DB\u05D3\u05D9 \u05DC\u05D3\u05E2\u05EA \u05D0\u05EA \u05D4\u05D2\u05D5\u05D3\u05DC, \u05D0\u05D6 \u05D4\u05E2\u05E8\u05DB\u05EA\u05D9 \u05DC\u05E4\u05D9 \u05D4\u05D3\u05DC\u05EA\u05D5\u05EA (\u05D3\u05DC\u05EA \u05D4\u05D9\u05D0 \u05D1\u05E2\u05E8\u05DA 78 \u05E1"\u05DE)':t.guessed==="strips"?'\u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05DE\u05E6\u05D5\u05D9\u05E8\u05D9\u05DD \u05D1\u05E7\u05D5\u05D5\u05D9\u05DD \u05D3\u05E7\u05D9\u05DD, \u05D0\u05D6 \u05D4\u05E2\u05E8\u05DB\u05EA\u05D9 \u05DC\u05E4\u05D9 \u05D4\u05E8\u05D5\u05D5\u05D7 \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DC \u05D4\u05E7\u05D9\u05E8 (\u05D1\u05E2\u05E8\u05DA 21 \u05E1"\u05DE)':t.thin===t.thick||t.thick/t.thin<=1.35?'\u05D4\u05E0\u05D7\u05EA\u05D9 \u05E9\u05D4\u05E7\u05D9\u05E8 \u05D4\u05D5\u05D0 20 \u05E1"\u05DE':t.thin<=6*Math.max(t.width,t.height)/1800&&t.thick>2.6*t.thin?'\u05D4\u05E0\u05D7\u05EA\u05D9 \u05E9\u05D4\u05E7\u05D9\u05E8 \u05D4\u05E2\u05D1\u05D4 \u05D4\u05D5\u05D0 \u05D1\u05E2\u05E8\u05DA 26 \u05E1"\u05DE':12*t.thick/t.thin>50?'\u05D4\u05E0\u05D7\u05EA\u05D9 \u05E9\u05D4\u05E7\u05D9\u05E8 \u05D4\u05E2\u05D1\u05D4 \u05D4\u05D5\u05D0 \u05D1\u05E2\u05E8\u05DA 42 \u05E1"\u05DE':'\u05D4\u05E0\u05D7\u05EA\u05D9 \u05E9\u05D4\u05E7\u05D9\u05E8 \u05D4\u05D3\u05E7 \u05D4\u05D5\u05D0 12 \u05E1"\u05DE'}${t.redone?` (\u05E4\u05D9\u05E7\u05E1\u05DC = ${t.redone.before.cmPerPx.toFixed(2)} \u05E1"\u05DE)`:`, \u05D5\u05DC\u05DB\u05DF \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(2)} \u05E1"\u05DE`}.`+(t.scaleFrom==="paper"?t.paperWhy==="near"?` \u05D6\u05D4 \u05E7\u05E8\u05D5\u05D1 \u05DC\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 1:50 (\u05D4\u05E0\u05E4\u05D5\u05E5 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05D5\u05EA \u05D3\u05D9\u05E8\u05D4), \u05D0\u05D6 \u05E7\u05D1\u05E2\u05EA\u05D9 1:50 \u05DC\u05E4\u05D9 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D3\u05E3: \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:` \u05D6\u05D4 \u05E0\u05EA\u05DF \u05D3\u05D9\u05E8\u05D4 \u05D1\u05D2\u05D5\u05D3\u05DC \u05DC\u05D0 \u05D0\u05E4\u05E9\u05E8\u05D9, \u05D0\u05D6 \u05D4\u05E0\u05D7\u05EA\u05D9 \u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 1:50 \u05DC\u05E4\u05D9 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D3\u05E3: \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:"")+(t.scaleFrom==="area"?` \u05E2\u05DC \u05D4\u05D3\u05E3 \u05DB\u05EA\u05D5\u05D1 \u05E9\u05D8\u05D7 \u05D3\u05D9\u05E8\u05D4 ${t.area} \u05DE"\u05E8 (\u05DB\u05D5\u05DC\u05DC \u05E7\u05D9\u05E8\u05D5\u05EA, \u05D4\u05E8\u05E6\u05E4\u05D4 \u05E2\u05E6\u05DE\u05D4 \u05D4\u05D9\u05D0 \u05D1\u05E2\u05E8\u05DA 87% \u05DE\u05DE\u05E0\u05D5), \u05D5\u05E7\u05D1\u05E2\u05EA\u05D9 \u05D0\u05EA \u05D4\u05D2\u05D5\u05D3\u05DC \u05DC\u05E4\u05D9 \u05D6\u05D4: \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:"")+(t.scaleFrom==="furn"?` ${t.furnFit.hits} \u05DE\u05EA\u05D5\u05DA ${t.furnFit.of} \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD \u05DE\u05E6\u05D5\u05D9\u05E8\u05D9\u05DD \u05D1\u05D3\u05D9\u05D5\u05E7 \u05D1\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DB\u05EA\u05D5\u05D1\u05D4 \u05DC\u05D9\u05D3\u05DD \u05D1\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 1:${t.furnFit.scale}: \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:"")+(t.scaleFrom==="rooms"?` \u05DC\u05E4\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05D1\u05EA\u05D5\u05DA ${t.roomsUsed} \u05D7\u05D3\u05E8\u05D9\u05DD, \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:"")+(t.scaleFrom==="dims"?" \u05DE\u05E6\u05D0\u05EA\u05D9 \u05D1\u05E2\u05DE\u05D5\u05D3 \u05DB\u05DE\u05D4 \u05D7\u05DC\u05E7\u05D9\u05DD, \u05D0\u05D6 \u05E7\u05E8\u05D0\u05EA\u05D9 \u05E7\u05D5\u05D3\u05DD \u05D0\u05EA \u05DE\u05E1\u05E4\u05E8\u05D9 \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05D5\u05D6\u05D9\u05D4\u05D9\u05EA\u05D9 \u05DC\u05E4\u05D9\u05D4\u05DD.":""),F1(t),`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 \u05D1\u05E4\u05D5\u05E2\u05DC: \u05E4\u05D9\u05E7\u05E1\u05DC = ${_e.toFixed(3)} \u05E1"\u05DE${bi?t.userMark?` (\u05DC\u05E4\u05D9 \u05E7\u05D5 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA: ${t.userMark.px} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD = ${t.userMark.cm} \u05E1"\u05DE)`:" (\u05DC\u05E4\u05D9 \u05D4\u05E8\u05D5\u05D7\u05D1 \u05E9\u05D4\u05D6\u05E0\u05EA)":""}.`,...t.edits?[`\u05EA\u05D9\u05E7\u05D5\u05E0\u05D9\u05DD \u05D9\u05D3\u05E0\u05D9\u05D9\u05DD: ${t.edits} (\u05E7\u05D9\u05E8\u05D5\u05EA \u05D5\u05E4\u05EA\u05D7\u05D9\u05DD \u05E9\u05E0\u05DE\u05D7\u05E7\u05D5 \u05D0\u05D5 \u05E0\u05D5\u05E1\u05E4\u05D5 \u05D1\u05D9\u05D3).`]:[],...t.redone?[`\u05D6\u05D9\u05D4\u05D5\u05D9 \u05E9\u05E0\u05D9: \u05D4\u05D4\u05E2\u05E8\u05DB\u05D4 \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 (\u05E4\u05D9\u05E7\u05E1\u05DC = ${t.redone.before.cmPerPx.toFixed(2)} \u05E1"\u05DE) \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E8\u05D7\u05D5\u05E7\u05D4 \u05DE\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05D4\u05D0\u05DE\u05D9\u05EA\u05D9, \u05D0\u05D6 \u05D6\u05D9\u05D4\u05D9\u05EA\u05D9 \u05E9\u05D5\u05D1 \u05DC\u05E4\u05D9\u05D5. \u05E7\u05D5\u05D3\u05DD: ${t.redone.before.walls} \u05E7\u05D9\u05E8\u05D5\u05EA, \u05E6\u05D9\u05D5\u05DF ${a(t.redone.before.quality)}.`]:[],`\u05DE\u05D9\u05DC\u05D5\u05D9 \u05E7\u05D5\u05D5\u05E7\u05D5\u05D5: ${t.close?`\u05DB\u05DF (${t.close} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD), \u05DB\u05D9 \u05D1\u05DC\u05D9 \u05DE\u05D9\u05DC\u05D5\u05D9 \u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D4 \u05D3\u05D9\u05E8\u05D4 \u05E1\u05D1\u05D9\u05E8\u05D4`:"\u05DC\u05D0 \u05D4\u05D9\u05D4 \u05E6\u05E8\u05D9\u05DA"}.`,`\u05E0\u05D9\u05E1\u05D9\u05D5\u05E0\u05D5\u05EA: ${t.tries.map(h=>`${h.hollowed==="pen"?"\u05E7\u05D9\u05E8\u05D5\u05EA \u05DC\u05E4\u05D9 \u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D5":h.hollowed?"\u05E7\u05D9\u05E8\u05D5\u05EA \u05D7\u05DC\u05D5\u05DC\u05D9\u05DD":h.free?"\u05E7\u05D9\u05E8\u05D5\u05EA \u05D1\u05E9\u05E0\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05DB\u05DC \u05D4\u05D3\u05E3":h.close?"\u05DE\u05D9\u05DC\u05D5\u05D9 "+h.close:"\u05E8\u05D2\u05D9\u05DC"}: ${h.walls} \u05E7\u05D9\u05E8\u05D5\u05EA, \u05E6\u05D9\u05D5\u05DF ${h.quality}`).join(" \xB7 ")}`,`\u05E7\u05D9\u05E8\u05D5\u05EA: ${t.walls.length} \u05E7\u05D8\u05E2\u05D9\u05DD (${n} \u05D7\u05D9\u05E6\u05D5\u05E0\u05D9\u05D9\u05DD/\u05E2\u05D1\u05D9\u05DD, ${t.walls.length-n} \u05E4\u05E0\u05D9\u05DE\u05D9\u05D9\u05DD/\u05D3\u05E7\u05D9\u05DD)`+(()=>{let h=t.walls.filter(f=>f.outline&&!f.single).length,l=t.walls.filter(f=>f.single).length,u=[];return h&&u.push(`${h} \u05DE\u05E6\u05D5\u05D9\u05E8\u05D9\u05DD \u05D1\u05E9\u05E0\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD \u05D3\u05E7\u05D9\u05DD (\u05E8\u05D9\u05E7\u05D9\u05DD \u05D0\u05D5 \u05D1\u05E7\u05D5\u05D5\u05E7\u05D5\u05D5)`),l&&u.push(`${l} \u05DE\u05E6\u05D5\u05D9\u05E8\u05D9\u05DD \u05D1\u05E7\u05D5 \u05D1\u05D5\u05D3\u05D3`),u.length?`, \u05DE\u05EA\u05D5\u05DB\u05DD ${u.join(" \u05D5-")}.`:"."})(),`\u05E4\u05EA\u05D7\u05D9\u05DD: ${r} \u05D3\u05DC\u05EA\u05D5\u05EA/\u05DE\u05E2\u05D1\u05E8\u05D9\u05DD, ${o} \u05D7\u05DC\u05D5\u05E0\u05D5\u05EA${s?`, ${s} \u05DE\u05E2\u05D1\u05E8\u05D9\u05DD \u05E8\u05D7\u05D1\u05D9\u05DD \u05E9\u05E0\u05E9\u05D0\u05E8\u05D5 \u05E4\u05EA\u05D5\u05D7\u05D9\u05DD`:""}. \u05E4\u05EA\u05D7 = \u05E8\u05D5\u05D5\u05D7 \u05E9\u05DC 55 \u05E2\u05D3 330 \u05E1"\u05DE \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05E7\u05D8\u05E2\u05D9 \u05E7\u05D9\u05E8 \u05D1\u05D0\u05D5\u05EA\u05D5 \u05E7\u05D5; \u05D7\u05DC\u05D5\u05DF = \u05D9\u05E9 \u05D1\u05D5 \u05E7\u05D5 \u05D3\u05E7 \u05DC\u05D0\u05D5\u05E8\u05DB\u05D5.`,`\u05D2\u05D5\u05D3\u05DC \u05D4\u05D3\u05D9\u05E8\u05D4: ${(Ss/100).toFixed(1)} \xD7 ${(xo/100).toFixed(1)} \u05DE' (\u05DC\u05E4\u05D9 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05D4\u05E7\u05D9\u05E6\u05D5\u05E0\u05D9\u05D9\u05DD), \u05E8\u05E6\u05E4\u05D4 \u05D1\u05E2\u05E8\u05DA ${Math.round(i)} \u05DE"\u05E8.`,`\u05E8\u05E6\u05E4\u05D4: ${t.floorMode==="closed"?"\u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05E1\u05D5\u05D2\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05D3\u05D9\u05E8\u05D4, \u05D5\u05D4\u05E8\u05E6\u05E4\u05D4 \u05D4\u05D9\u05D0 \u05DB\u05DC \u05DE\u05D4 \u05E9\u05D1\u05E4\u05E0\u05D9\u05DD.":t.floorMode==="bridged"?"\u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D4\u05D7\u05D9\u05E6\u05D5\u05E0\u05D9\u05D9\u05DD \u05DC\u05D0 \u05E1\u05D2\u05D5\u05E8\u05D9\u05DD, \u05D0\u05D6 \u05D4\u05DE\u05E9\u05DB\u05EA\u05D9 \u05DB\u05DC \u05E7\u05D9\u05E8 \u05E9\u05E0\u05E7\u05D8\u05E2 \u05D1\u05E7\u05D5 \u05D9\u05E9\u05E8 \u05E2\u05D3 \u05D4\u05E7\u05D9\u05E8 \u05D4\u05D1\u05D0 (\u05E2\u05D3 4.5 \u05DE'), \u05D5\u05D4\u05E8\u05E6\u05E4\u05D4 \u05D4\u05D9\u05D0 \u05DE\u05D4 \u05E9\u05D1\u05E4\u05E0\u05D9\u05DD. \u05DB\u05DA \u05DE\u05E8\u05E4\u05E1\u05EA \u05D0\u05D5 \u05D7\u05D3\u05E8 \u05DE\u05D3\u05E8\u05D2\u05D5\u05EA \u05E4\u05EA\u05D5\u05D7\u05D9\u05DD \u05DC\u05D0 \u05E0\u05D7\u05E9\u05D1\u05D9\u05DD \u05D7\u05DC\u05E7 \u05DE\u05D4\u05D3\u05D9\u05E8\u05D4.":"\u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D4\u05D7\u05D9\u05E6\u05D5\u05E0\u05D9\u05D9\u05DD \u05DC\u05D0 \u05E1\u05D2\u05D5\u05E8\u05D9\u05DD (\u05E4\u05EA\u05D7 \u05D2\u05D3\u05D5\u05DC \u05D0\u05D5 \u05E6\u05D3 \u05E9\u05DE\u05E6\u05D5\u05D9\u05E8 \u05D1\u05E7\u05D5 \u05D3\u05E7), \u05D5\u05DC\u05DB\u05DF \u05E8\u05E6\u05E4\u05D4 = \u05DE\u05E7\u05D5\u05DD \u05E9\u05D9\u05E9 \u05E7\u05D9\u05E8 \u05D1\u05DC\u05E4\u05D7\u05D5\u05EA 3 \u05DE\u05EA\u05D5\u05DA 4 \u05D4\u05DB\u05D9\u05D5\u05D5\u05E0\u05D9\u05DD."}`,...(t.decks||[]).length?[`\u05DE\u05E8\u05E4\u05E1\u05D5\u05EA \u05E4\u05EA\u05D5\u05D7\u05D5\u05EA: ${t.decks.length} (${t.decks.map(h=>`${Math.round(h.area)} \u05DE"\u05E8, ${h.boards?"\u05DC\u05E4\u05D9 \u05E8\u05D9\u05E6\u05D5\u05E3 \u05E7\u05E8\u05E9\u05D9\u05DD":"\u05DC\u05E4\u05D9 \u05E7\u05D5 \u05D4\u05DE\u05E2\u05E7\u05D4 \u05D5\u05D4\u05E4\u05EA\u05D7 \u05E9\u05D9\u05D5\u05E6\u05D0 \u05D0\u05DC\u05D9\u05D4"}`).join("; ")}). \u05D1\u05E0\u05D9\u05EA\u05D9 \u05DB\u05DC \u05D0\u05D7\u05EA \u05DB\u05E8\u05E6\u05E4\u05D4 \u05E0\u05E4\u05E8\u05D3\u05EA \u05E2\u05DD \u05DE\u05E2\u05E7\u05D4. \u05D4\u05DF \u05DC\u05D0 \u05E0\u05E1\u05E4\u05E8\u05D5\u05EA \u05D1\u05E9\u05D8\u05D7 \u05D4\u05D3\u05D9\u05E8\u05D4.`]:[],...t.garden?["\u05D7\u05E6\u05E8: \u05DE\u05E6\u05D0\u05EA\u05D9 \u05E9\u05D8\u05D7 \u05D2\u05D3\u05D5\u05DC \u05E9\u05DE\u05E6\u05D5\u05D9\u05E8 \u05D1\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E7\u05D8\u05E0\u05D5\u05EA. \u05D4\u05D5\u05D0 \u05DC\u05D0 \u05E0\u05D7\u05E9\u05D1 \u05E8\u05E6\u05E4\u05D4, \u05D5\u05D2\u05D3\u05E8 \u05DE\u05E0\u05D5\u05EA\u05E7\u05EA \u05DE\u05D4\u05D1\u05D9\u05EA \u05E9\u05E2\u05D5\u05DE\u05D3\u05EA \u05DC\u05D9\u05D3\u05D5 \u05DC\u05D0 \u05E0\u05D7\u05E9\u05D1\u05EA \u05E7\u05D9\u05E8."]:[],`\u05E6\u05D9\u05D5\u05DF \u05DB\u05DC\u05DC\u05D9: ${a(t.quality)} \u05DE\u05D4\u05DE\u05DC\u05D1\u05DF \u05E9\u05E1\u05D1\u05D9\u05D1 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05D4\u05D5\u05D0 \u05E8\u05E6\u05E4\u05D4. \u05DE\u05EA\u05D7\u05EA \u05DC-25% \u05D4\u05E2\u05DE\u05D5\u05D3 \u05DE\u05D5\u05D5\u05EA\u05E8.`,`\u05DC\u05D0 \u05E0\u05D1\u05D3\u05E7: ${(t.roomLabels||[]).length?"\u05E9\u05DE\u05D5\u05EA \u05D7\u05D3\u05E8\u05D9\u05DD \u05E9\u05DC\u05D0 \u05DB\u05EA\u05D5\u05D1\u05D9\u05DD \u05DB\u05D8\u05E7\u05E1\u05D8":"\u05E9\u05DE\u05D5\u05EA \u05D7\u05D3\u05E8\u05D9\u05DD"}${t.words&&t.words.length>=3?"":", \u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05DB\u05EA\u05D5\u05D1\u05D9\u05DD \u05DC\u05D0\u05D5\u05E8\u05DA (\u05DE\u05E1\u05D5\u05D1\u05D1\u05D9\u05DD)"}. \u05E7\u05D9\u05E8 \u05D1\u05E7\u05D5 \u05D1\u05D5\u05D3\u05D3 \u05E0\u05DE\u05E6\u05D0 \u05E8\u05E7 \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D9\u05E9\u05E8, \u05D1\u05D0\u05D5\u05E8\u05DA \u05DE\u05D8\u05E8 \u05DC\u05E4\u05D7\u05D5\u05EA, \u05D5\u05E0\u05D5\u05D2\u05E2 \u05D1\u05E7\u05D9\u05E8\u05D5\u05EA \u05D1\u05E9\u05E0\u05D9 \u05E7\u05E6\u05D5\u05EA\u05D9\u05D5.`].join(`
`)}function F1(i){let t=i.dims||{},e=t.ms?` (${(t.ms/1e3).toFixed(1)} \u05E9\u05E0\u05D9\u05D5\u05EA)`:"";if(!t.state)return"\u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA: \u05DC\u05D0 \u05E0\u05E7\u05E8\u05D0\u05D5 (\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4).";if(t.state==="reading")return"\u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA: \u05E2\u05D5\u05D3 \u05E7\u05D5\u05E8\u05D0\u2026";if(t.state==="error")return`\u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA: \u05D4\u05E7\u05E8\u05D9\u05D0\u05D4 \u05E0\u05DB\u05E9\u05DC\u05D4 (${t.why}). \u05E0\u05E9\u05D0\u05E8\u05EA\u05D9 \u05E2\u05DD \u05D4\u05D4\u05E2\u05E8\u05DB\u05D4.`;let n=t.source==="pdf"?`\u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA: \u05E7\u05E8\u05D0\u05EA\u05D9 ${t.nums} \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05D4\u05D8\u05E7\u05E1\u05D8 \u05E9\u05D1\u05E7\u05D5\u05D1\u05E5 \u05D4-PDF (\u05DE\u05D3\u05D5\u05D9\u05E7, \u05D1\u05DC\u05D9 \u05DC\u05E0\u05D7\u05E9 \u05DE\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4, \u05DB\u05D5\u05DC\u05DC \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DC\u05D0\u05D5\u05E8\u05DA), \u05DC-${t.lines} \u05DE\u05D4\u05DD \u05DE\u05E6\u05D0\u05EA\u05D9 \u05E7\u05D5 \u05DE\u05D9\u05D3\u05D4 \u05E2\u05DD \u05E1\u05D9\u05DE\u05E0\u05D9 \u05E7\u05E6\u05D4`:`\u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA: \u05D6\u05D9\u05D4\u05D9\u05EA\u05D9 ${t.nums} \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD, \u05DC-${t.lines} \u05DE\u05D4\u05DD \u05DE\u05E6\u05D0\u05EA\u05D9 \u05E7\u05D5 \u05DE\u05D9\u05D3\u05D4 \u05E2\u05DD \u05E1\u05D9\u05DE\u05E0\u05D9 \u05E7\u05E6\u05D4`;return t.state==="ok"?`${n}, \u05D5-${t.used} \u05DE\u05E1\u05DB\u05D9\u05DE\u05D9\u05DD \u05D1\u05D9\u05E0\u05D9\u05D4\u05DD: \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(3)} \u05E1"\u05DE. \u05DC\u05E4\u05D9 \u05D6\u05D4 \u05E7\u05D1\u05E2\u05EA\u05D9 \u05D0\u05EA \u05D4\u05D2\u05D5\u05D3\u05DC${e}.`:t.state==="odd"?`${n}. \u05D9\u05E6\u05D0 \u05E4\u05D9\u05E7\u05E1\u05DC = ${t.cmPerPx.toFixed(3)} \u05E1"\u05DE, \u05E8\u05D7\u05D5\u05E7 \u05DE\u05D3\u05D9 \u05DE\u05D4\u05D4\u05E2\u05E8\u05DB\u05D4, \u05D0\u05D6 \u05DC\u05D0 \u05D4\u05E9\u05EA\u05DE\u05E9\u05EA\u05D9 \u05D1\u05D6\u05D4${e}.`:`${n}. ${t.why||"\u05DC\u05D0 \u05DE\u05E1\u05E4\u05D9\u05E7 \u05DE\u05E1\u05DB\u05D9\u05DE\u05D9\u05DD"}, \u05D0\u05D6 \u05E0\u05E9\u05D0\u05E8\u05EA\u05D9 \u05E2\u05DD \u05D4\u05D4\u05E2\u05E8\u05DB\u05D4${e}.`}async function B1(){return _i||(_i=await import(new URL("pdf/pdf.js",import.meta.url).href),_i.GlobalWorkerOptions.workerSrc=new URL("pdf/pdf.worker.js",import.meta.url).href),_i}async function hm(i,t){let e=await Yn.getPage(i),n=e.getViewport({scale:1}),s=e.getViewport({scale:t/Math.max(n.width,n.height)}),r=document.createElement("canvas");r.width=Math.round(s.width),r.height=Math.round(s.height);let o=r.getContext("2d",{willReadFrequently:!0});return o.fillStyle="#fff",o.fillRect(0,0,r.width,r.height),await e.render({canvasContext:o,viewport:s}).promise,{c:r,page:e,vp:s}}async function z1(i,t){let e=await i.getTextContent(),n=[],s=[],r=[],o=[],a=k1(e.items,t);for(let l of e.items){let u=Wu(l.str);if(u){let M=_i.Util.transform(t.transform,l.transform),S=Math.hypot(M[2],M[3]);M[0]>0&&o.push({...u,cx:M[4]+((l.width||0)*t.scale||l.str.length*S*.5)/2,cy:M[5]-S*.36})}if(/[\u05D0-\u05EA]/.test(l.str||"")){let M=_i.Util.transform(t.transform,l.transform),S=Math.hypot(M[2],M[3]),E=Math.hypot(M[0],M[1]);S&&E&&Math.abs(M[0]/E)>.95&&r.push({str:l.str.trim(),x0:M[4],x1:M[4]+((l.width||0)*t.scale||l.str.length*S*.5),y:M[5],fh:S});continue}let f=(l.str||"").replace(/\s+/g,""),d=/^(\d{2,3})\/(\d{2,3})(?:[-/]\d{2,3})?$/.exec(f);if(d){let M=_i.Util.transform(t.transform,l.transform),S=Math.hypot(M[2],M[3]),E=(l.width||0)*t.scale||f.length*S*.55;s.push({cx:M[4]+E/2,cy:M[5]-S*.36,w:+d[1],d:+d[2]});continue}if(!f||!/^[\d.,]+$/.test(f))continue;let g=_i.Util.transform(t.transform,l.transform),x=Math.hypot(g[2],g[3]),p=Math.hypot(g[0],g[1]);if(!x||!p)continue;let m=g[0]/p,_=g[1]/p,y=(l.width||0)*t.scale||f.length*x*.55;Math.abs(m)<.95&&Math.abs(_)<.95||n.push({str:f,ox:g[4],oy:g[5],dx:m,dy:_,len:y,fh:x})}n.sort((l,u)=>Math.abs(l.dx)>.5?l.oy-u.oy||l.ox-u.ox:l.ox-u.ox||l.oy-u.oy);let c=[];for(let l of n){let u=c[c.length-1];if(u&&u.dx===l.dx&&u.dy===l.dy&&Math.abs(u.fh-l.fh)<.2*l.fh){let f=u.ox+u.dx*u.len,d=u.oy+u.dy*u.len,g=(l.ox-f)*l.dx+(l.oy-d)*l.dy,x=Math.abs((l.ox-f)*l.dy-(l.oy-d)*l.dx);if(g>-.3*l.fh&&g<.35*l.fh&&x<.25*l.fh){u.str+=l.str,u.len=g+l.len+u.len;continue}}c.push({...l})}let h=[];for(let l of c){let u=l.str.replace(",",".");if(/^\d{1,2}\.\d{2}$/.test(u)&&(u=String(Math.round(+u*100))),!/^\d{2,4}$/.test(u))continue;let f=l.dy,d=-l.dx,g=.72*l.fh,x=[l.ox,l.ox+l.dx*l.len,l.ox+f*g,l.ox+l.dx*l.len+f*g],p=[l.oy,l.oy+l.dy*l.len,l.oy+d*g,l.oy+l.dy*l.len+d*g];h.push({t:u,c:100,vertical:Math.abs(l.dy)>.5,x0:Math.round(Math.min(...x)),x1:Math.round(Math.max(...x)),y0:Math.round(Math.min(...p)),y1:Math.round(Math.max(...p))})}return{words:h,furn:s,rooms:V1(r),area:a,sizes:s.filter(l=>Math.min(l.w,l.d)<100).length>2?[]:o}}function k1(i,t){let e=[],n=i.filter(r=>(r.str||"").trim()).map(r=>{let o=_i.Util.transform(t.transform,r.transform),a=Math.hypot(o[2],o[3]);return{str:r.str.trim(),x0:o[4],x1:o[4]+((r.width||0)*t.scale||r.str.length*a*.5),y:o[5],fh:a}}).sort((r,o)=>r.x0-o.x0);for(let r of n){let o=e.find(a=>Math.abs(a.y-r.y)<.3*r.fh&&Math.abs(a.fh-r.fh)<.3*r.fh&&r.x0-a.x1<1.5*r.fh);o?(o.t+=" "+r.str,o.x1=Math.max(o.x1,r.x1)):e.push({y:r.y,fh:r.fh,x1:r.x1,t:r.str})}let s=new Set;for(let{t:r}of e){let o=r.replace(/\s/g,"");if(!/שטחה?דירה|הריד(?:ה)?חטש/.test(o)&&!(/שטח/.test(o)&&/דירה/.test(o)&&o.length<24))continue;let a=(r.match(/\d+(?:\.\d+)?/g)||[]).map(Number).filter(c=>c>=25&&c<=400);a.length===1&&s.add(a[0])}return s.size===1?[...s][0]:0}function V1(i){i.sort((a,c)=>a.y-c.y||a.x0-c.x0);let t=[];for(let a of i){let c=t.find(h=>Math.abs(h.y-a.y)<.3*a.fh&&Math.abs(h.fh-a.fh)<.3*a.fh&&a.x0-h.x1<1.2*a.fh&&h.x0-a.x1<1.2*a.fh);c?(c.parts.push(a),c.x0=Math.min(c.x0,a.x0),c.x1=Math.max(c.x1,a.x1)):t.push({y:a.y,fh:a.fh,x0:a.x0,x1:a.x1,parts:[a]})}let e=a=>a.replace(/[^\u05D0-\u05EA]/g,"").replace(/ם/g,"\u05DE").replace(/ן/g,"\u05E0").replace(/ץ/g,"\u05E6").replace(/ף/g,"\u05E4").replace(/ך/g,"\u05DB"),n=H1.map(e),s=a=>n.some(c=>e(a).includes(c)),r=[];for(let a of t){let c=[...a.parts].sort((f,d)=>d.x0-f.x0).map(f=>f.str).join(" ").replace(/\s+/g," ").trim(),h=[...[...a.parts].sort((f,d)=>f.x0-d.x0).map(f=>f.str).join(" ")].reverse().join("").replace(/\s+/g," ").trim(),l=s(c)?c:s(h)?h:null;if(!l||l.split(" ").length>4)continue;let u=e(l);for(let f of[...n].sort((d,g)=>g.length-d.length))u=u.split(f).join("");u.replace(/חדר|שירות|ו/g,"").length>2||r.push({cx:(a.x0+a.x1)/2,cy:a.y-a.fh*.35,fh:a.fh,name:l.replace(/ממ\s*"?\s*ד/g,'\u05DE\u05DE"\u05D3')})}r.sort((a,c)=>a.cy-c.cy);let o=[];for(let a of r){let c=o.find(h=>a.cy-h.last<1.9*a.fh&&Math.abs(a.cx-h.cx)<3*a.fh);c?(c.lines.push(a.name),c.last=a.cy,c.cy=(c.first+a.cy)/2):o.push({cx:a.cx,cy:a.cy,first:a.cy,last:a.cy,lines:[a.name]})}return o.map(a=>({cx:a.cx,cy:a.cy,name:a.lines.join(`
`)}))}async function G1(i){if(!qn){Ue("\u05E4\u05D5\u05EA\u05D7 \u05D0\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D4-PDF\u2026");try{let t=await B1();Es=!1,Yn=await t.getDocument({data:new Uint8Array(await i.arrayBuffer()),isEvalSupported:!1}).promise}catch{Yn=null,Ue("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D4-PDF. \u05D0\u05DD \u05D4\u05D5\u05D0 \u05E0\u05E2\u05D5\u05DC \u05D1\u05E1\u05D9\u05E1\u05DE\u05D4, \u05E9\u05DE\u05E8\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05D1\u05DC\u05D9 \u05E1\u05D9\u05E1\u05DE\u05D4, \u05D0\u05D5 \u05E6\u05DC\u05DE\u05D5 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA.",!0);return}if(bo=i.name,Ue(""),Yn.numPages===1){Mu([{page:1}]);return}W1()}}async function W1(){let i=Yn.numPages,t=Yn;So.replaceChildren(),document.getElementById("pagesCount").textContent=`\u05D1\u05E7\u05D5\u05D1\u05E5 ${i} \u05E2\u05DE\u05D5\u05D3\u05D9\u05DD.`;let e=[];for(let n=1;n<=i;n++){let s=document.createElement("label");s.className="pg";let r=document.createElement("input");r.type="checkbox",r.value=n;let o=document.createElement("canvas");o.width=180,o.height=128;let a=document.createElement("span");a.textContent=`\u05E2\u05DE\u05D5\u05D3 ${n}`;let c=document.createElement("em");c.textContent="\u05D1\u05D5\u05D3\u05E7\u2026",s.append(r,o,a,c),So.append(s),e.push({box:r,cv:o,tag:c})}su(),wo.showModal(),qi=qi||new Worker("plan-worker.js");for(let n=1;n<=i;n++){if(Yn!==t||!wo.open)return;let{box:s,cv:r,tag:o}=e[n-1],a;try{a=await hm(n,1200),r.width=360,r.height=Math.round(360*a.c.height/a.c.width),r.getContext("2d").drawImage(a.c,0,0,r.width,r.height);let c=a.c.getContext("2d").getImageData(0,0,a.c.width,a.c.height),h=await new Promise((g,x)=>{qi.onmessage=p=>p.data.ok?g(p.data.r):x(new Error(p.data.error)),qi.onerror=x,qi.postMessage({data:c.data,width:c.width,height:c.height},[c.data.buffer])}),l="";try{l=(await(await Yn.getPage(n)).getTextContent()).items.map(g=>g.str).join(" ").replace(/\s+/g," ")}catch{}let f=!/(תכנית|תוכנית)\s*(בניה|בנייה|קומה|קומת|מפלס|דירה|ריהוט|העמדה|חלוקה|אדריכלית)/.test(l)&&/פרטים|פרטי |חזית|חתך|חתכים/.test(l),d=h.walls.length>=8&&h.quality>=.3&&!f;o.textContent=d?"\u05E0\u05E8\u05D0\u05D4 \u05DB\u05DE\u05D5 \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA":f?"\u05D3\u05E3 \u05E4\u05E8\u05D8\u05D9\u05DD \u05D0\u05D5 \u05D7\u05D6\u05D9\u05EA\u05D5\u05EA, \u05DC\u05D0 \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA":"\u05DC\u05D0 \u05E0\u05E8\u05D0\u05D4 \u05DB\u05DE\u05D5 \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA",o.classList.toggle("yes",d),d&&!s.dataset.touched&&(s.checked=!0)}catch{o.textContent="\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7"}su()}}function su(){let i=So.querySelectorAll("input:checked").length,t=document.getElementById("buildPages");t.disabled=!i,t.textContent=i?i===1?"\u05D1\u05E0\u05D9\u05D9\u05EA \u05D4\u05E2\u05DE\u05D5\u05D3 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05D9":`\u05D1\u05E0\u05D9\u05D9\u05EA ${i} \u05D4\u05E7\u05D5\u05DE\u05D5\u05EA \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05D9`:"\u05E1\u05DE\u05E0\u05D5 \u05DC\u05E4\u05D7\u05D5\u05EA \u05E2\u05DE\u05D5\u05D3 \u05D0\u05D7\u05D3"}async function Mu(i){Ve>=0&&um(),Re=i.map(t=>({page:0,img:null,crop:null,...t,st:null,failed:!1})),vu(),Ve=-1;for(let t of me)Ge.remove(t.group);me.length=0,ji(null),await Po(0)}function vu(){Re.forEach((i,t)=>{i.name=Re.length>1?`\u05E7\u05D5\u05DE\u05D4 ${t+1}`:i.page?`\u05E2\u05DE\u05D5\u05D3 ${i.page}`:""})}function dc(i,t,e){let n=Math.max(0,Math.round(i.x)),s=Math.max(0,Math.round(i.y)),r=Math.min(t,Math.round(i.x+i.w)),o=Math.min(e,Math.round(i.y+i.h));return{x:n,y:s,w:Math.max(1,r-n),h:Math.max(1,o-s)}}function um(){let i=Re[Ve];if(!(!i||!q)){i.st={plan:q,cmPerPx:_e,cx:$n,cy:Zn,userScaled:bi,placed:me.splice(0)};for(let t of i.st.placed)Ge.remove(t.group);ji(null)}}async function fm(i){let t,e=[],n=[],s=[],r=0,o=[],a={};if(i.page){let x=await hm(i.page,3800);t=x.c;try{({words:e,furn:n,rooms:s,area:r,sizes:o}=await z1(x.page,x.vp))}catch{}try{a=await X1(x.page,x.c.width)}catch{}}else t=i.img;if(!i.crop)return{src:t,words:e,furn:n,rooms:s,area:r,sizes:o,...a};let{x:c,y:h,w:l,h:u}=i.crop,f=document.createElement("canvas");f.width=l,f.height=u;let d=f.getContext("2d",{willReadFrequently:!0});d.fillStyle="#fff",d.fillRect(0,0,l,u),d.drawImage(t,c,h,l,u,0,0,l,u),e=e.filter(x=>{let p=(x.x0+x.x1)/2,m=(x.y0+x.y1)/2;return p>c&&p<c+l&&m>h&&m<h+u}).map(x=>({...x,x0:x.x0-c,x1:x.x1-c,y0:x.y0-h,y1:x.y1-h}));let g=x=>x.filter(p=>p.cx>c&&p.cx<c+l&&p.cy>h&&p.cy<h+u).map(p=>({...p,cx:p.cx-c,cy:p.cy-h}));return n=g(n),s=g(s),o=g(o),{src:f,words:e,furn:n,rooms:s,sizes:o,...a}}async function X1(i,t){let e=i.getViewport({scale:1}),n=2.54/72,s={cm50:e.width*n*50/t},r=await i.getTextContent(),o=r.items.map(c=>c.str||"").join(" "),a=new Map;for(let c of o.matchAll(/(?:^|[^\d.])1\s*:\s*(\d{2,3})(?![\d.])/g)){let h=+c[1];h>=20&&h<=500&&a.set(h,(a.get(h)||0)+1)}if(a.size){let c=[...a].sort((h,l)=>l[1]-h[1]||h[0]-l[0])[0][0];s.sheet=c,s.cmPerSrc=e.width*n*c/t}return s}async function Po(i){if(qn||i===Ve)return;qn=!0;let t=null;try{let e=Ve;Ve>=0&&um(),Ve=i,Eo();let n=Re[i];if(n.st){({plan:q,cmPerPx:_e,cx:$n,cy:Zn,userScaled:bi}=n.st),me.push(...n.st.placed),n.st=null;for(let g of me)g.group.position.set(g.pos.x*tt,0,g.pos.z*tt),Ge.add(g.group);Co(),yc(),me.forEach(Rs),br(),Ue(""),ru();return}Ue(n.page?`\u05DE\u05E6\u05D9\u05D9\u05E8 \u05D0\u05EA \u05E2\u05DE\u05D5\u05D3 ${n.page}\u2026`:"\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u2026");let{src:s,words:r,furn:o,rooms:a,area:c,sizes:h,cmPerSrc:l,cm50:u,sheet:f}=await fm(n);gu=Re.length>1?`${bo} \xB7 ${n.name}`:bo;let d=await om(s,{words:r,furn:o,rooms:a,area:c,sizes:h,page:n.page,crop:n.crop,split:!n.crop&&!n.whole,cmPerSrc:n.cm||l,byDims:!!n.cm,cm50:u,sheet:f});if(d&&d.split)Ve=-1,t=()=>Y1(i,s,d.split,e,d.cm);else if(!d){if(n.failed=!0,e>=0&&Re[e]&&Re[e].st){let g=uc.textContent;Ve=-1,t=async()=>{await Po(e),Ue(g,!0)}}else Ve=-1;Eo()}ru()}finally{qn=!1}t&&await t()}async function Y1(i,t,e,n,s=0){let r=await pm(t,e),o=Re[i];r?(Re.splice(i,1,...r.map(a=>({page:o.page,img:o.img,crop:a,cm:s,st:null,failed:!1}))),vu()):o.whole=!0,Eo(),await Po(i)}function ru(){let i=Re[Ve];dm.hidden=!i||!!i.crop||!q}function pm(i,t,e){let n=i.naturalWidth||i.width,s=i.naturalHeight||i.height,r=Math.min(1100,innerWidth-64),o=Math.max(240,innerHeight-260),a=Math.min(r/n,o/s,1);En.width=Math.round(n*a),En.height=Math.round(s*a);let c=document.createElement("canvas");c.width=En.width,c.height=En.height;let h=c.getContext("2d");h.fillStyle="#fff",h.fillRect(0,0,c.width,c.height),h.imageSmoothingQuality="high",h.drawImage(i,0,0,c.width,c.height);let l=t.map(p=>({...p})),u=t.map(p=>({...p})),f=null;document.getElementById("splitText").textContent=e?"\u05D2\u05E8\u05E8\u05D5 \u05E2\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DB\u05D3\u05D9 \u05DC\u05E1\u05DE\u05DF \u05DE\u05E1\u05D2\u05E8\u05EA \u05E1\u05D1\u05D9\u05D1 \u05DB\u05DC \u05E7\u05D5\u05DE\u05D4. \u05D4-\xD7 \u05D1\u05E4\u05D9\u05E0\u05D4 \u05DE\u05D5\u05D7\u05E7 \u05DE\u05E1\u05D2\u05E8\u05EA.":`\u05DE\u05E6\u05D0\u05EA\u05D9 \u05D1\u05E2\u05DE\u05D5\u05D3 ${t.length} \u05EA\u05D5\u05DB\u05E0\u05D9\u05D5\u05EA \u05E0\u05E4\u05E8\u05D3\u05D5\u05EA. \u05DB\u05DC \u05DE\u05E1\u05D2\u05E8\u05EA \u05EA\u05D4\u05D9\u05D4 \u05E7\u05D5\u05DE\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05DE\u05E1\u05D2\u05E8\u05EA (\u05D4-\xD7 \u05D1\u05E4\u05D9\u05E0\u05D4), \u05D0\u05D5 \u05DC\u05D2\u05E8\u05D5\u05E8 \u05E2\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DB\u05D3\u05D9 \u05DC\u05E1\u05DE\u05DF \u05DE\u05E1\u05D2\u05E8\u05EA \u05D7\u05D3\u05E9\u05D4.`;let d=18,g=()=>{let p=En.getContext("2d");p.drawImage(c,0,0),(f?u.concat([f]):u).forEach((M,S)=>{let E=M.x*a,b=M.y*a,H=M.w*a,v=M.h*a;p.fillStyle="rgba(31,111,235,.08)",p.fillRect(E,b,H,v),p.strokeStyle="#1F6FEB",p.lineWidth=2.5,p.strokeRect(E,b,H,v),M!==f&&(p.fillStyle="#1F6FEB",p.fillRect(E+H-64,b,64,24),p.fillStyle="#fff",p.font="600 14px system-ui, sans-serif",p.textAlign="center",p.textBaseline="middle",p.fillText(`\u05E7\u05D5\u05DE\u05D4 ${S+1}`,E+H-32,b+12),p.fillStyle="#B33A3A",p.fillRect(E,b,d+6,d+6),p.fillStyle="#fff",p.font="700 16px system-ui, sans-serif",p.fillText("\xD7",E+(d+6)/2,b+(d+6)/2+1))});let _=u.length,y=document.getElementById("splitOk");y.disabled=!_,y.textContent=_?_===1?"\u05D1\u05E0\u05D9\u05D9\u05EA \u05D4\u05E7\u05D5\u05DE\u05D4 \u05E9\u05D1\u05DE\u05E1\u05D2\u05E8\u05EA":`\u05D1\u05E0\u05D9\u05D9\u05EA ${_} \u05E7\u05D5\u05DE\u05D5\u05EA`:"\u05E1\u05DE\u05E0\u05D5 \u05DC\u05E4\u05D7\u05D5\u05EA \u05DE\u05E1\u05D2\u05E8\u05EA \u05D0\u05D7\u05EA"},x=p=>{let m=En.getBoundingClientRect();return{x:(p.clientX-m.left)*(En.width/m.width)/a,y:(p.clientY-m.top)*(En.height/m.height)/a}};return En.onpointerdown=p=>{let m=x(p),_=d/a+6/a,y=u.findIndex(M=>m.x>=M.x&&m.x<=M.x+_&&m.y>=M.y&&m.y<=M.y+_);if(y>=0){u.splice(y,1),g();return}f={x:m.x,y:m.y,w:0,h:0,x0:m.x,y0:m.y},En.setPointerCapture(p.pointerId)},En.onpointermove=p=>{if(!f)return;let m=x(p);f.x=Math.min(f.x0,m.x),f.y=Math.min(f.y0,m.y),f.w=Math.abs(m.x-f.x0),f.h=Math.abs(m.y-f.y0),g()},En.onpointerup=()=>{f&&(f.w*a>30&&f.h*a>30&&u.push(dc(f,n,s)),f=null,g())},document.getElementById("splitWhole").textContent=e?"\u05D1\u05D9\u05D8\u05D5\u05DC":"\u05DB\u05DC \u05D4\u05E2\u05DE\u05D5\u05D3 \u05D4\u05D5\u05D0 \u05E7\u05D5\u05DE\u05D4 \u05D0\u05D7\u05EA",document.getElementById("splitReset").onclick=()=>{u=l.map(p=>({...p})),g()},g(),cc.showModal(),new Promise(p=>{let m=_=>{cc.onclose=null,cc.close(),p(_)};document.getElementById("splitOk").onclick=()=>m(u.map(_=>dc(_,n,s))),document.getElementById("splitWhole").onclick=()=>m(null),cc.onclose=()=>p(null)})}function Eo(){let i=document.getElementById("floorTabs");i.hidden=Re.length<2,i.replaceChildren(...Re.map((t,e)=>{let n=document.createElement("button");return n.type="button",n.className="chip",n.textContent=t.name+(t.failed?" \u2715":""),n.title=(t.page?`\u05E2\u05DE\u05D5\u05D3 ${t.page} \u05D1\u05E7\u05D5\u05D1\u05E5`:"\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05E9\u05D4\u05D5\u05E2\u05DC\u05EA\u05D4")+(t.crop?", \u05DE\u05E1\u05D2\u05E8\u05EA \u05DE\u05EA\u05D5\u05DA \u05D4\u05E2\u05DE\u05D5\u05D3":"")+(t.failed?": \u05DC\u05D0 \u05D6\u05D5\u05D4\u05D5 \u05D1\u05D5 \u05E7\u05D9\u05E8\u05D5\u05EA":""),n.setAttribute("aria-pressed",e===Ve),n.onclick=()=>Po(e),n}))}function mm(i){let t=i.getContext("2d"),e=i.width/q.width;if(i.height=Math.round(q.height*e),!q.bg||q.bg.gray!==q.gray){let s=new ImageData(q.width,q.height),r=s.data;for(let a=0;a<q.gray.length;a++){let c=180+q.gray[a]*.29;r[a*4]=r[a*4+1]=r[a*4+2]=c,r[a*4+3]=255}let o=document.createElement("canvas");o.width=q.width,o.height=q.height,o.getContext("2d").putImageData(s,0,0),q.bg={gray:q.gray,c:o}}t.imageSmoothingQuality="high",t.drawImage(q.bg.c,0,0,i.width,i.height),t.fillStyle="rgba(150,104,62,.35)";for(let s of q.decks||[])t.beginPath(),s.pts.forEach((r,o)=>o?t.lineTo(r.x*e,r.y*e):t.moveTo(r.x*e,r.y*e)),t.fill();let n=Math.max(1,e*1.2);t.fillStyle="rgba(179,58,58,.85)";for(let s of q.walls)t.fillRect(s.x*e,s.y*e,Math.max(n,s.w*e),Math.max(n,s.h*e));for(let s of q.openings)t.fillStyle=s.kind==="window"?"#2BA7D8":"#E9A23B",t.fillRect(s.x*e,s.y*e,Math.max(n*1.5,s.w*e),Math.max(n*1.5,s.h*e))}function yc(){mm(document.getElementById("preview")),document.getElementById("check").hidden=!1}function bu(i){tn=i===tn?"":i,Qe=null,Ts=null,vr.hidden=!0;for(let t of gm.querySelectorAll("[data-mode]"))t.setAttribute("aria-pressed",t.dataset.mode===tn);Zi.classList.toggle("editing",!!tn),Ao.textContent=xm[tn],q&&Zi.open&&wi()}function wi(){mm(vi);let i=Qe||Ts;if(!i)return;let t=vi.getContext("2d"),e=vi.width/q.width,n=i.a,s=i.b;if(t.strokeStyle=tn==="scale"?"#1F6FD1":"#B33A3A",t.lineWidth=Math.max(2,q.width/500),t.setLineDash(tn==="scale"?[8,5]:[]),t.beginPath(),t.moveTo(n.x*e,n.y*e),t.lineTo(s.x*e,s.y*e),t.stroke(),t.setLineDash([]),tn==="scale"){t.fillStyle="#1F6FD1";for(let r of[n,s])t.beginPath(),t.arc(r.x*e,r.y*e,t.lineWidth*2,0,7),t.fill()}}function wu(i,t){let e=Math.abs(t.x-i.x)>=Math.abs(t.y-i.y);return e?{H:e,c:i.y,s0:Math.min(i.x,t.x),s1:Math.max(i.x,t.x)}:{H:e,c:i.x,s0:Math.min(i.y,t.y),s1:Math.max(i.y,t.y)}}function Su(){_o.push({plan:q,walls:q.walls.map(i=>({...i})),openings:q.openings.map(i=>({...i})),inside:q.inside,edits:q.edits||0}),_o.length>40&&_o.shift(),ou.disabled=!1}function q1(i){let t=_c(),e=r=>r.w*r.h,n=q.openings.filter(r=>cu(r,i,t)).sort((r,o)=>e(r)-e(o))[0],s=!n&&q.walls.filter(r=>cu(r,i,t)).sort((r,o)=>e(r)-e(o))[0];!n&&!s||(Su(),n?q.openings.splice(q.openings.indexOf(n),1):q.walls.splice(q.walls.indexOf(s),1),Mc(!0))}function $1(i,t){let e=wu(i,t),n=Math.max(3,q.thin||3),s=_c();for(let r of q.walls){if(r.dir==="h"!==e.H)continue;let o=e.H?r.y+r.h/2:r.x+r.w/2,a=e.H?r.x:r.y,c=e.H?r.x+r.w:r.y+r.h;if(Math.abs(o-e.c)<s&&c>e.s0-s&&a<e.s1+s){e.c=o;break}}for(let r of["s0","s1"]){let o=null;for(let a of q.walls){let c=e.H?a.y:a.x,h=e.H?a.y+a.h:a.x+a.w;if(e.c<c-s||e.c>h+s)continue;let l=e.H?a.x:a.y,u=e.H?a.x+a.w:a.y+a.h;for(let f of[l,u]){let d=Math.abs(f-e[r]);d<2.5*s&&(!o||d<o.d)&&(o={d,v:f})}}o&&(e[r]=o.v)}e.s1-e.s0<2||(Su(),q.walls.push(e.H?{x:e.s0,y:e.c-n/2,w:e.s1-e.s0,h:n,dir:"h",user:!0}:{x:e.c-n/2,y:e.s0,w:n,h:e.s1-e.s0,dir:"v",user:!0}),Mc(!0))}function Z1(i,t){let e=wu(i,t),n=_c(),s=e.H?{x:(e.s0+e.s1)/2,y:e.c}:{x:e.c,y:(e.s0+e.s1)/2},r=q.walls.filter(d=>d.dir==="h"===e.H&&cu(d,s,n)).sort((d,g)=>d.w*d.h-g.w*g.h)[0];if(!r){Ao.textContent="\u05DC\u05D0 \u05DE\u05E6\u05D0\u05EA\u05D9 \u05E7\u05D9\u05E8 \u05D1\u05DE\u05E7\u05D5\u05DD \u05D4\u05D6\u05D4. \u05D2\u05E8\u05E8\u05D5 \u05D1\u05D3\u05D9\u05D5\u05E7 \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05E7\u05D9\u05E8 \u05D4\u05D0\u05D3\u05D5\u05DD.";return}let o=e.H?r.x:r.y,a=e.H?r.x+r.w:r.y+r.h,c=Math.max(o,e.s0),h=Math.min(a,e.s1);if(h-c<2)return;Su();let l=(d,g)=>e.H?{...r,x:d,w:g-d}:{...r,y:d,h:g-d},u=q.walls.indexOf(r),f=[];c-o>=2&&f.push(l(o,c)),a-h>=2&&f.push(l(h,a)),q.walls.splice(u,1,...f),q.openings.push({...l(c,h),kind:"door",user:!0}),Mc(!0)}function Mc(i){if(i&&(q.edits=(q.edits||0)+1),q.walls.length){let t=Lp(q.walls,q.openings,{w:q.width,h:q.height,thin:q.thin,thick:q.thick,cmPerPx:_e,yard:q.yard,sky:q.sky});q.inside={cell:t.cell,cols:t.cols,rows:t.rows,bits:t.ins},q.floorMode=t.floorMode;let e=xc(q.walls),n=($n-e.cx)*_e,s=(Zn-e.cy)*_e;$n=e.cx,Zn=e.cy,q.bw=e.bw,q.bh=e.bh;for(let r of me)r.pos.x+=n,r.pos.z+=s,r.group.position.set(r.pos.x*tt,0,r.pos.z*tt)}Co(),me.forEach(Rs),yc(),wi(),Ao.textContent=xm[tn]}function pc(i){return i.sizes[i.sizeIdx]}function K1(i){let t=pc(i);return Math.round(i.rot/(Math.PI/2))%2!==0?[t.d/2,t.w/2]:[t.w/2,t.d/2]}function yr(i,t,e){let[n,s]=K1(i),r=.5;return pu.some(o=>t+n-r>o.x0&&t-n+r<o.x1&&e+s-r>o.z0&&e-s+r<o.z1)}function Xp(i,t){if(!q)return!0;let e=i/_e+$n,n=t/_e+Zn,{cell:s,cols:r,rows:o,bits:a}=q.inside,c=Math.floor(e/s),h=Math.floor(n/s);return!!(c>=0&&h>=0&&c<r&&h<o&&a[h*r+c])||(q.decks||[]).some(l=>sm(l.pts,e,n))}function j1(i,t,e){if(!yr(i,t,e))return{x:t,z:e};let n=Xp(t,e);for(let s=10;s<=400;s+=10)for(let r=0;r<16;r++){let o=r/16*Math.PI*2,a=t+Math.cos(o)*s,c=e+Math.sin(o)*s;if(!yr(i,a,c)&&(!n||Xp(a,c)))return{x:a,z:c}}return{x:t,z:e}}function lu(i,t,e){i.pos.x=t,i.pos.z=e,i.group.position.set(t*tt,0,e*tt)}function Rs(i){let t=j1(i,i.pos.x,i.pos.z);lu(i,t.x,t.z)}function _m(i){i.group&&Ge.remove(i.group);let t=pc(i),e=Ap[i.it.k](t,nc(i.it.col,!1));if(i.real=!1,i.it.glb){let n=i.it.id+":"+i.sizeIdx;i.want=n,ic(i.it.glb).then(s=>{if(!s||i.want!==n||!i.group||!me.includes(i))return;let r=sc(s,pc(i));r.position.copy(i.group.position),r.rotation.y=i.rot,r.userData.slot=i,Ge.remove(i.group),i.group=r,Ge.add(r),i.real=!0,hu()})}e.position.set(i.pos.x*tt,0,i.pos.z*tt),e.rotation.y=i.rot,e.userData.slot=i,i.group=e,Ge.add(e),hu()}function J1(i){return i.length<2?0:i.map((e,n)=>[e.w*e.d,n]).sort((e,n)=>n[0]-e[0])[1][1]}function Mm(i,t,e){let n=Dn.target,s={it:i,sizes:u1(i),sizeIdx:0,pos:{x:t??n.x/tt,z:e??n.z/tt},rot:0,group:null};s.sizeIdx=J1(s.sizes),q&&(s.pos.x=je.clamp(s.pos.x,te.x0+40,te.x1-40),s.pos.z=je.clamp(s.pos.z,te.z0+40,te.z1-40)),me.push(s),_m(s),Rs(s),ji(s)}function Q1(i){To=i,document.body.classList.add("placing"),Ue(`\u05DC\u05D7\u05E6\u05D5 \u05D1\u05DE\u05E7\u05D5\u05DD \u05D1\u05D3\u05D9\u05E8\u05D4 \u05E9\u05D1\u05D5 \u05DC\u05E9\u05D9\u05DD \u05D0\u05EA \u05D3\u05D2\u05DD ${i.m}. \u05D1\u05D9\u05D8\u05D5\u05DC: Esc`)}function vm(){To=null,document.body.classList.remove("placing"),Ue("")}function hu(){for(let i of me)i.group&&i.group.traverse(t=>{t.isMesh&&t.material.emissive&&t.material.emissive.set(i===Ki?"#2a1d06":"#000000")})}function ji(i){Ki=i,hu(),bm(),i&&bs.scrollIntoView({block:"nearest",behavior:"smooth"})}function bm(){if(!Ki){bs.hidden=!0;return}let i=Ki,t=i.it,e=pc(i);bs.hidden=!1,bs.innerHTML=`
    <img class="photo" src="../img/t/${t.id}.webp" alt="">
    <h2>${Mo(t.m)}</h2>
    <p class="cat">${Mo(_r.cats[t.c])}</p>
    <p class="shape">${i.real?"\u05D1\u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3: \u05D3\u05D2\u05DD \u05E9\u05E0\u05D1\u05E0\u05D4 \u05DE\u05EA\u05DE\u05D5\u05E0\u05EA \u05D4\u05DE\u05D5\u05E6\u05E8, \u05D1\u05DE\u05D9\u05D3\u05D5\u05EA \u05D4\u05DE\u05D3\u05D5\u05D9\u05E7\u05D5\u05EA":"\u05D1\u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3: \u05E6\u05D5\u05E8\u05D4 \u05DB\u05DC\u05DC\u05D9\u05EA \u05D1\u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05DC \u05D4\u05D3\u05D2\u05DD"}</p>
    ${e.approx?'<p class="approx">\u05DC\u05D3\u05D2\u05DD \u05D4\u05D6\u05D4 \u05D0\u05D9\u05DF \u05DE\u05D9\u05D3\u05D5\u05EA \u05D1\u05E7\u05D8\u05DC\u05D5\u05D2, \u05D5\u05DC\u05DB\u05DF \u05D4\u05D5\u05D0 \u05DE\u05D5\u05E6\u05D2 \u05D1\u05DE\u05D9\u05D3\u05D4 \u05DE\u05E9\u05D5\u05E2\u05E8\u05EA.</p>':""}
    ${i.sizes.length>1||!e.approx?`<div class="sizes" role="group" aria-label="\u05DE\u05D9\u05D3\u05D5\u05EA">${i.sizes.map((n,s)=>`<button type="button" data-size="${s}" aria-pressed="${s===i.sizeIdx}">${n.w}\xD7${n.d}\xD7${n.h}</button>`).join("")}</div>`:""}
    <div class="row">
      <button class="btn" type="button" id="rotate">\u05E1\u05D9\u05D1\u05D5\u05D1 90\xB0</button>
      <button class="btn" type="button" id="remove">\u05D4\u05E1\u05E8\u05D4</button>
    </div>
    <div class="row"><a class="btn primary linkbtn" href="../p/${t.id}.html" target="_blank" rel="noopener">\u05DC\u05D3\u05E3 \u05D4\u05D3\u05D2\u05DD</a></div>`,bs.querySelectorAll("[data-size]").forEach(n=>n.onclick=()=>{i.sizeIdx=+n.dataset.size,_m(i),Rs(i),bm()}),bs.querySelector("#rotate").onclick=()=>wm(i),bs.querySelector("#remove").onclick=()=>Sm(i)}function wm(i){i.rot+=Math.PI/2,i.group.rotation.y=i.rot,Rs(i)}function Sm(i){Ge.remove(i.group),me.splice(me.indexOf(i),1),ji(null)}function vc(){let i=+Eu.value,t=Au.value.trim().toLowerCase(),e=gc.filter(n=>t?n.m.toLowerCase().includes(t):n.c===i);Em.innerHTML=e.slice(0,Mr).map(n=>`<button type="button" data-id="${n.id}" aria-label="${Mo(n.m)}"><img loading="lazy" src="../img/t/${n.id}.webp" alt=""><span>${Mo(n.m)}</span></button>`).join(""),uu.hidden=e.length<=Mr,uu.textContent=`\u05E2\u05D5\u05D3 ${Math.min(30,e.length-Mr)} \u05D3\u05D2\u05DE\u05D9\u05DD`}function mc(i){let t=Te.domElement.getBoundingClientRect();Yp.set((i.clientX-t.left)/t.width*2-1,-((i.clientY-t.top)/t.height)*2+1),Ro.setFromCamera(Yp,Mi);let e=Ro.intersectObjects(me.map(s=>s.group),!0);if(!e.length)return null;let n=e[0].object;for(;n&&!n.userData.slot;)n=n.parent;return n&&n.userData.slot}function br(){let i=Math.tan(je.degToRad(Mi.fov/2)),t=(te.x0+te.x1)/2*tt,e=(te.z0+te.z1)/2*tt;Dn.target.set(t,0,e);let n=go?new L(0,1,1e-4).normalize():new L(.28,.82,.62).normalize(),s=new L(0,1,0).cross(n).normalize(),r=n.clone().cross(s),o=0;for(let a of[te.x0,te.x1])for(let c of[te.z0,te.z1])for(let h of[0,qp]){let l=new L(a*tt-t,h*tt,c*tt-e),u=l.dot(r);o=Math.max(o,l.dot(n)+Math.max(Math.abs(l.dot(s))/(i*Mi.aspect*.93),Math.abs(u)/(i*(u>0?.78:.9))))}Mi.position.copy(n.multiplyScalar(o)).add(Dn.target),Dn.update()}function Am(){let i=fu.getBoundingClientRect();Te.setSize(i.width,i.height),Mi.aspect=i.width/i.height,Mi.updateProjectionMatrix()}var _r,gc,Mo,u1,fu,Te,Ge,f1,Mi,Dn,Wn,Xn,q,_e,$n,Zn,Ss,xo,$i,du,qp,ws,d1,vo,$p,iu,p1,Je,Kp,jp,m1,g1,hc,em,nm,Tn,pu,te,y1,_1,Vp,fo,po,b1,nu,w1,uc,A1,T1,Ms,Gp,qn,gu,bo,Es,P1,am,vs,bi,yo,I1,_i,Yn,Re,Ve,H1,wo,So,qi,dm,cc,En,Zi,vi,tn,Qe,Ts,_o,gm,ou,Ao,vr,au,xm,ym,_c,cu,me,To,Ki,bs,Eu,Au,Em,uu,Mr,Ro,Yp,Tu,An,yi,go,Tm=Ne(async()=>{Nc();Vn();_h();Mh();Qh();rc();Up();kp();_r=await fetch("catalog.json").then(i=>i.json()),gc=_r.items,Mo=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),u1=i=>i.s?i.s.map(([t,e,n,s,r])=>({w:t,d:e,h:n,label:s,round:!!r})):[{w:_r.default[i.k][0],d:_r.default[i.k][1],h:_r.default[i.k][2],label:"",approx:!0}],fu=document.getElementById("view"),Te=new fs({antialias:!0});Te.setPixelRatio(Math.min(devicePixelRatio,2));Te.shadowMap.enabled=!0;Te.shadowMap.type=ro;Te.toneMapping=oo;Te.toneMappingExposure=1.05;fu.appendChild(Te.domElement);Ge=new zi;Ge.background=new At("#8E8880");f1=new Bi(Te);Ge.environment=f1.fromScene(new mr,.04).texture;Mi=new ye(40,1,.05,200),Dn=new dr(Mi,Te.domElement);Dn.enableDamping=!0;Dn.maxPolarAngle=Math.PI*.49;Dn.minDistance=1.5;Dn.maxDistance=60;Ge.add(new lr("#ffffff","#b9ada0",.65));Wn=new Gi("#fff6ea",1.4);Wn.castShadow=!0;Wn.shadow.mapSize.set(2048,2048);Wn.shadow.bias=-4e-4;Wn.shadow.radius=4;Ge.add(Wn,Wn.target);Xn=new se;Ge.add(Xn);q=null,_e=1,$n=0,Zn=0,Ss=1e3,xo=800,$i=!1,du=260,qp=110,ws=210,d1=90,vo=new Jt({color:"#F4F3EF",roughness:.95}),$p=new Jt({color:"#3A3632",roughness:.9}),iu=new Jt({color:"#BFD9E6",roughness:.1,transparent:!0,opacity:.35}),p1=new Jt({color:"#7E786F",roughness:1});Je=(i,t)=>i+Math.random()*(t-i);Kp=[{name:"\u05D0\u05DC\u05D5\u05DF \u05D1\u05D4\u05D9\u05E8",make:()=>Gn,rough:.62},{name:"\u05D0\u05DC\u05D5\u05DF \u05D8\u05D1\u05E2\u05D9",make:()=>lc([176,132,88],"90,60,35"),rough:.6},{name:"\u05D0\u05D2\u05D5\u05D6 \u05DB\u05D4\u05D4",make:()=>lc([104,72,48],"40,25,15"),rough:.55},{name:"\u05D0\u05DC\u05D5\u05DF \u05D0\u05E4\u05D5\u05E8",make:()=>lc([168,160,150],"70,65,60"),rough:.6},{name:"\u05D0\u05E8\u05D9\u05D7 \u05DC\u05D1\u05DF 60",make:()=>mo(60,[236,233,227],"#c9c3ba"),rough:.35},{name:"\u05D0\u05E8\u05D9\u05D7 \u05D0\u05E4\u05D5\u05E8 80",make:()=>mo(80,[178,176,171],"#8f8c86"),rough:.4},{name:"\u05D0\u05E8\u05D9\u05D7 \u05D1\u05D6\u05F3 60",make:()=>mo(60,[214,199,176],"#b3a48c"),rough:.4},{name:"\u05E9\u05D9\u05E9 \u05DC\u05D1\u05DF",make:()=>mo(80,[242,240,236],"#d8d4cd",!0),rough:.18}],jp=[{name:"\u05DC\u05D1\u05DF",hex:"#F4F3EF"},{name:"\u05E9\u05DE\u05E0\u05EA",hex:"#EFE6D6"},{name:"\u05D0\u05E4\u05D5\u05E8 \u05D1\u05D4\u05D9\u05E8",hex:"#D9D9D6"},{name:"\u05D9\u05E8\u05D5\u05E7 \u05DE\u05E8\u05D5\u05D5\u05D4",hex:"#B9C4AE"},{name:"\u05DB\u05D7\u05D5\u05DC \u05E2\u05DE\u05D5\u05DD",hex:"#AFC1CF"},{name:"\u05D1\u05D6\u05F3 \u05D7\u05DD",hex:"#D8C3A5"},{name:"\u05D8\u05E8\u05E7\u05D5\u05D8\u05D4",hex:"#C98B6B"},{name:"\u05D0\u05E0\u05EA\u05E8\u05E6\u05D9\u05D8",hex:"#4A4C4F"}],m1=0,g1=0,hc=new Jt({map:Gn,roughness:.62});document.getElementById("floors").append(...Kp.map((i,t)=>tm(i.name,()=>Jp(t),e=>{i.tex=i.tex||i.make();let n=i.tex.userData.preview||i.tex.image,s=document.createElement("canvas");s.width=s.height=96,s.getContext("2d").drawImage(n,0,0,512*(i.tex===Gn?.6:1),512*(i.tex===Gn?.6:1),0,0,96,96),e.style.backgroundImage=`url(${s.toDataURL()})`})));em=document.getElementById("style"),nm=document.getElementById("styleToggle");nm.onclick=()=>im(em.hidden);document.getElementById("styleClose").onclick=()=>im(!1);document.getElementById("paints").append(...jp.map((i,t)=>tm(i.name,()=>Qp(t),e=>{e.style.backgroundColor=i.hex})));Tn=(i,t)=>({x:(i-$n)*_e,z:(t-Zn)*_e});pu=[];te={x0:-500,z0:-400,x1:500,z1:400},y1=new Jt({map:lc([150,116,84],"70,48,30"),roughness:.8}),_1=new Jt({map:mo(60,[206,200,190],"#a49c90"),roughness:.75}),Vp=new Jt({color:"#4A4C4F",roughness:.5,metalness:.3}),fo=105;po=new Jt({color:"#F7F7F5",roughness:.5}),b1=new Jt({color:"#B8946A",roughness:.7}),nu=new Jt({color:"#8C6A48",roughness:.7}),w1=new Jt({color:"#D9D3C7",roughness:.8});uc=document.getElementById("status"),A1=document.getElementById("empty");T1=1800,Ms=null,Gp=Promise.resolve();qn=!1,gu="",bo="";Es=!1;P1=.87,am=(i,t)=>i.inside.bits.reduce((e,n)=>e+n,0)*(i.inside.cell*t/100)**2;vs=null,bi=!1,yo=new Map,I1=0;document.getElementById("copyReport").onclick=async i=>{let t=document.getElementById("report").textContent,e=i.currentTarget;try{await navigator.clipboard.writeText(t),e.textContent="\u05D4\u05D5\u05E2\u05EA\u05E7 \u2713"}catch{getSelection().selectAllChildren(document.getElementById("report")),e.textContent="\u05E1\u05DE\u05E0\u05EA\u05D9, \u05D4\u05E2\u05EA\u05D9\u05E7\u05D5 \u05E2\u05DD Ctrl+C"}setTimeout(()=>{e.textContent="\u05D4\u05E2\u05EA\u05E7\u05EA \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD"},2500)};document.getElementById("aptW").onchange=i=>{if(!q)return;let t=Math.min(60,Math.max(3,+i.target.value||0));bi=!0,_u(t*100/Ss)};document.getElementById("planFile").onchange=i=>{let t=i.target.files[0];t&&(i.target.value="",t.type==="application/pdf"||/\.pdf$/i.test(t.name)?G1(t):xu(URL.createObjectURL(t),t.name))};document.getElementById("demoPlan").onclick=()=>xu("samples/plan-demo.png");_i=null,Yn=null,Re=[],Ve=-1;H1=["\u05D7\u05D3\u05E8\u05E9\u05D9\u05E0\u05D4\u05D4\u05D5\u05E8\u05D9\u05DD","\u05D7\u05D3\u05E8\u05D4\u05D5\u05E8\u05D9\u05DD","\u05D9\u05D7\u05D9\u05D3\u05EA\u05D4\u05D5\u05E8\u05D9\u05DD","\u05D7\u05D3\u05E8\u05E9\u05D9\u05E0\u05D4","\u05DE\u05DE\u05D3","\u05E1\u05DC\u05D5\u05DF","\u05DE\u05D8\u05D1\u05D7","\u05E4\u05D9\u05E0\u05EA\u05D0\u05D5\u05DB\u05DC","\u05D7\u05D3\u05E8\u05E8\u05D7\u05E6\u05D4","\u05D0\u05DE\u05D1\u05D8\u05D9\u05D4","\u05DE\u05E7\u05DC\u05D7\u05EA","\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD","\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05D0\u05D5\u05E8\u05D7\u05D9\u05DD","\u05DE\u05E8\u05E4\u05E1\u05EA","\u05DE\u05D1\u05D5\u05D0\u05D4","\u05DB\u05E0\u05D9\u05E1\u05D4","\u05D7\u05D3\u05E8\u05E2\u05D1\u05D5\u05D3\u05D4","\u05D7\u05D3\u05E8\u05DE\u05E9\u05D7\u05E7\u05D9\u05DD","\u05D7\u05D3\u05E8\u05D0\u05E8\u05D5\u05E0\u05D5\u05EA","\u05DE\u05D7\u05E1\u05DF","\u05DB\u05D1\u05D9\u05E1\u05D4","\u05D7\u05D3\u05E8\u05D9\u05DC\u05D3\u05D9\u05DD","\u05E4\u05E8\u05D5\u05D6\u05D3\u05D5\u05E8"];wo=document.getElementById("pages"),So=document.getElementById("pageGrid"),qi=null;So.addEventListener("change",i=>{i.target.dataset.touched="1",su()});document.getElementById("buildPages").onclick=()=>{let i=[...So.querySelectorAll("input:checked")].map(t=>+t.value);wo.close(),i.length&&Mu(i.map(t=>({page:t})))};document.getElementById("cancelPages").onclick=()=>wo.close();wo.addEventListener("close",()=>{qi&&(qi.terminate(),qi=null)});dm=document.getElementById("splitBtn");dm.onclick=async()=>{let i=Re[Ve];if(!i||i.crop||qn||!q)return;qn=!0;let t;try{Ue("\u05DE\u05DB\u05D9\u05DF \u05D0\u05EA \u05D4\u05E2\u05DE\u05D5\u05D3\u2026"),{src:t}=await fm(i),Ue("")}finally{qn=!1}let e=t.naturalWidth||t.width,n=t.naturalHeight||t.height,s=q.k,r=220/(q.cmPerPx*s),o=dc({x:($n-q.bw/2)/s-r,y:(Zn-q.bh/2)/s-r,w:q.bw/s+2*r,h:q.bh/s+2*r},e,n),a=await pm(t,[o],!0);if(!a)return;let c=Ve;for(let h of me)Ge.remove(h.group);me.length=0,ji(null),Re.splice(c,1,...a.map(h=>({page:i.page,img:i.img,crop:h,st:null,failed:!1}))),vu(),Ve=-1,Eo(),await Po(c)};cc=document.getElementById("split"),En=document.getElementById("sheet");document.getElementById("wallsToggle").onclick=i=>{$i=!$i,i.currentTarget.setAttribute("aria-pressed",$i),i.currentTarget.textContent=$i?"\u05E7\u05D9\u05E8\u05D5\u05EA \u05E0\u05DE\u05D5\u05DB\u05D9\u05DD":"\u05E7\u05D9\u05E8\u05D5\u05EA \u05DE\u05DC\u05D0\u05D9\u05DD",mu()};Zi=document.getElementById("planBig"),vi=document.getElementById("previewBig");document.getElementById("zoomPlan").onclick=()=>{q&&(vi.width=q.width,wi(),Zi.showModal())};document.getElementById("closeBig").onclick=()=>Zi.close();Zi.onclick=i=>{i.target===Zi&&Zi.close()};Zi.onclose=()=>bu("");tn="",Qe=null,Ts=null,_o=[],gm=document.getElementById("editTools"),ou=document.getElementById("undoEdit"),Ao=document.getElementById("editHint"),vr=document.getElementById("scaleForm"),au=document.getElementById("scaleLen"),xm={"":"\u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF? \u05D1\u05D7\u05E8\u05D5 \u05DB\u05DC\u05D9 \u05D5\u05EA\u05E7\u05E0\u05D5 \u05E2\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA. \u05D4\u05D3\u05D9\u05E8\u05D4 \u05D1\u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3 \u05DE\u05EA\u05E2\u05D3\u05DB\u05E0\u05EA \u05DE\u05D9\u05D3.",del:"\u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05E7\u05D9\u05E8 (\u05D0\u05D3\u05D5\u05DD) \u05D0\u05D5 \u05E2\u05DC \u05E4\u05EA\u05D7 (\u05DB\u05EA\u05D5\u05DD \u05D0\u05D5 \u05DB\u05D7\u05D5\u05DC) \u05DB\u05D3\u05D9 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D5.",wall:"\u05D2\u05E8\u05E8\u05D5 \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05DE\u05E7\u05D5\u05DD \u05E9\u05D1\u05D5 \u05D7\u05E1\u05E8 \u05E7\u05D9\u05E8. \u05D4\u05E7\u05D9\u05E8 \u05D9\u05D5\u05E6\u05D0 \u05D9\u05E9\u05E8, \u05D0\u05D5\u05E4\u05E7\u05D9 \u05D0\u05D5 \u05D0\u05E0\u05DB\u05D9, \u05D5\u05E0\u05E6\u05DE\u05D3 \u05DC\u05E7\u05D9\u05E8\u05D5\u05EA \u05E9\u05DC\u05D9\u05D3\u05D5.",door:"\u05D2\u05E8\u05E8\u05D5 \u05DC\u05D0\u05D5\u05E8\u05DA \u05E7\u05D9\u05E8 \u05E7\u05D9\u05D9\u05DD, \u05D1\u05DE\u05E7\u05D5\u05DD \u05E9\u05D1\u05D5 \u05D9\u05E9 \u05D3\u05DC\u05EA \u05D0\u05D5 \u05DE\u05E2\u05D1\u05E8.",scale:"\u05D2\u05E8\u05E8\u05D5 \u05E7\u05D5 \u05DC\u05D0\u05D5\u05E8\u05DA \u05DE\u05E9\u05D4\u05D5 \u05E9\u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DC\u05D5 \u05D9\u05D3\u05D5\u05E2\u05D4, \u05DC\u05DE\u05E9\u05DC \u05E7\u05D9\u05E8 \u05E9\u05DB\u05EA\u05D5\u05D1 \u05E2\u05DC\u05D9\u05D5 \u05DE\u05E1\u05E4\u05E8, \u05D5\u05D0\u05D6 \u05D4\u05E7\u05DC\u05D9\u05D3\u05D5 \u05DB\u05DE\u05D4 \u05D4\u05D5\u05D0 \u05D1\u05D0\u05D5\u05E8\u05DA."};gm.onclick=i=>{let t=i.target.closest("[data-mode]");t&&bu(t.dataset.mode)};ym=i=>{let t=vi.getBoundingClientRect();return{x:(i.clientX-t.left)*q.width/t.width,y:(i.clientY-t.top)*q.height/t.height}},_c=()=>Math.max(4,q.thick||4,q.width/250),cu=(i,t,e)=>t.x>=i.x-e&&t.x<=i.x+i.w+e&&t.y>=i.y-e&&t.y<=i.y+i.h+e;vi.addEventListener("pointerdown",i=>{if(!tn||!q)return;let t=ym(i);if(tn==="del"){q1(t);return}vi.setPointerCapture(i.pointerId),Ts=null,vr.hidden=!0,Qe={a:t,b:t},wi()});vi.addEventListener("pointermove",i=>{if(!Qe)return;let t=ym(i);(tn!=="scale"||Math.abs(t.x-Qe.a.x)<.08*Math.abs(t.y-Qe.a.y)||Math.abs(t.y-Qe.a.y)<.08*Math.abs(t.x-Qe.a.x))&&(t=wu(Qe.a,t).H?{x:t.x,y:Qe.a.y}:{x:Qe.a.x,y:t.y}),Qe.b=t,wi()});vi.addEventListener("pointerup",()=>{if(!Qe)return;let{a:i,b:t}=Qe;if(Qe=null,Math.hypot(t.x-i.x,t.y-i.y)<_c()){wi();return}tn==="wall"?$1(i,t):tn==="door"?Z1(i,t):tn==="scale"&&(Ts={a:i,b:t},wi(),vr.hidden=!1,au.value="",au.focus())});ou.onclick=()=>{let i;for(;(i=_o.pop())&&i.plan!==q;);i&&(q.walls=i.walls,q.openings=i.openings,q.inside=i.inside,q.edits=i.edits,Mc(!1)),ou.disabled=!_o.some(t=>t.plan===q)};vr.onsubmit=async i=>{i.preventDefault();let t=+au.value,e=Ts;if(!e||!(t>0))return;let n=Math.hypot(e.b.x-e.a.x,e.b.y-e.a.y),s=t/n;Ts=null,vr.hidden=!0,bi=!0,q.scaleFrom="user",q.userMark={cm:t,px:Math.round(n)},_u(s/_e),!q.edits&&q.pix0&&(Ao.textContent="\u05DE\u05D6\u05D4\u05D4 \u05E9\u05D5\u05D1 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D1\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05DD\u2026",q.pix={...q.pix0,data:new Uint8ClampedArray(q.pix0.data)},await cm(q,s,!0)),bu(""),wi(),As(),Ao.textContent=`\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E0\u05E7\u05D1\u05E2: ${t} \u05E1"\u05DE \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05E7\u05D5 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05DD.`};document.getElementById("scaleCancel").onclick=()=>{Ts=null,vr.hidden=!0,wi()};me=[];To=null;Ki=null;bs=document.getElementById("detail");addEventListener("keydown",i=>{if(i.key==="Escape"&&To){vm();return}!Ki||i.target.closest("input,select,textarea")||((i.key==="Delete"||i.key==="Backspace")&&(i.preventDefault(),Sm(Ki)),(i.key==="r"||i.key==="R"||i.key==="\u05E8")&&wm(Ki))});Eu=document.getElementById("cat"),Au=document.getElementById("q"),Em=document.getElementById("grid"),uu=document.getElementById("more");Eu.innerHTML=_r.cats.map((i,t)=>`<option value="${t}">${Mo(i)} (${gc.filter(e=>e.c===t).length})</option>`).join("");Mr=30;Em.onclick=i=>{let t=i.target.closest("[data-id]");t&&Q1(gc.find(e=>e.id===t.dataset.id))};Eu.onchange=()=>{Mr=30,Au.value="",vc()};Au.oninput=()=>{Mr=30,vc()};uu.onclick=()=>{Mr+=30,vc()};Ro=new ur,Yp=new ft,Tu=new Ze(new L(0,1,0),0),An=null,yi=null;Te.domElement.addEventListener("pointerdown",i=>{yi={x:i.clientX,y:i.clientY};let t=mc(i);if(t){let e=new L;Ro.ray.intersectPlane(Tu,e),An={s:t,moved:!1,dx:t.pos.x-e.x/tt,dz:t.pos.z-e.z/tt},Dn.enabled=!1,Te.domElement.setPointerCapture(i.pointerId)}});Te.domElement.addEventListener("pointermove",i=>{if(!An){Te.domElement.style.cursor=mc(i)?"grab":"default";return}if(Math.hypot(i.clientX-yi.x,i.clientY-yi.y)>4&&(An.moved=!0),!An.moved)return;let t=new L;if(mc(i),!Ro.ray.intersectPlane(Tu,t))return;let e=An.s,n=t.x/tt+An.dx,s=t.z/tt+An.dz;if(q&&(n=je.clamp(n,te.x0,te.x1),s=je.clamp(s,te.z0,te.z1)),!yr(e,n,s)){lu(e,n,s),Te.domElement.style.cursor="grabbing";return}let r=Math.max(1,Math.ceil(Math.hypot(n-e.pos.x,s-e.pos.z)/5)),o=(n-e.pos.x)/r,a=(s-e.pos.z)/r,c=e.pos.x,h=e.pos.z;for(let l=0;l<r;l++)yr(e,c+o,h+a)?yr(e,c+o,h)?yr(e,c,h+a)||(h+=a):c+=o:(c+=o,h+=a);lu(e,c,h),Te.domElement.style.cursor="grabbing"});Te.domElement.addEventListener("pointerup",i=>{if(To&&!An&&yi&&Math.hypot(i.clientX-yi.x,i.clientY-yi.y)<6){mc(i);let t=new L;if(Ro.ray.intersectPlane(Tu,t)){let e=To;vm(),Mm(e,t.x/tt,t.z/tt)}return}if(An){An.s!==Ki&&ji(An.s),An=null,Dn.enabled=!0;return}yi&&Math.hypot(i.clientX-yi.x,i.clientY-yi.y)<4&&ji(null)});go=!1;document.getElementById("viewToggle").onclick=i=>{go=!go,i.currentTarget.setAttribute("aria-pressed",go),i.currentTarget.textContent=go?"\u05DE\u05D1\u05D8 \u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3\u05D9":"\u05DE\u05D1\u05D8 \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",br()};new ResizeObserver(Am).observe(fu);Jp(0);Qp(0);mu();vc();Am();br();Te.setAnimationLoop(()=>{Dn.update(),Te.render(Ge,Mi)});window.__apt={camera:Mi,placed:me,get plan(){return q},loadPlan:xu,add:Mm,ITEMS:gc}});var bc,wr,Rm,Cm,Pm,Lm,wc,Im=Ne(()=>{Vn();bc=class extends fe{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ft(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof Element&&e.element.parentNode!==null&&e.element.parentNode.removeChild(e.element)})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}},wr=new L,Rm=new zt,Cm=new zt,Pm=new L,Lm=new L,wc=class{constructor(t={}){let e=this,n,s,r,o,a={objects:new WeakMap},c=t.element!==void 0?t.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c,this.getSize=function(){return{width:n,height:s}},this.render=function(d,g){d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),Rm.copy(g.matrixWorldInverse),Cm.multiplyMatrices(g.projectionMatrix,Rm),h(d,d,g),f(d)},this.setSize=function(d,g){n=d,s=g,r=n/2,o=s/2,c.style.width=d+"px",c.style.height=g+"px"};function h(d,g,x){if(d.isCSS2DObject){wr.setFromMatrixPosition(d.matrixWorld),wr.applyMatrix4(Cm);let p=d.visible===!0&&wr.z>=-1&&wr.z<=1&&d.layers.test(x.layers)===!0;if(d.element.style.display=p===!0?"":"none",p===!0){d.onBeforeRender(e,g,x);let _=d.element;_.style.transform="translate("+-100*d.center.x+"%,"+-100*d.center.y+"%)translate("+(wr.x*r+r)+"px,"+(-wr.y*o+o)+"px)",_.parentNode!==c&&c.appendChild(_),d.onAfterRender(e,g,x)}let m={distanceToCameraSquared:l(x,d)};a.objects.set(d,m)}for(let p=0,m=d.children.length;p<m;p++)h(d.children[p],g,x)}function l(d,g){return Pm.setFromMatrixPosition(d.matrixWorld),Lm.setFromMatrixPosition(g.matrixWorld),Pm.distanceToSquared(Lm)}function u(d){let g=[];return d.traverse(function(x){x.isCSS2DObject&&g.push(x)}),g}function f(d){let g=u(d).sort(function(p,m){if(p.renderOrder!==m.renderOrder)return m.renderOrder-p.renderOrder;let _=a.objects.get(p).distanceToCameraSquared,y=a.objects.get(m).distanceToCameraSquared;return _-y}),x=g.length;for(let p=0,m=g.length;p<m;p++)g[p].element.style.zIndex=x-p}}}});var ob={};function zm(){Cs.clear();let i=Ac?new Jt({map:Ac,roughness:.9}):new Jt({map:Gn,roughness:.62});Ac||Gn.repeat.set(dn/160,Rn/160);let t=new Ut(new fi(dn*tt,Rn*tt),i);t.rotation.x=-Math.PI/2,t.receiveShadow=!0,t.name="floor",Cs.add(t);let e=new Jt({color:"#F4F3EF",roughness:.95}),n=260,s=12,r=Qt(dn+2*s,n,s,e,.5);Cs.add(Xt(r,0,n/2,-Rn/2-s/2));let o=Qt(s,n,Rn,e,.5);Cs.add(Xt(o,dn/2+s/2,n/2,0));let a=new Jt({color:"#D5D9D3",roughness:1});Cs.add(Xt(Qt(dn+2*s,6,s,a,.5),0,3,Rn/2+s/2)),Cs.add(Xt(Qt(s,6,Rn,a,.5),-dn/2-s/2,3,0))}function Rc(i,t){let e=0,n=1e9;return i.sizes.forEach((s,r)=>{let o=Math.abs(s.w-t);o<n&&(n=o,e=r)}),e}function Sc(i,t,e){let n=Bm(i),s=n.filter(e||(()=>!0));return(s.length?s:n).reduce((o,a)=>Math.abs(a.sizes[Rc(a,t)].w-t)<Math.abs(o.sizes[Rc(o,t)].w-t)?a:o)}function Cu(i){let t=new At(i);return .3*t.r+.59*t.g+.11*t.b}function ib(){let i=Sc("sofa",Math.min(260,dn*.55),s=>Cu(s.color)>.25&&Cu(s.color)<.85),t=Sc("coffee",100),e=Sc("tv",Math.min(220,dn*.5)),n=Sc("chair",80,s=>Cu(s.color)>.15);Ji.length=0;for(let[s,r,o]of[["sofa",i,260],["coffee",t,100],["tv",e,220],["chair",n,80]])Ji.push({kind:s,item:r,sizeIdx:Rc(r,o),group:null,pos:null,rot:0});km()}function jn(i){return i.item.sizes[i.sizeIdx]}function km(){let[i,t,e,n]=Ji,s=jn(i),r=jn(t),o=jn(e),a=jn(n);i.pos={x:0,z:-Rn/2+s.d/2+6},i.rot=0,t.pos={x:0,z:i.pos.z+s.d/2+42+r.d/2},t.rot=0,e.pos={x:0,z:Rn/2-o.d/2-6},e.rot=Math.PI,n.pos={x:Math.min(dn/2-a.d/2-20,r.w/2+50+a.d/2),z:t.pos.z},n.rot=-Math.PI/2,Ji.forEach(Tc)}function Tc(i){i.group&&pn.remove(i.group);let t=nc(i.item.color,i.item.leather),e=nb[i.kind](jn(i),t);if(i.real=!1,i.item.glb){let n=i.item.id+":"+i.sizeIdx;i.want=n,ic(i.item.glb).then(s=>{if(!s||i.want!==n||!i.group)return;let r=sc(s,jn(i));r.position.copy(i.group.position),r.rotation.y=i.rot,r.userData.slot=i,pn.remove(i.group),i.group=r,pn.add(r),i.real=!0,i===rn&&Ai(i)})}e.position.set(i.pos.x*tt,0,i.pos.z*tt),e.rotation.y=i.rot,e.userData.slot=i,i.group=e,pn.add(e),i===rn&&Du()}function Pu(i,t,e){let n=new Fe().setFromPoints([i,t]);Sr.add(new di(n,Dm));let s=new L().subVectors(t,i).normalize(),r=new L(0,1,0);for(let c of[i,t]){let h=new L().crossVectors(s,r).multiplyScalar(.06);Sr.add(new di(new Fe().setFromPoints([c.clone().add(h),c.clone().sub(h)]),Dm))}let o=document.createElement("div");o.className="dimlabel",o.textContent=e;let a=new bc(o);a.position.copy(i).lerp(t,.5),Sr.add(a)}function Du(){if(Sr.children.slice().forEach(a=>{a.element&&a.element.remove(),Sr.remove(a)}),!rn)return;let i=jn(rn),t=rn.group,e=.015,n=(a,c)=>new L(a*tt,e,c*tt).applyAxisAngle(new L(0,1,0),t.rotation.y).add(t.position),s=18;Pu(n(-i.w/2,i.d/2+s),n(i.w/2,i.d/2+s),`${i.w} \u05E1"\u05DE`),Pu(n(i.w/2+s,-i.d/2),n(i.w/2+s,i.d/2),`${i.d} \u05E1"\u05DE`);let r=n(-i.w/2-s,-i.d/2),o=r.clone();o.y=i.h*tt,Pu(r,o,`${i.h} \u05E1"\u05DE`)}function Ai(i){rn=i,pn.traverse(t=>{t.isMesh&&t.material&&t.userData.baseEmissive===void 0&&(t.userData.baseEmissive=0)}),Ji.forEach(t=>t.group&&t.group.traverse(e=>{e.isMesh&&e.material.emissive&&e.material.emissive.set(t===i?"#2a1d06":"#000000")})),Du(),Hm(),Lu()}function Hm(){Nm.innerHTML="";for(let i of Ji){let t=document.createElement("li"),e=document.createElement("button");e.setAttribute("aria-current",i===rn),e.innerHTML=`<img src="img/${i.item.id}.webp" alt=""><span><b>${Ec[i.kind]}</b><span dir="ltr">${i.item.model}</span></span>`,e.onclick=()=>{Ai(i),rb(i)},t.appendChild(e),Nm.appendChild(t)}}function Lu(){if(!rn){Si.hidden=!0;return}let i=rn,t=i.item;Si.hidden=!1;let e=Um?`https://wa.me/${Um}?text=${encodeURIComponent(`\u05E9\u05DC\u05D5\u05DD, \u05D0\u05E9\u05DE\u05D7 \u05DC\u05E4\u05E8\u05D8\u05D9\u05DD \u05E2\u05DC ${Ec[i.kind]} \u05D3\u05D2\u05DD ${t.model}, \u05DE\u05D9\u05D3\u05D4 ${jn(i).label}`)}`:"",n=Bm(i.kind).filter(o=>!Io||o.model.toLowerCase().includes(Io)||o.desc.includes(Io));Si.innerHTML=`
    <img class="photo" src="img/${t.id}.webp" alt="${Ec[i.kind]} \u05D3\u05D2\u05DD ${t.model}">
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
      <h3>\u05D4\u05D7\u05DC\u05E4\u05D4 \u05D1${Ec[i.kind]} \u05D0\u05D7\u05E8\u05EA (${n.length})</h3>
      <input type="search" id="swapSearch" placeholder="\u05D7\u05D9\u05E4\u05D5\u05E9 \u05DC\u05E4\u05D9 \u05D3\u05D2\u05DD \u05D0\u05D5 \u05D7\u05D5\u05DE\u05E8" value="${Io}">
      <div class="grid">${n.slice(0,Lo).map(o=>`<button data-id="${o.id}" aria-current="${o.id===t.id}" aria-label="${o.model}"><img loading="lazy" src="img/${o.id}.webp" alt=""><span>${o.model}</span></button>`).join("")}</div>
      ${n.length>Lo?`<button class="btn more" id="more">\u05E2\u05D5\u05D3 ${Math.min(24,n.length-Lo)}</button>`:""}
    </div>`,Si.querySelectorAll("[data-size]").forEach(o=>o.onclick=()=>{i.sizeIdx=+o.dataset.size,Tc(i),Ai(i)}),Si.querySelector("#rotate").onclick=()=>{i.rot+=Math.PI/2,Tc(i),Ai(i)},Si.querySelectorAll("[data-id]").forEach(o=>o.onclick=()=>{let a=jn(i).w;i.item=Fm.find(c=>c.id===o.dataset.id),i.sizeIdx=Rc(i.item,a),Tc(i),Ai(i)});let s=Si.querySelector("#more");s&&(s.onclick=()=>{Lo+=24,Lu()});let r=Si.querySelector("#swapSearch");r.oninput=()=>{Io=r.value.trim().toLowerCase(),Lo=24,Lu();let o=Si.querySelector("#swapSearch");o.focus(),o.setSelectionRange(o.value.length,o.value.length)}}function Uu(i){let t=De.domElement.getBoundingClientRect();Om.set((i.clientX-t.left)/t.width*2-1,-((i.clientY-t.top)/t.height)*2+1),Iu.setFromCamera(Om,Ei);let e=Iu.intersectObjects(Ji.map(s=>s.group),!0);if(!e.length)return null;let n=e[0].object;for(;n&&!n.userData.slot;)n=n.parent;return n&&n.userData.slot}function Nu(){let i=Math.max(dn,Rn)*tt;Nn.target.set(0,.35,0);let t=Math.max(1,1.5/Math.max(Ei.aspect,.3));Uo?Ei.position.set(.001,i*1.55*t,.001):Ei.position.set(i*.6*t,i*.85*t,i*1.25*t),Nn.update()}function rb(i){Nn.target.set(i.pos.x*tt,.35,i.pos.z*tt),Nn.update()}function Vm(){dn=je.clamp(+Ou.value||5,2.5,12)*100,Rn=je.clamp(+Fu.value||4,2.5,12)*100,zm(),km(),Nu(),rn&&Ai(rn)}function Gm(){let i=Cc.getBoundingClientRect();De.setSize(i.width,i.height),Pc.setSize(i.width,i.height),Ei.aspect=i.width/i.height,Ei.updateProjectionMatrix()}var Ru,Um,Ec,Fm,Bm,Cc,De,Pc,pn,eb,Ei,Nn,Jn,nb,Cs,dn,Rn,Ac,Ji,rn,Sr,Dm,Nm,Si,Lo,Io,Iu,Om,sb,Kn,Er,Uo,Ou,Fu,Wm=Ne(async()=>{Vn();_h();Mh();Im();Qh();Ru=window.SITE||{},Um=/^9725\d{8}$/.test(Ru.whatsapp||"")&&Ru.whatsapp!=="972500000000"?Ru.whatsapp:"",Ec={sofa:"\u05E1\u05E4\u05D4",coffee:"\u05E9\u05D5\u05DC\u05D7\u05DF \u05E1\u05DC\u05D5\u05DF",tv:"\u05DE\u05D6\u05E0\u05D5\u05DF \u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4",chair:"\u05DB\u05D5\u05E8\u05E1\u05D4"},Fm=await fetch("data.json").then(i=>i.json()),Bm=i=>Fm.filter(t=>t.kind===i),Cc=document.getElementById("view"),De=new fs({antialias:!0});De.setPixelRatio(Math.min(devicePixelRatio,2));De.shadowMap.enabled=!0;De.shadowMap.type=ro;De.toneMapping=oo;De.toneMappingExposure=1.05;Cc.appendChild(De.domElement);Pc=new wc;Pc.domElement.style.cssText="position:absolute;inset:0;pointer-events:none;direction:ltr";Cc.appendChild(Pc.domElement);pn=new zi;pn.background=new At("#F7F4EF");eb=new Bi(De);pn.environment=eb.fromScene(new mr,.04).texture;Ei=new ye(40,1,.05,100),Nn=new dr(Ei,De.domElement);Nn.enableDamping=!0;Nn.maxPolarAngle=Math.PI*.49;Nn.minDistance=2;Nn.maxDistance=16;pn.add(new lr("#ffffff","#b9ada0",.55));Jn=new Gi("#fff6ea",1.6);Jn.position.set(-3,6,4);Jn.castShadow=!0;Jn.shadow.mapSize.set(2048,2048);Jn.shadow.camera.left=Jn.shadow.camera.bottom=-7;Jn.shadow.camera.right=Jn.shadow.camera.top=7;Jn.shadow.bias=-4e-4;Jn.shadow.radius=4;pn.add(Jn);nb={sofa:(i,t)=>ho(i,t),chair:(i,t)=>ho(i,t,!0),coffee:jh,tv:Jh},Cs=new se;pn.add(Cs);dn=520,Rn=440,Ac=null;Ji=[];rn=null,Sr=new se;pn.add(Sr);Dm=new ps({color:"#8A6424"});Nm=document.getElementById("roomList"),Si=document.getElementById("detail");Lo=24,Io="";Iu=new ur,Om=new ft,sb=new Ze(new L(0,1,0),0),Kn=null,Er=null;De.domElement.addEventListener("pointerdown",i=>{Er={x:i.clientX,y:i.clientY};let t=Uu(i);t&&(Kn={s:t,moved:!1},Nn.enabled=!1,De.domElement.setPointerCapture(i.pointerId))});De.domElement.addEventListener("pointermove",i=>{if(!Kn){De.domElement.style.cursor=Uu(i)?"grab":"default";return}if(Math.hypot(i.clientX-Er.x,i.clientY-Er.y)>4&&(Kn.moved=!0),!Kn.moved)return;let t=new L;Uu(i),Iu.ray.intersectPlane(sb,t);let e=Kn.s,n=jn(e),s=Math.abs(Math.sin(e.rot))>.5,r=(s?n.d:n.w)/2,o=(s?n.w:n.d)/2;e.pos.x=je.clamp(t.x/tt,-dn/2+r,dn/2-r),e.pos.z=je.clamp(t.z/tt,-Rn/2+o,Rn/2-o),e.group.position.set(e.pos.x*tt,0,e.pos.z*tt),e===rn&&Du(),De.domElement.style.cursor="grabbing"});De.domElement.addEventListener("pointerup",i=>{if(Kn){(!Kn.moved||Kn.s!==rn)&&Ai(Kn.s),Kn=null,Nn.enabled=!0;return}Er&&Math.hypot(i.clientX-Er.x,i.clientY-Er.y)<4&&(rn=null,Ai(null))});Uo=!1;document.getElementById("viewToggle").onclick=i=>{Uo=!Uo,i.currentTarget.setAttribute("aria-pressed",Uo),i.currentTarget.textContent=Uo?"\u05DE\u05D1\u05D8 \u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3\u05D9":"\u05DE\u05D1\u05D8 \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",Nu()};Ou=document.getElementById("roomW"),Fu=document.getElementById("roomL");Ou.onchange=Fu.onchange=Vm;document.getElementById("planFile").onchange=i=>{let t=i.target.files[0];if(!t)return;let e=URL.createObjectURL(t);new ar().load(e,n=>{n.colorSpace=re,Ac=n;let s=n.image.width/n.image.height;Fu.value=(+Ou.value/s).toFixed(1),document.getElementById("hint").textContent="\u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DE\u05D5\u05E6\u05D2\u05EA \u05E2\u05DC \u05D4\u05E8\u05E6\u05E4\u05D4. \u05DB\u05D5\u05D5\u05E0\u05D5 \u05E8\u05D5\u05D7\u05D1 \u05D5\u05D0\u05D5\u05E8\u05DA \u05D1\u05DE\u05D8\u05E8\u05D9\u05DD \u05DC\u05E4\u05D9 \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA.",Vm()})};new ResizeObserver(Gm).observe(Cc);zm();ib();Gm();Nu();Hm();De.setAnimationLoop(()=>{Nn.update(),De.render(pn,Ei),Pc.render(pn,Ei)});window.__planner={slots:Ji,select:Ai}});document.getElementById("aptW")?await Tm().then(()=>tb):await Wm().then(()=>ob);
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */

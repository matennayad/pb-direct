var jt=(i,e)=>()=>(i&&(e=i(i=0)),e);function nu(i){let e=/(?:^|[^\d/.])(\d{3})\s*[/xX×*]\s*(\d{3})(?![\d/.])/.exec(i||"");if(!e)return null;let t=+e[1],n=+e[2];return t>=100&&n>=100&&t<=990&&n<=990?{w:t,d:n}:null}function vo(i,e,t){let n=[...i,...e],s=[],r=(u,f,p)=>{let g=-1/0,x=1/0;for(let m of n){let d=p?m.y:m.x,_=d+(p?m.h:m.w),y=p?m.x:m.y,M=y+(p?m.w:m.h),E=p?f:u,A=p?u:f;if(!(E<d||E>_))if(M<=A)g=Math.max(g,M);else if(y>=A)x=Math.min(x,y);else return 0}return isFinite(g)&&isFinite(x)?x-g:0},o=Math.max(...i.map(u=>Math.max(u.x+u.w,u.y+u.h)),1),a=o/60;t.forEach((u,f)=>{let p=g=>[...new Set([0,-1,1,-2,2].map(x=>g?r(u.cx,u.cy+x*a,!0):r(u.cx+x*a,u.cy,!1)))].filter(x=>x>8);for(let g of p(!0))for(let x of p(!1))for(let[m,d]of[[u.w,u.d],[u.d,u.w]]){let _=m/g,y=d/x;Math.abs(_/y-1)<.07&&s.push({i:f,cm:(m+d)/(g+x),off:Math.abs(_/y-1)})}});let c=[];for(let u of s){let f=new Map;for(let g of s)Math.abs(g.cm/u.cm-1)<.045&&!(f.has(g.i)&&f.get(g.i).off<=g.off)&&f.set(g.i,g);let p=[...f.values()];(p.length>c.length||p.length===c.length&&p.reduce((g,x)=>g+x.off,0)<c.reduce((g,x)=>g+x.off,0))&&(c=p)}let h=c.map(u=>u.cm).sort((u,f)=>u-f),l={ok:c.length>=2&&c.length>=.5*t.length,cmPerPx:h.length?h[h.length>>1]:0,used:c.length,rooms:t.length};return l.ok?l:Wp(t,r,a)||l}function Wp(i,e,t){let n=null;for(let s of[!1,!0]){let r=[];i.forEach((o,a)=>{for(let c of[!0,!1])for(let h of[0,-1,1,-2,2]){let l=c?e(o.cx,o.cy+h*t,!0):e(o.cx+h*t,o.cy,!1);l>8&&r.push({i:a,side:a*2+(c?0:1),cm:(c!==s?o.w:o.d)/l})}});for(let o of r){let a=r.filter(u=>Math.abs(u.cm/o.cm-1)<.05),c=new Set(a.map(u=>u.side)).size,h=new Set(a.map(u=>u.i)).size,l=a.reduce((u,f)=>u+Math.abs(f.cm/o.cm-1),0)/a.length;(!n||c>n.sides||c===n.sides&&l<n.away)&&(n={sides:c,rooms:h,away:l,cms:a.map(u=>u.cm).sort((u,f)=>u-f)})}}return!n||n.sides<6||n.rooms<3||n.sides<1.1*i.length?null:{ok:!0,cmPerPx:n.cms[n.cms.length>>1],used:n.rooms,rooms:i.length,sides:n.sides}}function iu(i,e,t,n,s){return su(i,e,t,n,s).map(r=>r.length)}function su(i,e,t,n,s){let r=new Uint8Array(e*t);for(let l=0;l<r.length;l++)r[l]=i[l]<215?1:0;let o=new Uint32Array((e+1)*t),a=new Uint32Array(e*(t+1));for(let l=1;l<t-1;l++)for(let u=0;u<e;u++)o[l*(e+1)+u+1]=o[l*(e+1)+u]+(r[(l-1)*e+u]|r[l*e+u]|r[(l+1)*e+u]);for(let l=1;l<e-1;l++)for(let u=0;u<t;u++)a[(u+1)*e+l]=a[u*e+l]+(r[u*e+l-1]|r[u*e+l]|r[u*e+l+1]);let c=(l,u,f)=>(o[l*(e+1)+f]-o[l*(e+1)+u])/(f-u),h=(l,u,f)=>(a[f*e+l]-a[u*e+l])/(f-u);return s.map(l=>{let u=[];for(let f of n){let p=0,g=null;for(let[x,m]of f.w===f.d?[[f.w,f.d]]:[[f.w,f.d],[f.d,f.w]]){let d=Math.round(x/l),_=Math.round(m/l),y=110/l;if(d<12||_<12)continue;let M=Math.round(d*.12),E=Math.round(_*.12),A=Math.max(1,Math.round(f.cy-_-y)),T=Math.min(t-_-2,Math.round(f.cy+y)),k=Math.max(1,Math.round(f.cx-d-y)),b=Math.min(e-d-2,Math.round(f.cx+y));for(let v=A;v<=T;v++)for(let D=k;D<=b;D++){let F=c(v,D+M,D+d-M);if(F<.85)continue;let z=Math.min(F,c(v+_,D+M,D+d-M),h(D,v+E,v+_-E),h(D+d,v+E,v+_-E));z>p&&(p=z,g={x:D,y:v,w:d,h:_})}}p>.85&&u.push(g)}return u})}var cc=jt(()=>{});function Rn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.min(t,i))}function Rl(i,e){return(i%e+e)%e}function Gm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Wm(i,e,t){return i!==e?(t-i)/(e-i):0}function Lr(i,e,t){return(1-t)*i+t*e}function Xm(i,e,t,n){return Lr(i,e,1-Math.exp(-t*n))}function qm(i,e=1){return e-Math.abs(Rl(i,e*2)-e)}function Ym(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Km(i,e){return i+Math.random()*(e-i)}function jm(i){return i*(.5-Math.random())}function Jm(i){i!==void 0&&(Vu=i);let e=Vu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qm(i){return i*Ir}function eg(i){return i*er}function $c(i){return(i&i-1)===0&&i!==0}function tg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function na(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ng(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),h=r((e+n)/2),l=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*l,c*u,c*f,a*h);break;case"YZY":i.set(c*f,a*l,c*u,a*h);break;case"ZXZ":i.set(c*u,c*f,a*l,a*h);break;case"XZX":i.set(a*l,c*g,c*p,a*h);break;case"YXY":i.set(c*p,a*l,c*g,a*h);break;case"ZYZ":i.set(c*g,c*p,a*l,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function ad(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ig(){let i=Fr("canvas");return i.style.display="block",i}function Dr(i){i in Gu||(Gu[i]=!0,console.warn(i))}function $s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function _c(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=e.dot(ts),h=t.dot(ts),l=n.dot(ts);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}function Rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function xg(i,e,t,n,s,r,o,a){let c;if(e.side===Ot?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Nn,a),c===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(zo);return h<t.near||h>t.far?null:{distance:h,point:zo.clone(),object:i}}function ko(i,e,t,n,s,r,o,a,c,h){i.getVertexPosition(a,Fs),i.getVertexPosition(c,Bs),i.getVertexPosition(h,zs);let l=xg(i,e,t,n,Fs,Bs,zs,Bo);if(l){s&&(No.fromBufferAttribute(s,a),Oo.fromBufferAttribute(s,c),Fo.fromBufferAttribute(s,h),l.uv=Ws.getInterpolation(Bo,Fs,Bs,zs,No,Oo,Fo,new Re)),r&&(No.fromBufferAttribute(r,a),Oo.fromBufferAttribute(r,c),Fo.fromBufferAttribute(r,h),l.uv1=Ws.getInterpolation(Bo,Fs,Bs,zs,No,Oo,Fo,new Re),l.uv2=l.uv1),o&&(nf.fromBufferAttribute(o,a),sf.fromBufferAttribute(o,c),rf.fromBufferAttribute(o,h),l.normal=Ws.getInterpolation(Bo,Fs,Bs,zs,nf,sf,rf,new L),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:c,c:h,normal:new L,materialIndex:0};Ws.getNormal(Fs,Bs,zs,u.normal),l.face=u}return l}function tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Gt(i){let e={};for(let t=0;t<i.length;t++){let n=tr(i[t]);for(let s in n)e[s]=n[s]}return e}function yg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ld(i){return i.getRenderTarget()===null?i.outputColorSpace:et.workingColorSpace}function hd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wg(i,e){let t=e.isWebGL2,n=new WeakMap;function s(h,l){let u=h.array,f=h.usage,p=u.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,u,f),h.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:p}}function r(h,l,u){let f=l.array,p=l._updateRange,g=l.updateRanges;if(i.bindBuffer(u,h),p.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let x=0,m=g.length;x<m;x++){let d=g[x];t?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}l.clearUpdateRanges()}p.count!==-1&&(t?i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),l.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let l=n.get(h);l&&(i.deleteBuffer(l.buffer),n.delete(h))}function c(h,l){if(h.isGLBufferAttribute){let f=n.get(h);(!f||f.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let u=n.get(h);if(u===void 0)n.set(h,s(h,l));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,h,l),u.version=h.version}}return{get:o,remove:a,update:c}}function sy(i,e,t,n,s,r,o){let a=new we(0),c=r===!0?0:1,h,l,u=null,f=0,p=null;function g(m,d){let _=!1,y=d.isScene===!0?d.background:null;y&&y.isTexture&&(y=(d.backgroundBlurriness>0?t:e).get(y)),y===null?x(a,c):y&&y.isColor&&(x(y,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===ba)?(l===void 0&&(l=new De(new tn(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:tr(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=et.getTransfer(y.colorSpace)!==ht,(u!==y||f!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new De(new oi(2,2),new ri({name:"BackgroundMaterial",uniforms:tr(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=et.getTransfer(y.colorSpace)!==ht,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))}function x(m,d){m.getRGB(Vo,ld(i)),n.buffers.color.setClear(Vo.r,Vo.g,Vo.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),c=d,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(a,c)},render:g}}function ry(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),h=c,l=!1;function u(C,U,O,q,B){let X=!1;if(o){let j=x(q,O,U);h!==j&&(h=j,p(h.object)),X=d(C,q,O,B),X&&_(C,q,O,B)}else{let j=U.wireframe===!0;(h.geometry!==q.id||h.program!==O.id||h.wireframe!==j)&&(h.geometry=q.id,h.program=O.id,h.wireframe=j,X=!0)}B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(X||l)&&(l=!1,k(C,U,O,q),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(C){return n.isWebGL2?i.bindVertexArray(C):r.bindVertexArrayOES(C)}function g(C){return n.isWebGL2?i.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function x(C,U,O){let q=O.wireframe===!0,B=a[C.id];B===void 0&&(B={},a[C.id]=B);let X=B[U.id];X===void 0&&(X={},B[U.id]=X);let j=X[q];return j===void 0&&(j=m(f()),X[q]=j),j}function m(C){let U=[],O=[],q=[];for(let B=0;B<s;B++)U[B]=0,O[B]=0,q[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:q,object:C,attributes:{},index:null}}function d(C,U,O,q){let B=h.attributes,X=U.attributes,j=0,J=O.getAttributes();for(let he in J)if(J[he].location>=0){let V=B[he],Q=X[he];if(Q===void 0&&(he==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),he==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),V===void 0||V.attribute!==Q||Q&&V.data!==Q.data)return!0;j++}return h.attributesNum!==j||h.index!==q}function _(C,U,O,q){let B={},X=U.attributes,j=0,J=O.getAttributes();for(let he in J)if(J[he].location>=0){let V=X[he];V===void 0&&(he==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),he==="instanceColor"&&C.instanceColor&&(V=C.instanceColor));let Q={};Q.attribute=V,V&&V.data&&(Q.data=V.data),B[he]=Q,j++}h.attributes=B,h.attributesNum=j,h.index=q}function y(){let C=h.newAttributes;for(let U=0,O=C.length;U<O;U++)C[U]=0}function M(C){E(C,0)}function E(C,U){let O=h.newAttributes,q=h.enabledAttributes,B=h.attributeDivisors;O[C]=1,q[C]===0&&(i.enableVertexAttribArray(C),q[C]=1),B[C]!==U&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,U),B[C]=U)}function A(){let C=h.newAttributes,U=h.enabledAttributes;for(let O=0,q=U.length;O<q;O++)U[O]!==C[O]&&(i.disableVertexAttribArray(O),U[O]=0)}function T(C,U,O,q,B,X,j){j===!0?i.vertexAttribIPointer(C,U,O,B,X):i.vertexAttribPointer(C,U,O,q,B,X)}function k(C,U,O,q){if(n.isWebGL2===!1&&(C.isInstancedMesh||q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let B=q.attributes,X=O.getAttributes(),j=U.defaultAttributeValues;for(let J in X){let he=X[J];if(he.location>=0){let P=B[J];if(P===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(P=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(P=C.instanceColor)),P!==void 0){let V=P.normalized,Q=P.itemSize,re=t.get(P);if(re===void 0)continue;let ce=re.buffer,Me=re.type,xe=re.bytesPerElement,ne=n.isWebGL2===!0&&(Me===i.INT||Me===i.UNSIGNED_INT||P.gpuType===Kf);if(P.isInterleavedBufferAttribute){let _e=P.data,G=_e.stride,nt=P.offset;if(_e.isInstancedInterleavedBuffer){for(let Ce=0;Ce<he.locationSize;Ce++)E(he.location+Ce,_e.meshPerAttribute);C.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ce=0;Ce<he.locationSize;Ce++)M(he.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Ce=0;Ce<he.locationSize;Ce++)T(he.location+Ce,Q/he.locationSize,Me,V,G*xe,(nt+Q/he.locationSize*Ce)*xe,ne)}else{if(P.isInstancedBufferAttribute){for(let _e=0;_e<he.locationSize;_e++)E(he.location+_e,P.meshPerAttribute);C.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let _e=0;_e<he.locationSize;_e++)M(he.location+_e);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let _e=0;_e<he.locationSize;_e++)T(he.location+_e,Q/he.locationSize,Me,V,Q*xe,Q/he.locationSize*_e*xe,ne)}}else if(j!==void 0){let V=j[J];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(he.location,V);break;case 3:i.vertexAttrib3fv(he.location,V);break;case 4:i.vertexAttrib4fv(he.location,V);break;default:i.vertexAttrib1fv(he.location,V)}}}}A()}function b(){F();for(let C in a){let U=a[C];for(let O in U){let q=U[O];for(let B in q)g(q[B].object),delete q[B];delete U[O]}delete a[C]}}function v(C){if(a[C.id]===void 0)return;let U=a[C.id];for(let O in U){let q=U[O];for(let B in q)g(q[B].object),delete q[B];delete U[O]}delete a[C.id]}function D(C){for(let U in a){let O=a[U];if(O[C.id]===void 0)continue;let q=O[C.id];for(let B in q)g(q[B].object),delete q[B];delete O[C.id]}}function F(){z(),l=!0,h!==c&&(h=c,p(h.object))}function z(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:F,resetDefaultState:z,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:M,disableUnusedAttributes:A}}function oy(i,e,t,n){let s=n.isWebGL2,r;function o(l){r=l}function a(l,u){i.drawArrays(r,l,u),t.update(u,r,1)}function c(l,u,f){if(f===0)return;let p,g;if(s)p=i,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,l,u,f),t.update(u,r,f)}function h(l,u,f){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f;g++)this.render(l[g],u[g]);else{p.multiDrawArraysWEBGL(r,l,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function ay(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let h=o||e.has("WEBGL_draw_buffers"),l=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,M=o||e.has("OES_texture_float"),E=y&&M,A=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:l,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:E,maxSamples:A}}function cy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Xt,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=l(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?l(null):h();else{let _=r?0:n,y=_*4,M=d.clippingState||null;c.value=M,M=l(g,f,y,p);for(let E=0;E!==y;++E)M[E]=t[E];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=p+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,M=p;y!==x;++y,M+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function ly(i){let e=new WeakMap;function t(o,a){return a===Wc?o.mapping=Ks:a===Xc&&(o.mapping=js),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wc||a===Xc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new Jc(c.height/2);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function hy(i){let e=[],t=[],n=[],s=i,r=i-Xs+1+of.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Xs?c=of[o-i+Xs-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),l=-h,u=1+h,f=[l,l,u,l,u,u,l,l,u,u,l,u],p=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*p),y=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let A=0;A<p;A++){let T=A%3*2/3-1,k=A>2?0:-1,b=[T,k,0,T+2/3,k,0,T+2/3,k+1,0,T,k,0,T+2/3,k+1,0,T,k+1,0];_.set(b,x*g*A),y.set(f,m*g*A);let v=[A,A,A,A,A,A];M.set(v,d*g*A)}let E=new Ft;E.setAttribute("position",new _t(_,x)),E.setAttribute("uv",new _t(y,m)),E.setAttribute("faceIndex",new _t(M,d)),e.push(E),s>Xs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function lf(i,e,t){let n=new ii(i,e,t);return n.texture.mapping=ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Go(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function uy(i,e,t){let n=new Float32Array(os),s=new L(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function hf(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function uf(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Cl(){return`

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
	`}function fy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Wc||c===Xc,l=c===Ks||c===js;if(h||l)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Oi(i)),u=h?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(h&&u&&u.height>0||l&&u&&s(u)){t===null&&(t=new Oi(i));let f=h?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function dy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function py(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],i.ARRAY_BUFFER)}}function h(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let y=0,M=_.length;y<M;y+=3){let E=_[y+0],A=_[y+1],T=_[y+2];f.push(E,A,A,T,T,E)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,M=_.length/3-1;y<M;y+=3){let E=y+0,A=y+1,T=y+2;f.push(E,A,A,T,T,E)}}else return;let m=new(ad(f)?ca:aa)(f,1);m.version=x;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function l(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:l}}function my(i,e,t,n){let s=n.isWebGL2,r;function o(p){r=p}let a,c;function h(p){a=p.type,c=p.bytesPerElement}function l(p,g){i.drawElements(r,g,a,p*c),t.update(g,r,1)}function u(p,g,x){if(x===0)return;let m,d;if(s)m=i,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,g,a,p*c,x),t.update(g,r,x)}function f(p,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<x;d++)this.render(p[d]/c,g[d]);else{m.multiDrawElementsWEBGL(r,g,0,a,p,0,x);let d=0;for(let _=0;_<x;_++)d+=g[_];t.update(d,r,1)}}this.setMode=o,this.setIndex=h,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function gy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xy(i,e){return i[0]-e[0]}function yy(i,e){return Math.abs(e[1])-Math.abs(i[1])}function _y(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new ot,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function c(h,l,u){let f=h.morphTargetInfluences;if(e.isWebGL2===!0){let p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(l);if(x===void 0||x.count!==g){let C=function(){F.dispose(),r.delete(l),l.removeEventListener("dispose",C)};x!==void 0&&x.texture.dispose();let _=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,E=l.morphAttributes.position||[],A=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],k=0;_===!0&&(k=1),y===!0&&(k=2),M===!0&&(k=3);let b=l.attributes.position.count*k,v=1;b>e.maxTextureSize&&(v=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let D=new Float32Array(b*v*4*g),F=new ra(D,b,v,g);F.type=ti,F.needsUpdate=!0;let z=k*4;for(let U=0;U<g;U++){let O=E[U],q=A[U],B=T[U],X=b*v*4*U;for(let j=0;j<O.count;j++){let J=j*z;_===!0&&(o.fromBufferAttribute(O,j),D[X+J+0]=o.x,D[X+J+1]=o.y,D[X+J+2]=o.z,D[X+J+3]=0),y===!0&&(o.fromBufferAttribute(q,j),D[X+J+4]=o.x,D[X+J+5]=o.y,D[X+J+6]=o.z,D[X+J+7]=0),M===!0&&(o.fromBufferAttribute(B,j),D[X+J+8]=o.x,D[X+J+9]=o.y,D[X+J+10]=o.z,D[X+J+11]=B.itemSize===4?o.w:1)}}x={count:g,texture:F,size:new Re(b,v)},r.set(l,x),l.addEventListener("dispose",C)}let m=0;for(let _=0;_<f.length;_++)m+=f[_];let d=l.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let p=f===void 0?0:f.length,g=n[l.id];if(g===void 0||g.length!==p){g=[];for(let y=0;y<p;y++)g[y]=[y,0];n[l.id]=g}for(let y=0;y<p;y++){let M=g[y];M[0]=y,M[1]=f[y]}g.sort(yy);for(let y=0;y<8;y++)y<p&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(xy);let x=l.morphAttributes.position,m=l.morphAttributes.normal,d=0;for(let y=0;y<8;y++){let M=a[y],E=M[0],A=M[1];E!==Number.MAX_SAFE_INTEGER&&A?(x&&l.getAttribute("morphTarget"+y)!==x[E]&&l.setAttribute("morphTarget"+y,x[E]),m&&l.getAttribute("morphNormal"+y)!==m[E]&&l.setAttribute("morphNormal"+y,m[E]),s[y]=A,d+=A):(x&&l.hasAttribute("morphTarget"+y)===!0&&l.deleteAttribute("morphTarget"+y),m&&l.hasAttribute("morphNormal"+y)===!0&&l.deleteAttribute("morphNormal"+y),s[y]=0)}let _=l.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function My(i,e,t,n){let s=new WeakMap;function r(c){let h=n.render.frame,l=c.geometry,u=e.get(c,l);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}function cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ea(i,e){let t=df[e];t===void 0&&(t=new Int32Array(e),df[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function Ey(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;gf.set(n),i.uniformMatrix2fv(this.addr,!1,gf),bt(t,n)}}function Ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;mf.set(n),i.uniformMatrix3fv(this.addr,!1,mf),bt(t,n)}}function Ty(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;pf.set(n),i.uniformMatrix4fv(this.addr,!1,pf),bt(t,n)}}function Ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function Ly(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function Oy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?fd:ud;t.setTexture2D(e||r,s)}function Fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pd,s)}function By(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||md,s)}function zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dd,s)}function ky(i){switch(i){case 5126:return vy;case 35664:return by;case 35665:return Sy;case 35666:return wy;case 35674:return Ey;case 35675:return Ay;case 35676:return Ty;case 5124:case 35670:return Ry;case 35667:case 35671:return Cy;case 35668:case 35672:return Py;case 35669:case 35673:return Iy;case 5125:return Ly;case 36294:return Dy;case 36295:return Uy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return zy}}function Hy(i,e){i.uniform1fv(this.addr,e)}function Vy(i,e){let t=cr(e,this.size,2);i.uniform2fv(this.addr,t)}function Gy(i,e){let t=cr(e,this.size,3);i.uniform3fv(this.addr,t)}function Wy(i,e){let t=cr(e,this.size,4);i.uniform4fv(this.addr,t)}function Xy(i,e){let t=cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qy(i,e){let t=cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yy(i,e){let t=cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $y(i,e){i.uniform1iv(this.addr,e)}function Zy(i,e){i.uniform2iv(this.addr,e)}function Ky(i,e){i.uniform3iv(this.addr,e)}function jy(i,e){i.uniform4iv(this.addr,e)}function Jy(i,e){i.uniform1uiv(this.addr,e)}function Qy(i,e){i.uniform2uiv(this.addr,e)}function e_(i,e){i.uniform3uiv(this.addr,e)}function t_(i,e){i.uniform4uiv(this.addr,e)}function n_(i,e,t){let n=this.cache,s=e.length,r=Ea(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ud,r[o])}function i_(i,e,t){let n=this.cache,s=e.length,r=Ea(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pd,r[o])}function s_(i,e,t){let n=this.cache,s=e.length,r=Ea(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||md,r[o])}function r_(i,e,t){let n=this.cache,s=e.length,r=Ea(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dd,r[o])}function o_(i){switch(i){case 5126:return Hy;case 35664:return Vy;case 35665:return Gy;case 35666:return Wy;case 35674:return Xy;case 35675:return qy;case 35676:return Yy;case 5124:case 35670:return $y;case 35667:case 35671:return Zy;case 35668:case 35672:return Ky;case 35669:case 35673:return jy;case 5125:return Jy;case 36294:return Qy;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}function xf(i,e){i.seq.push(e),i.map[e.id]=e}function a_(i,e,t){let n=i.name,s=n.length;for(Oc.lastIndex=0;;){let r=Oc.exec(n),o=Oc.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){xf(t,h===void 0?new Qc(a,i,e):new el(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new tl(a),xf(t,u)),t=u}}}function yf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function h_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function u_(i){let e=et.getPrimaries(et.workingColorSpace),t=et.getPrimaries(i),n;switch(e===t?n="":e===ea&&t===Qo?n="LinearDisplayP3ToLinearSRGB":e===Qo&&t===ea&&(n="LinearSRGBToLinearDisplayP3"),i){case Mt:case wa:return[n,"LinearTransferOETF"];case it:case Tl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function _f(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+h_(i.getShaderSource(e),o)}else return s}function f_(i,e){let t=u_(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function d_(i,e){let t;switch(e){case ym:t="Linear";break;case _m:t="Reinhard";break;case Mm:t="OptimizedCineon";break;case $r:t="ACESFilmic";break;case bm:t="AgX";break;case vm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function p_(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(qs).join(`
`)}function m_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(qs).join(`
`)}function g_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function qs(i){return i!==""}function Mf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function nl(i){return i.replace(y_,M_)}function M_(i,e){let t=He[e];if(t===void 0){let n=__.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nl(t)}function bf(i){return i.replace(v_,b_)}function b_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function S_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yr?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function w_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ks:case js:e="ENVMAP_TYPE_CUBE";break;case ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function E_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case js:e="ENVMAP_MODE_REFRACTION";break}return e}function A_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $f:e="ENVMAP_BLENDING_MULTIPLY";break;case gm:e="ENVMAP_BLENDING_MIX";break;case xm:e="ENVMAP_BLENDING_ADD";break}return e}function T_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function R_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=S_(t),h=w_(t),l=E_(t),u=A_(t),f=T_(t),p=t.isWebGL2?"":p_(t),g=m_(t),x=g_(r),m=s.createProgram(),d,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qs).join(`
`),d.length>0&&(d+=`
`),_=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qs).join(`
`),_.length>0&&(_+=`
`)):(d=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),_=[p,Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?He.tonemapping_pars_fragment:"",t.toneMapping!==Di?d_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,f_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qs).join(`
`)),o=nl(o),o=Mf(o,t),o=vf(o,t),a=nl(a),a=Mf(a,t),a=vf(a,t),o=bf(o),a=bf(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=y+d+o,E=y+_+a,A=yf(s,s.VERTEX_SHADER,M),T=yf(s,s.FRAGMENT_SHADER,E);s.attachShader(m,A),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function k(F){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(m).trim(),C=s.getShaderInfoLog(A).trim(),U=s.getShaderInfoLog(T).trim(),O=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,T);else{let B=_f(s,A,"vertex"),X=_f(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+z+`
`+B+`
`+X)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(C===""||U==="")&&(q=!1);q&&(F.diagnostics={runnable:O,programLog:z,vertexShader:{log:C,prefix:d},fragmentShader:{log:U,prefix:_}})}s.deleteShader(A),s.deleteShader(T),b=new Zs(s,m),v=x_(s,m)}let b;this.getUniforms=function(){return b===void 0&&k(this),b};let v;this.getAttributes=function(){return v===void 0&&k(this),v};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,c_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=T,this}function P_(i,e,t,n,s,r,o){let a=new Br,c=new il,h=[],l=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return b===0?"uv":`uv${b}`}function m(b,v,D,F,z){let C=F.fog,U=z.geometry,O=b.isMeshStandardMaterial?F.environment:null,q=(b.isMeshStandardMaterial?t:e).get(b.envMap||O),B=q&&q.mapping===ba?q.image.height:null,X=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,J=j!==void 0?j.length:0,he=0;U.morphAttributes.position!==void 0&&(he=1),U.morphAttributes.normal!==void 0&&(he=2),U.morphAttributes.color!==void 0&&(he=3);let P,V,Q,re;if(X){let kt=Dn[X];P=kt.vertexShader,V=kt.fragmentShader}else P=b.vertexShader,V=b.fragmentShader,c.update(b),Q=c.getVertexShaderID(b),re=c.getFragmentShaderID(b);let ce=i.getRenderTarget(),Me=z.isInstancedMesh===!0,xe=z.isBatchedMesh===!0,ne=!!b.map,_e=!!b.matcap,G=!!q,nt=!!b.aoMap,Ce=!!b.lightMap,Ue=!!b.bumpMap,be=!!b.normalMap,lt=!!b.displacementMap,Oe=!!b.emissiveMap,R=!!b.metalnessMap,S=!!b.roughnessMap,Y=b.anisotropy>0,ae=b.clearcoat>0,se=b.iridescence>0,oe=b.sheen>0,Se=b.transmission>0,ge=Y&&!!b.anisotropyMap,ve=ae&&!!b.clearcoatMap,Ie=ae&&!!b.clearcoatNormalMap,Be=ae&&!!b.clearcoatRoughnessMap,ie=se&&!!b.iridescenceMap,Ze=se&&!!b.iridescenceThicknessMap,I=oe&&!!b.sheenColorMap,te=oe&&!!b.sheenRoughnessMap,pe=!!b.specularMap,le=!!b.specularColorMap,Ee=!!b.specularIntensityMap,Xe=Se&&!!b.transmissionMap,Ke=Se&&!!b.thicknessMap,Ve=!!b.gradientMap,de=!!b.alphaMap,N=b.alphaTest>0,ue=!!b.alphaHash,fe=!!b.extensions,Pe=!!U.attributes.uv1,Ae=!!U.attributes.uv2,Je=!!U.attributes.uv3,Qe=Di;return b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Qe=i.toneMapping),{isWebGL2:l,shaderID:X,shaderType:b.type,shaderName:b.name,vertexShader:P,fragmentShader:V,defines:b.defines,customVertexShaderID:Q,customFragmentShaderID:re,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:xe,instancing:Me,instancingColor:Me&&z.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Mt,map:ne,matcap:_e,envMap:G,envMapMode:G&&q.mapping,envMapCubeUVHeight:B,aoMap:nt,lightMap:Ce,bumpMap:Ue,normalMap:be,displacementMap:f&&lt,emissiveMap:Oe,normalMapObjectSpace:be&&b.normalMapType===Nm,normalMapTangentSpace:be&&b.normalMapType===rd,metalnessMap:R,roughnessMap:S,anisotropy:Y,anisotropyMap:ge,clearcoat:ae,clearcoatMap:ve,clearcoatNormalMap:Ie,clearcoatRoughnessMap:Be,iridescence:se,iridescenceMap:ie,iridescenceThicknessMap:Ze,sheen:oe,sheenColorMap:I,sheenRoughnessMap:te,specularMap:pe,specularColorMap:le,specularIntensityMap:Ee,transmission:Se,transmissionMap:Xe,thicknessMap:Ke,gradientMap:Ve,opaque:b.transparent===!1&&b.blending===Ys,alphaMap:de,alphaTest:N,alphaHash:ue,combine:b.combine,mapUv:ne&&x(b.map.channel),aoMapUv:nt&&x(b.aoMap.channel),lightMapUv:Ce&&x(b.lightMap.channel),bumpMapUv:Ue&&x(b.bumpMap.channel),normalMapUv:be&&x(b.normalMap.channel),displacementMapUv:lt&&x(b.displacementMap.channel),emissiveMapUv:Oe&&x(b.emissiveMap.channel),metalnessMapUv:R&&x(b.metalnessMap.channel),roughnessMapUv:S&&x(b.roughnessMap.channel),anisotropyMapUv:ge&&x(b.anisotropyMap.channel),clearcoatMapUv:ve&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:I&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:te&&x(b.sheenRoughnessMap.channel),specularMapUv:pe&&x(b.specularMap.channel),specularColorMapUv:le&&x(b.specularColorMap.channel),specularIntensityMapUv:Ee&&x(b.specularIntensityMap.channel),transmissionMapUv:Xe&&x(b.transmissionMap.channel),thicknessMapUv:Ke&&x(b.thicknessMap.channel),alphaMapUv:de&&x(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(be||Y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:Pe,vertexUv2s:Ae,vertexUv3s:Je,pointsUvs:z.isPoints===!0&&!!U.attributes.uv&&(ne||de),fog:!!C,useFog:b.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:z.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:he,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,useLegacyLights:i._useLegacyLights,decodeVideoTexture:ne&&b.map.isVideoTexture===!0&&et.getTransfer(b.map.colorSpace)===ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Tn,flipSided:b.side===Ot,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:fe&&b.extensions.derivatives===!0,extensionFragDepth:fe&&b.extensions.fragDepth===!0,extensionDrawBuffers:fe&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:fe&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:fe&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:l||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function d(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)v.push(D),v.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(_(v,b),y(v,b),v.push(i.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function _(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function y(b,v){a.disableAll(),v.isWebGL2&&a.enable(0),v.supportsVertexTextures&&a.enable(1),v.instancing&&a.enable(2),v.instancingColor&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.skinning&&a.enable(4),v.morphTargets&&a.enable(5),v.morphNormals&&a.enable(6),v.morphColors&&a.enable(7),v.premultipliedAlpha&&a.enable(8),v.shadowMapEnabled&&a.enable(9),v.useLegacyLights&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function M(b){let v=g[b.type],D;if(v){let F=Dn[v];D=_g.clone(F.uniforms)}else D=b.uniforms;return D}function E(b,v){let D;for(let F=0,z=h.length;F<z;F++){let C=h[F];if(C.cacheKey===v){D=C,++D.usedTimes;break}}return D===void 0&&(D=new R_(i,v,b,r),h.push(D)),D}function A(b){if(--b.usedTimes===0){let v=h.indexOf(b);h[v]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function k(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:E,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:k}}function I_(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function L_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function wf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ef(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,p,g,x,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function a(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function h(u,f){t.length>1&&t.sort(u||L_),n.length>1&&n.sort(f||wf),s.length>1&&s.sort(f||wf)}function l(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:l,sort:h}}function D_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ef,i.set(n,[o])):s>=r.length?(o=new Ef,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function U_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new we};break;case"SpotLight":t={position:new L,direction:new L,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function N_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function F_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function B_(i,e){let t=new U_,n=N_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)s.probe.push(new L);let r=new L,o=new ke,a=new ke;function c(l,u){let f=0,p=0,g=0;for(let F=0;F<9;F++)s.probe[F].set(0,0,0);let x=0,m=0,d=0,_=0,y=0,M=0,E=0,A=0,T=0,k=0,b=0;l.sort(F_);let v=u===!0?Math.PI:1;for(let F=0,z=l.length;F<z;F++){let C=l[F],U=C.color,O=C.intensity,q=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=U.r*O*v,p+=U.g*O*v,g+=U.b*O*v;else if(C.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(C.sh.coefficients[X],O);b++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity*v),C.castShadow){let j=C.shadow,J=n.get(C);J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,s.directionalShadow[x]=J,s.directionalShadowMap[x]=B,s.directionalShadowMatrix[x]=C.shadow.matrix,M++}s.directional[x]=X,x++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(U).multiplyScalar(O*v),X.distance=q,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,s.spot[d]=X;let j=C.shadow;if(C.map&&(s.spotLightMap[T]=C.map,T++,j.updateMatrices(C),C.castShadow&&k++),s.spotLightMatrix[d]=j.matrix,C.castShadow){let J=n.get(C);J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,s.spotShadow[d]=J,s.spotShadowMap[d]=B,A++}d++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(U).multiplyScalar(O),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),s.rectArea[_]=X,_++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity*v),X.distance=C.distance,X.decay=C.decay,C.castShadow){let j=C.shadow,J=n.get(C);J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,J.shadowCameraNear=j.camera.near,J.shadowCameraFar=j.camera.far,s.pointShadow[m]=J,s.pointShadowMap[m]=B,s.pointShadowMatrix[m]=C.shadow.matrix,E++}s.point[m]=X,m++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(O*v),X.groundColor.copy(C.groundColor).multiplyScalar(O*v),s.hemi[y]=X,y++}}_>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=me.LTC_FLOAT_1,s.rectAreaLTC2=me.LTC_FLOAT_2):(s.rectAreaLTC1=me.LTC_HALF_1,s.rectAreaLTC2=me.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=me.LTC_FLOAT_1,s.rectAreaLTC2=me.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=me.LTC_HALF_1,s.rectAreaLTC2=me.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=g;let D=s.hash;(D.directionalLength!==x||D.pointLength!==m||D.spotLength!==d||D.rectAreaLength!==_||D.hemiLength!==y||D.numDirectionalShadows!==M||D.numPointShadows!==E||D.numSpotShadows!==A||D.numSpotMaps!==T||D.numLightProbes!==b)&&(s.directional.length=x,s.spot.length=d,s.rectArea.length=_,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=A+T-k,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=b,D.directionalLength=x,D.pointLength=m,D.spotLength=d,D.rectAreaLength=_,D.hemiLength=y,D.numDirectionalShadows=M,D.numPointShadows=E,D.numSpotShadows=A,D.numSpotMaps=T,D.numLightProbes=b,s.version=O_++)}function h(l,u){let f=0,p=0,g=0,x=0,m=0,d=u.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){let M=l[_];if(M.isDirectionalLight){let E=s.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),f++}else if(M.isSpotLight){let E=s.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),g++}else if(M.isRectAreaLight){let E=s.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),a.identity(),o.copy(M.matrixWorld),o.premultiply(d),a.extractRotation(o),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let E=s.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){let E=s.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),m++}}}return{setup:c,setupView:h,state:s}}function Af(i,e){let t=new B_(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){t.setup(n,u)}function h(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a}}function z_(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),c;return a===void 0?(c=new Af(i,e),t.set(r,[c])):o>=a.length?(c=new Af(i,e),a.push(c)):c=a[o],c}function s(){t=new WeakMap}return{get:n,dispose:s}}function V_(i,e,t){let n=new zr,s=new Re,r=new Re,o=new ot,a=new rl({depthPacking:Um}),c=new ol,h={},l=t.maxTextureSize,u={[Nn]:Ot,[Ot]:Nn,[Tn]:Tn},f=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:k_,fragmentShader:H_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new De(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yf;let d=this.type;this.render=function(A,T,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=i.getRenderTarget(),v=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Li),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=d!==ei&&this.type===ei,C=d===ei&&this.type!==ei;for(let U=0,O=A.length;U<O;U++){let q=A[U],B=q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let X=B.getFrameExtents();if(s.multiply(X),r.copy(B.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/X.x),s.x=r.x*X.x,B.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/X.y),s.y=r.y*X.y,B.mapSize.y=r.y)),B.map===null||z===!0||C===!0){let J=this.type!==ei?{minFilter:yt,magFilter:yt}:{};B.map!==null&&B.map.dispose(),B.map=new ii(s.x,s.y,J),B.map.texture.name=q.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let j=B.getViewportCount();for(let J=0;J<j;J++){let he=B.getViewport(J);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),F.viewport(o),B.updateMatrices(q,J),n=B.getFrustum(),M(T,k,B.camera,q,this.type)}B.isPointLightShadow!==!0&&this.type===ei&&_(B,k),B.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,v,D)};function _(A,T){let k=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ii(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,k,f,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,k,p,x,null)}function y(A,T,k,b){let v=null,D=k.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)v=D;else if(v=k.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let F=v.uuid,z=T.uuid,C=h[F];C===void 0&&(C={},h[F]=C);let U=C[z];U===void 0&&(U=v.clone(),C[z]=U,T.addEventListener("dispose",E)),v=U}if(v.visible=T.visible,v.wireframe=T.wireframe,b===ei?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:u[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,k.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let F=i.properties.get(v);F.light=k}return v}function M(A,T,k,b,v){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===ei)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld);let z=e.update(A),C=A.material;if(Array.isArray(C)){let U=z.groups;for(let O=0,q=U.length;O<q;O++){let B=U[O],X=C[B.materialIndex];if(X&&X.visible){let j=y(A,X,b,v);A.onBeforeShadow(i,A,T,k,z,j,B),i.renderBufferDirect(k,null,z,j,A,B),A.onAfterShadow(i,A,T,k,z,j,B)}}}else if(C.visible){let U=y(A,C,b,v);A.onBeforeShadow(i,A,T,k,z,U,null),i.renderBufferDirect(k,null,z,U,A,null),A.onAfterShadow(i,A,T,k,z,U,null)}}let F=A.children;for(let z=0,C=F.length;z<C;z++)M(F[z],T,k,b,v)}function E(A){A.target.removeEventListener("dispose",E);for(let k in h){let b=h[k],v=A.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}function G_(i,e,t){let n=t.isWebGL2;function s(){let N=!1,ue=new ot,fe=null,Pe=new ot(0,0,0,0);return{setMask:function(Ae){fe!==Ae&&!N&&(i.colorMask(Ae,Ae,Ae,Ae),fe=Ae)},setLocked:function(Ae){N=Ae},setClear:function(Ae,Je,Qe,Et,kt){kt===!0&&(Ae*=Et,Je*=Et,Qe*=Et),ue.set(Ae,Je,Qe,Et),Pe.equals(ue)===!1&&(i.clearColor(Ae,Je,Qe,Et),Pe.copy(ue))},reset:function(){N=!1,fe=null,Pe.set(-1,0,0,0)}}}function r(){let N=!1,ue=null,fe=null,Pe=null;return{setTest:function(Ae){Ae?xe(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(Ae){ue!==Ae&&!N&&(i.depthMask(Ae),ue=Ae)},setFunc:function(Ae){if(fe!==Ae){switch(Ae){case lm:i.depthFunc(i.NEVER);break;case hm:i.depthFunc(i.ALWAYS);break;case um:i.depthFunc(i.LESS);break;case Ko:i.depthFunc(i.LEQUAL);break;case fm:i.depthFunc(i.EQUAL);break;case dm:i.depthFunc(i.GEQUAL);break;case pm:i.depthFunc(i.GREATER);break;case mm:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Ae}},setLocked:function(Ae){N=Ae},setClear:function(Ae){Pe!==Ae&&(i.clearDepth(Ae),Pe=Ae)},reset:function(){N=!1,ue=null,fe=null,Pe=null}}}function o(){let N=!1,ue=null,fe=null,Pe=null,Ae=null,Je=null,Qe=null,Et=null,kt=null;return{setTest:function(at){N||(at?xe(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(at){ue!==at&&!N&&(i.stencilMask(at),ue=at)},setFunc:function(at,Ht,Ln){(fe!==at||Pe!==Ht||Ae!==Ln)&&(i.stencilFunc(at,Ht,Ln),fe=at,Pe=Ht,Ae=Ln)},setOp:function(at,Ht,Ln){(Je!==at||Qe!==Ht||Et!==Ln)&&(i.stencilOp(at,Ht,Ln),Je=at,Qe=Ht,Et=Ln)},setLocked:function(at){N=at},setClear:function(at){kt!==at&&(i.clearStencil(at),kt=at)},reset:function(){N=!1,ue=null,fe=null,Pe=null,Ae=null,Je=null,Qe=null,Et=null,kt=null}}}let a=new s,c=new r,h=new o,l=new WeakMap,u=new WeakMap,f={},p={},g=new WeakMap,x=[],m=null,d=!1,_=null,y=null,M=null,E=null,A=null,T=null,k=null,b=new we(0,0,0),v=0,D=!1,F=null,z=null,C=null,U=null,O=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(j)[1]),B=X>=1):j.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),B=X>=2);let J=null,he={},P=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),Q=new ot().fromArray(P),re=new ot().fromArray(V);function ce(N,ue,fe,Pe){let Ae=new Uint8Array(4),Je=i.createTexture();i.bindTexture(N,Je),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<fe;Qe++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(ue,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(ue+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Je}let Me={};Me[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Me[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),h.setClear(0),xe(i.DEPTH_TEST),c.setFunc(Ko),Oe(!1),R(ru),xe(i.CULL_FACE),be(Li);function xe(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function ne(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function _e(N,ue){return p[N]!==ue?(i.bindFramebuffer(N,ue),p[N]=ue,n&&(N===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ue),N===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ue)),!0):!1}function G(N,ue){let fe=x,Pe=!1;if(N)if(fe=g.get(ue),fe===void 0&&(fe=[],g.set(ue,fe)),N.isWebGLMultipleRenderTargets){let Ae=N.texture;if(fe.length!==Ae.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Je=0,Qe=Ae.length;Je<Qe;Je++)fe[Je]=i.COLOR_ATTACHMENT0+Je;fe.length=Ae.length,Pe=!0}}else fe[0]!==i.COLOR_ATTACHMENT0&&(fe[0]=i.COLOR_ATTACHMENT0,Pe=!0);else fe[0]!==i.BACK&&(fe[0]=i.BACK,Pe=!0);Pe&&(t.isWebGL2?i.drawBuffers(fe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(fe))}function nt(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let Ce={[rs]:i.FUNC_ADD,[$p]:i.FUNC_SUBTRACT,[Zp]:i.FUNC_REVERSE_SUBTRACT};if(n)Ce[lu]=i.MIN,Ce[hu]=i.MAX;else{let N=e.get("EXT_blend_minmax");N!==null&&(Ce[lu]=N.MIN_EXT,Ce[hu]=N.MAX_EXT)}let Ue={[Kp]:i.ZERO,[jp]:i.ONE,[Jp]:i.SRC_COLOR,[Vc]:i.SRC_ALPHA,[sm]:i.SRC_ALPHA_SATURATE,[nm]:i.DST_COLOR,[em]:i.DST_ALPHA,[Qp]:i.ONE_MINUS_SRC_COLOR,[Gc]:i.ONE_MINUS_SRC_ALPHA,[im]:i.ONE_MINUS_DST_COLOR,[tm]:i.ONE_MINUS_DST_ALPHA,[rm]:i.CONSTANT_COLOR,[om]:i.ONE_MINUS_CONSTANT_COLOR,[am]:i.CONSTANT_ALPHA,[cm]:i.ONE_MINUS_CONSTANT_ALPHA};function be(N,ue,fe,Pe,Ae,Je,Qe,Et,kt,at){if(N===Li){d===!0&&(ne(i.BLEND),d=!1);return}if(d===!1&&(xe(i.BLEND),d=!0),N!==Yp){if(N!==_||at!==D){if((y!==rs||A!==rs)&&(i.blendEquation(i.FUNC_ADD),y=rs,A=rs),at)switch(N){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ou:i.blendFunc(i.ONE,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ou:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,E=null,T=null,k=null,b.set(0,0,0),v=0,_=N,D=at}return}Ae=Ae||ue,Je=Je||fe,Qe=Qe||Pe,(ue!==y||Ae!==A)&&(i.blendEquationSeparate(Ce[ue],Ce[Ae]),y=ue,A=Ae),(fe!==M||Pe!==E||Je!==T||Qe!==k)&&(i.blendFuncSeparate(Ue[fe],Ue[Pe],Ue[Je],Ue[Qe]),M=fe,E=Pe,T=Je,k=Qe),(Et.equals(b)===!1||kt!==v)&&(i.blendColor(Et.r,Et.g,Et.b,kt),b.copy(Et),v=kt),_=N,D=!1}function lt(N,ue){N.side===Tn?ne(i.CULL_FACE):xe(i.CULL_FACE);let fe=N.side===Ot;ue&&(fe=!fe),Oe(fe),N.blending===Ys&&N.transparent===!1?be(Li):be(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),c.setFunc(N.depthFunc),c.setTest(N.depthTest),c.setMask(N.depthWrite),a.setMask(N.colorWrite);let Pe=N.stencilWrite;h.setTest(Pe),Pe&&(h.setMask(N.stencilWriteMask),h.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),h.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Y(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(N){F!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),F=N)}function R(N){N!==Xp?(xe(i.CULL_FACE),N!==z&&(N===ru?i.cullFace(i.BACK):N===qp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),z=N}function S(N){N!==C&&(B&&i.lineWidth(N),C=N)}function Y(N,ue,fe){N?(xe(i.POLYGON_OFFSET_FILL),(U!==ue||O!==fe)&&(i.polygonOffset(ue,fe),U=ue,O=fe)):ne(i.POLYGON_OFFSET_FILL)}function ae(N){N?xe(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function se(N){N===void 0&&(N=i.TEXTURE0+q-1),J!==N&&(i.activeTexture(N),J=N)}function oe(N,ue,fe){fe===void 0&&(J===null?fe=i.TEXTURE0+q-1:fe=J);let Pe=he[fe];Pe===void 0&&(Pe={type:void 0,texture:void 0},he[fe]=Pe),(Pe.type!==N||Pe.texture!==ue)&&(J!==fe&&(i.activeTexture(fe),J=fe),i.bindTexture(N,ue||Me[N]),Pe.type=N,Pe.texture=ue)}function Se(){let N=he[J];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ge(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Be(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ze(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function I(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function le(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(N){Q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function Xe(N){re.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),re.copy(N))}function Ke(N,ue){let fe=u.get(ue);fe===void 0&&(fe=new WeakMap,u.set(ue,fe));let Pe=fe.get(N);Pe===void 0&&(Pe=i.getUniformBlockIndex(ue,N.name),fe.set(N,Pe))}function Ve(N,ue){let Pe=u.get(ue).get(N);l.get(ue)!==Pe&&(i.uniformBlockBinding(ue,Pe,N.__bindingPointIndex),l.set(ue,Pe))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},J=null,he={},p={},g=new WeakMap,x=[],m=null,d=!1,_=null,y=null,M=null,E=null,A=null,T=null,k=null,b=new we(0,0,0),v=0,D=!1,F=null,z=null,C=null,U=null,O=null,Q.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),h.reset()}return{buffers:{color:a,depth:c,stencil:h},enable:xe,disable:ne,bindFramebuffer:_e,drawBuffers:G,useProgram:nt,setBlending:be,setMaterial:lt,setFlipSided:Oe,setCullFace:R,setLineWidth:S,setPolygonOffset:Y,setScissorTest:ae,activeTexture:se,bindTexture:oe,unbindTexture:Se,compressedTexImage2D:ge,compressedTexImage3D:ve,texImage2D:pe,texImage3D:le,updateUBOMapping:Ke,uniformBlockBinding:Ve,texStorage2D:I,texStorage3D:te,texSubImage2D:Ie,texSubImage3D:Be,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ze,scissor:Ee,viewport:Xe,reset:de}}function W_(i,e,t,n,s,r,o){let a=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return p?new OffscreenCanvas(R,S):Fr("canvas")}function x(R,S,Y,ae){let se=1;if((R.width>ae||R.height>ae)&&(se=ae/Math.max(R.width,R.height)),se<1||S===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let oe=S?na:Math.floor,Se=oe(se*R.width),ge=oe(se*R.height);u===void 0&&(u=g(Se,ge));let ve=Y?g(Se,ge):u;return ve.width=Se,ve.height=ge,ve.getContext("2d").drawImage(R,0,0,Se,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Se+"x"+ge+")."),ve}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function m(R){return $c(R.width)&&$c(R.height)}function d(R){return a?!1:R.wrapS!==an||R.wrapT!==an||R.minFilter!==yt&&R.minFilter!==Wt}function _(R,S){return R.generateMipmaps&&S&&R.minFilter!==yt&&R.minFilter!==Wt}function y(R){i.generateMipmap(R)}function M(R,S,Y,ae,se=!1){if(a===!1)return S;if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let oe=S;if(S===i.RED&&(Y===i.FLOAT&&(oe=i.R32F),Y===i.HALF_FLOAT&&(oe=i.R16F),Y===i.UNSIGNED_BYTE&&(oe=i.R8)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(oe=i.R8UI),Y===i.UNSIGNED_SHORT&&(oe=i.R16UI),Y===i.UNSIGNED_INT&&(oe=i.R32UI),Y===i.BYTE&&(oe=i.R8I),Y===i.SHORT&&(oe=i.R16I),Y===i.INT&&(oe=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(oe=i.RG32F),Y===i.HALF_FLOAT&&(oe=i.RG16F),Y===i.UNSIGNED_BYTE&&(oe=i.RG8)),S===i.RGBA){let Se=se?Jo:et.getTransfer(ae);Y===i.FLOAT&&(oe=i.RGBA32F),Y===i.HALF_FLOAT&&(oe=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(oe=Se===ht?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function E(R,S,Y){return _(R,Y)===!0||R.isFramebufferTexture&&R.minFilter!==yt&&R.minFilter!==Wt?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function A(R){return R===yt||R===jo||R===Pr?i.NEAREST:i.LINEAR}function T(R){let S=R.target;S.removeEventListener("dispose",T),b(S),S.isVideoTexture&&l.delete(S)}function k(R){let S=R.target;S.removeEventListener("dispose",k),D(S)}function b(R){let S=n.get(R);if(S.__webglInit===void 0)return;let Y=R.source,ae=f.get(Y);if(ae){let se=ae[S.__cacheKey];se.usedTimes--,se.usedTimes===0&&v(R),Object.keys(ae).length===0&&f.delete(Y)}n.remove(R)}function v(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let Y=R.source,ae=f.get(Y);delete ae[S.__cacheKey],o.memory.textures--}function D(R){let S=R.texture,Y=n.get(R),ae=n.get(S);if(ae.__webglTexture!==void 0&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(Y.__webglFramebuffer[se]))for(let oe=0;oe<Y.__webglFramebuffer[se].length;oe++)i.deleteFramebuffer(Y.__webglFramebuffer[se][oe]);else i.deleteFramebuffer(Y.__webglFramebuffer[se]);Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer[se])}else{if(Array.isArray(Y.__webglFramebuffer))for(let se=0;se<Y.__webglFramebuffer.length;se++)i.deleteFramebuffer(Y.__webglFramebuffer[se]);else i.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let se=0;se<Y.__webglColorRenderbuffer.length;se++)Y.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(Y.__webglColorRenderbuffer[se]);Y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let se=0,oe=S.length;se<oe;se++){let Se=n.get(S[se]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),o.memory.textures--),n.remove(S[se])}n.remove(S),n.remove(R)}let F=0;function z(){F=0}function C(){let R=F;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),F+=1,R}function U(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function O(R,S){let Y=n.get(R);if(R.isVideoTexture&&lt(R),R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){let ae=R.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Y,R,S);return}}t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function q(R,S){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){Q(Y,R,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function B(R,S){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){Q(Y,R,S);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function X(R,S){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){re(Y,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}let j={[Cn]:i.REPEAT,[an]:i.CLAMP_TO_EDGE,[Nr]:i.MIRRORED_REPEAT},J={[yt]:i.NEAREST,[jo]:i.NEAREST_MIPMAP_NEAREST,[Pr]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[El]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},he={[Om]:i.NEVER,[Vm]:i.ALWAYS,[Fm]:i.LESS,[od]:i.LEQUAL,[Bm]:i.EQUAL,[Hm]:i.GEQUAL,[zm]:i.GREATER,[km]:i.NOTEQUAL};function P(R,S,Y){if(Y?(i.texParameteri(R,i.TEXTURE_WRAP_S,j[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,j[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,j[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,J[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,J[S.minFilter])):(i.texParameteri(R,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(R,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(S.wrapS!==an||S.wrapT!==an)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(R,i.TEXTURE_MAG_FILTER,A(S.magFilter)),i.texParameteri(R,i.TEXTURE_MIN_FILTER,A(S.minFilter)),S.minFilter!==yt&&S.minFilter!==Wt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,he[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===yt||S.minFilter!==Pr&&S.minFilter!==Ni||S.type===ti&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===Or&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(i.texParameterf(R,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function V(R,S){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",T));let ae=S.source,se=f.get(ae);se===void 0&&(se={},f.set(ae,se));let oe=U(S);if(oe!==R.__cacheKey){se[oe]===void 0&&(se[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),se[oe].usedTimes++;let Se=se[R.__cacheKey];Se!==void 0&&(se[R.__cacheKey].usedTimes--,Se.usedTimes===0&&v(S)),R.__cacheKey=oe,R.__webglTexture=se[oe].texture}return Y}function Q(R,S,Y){let ae=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ae=i.TEXTURE_3D);let se=V(R,S),oe=S.source;t.bindTexture(ae,R.__webglTexture,i.TEXTURE0+Y);let Se=n.get(oe);if(oe.version!==Se.__version||se===!0){t.activeTexture(i.TEXTURE0+Y);let ge=et.getPrimaries(et.workingColorSpace),ve=S.colorSpace===gn?null:et.getPrimaries(S.colorSpace),Ie=S.colorSpace===gn||ge===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Be=d(S)&&m(S.image)===!1,ie=x(S.image,Be,!1,s.maxTextureSize);ie=Oe(S,ie);let Ze=m(ie)||a,I=r.convert(S.format,S.colorSpace),te=r.convert(S.type),pe=M(S.internalFormat,I,te,S.colorSpace,S.isVideoTexture);P(ae,S,Ze);let le,Ee=S.mipmaps,Xe=a&&S.isVideoTexture!==!0&&pe!==nd,Ke=Se.__version===void 0||se===!0,Ve=E(S,ie,Ze);if(S.isDepthTexture)pe=i.DEPTH_COMPONENT,a?S.type===ti?pe=i.DEPTH_COMPONENT32F:S.type===Pi?pe=i.DEPTH_COMPONENT24:S.type===as?pe=i.DEPTH24_STENCIL8:pe=i.DEPTH_COMPONENT16:S.type===ti&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===cs&&pe===i.DEPTH_COMPONENT&&S.type!==Al&&S.type!==Pi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Pi,te=r.convert(S.type)),S.format===Js&&pe===i.DEPTH_COMPONENT&&(pe=i.DEPTH_STENCIL,S.type!==as&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=as,te=r.convert(S.type))),Ke&&(Xe?t.texStorage2D(i.TEXTURE_2D,1,pe,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,pe,ie.width,ie.height,0,I,te,null));else if(S.isDataTexture)if(Ee.length>0&&Ze){Xe&&Ke&&t.texStorage2D(i.TEXTURE_2D,Ve,pe,Ee[0].width,Ee[0].height);for(let de=0,N=Ee.length;de<N;de++)le=Ee[de],Xe?t.texSubImage2D(i.TEXTURE_2D,de,0,0,le.width,le.height,I,te,le.data):t.texImage2D(i.TEXTURE_2D,de,pe,le.width,le.height,0,I,te,le.data);S.generateMipmaps=!1}else Xe?(Ke&&t.texStorage2D(i.TEXTURE_2D,Ve,pe,ie.width,ie.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,I,te,ie.data)):t.texImage2D(i.TEXTURE_2D,0,pe,ie.width,ie.height,0,I,te,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xe&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,pe,Ee[0].width,Ee[0].height,ie.depth);for(let de=0,N=Ee.length;de<N;de++)le=Ee[de],S.format!==mn?I!==null?Xe?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,le.width,le.height,ie.depth,I,le.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,pe,le.width,le.height,ie.depth,0,le.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,le.width,le.height,ie.depth,I,te,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,pe,le.width,le.height,ie.depth,0,I,te,le.data)}else{Xe&&Ke&&t.texStorage2D(i.TEXTURE_2D,Ve,pe,Ee[0].width,Ee[0].height);for(let de=0,N=Ee.length;de<N;de++)le=Ee[de],S.format!==mn?I!==null?Xe?t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,le.width,le.height,I,le.data):t.compressedTexImage2D(i.TEXTURE_2D,de,pe,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?t.texSubImage2D(i.TEXTURE_2D,de,0,0,le.width,le.height,I,te,le.data):t.texImage2D(i.TEXTURE_2D,de,pe,le.width,le.height,0,I,te,le.data)}else if(S.isDataArrayTexture)Xe?(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,pe,ie.width,ie.height,ie.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,I,te,ie.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,ie.width,ie.height,ie.depth,0,I,te,ie.data);else if(S.isData3DTexture)Xe?(Ke&&t.texStorage3D(i.TEXTURE_3D,Ve,pe,ie.width,ie.height,ie.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,I,te,ie.data)):t.texImage3D(i.TEXTURE_3D,0,pe,ie.width,ie.height,ie.depth,0,I,te,ie.data);else if(S.isFramebufferTexture){if(Ke)if(Xe)t.texStorage2D(i.TEXTURE_2D,Ve,pe,ie.width,ie.height);else{let de=ie.width,N=ie.height;for(let ue=0;ue<Ve;ue++)t.texImage2D(i.TEXTURE_2D,ue,pe,de,N,0,I,te,null),de>>=1,N>>=1}}else if(Ee.length>0&&Ze){Xe&&Ke&&t.texStorage2D(i.TEXTURE_2D,Ve,pe,Ee[0].width,Ee[0].height);for(let de=0,N=Ee.length;de<N;de++)le=Ee[de],Xe?t.texSubImage2D(i.TEXTURE_2D,de,0,0,I,te,le):t.texImage2D(i.TEXTURE_2D,de,pe,I,te,le);S.generateMipmaps=!1}else Xe?(Ke&&t.texStorage2D(i.TEXTURE_2D,Ve,pe,ie.width,ie.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,I,te,ie)):t.texImage2D(i.TEXTURE_2D,0,pe,I,te,ie);_(S,Ze)&&y(ae),Se.__version=oe.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function re(R,S,Y){if(S.image.length!==6)return;let ae=V(R,S),se=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Y);let oe=n.get(se);if(se.version!==oe.__version||ae===!0){t.activeTexture(i.TEXTURE0+Y);let Se=et.getPrimaries(et.workingColorSpace),ge=S.colorSpace===gn?null:et.getPrimaries(S.colorSpace),ve=S.colorSpace===gn||Se===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Ie=S.isCompressedTexture||S.image[0].isCompressedTexture,Be=S.image[0]&&S.image[0].isDataTexture,ie=[];for(let de=0;de<6;de++)!Ie&&!Be?ie[de]=x(S.image[de],!1,!0,s.maxCubemapSize):ie[de]=Be?S.image[de].image:S.image[de],ie[de]=Oe(S,ie[de]);let Ze=ie[0],I=m(Ze)||a,te=r.convert(S.format,S.colorSpace),pe=r.convert(S.type),le=M(S.internalFormat,te,pe,S.colorSpace),Ee=a&&S.isVideoTexture!==!0,Xe=oe.__version===void 0||ae===!0,Ke=E(S,Ze,I);P(i.TEXTURE_CUBE_MAP,S,I);let Ve;if(Ie){Ee&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,le,Ze.width,Ze.height);for(let de=0;de<6;de++){Ve=ie[de].mipmaps;for(let N=0;N<Ve.length;N++){let ue=Ve[N];S.format!==mn?te!==null?Ee?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,0,0,ue.width,ue.height,te,ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,le,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,0,0,ue.width,ue.height,te,pe,ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,le,ue.width,ue.height,0,te,pe,ue.data)}}}else{Ve=S.mipmaps,Ee&&Xe&&(Ve.length>0&&Ke++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,le,ie[0].width,ie[0].height));for(let de=0;de<6;de++)if(Be){Ee?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ie[de].width,ie[de].height,te,pe,ie[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,le,ie[de].width,ie[de].height,0,te,pe,ie[de].data);for(let N=0;N<Ve.length;N++){let fe=Ve[N].image[de].image;Ee?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,0,0,fe.width,fe.height,te,pe,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,le,fe.width,fe.height,0,te,pe,fe.data)}}else{Ee?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,te,pe,ie[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,le,te,pe,ie[de]);for(let N=0;N<Ve.length;N++){let ue=Ve[N];Ee?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,0,0,te,pe,ue.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,le,te,pe,ue.image[de])}}}_(S,I)&&y(i.TEXTURE_CUBE_MAP),oe.__version=se.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ce(R,S,Y,ae,se,oe){let Se=r.convert(Y.format,Y.colorSpace),ge=r.convert(Y.type),ve=M(Y.internalFormat,Se,ge,Y.colorSpace);if(!n.get(S).__hasExternalTextures){let Be=Math.max(1,S.width>>oe),ie=Math.max(1,S.height>>oe);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,oe,ve,Be,ie,S.depth,0,Se,ge,null):t.texImage2D(se,oe,ve,Be,ie,0,Se,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),be(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,se,n.get(Y).__webglTexture,0,Ue(S)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,se,n.get(Y).__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(R,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer&&!S.stencilBuffer){let ae=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Y||be(S)){let se=S.depthTexture;se&&se.isDepthTexture&&(se.type===ti?ae=i.DEPTH_COMPONENT32F:se.type===Pi&&(ae=i.DEPTH_COMPONENT24));let oe=Ue(S);be(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,ae,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,ae,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,ae,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,R)}else if(S.depthBuffer&&S.stencilBuffer){let ae=Ue(S);Y&&be(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,i.DEPTH24_STENCIL8,S.width,S.height):be(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,R)}else{let ae=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let se=0;se<ae.length;se++){let oe=ae[se],Se=r.convert(oe.format,oe.colorSpace),ge=r.convert(oe.type),ve=M(oe.internalFormat,Se,ge,oe.colorSpace),Ie=Ue(S);Y&&be(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,ve,S.width,S.height):be(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,ve,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ve,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),O(S.depthTexture,0);let ae=n.get(S.depthTexture).__webglTexture,se=Ue(S);if(S.depthTexture.format===cs)be(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(S.depthTexture.format===Js)be(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function ne(R){let S=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");xe(S.__webglFramebuffer,R)}else if(Y){S.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ae]),S.__webglDepthbuffer[ae]=i.createRenderbuffer(),Me(S.__webglDepthbuffer[ae],R,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),Me(S.__webglDepthbuffer,R,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(R,S,Y){let ae=n.get(R);S!==void 0&&ce(ae.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ne(R)}function G(R){let S=R.texture,Y=n.get(R),ae=n.get(S);R.addEventListener("dispose",k),R.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=S.version,o.memory.textures++);let se=R.isWebGLCubeRenderTarget===!0,oe=R.isWebGLMultipleRenderTargets===!0,Se=m(R)||a;if(se){Y.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(a&&S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[ge]=[];for(let ve=0;ve<S.mipmaps.length;ve++)Y.__webglFramebuffer[ge][ve]=i.createFramebuffer()}else Y.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ge=0;ge<S.mipmaps.length;ge++)Y.__webglFramebuffer[ge]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(oe)if(s.drawBuffers){let ge=R.texture;for(let ve=0,Ie=ge.length;ve<Ie;ve++){let Be=n.get(ge[ve]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&be(R)===!1){let ge=oe?S:[S];Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ve=0;ve<ge.length;ve++){let Ie=ge[ve];Y.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ve]);let Be=r.convert(Ie.format,Ie.colorSpace),ie=r.convert(Ie.type),Ze=M(Ie.internalFormat,Be,ie,Ie.colorSpace,R.isXRRenderTarget===!0),I=Ue(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,I,Ze,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(Y.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),P(i.TEXTURE_CUBE_MAP,S,Se);for(let ge=0;ge<6;ge++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)ce(Y.__webglFramebuffer[ge][ve],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ve);else ce(Y.__webglFramebuffer[ge],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);_(S,Se)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){let ge=R.texture;for(let ve=0,Ie=ge.length;ve<Ie;ve++){let Be=ge[ve],ie=n.get(Be);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),P(i.TEXTURE_2D,Be,Se),ce(Y.__webglFramebuffer,R,Be,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,0),_(Be,Se)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?ge=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ge,ae.__webglTexture),P(ge,S,Se),a&&S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)ce(Y.__webglFramebuffer[ve],R,S,i.COLOR_ATTACHMENT0,ge,ve);else ce(Y.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ge,0);_(S,Se)&&y(ge),t.unbindTexture()}R.depthBuffer&&ne(R)}function nt(R){let S=m(R)||a,Y=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let ae=0,se=Y.length;ae<se;ae++){let oe=Y[ae];if(_(oe,S)){let Se=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ge=n.get(oe).__webglTexture;t.bindTexture(Se,ge),y(Se),t.unbindTexture()}}}function Ce(R){if(a&&R.samples>0&&be(R)===!1){let S=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],Y=R.width,ae=R.height,se=i.COLOR_BUFFER_BIT,oe=[],Se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(R),ve=R.isWebGLMultipleRenderTargets===!0;if(ve)for(let Ie=0;Ie<S.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ie=0;Ie<S.length;Ie++){oe.push(i.COLOR_ATTACHMENT0+Ie),R.depthBuffer&&oe.push(Se);let Be=ge.__ignoreDepthValues!==void 0?ge.__ignoreDepthValues:!1;if(Be===!1&&(R.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ve&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Ie]),Be===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Se]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Se])),ve){let ie=n.get(S[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,Y,ae,0,0,Y,ae,se,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ie=0;Ie<S.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Ie]);let Be=n.get(S[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}}function Ue(R){return Math.min(s.maxSamples,R.samples)}function be(R){let S=n.get(R);return a&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function lt(R){let S=o.render.frame;l.get(R)!==S&&(l.set(R,S),R.update())}function Oe(R,S){let Y=R.colorSpace,ae=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Yc||Y!==Mt&&Y!==gn&&(et.getTransfer(Y)===ht?a===!1?e.has("EXT_sRGB")===!0&&ae===mn?(R.format=Yc,R.minFilter=Wt,R.generateMipmaps=!1):S=ia.sRGBToLinear(S):(ae!==mn||se!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}this.allocateTextureUnit=C,this.resetTextureUnits=z,this.setTexture2D=O,this.setTexture2DArray=q,this.setTexture3D=B,this.setTextureCube=X,this.rebindTextures=_e,this.setupRenderTarget=G,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=be}function X_(i,e,t){let n=t.isWebGL2;function s(r,o=gn){let a,c=et.getTransfer(o);if(r===Ui)return i.UNSIGNED_BYTE;if(r===jf)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Jf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===wm)return i.BYTE;if(r===Em)return i.SHORT;if(r===Al)return i.UNSIGNED_SHORT;if(r===Kf)return i.INT;if(r===Pi)return i.UNSIGNED_INT;if(r===ti)return i.FLOAT;if(r===Or)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Am)return i.ALPHA;if(r===mn)return i.RGBA;if(r===Tm)return i.LUMINANCE;if(r===Rm)return i.LUMINANCE_ALPHA;if(r===cs)return i.DEPTH_COMPONENT;if(r===Js)return i.DEPTH_STENCIL;if(r===Yc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Cm)return i.RED;if(r===Qf)return i.RED_INTEGER;if(r===Pm)return i.RG;if(r===ed)return i.RG_INTEGER;if(r===td)return i.RGBA_INTEGER;if(r===lc||r===hc||r===uc||r===fc)if(c===ht)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===lc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===hc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===uc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===fc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===lc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===hc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===uc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===fc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===fu||r===du||r===pu||r===mu)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===fu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===du)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===pu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===mu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===nd)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===gu||r===xu)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===gu)return c===ht?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===xu)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===yu||r===_u||r===Mu||r===vu||r===bu||r===Su||r===wu||r===Eu||r===Au||r===Tu||r===Ru||r===Cu||r===Pu||r===Iu)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===yu)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_u)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Mu)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===vu)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===bu)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Su)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wu)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Eu)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Au)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Tu)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ru)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cu)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Pu)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Iu)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===dc||r===Lu||r===Du)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===dc)return c===ht?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Lu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Du)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Im||r===Uu||r===Nu||r===Ou)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===dc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Uu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Nu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ou)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===as?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}function Y_(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ld(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,y,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),l(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,_,y):d.isSpriteMaterial?h(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ot&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ot&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*y,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ot&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $_(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,y){let M=y.program;n.uniformBlockBinding(_,M)}function h(_,y){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(_,E);let A=e.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function l(_){let y=u();_.__bindingPointIndex=y;let M=i.createBuffer(),E=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=s[_.id],M=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,T=M.length;A<T;A++){let k=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,v=k.length;b<v;b++){let D=k[b];if(p(D,A,b,E)===!0){let F=D.__offset,z=Array.isArray(D.value)?D.value:[D.value],C=0;for(let U=0;U<z.length;U++){let O=z[U],q=x(O);typeof O=="number"||typeof O=="boolean"?(D.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,F+C,D.__data)):O.isMatrix3?(D.__data[0]=O.elements[0],D.__data[1]=O.elements[1],D.__data[2]=O.elements[2],D.__data[3]=0,D.__data[4]=O.elements[3],D.__data[5]=O.elements[4],D.__data[6]=O.elements[5],D.__data[7]=0,D.__data[8]=O.elements[6],D.__data[9]=O.elements[7],D.__data[10]=O.elements[8],D.__data[11]=0):(O.toArray(D.__data,C),C+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,y,M,E){let A=_.value,T=y+"_"+M;if(E[T]===void 0)return typeof A=="number"||typeof A=="boolean"?E[T]=A:E[T]=A.clone(),!0;{let k=E[T];if(typeof A=="number"||typeof A=="boolean"){if(k!==A)return E[T]=A,!0}else if(k.equals(A)===!1)return k.copy(A),!0}return!1}function g(_){let y=_.uniforms,M=0,E=16;for(let T=0,k=y.length;T<k;T++){let b=Array.isArray(y[T])?y[T]:[y[T]];for(let v=0,D=b.length;v<D;v++){let F=b[v],z=Array.isArray(F.value)?F.value:[F.value];for(let C=0,U=z.length;C<U;C++){let O=z[C],q=x(O),B=M%E;B!==0&&E-B<q.boundary&&(M+=E-B),F.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=q.storage}}}let A=M%E;return A>0&&(M+=E-A),_.__size=M,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:h,dispose:d}}function Hf(i,e,t,n,s,r,o){let a=ul.distanceSqToPoint(i);if(a<t){let c=new L;ul.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}function Zo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function J_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Q_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Vf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function gd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function eM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return li;case"vector":case"vector2":case"vector3":case"vector4":return hi;case"color":return ya;case"quaternion":return Fn;case"bool":case"boolean":return zi;case"string":return ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function tM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=eM(i.type);if(i.times===void 0){let t=[],n=[];gd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function qf(i,e){return i.distance-e.distance}function Sl(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Sl(s[r],e,t,!0)}}var wl,ms,gs,Xp,ru,qp,Yf,Yr,ei,Nn,Ot,Tn,Li,Ys,ou,au,cu,Yp,rs,$p,Zp,lu,hu,Kp,jp,Jp,Qp,Vc,Gc,em,tm,nm,im,sm,rm,om,am,cm,lm,hm,um,Ko,fm,dm,pm,mm,$f,gm,xm,Di,ym,_m,Mm,$r,vm,bm,uu,Sm,Zf,Ks,js,Wc,Xc,ba,Cn,an,Nr,yt,jo,Pr,Wt,El,Ni,Ui,wm,Em,Al,Kf,Pi,ti,Or,jf,Jf,as,Am,mn,Tm,Rm,cs,Js,Cm,Qf,Pm,ed,td,lc,hc,uc,fc,fu,du,pu,mu,nd,gu,xu,yu,_u,Mu,vu,bu,Su,wu,Eu,Au,Tu,Ru,Cu,Pu,Iu,dc,Lu,Du,Im,Uu,Nu,Ou,Qs,hs,pc,Fu,Bu,zu,Lm,id,Sa,Zr,sd,ls,Dm,Um,rd,Nm,gn,it,Mt,Tl,wa,Jo,ht,Qo,ea,Ts,ku,Om,Fm,Bm,od,zm,km,Hm,Vm,qc,Hu,Yc,ni,ta,On,Ut,Vu,Ir,er,Yt,Re,Ye,mc,Gu,Wu,Xu,bo,sg,et,Rs,ia,rg,sa,og,Lt,ot,Zc,ii,ra,Kc,Jt,L,yc,qu,Qt,$n,wn,So,Cs,Ps,Is,Ei,Ai,es,Sr,wo,Eo,ts,ag,wr,Mc,cn,Zn,vc,Ao,Ti,bc,To,Sc,si,ke,Ls,En,cg,lg,Ri,Ro,rn,Yu,$u,oa,Br,hg,Zu,Ds,Kn,Co,Er,ug,fg,Ku,ju,Ju,dg,pg,ut,An,jn,wc,Jn,Us,Ns,Qu,Ec,Ac,Tc,Po,Ws,cd,Ci,Io,we,Nt,mg,ln,en,xt,Lo,_t,aa,ca,qt,gg,pn,Cc,Os,on,Ar,Tt,Ft,ef,ns,Do,tf,Fs,Bs,zs,Pc,Uo,No,Oo,Fo,nf,sf,rf,Bo,zo,De,tn,_g,Mg,vg,ri,la,gt,ks,Hs,jc,ha,Jc,Ic,bg,Sg,Xt,is,Ho,zr,oi,Eg,Ag,Tg,Rg,Cg,Pg,Ig,Lg,Dg,Ug,Ng,Og,Fg,Bg,zg,kg,Hg,Vg,Gg,Wg,Xg,qg,Yg,$g,Zg,Kg,jg,Jg,Qg,e0,t0,n0,i0,s0,r0,o0,a0,c0,l0,h0,u0,f0,d0,p0,m0,g0,x0,y0,_0,M0,v0,b0,S0,w0,E0,A0,T0,R0,C0,P0,I0,L0,D0,U0,N0,O0,F0,B0,z0,k0,H0,V0,G0,W0,X0,q0,Y0,$0,Z0,K0,j0,J0,Q0,ex,tx,nx,ix,sx,rx,ox,ax,cx,lx,hx,ux,fx,dx,px,mx,gx,xx,yx,_x,Mx,vx,bx,Sx,wx,Ex,Ax,Tx,Rx,Cx,Px,Ix,Lx,Dx,Ux,Nx,Ox,Fx,Bx,zx,kx,Hx,Vx,Gx,Wx,Xx,qx,Yx,$x,Zx,Kx,jx,Jx,Qx,ey,ty,ny,iy,He,me,Dn,Vo,nr,Xs,of,os,Lc,af,Dc,Uc,Nc,ss,Vs,cf,Oi,ua,ud,fd,dd,pd,md,ff,df,pf,mf,gf,Qc,el,tl,Oc,Zs,c_,l_,y_,__,v_,C_,il,sl,O_,rl,ol,k_,H_,al,st,q_,Ur,cl,us,ll,Fi,kr,Vt,Hr,Tf,Rf,Cf,Z_,Pf,Wo,Fc,If,Bc,fa,Vr,hl,Lf,K_,da,fs,Gs,Df,Xo,Uf,j_,Tr,Rr,pa,ds,Nf,Of,Ff,zc,qo,ai,Bf,zf,ma,ga,Gr,kf,ul,Yo,$o,xa,ps,ci,tt,xn,Bi,fl,dl,pl,yn,zi,ya,li,ml,Fn,ki,hi,_a,Ii,gl,nM,ui,Qn,xl,Wr,yl,ir,sr,rr,kc,Gf,Wf,Xr,_l,Ma,Xf,Cr,Hc,Ml,or,vl,Hi,Vi,va,Pl,iM,Il,sM,rM,oM,aM,cM,lM,hM,bl,ct,Pv,ar,qr,Bn=jt(()=>{wl="160",ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xp=0,ru=1,qp=2,Yf=1,Yr=2,ei=3,Nn=0,Ot=1,Tn=2,Li=0,Ys=1,ou=2,au=3,cu=4,Yp=5,rs=100,$p=101,Zp=102,lu=103,hu=104,Kp=200,jp=201,Jp=202,Qp=203,Vc=204,Gc=205,em=206,tm=207,nm=208,im=209,sm=210,rm=211,om=212,am=213,cm=214,lm=0,hm=1,um=2,Ko=3,fm=4,dm=5,pm=6,mm=7,$f=0,gm=1,xm=2,Di=0,ym=1,_m=2,Mm=3,$r=4,vm=5,bm=6,uu="attached",Sm="detached",Zf=300,Ks=301,js=302,Wc=303,Xc=304,ba=306,Cn=1e3,an=1001,Nr=1002,yt=1003,jo=1004,Pr=1005,Wt=1006,El=1007,Ni=1008,Ui=1009,wm=1010,Em=1011,Al=1012,Kf=1013,Pi=1014,ti=1015,Or=1016,jf=1017,Jf=1018,as=1020,Am=1021,mn=1023,Tm=1024,Rm=1025,cs=1026,Js=1027,Cm=1028,Qf=1029,Pm=1030,ed=1031,td=1033,lc=33776,hc=33777,uc=33778,fc=33779,fu=35840,du=35841,pu=35842,mu=35843,nd=36196,gu=37492,xu=37496,yu=37808,_u=37809,Mu=37810,vu=37811,bu=37812,Su=37813,wu=37814,Eu=37815,Au=37816,Tu=37817,Ru=37818,Cu=37819,Pu=37820,Iu=37821,dc=36492,Lu=36494,Du=36495,Im=36283,Uu=36284,Nu=36285,Ou=36286,Qs=2300,hs=2301,pc=2302,Fu=2400,Bu=2401,zu=2402,Lm=2500,id=0,Sa=1,Zr=2,sd=3e3,ls=3001,Dm=3200,Um=3201,rd=0,Nm=1,gn="",it="srgb",Mt="srgb-linear",Tl="display-p3",wa="display-p3-linear",Jo="linear",ht="srgb",Qo="rec709",ea="p3",Ts=7680,ku=519,Om=512,Fm=513,Bm=514,od=515,zm=516,km=517,Hm=518,Vm=519,qc=35044,Hu="300 es",Yc=1035,ni=2e3,ta=2001,On=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=1234567,Ir=Math.PI/180,er=180/Math.PI;Yt={DEG2RAD:Ir,RAD2DEG:er,generateUUID:Rn,clamp:It,euclideanModulo:Rl,mapLinear:Gm,inverseLerp:Wm,lerp:Lr,damp:Xm,pingpong:qm,smoothstep:Ym,smootherstep:$m,randInt:Zm,randFloat:Km,randFloatSpread:jm,seededRandom:Jm,degToRad:Qm,radToDeg:eg,isPowerOfTwo:$c,ceilPowerOfTwo:tg,floorPowerOfTwo:na,setQuaternionFromProperEuler:ng,normalize:rt,denormalize:Un},Re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class i{constructor(e,t,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h)}set(e,t,n,s,r,o,a,c,h){let l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],l=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],_=s[1],y=s[4],M=s[7],E=s[2],A=s[5],T=s[8];return r[0]=o*x+a*_+c*E,r[3]=o*m+a*y+c*A,r[6]=o*d+a*M+c*T,r[1]=h*x+l*_+u*E,r[4]=h*m+l*y+u*A,r[7]=h*d+l*M+u*T,r[2]=f*x+p*_+g*E,r[5]=f*m+p*y+g*A,r[8]=f*d+p*M+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8];return t*o*l-t*a*h-n*r*l+n*a*c+s*r*h-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],u=l*o-a*h,f=a*c-l*r,p=h*r-o*c,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*h-l*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(l*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*c-h*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(mc.makeScale(e,t)),this}rotate(e){return this.premultiply(mc.makeRotation(-e)),this}translate(e,t){return this.premultiply(mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mc=new Ye;Gu={};Wu=new Ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Xu=new Ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),bo={[Mt]:{transfer:Jo,primaries:Qo,toReference:i=>i,fromReference:i=>i},[it]:{transfer:ht,primaries:Qo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[wa]:{transfer:Jo,primaries:ea,toReference:i=>i.applyMatrix3(Xu),fromReference:i=>i.applyMatrix3(Wu)},[Tl]:{transfer:ht,primaries:ea,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Xu),fromReference:i=>i.applyMatrix3(Wu).convertLinearToSRGB()}},sg=new Set([Mt,wa]),et={enabled:!0,_workingColorSpace:Mt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!sg.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=bo[e].toReference,s=bo[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return bo[i].primaries},getTransfer:function(i){return i===gn?Jo:bo[i].transfer}};ia=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Rs===void 0&&(Rs=Fr("canvas")),Rs.width=e.width,Rs.height=e.height;let n=Rs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Rs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$s(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($s(t[n]/255)*255):t[n]=$s(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rg=0,sa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Rn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xc(s[o].image)):r.push(xc(s[o]))}else r=xc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};og=0,Lt=class i extends On{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=an,s=an,r=Wt,o=Ni,a=mn,c=Ui,h=i.DEFAULT_ANISOTROPY,l=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Rn(),this.name="",this.source=new sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof l=="string"?this.colorSpace=l:(Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=l===ls?it:gn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cn:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case Nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cn:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case Nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===it?ls:sd}set encoding(e){Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ls?it:gn}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Zf;Lt.DEFAULT_ANISOTROPY=1;ot=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],l=c[4],u=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(h+1)/2,M=(p+1)/2,E=(d+1)/2,A=(l+f)/4,T=(u+x)/4,k=(g+m)/4;return y>M&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=T/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=k/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=k/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-l)*(f-l));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-l)/_,this.w=Math.acos((h+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zc=class extends On{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(Dr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ls?it:gn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Lt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new sa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends Zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ra=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kc=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],h=n[s+1],l=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||h!==p||l!==g){let m=1-a,d=c*f+h*p+l*g+u*x,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let E=Math.sqrt(y),A=Math.atan2(E,d*_);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}let M=a*_;if(c=c*m+f*M,h=h*m+p*M,l=l*m+g*M,u=u*m+x*M,m===1-a){let E=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=E,h*=E,l*=E,u*=E}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],l=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+l*u+c*p-h*f,e[t+1]=c*g+l*f+h*u-a*p,e[t+2]=h*g+l*p+a*f-c*u,e[t+3]=l*g-a*u-c*f-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(n/2),l=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*l*u+h*p*g,this._y=h*p*u-f*l*g,this._z=h*l*g+f*p*u,this._w=h*l*u-f*p*g;break;case"YXZ":this._x=f*l*u+h*p*g,this._y=h*p*u-f*l*g,this._z=h*l*g-f*p*u,this._w=h*l*u+f*p*g;break;case"ZXY":this._x=f*l*u-h*p*g,this._y=h*p*u+f*l*g,this._z=h*l*g+f*p*u,this._w=h*l*u-f*p*g;break;case"ZYX":this._x=f*l*u-h*p*g,this._y=h*p*u+f*l*g,this._z=h*l*g-f*p*u,this._w=h*l*u+f*p*g;break;case"YZX":this._x=f*l*u+h*p*g,this._y=h*p*u+f*l*g,this._z=h*l*g-f*p*u,this._w=h*l*u-f*p*g;break;case"XZY":this._x=f*l*u-h*p*g,this._y=h*p*u-f*l*g,this._z=h*l*g+f*p*u,this._w=h*l*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],l=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(l-c)*p,this._y=(r-h)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(l-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+h)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-h)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+l)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+h)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,l=t._w;return this._x=n*l+o*a+s*h-r*c,this._y=s*l+o*c+r*a-n*h,this._z=r*l+o*h+n*c-s*a,this._w=o*l-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),u=Math.sin((1-t)*l)/h,f=Math.sin(t*l)/h;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*n),l=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*h+o*u-a*l,this.y=n+c*l+a*h-r*u,this.z=s+c*u+r*l-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yc.copy(this).projectOnVector(e),this.sub(yc)}reflect(e){return this.sub(yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yc=new L,qu=new Jt,Qt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),So.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(e.matrixWorld),this.union(So)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),wo.subVectors(this.max,Sr),Cs.subVectors(e.a,Sr),Ps.subVectors(e.b,Sr),Is.subVectors(e.c,Sr),Ei.subVectors(Ps,Cs),Ai.subVectors(Is,Ps),es.subVectors(Cs,Is);let t=[0,-Ei.z,Ei.y,0,-Ai.z,Ai.y,0,-es.z,es.y,Ei.z,0,-Ei.x,Ai.z,0,-Ai.x,es.z,0,-es.x,-Ei.y,Ei.x,0,-Ai.y,Ai.x,0,-es.y,es.x,0];return!_c(t,Cs,Ps,Is,wo)||(t=[1,0,0,0,1,0,0,0,1],!_c(t,Cs,Ps,Is,wo))?!1:(Eo.crossVectors(Ei,Ai),t=[Eo.x,Eo.y,Eo.z],_c(t,Cs,Ps,Is,wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$n=[new L,new L,new L,new L,new L,new L,new L,new L],wn=new L,So=new Qt,Cs=new L,Ps=new L,Is=new L,Ei=new L,Ai=new L,es=new L,Sr=new L,wo=new L,Eo=new L,ts=new L;ag=new Qt,wr=new L,Mc=new L,cn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ag.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(Mc)),this.expandByPoint(wr.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zn=new L,vc=new L,Ao=new L,Ti=new L,bc=new L,To=new L,Sc=new L,si=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vc.copy(e).add(t).multiplyScalar(.5),Ao.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(vc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ao),a=Ti.dot(this.direction),c=-Ti.dot(Ao),h=Ti.lengthSq(),l=Math.abs(1-o*o),u,f,p,g;if(l>0)if(u=o*c-a,f=o*a-c,g=r*l,u>=0)if(f>=-g)if(f<=g){let x=1/l;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+h}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+h;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+h;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+h):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+h):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+h);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vc).addScaledVector(Ao,f),p}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(n=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),l>=0?(r=(e.min.y-f.y)*l,o=(e.max.y-f.y)*l):(r=(e.max.y-f.y)*l,o=(e.min.y-f.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,r){bc.subVectors(t,e),To.subVectors(n,e),Sc.crossVectors(bc,To);let o=this.direction.dot(Sc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,e);let c=a*this.direction.dot(To.crossVectors(Ti,To));if(c<0)return null;let h=a*this.direction.dot(bc.cross(Ti));if(h<0||c+h>o)return null;let l=-a*Ti.dot(Sc);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class i{constructor(e,t,n,s,r,o,a,c,h,l,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h,l,u,f,p,g,x,m)}set(e,t,n,s,r,o,a,c,h,l,u,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=h,d[6]=l,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*l,p=o*u,g=a*l,x=a*u;t[0]=c*l,t[4]=-c*u,t[8]=h,t[1]=p+g*h,t[5]=f-x*h,t[9]=-a*c,t[2]=x-f*h,t[6]=g+p*h,t[10]=o*c}else if(e.order==="YXZ"){let f=c*l,p=c*u,g=h*l,x=h*u;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*h,t[1]=o*u,t[5]=o*l,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*l,p=c*u,g=h*l,x=h*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*l,t[9]=x-f*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*l,p=o*u,g=a*l,x=a*u;t[0]=c*l,t[4]=g*h-p,t[8]=f*h+x,t[1]=c*u,t[5]=x*h+f,t[9]=p*h-g,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*h,g=a*c,x=a*h;t[0]=c*l,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*l,t[9]=-a*l,t[2]=-h*l,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,p=o*h,g=a*c,x=a*h;t[0]=c*l,t[4]=-u,t[8]=h*l,t[1]=f*u+x,t[5]=o*l,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*l,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cg,e,lg)}lookAt(e,t,n){let s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),Ri.crossVectors(n,rn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),Ri.crossVectors(n,rn)),Ri.normalize(),Ro.crossVectors(rn,Ri),s[0]=Ri.x,s[4]=Ro.x,s[8]=rn.x,s[1]=Ri.y,s[5]=Ro.y,s[9]=rn.y,s[2]=Ri.z,s[6]=Ro.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],l=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],_=n[3],y=n[7],M=n[11],E=n[15],A=s[0],T=s[4],k=s[8],b=s[12],v=s[1],D=s[5],F=s[9],z=s[13],C=s[2],U=s[6],O=s[10],q=s[14],B=s[3],X=s[7],j=s[11],J=s[15];return r[0]=o*A+a*v+c*C+h*B,r[4]=o*T+a*D+c*U+h*X,r[8]=o*k+a*F+c*O+h*j,r[12]=o*b+a*z+c*q+h*J,r[1]=l*A+u*v+f*C+p*B,r[5]=l*T+u*D+f*U+p*X,r[9]=l*k+u*F+f*O+p*j,r[13]=l*b+u*z+f*q+p*J,r[2]=g*A+x*v+m*C+d*B,r[6]=g*T+x*D+m*U+d*X,r[10]=g*k+x*F+m*O+d*j,r[14]=g*b+x*z+m*q+d*J,r[3]=_*A+y*v+M*C+E*B,r[7]=_*T+y*D+M*U+E*X,r[11]=_*k+y*F+M*O+E*j,r[15]=_*b+y*z+M*q+E*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],l=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*c*u-s*h*u-r*a*f+n*h*f+s*a*p-n*c*p)+x*(+t*c*p-t*h*f+r*o*f-s*o*p+s*h*l-r*c*l)+m*(+t*h*u-t*a*p-r*o*u+n*o*p+r*a*l-n*h*l)+d*(-s*a*l-t*c*u+t*a*f+s*o*u-n*o*f+n*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],_=u*m*h-x*f*h+x*c*p-a*m*p-u*c*d+a*f*d,y=g*f*h-l*m*h-g*c*p+o*m*p+l*c*d-o*f*d,M=l*x*h-g*u*h+g*a*p-o*x*p-l*a*d+o*u*d,E=g*u*c-l*x*c-g*a*f+o*x*f+l*a*m-o*u*m,A=t*_+n*y+s*M+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return e[0]=_*T,e[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*T,e[2]=(a*m*r-x*c*r+x*s*h-n*m*h-a*s*d+n*c*d)*T,e[3]=(u*c*r-a*f*r-u*s*h+n*f*h+a*s*p-n*c*p)*T,e[4]=y*T,e[5]=(l*m*r-g*f*r+g*s*p-t*m*p-l*s*d+t*f*d)*T,e[6]=(g*c*r-o*m*r-g*s*h+t*m*h+o*s*d-t*c*d)*T,e[7]=(o*f*r-l*c*r+l*s*h-t*f*h-o*s*p+t*c*p)*T,e[8]=M*T,e[9]=(g*u*r-l*x*r-g*n*p+t*x*p+l*n*d-t*u*d)*T,e[10]=(o*x*r-g*a*r+g*n*h-t*x*h-o*n*d+t*a*d)*T,e[11]=(l*a*r-o*u*r-l*n*h+t*u*h+o*n*p-t*a*p)*T,e[12]=E*T,e[13]=(l*x*s-g*u*s+g*n*f-t*x*f-l*n*m+t*u*m)*T,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*T,e[15]=(o*u*s-l*a*s+l*n*c-t*u*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,h=r*o,l=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,l*a+n,l*c-s*o,0,h*c-s*a,l*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,l=o+o,u=a+a,f=r*h,p=r*l,g=r*u,x=o*l,m=o*u,d=a*u,_=c*h,y=c*l,M=c*u,E=n.x,A=n.y,T=n.z;return s[0]=(1-(x+d))*E,s[1]=(p+M)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(f+d))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(g+y)*T,s[9]=(m-_)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),a=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],En.copy(this);let h=1/r,l=1/o,u=1/a;return En.elements[0]*=h,En.elements[1]*=h,En.elements[2]*=h,En.elements[4]*=l,En.elements[5]*=l,En.elements[6]*=l,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,t.setFromRotationMatrix(En),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ni){let c=this.elements,h=2*r/(t-e),l=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(a===ni)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ta)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ni){let c=this.elements,h=1/(t-e),l=1/(n-s),u=1/(o-r),f=(t+e)*h,p=(n+s)*l,g,x;if(a===ni)g=(o+r)*u,x=-2*u;else if(a===ta)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new L,En=new ke,cg=new L(0,0,0),lg=new L(1,1,1),Ri=new L,Ro=new L,rn=new L,Yu=new ke,$u=new Jt,oa=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],l=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-It(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(It(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $u.setFromEuler(this),this.setFromQuaternion($u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oa.DEFAULT_ORDER="XYZ";Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hg=0,Zu=new L,Ds=new Jt,Kn=new ke,Co=new L,Er=new L,ug=new L,fg=new Jt,Ku=new L(1,0,0),ju=new L(0,1,0),Ju=new L(0,0,1),dg={type:"added"},pg={type:"removed"},ut=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new oa,n=new Jt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Ye}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(Ku,e)}rotateY(e){return this.rotateOnAxis(ju,e)}rotateZ(e){return this.rotateOnAxis(Ju,e)}translateOnAxis(e,t){return Zu.copy(e).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ku,e)}translateY(e){return this.translateOnAxis(ju,e)}translateZ(e){return this.translateOnAxis(Ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Er,Co,this.up):Kn.lookAt(Co,Er,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(Kn),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(dg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pg)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ug),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),l=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ut.DEFAULT_UP=new L(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;An=new L,jn=new L,wc=new L,Jn=new L,Us=new L,Ns=new L,Qu=new L,Ec=new L,Ac=new L,Tc=new L,Po=!1,Ws=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),An.subVectors(e,t),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){An.subVectors(s,t),jn.subVectors(n,t),wc.subVectors(e,t);let o=An.dot(An),a=An.dot(jn),c=An.dot(wc),h=jn.dot(jn),l=jn.dot(wc),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(h*c-a*l)*f,g=(o*l-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getUV(e,t,n,s,r,o,a,c){return Po===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Po=!0),this.getInterpolation(e,t,n,s,r,o,a,c)}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(o,Jn.y),c.addScaledVector(a,Jn.z),c)}static isFrontFacing(e,t,n,s){return An.subVectors(n,t),jn.subVectors(e,t),An.cross(jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),An.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Po===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Po=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Us.subVectors(s,n),Ns.subVectors(r,n),Ec.subVectors(e,n);let c=Us.dot(Ec),h=Ns.dot(Ec);if(c<=0&&h<=0)return t.copy(n);Ac.subVectors(e,s);let l=Us.dot(Ac),u=Ns.dot(Ac);if(l>=0&&u<=l)return t.copy(s);let f=c*u-l*h;if(f<=0&&c>=0&&l<=0)return o=c/(c-l),t.copy(n).addScaledVector(Us,o);Tc.subVectors(e,r);let p=Us.dot(Tc),g=Ns.dot(Tc);if(g>=0&&p<=g)return t.copy(r);let x=p*h-c*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(n).addScaledVector(Ns,a);let m=l*g-p*u;if(m<=0&&u-l>=0&&p-g>=0)return Qu.subVectors(r,s),a=(u-l)/(u-l+(p-g)),t.copy(s).addScaledVector(Qu,a);let d=1/(m+x+f);return o=x*d,a=f*d,t.copy(n).addScaledVector(Us,o).addScaledVector(Ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Io={h:0,s:0,l:0};we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=it){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=Rl(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rc(o,r,e+1/3),this.g=Rc(o,r,e),this.b=Rc(o,r,e-1/3)}return et.toWorkingColorSpace(this,s),this}setStyle(e,t=it){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=it){let n=cd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}copyLinearToSRGB(e){return this.r=gc(e.r),this.g=gc(e.g),this.b=gc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=it){return et.fromWorkingColorSpace(Nt.copy(this),e),Math.round(It(Nt.r*255,0,255))*65536+Math.round(It(Nt.g*255,0,255))*256+Math.round(It(Nt.b*255,0,255))}getHexString(e=it){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Nt.copy(this),t);let n=Nt.r,s=Nt.g,r=Nt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=l<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=it){et.fromWorkingColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,s=Nt.b;return e!==it?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Io);let n=Lr(Ci.h,Io.h,t),s=Lr(Ci.s,Io.s,t),r=Lr(Ci.l,Io.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new we;we.NAMES=cd;mg=0,ln=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=Ys,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Gc,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vc&&(n.blendSrc=this.blendSrc),this.blendDst!==Gc&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ko&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ku&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},en=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=$f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xt=new L,Lo=new Re,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lo.fromBufferAttribute(this,t),Lo.applyMatrix3(e),this.setXY(t,Lo.x,Lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qc&&(e.usage=this.usage),e}},aa=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ca=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}},qt=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},gg=0,pn=new ke,Cc=new ut,Os=new L,on=new Qt,Ar=new Qt,Tt=new L,Ft=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ad(e)?ca:aa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return Cc.lookAt(e),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new qt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(on.min,Ar.min),on.expandByPoint(Tt),Tt.addVectors(on.max,Ar.max),on.expandByPoint(Tt)):(on.expandByPoint(Ar.min),on.expandByPoint(Ar.max))}on.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Tt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)Tt.fromBufferAttribute(a,h),c&&(Os.fromBufferAttribute(e,h),Tt.add(Os)),s=Math.max(s,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,h=[],l=[];for(let v=0;v<a;v++)h[v]=new L,l[v]=new L;let u=new L,f=new L,p=new L,g=new Re,x=new Re,m=new Re,d=new L,_=new L;function y(v,D,F){u.fromArray(s,v*3),f.fromArray(s,D*3),p.fromArray(s,F*3),g.fromArray(o,v*2),x.fromArray(o,D*2),m.fromArray(o,F*2),f.sub(u),p.sub(u),x.sub(g),m.sub(g);let z=1/(x.x*m.y-m.x*x.y);isFinite(z)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(z),_.copy(p).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(z),h[v].add(d),h[D].add(d),h[F].add(d),l[v].add(_),l[D].add(_),l[F].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let v=0,D=M.length;v<D;++v){let F=M[v],z=F.start,C=F.count;for(let U=z,O=z+C;U<O;U+=3)y(n[U+0],n[U+1],n[U+2])}let E=new L,A=new L,T=new L,k=new L;function b(v){T.fromArray(r,v*3),k.copy(T);let D=h[v];E.copy(D),E.sub(T.multiplyScalar(T.dot(D))).normalize(),A.crossVectors(k,D);let z=A.dot(l[v])<0?-1:1;c[v*4]=E.x,c[v*4+1]=E.y,c[v*4+2]=E.z,c[v*4+3]=z}for(let v=0,D=M.length;v<D;++v){let F=M[v],z=F.start,C=F.count;for(let U=z,O=z+C;U<O;U+=3)b(n[U+0]),b(n[U+1]),b(n[U+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,h=new L,l=new L,u=new L;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),a.add(l),c.add(l),h.add(l),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(a,c){let h=a.array,l=a.itemSize,u=a.normalized,f=new h.constructor(c.length*l),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*l;for(let d=0;d<l;d++)f[g++]=h[p++]}return new _t(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=e(c,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let l=0,u=h.length;l<u;l++){let f=h[l],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,f=h.length;u<f;u++){let p=h[u];l.push(p.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(t))}let r=e.morphAttributes;for(let h in r){let l=[],u=r[h];for(let f=0,p=u.length;f<p;f++)l.push(u[f].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,l=o.length;h<l;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ef=new ke,ns=new si,Do=new cn,tf=new L,Fs=new L,Bs=new L,zs=new L,Pc=new L,Uo=new L,No=new Re,Oo=new Re,Fo=new Re,nf=new L,sf=new L,rf=new L,Bo=new L,zo=new L,De=class extends ut{constructor(e=new Ft,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Uo.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=a[c],u=r[c];l!==0&&(Pc.fromBufferAttribute(u,e),o?Uo.addScaledVector(Pc,l):Uo.addScaledVector(Pc.sub(t),l))}t.add(Uo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(Do.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Do,tf)===null||ns.origin.distanceToSquared(tf)>(e.far-e.near)**2))&&(ef.copy(r).invert(),ns.copy(e.ray).applyMatrix4(ef),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=_,E=y;M<E;M+=3){let A=a.getX(M),T=a.getX(M+1),k=a.getX(M+2);s=ko(this,d,e,n,h,l,u,A,T,k),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let _=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=ko(this,o,e,n,h,l,u,_,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=_,E=y;M<E;M+=3){let A=M,T=M+1,k=M+2;s=ko(this,d,e,n,h,l,u,A,T,k),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let _=m,y=m+1,M=m+2;s=ko(this,o,e,n,h,l,u,_,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};tn=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],l=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(u,2));function g(x,m,d,_,y,M,E,A,T,k,b){let v=M/T,D=E/k,F=M/2,z=E/2,C=A/2,U=T+1,O=k+1,q=0,B=0,X=new L;for(let j=0;j<O;j++){let J=j*D-z;for(let he=0;he<U;he++){let P=he*v-F;X[x]=P*_,X[m]=J*y,X[d]=C,h.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[d]=A>0?1:-1,l.push(X.x,X.y,X.z),u.push(he/T),u.push(1-j/k),q+=1}}for(let j=0;j<k;j++)for(let J=0;J<T;J++){let he=f+J+U*j,P=f+J+U*(j+1),V=f+(J+1)+U*(j+1),Q=f+(J+1)+U*j;c.push(he,P,Q),c.push(P,V,Q),B+=6}a.addGroup(p,B,b),p+=B,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};_g={clone:tr,merge:Gt},Mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mg,this.fragmentShader=vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=yg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},la=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gt=class extends la{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ks=-90,Hs=1,jc=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gt(ks,Hs,e,t);s.layers=this.layers,this.add(s);let r=new gt(ks,Hs,e,t);r.layers=this.layers,this.add(r);let o=new gt(ks,Hs,e,t);o.layers=this.layers,this.add(o);let a=new gt(ks,Hs,e,t);a.layers=this.layers,this.add(a);let c=new gt(ks,Hs,e,t);c.layers=this.layers,this.add(c);let h=new gt(ks,Hs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let h of t)this.remove(h);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,l]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ha=class extends Lt{constructor(e,t,n,s,r,o,a,c,h,l){e=e!==void 0?e:[],t=t!==void 0?t:Ks,super(e,t,n,s,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jc=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(Dr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ls?it:gn),this.texture=new ha(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Wt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:Li});r.uniforms.tEquirect.value=t;let o=new De(s,r),a=t.minFilter;return t.minFilter===Ni&&(t.minFilter=Wt),new jc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ic=new L,bg=new L,Sg=new Ye,Xt=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ic.subVectors(n,t).cross(bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ic),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sg.getNormalMatrix(e),s=this.coplanarPoint(Ic).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new cn,Ho=new L,zr=class{constructor(e=new Xt,t=new Xt,n=new Xt,s=new Xt,r=new Xt,o=new Xt){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],l=s[5],u=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],_=s[13],y=s[14],M=s[15];if(n[0].setComponents(c-r,f-h,m-p,M-d).normalize(),n[1].setComponents(c+r,f+h,m+p,M+d).normalize(),n[2].setComponents(c+o,f+l,m+g,M+_).normalize(),n[3].setComponents(c-o,f-l,m-g,M-_).normalize(),n[4].setComponents(c-a,f-u,m-x,M-y).normalize(),t===ni)n[5].setComponents(c+a,f+u,m+x,M+y).normalize();else if(t===ta)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ho.x=s.normal.x>0?e.max.x:e.min.x,Ho.y=s.normal.y>0?e.max.y:e.min.y,Ho.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};oi=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),h=a+1,l=c+1,u=e/a,f=t/c,p=[],g=[],x=[],m=[];for(let d=0;d<l;d++){let _=d*f-o;for(let y=0;y<h;y++){let M=y*u-r;g.push(M,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){let y=_+h*d,M=_+h*(d+1),E=_+1+h*(d+1),A=_+1+h*d;p.push(y,M,A),p.push(M,E,A)}this.setIndex(p),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ig=`#ifdef USE_AOMAP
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
#endif`,Lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dg=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bg=`#ifdef USE_IRIDESCENCE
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
#endif`,zg=`#ifdef USE_BUMPMAP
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,$g=`#define PI 3.141592653589793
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
} // validated`,Zg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kg=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`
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
}`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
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
}`,d0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,p0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x0=`uniform bool receiveShadow;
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
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S0=`PhysicalMaterial material;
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
#endif`,w0=`struct PhysicalMaterial {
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
}`,E0=`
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,I0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z0=`#ifdef USE_MORPHNORMALS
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
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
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
#endif`,V0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y0=`#ifdef USE_NORMALMAP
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
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lx=`float getShadowMask() {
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
}`,hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ex=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`#include <common>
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
}`,Ix=`#if DEPTH_PACKING == 3200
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`uniform float scale;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,zx=`uniform vec3 diffuse;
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
}`,kx=`#define LAMBERT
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
}`,Hx=`#define LAMBERT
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
}`,Vx=`#define MATCAP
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
}`,Gx=`#define MATCAP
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
}`,Wx=`#define NORMAL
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
}`,Xx=`#define NORMAL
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
}`,qx=`#define PHONG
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
}`,Yx=`#define PHONG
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
}`,$x=`#define STANDARD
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
}`,Zx=`#define STANDARD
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
}`,Kx=`#define TOON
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
}`,jx=`#define TOON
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
}`,Jx=`uniform float size;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ty=`uniform vec3 color;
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
}`,ny=`uniform float rotation;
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
}`,iy=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Eg,alphahash_pars_fragment:Ag,alphamap_fragment:Tg,alphamap_pars_fragment:Rg,alphatest_fragment:Cg,alphatest_pars_fragment:Pg,aomap_fragment:Ig,aomap_pars_fragment:Lg,batching_pars_vertex:Dg,batching_vertex:Ug,begin_vertex:Ng,beginnormal_vertex:Og,bsdfs:Fg,iridescence_fragment:Bg,bumpmap_pars_fragment:zg,clipping_planes_fragment:kg,clipping_planes_pars_fragment:Hg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Gg,color_fragment:Wg,color_pars_fragment:Xg,color_pars_vertex:qg,color_vertex:Yg,common:$g,cube_uv_reflection_fragment:Zg,defaultnormal_vertex:Kg,displacementmap_pars_vertex:jg,displacementmap_vertex:Jg,emissivemap_fragment:Qg,emissivemap_pars_fragment:e0,colorspace_fragment:t0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:s0,envmap_pars_fragment:r0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:y0,envmap_vertex:a0,fog_vertex:c0,fog_pars_vertex:l0,fog_fragment:h0,fog_pars_fragment:u0,gradientmap_pars_fragment:f0,lightmap_fragment:d0,lightmap_pars_fragment:p0,lights_lambert_fragment:m0,lights_lambert_pars_fragment:g0,lights_pars_begin:x0,lights_toon_fragment:_0,lights_toon_pars_fragment:M0,lights_phong_fragment:v0,lights_phong_pars_fragment:b0,lights_physical_fragment:S0,lights_physical_pars_fragment:w0,lights_fragment_begin:E0,lights_fragment_maps:A0,lights_fragment_end:T0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:I0,map_fragment:L0,map_pars_fragment:D0,map_particle_fragment:U0,map_particle_pars_fragment:N0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:F0,morphcolor_vertex:B0,morphnormal_vertex:z0,morphtarget_pars_vertex:k0,morphtarget_vertex:H0,normal_fragment_begin:V0,normal_fragment_maps:G0,normal_pars_fragment:W0,normal_pars_vertex:X0,normal_vertex:q0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:Z0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:j0,opaque_fragment:J0,packing:Q0,premultiplied_alpha_fragment:ex,project_vertex:tx,dithering_fragment:nx,dithering_pars_fragment:ix,roughnessmap_fragment:sx,roughnessmap_pars_fragment:rx,shadowmap_pars_fragment:ox,shadowmap_pars_vertex:ax,shadowmap_vertex:cx,shadowmask_pars_fragment:lx,skinbase_vertex:hx,skinning_pars_vertex:ux,skinning_vertex:fx,skinnormal_vertex:dx,specularmap_fragment:px,specularmap_pars_fragment:mx,tonemapping_fragment:gx,tonemapping_pars_fragment:xx,transmission_fragment:yx,transmission_pars_fragment:_x,uv_pars_fragment:Mx,uv_pars_vertex:vx,uv_vertex:bx,worldpos_vertex:Sx,background_vert:wx,background_frag:Ex,backgroundCube_vert:Ax,backgroundCube_frag:Tx,cube_vert:Rx,cube_frag:Cx,depth_vert:Px,depth_frag:Ix,distanceRGBA_vert:Lx,distanceRGBA_frag:Dx,equirect_vert:Ux,equirect_frag:Nx,linedashed_vert:Ox,linedashed_frag:Fx,meshbasic_vert:Bx,meshbasic_frag:zx,meshlambert_vert:kx,meshlambert_frag:Hx,meshmatcap_vert:Vx,meshmatcap_frag:Gx,meshnormal_vert:Wx,meshnormal_frag:Xx,meshphong_vert:qx,meshphong_frag:Yx,meshphysical_vert:$x,meshphysical_frag:Zx,meshtoon_vert:Kx,meshtoon_frag:jx,points_vert:Jx,points_frag:Qx,shadow_vert:ey,shadow_frag:ty,sprite_vert:ny,sprite_frag:iy},me={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Dn={basic:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new we(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Gt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Gt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new we(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Gt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Gt([me.points,me.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Gt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Gt([me.common,me.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Gt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Gt([me.sprite,me.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Gt([me.common,me.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Gt([me.lights,me.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Dn.physical={uniforms:Gt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};Vo={r:0,b:0,g:0};nr=class extends la{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xs=4,of=[.125,.215,.35,.446,.526,.582],os=20,Lc=new nr,af=new we,Dc=null,Uc=0,Nc=0,ss=(1+Math.sqrt(5))/2,Vs=1/ss,cf=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,ss,Vs),new L(0,ss,-Vs),new L(Vs,0,ss),new L(-Vs,0,ss),new L(ss,Vs,0),new L(-ss,Vs,0)],Oi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Dc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,Uc,Nc),e.scissorTest=!1,Go(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ks||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:Or,format:mn,colorSpace:Mt,depthBuffer:!1},s=lf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hy(r)),this._blurMaterial=uy(r,e,t)}return s}_compileMaterial(e){let t=new De(this._lodPlanes[0],e);this._renderer.compile(t,Lc)}_sceneToCubeUV(e,t,n,s){let a=new gt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,f=l.toneMapping;l.getClearColor(af),l.toneMapping=Di,l.autoClear=!1;let p=new en({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),g=new De(new tn,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(af),x=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(a.up.set(0,c[d],0),a.lookAt(h[d],0,0)):_===1?(a.up.set(0,0,c[d]),a.lookAt(0,h[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,h[d]));let y=this._cubeSize;Go(s,_*y,d>2?y:0,y,y),l.setRenderTarget(s),x&&l.render(g,a),l.render(e,a)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=f,l.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ks||e.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new De(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Go(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Lc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=cf[(s-1)%cf.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new De(this._lodPlanes[s],h),f=h.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*os-1),x=r/g,m=isFinite(r)?1+Math.floor(l*x):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);let d=[],_=0;for(let T=0;T<os;++T){let k=T/x,b=Math.exp(-k*k/2);d.push(b),T===0?_+=b:T<m&&(_+=2*b)}for(let T=0;T<d.length;T++)d[T]=d[T]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let M=this._sizeLods[s],E=3*M*(s>y-Xs?s-y+Xs:0),A=4*(this._cubeSize-M);Go(t,E,A,3*M,2*M),c.setRenderTarget(t),c.render(u,Lc)}};ua=class extends Lt{constructor(e,t,n,s,r,o,a,c,h,l){if(l=l!==void 0?l:cs,l!==cs&&l!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===cs&&(n=Pi),n===void 0&&l===Js&&(n=as),super(null,s,r,o,a,c,l,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:yt,this.minFilter=c!==void 0?c:yt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ud=new Lt,fd=new ua(1,1);fd.compareFunction=od;dd=new ra,pd=new Kc,md=new ha,ff=[],df=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ky(t.type)}},el=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},tl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;Zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);a_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};c_=37297,l_=0;y_=/^[ \t]*#include +<([\w\d./]+)>/gm;__=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);v_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;C_=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sl(e),t.set(e,n)),n}},sl=class{constructor(e){this.id=C_++,this.code=e,this.usedTimes=0}};O_=0;rl=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ol=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},k_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`;al=class extends gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},st=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},q_={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(h,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=l.position.distanceTo(u.position),p=.02,g=.005;h.inputState.pinching&&f>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cl=class extends On{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,u=null,f=null,p=null,g=null,x=t.getContextAttributes(),m=null,d=null,_=[],y=[],M=new Re,E=null,A=new gt;A.layers.enable(1),A.viewport=new ot;let T=new gt;T.layers.enable(2),T.viewport=new ot;let k=[A,T],b=new al;b.layers.enable(1),b.layers.enable(2);let v=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let V=_[P];return V===void 0&&(V=new Ur,_[P]=V),V.getTargetRaySpace()},this.getControllerGrip=function(P){let V=_[P];return V===void 0&&(V=new Ur,_[P]=V),V.getGripSpace()},this.getHand=function(P){let V=_[P];return V===void 0&&(V=new Ur,_[P]=V),V.getHandSpace()};function F(P){let V=y.indexOf(P.inputSource);if(V===-1)return;let Q=_[V];Q!==void 0&&(Q.update(P.inputSource,P.frame,h||o),Q.dispatchEvent({type:P.type,data:P.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",C);for(let P=0;P<_.length;P++){let V=y[P];V!==null&&(y[P]=null,_[P].disconnect(V))}v=null,D=null,e.setRenderTarget(m),p=null,f=null,u=null,s=null,d=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){a=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(P){h=P},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",C),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(M),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let V={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,V),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new ii(p.framebufferWidth,p.framebufferHeight,{format:mn,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let V=null,Q=null,re=null;x.depth&&(re=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=x.stencil?Js:cs,Q=x.stencil?as:Pi);let ce={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new ii(f.textureWidth,f.textureHeight,{format:mn,type:Ui,depthTexture:new ua(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Me=e.properties.get(d);Me.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function C(P){for(let V=0;V<P.removed.length;V++){let Q=P.removed[V],re=y.indexOf(Q);re>=0&&(y[re]=null,_[re].disconnect(Q))}for(let V=0;V<P.added.length;V++){let Q=P.added[V],re=y.indexOf(Q);if(re===-1){for(let Me=0;Me<_.length;Me++)if(Me>=y.length){y.push(Q),re=Me;break}else if(y[Me]===null){y[Me]=Q,re=Me;break}if(re===-1)break}let ce=_[re];ce&&ce.connect(Q)}}let U=new L,O=new L;function q(P,V,Q){U.setFromMatrixPosition(V.matrixWorld),O.setFromMatrixPosition(Q.matrixWorld);let re=U.distanceTo(O),ce=V.projectionMatrix.elements,Me=Q.projectionMatrix.elements,xe=ce[14]/(ce[10]-1),ne=ce[14]/(ce[10]+1),_e=(ce[9]+1)/ce[5],G=(ce[9]-1)/ce[5],nt=(ce[8]-1)/ce[0],Ce=(Me[8]+1)/Me[0],Ue=xe*nt,be=xe*Ce,lt=re/(-nt+Ce),Oe=lt*-nt;V.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(Oe),P.translateZ(lt),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert();let R=xe+lt,S=ne+lt,Y=Ue-Oe,ae=be+(re-Oe),se=_e*ne/S*R,oe=G*ne/S*R;P.projectionMatrix.makePerspective(Y,ae,se,oe,R,S),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}function B(P,V){V===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(V.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;b.near=T.near=A.near=P.near,b.far=T.far=A.far=P.far,(v!==b.near||D!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),v=b.near,D=b.far);let V=P.parent,Q=b.cameras;B(b,V);for(let re=0;re<Q.length;re++)B(Q[re],V);Q.length===2?q(b,A,T):b.projectionMatrix.copy(A.projectionMatrix),X(P,b,V)};function X(P,V,Q){Q===null?P.matrix.copy(V.matrixWorld):(P.matrix.copy(Q.matrixWorld),P.matrix.invert(),P.matrix.multiply(V.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(V.projectionMatrix),P.projectionMatrixInverse.copy(V.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=er*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(P){c=P,f!==null&&(f.fixedFoveation=P),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=P)};let j=null;function J(P,V){if(l=V.getViewerPose(h||o),g=V,l!==null){let Q=l.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let re=!1;Q.length!==b.cameras.length&&(b.cameras.length=0,re=!0);for(let ce=0;ce<Q.length;ce++){let Me=Q[ce],xe=null;if(p!==null)xe=p.getViewport(Me);else{let _e=u.getViewSubImage(f,Me);xe=_e.viewport,ce===0&&(e.setRenderTargetTextures(d,_e.colorTexture,f.ignoreDepthValues?void 0:_e.depthStencilTexture),e.setRenderTarget(d))}let ne=k[ce];ne===void 0&&(ne=new gt,ne.layers.enable(ce),ne.viewport=new ot,k[ce]=ne),ne.matrix.fromArray(Me.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Me.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(xe.x,xe.y,xe.width,xe.height),ce===0&&(b.matrix.copy(ne.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),re===!0&&b.cameras.push(ne)}}for(let Q=0;Q<_.length;Q++){let re=y[Q],ce=_[Q];re!==null&&ce!==void 0&&ce.update(re,V,h||o)}j&&j(P,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),g=null}let he=new hd;he.setAnimationLoop(J),this.setAnimationLoop=function(P){j=P},this.dispose=function(){}}};us=class{constructor(e={}){let{canvas:t=ig(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,d=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=it,this._useLegacyLights=!1,this.toneMapping=Di,this.toneMappingExposure=1;let y=this,M=!1,E=0,A=0,T=null,k=-1,b=null,v=new ot,D=new ot,F=null,z=new we(0),C=0,U=t.width,O=t.height,q=1,B=null,X=null,j=new ot(0,0,U,O),J=new ot(0,0,U,O),he=!1,P=new zr,V=!1,Q=!1,re=null,ce=new ke,Me=new Re,xe=new L,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function _e(){return T===null?q:1}let G=n;function nt(w,H){for(let Z=0;Z<w.length;Z++){let K=w[Z],$=t.getContext(K,H);if($!==null)return $}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wl}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",N,!1),t.addEventListener("webglcontextcreationerror",ue,!1),G===null){let H=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&H.shift(),G=nt(H,w),G===null)throw nt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ce,Ue,be,lt,Oe,R,S,Y,ae,se,oe,Se,ge,ve,Ie,Be,ie,Ze,I,te,pe,le,Ee,Xe;function Ke(){Ce=new dy(G),Ue=new ay(G,Ce,e),Ce.init(Ue),le=new X_(G,Ce,Ue),be=new G_(G,Ce,Ue),lt=new gy(G),Oe=new I_,R=new W_(G,Ce,be,Oe,Ue,le,lt),S=new ly(y),Y=new fy(y),ae=new wg(G,Ue),Ee=new ry(G,Ce,ae,Ue),se=new py(G,ae,lt,Ee),oe=new My(G,se,ae,lt),I=new _y(G,Ue,R),Be=new cy(Oe),Se=new P_(y,S,Y,Ce,Ue,Ee,Be),ge=new Y_(y,Oe),ve=new D_,Ie=new z_(Ce,Ue),Ze=new sy(y,S,Y,be,oe,f,c),ie=new V_(y,oe,Ue),Xe=new $_(G,lt,Ue,be),te=new oy(G,Ce,lt,Ue),pe=new my(G,Ce,lt,Ue),lt.programs=Se.programs,y.capabilities=Ue,y.extensions=Ce,y.properties=Oe,y.renderLists=ve,y.shadowMap=ie,y.state=be,y.info=lt}Ke();let Ve=new cl(y,G);this.xr=Ve,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=Ce.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ce.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(U,O,!1))},this.getSize=function(w){return w.set(U,O)},this.setSize=function(w,H,Z=!0){if(Ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=w,O=H,t.width=Math.floor(w*q),t.height=Math.floor(H*q),Z===!0&&(t.style.width=w+"px",t.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(U*q,O*q).floor()},this.setDrawingBufferSize=function(w,H,Z){U=w,O=H,q=Z,t.width=Math.floor(w*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(v)},this.getViewport=function(w){return w.copy(j)},this.setViewport=function(w,H,Z,K){w.isVector4?j.set(w.x,w.y,w.z,w.w):j.set(w,H,Z,K),be.viewport(v.copy(j).multiplyScalar(q).floor())},this.getScissor=function(w){return w.copy(J)},this.setScissor=function(w,H,Z,K){w.isVector4?J.set(w.x,w.y,w.z,w.w):J.set(w,H,Z,K),be.scissor(D.copy(J).multiplyScalar(q).floor())},this.getScissorTest=function(){return he},this.setScissorTest=function(w){be.setScissorTest(he=w)},this.setOpaqueSort=function(w){B=w},this.setTransparentSort=function(w){X=w},this.getClearColor=function(w){return w.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(w=!0,H=!0,Z=!0){let K=0;if(w){let $=!1;if(T!==null){let ye=T.texture.format;$=ye===td||ye===ed||ye===Qf}if($){let ye=T.texture.type,Te=ye===Ui||ye===Pi||ye===Al||ye===as||ye===jf||ye===Jf,Le=Ze.getClearColor(),Ne=Ze.getClearAlpha(),Ge=Le.r,Fe=Le.g,ze=Le.b;Te?(p[0]=Ge,p[1]=Fe,p[2]=ze,p[3]=Ne,G.clearBufferuiv(G.COLOR,0,p)):(g[0]=Ge,g[1]=Fe,g[2]=ze,g[3]=Ne,G.clearBufferiv(G.COLOR,0,g))}else K|=G.COLOR_BUFFER_BIT}H&&(K|=G.DEPTH_BUFFER_BIT),Z&&(K|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",N,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),ve.dispose(),Ie.dispose(),Oe.dispose(),S.dispose(),Y.dispose(),oe.dispose(),Ee.dispose(),Xe.dispose(),Se.dispose(),Ve.dispose(),Ve.removeEventListener("sessionstart",kt),Ve.removeEventListener("sessionend",at),re&&(re.dispose(),re=null),Ht.stop()};function de(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let w=lt.autoReset,H=ie.enabled,Z=ie.autoUpdate,K=ie.needsUpdate,$=ie.type;Ke(),lt.autoReset=w,ie.enabled=H,ie.autoUpdate=Z,ie.needsUpdate=K,ie.type=$}function ue(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function fe(w){let H=w.target;H.removeEventListener("dispose",fe),Pe(H)}function Pe(w){Ae(w),Oe.remove(w)}function Ae(w){let H=Oe.get(w).programs;H!==void 0&&(H.forEach(function(Z){Se.releaseProgram(Z)}),w.isShaderMaterial&&Se.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,Z,K,$,ye){H===null&&(H=ne);let Te=$.isMesh&&$.matrixWorld.determinant()<0,Le=kp(w,H,Z,K,$);be.setMaterial(K,Te);let Ne=Z.index,Ge=1;if(K.wireframe===!0){if(Ne=se.getWireframeAttribute(Z),Ne===void 0)return;Ge=2}let Fe=Z.drawRange,ze=Z.attributes.position,mt=Fe.start*Ge,sn=(Fe.start+Fe.count)*Ge;ye!==null&&(mt=Math.max(mt,ye.start*Ge),sn=Math.min(sn,(ye.start+ye.count)*Ge)),Ne!==null?(mt=Math.max(mt,0),sn=Math.min(sn,Ne.count)):ze!=null&&(mt=Math.max(mt,0),sn=Math.min(sn,ze.count));let At=sn-mt;if(At<0||At===1/0)return;Ee.setup($,K,Le,Z,Ne);let Yn,ft=te;if(Ne!==null&&(Yn=ae.get(Ne),ft=pe,ft.setIndex(Yn)),$.isMesh)K.wireframe===!0?(be.setLineWidth(K.wireframeLinewidth*_e()),ft.setMode(G.LINES)):ft.setMode(G.TRIANGLES);else if($.isLine){let qe=K.linewidth;qe===void 0&&(qe=1),be.setLineWidth(qe*_e()),$.isLineSegments?ft.setMode(G.LINES):$.isLineLoop?ft.setMode(G.LINE_LOOP):ft.setMode(G.LINE_STRIP)}else $.isPoints?ft.setMode(G.POINTS):$.isSprite&&ft.setMode(G.TRIANGLES);if($.isBatchedMesh)ft.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else if($.isInstancedMesh)ft.renderInstances(mt,At,$.count);else if(Z.isInstancedBufferGeometry){let qe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,sc=Math.min(Z.instanceCount,qe);ft.renderInstances(mt,At,sc)}else ft.render(mt,At)};function Je(w,H,Z){w.transparent===!0&&w.side===Tn&&w.forceSinglePass===!1?(w.side=Ot,w.needsUpdate=!0,Mo(w,H,Z),w.side=Nn,w.needsUpdate=!0,Mo(w,H,Z),w.side=Tn):Mo(w,H,Z)}this.compile=function(w,H,Z=null){Z===null&&(Z=w),m=Ie.get(Z),m.init(),_.push(m),Z.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),w!==Z&&w.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights(y._useLegacyLights);let K=new Set;return w.traverse(function($){let ye=$.material;if(ye)if(Array.isArray(ye))for(let Te=0;Te<ye.length;Te++){let Le=ye[Te];Je(Le,Z,$),K.add(Le)}else Je(ye,Z,$),K.add(ye)}),_.pop(),m=null,K},this.compileAsync=function(w,H,Z=null){let K=this.compile(w,H,Z);return new Promise($=>{function ye(){if(K.forEach(function(Te){Oe.get(Te).currentProgram.isReady()&&K.delete(Te)}),K.size===0){$(w);return}setTimeout(ye,10)}Ce.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Qe=null;function Et(w){Qe&&Qe(w)}function kt(){Ht.stop()}function at(){Ht.start()}let Ht=new hd;Ht.setAnimationLoop(Et),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(w){Qe=w,Ve.setAnimationLoop(w),w===null?Ht.stop():Ht.start()},Ve.addEventListener("sessionstart",kt),Ve.addEventListener("sessionend",at),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(H),H=Ve.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,H,T),m=Ie.get(w,_.length),m.init(),_.push(m),ce.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),P.setFromProjectionMatrix(ce),Q=this.localClippingEnabled,V=Be.init(this.clippingPlanes,Q),x=ve.get(w,d.length),x.init(),d.push(x),Ln(w,H,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(B,X),this.info.render.frame++,V===!0&&Be.beginShadows();let Z=m.state.shadowsArray;if(ie.render(Z,w,H),V===!0&&Be.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ze.render(x,w),m.setupLights(y._useLegacyLights),H.isArrayCamera){let K=H.cameras;for(let $=0,ye=K.length;$<ye;$++){let Te=K[$];Kh(x,w,Te,Te.viewport)}}else Kh(x,w,H);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(y,w,H),Ee.resetDefaultState(),k=-1,b=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function Ln(w,H,Z,K){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||P.intersectsSprite(w)){K&&xe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ce);let Te=oe.update(w),Le=w.material;Le.visible&&x.push(w,Te,Le,Z,xe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||P.intersectsObject(w))){let Te=oe.update(w),Le=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),xe.copy(w.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),xe.copy(Te.boundingSphere.center)),xe.applyMatrix4(w.matrixWorld).applyMatrix4(ce)),Array.isArray(Le)){let Ne=Te.groups;for(let Ge=0,Fe=Ne.length;Ge<Fe;Ge++){let ze=Ne[Ge],mt=Le[ze.materialIndex];mt&&mt.visible&&x.push(w,Te,mt,Z,xe.z,ze)}}else Le.visible&&x.push(w,Te,Le,Z,xe.z,null)}}let ye=w.children;for(let Te=0,Le=ye.length;Te<Le;Te++)Ln(ye[Te],H,Z,K)}function Kh(w,H,Z,K){let $=w.opaque,ye=w.transmissive,Te=w.transparent;m.setupLightsView(Z),V===!0&&Be.setGlobalState(y.clippingPlanes,Z),ye.length>0&&zp($,ye,H,Z),K&&be.viewport(v.copy(K)),$.length>0&&_o($,H,Z),ye.length>0&&_o(ye,H,Z),Te.length>0&&_o(Te,H,Z),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function zp(w,H,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;let ye=Ue.isWebGL2;re===null&&(re=new ii(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")?Or:Ui,minFilter:Ni,samples:ye?4:0})),y.getDrawingBufferSize(Me),ye?re.setSize(Me.x,Me.y):re.setSize(na(Me.x),na(Me.y));let Te=y.getRenderTarget();y.setRenderTarget(re),y.getClearColor(z),C=y.getClearAlpha(),C<1&&y.setClearColor(16777215,.5),y.clear();let Le=y.toneMapping;y.toneMapping=Di,_o(w,Z,K),R.updateMultisampleRenderTarget(re),R.updateRenderTargetMipmap(re);let Ne=!1;for(let Ge=0,Fe=H.length;Ge<Fe;Ge++){let ze=H[Ge],mt=ze.object,sn=ze.geometry,At=ze.material,Yn=ze.group;if(At.side===Tn&&mt.layers.test(K.layers)){let ft=At.side;At.side=Ot,At.needsUpdate=!0,jh(mt,Z,K,sn,At,Yn),At.side=ft,At.needsUpdate=!0,Ne=!0}}Ne===!0&&(R.updateMultisampleRenderTarget(re),R.updateRenderTargetMipmap(re)),y.setRenderTarget(Te),y.setClearColor(z,C),y.toneMapping=Le}function _o(w,H,Z){let K=H.isScene===!0?H.overrideMaterial:null;for(let $=0,ye=w.length;$<ye;$++){let Te=w[$],Le=Te.object,Ne=Te.geometry,Ge=K===null?Te.material:K,Fe=Te.group;Le.layers.test(Z.layers)&&jh(Le,H,Z,Ne,Ge,Fe)}}function jh(w,H,Z,K,$,ye){w.onBeforeRender(y,H,Z,K,$,ye),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(y,H,Z,K,w,ye),$.transparent===!0&&$.side===Tn&&$.forceSinglePass===!1?($.side=Ot,$.needsUpdate=!0,y.renderBufferDirect(Z,H,K,$,w,ye),$.side=Nn,$.needsUpdate=!0,y.renderBufferDirect(Z,H,K,$,w,ye),$.side=Tn):y.renderBufferDirect(Z,H,K,$,w,ye),w.onAfterRender(y,H,Z,K,$,ye)}function Mo(w,H,Z){H.isScene!==!0&&(H=ne);let K=Oe.get(w),$=m.state.lights,ye=m.state.shadowsArray,Te=$.state.version,Le=Se.getParameters(w,$.state,ye,H,Z),Ne=Se.getProgramCacheKey(Le),Ge=K.programs;K.environment=w.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(w.isMeshStandardMaterial?Y:S).get(w.envMap||K.environment),Ge===void 0&&(w.addEventListener("dispose",fe),Ge=new Map,K.programs=Ge);let Fe=Ge.get(Ne);if(Fe!==void 0){if(K.currentProgram===Fe&&K.lightsStateVersion===Te)return Qh(w,Le),Fe}else Le.uniforms=Se.getUniforms(w),w.onBuild(Z,Le,y),w.onBeforeCompile(Le,y),Fe=Se.acquireProgram(Le,Ne),Ge.set(Ne,Fe),K.uniforms=Le.uniforms;let ze=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ze.clippingPlanes=Be.uniform),Qh(w,Le),K.needsLights=Vp(w),K.lightsStateVersion=Te,K.needsLights&&(ze.ambientLightColor.value=$.state.ambient,ze.lightProbe.value=$.state.probe,ze.directionalLights.value=$.state.directional,ze.directionalLightShadows.value=$.state.directionalShadow,ze.spotLights.value=$.state.spot,ze.spotLightShadows.value=$.state.spotShadow,ze.rectAreaLights.value=$.state.rectArea,ze.ltc_1.value=$.state.rectAreaLTC1,ze.ltc_2.value=$.state.rectAreaLTC2,ze.pointLights.value=$.state.point,ze.pointLightShadows.value=$.state.pointShadow,ze.hemisphereLights.value=$.state.hemi,ze.directionalShadowMap.value=$.state.directionalShadowMap,ze.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ze.spotShadowMap.value=$.state.spotShadowMap,ze.spotLightMatrix.value=$.state.spotLightMatrix,ze.spotLightMap.value=$.state.spotLightMap,ze.pointShadowMap.value=$.state.pointShadowMap,ze.pointShadowMatrix.value=$.state.pointShadowMatrix),K.currentProgram=Fe,K.uniformsList=null,Fe}function Jh(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=Zs.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function Qh(w,H){let Z=Oe.get(w);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function kp(w,H,Z,K,$){H.isScene!==!0&&(H=ne),R.resetTextureUnits();let ye=H.fog,Te=K.isMeshStandardMaterial?H.environment:null,Le=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Mt,Ne=(K.isMeshStandardMaterial?Y:S).get(K.envMap||Te),Ge=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Fe=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ze=!!Z.morphAttributes.position,mt=!!Z.morphAttributes.normal,sn=!!Z.morphAttributes.color,At=Di;K.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(At=y.toneMapping);let Yn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ft=Yn!==void 0?Yn.length:0,qe=Oe.get(K),sc=m.state.lights;if(V===!0&&(Q===!0||w!==b)){let dn=w===b&&K.id===k;Be.setState(K,w,dn)}let pt=!1;K.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==sc.state.version||qe.outputColorSpace!==Le||$.isBatchedMesh&&qe.batching===!1||!$.isBatchedMesh&&qe.batching===!0||$.isInstancedMesh&&qe.instancing===!1||!$.isInstancedMesh&&qe.instancing===!0||$.isSkinnedMesh&&qe.skinning===!1||!$.isSkinnedMesh&&qe.skinning===!0||$.isInstancedMesh&&qe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&qe.instancingColor===!1&&$.instanceColor!==null||qe.envMap!==Ne||K.fog===!0&&qe.fog!==ye||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Be.numPlanes||qe.numIntersection!==Be.numIntersection)||qe.vertexAlphas!==Ge||qe.vertexTangents!==Fe||qe.morphTargets!==ze||qe.morphNormals!==mt||qe.morphColors!==sn||qe.toneMapping!==At||Ue.isWebGL2===!0&&qe.morphTargetsCount!==ft)&&(pt=!0):(pt=!0,qe.__version=K.version);let Ji=qe.currentProgram;pt===!0&&(Ji=Mo(K,H,$));let eu=!1,br=!1,rc=!1,Dt=Ji.getUniforms(),Qi=qe.uniforms;if(be.useProgram(Ji.program)&&(eu=!0,br=!0,rc=!0),K.id!==k&&(k=K.id,br=!0),eu||b!==w){Dt.setValue(G,"projectionMatrix",w.projectionMatrix),Dt.setValue(G,"viewMatrix",w.matrixWorldInverse);let dn=Dt.map.cameraPosition;dn!==void 0&&dn.setValue(G,xe.setFromMatrixPosition(w.matrixWorld)),Ue.logarithmicDepthBuffer&&Dt.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Dt.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,br=!0,rc=!0)}if($.isSkinnedMesh){Dt.setOptional(G,$,"bindMatrix"),Dt.setOptional(G,$,"bindMatrixInverse");let dn=$.skeleton;dn&&(Ue.floatVertexTextures?(dn.boneTexture===null&&dn.computeBoneTexture(),Dt.setValue(G,"boneTexture",dn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}$.isBatchedMesh&&(Dt.setOptional(G,$,"batchingTexture"),Dt.setValue(G,"batchingTexture",$._matricesTexture,R));let oc=Z.morphAttributes;if((oc.position!==void 0||oc.normal!==void 0||oc.color!==void 0&&Ue.isWebGL2===!0)&&I.update($,Z,Ji),(br||qe.receiveShadow!==$.receiveShadow)&&(qe.receiveShadow=$.receiveShadow,Dt.setValue(G,"receiveShadow",$.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Qi.envMap.value=Ne,Qi.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),br&&(Dt.setValue(G,"toneMappingExposure",y.toneMappingExposure),qe.needsLights&&Hp(Qi,rc),ye&&K.fog===!0&&ge.refreshFogUniforms(Qi,ye),ge.refreshMaterialUniforms(Qi,K,q,O,re),Zs.upload(G,Jh(qe),Qi,R)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Zs.upload(G,Jh(qe),Qi,R),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Dt.setValue(G,"center",$.center),Dt.setValue(G,"modelViewMatrix",$.modelViewMatrix),Dt.setValue(G,"normalMatrix",$.normalMatrix),Dt.setValue(G,"modelMatrix",$.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let dn=K.uniformsGroups;for(let ac=0,Gp=dn.length;ac<Gp;ac++)if(Ue.isWebGL2){let tu=dn[ac];Xe.update(tu,Ji),Xe.bind(tu,Ji)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ji}function Hp(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function Vp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,H,Z){Oe.get(w.texture).__webglTexture=H,Oe.get(w.depthTexture).__webglTexture=Z;let K=Oe.get(w);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||Ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,H){let Z=Oe.get(w);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,Z=0){T=w,E=H,A=Z;let K=!0,$=null,ye=!1,Te=!1;if(w){let Ne=Oe.get(w);Ne.__useDefaultFramebuffer!==void 0?(be.bindFramebuffer(G.FRAMEBUFFER,null),K=!1):Ne.__webglFramebuffer===void 0?R.setupRenderTarget(w):Ne.__hasExternalTextures&&R.rebindTextures(w,Oe.get(w.texture).__webglTexture,Oe.get(w.depthTexture).__webglTexture);let Ge=w.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Te=!0);let Fe=Oe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Fe[H])?$=Fe[H][Z]:$=Fe[H],ye=!0):Ue.isWebGL2&&w.samples>0&&R.useMultisampledRTT(w)===!1?$=Oe.get(w).__webglMultisampledFramebuffer:Array.isArray(Fe)?$=Fe[Z]:$=Fe,v.copy(w.viewport),D.copy(w.scissor),F=w.scissorTest}else v.copy(j).multiplyScalar(q).floor(),D.copy(J).multiplyScalar(q).floor(),F=he;if(be.bindFramebuffer(G.FRAMEBUFFER,$)&&Ue.drawBuffers&&K&&be.drawBuffers(w,$),be.viewport(v),be.scissor(D),be.setScissorTest(F),ye){let Ne=Oe.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ne.__webglTexture,Z)}else if(Te){let Ne=Oe.get(w.texture),Ge=H||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ne.__webglTexture,Z||0,Ge)}k=-1},this.readRenderTargetPixels=function(w,H,Z,K,$,ye,Te){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Le=Le[Te]),Le){be.bindFramebuffer(G.FRAMEBUFFER,Le);try{let Ne=w.texture,Ge=Ne.format,Fe=Ne.type;if(Ge!==mn&&le.convert(Ge)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ze=Fe===Or&&(Ce.has("EXT_color_buffer_half_float")||Ue.isWebGL2&&Ce.has("EXT_color_buffer_float"));if(Fe!==Ui&&le.convert(Fe)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Fe===ti&&(Ue.isWebGL2||Ce.has("OES_texture_float")||Ce.has("WEBGL_color_buffer_float")))&&!ze){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-K&&Z>=0&&Z<=w.height-$&&G.readPixels(H,Z,K,$,le.convert(Ge),le.convert(Fe),ye)}finally{let Ne=T!==null?Oe.get(T).__webglFramebuffer:null;be.bindFramebuffer(G.FRAMEBUFFER,Ne)}}},this.copyFramebufferToTexture=function(w,H,Z=0){let K=Math.pow(2,-Z),$=Math.floor(H.image.width*K),ye=Math.floor(H.image.height*K);R.setTexture2D(H,0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,w.x,w.y,$,ye),be.unbindTexture()},this.copyTextureToTexture=function(w,H,Z,K=0){let $=H.image.width,ye=H.image.height,Te=le.convert(Z.format),Le=le.convert(Z.type);R.setTexture2D(Z,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Z.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Z.unpackAlignment),H.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,K,w.x,w.y,$,ye,Te,Le,H.image.data):H.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,K,w.x,w.y,H.mipmaps[0].width,H.mipmaps[0].height,Te,H.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,K,w.x,w.y,Te,Le,H.image),K===0&&Z.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),be.unbindTexture()},this.copyTextureToTexture3D=function(w,H,Z,K,$=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ye=w.max.x-w.min.x+1,Te=w.max.y-w.min.y+1,Le=w.max.z-w.min.z+1,Ne=le.convert(K.format),Ge=le.convert(K.type),Fe;if(K.isData3DTexture)R.setTexture3D(K,0),Fe=G.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)R.setTexture2DArray(K,0),Fe=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,K.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,K.unpackAlignment);let ze=G.getParameter(G.UNPACK_ROW_LENGTH),mt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),sn=G.getParameter(G.UNPACK_SKIP_PIXELS),At=G.getParameter(G.UNPACK_SKIP_ROWS),Yn=G.getParameter(G.UNPACK_SKIP_IMAGES),ft=Z.isCompressedTexture?Z.mipmaps[$]:Z.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,ft.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ft.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,w.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,w.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,w.min.z),Z.isDataTexture||Z.isData3DTexture?G.texSubImage3D(Fe,$,H.x,H.y,H.z,ye,Te,Le,Ne,Ge,ft.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),G.compressedTexSubImage3D(Fe,$,H.x,H.y,H.z,ye,Te,Le,Ne,ft.data)):G.texSubImage3D(Fe,$,H.x,H.y,H.z,ye,Te,Le,Ne,Ge,ft),G.pixelStorei(G.UNPACK_ROW_LENGTH,ze),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,mt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,sn),G.pixelStorei(G.UNPACK_SKIP_ROWS,At),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Yn),$===0&&K.generateMipmaps&&G.generateMipmap(Fe),be.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),be.unbindTexture()},this.resetState=function(){E=0,A=0,T=null,be.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Tl?"display-p3":"srgb",t.unpackColorSpace=et.workingColorSpace===wa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===it?ls:sd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ls?it:Mt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ll=class extends us{};ll.prototype.isWebGL1Renderer=!0;Fi=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vt=new L,Hr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Tf=new L,Rf=new ot,Cf=new ot,Z_=new L,Pf=new ke,Wo=new L,Fc=new cn,If=new ke,Bc=new si,fa=class extends De{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uu,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wo),this.boundingBox.expandByPoint(Wo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wo),this.boundingSphere.expandByPoint(Wo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fc.copy(this.boundingSphere),Fc.applyMatrix4(s),e.ray.intersectsSphere(Fc)!==!1&&(If.copy(s).invert(),Bc.copy(e.ray).applyMatrix4(If),!(this.boundingBox!==null&&Bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Bc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Rf.fromBufferAttribute(s.attributes.skinIndex,e),Cf.fromBufferAttribute(s.attributes.skinWeight,e),Tf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Cf.getComponent(r);if(o!==0){let a=Rf.getComponent(r);Pf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Z_.copy(Tf).applyMatrix4(Pf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Vr=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},hl=class extends Lt{constructor(e=null,t=1,n=1,s,r,o,a,c,h=yt,l=yt,u,f){super(null,o,a,c,h,l,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Lf=new ke,K_=new ke,da=class i{constructor(e=[],t=[]){this.uuid=Rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:K_;Lf.multiplyMatrices(a,t[r]),Lf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hl(t,e,e,mn,ti);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Vr),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},fs=class extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gs=new ke,Df=new ke,Xo=[],Uf=new Qt,j_=new ke,Tr=new De,Rr=new cn,pa=class extends De{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fs(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,j_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),Uf.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),Rr.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),Df.multiplyMatrices(n,Gs),Tr.matrixWorld=Df,Tr.raycast(e,Xo);for(let o=0,a=Xo.length;o<a;o++){let c=Xo[o];c.instanceId=r,c.object=this,t.push(c)}Xo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fs(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},ds=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nf=new L,Of=new L,Ff=new ke,zc=new si,qo=new cn,ai=class extends ut{constructor(e=new Ft,t=new ds){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Nf.fromBufferAttribute(t,s-1),Of.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Nf.distanceTo(Of);e.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,e.ray.intersectsSphere(qo)===!1)return;Ff.copy(s).invert(),zc.copy(e.ray).applyMatrix4(Ff);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=new L,l=new L,u=new L,f=new L,p=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let d=Math.max(0,o.start),_=Math.min(g.count,o.start+o.count);for(let y=d,M=_-1;y<M;y+=p){let E=g.getX(y),A=g.getX(y+1);if(h.fromBufferAttribute(m,E),l.fromBufferAttribute(m,A),zc.distanceSqToSegment(h,l,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let k=e.ray.origin.distanceTo(f);k<e.near||k>e.far||t.push({distance:k,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,o.start),_=Math.min(m.count,o.start+o.count);for(let y=d,M=_-1;y<M;y+=p){if(h.fromBufferAttribute(m,y),l.fromBufferAttribute(m,y+1),zc.distanceSqToSegment(h,l,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(f);A<e.near||A>e.far||t.push({distance:A,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Bf=new L,zf=new L,ma=class extends ai{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Bf.fromBufferAttribute(t,s),zf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bf.distanceTo(zf);e.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ga=class extends ai{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Gr=class extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kf=new ke,ul=new si,Yo=new cn,$o=new L,xa=class extends ut{constructor(e=new Ft,t=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;kf.copy(s).invert(),ul.copy(e.ray).applyMatrix4(kf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let m=h.getX(g);$o.fromBufferAttribute(u,m),Hf($o,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,x=p;g<x;g++)$o.fromBufferAttribute(u,g),Hf($o,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ps=class extends Lt{constructor(e,t,n,s,r,o,a,c,h){super(e,t,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},ci=class i extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(l),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(p,2));function _(){let M=new L,E=new L,A=0,T=(t-e)/n;for(let k=0;k<=r;k++){let b=[],v=k/r,D=v*(t-e)+e;for(let F=0;F<=s;F++){let z=F/s,C=z*c+a,U=Math.sin(C),O=Math.cos(C);E.x=D*U,E.y=-v*n+m,E.z=D*O,u.push(E.x,E.y,E.z),M.set(U,T,O).normalize(),f.push(M.x,M.y,M.z),p.push(z,1-v),b.push(g++)}x.push(b)}for(let k=0;k<s;k++)for(let b=0;b<r;b++){let v=x[b][k],D=x[b+1][k],F=x[b+1][k+1],z=x[b][k+1];l.push(v,D,z),l.push(D,F,z),A+=6}h.addGroup(d,A,0),d+=A}function y(M){let E=g,A=new Re,T=new L,k=0,b=M===!0?e:t,v=M===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*v,0),f.push(0,v,0),p.push(.5,.5),g++;let D=g;for(let F=0;F<=s;F++){let C=F/s*c+a,U=Math.cos(C),O=Math.sin(C);T.x=b*O,T.y=m*v,T.z=b*U,u.push(T.x,T.y,T.z),f.push(0,v,0),A.x=U*.5+.5,A.y=O*.5*v+.5,p.push(A.x,A.y),g++}for(let F=0;F<s;F++){let z=E+F,C=D+F;M===!0?l.push(C,C+1,z):l.push(C+1,C,z),k+=3}h.addGroup(d,k,M===!0?1:2),d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tt=class extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rd,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xn=class extends tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fl=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bu:r=e,a=2*t-n;break;case zu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bu:o=e,c=2*n-t;break;case zu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let h=(n-t)*.5,l=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,M=p*m-p*x;for(let E=0;E!==a;++E)r[E]=d*o[l+E]+_*o[h+E]+y*o[c+E]+M*o[u+E];return r}},dl=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,l=(n-t)/(s-t),u=1-l;for(let f=0;f!==a;++f)r[f]=o[h+f]*u+o[c+f]*l;return r}},pl=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zo(t,this.TimeBufferType),this.values=Zo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zo(e.times,Array),values:Zo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case hs:t=this.InterpolantFactoryMethodLinear;break;case pc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return hs;case this.InterpolantFactoryMethodSmooth:return pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&J_(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=e[a],l=e[a+1];if(h!==l&&(a!==1||h!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=hs;zi=class extends yn{};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Qs;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;ya=class extends yn{};ya.prototype.ValueTypeName="color";li=class extends yn{};li.prototype.ValueTypeName="number";ml=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),h=e*a;for(let l=h+a;h!==l;h+=4)Jt.slerpFlat(r,0,o,h-a,o,h,c);return r}},Fn=class extends yn{InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}};Fn.prototype.ValueTypeName="quaternion";Fn.prototype.DefaultInterpolation=hs;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;ki=class extends yn{};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Qs;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;hi=class extends yn{};hi.prototype.ValueTypeName="vector";_a=class{constructor(e,t=-1,n,s=Lm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Rn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(tM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],h=[];c.push((a+r-1)%r,a,(a+1)%r),h.push(0,1,0);let l=Q_(c);c=Vf(c,1,l),h=Vf(h,1,l),!s&&c[0]===0&&(c.push(r),h.push(h[0])),o.push(new li(".morphTargetInfluences["+t[a].name+"]",c,h).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let h=e[a],l=h.name.match(r);if(l&&l.length>1){let u=l[1],f=s[u];f||(s[u]=f=[]),f.push(h)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,p,g,x){if(p.length!==0){let m=[],d=[];gd(p,m,d,g),m.length!==0&&x.push(new u(f,m,d))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,h=e.hierarchy||[];for(let u=0;u<h.length;u++){let f=h[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)p[f[g].morphTargets[x]]=-1;for(let x in p){let m=[],d=[];for(let _=0;_!==f[g].morphTargets.length;++_){let y=f[g];m.push(y.time),d.push(y.morphTarget===x?1:0)}s.push(new li(".morphTargetInfluence["+x+"]",m,d))}c=p.length*o}else{let p=".bones["+t[u].name+"]";n(hi,p+".position",f,"pos",s),n(Fn,p+".quaternion",f,"rot",s),n(hi,p+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Ii={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},gl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=h.length;u<f;u+=2){let p=h[u],g=h[u+1];if(p.global&&(p.lastIndex=0),p.test(l))return g}return null}}},nM=new gl,ui=class{constructor(e){this.manager=e!==void 0?e:nM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ui.DEFAULT_MATERIAL_NAME="__DEFAULT";Qn={},xl=class extends Error{constructor(e,t){super(e),this.response=t}},Wr=class extends ui{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ii.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Qn[e]!==void 0){Qn[e].push({onLoad:t,onProgress:n,onError:s});return}Qn[e]=[],Qn[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let l=Qn[e],u=h.body.getReader(),f=h.headers.get("Content-Length")||h.headers.get("X-File-Size"),p=f?parseInt(f):0,g=p!==0,x=0,m=new ReadableStream({start(d){_();function _(){u.read().then(({done:y,value:M})=>{if(y)d.close();else{x+=M.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let A=0,T=l.length;A<T;A++){let k=l[A];k.onProgress&&k.onProgress(E)}d.enqueue(M),_()}})}}});return new Response(m)}else throw new xl(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(c){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(l=>new DOMParser().parseFromString(l,a));case"json":return h.json();default:if(a===void 0)return h.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return h.arrayBuffer().then(g=>p.decode(g))}}}).then(h=>{Ii.add(e,h);let l=Qn[e];delete Qn[e];for(let u=0,f=l.length;u<f;u++){let p=l[u];p.onLoad&&p.onLoad(h)}}).catch(h=>{let l=Qn[e];if(l===void 0)throw this.manager.itemError(e),h;delete Qn[e];for(let u=0,f=l.length;u<f;u++){let p=l[u];p.onError&&p.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},yl=class extends ui{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Fr("img");function c(){l(),Ii.add(e,this),t&&t(this),r.manager.itemEnd(e)}function h(u){l(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function l(){a.removeEventListener("load",c,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},ir=class extends ui{constructor(e){super(e)}load(e,t,n,s){let r=new Lt,o=new yl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},sr=class extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},rr=class extends sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kc=new ke,Gf=new L,Wf=new L,Xr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gf),Wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wf),t.updateMatrixWorld(),kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_l=class extends Xr{constructor(){super(new gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=er*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ma=class extends sr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new _l}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Xf=new ke,Cr=new L,Hc=new L,Ml=class extends Xr{constructor(){super(new gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Cr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Cr),Hc.copy(n.position),Hc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hc),n.updateMatrixWorld(),s.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Xf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xf)}},or=class extends sr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ml}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},vl=class extends Xr{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hi=class extends sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new vl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vi=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},va=class extends ui{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(h=>{t&&t(h),r.manager.itemEnd(e)}).catch(h=>{s&&s(h)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(h){return Ii.add(e,h),t&&t(h),r.manager.itemEnd(e),h}).catch(function(h){s&&s(h),Ii.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ii.add(e,c),r.manager.itemStart(e)}},Pl="\\[\\]\\.:\\/",iM=new RegExp("["+Pl+"]","g"),Il="[^"+Pl+"]",sM="[^"+Pl.replace("\\.","")+"]",rM=/((?:WC+[\/:])*)/.source.replace("WC",Il),oM=/(WCOD+)?/.source.replace("WCOD",sM),aM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),cM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),lM=new RegExp("^"+rM+oM+aM+cM+"$"),hM=["material","materials","bones","map"],bl=class{constructor(e,t,n){let s=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iM,"")}static parseTrackName(e){let t=lM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===h){h=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=bl;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Pv=new Float32Array(1),ar=class{constructor(e,t,n=0,s=1/0){this.ray=new si(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Sl(e,this,n,t),n.sort(qf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Sl(e[s],this,n,t);return n.sort(qf),n}};qr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(It(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wl)});var xd,Dl,yd,Aa,_d,uM,lr,Ul=jt(()=>{Bn();xd={type:"change"},Dl={type:"start"},yd={type:"end"},Aa=new si,_d=new Xt,uM=Math.cos(70*Yt.DEG2RAD),lr=class extends On{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ms.ROTATE,MIDDLE:ms.DOLLY,RIGHT:ms.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(I){I.addEventListener("keydown",oe),this._domElementKeyEvents=I},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",oe),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(xd),n.update(),r=s.NONE},this.update=function(){let I=new L,te=new Jt().setFromUnitVectors(e.up,new L(0,1,0)),pe=te.clone().invert(),le=new L,Ee=new Jt,Xe=new L,Ke=2*Math.PI;return function(de=null){let N=n.object.position;I.copy(N).sub(n.target),I.applyQuaternion(te),a.setFromVector3(I),n.autoRotate&&r===s.NONE&&D(b(de)),n.enableDamping?(a.theta+=c.theta*n.dampingFactor,a.phi+=c.phi*n.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let ue=n.minAzimuthAngle,fe=n.maxAzimuthAngle;isFinite(ue)&&isFinite(fe)&&(ue<-Math.PI?ue+=Ke:ue>Math.PI&&(ue-=Ke),fe<-Math.PI?fe+=Ke:fe>Math.PI&&(fe-=Ke),ue<=fe?a.theta=Math.max(ue,Math.min(fe,a.theta)):a.theta=a.theta>(ue+fe)/2?Math.max(ue,a.theta):Math.min(fe,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(l,n.dampingFactor):n.target.add(l),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&A||n.object.isOrthographicCamera?a.radius=X(a.radius):a.radius=X(a.radius*h),I.setFromSpherical(a),I.applyQuaternion(pe),N.copy(n.target).add(I),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,l.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),l.set(0,0,0));let Pe=!1;if(n.zoomToCursor&&A){let Ae=null;if(n.object.isPerspectiveCamera){let Je=I.length();Ae=X(Je*h);let Qe=Je-Ae;n.object.position.addScaledVector(M,Qe),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let Je=new L(E.x,E.y,0);Je.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),Pe=!0;let Qe=new L(E.x,E.y,0);Qe.unproject(n.object),n.object.position.sub(Qe).add(Je),n.object.updateMatrixWorld(),Ae=I.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Ae!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Ae).add(n.object.position):(Aa.origin.copy(n.object.position),Aa.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Aa.direction))<uM?e.lookAt(n.target):(_d.setFromNormalAndCoplanarPoint(n.object.up,n.target),Aa.intersectPlane(_d,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),Pe=!0);return h=1,A=!1,Pe||le.distanceToSquared(n.object.position)>o||8*(1-Ee.dot(n.object.quaternion))>o||Xe.distanceToSquared(n.target)>0?(n.dispatchEvent(xd),le.copy(n.object.position),Ee.copy(n.object.quaternion),Xe.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",ve),n.domElement.removeEventListener("pointerdown",Oe),n.domElement.removeEventListener("pointercancel",S),n.domElement.removeEventListener("wheel",se),n.domElement.removeEventListener("pointermove",R),n.domElement.removeEventListener("pointerup",S),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",oe),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new qr,c=new qr,h=1,l=new L,u=new Re,f=new Re,p=new Re,g=new Re,x=new Re,m=new Re,d=new Re,_=new Re,y=new Re,M=new L,E=new Re,A=!1,T=[],k={};function b(I){return I!==null?2*Math.PI/60*n.autoRotateSpeed*I:2*Math.PI/60/60*n.autoRotateSpeed}function v(I){let te=Math.abs(I)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*te)}function D(I){c.theta-=I}function F(I){c.phi-=I}let z=function(){let I=new L;return function(pe,le){I.setFromMatrixColumn(le,0),I.multiplyScalar(-pe),l.add(I)}}(),C=function(){let I=new L;return function(pe,le){n.screenSpacePanning===!0?I.setFromMatrixColumn(le,1):(I.setFromMatrixColumn(le,0),I.crossVectors(n.object.up,I)),I.multiplyScalar(pe),l.add(I)}}(),U=function(){let I=new L;return function(pe,le){let Ee=n.domElement;if(n.object.isPerspectiveCamera){let Xe=n.object.position;I.copy(Xe).sub(n.target);let Ke=I.length();Ke*=Math.tan(n.object.fov/2*Math.PI/180),z(2*pe*Ke/Ee.clientHeight,n.object.matrix),C(2*le*Ke/Ee.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(z(pe*(n.object.right-n.object.left)/n.object.zoom/Ee.clientWidth,n.object.matrix),C(le*(n.object.top-n.object.bottom)/n.object.zoom/Ee.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function O(I){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h/=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function q(I){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h*=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function B(I,te){if(!n.zoomToCursor)return;A=!0;let pe=n.domElement.getBoundingClientRect(),le=I-pe.left,Ee=te-pe.top,Xe=pe.width,Ke=pe.height;E.x=le/Xe*2-1,E.y=-(Ee/Ke)*2+1,M.set(E.x,E.y,1).unproject(n.object).sub(n.object.position).normalize()}function X(I){return Math.max(n.minDistance,Math.min(n.maxDistance,I))}function j(I){u.set(I.clientX,I.clientY)}function J(I){B(I.clientX,I.clientX),d.set(I.clientX,I.clientY)}function he(I){g.set(I.clientX,I.clientY)}function P(I){f.set(I.clientX,I.clientY),p.subVectors(f,u).multiplyScalar(n.rotateSpeed);let te=n.domElement;D(2*Math.PI*p.x/te.clientHeight),F(2*Math.PI*p.y/te.clientHeight),u.copy(f),n.update()}function V(I){_.set(I.clientX,I.clientY),y.subVectors(_,d),y.y>0?O(v(y.y)):y.y<0&&q(v(y.y)),d.copy(_),n.update()}function Q(I){x.set(I.clientX,I.clientY),m.subVectors(x,g).multiplyScalar(n.panSpeed),U(m.x,m.y),g.copy(x),n.update()}function re(I){B(I.clientX,I.clientY),I.deltaY<0?q(v(I.deltaY)):I.deltaY>0&&O(v(I.deltaY)),n.update()}function ce(I){let te=!1;switch(I.code){case n.keys.UP:I.ctrlKey||I.metaKey||I.shiftKey?F(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):U(0,n.keyPanSpeed),te=!0;break;case n.keys.BOTTOM:I.ctrlKey||I.metaKey||I.shiftKey?F(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):U(0,-n.keyPanSpeed),te=!0;break;case n.keys.LEFT:I.ctrlKey||I.metaKey||I.shiftKey?D(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):U(n.keyPanSpeed,0),te=!0;break;case n.keys.RIGHT:I.ctrlKey||I.metaKey||I.shiftKey?D(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):U(-n.keyPanSpeed,0),te=!0;break}te&&(I.preventDefault(),n.update())}function Me(I){if(T.length===1)u.set(I.pageX,I.pageY);else{let te=Ze(I),pe=.5*(I.pageX+te.x),le=.5*(I.pageY+te.y);u.set(pe,le)}}function xe(I){if(T.length===1)g.set(I.pageX,I.pageY);else{let te=Ze(I),pe=.5*(I.pageX+te.x),le=.5*(I.pageY+te.y);g.set(pe,le)}}function ne(I){let te=Ze(I),pe=I.pageX-te.x,le=I.pageY-te.y,Ee=Math.sqrt(pe*pe+le*le);d.set(0,Ee)}function _e(I){n.enableZoom&&ne(I),n.enablePan&&xe(I)}function G(I){n.enableZoom&&ne(I),n.enableRotate&&Me(I)}function nt(I){if(T.length==1)f.set(I.pageX,I.pageY);else{let pe=Ze(I),le=.5*(I.pageX+pe.x),Ee=.5*(I.pageY+pe.y);f.set(le,Ee)}p.subVectors(f,u).multiplyScalar(n.rotateSpeed);let te=n.domElement;D(2*Math.PI*p.x/te.clientHeight),F(2*Math.PI*p.y/te.clientHeight),u.copy(f)}function Ce(I){if(T.length===1)x.set(I.pageX,I.pageY);else{let te=Ze(I),pe=.5*(I.pageX+te.x),le=.5*(I.pageY+te.y);x.set(pe,le)}m.subVectors(x,g).multiplyScalar(n.panSpeed),U(m.x,m.y),g.copy(x)}function Ue(I){let te=Ze(I),pe=I.pageX-te.x,le=I.pageY-te.y,Ee=Math.sqrt(pe*pe+le*le);_.set(0,Ee),y.set(0,Math.pow(_.y/d.y,n.zoomSpeed)),O(y.y),d.copy(_);let Xe=(I.pageX+te.x)*.5,Ke=(I.pageY+te.y)*.5;B(Xe,Ke)}function be(I){n.enableZoom&&Ue(I),n.enablePan&&Ce(I)}function lt(I){n.enableZoom&&Ue(I),n.enableRotate&&nt(I)}function Oe(I){n.enabled!==!1&&(T.length===0&&(n.domElement.setPointerCapture(I.pointerId),n.domElement.addEventListener("pointermove",R),n.domElement.addEventListener("pointerup",S)),Ie(I),I.pointerType==="touch"?Se(I):Y(I))}function R(I){n.enabled!==!1&&(I.pointerType==="touch"?ge(I):ae(I))}function S(I){Be(I),T.length===0&&(n.domElement.releasePointerCapture(I.pointerId),n.domElement.removeEventListener("pointermove",R),n.domElement.removeEventListener("pointerup",S)),n.dispatchEvent(yd),r=s.NONE}function Y(I){let te;switch(I.button){case 0:te=n.mouseButtons.LEFT;break;case 1:te=n.mouseButtons.MIDDLE;break;case 2:te=n.mouseButtons.RIGHT;break;default:te=-1}switch(te){case ms.DOLLY:if(n.enableZoom===!1)return;J(I),r=s.DOLLY;break;case ms.ROTATE:if(I.ctrlKey||I.metaKey||I.shiftKey){if(n.enablePan===!1)return;he(I),r=s.PAN}else{if(n.enableRotate===!1)return;j(I),r=s.ROTATE}break;case ms.PAN:if(I.ctrlKey||I.metaKey||I.shiftKey){if(n.enableRotate===!1)return;j(I),r=s.ROTATE}else{if(n.enablePan===!1)return;he(I),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Dl)}function ae(I){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;P(I);break;case s.DOLLY:if(n.enableZoom===!1)return;V(I);break;case s.PAN:if(n.enablePan===!1)return;Q(I);break}}function se(I){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(I.preventDefault(),n.dispatchEvent(Dl),re(I),n.dispatchEvent(yd))}function oe(I){n.enabled===!1||n.enablePan===!1||ce(I)}function Se(I){switch(ie(I),T.length){case 1:switch(n.touches.ONE){case gs.ROTATE:if(n.enableRotate===!1)return;Me(I),r=s.TOUCH_ROTATE;break;case gs.PAN:if(n.enablePan===!1)return;xe(I),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case gs.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;_e(I),r=s.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;G(I),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Dl)}function ge(I){switch(ie(I),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;nt(I),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;Ce(I),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;be(I),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;lt(I),n.update();break;default:r=s.NONE}}function ve(I){n.enabled!==!1&&I.preventDefault()}function Ie(I){T.push(I.pointerId)}function Be(I){delete k[I.pointerId];for(let te=0;te<T.length;te++)if(T[te]==I.pointerId){T.splice(te,1);return}}function ie(I){let te=k[I.pointerId];te===void 0&&(te=new Re,k[I.pointerId]=te),te.set(I.pageX,I.pageY)}function Ze(I){let te=I.pointerId===T[0]?T[1]:T[0];return k[te]}n.domElement.addEventListener("contextmenu",ve),n.domElement.addEventListener("pointerdown",Oe),n.domElement.addEventListener("pointercancel",S),n.domElement.addEventListener("wheel",se,{passive:!1}),this.update()}}});function hr(i){let e=new en;return e.color.setScalar(i),e}var ur,Nl=jt(()=>{Bn();ur=class extends Fi{constructor(e=null){super();let t=new tn;t.deleteAttribute("uv");let n=new tt({side:Ot}),s=new tt,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let o=new or(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new De(t,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new De(t,s);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let h=new De(t,s);h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let l=new De(t,s);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let u=new De(t,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let f=new De(t,s);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let p=new De(t,s);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let g=new De(t,hr(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new De(t,hr(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let m=new De(t,hr(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let d=new De(t,hr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let _=new De(t,hr(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let y=new De(t,hr(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}});function _n(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Kr.copy(e),Kr[n]=0,Kr.normalize();let h=.5*o/(o+a),l=1-Kr.angleTo(i)/c;return Math.sign(Kr[t])===1?l*h:a/(o+a)+h+h*(1-l)}var Kr,Ta,Md=jt(()=>{Bn();Kr=new L;Ta=class extends tn{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new L,c=new L,h=new L(e,t,n).divideScalar(2).subScalar(r),l=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=l.length/6,g=new L,x=.5/s;for(let m=0,d=0;m<l.length;m+=3,d+=2)switch(a.fromArray(l,m),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),l[m+0]=h.x*Math.sign(a.x)+c.x*r,l[m+1]=h.y*Math.sign(a.y)+c.y*r,l[m+2]=h.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[d+0]=_n(g,c,"z","y",r,n),f[d+1]=1-_n(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[d+0]=1-_n(g,c,"z","y",r,n),f[d+1]=1-_n(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[d+0]=1-_n(g,c,"x","z",r,e),f[d+1]=_n(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[d+0]=1-_n(g,c,"x","z",r,e),f[d+1]=1-_n(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[d+0]=1-_n(g,c,"x","y",r,e),f[d+1]=1-_n(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[d+0]=_n(g,c,"x","y",r,e),f[d+1]=1-_n(g,c,"y","x",r,t);break}}}});function Ol(i,e){if(e===id)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Zr||e===Sa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Zr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var vd=jt(()=>{Bn()});function fM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function mM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Nn})),i.DefaultMaterial}function xs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gM(i,e,t){let n=!1,s=!1,r=!1;for(let h=0,l=e.length;h<l;h++){let u=e[h];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let h=0,l=e.length;h<l;h++){let u=e[h];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(h){let l=h[0],u=h[1],f=h[2];return n&&(i.morphAttributes.position=l),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function xM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function yM(i){let e,t=i.extensions&&i.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zl(t.attributes):e=i.indices+":"+zl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+zl(i.targets[n]);return e}function zl(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function lh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _M(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}function vM(i,e,t){let n=e.attributes,s=new Qt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,h=a.max;if(c!==void 0&&h!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(h[0],h[1],h[2])),a.normalized){let l=lh(fr[a.componentType]);s.min.multiplyScalar(l),s.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let h=0,l=r.length;h<l;h++){let u=r[h];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let x=lh(fr[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new cn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Ed(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=ch[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return et.workingColorSpace!==Mt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),Wi(i,e),vM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?gM(i,e.targets,t):i})}var Ra,$e,kl,Hl,Vl,Gl,Wl,Xl,ql,Yl,$l,Zl,Kl,jl,Jl,Ql,eh,th,nh,Ad,jr,bd,ih,sh,rh,oh,Ca,dM,ah,Mn,fr,Sd,wd,Fl,ch,Gi,pM,Bl,MM,hh,Td=jt(()=>{Bn();vd();Ra=class extends ui{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gl(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new Xl(t)}),this.register(function(t){return new ql(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new Vl(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new Wl(t)}),this.register(function(t){return new jl(t)}),this.register(function(t){return new Kl(t)}),this.register(function(t){return new kl(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new nh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let h=Vi.extractUrlBase(e);o=Vi.resolveURL(h,this.path)}else o=Vi.extractUrlBase(e);this.manager.itemStart(e);let a=function(h){s?s(h):console.error(h),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Wr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(h){try{r.parse(h,o,function(l){t(l),r.manager.itemEnd(e)},a)}catch(l){a(l)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Ad){try{o[$e.KHR_BINARY_GLTF]=new ih(e)}catch(u){s&&s(u);return}r=JSON.parse(o[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new hh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let u=this.pluginCallbacks[l](h);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let l=0;l<r.extensionsUsed.length;++l){let u=r.extensionsUsed[l],f=r.extensionsRequired||[];switch(u){case $e.KHR_MATERIALS_UNLIT:o[u]=new Hl;break;case $e.KHR_DRACO_MESH_COMPRESSION:o[u]=new sh(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:o[u]=new rh;break;case $e.KHR_MESH_QUANTIZATION:o[u]=new oh;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}h.setExtensions(o),h.setPlugins(a),h.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};$e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kl=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],h,l=new we(16777215);c.color!==void 0&&l.setRGB(c.color[0],c.color[1],c.color[2],Mt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":h=new Hi(l),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new or(l),h.distance=u;break;case"spot":h=new Ma(l),h.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,h.angle=c.spot.outerConeAngle,h.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return h.position.set(0,0,0),h.decay=2,Wi(h,c),c.intensity!==void 0&&(h.intensity=c.intensity),h.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(h),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Hl=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return en}extendParams(e,t,n){let s=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Mt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,it))}return Promise.all(s)}},Vl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Gl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Re(a,a)}return Promise.all(r)}},Wl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Xl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Mt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,it)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},ql=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Yl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(a[0],a[1],a[2],Mt),Promise.all(r)}},$l=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Zl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(a[0],a[1],a[2],Mt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,it)),Promise.all(r)}},Kl=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},jl=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Jl=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ql=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(c=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},eh=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(c=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},th=class{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,h=s.byteLength||0,l=s.count,u=s.byteStride,f=new Uint8Array(a,c,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(l,u,f,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(l*u);return o.decodeGltfBuffer(new Uint8Array(p),l,u,f,s.mode,s.filter),p})})}else return null}},nh=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let h of s.primitives)if(h.mode!==Mn.TRIANGLES&&h.mode!==Mn.TRIANGLE_STRIP&&h.mode!==Mn.TRIANGLE_FAN&&h.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let h in o)a.push(this.parser.getDependency("accessor",o[h]).then(l=>(c[h]=l,c[h])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(h=>{let l=h.pop(),u=l.isGroup?l.children:[l],f=h[0].count,p=[];for(let g of u){let x=new ke,m=new L,d=new Jt,_=new L(1,1,1),y=new pa(g.geometry,g.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,M),c.SCALE&&_.fromBufferAttribute(c.SCALE,M),y.setMatrixAt(M,x.compose(m,d,_));for(let M in c)if(M==="_COLOR_0"){let E=c[M];y.instanceColor=new fs(E.array,E.itemSize,E.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,c[M]);ut.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return l.isGroup?(l.clear(),l.add(...p),l):p[0]}))}},Ad="glTF",jr=12,bd={JSON:1313821514,BIN:5130562},ih=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,jr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ad)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-jr,r=new DataView(e,jr),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===bd.JSON){let h=new Uint8Array(e,jr+o,a);this.content=n.decode(h)}else if(c===bd.BIN){let h=jr+o;this.body=e.slice(h,h+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},h={};for(let l in o){let u=ch[l]||l.toLowerCase();a[u]=o[l]}for(let l in e.attributes){let u=ch[l]||l.toLowerCase();if(o[l]!==void 0){let f=n.accessors[e.attributes[l]],p=fr[f.componentType];h[u]=p.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(l){return new Promise(function(u,f){s.decodeDracoFile(l,function(p){for(let g in p.attributes){let x=p.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(p)},a,h,Mt,f)})})}},rh=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},oh=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},Ca=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,h=a*3,l=s-t,u=(n-t)/l,f=u*u,p=f*u,g=e*h,x=g-h,m=-2*p+3*f,d=p-f,_=1-m,y=d-f+u;for(let M=0;M!==a;M++){let E=o[x+M+a],A=o[x+M+c]*l,T=o[g+M+a],k=o[g+M]*l;r[M]=_*E+y*A+m*T+d*k}return r}},dM=new Jt,ah=class extends Ca{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return dM.fromArray(r).normalize().toArray(r),r}},Mn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sd={9728:yt,9729:Wt,9984:jo,9985:El,9986:Pr,9987:Ni},wd={33071:an,33648:Nr,10497:Cn},Fl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ch={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pM={CUBICSPLINE:void 0,LINEAR:hs,STEP:Qs},Bl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};MM=new ke,hh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new fM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||s&&r<98?this.textureLoader=new ir(this.options.manager):this.textureLoader=new va(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Wr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return xs(r,a,s),Wi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[h,l]of o.children.entries())r(l,a.children[h])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Vi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Fl[s.type],a=fr[s.componentType],c=s.normalized===!0,h=new a(s.count*o);return Promise.resolve(new _t(h,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Fl[s.type],h=fr[s.componentType],l=h.BYTES_PER_ELEMENT,u=l*c,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(p&&p!==u){let d=Math.floor(f/p),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+d+":"+s.count,y=t.cache.get(_);y||(x=new h(a,d*p,s.count*p/l),y=new kr(x,p/l),t.cache.add(_,y)),m=new Hr(y,c,f%p/l,g)}else a===null?x=new h(s.count*c):x=new h(a,f,s.count*c),m=new _t(x,c,g);if(s.sparse!==void 0){let d=Fl.SCALAR,_=fr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,E=new _(o[1],y,s.sparse.count*d),A=new h(o[2],M,s.sparse.count*c);a!==null&&(m=new _t(m.array.slice(),m.itemSize,m.normalized));for(let T=0,k=E.length;T<k;T++){let b=E[T];if(m.setX(b,A[T*c]),c>=2&&m.setY(b,A[T*c+1]),c>=3&&m.setZ(b,A[T*c+2]),c>=4&&m.setW(b,A[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let h=this.loadImageSource(t,n).then(function(l){l.flipY=!1,l.name=o.name||a.name||"",l.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(l.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return l.magFilter=Sd[f.magFilter]||Wt,l.minFilter=Sd[f.minFilter]||Ni,l.wrapS=wd[f.wrapS]||Cn,l.wrapT=wd[f.wrapT]||Cn,s.associations.set(l,{textures:e}),l}).catch(function(){return null});return this.textureCache[c]=h,h}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",h=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){h=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let l=Promise.resolve(c).then(function(u){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Lt(x);m.needsUpdate=!0,f(m)}),t.load(Vi.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return h===!0&&a.revokeObjectURL(c),u.userData.mimeType=o.mimeType||_M(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=l,l}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Gr,ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ds,ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return tt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},h=[];if(c[$e.KHR_MATERIALS_UNLIT]){let u=s[$e.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),h.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new we(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Mt),a.opacity=f[3]}u.baseColorTexture!==void 0&&h.push(t.assignTexture(a,"map",u.baseColorTexture,it)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),h.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Tn);let l=r.alphaMode||Bl.OPAQUE;if(l===Bl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,l===Bl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==en&&(h.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Re(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==en&&(h.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==en){let u=r.emissiveFactor;a.emissive=new we().setRGB(u[0],u[1],u[2],Mt)}return r.emissiveTexture!==void 0&&o!==en&&h.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,it)),Promise.all(h).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Wi(u,r),t.associations.set(u,{materials:e}),r.extensions&&xs(s,u,r),u})}createUniqueName(e){let t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ed(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let h=e[a],l=yM(h),u=s[l];if(u)o.push(u.promise);else{let f;h.extensions&&h.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?f=r(h):f=Ed(new Ft,h,t),s[l]={primitive:h,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,h=o.length;c<h;c++){let l=o[c].material===void 0?mM(this.cache):this.getDependency("material",o[c].material);a.push(l)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let h=c.slice(0,c.length-1),l=c[c.length-1],u=[];for(let p=0,g=l.length;p<g;p++){let x=l[p],m=o[p],d,_=h[p];if(m.mode===Mn.TRIANGLES||m.mode===Mn.TRIANGLE_STRIP||m.mode===Mn.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new fa(x,_):new De(x,_),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Mn.TRIANGLE_STRIP?d.geometry=Ol(d.geometry,Sa):m.mode===Mn.TRIANGLE_FAN&&(d.geometry=Ol(d.geometry,Zr));else if(m.mode===Mn.LINES)d=new ma(x,_);else if(m.mode===Mn.LINE_STRIP)d=new ai(x,_);else if(m.mode===Mn.LINE_LOOP)d=new ga(x,_);else if(m.mode===Mn.POINTS)d=new xa(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&xM(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Wi(d,r),m.extensions&&xs(s,d,m),t.assignFinalMaterial(d),u.push(d)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&xs(s,u[0],r),u[0];let f=new st;r.extensions&&xs(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new gt(Yt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new nr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let h=0,l=o.length;h<l;h++){let u=o[h];if(u){a.push(u);let f=new ke;r!==null&&f.fromArray(r.array,h*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new da(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],h=[],l=[];for(let u=0,f=s.channels.length;u<f;u++){let p=s.channels[u],g=s.samplers[p.sampler],x=p.target,m=x.node,d=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",_)),h.push(g),l.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(h),Promise.all(l)]).then(function(u){let f=u[0],p=u[1],g=u[2],x=u[3],m=u[4],d=[];for(let _=0,y=f.length;_<y;_++){let M=f[_],E=p[_],A=g[_],T=x[_],k=m[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let b=n._createAnimationTracks(M,E,A,T,k);if(b)for(let v=0;v<b.length;v++)d.push(b[v])}return new _a(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,h=s.weights.length;c<h;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let h=0,l=a.length;h<l;h++)o.push(n.getDependency("node",a[h]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(h){let l=h[0],u=h[1],f=h[2];f!==null&&l.traverse(function(p){p.isSkinnedMesh&&p.bind(f,MM)});for(let p=0,g=u.length;p<g;p++)l.add(u[p]);return l})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(h){return s._getNodeRef(s.cameraCache,r.camera,h)})),s._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){a.push(h)}),this.nodeCache[e]=Promise.all(a).then(function(h){let l;if(r.isBone===!0?l=new Vr:h.length>1?l=new st:h.length===1?l=h[0]:l=new ut,l!==h[0])for(let u=0,f=h.length;u<f;u++)l.add(h[u]);if(r.name&&(l.userData.name=r.name,l.name=o),Wi(l,r),r.extensions&&xs(n,l,r),r.matrix!==void 0){let u=new ke;u.fromArray(r.matrix),l.applyMatrix4(u)}else r.translation!==void 0&&l.position.fromArray(r.translation),r.rotation!==void 0&&l.quaternion.fromArray(r.rotation),r.scale!==void 0&&l.scale.fromArray(r.scale);return s.associations.has(l)||s.associations.set(l,{}),s.associations.get(l).nodes=e,l}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new st;n.name&&(r.name=s.createUniqueName(n.name)),Wi(r,n),n.extensions&&xs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,h=o.length;c<h;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let l=0,u=c.length;l<u;l++)r.add(c[l]);let h=l=>{let u=new Map;for(let[f,p]of s.associations)(f instanceof ln||f instanceof Lt)&&u.set(f,p);return l.traverse(f=>{let p=s.associations.get(f);p!=null&&u.set(f,p)}),u};return s.associations=h(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Gi[r.path]===Gi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let h;switch(Gi[r.path]){case Gi.weights:h=li;break;case Gi.rotation:h=Fn;break;case Gi.position:case Gi.scale:h=hi;break;default:switch(n.itemSize){case 1:h=li;break;case 2:case 3:default:h=hi;break}break}let l=s.interpolation!==void 0?pM[s.interpolation]:hs,u=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let g=new h(c[f]+"."+Gi[r.path],t.array,u,l);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=lh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Fn?ah:Ca;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function Ia(i,e){let t=new we(i),n={};return t.getHSL(n),t.setHSL(n.h,Math.min(1,n.s*1.1),Math.min(.92,n.l*1.18)),new tt({color:t,roughness:e?.42:.92,metalness:0,envMapIntensity:e?.8:.35})}function je(i,e,t,n,s=2){let r=new De(new Ta(i*ee,e*ee,t*ee,4,Math.min(s,i/2-.1,e/2-.1,t/2-.1)*ee),n);return r.castShadow=r.receiveShadow=!0,r}function We(i,e,t,n){return i.position.set(e*ee,t*ee,n*ee),i}function dr(i,e,t,n,s=8){for(let r of[-1,1])for(let o of[-1,1]){let a=new De(new ci(1.6*ee,1.1*ee,n*ee,12),Rd);a.castShadow=!0,i.add(We(a,r*(e/2-s),n/2,o*(t/2-s)))}}function Jr({w:i,d:e,h:t},n,s=!1){let r=new st,o=10,a=44;t=Math.max(t,62);let c=s?Math.min(16,i*.16):Math.min(20,Math.max(12,i*.07)),h=Math.min(t*.82,64),l=Math.min(22,e*.24);dr(r,i,e,o,10),r.add(We(je(i,18,e,n,4),0,o+9,0));for(let g of[-1,1])r.add(We(je(c,h-o,e,n,6),g*(i/2-c/2),o+(h-o)/2,0));let u=i-2*c;r.add(We(je(u,t-o-14,l,n,6),0,o+14+(t-o-14)/2,-e/2+l/2));let f=s?1:Math.max(1,Math.round(u/78)),p=u/f;for(let g=0;g<f;g++){let x=-u/2+p*(g+.5);r.add(We(je(p-1.5,a-(o+18),e-l-3,n,7),x,o+18+(a-o-18)/2,l/2+1));let m=Math.max(20,(t-a)*.95),d=We(je(p-2,m,16,n,7),x,a+m/2-1,-e/2+l+7);d.rotation.x=-.12,r.add(d)}return r}function fh({w:i,d:e,h:t,round:n},s){let r=new st,o=4,a=s.clone();if(a.roughness=.35,a.envMapIntensity=.6,n||Math.abs(i-e)<1&&i<=70){let c=new De(new ci(i/2*ee,i/2*ee,o*ee,64),a);c.castShadow=c.receiveShadow=!0,r.add(We(c,0,t-o/2,0));let h=new De(new ci(i*.32*ee,i*.36*ee,(t-o)*ee,48),a);h.castShadow=!0,r.add(We(h,0,(t-o)/2,0))}else r.add(We(je(i,o,e,a,1.5),0,t-o/2,0)),r.add(We(je(i*.86,(t-o)*.55,e*.8,a,1),0,(t-o)*.55/2+(t-o)*.12,0)),dr(r,i,e,t-o,6);return r}function dh({w:i,d:e,h:t},n){let s=new st,r=8,o=n.clone();o.roughness=.55,s.add(We(je(i,t-r,e,o,1),0,r+(t-r)/2,0));let a=new tt({color:new we(n.color).multiplyScalar(.82),roughness:.6}),c=Math.max(2,Math.round(i/55)),h=i/c;for(let l=0;l<c;l++)s.add(We(je(h-1.4,t-r-4,1,a,.4),-i/2+h*(l+.5),r+(t-r)/2,e/2+.4));return dr(s,i,e,r,6),s}function La(i){return uh.has(i)||uh.set(i,bM.loadAsync(i).then(e=>e.scene).catch(()=>null)),uh.get(i)}function Da(i,{w:e,d:t,h:n}){let s=i.clone(!0);s.traverse(l=>{l.isMesh&&(l.material=l.material.clone(),l.material.metalness=0,l.material.roughness=.9,l.castShadow=l.receiveShadow=!0)});let r=new Qt().setFromObject(s),o=r.getSize(new L),a=r.getCenter(new L),c=new st;s.position.sub(a),c.add(s),c.scale.set(e*ee/o.x,n*ee/o.y,t*ee/o.z),c.position.y=n*ee/2;let h=new st;return h.add(c),h}function Qr(i){let e=i.clone();return e.roughness=.5,e.envMapIntensity=.5,e}function SM({w:i,d:e,h:t},n){let s=new st,r=8,o=26,a=22;t=Math.max(t,70),dr(s,i,e,r,10),s.add(We(je(i,o,e,n,4),0,r+o/2,0)),s.add(We(je(i-8,a,e-14,Pa,6),0,r+o+a/2-4,6)),s.add(We(je(i,t-r,10,n,4),0,r+(t-r)/2,-e/2+5));for(let c of[-1,1])s.add(We(je(Math.min(55,i*.32),12,34,Pa,5),c*i*.22,r+o+a+2,-e/2+32));return s}function wM({w:i,d:e,h:t},n){let s=new st,r=Qr(n),o=6;for(let a of[-1,1])for(let c of[-1,1])s.add(We(je(o,t,o,r,1),a*(i/2-o/2),t/2,c*(e/2-o/2)));for(let a of[22,t*.58]){s.add(We(je(i,8,e,r,1),0,a,0)),s.add(We(je(i-10,16,e-10,Pa,5),0,a+12,0));for(let c of[-1,1])s.add(We(je(3,20,e,r,1),c*(i/2-1.5),a+20,0))}for(let a=30;a<t*.58;a+=28)s.add(We(je(3,3,40,r,1),i/2+2,a,e/2-30));return s}function EM({w:i,d:e,h:t}){let n=new st;return n.add(We(je(i,t,e,Pa,6),0,t/2,0)),n}function AM({w:i,d:e,h:t,round:n},s){if(n)return Cd({w:i,d:e,h:t},s);let r=new st,o=Qr(s),a=4;r.add(We(je(i,a,e,o,1.5),0,t-a/2,0));for(let c of[-1,1])for(let h of[-1,1])r.add(We(je(5,t-a,5,o,1),c*(i/2-8),(t-a)/2,h*(e/2-8)));return r}function Cd({w:i,h:e},t){let n=new st,s=Qr(t),r=4,o=new De(new ci(i/2*ee,i/2*ee,r*ee,64),s);o.castShadow=o.receiveShadow=!0,n.add(We(o,0,e-r/2,0));let a=new De(new ci(7*ee,9*ee,(e-r)*ee,32),s);a.castShadow=!0,n.add(We(a,0,(e-r)/2,0));let c=new De(new ci(i*.25*ee,i*.27*ee,3*ee,48),s);return c.castShadow=!0,n.add(We(c,0,1.5,0)),n}function TM({w:i,d:e,h:t},n){let s=new st,r=46;return dr(s,i,e,r-6,4),s.add(We(je(i,7,e,n,3),0,r-3.5,0)),s.add(We(je(i,t-r,6,n,3),0,r+(t-r)/2,-e/2+3)),s}function RM({w:i,d:e,h:t},n){let s=new st,r=Qr(n),o=Math.min(10,t*.12);s.add(We(je(i,t-o,e,r,1),0,o+(t-o)/2,0));let a=new tt({color:new we(n.color).multiplyScalar(.85),roughness:.6}),c=t>90?3:t>50?2:1,h=Math.max(1,Math.round(i/60)),l=(t-o-4)/c,u=(i-2)/h;for(let f=0;f<c;f++)for(let p=0;p<h;p++)s.add(We(je(u-1.4,l-1.4,1,a,.4),-i/2+1+u*(p+.5),o+2+l*(f+.5),e/2+.4));return dr(s,i,e,o,5),s}function CM({w:i,d:e,h:t},n){let s=new st,r=Qr(n);s.add(We(je(i,t-4,e,r,1),0,2+(t-4)/2,0));let o=new tt({color:new we(n.color).multiplyScalar(.9),roughness:.55}),a=Math.max(2,Math.round(i/50)),c=i/a;for(let h=0;h<a;h++)s.add(We(je(c-1,t-8,1.2,o,.4),-i/2+c*(h+.5),4+(t-8)/2,e/2+.6)),s.add(We(je(1.5,30,2.5,Rd,.5),-i/2+c*(h+.5)+(h%2?-1:1)*(c/2-5),t*.5,e/2+2));return s}var ee,Rd,zn,bM,uh,Pa,Pd,ph=jt(()=>{Bn();Md();Td();ee=.01;Rd=new tt({color:"#2a2622",roughness:.5,metalness:.4}),zn=(()=>{let i=document.createElement("canvas");i.width=512,i.height=512;let e=i.getContext("2d");for(let n=0;n<8;n++){let s=190+Math.random()*20;e.fillStyle=`rgb(${s},${s*.78|0},${s*.58|0})`,e.fillRect(0,n*64,512,64);for(let r=0;r<40;r++){e.strokeStyle=`rgba(110,75,45,${Math.random()*.12})`,e.beginPath();let o=n*64+Math.random()*64;e.moveTo(0,o),e.bezierCurveTo(170,o+4,340,o-4,512,o+2),e.stroke()}e.fillStyle="rgba(80,55,35,.35)",e.fillRect(0,n*64,512,1.5)}let t=new ps(i);return t.wrapS=t.wrapT=Cn,t.colorSpace=it,t.anisotropy=8,t})();bM=new Ra,uh=new Map;Pa=new tt({color:"#F3F0EA",roughness:.95});Pd={sofa:(i,e)=>Jr(i,e),chair:(i,e)=>Jr(i,e,!0),coffee:fh,tv:dh,bed:SM,bunk:wM,mattress:EM,table:AM,round:Cd,dchair:TM,cabinet:RM,wardrobe:CM}});var Id=jt(()=>{});function Ua(i,e,t,n=1/0){let s=new Uint8Array(e*t),r=(o,a)=>{let c=-1;for(let h=0;h<o;h++){let l=a(h);i[l]&&(c=h),c>=0&&h-c<=n&&s[l]++}c=-1;for(let h=o-1;h>=0;h--){let l=a(h);i[l]&&(c=h),c>=0&&c-h<=n&&s[l]++}};for(let o=0;o<t;o++)r(e,a=>o*e+a);for(let o=0;o<e;o++)r(t,a=>a*e+o);return s}function Ld(i,e,{w:t,h:n,thin:s,thick:r,cmPerPx:o,yard:a,debug:c}){let h=Math.max(2,Math.round(s/2)),l=Math.ceil(t/h),u=Math.ceil(n/h),f=new Uint8Array(l*u);for(let v of[...i,...e])for(let D=Math.floor(v.y/h);D<=Math.floor((v.y+v.h-1)/h);D++)for(let F=Math.floor(v.x/h);F<=Math.floor((v.x+v.w-1)/h);F++)f[D*l+F]=1;let p=v=>{let D=new Uint8Array(l*u),F=[],z=O=>{!v[O]&&!D[O]&&(D[O]=1,F.push(O))};for(let O=0;O<l;O++)z(O),z((u-1)*l+O);for(let O=0;O<u;O++)z(O*l),z(O*l+l-1);for(;F.length;){let O=F.pop(),q=O%l,B=O/l|0;q>0&&z(O-1),q<l-1&&z(O+1),B>0&&z(O-l),B<u-1&&z(O+l)}let C=new Uint8Array(l*u),U=0;for(let O=0;O<C.length;O++)!D[O]&&!v[O]&&(C[O]=1,U++);return{ins:C,n:U}},g=t,x=n,m=0,d=0;for(let v of i)g=Math.min(g,v.x),x=Math.min(x,v.y),m=Math.max(m,v.x+v.w),d=Math.max(d,v.y+v.h);let _=Math.max(1,(m-g)*(d-x)/(h*h)),y=(v,D)=>{let F=Ua(D,l,u);for(let O=0;O<v.ins.length;O++)!v.ins[O]&&!D[O]&&F[O]===4&&(v.ins[O]=1,v.n++);let z=Ua(D,l,u,Math.round(500/o/h)),C=new Uint8Array(l*u),U=Math.ceil(150/o/h);for(let O=0;O<C.length;O++)C[O]=!v.ins[O]&&!D[O]&&z[O]>=3?1:0;for(let O=0;O<C.length;O++){if(C[O]!==1)continue;let q=[O],B=[],X=0,j=0;for(C[O]=2;q.length;){let J=q.pop(),he=J%l,P=J/l|0;B.push(J);for(let[V,Q]of[[1,0],[-1,0],[0,1],[0,-1]]){let re=he+V,ce=P+Q;if(re<0||ce<0||re>=l||ce>=u)continue;let Me=ce*l+re;if(C[Me]===1){C[Me]=2,q.push(Me);continue}if(C[Me]!==2){j++;for(let xe=0,ne=re,_e=ce;xe<3&&ne>=0&&_e>=0&&ne<l&&_e<u&&!f[_e*l+ne];xe++,ne+=V,_e+=Q)if(v.ins[_e*l+ne]===1){X++;break}}}}if(X>=U&&X>=.4*j)for(let J of B)v.ins[J]=2,v.n++}for(let O=0;O<v.ins.length;O++)v.ins[O]&&(v.ins[O]=1)},M=p(f),{ins:E,n:A}=M,T="closed";if(A>=.5*_&&(y(M,f),A=M.n),A<.5*_){let v=f.slice(),D=Math.round(450/o/h);for(let B of i){let X=B.dir==="h",j=Math.floor(X?(B.y+B.h/2)/h:(B.x+B.w/2)/h),J=Math.floor((X?B.x:B.y)/h),he=Math.floor(((X?B.x+B.w:B.y+B.h)-1)/h),P=(xe,ne=0)=>X?(j+ne)*l+xe:xe*l+j+ne,V=X?l:u,Q=X?u:l,re=Math.ceil(r/h),ce=0,Me=xe=>{for(let ne=0;ne<=re;ne++)for(let _e of ne?[-ne,ne]:[0])if(j+_e>=0&&j+_e<Q&&f[P(xe,_e)])return ce=_e,!0;return!1};for(let xe of[-1,1]){let ne=(xe<0?J:he)+xe,_e=0;for(;ne>=0&&ne<V&&_e<=D&&f[P(ne)];)ne+=xe,_e++;if(_e)continue;let G=ne;for(;ne>=0&&ne<V&&_e<=D&&!Me(ne);)ne+=xe,_e++;if(ne>=0&&ne<V&&_e<=D&&_e>0){for(let nt=G;nt!==ne+xe;nt+=xe)v[P(nt)]=1;for(let nt=Math.min(0,ce);nt<=Math.max(0,ce);nt++)v[P(ne,nt)]=v[P(ne-xe,nt)]=1}}}let F=p(v).n,z=B=>B*o,C=B=>B.dir==="h"?[B.x,B.x+B.w]:[B.y,B.y+B.h],U=B=>B.dir==="h"?B.y:B.x,O=B=>B.dir==="h"?B.y+B.h:B.x+B.w;for(let B of i)for(let X of i){if(B===X||B.dir!==X.dir||U(B)>=U(X))continue;let j=U(X)-O(B);if(z(j)<80||z(j)>230)continue;let J=C(B),he=C(X);if(!(z(Math.min(J[1],he[1])-Math.max(J[0],he[0]))<100))for(let P of[0,1]){if(z(Math.abs(J[P]-he[P]))>30)continue;let V=Math.floor((P?Math.min(J[1],he[1])-1:Math.max(J[0],he[0]))/h);for(let Q=Math.floor(O(B)/h)-1;Q<=Math.ceil(U(X)/h);Q++){let re=B.dir==="h"?Q*l+V:V*l+Q;re>=0&&re<v.length&&(v[re]=1)}}}let q=p(v);if(c&&(c.bridged=v,c.bins=q.ins,c.cols=l,c.rows=u,c.cell=h),q.n>=.5*_){if(y(q,v),F<.5*_){let B=Ua(f,l,u,Math.round(1e3/o/h));for(let X=0;X<q.ins.length;X++)!q.ins[X]&&!f[X]&&B[X]>=3&&(q.ins[X]=1,q.n++)}E=q.ins,A=q.n,T="bridged"}}if(A<.5*_){T="surrounded";let v=Ua(f,l,u,Math.round(1e3/o/h));E=new Uint8Array(l*u),A=0;for(let D=0;D<E.length;D++)!f[D]&&v[D]>=3&&(E[D]=1,A++)}let k=new Uint8Array(l*u);if(a){let v=(C,U)=>C>=0&&U>=0&&C<a.cols&&U<a.rows&&a.bits[U*a.cols+C],D=[],F=(C,U)=>{!f[C]&&!k[C]&&(k[C]=1,D.push(C,U))},z=Math.ceil(a.B/h);for(let C=0;C<a.rows;C++)for(let U=0;U<a.cols;U++){let O=Math.floor((U+.5)*a.B/h),q=Math.floor((C+.5)*a.B/h);v(U,C)&&O<l&&q<u&&F(q*l+O,z)}for(let C=0;C<D.length;C+=2){let U=D[C],O=D[C+1],q=U%l,B=U/l|0;O&&(q>0&&F(U-1,O-1),q<l-1&&F(U+1,O-1),B>0&&F(U-l,O-1),B<u-1&&F(U+l,O-1))}for(let C=0;C<E.length;C++)k[C]&&E[C]&&(E[C]=0,A--)}{let v=Math.ceil(Math.max(r*1.6,60/o)/h),D=[],F=(z,C,U,O)=>{for(let q=1;q<=v;q++){let B=z+U*q,X=C+O*q;if(B<0||X<0||B>=l||X>=u)return!1;if(E[X*l+B])return!0}return!1};for(let z=0;z<2;z++){D.length=0;for(let C=0;C<u;C++)for(let U=0;U<l;U++)E[C*l+U]||k[C*l+U]||(F(U,C,-1,0)&&F(U,C,1,0)||F(U,C,0,-1)&&F(U,C,0,1))&&D.push(C*l+U);for(let C of D)E[C]=1,A++}}{let v=new Uint8Array(l*u),D=[],F=z=>{!E[z]&&!f[z]&&!v[z]&&(v[z]=1,D.push(z))};for(let z=0;z<l;z++)F(z),F((u-1)*l+z);for(let z=0;z<u;z++)F(z*l),F(z*l+l-1);for(let z=0;z<k.length;z++)k[z]&&F(z);for(;D.length;){let z=D.pop(),C=z%l,U=z/l|0;C>0&&F(z-1),C<l-1&&F(z+1),U>0&&F(z-l),U<u-1&&F(z+l)}for(let z=0;z<E.length;z++)!E[z]&&!f[z]&&!v[z]&&(E[z]=1,A++)}let b=(v,D)=>{let F=Math.floor(v/h),z=Math.floor(D/h);return F>=0&&z>=0&&F<l&&z<u&&E[z*l+F]};for(let v=e.length-1;v>=0;v--){let D=e[v],F=D.dir==="h",z=(F?D.h:D.w)/2+2*h+2;if(D.user)continue;let C=0,U=0;for(let O of[.25,.5,.75]){let q=F?D.x+D.w*O:D.x+D.w/2,B=F?D.y+D.h/2:D.y+D.h*O;b(F?q:q-z,F?B-z:B)&&C++,b(F?q:q+z,F?B+z:B)&&U++}D.kind==="window"&&C>=2&&U>=2?(F?D.w:D.h)*o>150?e.splice(v,1):D.kind="door":D.kind==="door"&&!C&&!U&&e.splice(v,1)}return{ins:E,n:A,floorMode:T,cell:h,cols:l,rows:u,bboxCells:_,bx0:g,by0:x,bx1:m,by1:d}}var Dd=jt(()=>{Id();cc()});function Ud(i,e,t){let n=new Float64Array(256);for(let P of i)n[P]++;let s=0;for(let P=0;P<256;P++)s+=P*n[P];let r=0,o=0,a=0,c=128;for(let P=0;P<256;P++){if(o+=n[P],!o)continue;let V=i.length-o;if(!V)break;r+=P*n[P];let Q=r/o,re=(s-r)/V,ce=o*V*(Q-re)**2;ce>a&&(a=ce,c=P)}let h=0,l=0,u=0,f=0;for(let P of i)P>c?(h+=P,l++):(u+=P,f++);if(!l||!f||h/l-u/f<40)return null;let p=new Uint8Array(e*t);for(let P=0;P<p.length;P++)p[P]=i[P]>c?1:0;let g=Math.max(1,Math.round(Math.max(e,t)/150)),x=(P,V)=>{let Q=new Uint8Array(e*t);for(let re=0;re<t;re++)for(let ce=0;ce<e;ce++){let Me=!V;for(let xe=-g;xe<=g&&Me!==V;xe++)for(let ne=-g;ne<=g;ne++){let _e=ce+ne,G=re+xe,nt=_e<0||G<0||_e>=e||G>=t?0:P[G*e+_e];if(V?nt:!nt){Me=V;break}}Q[re*e+ce]=Me?1:0}return Q},m=x(x(p,!0),!1),d=new Int32Array(e*t).fill(-1),_=-1,y=0;for(let P=0,V=0;P<e*t;P++){if(!m[P]||d[P]>=0)continue;let Q=[P];d[P]=V;let re=0;for(;Q.length;){let ce=Q.pop();re++;let Me=ce%e,xe=ce/e|0;for(let ne of[Me>0?ce-1:-1,Me<e-1?ce+1:-1,xe>0?ce-e:-1,xe<t-1?ce+e:-1])ne>=0&&m[ne]&&d[ne]<0&&(d[ne]=V,Q.push(ne))}re>y&&(y=re,_=V),V++}if(y<.2*e*t||y>.95*e*t)return null;let M=new Int32Array(e).fill(-1),E=new Int32Array(e).fill(-1),A=new Int32Array(t).fill(-1),T=new Int32Array(t).fill(-1);for(let P=0;P<t;P++)for(let V=0;V<e;V++)d[P*e+V]===_&&(M[V]<0&&(M[V]=P),E[V]=P,A[P]<0&&(A[P]=V),T[P]=V);let k=0;for(let P=0;P<e;P++)M[P]>=0&&M[P]<=g+1&&k++,E[P]>=t-2-g&&k++;for(let P=0;P<t;P++)A[P]>=0&&A[P]<=g+1&&k++,T[P]>=e-2-g&&k++;if(k>.03*(e+t))return null;let b=[null,null,null,null],v=[-1/0,-1/0,-1/0,-1/0];for(let P=0;P<t;P++)for(let V of[A[P],T[P]])if(V>=0){let Q=[-V-P,V-P,V+P,P-V];for(let re=0;re<4;re++)Q[re]>v[re]&&(v[re]=Q[re],b[re]=[V,P])}if(b.some(([P,V])=>P<=1||V<=1||P>=e-2||V>=t-2))return null;let D=P=>{let V=0,Q=0,re=0,ce=0,Me=0;for(let[_e,G]of P)V++,Q+=_e,re+=G,ce+=_e*_e,Me+=_e*G;let xe=V*ce-Q*Q;if(V<5||!xe)return null;let ne=(V*Me-Q*re)/xe;return[ne,(re-ne*Q)/V]},F=(P,V,Q)=>{let re=[],ce=Math.min(P,V),Me=Math.max(P,V),xe=(Me-ce)*.15;for(let ne=Math.ceil(ce+xe);ne<=Me-xe;ne++){let _e=Q(ne);_e>=0&&re.push([ne,_e])}return re},z=D(F(b[0][0],b[1][0],P=>M[P])),C=D(F(b[3][0],b[2][0],P=>E[P])),U=D(F(b[0][1],b[3][1],P=>A[P])),O=D(F(b[1][1],b[2][1],P=>T[P]));if(!z||!C||!U||!O)return null;let q=(P,V)=>{let Q=(P[0]*V[1]+P[1])/(1-P[0]*V[0]);return[V[0]*Q+V[1],Q]},B=[q(z,U),q(z,O),q(C,O),q(C,U)],X=0;for(let P=0;P<4;P++){let[V,Q]=B[P],[re,ce]=B[(P+1)%4];X+=V*ce-re*Q}if(X=Math.abs(X)/2,X<.2*e*t||y<.9*X||y>1.08*X)return null;let j=B.map(P=>P[0]),J=B.map(P=>P[1]),he=.015*Math.max(e,t);return Math.abs(j[0]-j[3])<he&&Math.abs(j[1]-j[2])<he&&Math.abs(J[0]-J[1])<he&&Math.abs(J[3]-J[2])<he?null:B}function Nd(i,e,t,n=!0){let s=(h,l)=>Math.hypot(h[0]-l[0],h[1]-l[1]),r=Math.max(s(i[0],i[1]),s(i[3],i[2])),o=r/Math.max(s(i[0],i[3]),s(i[1],i[2])),a=PM(i,e/2,t/2,Math.max(e,t)),c=r/(a||o);if(n){let h=(l,u)=>Math.abs(l/u-1)<.1;a&&h(a,Math.SQRT2)||h(o,Math.SQRT2)?c=r/Math.SQRT2:(a&&h(a,Math.SQRT1_2)||h(o,Math.SQRT1_2))&&(c=r*Math.SQRT2)}return[Math.round(r),Math.round(c)]}function PM(i,e,t,n){let s=d=>[d[0]-e,d[1]-t,1],[r,o,a,c]=i.map(s),h=(d,_)=>[d[1]*_[2]-d[2]*_[1],d[2]*_[0]-d[0]*_[2],d[0]*_[1]-d[1]*_[0]],l=(d,_)=>d[0]*_[0]+d[1]*_[1]+d[2]*_[2],u=l(h(r,a),c)/l(h(o,a),c),f=l(h(r,a),o)/l(h(c,a),o),p=o.map((d,_)=>u*d-r[_]),g=c.map((d,_)=>f*d-r[_]);if(!isFinite(u)||!isFinite(f)||Math.abs(p[2])<1e-6&&Math.abs(g[2])<1e-6)return null;let x=Math.abs(p[2]*g[2])>1e-12?-(p[0]*g[0]+p[1]*g[1])/(p[2]*g[2]):NaN;x>(.5*n)**2&&x<(2.5*n)**2||(x=(.85*n)**2);let m=Math.sqrt((p[0]**2+p[1]**2+x*p[2]**2)/(g[0]**2+g[1]**2+x*g[2]**2));return m>.2&&m<5?m:null}function Od(i,e,t,n,s,r){let o=[[0,0],[s,0],[s,r],[0,r]],a=[],c=[];for(let y=0;y<4;y++){let[M,E]=o[y],[A,T]=n[y];a.push([M,E,1,0,0,0,-A*M,-A*E]),c.push(A),a.push([0,0,0,M,E,1,-T*M,-T*E]),c.push(T)}let h=IM(a,c);if(!h)return null;let[l,u,f,p,g,x,m,d]=h,_=new Uint8ClampedArray(s*r*4);for(let y=0;y<r;y++)for(let M=0;M<s;M++){let E=m*M+d*y+1,A=(l*M+u*y+f)/E,T=(p*M+g*y+x)/E,k=(y*s+M)*4,b=Math.floor(A),v=Math.floor(T),D=A-b,F=T-v;if(b<0||v<0||b>=e-1||v>=t-1){_[k]=_[k+1]=_[k+2]=_[k+3]=255;continue}let z=(v*e+b)*4,C=z+4,U=z+e*4,O=U+4;for(let q=0;q<3;q++)_[k+q]=(i[z+q]*(1-D)+i[C+q]*D)*(1-F)+(i[U+q]*(1-D)+i[O+q]*D)*F;_[k+3]=255}return{data:_,W:s,H:r}}function IM(i,e){let t=e.length,n=i.map((s,r)=>[...s,e[r]]);for(let s=0;s<t;s++){let r=s;for(let o=s+1;o<t;o++)Math.abs(n[o][s])>Math.abs(n[r][s])&&(r=o);if(Math.abs(n[r][s])<1e-12)return null;[n[s],n[r]]=[n[r],n[s]];for(let o=0;o<t;o++)if(o!==s){let a=n[o][s]/n[s][s];for(let c=s;c<=t;c++)n[o][c]-=a*n[s][c]}}return n.map((s,r)=>s[t]/s[r])}function Fd(i){let e=0,t=0;for(let n=0;n<i.length;n+=3){let s=i[n];s>180&&(e++,s>=250&&t++)}return e>0&&t<.4*e}var Bd=jt(()=>{});var vv={};function Gd(i,e){let t=document.createElement("canvas");t.width=t.height=512,e(t.getContext("2d"),512);let n=new ps(t);return n.wrapS=n.wrapT=Cn,n.colorSpace=it,n.anisotropy=8,n.repeat.set(160/i,160/i),n.userData.preview=t,n}function mh(i,e){return Gd(160,(t,n)=>{for(let s=0;s<8;s++){let r=$t(.9,1.08),[o,a,c]=i.map(l=>Math.min(255,l*r|0));t.fillStyle=`rgb(${o},${a},${c})`,t.fillRect(0,s*n/8,n,n/8);for(let l=0;l<40;l++){t.strokeStyle=`rgba(${e},${$t(.03,.12)})`,t.beginPath();let u=s*n/8+$t(0,n/8);t.moveTo(0,u),t.bezierCurveTo(n/3,u+4,n*2/3,u-4,n,u+2),t.stroke()}let h=$t(.2,.8)*n;t.fillStyle=`rgba(${e},.35)`,t.fillRect(h,s*n/8,1.5,n/8),t.fillRect(0,s*n/8,n,1.5)}})}function Na(i,e,t,n){return Gd(i*2,(s,r)=>{for(let a=0;a<2;a++)for(let c=0;c<2;c++){let h=$t(.97,1.03),[l,u,f]=e.map(p=>Math.min(255,p*h|0));s.fillStyle=`rgb(${l},${u},${f})`,s.fillRect(a*r/2,c*r/2,r/2,r/2);for(let p=0;p<(n?7:120);p++)if(n){s.strokeStyle=`rgba(120,115,110,${$t(.08,.25)})`,s.lineWidth=$t(.5,2),s.beginPath();let g=a*r/2+$t(0,r/2),x=c*r/2;for(s.moveTo(g,x);x<(c+1)*r/2;)g+=$t(-14,14),x+=$t(8,20),s.lineTo(g,x);s.stroke()}else s.fillStyle=`rgba(0,0,0,${$t(.01,.04)})`,s.fillRect(a*r/2+$t(0,r/2),c*r/2+$t(0,r/2),$t(2,6),$t(2,6))}s.fillStyle=t;let o=Math.max(1.5,r/(i*2)*.4);for(let a=0;a<=2;a++)s.fillRect(a*r/2-o/2,0,o,r),s.fillRect(0,a*r/2-o/2,r,o)})}function qd(i){BM=i;let e=Wd[i];e.tex=e.tex||e.make(),e.tex===zn&&zn.repeat.set(1,1),Fa.map=e.tex,Fa.roughness=e.rough,Fa.needsUpdate=!0,document.querySelectorAll("#floors button").forEach((t,n)=>t.setAttribute("aria-pressed",n===i))}function Yd(i){zM=i,ro.color.set(Xd[i].hex),document.querySelectorAll("#paints button").forEach((e,t)=>e.setAttribute("aria-pressed",t===i))}function $d(i,e,t){let n=document.createElement("button");n.type="button",n.setAttribute("aria-pressed","false");let s=document.createElement("span");s.className="chipc",t(s);let r=document.createElement("span");return r.textContent=i,n.append(s,r),n.onclick=e,n}function jd(i){Zd.hidden=!i,Kd.setAttribute("aria-expanded",i)}function zd(i,e,t,n,s,r,o){let a=mi(i,e),c=mi(i+t,e+n),h=c.x-a.x,l=c.z-a.z,u=r-s;if(h<=0||l<=0||u<=0)return null;let f=new De(new tn(h*ee,u*ee,l*ee),o);return f.position.set((a.x+h/2)*ee,(s+u/2)*ee,(a.z+l/2)*ee),f.castShadow=f.receiveShadow=!0,qi.add(f),f}function kM(i){let e=mi(i.x,i.y),t=mi(i.x+i.w,i.y+i.h);return{x0:e.x,z0:e.z,x1:t.x,z1:t.z}}function Th(){qi.clear(),Jd=W?[...W.walls,...W.openings.filter(h=>h.kind==="window")].map(kM):[];let i=Yi?Ah:UM,e=new De(new oi(Pn*3*ee,_i*3*ee),FM);if(e.rotation.x=-Math.PI/2,e.position.y=-.002,e.receiveShadow=!0,qi.add(e),!W)return;let{cell:t,cols:n,rows:s,bits:r}=W.inside,o=new Uint8Array(r.length);for(let h=0;h<s;h++)for(let l=0;l<n;l++){let u=h*n+l;if(!r[u]||o[u])continue;let f=l;for(;f+1<n&&r[h*n+f+1]&&!o[h*n+f+1];)f++;let p=h;e:for(;p+1<s;){for(let E=l;E<=f;E++){let A=(p+1)*n+E;if(!r[A]||o[A])break e}p++}for(let E=h;E<=p;E++)for(let A=l;A<=f;A++)o[E*n+A]=1;let g=mi(l*t,h*t),x=mi((f+1)*t,(p+1)*t),m=x.x-g.x,d=x.z-g.z,_=new oi(m*ee,d*ee),y=_.attributes.uv;for(let E=0;E<y.count;E++)y.setXY(E,(g.x+y.getX(E)*m)/160,-(g.z+(1-y.getY(E))*d)/160);let M=new De(_,Fa);M.rotation.x=-Math.PI/2,M.position.set((g.x+m/2)*ee,.001,(g.z+d/2)*ee),M.receiveShadow=!0,qi.add(M)}for(let h of W.walls)zd(h.x,h.y,h.w,h.h,0,i,ro),Yi||zd(h.x,h.y,h.w,h.h,i,i+1.5,Vd);for(let h of W.openings)(h.kind==="window"?XM:WM)(h,i);for(let h of W.roomLabels||[]){let l=Math.floor(h.cx/t),u=Math.floor(h.cy/t);l<0||u<0||l>=n||u>=s||!r[u*n+l]||qi.add(HM(h.name,mi(h.cx,h.cy)))}let a=Math.max(Pn,_i)*ee;pi.position.set(-a*.5,a*1.2,a*.7),pi.target.position.set(0,0,0);let c=pi.shadow.camera;c.left=c.bottom=-a*.75,c.right=c.top=a*.75,c.far=a*4,c.updateProjectionMatrix()}function HM(i,e){let t=document.createElement("canvas"),n=t.getContext("2d"),s=64,r=i.split(`
`),o=s*1.3;n.font=`600 ${s}px Assistant, Arial, sans-serif`;let a=Math.ceil(Math.max(...r.map(f=>n.measureText(f).width)))+s;t.width=a,t.height=Math.ceil(o*r.length+s*.4),n.font=`600 ${s}px Assistant, Arial, sans-serif`,n.direction="rtl",n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(55,46,38,0.78)",r.forEach((f,p)=>n.fillText(f,a/2,s*.2+o*(p+.5)));let c=new ps(t);c.colorSpace=it,c.anisotropy=4;let h=t.height*28/s,l=h*a/t.height,u=new De(new oi(l*ee,h*ee),new en({map:c,transparent:!0,depthWrite:!1}));return u.rotation.x=-Math.PI/2,u.position.set(e.x*ee,.004,e.z*ee),u.raycast=()=>{},u}function Qd(i){let e=mi(i.x,i.y),t=mi(i.x+i.w,i.y+i.h),n=i.dir==="h";return{H:n,s0:n?e.x:e.z,s1:n?t.x:t.z,c0:n?e.z:e.x,c1:n?t.z:t.x}}function hn(i,e,t,n,s,r,o,a,c=!0){let[h,l,u,f]=i.H?[e,t,n,s]:[n,s,e,t],p=l-h,g=f-u,x=o-r;if(p<=0||g<=0||x<=0)return null;let m=new De(new tn(p*ee,x*ee,g*ee),a);return m.position.set((h+p/2)*ee,(r+x/2)*ee,(u+g/2)*ee),m.castShadow=c,m.receiveShadow=!0,qi.add(m),m}function WM(i,e){let t=Qd(i),n=t.s1-t.s0,s=Math.min(vs,e),r=5;if(n<40)return;let o=t.c0-1.5,a=t.c1+1.5;if(hn(t,t.s0,t.s0+r,o,a,0,s,gh),hn(t,t.s1-r,t.s1,o,a,0,s,gh),s>=vs&&hn(t,t.s0,t.s1,o,a,s-r,s,gh),Yi&&hn(t,t.s0,t.s1,t.c0,t.c1,vs,Ah,ro),n>140)return;let c=n-2*r,h=4,l=65*Math.PI/180,u=(t.c0+t.c1)/2,f=new De(new tn(c*ee,(s-2)*ee,h*ee),VM);f.castShadow=f.receiveShadow=!0;let p=new st;p.add(f),f.position.set(c/2*ee,(s-2)/2*ee,h/2*ee);let g=new De(new tn(12*ee,3*ee,10*ee),Vd);g.position.set((c-8)*ee,100*ee,h/2*ee),s>105&&p.add(g);let x=i.swing||{hinge:0,side:t.H?-1:1},m=x.hinge?t.s1-r:t.s0+r,d=(x.hinge?-1:1)*Math.cos(l),_=x.side*Math.sin(l);p.position.set((t.H?m:u)*ee,0,(t.H?u:m)*ee),p.rotation.y=t.H?Math.atan2(-_,d):Math.atan2(-d,_),qi.add(p)}function XM(i,e){let t=Qd(i),n=t.s1-t.s0,s=(t.c0+t.c1)/2,r=5,o=Math.min(vs,e),a=Math.min(NM,e);if(hn(t,t.s0,t.s1,t.c0,t.c1,0,a,ro),hn(t,t.s0-3,t.s1+3,t.c0-4,t.c1+4,a,a+3,GM),Yi&&hn(t,t.s0,t.s1,t.c0,t.c1,vs,Ah,ro),o<=a+10)return;let c=s-3,h=s+3,l=a+3;if(hn(t,t.s0,t.s0+r,c,h,l,o,eo),hn(t,t.s1-r,t.s1,c,h,l,o,eo),hn(t,t.s0,t.s1,c,h,l,l+r,eo),o>=vs&&hn(t,t.s0,t.s1,c,h,o-r,o,eo),n>90){let u=(t.s0+t.s1)/2;hn(t,u-3,u+3,c,h,l,o,eo)}hn(t,t.s0+r,t.s1-r,s-.6,s+.6,l+r,o-(o>=vs?r:0),OM,!1)}function Rt(i,e){Ba.textContent=i,Ba.hidden=!i,Ba.classList.toggle("warn",!!e)}function za(i,e){let t=()=>$M(i,e),n=kd.then(t,t);return kd=n.catch(()=>{}),n}function $M(i,e){return ys=ys||new Worker("plan-worker.js"),new Promise((t,n)=>{ys.onmessage=s=>s.data.ok?t(s.data.r):n(new Error(s.data.error)),ys.onerror=s=>{ys.terminate(),ys=null,n(s)},ys.postMessage({data:i.data,width:i.width,height:i.height,opts:e},[i.data.buffer])})}async function Ch(i,e){if(Vn)return;if(!e){Vn=!0,bs=!1,Rh=oo="",wt=[],Bt=-1,Hn=null,lo(),yh();try{await ep(i)}finally{Vn=!1}return}let t=new Image;t.src=i;try{await t.decode()}catch{Rt("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05E0\u05E1\u05D5 \u05E7\u05D5\u05D1\u05E5 JPG, PNG \u05D0\u05D5 PDF.",!0);return}oo=e,Hn=null,await Lh([{img:ZM(t),page:0}])}function ZM(i){bs=!1;try{let e=i.naturalWidth||i.width,t=i.naturalHeight||i.height,n=500/Math.max(e,t),s=Ph(i,Math.round(e*n),Math.round(t*n)),r=new Uint8Array(s.width*s.height);for(let m=0;m<r.length;m++)r[m]=Math.min(s.data[m*4],s.data[m*4+1],s.data[m*4+2]);let o=Ud(r,s.width,s.height);if(!o)return Fd(r)&&(bs="none"),i;let a=Math.min(1,4e3/Math.max(e,t)),c=Math.round(e*a),h=Math.round(t*a),l=document.createElement("canvas");l.width=c,l.height=h;let u=l.getContext("2d",{willReadFrequently:!0});u.drawImage(i,0,0,c,h);let f=o.map(([m,d])=>[m/s.width*c,d/s.height*h]),[p,g]=Nd(f,c,h),x=Od(u.getImageData(0,0,c,h).data,c,h,f,p,g);return x?(l.width=x.W,l.height=x.H,l.getContext("2d").putImageData(new ImageData(x.data,x.W,x.H),0,0),bs="paper",l):i}catch{return i}}function Ph(i,e,t){let n=i.naturalWidth||i.width,s=i.naturalHeight||i.height,r=document.createElement("canvas"),o=(g,x)=>{r.width=g,r.height=x;let m=r.getContext("2d",{willReadFrequently:!0});return m.fillStyle="#fff",m.fillRect(0,0,g,x),m.drawImage(i,0,0,g,x),m.getImageData(0,0,g,x)};if(e>=n)return o(e,t);let a=o(n,s).data,c=new ImageData(e,t),h=c.data,l=n/e,u=s/t,f=[];for(let g=0;g<e;g++){let x=g*l,m=x+l,d=Math.floor(x),_=Math.min(n,Math.ceil(m)),y=[];for(let M=d;M<_;M++)y.push(Math.min(m,M+1)-Math.max(x,M));f.push([d,y])}let p=new Float32Array(e*3);for(let g=0;g<t;g++){p.fill(0);let x=g*u,m=x+u,d=Math.floor(x),_=Math.min(s,Math.ceil(m));for(let M=d;M<_;M++){let E=Math.min(m,M+1)-Math.max(x,M),A=M*n;for(let T=0;T<e;T++){let[k,b]=f[T],v=0,D=0,F=0;for(let z=0;z<b.length;z++){let C=(A+k+z)*4,U=b[z];v+=a[C]*U,D+=a[C+1]*U,F+=a[C+2]*U}p[T*3]+=v*E,p[T*3+1]+=D*E,p[T*3+2]+=F*E}}let y=1/(l*u);for(let M=0;M<e;M++){let E=(g*e+M)*4;h[E]=p[M*3]*y,h[E+1]=p[M*3+1]*y,h[E+2]=p[M*3+2]*y,h[E+3]=255}}return c}async function ep(i,e={}){Rt("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D5\u05DE\u05D6\u05D4\u05D4 \u05E7\u05D9\u05E8\u05D5\u05EA\u2026");let t=i;if(typeof i=="string"){t=new Image,t.src=i;try{await t.decode()}catch{return Rt("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05E0\u05E1\u05D5 \u05E7\u05D5\u05D1\u05E5 JPG, PNG \u05D0\u05D5 PDF.",!0),!1}}let n=t.naturalWidth||t.width,s=t.naturalHeight||t.height,r=Math.max(n,s),o=r<1e3?1e3/r:Math.min(1,YM/r),a=Ph(t,Math.round(n*o),Math.round(s*o)),c={width:a.width,height:a.height},h=new Uint8ClampedArray(a.data),l,u=(e.words||[]).map(_=>({x0:_.x0*o,y0:_.y0*o,x1:_.x1*o,y1:_.y1*o})),f=(e.furn||[]).map(_=>({..._,cx:_.cx*o,cy:_.cy*o})),p=e.cmPerSrc?{cmPerPx:e.cmPerSrc/o}:{},g=(e.sizes||[]).map(_=>({..._,cx:_.cx*o,cy:_.cy*o})),x=null,m=0,d=e.cmPerSrc?"sheet":"";try{l=await za(a,{...p,words:u,furn:f});let _=async y=>{let M=await za({data:new Uint8ClampedArray(h),width:c.width,height:c.height},{cmPerPx:y,words:u,furn:f});return M.walls.length&&M.quality>=Math.min(.25,l.quality*.8)?M:null};if(!e.cmPerSrc&&e.split&&l.buildings&&l.buildings.length>=2){Rt("\u05D1\u05D5\u05D3\u05E7 \u05D0\u05EA \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u2026");let y=await tv(t,e.words,c.width);if(y&&y.ok&&y.scaleOk){let M=y.cmPerPx/l.cmPerPx;if(M>.4&&M<2.5&&(x=y,d="dims",Math.abs(M-1)>=.08)){let E=await _(y.cmPerPx);E&&(E.redone={before:{walls:l.walls.length,quality:l.quality,cmPerPx:l.cmPerPx}},l=E)}}}if(!d&&g.length>1&&l.walls.length){let y=vo(l.walls,l.openings,g);if(y.ok){let M=await za({data:new Uint8ClampedArray(h),width:c.width,height:c.height},{cmPerPx:y.cmPerPx,words:u,furn:f}),E=vo(M.walls,M.openings,g);M.walls.length&&E.ok&&Math.abs(E.cmPerPx/y.cmPerPx-1)<.06&&(M.redone={before:{walls:l.walls.length,quality:l.quality,cmPerPx:l.cmPerPx}},l=M,l.cmPerPx=E.cmPerPx,d="rooms",m=E.used)}}if(!d&&e.cm50&&f.length>3&&l.gray){let y=e.cm50/o,M=[50,25,100,75,20],E=iu(l.gray,l.width,l.height,f,M.map(k=>y*k/50)),A=Math.max(...E),T=E.indexOf(A);if(A>=3&&A>=.4*f.length&&E.every((k,b)=>b===T||k<=A/2)){let k=await _(y*M[T]/50);k&&(k.redone={before:{walls:l.walls.length,quality:l.quality,cmPerPx:l.cmPerPx}},l=k,d="furn",l.furnFit={hits:A,of:f.length,scale:M[T]})}}if(!d&&e.area&&l.walls.length&&l.quality>=.5&&(l.buildings||[]).length<2){let y={walls:l.walls.length,quality:l.quality,cmPerPx:l.cmPerPx},M=T=>T.cmPerPx*Math.sqrt(e.area*KM/tp(T,T.cmPerPx)),E=M(l),A=E/l.cmPerPx;if(A>.4&&A<2.5){let T=Math.abs(A-1)>=.08&&await _(E);T&&Math.abs(M(T)/E-1)<.15?(l=T,l.redone={before:y},l.cmPerPx=M(T)):l.cmPerPx=E,d="area"}}if(!d&&e.cm50&&l.walls.length){let y=Wa(l.walls),M=Math.max(y.bw,y.bh)*l.cmPerPx,E=e.cm50/o,A=E/l.cmPerPx,T=M>3e3||M<400,k=A>.66&&A<1.5&&(l.close||l.thick*E<50);if((T||k)&&Math.abs(A-1)>=.08){let b=await _(E);b&&(b.redone={before:{walls:l.walls.length,quality:l.quality,cmPerPx:l.cmPerPx}},l=b,d="paper",l.paperWhy=T?"wild":"near")}}}catch{return Rt("\u05DE\u05E9\u05D4\u05D5 \u05D4\u05E9\u05EA\u05D1\u05E9 \u05D1\u05D6\u05D9\u05D4\u05D5\u05D9 \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA. \u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1 \u05D0\u05D5 \u05E7\u05D5\u05D1\u05E5 \u05D0\u05D7\u05E8.",!0),!1}if(e.split&&l.buildings&&l.buildings.length>=2){Rt("");let _=220/(l.cmPerPx*o);return{split:l.buildings.map(y=>ka({x:y.x/o-_,y:y.y/o-_,w:y.w/o+2*_,h:y.h/o+2*_},n,s))}}if(!l.walls.length||l.quality<.25)return Rt("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05D6\u05D4\u05D5\u05EA \u05E7\u05D9\u05E8\u05D5\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D4\u05D6\u05D5. \u05E2\u05D5\u05D1\u05D3 \u05D4\u05DB\u05D9 \u05D8\u05D5\u05D1 \u05E2\u05DD \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E9\u05D1\u05D4 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05DE\u05E1\u05D5\u05DE\u05E0\u05D9\u05DD \u05D1\u05E7\u05D5 \u05E2\u05D1\u05D4 \u05D5\u05DB\u05D4\u05D4."+(bs==="none"?" \u05D0\u05DD \u05E6\u05D9\u05DC\u05DE\u05EA\u05DD: \u05D4\u05E0\u05D9\u05D7\u05D5 \u05D0\u05EA \u05D4\u05D3\u05E3 \u05E2\u05DC \u05E9\u05D5\u05DC\u05D7\u05DF \u05DB\u05D4\u05D4 \u05DE\u05DE\u05E0\u05D5 \u05D5\u05E6\u05DC\u05DE\u05D5 \u05DB\u05DA \u05E9\u05DB\u05DC \u05D0\u05E8\u05D1\u05E2 \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4.":""),!0),!1;W=l,Ct=l.cmPerPx,W.fileName=Rh,W.img=t,W.detW=c.width,W.srcW=n,W.srcH=s,W.words=e.words||null,W.page=e.page||0,W.crop=!!e.crop,W.k=o,W.pix={data:h,width:c.width,height:c.height},W.textBoxes=u,W.furnBoxes=f,W.paperFixed=bs,W.roomLabels=(e.rooms||[]).map(_=>({..._,cx:_.cx*o,cy:_.cy*o})),W.pix0={data:new Uint8ClampedArray(h),width:c.width,height:c.height},W.scaleFrom=d,W.sheet=e.sheet||0,W.area=e.area||0,W.roomsUsed=m,jM();for(let _ of dt)zt.remove(_.group);return dt.length=0,Ki(null),po(),qM.hidden=!0,document.getElementById("scaleBox").hidden=!1,document.getElementById("wallsToggle").hidden=!1,document.getElementById("styleToggle").hidden=!1,Xa(),Rt(""),yr(),x?(W.dims={state:"ok",...x},W.img=null,W.pix=null,Ss()):W.fileName?ev(W):W.pix=null,!0}function Wa(i){let e=1/0,t=1/0,n=-1/0,s=-1/0;for(let r of i)e=Math.min(e,r.x),t=Math.min(t,r.y),n=Math.max(n,r.x+r.w),s=Math.max(s,r.y+r.h);return{cx:(e+n)/2,cy:(t+s)/2,bw:n-e,bh:s-t}}function jM(){let i=Wa(W.walls);xi=i.cx,yi=i.cy,W.bw=i.bw,W.bh=i.bh}async function np(i,e,t){let n=i.pix;if(i.pix=null,!n||!t&&Math.abs(e/i.cmPerPx-1)<.08)return;let s;try{s=await za(n,{cmPerPx:e,words:i.textBoxes,furn:i.furnBoxes})}catch{return}if(!s.walls.length||s.quality<Math.min(.25,i.quality*.8))return;let r=["fileName","detW","srcW","srcH","words","page","crop","k","dims","textBoxes","pix0","scaleFrom","sheet","area","roomsUsed","furnFit","userMark","paperWhy","furnBoxes","paperFixed","roomLabels"];for(let a of r)s[a]=i[a];s.redone={before:{walls:i.walls.length,quality:i.quality,cmPerPx:i.cmPerPx}};let o=Wa(s.walls);if(s.bw=o.bw,s.bh=o.bh,i===W){let a=(xi-o.cx)*Ct,c=(yi-o.cy)*Ct;W=s,xi=o.cx,yi=o.cy;for(let h of dt)h.pos.x+=a,h.pos.z+=c,h.group.position.set(h.pos.x*ee,0,h.pos.z*ee);po(),dt.forEach(Es),Xa(),yr()}else{let a=wt.find(u=>u.st&&u.st.plan===i);if(!a)return;let c=a.st,h=(c.cx-o.cx)*c.cmPerPx,l=(c.cy-o.cy)*c.cmPerPx;c.plan=s,c.cx=o.cx,c.cy=o.cy;for(let u of c.placed)u.pos.x+=h,u.pos.z+=l}}function QM(i){let e=i.data,t=no.get(e.id);if(no.delete(e.id),!t)return;if(t.quick){t.quick(e);return}if(!e.ok){t.dims={state:"error",why:e.error},t.pix=null,t===W&&Ss();return}if(!e.scaleOk&&e.sizes&&e.sizes.length>1&&!["sheet","rooms","furn","user"].includes(t.scaleFrom)){let o=vo(t.walls,t.openings,e.sizes);o.ok&&(e.scaleOk=!0,e.cmPerPx=o.cmPerPx,e.byRooms=o.used,t.scaleFrom="rooms",t.roomsUsed=o.used)}let n=e.cmPerPx/t.cmPerPx;if(!e.scaleOk)t.dims={state:"fail",...e};else if(n<.4||n>2.5)t.dims={state:"odd",...e};else if(t.dims={state:"ok",...e},t===W)Mi||Ih(e.cmPerPx/Ct);else{let o=wt.find(a=>a.st&&a.st.plan===t);if(o&&!o.st.userScaled){let a=e.cmPerPx/o.st.cmPerPx;o.st.cmPerPx=e.cmPerPx;for(let c of o.st.placed)c.pos.x*=a,c.pos.z*=a}}t===W&&Ss();let s=e.boxes&&e.boxes.length>=3&&!(t.textBoxes&&t.textBoxes.length)&&(t.dims.state==="ok"||t.scaleFrom==="sheet"||t.scaleFrom==="area"||t.scaleFrom==="paper"||t.scaleFrom==="furn");s&&(t.textBoxes=e.boxes);let r=t===W?Mi:wt.some(o=>o.st&&o.st.plan===t&&o.st.userScaled);!t.edits&&!r&&(t.dims.state==="ok"||s)?np(t,t.dims.state==="ok"?e.cmPerPx:t.cmPerPx,s):t.pix=null}function ev(i){Mi=!1,i.dims={state:"reading"},Ss(),ip(i)}function tv(i,e,t){return new Promise(n=>{try{ip({img:i,words:e,detW:t,quick:n})}catch{n(null)}})}function ip(i){_s||(_s=new Worker("ocr-worker.js"),_s.onmessage=QM,_s.onerror=()=>{_s.terminate(),_s=null;for(let l of no.values())l.quick?l.quick(null):l.dims={state:"error",why:"worker"};no.clear(),W&&Ss()});let e=i.img,t=e.naturalWidth||e.width,n=e.naturalHeight||e.height,s=3800/Math.max(t,n),r=Ph(e,Math.round(t*s),Math.round(n*s)),o=r.data,a=new Uint8Array(r.width*r.height);for(let l=0;l<a.length;l++)a[l]=Math.min(o[l*4],o[l*4+1],o[l*4+2]);i.img=null;let c=i.words&&i.words.length>=8?i.words.map(l=>({...l,x0:Math.round(l.x0*s),x1:Math.round(l.x1*s),y0:Math.round(l.y0*s),y1:Math.round(l.y1*s)})):null,h=++JM;no.set(h,i),_s.postMessage({id:h,gray:a,width:r.width,height:r.height,k:r.width/i.detW,words:c},[a.buffer])}function Ih(i){Ct*=i;for(let e of dt)e.pos.x*=i,e.pos.z*=i,e.group.position.set(e.pos.x*ee,0,e.pos.z*ee);po(),dt.forEach(Es),yr()}function nv(){let i=W.dims||{};return Mi?W.userMark?`\u05D4\u05DE\u05D9\u05D3\u05D4 \u05DC\u05E4\u05D9 \u05D4\u05E7\u05D5 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05DD (${W.userMark.cm} \u05E1"\u05DE).`:"\u05D4\u05DE\u05D9\u05D3\u05D4 \u05DC\u05E4\u05D9 \u05D4\u05E8\u05D5\u05D7\u05D1 \u05E9\u05D4\u05D6\u05E0\u05EA\u05DD.":i.state?i.state==="reading"?"\u05E7\u05D5\u05E8\u05D0 \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D0\u05EA \u05DE\u05E1\u05E4\u05E8\u05D9 \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA, \u05DB\u05D3\u05D9 \u05DC\u05D3\u05D9\u05D9\u05E7 \u05D0\u05EA \u05D4\u05D2\u05D5\u05D3\u05DC\u2026":W.scaleFrom==="rooms"&&(i.state!=="ok"||i.byRooms)?`\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA \u05D4\u05D7\u05D3\u05E8\u05D9\u05DD \u05E9\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA (${W.roomsUsed} \u05D7\u05D3\u05E8\u05D9\u05DD \u05DE\u05E1\u05DB\u05D9\u05DE\u05D9\u05DD). \u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05DC\u05DE\u05E2\u05DC\u05D4.`:i.state==="ok"?`\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9 \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA (${i.used} \u05DE\u05D9\u05D3\u05D5\u05EA \u05DE\u05E1\u05DB\u05D9\u05DE\u05D5\u05EA). \u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05DC\u05DE\u05E2\u05DC\u05D4.`:W.scaleFrom==="sheet"?`\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DB\u05EA\u05D5\u05D1 \u05E2\u05DC \u05D4\u05D3\u05E3 (1:${W.sheet}). \u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05DC\u05DE\u05E2\u05DC\u05D4.`:W.scaleFrom==="area"?`\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05E9\u05D8\u05D7 \u05D4\u05D3\u05D9\u05E8\u05D4 \u05E9\u05DB\u05EA\u05D5\u05D1 \u05E2\u05DC \u05D4\u05D3\u05E3 (${W.area} \u05DE"\u05E8). \u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05DC\u05DE\u05E2\u05DC\u05D4.`:W.scaleFrom==="furn"?`\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05D4\u05E8\u05D4\u05D9\u05D8\u05D9\u05DD \u05E9\u05DE\u05E6\u05D5\u05D9\u05E8\u05D9\u05DD \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA (${W.furnFit.hits} \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD \u05D1\u05D3\u05D9\u05D5\u05E7 \u05D1\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DB\u05EA\u05D5\u05D1\u05D4 \u05DC\u05D9\u05D3\u05DD). \u05D0\u05DD \u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05DC\u05DE\u05E2\u05DC\u05D4.`:W.scaleFrom==="paper"?"\u05D4\u05D2\u05D5\u05D3\u05DC \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D3\u05E3, \u05D1\u05D4\u05E0\u05D7\u05D4 \u05E9\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05D4\u05D5\u05D0 1:50. \u05D0\u05DD \u05E8\u05D5\u05D7\u05D1 \u05D4\u05D3\u05D9\u05E8\u05D4 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E9\u05D5\u05E0\u05D4, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D5\u05D4\u05DB\u05DC \u05D9\u05EA\u05E2\u05D3\u05DB\u05DF.":"\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D0\u05EA \u05DE\u05E1\u05E4\u05E8\u05D9 \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA, \u05D0\u05D6 \u05D4\u05D2\u05D5\u05D3\u05DC \u05D4\u05D5\u05D0 \u05D4\u05E2\u05E8\u05DB\u05D4 \u05DC\u05E4\u05D9 \u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA. \u05D0\u05DD \u05E8\u05D5\u05D7\u05D1 \u05D4\u05D3\u05D9\u05E8\u05D4 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E9\u05D5\u05E0\u05D4, \u05EA\u05E7\u05E0\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D5\u05D4\u05DB\u05DC \u05D9\u05EA\u05E2\u05D3\u05DB\u05DF.":"\u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4 \u05D4\u05D2\u05D5\u05D3\u05DC \u05D4\u05D5\u05D0 \u05D4\u05E2\u05E8\u05DB\u05D4 \u05DC\u05E4\u05D9 \u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA."}function Ss(){if(!W)return;let i=tp(W,Ct);document.getElementById("checkNote").textContent=`\u05D6\u05D5\u05D4\u05D5 ${W.walls.length} \u05E7\u05D8\u05E2\u05D9 \u05E7\u05D9\u05E8 \u05D5-${W.openings.length} \u05E4\u05EA\u05D7\u05D9\u05DD. \u05E9\u05D8\u05D7 \u05D4\u05E8\u05E6\u05E4\u05D4 \u05D1\u05E2\u05E8\u05DA ${Math.round(i)} \u05DE"\u05E8. `+nv(),document.getElementById("report").textContent=iv(i)}function po(){Pn=W.bw*Ct,_i=W.bh*Ct,document.getElementById("aptW").value=(Pn/100).toFixed(1),Th(),Ss()}function iv(i){let e=W,t=c=>Math.round(c*Ct),n=e.walls.filter(c=>c.ext).length,s=e.openings.filter(c=>c.kind==="door").length,r=e.openings.length-s,o=c=>Math.round(c*100)+"%";return[`\u05E7\u05D5\u05D1\u05E5: ${e.fileName||"\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4"}${e.page?` \xB7 \u05E2\u05DE\u05D5\u05D3 ${e.page}`:""}${e.crop?" (\u05DE\u05E1\u05D2\u05E8\u05EA \u05DE\u05EA\u05D5\u05DA \u05D4\u05E2\u05DE\u05D5\u05D3)":""} \xB7 ${e.srcW}\xD7${e.srcH} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD, \u05E0\u05D1\u05D3\u05E7 \u05D1\u05D2\u05D5\u05D3\u05DC ${e.width}\xD7${e.height}`,...e.paperFixed==="paper"?["\u05E6\u05D9\u05DC\u05D5\u05DD \u05D1\u05D6\u05D5\u05D5\u05D9\u05EA: \u05DE\u05E6\u05D0\u05EA\u05D9 \u05D0\u05EA \u05D0\u05E8\u05D1\u05E2 \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA \u05E9\u05DC \u05D4\u05D3\u05E3 \u05D5\u05DE\u05EA\u05D7\u05EA\u05D9 \u05D0\u05D5\u05EA\u05D5 \u05D1\u05D7\u05D6\u05E8\u05D4 \u05DC\u05DE\u05DC\u05D1\u05DF."]:e.paperFixed==="none"?["\u05E6\u05D9\u05DC\u05D5\u05DD: \u05DC\u05D0 \u05DE\u05E6\u05D0\u05EA\u05D9 \u05D0\u05EA \u05E4\u05D9\u05E0\u05D5\u05EA \u05D4\u05D3\u05E3, \u05D0\u05D6 \u05DC\u05D0 \u05D9\u05D9\u05E9\u05E8\u05EA\u05D9 \u05D0\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA. \u05DC\u05EA\u05D5\u05E6\u05D0\u05D4 \u05D4\u05DB\u05D9 \u05D8\u05D5\u05D1\u05D4: \u05D4\u05E0\u05D9\u05D7\u05D5 \u05D0\u05EA \u05D4\u05D3\u05E3 \u05E2\u05DC \u05E9\u05D5\u05DC\u05D7\u05DF \u05DB\u05D4\u05D4 \u05DE\u05DE\u05E0\u05D5, \u05D5\u05E6\u05DC\u05DE\u05D5 \u05DB\u05DA \u05E9\u05DB\u05DC \u05D0\u05E8\u05D1\u05E2 \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4."]:[],e.angle?`\u05D9\u05D9\u05E9\u05D5\u05E8: \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E2\u05E7\u05D5\u05DE\u05D4 \u05D1-${Math.abs(e.angle)}\xB0, \u05D5\u05D9\u05D5\u05E9\u05E8\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D6\u05D9\u05D4\u05D5\u05D9.`:"\u05D9\u05D9\u05E9\u05D5\u05E8: \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D9\u05E9\u05E8\u05D4.",`\u05E2\u05D5\u05D1\u05D9 \u05E7\u05D9\u05E8\u05D5\u05EA: ${e.thin===e.thick?`\u05E1\u05D5\u05D2 \u05D0\u05D7\u05D3, ${e.thin} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD`:`\u05E7\u05D9\u05E8 \u05D3\u05E7 ${e.thin} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD, \u05E7\u05D9\u05E8 \u05E2\u05D1\u05D4 ${e.thick} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD`}.`,e.scaleFrom==="sheet"?`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4: \u05DB\u05EA\u05D5\u05D1 \u05E2\u05DC \u05D4\u05D3\u05E3 1:${e.sheet}, \u05D5\u05DC\u05E4\u05D9 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D3\u05E3 \u05E4\u05D9\u05E7\u05E1\u05DC = ${e.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4: ${e.thin===e.thick||e.thick/e.thin<=1.35?'\u05D4\u05E0\u05D7\u05EA\u05D9 \u05E9\u05D4\u05E7\u05D9\u05E8 \u05D4\u05D5\u05D0 20 \u05E1"\u05DE':12*e.thick/e.thin>50?'\u05D4\u05E0\u05D7\u05EA\u05D9 \u05E9\u05D4\u05E7\u05D9\u05E8 \u05D4\u05E2\u05D1\u05D4 \u05D4\u05D5\u05D0 \u05D1\u05E2\u05E8\u05DA 42 \u05E1"\u05DE':'\u05D4\u05E0\u05D7\u05EA\u05D9 \u05E9\u05D4\u05E7\u05D9\u05E8 \u05D4\u05D3\u05E7 \u05D4\u05D5\u05D0 12 \u05E1"\u05DE'}${e.redone?` (\u05E4\u05D9\u05E7\u05E1\u05DC = ${e.redone.before.cmPerPx.toFixed(2)} \u05E1"\u05DE)`:`, \u05D5\u05DC\u05DB\u05DF \u05E4\u05D9\u05E7\u05E1\u05DC = ${e.cmPerPx.toFixed(2)} \u05E1"\u05DE`}.`+(e.scaleFrom==="paper"?e.paperWhy==="near"?` \u05D6\u05D4 \u05E7\u05E8\u05D5\u05D1 \u05DC\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 1:50 (\u05D4\u05E0\u05E4\u05D5\u05E5 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05D5\u05EA \u05D3\u05D9\u05E8\u05D4), \u05D0\u05D6 \u05E7\u05D1\u05E2\u05EA\u05D9 1:50 \u05DC\u05E4\u05D9 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D3\u05E3: \u05E4\u05D9\u05E7\u05E1\u05DC = ${e.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:` \u05D6\u05D4 \u05E0\u05EA\u05DF \u05D3\u05D9\u05E8\u05D4 \u05D1\u05D2\u05D5\u05D3\u05DC \u05DC\u05D0 \u05D0\u05E4\u05E9\u05E8\u05D9, \u05D0\u05D6 \u05D4\u05E0\u05D7\u05EA\u05D9 \u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 1:50 \u05DC\u05E4\u05D9 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D3\u05E3: \u05E4\u05D9\u05E7\u05E1\u05DC = ${e.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:"")+(e.scaleFrom==="area"?` \u05E2\u05DC \u05D4\u05D3\u05E3 \u05DB\u05EA\u05D5\u05D1 \u05E9\u05D8\u05D7 \u05D3\u05D9\u05E8\u05D4 ${e.area} \u05DE"\u05E8 (\u05DB\u05D5\u05DC\u05DC \u05E7\u05D9\u05E8\u05D5\u05EA, \u05D4\u05E8\u05E6\u05E4\u05D4 \u05E2\u05E6\u05DE\u05D4 \u05D4\u05D9\u05D0 \u05D1\u05E2\u05E8\u05DA 87% \u05DE\u05DE\u05E0\u05D5), \u05D5\u05E7\u05D1\u05E2\u05EA\u05D9 \u05D0\u05EA \u05D4\u05D2\u05D5\u05D3\u05DC \u05DC\u05E4\u05D9 \u05D6\u05D4: \u05E4\u05D9\u05E7\u05E1\u05DC = ${e.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:"")+(e.scaleFrom==="furn"?` ${e.furnFit.hits} \u05DE\u05EA\u05D5\u05DA ${e.furnFit.of} \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD \u05DE\u05E6\u05D5\u05D9\u05E8\u05D9\u05DD \u05D1\u05D3\u05D9\u05D5\u05E7 \u05D1\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DB\u05EA\u05D5\u05D1\u05D4 \u05DC\u05D9\u05D3\u05DD \u05D1\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 1:${e.furnFit.scale}: \u05E4\u05D9\u05E7\u05E1\u05DC = ${e.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:"")+(e.scaleFrom==="rooms"?` \u05DC\u05E4\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05D1\u05EA\u05D5\u05DA ${e.roomsUsed} \u05D7\u05D3\u05E8\u05D9\u05DD, \u05E4\u05D9\u05E7\u05E1\u05DC = ${e.cmPerPx.toFixed(2)} \u05E1"\u05DE.`:"")+(e.scaleFrom==="dims"?" \u05DE\u05E6\u05D0\u05EA\u05D9 \u05D1\u05E2\u05DE\u05D5\u05D3 \u05DB\u05DE\u05D4 \u05D7\u05DC\u05E7\u05D9\u05DD, \u05D0\u05D6 \u05E7\u05E8\u05D0\u05EA\u05D9 \u05E7\u05D5\u05D3\u05DD \u05D0\u05EA \u05DE\u05E1\u05E4\u05E8\u05D9 \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05D5\u05D6\u05D9\u05D4\u05D9\u05EA\u05D9 \u05DC\u05E4\u05D9\u05D4\u05DD.":""),sv(e),`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 \u05D1\u05E4\u05D5\u05E2\u05DC: \u05E4\u05D9\u05E7\u05E1\u05DC = ${Ct.toFixed(3)} \u05E1"\u05DE${Mi?e.userMark?` (\u05DC\u05E4\u05D9 \u05E7\u05D5 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA: ${e.userMark.px} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD = ${e.userMark.cm} \u05E1"\u05DE)`:" (\u05DC\u05E4\u05D9 \u05D4\u05E8\u05D5\u05D7\u05D1 \u05E9\u05D4\u05D6\u05E0\u05EA)":""}.`,...e.edits?[`\u05EA\u05D9\u05E7\u05D5\u05E0\u05D9\u05DD \u05D9\u05D3\u05E0\u05D9\u05D9\u05DD: ${e.edits} (\u05E7\u05D9\u05E8\u05D5\u05EA \u05D5\u05E4\u05EA\u05D7\u05D9\u05DD \u05E9\u05E0\u05DE\u05D7\u05E7\u05D5 \u05D0\u05D5 \u05E0\u05D5\u05E1\u05E4\u05D5 \u05D1\u05D9\u05D3).`]:[],...e.redone?[`\u05D6\u05D9\u05D4\u05D5\u05D9 \u05E9\u05E0\u05D9: \u05D4\u05D4\u05E2\u05E8\u05DB\u05D4 \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 (\u05E4\u05D9\u05E7\u05E1\u05DC = ${e.redone.before.cmPerPx.toFixed(2)} \u05E1"\u05DE) \u05D4\u05D9\u05D9\u05EA\u05D4 \u05E8\u05D7\u05D5\u05E7\u05D4 \u05DE\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05D4\u05D0\u05DE\u05D9\u05EA\u05D9, \u05D0\u05D6 \u05D6\u05D9\u05D4\u05D9\u05EA\u05D9 \u05E9\u05D5\u05D1 \u05DC\u05E4\u05D9\u05D5. \u05E7\u05D5\u05D3\u05DD: ${e.redone.before.walls} \u05E7\u05D9\u05E8\u05D5\u05EA, \u05E6\u05D9\u05D5\u05DF ${o(e.redone.before.quality)}.`]:[],`\u05DE\u05D9\u05DC\u05D5\u05D9 \u05E7\u05D5\u05D5\u05E7\u05D5\u05D5: ${e.close?`\u05DB\u05DF (${e.close} \u05E4\u05D9\u05E7\u05E1\u05DC\u05D9\u05DD), \u05DB\u05D9 \u05D1\u05DC\u05D9 \u05DE\u05D9\u05DC\u05D5\u05D9 \u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D4 \u05D3\u05D9\u05E8\u05D4 \u05E1\u05D1\u05D9\u05E8\u05D4`:"\u05DC\u05D0 \u05D4\u05D9\u05D4 \u05E6\u05E8\u05D9\u05DA"}.`,`\u05E0\u05D9\u05E1\u05D9\u05D5\u05E0\u05D5\u05EA: ${e.tries.map(c=>`${c.free?"\u05E7\u05D9\u05E8\u05D5\u05EA \u05D1\u05E9\u05E0\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05DB\u05DC \u05D4\u05D3\u05E3":c.close?"\u05DE\u05D9\u05DC\u05D5\u05D9 "+c.close:"\u05E8\u05D2\u05D9\u05DC"}: ${c.walls} \u05E7\u05D9\u05E8\u05D5\u05EA, \u05E6\u05D9\u05D5\u05DF ${c.quality}`).join(" \xB7 ")}`,`\u05E7\u05D9\u05E8\u05D5\u05EA: ${e.walls.length} \u05E7\u05D8\u05E2\u05D9\u05DD (${n} \u05D7\u05D9\u05E6\u05D5\u05E0\u05D9\u05D9\u05DD/\u05E2\u05D1\u05D9\u05DD, ${e.walls.length-n} \u05E4\u05E0\u05D9\u05DE\u05D9\u05D9\u05DD/\u05D3\u05E7\u05D9\u05DD)`+(()=>{let c=e.walls.filter(u=>u.outline&&!u.single).length,h=e.walls.filter(u=>u.single).length,l=[];return c&&l.push(`${c} \u05DE\u05E6\u05D5\u05D9\u05E8\u05D9\u05DD \u05D1\u05E9\u05E0\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD \u05D3\u05E7\u05D9\u05DD (\u05E8\u05D9\u05E7\u05D9\u05DD \u05D0\u05D5 \u05D1\u05E7\u05D5\u05D5\u05E7\u05D5\u05D5)`),h&&l.push(`${h} \u05DE\u05E6\u05D5\u05D9\u05E8\u05D9\u05DD \u05D1\u05E7\u05D5 \u05D1\u05D5\u05D3\u05D3`),l.length?`, \u05DE\u05EA\u05D5\u05DB\u05DD ${l.join(" \u05D5-")}.`:"."})(),`\u05E4\u05EA\u05D7\u05D9\u05DD: ${s} \u05D3\u05DC\u05EA\u05D5\u05EA/\u05DE\u05E2\u05D1\u05E8\u05D9\u05DD, ${r} \u05D7\u05DC\u05D5\u05E0\u05D5\u05EA. \u05E4\u05EA\u05D7 = \u05E8\u05D5\u05D5\u05D7 \u05E9\u05DC 55 \u05E2\u05D3 330 \u05E1"\u05DE \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05E7\u05D8\u05E2\u05D9 \u05E7\u05D9\u05E8 \u05D1\u05D0\u05D5\u05EA\u05D5 \u05E7\u05D5; \u05D7\u05DC\u05D5\u05DF = \u05D9\u05E9 \u05D1\u05D5 \u05E7\u05D5 \u05D3\u05E7 \u05DC\u05D0\u05D5\u05E8\u05DB\u05D5.`,`\u05D2\u05D5\u05D3\u05DC \u05D4\u05D3\u05D9\u05E8\u05D4: ${(Pn/100).toFixed(1)} \xD7 ${(_i/100).toFixed(1)} \u05DE' (\u05DC\u05E4\u05D9 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05D4\u05E7\u05D9\u05E6\u05D5\u05E0\u05D9\u05D9\u05DD), \u05E8\u05E6\u05E4\u05D4 \u05D1\u05E2\u05E8\u05DA ${Math.round(i)} \u05DE"\u05E8.`,`\u05E8\u05E6\u05E4\u05D4: ${e.floorMode==="closed"?"\u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05E1\u05D5\u05D2\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05D3\u05D9\u05E8\u05D4, \u05D5\u05D4\u05E8\u05E6\u05E4\u05D4 \u05D4\u05D9\u05D0 \u05DB\u05DC \u05DE\u05D4 \u05E9\u05D1\u05E4\u05E0\u05D9\u05DD.":e.floorMode==="bridged"?"\u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D4\u05D7\u05D9\u05E6\u05D5\u05E0\u05D9\u05D9\u05DD \u05DC\u05D0 \u05E1\u05D2\u05D5\u05E8\u05D9\u05DD, \u05D0\u05D6 \u05D4\u05DE\u05E9\u05DB\u05EA\u05D9 \u05DB\u05DC \u05E7\u05D9\u05E8 \u05E9\u05E0\u05E7\u05D8\u05E2 \u05D1\u05E7\u05D5 \u05D9\u05E9\u05E8 \u05E2\u05D3 \u05D4\u05E7\u05D9\u05E8 \u05D4\u05D1\u05D0 (\u05E2\u05D3 4.5 \u05DE'), \u05D5\u05D4\u05E8\u05E6\u05E4\u05D4 \u05D4\u05D9\u05D0 \u05DE\u05D4 \u05E9\u05D1\u05E4\u05E0\u05D9\u05DD. \u05DB\u05DA \u05DE\u05E8\u05E4\u05E1\u05EA \u05D0\u05D5 \u05D7\u05D3\u05E8 \u05DE\u05D3\u05E8\u05D2\u05D5\u05EA \u05E4\u05EA\u05D5\u05D7\u05D9\u05DD \u05DC\u05D0 \u05E0\u05D7\u05E9\u05D1\u05D9\u05DD \u05D7\u05DC\u05E7 \u05DE\u05D4\u05D3\u05D9\u05E8\u05D4.":"\u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D4\u05D7\u05D9\u05E6\u05D5\u05E0\u05D9\u05D9\u05DD \u05DC\u05D0 \u05E1\u05D2\u05D5\u05E8\u05D9\u05DD (\u05E4\u05EA\u05D7 \u05D2\u05D3\u05D5\u05DC \u05D0\u05D5 \u05E6\u05D3 \u05E9\u05DE\u05E6\u05D5\u05D9\u05E8 \u05D1\u05E7\u05D5 \u05D3\u05E7), \u05D5\u05DC\u05DB\u05DF \u05E8\u05E6\u05E4\u05D4 = \u05DE\u05E7\u05D5\u05DD \u05E9\u05D9\u05E9 \u05E7\u05D9\u05E8 \u05D1\u05DC\u05E4\u05D7\u05D5\u05EA 3 \u05DE\u05EA\u05D5\u05DA 4 \u05D4\u05DB\u05D9\u05D5\u05D5\u05E0\u05D9\u05DD."}`,...e.yard?["\u05D7\u05E6\u05E8: \u05DE\u05E6\u05D0\u05EA\u05D9 \u05E9\u05D8\u05D7 \u05D2\u05D3\u05D5\u05DC \u05E9\u05DE\u05E6\u05D5\u05D9\u05E8 \u05D1\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E7\u05D8\u05E0\u05D5\u05EA. \u05D4\u05D5\u05D0 \u05DC\u05D0 \u05E0\u05D7\u05E9\u05D1 \u05E8\u05E6\u05E4\u05D4, \u05D5\u05D2\u05D3\u05E8 \u05DE\u05E0\u05D5\u05EA\u05E7\u05EA \u05DE\u05D4\u05D1\u05D9\u05EA \u05E9\u05E2\u05D5\u05DE\u05D3\u05EA \u05DC\u05D9\u05D3\u05D5 \u05DC\u05D0 \u05E0\u05D7\u05E9\u05D1\u05EA \u05E7\u05D9\u05E8."]:[],`\u05E6\u05D9\u05D5\u05DF \u05DB\u05DC\u05DC\u05D9: ${o(e.quality)} \u05DE\u05D4\u05DE\u05DC\u05D1\u05DF \u05E9\u05E1\u05D1\u05D9\u05D1 \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05D4\u05D5\u05D0 \u05E8\u05E6\u05E4\u05D4. \u05DE\u05EA\u05D7\u05EA \u05DC-25% \u05D4\u05E2\u05DE\u05D5\u05D3 \u05DE\u05D5\u05D5\u05EA\u05E8.`,`\u05DC\u05D0 \u05E0\u05D1\u05D3\u05E7: ${(e.roomLabels||[]).length?"\u05E9\u05DE\u05D5\u05EA \u05D7\u05D3\u05E8\u05D9\u05DD \u05E9\u05DC\u05D0 \u05DB\u05EA\u05D5\u05D1\u05D9\u05DD \u05DB\u05D8\u05E7\u05E1\u05D8":"\u05E9\u05DE\u05D5\u05EA \u05D7\u05D3\u05E8\u05D9\u05DD"}${e.words&&e.words.length>=3?"":", \u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05DB\u05EA\u05D5\u05D1\u05D9\u05DD \u05DC\u05D0\u05D5\u05E8\u05DA (\u05DE\u05E1\u05D5\u05D1\u05D1\u05D9\u05DD)"}. \u05E7\u05D9\u05E8 \u05D1\u05E7\u05D5 \u05D1\u05D5\u05D3\u05D3 \u05E0\u05DE\u05E6\u05D0 \u05E8\u05E7 \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D9\u05E9\u05E8, \u05D1\u05D0\u05D5\u05E8\u05DA \u05DE\u05D8\u05E8 \u05DC\u05E4\u05D7\u05D5\u05EA, \u05D5\u05E0\u05D5\u05D2\u05E2 \u05D1\u05E7\u05D9\u05E8\u05D5\u05EA \u05D1\u05E9\u05E0\u05D9 \u05E7\u05E6\u05D5\u05EA\u05D9\u05D5.`].join(`
`)}function sv(i){let e=i.dims||{},t=e.ms?` (${(e.ms/1e3).toFixed(1)} \u05E9\u05E0\u05D9\u05D5\u05EA)`:"";if(!e.state)return"\u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA: \u05DC\u05D0 \u05E0\u05E7\u05E8\u05D0\u05D5 (\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4).";if(e.state==="reading")return"\u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA: \u05E2\u05D5\u05D3 \u05E7\u05D5\u05E8\u05D0\u2026";if(e.state==="error")return`\u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA: \u05D4\u05E7\u05E8\u05D9\u05D0\u05D4 \u05E0\u05DB\u05E9\u05DC\u05D4 (${e.why}). \u05E0\u05E9\u05D0\u05E8\u05EA\u05D9 \u05E2\u05DD \u05D4\u05D4\u05E2\u05E8\u05DB\u05D4.`;let n=e.source==="pdf"?`\u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA: \u05E7\u05E8\u05D0\u05EA\u05D9 ${e.nums} \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05D4\u05D8\u05E7\u05E1\u05D8 \u05E9\u05D1\u05E7\u05D5\u05D1\u05E5 \u05D4-PDF (\u05DE\u05D3\u05D5\u05D9\u05E7, \u05D1\u05DC\u05D9 \u05DC\u05E0\u05D7\u05E9 \u05DE\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4, \u05DB\u05D5\u05DC\u05DC \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DC\u05D0\u05D5\u05E8\u05DA), \u05DC-${e.lines} \u05DE\u05D4\u05DD \u05DE\u05E6\u05D0\u05EA\u05D9 \u05E7\u05D5 \u05DE\u05D9\u05D3\u05D4 \u05E2\u05DD \u05E1\u05D9\u05DE\u05E0\u05D9 \u05E7\u05E6\u05D4`:`\u05DE\u05E1\u05E4\u05E8\u05D9 \u05DE\u05D9\u05D3\u05D5\u05EA: \u05D6\u05D9\u05D4\u05D9\u05EA\u05D9 ${e.nums} \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD, \u05DC-${e.lines} \u05DE\u05D4\u05DD \u05DE\u05E6\u05D0\u05EA\u05D9 \u05E7\u05D5 \u05DE\u05D9\u05D3\u05D4 \u05E2\u05DD \u05E1\u05D9\u05DE\u05E0\u05D9 \u05E7\u05E6\u05D4`;return e.state==="ok"?`${n}, \u05D5-${e.used} \u05DE\u05E1\u05DB\u05D9\u05DE\u05D9\u05DD \u05D1\u05D9\u05E0\u05D9\u05D4\u05DD: \u05E4\u05D9\u05E7\u05E1\u05DC = ${e.cmPerPx.toFixed(3)} \u05E1"\u05DE. \u05DC\u05E4\u05D9 \u05D6\u05D4 \u05E7\u05D1\u05E2\u05EA\u05D9 \u05D0\u05EA \u05D4\u05D2\u05D5\u05D3\u05DC${t}.`:e.state==="odd"?`${n}. \u05D9\u05E6\u05D0 \u05E4\u05D9\u05E7\u05E1\u05DC = ${e.cmPerPx.toFixed(3)} \u05E1"\u05DE, \u05E8\u05D7\u05D5\u05E7 \u05DE\u05D3\u05D9 \u05DE\u05D4\u05D4\u05E2\u05E8\u05DB\u05D4, \u05D0\u05D6 \u05DC\u05D0 \u05D4\u05E9\u05EA\u05DE\u05E9\u05EA\u05D9 \u05D1\u05D6\u05D4${t}.`:`${n}. ${e.why||"\u05DC\u05D0 \u05DE\u05E1\u05E4\u05D9\u05E7 \u05DE\u05E1\u05DB\u05D9\u05DE\u05D9\u05DD"}, \u05D0\u05D6 \u05E0\u05E9\u05D0\u05E8\u05EA\u05D9 \u05E2\u05DD \u05D4\u05D4\u05E2\u05E8\u05DB\u05D4${t}.`}async function rv(){return di||(di=await import(new URL("pdf/pdf.js",import.meta.url).href),di.GlobalWorkerOptions.workerSrc=new URL("pdf/pdf.worker.js",import.meta.url).href),di}async function sp(i,e){let t=await Hn.getPage(i),n=t.getViewport({scale:1}),s=t.getViewport({scale:e/Math.max(n.width,n.height)}),r=document.createElement("canvas");r.width=Math.round(s.width),r.height=Math.round(s.height);let o=r.getContext("2d",{willReadFrequently:!0});return o.fillStyle="#fff",o.fillRect(0,0,r.width,r.height),await t.render({canvasContext:o,viewport:s}).promise,{c:r,page:t,vp:s}}async function ov(i,e){let t=await i.getTextContent(),n=[],s=[],r=[],o=[],a=av(t.items,e);for(let l of t.items){let u=nu(l.str);if(u){let M=di.Util.transform(e.transform,l.transform),E=Math.hypot(M[2],M[3]);M[0]>0&&o.push({...u,cx:M[4]+((l.width||0)*e.scale||l.str.length*E*.5)/2,cy:M[5]-E*.36})}if(/[\u05D0-\u05EA]/.test(l.str||"")){let M=di.Util.transform(e.transform,l.transform),E=Math.hypot(M[2],M[3]),A=Math.hypot(M[0],M[1]);E&&A&&Math.abs(M[0]/A)>.95&&r.push({str:l.str.trim(),x0:M[4],x1:M[4]+((l.width||0)*e.scale||l.str.length*E*.5),y:M[5],fh:E});continue}let f=(l.str||"").replace(/\s+/g,""),p=/^(\d{2,3})\/(\d{2,3})(?:[-/]\d{2,3})?$/.exec(f);if(p){let M=di.Util.transform(e.transform,l.transform),E=Math.hypot(M[2],M[3]),A=(l.width||0)*e.scale||f.length*E*.55;s.push({cx:M[4]+A/2,cy:M[5]-E*.36,w:+p[1],d:+p[2]});continue}if(!f||!/^[\d.,]+$/.test(f))continue;let g=di.Util.transform(e.transform,l.transform),x=Math.hypot(g[2],g[3]),m=Math.hypot(g[0],g[1]);if(!x||!m)continue;let d=g[0]/m,_=g[1]/m,y=(l.width||0)*e.scale||f.length*x*.55;Math.abs(d)<.95&&Math.abs(_)<.95||n.push({str:f,ox:g[4],oy:g[5],dx:d,dy:_,len:y,fh:x})}n.sort((l,u)=>Math.abs(l.dx)>.5?l.oy-u.oy||l.ox-u.ox:l.ox-u.ox||l.oy-u.oy);let c=[];for(let l of n){let u=c[c.length-1];if(u&&u.dx===l.dx&&u.dy===l.dy&&Math.abs(u.fh-l.fh)<.2*l.fh){let f=u.ox+u.dx*u.len,p=u.oy+u.dy*u.len,g=(l.ox-f)*l.dx+(l.oy-p)*l.dy,x=Math.abs((l.ox-f)*l.dy-(l.oy-p)*l.dx);if(g>-.3*l.fh&&g<.35*l.fh&&x<.25*l.fh){u.str+=l.str,u.len=g+l.len+u.len;continue}}c.push({...l})}let h=[];for(let l of c){let u=l.str.replace(",",".");if(/^\d{1,2}\.\d{2}$/.test(u)&&(u=String(Math.round(+u*100))),!/^\d{2,4}$/.test(u))continue;let f=l.dy,p=-l.dx,g=.72*l.fh,x=[l.ox,l.ox+l.dx*l.len,l.ox+f*g,l.ox+l.dx*l.len+f*g],m=[l.oy,l.oy+l.dy*l.len,l.oy+p*g,l.oy+l.dy*l.len+p*g];h.push({t:u,c:100,vertical:Math.abs(l.dy)>.5,x0:Math.round(Math.min(...x)),x1:Math.round(Math.max(...x)),y0:Math.round(Math.min(...m)),y1:Math.round(Math.max(...m))})}return{words:h,furn:s,rooms:lv(r),area:a,sizes:s.filter(l=>Math.min(l.w,l.d)<100).length>2?[]:o}}function av(i,e){let t=[],n=i.filter(r=>(r.str||"").trim()).map(r=>{let o=di.Util.transform(e.transform,r.transform),a=Math.hypot(o[2],o[3]);return{str:r.str.trim(),x0:o[4],x1:o[4]+((r.width||0)*e.scale||r.str.length*a*.5),y:o[5],fh:a}}).sort((r,o)=>r.x0-o.x0);for(let r of n){let o=t.find(a=>Math.abs(a.y-r.y)<.3*r.fh&&Math.abs(a.fh-r.fh)<.3*r.fh&&r.x0-a.x1<1.5*r.fh);o?(o.t+=" "+r.str,o.x1=Math.max(o.x1,r.x1)):t.push({y:r.y,fh:r.fh,x1:r.x1,t:r.str})}let s=new Set;for(let{t:r}of t){let o=r.replace(/\s/g,"");if(!/שטחה?דירה|הריד(?:ה)?חטש/.test(o)&&!(/שטח/.test(o)&&/דירה/.test(o)&&o.length<24))continue;let a=(r.match(/\d+(?:\.\d+)?/g)||[]).map(Number).filter(c=>c>=25&&c<=400);a.length===1&&s.add(a[0])}return s.size===1?[...s][0]:0}function lv(i){i.sort((a,c)=>a.y-c.y||a.x0-c.x0);let e=[];for(let a of i){let c=e.find(h=>Math.abs(h.y-a.y)<.3*a.fh&&Math.abs(h.fh-a.fh)<.3*a.fh&&a.x0-h.x1<1.2*a.fh&&h.x0-a.x1<1.2*a.fh);c?(c.parts.push(a),c.x0=Math.min(c.x0,a.x0),c.x1=Math.max(c.x1,a.x1)):e.push({y:a.y,fh:a.fh,x0:a.x0,x1:a.x1,parts:[a]})}let t=a=>a.replace(/[^\u05D0-\u05EA]/g,"").replace(/ם/g,"\u05DE").replace(/ן/g,"\u05E0").replace(/ץ/g,"\u05E6").replace(/ף/g,"\u05E4").replace(/ך/g,"\u05DB"),n=cv.map(t),s=a=>n.some(c=>t(a).includes(c)),r=[];for(let a of e){let c=[...a.parts].sort((f,p)=>p.x0-f.x0).map(f=>f.str).join(" ").replace(/\s+/g," ").trim(),h=[...[...a.parts].sort((f,p)=>f.x0-p.x0).map(f=>f.str).join(" ")].reverse().join("").replace(/\s+/g," ").trim(),l=s(c)?c:s(h)?h:null;if(!l||l.split(" ").length>4)continue;let u=t(l);for(let f of[...n].sort((p,g)=>g.length-p.length))u=u.split(f).join("");u.replace(/חדר|שירות|ו/g,"").length>2||r.push({cx:(a.x0+a.x1)/2,cy:a.y-a.fh*.35,fh:a.fh,name:l.replace(/ממ\s*"?\s*ד/g,'\u05DE\u05DE"\u05D3')})}r.sort((a,c)=>a.cy-c.cy);let o=[];for(let a of r){let c=o.find(h=>a.cy-h.last<1.9*a.fh&&Math.abs(a.cx-h.cx)<3*a.fh);c?(c.lines.push(a.name),c.last=a.cy,c.cy=(c.first+a.cy)/2):o.push({cx:a.cx,cy:a.cy,first:a.cy,last:a.cy,lines:[a.name]})}return o.map(a=>({cx:a.cx,cy:a.cy,name:a.lines.join(`
`)}))}async function hv(i){if(!Vn){Rt("\u05E4\u05D5\u05EA\u05D7 \u05D0\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D4-PDF\u2026");try{let e=await rv();bs=!1,Hn=await e.getDocument({data:new Uint8Array(await i.arrayBuffer()),isEvalSupported:!1}).promise}catch{Hn=null,Rt("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D4-PDF. \u05D0\u05DD \u05D4\u05D5\u05D0 \u05E0\u05E2\u05D5\u05DC \u05D1\u05E1\u05D9\u05E1\u05DE\u05D4, \u05E9\u05DE\u05E8\u05D5 \u05D0\u05D5\u05EA\u05D5 \u05D1\u05DC\u05D9 \u05E1\u05D9\u05E1\u05DE\u05D4, \u05D0\u05D5 \u05E6\u05DC\u05DE\u05D5 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA.",!0);return}if(oo=i.name,Rt(""),Hn.numPages===1){Lh([{page:1}]);return}uv()}}async function uv(){let i=Hn.numPages,e=Hn;co.replaceChildren(),document.getElementById("pagesCount").textContent=`\u05D1\u05E7\u05D5\u05D1\u05E5 ${i} \u05E2\u05DE\u05D5\u05D3\u05D9\u05DD.`;let t=[];for(let n=1;n<=i;n++){let s=document.createElement("label");s.className="pg";let r=document.createElement("input");r.type="checkbox",r.value=n;let o=document.createElement("canvas");o.width=180,o.height=128;let a=document.createElement("span");a.textContent=`\u05E2\u05DE\u05D5\u05D3 ${n}`;let c=document.createElement("em");c.textContent="\u05D1\u05D5\u05D3\u05E7\u2026",s.append(r,o,a,c),co.append(s),t.push({box:r,cv:o,tag:c})}xh(),ao.showModal(),Xi=Xi||new Worker("plan-worker.js");for(let n=1;n<=i;n++){if(Hn!==e||!ao.open)return;let{box:s,cv:r,tag:o}=t[n-1],a;try{a=await sp(n,1200),r.width=360,r.height=Math.round(360*a.c.height/a.c.width),r.getContext("2d").drawImage(a.c,0,0,r.width,r.height);let c=a.c.getContext("2d").getImageData(0,0,a.c.width,a.c.height),h=await new Promise((g,x)=>{Xi.onmessage=m=>m.data.ok?g(m.data.r):x(new Error(m.data.error)),Xi.onerror=x,Xi.postMessage({data:c.data,width:c.width,height:c.height},[c.data.buffer])}),l="";try{l=(await(await Hn.getPage(n)).getTextContent()).items.map(g=>g.str).join(" ").replace(/\s+/g," ")}catch{}let f=!/(תכנית|תוכנית)\s*(בניה|בנייה|קומה|קומת|מפלס|דירה|ריהוט|העמדה|חלוקה|אדריכלית)/.test(l)&&/פרטים|פרטי |חזית|חתך|חתכים/.test(l),p=h.walls.length>=8&&h.quality>=.3&&!f;o.textContent=p?"\u05E0\u05E8\u05D0\u05D4 \u05DB\u05DE\u05D5 \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA":f?"\u05D3\u05E3 \u05E4\u05E8\u05D8\u05D9\u05DD \u05D0\u05D5 \u05D7\u05D6\u05D9\u05EA\u05D5\u05EA, \u05DC\u05D0 \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA":"\u05DC\u05D0 \u05E0\u05E8\u05D0\u05D4 \u05DB\u05DE\u05D5 \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA",o.classList.toggle("yes",p),p&&!s.dataset.touched&&(s.checked=!0)}catch{o.textContent="\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7"}xh()}}function xh(){let i=co.querySelectorAll("input:checked").length,e=document.getElementById("buildPages");e.disabled=!i,e.textContent=i?i===1?"\u05D1\u05E0\u05D9\u05D9\u05EA \u05D4\u05E2\u05DE\u05D5\u05D3 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05D9":`\u05D1\u05E0\u05D9\u05D9\u05EA ${i} \u05D4\u05E7\u05D5\u05DE\u05D5\u05EA \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05D9`:"\u05E1\u05DE\u05E0\u05D5 \u05DC\u05E4\u05D7\u05D5\u05EA \u05E2\u05DE\u05D5\u05D3 \u05D0\u05D7\u05D3"}async function Lh(i){Bt>=0&&rp(),wt=i.map(e=>({page:0,img:null,crop:null,...e,st:null,failed:!1})),Dh(),Bt=-1;for(let e of dt)zt.remove(e.group);dt.length=0,Ki(null),await mo(0)}function Dh(){wt.forEach((i,e)=>{i.name=wt.length>1?`\u05E7\u05D5\u05DE\u05D4 ${e+1}`:i.page?`\u05E2\u05DE\u05D5\u05D3 ${i.page}`:""})}function ka(i,e,t){let n=Math.max(0,Math.round(i.x)),s=Math.max(0,Math.round(i.y)),r=Math.min(e,Math.round(i.x+i.w)),o=Math.min(t,Math.round(i.y+i.h));return{x:n,y:s,w:Math.max(1,r-n),h:Math.max(1,o-s)}}function rp(){let i=wt[Bt];if(!(!i||!W)){i.st={plan:W,cmPerPx:Ct,cx:xi,cy:yi,userScaled:Mi,placed:dt.splice(0)};for(let e of i.st.placed)zt.remove(e.group);Ki(null)}}async function op(i){let e,t=[],n=[],s=[],r=0,o=[],a={};if(i.page){let x=await sp(i.page,3800);e=x.c;try{({words:t,furn:n,rooms:s,area:r,sizes:o}=await ov(x.page,x.vp))}catch{}try{a=await fv(x.page,x.c.width)}catch{}}else e=i.img;if(!i.crop)return{src:e,words:t,furn:n,rooms:s,area:r,sizes:o,...a};let{x:c,y:h,w:l,h:u}=i.crop,f=document.createElement("canvas");f.width=l,f.height=u;let p=f.getContext("2d",{willReadFrequently:!0});p.fillStyle="#fff",p.fillRect(0,0,l,u),p.drawImage(e,c,h,l,u,0,0,l,u),t=t.filter(x=>{let m=(x.x0+x.x1)/2,d=(x.y0+x.y1)/2;return m>c&&m<c+l&&d>h&&d<h+u}).map(x=>({...x,x0:x.x0-c,x1:x.x1-c,y0:x.y0-h,y1:x.y1-h}));let g=x=>x.filter(m=>m.cx>c&&m.cx<c+l&&m.cy>h&&m.cy<h+u).map(m=>({...m,cx:m.cx-c,cy:m.cy-h}));return n=g(n),s=g(s),o=g(o),{src:f,words:t,furn:n,rooms:s,sizes:o,...a}}async function fv(i,e){let t=i.getViewport({scale:1}),n=2.54/72,s={cm50:t.width*n*50/e},r=await i.getTextContent(),o=r.items.map(c=>c.str||"").join(" "),a=new Map;for(let c of o.matchAll(/(?:^|[^\d.])1\s*:\s*(\d{2,3})(?![\d.])/g)){let h=+c[1];h>=20&&h<=500&&a.set(h,(a.get(h)||0)+1)}if(a.size){let c=[...a].sort((h,l)=>l[1]-h[1]||h[0]-l[0])[0][0];s.sheet=c,s.cmPerSrc=t.width*n*c/e}return s}async function mo(i){if(Vn||i===Bt)return;Vn=!0;let e=null;try{let t=Bt;Bt>=0&&rp(),Bt=i,lo();let n=wt[i];if(n.st){({plan:W,cmPerPx:Ct,cx:xi,cy:yi,userScaled:Mi}=n.st),dt.push(...n.st.placed),n.st=null;for(let g of dt)g.group.position.set(g.pos.x*ee,0,g.pos.z*ee),zt.add(g.group);po(),Xa(),dt.forEach(Es),yr(),Rt(""),yh();return}Rt(n.page?`\u05DE\u05E6\u05D9\u05D9\u05E8 \u05D0\u05EA \u05E2\u05DE\u05D5\u05D3 ${n.page}\u2026`:"\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u2026");let{src:s,words:r,furn:o,rooms:a,area:c,sizes:h,cmPerSrc:l,cm50:u,sheet:f}=await op(n);Rh=wt.length>1?`${oo} \xB7 ${n.name}`:oo;let p=await ep(s,{words:r,furn:o,rooms:a,area:c,sizes:h,page:n.page,crop:n.crop,split:!n.crop&&!n.whole,cmPerSrc:l,cm50:u,sheet:f});if(p&&p.split)Bt=-1,e=()=>dv(i,s,p.split,t);else if(!p){if(n.failed=!0,t>=0&&wt[t]&&wt[t].st){let g=Ba.textContent;Bt=-1,e=async()=>{await mo(t),Rt(g,!0)}}else Bt=-1;lo()}yh()}finally{Vn=!1}e&&await e()}async function dv(i,e,t,n){let s=await cp(e,t),r=wt[i];s?(wt.splice(i,1,...s.map(o=>({page:r.page,img:r.img,crop:o,st:null,failed:!1}))),Dh()):r.whole=!0,lo(),await mo(i)}function yh(){let i=wt[Bt];ap.hidden=!i||!!i.crop||!W}function cp(i,e,t){let n=i.naturalWidth||i.width,s=i.naturalHeight||i.height,r=Math.min(1100,innerWidth-64),o=Math.max(240,innerHeight-260),a=Math.min(r/n,o/s,1);vn.width=Math.round(n*a),vn.height=Math.round(s*a);let c=document.createElement("canvas");c.width=vn.width,c.height=vn.height;let h=c.getContext("2d");h.fillStyle="#fff",h.fillRect(0,0,c.width,c.height),h.imageSmoothingQuality="high",h.drawImage(i,0,0,c.width,c.height);let l=e.map(m=>({...m})),u=e.map(m=>({...m})),f=null;document.getElementById("splitText").textContent=t?"\u05D2\u05E8\u05E8\u05D5 \u05E2\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DB\u05D3\u05D9 \u05DC\u05E1\u05DE\u05DF \u05DE\u05E1\u05D2\u05E8\u05EA \u05E1\u05D1\u05D9\u05D1 \u05DB\u05DC \u05E7\u05D5\u05DE\u05D4. \u05D4-\xD7 \u05D1\u05E4\u05D9\u05E0\u05D4 \u05DE\u05D5\u05D7\u05E7 \u05DE\u05E1\u05D2\u05E8\u05EA.":`\u05DE\u05E6\u05D0\u05EA\u05D9 \u05D1\u05E2\u05DE\u05D5\u05D3 ${e.length} \u05EA\u05D5\u05DB\u05E0\u05D9\u05D5\u05EA \u05E0\u05E4\u05E8\u05D3\u05D5\u05EA. \u05DB\u05DC \u05DE\u05E1\u05D2\u05E8\u05EA \u05EA\u05D4\u05D9\u05D4 \u05E7\u05D5\u05DE\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05DE\u05E1\u05D2\u05E8\u05EA (\u05D4-\xD7 \u05D1\u05E4\u05D9\u05E0\u05D4), \u05D0\u05D5 \u05DC\u05D2\u05E8\u05D5\u05E8 \u05E2\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DB\u05D3\u05D9 \u05DC\u05E1\u05DE\u05DF \u05DE\u05E1\u05D2\u05E8\u05EA \u05D7\u05D3\u05E9\u05D4.`;let p=18,g=()=>{let m=vn.getContext("2d");m.drawImage(c,0,0),(f?u.concat([f]):u).forEach((M,E)=>{let A=M.x*a,T=M.y*a,k=M.w*a,b=M.h*a;m.fillStyle="rgba(31,111,235,.08)",m.fillRect(A,T,k,b),m.strokeStyle="#1F6FEB",m.lineWidth=2.5,m.strokeRect(A,T,k,b),M!==f&&(m.fillStyle="#1F6FEB",m.fillRect(A+k-64,T,64,24),m.fillStyle="#fff",m.font="600 14px system-ui, sans-serif",m.textAlign="center",m.textBaseline="middle",m.fillText(`\u05E7\u05D5\u05DE\u05D4 ${E+1}`,A+k-32,T+12),m.fillStyle="#B33A3A",m.fillRect(A,T,p+6,p+6),m.fillStyle="#fff",m.font="700 16px system-ui, sans-serif",m.fillText("\xD7",A+(p+6)/2,T+(p+6)/2+1))});let _=u.length,y=document.getElementById("splitOk");y.disabled=!_,y.textContent=_?_===1?"\u05D1\u05E0\u05D9\u05D9\u05EA \u05D4\u05E7\u05D5\u05DE\u05D4 \u05E9\u05D1\u05DE\u05E1\u05D2\u05E8\u05EA":`\u05D1\u05E0\u05D9\u05D9\u05EA ${_} \u05E7\u05D5\u05DE\u05D5\u05EA`:"\u05E1\u05DE\u05E0\u05D5 \u05DC\u05E4\u05D7\u05D5\u05EA \u05DE\u05E1\u05D2\u05E8\u05EA \u05D0\u05D7\u05EA"},x=m=>{let d=vn.getBoundingClientRect();return{x:(m.clientX-d.left)*(vn.width/d.width)/a,y:(m.clientY-d.top)*(vn.height/d.height)/a}};return vn.onpointerdown=m=>{let d=x(m),_=p/a+6/a,y=u.findIndex(M=>d.x>=M.x&&d.x<=M.x+_&&d.y>=M.y&&d.y<=M.y+_);if(y>=0){u.splice(y,1),g();return}f={x:d.x,y:d.y,w:0,h:0,x0:d.x,y0:d.y},vn.setPointerCapture(m.pointerId)},vn.onpointermove=m=>{if(!f)return;let d=x(m);f.x=Math.min(f.x0,d.x),f.y=Math.min(f.y0,d.y),f.w=Math.abs(d.x-f.x0),f.h=Math.abs(d.y-f.y0),g()},vn.onpointerup=()=>{f&&(f.w*a>30&&f.h*a>30&&u.push(ka(f,n,s)),f=null,g())},document.getElementById("splitWhole").textContent=t?"\u05D1\u05D9\u05D8\u05D5\u05DC":"\u05DB\u05DC \u05D4\u05E2\u05DE\u05D5\u05D3 \u05D4\u05D5\u05D0 \u05E7\u05D5\u05DE\u05D4 \u05D0\u05D7\u05EA",document.getElementById("splitReset").onclick=()=>{u=l.map(m=>({...m})),g()},g(),Oa.showModal(),new Promise(m=>{let d=_=>{Oa.onclose=null,Oa.close(),m(_)};document.getElementById("splitOk").onclick=()=>d(u.map(_=>ka(_,n,s))),document.getElementById("splitWhole").onclick=()=>d(null),Oa.onclose=()=>m(null)})}function lo(){let i=document.getElementById("floorTabs");i.hidden=wt.length<2,i.replaceChildren(...wt.map((e,t)=>{let n=document.createElement("button");return n.type="button",n.className="chip",n.textContent=e.name+(e.failed?" \u2715":""),n.title=(e.page?`\u05E2\u05DE\u05D5\u05D3 ${e.page} \u05D1\u05E7\u05D5\u05D1\u05E5`:"\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05E9\u05D4\u05D5\u05E2\u05DC\u05EA\u05D4")+(e.crop?", \u05DE\u05E1\u05D2\u05E8\u05EA \u05DE\u05EA\u05D5\u05DA \u05D4\u05E2\u05DE\u05D5\u05D3":"")+(e.failed?": \u05DC\u05D0 \u05D6\u05D5\u05D4\u05D5 \u05D1\u05D5 \u05E7\u05D9\u05E8\u05D5\u05EA":""),n.setAttribute("aria-pressed",t===Bt),n.onclick=()=>mo(t),n}))}function lp(i){let e=i.getContext("2d"),t=i.width/W.width;if(i.height=Math.round(W.height*t),!W.bg||W.bg.gray!==W.gray){let s=new ImageData(W.width,W.height),r=s.data;for(let a=0;a<W.gray.length;a++){let c=180+W.gray[a]*.29;r[a*4]=r[a*4+1]=r[a*4+2]=c,r[a*4+3]=255}let o=document.createElement("canvas");o.width=W.width,o.height=W.height,o.getContext("2d").putImageData(s,0,0),W.bg={gray:W.gray,c:o}}e.imageSmoothingQuality="high",e.drawImage(W.bg.c,0,0,i.width,i.height);let n=Math.max(1,t*1.2);e.fillStyle="rgba(179,58,58,.85)";for(let s of W.walls)e.fillRect(s.x*t,s.y*t,Math.max(n,s.w*t),Math.max(n,s.h*t));for(let s of W.openings)e.fillStyle=s.kind==="window"?"#2BA7D8":"#E9A23B",e.fillRect(s.x*t,s.y*t,Math.max(n*1.5,s.w*t),Math.max(n*1.5,s.h*t))}function Xa(){lp(document.getElementById("preview")),document.getElementById("check").hidden=!1}function Uh(i){Kt=i===Kt?"":i,Zt=null,ws=null,xr.hidden=!0;for(let e of hp.querySelectorAll("[data-mode]"))e.setAttribute("aria-pressed",e.dataset.mode===Kt);$i.classList.toggle("editing",!!Kt),ho.textContent=up[Kt],W&&$i.open&&vi()}function vi(){lp(gi);let i=Zt||ws;if(!i)return;let e=gi.getContext("2d"),t=gi.width/W.width,n=i.a,s=i.b;if(e.strokeStyle=Kt==="scale"?"#1F6FD1":"#B33A3A",e.lineWidth=Math.max(2,W.width/500),e.setLineDash(Kt==="scale"?[8,5]:[]),e.beginPath(),e.moveTo(n.x*t,n.y*t),e.lineTo(s.x*t,s.y*t),e.stroke(),e.setLineDash([]),Kt==="scale"){e.fillStyle="#1F6FD1";for(let r of[n,s])e.beginPath(),e.arc(r.x*t,r.y*t,e.lineWidth*2,0,7),e.fill()}}function Nh(i,e){let t=Math.abs(e.x-i.x)>=Math.abs(e.y-i.y);return t?{H:t,c:i.y,s0:Math.min(i.x,e.x),s1:Math.max(i.x,e.x)}:{H:t,c:i.x,s0:Math.min(i.y,e.y),s1:Math.max(i.y,e.y)}}function Oh(){io.push({plan:W,walls:W.walls.map(i=>({...i})),openings:W.openings.map(i=>({...i})),inside:W.inside,edits:W.edits||0}),io.length>40&&io.shift(),_h.disabled=!1}function pv(i){let e=qa(),t=r=>r.w*r.h,n=W.openings.filter(r=>vh(r,i,e)).sort((r,o)=>t(r)-t(o))[0],s=!n&&W.walls.filter(r=>vh(r,i,e)).sort((r,o)=>t(r)-t(o))[0];!n&&!s||(Oh(),n?W.openings.splice(W.openings.indexOf(n),1):W.walls.splice(W.walls.indexOf(s),1),Ya(!0))}function mv(i,e){let t=Nh(i,e),n=Math.max(3,W.thin||3),s=qa();for(let r of W.walls){if(r.dir==="h"!==t.H)continue;let o=t.H?r.y+r.h/2:r.x+r.w/2,a=t.H?r.x:r.y,c=t.H?r.x+r.w:r.y+r.h;if(Math.abs(o-t.c)<s&&c>t.s0-s&&a<t.s1+s){t.c=o;break}}for(let r of["s0","s1"]){let o=null;for(let a of W.walls){let c=t.H?a.y:a.x,h=t.H?a.y+a.h:a.x+a.w;if(t.c<c-s||t.c>h+s)continue;let l=t.H?a.x:a.y,u=t.H?a.x+a.w:a.y+a.h;for(let f of[l,u]){let p=Math.abs(f-t[r]);p<2.5*s&&(!o||p<o.d)&&(o={d:p,v:f})}}o&&(t[r]=o.v)}t.s1-t.s0<2||(Oh(),W.walls.push(t.H?{x:t.s0,y:t.c-n/2,w:t.s1-t.s0,h:n,dir:"h",user:!0}:{x:t.c-n/2,y:t.s0,w:n,h:t.s1-t.s0,dir:"v",user:!0}),Ya(!0))}function gv(i,e){let t=Nh(i,e),n=qa(),s=t.H?{x:(t.s0+t.s1)/2,y:t.c}:{x:t.c,y:(t.s0+t.s1)/2},r=W.walls.filter(p=>p.dir==="h"===t.H&&vh(p,s,n)).sort((p,g)=>p.w*p.h-g.w*g.h)[0];if(!r){ho.textContent="\u05DC\u05D0 \u05DE\u05E6\u05D0\u05EA\u05D9 \u05E7\u05D9\u05E8 \u05D1\u05DE\u05E7\u05D5\u05DD \u05D4\u05D6\u05D4. \u05D2\u05E8\u05E8\u05D5 \u05D1\u05D3\u05D9\u05D5\u05E7 \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05E7\u05D9\u05E8 \u05D4\u05D0\u05D3\u05D5\u05DD.";return}let o=t.H?r.x:r.y,a=t.H?r.x+r.w:r.y+r.h,c=Math.max(o,t.s0),h=Math.min(a,t.s1);if(h-c<2)return;Oh();let l=(p,g)=>t.H?{...r,x:p,w:g-p}:{...r,y:p,h:g-p},u=W.walls.indexOf(r),f=[];c-o>=2&&f.push(l(o,c)),a-h>=2&&f.push(l(h,a)),W.walls.splice(u,1,...f),W.openings.push({...l(c,h),kind:"door",user:!0}),Ya(!0)}function Ya(i){if(i&&(W.edits=(W.edits||0)+1),W.walls.length){let e=Ld(W.walls,W.openings,{w:W.width,h:W.height,thin:W.thin,thick:W.thick,cmPerPx:Ct,yard:W.yard});W.inside={cell:e.cell,cols:e.cols,rows:e.rows,bits:e.ins},W.floorMode=e.floorMode;let t=Wa(W.walls),n=(xi-t.cx)*Ct,s=(yi-t.cy)*Ct;xi=t.cx,yi=t.cy,W.bw=t.bw,W.bh=t.bh;for(let r of dt)r.pos.x+=n,r.pos.z+=s,r.group.position.set(r.pos.x*ee,0,r.pos.z*ee)}po(),dt.forEach(Es),Xa(),vi(),ho.textContent=up[Kt]}function Ha(i){return i.sizes[i.sizeIdx]}function xv(i){let e=Ha(i);return Math.round(i.rot/(Math.PI/2))%2!==0?[e.d/2,e.w/2]:[e.w/2,e.d/2]}function pr(i,e,t){let[n,s]=xv(i),r=.5;return Jd.some(o=>e+n-r>o.x0&&e-n+r<o.x1&&t+s-r>o.z0&&t-s+r<o.z1)}function yv(i,e,t){if(!pr(i,e,t))return{x:e,z:t};for(let n=10;n<=400;n+=10)for(let s=0;s<16;s++){let r=s/16*Math.PI*2,o=e+Math.cos(r)*n,a=t+Math.sin(r)*n;if(!pr(i,o,a))return{x:o,z:a}}return{x:e,z:t}}function bh(i,e,t){i.pos.x=e,i.pos.z=t,i.group.position.set(e*ee,0,t*ee)}function Es(i){let e=yv(i,i.pos.x,i.pos.z);bh(i,e.x,e.z)}function dp(i){i.group&&zt.remove(i.group);let e=Ha(i),t=Pd[i.it.k](e,Ia(i.it.col,!1));if(i.real=!1,i.it.glb){let n=i.it.id+":"+i.sizeIdx;i.want=n,La(i.it.glb).then(s=>{if(!s||i.want!==n||!i.group||!dt.includes(i))return;let r=Da(s,Ha(i));r.position.copy(i.group.position),r.rotation.y=i.rot,r.userData.slot=i,zt.remove(i.group),i.group=r,zt.add(r),i.real=!0,Sh()})}t.position.set(i.pos.x*ee,0,i.pos.z*ee),t.rotation.y=i.rot,t.userData.slot=i,i.group=t,zt.add(t),Sh()}function _v(i){return i.length<2?0:i.map((t,n)=>[t.w*t.d,n]).sort((t,n)=>n[0]-t[0])[1][1]}function pp(i,e,t){let n=Gn.target,s={it:i,sizes:LM(i),sizeIdx:0,pos:{x:e??n.x/ee,z:t??n.z/ee},rot:0,group:null};s.sizeIdx=_v(s.sizes),W&&(s.pos.x=Yt.clamp(s.pos.x,-Pn/2+40,Pn/2-40),s.pos.z=Yt.clamp(s.pos.z,-_i/2+40,_i/2-40)),dt.push(s),dp(s),Es(s),Ki(s)}function Mv(i){uo=i,document.body.classList.add("placing"),Rt(`\u05DC\u05D7\u05E6\u05D5 \u05D1\u05DE\u05E7\u05D5\u05DD \u05D1\u05D3\u05D9\u05E8\u05D4 \u05E9\u05D1\u05D5 \u05DC\u05E9\u05D9\u05DD \u05D0\u05EA \u05D3\u05D2\u05DD ${i.m}. \u05D1\u05D9\u05D8\u05D5\u05DC: Esc`)}function mp(){uo=null,document.body.classList.remove("placing"),Rt("")}function Sh(){for(let i of dt)i.group&&i.group.traverse(e=>{e.isMesh&&e.material.emissive&&e.material.emissive.set(i===Zi?"#2a1d06":"#000000")})}function Ki(i){Zi=i,Sh(),gp(),i&&Ms.scrollIntoView({block:"nearest",behavior:"smooth"})}function gp(){if(!Zi){Ms.hidden=!0;return}let i=Zi,e=i.it,t=Ha(i);Ms.hidden=!1,Ms.innerHTML=`
    <img class="photo" src="../img/t/${e.id}.webp" alt="">
    <h2>${so(e.m)}</h2>
    <p class="cat">${so(mr.cats[e.c])}</p>
    <p class="shape">${i.real?"\u05D1\u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3: \u05D3\u05D2\u05DD \u05E9\u05E0\u05D1\u05E0\u05D4 \u05DE\u05EA\u05DE\u05D5\u05E0\u05EA \u05D4\u05DE\u05D5\u05E6\u05E8, \u05D1\u05DE\u05D9\u05D3\u05D5\u05EA \u05D4\u05DE\u05D3\u05D5\u05D9\u05E7\u05D5\u05EA":"\u05D1\u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3: \u05E6\u05D5\u05E8\u05D4 \u05DB\u05DC\u05DC\u05D9\u05EA \u05D1\u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05DC \u05D4\u05D3\u05D2\u05DD"}</p>
    ${t.approx?'<p class="approx">\u05DC\u05D3\u05D2\u05DD \u05D4\u05D6\u05D4 \u05D0\u05D9\u05DF \u05DE\u05D9\u05D3\u05D5\u05EA \u05D1\u05E7\u05D8\u05DC\u05D5\u05D2, \u05D5\u05DC\u05DB\u05DF \u05D4\u05D5\u05D0 \u05DE\u05D5\u05E6\u05D2 \u05D1\u05DE\u05D9\u05D3\u05D4 \u05DE\u05E9\u05D5\u05E2\u05E8\u05EA.</p>':""}
    ${i.sizes.length>1||!t.approx?`<div class="sizes" role="group" aria-label="\u05DE\u05D9\u05D3\u05D5\u05EA">${i.sizes.map((n,s)=>`<button type="button" data-size="${s}" aria-pressed="${s===i.sizeIdx}">${n.w}\xD7${n.d}\xD7${n.h}</button>`).join("")}</div>`:""}
    <div class="row">
      <button class="btn" type="button" id="rotate">\u05E1\u05D9\u05D1\u05D5\u05D1 90\xB0</button>
      <button class="btn" type="button" id="remove">\u05D4\u05E1\u05E8\u05D4</button>
    </div>
    <div class="row"><a class="btn primary linkbtn" href="../p/${e.id}.html" target="_blank" rel="noopener">\u05DC\u05D3\u05E3 \u05D4\u05D3\u05D2\u05DD</a></div>`,Ms.querySelectorAll("[data-size]").forEach(n=>n.onclick=()=>{i.sizeIdx=+n.dataset.size,dp(i),Es(i),gp()}),Ms.querySelector("#rotate").onclick=()=>xp(i),Ms.querySelector("#remove").onclick=()=>yp(i)}function xp(i){i.rot+=Math.PI/2,i.group.rotation.y=i.rot,Es(i)}function yp(i){zt.remove(i.group),dt.splice(dt.indexOf(i),1),Ki(null)}function $a(){let i=+Fh.value,e=Bh.value.trim().toLowerCase(),t=Ga.filter(n=>e?n.m.toLowerCase().includes(e):n.c===i);_p.innerHTML=t.slice(0,gr).map(n=>`<button type="button" data-id="${n.id}" aria-label="${so(n.m)}"><img loading="lazy" src="../img/t/${n.id}.webp" alt=""><span>${so(n.m)}</span></button>`).join(""),wh.hidden=t.length<=gr,wh.textContent=`\u05E2\u05D5\u05D3 ${Math.min(30,t.length-gr)} \u05D3\u05D2\u05DE\u05D9\u05DD`}function Va(i){let e=St.domElement.getBoundingClientRect();Hd.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),fo.setFromCamera(Hd,kn);let t=fo.intersectObjects(dt.map(s=>s.group),!0);if(!t.length)return null;let n=t[0].object;for(;n&&!n.userData.slot;)n=n.parent;return n&&n.userData.slot}function yr(){let i=Math.tan(Yt.degToRad(kn.fov/2)),e=Pn*ee*.58/(i*kn.aspect),t=_i*ee*.58/i;if(Gn.target.set(0,0,0),to)kn.position.set(0,Math.max(e,t),.001);else{let n=Math.max(e,t*.85)*1.08,s=new L(.28,.82,.62).normalize();kn.position.copy(s.multiplyScalar(n))}Gn.update()}function Mp(){let i=Eh.getBoundingClientRect();St.setSize(i.width,i.height),kn.aspect=i.width/i.height,kn.updateProjectionMatrix()}var mr,Ga,so,LM,Eh,St,zt,DM,kn,Gn,pi,qi,W,Ct,xi,yi,Pn,_i,Yi,Ah,UM,vs,NM,ro,Vd,OM,FM,$t,Wd,Xd,BM,zM,Fa,Zd,Kd,mi,Jd,eo,VM,gh,GM,Ba,qM,YM,ys,kd,Vn,Rh,oo,bs,KM,tp,_s,Mi,no,JM,di,Hn,wt,Bt,cv,ao,co,Xi,ap,Oa,vn,$i,gi,Kt,Zt,ws,io,hp,_h,ho,xr,Mh,up,fp,qa,vh,dt,uo,Zi,Ms,Fh,Bh,_p,wh,gr,fo,Hd,zh,bn,fi,to,vp=jt(async()=>{cc();Bn();Ul();Nl();ph();Dd();Bd();mr=await fetch("catalog.json").then(i=>i.json()),Ga=mr.items,so=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),LM=i=>i.s?i.s.map(([e,t,n,s,r])=>({w:e,d:t,h:n,label:s,round:!!r})):[{w:mr.default[i.k][0],d:mr.default[i.k][1],h:mr.default[i.k][2],label:"",approx:!0}],Eh=document.getElementById("view"),St=new us({antialias:!0});St.setPixelRatio(Math.min(devicePixelRatio,2));St.shadowMap.enabled=!0;St.shadowMap.type=Yr;St.toneMapping=$r;St.toneMappingExposure=1.05;Eh.appendChild(St.domElement);zt=new Fi;zt.background=new we("#8E8880");DM=new Oi(St);zt.environment=DM.fromScene(new ur,.04).texture;kn=new gt(40,1,.05,200),Gn=new lr(kn,St.domElement);Gn.enableDamping=!0;Gn.maxPolarAngle=Math.PI*.49;Gn.minDistance=1.5;Gn.maxDistance=60;zt.add(new rr("#ffffff","#b9ada0",.65));pi=new Hi("#fff6ea",1.4);pi.castShadow=!0;pi.shadow.mapSize.set(2048,2048);pi.shadow.bias=-4e-4;pi.shadow.radius=4;zt.add(pi,pi.target);qi=new st;zt.add(qi);W=null,Ct=1,xi=0,yi=0,Pn=1e3,_i=800,Yi=!1,Ah=260,UM=110,vs=210,NM=90,ro=new tt({color:"#F4F3EF",roughness:.95}),Vd=new tt({color:"#3A3632",roughness:.9}),OM=new tt({color:"#BFD9E6",roughness:.1,transparent:!0,opacity:.35}),FM=new tt({color:"#7E786F",roughness:1});$t=(i,e)=>i+Math.random()*(e-i);Wd=[{name:"\u05D0\u05DC\u05D5\u05DF \u05D1\u05D4\u05D9\u05E8",make:()=>zn,rough:.62},{name:"\u05D0\u05DC\u05D5\u05DF \u05D8\u05D1\u05E2\u05D9",make:()=>mh([176,132,88],"90,60,35"),rough:.6},{name:"\u05D0\u05D2\u05D5\u05D6 \u05DB\u05D4\u05D4",make:()=>mh([104,72,48],"40,25,15"),rough:.55},{name:"\u05D0\u05DC\u05D5\u05DF \u05D0\u05E4\u05D5\u05E8",make:()=>mh([168,160,150],"70,65,60"),rough:.6},{name:"\u05D0\u05E8\u05D9\u05D7 \u05DC\u05D1\u05DF 60",make:()=>Na(60,[236,233,227],"#c9c3ba"),rough:.35},{name:"\u05D0\u05E8\u05D9\u05D7 \u05D0\u05E4\u05D5\u05E8 80",make:()=>Na(80,[178,176,171],"#8f8c86"),rough:.4},{name:"\u05D0\u05E8\u05D9\u05D7 \u05D1\u05D6\u05F3 60",make:()=>Na(60,[214,199,176],"#b3a48c"),rough:.4},{name:"\u05E9\u05D9\u05E9 \u05DC\u05D1\u05DF",make:()=>Na(80,[242,240,236],"#d8d4cd",!0),rough:.18}],Xd=[{name:"\u05DC\u05D1\u05DF",hex:"#F4F3EF"},{name:"\u05E9\u05DE\u05E0\u05EA",hex:"#EFE6D6"},{name:"\u05D0\u05E4\u05D5\u05E8 \u05D1\u05D4\u05D9\u05E8",hex:"#D9D9D6"},{name:"\u05D9\u05E8\u05D5\u05E7 \u05DE\u05E8\u05D5\u05D5\u05D4",hex:"#B9C4AE"},{name:"\u05DB\u05D7\u05D5\u05DC \u05E2\u05DE\u05D5\u05DD",hex:"#AFC1CF"},{name:"\u05D1\u05D6\u05F3 \u05D7\u05DD",hex:"#D8C3A5"},{name:"\u05D8\u05E8\u05E7\u05D5\u05D8\u05D4",hex:"#C98B6B"},{name:"\u05D0\u05E0\u05EA\u05E8\u05E6\u05D9\u05D8",hex:"#4A4C4F"}],BM=0,zM=0,Fa=new tt({map:zn,roughness:.62});document.getElementById("floors").append(...Wd.map((i,e)=>$d(i.name,()=>qd(e),t=>{i.tex=i.tex||i.make();let n=i.tex.userData.preview||i.tex.image,s=document.createElement("canvas");s.width=s.height=96,s.getContext("2d").drawImage(n,0,0,512*(i.tex===zn?.6:1),512*(i.tex===zn?.6:1),0,0,96,96),t.style.backgroundImage=`url(${s.toDataURL()})`})));Zd=document.getElementById("style"),Kd=document.getElementById("styleToggle");Kd.onclick=()=>jd(Zd.hidden);document.getElementById("styleClose").onclick=()=>jd(!1);document.getElementById("paints").append(...Xd.map((i,e)=>$d(i.name,()=>Yd(e),t=>{t.style.backgroundColor=i.hex})));mi=(i,e)=>({x:(i-xi)*Ct,z:(e-yi)*Ct});Jd=[];eo=new tt({color:"#F7F7F5",roughness:.5}),VM=new tt({color:"#B8946A",roughness:.7}),gh=new tt({color:"#8C6A48",roughness:.7}),GM=new tt({color:"#D9D3C7",roughness:.8});Ba=document.getElementById("status"),qM=document.getElementById("empty");YM=1800,ys=null,kd=Promise.resolve();Vn=!1,Rh="",oo="";bs=!1;KM=.87,tp=(i,e)=>i.inside.bits.reduce((t,n)=>t+n,0)*(i.inside.cell*e/100)**2;_s=null,Mi=!1,no=new Map,JM=0;document.getElementById("copyReport").onclick=async i=>{let e=document.getElementById("report").textContent,t=i.currentTarget;try{await navigator.clipboard.writeText(e),t.textContent="\u05D4\u05D5\u05E2\u05EA\u05E7 \u2713"}catch{getSelection().selectAllChildren(document.getElementById("report")),t.textContent="\u05E1\u05DE\u05E0\u05EA\u05D9, \u05D4\u05E2\u05EA\u05D9\u05E7\u05D5 \u05E2\u05DD Ctrl+C"}setTimeout(()=>{t.textContent="\u05D4\u05E2\u05EA\u05E7\u05EA \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD"},2500)};document.getElementById("aptW").onchange=i=>{if(!W)return;let e=Math.min(60,Math.max(3,+i.target.value||0));Mi=!0,Ih(e*100/Pn)};document.getElementById("planFile").onchange=i=>{let e=i.target.files[0];e&&(i.target.value="",e.type==="application/pdf"||/\.pdf$/i.test(e.name)?hv(e):Ch(URL.createObjectURL(e),e.name))};document.getElementById("demoPlan").onclick=()=>Ch("samples/plan-demo.png");di=null,Hn=null,wt=[],Bt=-1;cv=["\u05D7\u05D3\u05E8\u05E9\u05D9\u05E0\u05D4\u05D4\u05D5\u05E8\u05D9\u05DD","\u05D7\u05D3\u05E8\u05D4\u05D5\u05E8\u05D9\u05DD","\u05D9\u05D7\u05D9\u05D3\u05EA\u05D4\u05D5\u05E8\u05D9\u05DD","\u05D7\u05D3\u05E8\u05E9\u05D9\u05E0\u05D4","\u05DE\u05DE\u05D3","\u05E1\u05DC\u05D5\u05DF","\u05DE\u05D8\u05D1\u05D7","\u05E4\u05D9\u05E0\u05EA\u05D0\u05D5\u05DB\u05DC","\u05D7\u05D3\u05E8\u05E8\u05D7\u05E6\u05D4","\u05D0\u05DE\u05D1\u05D8\u05D9\u05D4","\u05DE\u05E7\u05DC\u05D7\u05EA","\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD","\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05D0\u05D5\u05E8\u05D7\u05D9\u05DD","\u05DE\u05E8\u05E4\u05E1\u05EA","\u05DE\u05D1\u05D5\u05D0\u05D4","\u05DB\u05E0\u05D9\u05E1\u05D4","\u05D7\u05D3\u05E8\u05E2\u05D1\u05D5\u05D3\u05D4","\u05D7\u05D3\u05E8\u05DE\u05E9\u05D7\u05E7\u05D9\u05DD","\u05D7\u05D3\u05E8\u05D0\u05E8\u05D5\u05E0\u05D5\u05EA","\u05DE\u05D7\u05E1\u05DF","\u05DB\u05D1\u05D9\u05E1\u05D4","\u05D7\u05D3\u05E8\u05D9\u05DC\u05D3\u05D9\u05DD","\u05E4\u05E8\u05D5\u05D6\u05D3\u05D5\u05E8"];ao=document.getElementById("pages"),co=document.getElementById("pageGrid"),Xi=null;co.addEventListener("change",i=>{i.target.dataset.touched="1",xh()});document.getElementById("buildPages").onclick=()=>{let i=[...co.querySelectorAll("input:checked")].map(e=>+e.value);ao.close(),i.length&&Lh(i.map(e=>({page:e})))};document.getElementById("cancelPages").onclick=()=>ao.close();ao.addEventListener("close",()=>{Xi&&(Xi.terminate(),Xi=null)});ap=document.getElementById("splitBtn");ap.onclick=async()=>{let i=wt[Bt];if(!i||i.crop||Vn||!W)return;Vn=!0;let e;try{Rt("\u05DE\u05DB\u05D9\u05DF \u05D0\u05EA \u05D4\u05E2\u05DE\u05D5\u05D3\u2026"),{src:e}=await op(i),Rt("")}finally{Vn=!1}let t=e.naturalWidth||e.width,n=e.naturalHeight||e.height,s=W.k,r=220/(W.cmPerPx*s),o=ka({x:(xi-W.bw/2)/s-r,y:(yi-W.bh/2)/s-r,w:W.bw/s+2*r,h:W.bh/s+2*r},t,n),a=await cp(e,[o],!0);if(!a)return;let c=Bt;for(let h of dt)zt.remove(h.group);dt.length=0,Ki(null),wt.splice(c,1,...a.map(h=>({page:i.page,img:i.img,crop:h,st:null,failed:!1}))),Dh(),Bt=-1,lo(),await mo(c)};Oa=document.getElementById("split"),vn=document.getElementById("sheet");document.getElementById("wallsToggle").onclick=i=>{Yi=!Yi,i.currentTarget.setAttribute("aria-pressed",Yi),i.currentTarget.textContent=Yi?"\u05E7\u05D9\u05E8\u05D5\u05EA \u05E0\u05DE\u05D5\u05DB\u05D9\u05DD":"\u05E7\u05D9\u05E8\u05D5\u05EA \u05DE\u05DC\u05D0\u05D9\u05DD",Th()};$i=document.getElementById("planBig"),gi=document.getElementById("previewBig");document.getElementById("zoomPlan").onclick=()=>{W&&(gi.width=W.width,vi(),$i.showModal())};document.getElementById("closeBig").onclick=()=>$i.close();$i.onclick=i=>{i.target===$i&&$i.close()};$i.onclose=()=>Uh("");Kt="",Zt=null,ws=null,io=[],hp=document.getElementById("editTools"),_h=document.getElementById("undoEdit"),ho=document.getElementById("editHint"),xr=document.getElementById("scaleForm"),Mh=document.getElementById("scaleLen"),up={"":"\u05DE\u05E9\u05D4\u05D5 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05DF? \u05D1\u05D7\u05E8\u05D5 \u05DB\u05DC\u05D9 \u05D5\u05EA\u05E7\u05E0\u05D5 \u05E2\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA. \u05D4\u05D3\u05D9\u05E8\u05D4 \u05D1\u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3 \u05DE\u05EA\u05E2\u05D3\u05DB\u05E0\u05EA \u05DE\u05D9\u05D3.",del:"\u05DC\u05D7\u05E6\u05D5 \u05E2\u05DC \u05E7\u05D9\u05E8 (\u05D0\u05D3\u05D5\u05DD) \u05D0\u05D5 \u05E2\u05DC \u05E4\u05EA\u05D7 (\u05DB\u05EA\u05D5\u05DD \u05D0\u05D5 \u05DB\u05D7\u05D5\u05DC) \u05DB\u05D3\u05D9 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D5.",wall:"\u05D2\u05E8\u05E8\u05D5 \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05DE\u05E7\u05D5\u05DD \u05E9\u05D1\u05D5 \u05D7\u05E1\u05E8 \u05E7\u05D9\u05E8. \u05D4\u05E7\u05D9\u05E8 \u05D9\u05D5\u05E6\u05D0 \u05D9\u05E9\u05E8, \u05D0\u05D5\u05E4\u05E7\u05D9 \u05D0\u05D5 \u05D0\u05E0\u05DB\u05D9, \u05D5\u05E0\u05E6\u05DE\u05D3 \u05DC\u05E7\u05D9\u05E8\u05D5\u05EA \u05E9\u05DC\u05D9\u05D3\u05D5.",door:"\u05D2\u05E8\u05E8\u05D5 \u05DC\u05D0\u05D5\u05E8\u05DA \u05E7\u05D9\u05E8 \u05E7\u05D9\u05D9\u05DD, \u05D1\u05DE\u05E7\u05D5\u05DD \u05E9\u05D1\u05D5 \u05D9\u05E9 \u05D3\u05DC\u05EA \u05D0\u05D5 \u05DE\u05E2\u05D1\u05E8.",scale:"\u05D2\u05E8\u05E8\u05D5 \u05E7\u05D5 \u05DC\u05D0\u05D5\u05E8\u05DA \u05DE\u05E9\u05D4\u05D5 \u05E9\u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DC\u05D5 \u05D9\u05D3\u05D5\u05E2\u05D4, \u05DC\u05DE\u05E9\u05DC \u05E7\u05D9\u05E8 \u05E9\u05DB\u05EA\u05D5\u05D1 \u05E2\u05DC\u05D9\u05D5 \u05DE\u05E1\u05E4\u05E8, \u05D5\u05D0\u05D6 \u05D4\u05E7\u05DC\u05D9\u05D3\u05D5 \u05DB\u05DE\u05D4 \u05D4\u05D5\u05D0 \u05D1\u05D0\u05D5\u05E8\u05DA."};hp.onclick=i=>{let e=i.target.closest("[data-mode]");e&&Uh(e.dataset.mode)};fp=i=>{let e=gi.getBoundingClientRect();return{x:(i.clientX-e.left)*W.width/e.width,y:(i.clientY-e.top)*W.height/e.height}},qa=()=>Math.max(4,W.thick||4,W.width/250),vh=(i,e,t)=>e.x>=i.x-t&&e.x<=i.x+i.w+t&&e.y>=i.y-t&&e.y<=i.y+i.h+t;gi.addEventListener("pointerdown",i=>{if(!Kt||!W)return;let e=fp(i);if(Kt==="del"){pv(e);return}gi.setPointerCapture(i.pointerId),ws=null,xr.hidden=!0,Zt={a:e,b:e},vi()});gi.addEventListener("pointermove",i=>{if(!Zt)return;let e=fp(i);(Kt!=="scale"||Math.abs(e.x-Zt.a.x)<.08*Math.abs(e.y-Zt.a.y)||Math.abs(e.y-Zt.a.y)<.08*Math.abs(e.x-Zt.a.x))&&(e=Nh(Zt.a,e).H?{x:e.x,y:Zt.a.y}:{x:Zt.a.x,y:e.y}),Zt.b=e,vi()});gi.addEventListener("pointerup",()=>{if(!Zt)return;let{a:i,b:e}=Zt;if(Zt=null,Math.hypot(e.x-i.x,e.y-i.y)<qa()){vi();return}Kt==="wall"?mv(i,e):Kt==="door"?gv(i,e):Kt==="scale"&&(ws={a:i,b:e},vi(),xr.hidden=!1,Mh.value="",Mh.focus())});_h.onclick=()=>{let i;for(;(i=io.pop())&&i.plan!==W;);i&&(W.walls=i.walls,W.openings=i.openings,W.inside=i.inside,W.edits=i.edits,Ya(!1)),_h.disabled=!io.some(e=>e.plan===W)};xr.onsubmit=async i=>{i.preventDefault();let e=+Mh.value,t=ws;if(!t||!(e>0))return;let n=Math.hypot(t.b.x-t.a.x,t.b.y-t.a.y),s=e/n;ws=null,xr.hidden=!0,Mi=!0,W.scaleFrom="user",W.userMark={cm:e,px:Math.round(n)},Ih(s/Ct),!W.edits&&W.pix0&&(ho.textContent="\u05DE\u05D6\u05D4\u05D4 \u05E9\u05D5\u05D1 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D1\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05DD\u2026",W.pix={...W.pix0,data:new Uint8ClampedArray(W.pix0.data)},await np(W,s,!0)),Uh(""),vi(),Ss(),ho.textContent=`\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E0\u05E7\u05D1\u05E2: ${e} \u05E1"\u05DE \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05E7\u05D5 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA\u05DD.`};document.getElementById("scaleCancel").onclick=()=>{ws=null,xr.hidden=!0,vi()};dt=[];uo=null;Zi=null;Ms=document.getElementById("detail");addEventListener("keydown",i=>{if(i.key==="Escape"&&uo){mp();return}!Zi||i.target.closest("input,select,textarea")||((i.key==="Delete"||i.key==="Backspace")&&(i.preventDefault(),yp(Zi)),(i.key==="r"||i.key==="R"||i.key==="\u05E8")&&xp(Zi))});Fh=document.getElementById("cat"),Bh=document.getElementById("q"),_p=document.getElementById("grid"),wh=document.getElementById("more");Fh.innerHTML=mr.cats.map((i,e)=>`<option value="${e}">${so(i)} (${Ga.filter(t=>t.c===e).length})</option>`).join("");gr=30;_p.onclick=i=>{let e=i.target.closest("[data-id]");e&&Mv(Ga.find(t=>t.id===e.dataset.id))};Fh.onchange=()=>{gr=30,Bh.value="",$a()};Bh.oninput=()=>{gr=30,$a()};wh.onclick=()=>{gr+=30,$a()};fo=new ar,Hd=new Re,zh=new Xt(new L(0,1,0),0),bn=null,fi=null;St.domElement.addEventListener("pointerdown",i=>{fi={x:i.clientX,y:i.clientY};let e=Va(i);if(e){let t=new L;fo.ray.intersectPlane(zh,t),bn={s:e,moved:!1,dx:e.pos.x-t.x/ee,dz:e.pos.z-t.z/ee},Gn.enabled=!1,St.domElement.setPointerCapture(i.pointerId)}});St.domElement.addEventListener("pointermove",i=>{if(!bn){St.domElement.style.cursor=Va(i)?"grab":"default";return}if(Math.hypot(i.clientX-fi.x,i.clientY-fi.y)>4&&(bn.moved=!0),!bn.moved)return;let e=new L;if(Va(i),!fo.ray.intersectPlane(zh,e))return;let t=bn.s,n=e.x/ee+bn.dx,s=e.z/ee+bn.dz;if(W&&(n=Yt.clamp(n,-Pn/2,Pn/2),s=Yt.clamp(s,-_i/2,_i/2)),!pr(t,n,s)){bh(t,n,s),St.domElement.style.cursor="grabbing";return}let r=Math.max(1,Math.ceil(Math.hypot(n-t.pos.x,s-t.pos.z)/5)),o=(n-t.pos.x)/r,a=(s-t.pos.z)/r,c=t.pos.x,h=t.pos.z;for(let l=0;l<r;l++)pr(t,c+o,h+a)?pr(t,c+o,h)?pr(t,c,h+a)||(h+=a):c+=o:(c+=o,h+=a);bh(t,c,h),St.domElement.style.cursor="grabbing"});St.domElement.addEventListener("pointerup",i=>{if(uo&&!bn&&fi&&Math.hypot(i.clientX-fi.x,i.clientY-fi.y)<6){Va(i);let e=new L;if(fo.ray.intersectPlane(zh,e)){let t=uo;mp(),pp(t,e.x/ee,e.z/ee)}return}if(bn){bn.s!==Zi&&Ki(bn.s),bn=null,Gn.enabled=!0;return}fi&&Math.hypot(i.clientX-fi.x,i.clientY-fi.y)<4&&Ki(null)});to=!1;document.getElementById("viewToggle").onclick=i=>{to=!to,i.currentTarget.setAttribute("aria-pressed",to),i.currentTarget.textContent=to?"\u05DE\u05D1\u05D8 \u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3\u05D9":"\u05DE\u05D1\u05D8 \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",yr()};new ResizeObserver(Mp).observe(Eh);qd(0);Yd(0);Th();$a();Mp();yr();St.setAnimationLoop(()=>{Gn.update(),St.render(zt,kn)});window.__apt={camera:kn,placed:dt,get plan(){return W},loadPlan:Ch,add:pp,ITEMS:Ga}});var Za,_r,bp,Sp,wp,Ep,Ka,Ap=jt(()=>{Bn();Za=class extends ut{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new Re(.5,.5),this.addEventListener("removed",function(){this.traverse(function(t){t.element instanceof Element&&t.element.parentNode!==null&&t.element.parentNode.removeChild(t.element)})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this}},_r=new L,bp=new ke,Sp=new ke,wp=new L,Ep=new L,Ka=class{constructor(e={}){let t=this,n,s,r,o,a={objects:new WeakMap},c=e.element!==void 0?e.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c,this.getSize=function(){return{width:n,height:s}},this.render=function(p,g){p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),bp.copy(g.matrixWorldInverse),Sp.multiplyMatrices(g.projectionMatrix,bp),h(p,p,g),f(p)},this.setSize=function(p,g){n=p,s=g,r=n/2,o=s/2,c.style.width=p+"px",c.style.height=g+"px"};function h(p,g,x){if(p.isCSS2DObject){_r.setFromMatrixPosition(p.matrixWorld),_r.applyMatrix4(Sp);let m=p.visible===!0&&_r.z>=-1&&_r.z<=1&&p.layers.test(x.layers)===!0;if(p.element.style.display=m===!0?"":"none",m===!0){p.onBeforeRender(t,g,x);let _=p.element;_.style.transform="translate("+-100*p.center.x+"%,"+-100*p.center.y+"%)translate("+(_r.x*r+r)+"px,"+(-_r.y*o+o)+"px)",_.parentNode!==c&&c.appendChild(_),p.onAfterRender(t,g,x)}let d={distanceToCameraSquared:l(x,p)};a.objects.set(p,d)}for(let m=0,d=p.children.length;m<d;m++)h(p.children[m],g,x)}function l(p,g){return wp.setFromMatrixPosition(p.matrixWorld),Ep.setFromMatrixPosition(g.matrixWorld),wp.distanceToSquared(Ep)}function u(p){let g=[];return p.traverse(function(x){x.isCSS2DObject&&g.push(x)}),g}function f(p){let g=u(p).sort(function(m,d){if(m.renderOrder!==d.renderOrder)return d.renderOrder-m.renderOrder;let _=a.objects.get(m).distanceToCameraSquared,y=a.objects.get(d).distanceToCameraSquared;return _-y}),x=g.length;for(let m=0,d=g.length;m<d;m++)g[m].element.style.zIndex=x-m}}}});var Tv={};function Dp(){As.clear();let i=Qa?new tt({map:Qa,roughness:.9}):new tt({map:zn,roughness:.62});Qa||zn.repeat.set(un/160,Sn/160);let e=new De(new oi(un*ee,Sn*ee),i);e.rotation.x=-Math.PI/2,e.receiveShadow=!0,e.name="floor",As.add(e);let t=new tt({color:"#F4F3EF",roughness:.95}),n=260,s=12,r=je(un+2*s,n,s,t,.5);As.add(We(r,0,n/2,-Sn/2-s/2));let o=je(s,n,Sn,t,.5);As.add(We(o,un/2+s/2,n/2,0));let a=new tt({color:"#D5D9D3",roughness:1});As.add(We(je(un+2*s,6,s,a,.5),0,3,Sn/2+s/2)),As.add(We(je(s,6,Sn,a,.5),-un/2-s/2,3,0))}function tc(i,e){let t=0,n=1e9;return i.sizes.forEach((s,r)=>{let o=Math.abs(s.w-e);o<n&&(n=o,t=r)}),t}function ja(i,e,t){let n=Lp(i),s=n.filter(t||(()=>!0));return(s.length?s:n).reduce((o,a)=>Math.abs(a.sizes[tc(a,e)].w-e)<Math.abs(o.sizes[tc(o,e)].w-e)?a:o)}function Hh(i){let e=new we(i);return .3*e.r+.59*e.g+.11*e.b}function wv(){let i=ja("sofa",Math.min(260,un*.55),s=>Hh(s.color)>.25&&Hh(s.color)<.85),e=ja("coffee",100),t=ja("tv",Math.min(220,un*.5)),n=ja("chair",80,s=>Hh(s.color)>.15);ji.length=0;for(let[s,r,o]of[["sofa",i,260],["coffee",e,100],["tv",t,220],["chair",n,80]])ji.push({kind:s,item:r,sizeIdx:tc(r,o),group:null,pos:null,rot:0});Up()}function Xn(i){return i.item.sizes[i.sizeIdx]}function Up(){let[i,e,t,n]=ji,s=Xn(i),r=Xn(e),o=Xn(t),a=Xn(n);i.pos={x:0,z:-Sn/2+s.d/2+6},i.rot=0,e.pos={x:0,z:i.pos.z+s.d/2+42+r.d/2},e.rot=0,t.pos={x:0,z:Sn/2-o.d/2-6},t.rot=Math.PI,n.pos={x:Math.min(un/2-a.d/2-20,r.w/2+50+a.d/2),z:e.pos.z},n.rot=-Math.PI/2,ji.forEach(ec)}function ec(i){i.group&&fn.remove(i.group);let e=Ia(i.item.color,i.item.leather),t=Sv[i.kind](Xn(i),e);if(i.real=!1,i.item.glb){let n=i.item.id+":"+i.sizeIdx;i.want=n,La(i.item.glb).then(s=>{if(!s||i.want!==n||!i.group)return;let r=Da(s,Xn(i));r.position.copy(i.group.position),r.rotation.y=i.rot,r.userData.slot=i,fn.remove(i.group),i.group=r,fn.add(r),i.real=!0,i===nn&&wi(i)})}t.position.set(i.pos.x*ee,0,i.pos.z*ee),t.rotation.y=i.rot,t.userData.slot=i,i.group=t,fn.add(t),i===nn&&qh()}function Vh(i,e,t){let n=new Ft().setFromPoints([i,e]);Mr.add(new ai(n,Rp));let s=new L().subVectors(e,i).normalize(),r=new L(0,1,0);for(let c of[i,e]){let h=new L().crossVectors(s,r).multiplyScalar(.06);Mr.add(new ai(new Ft().setFromPoints([c.clone().add(h),c.clone().sub(h)]),Rp))}let o=document.createElement("div");o.className="dimlabel",o.textContent=t;let a=new Za(o);a.position.copy(i).lerp(e,.5),Mr.add(a)}function qh(){if(Mr.children.slice().forEach(a=>{a.element&&a.element.remove(),Mr.remove(a)}),!nn)return;let i=Xn(nn),e=nn.group,t=.015,n=(a,c)=>new L(a*ee,t,c*ee).applyAxisAngle(new L(0,1,0),e.rotation.y).add(e.position),s=18;Vh(n(-i.w/2,i.d/2+s),n(i.w/2,i.d/2+s),`${i.w} \u05E1"\u05DE`),Vh(n(i.w/2+s,-i.d/2),n(i.w/2+s,i.d/2),`${i.d} \u05E1"\u05DE`);let r=n(-i.w/2-s,-i.d/2),o=r.clone();o.y=i.h*ee,Vh(r,o,`${i.h} \u05E1"\u05DE`)}function wi(i){nn=i,fn.traverse(e=>{e.isMesh&&e.material&&e.userData.baseEmissive===void 0&&(e.userData.baseEmissive=0)}),ji.forEach(e=>e.group&&e.group.traverse(t=>{t.isMesh&&t.material.emissive&&t.material.emissive.set(e===i?"#2a1d06":"#000000")})),qh(),Np(),Gh()}function Np(){Cp.innerHTML="";for(let i of ji){let e=document.createElement("li"),t=document.createElement("button");t.setAttribute("aria-current",i===nn),t.innerHTML=`<img src="img/${i.item.id}.webp" alt=""><span><b>${Ja[i.kind]}</b><span dir="ltr">${i.item.model}</span></span>`,t.onclick=()=>{wi(i),Av(i)},e.appendChild(t),Cp.appendChild(e)}}function Gh(){if(!nn){bi.hidden=!0;return}let i=nn,e=i.item;bi.hidden=!1;let t=Tp?`https://wa.me/${Tp}?text=${encodeURIComponent(`\u05E9\u05DC\u05D5\u05DD, \u05D0\u05E9\u05DE\u05D7 \u05DC\u05E4\u05E8\u05D8\u05D9\u05DD \u05E2\u05DC ${Ja[i.kind]} \u05D3\u05D2\u05DD ${e.model}, \u05DE\u05D9\u05D3\u05D4 ${Xn(i).label}`)}`:"",n=Lp(i.kind).filter(o=>!xo||o.model.toLowerCase().includes(xo)||o.desc.includes(xo));bi.innerHTML=`
    <img class="photo" src="img/${e.id}.webp" alt="${Ja[i.kind]} \u05D3\u05D2\u05DD ${e.model}">
    <h2>${e.model}</h2>
    <p class="cat">${e.cat}</p>
    <p class="shape">${i.real?"\u05D1\u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3: \u05D3\u05D2\u05DD \u05E9\u05E0\u05D1\u05E0\u05D4 \u05DE\u05EA\u05DE\u05D5\u05E0\u05EA \u05D4\u05DE\u05D5\u05E6\u05E8, \u05D1\u05DE\u05D9\u05D3\u05D5\u05EA \u05D4\u05DE\u05D3\u05D5\u05D9\u05E7\u05D5\u05EA":"\u05D1\u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3: \u05E6\u05D5\u05E8\u05D4 \u05DB\u05DC\u05DC\u05D9\u05EA \u05D1\u05DE\u05D9\u05D3\u05D5\u05EA \u05D4\u05DE\u05D3\u05D5\u05D9\u05E7\u05D5\u05EA \u05E9\u05DC \u05D4\u05D3\u05D2\u05DD"}</p>
    ${e.desc?`<p class="desc">${e.desc}</p>`:""}
    <div class="sizes" role="group" aria-label="\u05DE\u05D9\u05D3\u05D5\u05EA">${e.sizes.map((o,a)=>`<button data-size="${a}" aria-pressed="${a===i.sizeIdx}">${o.w}\xD7${o.d}\xD7${o.h}</button>`).join("")}</div>
    <div class="actions">
      <button class="btn" id="rotate">\u05E1\u05D9\u05D1\u05D5\u05D1 90\xB0</button>
      ${t?`<a class="btn wa" href="${t}" target="_blank" rel="noopener">\u05E9\u05D0\u05DC\u05D4 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4</a>`:'<button class="btn primary" disabled title="\u05D9\u05D5\u05E4\u05E2\u05DC \u05DB\u05E9\u05D9\u05EA\u05E7\u05D1\u05DC \u05DE\u05E1\u05E4\u05E8 \u05D4\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4">\u05E9\u05D0\u05DC\u05D4 \u05D1\u05D5\u05D5\u05D0\u05D8\u05E1\u05D0\u05E4</button>'}
    </div>
    <div class="swap">
      <h3>\u05D4\u05D7\u05DC\u05E4\u05D4 \u05D1${Ja[i.kind]} \u05D0\u05D7\u05E8\u05EA (${n.length})</h3>
      <input type="search" id="swapSearch" placeholder="\u05D7\u05D9\u05E4\u05D5\u05E9 \u05DC\u05E4\u05D9 \u05D3\u05D2\u05DD \u05D0\u05D5 \u05D7\u05D5\u05DE\u05E8" value="${xo}">
      <div class="grid">${n.slice(0,go).map(o=>`<button data-id="${o.id}" aria-current="${o.id===e.id}" aria-label="${o.model}"><img loading="lazy" src="img/${o.id}.webp" alt=""><span>${o.model}</span></button>`).join("")}</div>
      ${n.length>go?`<button class="btn more" id="more">\u05E2\u05D5\u05D3 ${Math.min(24,n.length-go)}</button>`:""}
    </div>`,bi.querySelectorAll("[data-size]").forEach(o=>o.onclick=()=>{i.sizeIdx=+o.dataset.size,ec(i),wi(i)}),bi.querySelector("#rotate").onclick=()=>{i.rot+=Math.PI/2,ec(i),wi(i)},bi.querySelectorAll("[data-id]").forEach(o=>o.onclick=()=>{let a=Xn(i).w;i.item=Ip.find(c=>c.id===o.dataset.id),i.sizeIdx=tc(i.item,a),ec(i),wi(i)});let s=bi.querySelector("#more");s&&(s.onclick=()=>{go+=24,Gh()});let r=bi.querySelector("#swapSearch");r.oninput=()=>{xo=r.value.trim().toLowerCase(),go=24,Gh();let o=bi.querySelector("#swapSearch");o.focus(),o.setSelectionRange(o.value.length,o.value.length)}}function Xh(i){let e=Pt.domElement.getBoundingClientRect();Pp.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),Wh.setFromCamera(Pp,Si);let t=Wh.intersectObjects(ji.map(s=>s.group),!0);if(!t.length)return null;let n=t[0].object;for(;n&&!n.userData.slot;)n=n.parent;return n&&n.userData.slot}function Yh(){let i=Math.max(un,Sn)*ee;In.target.set(0,.35,0);let e=Math.max(1,1.5/Math.max(Si.aspect,.3));yo?Si.position.set(.001,i*1.55*e,.001):Si.position.set(i*.6*e,i*.85*e,i*1.25*e),In.update()}function Av(i){In.target.set(i.pos.x*ee,.35,i.pos.z*ee),In.update()}function Op(){un=Yt.clamp(+$h.value||5,2.5,12)*100,Sn=Yt.clamp(+Zh.value||4,2.5,12)*100,Dp(),Up(),Yh(),nn&&wi(nn)}function Fp(){let i=nc.getBoundingClientRect();Pt.setSize(i.width,i.height),ic.setSize(i.width,i.height),Si.aspect=i.width/i.height,Si.updateProjectionMatrix()}var kh,Tp,Ja,Ip,Lp,nc,Pt,ic,fn,bv,Si,In,qn,Sv,As,un,Sn,Qa,ji,nn,Mr,Rp,Cp,bi,go,xo,Wh,Pp,Ev,Wn,vr,yo,$h,Zh,Bp=jt(async()=>{Bn();Ul();Nl();Ap();ph();kh=window.SITE||{},Tp=/^9725\d{8}$/.test(kh.whatsapp||"")&&kh.whatsapp!=="972500000000"?kh.whatsapp:"",Ja={sofa:"\u05E1\u05E4\u05D4",coffee:"\u05E9\u05D5\u05DC\u05D7\u05DF \u05E1\u05DC\u05D5\u05DF",tv:"\u05DE\u05D6\u05E0\u05D5\u05DF \u05D8\u05DC\u05D5\u05D5\u05D9\u05D6\u05D9\u05D4",chair:"\u05DB\u05D5\u05E8\u05E1\u05D4"},Ip=await fetch("data.json").then(i=>i.json()),Lp=i=>Ip.filter(e=>e.kind===i),nc=document.getElementById("view"),Pt=new us({antialias:!0});Pt.setPixelRatio(Math.min(devicePixelRatio,2));Pt.shadowMap.enabled=!0;Pt.shadowMap.type=Yr;Pt.toneMapping=$r;Pt.toneMappingExposure=1.05;nc.appendChild(Pt.domElement);ic=new Ka;ic.domElement.style.cssText="position:absolute;inset:0;pointer-events:none;direction:ltr";nc.appendChild(ic.domElement);fn=new Fi;fn.background=new we("#F7F4EF");bv=new Oi(Pt);fn.environment=bv.fromScene(new ur,.04).texture;Si=new gt(40,1,.05,100),In=new lr(Si,Pt.domElement);In.enableDamping=!0;In.maxPolarAngle=Math.PI*.49;In.minDistance=2;In.maxDistance=16;fn.add(new rr("#ffffff","#b9ada0",.55));qn=new Hi("#fff6ea",1.6);qn.position.set(-3,6,4);qn.castShadow=!0;qn.shadow.mapSize.set(2048,2048);qn.shadow.camera.left=qn.shadow.camera.bottom=-7;qn.shadow.camera.right=qn.shadow.camera.top=7;qn.shadow.bias=-4e-4;qn.shadow.radius=4;fn.add(qn);Sv={sofa:(i,e)=>Jr(i,e),chair:(i,e)=>Jr(i,e,!0),coffee:fh,tv:dh},As=new st;fn.add(As);un=520,Sn=440,Qa=null;ji=[];nn=null,Mr=new st;fn.add(Mr);Rp=new ds({color:"#8A6424"});Cp=document.getElementById("roomList"),bi=document.getElementById("detail");go=24,xo="";Wh=new ar,Pp=new Re,Ev=new Xt(new L(0,1,0),0),Wn=null,vr=null;Pt.domElement.addEventListener("pointerdown",i=>{vr={x:i.clientX,y:i.clientY};let e=Xh(i);e&&(Wn={s:e,moved:!1},In.enabled=!1,Pt.domElement.setPointerCapture(i.pointerId))});Pt.domElement.addEventListener("pointermove",i=>{if(!Wn){Pt.domElement.style.cursor=Xh(i)?"grab":"default";return}if(Math.hypot(i.clientX-vr.x,i.clientY-vr.y)>4&&(Wn.moved=!0),!Wn.moved)return;let e=new L;Xh(i),Wh.ray.intersectPlane(Ev,e);let t=Wn.s,n=Xn(t),s=Math.abs(Math.sin(t.rot))>.5,r=(s?n.d:n.w)/2,o=(s?n.w:n.d)/2;t.pos.x=Yt.clamp(e.x/ee,-un/2+r,un/2-r),t.pos.z=Yt.clamp(e.z/ee,-Sn/2+o,Sn/2-o),t.group.position.set(t.pos.x*ee,0,t.pos.z*ee),t===nn&&qh(),Pt.domElement.style.cursor="grabbing"});Pt.domElement.addEventListener("pointerup",i=>{if(Wn){(!Wn.moved||Wn.s!==nn)&&wi(Wn.s),Wn=null,In.enabled=!0;return}vr&&Math.hypot(i.clientX-vr.x,i.clientY-vr.y)<4&&(nn=null,wi(null))});yo=!1;document.getElementById("viewToggle").onclick=i=>{yo=!yo,i.currentTarget.setAttribute("aria-pressed",yo),i.currentTarget.textContent=yo?"\u05DE\u05D1\u05D8 \u05EA\u05DC\u05EA-\u05DE\u05DE\u05D3\u05D9":"\u05DE\u05D1\u05D8 \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",Yh()};$h=document.getElementById("roomW"),Zh=document.getElementById("roomL");$h.onchange=Zh.onchange=Op;document.getElementById("planFile").onchange=i=>{let e=i.target.files[0];if(!e)return;let t=URL.createObjectURL(e);new ir().load(t,n=>{n.colorSpace=it,Qa=n;let s=n.image.width/n.image.height;Zh.value=(+$h.value/s).toFixed(1),document.getElementById("hint").textContent="\u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DE\u05D5\u05E6\u05D2\u05EA \u05E2\u05DC \u05D4\u05E8\u05E6\u05E4\u05D4. \u05DB\u05D5\u05D5\u05E0\u05D5 \u05E8\u05D5\u05D7\u05D1 \u05D5\u05D0\u05D5\u05E8\u05DA \u05D1\u05DE\u05D8\u05E8\u05D9\u05DD \u05DC\u05E4\u05D9 \u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA.",Op()})};new ResizeObserver(Fp).observe(nc);Dp();wv();Fp();Yh();Np();Pt.setAnimationLoop(()=>{In.update(),Pt.render(fn,Si),ic.render(fn,Si)});window.__planner={slots:ji,select:wi}});document.getElementById("aptW")?await vp().then(()=>vv):await Bp().then(()=>Tv);
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */

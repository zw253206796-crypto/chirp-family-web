/*! pako
(The MIT License)

Copyright (C) 2014-2017 by Vitaly Puzrin and Andrei Tuputcyn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
(()=>{var I=(i,a)=>()=>(a||i((a={exports:{}}).exports,a),a.exports);var Y=I(O=>{"use strict";var Ai=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";function Ri(i,a){return Object.prototype.hasOwnProperty.call(i,a)}O.assign=function(i){for(var a=Array.prototype.slice.call(arguments,1);a.length;){var e=a.shift();if(e){if(typeof e!="object")throw new TypeError(e+"must be non-object");for(var n in e)Ri(e,n)&&(i[n]=e[n])}}return i};O.shrinkBuf=function(i,a){return i.length===a?i:i.subarray?i.subarray(0,a):(i.length=a,i)};var Ni={arraySet:function(i,a,e,n,o){if(a.subarray&&i.subarray){i.set(a.subarray(e,e+n),o);return}for(var r=0;r<n;r++)i[o+r]=a[e+r]},flattenChunks:function(i){var a,e,n,o,r,h;for(n=0,a=0,e=i.length;a<e;a++)n+=i[a].length;for(h=new Uint8Array(n),o=0,a=0,e=i.length;a<e;a++)r=i[a],h.set(r,o),o+=r.length;return h}},Oi={arraySet:function(i,a,e,n,o){for(var r=0;r<n;r++)i[o+r]=a[e+r]},flattenChunks:function(i){return[].concat.apply([],i)}};O.setTyped=function(i){i?(O.Buf8=Uint8Array,O.Buf16=Uint16Array,O.Buf32=Int32Array,O.assign(O,Ni)):(O.Buf8=Array,O.Buf16=Array,O.Buf32=Array,O.assign(O,Oi))};O.setTyped(Ai)});var ge=I((da,ke)=>{"use strict";function Di(i,a,e,n){for(var o=i&65535|0,r=i>>>16&65535|0,h=0;e!==0;){h=e>2e3?2e3:e,e-=h;do o=o+a[n++]|0,r=r+o|0;while(--h);o%=65521,r%=65521}return o|r<<16|0}ke.exports=Di});var pe=I((ua,Ee)=>{"use strict";function Ii(){for(var i,a=[],e=0;e<256;e++){i=e;for(var n=0;n<8;n++)i=i&1?3988292384^i>>>1:i>>>1;a[e]=i}return a}var Bi=Ii();function Ci(i,a,e,n){var o=Bi,r=n+e;i^=-1;for(var h=n;h<r;h++)i=i>>>8^o[(i^a[h])&255];return i^-1}Ee.exports=Ci});var Ze=I((ca,Se)=>{"use strict";var $=30,mi=12;Se.exports=function(a,e){var n,o,r,h,l,k,f,t,y,c,s,w,v,g,u,Z,T,b,d,S,E,x,p,R,_;n=a.state,o=a.next_in,R=a.input,r=o+(a.avail_in-5),h=a.next_out,_=a.output,l=h-(e-a.avail_out),k=h+(a.avail_out-257),f=n.dmax,t=n.wsize,y=n.whave,c=n.wnext,s=n.window,w=n.hold,v=n.bits,g=n.lencode,u=n.distcode,Z=(1<<n.lenbits)-1,T=(1<<n.distbits)-1;e:do{v<15&&(w+=R[o++]<<v,v+=8,w+=R[o++]<<v,v+=8),b=g[w&Z];i:for(;;){if(d=b>>>24,w>>>=d,v-=d,d=b>>>16&255,d===0)_[h++]=b&65535;else if(d&16){S=b&65535,d&=15,d&&(v<d&&(w+=R[o++]<<v,v+=8),S+=w&(1<<d)-1,w>>>=d,v-=d),v<15&&(w+=R[o++]<<v,v+=8,w+=R[o++]<<v,v+=8),b=u[w&T];a:for(;;){if(d=b>>>24,w>>>=d,v-=d,d=b>>>16&255,d&16){if(E=b&65535,d&=15,v<d&&(w+=R[o++]<<v,v+=8,v<d&&(w+=R[o++]<<v,v+=8)),E+=w&(1<<d)-1,E>f){a.msg="invalid distance too far back",n.mode=$;break e}if(w>>>=d,v-=d,d=h-l,E>d){if(d=E-d,d>y&&n.sane){a.msg="invalid distance too far back",n.mode=$;break e}if(x=0,p=s,c===0){if(x+=t-d,d<S){S-=d;do _[h++]=s[x++];while(--d);x=h-E,p=_}}else if(c<d){if(x+=t+c-d,d-=c,d<S){S-=d;do _[h++]=s[x++];while(--d);if(x=0,c<S){d=c,S-=d;do _[h++]=s[x++];while(--d);x=h-E,p=_}}}else if(x+=c-d,d<S){S-=d;do _[h++]=s[x++];while(--d);x=h-E,p=_}for(;S>2;)_[h++]=p[x++],_[h++]=p[x++],_[h++]=p[x++],S-=3;S&&(_[h++]=p[x++],S>1&&(_[h++]=p[x++]))}else{x=h-E;do _[h++]=_[x++],_[h++]=_[x++],_[h++]=_[x++],S-=3;while(S>2);S&&(_[h++]=_[x++],S>1&&(_[h++]=_[x++]))}}else if((d&64)===0){b=u[(b&65535)+(w&(1<<d)-1)];continue a}else{a.msg="invalid distance code",n.mode=$;break e}break}}else if((d&64)===0){b=g[(b&65535)+(w&(1<<d)-1)];continue i}else if(d&32){n.mode=mi;break e}else{a.msg="invalid literal/length code",n.mode=$;break e}break}}while(o<r&&h<k);S=v>>3,o-=S,v-=S<<3,w&=(1<<v)-1,a.next_in=o,a.next_out=h,a.avail_in=o<r?5+(r-o):5-(o-r),a.avail_out=h<k?257+(k-h):257-(h-k),n.hold=w,n.bits=v}});var De=I((va,Oe)=>{"use strict";var Te=Y(),M=15,ye=852,Ae=592,Re=0,fe=1,Ne=2,Li=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],Fi=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],Ui=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],Hi=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];Oe.exports=function(a,e,n,o,r,h,l,k){var f=k.bits,t=0,y=0,c=0,s=0,w=0,v=0,g=0,u=0,Z=0,T=0,b,d,S,E,x,p=null,R=0,_,C=new Te.Buf16(M+1),W=new Te.Buf16(M+1),J=null,we=0,be,Q,V;for(t=0;t<=M;t++)C[t]=0;for(y=0;y<o;y++)C[e[n+y]]++;for(w=f,s=M;s>=1&&C[s]===0;s--);if(w>s&&(w=s),s===0)return r[h++]=1<<24|64<<16|0,r[h++]=1<<24|64<<16|0,k.bits=1,0;for(c=1;c<s&&C[c]===0;c++);for(w<c&&(w=c),u=1,t=1;t<=M;t++)if(u<<=1,u-=C[t],u<0)return-1;if(u>0&&(a===Re||s!==1))return-1;for(W[1]=0,t=1;t<M;t++)W[t+1]=W[t]+C[t];for(y=0;y<o;y++)e[n+y]!==0&&(l[W[e[n+y]]++]=y);if(a===Re?(p=J=l,_=19):a===fe?(p=Li,R-=257,J=Fi,we-=257,_=256):(p=Ui,J=Hi,_=-1),T=0,y=0,t=c,x=h,v=w,g=0,S=-1,Z=1<<w,E=Z-1,a===fe&&Z>ye||a===Ne&&Z>Ae)return 1;for(;;){be=t-g,l[y]<_?(Q=0,V=l[y]):l[y]>_?(Q=J[we+l[y]],V=p[R+l[y]]):(Q=96,V=0),b=1<<t-g,d=1<<v,c=d;do d-=b,r[x+(T>>g)+d]=be<<24|Q<<16|V|0;while(d!==0);for(b=1<<t-1;T&b;)b>>=1;if(b!==0?(T&=b-1,T+=b):T=0,y++,--C[t]===0){if(t===s)break;t=e[n+l[y]]}if(t>w&&(T&E)!==S){for(g===0&&(g=w),x+=c,v=t-g,u=1<<v;v+g<s&&(u-=C[v+g],!(u<=0));)v++,u<<=1;if(Z+=1<<v,a===fe&&Z>ye||a===Ne&&Z>Ae)return 1;S=T&E,r[S]=w<<24|v<<16|x-h|0}}return T!==0&&(r[x+T]=t-g<<24|64<<16|0),k.bits=w,0}});var ui=I(m=>{"use strict";var D=Y(),ue=ge(),L=pe(),zi=Ze(),G=De(),Mi=0,ti=1,ri=2,Ie=4,Ki=5,ee=6,H=0,Pi=1,Yi=2,B=-2,ni=-3,ce=-4,Gi=-5,Be=8,fi=1,Ce=2,me=3,Le=4,Fe=5,Ue=6,He=7,ze=8,Me=9,Ke=10,te=11,F=12,le=13,Pe=14,oe=15,Ye=16,Ge=17,Xe=18,je=19,ie=20,ae=21,qe=22,We=23,Je=24,Qe=25,Ve=26,se=27,$e=28,ei=29,A=30,ve=31,Xi=32,ji=852,qi=592,Wi=15,Ji=Wi;function ii(i){return(i>>>24&255)+(i>>>8&65280)+((i&65280)<<8)+((i&255)<<24)}function Qi(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new D.Buf16(320),this.work=new D.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function li(i){var a;return!i||!i.state?B:(a=i.state,i.total_in=i.total_out=a.total=0,i.msg="",a.wrap&&(i.adler=a.wrap&1),a.mode=fi,a.last=0,a.havedict=0,a.dmax=32768,a.head=null,a.hold=0,a.bits=0,a.lencode=a.lendyn=new D.Buf32(ji),a.distcode=a.distdyn=new D.Buf32(qi),a.sane=1,a.back=-1,H)}function oi(i){var a;return!i||!i.state?B:(a=i.state,a.wsize=0,a.whave=0,a.wnext=0,li(i))}function si(i,a){var e,n;return!i||!i.state||(n=i.state,a<0?(e=0,a=-a):(e=(a>>4)+1,a<48&&(a&=15)),a&&(a<8||a>15))?B:(n.window!==null&&n.wbits!==a&&(n.window=null),n.wrap=e,n.wbits=a,oi(i))}function hi(i,a){var e,n;return i?(n=new Qi,i.state=n,n.window=null,e=si(i,a),e!==H&&(i.state=null),e):B}function Vi(i){return hi(i,Ji)}var ai=!0,he,de;function $i(i){if(ai){var a;for(he=new D.Buf32(512),de=new D.Buf32(32),a=0;a<144;)i.lens[a++]=8;for(;a<256;)i.lens[a++]=9;for(;a<280;)i.lens[a++]=7;for(;a<288;)i.lens[a++]=8;for(G(ti,i.lens,0,288,he,0,i.work,{bits:9}),a=0;a<32;)i.lens[a++]=5;G(ri,i.lens,0,32,de,0,i.work,{bits:5}),ai=!1}i.lencode=he,i.lenbits=9,i.distcode=de,i.distbits=5}function di(i,a,e,n){var o,r=i.state;return r.window===null&&(r.wsize=1<<r.wbits,r.wnext=0,r.whave=0,r.window=new D.Buf8(r.wsize)),n>=r.wsize?(D.arraySet(r.window,a,e-r.wsize,r.wsize,0),r.wnext=0,r.whave=r.wsize):(o=r.wsize-r.wnext,o>n&&(o=n),D.arraySet(r.window,a,e-n,o,r.wnext),n-=o,n?(D.arraySet(r.window,a,e-n,n,0),r.wnext=n,r.whave=r.wsize):(r.wnext+=o,r.wnext===r.wsize&&(r.wnext=0),r.whave<r.wsize&&(r.whave+=o))),0}function ea(i,a){var e,n,o,r,h,l,k,f,t,y,c,s,w,v,g=0,u,Z,T,b,d,S,E,x,p=new D.Buf8(4),R,_,C=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!i||!i.state||!i.output||!i.input&&i.avail_in!==0)return B;e=i.state,e.mode===F&&(e.mode=le),h=i.next_out,o=i.output,k=i.avail_out,r=i.next_in,n=i.input,l=i.avail_in,f=e.hold,t=e.bits,y=l,c=k,x=H;e:for(;;)switch(e.mode){case fi:if(e.wrap===0){e.mode=le;break}for(;t<16;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}if(e.wrap&2&&f===35615){e.check=0,p[0]=f&255,p[1]=f>>>8&255,e.check=L(e.check,p,2,0),f=0,t=0,e.mode=Ce;break}if(e.flags=0,e.head&&(e.head.done=!1),!(e.wrap&1)||(((f&255)<<8)+(f>>8))%31){i.msg="incorrect header check",e.mode=A;break}if((f&15)!==Be){i.msg="unknown compression method",e.mode=A;break}if(f>>>=4,t-=4,E=(f&15)+8,e.wbits===0)e.wbits=E;else if(E>e.wbits){i.msg="invalid window size",e.mode=A;break}e.dmax=1<<E,i.adler=e.check=1,e.mode=f&512?Ke:F,f=0,t=0;break;case Ce:for(;t<16;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}if(e.flags=f,(e.flags&255)!==Be){i.msg="unknown compression method",e.mode=A;break}if(e.flags&57344){i.msg="unknown header flags set",e.mode=A;break}e.head&&(e.head.text=f>>8&1),e.flags&512&&(p[0]=f&255,p[1]=f>>>8&255,e.check=L(e.check,p,2,0)),f=0,t=0,e.mode=me;case me:for(;t<32;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}e.head&&(e.head.time=f),e.flags&512&&(p[0]=f&255,p[1]=f>>>8&255,p[2]=f>>>16&255,p[3]=f>>>24&255,e.check=L(e.check,p,4,0)),f=0,t=0,e.mode=Le;case Le:for(;t<16;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}e.head&&(e.head.xflags=f&255,e.head.os=f>>8),e.flags&512&&(p[0]=f&255,p[1]=f>>>8&255,e.check=L(e.check,p,2,0)),f=0,t=0,e.mode=Fe;case Fe:if(e.flags&1024){for(;t<16;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}e.length=f,e.head&&(e.head.extra_len=f),e.flags&512&&(p[0]=f&255,p[1]=f>>>8&255,e.check=L(e.check,p,2,0)),f=0,t=0}else e.head&&(e.head.extra=null);e.mode=Ue;case Ue:if(e.flags&1024&&(s=e.length,s>l&&(s=l),s&&(e.head&&(E=e.head.extra_len-e.length,e.head.extra||(e.head.extra=new Array(e.head.extra_len)),D.arraySet(e.head.extra,n,r,s,E)),e.flags&512&&(e.check=L(e.check,n,s,r)),l-=s,r+=s,e.length-=s),e.length))break e;e.length=0,e.mode=He;case He:if(e.flags&2048){if(l===0)break e;s=0;do E=n[r+s++],e.head&&E&&e.length<65536&&(e.head.name+=String.fromCharCode(E));while(E&&s<l);if(e.flags&512&&(e.check=L(e.check,n,s,r)),l-=s,r+=s,E)break e}else e.head&&(e.head.name=null);e.length=0,e.mode=ze;case ze:if(e.flags&4096){if(l===0)break e;s=0;do E=n[r+s++],e.head&&E&&e.length<65536&&(e.head.comment+=String.fromCharCode(E));while(E&&s<l);if(e.flags&512&&(e.check=L(e.check,n,s,r)),l-=s,r+=s,E)break e}else e.head&&(e.head.comment=null);e.mode=Me;case Me:if(e.flags&512){for(;t<16;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}if(f!==(e.check&65535)){i.msg="header crc mismatch",e.mode=A;break}f=0,t=0}e.head&&(e.head.hcrc=e.flags>>9&1,e.head.done=!0),i.adler=e.check=0,e.mode=F;break;case Ke:for(;t<32;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}i.adler=e.check=ii(f),f=0,t=0,e.mode=te;case te:if(e.havedict===0)return i.next_out=h,i.avail_out=k,i.next_in=r,i.avail_in=l,e.hold=f,e.bits=t,Yi;i.adler=e.check=1,e.mode=F;case F:if(a===Ki||a===ee)break e;case le:if(e.last){f>>>=t&7,t-=t&7,e.mode=se;break}for(;t<3;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}switch(e.last=f&1,f>>>=1,t-=1,f&3){case 0:e.mode=Pe;break;case 1:if($i(e),e.mode=ie,a===ee){f>>>=2,t-=2;break e}break;case 2:e.mode=Ge;break;case 3:i.msg="invalid block type",e.mode=A}f>>>=2,t-=2;break;case Pe:for(f>>>=t&7,t-=t&7;t<32;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}if((f&65535)!==(f>>>16^65535)){i.msg="invalid stored block lengths",e.mode=A;break}if(e.length=f&65535,f=0,t=0,e.mode=oe,a===ee)break e;case oe:e.mode=Ye;case Ye:if(s=e.length,s){if(s>l&&(s=l),s>k&&(s=k),s===0)break e;D.arraySet(o,n,r,s,h),l-=s,r+=s,k-=s,h+=s,e.length-=s;break}e.mode=F;break;case Ge:for(;t<14;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}if(e.nlen=(f&31)+257,f>>>=5,t-=5,e.ndist=(f&31)+1,f>>>=5,t-=5,e.ncode=(f&15)+4,f>>>=4,t-=4,e.nlen>286||e.ndist>30){i.msg="too many length or distance symbols",e.mode=A;break}e.have=0,e.mode=Xe;case Xe:for(;e.have<e.ncode;){for(;t<3;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}e.lens[C[e.have++]]=f&7,f>>>=3,t-=3}for(;e.have<19;)e.lens[C[e.have++]]=0;if(e.lencode=e.lendyn,e.lenbits=7,R={bits:e.lenbits},x=G(Mi,e.lens,0,19,e.lencode,0,e.work,R),e.lenbits=R.bits,x){i.msg="invalid code lengths set",e.mode=A;break}e.have=0,e.mode=je;case je:for(;e.have<e.nlen+e.ndist;){for(;g=e.lencode[f&(1<<e.lenbits)-1],u=g>>>24,Z=g>>>16&255,T=g&65535,!(u<=t);){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}if(T<16)f>>>=u,t-=u,e.lens[e.have++]=T;else{if(T===16){for(_=u+2;t<_;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}if(f>>>=u,t-=u,e.have===0){i.msg="invalid bit length repeat",e.mode=A;break}E=e.lens[e.have-1],s=3+(f&3),f>>>=2,t-=2}else if(T===17){for(_=u+3;t<_;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}f>>>=u,t-=u,E=0,s=3+(f&7),f>>>=3,t-=3}else{for(_=u+7;t<_;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}f>>>=u,t-=u,E=0,s=11+(f&127),f>>>=7,t-=7}if(e.have+s>e.nlen+e.ndist){i.msg="invalid bit length repeat",e.mode=A;break}for(;s--;)e.lens[e.have++]=E}}if(e.mode===A)break;if(e.lens[256]===0){i.msg="invalid code -- missing end-of-block",e.mode=A;break}if(e.lenbits=9,R={bits:e.lenbits},x=G(ti,e.lens,0,e.nlen,e.lencode,0,e.work,R),e.lenbits=R.bits,x){i.msg="invalid literal/lengths set",e.mode=A;break}if(e.distbits=6,e.distcode=e.distdyn,R={bits:e.distbits},x=G(ri,e.lens,e.nlen,e.ndist,e.distcode,0,e.work,R),e.distbits=R.bits,x){i.msg="invalid distances set",e.mode=A;break}if(e.mode=ie,a===ee)break e;case ie:e.mode=ae;case ae:if(l>=6&&k>=258){i.next_out=h,i.avail_out=k,i.next_in=r,i.avail_in=l,e.hold=f,e.bits=t,zi(i,c),h=i.next_out,o=i.output,k=i.avail_out,r=i.next_in,n=i.input,l=i.avail_in,f=e.hold,t=e.bits,e.mode===F&&(e.back=-1);break}for(e.back=0;g=e.lencode[f&(1<<e.lenbits)-1],u=g>>>24,Z=g>>>16&255,T=g&65535,!(u<=t);){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}if(Z&&(Z&240)===0){for(b=u,d=Z,S=T;g=e.lencode[S+((f&(1<<b+d)-1)>>b)],u=g>>>24,Z=g>>>16&255,T=g&65535,!(b+u<=t);){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}f>>>=b,t-=b,e.back+=b}if(f>>>=u,t-=u,e.back+=u,e.length=T,Z===0){e.mode=Ve;break}if(Z&32){e.back=-1,e.mode=F;break}if(Z&64){i.msg="invalid literal/length code",e.mode=A;break}e.extra=Z&15,e.mode=qe;case qe:if(e.extra){for(_=e.extra;t<_;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}e.length+=f&(1<<e.extra)-1,f>>>=e.extra,t-=e.extra,e.back+=e.extra}e.was=e.length,e.mode=We;case We:for(;g=e.distcode[f&(1<<e.distbits)-1],u=g>>>24,Z=g>>>16&255,T=g&65535,!(u<=t);){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}if((Z&240)===0){for(b=u,d=Z,S=T;g=e.distcode[S+((f&(1<<b+d)-1)>>b)],u=g>>>24,Z=g>>>16&255,T=g&65535,!(b+u<=t);){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}f>>>=b,t-=b,e.back+=b}if(f>>>=u,t-=u,e.back+=u,Z&64){i.msg="invalid distance code",e.mode=A;break}e.offset=T,e.extra=Z&15,e.mode=Je;case Je:if(e.extra){for(_=e.extra;t<_;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}e.offset+=f&(1<<e.extra)-1,f>>>=e.extra,t-=e.extra,e.back+=e.extra}if(e.offset>e.dmax){i.msg="invalid distance too far back",e.mode=A;break}e.mode=Qe;case Qe:if(k===0)break e;if(s=c-k,e.offset>s){if(s=e.offset-s,s>e.whave&&e.sane){i.msg="invalid distance too far back",e.mode=A;break}s>e.wnext?(s-=e.wnext,w=e.wsize-s):w=e.wnext-s,s>e.length&&(s=e.length),v=e.window}else v=o,w=h-e.offset,s=e.length;s>k&&(s=k),k-=s,e.length-=s;do o[h++]=v[w++];while(--s);e.length===0&&(e.mode=ae);break;case Ve:if(k===0)break e;o[h++]=e.length,k--,e.mode=ae;break;case se:if(e.wrap){for(;t<32;){if(l===0)break e;l--,f|=n[r++]<<t,t+=8}if(c-=k,i.total_out+=c,e.total+=c,c&&(i.adler=e.check=e.flags?L(e.check,o,c,h-c):ue(e.check,o,c,h-c)),c=k,(e.flags?f:ii(f))!==e.check){i.msg="incorrect data check",e.mode=A;break}f=0,t=0}e.mode=$e;case $e:if(e.wrap&&e.flags){for(;t<32;){if(l===0)break e;l--,f+=n[r++]<<t,t+=8}if(f!==(e.total&4294967295)){i.msg="incorrect length check",e.mode=A;break}f=0,t=0}e.mode=ei;case ei:x=Pi;break e;case A:x=ni;break e;case ve:return ce;case Xi:default:return B}return i.next_out=h,i.avail_out=k,i.next_in=r,i.avail_in=l,e.hold=f,e.bits=t,(e.wsize||c!==i.avail_out&&e.mode<A&&(e.mode<se||a!==Ie))&&di(i,i.output,i.next_out,c-i.avail_out)?(e.mode=ve,ce):(y-=i.avail_in,c-=i.avail_out,i.total_in+=y,i.total_out+=c,e.total+=c,e.wrap&&c&&(i.adler=e.check=e.flags?L(e.check,o,c,i.next_out-c):ue(e.check,o,c,i.next_out-c)),i.data_type=e.bits+(e.last?64:0)+(e.mode===F?128:0)+(e.mode===ie||e.mode===oe?256:0),(y===0&&c===0||a===Ie)&&x===H&&(x=Gi),x)}function ia(i){if(!i||!i.state)return B;var a=i.state;return a.window&&(a.window=null),i.state=null,H}function aa(i,a){var e;return!i||!i.state||(e=i.state,(e.wrap&2)===0)?B:(e.head=a,a.done=!1,H)}function ta(i,a){var e=a.length,n,o,r;return!i||!i.state||(n=i.state,n.wrap!==0&&n.mode!==te)?B:n.mode===te&&(o=1,o=ue(o,a,e,0),o!==n.check)?ni:(r=di(i,a,e,e),r?(n.mode=ve,ce):(n.havedict=1,H))}m.inflateReset=oi;m.inflateReset2=si;m.inflateResetKeep=li;m.inflateInit=Vi;m.inflateInit2=hi;m.inflate=ea;m.inflateEnd=ia;m.inflateGetHeader=aa;m.inflateSetDictionary=ta;m.inflateInfo="pako inflate (from Nodeca project)"});var _i=I(K=>{"use strict";var re=Y(),ci=!0,vi=!0;try{String.fromCharCode.apply(null,[0])}catch{ci=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{vi=!1}var X=new re.Buf8(256);for(U=0;U<256;U++)X[U]=U>=252?6:U>=248?5:U>=240?4:U>=224?3:U>=192?2:1;var U;X[254]=X[254]=1;K.string2buf=function(i){var a,e,n,o,r,h=i.length,l=0;for(o=0;o<h;o++)e=i.charCodeAt(o),(e&64512)===55296&&o+1<h&&(n=i.charCodeAt(o+1),(n&64512)===56320&&(e=65536+(e-55296<<10)+(n-56320),o++)),l+=e<128?1:e<2048?2:e<65536?3:4;for(a=new re.Buf8(l),r=0,o=0;r<l;o++)e=i.charCodeAt(o),(e&64512)===55296&&o+1<h&&(n=i.charCodeAt(o+1),(n&64512)===56320&&(e=65536+(e-55296<<10)+(n-56320),o++)),e<128?a[r++]=e:e<2048?(a[r++]=192|e>>>6,a[r++]=128|e&63):e<65536?(a[r++]=224|e>>>12,a[r++]=128|e>>>6&63,a[r++]=128|e&63):(a[r++]=240|e>>>18,a[r++]=128|e>>>12&63,a[r++]=128|e>>>6&63,a[r++]=128|e&63);return a};function xi(i,a){if(a<65534&&(i.subarray&&vi||!i.subarray&&ci))return String.fromCharCode.apply(null,re.shrinkBuf(i,a));for(var e="",n=0;n<a;n++)e+=String.fromCharCode(i[n]);return e}K.buf2binstring=function(i){return xi(i,i.length)};K.binstring2buf=function(i){for(var a=new re.Buf8(i.length),e=0,n=a.length;e<n;e++)a[e]=i.charCodeAt(e);return a};K.buf2string=function(i,a){var e,n,o,r,h=a||i.length,l=new Array(h*2);for(n=0,e=0;e<h;){if(o=i[e++],o<128){l[n++]=o;continue}if(r=X[o],r>4){l[n++]=65533,e+=r-1;continue}for(o&=r===2?31:r===3?15:7;r>1&&e<h;)o=o<<6|i[e++]&63,r--;if(r>1){l[n++]=65533;continue}o<65536?l[n++]=o:(o-=65536,l[n++]=55296|o>>10&1023,l[n++]=56320|o&1023)}return xi(l,n)};K.utf8border=function(i,a){var e;for(a=a||i.length,a>i.length&&(a=i.length),e=a-1;e>=0&&(i[e]&192)===128;)e--;return e<0||e===0?a:e+X[i[e]]>a?e:a}});var bi=I((wa,wi)=>{"use strict";wi.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}});var gi=I((ba,ki)=>{"use strict";ki.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}});var pi=I((ka,Ei)=>{"use strict";function ra(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}Ei.exports=ra});var Zi=I((ga,Si)=>{"use strict";function na(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}Si.exports=na});var yi=I(q=>{"use strict";var P=ui(),j=Y(),ne=_i(),N=bi(),xe=gi(),fa=pi(),la=Zi(),Ti=Object.prototype.toString;function z(i){if(!(this instanceof z))return new z(i);this.options=j.assign({chunkSize:16384,windowBits:0,to:""},i||{});var a=this.options;a.raw&&a.windowBits>=0&&a.windowBits<16&&(a.windowBits=-a.windowBits,a.windowBits===0&&(a.windowBits=-15)),a.windowBits>=0&&a.windowBits<16&&!(i&&i.windowBits)&&(a.windowBits+=32),a.windowBits>15&&a.windowBits<48&&(a.windowBits&15)===0&&(a.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new fa,this.strm.avail_out=0;var e=P.inflateInit2(this.strm,a.windowBits);if(e!==N.Z_OK)throw new Error(xe[e]);if(this.header=new la,P.inflateGetHeader(this.strm,this.header),a.dictionary&&(typeof a.dictionary=="string"?a.dictionary=ne.string2buf(a.dictionary):Ti.call(a.dictionary)==="[object ArrayBuffer]"&&(a.dictionary=new Uint8Array(a.dictionary)),a.raw&&(e=P.inflateSetDictionary(this.strm,a.dictionary),e!==N.Z_OK)))throw new Error(xe[e])}z.prototype.push=function(i,a){var e=this.strm,n=this.options.chunkSize,o=this.options.dictionary,r,h,l,k,f,t=!1;if(this.ended)return!1;h=a===~~a?a:a===!0?N.Z_FINISH:N.Z_NO_FLUSH,typeof i=="string"?e.input=ne.binstring2buf(i):Ti.call(i)==="[object ArrayBuffer]"?e.input=new Uint8Array(i):e.input=i,e.next_in=0,e.avail_in=e.input.length;do{if(e.avail_out===0&&(e.output=new j.Buf8(n),e.next_out=0,e.avail_out=n),r=P.inflate(e,N.Z_NO_FLUSH),r===N.Z_NEED_DICT&&o&&(r=P.inflateSetDictionary(this.strm,o)),r===N.Z_BUF_ERROR&&t===!0&&(r=N.Z_OK,t=!1),r!==N.Z_STREAM_END&&r!==N.Z_OK)return this.onEnd(r),this.ended=!0,!1;e.next_out&&(e.avail_out===0||r===N.Z_STREAM_END||e.avail_in===0&&(h===N.Z_FINISH||h===N.Z_SYNC_FLUSH))&&(this.options.to==="string"?(l=ne.utf8border(e.output,e.next_out),k=e.next_out-l,f=ne.buf2string(e.output,l),e.next_out=k,e.avail_out=n-k,k&&j.arraySet(e.output,e.output,l,k,0),this.onData(f)):this.onData(j.shrinkBuf(e.output,e.next_out))),e.avail_in===0&&e.avail_out===0&&(t=!0)}while((e.avail_in>0||e.avail_out===0)&&r!==N.Z_STREAM_END);return r===N.Z_STREAM_END&&(h=N.Z_FINISH),h===N.Z_FINISH?(r=P.inflateEnd(this.strm),this.onEnd(r),this.ended=!0,r===N.Z_OK):(h===N.Z_SYNC_FLUSH&&(this.onEnd(N.Z_OK),e.avail_out=0),!0)};z.prototype.onData=function(i){this.chunks.push(i)};z.prototype.onEnd=function(i){i===N.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=j.flattenChunks(this.chunks)),this.chunks=[],this.err=i,this.msg=this.strm.msg};function _e(i,a){var e=new z(a);if(e.push(i,!0),e.err)throw e.msg||xe[e.err];return e.result}function oa(i,a){return a=a||{},a.raw=!0,_e(i,a)}q.Inflate=z;q.inflate=_e;q.inflateRaw=oa;q.ungzip=_e});window.inflateGzip=yi().ungzip;})();

'use strict';
(()=>{
 const meta={"locked":"HiisnwLvcXC6vtIZZQskcs3YwQVNGeTtQDXFmV4hV3ZWNtRCN/wczYf3gq7tZOi4knhJzMIo99fqO10tWCi/35h/mpJB4Vfg5aSd63d138SGz8jRplXGgkl90qn8oUUxjtVbfh0a2fbcAayojf2O6ttGM0+Yk/SoBwRVrQRk7gqFS1pVCZdjuX7aknolCtwCFYyXHCboXydD4SF5i3PbRjRJfpc=","rev":"bcfa6ee61ad5","id":"56b8bd7abe8cc4","count":22,"files":[["m-87381967600a58.bin",604871],["56b8bd7abe8cc4-1.bin",1572892],["56b8bd7abe8cc4-2.bin",1572892],["56b8bd7abe8cc4-3.bin",1572892],["56b8bd7abe8cc4-4.bin",1572892],["56b8bd7abe8cc4-5.bin",1572892],["56b8bd7abe8cc4-6.bin",1572892],["56b8bd7abe8cc4-7.bin",1572892],["56b8bd7abe8cc4-8.bin",1572892],["56b8bd7abe8cc4-9.bin",1572892],["56b8bd7abe8cc4-10.bin",1572892],["56b8bd7abe8cc4-11.bin",1572892],["56b8bd7abe8cc4-12.bin",1572892],["56b8bd7abe8cc4-13.bin",1572892],["56b8bd7abe8cc4-14.bin",1572892],["56b8bd7abe8cc4-15.bin",1572892],["56b8bd7abe8cc4-16.bin",1572892],["56b8bd7abe8cc4-17.bin",1572892],["56b8bd7abe8cc4-18.bin",1572892],["56b8bd7abe8cc4-19.bin",1572892],["56b8bd7abe8cc4-20.bin",1572892],["56b8bd7abe8cc4-21.bin",1419349],["m-65942d46f19323.bin",503549],["m-9e41e78c38959e.bin",711800],["m-359120fb850878.bin",507365],["m-c544dfa866b41a.bin",492429],["m-1eef1335b78b47.bin",481750],["m-f65b05bdfcb022.bin",414806],["m-335f92e71aa2a9.bin",450469],["m-bf53d5e74f8c02.bin",425839],["m-6abb8d7a9f612a.bin",481592],["m-2796e3485d755d.bin",454708],["m-3718163985a592.bin",496682],["m-cc018230f5668a.bin",160624]],"afterArt":28},version=meta.id,find=id=>document.getElementById(id);
 const form=find('access'),credentials=find('credentials'),remember=find('remember'),peek=find('peek'),enter=find('enter'),secret=find('pass');
 const text=new TextEncoder(),decoder=new TextDecoder(),lockFlag='chirp-travel-lock';
 const name='chirp-travel-packets-'+version;
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const info=(msg,error=false)=>{const e=find('status');if(e){e.textContent=msg;e.className=error?'error':''}};
 let active=false,busy=false,locking=false,offline=false;
 function prompt(msg){
  find('transfer').hidden=find('retry').hidden=true;credentials.hidden=false;info(msg||'',!!msg)
 }
 peek.onclick=()=>{
  const view=secret.type==='password';
  secret.type=view?'text':'password';peek.textContent=view?'隐藏':'显示';peek.setAttribute('aria-pressed',String(view))
 };
 const access=()=>location.hash.slice(1).split('~')[0];
 const linked=()=>/^[A-Za-z0-9_-]{22}$/.test(access())&&/^#[\w-]{22}(?:~\d{6})?$/.test(location.hash);
 function deviceIO(op,record){
  return new Promise((resolve,reject)=>{
   let db,tx,finished=false;
   const end=(failed,result)=>{
    if(finished)return;
    finished=true;clearTimeout(timer);
    if(failed)try{tx?.abort()}catch{}
    db?.close();
    if(failed)reject(Error('device storage unavailable'));else resolve(result)
   };
   const timer=setTimeout(()=>end(true),2500);
   try{
    const req=indexedDB.open('chirp-travel-device-v1',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('access');
    req.onerror=req.onblocked=()=>end(true);
    req.onsuccess=()=>{
     db=req.result;
     if(finished){db.close();return}
     try{
      tx=db.transaction('access',op==='read'?'readonly':'readwrite');
      const table=tx.objectStore('access');
      const action=op==='read'?table.get('device'):op==='write'?table.put(record,'device'):table.delete('device');
      tx.onabort=tx.onerror=()=>end(true);
      tx.oncomplete=()=>end(false,action.result)
     }catch{end(true)}
    }
   }catch{end(true)}
  })
 }

 const usable=rec=>rec?.edition===version&&rec.key?.extractable===false&&rec.key.algorithm?.name==='AES-GCM'&&rec.key.usages?.includes('decrypt');
 function locked(){try{return !!localStorage.getItem(lockFlag)}catch{return false}}
 async function forget(){
  try{localStorage.setItem(lockFlag,String(Date.now()))}catch{}
  try{await deviceIO('delete');return true}catch{return locked()}
 }
 async function enroll(key){
  if(!remember.checked){await forget();return false}
  try{
   await deviceIO('write',{edition:version,key});
   if(usable(await deviceIO('read'))){
    try{localStorage.removeItem(lockFlag)}catch{}
    if(!locked())return true
   }
  }catch{}
  await forget();return false
 }
 const importKey=raw=>crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['decrypt']);
 function decrypt(key,value,label){
  const encrypted=value instanceof Uint8Array?value:new Uint8Array(value);
  return crypto.subtle.decrypt({name:'AES-GCM',iv:encrypted.subarray(0,12),additionalData:text.encode(label)},key,encrypted.subarray(12))
 }
 async function invitation(token=access()){
  if(!/^[A-Za-z0-9_-]{22}$/.test(token))throw Error('link');
  const decoded=bytes(token.replaceAll('-','+').replaceAll('_','/')+'==');
  const wrap=await importKey(decoded);
  return JSON.parse(decoder.decode(await decrypt(wrap,bytes(meta.locked),'family-invite/'+version)))
 }
 async function passwordKey(pass,secretBox){
  const initial=await crypto.subtle.importKey('raw',text.encode(pass),'PBKDF2',false,['deriveKey']);
  const wrap=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:bytes(secretBox.salt)},initial,{name:'AES-GCM',length:256},false,['decrypt']);
  const raw=await decrypt(wrap,bytes(secretBox.wrapped),'chirp-iphone-1/key');
  try{return await importKey(raw)}finally{new Uint8Array(raw).fill(0)}
 }

 const files=meta.files;

 const portraitScreen=matchMedia('(max-aspect-ratio: 9/10)');
 const sceneId=()=>portraitScreen.matches?meta.count:meta.count+1;
 const isArt=i=>i>=meta.count&&i<meta.afterArt;
 const initialParts=new Map(),pictures=Object.create(null),sources=new Map(),waitingArt=new Map(),failedArt=new Set();
 const visibleParts=()=>[0,sceneId()];
 let first=visibleParts(),catalog={};
 const isFirst=i=>first.includes(i);
 // All actual images are the original illustrated WebP files. An unloaded
 // illustration has a distinct, local loading indicator, never a scaled bitmap.
 const indicator='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g fill="#18846f"><circle cx="36" cy="50" r="4" opacity=".4"/><circle cx="50" cy="50" r="4" opacity=".7"/><circle cx="64" cy="50" r="4"/></g></svg>');
 function paint(images){
  const replacements=new Map();
  for(const [name,uri] of Object.entries(images)){
   if(pictures[name]&&pictures[name]!==uri)replacements.set(pictures[name],uri);
   pictures[name]=uri
  }
  if(!active||!replacements.size)return;
  for(const el of document.querySelectorAll('img,source')){
   const key=el.tagName==='SOURCE'?'srcset':'src';
   const src=replacements.get(el.getAttribute(key));
   if(src)el.setAttribute(key,src)
  }
 }
 function prepareArt(packet){
  catalog=packet.catalog;
  for(const [key,id] of Object.entries(catalog)){
   const uri=indicator+'#pic'+key;
   pictures[key]=uri;sources.set(uri,id)
  }
  paint(packet.initial);
  for(const [id,images] of initialParts)if(isArt(id))paint(images)
 }
 function visibleArt(){
  const ids=new Set();
  for(const el of document.querySelectorAll('img,source')){
   const prop=el.tagName==='SOURCE'?'srcset':'src';
   if(el.closest('picture')&&portraitScreen.matches!==(prop==='srcset'))continue;
   const id=sources.get(el.getAttribute(prop));if(id)ids.add(id)
  }
  return [...ids]
 }
 function prioritize(id){
  if(!active||complete.has(id)||waitingArt.has(id)||failedArt.has(id))return;
  const done=wait([id]);
  const q=part(id).catch(()=>failedArt.add(id)).finally(()=>{
   waitingArt.delete(id);done();update()
  });
  waitingArt.set(id,q)
 }
 function picture(key){
  const i=catalog[key];
  if(i&&!complete.has(i))prioritize(i);
  return pictures[key]
 }
 function orient(){prioritize(sceneId())}
 if(portraitScreen.addEventListener)portraitScreen.addEventListener('change',orient);
 else portraitScreen.addListener(orient);
 function retryArt(){
  for(const id of visibleArt()){
   failedArt.delete(id);prioritize(id)
  }
  update()
 }
 document.addEventListener('click',e=>{
  if(!active||!waitingArt.size&&!failedArt.size)return;
  const img=e.target.closest?.('img')||e.target.closest?.('button')?.querySelector('img');
  if(!img||img.closest('picture'))return;
  const id=sources.get(img.getAttribute('src'));
  if(!id||complete.has(id))return;
  // A child tapping a loading card must not accidentally submit an answer.
  e.preventDefault();e.stopImmediatePropagation();
  if(failedArt.has(id))retryArt();else prioritize(id)
 },true);
 let mediaIds=files.map((_,j)=>j).filter(i=>!isFirst(i));
 const incoming=new Map(),complete=new Set(),saved=new Set(),pending=new Map(),recent=new Map(),urgent=new Set();
 const limit=(promise,ms)=>new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(Error('timeout')),ms);
  Promise.resolve(promise).then(v=>{clearTimeout(timer);resolve(v)},e=>{clearTimeout(timer);reject(e)})
 });
 const storage=(async()=>{try{return await limit(caches.open(name),1200)}catch{return null}})();
 let accessKey,again,attempt=0,last=0,clock,phase=0,workerOK=false,running=false,paused=false,finished=false,hideTimer,cacheFailed=false;
 const size=i=>files[i][1];
 const value=i=>complete.has(i)?size(i):incoming.get(i)||0;
 const percent=(a,b)=>Math.min(100,Math.floor(100*a/b));
 const label=n=>n>=1000000?(n/1000000).toFixed(1)+' MB':Math.round(n/1000)+' KB';
 const stage=(n,s)=>{
  phase=n;find('step').textContent=n+' / 3　'+s;
  if(n!==1)clearInterval(clock)
 };
 function front(){
  if(active||!phase)return;
  const a=first.reduce((n,i)=>n+value(i),0),b=first.reduce((n,i)=>n+size(i),0),pct=percent(a,b);
  find('percent').textContent=pct+'%';find('meterFill').style.width=pct+'%';
  find('meter').setAttribute('aria-valuenow',pct);
  find('downloadSize').textContent='首页和原图　'+label(a)+' / '+label(b);
  if(phase!==1)return;
  const stall=Math.floor((Date.now()-last)/1000);
  if(stall>=3)info('已 '+stall+' 秒没有收到新数据。网络恢复后会自动重试。');
  else if(attempt>0)info('连接中断，正在自动重试…');
  else info('首页使用原图，其他课程图片和示范音稍后下载。')
 }
 function note(){
  const el=document.querySelector('.myDevice');if(!el)return;
  const msg=(window.familyRemembered?'已记住这台设备。':'下次进入需要密码。')+
   (offline?'离线课程已就绪。':paused?'下载暂停，回首页可重试。':finished?'离线保存未完成，请保持联网。':'图片和示范音正在准备中。')+'锁定课程会保留进度。';
  if(msg!==el.textContent)el.textContent=msg
 }
 function update(){
  if(!active)return;
  const badge=find('miniProgress');if(!badge)return;
  // An on-demand retry can finish just after the background workers return.
  if(paused&&mediaIds.every(i=>complete.has(i))){paused=false;finished=true}
  offline=workerOK&&saved.size===files.length;
  const missing=failedArt.size&&visibleArt().some(id=>failedArt.has(id));
  const panel=find('panel'),retryPicture=find('retryPicture');
  const panelMissing=missing&&panel?.open&&[...panel.querySelectorAll('img')].some(img=>failedArt.has(sources.get(img.getAttribute('src'))));
  if(!panelMissing)retryPicture?.remove();
  else if(!retryPicture){
   const btn=document.createElement('button');btn.type='button';btn.id='retryPicture';
   btn.textContent='图片下载中断 · 点此重试';btn.className='pill';
   btn.onclick=retryArt;panel.querySelector('.panelHead')?.after(btn)
  }
  const priority=urgent.size>0;
  const ids=priority?[...new Set([...urgent].flat())]:mediaIds;
  let a=0,b=0;
  for(const i of ids){a+=value(i);b+=size(i)}
  const pct=percent(a,b||1),retry=(paused||!!missing)&&!priority;
  badge.classList.toggle('canRetry',retry);badge.classList.toggle('urgent',priority||!!missing);
  badge.tabIndex=retry?0:-1;badge.setAttribute('aria-disabled',String(!retry));
  let text='图片和示范音 '+pct+'% · '+(a/1e6).toFixed(1)+' / '+(b/1e6).toFixed(1)+' MB';
  if(priority)text=(ids.some(isArt)?'加载课程原图 ':'加载示范音 ')+pct+'%';
  else if(retry)text=missing?'图片下载中断 · 点此重试':'下载暂停 '+pct+'% · 点此重试';
  else if(finished)text=offline?'离线课程已就绪':cacheFailed?'请联网学习 · 本机缓存不可用':'图片和示范音已就绪';
  const line=find('miniText');
  if(line.textContent!==text)line.textContent=text;
  find('miniFill').style.width=pct+'%';
  badge.hidden=false;clearTimeout(hideTimer);
  if(finished&&!priority&&!paused)hideTimer=setTimeout(()=>{badge.hidden=true},2300);
  note()
 }
 function report(i,n){
  incoming.set(i,Math.min(n,size(i)));
  if(!active&&isFirst(i)){last=Date.now();front()}else update()
 }
 function request(i,url){
  return new Promise((resolve,reject)=>{
   const req=new XMLHttpRequest();let timer,settled=false;
   const finish=(e,raw)=>{
    if(settled)return;
    settled=true;clearTimeout(timer);
    if(e)reject(Error(e));else resolve(raw)
   };
   const reset=()=>{clearTimeout(timer);timer=setTimeout(()=>{finish('timeout');req.abort()},9500)};
   req.open('GET',url);req.responseType='arraybuffer';req.timeout=65000;
   req.onerror=req.onabort=()=>finish('network');
   req.ontimeout=()=>finish('timeout');
   req.onprogress=e=>{if(!settled&&e.loaded>0){reset();report(i,e.loaded)}};
   req.onload=()=>{
    if(req.status!==200||req.response?.byteLength!==size(i))return finish('incomplete');
    finish(null,req.response)
   };
   reset();req.send()
  })
 }
 async function unpack(i,data){
  if(data.byteLength!==size(i))throw Error('incomplete');
  const compressed=!i||i>=meta.count;
  const buffer=await limit(decrypt(accessKey,data,(compressed?'mobile-2/':'chirp-iphone-1/')+i),6000);
  if(!compressed)return new Uint8Array(buffer);
  return JSON.parse(decoder.decode(window.inflateGzip(new Uint8Array(buffer))))
 }
 async function load(i){
  const c=await storage,url=new URL(files[i][0],document.baseURI).href;
  let result;
  if(c)try{
   const hit=await limit(c.match(url).then(r=>r?.arrayBuffer()),1300);
   if(hit){
    result=await unpack(i,hit);
    saved.add(i)
   }
  }catch{}
  if(!result){
   for(let n=0;n<2;n++){
    if(!active&&isFirst(i))attempt=Math.max(attempt,n);
    report(i,0);
    try{
     const raw=await request(i,url+(n||!active&&isFirst(i)&&again?'?retry='+Date.now():''));
     report(i,size(i));
     result=await unpack(i,raw);
     if(c){
      try{await limit(c.put(url,new Response(raw,{headers:{'Content-Type':'application/octet-stream'}})),1300);saved.add(i)}
      catch{cacheFailed=true}
     }else cacheFailed=true;
     break
    }catch(e){
     if(n===1||!navigator.onLine)throw e;
     await new Promise(r=>setTimeout(r,400))
    }
   }
  }
  complete.add(i);report(i,size(i));
  return result
 }
 function part(i){
  if(initialParts.has(i))return Promise.resolve(initialParts.get(i));
  if(recent.has(i))return Promise.resolve(recent.get(i));
  if(!pending.has(i)){
   const p=load(i).then(data=>{
    if(!active&&isFirst(i))initialParts.set(i,data);
    if(active&&isArt(i)){failedArt.delete(i);paint(data)}
    if(i>0&&(i<meta.count||i>=meta.afterArt)){
     if(recent.size>=4)recent.delete(recent.keys().next().value);
     recent.set(i,data)
    }
    return data
   }).catch(err=>{incoming.delete(i);throw err}).finally(()=>pending.delete(i));
   pending.set(i,p)
  }
  return pending.get(i)
 }
 function wait(ids){
  const t=setTimeout(()=>{urgent.add(ids);update()},170);
  return ()=>{clearTimeout(t);if(urgent.delete(ids))update()}
 }
 async function prepare(){
  if(running||finished)return;
  running=true;paused=false;update();
  const haveCache=!!(await storage);
  const art=isArt;
  // Fetch lesson artwork before starting the bulk audio download. Audio requested
  // by the current screen still starts immediately through part().
  const order=[...visibleArt(),...mediaIds.filter(i=>art(i)&&i>=meta.count+2),...mediaIds.filter(art),1,2,4,meta.afterArt,...mediaIds];
  const todo=[...new Set(order)].filter(i=>!complete.has(i)&&(haveCache||art(i)));
  let errors=0;
  async function take(){
   while(todo.length&&errors<2){
    const i=todo.shift();
    if(complete.has(i))continue;
    try{
     await part(i);
     errors=0
    }catch{errors++;if(art(i))failedArt.add(i)}
   }
  }
  await Promise.all([take(),take()]);
  running=false;
  paused=mediaIds.some(i=>(haveCache||art(i))&&!complete.has(i));
  finished=!paused;update()
 }
// Kept inside the gate's closure. No invitation, progress or password in the manifest.
const desktop=(()=>{
 const ua=navigator.userAgent;
 const apple=/iPhone|iPad|iPod/i.test(ua)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 const android=/Android/i.test(ua);
 const inApp=/MicroMessenger|QQ\/|FBAN|FBAV|Instagram|Line\//i.test(ua);
 const stand=matchMedia('(display-mode: standalone)'),full=matchMedia('(display-mode: fullscreen)');
 const minimal=matchMedia('(display-mode: minimal-ui)');
 const fromIcon=()=>navigator.standalone===true||stand.matches||minimal.matches||
   (full.matches&&!current()&&(new URLSearchParams(location.search).has('home')||android||apple));
 const current=()=>document.fullscreenElement||document.webkitFullscreenElement;
 const installed=()=>fromIcon()||installedNow;
 let installedNow=false,installEvent=null,tab=apple?'apple':android?'android':'computer',reason='',busyScreen=false;
 let previousHash='',focusReturn=null,showing=false;
 const launch=find('launchDialog');
 const icon=(path,w=24)=>'<svg viewBox="0 0 24 24" width="'+w+'" height="'+w+'" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
 const shapes={
  expand:icon('<path d="M3 9V4a1 1 0 0 1 1-1h5M15 3h5a1 1 0 0 1 1 1v5M21 15v5a1 1 0 0 1-1 1h-5M9 21H4a1 1 0 0 1-1-1v-5"/>'),
  shrink:icon('<path d="M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3"/>'),
  add:icon('<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/>'),
  share:icon('<path d="M8 8H5a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1h-3M12 14V2M8 6l4-4 4 4"/>'),
  close:icon('<path d="m6 6 12 12M6 18 18 6"/>'),
  check:icon('<path d="M4 12l5 5L20 6"/>'),
  dots:icon('<g fill="currentColor" stroke="none"><circle cx="12" cy="4" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="20" r="2"/></g>'),
  copy:icon('<rect x="8" y="8" width="12" height="13" rx="3"/><path d="M15 5V4.5A2.5 2.5 0 0 0 12.5 2h-7A2.5 2.5 0 0 0 3 4.5v8A2.5 2.5 0 0 0 5.5 15"/>'),
  help:icon('<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.5 2.6c-1 .5-1.5 1-1.5 2M12 17h.01"/>')
 };
 const manifest=document.querySelector('link[rel=manifest]');
 if(apple&&manifest)manifest.href='apple.webmanifest?rev='+meta.rev;
 const fullAction=()=>current()?'退出全屏':full.matches?'全屏中':fromIcon()&&apple&&!canRequest()?'主屏模式':'全屏';
 function canRequest(){
  return !!((document.fullscreenEnabled!==false&&document.documentElement.requestFullscreen)||
   (document.webkitFullscreenEnabled!==false&&document.documentElement.webkitRequestFullscreen))
 }
 function control(type,compact=false){
  const b=document.createElement('button');
  b.type='button';b.dataset.launch=type;b.className='screenKey'+(compact?' screenSmall':'');
  b.setAttribute('aria-haspopup',type==='help'?'dialog':'false');
  return b
 }
 function refresh(){
  for(const b of document.querySelectorAll('[data-launch="screen"],[data-launch="help"]')){
   const isScreen=b.dataset.launch==='screen',isSmall=b.classList.contains('screenSmall');
   const label=isScreen?fullAction():installed()?'使用指引':'加到桌面';
   const glyph=isScreen?(current()?'shrink':full.matches||label==='主屏模式'?'check':'expand'):installed()?'help':'add';
   const title=isScreen?(label==='全屏'?'全屏':label):(installed()?'桌面图标使用指引':'添加到手机主屏幕');
   const html=shapes[glyph]+(isSmall?'':'<span>'+label+'</span>');
   if(b.dataset.caption!==label){
    b.innerHTML=html;b.dataset.caption=label;b.setAttribute('aria-label',title);b.title=title
   }
   if(isScreen)b.setAttribute('aria-pressed',String(!!current()||full.matches));
  }
 }
 function gateControls(){
  const tools=find('welcomeTools');
  tools.append(control('screen'),control('help'));
  refresh()
 }
 function inject(){
  const app=find('app');if(!app||app.querySelector('.screenKey'))return;
  const welcome=app.querySelector('.welcome');
  if(welcome){
   const parent=app.querySelector('header [data-do="parents"]');
   if(parent)parent.setAttribute('aria-label','家长区');
   const row=document.createElement('div');row.className='homeTools';
   const resume=welcome.querySelector('.offlineLink');
   if(resume)row.append(resume);
   row.append(control('screen'),control('help'));welcome.append(row)
  }else{
   const header=app.querySelector('header'),audio=header?.querySelector('.audio');
   if(!header)return;
   const action=control('screen',true);
   if(audio&&audio.parentNode===header)header.insertBefore(action,audio);else header.append(action)
  }
  refresh()
 }
 function attach(){
  new MutationObserver(inject).observe(find('app'),{childList:true});
  inject()
 }
 function progress(){
  try{return active&&(frontier()>0||data.runs[0])?routeCode():''}catch{return ''}
 }
 function privateURL(code){
  if(!linked())return '';
  const u=new URL('start.html',location.href);
  u.searchParams.set('v',meta.rev);u.hash=access()+(code?'~'+code:'');
  return u.href
 }
 function adjustAppleBookmark(){
  // An installed Safari app may have its own store. Only the six-digit checkpoint
  // travels with the bookmark, in its local fragment, never a network request.
  if(!apple||!linked()||fromIcon()||!progress()||previousHash)return;
  const suffix='#'+access()+'~'+progress();
  if(location.hash===suffix)return;
  try{previousHash=location.hash;history.replaceState(history.state,'',suffix)}catch{previousHash=''}
 }
 function resetHash(){
  if(!previousHash)return;
  try{history.replaceState(history.state,'',previousHash)}catch{}
  previousHash=''
 }
 function currentApp(){
  const note=fromIcon()?'已从主屏幕打开，浏览器地址栏已隐藏。':'桌面图标已添加。下次点小黄鸡就能打开。';
  const end=apple?'从屏幕底部上滑或按主屏幕按钮，即可回到桌面。':'用手机的主屏幕手势或主屏键即可回到桌面。';
  return note+(fromIcon()?(apple||android?end:'关闭窗口即可退出。'):'')
 }
 const steps={
  apple:[
   '用 <b>Safari</b> 打开，点 '+shapes.share+'「分享」。找不到时，先点「更多」或页面菜单。',
   '下滑选 '+shapes.add+'「<b>添加到主屏幕</b>」。没有此项时，到底部「编辑操作」中添加。',
   '若看到「<b>作为网页 App 打开</b>」，请开启。点「添加」，回桌面点小黄鸡。'
  ],
  android:[
   '在 <b>Chrome</b> 中点右上角 '+shapes.dots+'「更多」。',
   '选「<b>添加到主屏幕</b>」或「安装并创建快捷方式」，优先选「安装应用」。',
   '点「<b>安装</b>」或「添加」。如果只提供快捷方式，打开图标后再点「全屏」。'
  ],
  computer:[
   '在 Chrome 或 Edge 里打开家庭链接。',
   '点地址栏的安装图标，或在浏览器菜单的「应用」中选择安装此网站。',
   '从桌面打开啾啾英语，点「全屏」进入。点「退出全屏」或按 Esc 退出。'
  ]
 };
 function describe(){
  const status=find('launchNote');
  let message=reason;
  if(!message&&installed())message=currentApp();
  if(!message&&inApp)message='请先点右上角菜单，在'+(apple?' Safari ':'系统浏览器')+'中打开家庭链接。';
  if(!message)message=tab==='apple'?'从桌面打开，隐藏 Safari 地址栏。':tab==='android'?'从桌面图标进入，全屏学习。':'选择设备，查看添加步骤。';
  status.textContent=message;
  find('deviceTitle').textContent=installed()?'主屏幕使用指引':'把啾啾加到桌面';
  const command=find('addNow');
  command.hidden=!installEvent||installed()||tab==='apple'||(tab==='android'&&!android)||(tab==='computer'&&(apple||android));
  command.disabled=false;
  find('howSteps').innerHTML=steps[tab].map((c,i)=>'<li><span>'+(i+1)+'</span><div>'+c+'</div></li>').join('');
  for(const b of launch.querySelectorAll('[data-system]'))b.setAttribute('aria-pressed',String(b.dataset.system===tab));
  const token=progress(),canCopy=linked();
  find('launchToken').textContent=token?'续学码 '+token:'首次从图标打开';
  find('migration').textContent=token?
   '图标首次打开可能要重新验证。若进度没接上，在首页点「恢复进度」输入这 6 位数，找回关卡和贴纸。':
   '若提示验证，粘贴家庭链接，输入原密码并勾选「记住这台设备」。以后从同一个图标进入。';
  find('copyLink').hidden=!canCopy;
  find('copyLink').innerHTML=shapes.copy+(token?'复制续学链接':'复制家庭链接');
  find('copyHelp').textContent=canCopy&&token?'验证时可粘贴此链接。仅限家人使用。':'';
  find('manualLink').hidden=true;
  find('manualLink').value='';
  find('launchScroll').scrollTop=0
 }
 function guide(msg=''){
  if(showing)return;
  showing=true;focusReturn=document.activeElement;
  tab=apple?'apple':android?'android':'computer';reason=msg;
  adjustAppleBookmark();describe();
  if(launch.showModal)launch.showModal();
  else launch.setAttribute('open','');
  launch.querySelector('[data-launch="close"]').focus({preventScroll:true});
  find('launchScroll').scrollTop=0
 }
 function closed(){
  showing=false;resetHash();find('manualLink').value='';
  if(focusReturn?.isConnected)focusReturn.focus({preventScroll:true});
  focusReturn=null
 }
 function close(){
  if(launch.open&&launch.close)launch.close();
  else{launch.removeAttribute('open');closed()}
 }
 launch.addEventListener('close',closed);
 launch.addEventListener('cancel',e=>{e.preventDefault();close()});
 launch.addEventListener('click',e=>{if(e.target===launch){
  const r=launch.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()
 }});
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(showing){e.preventDefault();e.stopImmediatePropagation();close()}
  else if(current())e.stopImmediatePropagation()
 },true);
 async function copy(){
  const v=privateURL(progress());if(!v)return;
  const t=find('copyHelp'),field=find('manualLink');
  try{
   await navigator.clipboard.writeText(v);
   t.textContent='已复制。若图标首次打开要求验证，粘贴此链接即可。';
   field.hidden=true
  }catch{
   field.hidden=false;field.value=v;field.focus();field.select();field.setSelectionRange(0,v.length);
   t.textContent='请长按下面的链接，选择「拷贝」或「复制」。';
   field.scrollIntoView({block:'nearest'})
  }
 }
 async function installNow(){
  const e=installEvent;if(!e)return describe();
  installEvent=null;find('addNow').disabled=true;
  try{
   const result=await e.prompt();
   const choice=result?.outcome?result:await e.userChoice;
   reason=choice?.outcome==='accepted'?'已确认安装，完成后请在桌面找小黄鸡。':'可以稍后再从浏览器菜单添加。'
  }catch{reason='请按下面的步骤从浏览器菜单添加。'}
  if(installedNow)reason='';
  if(showing)describe()
 }
 window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();installEvent=e;
  if(showing)describe()
 });
 window.addEventListener('appinstalled',()=>{
  installedNow=true;installEvent=null;reason='';refresh();
  if(showing)describe()
 });
 const noFull=()=>inApp?'当前窗口不能全屏。请先点右上角菜单，用'+(apple?' Safari ':'系统浏览器')+'打开。':apple?'请从主屏幕图标进入，隐藏 Safari 地址栏。':'当前浏览器没有允许全屏。可从浏览器菜单添加到桌面。';
 async function toggle(){
  if(busyScreen)return;
  if(!current()&&(full.matches||!canRequest()))return guide(fromIcon()?currentApp():noFull());
  busyScreen=true;
  try{
   if(current()){
    const out=document.exitFullscreen||document.webkitExitFullscreen;
    if(!out)return guide('请使用系统返回键、退出手势或 Esc 退出全屏。');
    await out.call(document)
   }else{
    const root=document.documentElement;
    if(root.requestFullscreen&&document.fullscreenEnabled!==false)await root.requestFullscreen({navigationUI:'hide'});
    else await root.webkitRequestFullscreen();
    if(!current()&&!full.matches)setTimeout(()=>{if(!current()&&!full.matches)guide(fromIcon()?currentApp():noFull())},650)
   }
  }catch{guide(current()?'请使用系统返回键、退出手势或 Esc 退出全屏。':fromIcon()?currentApp():noFull())}
  finally{busyScreen=false;refresh()}
 }
 for(const key of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(key,refresh);
 for(const query of [full,stand,minimal]){
  if(query.addEventListener)query.addEventListener('change',refresh);else query.addListener(refresh)
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest?.('[data-launch],[data-system]');
  if(!b)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(b.dataset.system){tab=b.dataset.system;reason='';describe();return}
  switch(b.dataset.launch){
   case 'screen':toggle();break;
   case 'help':guide();break;
   case 'close':close();break;
   case 'install':installNow();break;
   case 'copy':copy();break
  }
 },true);
 function recover(){
  const code=location.hash.match(/^#[\w-]{22}~(\d{6})$/)?.[1];
  if(!code)return;
  try{
   const snapshot=decodeRoute(code);
   if(snapshot&&acceptRoute(snapshot)){
    day=suggested();applyPrefs();save();home();toast('已接上原来的关卡和贴纸')
   }
   history.replaceState(history.state,'','#'+access())
  }catch{}
 }
 gateControls();
 return {attach,recover,fromIcon,close}
})();

const join=find('joinHome'),field=find('inviteInput'),linkButton=find('useLink');
function askLink(){
 join.hidden=false;credentials.hidden=true;secret.disabled=true;
 info(desktop.fromIcon()?'只需在这个图标中验证一次。':'请使用家长提供的完整家庭链接打开课程。')
}
async function joinHome(){
 if(busy||join.hidden)return;
 let link;
 try{
  link=new URL(field.value.trim());
  const base=new URL('./',location.href);
  if(link.origin!==base.origin||link.username||link.password||
     !['','start.html','index.html'].some(n=>link.pathname===base.pathname+n)||
     !/^#[\w-]{22}(?:~\d{6})?$/.test(link.hash))throw Error('link')
 }catch{return info('请复制完整的啾啾英语家庭链接，保留末尾的 # 和后面的字符。',true)}
 busy=true;linkButton.disabled=true;
 try{
  await invitation(link.hash.slice(1,23));
  history.replaceState(history.state,'',link.hash);
  field.value='';secret.disabled=false;join.hidden=true;prompt();secret.focus()
 }catch{info('这个家庭链接无效，请重新复制后粘贴。',true)}
 finally{busy=false;linkButton.disabled=false}
}
linkButton.onclick=joinHome;
field.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();joinHome()}});

 async function shell(){
  try{
   if(!navigator.serviceWorker||!window.caches)return;
   await navigator.serviceWorker.register('sw.js',{scope:'./',updateViaCache:'none'});
   await navigator.serviceWorker.ready;
   for(let n=0;n<30;n++){
    const k='chirp-travel-shell-'+meta.rev;
    if(await caches.has(k)&&(await (await caches.open(k)).keys()).length===11){
     workerOK=true;update();return
    }
    await new Promise(r=>setTimeout(r,650))
   }
  }catch{}
 }
 window.addEventListener('online',()=>{if(active)retryArt();if(paused)prepare();if(!workerOK)shell()});
 function install(){
  new MutationObserver(()=>{
   note();if(failedArt.size||find('retryPicture'))update()
  }).observe(find('panel'),{subtree:true,childList:true,attributes:true,attributeFilter:['open']});
  document.addEventListener('click',async e=>{
   const b=e.target.closest?.('[data-do="familyLock"]');if(!b)return;
   e.preventDefault();e.stopImmediatePropagation();
   if(locking)return;
   locking=true;b.disabled=true;
   try{save()}catch{}
   if(await forget())location.reload();
   else{locking=false;b.disabled=false;toast('锁定未成功，请重新试一次')}
  },true)
 }
 function ready(){
  const until=performance.now()+5000;
  function afterStorage(){
   if(typeof courseStore==='undefined'||!courseStore.started||courseStore.opening){
    if(performance.now()<until)setTimeout(afterStorage,35);return
   }
   desktop.recover();
   if(mode==='home'&&!find('panel').open&&data.runs[day]&&!data.done[day]&&!checkpoint(day).pending)resumeLesson(day);
   note()
  }
  afterStorage()
 }

 function showCourse(packet){
  return new Promise((resolve,reject)=>{
   const style=document.createElement('style');style.textContent=packet.css;
   const src=URL.createObjectURL(new Blob([packet.js],{type:'text/javascript'}));
   const runner=document.createElement('script');runner.src=src;
   find('gate').insertAdjacentHTML('afterend','<main id="app" hidden></main><dialog id="panel"></dialog><div id="note" role="status"></div>');
   install();
   prepareArt(packet);
   window.chirpMedia=Object.freeze({bytes:part,json:part,wait,art:pictures,picture});
   const fail=()=>{URL.revokeObjectURL(src);reject(Error('startup'))};
   runner.onerror=fail;
   runner.onload=()=>{
    URL.revokeObjectURL(src);
    if(typeof startCourse!=='function')return fail();
    try{
     active=true;find('gateStyle').remove();find('gate').remove();document.head.append(style);
     find('app').hidden=false;
     find('note').insertAdjacentHTML('afterend','<button type="button" id="miniProgress" hidden><span class="dot"></span><span id="miniText"></span><span id="miniFill"></span></button>');
     find('miniProgress').onclick=()=>{retryArt();if(paused)prepare()};
     initialParts.clear();orient();
     desktop.attach();startCourse();ready();resolve();
     setTimeout(prepare,80)
    }catch{reject(Error('startup'))}
   };
   document.body.append(runner)
  })
 }
 async function openRoom(key,auto){
  if(auto&&locked())return prompt();
  accessKey=key;credentials.hidden=find('retry').hidden=true;find('transfer').hidden=false;
  first=visibleParts();mediaIds=files.map((_,j)=>j).filter(i=>!isFirst(i));
  stage(1,'下载首页原图');last=Date.now();attempt=0;front();
  clock=setInterval(front,500);
  const transfers=await Promise.allSettled(first.map(part));
  const bad=transfers.find(x=>x.status==='rejected');
  if(bad)throw bad.reason;
  const packet=transfers[0].value;
  stage(2,'打开课程');info('首页下载完成，正在确认本机访问权限…');
  if(auto&&locked())return prompt();
  window.familyRemembered=auto||await enroll(key);
  if(auto&&locked())return prompt();
  stage(3,'读取学习进度');info('正在打开上次学习的位置…');
  await new Promise(r=>setTimeout(r,35));
  await limit(showCourse(packet),10000);
  again=null
 }
 function onFail(e){
  clearInterval(clock);
  if(active||e?.message==='startup'||phase===3){
   if(active)document.body.innerHTML='<main style="padding:10vh 20px;text-align:center">课程启动失败，学习记录已保留。<br><button id="retry">重新打开</button></main>';
   else info('课程启动失败，请重新打开。学习记录已保留。',true);
   find('retry').hidden=false;find('retry').onclick=()=>location.reload();return
  }
  if(!accessKey)return prompt('本机记录暂时无法读取，请再次输入密码。');
  const auto=!!window.familyRemembered;
  info(!navigator.onLine?'暂时没有网络，请联网后重试。':e?.message==='timeout'?'下载超时，请检查网络后重试。':'首页下载中断，请重试。学习进度会保留。',true);
  find('retry').hidden=false;
  find('retry').onclick=async()=>{
   if(busy)return;
   busy=true;again=true;
   try{await openRoom(accessKey,auto)}catch(err){onFail(err)}finally{busy=false}
  }
 }
 form.onsubmit=async e=>{
  e.preventDefault();if(!join.hidden)return joinHome();if(busy||credentials.hidden)return;
  if(!secret.value)return info('请输入密码。',true);
  busy=true;enter.disabled=remember.disabled=true;info('正在验证…');
  try{
   let box,key;
   try{box=await invitation()}catch{return info('请使用完整的家庭链接，包含末尾的 # 和后面的字符。',true)}
   try{key=await passwordKey(secret.value,box)}catch{secret.select();return info('密码不正确，请注意大小写。',true)}
   secret.value='';await openRoom(key,false)
  }catch(err){onFail(err)}finally{busy=false;enter.disabled=remember.disabled=false}
 };
 async function boot(){
  if(!crypto.subtle)return info('请用 Safari 打开安全网址。',true);
  if(!locked()){
   const rec=await deviceIO('read').catch(()=>null);
   if(usable(rec)&&!locked()){
    window.familyRemembered=true;try{await openRoom(rec.key,true);return}catch(err){onFail(err);return}
   }
  }
  if(!linked())return askLink();
  prompt()
 }
 window.addEventListener('storage',e=>{if(e.key===lockFlag&&e.newValue&&!locking)location.reload()});
 window.addEventListener('hashchange',()=>{if(!active)location.reload()});
 window.addEventListener('pageshow',ev=>{if(ev.persisted)location.reload()});
 find('bootHelp')?.remove();
 boot().catch(onFail);
 shell()
})();
